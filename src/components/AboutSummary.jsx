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
        <h2
          id="about-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
        >
          About
        </h2>
      </header>

      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="max-w-2xl space-y-5 text-base sm:text-lg text-ink-2 leading-relaxed">
          <p>
            I grew up in Nepal and spent about four years in Japan, where I studied
            agriculture at a Japanese high school, before moving to the United States
            to study computer science at Southwest Minnesota State University.
          </p>
          <p>
            I’m a full-stack developer focused on building practical software for
            real-world problems — platforms that store, move, and make sense of data
            for actual people, shipped end to end.
          </p>
        </div>

        <div className="space-y-6 text-sm">
          <div>
            <p className="label mb-2">Education</p>
            <p className="text-ink">{EDUCATION.school}</p>
            <p className="text-ink-2">B.S. Computer Science · {EDUCATION.graduation}</p>
          </div>
          <div>
            <p className="label mb-2">Languages</p>
            <p className="text-ink-2 leading-relaxed">
              {SPOKEN_LANGUAGES.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(' · ')}
            </p>
          </div>
          <div>
            <p className="label mb-2">Certifications</p>
            <p className="text-ink-2 leading-relaxed">
              {CERTIFICATIONS.map((c) => `${c.name} (${c.org})`).join(' · ')}
            </p>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {SKILLS.map((s) => (
          <div key={s.group}>
            <p className="label mb-3">{s.group}</p>
            <div className="flex flex-wrap gap-1.5">
              {s.items.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Coursework */}
      <div className="mt-10">
        <p className="label mb-3">Relevant coursework</p>
        <p className="max-w-3xl text-ink-2 leading-relaxed">
          {EDUCATION.coursework.join(' · ')}
        </p>
      </div>

      <div className="mt-10">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:underline underline-offset-4"
        >
          More about me
          <ArrowRight size={14} strokeWidth={2.2} />
        </Link>
      </div>
    </section>
  )
}
