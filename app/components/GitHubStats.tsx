"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import GitHubActivityGraphs from "./GitHubActivityGraphs";
import { AnimatedCounter } from "./shared/AnimatedCounter";
import { GitHubIcon } from "./shared/Icons";
import {
  GITHUB_STATS_URLS,
  GITHUB_USERNAME,
  getRepoDisplayDescription,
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

function RepoCard({ repo }: { repo: GithubRepo }) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? "#ffffff50") : "#ffffff30";
  const description = getRepoDisplayDescription(repo.name, repo.description);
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
      whileHover={{ y: -5, scale: 1.015 }}
      className="group relative flex flex-col gap-3 p-5 rounded-2xl border border-white/10 bg-black hover:border-white/20 hover:bg-white/5 transition-all duration-300 cursor-pointer"
    >
      <span className="sr-only">{repo.name} repository on GitHub — </span>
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
      {description ? (
        <p className="text-xs text-white/55 leading-relaxed line-clamp-2 flex-1">
          {description}
        </p>
      ) : null}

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
      <div className="flex items-center gap-4 pt-1 border-t border-white/5 mt-auto">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: langColor }}
              aria-hidden="true"
            />
            <span className="text-[11px] text-white/60 font-mono">{repo.language}</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-white/60" aria-label={`${repo.stargazers_count} stars`}>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="text-[11px] font-mono">{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center gap-1 text-white/60" aria-label={`${repo.forks_count} forks`}>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h.01M8 12h.01M16 7h.01M16 12a4 4 0 01-4 4m0 0a4 4 0 01-4-4m4 4v4m-4-4a4 4 0 014-4m0 0a4 4 0 014 4" />
          </svg>
          <span className="text-[11px] font-mono">{repo.forks_count}</span>
        </div>
        <span className="ml-auto text-[10px] text-white/60 font-mono">{updatedDate}</span>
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
    <div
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
        {!loaded && (
          <div className="absolute inset-4 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center px-4 text-center">
            <span className="text-xs font-mono tracking-wider text-white/60">
              Contribution graph
            </span>
          </div>
        )}
        {!failed ? (
          <img
            src={imgSrc}
            alt={loaded ? "GitHub contribution graph with snake animation" : ""}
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
            className={`relative z-10 w-full max-w-full h-auto object-contain max-h-40 sm:max-h-52 md:max-h-64 lg:max-h-72 transition-opacity duration-500 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading="lazy"
          />
        ) : null}
      </div>
    </div>
  );
}

// ─── Profile Summary ───────────────────────────────────────────────────────────
function ProfileSummary() {
  return (
    <motion.a
      href={`https://github.com/${GITHUB_USERNAME}`}
      target="_blank"
      rel="noopener noreferrer"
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
          <span className="text-[10px] font-mono text-white/60 border border-white/15 px-1.5 py-0.5 rounded-full shrink-0">
            Public
          </span>
        </div>
        <p className="text-xs text-white/60 truncate">Open source developer · India 🇮🇳</p>
      </div>
      <span className="sr-only"> (opens GitHub profile)</span>
      <GitHubIcon className="w-4 h-4 text-white/20 group-hover:text-white/50 transition-colors duration-200 shrink-0" />
    </motion.a>
  );
}

// ─── Inline Stat Pill ──────────────────────────────────────────────────────────
function StatPill({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 px-5 py-4 rounded-2xl border border-white/10 bg-white/5">
      <span className="text-xl sm:text-2xl font-bold text-white tabular-nums">
        <AnimatedCounter value={value} suffix={suffix} duration={1400} />
      </span>
      <span className="text-[11px] font-mono tracking-widest text-white/60 uppercase">
        {label}
      </span>
    </div>
  );
}

// ─── Main Section ──────────────────────────────────────────────────────────────
export default function GitHubStats() {
  const repos = INITIAL_GITHUB_STATS.topRepos;
  const publicReposCount = INITIAL_GITHUB_STATS.publicRepos;
  const totalStarsCount = INITIAL_GITHUB_STATS.totalStars;
  const totalForksCount = INITIAL_GITHUB_STATS.totalForks;

  return (
    <div className="w-full">
        <div className="w-full max-w-7xl mx-auto">

          {/* ── Section Heading ── */}
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-mono tracking-[0.2em] sm:tracking-[0.3em] text-white/60 uppercase mb-3">
              04 · Proof of Work
            </p>
            <h2
              id="stats-heading"
              className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight text-white"
            >
              GitHub <span className="text-purple-500">Stats</span>
            </h2>
            <p className="text-white/55 mt-3 sm:mt-4 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-2">
              Public repository metrics, language distribution, and commit telemetry synced from GitHub
            </p>
          </div>

          {/* ── Bento Grid ── */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5">

            <ProfileSummary />

            <div className="grid grid-cols-3 gap-3 max-w-xl">
              <StatPill label="Public Repos" value={publicReposCount} />
              <StatPill label="Total Stars" value={totalStarsCount} />
              <StatPill label="Forks" value={totalForksCount} />
            </div>

            {/* Snake full-width */}
            <div className="lg:col-span-3">
              <SnakeStrip />
            </div>

            {/* Row 4: Activity Graphs */}
            <GitHubActivityGraphs />

            {/* Row 5: Repo Cards */}
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono tracking-widest text-white/60 uppercase">
                  Featured Repositories
                </span>
                <div className="flex-1 h-px bg-white/8" />
                <a
                  href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono text-white/60 hover:text-purple-400 transition-colors duration-200 uppercase tracking-wider"
                >
                  View all →
                </a>
              </div>

              {repos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {repos.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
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
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 text-white/80 text-sm font-mono hover:bg-white/10 hover:border-white/40 hover:text-white transition-all duration-300"
              >
                <GitHubIcon className="w-4 h-4" />
                View Full Profile
              </motion.a>
            </div>

          </div>
        </div>
    </div>
  );
}
