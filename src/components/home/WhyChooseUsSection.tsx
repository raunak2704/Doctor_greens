import React from 'react';
import { Compass, Eye, Heart, Shield } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../common/Reveal';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Heart,
    title: 'Indian Moringa Heritage',
    description:
      'Centered on Moringa oleifera (Sahjan), a traditional botanical staple valued across Indian households for generations.',
    detail: 'Whole-plant inspiration for everyday routines.',
  },
  {
    icon: Compass,
    title: 'Clean, Unadorned Formula',
    description:
      'Formulated without artificial colours, artificial flavours, gluten, soy, or added preservatives.',
    detail: 'Pure Moringa leaf extract in every tablet.',
  },
  {
    icon: Eye,
    title: 'Transparent Documentation',
    description:
      'Business registration, FSSAI filing, and laboratory testing reports are published openly for customer review.',
    detail: 'Clear facts without exaggerated claims.',
  },
  {
    icon: Shield,
    title: 'Consistent Daily Convenience',
    description:
      'Pre-measured 1000mg tablets replace messy powders so sticking to a morning-and-evening habit stays effortless.',
    detail: '2 tablets daily with water.',
  },
] as const;

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Doctor Greens"
            heading="Thoughtful Botanical Care for Everyday Routines"
            description="Wellness starts with small, repeatable daily choices. We focus on making Moringa simple to keep up with."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-forest/10 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-forest/25 shadow-xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-cream-surface text-forest flex items-center justify-center mb-4 border border-forest/10">
                      <IconComponent className="w-5 h-5 text-primary-green" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-2">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-charcoal-muted leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-forest/5 text-xs text-primary-green font-medium font-sans">
                    {item.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
