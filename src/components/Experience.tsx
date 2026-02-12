"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timeline = [
  {
    role: "Bachelor of Technology",
    company: "Indian Institute of Information Technology (IIIT) Naya Raipur",
    period: "2021 – 2025",
    points: [
      "Electronics and Communication Engineering",
      "Relevant coursework: Digital Electronics, Embedded Systems, Signal Processing, Communication Systems, Computer Networks, Microprocessors, Circuit Design, Control Systems",
    ],
    side: "left",
  },
  {
    role: "Virtual Internships & Certifications",
    company: "Various Organizations",
    period: "2022 – 2024",
    points: [
      "JPMorganChase Software Engineering Completion Certificate",
      "AWS Solutions Architecture Completion Certificate",
      "Vista Equity Partners AI in Action Completion Certificate",
      "British Airways Data Science Completion Certificate",
    ],
    side: "right",
  },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-green-neon text-sm">Experience</span>
          <h2 className="text-4xl font-bold text-white mt-2">Work & Education</h2>
        </motion.div>

        <div ref={ref} className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-green-neon/50 via-green-neon/30 to-transparent"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
          />
          {timeline.map((entry, i) => (
            <motion.div
              key={`${entry.role}-${entry.period}`}
              initial={{ opacity: 0, x: entry.side === "left" ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex items-center gap-8 mb-12 last:mb-0 ${
                entry.side === "left" ? "flex-row" : "flex-row-reverse"
              }`}
            >
              <div className={`flex-1 ${entry.side === "left" ? "text-right pr-12" : "text-left pl-12"}`}>
                <div className="glass-card rounded-xl p-6 inline-block text-left">
                  <span className="font-mono text-green-neon text-xs">{entry.period}</span>
                  <h3 className="text-xl font-semibold text-white mt-1">{entry.role}</h3>
                  <p className="text-gray-400 text-sm">{entry.company}</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-400">
                    {entry.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-green-neon shrink-0">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-neon shadow-[0_0_20px_rgba(0,255,65,0.5)] shrink-0" />
              <div className="flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
