import { useEffect, useState } from 'react'
import { Github } from 'lucide-react'

// Live activity signal — fetched client-side from GitHub's public REST API
// (no auth, no key, no secret involved). Shows real recency, never a fixed
// claim that could go stale. Fails silently (renders nothing) if the API is
// unreachable or rate-limited, so a missing credential/network issue never
// shows a broken line on the page.
const REPO = 'ayushgaire/ayush-portfolio' // this project's own repo

function relativeTime(iso) {
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diffMs / 60000)
  if (mins < 60) return mins <= 1 ? 'just now' : `${mins} minutes ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`
  const days = Math.round(hours / 24)
  if (days < 30) return days === 1 ? '1 day ago' : `${days} days ago`
  const months = Math.round(days / 30)
  return months === 1 ? '1 month ago' : `${months} months ago`
}

export default function GithubActivity() {
  const [state, setState] = useState(null) // { pushedAt, url } | 'error' | null

  useEffect(() => {
    let alive = true
    fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad response'))))
      .then((d) => {
        if (!alive) return
        setState({ pushedAt: d.pushed_at, url: d.html_url, name: d.name })
      })
      .catch(() => alive && setState('error'))
    return () => {
      alive = false
    }
  }, [])

  if (!state || state === 'error') return null

  return (
    <a
      href={state.url}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 text-xs text-ink-3 hover:text-ink transition-colors"
    >
      <Github size={12} strokeWidth={2.2} />
      Last pushed this project on GitHub — {relativeTime(state.pushedAt)}
    </a>
  )
}
