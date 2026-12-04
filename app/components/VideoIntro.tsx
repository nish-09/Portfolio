'use client';

import dynamic from 'next/dynamic';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { gsap } from 'gsap';
import { useSiteReady } from './SitePreloader';
import { useLenis, scrollToSection } from './SmoothScroll';
import { SITE_CONFIG } from '@/config/site.config';
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/use-media-query';
import styles from './VideoIntro.module.css';

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false });

const DESKTOP_VIDEO_SRC = '/videos/talking-head.mp4';
const MOBILE_VIDEO_SRC = '/videos/mobile.mp4';
const DESKTOP_POSTER_SRC = '/videos/poster-desktop.webp';
const MOBILE_POSTER_SRC = '/videos/poster-mobile.webp';

const IconChevronDown = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function VideoIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientRef = useRef<HTMLVideoElement>(null);
  const mainRef = useRef<HTMLVideoElement>(null);
  const hasLeftHeroRef = useRef(false);
  const hasStartedRef = useRef(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [manualPlayRequested, setManualPlayRequested] = useState(false);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobileViewport = useMediaQuery(
    '(max-width: 768px), (max-aspect-ratio: 9/16)',
    false,
  );
  const videoSrc = isMobileViewport ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
  const posterSrc = isMobileViewport ? MOBILE_POSTER_SRC : DESKTOP_POSTER_SRC;
  const [fallbackDesktop, setFallbackDesktop] = useState(false);
  const activeVideoSrc = fallbackDesktop ? DESKTOP_VIDEO_SRC : videoSrc;
  const isMobileVideo = activeVideoSrc === MOBILE_VIDEO_SRC;

  const siteReady = useSiteReady();
  const lenis = useLenis();

  const isDataSaverOrReduced = useCallback(() => {
    if (prefersReducedMotion) return true;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    return Boolean(nav.connection?.saveData);
  }, [prefersReducedMotion]);

  const startVideos = useCallback(() => {
    const main = mainRef.current;
    const ambient = ambientRef.current;
    if (!main || !shouldLoadVideo) return;

    main.muted = isMobileVideo;
    main.volume = 1;
    main.currentTime = 0;
    void main.play().catch(() => {
      main.muted = true;
      void main.play().catch(() => undefined);
    });
    if (ambient) {
      ambient.currentTime = 0;
      void ambient.play().catch(() => undefined);
    }
    hasStartedRef.current = true;
  }, [isMobileVideo, shouldLoadVideo]);

  useEffect(() => {
    if (!siteReady || shouldLoadVideo) return;
    // Never autoplay heavy video on mobile, data-saver, or reduced-motion connections.
    if (isMobileViewport || isDataSaverOrReduced()) return;

    const triggerLoad = () => setShouldLoadVideo(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(triggerLoad, { timeout: 900 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(triggerLoad, 350);
    return () => globalThis.clearTimeout(timer);
  }, [siteReady, shouldLoadVideo, isMobileViewport, isDataSaverOrReduced]);

  const handleVideoError = useCallback(() => {
    if (activeVideoSrc !== DESKTOP_VIDEO_SRC) {
      setFallbackDesktop(true);
    }
  }, [activeVideoSrc]);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    if (!manualPlayRequested && (isMobileViewport || isDataSaverOrReduced())) return;
    startVideos();
  }, [shouldLoadVideo, manualPlayRequested, isMobileViewport, isDataSaverOrReduced, startVideos, activeVideoSrc]);

  useEffect(() => {
    if (!siteReady || !sectionRef.current || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl
        .fromTo(
          `.${styles.tagline}`,
          { y: 12 },
          { opacity: 1, y: 0, duration: 0.65 },
        )
        .fromTo(
          `.${styles.firstName}`,
          { y: 24 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5',
        )
        .fromTo(
          `.${styles.lastName}`,
          { y: 24 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.55',
        )
        .fromTo(
          `.${styles.divider}`,
          { scaleX: 0 },
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.55,
            transformOrigin: 'left center',
          },
          '-=0.45',
        )
        .fromTo(
          `.${styles.role}`,
          { y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4',
        )
        .fromTo(
          `.${styles.scrollIndicator}`,
          { y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.3',
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [siteReady, prefersReducedMotion]);

  useEffect(() => {
    const main = mainRef.current;
    const ambient = ambientRef.current;
    if (!main || !ambient) return;

    const sync = () => {
      if (Math.abs(ambient.currentTime - main.currentTime) > 0.4) {
        ambient.currentTime = main.currentTime;
      }
    };
    main.addEventListener('timeupdate', sync, { passive: true });
    return () => main.removeEventListener('timeupdate', sync);
  }, [shouldLoadVideo]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const main = mainRef.current;
        const ambient = ambientRef.current;
        if (entry.isIntersecting) {
          if (hasLeftHeroRef.current && siteReady && hasStartedRef.current) {
            if (main) {
              main.currentTime = 0;
              main.muted = isMobileVideo;
              void main.play().catch(() => undefined);
            }
            if (ambient) {
              ambient.currentTime = 0;
              void ambient.play().catch(() => undefined);
            }
            hasLeftHeroRef.current = false;
          }
        } else {
          hasLeftHeroRef.current = true;
          main?.pause();
          ambient?.pause();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [siteReady, isMobileVideo]);

  const handleVideoEnd = useCallback(() => {
    if (isMobileVideo) return;
    mainRef.current?.pause();
    ambientRef.current?.pause();
    setTimeout(() => {
      scrollToSection(lenis, 'about', { duration: 2.2 });
    }, 600);
  }, [lenis, isMobileVideo]);

  const handleScroll = useCallback(() => {
    scrollToSection(lenis, 'about', { duration: 1.8 });
  }, [lenis]);

  const handleManualPlay = useCallback(() => {
    setManualPlayRequested(true);
    setShouldLoadVideo(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="video-intro"
      aria-labelledby="hero-heading"
      className={styles.section}
    >
      <div className={styles.mediaLayer} aria-hidden="true">
        <img
          src={posterSrc}
          alt=""
          width={isMobileViewport ? 540 : 1280}
          height={isMobileViewport ? 960 : 720}
          fetchPriority="high"
          decoding="async"
          className={styles.mainVideo}
        />
        {shouldLoadVideo ? (
          <>
            {!isMobileViewport ? (
              <video
                ref={ambientRef}
                className={styles.ambientVideo}
                src={activeVideoSrc}
                muted
                playsInline
                preload="none"
                disablePictureInPicture
                tabIndex={-1}
                onError={handleVideoError}
              />
            ) : null}

            <video
              ref={mainRef}
              className={styles.mainVideo}
              src={activeVideoSrc}
              poster={posterSrc}
              muted={isMobileVideo}
              playsInline
              loop={isMobileVideo}
              preload="none"
              disablePictureInPicture
              tabIndex={-1}
              aria-label="Introduction video"
              onEnded={handleVideoEnd}
              onError={handleVideoError}
            />
          </>
        ) : null}
      </div>

      <div className={styles.gradBottom} aria-hidden="true" />
      <div className={styles.gradTop} aria-hidden="true" />
      <div className={styles.gradVignette} aria-hidden="true" />

      {siteReady && !isMobileViewport && !prefersReducedMotion ? <CinematicLayer /> : null}

      <div className={styles.content}>
        <p className={styles.tagline}>{SITE_CONFIG.hero.tagline}</p>
        <h1 id="hero-heading" className={styles.nameBlock} aria-label={SITE_CONFIG.name}>
          <span className={styles.firstName}>{SITE_CONFIG.firstName}</span>
          <span className={styles.lastName}>{SITE_CONFIG.lastName}</span>
        </h1>
        <div className={styles.divider} aria-hidden="true" />
        <p className={styles.role}>
          {SITE_CONFIG.hero.roleLines[0]}
          <br />
          {SITE_CONFIG.hero.roleLines[1]}
        </p>
        {!shouldLoadVideo && !prefersReducedMotion ? (
          <button
            type="button"
            onClick={handleManualPlay}
            className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 py-2 text-xs font-mono text-white/85 hover:bg-white/15 transition-colors cursor-pointer"
          >
            Play intro video
          </button>
        ) : null}
      </div>

      <button
        id="vi-scroll-btn"
        type="button"
        className={styles.scrollIndicator}
        onClick={handleScroll}
        aria-label="Scroll to next section"
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollChevrons}>
          <IconChevronDown />
          <IconChevronDown />
        </span>
      </button>
    </section>
  );
}
