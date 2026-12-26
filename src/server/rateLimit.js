// Server-side rate limiting for the "Ask anything" assistant.
//
// Two layers:
//   • per visitor  — N questions per rolling 24h (cookie id, IP as fallback)
//   • per IP       — a higher safeguard against cookie-clearing abuse
//   • global/day   — a cap on real Gemini calls to protect the free-tier quota
//
// Storage backends (auto-detected):
//   • Durable  — Vercel KV / Upstash Redis REST, when its env vars are set.
//                This is what makes the limit survive refreshes, reopens, new
//                serverless instances, and cold starts.
//   • Fallback — in-memory Map. Works locally and is best-effort on serverless
//                (each warm instance keeps its own counts). Never throws.
//
// Counters are plain integers with a TTL, so no data about the visitor is
// stored beyond an opaque id and a short-lived count.

export const LIMITS = {
  visitor: int(process.env.VISITOR_DAILY_LIMIT, 10),
  ip: int(process.env.IP_DAILY_LIMIT, 40),
  global: int(process.env.GLOBAL_DAILY_LIMIT, 1000),
  windowSec: 24 * 60 * 60,
}

function int(v, d) {
  const n = parseInt(v, 10)
  return Number.isFinite(n) && n > 0 ? n : d
}

// ── KV / Upstash REST backend ────────────────────────────────────────
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
const USE_KV = Boolean(KV_URL && KV_TOKEN)

async function kv(path) {
  const res = await fetch(`${KV_URL}/${path}`, {
    headers: { Authorization: `Bearer ${KV_TOKEN}` },
    // keep it snappy — never let rate limiting hang a request
    signal: AbortSignal.timeout ? AbortSignal.timeout(2500) : undefined,
  })
  if (!res.ok) throw new Error(`kv ${res.status}`)
  const data = await res.json()
  return data.result
}

// ── in-memory fallback ───────────────────────────────────────────────
const mem = new Map() // key -> { count, exp }

function memGet(key) {
  const rec = mem.get(key)
  if (!rec) return 0
  if (Date.now() > rec.exp) {
    mem.delete(key)
    return 0
  }
  return rec.count
}

function memIncr(key, ttlSec) {
  const now = Date.now()
  const rec = mem.get(key)
  if (!rec || now > rec.exp) {
    const fresh = { count: 1, exp: now + ttlSec * 1000 }
    mem.set(key, fresh)
    return 1
  }
  rec.count += 1
  return rec.count
}

// ── public API (always resolves, never throws) ───────────────────────
export async function getCount(key) {
  if (!USE_KV) return memGet(key)
  try {
    const v = await kv(`get/${encodeURIComponent(key)}`)
    return v == null ? 0 : parseInt(v, 10) || 0
  } catch {
    return memGet(key) // degrade gracefully
  }
}

export async function incr(key, ttlSec = LIMITS.windowSec) {
  if (!USE_KV) return memIncr(key, ttlSec)
  try {
    const n = await kv(`incr/${encodeURIComponent(key)}`)
    if (n === 1) {
      try { await kv(`expire/${encodeURIComponent(key)}/${ttlSec}`) } catch { /* ignore */ }
    }
    return n
  } catch {
    return memIncr(key, ttlSec)
  }
}

export function backendName() {
  return USE_KV ? 'kv' : 'memory'
}

// Always in-memory, never KV — a cheap per-IP frequency gate for the
// read-only status check, so a flood of requests can't burn through a KV
// REST request quota (which the durable counters above would do, since each
// getCount() is a real network call to KV when it's configured). This
// doesn't need to survive a cold start or be durable; it just needs to be
// fast and free.
const statusHits = new Map() // ip -> { count, exp }
const STATUS_WINDOW_MS = 60_000
const STATUS_MAX_PER_WINDOW = 20

export function statusRequestAllowed(ip) {
  const key = `status:${ip}`
  const now = Date.now()
  const rec = statusHits.get(key)
  if (!rec || now > rec.exp) {
    statusHits.set(key, { count: 1, exp: now + STATUS_WINDOW_MS })
    return true
  }
  rec.count += 1
  return rec.count <= STATUS_MAX_PER_WINDOW
}

// ── key helpers ──────────────────────────────────────────────────────
const dayStamp = () => new Date().toISOString().slice(0, 10) // YYYY-MM-DD (UTC)
export const visitorKey = (id) => `ask:v:${id}`
export const ipKey = (ip) => `ask:ip:${ip}`
export const globalKey = () => `ask:g:${dayStamp()}`
