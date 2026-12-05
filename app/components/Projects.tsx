'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { StorySection } from './StorySection';
import {
  getFeaturedProjects,
  getMoreProjects,
  type PortfolioProject,
  type ProjectDomainTag,
  type ProjectStatus,
} from '@/lib/projects-data';
import './Projects.css';

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Completed: 'project-status--completed',
  'In Progress': 'project-status--progress',
  Experimental: 'project-status--experimental',
  Research: 'project-status--experimental',
};

const TAG_FILTERS: Array<'All' | ProjectDomainTag> = [
  'All',
  'AI/ML',
  'Full-stack',
  'Mobile',
];

const FEATURED_PROJECTS = getFeaturedProjects();
const MORE_PROJECTS = getMoreProjects();

function formatMonthYear(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function Projects() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [previewShot, setPreviewShot] = useState<{
    title: string;
    src: string;
    alt: string;
  } | null>(null);
  const [activeTag, setActiveTag] = useState<'All' | ProjectDomainTag>('All');

  useEffect(() => {
    if (selected || previewShot) {
      document.body.classList.add('project-modal-open');
    } else {
      document.body.classList.remove('project-modal-open');
    }
    return () => {
      document.body.classList.remove('project-modal-open');
    };
  }, [selected, previewShot]);

  useEffect(() => {
    if (!selected && !previewShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setPreviewShot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, previewShot]);

  const filteredMore = useMemo(() => {
    if (activeTag === 'All') return MORE_PROJECTS;
    return MORE_PROJECTS.filter((repo) => repo.domainTags.includes(activeTag));
  }, [activeTag]);

  return (
    <StorySection
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 w-full min-w-0 max-w-[100vw] py-14 sm:py-20 md:py-24 overflow-hidden bg-transparent px-4 sm:px-6 md:px-12 lg:px-20"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-mono tracking-[0.22em] text-white/55 uppercase mb-3">
            02 · Selected Work
          </p>
          <h2
            id="projects-heading"
            className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-bold text-white mb-3 tracking-tight"
          >
            Selected <span className="text-amber-400">Projects</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            {FEATURED_PROJECTS.length} featured builds spanning full-stack platforms, memory-routed AI, and computer vision — plus {MORE_PROJECTS.length} public repositories below.
          </p>
        </div>

        {/* Featured Projects Grid (exact curated order) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl border border-white/12 bg-black/70 overflow-hidden transition-all duration-300 hover:border-amber-400/40 hover:-translate-y-1"
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="relative block w-full aspect-[16/9] overflow-hidden bg-white/[0.02] text-left focus-visible:outline-2 focus-visible:outline-amber-400"
                  aria-label={`Inspect ${project.name} details`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={675}
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </button>
                <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className={`project-status ${STATUS_STYLES[project.status]}`}>
                    {project.status}
                  </span>
                  {project.isResearch ? (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border border-purple-400/40 bg-purple-500/15 text-purple-200">
                      Research
                    </span>
                  ) : null}
                  {project.userMetric ? (
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-white/25 bg-black/70 text-white/90">
                      {project.userMetric}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/60 mb-1">
                      {project.category} · {project.date}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-white/75 leading-relaxed">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300/85 mr-1.5">
                    Problem:
                  </span>
                  {project.problemStatement}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono text-white/75 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-3 border-t border-white/8 flex flex-wrap items-center gap-2.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.05] text-white/90 hover:bg-white/12 transition-colors"
                    >
                      Repo →
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-full border border-amber-400/45 bg-amber-400/15 text-amber-200 hover:bg-amber-400/25 transition-colors"
                    >
                      Live Demo →
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="ml-auto text-xs font-mono text-white/55 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Case study
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* More Projects Grid */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/60 mb-1.5">
                GitHub Archive
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                More projects
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by domain">
              {TAG_FILTERS.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                      active
                        ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                        : 'border-white/15 bg-white/[0.03] text-white/60 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredMore.length === 0 ? (
            <p className="text-sm font-mono text-white/50 py-8 text-center border border-white/10 rounded-2xl bg-white/[0.02]">
              No public repositories tagged under {activeTag} yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMore.map((repo) => (
                <div
                  key={repo.id}
                  className="flex flex-col gap-2.5 p-4 rounded-xl border border-white/10 bg-black/60 hover:border-white/25 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-mono font-semibold text-white hover:text-amber-300 transition-colors truncate"
                    >
                      {repo.name}
                    </a>
                    <div className="flex items-center gap-2 shrink-0">
                      {repo.image && repo.imageAlt ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewShot({
                              title: repo.name,
                              src: repo.image!,
                              alt: repo.imageAlt!,
                            })
                          }
                          aria-label={`View ${repo.name} live screenshot`}
                          className="rounded border border-white/15 overflow-hidden hover:border-amber-300/60 transition-colors cursor-pointer"
                        >
                          <Image
                            src={repo.image}
                            alt={repo.imageAlt}
                            width={1200}
                            height={675}
                            unoptimized
                            sizes="80px"
                            className="w-16 aspect-[16/9] object-cover"
                          />
                        </button>
                      ) : null}
                      {repo.liveUrl ? (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-mono text-amber-300/90 hover:text-amber-200 shrink-0"
                        >
                          Demo ↗
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed line-clamp-2 flex-1">
                    {repo.description}
                  </p>
                  <div className="flex items-center gap-3 pt-2 border-t border-white/5 text-[11px] font-mono text-white/60">
                    <span>{repo.language ?? 'Code'}</span>
                    <span>★ {repo.stars}</span>
                    <span className="ml-auto">{formatMonthYear(repo.updatedAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selected ? (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xl"
              onClick={() => setSelected(null)}
            />

            <motion.div
              key="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[101] flex items-center justify-center p-2 sm:p-4 md:p-8 pointer-events-none"
            >
              <div
                className="project-modal relative w-full min-w-0 max-w-4xl max-h-[min(92dvh,92svh)] overflow-y-auto overscroll-contain rounded-xl sm:rounded-3xl pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent="true"
              >
                <div className="relative h-48 sm:h-56 md:h-72 w-full min-w-0 overflow-hidden rounded-t-xl sm:rounded-t-3xl">
                  <Image
                    src={selected.image}
                    alt={selected.imageAlt}
                    width={1200}
                    height={675}
                    unoptimized
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 border border-white/25 flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label="Close project details"
                  >
                    ✕
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                    <span className={`project-status ${STATUS_STYLES[selected.status]}`}>
                      {selected.status}
                    </span>
                    <span className="text-xs font-mono tracking-widest text-white/80 bg-black/50 border border-white/15 px-3 py-1 rounded-full">
                      {selected.category} · {selected.date}
                    </span>
                    {selected.userMetric ? (
                      <span className="text-xs font-mono text-white/90 bg-black/70 border border-white/25 px-3 py-1 rounded-full">
                        {selected.userMetric}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="px-4 sm:px-6 md:px-10 py-6 sm:py-8 space-y-6">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words"
                  >
                    {selected.name}
                  </h3>

                  <p className="text-white/80 leading-relaxed text-base md:text-lg">
                    {selected.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="project-glass-panel">
                      <h4 className="text-xs font-mono tracking-widest text-amber-300 uppercase mb-2.5">
                        Problem
                      </h4>
                      <p className="text-white/75 leading-relaxed text-sm">
                        {selected.problemStatement}
                      </p>
                    </div>

                    <div className="project-glass-panel">
                      <h4 className="text-xs font-mono tracking-widest text-emerald-300 uppercase mb-2.5">
                        Build
                      </h4>
                      <p className="text-white/75 leading-relaxed text-sm">
                        {selected.solution}
                      </p>
                    </div>
                  </div>

                  {selected.highlights.length > 0 ? (
                    <div>
                      <h4 className="text-xs font-mono tracking-widest text-white/45 uppercase mb-3">
                        Key Implementation Details
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selected.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-sm text-white/75 bg-white/[0.04] border border-white/10 rounded-xl px-3.5 py-2.5"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <div>
                    <h4 className="text-xs font-mono tracking-widest text-white/45 uppercase mb-3">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selected.tech.map((t) => (
                        <span key={t} className="project-tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                    {selected.githubUrl ? (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-cta project-cta--github"
                      >
                        GitHub →
                      </a>
                    ) : null}
                    {selected.liveUrl ? (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-cta project-cta--live"
                      >
                        Live Demo →
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>

      {/* Live Screenshot Preview Modal (for More Projects captures) */}
      <AnimatePresence>
        {previewShot ? (
          <>
            <motion.div
              key="shot-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-lg"
              onClick={() => setPreviewShot(null)}
            />
            <motion.div
              key="shot-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${previewShot.title} live screenshot preview`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="relative w-full max-w-4xl rounded-2xl border border-white/20 bg-black/90 p-3 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3 px-1 pb-2.5">
                  <p className="text-sm font-mono font-semibold text-white">
                    {previewShot.title} — Live Screenshot
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewShot(null)}
                    aria-label="Close screenshot preview"
                    className="h-8 w-8 rounded-full border border-white/20 bg-black/70 text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <Image
                  src={previewShot.src}
                  alt={previewShot.alt}
                  width={1200}
                  height={675}
                  unoptimized
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="w-full h-auto rounded-xl border border-white/10"
                />
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </StorySection>
  );
}
