import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Badge } from './Badge';
import type { Alignment } from '../../types';

export interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowBadge?: boolean;
  heading: string;
  headingAs?: 'h1' | 'h2' | 'h3';
  description?: string;
  align?: Alignment;
  actionLink?: {
    label: string;
    to: string;
  };
  className?: string;
}

const alignStyles: Record<Alignment, { wrapper: string; text: string; maxW: string }> = {
  left: {
    wrapper: 'text-left items-start',
    text: 'text-left',
    maxW: 'max-w-2xl',
  },
  center: {
    wrapper: 'text-center items-center mx-auto',
    text: 'text-center',
    maxW: 'max-w-2xl mx-auto',
  },
  right: {
    wrapper: 'text-right items-end ml-auto',
    text: 'text-right',
    maxW: 'max-w-2xl ml-auto',
  },
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  eyebrowBadge = false,
  heading,
  headingAs: HeadingTag = 'h2',
  description,
  align = 'center',
  actionLink,
  className = '',
}) => {
  const currentAlign = alignStyles[align];

  return (
    <div className={cn('flex flex-col mb-10 md:mb-14', currentAlign.wrapper, className)}>
      {eyebrow && (
        <div className="mb-3">
          {eyebrowBadge ? (
            <Badge variant="default" size="sm">
              {eyebrow}
            </Badge>
          ) : (
            <span className="font-label text-primary-green tracking-widest text-[11px] block">
              {eyebrow}
            </span>
          )}
        </div>
      )}

      <HeadingTag className={cn('font-h2 text-forest tracking-tight leading-tight', currentAlign.text)}>
        {heading}
      </HeadingTag>

      {description && (
        <p className={cn('mt-3.5 font-body-reg text-charcoal-muted leading-relaxed', currentAlign.maxW)}>
          {description}
        </p>
      )}

      {actionLink && (
        <div className="mt-4">
          <Link
            to={actionLink.to}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-primary-green transition-colors group"
          >
            <span>{actionLink.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
};

