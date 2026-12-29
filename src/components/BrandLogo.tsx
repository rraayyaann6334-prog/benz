import { forwardRef } from 'react';
import type { BrandLogoProps } from '../types/hero';

export const BrandLogo = forwardRef<HTMLImageElement, BrandLogoProps>(
  function BrandLogo(
    {
      src,
      alt,
      width,
      height,
      isActive = true,
      className = '',
      layerRef,
      shineRef,
    },
    ref,
  ) {
    return (
      <div
        ref={layerRef}
        className={`hero-layer hero-layer--logo ${isActive ? 'hero-layer--active' : ''}`}
      >
        <div className="hero-logo-frame">
          <img
            ref={ref}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="eager"
            decoding="sync"
            draggable={false}
            className={`hero-logo ${className}`.trim()}
          />
          <span className="hero-logo-shine-idle" aria-hidden="true" />
          <span
            ref={shineRef}
            className="hero-logo-shine-scroll"
            aria-hidden="true"
          />
        </div>
      </div>
    );
  },
);
