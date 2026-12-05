'use client';

import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  formatLocale?: boolean;
}

function formatCounterValue(value: number, formatLocale: boolean): string {
  return formatLocale ? value.toLocaleString('en-US') : String(value);
}

export function AnimatedCounter({
  value,
  suffix = '',
  duration = 1200,
  formatLocale = false,
}: AnimatedCounterProps) {
  // Always render the real snapshot/prop value on SSR and initial hydration so
  // crawlers, previews, and no-JS browsers never see 0.
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(value);
  }, [value]);

  useEffect(() => {
    if (hasAnimatedRef.current || value <= 0) return;
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || hasAnimatedRef.current) {
          return;
        }
        hasAnimatedRef.current = true;
        observer.disconnect();

        const from = value >= 10 ? Math.floor(value * 0.4) : 0;
        const start = performance.now();
        setDisplay(from);

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(from + eased * (value - from)));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };

        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, value]);

  const formatted = formatCounterValue(display, formatLocale);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
