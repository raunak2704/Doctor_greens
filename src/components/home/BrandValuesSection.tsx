import React from 'react';
import { Heart, Compass, Eye, Shield } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { BRAND_VALUES } from '../../data/homepageData';

const VALUE_ICONS = [Heart, Compass, Eye, Shield] as const;

export const BrandValuesSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream border-b border-forest/10">
      <Container width="wide">
        <SectionHeading
          eyebrow="Core Philosophy"
          heading="Values Guiding Doctor Greens"
          description="Our brand positioning reflects a dedication to thoughtful botanical formulations and clear, grounded communication."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {BRAND_VALUES.map((val, idx) => {
            const IconComponent = VALUE_ICONS[idx % VALUE_ICONS.length];
            return (
              <div
                key={val.title}
                className="bg-white border border-forest/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-forest/25 shadow-xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-cream-surface text-forest flex items-center justify-center mb-4 border border-forest/10">
                    <IconComponent className="w-5 h-5 text-primary-green" aria-hidden="true" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-2">
                    {val.title}
                  </h3>

                  <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-4">
                    {val.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-forest/5 text-xs text-primary-green font-medium font-sans">
                  {val.detail}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
