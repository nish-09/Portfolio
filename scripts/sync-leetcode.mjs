import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const USERNAME = 'Nish_Parikh';
const OUT_PATH = path.resolve(process.cwd(), 'data/leetcode.json');
const GRAPHQL_URL = 'https://leetcode.com/graphql';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKS = 52;

const USER_STATS_QUERY = `
  query userStats($username: String!) {
    allQuestionsCount { difficulty count }
    matchedUser(username: $username) {
      username
      profile { realName ranking reputation }
      submitStats {
        acSubmissionNum { difficulty count submissions }
        totalSubmissionNum { difficulty count submissions }
      }
      submissionCalendar
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      topPercentage
    }
    recentAcSubmissionList(username: $username, limit: 6) {
      title
      titleSlug
      timestamp
      lang
    }
  }
`;

const QUESTION_DETAIL_QUERY = `
  query questionDetail($titleSlug: String!) {
    question(titleSlug: $titleSlug) {
      title
      difficulty
      topicTags { name }
    }
  }
`;

async function graphql(query, variables) {
  const res = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
    },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`LeetCode GraphQL HTTP ${res.status}`);
  }
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors[0].message || 'LeetCode GraphQL error');
  }
  return json.data;
}

function buildCalendarHeatmap(calendarJson) {
  const heatmap = {};
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (WEEKS - 1) * 7);

  let parsed = {};
  try {
    parsed = calendarJson ? JSON.parse(calendarJson) : {};
  } catch {
    parsed = {};
  }

  for (const [tsStr, count] of Object.entries(parsed)) {
    const date = new Date(Number(tsStr) * 1000);
    if (date < start || date > now) continue;
    const dayIndex = Math.floor((date.getTime() - start.getTime()) / 86400000);
    if (dayIndex < 0 || dayIndex >= WEEKS * 7) continue;
    const week = Math.floor(dayIndex / 7);
    const day = date.getDay();
    const key = `${week}-${day}`;
    heatmap[key] = (heatmap[key] || 0) + Number(count || 0);
  }

  const monthWeeks = [];
  for (let w = 0; w < WEEKS; w++) {
    const weekDate = new Date(start);
    weekDate.setDate(weekDate.getDate() + w * 7);
    const label = MONTHS[weekDate.getMonth()];
    const prev = monthWeeks[monthWeeks.length - 1];
    if (!prev || prev.label !== label) {
      monthWeeks.push({ label, week: w });
    }
  }

  return { heatmap, weeks: WEEKS, monthWeeks, startYear: start.getFullYear() };
}

async function run() {
  try {
    const data = await graphql(USER_STATS_QUERY, { username: USERNAME });
    const user = data.matchedUser;
    if (!user) throw new Error(`User ${USERNAME} not found`);

    const countMap = Object.fromEntries(
      (data.allQuestionsCount ?? []).map((r) => [r.difficulty, r.count]),
    );
    const acMap = Object.fromEntries(
      (user.submitStats?.acSubmissionNum ?? []).map((r) => [r.difficulty, r]),
    );
    const totalSubMap = Object.fromEntries(
      (user.submitStats?.totalSubmissionNum ?? []).map((r) => [r.difficulty, r]),
    );

    const totalAttempts = totalSubMap.All?.submissions ?? 0;
    const acceptedAttempts = acMap.All?.submissions ?? 0;
    const acceptanceRate =
      totalAttempts > 0 ? Math.round((acceptedAttempts / totalAttempts) * 100) : 0;

    const timeline = buildCalendarHeatmap(user.submissionCalendar);
    const recentRaw = data.recentAcSubmissionList ?? [];

    const recentSolutions = await Promise.all(
      recentRaw.map(async (sub) => {
        try {
          const detail = await graphql(QUESTION_DETAIL_QUERY, {
            titleSlug: sub.titleSlug,
          });
          const q = detail.question;
          const topics =
            q?.topicTags?.map((t) => t.name).join(', ') || 'Algorithms';
          return {
            title: q?.title ?? sub.title,
            titleSlug: sub.titleSlug,
            difficulty: q?.difficulty ?? 'Medium',
            topics,
            lang: sub.lang,
            status: 'Accepted',
            submittedAt: new Date(Number(sub.timestamp) * 1000).toISOString(),
            problemUrl: `https://leetcode.com/problems/${sub.titleSlug}/`,
            excerpt: '',
          };
        } catch {
          return {
            title: sub.title,
            titleSlug: sub.titleSlug,
            difficulty: 'Medium',
            topics: 'Algorithms',
            lang: sub.lang,
            status: 'Accepted',
            submittedAt: new Date(Number(sub.timestamp) * 1000).toISOString(),
            problemUrl: `https://leetcode.com/problems/${sub.titleSlug}/`,
            excerpt: '',
          };
        }
      }),
    );

    const contest = data.userContestRanking;
    const payload = {
      username: user.username ?? USERNAME,
      name: user.profile?.realName ?? USERNAME,
      totalSolved: acMap.All?.count ?? 0,
      totalProblems: countMap.All ?? 3696,
      easy: { solved: acMap.Easy?.count ?? 0, total: countMap.Easy ?? 900 },
      medium: { solved: acMap.Medium?.count ?? 0, total: countMap.Medium ?? 1900 },
      hard: { solved: acMap.Hard?.count ?? 0, total: countMap.Hard ?? 850 },
      ranking: user.profile?.ranking ?? 0,
      reputation: user.profile?.reputation ?? 0,
      submissions: {
        heatmap: timeline.heatmap,
        weeks: timeline.weeks,
        monthWeeks: timeline.monthWeeks,
        startYear: timeline.startYear,
        totalAttempts,
        acceptedAttempts,
        acceptanceRate,
        totalSubmissionCount: totalAttempts,
      },
      recentSolutions,
      contest: contest
        ? {
            rating: Math.round(contest.rating),
            globalRanking: contest.globalRanking,
            topPercentage: contest.topPercentage ?? null,
            attendedContestsCount: contest.attendedContestsCount ?? 0,
            badge: null,
            lastContest: null,
          }
        : {
            rating: null,
            globalRanking:
              (user.profile?.ranking ?? 0) > 0 ? user.profile.ranking : null,
            topPercentage: null,
            attendedContestsCount: 0,
            badge: null,
            lastContest: null,
            note: 'No contests yet — showing profile global rank',
          },
      fetchedAt: new Date().toISOString(),
    };

    await mkdir(path.dirname(OUT_PATH), { recursive: true });
    await writeFile(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
    console.log(
      `Synced LeetCode snapshot for ${payload.username}: ${payload.totalSolved} solved -> data/leetcode.json`,
    );
  } catch (err) {
    try {
      await readFile(OUT_PATH, 'utf8');
      console.warn(
        `LeetCode sync skipped (${err instanceof Error ? err.message : String(err)}); keeping existing snapshot.`,
      );
    } catch {
      console.error('LeetCode sync failed and no snapshot exists:', err);
      process.exitCode = 1;
    }
  }
}

run();
