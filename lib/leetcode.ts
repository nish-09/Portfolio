import leetcodeSnapshot from "@/data/leetcode.json";
import { SITE_CONFIG } from "@/config/site.config";

export interface MonthWeekLabel {
  label: string;
  week: number;
}

export interface RecentSolution {
  title: string;
  titleSlug: string;
  difficulty: string;
  topics: string;
  lang: string;
  status: string;
  submittedAt: string;
  problemUrl: string;
  excerpt: string;
}

export interface LeetCodeStats {
  username: string;
  name?: string;
  totalSolved: number;
  totalProblems: number;
  easy: { solved: number; total: number };
  medium: { solved: number; total: number };
  hard: { solved: number; total: number };
  ranking: number;
  reputation: number;
  submissions: {
    heatmap: Record<string, number>;
    weeks: number;
    monthWeeks: MonthWeekLabel[];
    startYear: number;
    totalAttempts: number;
    acceptedAttempts: number;
    acceptanceRate: number;
    totalSubmissionCount: number;
  };
  recentSolutions: RecentSolution[];
  contest: {
    rating: number | null;
    globalRanking: number | null;
    topPercentage: number | null;
    attendedContestsCount: number;
    badge: string | null;
    lastContest: string | null;
    note?: string;
  };
  fetchedAt?: string;
}

export function getSnapshotLeetCodeStats(): LeetCodeStats {
  return leetcodeSnapshot as LeetCodeStats;
}

const GRAPHQL_URL = "https://leetcode.com/graphql";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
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

async function queryLeetCode<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    throw new Error(`LeetCode GraphQL HTTP ${res.status}`);
  }

  const json = (await res.json()) as { data?: T; errors?: { message?: string }[] };
  if (json.errors?.length || !json.data) {
    throw new Error(json.errors?.[0]?.message || "LeetCode GraphQL error");
  }
  return json.data;
}

function buildCalendarHeatmap(calendarJson: string | null | undefined) {
  const heatmap: Record<string, number> = {};
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (WEEKS - 1) * 7);

  let parsed: Record<string, number> = {};
  try {
    parsed = calendarJson ? (JSON.parse(calendarJson) as Record<string, number>) : {};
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

  const monthWeeks: MonthWeekLabel[] = [];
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

interface UserStatsData {
  allQuestionsCount?: { difficulty: string; count: number }[];
  matchedUser?: {
    username?: string;
    profile?: { realName?: string; ranking?: number; reputation?: number };
    submitStats?: {
      acSubmissionNum?: { difficulty: string; count: number; submissions: number }[];
      totalSubmissionNum?: { difficulty: string; count: number; submissions: number }[];
    };
    submissionCalendar?: string;
  };
  userContestRanking?: {
    attendedContestsCount?: number;
    rating?: number;
    globalRanking?: number;
    topPercentage?: number;
  } | null;
  recentAcSubmissionList?: {
    title: string;
    titleSlug: string;
    timestamp: string;
    lang: string;
  }[];
}

interface QuestionDetailData {
  question?: {
    title?: string;
    difficulty?: string;
    topicTags?: { name: string }[];
  };
}

export async function getLeetCodeStatsWithFallback(): Promise<LeetCodeStats> {
  const snapshot = getSnapshotLeetCodeStats();
  try {
    const username = SITE_CONFIG.leetcodeUsername;
    const data = await queryLeetCode<UserStatsData>(USER_STATS_QUERY, { username });
    const user = data.matchedUser;
    if (!user) return snapshot;

    const countMap = Object.fromEntries(
      (data.allQuestionsCount ?? []).map((r) => [r.difficulty, r.count]),
    );
    const acMap = Object.fromEntries(
      (user.submitStats?.acSubmissionNum ?? []).map((r) => [r.difficulty, r]),
    );
    const totalSubMap = Object.fromEntries(
      (user.submitStats?.totalSubmissionNum ?? []).map((r) => [r.difficulty, r]),
    );

    const totalAttempts = totalSubMap.All?.submissions ?? snapshot.submissions.totalAttempts;
    const acceptedAttempts = acMap.All?.submissions ?? snapshot.submissions.acceptedAttempts;
    const acceptanceRate =
      totalAttempts > 0 ? Math.round((acceptedAttempts / totalAttempts) * 100) : 0;

    const timeline = buildCalendarHeatmap(user.submissionCalendar);
    const recentRaw = data.recentAcSubmissionList ?? [];

    const recentSolutions: RecentSolution[] = await Promise.all(
      recentRaw.map(async (sub) => {
        try {
          const detail = await queryLeetCode<QuestionDetailData>(QUESTION_DETAIL_QUERY, {
            titleSlug: sub.titleSlug,
          });
          const q = detail.question;
          return {
            title: q?.title ?? sub.title,
            titleSlug: sub.titleSlug,
            difficulty: q?.difficulty ?? "Medium",
            topics: q?.topicTags?.map((t) => t.name).join(", ") || "Algorithms",
            lang: sub.lang,
            status: "Accepted",
            submittedAt: new Date(Number(sub.timestamp) * 1000).toISOString(),
            problemUrl: `https://leetcode.com/problems/${sub.titleSlug}/`,
            excerpt: "",
          };
        } catch {
          return {
            title: sub.title,
            titleSlug: sub.titleSlug,
            difficulty: "Medium",
            topics: "Algorithms",
            lang: sub.lang,
            status: "Accepted",
            submittedAt: new Date(Number(sub.timestamp) * 1000).toISOString(),
            problemUrl: `https://leetcode.com/problems/${sub.titleSlug}/`,
            excerpt: "",
          };
        }
      }),
    );

    const contest = data.userContestRanking;
    return {
      username: user.username ?? username,
      name: user.profile?.realName ?? username,
      totalSolved: acMap.All?.count ?? snapshot.totalSolved,
      totalProblems: countMap.All ?? snapshot.totalProblems,
      easy: { solved: acMap.Easy?.count ?? snapshot.easy.solved, total: countMap.Easy ?? snapshot.easy.total },
      medium: { solved: acMap.Medium?.count ?? snapshot.medium.solved, total: countMap.Medium ?? snapshot.medium.total },
      hard: { solved: acMap.Hard?.count ?? snapshot.hard.solved, total: countMap.Hard ?? snapshot.hard.total },
      ranking: user.profile?.ranking ?? snapshot.ranking,
      reputation: user.profile?.reputation ?? snapshot.reputation,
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
      recentSolutions: recentSolutions.length > 0 ? recentSolutions : snapshot.recentSolutions,
      contest: contest
        ? {
            rating: contest.rating != null ? Math.round(contest.rating) : null,
            globalRanking: contest.globalRanking ?? null,
            topPercentage: contest.topPercentage ?? null,
            attendedContestsCount: contest.attendedContestsCount ?? 0,
            badge: null,
            lastContest: null,
          }
        : {
            rating: null,
            globalRanking: (user.profile?.ranking ?? 0) > 0 ? user.profile?.ranking ?? null : null,
            topPercentage: null,
            attendedContestsCount: 0,
            badge: null,
            lastContest: null,
            note: "No contests yet — showing profile global rank",
          },
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return snapshot;
  }
}
