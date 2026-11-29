import React from 'react';
import { FileText } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const TermsPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Terms of Service"
      subtitle="Customer Agreements & Platform Guidelines"
      routePath={ROUTES.TERMS_OF_SERVICE}
      icon={<FileText className="w-8 h-8 text-forest" />}
      description="Terms and conditions governing the purchase of products and usage of the Doctor Greens website operated by Ananya Greein Foods."
      primaryAction={{
        label: 'Return to Homepage',
        to: ROUTES.HOME,
      }}
    />
  );
};

