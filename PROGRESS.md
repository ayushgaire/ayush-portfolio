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

**P0 is fully done.** PR #6 was merged by Ayush.

## Opus research — returned 2026-12-23
Full report delivered as a chat message in this session (not duplicated here). Recommended **Direction B, "In Service"**: real local time for Marshall/Miyazaki/Kathmandu as the hero's structure instead of a generic glance card, a "follow one real action through the product" X-Ray instead of decorative scans or hotspots, and an explicit flat "Brief" recruiter-mode page. Flagged that ayushgaire.com and ashishgaire.com currently read as too similar (same display font, same card-next-to-name layout, same poke/wave counter, same AI-chat pattern) — differentiation is a hard requirement for whatever gets built. Full build order and reference-site list are in the chat transcript.

## Attribution conflicts — found by research, independently re-verified by me, 2026-12-23
The research surfaced real conflicts between this site and the actual public record. I re-checked the serious ones myself (GitHub API calls, direct page fetches) rather than trust a subagent's report secondhand.

- **FORESIGHT — resolved.** The public repo (`aashishgaire999/Foresight`) lists exactly one contributor (Ashish, 60 commits) and its README says, in his words, "I wrote the code, and the team shaped the idea and the product decisions with me." This directly contradicted the site's "worked on both frontend and backend" claim. **Asked Ayush; he said "soften it for now."** Changed `content.js` role to "Team Member", `caseStudyData.js`'s "Role and attribution" to state only the team result with no personal code claim, and `facts.js`'s `fs-contrib` fact to say his contribution "isn't separately documented" (flipped `self: true` → `false` to match). His résumé (`Ayush_Gaire_Resume.docx`) still says "as frontend/backend developer" — I did not touch his résumé's own wording without being asked; flagging it here.
- **NepalBuddy commit count — fixed.** Was citing "206 of 216" (from local `git shortlog`, which split one GitHub account across two differently-cased author-name strings). GitHub's own contributors API — what a recruiter actually sees — shows 198. Corrected in both `content.js` and `facts.js`.
- **NepalDisaster wording — documented, not yet fixed.** The project's own credits page (nepaldisaster.com/about-developer) describes Ayush's role more narrowly than this site does: "helps guide product decisions and test the platform... identifies bugs, reviews live-data and alert behaviour... also supported the live-data pipeline, flood-alert system and bilingual interface" (their word: *supported*) versus this site's "contributed to... helping shape" framing across 8 separate facts plus the case-study page's "My role"/"What I contributed" sections plus `content.js`'s `shortDescription`. This needs a careful, complete pass across all of it in one go rather than a partial edit that leaves some files more modest than others — left as a clean follow-up rather than rushed here.
- **Codyza member count — documented, not yet resolved.** Three different numbers exist: the résumé says 71 (used on this site, dated "as of December 2026"), the old site said 35+, and Codyza's own live About page currently implies ~98 ("Join Samuel, Thomas, YANANT and 95 others"). Left the résumé's 71 in place since it's a defensible, explicitly-dated snapshot, not an active falsehood — but Ayush should decide whether this should become a live-fetched number eventually, and which figure to use meanwhile.
- **NepalBuddy README says "a recreation of nepalbuddy.com"** with "seeded placeholders" for images and "illustrative" agency listings. Not acted on — ambiguous whether this describes the current live production site or an earlier/dev state. Worth asking Ayush directly rather than guessing.

## Next steps
1. Commit the FORESIGHT + NepalBuddy-count fixes, open a small PR, verify, report back before starting Phase 2 — a attribution-integrity fix is a different kind of change than a creative rebuild and deserves its own review. **Done — PR #7, merged.**
2. Once confirmed, begin Phase 2 Stage 1 (Direction B): new typeface, trimmed hero with the three-city time rows, reordered project chapters, screenshot crop fixes, last-push line fix.
3. Revisit the NepalDisaster wording pass and the Codyza count question when Ayush has bandwidth — not blocking.

