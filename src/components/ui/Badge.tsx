import React from 'react';
import { cn } from '../../utils/cn';
import type { BadgeVariant, BadgeSize } from '../../types';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-sage-light text-forest border-sage/40',
  success: 'bg-[#E7EFE1] text-[#20533B] border-[#7F9F60]/40',
  neutral: 'bg-cream-dark text-charcoal border-cream-dark/60',
  promotional: 'bg-forest text-cream border-forest-light',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-[11px] gap-1',
  md: 'px-3.5 py-1 text-xs gap-1.5',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  icon,
  children,
  className = '',
  ...props
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center font-sans font-semibold uppercase tracking-wider rounded-full border transition-colors select-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
