import React, { useState } from 'react';
import { Leaf } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface BotanicalImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  containerClassName?: string;
  imageFit?: 'cover' | 'contain';
}

export const BotanicalImage: React.FC<BotanicalImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackLabel = 'Doctor Greens Botanical Visual',
  imageFit = 'cover',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-cream-surface rounded-xl border border-forest/10 flex items-center justify-center',
        containerClassName
      )}
    >
      {/* Loading placeholder skeleton */}
      {!isLoaded && !hasError && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-cream via-cream-surface to-cream animate-pulse"
          aria-hidden="true"
        />
      )}

      {/* Actual image */}
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={cn(
            'w-full h-full transition-opacity duration-300',
            imageFit === 'contain' ? 'object-contain' : 'object-cover',
            isLoaded ? 'opacity-100' : 'opacity-0',
            className
          )}
          {...props}
        />
      ) : null}

      {/* Fallback presentation if image fails or is unavailable */}
      {hasError || !src ? (
        <div
          className="w-full h-full min-h-[220px] p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-cream-surface to-cream"
          role="img"
          aria-label={alt || fallbackLabel}
        >
          <div className="w-14 h-14 rounded-full bg-sage-light text-forest flex items-center justify-center mb-3 shadow-xs border border-forest/10">
            <Leaf className="w-7 h-7 text-primary-green" aria-hidden="true" />
          </div>
          <span className="font-serif text-lg text-forest font-semibold">Doctor Greens</span>
          <span className="text-xs text-charcoal-muted mt-1 max-w-xs">
            {fallbackLabel}
          </span>
        </div>
      ) : null}
    </div>
  );
};

