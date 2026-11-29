import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';
import { BotanicalImage } from '../common/BotanicalImage';
import { formatINR } from '../../utils/formatters';
import { FEATURED_PRODUCT } from '../../data/homepageData';

export const FeaturedProductSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream border-b border-forest/10">
      <Container width="wide">
        <SectionHeading
          eyebrow="Featured Formulation"
          heading="Moringa Tablets"
          description="Our signature whole-leaf botanical supplement formulated in an easy-to-take tablet format."
          align="center"
        />

        <div className="max-w-4xl mx-auto bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Product Image / Visual Showcase */}
            <div className="md:col-span-5 w-full">
              <BotanicalImage
                src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80"
                alt="Doctor Greens Moringa Tablets whole botanical leaves and tableting presentation"
                fallbackLabel="Moringa Tablets • 60 Count"
                containerClassName="aspect-square rounded-xl shadow-xs"
              />
              <p className="text-[11px] text-charcoal-muted text-center mt-2 font-sans">
                Product packaging photography pending final client asset delivery
              </p>
            </div>

            {/* Product Details & Purchase Action */}
            <div className="md:col-span-7 flex flex-col items-start">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="neutral" size="sm">
                  {FEATURED_PRODUCT.packSize}
                </Badge>
                <span className="text-xs font-sans text-primary-green font-medium">
                  Whole-Leaf Moringa Oleifera
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-2">
                {FEATURED_PRODUCT.name}
              </h3>

              {/* Price Block */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-serif text-3xl font-bold text-forest">
                  {formatINR(FEATURED_PRODUCT.referencePrice)}
                </span>
                <span className="text-xs text-charcoal-muted font-sans font-medium">
                  / {FEATURED_PRODUCT.packSize}
                </span>
              </div>

              {/* Price Notice */}
              <div className="flex items-start gap-1.5 p-2.5 rounded-lg bg-cream-surface border border-forest/10 mb-4 text-xs text-charcoal-muted">
                <Info className="w-3.5 h-3.5 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                <span>{FEATURED_PRODUCT.priceNotice}</span>
              </div>

              <p className="text-sm text-charcoal-muted leading-relaxed mb-5 font-sans">
                {FEATURED_PRODUCT.description}
              </p>

              {/* Attribute checklist */}
              <ul className="space-y-2 mb-7 text-xs sm:text-sm text-charcoal w-full" role="list">
                {FEATURED_PRODUCT.attributes.map((attr) => (
                  <li key={attr} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-sage-light text-forest flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary-green" aria-hidden="true" />
                    </span>
                    <span>{attr}</span>
                  </li>
                ))}
              </ul>

              {/* Primary Product CTA */}
              <div className="w-full sm:w-auto">
                <Button
                  to={FEATURED_PRODUCT.routePath}
                  variant="primary"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="end"
                  className="w-full sm:w-auto"
                >
                  View Product Details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

