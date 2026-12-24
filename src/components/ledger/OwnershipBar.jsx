import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

// A short filled bar that shows exactly how much of a project is Ayush's.
// Solo work fills the bar. Commit-counted work fills to the real share.
// Team work with no measurable share draws an empty dashed track instead of
// a guessed percentage — the bar never shows a number we can't back up.
export default function OwnershipBar({ ownership }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const [shown, setShown] = useState(reduce)

  useEffect(() => {
    if (reduce || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [reduce])

  if (!ownership) return null
  const { kind, label } = ownership
  const pct =
    kind === 'solo'
      ? 100
      : kind === 'commits' && ownership.total
        ? Math.round((ownership.value / ownership.total) * 100)
        : null

  return (
    <div ref={ref} className="mt-3">
      {pct === null ? (
        <div
          className="h-[7px] w-[220px] max-w-full rounded border-[1.5px] border-dashed border-ink-3"
          aria-hidden="true"
        />
      ) : (
        <div
          className="h-[7px] w-[220px] max-w-full overflow-hidden rounded bg-border"
          role="img"
          aria-label={`Ownership: ${label}`}
        >
          <div
            className="h-full rounded bg-accent transition-[width] duration-1000 ease-ledger"
            style={{ width: shown ? `${pct}%` : '0%' }}
          />
        </div>
      )}
      {ownership.source ? (
        <a
          href={ownership.source}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-1.5 inline-block font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3 underline decoration-border underline-offset-[3px] hover:text-accent hover:decoration-accent"
          title="See the contributor graph on GitHub"
        >
          {label} ↗<span className="sr-only"> (GitHub contributor graph, opens in a new tab)</span>
        </a>
      ) : (
        <span className="mt-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
          {label}
        </span>
      )}
    </div>
  )
}
