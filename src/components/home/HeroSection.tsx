import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Leaf, ShoppingBag, Zap } from 'lucide-react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { BotanicalImage } from '../common/BotanicalImage';
import { ParallaxLeaflet, TiltCard3D } from '../common/Motion3D';
import { MORINGA_TABLETS_PRODUCT } from '../../data/products';
import { formatINR } from '../../utils/formatters';
import { useCart } from '../../context';
import { useSupportsHoverTilt } from '../../hooks';
import { ROUTES } from '../../routes/paths';

const LeafletSingleSvg: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-11 h-8',
  fill = '#39734C',
}) => (
  <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
    <path d="M8 22 C16 8, 42 5, 56 22 C42 39, 16 36, 8 22 Z" fill={fill} />
    <path d="M6 22 Q28 21 53 22" stroke="#FAF7F0" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const LeafletPairSvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-12' }) => (
  <svg viewBox="0 0 88 64" fill="none" className={className} aria-hidden="true">
    <path d="M12 52 Q36 34 68 14" stroke="#20533B" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="38" cy="24" rx="16" ry="9" transform="rotate(-38 38 24)" fill="#A9C58B" />
    <ellipse cx="60" cy="34" rx="17" ry="10" transform="rotate(24 60 34)" fill="#39734C" />
    <line x1="29" y1="31" x2="47" y2="17" stroke="#FAF7F0" strokeOpacity="0.55" strokeWidth="1.1" />
    <line x1="48" y1="29" x2="72" y2="39" stroke="#FAF7F0" strokeOpacity="0.55" strokeWidth="1.1" />
  </svg>
);

const LeafletClusterSvg: React.FC<{ className?: string }> = ({ className = 'w-20 h-16' }) => (
  <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
    <path d="M16 62 Q44 40 72 16" stroke="#173E2C" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="38" cy="28" rx="14" ry="8" transform="rotate(-44 38 28)" fill="#7F9F60" />
    <ellipse cx="56" cy="46" rx="15" ry="8.5" transform="rotate(26 56 46)" fill="#A9C58B" />
    <ellipse cx="74" cy="18" rx="15" ry="9" transform="rotate(-22 74 18)" fill="#20533B" />
  </svg>
);

