import React from 'react';
import { Shield } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Privacy Policy"
      subtitle="Data Protection & Customer Confidentiality"
      routePath={ROUTES.PRIVACY_POLICY}
      icon={<Shield className="w-8 h-8 text-forest" />}
      description="Information regarding customer data handling, order processing security, and communications privacy under Ananya Greein Foods will be set forth here."
      primaryAction={{
        label: 'Return to Homepage',
        to: ROUTES.HOME,
      }}
    />
  );
};

