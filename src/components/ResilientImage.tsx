import { useState } from 'react';
import { Flame, UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'photo' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'photo',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (variant === 'logo') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`${className} bg-dark-surface-container flex flex-col items-center justify-center text-center p-2`}
        >
          <Flame className="w-6 h-6 text-ember-red mb-1" aria-hidden="true" />
          <span className="font-display text-xs uppercase tracking-wider text-dark-on-surface leading-tight">
            Asadero del Valle
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-dark-surface-container via-dark-surface-container-low to-dark-primary-container/40 flex flex-col items-center justify-center gap-2 p-6 text-center`}
      >
        <UtensilsCrossed className="w-8 h-8 text-dark-secondary" aria-hidden="true" />
        <span className="font-title font-bold text-sm text-dark-on-surface tracking-wide">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
