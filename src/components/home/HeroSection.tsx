import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Leaf, ShoppingBag, Zap } from 'lucide-react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ParallaxLeaflet } from '../common/Motion3D';
import { MORINGA_TABLETS_PRODUCT } from '../../data/products';
import { formatINR } from '../../utils/formatters';
import { useCart } from '../../context';
import { useSupportsHoverTilt } from '../../hooks';
import { ROUTES } from '../../routes/paths';

const MoringaOvalLeafletSvg: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-10 h-7',
  fill = '#A9C58B',
}) => (
  <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
    {/* Realistic obovate/oval moringa leaflet with short basal petiolule */}
    <path
      d="M5 21 C8 20, 12 20, 15 21 C20 10, 39 7, 52 15 C58 19, 58 23, 52 27 C39 35, 20 32, 15 21 Z"
      fill={fill}
    />
    <path
      d="M15 21 Q34 20.5 51 21"
      stroke="#FAF7F0"
      strokeOpacity="0.65"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const MoringaOvalPairSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-9' }) => (
  <svg viewBox="0 0 80 56" fill="none" className={className} aria-hidden="true">
    <path d="M8 44 Q32 30 56 14" stroke="#7F9F60" strokeOpacity="0.8" strokeWidth="1.4" strokeLinecap="round" />
    <ellipse cx="32" cy="22" rx="13" ry="8" transform="rotate(-38 32 22)" fill="#A9C58B" />
    <ellipse cx="52" cy="30" rx="14" ry="8.5" transform="rotate(20 52 30)" fill="#7F9F60" />
    <line x1="25" y1="28" x2="39" y2="16" stroke="#FAF7F0" strokeOpacity="0.6" strokeWidth="1" />
    <line x1="42" y1="26" x2="62" y2="34" stroke="#FAF7F0" strokeOpacity="0.6" strokeWidth="1" />
  </svg>
);

