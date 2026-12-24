import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import OwnershipBar from './OwnershipBar'
import { PROJECTS } from '../../data/content'

// The home page's core: one precisely set table of real work.
// Columns: what the project is · what I personally did · proof.
// "Short" shows one line each; "Full" opens the decisions and stack.
function Row({ project, full }) {
  const l = project.ledger
  if (!l) return null
  const titleTo = project.caseStudy ? `/projects/${project.slug}` : null

  return (
    <article
      id={project.slug}
      className="group relative scroll-mt-24 border-b border-border py-5 sm:py-6"
      aria-labelledby={`${project.slug}-name`}
    >
      <div className="grid gap-2 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5 items-start">
        <div>
          <h3 id={`${project.slug}-name`} className="text-[1.15rem] font-bold leading-snug text-ink">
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
          <OwnershipBar ownership={l.ownership} />
        </div>

        <div className="flex flex-col gap-1.5 text-[0.88rem] md:items-end md:text-right">
          {l.proof && (
            <a
              href={l.proof.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4"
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

      {full && (
        <div className="mt-4 grid gap-4 border-t border-dashed border-border pt-4 md:grid-cols-[3.6fr_1fr] md:gap-5">
          <div>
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
          </div>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.name} screenshot`}
              loading="lazy"
              width="640"
              height="480"
              className="w-full rounded-md border border-border object-cover aspect-[4/3]"
            />
          )}
        </div>
      )}

      {/* Floating preview — only where there's room beside the table. */}
      {project.image && !full && (
        <div
          className="pointer-events-none absolute left-[calc(100%+22px)] top-0 hidden w-[260px] -translate-x-2 opacity-0 transition duration-200 ease-ledger wide:block group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100"
          aria-hidden="true"
        >
          <img
            src={project.image}
            alt=""
            loading="lazy"
            width="520"
            height="390"
            className="w-full rounded-md border border-border shadow-float"
          />
        </div>
      )}
    </article>
  )
}

export default function Ledger({ projects = PROJECTS, heading = 'Work', id = 'work' }) {
  const [full, setFull] = useState(false)
  const rows = projects.filter((p) => p.ledger)

  return (
    <section id={id} className="scroll-mt-20" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">{heading}</h2>

      <div className="flex items-center justify-between border-b-2 border-ink pb-2.5">
        <span className="font-mono text-[0.8rem] text-ink-3">
          {rows.length} projects
        </span>
        <div className="flex gap-0.5 rounded-lg bg-border p-[3px]" role="group" aria-label="Detail level">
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
        className="hidden md:grid grid-cols-[1.4fr_2.2fr_1fr] gap-5 border-b border-border py-2 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3"
        aria-hidden="true"
      >
        <span>Project</span>
        <span>What I did</span>
        <span className="text-right">Proof</span>
      </div>

      {rows.map((p) => (
        <Row key={p.slug} project={p} full={full} />
      ))}
    </section>
  )
}
