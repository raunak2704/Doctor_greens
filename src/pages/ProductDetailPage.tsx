import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Divider } from '../components/ui/Divider';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { TiltCard3D } from '../components/common/Motion3D';
import { MORINGA_TABLETS_PRODUCT } from '../data/products';
import { FAQS } from '../data/faqs';
import { formatINR } from '../utils/formatters';
import { useCart } from '../context';
import { useDocumentTitle } from '../hooks';
import { ROUTES } from '../routes/paths';

export const ProductDetailPage: React.FC = () => {
  const product = MORINGA_TABLETS_PRODUCT;
  useDocumentTitle(
    product.name,
    `${product.name} — ${product.packSize}, ${product.strength}, ${product.priceLabel}. ${product.suggestedUse}.`
  );

  const { addItem } = useCart();
  const navigate = useNavigate();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addedQuantity, setAddedQuantity] = useState<number | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('prod-dosage');

  const productFaqs = FAQS.filter((f) => f.category === 'Product');
  const activeImage = product.gallery[selectedImageIdx] ?? product.gallery[0];

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
      if (e.key === 'ArrowRight') {
        setSelectedImageIdx((prev) => (prev + 1) % product.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedImageIdx((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen, product.gallery.length]);

  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));
  const incrementQuantity = () => setQuantity((prev) => Math.min(99, prev + 1));

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedQuantity(quantity);
  };

  const handleBuyItNow = () => {
    addItem(product, quantity);
    navigate(ROUTES.CHECKOUT);
  };

  return (
    <div className="flex flex-col w-full py-8 sm:py-12 lg:py-16 pb-24 md:pb-16 bg-cream">
      <Container width="wide">
        <Breadcrumbs
          items={[
            { label: 'Shop', to: ROUTES.SHOP },
            { label: product.name },
          ]}
        />

        {/* Main Product Card */}
        <div className="bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Image Gallery with 3D Tilt & Zoom */}
            <div className="lg:col-span-5 w-full">
              <TiltCard3D
                maxTiltDeg={7}
                enableSheen
                enableLayeredDepth
                gentleFloatOnTouch={false}
                className="rounded-xl"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-cream-surface border border-forest/10">
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label={`Zoom image: ${activeImage.label}`}
                    className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 text-forest border border-forest/15 px-3 py-1.5 text-xs font-semibold shadow-xs hover:bg-forest hover:text-white transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Zoom</span>
                  </button>
                </div>
              </TiltCard3D>

              {/* Thumbnails */}
              <div className="grid grid-cols-5 gap-2.5 mt-3" role="group" aria-label="Product gallery thumbnails">
                {product.gallery.map((img, idx) => {
                  const isActive = idx === selectedImageIdx;
                  return (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`Show ${img.label}`}
                      aria-pressed={isActive}
                      className={`aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer bg-cream-surface ${
                        isActive
                          ? 'border-forest ring-2 ring-primary-green/40'
                          : 'border-forest/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Summary & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="neutral" size="sm">
                  {product.packSize}
                </Badge>
                <Badge variant="default" size="sm">
                  {product.strength}
                </Badge>
                <Badge variant="neutral" size="sm">
                  {product.supplyDuration}
                </Badge>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight mb-3">
                {product.name}
              </h1>

              {/* Price Block */}
              <div className="flex flex-wrap items-baseline gap-2.5 mb-3">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-forest">
                  {formatINR(product.referencePrice)}
                </span>
                <span className="text-sm text-charcoal-muted font-sans font-medium">
                  / {product.packSize}
                </span>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-lg bg-cream-surface border border-forest/10 mb-5 text-xs text-charcoal-muted w-full">
                <Info className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                <span>{product.priceNotice}</span>
              </div>

              <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Pack Facts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-6 text-xs">
                <div className="bg-cream-surface border border-forest/10 rounded-xl p-3.5">
                  <span className="font-semibold text-forest block mb-0.5">Pack Size</span>
                  <span className="text-charcoal-muted">{product.packSize}</span>
                </div>
                <div className="bg-cream-surface border border-forest/10 rounded-xl p-3.5">
                  <span className="font-semibold text-forest block mb-0.5">Per Tablet</span>
                  <span className="text-charcoal-muted">{product.strength}</span>
                </div>
                <div className="bg-cream-surface border border-forest/10 rounded-xl p-3.5">
                  <span className="font-semibold text-forest block mb-0.5">Net Weight</span>
                  <span className="text-charcoal-muted">{product.netWeight}</span>
                </div>
              </div>

              <ul className="space-y-2 mb-7 text-xs sm:text-sm text-charcoal w-full list-none p-0 m-0" role="list">
                {product.attributes.map((attr) => (
                  <li key={attr} className="flex items-center gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-sage-light text-forest flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary-green" aria-hidden="true" />
                    </span>
                    <span>{attr}</span>
                  </li>
                ))}
              </ul>

              {/* Quantity Selector, Add to Cart & Buy It Now */}
              <div className="flex flex-col gap-4 w-full pt-4 border-t border-forest/10">
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Quantity
                  </span>
                  <div className="inline-flex items-center rounded-full border border-forest/20 bg-cream-surface p-1">
                    <button
                      type="button"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-forest hover:bg-forest/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      className="w-10 text-center text-sm font-semibold text-forest tabular-nums"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={incrementQuantity}
                      disabled={quantity >= 99}
                      aria-label="Increase quantity"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-forest hover:bg-forest/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button
                    type="button"
                    onClick={handleAddToCart}
                    variant="outline"
                    size="lg"
                    icon={<ShoppingBag className="w-4 h-4" />}
                    className="w-full sm:flex-1 sm:max-w-xs"
                  >
                    Add to Cart
                  </Button>

                  <Button
                    type="button"
                    onClick={handleBuyItNow}
                    variant="primary"
                    size="lg"
                    icon={<Zap className="w-4 h-4" />}
                    className="w-full sm:flex-1 sm:max-w-xs"
                  >
                    Buy It Now
                  </Button>
                </div>
              </div>

              {addedQuantity !== null && (
                <div
                  role="status"
                  className="mt-4 w-full rounded-lg bg-sage-light/70 border border-sage/50 px-4 py-3 text-xs sm:text-sm text-forest flex flex-wrap items-center justify-between gap-2"
                >
                  <span>
                    Added {addedQuantity} &times; {product.shortName} to your cart.
                  </span>
                  <Button to={ROUTES.CART} variant="text" size="sm">
                    View Cart
                  </Button>
                </div>
              )}
            </div>
          </div>

          <Divider spacing="lg" />

          {/* How to Use, Ingredients, Free From */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <section className="bg-cream-surface border border-forest/10 rounded-xl p-6">
              <h2 className="font-serif text-xl font-bold text-forest mb-2">How to use</h2>
              <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-2">
                {product.labelSections.howToUse}
              </p>
              <p className="font-sans text-xs text-charcoal-muted leading-relaxed m-0">
                {product.suitableFor}
              </p>
            </section>

            <section className="bg-cream-surface border border-forest/10 rounded-xl p-6">
              <h2 className="font-serif text-xl font-bold text-forest mb-2">Ingredients &amp; Storage</h2>
              <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-3">
                {product.labelSections.ingredients}
              </p>
              <p className="font-sans text-xs text-charcoal-muted leading-relaxed m-0">
                <strong>Storage:</strong> {product.labelSections.storage}
              </p>
            </section>

            <section className="bg-cream-surface border border-forest/10 rounded-xl p-6">
              <h2 className="font-serif text-xl font-bold text-forest mb-2">Free From</h2>
              <ul className="space-y-1.5 text-sm text-charcoal-muted list-none p-0 m-0" role="list">
                {product.freeFrom.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-primary-green shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section
            aria-labelledby="before-you-start-heading"
            className="mt-6 bg-cream-surface border border-forest/15 rounded-xl p-6"
          >
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2.5">
                <h2 id="before-you-start-heading" className="font-serif text-xl font-bold text-forest m-0">
                  Before you start
                </h2>
                <ul className="space-y-1.5 font-sans text-sm text-charcoal-muted leading-relaxed list-disc pl-5 m-0">
                  <li>Avoid during pregnancy and breastfeeding unless your doctor advises.</li>
                  <li>Ask a doctor if you take diabetes or other regular medicines.</li>
                  <li>Stop and seek care if you get a rash, swelling, or breathing difficulty.</li>
                </ul>
                <p className="font-sans text-xs m-0 pt-0.5">
                  <Link
                    to={ROUTES.BENEFITS}
                    className="font-semibold text-forest underline underline-offset-4 hover:text-primary-green transition-colors"
                  >
                    Read the full guide &amp; cautions on our Benefits page
                  </Link>
                </p>
              </div>
            </div>
          </section>

          <Divider spacing="lg" />

          {/* Product FAQ Accordion */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                Product Questions
              </h2>
              <Link
                to={ROUTES.FAQS}
                className="text-sm font-semibold text-forest hover:text-primary-green underline underline-offset-4"
              >
                View All FAQs
              </Link>
            </div>

            <div className="space-y-3">
              {productFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-cream-surface border border-forest/10 rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-cream transition-colors"
                    >
                      <span className="font-serif text-lg font-bold text-forest">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-sm text-charcoal-muted leading-relaxed border-t border-forest/5">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-forest/15 px-4 py-3 shadow-dropdown">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-serif text-lg font-bold text-forest leading-tight m-0 truncate">
              {formatINR(product.referencePrice)}
            </p>
            <p className="text-[11px] text-charcoal-muted m-0 truncate">
              {product.packSize} · Qty {quantity}
            </p>
          </div>
          <Button
            type="button"
            onClick={handleAddToCart}
            variant="primary"
            size="md"
            icon={<ShoppingBag className="w-4 h-4" />}
            className="shrink-0"
          >
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-forest-dark/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Zoomed view of ${activeImage.label}`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl p-4 sm:p-6 shadow-dropdown"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-serif text-lg font-bold text-forest">{activeImage.label}</span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close zoomed image"
                className="p-2 rounded-full text-forest hover:bg-forest/10 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-cream-surface rounded-xl overflow-hidden flex items-center justify-center max-h-[75vh]">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedImageIdx(
                    (prev) => (prev - 1 + product.gallery.length) % product.gallery.length
                  )
                }
                aria-label="Previous image"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-forest/20 text-xs font-semibold text-forest hover:bg-forest/5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-charcoal-muted">
                {selectedImageIdx + 1} / {product.gallery.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedImageIdx((prev) => (prev + 1) % product.gallery.length)
                }
                aria-label="Next image"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-forest/20 text-xs font-semibold text-forest hover:bg-forest/5 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
