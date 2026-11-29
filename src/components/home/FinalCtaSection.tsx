import React from 'react';
import { ShoppingBag, Info, Mail } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ROUTES } from '../../routes/paths';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-forest text-cream relative overflow-hidden">
      <Container width="wide">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <span className="font-label text-sage mb-3 text-xs uppercase tracking-widest">
            Begin Your Wellness Routine
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
            Experience Mindful Indian Botanical Nutrition
          </h2>

          <p className="font-sans text-base sm:text-lg text-cream/80 leading-relaxed mb-9 max-w-xl">
            Discover the simplicity of shade-dried Moringa Oleifera. Explore our product line, learn our philosophy, or connect with our customer care team.
          </p>

          {/* Three Functional Action Links */}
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
              About Our Brand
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

          {/* Sourcing Footnote */}
          <p className="text-xs text-cream/60 mt-10 tracking-wide font-sans m-0">
            Doctor Greens • Ananya Greein Foods • Formulated in India
          </p>
        </div>
      </Container>
    </section>
  );
};
