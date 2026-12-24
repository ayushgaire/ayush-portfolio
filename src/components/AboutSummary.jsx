import { Link } from 'react-router-dom'
import { SKILLS, EDUCATION, CERTIFICATIONS } from '../data/content'
import SectionHead from './SectionHead'

export default function AboutSummary() {
  return (
    <section
      id="about"
      className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 py-16 sm:py-20"
      aria-labelledby="about-heading"
    >
      <SectionHead id="about-heading" title="About" />

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div>
          <p className="text-lg sm:text-xl text-ink leading-snug font-medium max-w-2xl">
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
            <Link to="/about" className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
              More about me →
            </Link>
          </div>
        </div>

        {/* Facts — hairline rows, no card */}
        <aside className="h-fit border-t border-border pt-5">
          <div>
            <p className="label mb-2">Education</p>
            <p className="text-ink font-medium">{EDUCATION.school}</p>
            <p className="text-ink-2 text-sm">B.S. Computer Science · {EDUCATION.graduation} · {EDUCATION.gpa} GPA</p>
          </div>

          <div className="mt-5 pt-5 border-t border-border">
            <p className="label mb-2">Coursework</p>
            <p className="text-sm text-ink-2 leading-relaxed">{EDUCATION.coursework.join(' · ')}</p>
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
