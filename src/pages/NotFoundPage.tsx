import React from 'react';
import { Leaf } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { BRAND_DATA } from '../data/brand';
import { useDocumentTitle } from '../hooks';
import { ROUTES } from '../routes/paths';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Page Not Found');
  return (
    <section className="py-16 sm:py-24 flex-1 flex items-center justify-center bg-cream">
      <Container width="narrow">
        <div className="bg-white border border-forest/10 rounded-2xl p-8 sm:p-12 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-sage-light text-forest flex items-center justify-center border border-forest/10">
            <Leaf className="w-6 h-6 text-primary-green" aria-hidden="true" />
          </div>

          <p className="font-label text-primary-green text-xs uppercase tracking-widest mb-2">
            {BRAND_DATA.name} • 404
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-3">
            Page Not Found
          </h1>

          <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed mb-8 max-w-md mx-auto">
            The page you requested could not be found. It may have been moved or the link may be incorrect.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button to={ROUTES.HOME} variant="primary" size="md">
              Return to Homepage
            </Button>
            <Button to={ROUTES.SHOP} variant="outline" size="md">
              Explore Shop
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
