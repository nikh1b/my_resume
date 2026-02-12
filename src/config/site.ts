/**
 * ============================================
 * PERSONAL INFO — Replace with your details
 * ============================================
 */

export const siteConfig = {
  // Your full name (used in Hero, About, Footer)
  name: "Nikhil Singh Bariha",

  // Your professional tagline / one-liner
  tagline: "Versatile Full Stack Developer building scalable, cloud-native applications on GCP.",

  // Roles that cycle in the typing animation (Hero)
  roles: [
    "Full Stack Developer",
    "GCP Cloud Specialist",
    "Open Source Contributor",
    "Problem Solver",
    "Data Engineer",
  ],

  // Short bio for About section
  bio: `Versatile Full Stack Developer with a specialized focus on building scalable, cloud-native applications on Google Cloud Platform (GCP). Expertise spans the entire software development lifecycle, blending React/Angular/Vue frontend development with robust serverless backends and data engineering. Proven track record in open-source contributions, designing secure API architectures, and implementing CI/CD pipelines for automated deployment. Passionate about delivering end-to-end solutions that optimize user experience while maintaining enterprise-grade security and reliability.`,

  // Profile image URL (use a CDN or /profile.jpg in public folder)
  image: "/profile.png",

  // Resume PDF URL for "Download Resume" button
  resumeUrl: "/resume.pdf",

  // GitHub username — used for API (repos, stats, profile link)
  githubUsername: "nikh1b",

  // Social links — leave empty string to hide
  social: {
    github: "https://github.com/nikh1b",
    linkedin: "https://www.linkedin.com/in/nikhil-singh-bariha-6092a022a/",
    twitter: "",
    email: "mailto:Nikhil21101@iiitnr.edu.in",
  },

  // Contact form — set to false to show only email/social
  showContactForm: true,

  // Optional: Calendly or other booking link
  calendarLink: "",

  // Navigation links (anchor IDs)
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  // Stats shown in Hero or Stats section (customize or pull from API later)
  stats: [
    { label: "Projects Completed", value: 3 },
    { label: "Certifications", value: 4 },
    { label: "Years of Learning", value: 4 },
  ],
};

export type SiteConfig = typeof siteConfig;
