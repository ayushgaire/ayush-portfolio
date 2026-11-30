# Ayush Gaire — Portfolio

A clean, editorial personal portfolio: warm off-white background, bold serif
display headline, and a grounded AI assistant that answers real questions
about my background, projects, and experience.

**Stack:** React + Vite · Tailwind CSS · Motion (Framer Motion) + Lenis ·
Lucide React · Google Gemini (AI assistant) · Vercel KV / Upstash Redis
(rate limiting)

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

## The AI assistant ("Ask about my work")

A real assistant backed by Google Gemini, with a deterministic grounded
fallback if no API key is set or the quota is exhausted. See `.env.example`
for every environment variable it uses (Gemini key/model, rate limits,
optional Vercel KV / Upstash credentials for durable rate limiting). It never
answers from anything but the structured facts in `src/data/facts.js`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output `dist`.
4. Add the environment variables from `.env.example` (at minimum
   `GEMINI_API_KEY` for live AI answers — the site works without it).
5. Deploy. `vercel.json` already handles SPA routing.

## Customization

| What | Where |
|------|-------|
| All text content, projects, experience, socials | `src/data/content.js` |
| AI assistant's knowledge base (facts, keywords) | `src/data/facts.js` |
| Project case-study pages | `src/pages/projects/caseStudyData.js` |
| Theme colors / fonts | `tailwind.config.js` & `src/index.css` |
| **Résumé download** | put `resume.pdf` in `/public`, then set `ASSETS.resume` in `content.js` |
| **Profile photo** | put `profile.jpg` in `/public`, then set `ASSETS.portrait` in `content.js` |

Both upload slots default to `null` (hidden) until you set the path in
`content.js` — no broken links or placeholder content ever ships.

## Sections

Home · Featured Work (project case studies) · Ask about my work (AI) ·
Experience · About · Recognition · Contact · Footer

© 2026 Ayush Gaire. Built with React + Vite.
