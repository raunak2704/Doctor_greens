import React from 'react';
import { Calendar, Moon, Sun } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../common/Reveal';

const TIMELINE_STEPS = [
  {
    step: '01',
    timing: 'Morning · After Breakfast',
    title: 'Take 1 Tablet with Water',
    description:
      'Start your day with 1 Doctor Greens Moringa Tablet (1000mg) after breakfast along with a full glass of water.',
    icon: Sun,
  },
  {
    step: '02',
    timing: 'Evening · After Dinner',
    title: 'Take 1 Tablet After Dinner',
    description:
      'Complete your 2000mg daily serving with 1 tablet after dinner, keeping your intake steady and easy to remember.',
    icon: Moon,
  },
  {
    step: '03',
    timing: 'Consistency · 3 Months',
    title: 'Maintain for Minimum 3 Months',
    description:
      'Plant-based supplements work gradually alongside balanced meals. Continue consistently for at least 3 months.',
    icon: Calendar,
  },
] as const;

export const DailyTimelineSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-surface border-b border-forest/10">
      <Container width="wide">
        <Reveal>
          <SectionHeading
            eyebrow="How to Use"
            heading="Your Simple Daily Moringa Timeline"
            description="Two tablets a day, paired with regular meals and water."
            align="center"
          />

          <div className="relative max-w-5xl mx-auto">
            {/* Desktop Horizontal Connector */}
            <div
              className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-forest/15"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
              {TIMELINE_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className="bg-white border border-forest/10 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col items-start md:items-center md:text-center"
                  >
                    <div className="relative z-10 w-12 h-12 rounded-full bg-forest text-cream flex items-center justify-center mb-4 shadow-xs border-4 border-cream-surface">
                      <Icon className="w-5 h-5 text-sage" aria-hidden="true" />
                    </div>

                    <span className="font-mono text-xs font-semibold text-primary-green bg-sage-light/70 px-2.5 py-0.5 rounded-full mb-2.5">
                      Step {item.step} · {item.timing}
                    </span>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-forest mb-2">
                      {item.title}
                    </h3>

                    <p className="font-sans text-sm text-charcoal-muted leading-relaxed m-0">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
