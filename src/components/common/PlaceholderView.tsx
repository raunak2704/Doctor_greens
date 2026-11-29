import React from 'react';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ROUTES } from '../../routes/paths';

interface PlaceholderViewProps {
  title: string;
  subtitle: string;
  routePath: string;
  icon?: React.ReactNode;
  description?: string;
  primaryAction?: {
    label: string;
    to: string;
  };
}

export const PlaceholderView: React.FC<PlaceholderViewProps> = ({
  title,
  subtitle,
  routePath,
  icon,
  description = 'This route is configured as part of the Doctor Greens Phase 0 architecture foundation and is ready for Phase 1 implementation.',
  primaryAction,
}) => {
  return (
    <section className="py-12 sm:py-20 flex-1 flex items-center justify-center">
      <Container>
        <div className="max-w-2xl mx-auto text-center bg-white border border-forest/10 rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
            <Badge variant="default">Phase 1 • Design System Active</Badge>
            <span className="font-mono text-xs text-charcoal-muted bg-cream-surface px-2.5 py-1 rounded-full border border-forest/10 break-all">
              {routePath}
            </span>
          </div>

          {icon && (
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-cream-surface text-forest flex items-center justify-center border border-forest/10">
              {icon}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-serif text-forest mb-3">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-primary-green font-medium mb-4">
            {subtitle}
          </p>

          <p className="text-sm text-charcoal-muted leading-relaxed mb-8 max-w-lg mx-auto">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {primaryAction ? (
              <Button to={primaryAction.to} variant="primary">
                {primaryAction.label}
              </Button>
            ) : (
              <Button to={ROUTES.HOME} variant="primary">
                Back to Home
              </Button>
            )}

            <Button to={ROUTES.SHOP} variant="outline">
              Explore Shop
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

