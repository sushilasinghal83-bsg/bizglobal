import { useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  priority = false,
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F7FA] via-[#FFFFFF] to-[#F5F7FA] dark:from-[#0B1D33] dark:via-[#102B49] dark:to-[#0B1D33] text-[#263445] dark:text-[#FFFFFF] select-none overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 bg-arch-grid-light dark:bg-arch-grid-dark opacity-70"
        />
        <Building2 className="w-8 h-8 text-[#C9A45C] dark:text-[#E5C987] mb-2 relative z-10" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-wide text-[#0B1D33] dark:text-[#FFFFFF] relative z-10">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F5F7FA] dark:bg-[#0B1D33]">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
