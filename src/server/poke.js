// "Poke Ayush" — a tiny, honest visitor-engagement counter. Real count, no
// invented number. A light per-visitor cap (not a hard block) keeps one
// person from trivially inflating it; it is not a security boundary.
import { incr, getCount } from './rateLimit.js'

const TOTAL_KEY = 'poke:total'
const PER_VISITOR_LIMIT = 5
const PER_VISITOR_WINDOW_SEC = 24 * 60 * 60

export async function getPokeCount() {
  const count = await getCount(TOTAL_KEY)
  return { count }
}

export async function poke({ visitorId } = {}) {
  const vKey = `poke:v:${visitorId || 'anon'}`
  const already = await getCount(vKey)
  if (already >= PER_VISITOR_LIMIT) {
    const count = await getCount(TOTAL_KEY)
    return { count, limited: true }
  }
  await incr(vKey, PER_VISITOR_WINDOW_SEC)
  const count = await incr(TOTAL_KEY, 10 * 365 * 24 * 60 * 60) // effectively permanent
  return { count, limited: false }
}
