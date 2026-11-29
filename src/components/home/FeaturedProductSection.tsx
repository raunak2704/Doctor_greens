import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';
import { BotanicalImage } from '../common/BotanicalImage';
import { Reveal } from '../common/Reveal';
import { MORINGA_TABLETS_PRODUCT } from '../../data/products';
import { formatINR } from '../../utils/formatters';

export const FeaturedProductSection: React.FC = () => {
  const product = MORINGA_TABLETS_PRODUCT;

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream border-b border-forest/10">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Product Highlight"
            heading={product.name}
            description="Single-ingredient botanical tablets crafted for straightforward daily use."
            align="center"
          />

          <div className="max-w-5xl mx-auto bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Product Bottle */}
              <div className="md:col-span-5 w-full">
                <div className="max-w-[420px] mx-auto w-full">
                  <BotanicalImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={product.name}
                    imageFit="contain"
                    containerClassName="aspect-square rounded-xl shadow-xs bg-cream-surface"
                  />
                </div>
              </div>

              {/* Specifications & CTA */}
              <div className="md:col-span-7 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="neutral" size="sm">
                    {product.packSize}
                  </Badge>
                  <Badge variant="default" size="sm">
                    {product.strength}
                  </Badge>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-2">
                  {product.name}
                </h3>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-serif text-3xl font-bold text-forest">
                    {formatINR(product.referencePrice)}
                  </span>
                  <span className="text-xs text-charcoal-muted font-sans font-medium">
                    / {product.packSize}
                  </span>
                </div>

                <p className="text-sm text-charcoal-muted leading-relaxed mb-5 font-sans">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-6 text-xs">
                  <div className="bg-cream-surface border border-forest/10 rounded-lg p-3">
                    <span className="font-semibold text-forest block mb-0.5">Net Weight</span>
                    <span className="text-charcoal-muted">{product.netWeight}</span>
                  </div>
                  <div className="bg-cream-surface border border-forest/10 rounded-lg p-3">
                    <span className="font-semibold text-forest block mb-0.5">Active Ingredient</span>
                    <span className="text-charcoal-muted">Moringa oleifera Leaf Extract (1000mg)</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 text-xs sm:text-sm text-charcoal w-full list-none p-0 m-0" role="list">
                  {product.attributes.slice(0, 4).map((attr) => (
                    <li key={attr} className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-sage-light text-forest flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary-green" aria-hidden="true" />
                      </span>
                      <span>{attr}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-2 p-2.5 rounded-lg bg-cream-surface border border-forest/10 mb-6 text-xs text-charcoal-muted w-full">
                  <Info className="w-3.5 h-3.5 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{product.priceNotice}</span>
                </div>

                <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                  <Button
                    to={product.routePath}
                    variant="primary"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="end"
                    className="w-full sm:w-auto"
                  >
                    View Full Product Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
