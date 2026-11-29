import React from 'react';
import { Sparkles } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const BenefitsPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Nutritional Science & Benefits"
      subtitle="Holistic Vitality Powered by the Miracle Tree"
      routePath={ROUTES.BENEFITS}
      icon={<Sparkles className="w-8 h-8 text-forest" />}
      description="Detailed botanical and nutritional profiles of Moringa Oleifera—including natural antioxidants, plant protein, iron, and bioavailable vitamins—will be populated in Phase 1 based on authentic brand documentation."
      primaryAction={{
        label: 'View Certifications',
        to: ROUTES.CERTIFICATIONS,
      }}
    />
  );
};

