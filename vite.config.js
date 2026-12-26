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
          if (k === 'vid') {
            try {
              vid = decodeURIComponent(v.join('='))
            } catch {
              vid = null // malformed percent-encoding — treat as "no cookie"
            }
          }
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

export default defineConfig(({ mode }) => {
  // Load .env so the server-side AI key is available in the dev middleware.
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

  // Build stamp for the footer colophon. Vercel sets VERCEL_GIT_COMMIT_SHA
  // at build time; locally it's empty and the footer shows the date only.
  const build = {
    sha: (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7),
    date: new Date().toISOString().slice(0, 10),
  }

  return {
    define: { __BUILD__: JSON.stringify(build) },
    plugins: [react(), askApiDevPlugin()],
    build: {
      target: 'esnext',
      cssCodeSplit: true,
    },
  }
})
