import React from 'react';
import { ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ROUTES } from '../../routes/paths';

export const QualityInfoSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="wide">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-sage-light text-forest flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-6 h-6 text-primary-green" aria-hidden="true" />
          </div>

          <span className="font-label text-primary-green mb-2 text-xs uppercase tracking-wider block">
            Quality & Standards
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest tracking-tight mb-5">
            Committed to Clear, Transparent Standards
          </h2>

          <p className="font-sans text-base sm:text-lg text-charcoal-muted leading-relaxed mb-6">
            We believe wellness brands should communicate with complete transparency. Rather than displaying unverified seals or generic claims, all regulatory filings, food safety credentials, and agricultural testing documentation are presented through an open review process.
          </p>

          {/* Transparent Process Notice */}
          <div className="bg-white border border-forest/10 rounded-xl p-5 mb-8 text-left sm:text-center text-xs sm:text-sm text-charcoal-muted flex items-center sm:justify-center gap-3">
            <FileText className="w-5 h-5 text-primary-green shrink-0" aria-hidden="true" />
            <span>
              Official documentation and certificates are published directly to our documentation section upon client verification.
            </span>
          </div>

          <Button
            to={ROUTES.CERTIFICATIONS}
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="end"
          >
            Review Quality Documentation
          </Button>
        </div>
      </Container>
    </section>
  );
};

