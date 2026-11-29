import React from 'react';
import {
  HeroSection,
  BrandIntroSection,
  FeaturedProductSection,
  BotanicalEditorialSection,
  BrandValuesSection,
  QualityInfoSection,
  FinalCtaSection,
} from '../components/home';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Section A — Hero */}
      <HeroSection />

      {/* Section B — Brand Introduction */}
      <BrandIntroSection />

      {/* Section C — Featured Product */}
      <FeaturedProductSection />

      {/* Section D — Botanical Editorial Section */}
      <BotanicalEditorialSection />

      {/* Section E — Brand Values */}
      <BrandValuesSection />

      {/* Section F — Quality & Information */}
      <QualityInfoSection />

      {/* Section G — Final CTA */}
      <FinalCtaSection />
    </div>
  );
};
