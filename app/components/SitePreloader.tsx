'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import LetterGlitch from './LetterGlitch';

const SiteReadyContext = createContext(false);

/** True after the preloader exit animation finishes or is skipped. */
export function useSiteReady() {
  return useContext(SiteReadyContext);
}

const MAX_WAIT_MS = 900;
const EXIT_FADE_MS = 250;
const PRELOADER_SESSION_KEY = 'portfolio_preloader_seen';

type SitePreloaderProps = {
  children: ReactNode;
};

export default function SitePreloader({ children }: SitePreloaderProps) {
  const startRef = useRef(0);
  const [fontsReady, setFontsReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let seenBefore = false;
    try {
      seenBefore = window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1';
    } catch {
      seenBefore = false;
    }

    if (prefersReducedMotion || seenBefore) {
      const id = window.setTimeout(() => {
        setProgress(100);
        setDismissed(true);
      }, 0);
      return () => window.clearTimeout(id);
    }

    startRef.current = performance.now();
    let cancelled = false;
    let finishStarted = false;

    const finish = () => {
      if (cancelled || finishStarted) return;
      finishStarted = true;
      setFontsReady(true);
      setProgress(100);
      try {
        window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in private browsing.
      }
      setExiting(true);
      window.setTimeout(() => {
        if (!cancelled) setDismissed(true);
      }, EXIT_FADE_MS);
    };

    const waitForHeroPaint = () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

    const waitForFonts =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.all([waitForFonts, waitForHeroPaint()]).then(() => {
      if (!cancelled) finish();
    });

    const hardCapTimer = window.setTimeout(finish, MAX_WAIT_MS);

    const progressTimer = window.setInterval(() => {
      if (cancelled || finishStarted) return;
      const elapsed = performance.now() - startRef.current;
      setProgress(Math.min(92, (elapsed / MAX_WAIT_MS) * 100));
    }, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(hardCapTimer);
      window.clearInterval(progressTimer);
    };
  }, []);

  useEffect(() => {
    if (dismissed) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [dismissed]);

  return (
    <SiteReadyContext.Provider value={dismissed}>
      {children}
      {!dismissed ? (
        <div
          className={`site-preloader fixed inset-0 z-[200000] flex flex-col transition-opacity duration-300 ease-out pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] ${
            exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-live="polite"
          aria-busy={!exiting}
        >
          <div className="absolute inset-0">
            <LetterGlitch
              glitchSpeed={120}
              centerVignette
              outerVignette={false}
              smooth={false}
              glitchColors={['#1a0a2e', '#9909dc', '#61dca3', '#4b2cdb', '#ffffff']}
            />
          </div>
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center pointer-events-none gap-5 px-6 sm:px-8 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
            <div className="flex w-full max-w-md flex-col items-stretch gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
                {fontsReady ? 'Ready' : 'Preparing view'}
              </p>
              <div className="flex items-center justify-between gap-4 text-left">
                <span className="font-mono text-xs tabular-nums text-white/55">Loading</span>
                <span className="font-mono text-xs tabular-nums text-white/75">
                  {Math.round(progress)}%
                </span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                aria-label="Site load progress"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#9909dc] via-white/90 to-[#61dca3] transition-[width] duration-150 ease-out"
                  style={{ width: `${Math.min(100, progress)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </SiteReadyContext.Provider>
  );
}
