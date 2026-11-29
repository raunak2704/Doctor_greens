import React from 'react';
import { cn } from '../../utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  icon?: React.ReactNode;
  spacing?: 'sm' | 'md' | 'lg';
  variant?: 'subtle' | 'standard' | 'strong';
}

const spacingStyles = {
  sm: 'my-4',
  md: 'my-8',
  lg: 'my-12',
};

const borderStyles = {
  subtle: 'border-forest/5',
  standard: 'border-forest/10',
  strong: 'border-forest/20',
};

export const Divider: React.FC<DividerProps> = ({
  label,
  icon,
  spacing = 'md',
  variant = 'standard',
  className = '',
  ...props
}) => {
  if (label || icon) {
    return (
      <div
        className={cn('relative flex items-center justify-center w-full', spacingStyles[spacing], className)}
        role="separator"
        {...props}
      >
        <div className={cn('absolute inset-0 flex items-center')} aria-hidden="true">
          <div className={cn('w-full border-t', borderStyles[variant])} />
        </div>
        <div className="relative bg-cream px-3 text-xs font-semibold uppercase tracking-wider text-charcoal-muted flex items-center gap-1.5 select-none">
          {icon && <span className="inline-flex text-primary-green">{icon}</span>}
          {label && <span>{label}</span>}
        </div>
      </div>
    );
  }

  return (
    <hr
      className={cn('w-full border-t border-0', borderStyles[variant], spacingStyles[spacing], className)}
      role="separator"
      {...props}
    />
  );
};

