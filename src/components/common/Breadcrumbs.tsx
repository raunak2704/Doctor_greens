import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ROUTES } from '../../routes/paths';

export interface BreadcrumbItem {
  readonly label: string;
  readonly to?: string;
}

export const Breadcrumbs: React.FC<{ items: readonly BreadcrumbItem[]; className?: string }> = ({
  items,
  className = '',
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-charcoal-muted list-none p-0 m-0">
        <li>
          <Link to={ROUTES.HOME} className="hover:text-forest transition-colors font-medium">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5 min-w-0">
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-light shrink-0" aria-hidden="true" />
            {item.to ? (
              <Link to={item.to} className="hover:text-forest transition-colors font-medium truncate">
                {item.label}
              </Link>
            ) : (
              <span className="text-forest font-semibold truncate" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
