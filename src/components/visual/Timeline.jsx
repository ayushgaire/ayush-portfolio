import { Link } from 'react-router-dom'
import { TIMELINE, SOCIALS } from '../../data/content'
import SectionHead from '../SectionHead'

// Years as a fraction: "2026-05" → 2026.33. A bare year means January.
function toYear(v) {
  if (!v) return null
  const [y, m] = String(v).split('-').map(Number)
  return y + ((m || 1) - 1) / 12
}

function nowYear() {
  const d = new Date()
  return d.getFullYear() + d.getMonth() / 12 + d.getDate() / 365
}

// A Gantt-style chart instead of paragraphs: study, work, one event tick,
// a "today" line, and one open dashed bar for the internship being sought.
export default function Timeline() {
  const { from, to, rows } = TIMELINE
  const span = to - from
  const today = Math.min(nowYear(), to)
  const pct = (y) => `${((y - from) / span) * 100}%`
  const years = Array.from({ length: span + 1 }, (_, i) => from + i)

  return (
    <section id="timeline" className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-20 sm:pt-24 pb-6" aria-labelledby="timeline-heading">
      <SectionHead id="timeline-heading" title="Timeline" note={`${from}–${to - 1}`} />

      {/* Classic Gantt: label column on the left, bars on a shared year axis. */}
      <div className="grid md:grid-cols-[260px_1fr] md:gap-x-6">
        <div className="hidden md:block" />
        <div className="relative hidden h-6 md:block" aria-hidden="true">
          <span className="absolute bottom-1 -translate-x-1/2 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-accent" style={{ left: pct(today) }}>Today</span>
        </div>

        {rows.map((r) => {
          const s = toYear(r.start)
          const e = Math.min(r.kind === 'event' ? s + 1 / 24 : r.end ? toYear(r.end) : today, to)
          const left = pct(s)
          const width = `${Math.max(((e - s) / span) * 100, 0.9)}%`
          const ongoing = !r.end && r.kind !== 'event'
          const when = r.when
            ? r.when
            : `${r.start.length === 4 ? r.start : new Date(`${r.start}-02`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} – ${ongoing ? 'now' : r.end}`

          const barClass =
            r.kind === 'open'
              ? 'border-[1.5px] border-dashed border-accent'
              : r.kind === 'study'
                ? 'bg-ink-4'
                : 'bg-ink'

          const text = (
            <>
              <span className="text-[0.9rem] font-medium text-ink">{r.label}</span>
              <span className="ml-2 font-mono text-[0.72rem] text-ink-3 md:ml-0 md:block">{when}</span>
            </>
          )

          return (
            <div key={r.label} className="contents">
              <div className="border-t border-border-light pt-2.5 pb-1 md:py-2.5">
                {r.kind === 'open' ? (
                  <a href={`mailto:${SOCIALS.email}?subject=Summer%202027%20internship`} className="group block">
                    <span className="text-[0.9rem] font-medium text-accent group-hover:underline underline-offset-4">{r.label}</span>
                    <span className="ml-2 font-mono text-[0.72rem] text-ink-3 md:ml-0 md:block">{when}</span>
                  </a>
                ) : r.to ? (
                  <Link to={r.to} className="block hover:[&>span:first-child]:text-accent">{text}</Link>
                ) : r.href ? (
                  <a href={r.href} target="_blank" rel="noreferrer noopener" className="block hover:[&>span:first-child]:text-accent">{text}</a>
                ) : (
                  <div>{text}</div>
                )}
              </div>
              <div className="relative h-7 md:h-auto md:border-t md:border-border-light" aria-hidden="true">
                {years.map((y) => (
                  <div key={y} className="absolute top-0 bottom-0 border-l border-border-light" style={{ left: pct(y) }} />
                ))}
                <div className="absolute top-0 bottom-0 border-l-[1.5px] border-accent/70" style={{ left: pct(today) }} />
                <div className={`absolute top-1/2 h-[9px] -translate-y-1/2 rounded-[2px] ${barClass}`} style={{ left, width }}>
                  {ongoing && <span className="absolute -right-[4px] top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full border-2 border-ink bg-white" />}
                </div>
              </div>
            </div>
          )
        })}

        <div className="hidden md:block" />
        <div className="relative h-6 border-t border-ink" aria-hidden="true">
          {years.map((y) => (
            <span key={y} className="absolute top-1 -translate-x-1/2 font-mono text-[0.68rem] text-ink-3 tabular" style={{ left: pct(y) }}>
              {y % 2 === 0 ? `'${String(y).slice(2)}` : ''}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[0.82rem] text-ink-3">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-[2px] bg-ink" />Work</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-[2px] bg-ink-4" />Study</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-[2px] border-[1.5px] border-dashed border-accent" />Open</span>
        </p>
        <Link to="/experience" className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
          Full experience →
        </Link>
      </div>
    </section>
  )
}
