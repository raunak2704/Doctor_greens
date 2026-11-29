import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const CartPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Your Botanical Cart"
      subtitle="Cart & Order Management Framework"
      routePath={ROUTES.CART}
      icon={<ShoppingBag className="w-8 h-8 text-forest" />}
      description="Cart state management, item quantity handlers, and certified order fulfillment will be integrated alongside official product catalog data in subsequent phases. No mock checkouts are enabled in Phase 0."
      primaryAction={{
        label: 'Browse Doctor Greens Products',
        to: ROUTES.SHOP,
      }}
    />
  );
};

