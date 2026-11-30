import { Link } from 'react-router-dom'
import { Trophy, ArrowRight } from 'lucide-react'
import { RECOGNITIONS } from '../data/content'

export default function Recognition() {
  if (!RECOGNITIONS?.length) return null
  return (
    <section
      id="recognition"
      className="scroll-mt-20 rule mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="recognition-heading"
    >
      <header className="mb-10">
        <p className="label mb-3">05 · Recognition</p>
        <h2 id="recognition-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          Recognition &amp; achievements
        </h2>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {RECOGNITIONS.map((r) => (
          <div key={r.title} className="rounded-xl border border-border p-5">
            <Trophy size={18} strokeWidth={2} className="text-ink-3 mb-3" />
            <p className="text-base font-semibold text-ink">{r.title}</p>
            <p className="text-xs text-ink-3 mt-0.5">{r.award} · {r.context}</p>
            {r.note && <p className="mt-2.5 text-sm text-ink-2 leading-relaxed">{r.note}</p>}
            {r.projectSlug && (
              <Link
                to={`/projects/${r.projectSlug}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline underline-offset-4"
              >
                Case study <ArrowRight size={13} strokeWidth={2.2} />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
