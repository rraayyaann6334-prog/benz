import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_ASSETS } from '../constants/assets';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceChapter {
  range: [number, number];
  code: string;
  title: string;
  detail: string;
}

const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    range: [0, 0.13],
    code: '01 / 05',
    title: 'Rear Haunch & LED Taillight',
    detail: 'Flared Matte Black arches frame the illuminated rear optical signature and forged wheels.',
  },
  {
    range: [0.13, 0.37],
    code: '02 / 05',
    title: 'Front Halo Optics & AMG Badge',
    detail: 'Circular LED daytime rings ignite beside the vertical Panamericana grille and machined tailgate emblem.',
  },
  {
    range: [0.37, 0.68],
    code: '03 / 05',
    title: 'Open Door Entry & Cockpit Craft',
    detail: 'Ambient cockpit illumination reveals the widescreen displays, steering wheel contour, and seat controls.',
  },
  {
    range: [0.68, 0.84],
    code: '04 / 05',
    title: 'Spare Wheel Cover & V8 Biturbo',
    detail: 'Iconic rear spare wheel carrier transitions into the satin chrome V8 BITURBO fender insignia.',
  },
  {
    range: [0.84, 1.01],
    code: '05 / 05',
    title: 'Illuminated ///AMG Threshold',
    detail: 'Stealth showroom reflections resolve onto the backlit brushed metal AMG doorsill.',
  },
];

function getChapterIndex(progress: number): number {
  const idx = EXPERIENCE_CHAPTERS.findIndex(
    (ch) => progress >= ch.range[0] && progress < ch.range[1],
  );
  return idx >= 0 ? idx : EXPERIENCE_CHAPTERS.length - 1;
}

