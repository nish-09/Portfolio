import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const USERNAME = 'nish-09';
const PROJECTS_OUT = path.resolve(process.cwd(), 'data/projects.json');
const STATS_OUT = path.resolve(process.cwd(), 'data/github-stats.json');

// Override stale GitHub repository `homepage` URLs when a repo has redeployed elsewhere.
const HOMEPAGE_OVERRIDES = {
  Liftr: 'https://liftr-workout.vercel.app',
};

function buildHeaders() {
  const headers = {
    'User-Agent': 'NishitPortfolioSync/1.0',
    Accept: 'application/vnd.github+json',
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson(url, headers) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
  if (!res.ok) {
    throw new Error(`GitHub HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function run() {
  const headers = buildHeaders();

  try {
    const rawRepos = await fetchJson(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=updated`,
      headers,
    );

    if (!Array.isArray(rawRepos)) {
      throw new Error('Unexpected GitHub repos payload');
    }

    const repos = rawRepos.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description ?? null,
      html_url: repo.html_url,
      homepage: HOMEPAGE_OVERRIDES[repo.name] ?? (repo.homepage || null),
      stargazers_count: repo.stargazers_count ?? 0,
      forks_count: repo.forks_count ?? 0,
      language: repo.language ?? null,
      updated_at: repo.updated_at,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      fork: Boolean(repo.fork),
      size: repo.size ?? 0,
    }));

    const nonForkRepos = repos.filter((r) => !r.fork);
    const totalStars = nonForkRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = nonForkRepos.reduce((sum, r) => sum + r.forks_count, 0);

    let events = [];
    try {
      const page1 = await fetchJson(
        `https://api.github.com/users/${USERNAME}/events/public?per_page=100&page=1`,
        headers,
      );
      if (Array.isArray(page1)) {
        events = page1
          .filter((e) => e && typeof e === 'object' && 'type' in e)
          .map((e) => ({
            type: e.type,
            created_at: e.created_at,
            repo: { name: e.repo?.name ?? '' },
          }));
      }
    } catch {
      // Keep events empty if endpoint fails.
    }

    const projectsPayload = {
      username: USERNAME,
      fetchedAt: new Date().toISOString(),
      repos,
    };

    const topRepos = [...nonForkRepos]
      .filter((r) => r.size > 0 && r.name.toLowerCase() !== USERNAME.toLowerCase())
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 6);

    const statsPayload = {
      username: USERNAME,
      fetchedAt: new Date().toISOString(),
      publicRepos: nonForkRepos.length,
      totalStars,
      totalForks,
      topRepos,
      events,
    };

    await mkdir(path.dirname(PROJECTS_OUT), { recursive: true });
    await writeFile(PROJECTS_OUT, `${JSON.stringify(projectsPayload, null, 2)}\n`, 'utf8');
    await writeFile(STATS_OUT, `${JSON.stringify(statsPayload, null, 2)}\n`, 'utf8');

    console.log(
      `Synced ${repos.length} GitHub repos (${totalStars} stars, ${totalForks} forks) -> data/projects.json & data/github-stats.json`,
    );
  } catch (err) {
    try {
      await readFile(PROJECTS_OUT, 'utf8');
      await readFile(STATS_OUT, 'utf8');
      console.warn(
        `GitHub sync skipped (${err instanceof Error ? err.message : String(err)}); keeping existing build-time snapshots.`,
      );
    } catch {
      console.error('GitHub sync failed and no existing snapshots found:', err);
      process.exitCode = 1;
    }
  }
}

run();
