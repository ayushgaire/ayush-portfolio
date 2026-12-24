# Ayush Gaire — Portfolio

A clean, editorial personal portfolio: warm off-white background, bold serif
display headline, and a precisely typeset ledger of real, attributed work.

**Stack:** React + Vite · Tailwind CSS · Motion (Framer Motion) + Lenis ·
Lucide React

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (default http://localhost:5173).

## Build & preview

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
4. Deploy. `vercel.json` already handles SPA routing.

## Customization

| What | Where |
|------|-------|
| All text content, projects, experience, socials | `src/data/content.js` |
| Project case-study pages | `src/pages/projects/caseStudyData.js` |
| Theme colors / fonts | `tailwind.config.js` & `src/index.css` |
| **Résumé download** | put `resume.pdf` in `/public`, then set `ASSETS.resume` in `content.js` |
| **Profile photo** | put `profile.jpg` in `/public`, then set `ASSETS.portrait` in `content.js` |

Both upload slots default to `null` (hidden) until you set the path in
`content.js` — no broken links or placeholder content ever ships.

## Sections

Home · Featured Work (project case studies) · Experience · About ·
Recognition · Contact · Footer

© 2026 Ayush Gaire. Built with React + Vite.
