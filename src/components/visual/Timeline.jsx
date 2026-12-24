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
      <SectionHead id="timeline-heading" title="Timeline" note={`${from}–${to}`} />

      <div className="relative mt-2">
        {/* Year grid */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {years.map((y) => (
            <div key={y} className="absolute top-0 bottom-0 border-l border-border-light" style={{ left: pct(y) }} />
          ))}
          <div className="absolute top-0 bottom-0 border-l-[1.5px] border-accent" style={{ left: pct(today) }}>
            <span className="absolute -top-0.5 left-1.5 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-accent">Today</span>
          </div>
        </div>

        <ol className="relative pt-6">
          {rows.map((r) => {
            const s = toYear(r.start)
            const e = r.kind === 'event' ? s + 1 / 24 : r.end ? toYear(r.end) : today
            const left = pct(s)
            const width = `${Math.max(((e - s) / span) * 100, 0.8)}%`
            const ongoing = !r.end && r.kind !== 'event'
            const when = r.when
              ? r.when
              : `${r.start.length === 4 ? r.start : new Date(`${r.start}-02`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} – ${ongoing ? 'now' : r.endLabel || r.end}`

            const barClass =
              r.kind === 'open'
                ? 'border-[1.5px] border-dashed border-accent bg-transparent'
                : r.kind === 'event'
                  ? 'bg-ink'
                  : r.kind === 'study'
                    ? 'bg-ink-4'
                    : 'bg-ink'

            const label = (
              <span className="block truncate text-[0.86rem] font-medium text-ink">
                {r.label}
                <span className="ml-2 font-mono text-[0.72rem] font-normal text-ink-3">{when}</span>
              </span>
            )

            return (
              <li key={r.label} className="relative py-1.5">
                <div className="relative h-[30px]">
                  <div className="absolute top-0 min-w-0 max-w-[calc(100%-4px)]" style={{ left: `min(${left}, calc(100% - 16rem))` }}>
                    {r.kind === 'open' ? (
                      <a href={`mailto:${SOCIALS.email}?subject=Summer%202027%20internship`} className="hover:text-accent">
                        {label}
                      </a>
                    ) : r.to ? (
                      <Link to={r.to} className="hover:text-accent">{label}</Link>
                    ) : r.href ? (
                      <a href={r.href} target="_blank" rel="noreferrer noopener" className="hover:text-accent">{label}</a>
                    ) : (
                      label
                    )}
                  </div>
                  <div
                    className={`absolute bottom-0 h-[8px] rounded-[2px] ${barClass}`}
                    style={{ left, width }}
                    aria-hidden="true"
                  >
                    {ongoing && <span className="absolute -right-[3px] top-1/2 h-[10px] w-[10px] -translate-y-1/2 rounded-full border-2 border-ink bg-white" />}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Axis */}
        <div className="relative mt-2 h-5 border-t border-ink" aria-hidden="true">
          {years.map((y) => (
            <span key={y} className="absolute top-1 -translate-x-1/2 font-mono text-[0.68rem] text-ink-3 tabular first:translate-x-0" style={{ left: pct(y) }}>
              {y === from || y === to || y % 2 === 0 ? `'${String(y).slice(2)}` : ''}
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
