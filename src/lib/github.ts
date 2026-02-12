/**
 * GitHub API types and helpers.
 * Replace [YOUR_GITHUB_USERNAME] in site config with your username.
 */

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  homepage: string | null;
  default_branch: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
}

const GITHUB_API = "https://api.github.com";

export async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated&type=owner`,
    {
      next: { revalidate: 60 },
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(process.env.GITHUB_TOKEN && {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        }),
      },
    }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return data as GitHubRepo[];
}

export async function fetchUser(username: string): Promise<GitHubUser | null> {
  const res = await fetch(`${GITHUB_API}/users/${username}`, {
    next: { revalidate: 60 },
    headers: {
      Accept: "application/vnd.github.v3+json",
      ...(process.env.GITHUB_TOKEN && {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      }),
    },
  });
  if (!res.ok) return null;
  return res.json();
}

/** Pinned repo names (add your repo names to feature them at top) */
export const FEATURED_REPO_NAMES: string[] = [
  "portfolio",
  "awesome-project",
  "cli-tool",
];

export function isFeatured(name: string): boolean {
  return FEATURED_REPO_NAMES.some((n) => name.toLowerCase().includes(n.toLowerCase()));
}
