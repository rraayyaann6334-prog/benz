import type { Ref } from 'react';

export type VideoLoadStatus = 'loading' | 'ready' | 'error';

export interface HeroAssetProps {
  src: string;
  className?: string;
  layerRef?: Ref<HTMLDivElement>;
}

export interface BrandLogoProps extends HeroAssetProps {
  alt: string;
  width: number;
  height: number;
  isActive?: boolean;
  shineRef?: Ref<HTMLSpanElement>;
}

export interface RevealVideoProps extends HeroAssetProps {
  poster?: string;
  isActive?: boolean;
  onMetadataLoaded?: (duration: number) => void;
  onMediaError?: () => void;
}

export interface FinalHeroImageProps extends HeroAssetProps {
  alt: string;
  width: number;
  height: number;
  isActive?: boolean;
}
