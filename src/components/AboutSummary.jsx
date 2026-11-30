import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SKILLS, EDUCATION, SPOKEN_LANGUAGES, CERTIFICATIONS } from '../data/content'

export default function AboutSummary() {
  return (
    <section
      id="about"
      className="scroll-mt-20 rule mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="about-heading"
    >
      <header className="mb-10">
        <p className="label mb-3">04 · About</p>
        <h2 id="about-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          About
        </h2>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div>
          <p className="text-xl sm:text-2xl text-ink leading-snug font-medium max-w-2xl">
            I grew up in Nepal and spent about four years in Japan, where I studied
            agriculture at a Japanese high school, before moving to the United States
            to study computer science.
          </p>
          <p className="mt-5 text-base sm:text-lg text-ink-2 leading-relaxed max-w-2xl">
            I’m a full-stack developer focused on building practical software for
            real-world problems — platforms that store, move, and make sense of data
            for actual people, shipped end to end.
          </p>

          {/* Skills */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <p className="label mb-2.5">{s.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline underline-offset-4">
              More about me <ArrowRight size={14} strokeWidth={2.2} />
            </Link>
          </div>
        </div>

        {/* Facts card — visually echoes the hero's "at a glance" card */}
        <aside className="rounded-2xl border border-border bg-surface/40 p-5 sm:p-6 h-fit">
          <div>
            <p className="label mb-2">Education</p>
            <p className="text-ink font-medium">{EDUCATION.school}</p>
            <p className="text-ink-2 text-sm">B.S. Computer Science · {EDUCATION.graduation}</p>
          </div>

          <div className="mt-5 pt-5 border-t border-border">
            <p className="label mb-2">Coursework</p>
            <p className="text-sm text-ink-2 leading-relaxed">{EDUCATION.coursework.join(' · ')}</p>
          </div>

          <div className="mt-5 pt-5 border-t border-border">
            <p className="label mb-2">Languages</p>
            <ul className="space-y-1 text-sm">
              {SPOKEN_LANGUAGES.map((l) => (
                <li key={l.name} className="flex justify-between">
                  <span className="text-ink">{l.name}</span>
                  <span className="text-ink-3">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 pt-5 border-t border-border">
            <p className="label mb-2">Certifications</p>
            <p className="text-sm text-ink-2">
              {CERTIFICATIONS.map((c) => `${c.name} — ${c.org}`).join(' · ')}
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
