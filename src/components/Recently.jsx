import { RECENTLY } from '../data/content'

function jump(e, href) {
  if (!href?.startsWith('#')) return
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// A short, dated changelog under the ledger. Only real, confirmed entries.
export default function Recently() {
  if (!RECENTLY?.length) return null
  return (
    <section className="pt-14 sm:pt-16" aria-labelledby="recently-heading">
      <h2 id="recently-heading" className="label mb-3">Recently</h2>
      <ul className="border-t border-border">
        {RECENTLY.map((r) => (
          <li key={r.date} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-border py-2.5 text-[0.92rem]">
            <time dateTime={r.date} className="font-mono text-[0.78rem] leading-6 text-ink-3 tabular">{r.label}</time>
            {r.href ? (
              <a href={r.href} onClick={(e) => jump(e, r.href)} className="text-ink hover:text-accent transition-colors">
                {r.text}
              </a>
            ) : (
              <span className="text-ink">{r.text}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
