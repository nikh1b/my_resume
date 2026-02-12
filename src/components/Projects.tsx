"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { fetchUserRepos, isFeatured } from "@/lib/github";
import { ProjectCard } from "./ProjectCard";

const REPOS_PER_PAGE = 9;

export function Projects({ repos: initialRepos }: { repos: Awaited<ReturnType<typeof fetchUserRepos>> }) {
  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState<"updated" | "stars" | "name">("updated");
  const [page, setPage] = useState(1);

  const languages = useMemo(() => {
    const set = new Set<string>();
    initialRepos.forEach((r) => r.language && set.add(r.language));
    return Array.from(set).sort();
  }, [initialRepos]);

  const filteredAndSorted = useMemo(() => {
    let list = initialRepos.filter((r) => {
      const matchSearch =
        !search ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        (r.description && r.description.toLowerCase().includes(search.toLowerCase()));
      const matchLang = !languageFilter || r.language === languageFilter;
      return matchSearch && matchLang;
    });
    if (sortBy === "stars") list = [...list].sort((a, b) => b.stargazers_count - a.stargazers_count);
    else if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else list = [...list].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
    return list;
  }, [initialRepos, search, languageFilter, sortBy]);

  const featured = useMemo(
    () => filteredAndSorted.filter((r) => isFeatured(r.name)).slice(0, 4),
    [filteredAndSorted]
  );
  const others = useMemo(
    () => filteredAndSorted.filter((r) => !isFeatured(r.name)),
    [filteredAndSorted]
  );

  const paginatedOthers = useMemo(() => {
    const start = (page - 1) * REPOS_PER_PAGE;
    return others.slice(start, start + REPOS_PER_PAGE);
  }, [others, page]);

  const totalPages = Math.ceil(others.length / REPOS_PER_PAGE);
  const showFeatured = featured.length > 0;

  const githubUrl = siteConfig.social.github?.replace("[YOUR_GITHUB_USERNAME]", siteConfig.githubUsername) || `https://github.com/${siteConfig.githubUsername}`;

  return (
    <section id="projects" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <span className="font-mono text-cyan-neon text-sm tracking-wider uppercase">Projects</span>
            <h2 className="text-4xl font-bold text-white mt-2">From GitHub</h2>
            <p className="text-gray-400 mt-1">Repositories from my GitHub profile.</p>
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan-neon hover:underline"
          >
            View all on GitHub <FaGithub className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 mb-10"
        >
          <input
            type="text"
            placeholder="Search repos..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 rounded-lg bg-black-soft border border-white/10 text-white placeholder-gray-500 focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none w-full sm:w-64"
          />
          <select
            value={languageFilter}
            onChange={(e) => {
              setLanguageFilter(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 rounded-lg bg-black-soft border border-white/10 text-white focus:border-cyan-neon focus:outline-none"
          >
            <option value="">All languages</option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as "updated" | "stars" | "name");
              setPage(1);
            }}
            className="px-4 py-2 rounded-lg bg-black-soft border border-white/10 text-white focus:border-cyan-neon focus:outline-none"
          >
            <option value="updated">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="name">Name</option>
          </select>
        </motion.div>

        {showFeatured && (
          <div className="mb-12">
            <h3 className="font-mono text-green-neon text-sm mb-4 uppercase tracking-wider">Featured</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {featured.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} featured />
              ))}
            </div>
          </div>
        )}

        <h3 className="font-mono text-cyan-neon text-sm mb-4 uppercase tracking-wider">All repositories</h3>
        {filteredAndSorted.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-gray-500 mb-2">
              {initialRepos.length === 0
                ? "Add your GitHub username in src/config/site.ts to load your repositories."
                : "No repositories match your filters."}
            </p>
            {initialRepos.length === 0 && (
              <p className="text-sm text-gray-600">Then run the app and your public repos will appear here.</p>
            )}
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedOthers.map((repo) => (
                <ProjectCard key={repo.id} repo={repo} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg border border-cyan-neon/30 text-cyan-neon disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cyan-neon/10"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-400 font-mono">
                  {page} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-lg border border-cyan-neon/30 text-cyan-neon disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cyan-neon/10"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
