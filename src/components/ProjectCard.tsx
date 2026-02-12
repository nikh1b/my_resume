"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import type { GitHubRepo } from "@/lib/github";

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3776ab",
  Go: "#00add8",
  Rust: "#ce422b",
  HTML: "#e34f26",
  CSS: "#1572b6",
  Vue: "#4fc08d",
  Swift: "#fa7343",
  Kotlin: "#7f52ff",
};

export function ProjectCard({
  repo,
  featured = false,
}: {
  repo: GitHubRepo;
  featured?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !featured) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = (e.clientY - centerY) / 20;
    const rotateY = (centerX - e.clientX) / 20;
    x.set(rotateX);
    y.set(rotateY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const transform = useMotionTemplate`perspective(800px) rotateX(${x}deg) rotateY(${y}deg)`;
  const langColor = repo.language ? LANGUAGE_COLORS[repo.language] ?? "#10b981" : "#10b981";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ transform: featured ? transform : undefined }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass-card rounded-xl overflow-hidden transition-all duration-300 group ${
        featured ? "p-0" : "p-5"
      }`}
    >
      <div className={featured ? "p-6" : ""}>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-white group-hover:text-green-neon transition-colors truncate">
            {repo.name}
          </h3>
          {repo.language && (
            <span className="flex items-center gap-1.5 shrink-0">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: langColor }}
              />
              <span className="text-xs text-gray-500 font-mono">{repo.language}</span>
            </span>
          )}
        </div>
        {repo.description && (
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">{repo.description}</p>
        )}
        {repo.topics && repo.topics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {repo.topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="px-2 py-0.5 rounded text-xs bg-green-neon/10 text-green-neon/90 border border-green-neon/20"
              >
                {topic}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span>★</span> {repo.stargazers_count}
            </span>
            <span className="flex items-center gap-1">⎇ {repo.forks_count}</span>
          </div>
          <div className="flex gap-2">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-400 hover:text-green-neon hover:bg-green-neon/10 transition-colors"
              aria-label="View code"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-400 hover:text-green-neon hover:bg-green-neon/10 transition-colors"
                aria-label="Live demo"
              >
                <FaExternalLinkAlt className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
