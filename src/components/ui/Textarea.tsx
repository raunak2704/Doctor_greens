import React, { useId } from 'react';
import { cn } from '../../utils/cn';
import { Label } from './Label';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helperText, error, className = '', id, required, disabled, rows = 4, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;

    const hasError = Boolean(error);

    return (
      <div className="w-full">
        {label && (
          <Label htmlFor={textareaId} required={required}>
            {label}
          </Label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          required={required}
          disabled={disabled}
          rows={rows}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={
            hasError ? errorId : helperText ? helperId : undefined
          }
          className={cn(
            'w-full bg-white text-charcoal font-sans text-sm rounded-lg border px-3.5 py-2.5 transition-all duration-150 placeholder:text-charcoal-muted/50 focus:outline-none focus:ring-2 disabled:bg-cream-surface disabled:opacity-60 disabled:cursor-not-allowed resize-y',
            hasError
              ? 'border-[#9B2C2C] focus:border-[#9B2C2C] focus:ring-[#9B2C2C]/20'
              : 'border-forest/20 hover:border-forest/40 focus:border-primary-green focus:ring-primary-green/20',
            className
          )}
          {...props}
        />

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

Textarea.displayName = 'Textarea';

