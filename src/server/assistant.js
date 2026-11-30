// "Ask about my work" — server-side assistant core.
// Shared by the Vercel function (api/ask.js) and the local Vite dev middleware.
//
// Pipeline:
//   1. Retrieve candidate facts from the grounded, résumé-based fact base.
//   2. Compose a grounded answer:
//        • with a provider key  → the model writes the answer and picks fact IDs,
//          which are VALIDATED server-side before anything is shown.
//        • without a key        → a deterministic answer is composed from the
//          top retrieved facts (clearly reported as the fallback path).
//   3. Build clickable section links and heat-map highlights ONLY from
//      validated fact IDs — never from raw model output.
//
// No fact the résumé does not document is ever asserted. When nothing matches,
// or a metric/number is requested that the résumé does not record, the answer
// says so plainly.

import { FACTS, PROJECT_LINKS, cellFacts } from '../data/facts.js'
import {
  LIMITS,
  getCount,
  incr,
  visitorKey,
  ipKey,
  globalKey,
} from './rateLimit.js'

const OFF_TOPIC_MSG =
  'I can only answer questions about Ayush — his projects, education, skills, experience, and professional background. Try one of the suggested questions.'
const LIMIT_MSG =
  "You've reached your daily question limit. Feel free to explore my portfolio or contact me directly."

// Defensive key handling. API keys are ASCII; a pasted key sometimes carries a
// non-ASCII look-alike (e.g. Cyrillic "А" U+0410 for Latin "A") or surrounding
// whitespace, which makes an otherwise-valid key fail (it can't even go in an
// HTTP header). We trim and normalise common homoglyphs to ASCII. No format or
// length assumptions are made — any key shape is accepted.
const KEY_HOMOGLYPHS = new Map([
  [0x0410, 'A'], [0x0412, 'B'], [0x0415, 'E'], [0x041a, 'K'], [0x041c, 'M'], [0x041d, 'H'],
  [0x041e, 'O'], [0x0420, 'P'], [0x0421, 'C'], [0x0422, 'T'], [0x0425, 'X'], [0x0406, 'I'],
  [0x0408, 'J'], [0x0405, 'S'], [0x0430, 'a'], [0x0435, 'e'], [0x043e, 'o'], [0x0440, 'p'],
  [0x0441, 'c'], [0x0445, 'x'], [0x0443, 'y'], [0x0456, 'i'], [0x0458, 'j'], [0x0455, 's'],
])
function sanitizeApiKey(raw) {
  if (!raw) return ''
  const k = String(raw).trim()
  let out = ''
  let changed = false
  for (const ch of k) {
    const cp = ch.codePointAt(0)
    if (cp > 127) {
      const repl = KEY_HOMOGLYPHS.get(cp)
      if (repl !== undefined) out += repl
      // drop any other non-ASCII char (never valid in a key, and it would throw
      // when placed in the request header)
      changed = true
    } else {
      out += ch
    }
  }
  if (changed) {
    console.warn('[assistant] GEMINI_API_KEY contained non-ASCII/whitespace characters; normalized to ASCII before use.')
  }
  return out
}

const PROJECT_ALIASES = {
  nepaldisaster: ['nepaldisaster', 'nepal disaster', 'nepaldisaster.com'],
  'namaste-kalika': ['namaste kalika', 'namaste', 'kalika'],
  nepalbuddy: ['nepalbuddy', 'nepal buddy', 'nepalbuddy.com'],
  foresight: ['foresight'],
}

const SECTION_LABELS = {
  '#about': 'About Ayush',
  '#experience': 'View experience',
  '#contact': 'Contact Ayush',
}

const METRIC_PATTERNS =
  /\b(how many|number of|how much|users?|customers?|revenue|traffic|downloads?|stars?|percentage|percent|metrics?|statistics?|stats|lines of code|visitors?|sign.?ups?)\b/i

const MAX_QUESTION_LEN = 500
const MAX_MESSAGES = 12

