/**
 * Core Application & Design System Types for Doctor Greens
 */

export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly isExternal?: boolean;
  readonly badge?: string;
}

export interface BrandMetadata {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly contactEmail: string;
  readonly contactPhone: string;
  readonly location: string;
  readonly fssaiNumber?: string;
  readonly workingHours?: string;
}

export interface RouteMeta {
  readonly path: string;
  readonly title: string;
  readonly description: string;
}

/* UI Component Variants */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeVariant = 'default' | 'success' | 'neutral' | 'promotional';
export type BadgeSize = 'sm' | 'md';

export type ContainerWidth = 'standard' | 'wide' | 'narrow' | 'full';

export type Alignment = 'left' | 'center' | 'right';
