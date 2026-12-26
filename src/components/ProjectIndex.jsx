import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/content'

// A four-line index of every project — name, what it is, exact role, proof
// link — so a 20-second skim gets the whole picture even if nothing below
// this gets read. One row per project, in the same order as the Ledger.
export default function ProjectIndex() {
  return (
    <ul className="mt-6 border-t border-ink">
      {PROJECTS.map((p) => (
        <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border py-2.5">
          <div className="min-w-0">
            <span className="mr-2 inline-block h-[9px] w-[9px] rounded-[2px] align-[1px]" style={{ background: p.color }} aria-hidden="true" />
            <span className="font-bold text-ink">{p.name}</span>
            <span className="text-ink-3"> — {p.ledger.whatIs}</span>
          </div>
          <div className="flex shrink-0 items-baseline gap-4 font-mono text-[0.78rem]">
            <span className="text-ink-3">{p.ledger.ownership.label}</span>
            <a
              href={p.ledger.proof.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-0.5 font-medium text-accent hover:underline underline-offset-4"
            >
              {p.ledger.proof.label} <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  )
}
