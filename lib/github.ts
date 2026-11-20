import 'server-only';

/**
 * Public GitHub data, fetched at build time and revalidated every 6h (ISR).
 * Works without a token (REST only, events-based heatmap ≈ last 90 days);
 * with GITHUB_TOKEN it uses GraphQL for the real contribution calendar + pinned repos.
 * Every call degrades to null — the UI handles partial or missing data.
 */

export const GITHUB_USERS = ['KarthikeyanMahendran', 'KarthiZenoHosp'] as const;
const REVALIDATE = 60 * 60 * 6;

export interface Repo {
  name: string;
  owner: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export interface DayCount {
  date: string;
  count: number;
}

export interface GitHubData {
  users: { login: string; url: string; publicRepos: number }[];
  repos: Repo[];
  pinned: boolean;
  languages: { name: string; count: number; share: number }[];
  calendar: DayCount[];
  calendarSource: 'contributions' | 'public-events';
  fetchedAt: string;
}

interface RestUser {
  login: string;
  html_url: string;
  public_repos: number;
}
interface RestRepo {
  name: string;
  owner: { login: string };
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}
interface RestEvent {
  created_at: string;
}

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-site',
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: { ...headers(), ...init?.headers },
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface GqlResponse {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
        };
      };
      pinnedItems: {
        nodes: {
          name: string;
          url: string;
          description: string | null;
          stargazerCount: number;
          pushedAt: string;
          owner: { login: string };
          primaryLanguage: { name: string } | null;
        }[];
      };
    } | null;
  };
}

const GQL = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name url description stargazerCount pushedAt owner{login} primaryLanguage{name}}}}}}`;

async function getGraph(login: string) {
  if (!process.env.GITHUB_TOKEN) return null;
  const res = await getJson<GqlResponse>('https://api.github.com/graphql', {
    method: 'POST',
    body: JSON.stringify({ query: GQL, variables: { login } }),
  });
  return res?.data?.user ?? null;
}

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Last `weeks` weeks of days, oldest first, aligned to start on a Sunday. */
function emptyCalendar(weeks: number): Map<string, number> {
  const end = new Date();
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - (weeks * 7 - 1) - end.getUTCDay());
  const map = new Map<string, number>();
  for (const d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) map.set(dayKey(d), 0);
  return map;
}

export async function getGitHubData(): Promise<GitHubData | null> {
  const results = await Promise.all(
    GITHUB_USERS.map(async (login) => {
      const [user, repos, graph] = await Promise.all([
        getJson<RestUser>(`https://api.github.com/users/${login}`),
        getJson<RestRepo[]>(`https://api.github.com/users/${login}/repos?per_page=100&sort=pushed`),
        getGraph(login),
      ]);
      const events = graph
        ? null
        : await getJson<RestEvent[]>(
            `https://api.github.com/users/${login}/events/public?per_page=100`,
          );
      return { login, user, repos, graph, events };
    }),
  );

  if (results.every((r) => !r.user && !r.repos)) return null;

  // Repos: pinned (GraphQL) if available, else most recently pushed public non-forks.
  const pinnedNodes = results.flatMap((r) => r.graph?.pinnedItems.nodes ?? []);
  const ownRepos = results
    .flatMap((r) => r.repos ?? [])
    .filter((r) => !r.fork && !r.archived)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

  const repos: Repo[] = pinnedNodes.length
    ? pinnedNodes.map((n) => ({
        name: n.name,
        owner: n.owner.login,
        url: n.url,
        description: n.description,
        language: n.primaryLanguage?.name ?? null,
        stars: n.stargazerCount,
        pushedAt: n.pushedAt,
      }))
    : ownRepos.slice(0, 6).map((r) => ({
        name: r.name,
        owner: r.owner.login,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      }));

  // Languages by primary-language repo count
  const langCounts = new Map<string, number>();
  for (const r of ownRepos)
    if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
  const totalLang = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, share: count / totalLang }));

  // Calendar: merge both accounts
  const useGraph = results.some((r) => r.graph);
  const cal = emptyCalendar(useGraph ? 52 : 13);
  for (const r of results) {
    if (r.graph) {
      for (const w of r.graph.contributionsCollection.contributionCalendar.weeks) {
        for (const d of w.contributionDays) {
          if (cal.has(d.date)) cal.set(d.date, (cal.get(d.date) ?? 0) + d.contributionCount);
        }
      }
    } else if (r.events) {
      for (const e of r.events) {
        const k = e.created_at.slice(0, 10);
        if (cal.has(k)) cal.set(k, (cal.get(k) ?? 0) + 1);
      }
    }
  }

  return {
    users: results
      .filter((r) => r.user)
      .map((r) => ({
        login: r.user?.login ?? r.login,
        url: r.user?.html_url ?? `https://github.com/${r.login}`,
        publicRepos: r.user?.public_repos ?? 0,
      })),
    repos,
    pinned: pinnedNodes.length > 0,
    languages,
    calendar: [...cal.entries()].map(([date, count]) => ({ date, count })),
    calendarSource: useGraph ? 'contributions' : 'public-events',
    fetchedAt: new Date().toISOString(),
  };
}
