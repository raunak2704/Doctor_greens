import React from 'react';
import { cn } from '../../utils/cn';
import type { ContainerWidth } from '../../types';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  width?: ContainerWidth;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'nav';
}

const widthStyles: Record<ContainerWidth, string> = {
  standard: 'container-standard',
  wide: 'container-wide',
  narrow: 'container-narrow',
  full: 'container-full',
};

export const Container: React.FC<ContainerProps> = ({
  children,
  width = 'standard',
  className = '',
  as: Component = 'div',
  ...props
}) => {
  return (
    <Component className={cn(widthStyles[width], className)} {...props}>
      {children}
    </Component>
  );
};
