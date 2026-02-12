import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: {
          DEFAULT: "#0a0a0a",
          pure: "#000000",
          soft: "#111111",
          card: "#0d0d0d",
          border: "#1a1a1a",
        },
        green: {
          neon: "#00ff41",
          emerald: "#00e639",
          accent: "#10b981",
          dim: "#059669",
          glow: "rgba(0, 255, 65, 0.15)",
          glowStrong: "rgba(0, 255, 65, 0.35)",
        },
        cyan: {
          neon: "#00ffff",
          accent: "#06b6d4",
          glow: "rgba(0, 255, 255, 0.15)",
        },
        purple: {
          neon: "#a855f7", // Bright purple
          accent: "#9333ea",
          glow: "rgba(168, 85, 247, 0.15)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "typing-cursor": "typing-cursor 0.8s step-end infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", boxShadow: "0 0 20px rgba(0, 255, 65, 0.2)" },
          "50%": { opacity: "1", boxShadow: "0 0 40px rgba(0, 255, 65, 0.4)" },
        },
        "typing-cursor": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      backgroundImage: {
        "grid-pattern": "radial-gradient(circle at 1px 1px, rgba(0, 255, 65, 0.08) 1px, transparent 0)",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        "green-glow": "0 0 30px rgba(0, 255, 65, 0.2)",
        "green-glow-strong": "0 0 50px rgba(0, 255, 65, 0.3)",
        "card-glow": "0 0 0 1px rgba(0, 255, 65, 0.1), 0 20px 50px -12px rgba(0, 0, 0, 0.5)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
