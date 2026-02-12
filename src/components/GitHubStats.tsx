"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/site";
import { useInViewCountUp } from "@/hooks/useCountUp";

function StatCard({
  label,
  value,
  innerRef,
  isInView,
}: {
  label: string;
  value: number;
  innerRef: React.RefObject<HTMLDivElement | null>;
  isInView: boolean;
}) {
  return (
    <motion.div
      ref={innerRef as React.Ref<HTMLDivElement>}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      className="glass-card rounded-xl p-6 text-center"
    >
      <div className="font-mono text-3xl font-bold text-green-neon">{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </motion.div>
  );
}

export interface StatsResponse {
  repos: number;
  stars: number;
  followers: number;
}

export function GitHubStatsSection({ stats: initialStats }: { stats: StatsResponse | null }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const reposCount = useInViewCountUp(initialStats?.repos ?? 0, 1500);
  const starsCount = useInViewCountUp(initialStats?.stars ?? 0, 1800);
  const followersCount = useInViewCountUp(initialStats?.followers ?? 0, 1600);

  const username = siteConfig.githubUsername.replace("[YOUR_GITHUB_USERNAME]", "") || "github";
  const profileUrl = `https://github.com/${username}`;
  const contributionUrl = `https://github.com/${username}?tab=overview&from=2024-01-01`;

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="font-mono text-green-neon text-sm">GitHub</span>
          <h2 className="text-4xl font-bold text-white mt-2">Stats & Activity</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <StatCard label="Public Repos" value={reposCount.count} innerRef={reposCount.ref} isInView={isInView} />
          <StatCard label="Stars Earned" value={starsCount.count} innerRef={starsCount.ref} isInView={isInView} />
          <StatCard label="Followers" value={followersCount.count} innerRef={followersCount.ref} isInView={isInView} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-6 overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-green-neon text-sm">Contribution graph</span>
            <a
              href={contributionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-neon hover:underline"
            >
              View on GitHub →
            </a>
          </div>
          <div className="flex justify-center">
            <img
              src={`https://ghchart.rshah.org/${username}`}
              alt="GitHub contribution chart"
              className="w-full max-w-4xl h-auto rounded-lg opacity-90"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-neon/15 border border-green-neon/30 text-green-neon hover:bg-green-neon/25 transition-all"
          >
            Visit my GitHub profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
