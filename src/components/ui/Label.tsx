import React from 'react';
import { cn } from '../../utils/cn';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  children: React.ReactNode;
}

export const Label: React.FC<LabelProps> = ({
  required = false,
  children,
  className = '',
  ...props
}) => {
  return (
    <label
      className={cn(
        'block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5 select-none',
        className
      )}
      {...props}
    >
      {children}
      {required && <span className="text-[#9B2C2C] ml-1" aria-hidden="true">*</span>}
    </label>
  );
};

