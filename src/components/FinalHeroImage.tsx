import { forwardRef } from 'react';
import type { FinalHeroImageProps } from '../types/hero';

export const FinalHeroImage = forwardRef<
  HTMLImageElement,
  FinalHeroImageProps
>(function FinalHeroImage(
  { src, alt, width, height, isActive = false, className = '', layerRef },
  ref,
) {
  return (
    <div
      ref={layerRef}
      className={`hero-layer hero-layer--final ${isActive ? 'hero-layer--active' : ''}`}
    >
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="eager"
        decoding="sync"
        draggable={false}
        className={`hero-final-image ${className}`.trim()}
      />
    </div>
  );
});