## Second research pass + 5 interactive mockups — 2026-12-23/24
Ayush asked for a second, more specific research pass (successful working engineers' portfolios, weighted toward the Bay Area tech scene — a different population than the first pass's design-award sites) and 5 fully different, working, animated mockups to react to, not written descriptions. Opus's report ranked: 1) Today's Special (a working QR-publish demo as the hero), 2) Four Posters (five full-screen flat-color posters), 3) The Contribution Ledger (one precisely-typeset table), 4) Postcards (flip-card places), 5) Open Windows (a tidy desktop of already-open project windows). Full report delivered in chat, not duplicated here.

Captured fresh screenshots of the three live project sites (NepalBuddy's and NepalDisaster's had both visibly changed since the stale local assets) and pulled real menu items from namastekalika.com for the Today's Special demo, rather than inventing any. Built and published all 5 as working Claude artifacts — real hover/press animation on every button, a working curry-publish interaction in #1, a working flip-to-list "Tidy up" in #5, all using the verified attribution language (NepalBuddy: primary developer/198 commits; NepalDisaster: contributor; FORESIGHT: team member, no code claim) rather than anything stronger. None of the 5 reuse DM Serif Display, a left-name/right-card hero, a poke counter, or an AI box in the hero, per the research's explicit differentiation requirement against ashishgaire.com.

Links (not merged into the site — these are standalone artifacts for Ayush to react to):
- Today's Special — https://claude.ai/artifact/WF3HR6VFvKiryHAVqj38CM
- Four Posters — https://claude.ai/artifact/4bZ7qtnycFVSThhJEVDvbh
- The Contribution Ledger — https://claude.ai/artifact/7gvP6av23PrLjhCFCVBVGZ
- Postcards — https://claude.ai/artifact/XuiMYGTP1co3WmSJFR3Ci6
- Open Windows — https://claude.ai/artifact/CC2pZtR7ipe38X68i3Q28T

