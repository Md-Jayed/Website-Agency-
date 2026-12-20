import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { DEMO_IMAGES, type DemoImageKey } from '../data/demoImages';

export interface DemoImageProps {
  imageKey: DemoImageKey;
  alt: string;
  /** Optional Tailwind aspect ratio class (e.g. "aspect-[4/3]", "aspect-[16/10]") */
  aspectClass?: string;
  /** Container classes (rounding, borders, width/height) */
  className?: string;
  /** Extra classes forwarded to the underlying <img> */
  imgClassName?: string;
  /** Disable lazy loading for above-the-fold hero images */
  eager?: boolean;
  /** Custom gradient classes for the loading/error state */
  placeholderClassName?: string;
}

/**
 * Reusable image component backed strictly by src/data/demoImages.ts.
 * Supports local paths ("/demo-images/...") and external URLs ("https://...").
 * - Prevents layout shift via reserved aspect/dimensions
 * - Shows a soft gradient placeholder while loading
 * - Shows a tasteful gradient + icon fallback if loading fails
 */
export function DemoImage({
  imageKey,
  alt,
  aspectClass = '',
  className = '',
  imgClassName = '',
  eager = false,
  placeholderClassName = 'from-[#18221E]/10 via-[#18221E]/5 to-[#18221E]/15',
}: DemoImageProps) {
  const src = DEMO_IMAGES[imageKey];
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const isLoaded = loadedSrc === src;
  const hasError = failedSrc === src;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${placeholderClassName} ${aspectClass} ${className}`}
    >
      {/* Soft loading shimmer placeholder until image loads */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/25 via-transparent to-black/10"
        />
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-200/70 via-slate-100/80 to-slate-200/70 p-4 text-slate-500"
        >
          <ImageIcon className="h-7 w-7 opacity-60" aria-hidden="true" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
