'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { gsap } from 'gsap';
import CinematicLayer from './CinematicLayer';
import { useSiteReady } from './SitePreloader';
import { useLenis, scrollToSection } from './SmoothScroll';
import { SITE_CONFIG } from '@/config/site.config';
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/use-media-query';
import styles from './VideoIntro.module.css';

const DESKTOP_VIDEO_SRC = '/videos/talking-head.mp4';
const MOBILE_VIDEO_SRC = '/videos/mobile.mp4';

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
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobileViewport = useMediaQuery(
    '(max-width: 768px), (max-aspect-ratio: 9/16)',
    false,
  );
  const videoSrc = isMobileViewport ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
  const [fallbackDesktop, setFallbackDesktop] = useState(false);
  const activeVideoSrc = fallbackDesktop ? DESKTOP_VIDEO_SRC : videoSrc;
  const isMobileVideo = activeVideoSrc === MOBILE_VIDEO_SRC;

  const siteReady = useSiteReady();
  const lenis = useLenis();

  const shouldSkipAutoplay = useCallback(() => {
    if (prefersReducedMotion) return true;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return true;
    return false;
  }, [prefersReducedMotion]);

  const startVideos = useCallback(() => {
    const main = mainRef.current;
    const ambient = ambientRef.current;
    if (!main || !ambient || !shouldLoadVideo) return;
    if (shouldSkipAutoplay()) return;

    main.muted = isMobileVideo;
    main.volume = 1;
    main.currentTime = 0;
    ambient.currentTime = 0;
    void main.play().catch(() => {
      // Browser autoplay policy may block unmuted desktop playback; retry muted.
      main.muted = true;
      void main.play().catch(() => undefined);
    });
    void ambient.play().catch(() => undefined);
    hasStartedRef.current = true;
  }, [isMobileVideo, shouldLoadVideo, shouldSkipAutoplay]);

  useEffect(() => {
    if (!siteReady || shouldLoadVideo) return;
    if (shouldSkipAutoplay()) return;

    const triggerLoad = () => setShouldLoadVideo(true);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(triggerLoad, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(triggerLoad, 150);
    return () => globalThis.clearTimeout(timer);
  }, [siteReady, shouldLoadVideo, shouldSkipAutoplay]);

  const handleVideoError = useCallback(() => {
    if (activeVideoSrc !== DESKTOP_VIDEO_SRC) {
      setFallbackDesktop(true);
    }
  }, [activeVideoSrc]);

  useEffect(() => {
    if (!siteReady || !shouldLoadVideo) return;
    startVideos();
  }, [siteReady, shouldLoadVideo, startVideos, activeVideoSrc]);

  useEffect(() => {
    if (!siteReady || !sectionRef.current || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl
        .fromTo(
          `.${styles.tagline}`,
          { y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
        )
        .fromTo(
          `.${styles.firstName}`,
          { y: 28 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.5',
        )
        .fromTo(
          `.${styles.lastName}`,
          { y: 28 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.6',
        )
        .fromTo(
          `.${styles.divider}`,
          { scaleX: 0 },
          {
            opacity: 1,
            scaleX: 1,
            duration: 0.6,
            transformOrigin: 'left center',
          },
          '-=0.45',
        )
        .fromTo(
          `.${styles.role}`,
          { y: 12 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.4',
        )
        .fromTo(
          `.${styles.scrollIndicator}`,
          { y: 8 },
          { opacity: 1, y: 0, duration: 0.5 },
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
  }, []);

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
              main.muted = false;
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

  return (
    <section
      ref={sectionRef}
      id="video-intro"
      aria-labelledby="hero-heading"
      className={styles.section}
    >
      <div className={styles.mediaLayer} aria-hidden="true">
        {shouldLoadVideo ? (
          <>
            <video
              ref={ambientRef}
              className={styles.ambientVideo}
              src={activeVideoSrc}
              muted
              playsInline
              loop={isMobileVideo}
              preload="none"
              disablePictureInPicture
              tabIndex={-1}
              onError={handleVideoError}
            />

            <video
              ref={mainRef}
              className={styles.mainVideo}
              src={activeVideoSrc}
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

      <CinematicLayer />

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
      </div>

      <button
        id="vi-scroll-btn"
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