// ── normalisation + scoring ──────────────────────────────────────────
function norm(s) {
  return (s || '').toLowerCase().replace(/\s+/g, ' ').trim()
}
function tokens(s) {
  return norm(s).split(/[^a-z0-9.+#]+/).filter((t) => t.length > 2)
}

function detectProject(qnorm) {
  for (const [slug, aliases] of Object.entries(PROJECT_ALIASES)) {
    if (aliases.some((a) => qnorm.includes(a))) return slug
  }
  return null
}

function scoreFact(fact, qnorm, qtokens) {
  let s = 0
  for (const kw of fact.keywords) {
    if (qnorm.includes(kw)) s += kw.includes(' ') ? 3 : 1.4
  }
  const ftokens = new Set([
    ...fact.keywords.join(' ').split(/[^a-z0-9.+#]+/),
    ...norm(fact.text).split(/[^a-z0-9.+#]+/),
  ])
  for (const t of qtokens) if (t.length > 3 && ftokens.has(t)) s += 0.5
  return s
}

// Retrieve the most relevant facts for a question, biased by the project the
// question (or the recent conversation) is about.
function retrieve(question, contextProject) {
  const qnorm = norm(question)
  const qtokens = tokens(question)
  const identified = detectProject(qnorm) || contextProject || null

  const scored = FACTS.map((f) => {
    let score = scoreFact(f, qnorm, qtokens)
    if (identified && f.project === identified) score += 2.5
    return { fact: f, score }
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)

  // When a project is in focus, keep answers cohesive: that project's facts
  // plus general (project-less) facts only.
  let pool = scored
  if (identified) {
    pool = scored.filter((x) => x.fact.project === identified || x.fact.project === null)
  }

  return { identified, scored, pool, top: pool[0] || scored[0] || null }
}

// Pick the small set of facts that compose the answer (same project + general).
function selectFacts(retr) {
  const { pool, identified } = retr
  if (!pool.length) return []
  const topScore = pool[0].score
  const picked = []
  for (const { fact, score } of pool) {
    if (picked.length >= 2) break
    if (score < topScore * 0.5 && picked.length >= 1) break
    picked.push(fact)
  }
  // NepalBuddy: always surface the honest ownership caveat.
  if (identified === 'nepalbuddy' && !picked.some((f) => f.id === 'nb-ownership')) {
    const own = FACTS.find((f) => f.id === 'nb-ownership')
    if (own) picked.push(own)
  }
  return picked.slice(0, 4)
}

// Build links + heat-map highlights from VALIDATED facts only.
function buildOutputs(facts) {
  const links = []
  const seenLink = new Set()
  const cells = []
  const rows = new Set()

  for (const f of facts) {
    // links
    if (f.project && PROJECT_LINKS[f.project]) {
      const l = PROJECT_LINKS[f.project]
      if (!seenLink.has(l.href || l.section)) {
        seenLink.add(l.section)
        links.push({ label: l.label, href: l.section })
      }
    } else if (f.section && SECTION_LABELS[f.section]) {
      if (!seenLink.has(f.section)) {
        seenLink.add(f.section)
        links.push({ label: SECTION_LABELS[f.section], href: f.section })
      }
    }
    // highlights
    if (f.project && f.column) {
      cells.push({ project: f.project, column: f.column })
    } else if (f.project) {
      rows.add(f.project) // project-level fact → light the whole row
    }
  }
  return { links: links.slice(0, 3), highlight: { cells, rows: [...rows] } }
}

function pub(fact) {
  return { id: fact.id, text: fact.text, project: fact.project, section: fact.section, column: fact.column, self: fact.self }
}

// ── deterministic (no-provider) composition ──────────────────────────
function composeMock(question, retr) {
  const qnorm = norm(question)
  const picked = selectFacts(retr)
  const strong = retr.top && retr.top.score >= 2

  // A confirmed fact answers the question (even if it asks for a number we know).
  if (picked.length && strong) {
    return { answer: picked.map((f) => f.text).join(' '), facts: picked, note: null }
  }

  // Asks for a figure we don't have.
  if (METRIC_PATTERNS.test(qnorm)) {
    return {
      answer:
        'That exact figure isn’t something I have confirmed. Feel free to reach out to Ayush directly at aayushgairay143@gmail.com.',
      facts: [],
      note: 'no-metric',
    }
  }

  // Genuinely unconfirmed — acknowledge briefly and point to Ayush.
  const hint = retr.identified && PROJECT_LINKS[retr.identified]
    ? ` You can read about ${PROJECT_LINKS[retr.identified].label.replace('View ', '')} below.`
    : ' You can ask about his background, projects (NepalDisaster, Namaste Kalika, NepalBuddy, FORESIGHT), skills, Codyza, experience, or internship availability.'
  return {
    answer: `I don’t have that specific detail confirmed yet — feel free to reach out to Ayush directly at aayushgairay143@gmail.com.${hint}`,
    facts: retr.identified ? picked.slice(0, 1) : [],
    note: 'low-confidence',
  }
}

// ── provider composition (Google Gemini — free tier) ─────────────────
// Uses a Flash-Lite model by default. The API key stays server-side
// (GEMINI_API_KEY) and is sent in a request header, never in the URL.
async function composeGemini(messages, candidates) {
  const apiKey = sanitizeApiKey(process.env.GEMINI_API_KEY)
  if (!apiKey) return null
  // Default to the free-tier Flash-Lite alias (always the current version).
  const model = (process.env.GEMINI_MODEL || 'gemini-flash-lite-latest').trim()

  const factList = candidates
    .map((f) => `${f.id}: ${f.text}${f.self ? '' : ' (team work; individual ownership not documented)'}`)
    .join('\n')

  const system =
    "You are the assistant on Ayush Gaire's portfolio — a knowledgeable guide to his background, education, skills, projects, experience, achievements, and career interests. " +
    'Answer naturally and directly in your own words using the FACTS below; you need not quote them verbatim, but never add details they do not support, and never invent technologies, numbers, dates, or achievements. ' +
    'A question may paraphrase a fact in everyday words (e.g. "for fun" / "outside of work" for a listed personal achievement, hobby, or interest) — connect it to the relevant fact rather than treating the wording mismatch as missing information. ' +
    'Lead with the confirmed information. Clearly distinguish Ayush’s individual work from team work. ' +
    'If a detail is genuinely not covered by the facts, briefly say it isn’t confirmed and suggest contacting Ayush at aayushgairay143@gmail.com — do NOT use phrases like "the résumé does not specify" or "insufficient information". ' +
    'Keep simple answers concise and technical answers suitably detailed; do not repeat a generic introduction in every answer. ' +
    'Only answer questions about Ayush; politely decline unrelated topics. ' +
    'Respond with ONLY a JSON object: {"answer": string, "factIds": string[]}. ' +
    'factIds must be a subset of the given fact ids that support your answer (empty if none apply).\n\nFACTS:\n' +
    factList

  // Gemini roles are 'user' / 'model', and the sequence must start with 'user'.
  let contents = messages
    .slice(-6)
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, MAX_QUESTION_LEN) }],
    }))
  while (contents.length && contents[0].role === 'model') contents.shift()
  if (!contents.length) return null

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: system }] },
          contents,
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 400,
            responseMimeType: 'application/json',
          },
        }),
        signal: controller.signal,
      }
    )
    if (!res.ok) return null
    const data = await res.json()
    const text = (data.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text || '')
      .join('')
      .trim()
    if (!text) return null
    const match = text.match(/\{[\s\S]*\}/)
    if (!match) return null
    const parsed = JSON.parse(match[0])
    const answer = String(parsed.answer || '').trim()
    if (!answer) return null
    const candIds = new Set(candidates.map((f) => f.id))
    const validIds = Array.isArray(parsed.factIds) ? parsed.factIds.filter((id) => candIds.has(id)) : []
    const facts = validIds.map((id) => candidates.find((f) => f.id === id)).filter(Boolean)
    return { answer, facts }
  } catch {
    return null // network/timeout/parse → caller falls back to the grounded answer
  } finally {
    clearTimeout(timer)
  }
}

