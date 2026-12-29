import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { VideoLoadStatus } from '../types/hero';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const SEEK_THRESHOLD_SECONDS = 0.015;
const VIDEO_START_TIME_SECONDS = 0.001;
const END_TIME_EPSILON = 0.01;
const SCRUB_SMOOTHING_SECONDS = 0.85;

function getScrollDistance(): number {
  const isCompact = window.innerWidth < 768;
  const multiplier = isCompact ? 4.5 : 6.5;
  const minimum = isCompact ? 3200 : 4800;
  return Math.max(window.innerHeight * multiplier, minimum);
}

interface UseScrollScrubVideoOptions {
  stageRef: RefObject<HTMLElement | null>;
  logoLayerRef: RefObject<HTMLDivElement | null>;
  shineRef: RefObject<HTMLSpanElement | null>;
  videoLayerRef: RefObject<HTMLDivElement | null>;
  finalLayerRef: RefObject<HTMLDivElement | null>;
  overlayLayerRef: RefObject<HTMLDivElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  finalImageRef: RefObject<HTMLImageElement | null>;
}

interface UseScrollScrubVideoResult {
  status: VideoLoadStatus;
  duration: number | null;
  errorMessage: string | null;
}

function needsSeek(
  currentTime: number,
  desiredTime: number,
  minTime: number,
  maxTime: number,
): boolean {
  if (desiredTime === minTime && Math.abs(currentTime - minTime) > 0.005) {
    return true;
  }
  if (desiredTime === maxTime && Math.abs(currentTime - maxTime) > 0.005) {
    return true;
  }
  return Math.abs(currentTime - desiredTime) >= SEEK_THRESHOLD_SECONDS;
}

/**
 * Coordinates one continuous GSAP ScrollTrigger hero timeline with luxury-grade
 * scrub inertia and single-frame All-I video seeking:
 * 1. Centered Mercedes logo on black with a subtle metallic light sweep
 * 2. Shine sweep and logo fade directly into the cinematic animation video
 * 3. Smooth scroll-scrubbed forward/reverse 360° playback across full duration
 * 4. Seamless opacity crossfade into the preloaded final hero photograph
 * 5. Interactive interface controls over the established hero scene
 */
