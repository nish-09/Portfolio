'use client';

import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { usePrefersReducedMotion } from '@/lib/use-media-query';

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

export function scrollToSection(
  lenis: Lenis | null,
  id: string,
  options?: { duration?: number; offset?: number }
) {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    return;
  }

  const duration = options?.duration ?? 1.45;
  const offset = options?.offset ?? 0;
  const easing = (t: number) => 1 - Math.pow(1 - t, 3);

  if (lenis) {
    lenis.scrollTo(el, {
      offset,
      duration,
      easing,
      force: true,
      programmatic: true,
    });
    return;
  }

  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() => setLenis(null));
      return () => cancelAnimationFrame(id);
    }

    const instance = new Lenis({
      autoRaf: true,
      duration: 1.35,
      easing: easeOutQuart,
      smoothWheel: true,
      wheelMultiplier: 1.25,
      touchMultiplier: 1.3,
      syncTouch: true,
      syncTouchLerp: 0.11,
    });

    const rafId = requestAnimationFrame(() => setLenis(instance));

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      setLenis(null);
    };
  }, [prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
    </MotionConfig>
  );
}
