import React, { useId } from 'react';
import { cn } from '../../utils/cn';
import { Label } from './Label';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, icon, className = '', id, required, disabled, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError = Boolean(error);

    return (
      <div className="w-full">
        {label && (
          <Label htmlFor={inputId} required={required}>
            {label}
          </Label>
        )}

        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3.5 text-charcoal-muted pointer-events-none flex items-center justify-center">
              {icon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            required={required}
            disabled={disabled}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={
              hasError ? errorId : helperText ? helperId : undefined
            }
            className={cn(
              'w-full bg-white text-charcoal font-sans text-sm rounded-lg border px-3.5 py-2.5 transition-all duration-150 placeholder:text-charcoal-muted/50 focus:outline-none focus:ring-2 disabled:bg-cream-surface disabled:opacity-60 disabled:cursor-not-allowed',
              icon ? 'pl-10' : '',
              hasError
                ? 'border-[#9B2C2C] focus:border-[#9B2C2C] focus:ring-[#9B2C2C]/20'
                : 'border-forest/20 hover:border-forest/40 focus:border-primary-green focus:ring-primary-green/20',
              className
            )}
            {...props}
          />
        </div>

        {hasError ? (
          <p id={errorId} className="mt-1.5 text-xs text-[#9B2C2C] font-medium" role="alert">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="mt-1.5 text-xs text-charcoal-muted">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

