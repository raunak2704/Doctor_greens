import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { BotanicalImage } from '../common/BotanicalImage';
import { ROUTES } from '../../routes/paths';
import { BRAND_DATA } from '../../data/brand';

export const BrandIntroSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Complementary Botanical Visual */}
          <div className="lg:col-span-5 order-2 lg:order-1 w-full">
            <BotanicalImage
              src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=900&q=80"
              alt="Lush green botanical leaves displaying natural cellular texture"
              fallbackLabel="Doctor Greens Botanical Integrity"
              containerClassName="aspect-[4/3] sm:aspect-[16/11] shadow-card rounded-2xl"
            />
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <span className="font-label text-primary-green mb-3 text-xs tracking-widest uppercase">
              About Doctor Greens
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight leading-tight mb-5">
              Rooted in Nature, Crafted for Modern Living
            </h2>

            <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-4">
              {BRAND_DATA.name} (operated by {BRAND_DATA.legalName}) is an Indian wellness brand centered on plant-based nutrition.
              We focus on Moringa Oleifera—a botanical tree long recognized across regional agricultural systems for its rich green foliage.
            </p>

            <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed mb-8">
              Rather than overcomplicating daily health, we provide unadorned, leaf-based supplements prepared through controlled shade drying and careful compression. No synthetic additives, no unnecessary fillers—just pure botanical continuity.
            </p>

            <Button
              to={ROUTES.ABOUT}
              variant="outline"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="end"
            >
              Learn More About Our Journey
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

