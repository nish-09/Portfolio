'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { StorySection } from './StorySection';
import { SITE_CONFIG } from '@/config/site.config';
import { usePrefersReducedMotion } from '@/lib/use-media-query';
import './AboutMe.css';

const Lanyard = dynamic(() => import('./Lanyard'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full">
      <img
        src="/assets/images/mypic.png"
        alt="Nishit Parikh portrait"
        width={320}
        height={400}
        className="w-60 sm:w-72 h-auto rounded-3xl border border-white/15 object-cover shadow-2xl"
      />
    </div>
  ),
});

interface TypewriterProps {
  paragraphs: readonly string[];
  speed?: number;
  delayBetweenParagraphs?: number;
  onComplete?: () => void;
  reducedMotion?: boolean;
}

function Typewriter({
  paragraphs,
  speed = 30,
  delayBetweenParagraphs = 200,
  onComplete,
  reducedMotion = false,
}: TypewriterProps) {
  const [displayedParagraphs, setDisplayedParagraphs] = useState<string[]>(
    paragraphs.map(() => '')
  );
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [currentCharacterIndex, setCurrentCharacterIndex] = useState(0);

  const isDone = reducedMotion || currentParagraphIndex >= paragraphs.length;

  useEffect(() => {
    if (isDone) {
      onComplete?.();
      return;
    }

    const currentText = paragraphs[currentParagraphIndex];
    if (currentCharacterIndex < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayedParagraphs((prev) => {
          const next = [...prev];
          next[currentParagraphIndex] = currentText.slice(0, currentCharacterIndex + 1);
          return next;
        });
        setCurrentCharacterIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCurrentParagraphIndex((prev) => prev + 1);
      setCurrentCharacterIndex(0);
    }, delayBetweenParagraphs);
    return () => clearTimeout(timer);
  }, [currentParagraphIndex, currentCharacterIndex, paragraphs, speed, delayBetweenParagraphs, onComplete, isDone]);

  const itemsToShow = reducedMotion ? paragraphs : displayedParagraphs;

  return (
    <div className="space-y-4 sm:space-y-6 text-left">
      {itemsToShow.map((text, idx) => {
        if (!reducedMotion && idx > currentParagraphIndex) return null;
        const isCurrentlyTyping = !reducedMotion && idx === currentParagraphIndex && !isDone;
        return (
          <p key={idx} className="break-words">
            {text}
            {isCurrentlyTyping && (
              <span className="animate-pulse inline-block ml-1 text-purple-500 font-bold">|</span>
            )}
          </p>
        );
      })}
    </div>
  );
}

const PARAGRAPHS = SITE_CONFIG.about.paragraphs;
const ABOUT_TAGS = SITE_CONFIG.about.tags;

export default function AboutMe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [inView, setInView] = useState(false);
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          setShowCard(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full relative">
      <StorySection
        id="about"
        aria-labelledby="about-heading"
        className="relative w-full min-w-0 max-w-[100vw] py-12 sm:py-16 md:py-20 pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))] sm:px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent"
      >
        <motion.div
          className="max-w-7xl w-full min-w-0 mx-auto flex flex-col md:flex-row items-center gap-8 sm:gap-10 md:gap-12 min-h-0 md:min-h-[600px]"
        >
          <div ref={textRef} className="w-full min-w-0 md:w-1/2 z-10 order-2 md:order-none">
            <p className="text-xs sm:text-sm font-mono tracking-[0.22em] text-white/55 uppercase mb-2 text-center md:text-left">
              01 · About
            </p>
            <h2
              id="about-heading"
              className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 tracking-tight text-center md:text-left"
            >
              About <span className="text-purple-500">Me</span>
            </h2>

            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl text-white/75 leading-relaxed text-center md:text-left text-pretty min-h-[16rem]">
              {inView || prefersReducedMotion ? (
                <Typewriter
                  paragraphs={PARAGRAPHS}
                  speed={12}
                  delayBetweenParagraphs={250}
                  reducedMotion={prefersReducedMotion}
                />
              ) : (
                <p className="sr-only">{PARAGRAPHS[0]}</p>
              )}

              <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 md:gap-4">
                {ABOUT_TAGS.map((tag) => (
                  <div
                    key={tag}
                    className="px-4 py-2 rounded-full border border-white/15 bg-white/5 text-sm font-medium text-white/90"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full min-w-0 md:w-1/2 h-[min(48vh,440px)] sm:h-[min(56vh,560px)] md:h-[700px] relative order-1 md:order-last shrink-0 flex items-center justify-center">
            {prefersReducedMotion ? (
              <div className="flex items-center justify-center w-full h-full">
                <img
                  src="/assets/images/mypic.png"
                  alt="Nishit Parikh portrait"
                  width={320}
                  height={400}
                  loading="lazy"
                  className="w-60 sm:w-72 h-auto rounded-3xl border border-white/15 object-cover shadow-2xl"
                />
              </div>
            ) : showCard ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="w-full h-full relative"
              >
                <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
                <div className="absolute bottom-4 sm:bottom-10 left-1/2 -translate-x-1/2 text-white/55 text-[10px] sm:text-xs tracking-widest uppercase pointer-events-none text-center w-full px-2">
                  Drag the card
                </div>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center w-full h-full">
                <img
                  src="/assets/images/mypic.png"
                  alt="Nishit Parikh portrait"
                  width={320}
                  height={400}
                  loading="lazy"
                  className="w-60 sm:w-72 h-auto rounded-3xl border border-white/10 object-cover opacity-70"
                />
              </div>
            )}
          </div>
        </motion.div>
      </StorySection>
    </div>
  );
}
