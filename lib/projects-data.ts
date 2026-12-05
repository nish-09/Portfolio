import projectsSnapshot from '@/data/projects.json';
import {
  EXCLUDED_REPOS,
  FEATURED_PROJECTS_CONFIG,
  FEATURED_REPO_ORDER,
  NON_FEATURED_OVERRIDES,
  type ProjectDomainTag,
  type ProjectStatus,
} from '@/config/projects.config';
import type { GithubRepo } from './github-data';

export type { ProjectDomainTag, ProjectStatus };

export interface PortfolioProject {
  id: string;
  slug: string;
  repoName: string;
  name: string;
  status: ProjectStatus;
  date: string;
  category: string;
  domainTags: ProjectDomainTag[];
  problemStatement: string;
  description: string;
  solution: string;
  highlights: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  userMetric?: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  isResearch?: boolean;
}

export interface MoreProjectItem {
  id: string;
  repoName: string;
  name: string;
  description: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  domainTags: ProjectDomainTag[];
}

export function normalizeProjectSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const SNAPSHOT_REPOS = (projectsSnapshot.repos ?? []) as GithubRepo[];

function findRepoByName(repoName: string): GithubRepo | undefined {
  return SNAPSHOT_REPOS.find(
    (r) => r.name.toLowerCase() === repoName.toLowerCase(),
  );
}

function inferDomainTags(repo: GithubRepo): ProjectDomainTag[] {
  const text = `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')}`.toLowerCase();
  if (
    repo.language === 'Python' ||
    text.includes('ai') ||
    text.includes('ml') ||
    text.includes('vision') ||
    text.includes('rag')
  ) {
    return ['AI/ML'];
  }
  return ['Full-stack'];
}

export function getFeaturedProjects(): PortfolioProject[] {
  return FEATURED_REPO_ORDER.map((repoKey) => {
    const config = FEATURED_PROJECTS_CONFIG[repoKey];
    const repo = findRepoByName(repoKey);
    const slug = normalizeProjectSlug(config.name ?? repoKey);
    const updatedAt = repo?.updated_at ?? `${config.date ?? '2026'}-01-01T00:00:00Z`;

    return {
      id: slug,
      slug,
      repoName: repo?.name ?? repoKey,
      name: config.name ?? repo?.name ?? repoKey,
      status: config.status ?? 'Completed',
      date: config.date ?? new Date(updatedAt).getFullYear().toString(),
      category: config.category ?? 'Software',
      domainTags: config.domainTags,
      problemStatement: config.problemStatement,
      description: config.description,
      solution: config.solution,
      highlights: config.highlights,
      tech: config.tech,
      image: config.image ?? '/projects/argmt.webp',
      imageAlt: config.imageAlt ?? `${config.name ?? repo?.name ?? repoKey} architecture overview`,
      githubUrl: config.privateRepo
        ? undefined
        : repo?.html_url ?? `https://github.com/nish-09/${repoKey}`,
      liveUrl:
        config.liveUrl !== undefined
          ? config.liveUrl || undefined
          : repo?.homepage ?? undefined,
      userMetric: config.userMetric,
      stars: repo?.stargazers_count ?? 0,
      forks: repo?.forks_count ?? 0,
      language: repo?.language ?? null,
      updatedAt,
      isResearch: config.isResearch,
    };
  });
}

export function getMoreProjects(): MoreProjectItem[] {
  const featuredSet = new Set(FEATURED_REPO_ORDER.map((n) => n.toLowerCase()));

  return SNAPSHOT_REPOS.filter((repo) => {
    if (repo.fork) return false;
    if ((repo.size ?? 1) === 0) return false;
    if (featuredSet.has(repo.name.toLowerCase())) return false;
    if (EXCLUDED_REPOS.has(repo.name)) return false;
    return true;
  })
    .map((repo) => {
      const override = NON_FEATURED_OVERRIDES[repo.name];
      return {
        id: normalizeProjectSlug(repo.name),
        repoName: repo.name,
        name: override?.name ?? repo.name.replace(/-/g, ' '),
        description:
          override?.description ??
          repo.description?.trim() ??
          `${repo.language ?? 'Software'} project on GitHub.`,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        githubUrl: repo.html_url,
        liveUrl: override?.liveUrl ?? repo.homepage ?? undefined,
        image: override?.image,
        imageAlt: override?.imageAlt,
        domainTags: override?.domainTags ?? inferDomainTags(repo),
      };
    })
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
}
