import React from 'react';
import { Truck } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const ShippingReturnsPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Shipping & Returns Policy"
      subtitle="Delivery Guidelines & Order Resolution"
      routePath={ROUTES.SHIPPING_RETURNS}
      icon={<Truck className="w-8 h-8 text-forest" />}
      description="Official shipping timeframes across India, logistics partners, and cancellation/refund terms will be published in accordance with Ananya Greein Foods standard operating guidelines."
      primaryAction={{
        label: 'Contact Support',
        to: ROUTES.CONTACT,
      }}
    />
  );
};

