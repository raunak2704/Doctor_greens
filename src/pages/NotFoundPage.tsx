import React from 'react';
import { Compass } from 'lucide-react';
import { PlaceholderView } from '../components/common/PlaceholderView';
import { ROUTES } from '../routes/paths';

export const NotFoundPage: React.FC = () => {
  return (
    <PlaceholderView
      title="Page Not Found"
      subtitle="404 — The requested path does not exist"
      routePath="404"
      icon={<Compass className="w-8 h-8 text-forest" />}
      description="The page you are looking for may have been moved or is not yet configured in this phase."
      primaryAction={{
        label: 'Return to Home',
        to: ROUTES.HOME,
      }}
    />
  );
};

