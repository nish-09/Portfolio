'use client';

import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StorySection } from './StorySection';
import {
  SKILL_CATEGORIES,
  skillsForCategory,
  type SkillCategory,
} from '@/config/skills.config';
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/use-media-query';

const Ballpit = dynamic(() => import('./Ballpit'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-xs font-mono uppercase tracking-widest text-white/60">
      Loading 3D skill spheres…
    </div>
  ),
});

const BALL_COLORS = [
  '#ff0080',
  '#7928ca',
  '#0070f3',
  '#38bdf8',
  '#4ade80',
  '#f59e0b',
  '#a855f7',
  '#22d3ee',
];

export default function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [inView, setInView] = useState(false);
  const [userViewMode, setUserViewMode] = useState<'auto' | 'grid' | '3d'>('auto');
  const [isLowPower, setIsLowPower] = useState(false);
  const pitContainerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const finePointer = useMediaQuery('(pointer: fine)', false);
  const isTouchOrSmall = !finePointer;

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      hardwareConcurrency?: number;
    };
    const saveData = Boolean(nav.connection?.saveData);
    const lowCores =
      typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
    if (saveData || lowCores) {
      const id = requestAnimationFrame(() => setIsLowPower(true));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const preferStaticByDefault =
    prefersReducedMotion || isTouchOrSmall || isLowPower;

  const show3D =
    userViewMode === '3d'
      ? !prefersReducedMotion
      : userViewMode === 'grid'
        ? false
        : !preferStaticByDefault;

  useEffect(() => {
    const el = pitContainerRef.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  const activeSkills = useMemo(() => skillsForCategory(category), [category]);

  const ballCount = useMemo(
    () => Math.min(Math.max(activeSkills.length + 1, 8), 28),
    [activeSkills.length],
  );
  const ballTexts = useMemo(
    () => activeSkills.slice(0, ballCount - 1).map((s) => s.label),
    [activeSkills, ballCount],
  );
  const ballTextColors = useMemo(
    () => activeSkills.slice(0, ballCount - 1).map((s) => s.color),
    [activeSkills, ballCount],
  );

  return (
    <StorySection
      id="skills"
      aria-labelledby="skills-heading"
      className="flex flex-col justify-center items-center py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden relative w-full min-w-0 px-3 sm:px-4"
    >
      <div className="w-full min-w-0 max-w-7xl mx-auto px-3 sm:px-6 mb-6 sm:mb-8 md:mb-10 text-center z-10 relative">
        <p className="text-xs sm:text-sm font-mono tracking-[0.22em] text-white/55 uppercase mb-2">
          03 · Stack
        </p>
        <h2
          id="skills-heading"
          className="text-4xl sm:text-6xl md:text-8xl xl:text-9xl font-bold tracking-tighter text-white drop-shadow-md"
        >
          Skills
        </h2>
        <p className="text-white/65 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg px-2">
          {show3D
            ? 'Filter categories · Drag spheres or switch to the keyboard list'
            : 'Filter categories · Keyboard-accessible skill matrix'}
        </p>

        {!prefersReducedMotion ? (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setUserViewMode(show3D ? 'grid' : '3d')
              }
              aria-pressed={!show3D}
              className="px-4 py-1.5 rounded-full text-xs font-mono border border-white/20 bg-white/[0.05] text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
            >
              {show3D ? 'Switch to List View' : 'Enable 3D Spheres'}
            </button>
          </div>
        ) : null}
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto mb-6 sm:mb-8 px-4 sm:px-6">
        <div
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 pb-4 pt-2 px-2"
          role="group"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-white/15 border-amber-400/70 text-white shadow-[0_0_20px_rgba(245,158,11,0.25)]'
                    : 'bg-white/[0.04] border-white/15 text-white/70 hover:border-white/35 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={pitContainerRef}
        className="w-full min-w-0 max-w-7xl mx-auto relative z-10 px-2 sm:px-6"
      >
        {show3D && inView ? (
          <div className="w-full h-[min(52dvh,520px)] min-h-[280px] md:h-[65vh] md:min-h-[480px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={category}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Ballpit
                  key={`${category}-${ballCount}`}
                  count={ballCount}
                  minSize={0.75}
                  maxSize={1.35}
                  size0={1.4}
                  gravity={0}
                  friction={0.9975}
                  wallBounce={0.95}
                  followCursor={false}
                  colors={BALL_COLORS}
                  texts={ballTexts}
                  textColors={ballTextColors}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <ul
            aria-label={`${category} skills`}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 py-2"
          >
            {activeSkills.map((skill) => (
              <li
                key={`${skill.category}-${skill.label}`}
                tabIndex={0}
                className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/70 px-3.5 py-3 text-sm font-mono text-white/90 hover:border-white/30 transition-colors"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: skill.color }}
                  aria-hidden="true"
                />
                <span className="truncate">{skill.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </StorySection>
  );
}
