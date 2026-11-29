import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import type { ButtonVariant, ButtonSize } from '../../types';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'start' | 'end';
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-forest text-white border-forest hover:bg-primary-green hover:border-primary-green active:bg-forest-dark focus-visible:ring-forest shadow-xs',
  secondary:
    'bg-sage text-forest-dark border-sage hover:bg-sage-dark hover:text-white hover:border-sage-dark active:bg-forest-light focus-visible:ring-sage-dark',
  outline:
    'bg-transparent text-forest border-forest/30 hover:border-forest hover:bg-forest hover:text-white active:bg-forest-dark focus-visible:ring-forest',
  ghost:
    'bg-transparent text-forest border-transparent hover:bg-forest/5 active:bg-forest/10 focus-visible:ring-forest',
  text:
    'bg-transparent text-forest border-transparent hover:text-primary-green underline-offset-4 hover:underline p-0 focus-visible:ring-forest',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs font-semibold gap-1.5 min-h-[32px]',
  md: 'px-5 py-2.5 text-sm font-semibold gap-2 min-h-[42px]',
  lg: 'px-7 py-3 text-base font-semibold gap-2.5 min-h-[50px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'start',
  children,
  className = '',
  ...props
}) => {
  const isText = variant === 'text';
  const isDisabled = disabled || loading;

  const baseStyles = isText
    ? 'inline-flex items-center justify-center font-sans transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:no-underline'
    : 'inline-flex items-center justify-center font-sans tracking-wide rounded-full border transition-all duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

  const combinedClasses = cn(
    baseStyles,
    variantStyles[variant],
    !isText ? sizeStyles[size] : '',
    className
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        icon && iconPosition === 'start' && <span className="inline-flex shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'end' && (
        <span className="inline-flex shrink-0">{icon}</span>
      )}
    </>
  );

  if (to && !isDisabled) {
    return (
      <Link to={to} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={combinedClasses}
      disabled={isDisabled}
      aria-busy={loading}
      {...props}
    >
      {content}
    </button>
  );
};
