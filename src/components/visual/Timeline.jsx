import { Link } from 'react-router-dom'
import { TIMELINE, SOCIALS } from '../../data/content'
import SectionHead from '../SectionHead'

// Years as a fraction: "2026-05" → 2026.33. A bare year means January.
function toYear(v) {
  const [y, m] = String(v).split('-').map(Number)
  return y + ((m || 1) - 1) / 12
}

function monthYear(v) {
  return v.length === 4 ? v : new Date(`${v}-02`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

// A compact list instead of a shared-axis Gantt chart: the two multi-year
// spans get a short inline bar, current roles get a status dot and "since,"
// and one-off events just get their date — all in one short column.
export default function Timeline() {
  const { from, to, rows } = TIMELINE
  const span = to - from

  const spans = rows.filter((r) => r.kind === 'study')
  const standing = rows.filter((r) => r.kind === 'work' || r.kind === 'open')
  const events = rows.filter((r) => r.kind === 'event')

  return (
    <section id="timeline" className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-20 sm:pt-24 pb-6" aria-labelledby="timeline-heading">
      <SectionHead id="timeline-heading" title="Timeline" note={`${from}–${to - 1}`} />

      <div className="mt-6 flex flex-col gap-4">
        {spans.map((r) => {
          const s = toYear(r.start)
          const e = Math.min(toYear(r.end), to)
          const left = ((s - from) / span) * 100
          const width = Math.max(((e - s) / span) * 100, 1.5)
          const when = r.when || `${monthYear(r.start)} – ${monthYear(r.end)}`
          return (
            <div key={r.label}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[0.9rem] font-medium text-ink">{r.label}</span>
                <span className="font-mono text-[0.72rem] text-ink-3 whitespace-nowrap">{when}</span>
              </div>
              <div className="relative mt-1.5 h-[3px] rounded-[2px] bg-border-light">
                <div className="absolute inset-y-0 rounded-[2px] bg-ink-4" style={{ left: `${left}%`, width: `${width}%` }} />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex flex-col gap-2.5 border-t border-border-light pt-4">
        {standing.map((r) => {
          const isOpen = r.kind === 'open'
          const when = isOpen ? r.when : `since ${monthYear(r.start)}`
          const dot = (
            <span
              className={`h-[7px] w-[7px] shrink-0 rounded-full ${isOpen ? 'border-[1.5px] border-dashed border-accent' : 'bg-accent'}`}
              aria-hidden="true"
            />
          )
          const row = (
            <>
              {dot}
              <span className={`text-[0.9rem] ${isOpen ? 'font-medium text-accent' : 'text-ink'}`}>{r.label}</span>
              <span className="ml-auto font-mono text-[0.72rem] text-ink-3 whitespace-nowrap">{when}</span>
            </>
          )
          if (isOpen) {
            return (
              <a key={r.label} href={`mailto:${SOCIALS.email}?subject=Summer%202027%20internship`} className="group flex items-center gap-2 hover:underline underline-offset-4">
                {row}
              </a>
            )
          }
          return r.href ? (
            <a key={r.label} href={r.href} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 hover:[&>span:nth-child(2)]:text-accent">
              {row}
            </a>
          ) : (
            <div key={r.label} className="flex items-center gap-2">
              {row}
            </div>
          )
        })}

        {events.map((r) => {
          const row = (
            <>
              <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-ink-4" aria-hidden="true" />
              <span className="text-[0.9rem] text-ink">{r.label}</span>
              <span className="ml-auto font-mono text-[0.72rem] text-ink-3 whitespace-nowrap">{r.when}</span>
            </>
          )
          return r.to ? (
            <Link key={r.label} to={r.to} className="flex items-center gap-2 hover:[&>span:nth-child(2)]:text-accent">
              {row}
            </Link>
          ) : (
            <div key={r.label} className="flex items-center gap-2">
              {row}
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex justify-end">
        <Link to="/experience" className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
          Full experience →
        </Link>
      </div>
    </section>
  )
}
