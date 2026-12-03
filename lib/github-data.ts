import { SITE_CONFIG } from "@/config/site.config";
import githubStatsSnapshot from "@/data/github-stats.json";

export const GITHUB_USERNAME = SITE_CONFIG.githubUsername;

export const STATS_THEME =
  "transparent&title_color=ffffff&text_color=ffffff99&icon_color=a855f7&border_color=ffffff15&bg_color=000000";
export const STREAK_THEME =
  "background=000000&sideNums=ffffff&sideLabels=ffffff66&dates=ffffff44&ring=a855f7&fire=a855f7&currStreakNum=ffffff&currStreakLabel=a855f7&border=ffffff15";

const STATS_BASE = "https://gh-stats.com/api";

export const GITHUB_STATS_URLS = {
  stats: `${STATS_BASE}?username=${GITHUB_USERNAME}&show_icons=true&count_private=true&include_all_commits=true&hide_border=true&${STATS_THEME}&card_width=400`,
  langs: `${STATS_BASE}/top-langs?username=${GITHUB_USERNAME}&layout=compact&hide_border=true&langs_count=8&${STATS_THEME}&card_width=400`,
  streak: `https://streak-stats.demolab.com/?user=${GITHUB_USERNAME}&hide_border=true&${STREAK_THEME}&card_width=400`,
  snake: `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_USERNAME}/output/github-contribution-grid-snake-dark.svg`,
  snakeFallback:
    "https://raw.githubusercontent.com/platane/snk/output/github-contribution-grid-snake-dark.svg",
  avatar: `https://github.com/${GITHUB_USERNAME}.png?size=80`,
} as const;

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
  fork?: boolean;
  size?: number;
}

export interface GithubEvent {
  type: string;
  created_at: string;
  repo: { name: string };
}

export interface GithubStatsSnapshot {
  username: string;
  fetchedAt: string;
  publicRepos: number;
  totalStars: number;
  totalForks: number;
  topRepos: GithubRepo[];
  events: GithubEvent[];
}

export function getSnapshotGithubStats(): GithubStatsSnapshot {
  return githubStatsSnapshot as GithubStatsSnapshot;
}
