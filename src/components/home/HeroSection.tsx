import React from 'react';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { BotanicalImage } from '../common/BotanicalImage';
import { ROUTES } from '../../routes/paths';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-cream border-b border-forest/10 overflow-hidden">
      <Container width="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="mb-5">
              <Badge variant="default" size="sm" icon={<Sparkles className="w-3.5 h-3.5 text-primary-green" />}>
                Indian Botanical Wellness
              </Badge>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-forest tracking-tight leading-[1.12] mb-6">
              Pure Plant Nutrition, Grounded in Indian Botanical Tradition
            </h1>

            <p className="font-sans text-base sm:text-lg lg:text-xl text-charcoal-muted leading-relaxed mb-8 max-w-xl">
              Doctor Greens crafts clean botanical supplements from ethically cultivated Moringa leaves.
              Formulated to complement daily wellness routines with whole-plant simplicity.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Button
                to={ROUTES.SHOP}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="end"
              >
                Explore Products
              </Button>

              <Button to={ROUTES.ABOUT} variant="outline" size="lg">
                Our Story
              </Button>
            </div>

            {/* Subtle Brand Note */}
            <div className="mt-8 pt-6 border-t border-forest/10 flex items-center gap-2.5 text-xs text-charcoal-muted">
              <Leaf className="w-4 h-4 text-primary-green shrink-0" aria-hidden="true" />
              <span>Grown in Indian soil • Non-GMO • Plant-based whole leaf</span>
            </div>
          </div>

          {/* Right Column: Premium Botanical Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <BotanicalImage
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80"
                alt="Fresh vibrant green Moringa and herbal botanical leaves under warm natural daylight"
                fallbackLabel="Pure Shade-Dried Botanical Leaves"
                containerClassName="aspect-[4/5] shadow-card rounded-2xl"
              />

              {/* Editorial Caption Tag */}
              <div className="mt-3 text-center sm:text-right">
                <span className="text-[11px] font-sans uppercase tracking-wider text-charcoal-muted">
                  Moringa Oleifera • Whole-Leaf Botanical Sourcing
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

