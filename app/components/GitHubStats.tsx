"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import GitHubActivityGraphs from "./GitHubActivityGraphs";
import { AnimatedCounter } from "./shared/AnimatedCounter";
import { GitHubIcon } from "./shared/Icons";
import {
  GITHUB_STATS_URLS,
  GITHUB_USERNAME,
  getSnapshotGithubStats,
  type GithubRepo,
} from "@/lib/github-data";
import { usePrefersReducedMotion } from "@/lib/use-media-query";
import "./GitHubStats.css";

const INITIAL_GITHUB_STATS = getSnapshotGithubStats();

// ─── Repo Card ─────────────────────────────────────────────────────────────────
const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  HTML: "#e34f26",
  CSS: "#1572b6",
  Rust: "#dea584",
  Go: "#00add8",
  Java: "#b07219",
  "C++": "#f34b7d",
  Shell: "#89e051",
};

function RepoCard({ repo, index }: { repo: GithubRepo; index: number }) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? "#ffffff50") : "#ffffff30";
  const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${repo.name} on GitHub`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, scale: 1.015 }}
      className="group relative flex flex-col gap-3 p-5 rounded-2xl border border-white/10 bg-black hover:border-white/20 hover:bg-white/5 transition-all duration-300 cursor-pointer"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <svg
            className="w-4 h-4 text-white/40 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
            />
          </svg>
          <span className="text-sm font-mono font-semibold text-white truncate group-hover:text-purple-400 transition-colors duration-200">
            {repo.name}
          </span>
        </div>
        <svg
          className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 shrink-0 transition-colors duration-200 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </div>

      {/* Description */}
      <p className="text-xs text-white/50 leading-relaxed line-clamp-2 flex-1">
        {repo.description ?? "No description provided."}
      </p>

      {/* Topics */}
      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono text-purple-400/80 border border-purple-500/20 bg-purple-500/5 px-2 py-0.5 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Bottom stats */}
      <div className="flex items-center gap-4 pt-1 border-t border-white/5">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: langColor }}
              aria-hidden="true"
            />
            <span className="text-[11px] text-white/45 font-mono">{repo.language}</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-white/35" aria-label={`${repo.stargazers_count} stars`}>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="text-[11px] font-mono">{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center gap-1 text-white/35" aria-label={`${repo.forks_count} forks`}>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h.01M8 12h.01M16 7h.01M16 12a4 4 0 01-4 4m0 0a4 4 0 01-4-4m4 4v4m-4-4a4 4 0 014-4m0 0a4 4 0 014 4" />
          </svg>
          <span className="text-[11px] font-mono">{repo.forks_count}</span>
        </div>
        <span className="ml-auto text-[10px] text-white/25 font-mono">{updatedDate}</span>
      </div>
    </motion.a>
  );
}

// ─── Snake Strip ───────────────────────────────────────────────────────────────
function SnakeStrip() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const snakeSrc = GITHUB_STATS_URLS.snake;
  const fallbackSrc = GITHUB_STATS_URLS.snakeFallback;

  const [imgSrc, setImgSrc] = useState<string>(snakeSrc);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (prefersReducedMotion) {
    return (
      <div
        className="w-full rounded-2xl border border-white/10 bg-black p-5 flex items-center justify-between gap-4"
        aria-label="GitHub contribution summary"
      >
        <span className="text-xs font-mono tracking-widest text-white/65 uppercase">
          Contribution Activity
        </span>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-mono text-purple-300 underline underline-offset-4"
        >
          View contribution graph on GitHub →
        </a>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-2xl border border-white/10 bg-black overflow-hidden relative"
      aria-label="GitHub contribution snake animation"
    >
      <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
        <span className="text-xs font-mono tracking-widest text-white/60 uppercase">
          Contribution Snake
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-green-500/70 animate-pulse" aria-hidden="true" />
      </div>

      <div className="relative flex justify-center items-center py-6 sm:py-8 px-4 sm:px-6 min-h-[10rem] sm:min-h-[12rem] md:min-h-[14rem]">
        {!loaded && !failed && (
          <div className="shimmer absolute inset-4 rounded-xl" aria-hidden="true" />
        )}
        {!failed ? (
          <img
            src={imgSrc}
            alt="GitHub contribution graph with snake animation"
            width={840}
            height={180}
            onLoad={() => setLoaded(true)}
            onError={() => {
              if (imgSrc !== fallbackSrc) {
                setLoaded(false);
                setImgSrc(fallbackSrc);
              } else {
                setFailed(true);
              }
            }}
            className={`relative z-10 w-full max-w-full h-auto object-contain max-h-40 sm:max-h-52 md:max-h-64 lg:max-h-72 transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            loading="lazy"
          />
        ) : (
          <p className="text-white/60 text-xs font-mono text-center py-4">
            Contribution snake unavailable — add the snk workflow to your profile repo.
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Profile Summary ───────────────────────────────────────────────────────────
function ProfileSummary() {
  return (
    <motion.a
      href={`https://github.com/${GITHUB_USERNAME}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit GitHub profile"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="group flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-black hover:border-white/20 hover:bg-white/5 transition-all duration-300"
    >
      <div className="relative shrink-0">
        <img
          src={`https://github.com/${GITHUB_USERNAME}.png?size=80`}
          alt={`${GITHUB_USERNAME} GitHub avatar`}
          width={52}
          height={52}
          className="rounded-full border border-white/10"
          loading="lazy"
        />
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-black"
          aria-label="Active"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-mono font-bold text-white group-hover:text-purple-400 transition-colors duration-200 truncate">
            {GITHUB_USERNAME}
          </span>
          <span className="text-[10px] font-mono text-white/25 border border-white/10 px-1.5 py-0.5 rounded-full shrink-0">
            Public
          </span>
        </div>
        <p className="text-xs text-white/45 truncate">Open source developer · India 🇮🇳</p>
      </div>
      <GitHubIcon className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors duration-200 shrink-0" />
    </motion.a>
  );
}

// ─── Inline Stat Pill ──────────────────────────────────────────────────────────
function StatPill({
  label,
  value,
  suffix,
  delay,
}: {
  label: string;
  value: number;
  suffix?: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-1 px-5 py-4 rounded-2xl border border-white/10 bg-white/5"
    >
      <span className="text-xl sm:text-2xl font-bold text-white tabular-nums">
        <AnimatedCounter value={value} suffix={suffix} duration={1400} />
      </span>
      <span className="text-[11px] font-mono tracking-widest text-white/60 uppercase">
        {label}
      </span>
    </motion.div>
  );
}

// ─── Main Section ──────────────────────────────────────────────────────────────
export default function GitHubStats() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
  });

  const sectionOpacity = useTransform(smoothProgress, [0.03, 0.18, 0.88, 0.97], [0, 1, 1, 0]);
  const sectionY = useTransform(smoothProgress, [0.03, 0.18, 0.88, 0.97], [50, 0, 0, -50]);

  const repos = INITIAL_GITHUB_STATS.topRepos;
  const publicReposCount = INITIAL_GITHUB_STATS.publicRepos;
  const totalStarsCount = INITIAL_GITHUB_STATS.totalStars;
  const totalForksCount = INITIAL_GITHUB_STATS.totalForks;

  return (
    <div ref={containerRef} className="w-full">
        <motion.div
          style={prefersReducedMotion ? undefined : { opacity: sectionOpacity, y: sectionY }}
          className="w-full max-w-7xl mx-auto"
        >

          {/* ── Section Heading ── */}
          <div className="text-center mb-10 sm:mb-14">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-mono tracking-[0.2em] sm:tracking-[0.3em] text-white/60 uppercase mb-3"
            >
              04 · Proof of Work
            </motion.p>
            <motion.h2
              id="stats-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight text-white"
            >
              GitHub <span className="text-purple-500">Stats</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-white/55 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-2"
            >
              Public repository metrics, language distribution, and commit telemetry synced from GitHub
            </motion.p>
          </div>

          {/* ── Bento Grid ── */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5">

            <ProfileSummary />

            <div className="grid grid-cols-3 gap-3 max-w-xl">
              <StatPill label="Public Repos" value={publicReposCount} delay={0.1} />
              <StatPill label="Total Stars" value={totalStarsCount} delay={0.18} />
              <StatPill label="Forks" value={totalForksCount} delay={0.26} />
            </div>

            {/* Snake full-width */}
            <div className="lg:col-span-3">
              <SnakeStrip />
            </div>

            {/* Row 4: Activity Graphs */}
            <GitHubActivityGraphs />

            {/* Row 5: Repo Cards */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-4"
              >
                <span className="text-xs font-mono tracking-widest text-white/30 uppercase">
                  Featured Repositories
                </span>
                <div className="flex-1 h-px bg-white/8" />
                <a
                  href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono text-white/30 hover:text-purple-400 transition-colors duration-200 uppercase tracking-wider"
                >
                  View all →
                </a>
              </motion.div>

              {repos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {repos.map((repo, i) => (
                    <RepoCard key={repo.id} repo={repo} index={i} />
                  ))}
                </div>
              ) : (
                <p className="text-white/30 text-sm font-mono text-center py-8">
                  No repositories in build snapshot.
                </p>
              )}
            </div>

            {/* Row 5: CTA */}
            <div className="lg:col-span-3 flex justify-center pt-2">
              <motion.a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 text-white/80 text-sm font-mono hover:bg-white/10 hover:border-white/40 hover:text-white transition-all duration-300"
              >
                <GitHubIcon className="w-4 h-4" />
                View Full Profile
              </motion.a>
            </div>

          </div>
        </motion.div>
    </div>
  );
}
