import React from 'react';
import { ShoppingBag, Info, Mail } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../common/Reveal';
import { ROUTES } from '../../routes/paths';
import { BRAND_DATA } from '../../data/brand';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-forest text-cream relative overflow-hidden">
      <Container width="wide">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <span className="font-label text-sage mb-3 text-xs uppercase tracking-widest">
              Begin Your Daily Routine
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
              Make Moringa Part of Your Day
            </h2>

            <p className="font-sans text-base sm:text-lg text-cream/85 leading-relaxed mb-9 max-w-xl">
              Explore Doctor Greens Moringa Tablets, read our botanical articles, or reach out to our team for any questions.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full">
              <Button
                to={ROUTES.SHOP}
                variant="secondary"
                size="lg"
                icon={<ShoppingBag className="w-4 h-4" />}
              >
                Explore Shop
              </Button>

              <Button
                to={ROUTES.ABOUT}
                variant="outline"
                size="lg"
                className="text-white border-white/40 hover:bg-white hover:text-forest"
                icon={<Info className="w-4 h-4" />}
              >
                About Us
              </Button>

              <Button
                to={ROUTES.CONTACT}
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10"
                icon={<Mail className="w-4 h-4" />}
              >
                Contact Support
              </Button>
            </div>

            <p className="text-xs text-cream/65 mt-10 tracking-wide font-sans m-0">
              {BRAND_DATA.name} • {BRAND_DATA.legalName}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
