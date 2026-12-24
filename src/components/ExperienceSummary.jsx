import { Link } from 'react-router-dom'
import { EXPERIENCE } from '../data/content'
import SectionHead from './SectionHead'

export default function ExperienceSummary() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20"
      aria-labelledby="experience-heading"
    >
      <SectionHead id="experience-heading" title="Experience" note={`${EXPERIENCE.length} roles`} />

      <ol>
        {EXPERIENCE.map((e) => (
          <li key={e.org} className="grid gap-1 border-b border-border py-4 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
            <div>
              <p className="font-bold text-ink">{e.org}</p>
              <p className="text-[0.86rem] text-ink-3">{e.role}</p>
            </div>
            {e.bullets?.[0] ? (
              <p className="text-[0.95rem] leading-relaxed text-ink">{e.bullets[0]}</p>
            ) : (
              <span />
            )}
            <p className="font-mono text-[0.78rem] text-ink-3 md:text-right tabular">{e.period}</p>
          </li>
        ))}
      </ol>

      <div className="mt-5">
        <Link to="/experience" className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
          Full experience →
        </Link>
      </div>
    </section>
  )
}