export function useScrollScrubVideo({
  stageRef,
  logoLayerRef,
  shineRef,
  videoLayerRef,
  finalLayerRef,
  overlayLayerRef,
  videoRef,
  finalImageRef,
}: UseScrollScrubVideoOptions): UseScrollScrubVideoResult {
  const [status, setStatus] = useState<VideoLoadStatus>('loading');
  const [duration, setDuration] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const targetTimeRef = useRef(VIDEO_START_TIME_SECONDS);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const finalImgEl = finalImageRef.current;
    if (finalImgEl && typeof finalImgEl.decode === 'function') {
      finalImgEl.decode().catch(() => {});
    }
  }, [finalImageRef]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.pause();
    videoEl.muted = true;

    const applyReadyMetadata = () => {
      if (
        videoEl.readyState >= HTMLMediaElement.HAVE_METADATA &&
        Number.isFinite(videoEl.duration) &&
        videoEl.duration > 0
      ) {
        if (videoEl.currentTime < VIDEO_START_TIME_SECONDS) {
          videoEl.currentTime = VIDEO_START_TIME_SECONDS;
        }
        setDuration(videoEl.duration);
        setStatus('ready');
        setErrorMessage(null);
        return true;
      }
      return false;
    };

    const handleLoadedMetadata = () => {
      applyReadyMetadata();
    };

    const handleVideoError = () => {
      const code = videoEl.error?.code;
      setStatus('error');
      setErrorMessage(
        code
          ? `Unable to load video (media error code ${code}).`
          : 'Unable to load video.',
      );
    };

    if (videoEl.error) {
      handleVideoError();
      return;
    }

    if (!applyReadyMetadata()) {
      videoEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    }
    videoEl.addEventListener('error', handleVideoError);

    return () => {
      videoEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoEl.removeEventListener('error', handleVideoError);
    };
  }, [videoRef]);

  useEffect(() => {
    const stageEl = stageRef.current;
    const logoLayerEl = logoLayerRef.current;
    const shineEl = shineRef.current;
    const videoLayerEl = videoLayerRef.current;
    const finalLayerEl = finalLayerRef.current;
    const overlayLayerEl = overlayLayerRef.current;
    const videoEl = videoRef.current;

    if (
      status !== 'ready' ||
      duration === null ||
      !stageEl ||
      !logoLayerEl ||
      !shineEl ||
      !videoLayerEl ||
      !finalLayerEl ||
      !overlayLayerEl ||
      !videoEl
    ) {
      return;
    }

    videoEl.pause();

    const minTime = Math.min(VIDEO_START_TIME_SECONDS, duration * 0.05);
    const maxTime = Math.max(minTime, duration - END_TIME_EPSILON);

    const cancelScheduledSeek = () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    const applySeek = () => {
      rafIdRef.current = null;
      const desiredTime = Math.min(
        maxTime,
        Math.max(minTime, targetTimeRef.current),
      );

      if (!needsSeek(videoEl.currentTime, desiredTime, minTime, maxTime)) {
        return;
      }

      if (videoEl.seeking) {
        return;
      }

      videoEl.currentTime = desiredTime;
    };

    const scheduleSeek = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(applySeek);
    };

    const handleSeeked = () => {
      const desiredTime = Math.min(
        maxTime,
        Math.max(minTime, targetTimeRef.current),
      );
      if (needsSeek(videoEl.currentTime, desiredTime, minTime, maxTime)) {
        scheduleSeek();
      }
    };

    videoEl.addEventListener('seeked', handleSeeked);

    const ctx = gsap.context(() => {
      const videoState = { time: minTime };

      gsap.set(logoLayerEl, { autoAlpha: 1 });
      gsap.set(videoLayerEl, { autoAlpha: 0 });
      gsap.set(finalLayerEl, { autoAlpha: 0 });
      gsap.set(overlayLayerEl, { autoAlpha: 0 });
      gsap.set(shineEl, { xPercent: -115 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: SCRUB_SMOOTHING_SECONDS,
          anticipatePin: 1,
          refreshPriority: 10,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          targetTimeRef.current = videoState.time;
          scheduleSeek();
        },
      });

      // Stage 2: Metallic shine moves across the logo, then logo fades seamlessly into video frame 1
      timeline.to(
        shineEl,
        { xPercent: 120, duration: 0.08, ease: 'power1.inOut' },
        0,
      );

      timeline.to(
        videoLayerEl,
        { autoAlpha: 1, duration: 0.075, ease: 'sine.inOut' },
        0.015,
      );

      timeline.to(
        logoLayerEl,
        { autoAlpha: 0, duration: 0.105, ease: 'power2.inOut' },
        0.025,
      );

      // Stage 3: Map complete video duration smoothly across scroll progress
      timeline.to(
        videoState,
        { time: duration, duration: 0.925, ease: 'none' },
        0.02,
      );

      // Stage 4: Gentle seamless opacity crossfade into the preloaded hero image
      timeline.to(
        finalLayerEl,
        { autoAlpha: 1, duration: 0.043, ease: 'power1.inOut' },
        0.945,
      );

      // Stage 5: Reveal interactive interface layer over the established hero scene
      timeline.to(
        overlayLayerEl,
        { autoAlpha: 1, duration: 0.03, ease: 'power2.out' },
        0.97,
      );
    }, stageRef);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => {
      cancelScheduledSeek();
      videoEl.removeEventListener('seeked', handleSeeked);
      ctx.revert();
    };
  }, [
    status,
    duration,
    stageRef,
    logoLayerRef,
    shineRef,
    videoLayerRef,
    finalLayerRef,
    overlayLayerRef,
    videoRef,
  ]);

  return { status, duration, errorMessage };
}