export const HeroSection: React.FC = () => {
  const product = MORINGA_TABLETS_PRODUCT;
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const canHoverTilt = useSupportsHoverTilt();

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
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative py-12 sm:py-16 lg:py-24 bg-cream border-b border-forest/10 overflow-hidden"
    >
      {/* Subtle far-right desktop parallax gutter leaves — strictly away from text and buttons */}
      <ParallaxLeaflet
        smoothX={smoothHeroX}
        smoothY={smoothHeroY}
        depthPx={22}
        floatRange={7}
        floatDuration={7.5}
        desktopRotate={28}
        className="hidden lg:block absolute top-8 right-6 xl:right-12 opacity-65 z-0"
      >
        <div data-hero-leaflet="true">
          <LeafletSingleSvg className="w-12 h-9" fill="#A9C58B" />
        </div>
      </ParallaxLeaflet>

      <ParallaxLeaflet
        smoothX={smoothHeroX}
        smoothY={smoothHeroY}
        depthPx={26}
        floatRange={6}
        floatDuration={6.8}
        floatDelay={0.8}
        desktopRotate={-14}
        className="hidden lg:block absolute bottom-7 right-8 xl:right-14 opacity-80 z-0"
      >
        <div data-hero-leaflet="true">
          <LeafletClusterSvg className="w-20 h-16" />
        </div>
      </ParallaxLeaflet>

      <Container width="wide" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Product-Led Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left relative z-20">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <Badge variant="default" size="sm" icon={<Leaf className="w-3.5 h-3.5 text-primary-green" />}>
                Indian Botanical Wellness
              </Badge>
              <Badge variant="neutral" size="sm">
                {product.packSize} · {product.strength}
              </Badge>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight leading-[1.12] mb-5">
              Pure Moringa Nutrition, Made Simple for Every Day
            </h1>

            <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-6 max-w-xl">
              {product.name} deliver 1000mg of Moringa oleifera (Sahjan) leaf extract per tablet—crafted for an unadorned, consistent two-tablet daily routine.
            </p>

            {/* Price Row */}
            <div className="flex flex-wrap items-baseline gap-3 mb-7">
              <span className="font-serif text-4xl sm:text-5xl font-bold text-forest">
                {formatINR(product.referencePrice)}
              </span>
              <span className="text-sm text-charcoal-muted font-sans font-medium">
                / {product.packSize} ({product.supplyDuration})
              </span>
            </div>

            {/* Product-Led CTAs */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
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

            <div className="mt-7 pt-5 border-t border-forest/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-charcoal-muted">
              <span>Net weight: {product.netWeight}</span>
              <span aria-hidden="true">•</span>
              <span>{product.suggestedUse}</span>
            </div>
          </div>

          {/* Right Column: Layered 3D Bottle Stage + Multi-depth Floating Moringa Leaflets */}
          <div className="lg:col-span-5 w-full">
            <div className="relative mx-auto w-full max-w-[460px] px-2 py-4">
              {/* Leaf 1 (Mobile + Desktop): Upper-right perimeter oval leaflet */}
              <ParallaxLeaflet
                smoothX={smoothHeroX}
                smoothY={smoothHeroY}
                depthPx={12}
                floatRange={5}
                floatDuration={5.6}
                desktopRotate={22}
                className="absolute -top-2 right-1 sm:-right-2 z-20 opacity-90"
              >
                <div data-hero-leaflet="true">
                  <LeafletSingleSvg className="w-10 h-7 sm:w-12 sm:h-8" fill="#39734C" />
                </div>
              </ParallaxLeaflet>

              {/* Leaf 2 (Mobile + Desktop): Lower-right perimeter sprig */}
              <ParallaxLeaflet
                smoothX={smoothHeroX}
                smoothY={smoothHeroY}
                depthPx={18}
                floatRange={6}
                floatDuration={6.4}
                floatDelay={0.5}
                desktopRotate={12}
                className="absolute -bottom-3 right-0 sm:-right-3 z-20 opacity-95"
              >
                <div data-hero-leaflet="true">
                  <LeafletPairSvg className="w-14 h-10 sm:w-16 sm:h-12" />
                </div>
              </ParallaxLeaflet>

              {/* Leaf 3 (Mobile + Desktop): Lower-left rim distant leaf */}
              <ParallaxLeaflet
                smoothX={smoothHeroX}
                smoothY={smoothHeroY}
                depthPx={8}
                floatRange={4}
                floatDuration={7.2}
                floatDelay={1.1}
                desktopRotate={-26}
                className="absolute -bottom-2 left-2 z-0 opacity-75"
              >
                <div data-hero-leaflet="true">
                  <LeafletSingleSvg className="w-10 h-7" fill="#7F9F60" />
                </div>
              </ParallaxLeaflet>

              {/* Leaf 4 (Tablet/Desktop only): Upper-left corner behind bottle card */}
              <ParallaxLeaflet
                smoothX={smoothHeroX}
                smoothY={smoothHeroY}
                depthPx={14}
                floatRange={5}
                floatDuration={6.2}
                floatDelay={0.3}
                desktopRotate={-32}
                className="hidden md:block absolute top-1 -left-2 z-0 opacity-70"
              >
                <div data-hero-leaflet="true">
                  <LeafletSingleSvg className="w-11 h-8" fill="#A9C58B" />
                </div>
              </ParallaxLeaflet>

              <TiltCard3D
                maxTiltDeg={7.5}
                enableSheen
                enableLayeredDepth
                gentleFloatOnTouch
                className="rounded-2xl"
              >
                <BotanicalImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackLabel={product.name}
                  imageFit="contain"
                  containerClassName="aspect-square rounded-2xl bg-cream-surface border border-forest/10"
                />
              </TiltCard3D>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
