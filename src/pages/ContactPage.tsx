import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../routes/paths';
import { BRAND_DATA } from '../data/brand';

export const ContactPage: React.FC = () => {
  return (
    <section className="py-12 sm:py-20 flex-1 flex items-center justify-center">
      <Container>
        <div className="max-w-2xl mx-auto bg-white border border-forest/10 rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-sm text-center">
          <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
            <Badge variant="default">Phase 1 • Design System Active</Badge>
            <span className="font-mono text-xs text-charcoal-muted bg-cream-surface px-2.5 py-1 rounded-full border border-forest/10">
              {ROUTES.CONTACT}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif text-forest mb-3">
            Contact & Customer Care
          </h1>
          <p className="text-base text-primary-green font-medium mb-8">
            Get in touch with the Doctor Greens team
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="bg-cream-surface p-4 rounded-xl border border-forest/10 text-center">
              <Mail className="w-5 h-5 mx-auto text-forest mb-2" />
              <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                Email
              </p>
              <a
                href={`mailto:${BRAND_DATA.contactEmail}`}
                className="text-xs text-forest hover:underline font-medium break-all"
              >
                {BRAND_DATA.contactEmail}
              </a>
            </div>

            <div className="bg-cream-surface p-4 rounded-xl border border-forest/10 text-center">
              <Phone className="w-5 h-5 mx-auto text-forest mb-2" />
              <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                Phone
              </p>
              <p className="text-xs text-forest font-medium">{BRAND_DATA.contactPhone}</p>
            </div>

            <div className="bg-cream-surface p-4 rounded-xl border border-forest/10 text-center">
              <MapPin className="w-5 h-5 mx-auto text-forest mb-2" />
              <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold mb-1">
                Location
              </p>
              <p className="text-xs text-forest font-medium">{BRAND_DATA.location}</p>
            </div>
          </div>

          <p className="text-xs text-charcoal-muted mb-8">
            An interactive inquiry and customer support form will be integrated in future phases.
          </p>

          <Button to={ROUTES.HOME} variant="primary">
            Return to Homepage
          </Button>
        </div>
      </Container>
    </section>
  );
};

