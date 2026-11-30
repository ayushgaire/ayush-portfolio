import { useEffect, useState } from 'react'
import { m, useReducedMotion, AnimatePresence } from 'motion/react'

// A small, honest engagement widget — a real counter (via the same Redis/KV
// used for rate limiting), not an invented number. Replaces having the AI
// assistant's prompt duplicated in both the Hero and its own section below.
export default function PokeAyush() {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(null)
  const [justPoked, setJustPoked] = useState(false)
  const [limited, setLimited] = useState(false)

  useEffect(() => {
    let alive = true
    fetch('/api/poke', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((d) => alive && typeof d.count === 'number' && setCount(d.count))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  async function handlePoke() {
    if (limited) return
    try {
      const res = await fetch('/api/poke', { method: 'POST', credentials: 'same-origin' })
      const d = await res.json()
      if (typeof d.count === 'number') setCount(d.count)
      if (d.limited) setLimited(true)
      setJustPoked(true)
      setTimeout(() => setJustPoked(false), 600)
    } catch {
      /* fail quiet — purely cosmetic feature */
    }
  }

  return (
    <div className="flex items-center gap-3">
      <m.button
        type="button"
        onClick={handlePoke}
        disabled={limited}
        whileTap={reduce || limited ? undefined : { scale: 0.92, rotate: -8 }}
        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink transition-colors disabled:opacity-60"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={justPoked ? 'poked' : 'idle'}
            initial={reduce ? false : { scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            👋
          </m.span>
        </AnimatePresence>
        {limited ? 'Thanks for poking!' : 'Poke Ayush'}
      </m.button>
      {count !== null && (
        <span className="text-xs text-ink-3">{count} poke{count === 1 ? '' : 's'} so far</span>
      )}
    </div>
  )
}
