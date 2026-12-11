import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-light-surface-container-high text-light-on-surface-variant p-gutter-md ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-gutter-xs opacity-60"
        >
          <rect x="3" y="3" width="26" height="26" stroke="currentColor" strokeWidth="1.5" />
          <line x1="3" y1="29" x2="29" y2="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {fallbackLabel ? (
          <span className="font-label text-label-sm uppercase tracking-wider text-center">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
