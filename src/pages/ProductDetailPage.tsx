import React from 'react';
import { Leaf } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const ProductDetailPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Doctor Greens Organic Moringa Leaf Tablets"
      subtitle="Pure Shade-Dried Organic Moringa Oleifera"
      routePath={ROUTES.PRODUCT_MORINGA}
      icon={<Leaf className="w-8 h-8 text-forest" />}
      description="The dedicated product detail page architecture is initialized. Product imagery, nutritional breakdown, dosage guidance, and verified details will be integrated in Phase 1."
      primaryAction={{
        label: 'View Product Benefits',
        to: ROUTES.BENEFITS,
      }}
    />
  );
};