const EMPTY_HL = { cells: [], rows: [] }

// Read-only: how many questions this visitor has left today (for the counter).
export async function getStatus({ visitorId, ip } = {}) {
  const vKey = visitorKey(visitorId || `ip-${ip || 'local'}`)
  const vCount = await getCount(vKey)
  return { remaining: Math.max(0, LIMITS.visitor - vCount), limit: LIMITS.visitor }
}

// ── public entry point ───────────────────────────────────────────────
export async function askAssistant({ messages, visitorId, ip } = {}) {
  const limit = LIMITS.visitor
  if (!Array.isArray(messages) || !messages.length) {
    return { status: 400, error: 'No question provided.' }
  }
  const trimmed = messages.slice(-MAX_MESSAGES)
  const lastUser = [...trimmed].reverse().find((m) => m.role === 'user')
  const question = String(lastUser?.content || '').slice(0, MAX_QUESTION_LEN).trim()
  if (!question) return { status: 400, error: 'No question provided.' }

  const vKey = visitorKey(visitorId || `ip-${ip || 'local'}`)
  const iKey = ipKey(ip || 'local')

  // Follow-up context: the most recent project any earlier user turn named,
  // so pronouns like "that"/"it" in a follow-up resolve across the thread.
  let contextProject = null
  for (const m of [...trimmed.slice(0, -1)].reverse()) {
    if (m.role !== 'user') continue
    const p = detectProject(norm(m.content))
    if (p) { contextProject = p; break }
  }

  const retr = retrieve(question, contextProject)
  const onTopic = (retr.top && retr.top.score >= 2) || Boolean(retr.identified)

  // Off-topic → reject cheaply: no Gemini call, and it does NOT use up a question.
  if (!onTopic) {
    const vCount = await getCount(vKey)
    return {
      status: 200,
      offTopic: true,
      answer: OFF_TOPIC_MSG,
      usedProvider: false,
      factIds: [],
      facts: [],
      links: [],
      highlight: EMPTY_HL,
      note: 'off-topic',
      remaining: Math.max(0, limit - vCount),
      limit,
    }
  }

  // Per-visitor + per-IP daily limit.
  const [vCount, ipCount] = await Promise.all([getCount(vKey), getCount(iKey)])
  if (vCount >= LIMITS.visitor || ipCount >= LIMITS.ip) {
    return {
      status: 200,
      limitReached: true,
      answer: LIMIT_MSG,
      usedProvider: false,
      factIds: [],
      facts: [],
      links: [],
      highlight: EMPTY_HL,
      note: 'limit',
      remaining: 0,
      limit,
    }
  }

  // Compose the answer. Skip Gemini for metric questions (we already know the
  // résumé has no numbers) and when the global daily cap is reached.
  const candidates = (retr.pool.length ? retr.pool : retr.scored).slice(0, 10).map((x) => x.fact)
  let usedProvider = false
  let composed = null

  // Try Gemini (within the global daily cap), else use the grounded fallback.
  const globalCount = await getCount(globalKey())
  if (globalCount < LIMITS.global) {
    composed = await composeGemini(trimmed, candidates)
    if (composed) {
      usedProvider = true
      await incr(globalKey())
    }
  }
  if (!composed) composed = composeMock(question, retr)

  // This counts as one answered question.
  const [vAfter] = await Promise.all([incr(vKey), incr(iKey)])

  const { links, highlight } = buildOutputs(composed.facts || [])
  return {
    status: 200,
    answer: composed.answer,
    usedProvider,
    factIds: (composed.facts || []).map((f) => f.id),
    facts: (composed.facts || []).map(pub),
    links,
    highlight,
    note: composed.note || null,
    remaining: Math.max(0, limit - vAfter),
    limit,
  }
}
