import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { MAP_ROWS, MAP_COLUMNS, cellFacts, cellHasEvidence } from '../../data/facts'

const key = (slug, col) => `${slug}|${col}`

function scrollToSection(section) {
  const el = document.querySelector(section)
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

// Build the set of cells the current answer points at:
//  - explicit cells from the answer
//  - every filled cell in a row the answer flagged at project level
function citedKeys(highlight) {
  const set = new Set()
  for (const c of highlight.cells || []) set.add(key(c.project, c.column))
  for (const slug of highlight.rows || []) {
    for (const col of MAP_COLUMNS) if (cellHasEvidence(slug, col)) set.add(key(slug, col))
  }
  return set
}

export default function ExploreMap({ highlight, onClear }) {
  const [selected, setSelected] = useState(null) // { slug, col }
  const cited = useMemo(() => citedKeys(highlight), [highlight])
  const hasHighlights = cited.size > 0 || (highlight.facts || []).length > 0

  // When a new answer arrives, open the most relevant cited tile.
  useEffect(() => {
    if (!highlight.answered) return
    const firstCell = (highlight.cells || [])[0]
    if (firstCell) {
      setSelected({ slug: firstCell.project, col: firstCell.column })
      return
    }
    const firstRow = (highlight.rows || [])[0]
    if (firstRow) {
      const col = MAP_COLUMNS.find((c) => cellHasEvidence(firstRow, c))
      if (col) setSelected({ slug: firstRow, col })
    }
  }, [highlight])

  const row = selected ? MAP_ROWS.find((r) => r.slug === selected.slug) : null
  const detailFacts = selected ? cellFacts(selected.slug, selected.col) : []
  const citedProjectFacts = selected
    ? (highlight.facts || []).filter((f) => f.project === selected.slug && !f.column)
    : []

  function Cell({ slug, col }) {
    const filled = cellHasEvidence(slug, col)
    const isCited = cited.has(key(slug, col))
    const isSelected = selected && selected.slug === slug && selected.col === col

    if (!filled) {
      return (
        <div
          className="aspect-square rounded-md border border-border-light bg-transparent"
          role="gridcell"
          aria-label={`${slug}, ${col}: no documented evidence`}
          title="No documented evidence"
        />
      )
    }
    return (
      <button
        type="button"
        role="gridcell"
        onClick={() => setSelected(isSelected ? null : { slug, col })}
        aria-pressed={isSelected}
        aria-label={`${slug}, ${col}: evidence — open details`}
        className={`aspect-square rounded-md border grid place-items-center transition-colors duration-150
          ${isCited ? 'border-ink ring-2 ring-ink bg-bg-deep' : 'border-border bg-bg-deep hover:border-ink'}
          ${isSelected ? 'border-ink' : ''}`}
      >
        <span
          className={`rounded-full ${isCited ? 'h-2.5 w-2.5 bg-ink' : 'h-1.5 w-1.5 bg-ink-3'}`}
          aria-hidden="true"
        />
      </button>
    )
  }

  return (
    <div>
      {/* Legend + clear */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-2">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] border border-border-light" /> No documented evidence
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] border border-border bg-bg-deep grid place-items-center">
            <span className="h-1 w-1 rounded-full bg-ink-3" />
          </span>
          Evidence — click to open
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-[3px] border border-ink ring-2 ring-ink bg-bg-deep" /> Cited by the answer
        </span>
        {hasHighlights && (
          <button
            type="button"
            onClick={() => { onClear(); setSelected(null) }}
            className="ml-auto inline-flex items-center gap-1.5 font-medium text-ink hover:underline underline-offset-4"
          >
            <X size={13} strokeWidth={2.4} /> Clear highlights
          </button>
        )}
      </div>

      {/* ── Grid (tablet / desktop) ── */}
      <div className="mt-6 hidden sm:block overflow-x-auto">
        <div
          role="grid"
          aria-label="Documented work by capability"
          className="grid min-w-[520px] gap-2"
          style={{ gridTemplateColumns: `minmax(130px, 1.2fr) repeat(${MAP_COLUMNS.length}, minmax(0, 1fr))` }}
        >
          {/* header row */}
          <div role="columnheader" aria-hidden="true" />
          {MAP_COLUMNS.map((c) => (
            <div key={c} role="columnheader" className="label text-center pb-1">{c}</div>
          ))}
          {/* body */}
          {MAP_ROWS.map((r) => (
            <div key={r.slug} role="row" className="contents">
              <button
                type="button"
                role="rowheader"
                onClick={() => scrollToSection(r.section)}
                className="text-left text-sm font-semibold text-ink hover:underline underline-offset-4 pr-2 self-center"
              >
                {r.name}
              </button>
              {MAP_COLUMNS.map((c) => (
                <Cell key={c} slug={r.slug} col={c} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Stacked list (mobile) ── */}
      <div className="mt-6 sm:hidden space-y-4">
        {MAP_ROWS.map((r) => (
          <div key={r.slug} className="rounded-lg border border-border p-3">
            <button
              type="button"
              onClick={() => scrollToSection(r.section)}
              className="text-sm font-semibold text-ink hover:underline underline-offset-4"
            >
              {r.name}
            </button>
            <div className="mt-2 flex flex-wrap gap-2">
              {MAP_COLUMNS.map((c) => {
                const filled = cellHasEvidence(r.slug, c)
                const isCited = cited.has(key(r.slug, c))
                if (!filled) {
                  return (
                    <span key={c} className="rounded-full border border-border-light px-2.5 py-1 text-xs text-ink-4">
                      {c}
                    </span>
                  )
                }
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelected({ slug: r.slug, col: c })}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isCited ? 'border-ink ring-2 ring-ink text-ink' : 'border-border text-ink-2 hover:border-ink'
                    }`}
                  >
                    {c}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* ── Detail panel ── */}
      {selected && row && (
        <div className="mt-6 rounded-lg border border-border bg-surface p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-semibold text-ink">
              {row.name} · <span className="text-ink-2">{selected.col}</span>
            </p>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="text-ink-3 hover:text-ink"
              aria-label="Close details"
            >
              <X size={16} strokeWidth={2.2} />
            </button>
          </div>

          {citedProjectFacts.length > 0 && (
            <div className="mt-3 rounded-md border border-ink/15 bg-bg-deep/50 p-3">
              <p className="label mb-1">Cited in the answer</p>
              {citedProjectFacts.map((f) => (
                <p key={f.id} className="text-sm text-ink leading-relaxed">{f.text}</p>
              ))}
            </div>
          )}

          <ul className="mt-3 space-y-2">
            {detailFacts.map((f) => (
              <li key={f.id} className="flex gap-2 text-sm text-ink-2 leading-relaxed">
                <span
                  className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${f.self ? 'bg-ink' : 'bg-ink-4'}`}
                  title={f.self ? 'Ayush did this' : 'Team work'}
                  aria-hidden="true"
                />
                <span>
                  {f.text}{' '}
                  <span className="text-ink-4">{f.self ? '· personal' : '· team'}</span>
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => scrollToSection(row.section)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline underline-offset-4"
          >
            View {row.name}
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>
  )
}
