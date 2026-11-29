import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const ShopPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Doctor Greens Apothecary & Shop"
      subtitle="Pure Moringa Leaf Tablets & Plant-Based Formulations"
      routePath={ROUTES.SHOP}
      icon={<ShoppingBag className="w-8 h-8 text-forest" />}
      description="The product catalog structure will be introduced in subsequent phases with verified product specifications, pack variants, and nutritional profiles."
      primaryAction={{
        label: 'View Featured Moringa Product',
        to: ROUTES.PRODUCT_MORINGA,
      }}
    />
  );
};

