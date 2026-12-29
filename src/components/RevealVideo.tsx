import { forwardRef } from 'react';
import type { RevealVideoProps } from '../types/hero';

export const RevealVideo = forwardRef<HTMLVideoElement, RevealVideoProps>(
  function RevealVideo(
    {
      src,
      poster,
      isActive = false,
      onMetadataLoaded,
      onMediaError,
      className = '',
      layerRef,
    },
    ref,
  ) {
    return (
      <div
        ref={layerRef}
        className={`hero-layer hero-layer--video ${isActive ? 'hero-layer--active' : ''}`}
      >
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          onLoadedMetadata={(event) => {
            onMetadataLoaded?.(event.currentTarget.duration);
          }}
          onError={() => {
            onMediaError?.();
          }}
          className={`hero-video ${className}`.trim()}
        />
      </div>
    );
  },
);
