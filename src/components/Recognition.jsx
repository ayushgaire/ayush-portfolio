import { Link } from 'react-router-dom'
import { RECOGNITIONS } from '../data/content'

export default function Recognition() {
  if (!RECOGNITIONS?.length) return null
  return (
    <section
      id="recognition"
      className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 py-16 sm:py-20"
      aria-labelledby="recognition-heading"
    >
      <header className="mb-2 flex items-baseline justify-between border-b-2 border-ink pb-2.5">
        <h2 id="recognition-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Recognition
        </h2>
        <span className="font-mono text-[0.8rem] text-ink-3">{RECOGNITIONS.length} entries</span>
      </header>

      <ul>
        {RECOGNITIONS.map((r) => (
          <li key={r.title} className="grid gap-1 border-b border-border py-4 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
            <div>
              <p className="font-bold text-ink">{r.title}</p>
              <p className="text-[0.86rem] text-ink-3">{r.context}</p>
            </div>
            <div className="text-[0.95rem] leading-relaxed text-ink">
              <p className="font-medium">{r.award}</p>
              {r.note && <p className="mt-1 text-ink-2">{r.note}</p>}
            </div>
            <div className="text-[0.88rem] md:text-right">
              {r.projectSlug && (
                <Link to={`/projects/${r.projectSlug}`} className="font-medium text-accent hover:underline underline-offset-4">
                  Case study →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
