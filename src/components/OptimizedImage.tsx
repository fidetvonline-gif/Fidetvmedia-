import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackText?: string;
}

function getInitials(text?: string): string {
  if (!text) return 'FT';
  const cleaned = text.replace(/[^a-zA-Z0-9\s]/g, ' ').trim();
  if (!cleaned) return 'FT';
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

export default function OptimizedImage({
  src,
  fallbackSrc,
  fallbackText,
  className,
  alt,
  ...props
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);

  useEffect(() => {
    setError(false);
    setFallbackError(false);
    setIsLoaded(false);
  }, [src, fallbackSrc]);

  const activeSrc = !error && src ? src : !fallbackError && fallbackSrc ? fallbackSrc : '';
  const showInitials = !activeSrc;
  const initials = getInitials(fallbackText || alt);

  return (
    <div className={cn('relative overflow-hidden bg-[#171D27]', className)}>
      {showInitials ? (
        <div
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-[#171D27] border border-[#1E242E] text-[#F5F7FA] font-display font-semibold text-sm tracking-tight select-none"
        >
          {initials}
        </div>
      ) : (
        <img
          src={activeSrc}
          alt={alt}
          className={cn(
            'w-full h-full object-cover transition-opacity duration-150 ease-out',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            if (!error && src && fallbackSrc) {
              setError(true);
            } else {
              setError(true);
              setFallbackError(true);
            }
          }}
          {...props}
        />
      )}
    </div>
  );
}
