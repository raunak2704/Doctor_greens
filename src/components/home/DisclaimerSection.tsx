import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../common/Reveal';
import { BRAND_DISCLAIMER } from '../../data/brand';

export const DisclaimerSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 bg-cream border-b border-forest/10">
      <Container width="standard">
        <Reveal>
          <div
            role="note"
            className="bg-white border border-forest/15 rounded-2xl p-5 sm:p-7 flex items-start gap-3.5 shadow-xs"
          >
            <AlertCircle className="w-5 h-5 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-forest mb-1">
                Important Brand &amp; Supplement Notice
              </h2>
              <p className="font-sans text-xs sm:text-sm text-charcoal-muted leading-relaxed m-0">
                {BRAND_DISCLAIMER}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
