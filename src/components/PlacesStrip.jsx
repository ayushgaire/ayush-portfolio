import { useEffect, useState } from 'react'
import { TERRAIN } from '../data/terrain'

// Real, checkable local time for each place in the story — not an
// illustration standing in for it. Updates every 30s; a clock showing
// minutes doesn't need second-level precision.
const PLACES = [
  {
    place: 'Nepal',
    tz: 'Asia/Kathmandu',
    label: 'Where I grew up',
    href: '#nepaldisaster',
    linkLabel: 'NepalBuddy · NepalDisaster',
    terrain: TERRAIN.nepal,
  },
  {
    place: 'Japan',
    tz: 'Asia/Tokyo',
    label: 'Where I studied',
    href: '#namaste-kalika',
    linkLabel: 'Namaste Kalika · Bhawana',
    terrain: TERRAIN.kyushu,
  },
  {
    place: 'Minnesota',
    tz: 'America/Chicago',
    label: 'Where I am now',
    href: '/experience',
    linkLabel: 'YMCA · Codyza',
    terrain: TERRAIN.minnesota,
  },
]

function useClock() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  return now
}

function formatTime(now, tz) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: tz,
  }).format(now)
}

export default function PlacesStrip() {
  const now = useClock()

  return (
    <section aria-label="Three places" className="border-t-2 border-ink py-5 sm:py-6 print:hidden">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
        {PLACES.map((p) => (
          <a
            key={p.place}
            href={p.href}
            className="group block border-l-2 border-border pl-4 pt-3 transition-colors hover:border-accent"
          >
            <svg viewBox="0 0 220 90" className="h-16 w-full text-ink" aria-hidden="true">
              <path d={p.terrain.path} fill="currentColor" />
            </svg>
            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">{p.label}</p>
            <p className="mt-1 text-[1.05rem] font-bold text-ink">{p.place}</p>
            <p className="mt-0.5 font-mono text-[0.82rem] text-ink-3">
              {formatTime(now, p.tz)} local · {p.terrain.elevation}
            </p>
            <p className="mt-1.5 text-[0.82rem] font-medium text-accent underline-offset-4 group-hover:underline">
              {p.linkLabel}
            </p>
          </a>
        ))}
      </div>
      <p className="mt-5 font-mono text-[0.72rem] leading-relaxed text-ink-3">
        Nepal, Kyushu and Minnesota at one vertical scale, ×8 exaggerated — Marshall really is this flat.
        Source: SRTM elevation data.
      </p>
    </section>
  )
}
