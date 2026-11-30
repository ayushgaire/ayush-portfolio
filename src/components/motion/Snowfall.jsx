import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// A rare, purely cosmetic seasonal flourish — roughly 1 in 8 visits, decided
// once per session. Disabled entirely under reduced motion. Never affects
// layout or blocks interaction (fixed, pointer-events-none, low opacity).
const CHANCE = 1 / 8
const FLAKES = 26

export function useSnowfall() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (reduce) return
    try {
      const key = 'snowfall-session'
      let decided = sessionStorage.getItem(key)
      if (decided === null) {
        decided = Math.random() < CHANCE ? '1' : '0'
        sessionStorage.setItem(key, decided)
      }
      setActive(decided === '1')
    } catch {
      setActive(Math.random() < CHANCE)
    }
  }, [reduce])

  return active
}

export default function Snowfall({ active }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKES }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 7,
        size: 2 + Math.random() * 3,
        drift: (Math.random() - 0.5) * 60,
      })),
    []
  )

  if (!active) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute top-[-10px] rounded-full bg-ink-3/40"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
      <style>{`
        @keyframes snowfall {
          0%   { transform: translate(0, -10px); opacity: 0; }
          8%   { opacity: 0.8; }
          100% { transform: translate(var(--drift), 100vh); opacity: 0.2; }
        }
      `}</style>
    </div>
  )
}
