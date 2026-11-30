import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EXPERIENCE } from '../data/content'

export default function ExperienceSummary() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 rule mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <header className="mb-12">
        <p className="label mb-3">03 · Experience</p>
        <h2 id="experience-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          Experience
        </h2>
      </header>

      <ol className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />
        {EXPERIENCE.map((e, i) => (
          <li key={e.org} className={`relative pl-9 ${i < EXPERIENCE.length - 1 ? 'pb-10' : ''}`}>
            <span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-ink bg-bg" aria-hidden="true" />
            <p className="label mb-1.5">{e.period}</p>
            <p className="text-xl font-semibold text-ink">
              {e.role} <span className="text-ink-3 font-normal">·</span> {e.org}
            </p>
            {e.bullets?.[0] && (
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-ink-2 leading-relaxed">{e.bullets[0]}</p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <Link to="/experience" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline underline-offset-4">
          Full experience <ArrowRight size={14} strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  )
}
