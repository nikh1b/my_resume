"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { siteConfig } from "@/config/site";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  email: HiMail,
};

export function Footer() {
  const socialEntries = Object.entries(siteConfig.social).filter(([, url]) => url && !url.includes("["));

  return (
    <footer className="relative border-t border-white/5 bg-black-soft">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-semibold text-white">{siteConfig.name}</span>
            <p className="text-sm text-gray-500">Built with 💚 & 💙</p>
          </div>
          <div className="flex gap-6">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-400 hover:text-cyan-neon transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex gap-4">
            {socialEntries.map(([key, url]) => {
              const Icon = socialIcons[key];
              if (!Icon) return null;
              return (
                <motion.a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-cyan-neon hover:bg-cyan-neon/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
        <motion.a
          href="#home"
          className="fixed bottom-8 right-8 p-3 rounded-full bg-cyan-neon/15 border border-cyan-neon/30 text-cyan-neon hover:bg-cyan-neon/25 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.a>
      </div>
    </footer>
  );
}
