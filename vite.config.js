import { randomUUID } from 'node:crypto'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Local dev middleware so `GET/POST /api/ask` works with just `npm run dev`
// (in production the same logic runs as the Vercel function in /api/ask.js).
function askApiDevPlugin() {
  return {
    name: 'ask-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/ask', (req, res) => {
        res.setHeader('content-type', 'application/json')

        const ip =
          String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
          req.socket?.remoteAddress ||
          'local'
        let vid = null
        for (const part of String(req.headers.cookie || '').split(';')) {
          const [k, ...v] = part.trim().split('=')
          if (k === 'vid') vid = decodeURIComponent(v.join('='))
        }
        if (!vid) {
          vid = randomUUID()
          res.setHeader('Set-Cookie', `vid=${vid}; Path=/; Max-Age=34560000; SameSite=Lax; HttpOnly`)
        }

        const run = async (handler) => {
          try {
            const mod = await server.ssrLoadModule('/src/server/assistant.js')
            await handler(mod)
          } catch {
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'The assistant is temporarily unavailable (dev).' }))
          }
        }

        if (req.method === 'GET') {
          run(async ({ getStatus }) => {
            const status = await getStatus({ visitorId: vid, ip })
            res.statusCode = 200
            res.end(JSON.stringify(status))
          })
          return
        }
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ error: 'Method not allowed.' }))
          return
        }

        let raw = ''
        req.on('data', (c) => {
          raw += c
          if (raw.length > 20000) req.destroy()
        })
        req.on('end', () =>
          run(async ({ askAssistant }) => {
            const body = JSON.parse(raw || '{}')
            const result = await askAssistant({ messages: body.messages || [], visitorId: vid, ip })
            const { status = 200, ...payload } = result
            res.statusCode = status
            res.end(JSON.stringify(payload))
          })
        )
      })
    },
  }
}

// Local dev middleware for `GET/POST /api/poke` (mirrors api/poke.js).
function pokeApiDevPlugin() {
  return {
    name: 'poke-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/poke', (req, res) => {
        res.setHeader('content-type', 'application/json')
        let vid = null
        for (const part of String(req.headers.cookie || '').split(';')) {
          const [k, ...v] = part.trim().split('=')
          if (k === 'vid') vid = decodeURIComponent(v.join('='))
        }
        if (!vid) {
          vid = randomUUID()
          res.setHeader('Set-Cookie', `vid=${vid}; Path=/; Max-Age=34560000; SameSite=Lax; HttpOnly`)
        }
        const run = async (handler) => {
          try {
            const mod = await server.ssrLoadModule('/src/server/poke.js')
            await handler(mod)
          } catch {
            res.statusCode = 200
            res.end(JSON.stringify({ count: null }))
          }
        }
        if (req.method === 'GET') {
          run(async ({ getPokeCount }) => {
            res.statusCode = 200
            res.end(JSON.stringify(await getPokeCount()))
          })
          return
        }
        if (req.method === 'POST') {
          run(async ({ poke }) => {
            res.statusCode = 200
            res.end(JSON.stringify(await poke({ visitorId: vid })))
          })
          return
        }
        res.statusCode = 405
        res.end(JSON.stringify({ error: 'Method not allowed.' }))
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // Load .env so the server-side AI key is available in the dev middleware.
  // Only non-VITE_ keys (e.g. ANTHROPIC_API_KEY) stay server-side.
  const env = loadEnv(mode, process.cwd(), '')
  const serverKeys = [
    'GEMINI_API_KEY',
    'GEMINI_MODEL',
    'VISITOR_DAILY_LIMIT',
    'IP_DAILY_LIMIT',
    'GLOBAL_DAILY_LIMIT',
    'KV_REST_API_URL',
    'KV_REST_API_TOKEN',
    'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN',
  ]
  for (const k of serverKeys) {
    if (env[k] && !process.env[k]) process.env[k] = env[k]
  }

  return {
    plugins: [react(), askApiDevPlugin(), pokeApiDevPlugin()],
    build: {
      target: 'esnext',
      cssCodeSplit: true,
    },
  }
})
