// /api/ask — "Ask anything" endpoint (Google Gemini, grounded in real site data).
//
//   GET   → { remaining, limit }  (how many questions this visitor has left)
//   POST  → { answer, remaining, limit }
//
// Runs as a Vercel Serverless Function in production and via a Vite dev
// middleware locally (see vite.config.js), sharing the same core logic.
// The provider key stays server-side (GEMINI_API_KEY) — never sent to the
// browser. Rate limits are enforced server-side (see src/server/rateLimit.js).

import { randomUUID } from 'node:crypto'
import { askAssistant, getStatus } from '../src/server/assistant.js'

const COOKIE = 'vid'

function readCookie(req, name) {
  const raw = req.headers.cookie || ''
  for (const part of raw.split(';')) {
    const [k, ...v] = part.trim().split('=')
    if (k === name) {
      try {
        return decodeURIComponent(v.join('='))
      } catch {
        return null // malformed percent-encoding — treat as "no cookie"
      }
    }
  }
  return null
}

function clientIp(req) {
  return (
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'local'
  )
}

function setVid(req, res, vid) {
  const https = String(req.headers['x-forwarded-proto'] || '').includes('https')
  res.setHeader(
    'Set-Cookie',
    `${COOKIE}=${vid}; Path=/; Max-Age=34560000; SameSite=Lax; HttpOnly${https ? '; Secure' : ''}`
  )
}

export default async function handler(req, res) {
  const ip = clientIp(req)
  let vid = readCookie(req, COOKIE)
  if (!vid) {
    vid = randomUUID()
    setVid(req, res, vid)
  }

  if (req.method === 'GET') {
    try {
      const status = await getStatus({ visitorId: vid, ip })
      res.status(200).json(status)
    } catch {
      res.status(200).json({ remaining: null, limit: null })
    }
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' })
    return
  }

  try {
    const body =
      req.body && typeof req.body === 'object' ? req.body : JSON.parse(req.body || '{}')
    const messages = Array.isArray(body.messages) ? body.messages : []
    if (!messages.length) {
      res.status(400).json({ error: 'No question provided.' })
      return
    }

    const result = await askAssistant({ messages, visitorId: vid, ip })
    const { status = 200, ...payload } = result
    res.status(status).json(payload)
  } catch {
    res.status(500).json({ error: 'The assistant is temporarily unavailable. Please try again.' })
  }
}
