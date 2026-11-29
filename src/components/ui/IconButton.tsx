import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

export type IconButtonVariant = 'default' | 'subtle' | 'primary' | 'outline';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  to?: string;
  badge?: number | string;
  className?: string;
}

const variantStyles: Record<IconButtonVariant, string> = {
  default:
    'bg-transparent text-forest hover:bg-forest/5 active:bg-forest/10 border-transparent',
  subtle:
    'bg-cream-surface text-forest hover:bg-cream-dark active:bg-cream-dark/80 border-forest/10',
  primary:
    'bg-forest text-white hover:bg-primary-green active:bg-forest-dark border-forest shadow-xs',
  outline:
    'bg-transparent text-forest hover:bg-forest hover:text-white border-forest/30 hover:border-forest',
};

const sizeStyles: Record<IconButtonSize, { button: string; icon: string }> = {
  sm: { button: 'w-8 h-8 min-w-[32px] p-1.5', icon: 'w-4 h-4' },
  md: { button: 'w-10 h-10 min-w-[40px] p-2', icon: 'w-5 h-5' },
  lg: { button: 'w-12 h-12 min-w-[48px] p-2.5', icon: 'w-6 h-6' },
};

export const IconButton: React.FC<IconButtonProps> = ({
  'aria-label': ariaLabel,
  icon,
  variant = 'default',
  size = 'md',
  to,
  badge,
  className = '',
  disabled,
  ...props
}) => {
  const sizeConfig = sizeStyles[size];
  const combinedClasses = cn(
    'relative inline-flex items-center justify-center rounded-full border transition-all duration-200 cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2',
    variantStyles[variant],
    sizeConfig.button,
    className
  );

  const content = (
    <>
      <span className={cn('inline-flex shrink-0', sizeConfig.icon)} aria-hidden="true">
        {icon}
      </span>
      {badge !== undefined && (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-forest text-white text-[10px] font-bold flex items-center justify-center shadow-xs border-2 border-cream"
          aria-hidden="true"
        >
          {badge}
        </span>
      )}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={combinedClasses} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={combinedClasses}
      disabled={disabled}
      aria-label={ariaLabel}
      {...props}
    >
      {content}
    </button>
  );
};

