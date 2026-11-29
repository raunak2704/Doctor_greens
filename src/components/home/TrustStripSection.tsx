import React from 'react';
import { Leaf, Package, ShieldCheck, Sparkles } from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../common/Reveal';

const TRUST_ITEMS = [
  {
    icon: Leaf,
    title: '1000mg Moringa Extract',
    detail: '2000mg per 2-tablet daily serving',
  },
  {
    icon: Package,
    title: '60 Tablets · 60 g Net Wt',
    detail: '1-month supply per bottle',
  },
  {
    icon: Sparkles,
    title: 'Vegan, Gluten & Soy Free',
    detail: '100% plant-based tablet format',
  },
  {
    icon: ShieldCheck,
    title: 'No Artificial Additives',
    detail: 'No artificial colours or preservatives',
  },
] as const;

export const TrustStripSection: React.FC = () => {
  return (
    <section
      id="home-trust-strip"
      className="py-6 sm:py-8 bg-forest text-cream border-b border-forest-light"
    >
      <Container width="wide">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-forest-dark/70 border border-forest-light/60 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-sage" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white m-0">{item.title}</p>
                    <p className="text-xs text-cream/75 m-0">{item.detail}</p>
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
