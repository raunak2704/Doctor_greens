import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const CertificationsPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Certifications & Quality Standards"
      subtitle="Regulatory Information & Production Standards"
      routePath={ROUTES.CERTIFICATIONS}
      icon={<ShieldCheck className="w-8 h-8 text-forest" />}
      description="Official certifications and production documentation for Doctor Greens (operated by Ananya Greein Foods) will be published here upon independent documentation review in subsequent phases."
      primaryAction={{
        label: 'Contact Support',
        to: ROUTES.CONTACT,
      }}
    />
  );
};

