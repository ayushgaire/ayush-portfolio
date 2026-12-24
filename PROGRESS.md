# AyushGaire.com Redesign — Progress

Started 2026-12-23. Read this first if resuming after an interruption — it tracks exactly what landed and what's next so nothing gets redone or lost.

## Completed
- Re-linked the local repo to GitHub `origin` (it had lost `.git` entirely — every file frozen at the moment PR #5 merged, likely a plain copy rather than a clone. Verified content was byte-identical to `main` before touching anything; nothing was lost).
- Read and verified the updated résumé (`~/Desktop/Ayush_Gaire_Resume.docx`) against the redesign brief. Confirmed accurate: GPA 3.2/4.0, Codyza's 71 members/5-person board/4 teams/90-day program/660+ hours/17 certificates, NepalDisaster's 2,000+ flood-response visitors, NepalBuddy's 112 destinations/7 provinces/10 itineraries/130+ commits.
- Independently verified NepalBuddy's "130+ commits, Primary developer" claim against the real `nepalbuddy` repo on disk (`~/Desktop/nepalbuddy-live`): 206 of 216 commits are Ayush's, under two name variants; 10 from two real teammates. Claim confirmed, if anything conservative.
- Confirmed with Ayush: LinkedIn URL (`linkedin.com/in/ayush-gaire-131612345`) is real — keep it.
- `src/data/content.js`: added GPA, updated coursework (dropped Data Structures & Algorithms / Object-Oriented Programming, added R Programming — matches résumé exactly), added Flask/Nginx/REST APIs/RBAC to skills, gave NepalDisaster its first confirmed tech line (JavaScript, Live Data Pipelines, Service Workers).
- `src/pages/projects/caseStudyData.js`: NepalDisaster's "Current state" section now states the verified 2,000+ visitor stat instead of "not claiming any user count" (that line was accurate when written; it no longer is).

## P0 (résumé sync) — COMPLETE as of 2026-12-23
All of the following landed and were verified on the dev server (desktop, the AI assistant, and a render+text-extraction check of the new PDF):
- [x] NepalBuddy `content.js` entry — tech stack (React, TypeScript, Supabase, PostgreSQL, Vercel), stats, "primary developer" framing. Attribution pill stays "Team" (accurate — 10 of 216 commits are two real teammates'), but role/description now say primary developer.
- [x] Codyza `EXPERIENCE` bullets — 71 members, 5-person board, 4 teams, 90-day program, 660+ hours, 17 certificates, as of December 2026. Fixed a real error: site said founded "2026," résumé says 2025.
- [x] YMCA `EXPERIENCE` bullets — synced to the résumé's more specific wording (Facility Employment and Application pages).
- [x] Added Know Your Finance (real repo `github.com/ayushgaire/KnowYourFinance`) and MentorshipMatch (BPA competition team project; no GitHub link — repo belongs to teammate account `aashishgaire999`, not Ayush's) to `EARLIER_WORK`.
- [x] Restored QuickNotes to `EARLIER_WORK` — found it in this repo's own git history (it was a real, previously-shipped entry removed in an earlier cleanup pass); its old Netlify deploy URL still returns HTTP 200, so used the original verified tech/description rather than inventing anything.
- [x] EV Nepal — investigated repos, gists, GitHub search, and this repo's git history. Nothing found anywhere beyond the bare name in the résumé. Left pending; needs a one-line description from Ayush.
- [x] Synced `src/data/facts.js` — Codyza overview/size/leadership, education (added GPA fact), NepalBuddy's 5 facts rewritten from "unconfirmed" to confirmed (primary developer, real stack, frontend/backend contributions — flipped `self: false` → `true` where it was actually his work), NepalDisaster's status fact now states the verified 2,000+ visitor number instead of "not claiming any user count," plus a new nd-tech fact.
- [x] Filled the real LinkedIn handle into the résumé docx (was `[ADD-YOUR-HANDLE]`), regenerated `public/resume.pdf` via LibreOffice, verified by rendering it to an image and reading it visually, plus a full text extraction — clean, no corruption, every other line unchanged.
- [x] Added GPA display to the About summary card and the full About page (it existed in data but nothing rendered it).
- [x] Small real bug fix found along the way: the "Other projects" compact list in `EarlierWorkPage.jsx` only ever checked `url` for a link, never `github` — invisible gap until Know Your Finance (which only has a GitHub link) exposed it. Added a fallback.
- [x] Scanned Hero/Career/Journey/Recognitions/Socials/SEO meta — nothing else stale found (meta descriptions are high-level, no embedded stats to go wrong).
- [x] Dev-server smoke test — About/Experience/Projects/Earlier-Work/Résumé pages all correct, AI assistant correctly answers both a NepalBuddy ownership question and a Codyza-size question with the new facts, no console errors.
- [x] Committed in 4 logical stages on branch `resume-sync-dec2026`, pushed, opened [PR #6](https://github.com/ayushgaire/ayush-portfolio/pull/6) against `main`. Checks passing (2/2), mergeable, clean. Preview: https://ayush-portfolio-git-resume-sync-dec2026-ayushgaires-projects.vercel.app

**P0 is fully done. Not merged — left for Ayush to review, same as every prior PR.**

## Opus research — launched 2026-12-23
Brief: ~30 exceptional portfolios plus a deep study of ashishgaire.com, looking for original ideas for Project X-Ray, a living profile, proof-of-work, skill visualization, and recruiter mode. Deliverable: a written report with three creative directions and a recommendation — not code. Status: pending (check back in this session for its result).

## Phase 2 — after P0 is verified and committed
Not started. Full scope is in the original brief (pasted into chat 2026-12-23): Project X-Ray, living profile with real weather/time/location, proof-of-work section, interactive skill visualization tied to real projects, recruiter mode, command palette, SEO/performance/accessibility pass. Sequencing depends on what Opus's research turns up — do not start building any of this until that research is reviewed and a direction is picked.

## Known issues / explicitly not acting on
- The GitHub account `8sjv9ctzx4-crypto` that pushed an unexplained commit to this repo months ago also has 12 commits on the NepalBuddy repo. Ayush knows; explicitly told me (2026-12-23) not to investigate further right now — unrelated to this project.

## If this session gets interrupted
1. Read this file top to bottom.
2. Run `git log --oneline -10` and `git status` on this project to see exactly which of the above already landed as commits vs. uncommitted edits.
3. Resume at the first unchecked item under "Pending — P0" (or, if that's all done and committed, move to Phase 2 using whatever Opus returned).
