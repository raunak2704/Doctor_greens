import React from 'react';
import { HeartHandshake } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const AboutPage: React.FC = () => {
  return (
    <PlaceholderView
      title="About Doctor Greens"
      subtitle="Rooted in Indian Botanical Purity & Natural Healing"
      routePath={ROUTES.ABOUT}
      icon={<HeartHandshake className="w-8 h-8 text-forest" />}
      description="The Doctor Greens story, ethical sourcing practices from regional Indian farms, and commitment to unadulterated plant nutrition will be presented here in Phase 1."
      primaryAction={{
        label: 'Explore Our Standards',
        to: ROUTES.CERTIFICATIONS,
      }}
    />
  );
};

