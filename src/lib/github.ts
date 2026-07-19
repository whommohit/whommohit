import { siteConfig } from "@data/site.config";
import fallbackData from "@data/github-fallback.json";

export interface GithubStats {
  publicRepos: number;
  followers: number;
  totalStars: number;
  topLanguages: string[];
}

export interface GithubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
}

export interface GithubCommit {
  repo: string;
  message: string;
  date: string;
}

export interface LanguageBreakdown {
  name: string;
  percentage: number;
}

// Cached fallback used when GITHUB_TOKEN is not set at build time, or the
// API call fails (e.g. rate limiting). Keeps the site fully functional
// without any secrets configured.
const FALLBACK_STATS: GithubStats = {
  publicRepos: 34,
  followers: 512,
  totalStars: 2140,
  topLanguages: ["TypeScript", "Go", "Python", "Rust"],
};

export async function getGithubRepos(): Promise<GithubRepo[]> {
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) return fallbackData.repos as GithubRepo[];

  try {
    const res = await fetch(
      `https://api.github.com/users/${siteConfig.github.username}/repos?sort=updated&per_page=12`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!res.ok) return fallbackData.repos as GithubRepo[];
    const data = (await res.json()) as Array<{
      name: string;
      description: string | null;
      stargazers_count: number;
      forks_count: number;
      language: string | null;
      html_url: string;
    }>;
    return data.map((r) => ({
      name: r.name,
      description: r.description ?? "",
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language ?? "—",
      url: r.html_url,
    }));
  } catch {
    return fallbackData.repos as GithubRepo[];
  }
}

export function getRecentCommits(): GithubCommit[] {
  // Live commit-activity fetching requires per-repo API calls; use the
  // cached snapshot for build performance and rate-limit safety.
  return fallbackData.recentCommits as GithubCommit[];
}

export function getTopLanguages(): LanguageBreakdown[] {
  return fallbackData.topLanguages as LanguageBreakdown[];
}

export async function getGithubStats(): Promise<GithubStats> {
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) return FALLBACK_STATS;

  try {
    const res = await fetch(
      `https://api.github.com/users/${siteConfig.github.username}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    if (!res.ok) return FALLBACK_STATS;
    const data = (await res.json()) as {
      public_repos: number;
      followers: number;
    };
    return {
      ...FALLBACK_STATS,
      publicRepos: data.public_repos ?? FALLBACK_STATS.publicRepos,
      followers: data.followers ?? FALLBACK_STATS.followers,
    };
  } catch {
    return FALLBACK_STATS;
  }
}
