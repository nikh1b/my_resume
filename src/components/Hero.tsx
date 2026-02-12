"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  email: HiMail,
};

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = siteConfig.roles;
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((roleIndex + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const socialEntries = Object.entries(siteConfig.social).filter(([, url]) => url && !url.includes("["));

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black-pure" />
      <div className="absolute inset-0 grid-dots opacity-50" />
      <div className="absolute inset-0 noise-overlay opacity-20" />

      {/* Gradient glow - Mixed Green and Cyan */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-green-neon/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-neon/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDelay: "1s" }} />

      <Particles />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-cyan-neon mb-4 tracking-widest uppercase"
        >
          Hi, I&apos;m
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight mb-4"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-green-neon to-cyan-neon">
            {siteConfig.name}
          </span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="min-h-[2.5rem] font-mono text-lg sm:text-xl text-gray-300 mb-4"
        >
          <span className="text-green-neon">&gt; </span>
          <span>{displayText}</span>
          <span className="animate-typing-cursor ml-0.5 inline-block w-2 h-5 bg-cyan-neon align-middle" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-gray-400 text-lg max-w-xl mx-auto mb-10"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <MagneticButton as="a" href="#projects" className="bg-green-neon/10 border-green-neon/20 hover:bg-green-neon/20 text-green-neon">
            View My Work
          </MagneticButton>
          <MagneticButton as="a" href="#contact" className="bg-cyan-neon/10 border-cyan-neon/20 hover:bg-cyan-neon/20 text-cyan-neon">
            Get In Touch
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-6"
        >
          {socialEntries.map(([key, url], i) => {
            const Icon = socialIcons[key];
            if (!Icon) return null;
            return (
              <motion.a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl text-gray-400 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/5 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Particles() {
  const count = 40;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-1 h-1 rounded-full ${Math.random() > 0.5 ? "bg-green-neon/40" : "bg-cyan-neon/40"}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
