import { useRef } from 'react';
import { HERO_ASSETS } from '../constants/assets';
import { useScrollScrubVideo } from '../hooks/useScrollScrubVideo';
import { BrandLogo } from './BrandLogo';
import { FinalHeroImage } from './FinalHeroImage';
import { HeroOverlay } from './HeroOverlay';
import { RevealVideo } from './RevealVideo';
import '../styles/hero.css';

export function HeroStage() {
  const stageRef = useRef<HTMLElement>(null);
  const logoLayerRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);
  const videoLayerRef = useRef<HTMLDivElement>(null);
  const finalLayerRef = useRef<HTMLDivElement>(null);
  const overlayLayerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finalImageRef = useRef<HTMLImageElement>(null);

  const { status, errorMessage } = useScrollScrubVideo({
    stageRef,
    logoLayerRef,
    shineRef,
    videoLayerRef,
    finalLayerRef,
    overlayLayerRef,
    videoRef,
    finalImageRef,
  });

  return (
    <section
      id="hero"
      ref={stageRef}
      className="hero-stage"
      aria-label="Mercedes-Benz Hero"
      aria-busy={status === 'loading'}
    >
      <FinalHeroImage
        ref={finalImageRef}
        layerRef={finalLayerRef}
        src={HERO_ASSETS.finalImage.src}
        alt={HERO_ASSETS.finalImage.alt}
        width={HERO_ASSETS.finalImage.width}
        height={HERO_ASSETS.finalImage.height}
        isActive={false}
      />

      <HeroOverlay layerRef={overlayLayerRef} isActive={false} />

      <RevealVideo
        ref={videoRef}
        layerRef={videoLayerRef}
        src={HERO_ASSETS.animationVideo.src}
        poster={HERO_ASSETS.animationVideo.poster}
        isActive={false}
      />

      <BrandLogo
        ref={logoRef}
        layerRef={logoLayerRef}
        shineRef={shineRef}
        src={HERO_ASSETS.logo.src}
        alt={HERO_ASSETS.logo.alt}
        width={HERO_ASSETS.logo.width}
        height={HERO_ASSETS.logo.height}
        isActive={true}
      />

      {status === 'error' && errorMessage && (
        <p className="hero-status-error" role="alert">
          {errorMessage}
        </p>
      )}
    </section>
  );
}