export const HeroSection: React.FC = () => {
  const product = MORINGA_TABLETS_PRODUCT;
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const [bottleZoomed, setBottleZoomed] = useState(false);
  const bottleFrameRef = useRef<HTMLDivElement>(null);
  const bottleImgRef = useRef<HTMLImageElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const canHoverTilt = useSupportsHoverTilt();

  const updateZoomOrigin = (e: React.PointerEvent<HTMLDivElement>) => {
    const frame = bottleFrameRef.current;
    const img = bottleImgRef.current;
    if (!frame || !img) return;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    img.style.transformOrigin = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
  };

  const handleBottlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !canHoverTilt || e.pointerType !== 'mouse') return;
    updateZoomOrigin(e);
    setBottleZoomed(true);
  };

  const handleBottlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !canHoverTilt || e.pointerType !== 'mouse') return;
    updateZoomOrigin(e);
  };

  const handleBottlePointerLeave = () => {
    setBottleZoomed(false);
  };

  const heroPointerX = useMotionValue(0);
  const heroPointerY = useMotionValue(0);
  const smoothHeroX = useSpring(heroPointerX, { stiffness: 90, damping: 24, mass: 0.9 });
  const smoothHeroY = useSpring(heroPointerY, { stiffness: 90, damping: 24, mass: 0.9 });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !canHoverTilt || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    heroPointerX.set(Math.max(-1, Math.min(1, nx)));
    heroPointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleHeroPointerLeave = () => {
    heroPointerX.set(0);
    heroPointerY.set(0);
  };

  const handleAddToCart = () => {
    addItem(product, 1);
    setAdded(true);
  };

  const handleBuyNow = () => {
    addItem(product, 1);
    navigate(ROUTES.CHECKOUT);
  };

  return (
    <section
      id="home-hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative pt-5 pb-10 sm:py-12 lg:py-20 bg-cream border-b border-forest/10 overflow-hidden"
    >
      {/* Desktop-only subtle oval Moringa leaflets (max 3), kept strictly in open whitespace & away from photo/text */}
      <ParallaxLeaflet
        smoothX={smoothHeroX}
        smoothY={smoothHeroY}
        depthPx={16}
        floatRange={5}
        floatDuration={7.6}
        desktopRotate={-20}
        className="hidden lg:block absolute top-4 right-6 xl:right-14 opacity-45 z-0"
      >
        <div data-hero-leaflet="true">
          <MoringaOvalLeafletSvg className="w-10 h-7" fill="#A9C58B" />
        </div>
      </ParallaxLeaflet>

      <ParallaxLeaflet
        smoothX={smoothHeroX}
        smoothY={smoothHeroY}
        depthPx={20}
        floatRange={6}
        floatDuration={8.2}
        floatDelay={0.9}
        desktopRotate={14}
        className="hidden lg:block absolute bottom-4 right-8 xl:right-16 opacity-50 z-0"
      >
        <div data-hero-leaflet="true">
          <MoringaOvalPairSvg className="w-12 h-9" />
        </div>
      </ParallaxLeaflet>

      <ParallaxLeaflet
        smoothX={smoothHeroX}
        smoothY={smoothHeroY}
        depthPx={12}
        floatRange={4}
        floatDuration={7.0}
        floatDelay={0.4}
        desktopRotate={24}
        className="hidden lg:block absolute bottom-5 left-[56%] opacity-40 z-0"
      >
        <div data-hero-leaflet="true">
          <MoringaOvalLeafletSvg className="w-9 h-6" fill="#7F9F60" />
        </div>
      </ParallaxLeaflet>

      <Container width="wide" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
          {/* Bottle Visual — Shown first on mobile/tablet so bottle + headline + price appear together early */}
          <div className="lg:col-span-5 order-first lg:order-last w-full">
            <div className="relative mx-auto w-[280px] sm:w-[300px] md:w-[360px] lg:w-full lg:max-w-[440px]">
              <div
                ref={bottleFrameRef}
                onPointerEnter={handleBottlePointerEnter}
                onPointerMove={handleBottlePointerMove}
                onPointerLeave={handleBottlePointerLeave}
                className="relative aspect-square rounded-2xl overflow-hidden bg-cream-surface border border-forest/10 shadow-card"
              >
                <img
                  ref={bottleImgRef}
                  src={product.image}
                  alt={product.imageAlt}
                  decoding="async"
                  style={{
                    transform: !prefersReducedMotion && bottleZoomed ? 'scale(1.12)' : 'scale(1)',
                    transformOrigin: '50% 50%',
                    transition: prefersReducedMotion
                      ? 'none'
                      : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="w-full h-full object-contain block will-change-transform"
                />
              </div>
            </div>
          </div>

          {/* Copy & Actions — Shown below bottle on mobile, left side on desktop */}
          <div className="lg:col-span-7 order-last lg:order-first flex flex-col items-start text-left relative z-20">
            <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-5">
              <Badge variant="default" size="sm" icon={<Leaf className="w-3.5 h-3.5 text-primary-green" />}>
                Indian Botanical Wellness
              </Badge>
              <Badge variant="neutral" size="sm">
                {product.packSize} · {product.strength}
              </Badge>
            </div>

            <h1
              className="font-serif text-[1.75rem] sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight leading-[1.12] mb-3 sm:mb-5"
              style={{ textWrap: 'balance' }}
            >
              Pure Moringa Nutrition, Made Simple for Every&nbsp;Day
            </h1>

            <p className="font-sans text-sm sm:text-lg text-charcoal-muted leading-relaxed mb-4 sm:mb-6 max-w-xl">
              {product.name} deliver 1000mg of Moringa oleifera (Sahjan) leaf extract per tablet—crafted for an unadorned, consistent two-tablet daily routine.
            </p>

            {/* Price Row */}
            <div className="flex flex-wrap items-baseline gap-2.5 mb-4 sm:mb-7">
              <span className="font-serif text-3xl sm:text-5xl font-bold text-forest">
                {formatINR(product.referencePrice)}
              </span>
              <span className="text-sm text-charcoal-muted font-sans font-medium">
                / {product.packSize} ({product.supplyDuration})
              </span>
            </div>

            {/* Product-Led CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <Button
                type="button"
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                icon={<ShoppingBag className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Add to Cart
              </Button>

              <Button
                type="button"
                onClick={handleBuyNow}
                variant="secondary"
                size="lg"
                icon={<Zap className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Buy It Now
              </Button>

              <Button
                to={product.routePath}
                variant="outline"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="end"
                className="w-full sm:w-auto"
              >
                View Details
              </Button>
            </div>

            {added && (
              <div
                role="status"
                className="mt-4 rounded-xl bg-sage-light/70 border border-sage/50 px-4 py-2.5 text-xs sm:text-sm text-forest flex flex-wrap items-center gap-3"
              >
                <span>Added {product.shortName} to your cart.</span>
                <Button to={ROUTES.CART} variant="text" size="sm">
                  View Cart
                </Button>
              </div>
            )}

            <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-forest/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-charcoal-muted">
              <span>Net weight: {product.netWeight}</span>
              <span aria-hidden="true">•</span>
              <span>{product.suggestedUse}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
