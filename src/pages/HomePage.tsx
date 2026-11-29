import React from 'react';
import { useDocumentTitle } from '../hooks';
import {
  HeroSection,
  TrustStripSection,
  WhyChooseUsSection,
  FeaturedProductSection,
  LeafToRoutineSection,
  DailyTimelineSection,
  QualityInfoSection,
  FaqPreviewSection,
  DisclaimerSection,
  FinalCtaSection,
} from '../components/home';

export const HomePage: React.FC = () => {
  useDocumentTitle(
    'Pure Moringa Nutrition, Made Simple',
    'Doctor Greens Moringa Tablets — 60 plant-based tablets (1000mg Moringa oleifera leaf extract per tablet) for daily wellness routines.'
  );

  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustStripSection />
      <WhyChooseUsSection />
      <FeaturedProductSection />
      <LeafToRoutineSection />
      <DailyTimelineSection />
      <QualityInfoSection />
      <FaqPreviewSection />
      <DisclaimerSection />
      <FinalCtaSection />
    </div>
  );
};