Research also repeated two outstanding items already logged above (Codyza's conflicting counts; a stale NepalBuddy screenshot — now fixed in these mockups, still stale in the live repo) and flagged the Namaste Kalika footer's "Powered by Codyza" vs. the site's "built independently" as a new small inconsistency worth a one-line explanation from Ayush, not yet addressed.

**Next:** wait for Ayush's reaction to the 5 mockups, then build whichever direction (or blend) he picks into the actual site as Phase 2 Stage 1.

## Opus research — launched 2026-12-23
Brief: ~30 exceptional portfolios plus a deep study of ashishgaire.com, looking for original ideas for Project X-Ray, a living profile, proof-of-work, skill visualization, and recruiter mode. Deliverable: a written report with three creative directions and a recommendation — not code. Status: pending (check back in this session for its result).

## Phase 2 — after P0 is verified and committed
Not started. Full scope is in the original brief (pasted into chat 2026-12-23): Project X-Ray, living profile with real weather/time/location, proof-of-work section, interactive skill visualization tied to real projects, recruiter mode, command palette, SEO/performance/accessibility pass. Sequencing depends on what Opus's research turns up — do not start building any of this until that research is reviewed and a direction is picked.

## Known issues / explicitly not acting on
- The GitHub account `8sjv9ctzx4-crypto` that pushed an unexplained commit to this repo months ago also has 12 commits on the NepalBuddy repo. Ayush knows; explicitly told me (2026-12-23) not to investigate further right now — unrelated to this project.

## Phase 2 Stage 1 — "The Contribution Ledger" — 2026-12-24, merged
Ayush picked mockup #3 (The Contribution Ledger) from the 5 above. A parallel/earlier session in this project built it out fully while this one was mid-usage-limit-reset: a home-page rebuild (precise typeset table, exact-commit-count ownership bars, Short/Full detail toggle), a Gantt-style timeline + skill/project stack matrix replacing the old text blocks, per-page Ledger styling, self-hosted IBM Plex fonts, a print-as-résumé layout, a build-stamp footer colophon, and assorted dedup/polish passes. Landed as 8 stacked PRs (#15–22, each branched from the previous — `gh pr diff` on a later one shows the whole stack, not just its own change; use `git diff origin/<parent> origin/<child>` to see a stacked PR's true diff). Reviewed each one's real diff before merge; found and fixed one gap (NepalBuddy's case study was missing the team-attribution section every other case study has — PR #23). Confirmed via a full local sequential-merge simulation that the fix survives the whole stack. All 8 plus #23 merged by Ayush.

## Third research pass — illustrated-portfolio concept — 2026-12-24
Ayush designed his own new direction (AI-illustrated Japanese-woodblock-print hero banner unifying Nepal/Japan/Minnesota, a working mini-demo on every project card, a screenshot/illustration toggle) and asked for an Opus evaluation: good as-is, or restructure. Verdict: **good with real changes, not buildable as drawn.** Key findings, independently re-verified rather than taken on trust:
- Drop the AI illustration entirely — no comparable professional engineering portfolio uses it as a signature, and disclosed-AI-origin trust drops in the research Opus cited. Real screenshots as the default, not a toggle.
- Four equal per-project demos dilute the idea; one deep (NepalBuddy) + one short (Namaste Kalika) + evidence-only for NepalDisaster/FORESIGHT is stronger, and building a "team" demo for FORESIGHT specifically would recreate software a teammate publicly claims he wrote.
- **Ashish's site (ashishgaire.com) has grown more similar, not less**: it now also shows Codyza/NepalDisaster/FORESIGHT, an "Ask my AI" feature with suggested-question pills nearly identical to this site's "Ask about my work," and states outright "I wrote the code on a team of four" for FORESIGHT. Verified directly.
- Codyza's own About page and Ashish's site both date the crew to **May 2026**, not the 2025 the résumé carried over; member count similarly 98, not 71 (both stale résumé figures). Fixed.
- The Kanoya restaurant is branded **Bhawana**, not Namaste Kalika — verified directly on its own page. Fixed everywhere (site, case study, assistant facts — before removal, see below).
- Namaste Kalika's own footer still says "Powered by Codyza" while this site says "built independently" — confirmed still live, still unresolved. That's a different codebase (namastekalika.com), not this repo; Ayush's to fix or explain.

Landed as [PR #24](https://github.com/ayushgaire/ayush-portfolio/pull/24) (Codyza date/count fix, Namaste Kalika/Bhawana naming, and a new `PlacesStrip` component — real local clocks for Nepal/Japan/Minnesota, computed client-side, linking to the related work). **Open, not yet merged.**

**Not done:** the NepalBuddy flagship interactive demo Opus recommended — needs real sample journey data sourced from the live site; bigger effort, didn't want to rush it.

## "Ask about my work" assistant — removed, 2026-12-24
Given the overlap above, Ayush asked to remove the "Ask about my work" section entirely (Gemini-backed Q&A with a deterministic fallback). Removed cleanly on branch `remove-ask-assistant` (stacked on `facts-and-live-places`, since it deletes `src/data/facts.js` which that branch's PR had just fixed): `src/components/explore/` (both files), `src/server/assistant.js` + `rateLimit.js`, `api/ask.js`, `src/data/facts.js`, `.env.example`, the Vite dev middleware in `vite.config.js`, and the README sections describing it. Verified no other file imported any of it before deleting (facts.js was consumed only by assistant.js; StackMatrix.jsx's `highlight` coupling was designed but never actually wired into the client — dead code regardless). **Merge order matters: #24 (or `facts-and-live-places`) before this one** — this branch is stacked on it and deletes a file #24 modifies.

## If this session gets interrupted
1. Read this file top to bottom.
2. Run `git log --oneline -10` and `git status` on this project to see exactly which of the above already landed as commits vs. uncommitted edits.
3. Check `gh pr list --state open` — merge any open PRs in stacked order (oldest branch first) via GitHub's regular "Merge pull request" button, not squash, when branches are stacked.
4. Outstanding, not blocking: NepalBuddy flagship demo; Namaste Kalika's own "Powered by Codyza" footer (different codebase); NepalDisaster site-wide wording pass (logged above, still not done).
