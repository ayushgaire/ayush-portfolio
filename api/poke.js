// GET/POST /api/poke — "Poke Ayush" visitor-engagement counter.
// Reuses the same visitor cookie as /api/ask; no new tracking added.
import { randomUUID } from 'node:crypto'
import { getPokeCount, poke } from '../src/server/poke.js'

const COOKIE = 'vid'

function readCookie(req, name) {
  const raw = req.headers.cookie || ''
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === name) return decodeURIComponent(v.join('='))
  }
  return null
}

function setVid(req, res, vid) {
  const https = String(req.headers['x-forwarded-proto'] || '').includes('https')
  res.setHeader(
    'Set-Cookie',
    `${COOKIE}=${vid}; Path=/; Max-Age=34560000; SameSite=Lax; HttpOnly${https ? '; Secure' : ''}`
  )
}

export default async function handler(req, res) {
  let vid = readCookie(req, COOKIE)
  if (!vid) {
    vid = randomUUID()
    setVid(req, res, vid)
  }

  try {
    if (req.method === 'GET') {
      res.status(200).json(await getPokeCount())
      return
    }
    if (req.method === 'POST') {
      res.status(200).json(await poke({ visitorId: vid }))
      return
    }
    res.status(405).json({ error: 'Method not allowed.' })
  } catch {
    res.status(200).json({ count: null }) // fail quiet — never break the page
  }
}
