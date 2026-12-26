import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import OwnershipBar from './OwnershipBar'
import JourneyLengthExhibit from './JourneyLengthExhibit'
import CurrySetExhibit from './CurrySetExhibit'
import useRevealOnScroll from '../../hooks/useRevealOnScroll'
import { PROJECTS, HERO } from '../../data/content'
import { PLACE_INFO, PLACE_ORDER } from '../../data/terrain'

// Same reveal as OwnershipBar's fill, applied to each row and place heading
// as it scrolls into view — a fade and a small rise, nothing more. This is
// real content people are scanning, not a showcase, so the effect stays
// restrained: .reveal is forced back to fully visible for print (see
// index.css), since a row that never crossed the viewport before printing
// would otherwise print at opacity 0.
function revealStyle(shown) {
  return { opacity: shown ? 1 : 0, transform: shown ? 'none' : 'translateY(12px)' }
}

function PlaceHeading({ place, isFirst }) {
  const [ref, shown] = useRevealOnScroll()
  return (
    <h3
      ref={ref}
      className={`reveal ${isFirst ? 'mt-5' : 'mt-10'} mb-1 flex items-baseline gap-3 transition-[opacity,transform] duration-500 ease-ledger`}
      style={revealStyle(shown)}
    >
      <span className="font-bold text-ink">{PLACE_INFO[place].name}</span>
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
        {PLACE_INFO[place].line}
      </span>
    </h3>
  )
}

// The home page's core: one precisely set table of real work.
// Columns: what the project is · what I personally did · proof.
// "Short" shows one line each; "Full" opens the decisions and stack.
function Row({ project, full }) {
  const [ref, shown] = useRevealOnScroll()
  const l = project.ledger
  if (!l) return null
  const titleTo = project.caseStudy ? `/projects/${project.slug}` : null
  const thumbHref = titleTo || l.proof?.href

  const thumb = project.image ? (
    <img
      src={project.image.replace(/\.jpg$/, '-thumb.jpg')}
      alt=""
      loading="lazy"
      width="640"
      height="400"
      className="aspect-[16/10] w-full rounded-[3px] border border-border object-cover object-top transition duration-300 ease-ledger group-hover:border-ink"
    />
  ) : (
    <div className="aspect-[16/10] w-full rounded-[3px] border border-dashed border-border bg-bg-deep" aria-hidden="true" />
  )

  return (
    <article
      ref={ref}
      id={project.slug}
      className="reveal group relative scroll-mt-24 border-b border-border py-5 sm:py-6 break-inside-avoid transition-[opacity,transform] duration-500 ease-ledger"
      style={revealStyle(shown)}
      aria-labelledby={`${project.slug}-name`}
    >
      <div className="grid gap-3 md:grid-cols-[200px_1.1fr_2fr_0.8fr] md:gap-5 items-start">
        {/* Screenshot thumbnail — the visual for the row. Decorative for screen readers. */}
        <div className="print:hidden">
          {titleTo ? (
            <Link to={titleTo} tabIndex={-1} aria-hidden="true" className="block">{thumb}</Link>
          ) : thumbHref ? (
            <a href={thumbHref} target="_blank" rel="noreferrer noopener" tabIndex={-1} aria-hidden="true" className="block">{thumb}</a>
          ) : (
            thumb
          )}
        </div>

        <div>
          <h3 id={`${project.slug}-name`} className="flex items-baseline gap-2 text-[1.15rem] font-bold leading-snug text-ink">
            {project.color && (
              <span className="inline-block h-[10px] w-[10px] shrink-0 translate-y-[-1px] rounded-[2px]" style={{ background: project.color }} aria-hidden="true" />
            )}
            {titleTo ? (
              <Link to={titleTo} className="hover:text-accent transition-colors">
                {project.name}
              </Link>
            ) : (
              project.name
            )}
          </h3>
          <p className="mt-1 text-[0.86rem] leading-snug text-ink-3">{l.whatIs}</p>
        </div>

        <div>
          <p className="text-[0.98rem] leading-[1.5] text-ink">{l.did}</p>
          <OwnershipBar ownership={l.ownership} color={project.color} />
        </div>

        <div className="flex flex-col gap-1.5 text-[0.88rem] md:items-end md:text-right">
          {l.proof && (
            <a
              href={l.proof.href}
              target="_blank"
              rel="noreferrer noopener"
              className="print-url inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4"
            >
              {l.proof.label}
              <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
              <span className="sr-only"> for {project.name} (opens in a new tab)</span>
            </a>
          )}
          {titleTo && (
            <Link to={titleTo} className="font-medium text-ink hover:text-accent transition-colors">
              Case study →
            </Link>
          )}
        </div>
      </div>

      {/* Details: shown in Full mode, and always when the page is printed. */}
      {(
        <div className={`mt-4 border-t border-dashed border-border pt-4 md:ml-[220px] print:ml-0 ${full ? '' : 'hidden print:block'}`}>
          <div className="max-w-[70ch]">
            {l.details?.length > 0 && (
              <ul className="space-y-1.5 text-[0.92rem] leading-relaxed text-ink">
                {l.details.map((d) => (
                  <li key={d} className="grid grid-cols-[14px_1fr]">
                    <span className="text-ink-3" aria-hidden="true">–</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            )}
            {project.techNamed?.length > 0 && (
              <p className="mt-3 font-mono text-[0.78rem] text-ink-3">
                {project.techNamed.join(' · ')}
              </p>
            )}
            {project.slug === 'nepalbuddy' && full && <JourneyLengthExhibit />}
            {project.slug === 'namaste-kalika' && full && <CurrySetExhibit />}
          </div>
        </div>
      )}

    </article>
  )
}

export default function Ledger({ projects = PROJECTS, heading = 'Work', id = 'work' }) {
  const [full, setFull] = useState(false)
  const rows = projects.filter((p) => p.ledger)

  // Grouped by place, in the same order as the story above — not by
  // ranking the projects against each other. Within a place, the
  // original order is kept (NepalDisaster stays before NepalBuddy).
  const grouped = PLACE_ORDER.map((place) => ({
    place,
    items: rows.filter((p) => p.place === place),
  })).filter((g) => g.items.length > 0)

  return (
    <section id={id} className="scroll-mt-20" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">{heading}</h2>

      <div className="flex items-center justify-between border-b-2 border-ink pb-2.5">
        <span className="font-mono text-[0.8rem] text-ink-3">
          {rows.length} projects<span className="hidden sm:inline"> · {HERO.line}</span>
        </span>
        <div className="flex gap-0.5 rounded-lg bg-border p-[3px] print:hidden" role="group" aria-label="Detail level">
          {[
            ['Short', false],
            ['Full', true],
          ].map(([label, value]) => (
            <button
              key={label}
              type="button"
              aria-pressed={full === value}
              onClick={() => setFull(value)}
              className={`rounded-md px-3.5 py-1.5 font-mono text-[0.8rem] font-medium transition-colors duration-200 ${
                full === value ? 'bg-ink text-white' : 'text-ink-3 hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="hidden md:grid grid-cols-[200px_1.1fr_2fr_0.8fr] gap-5 border-b border-border py-2 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3"
        aria-hidden="true"
      >
        <span />
        <span>Project</span>
        <span>What I did</span>
        <span className="text-right">Proof</span>
      </div>

      {grouped.map(({ place, items }, i) => (
        <Fragment key={place}>
          <PlaceHeading place={place} isFirst={i === 0} />
          {items.map((p) => (
            <Row key={p.slug} project={p} full={full} />
          ))}
        </Fragment>
      ))}
    </section>
  )
}
