import { RECENTLY } from '../data/content'

function jump(e, href) {
  if (!href?.startsWith('#')) return
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Recently() {
  if (!RECENTLY?.length) return null
  return (
    <section className="mx-auto w-full max-w-6xl px-5 sm:px-6 pb-14 sm:pb-16" aria-label="Recently">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 label mb-4">
        <span>Recently</span>
      </div>
      <ul className="space-y-2.5">
        {RECENTLY.map((r) => (
          <li key={r.date} className="flex flex-wrap items-baseline gap-x-3 text-sm sm:text-base">
            <span className="font-mono text-xs text-ink-3 w-28 shrink-0">{r.label}</span>
            {r.href ? (
              <a href={r.href} onClick={(e) => jump(e, r.href)} className="text-ink-2 hover:text-ink transition-colors">
                {r.text}
              </a>
            ) : (
              <span className="text-ink-2">{r.text}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