export function AmgExperiencePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const endingRef = useRef<HTMLElement>(null);

  const targetTimeRef = useRef(0.01);
  const rafRef = useRef<number | null>(null);

  const [duration, setDuration] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  // Subtle opening fade-in (skipped when reduced motion is enabled)
  useEffect(() => {
    const el = openingRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.amg-exp-open-fade',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: 'power2.out' },
      );
    }, openingRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Wait for video metadata
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.pause();
    videoEl.muted = true;

    const applyReady = () => {
      if (
        videoEl.readyState >= HTMLMediaElement.HAVE_METADATA &&
        Number.isFinite(videoEl.duration) &&
        videoEl.duration > 0
      ) {
        videoEl.currentTime = 0.01;
        setDuration(videoEl.duration);
        setLoadError(null);
        return true;
      }
      return false;
    };

    const onMeta = () => applyReady();
    const onErr = () =>
      setLoadError('Unable to load Mercedes-AMG Experience showcase video.');

    if (!applyReady()) {
      videoEl.addEventListener('loadedmetadata', onMeta);
    }
    videoEl.addEventListener('error', onErr);

    return () => {
      videoEl.removeEventListener('loadedmetadata', onMeta);
      videoEl.removeEventListener('error', onErr);
    };
  }, []);

  // Scroll-controlled scrubbing once metadata is available
  useEffect(() => {
    const stageEl = stageRef.current;
    const videoEl = videoRef.current;
    if (reducedMotion || duration === null || !stageEl || !videoEl) return;

    videoEl.pause();
    const minTime = 0.001;
    const maxTime = Math.max(minTime, duration - 0.01);

    const cancelSeek = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const applySeek = () => {
      rafRef.current = null;
      const desired = Math.min(maxTime, Math.max(minTime, targetTimeRef.current));
      if (videoEl.seeking || Math.abs(videoEl.currentTime - desired) < 0.015) {
        return;
      }
      videoEl.currentTime = desired;
    };

    const scheduleSeek = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(applySeek);
    };

    const handleSeeked = () => {
      const desired = Math.min(maxTime, Math.max(minTime, targetTimeRef.current));
      if (Math.abs(videoEl.currentTime - desired) >= 0.015) {
        scheduleSeek();
      }
    };

    videoEl.addEventListener('seeked', handleSeeked);

    const ctx = gsap.context(() => {
      const scrubState = { time: minTime };
      const distance = window.innerWidth < 768 ? 3600 : 5200;

      gsap.to(scrubState, {
        time: maxTime,
        ease: 'none',
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: `+=${distance}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
            setActiveChapter(getChapterIndex(self.progress));
          },
        },
        onUpdate: () => {
          targetTimeRef.current = scrubState.time;
          scheduleSeek();
        },
      });
    }, stageRef);

    ScrollTrigger.refresh();

    return () => {
      cancelSeek();
      videoEl.removeEventListener('seeked', handleSeeked);
      ctx.revert();
    };
  }, [duration, reducedMotion]);

  const jumpToChapter = (chapterIndex: number) => {
    const videoEl = videoRef.current;
    if (!videoEl || !duration) return;
    const targetProgress = EXPERIENCE_CHAPTERS[chapterIndex].range[0] + 0.05;
    videoEl.currentTime = Math.min(duration - 0.05, duration * targetProgress);
    setActiveChapter(chapterIndex);
    setScrollProgress(targetProgress);
  };

  const chapter = EXPERIENCE_CHAPTERS[activeChapter] ?? EXPERIENCE_CHAPTERS[0];

  return (
    <div ref={pageRef} className="amg-exp-page">
      {/* 1. Cinematic Opening */}
      <section
        ref={openingRef}
        className="amg-exp-opening"
        aria-label="The AMG Experience Opening"
      >
        <div className="amg-exp-open-inner">
          <p className="amg-exp-eyebrow amg-exp-open-fade">
            AFFALTERBACH CINEMA ARCHIVE
          </p>
          <h1 className="amg-exp-headline amg-exp-open-fade">
            THE AMG EXPERIENCE
          </h1>
          <p className="amg-exp-sub amg-exp-open-fade">
            A NEW DIMENSION OF PERFORMANCE
          </p>
          <span className="amg-exp-cue amg-exp-open-fade">
            {reducedMotion
              ? 'SELECT A CHAPTER BELOW TO EXPLORE'
              : 'SCROLL TO INITIATE SEQUENCE'}
          </span>
        </div>
      </section>

      {/* 2. Scroll-Controlled Video Stage */}
      <section
        ref={stageRef}
        id="amg-experience-stage"
        className="amg-exp-stage"
        aria-label="Scroll-Controlled Mercedes-AMG G 63 Reveal"
      >
        <div className="amg-exp-video-wrap">
          <video
            ref={videoRef}
            src={HERO_ASSETS.experienceVideo.src}
            poster={HERO_ASSETS.experienceVideo.poster}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className="amg-exp-video"
          />

          {loadError && (
            <p className="amg-exp-error" role="alert">
              {loadError}
            </p>
          )}
        </div>

        <aside className="amg-exp-hud" aria-label="Sequence telemetry">
          <div className="amg-exp-hud-card">
            <span className="amg-exp-hud-code">{chapter.code} · STEALTH G 63 STUDY</span>
            <h2 className="amg-exp-hud-title">{chapter.title}</h2>
            <p className="amg-exp-hud-detail">{chapter.detail}</p>
            <div className="amg-exp-progress-track" aria-hidden="true">
              <div
                className="amg-exp-progress-fill"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>

            {reducedMotion && (
              <div className="amg-exp-reduced-controls">
                {EXPERIENCE_CHAPTERS.map((item, idx) => (
                  <button
                    key={item.code}
                    type="button"
                    className={`era-filter-btn ${idx === activeChapter ? 'era-filter-btn--active' : ''}`}
                    onClick={() => jumpToChapter(idx)}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>

      {/* 3. Full-Screen Ending Presentation */}
      <section
        ref={endingRef}
        className="amg-exp-ending"
        aria-label="Engineered To Excite"
      >
        <div className="amg-exp-ending-inner">
          <p className="amg-exp-eyebrow">MERCEDES-AMG · AFFALTERBACH</p>
          <h2 className="amg-exp-ending-title">ENGINEERED TO EXCITE.</h2>
          <p className="amg-exp-ending-sub">
            Performance is not simply measured. It is experienced.
          </p>
          <Link to="/collection?era=modern" className="amg-exp-cta">
            EXPLORE THE AMG COLLECTION →
          </Link>
        </div>
      </section>
    </div>
  );
}
