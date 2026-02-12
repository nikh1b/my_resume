import { siteConfig } from "@/config/site";
import { fetchUserRepos } from "@/lib/github";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { GitHubStatsSection } from "@/components/GitHubStats";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

async function getGitHubStats(username: string) {
  try {
    const [reposRes, userRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}/repos?per_page=100`, {
        next: { revalidate: 60 },
        headers: process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {},
      }),
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 60 },
        headers: process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {},
      }),
    ]);
    if (!reposRes.ok || !userRes.ok) return null;
    const repos = await reposRes.json();
    const user = await userRes.json();
    const stars = repos.reduce(
      (acc: number, r: { stargazers_count: number }) => acc + r.stargazers_count,
      0
    );
    return {
      repos: user.public_repos ?? repos.length,
      stars,
      followers: user.followers ?? 0,
    };
  } catch {
    return null;
  }
}

export default async function Home() {
  const username = siteConfig.githubUsername.replace("[YOUR_GITHUB_USERNAME]", "").trim();
  const [repos, stats] = await Promise.all([
    username ? fetchUserRepos(username) : Promise.resolve([]),
    username ? getGitHubStats(username) : Promise.resolve(null),
  ]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects repos={repos} />
      <GitHubStatsSection stats={stats} />
      <Experience />
      <Contact />
    </>
  );
}
