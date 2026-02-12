"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories: { title: string; items: string[] }[] = [
  { title: "Frontend", items: ["React", "Angular", "Vue", "HTML5", "CSS3", "JavaScript", "AJAX"] },
  { title: "Backend", items: ["Node.js", "ExpressJS", "RESTful APIs", "JWT Authentication", "API Design"] },
  { title: "Languages", items: ["Java", "JavaScript", "Python", "C++", "SQL"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "SQLite", "Database Design", "Query Optimization"] },
  { title: "Cloud & DevOps", items: ["Google Cloud Platform (GCP)", "AWS", "CI/CD", "Git", "GitHub"] },
  { title: "Tools", items: ["VS Code", "Android Studio", "Postman", "MongoDB Compass", "Git"] },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-neon text-sm tracking-wider uppercase">Skills & Tech Stack</span>
          <h2 className="text-4xl font-bold text-white mt-2">Technologies I work with</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              variants={item}
              className={`glass-card rounded-xl p-6 transition-all duration-300 group border ${i % 2 === 0 ? "hover:border-green-neon/40" : "hover:border-cyan-neon/40"
                }`}
            >
              <h3 className={`font-mono text-sm mb-4 ${i % 2 === 0 ? "text-green-neon" : "text-cyan-neon"}`}>{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-md bg-black-soft border text-gray-300 text-sm transition-colors ${i % 2 === 0
                        ? "border-green-neon/10 group-hover:border-green-neon/30 group-hover:text-green-neon"
                        : "border-cyan-neon/10 group-hover:border-cyan-neon/30 group-hover:text-cyan-neon"
                      }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated skill bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-16 grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          {[
            { label: "Frontend Development", percent: 95 },
            { label: "Backend & APIs", percent: 88 },
            { label: "System Design", percent: 82 },
            { label: "DevOps & Tooling", percent: 75 },
          ].map(({ label, percent }, i) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{label}</span>
                <span className={`font-mono ${i % 2 === 0 ? "text-green-neon" : "text-cyan-neon"}`}>{percent}%</span>
              </div>
              <div className="h-2 rounded-full bg-black-border overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-green-neon to-cyan-neon"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${percent}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
