// Builds the plain-text block the assistant is grounded in, straight from the
// site's own real content (data/content.js) — the same single source of
// truth every page already renders from. No separate fact base to keep in
// sync: if a project's ledger copy changes, the assistant's answer changes
// with it automatically.

import {
  HERO,
  HERO_INTRO,
  JOURNEY,
  EDUCATION,
  SKILLS,
  CERTIFICATIONS,
  CAREER,
  PROJECTS,
  EARLIER_WORK,
  EXPERIENCE,
  RECOGNITIONS,
  SOCIALS,
} from '../data/content.js'

function projectBlock(p) {
  const lines = [
    `### ${p.name}`,
    p.tagline,
    `What it is: ${p.ledger.whatIs}`,
    `Ayush's role: ${p.ledger.did}`,
    `Ownership: ${p.ledger.ownership.label}${p.ledger.ownership.source ? ` (verifiable at ${p.ledger.ownership.source})` : ''}`,
  ]
  if (p.techNamed?.length) lines.push(`Technologies named publicly: ${p.techNamed.join(', ')}`)
  if (p.ledger.details?.length) lines.push(...p.ledger.details.map((d) => `- ${d}`))
  if (p.ledger.proof) lines.push(`Proof link: ${p.ledger.proof.label} — ${p.ledger.proof.href}`)
  return lines.join('\n')
}

let cached = null

// Built once per server instance (cold start) — the content it reads from
// doesn't change at request time, so there's nothing to gain re-building it
// on every question.
export function buildGroundingContext() {
  if (cached) return cached

  const sections = [
    [
      `NAME: ${HERO.name}`,
      `ROLE: ${HERO.role}`,
      `INTRO: ${HERO_INTRO}`,
      `KEY FACTS: ${HERO.facts.map((f) => `${f.k}: ${f.v}`).join(' · ')}`,
    ].join('\n'),

    ['## Background', ...JOURNEY.map((j) => `${j.country} (${j.period}): ${j.text}`)].join('\n'),

    [
      '## Education',
      `${EDUCATION.degree}, ${EDUCATION.school}, ${EDUCATION.location}. ${EDUCATION.graduation}.${EDUCATION.gpa ? ` GPA ${EDUCATION.gpa}.` : ' No GPA is listed.'}`,
      `Relevant coursework: ${EDUCATION.coursework.join(', ')}.`,
      CERTIFICATIONS.length && `Certifications: ${CERTIFICATIONS.map((c) => `${c.name} (${c.org})`).join(', ')}.`,
    ].filter(Boolean).join('\n'),

    [
      '## Career search',
      CAREER.objective,
      `Availability: ${CAREER.availability}. Relocation: ${CAREER.relocation}.`,
      `Target roles: ${CAREER.roles.join(', ')}.`,
    ].join('\n'),

    ['## Technical skills', ...SKILLS.map((s) => `${s.group}: ${s.items.join(', ')}`)].join('\n'),

    [
      '## Featured projects (in order: NepalDisaster.com, Namaste Kalika & Bhawana, NepalBuddy.com, FORESIGHT)',
      ...PROJECTS.map(projectBlock),
    ].join('\n\n'),

    [
      '## Earlier / smaller projects',
      ...EARLIER_WORK.map((w) => `${w.name} (${w.category}): ${w.description}${w.tech?.length ? ` [${w.tech.join(', ')}]` : ''}`),
    ].join('\n'),

    ['## Experience', ...EXPERIENCE.map((e) => `${e.role}, ${e.org} (${e.period}): ${e.bullets.join(' ')}`)].join('\n'),

    ['## Recognitions', ...RECOGNITIONS.map((r) => `${r.title} — ${r.award} (${r.context})${r.note ? `: ${r.note}` : ''}`)].join('\n'),

    ['## Contact', `Email: ${SOCIALS.email} · GitHub: ${SOCIALS.github} · LinkedIn: ${SOCIALS.linkedin}`].join('\n'),
  ]

  cached = sections.join('\n\n')
  return cached
}
