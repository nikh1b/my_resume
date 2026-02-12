"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

const highlights = [
  "Full Stack Developer specializing in GCP",
  "Expertise in React/Angular/Vue frontend",
  "Serverless backend & data engineering",
  "Open source contributor & API architect",
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    visible: { transition: { staggerChildren: 0.1 } },
    hidden: {},
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div className="order-2 md:order-1">
            <motion.span variants={itemVariants} className="font-mono text-cyan-neon text-sm tracking-wider uppercase">
              About Me
            </motion.span>
            <motion.h2 variants={itemVariants} className="text-4xl font-bold text-white mt-2 mb-6">
              Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-neon to-cyan-neon">digital experiences</span> that matter
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-400 leading-relaxed mb-8">
              {siteConfig.bio}
            </motion.p>
            <div className="flex flex-wrap gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  variants={itemVariants}
                  className={`px-4 py-2 rounded-lg border text-sm ${i % 2 === 0
                      ? "border-green-neon/20 bg-green-neon/5 text-green-neon"
                      : "border-cyan-neon/20 bg-cyan-neon/5 text-cyan-neon"
                    }`}
                >
                  {item}
                </motion.div>
              ))}
            </div>
            <motion.div variants={itemVariants}>
              <MagneticButton as="a" href={siteConfig.resumeUrl} className="bg-white/5 border-white/10 hover:bg-white/10 text-white">
                Download Resume
              </MagneticButton>
            </motion.div>
          </div>
          <motion.div
            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
            className="order-1 md:order-2 flex justify-center"
          >
            <AboutProfileImage />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutProfileImage() {
  const [error, setError] = useState(false);
  const name = siteConfig.name;
  const initial = name.charAt(0).toUpperCase();
  const showImage = siteConfig.image && !error;
  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,255,128,0.1)] bg-black-soft flex items-center justify-center group">
      <div className="absolute inset-0 bg-gradient-to-tr from-green-neon/20 to-cyan-neon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none mix-blend-overlay" />
      {showImage && (
        <img
          src={siteConfig.image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover z-10"
          onError={() => setError(true)}
        />
      )}
      <span className="text-6xl font-bold text-gray-700 z-0">{initial}</span>
    </div>
  );
}
