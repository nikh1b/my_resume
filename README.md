# Developer Portfolio

A premium, professional developer portfolio with a black and neon green theme. Built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features

- **Design**: Dark theme (#0a0a0a, #000000) with neon/emerald green accents (#00ff41, #10b981), glassmorphism cards, grid dot backgrounds
- **Animations**: Page load preloader, typing effect in hero, scroll-triggered animations, magnetic buttons, 3D card tilt on project cards, counter animations
- **Sections**: Hero, About, Skills, Projects (GitHub), GitHub Stats, Experience timeline, Contact form, Footer
- **GitHub Integration**: Fetches your public repos, featured projects, search/filter/sort, contribution graph, stats (repos, stars, followers)
- **Responsive**: Mobile-first, hamburger menu, touch-friendly
- **Polish**: Custom green scrollbar, selection color, favicon, SEO meta tags

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your personal info

Edit **`src/config/site.ts`** and replace:

| Placeholder | What to add |
|------------|-------------|
| `[YOUR_NAME]` | Your full name |
| `[YOUR_BIO]` | Short professional bio |
| `[YOUR_GITHUB_USERNAME]` | GitHub username (required for Projects & Stats) |
| `[YOUR_USERNAME]` in social URLs | Your LinkedIn / Twitter handles |
| `your.email@example.com` | Your email |
| `siteConfig.image` | Path to your photo (e.g. `/profile.jpg` in `public/`) or URL |
| `siteConfig.resumeUrl` | Path to your resume PDF (e.g. `/resume.pdf`) |

### 3. Featured projects

In **`src/lib/github.ts`**, set `FEATURED_REPO_NAMES` to repo names you want to highlight (e.g. `["portfolio", "my-app"]`). Repos whose names contain any of these will appear in the “Featured” block.

### 4. (Optional) GitHub token

For higher rate limits, create a [GitHub Personal Access Token](https://github.com/settings/tokens) with `public_repo` and add to `.env.local`:

```
GITHUB_TOKEN=ghp_xxxx
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Build for production

```bash
npm run build
npm start
```

## Project structure

- `src/app/` — Next.js App Router (layout, page, globals.css)
- `src/components/` — Nav, Footer, Hero, About, Skills, Projects, ProjectCard, GitHubStats, Experience, Contact, Preloader, CustomCursor, MagneticButton
- `src/config/site.ts` — **Your personalization (name, bio, GitHub, social, etc.)**
- `src/lib/github.ts` — GitHub API types and fetch helpers
- `src/hooks/useCountUp.ts` — Counter animation hook

## Customization

- **Colors**: Edit `tailwind.config.ts` and `src/app/globals.css` for green/black values.
- **Sections**: Add or remove sections in `src/app/page.tsx`.
- **Experience / highlights**: Edit the `timeline` array in `Experience.tsx` and `highlights` in `About.tsx`.

Built with 💚
