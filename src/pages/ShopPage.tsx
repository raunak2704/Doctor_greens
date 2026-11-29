import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Info, ShoppingBag, Zap } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { BotanicalImage } from '../components/common/BotanicalImage';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { MORINGA_TABLETS_PRODUCT } from '../data/products';
import { formatINR } from '../utils/formatters';
import { useCart } from '../context';
import { useDocumentTitle } from '../hooks';
import { ROUTES } from '../routes/paths';

export const ShopPage: React.FC = () => {
  useDocumentTitle(
    'Shop',
    'Shop Doctor Greens Moringa Tablets — 60 tablets, 1000mg Moringa oleifera leaf extract per tablet, Rs. 299.'
  );
  const product = MORINGA_TABLETS_PRODUCT;
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleQuickAdd = () => {
    addItem(product, 1);
    setAddedFeedback(true);
  };

  const handleBuyNow = () => {
    addItem(product, 1);
    navigate(ROUTES.CHECKOUT);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Editorial Shop Header */}
      <section className="py-12 sm:py-16 bg-cream-surface border-b border-forest/10">
        <Container width="wide">
          <Breadcrumbs items={[{ label: 'Shop' }]} />
          <div className="max-w-2xl">
            <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-3">
              Botanical Apothecary
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight mb-4">
              Doctor Greens Shop
            </h1>
            <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed m-0">
              Our plant-based botanical catalog currently centers on our single-formulation Moringa leaf tablets.
            </p>
          </div>
        </Container>
      </section>

      {/* Single-Product Showcase */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream">
        <Container width="wide">
          <div className="max-w-5xl mx-auto bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Product Bottle Visual */}
              <div className="md:col-span-5 w-full">
                <div className="max-w-[420px] mx-auto w-full">
                  <BotanicalImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={`${product.name} • ${product.packSize}`}
                    imageFit="contain"
                    containerClassName="aspect-square rounded-xl shadow-xs bg-cream-surface"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="md:col-span-7 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="neutral" size="sm">
                    {product.packSize}
                  </Badge>
                  <Badge variant="default" size="sm">
                    {product.strength}
                  </Badge>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-forest mb-3">
                  {product.name}
                </h2>

                <div className="flex flex-wrap items-baseline gap-2 mb-3">
                  <span className="font-serif text-3xl font-bold text-forest">
                    {formatINR(product.referencePrice)}
                  </span>
                  <span className="text-xs text-charcoal-muted font-sans font-medium">
                    / {product.packSize}
                  </span>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-lg bg-cream-surface border border-forest/10 mb-5 text-xs text-charcoal-muted w-full">
                  <Info className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{product.priceNotice}</span>
                </div>

                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-5 font-sans">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-7 text-xs sm:text-sm text-charcoal w-full" role="list">
                  {product.attributes.map((attr) => (
                    <li key={attr} className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-sage-light text-forest flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary-green" aria-hidden="true" />
                      </span>
                      <span>{attr}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 w-full">
                  <Button
                    type="button"
                    onClick={handleQuickAdd}
                    variant="outline"
                    size="md"
                    icon={<ShoppingBag className="w-4 h-4" />}
                    className="w-full sm:w-auto"
                  >
                    Add to Cart
                  </Button>

                  <Button
                    type="button"
                    onClick={handleBuyNow}
                    variant="primary"
                    size="md"
                    icon={<Zap className="w-4 h-4" />}
                    className="w-full sm:w-auto"
                  >
                    Buy It Now
                  </Button>

                  <Button
                    to={product.routePath}
                    variant="ghost"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="end"
                    className="w-full sm:w-auto"
                  >
                    View Product Details
                  </Button>
                </div>

                {addedFeedback && (
                  <div
                    role="status"
                    className="mt-4 w-full rounded-lg bg-sage-light/70 border border-sage/50 px-3.5 py-2.5 text-xs text-forest flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>Added {product.name} to your cart.</span>
                    <Button to={ROUTES.CART} variant="text" size="sm">
                      View Cart
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
