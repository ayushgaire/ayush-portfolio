import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { JOURNEY, EDUCATION, SKILLS, CERTIFICATIONS, RECOGNITIONS } from '../data/content'
import PageHeader from '../components/PageHeader'
import NextPage from '../components/NextPage'

function Rows({ title, children }) {
  return (
    <section className="mt-12" aria-label={title}>
      <h2 className="border-b-2 border-ink pb-2.5 text-xl sm:text-2xl font-bold tracking-tight text-ink">{title}</h2>
      {children}
    </section>
  )
}

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'About Ayush Gaire — full-stack developer and Computer Science student at Southwest Minnesota State University, with a background across Nepal, Japan, and the United States.'
      )
    }
  }, [])

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
      <PageHeader title="About" />

      <section className="max-w-[62ch] space-y-5 text-[1.05rem] leading-[1.65] text-ink-2">
        <p className="text-ink">
          I grew up in Nepal and spent about four years in Japan, where I studied
          agriculture at a Japanese high school, before moving to the United
          States to study Computer Science at Southwest Minnesota State University
          in Marshall, Minnesota.
        </p>
        <p>
          I’m a full-stack developer focused on building practical software for
          real-world problems — platforms that store, move, and make sense of data
          for actual people, shipped end to end.
        </p>
      </section>

      <Rows title="Journey">
        <ol>
          {JOURNEY.map((j) => (
            <li key={j.country} className="grid gap-1 border-b border-border py-4 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
              <p className="font-bold text-ink">{j.country}</p>
              <p className="text-[0.95rem] leading-relaxed text-ink">{j.text}</p>
              <p className="font-mono text-[0.78rem] text-ink-3 md:text-right tabular">{j.period}</p>
            </li>
          ))}
        </ol>
      </Rows>

      <Rows title="Education">
        <div className="grid gap-1 border-b border-border py-4 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
          <div>
            <p className="font-bold text-ink">{EDUCATION.school}</p>
            <p className="text-[0.86rem] text-ink-3">{EDUCATION.location}</p>
          </div>
          <div className="text-[0.95rem] leading-relaxed text-ink">
            <p>{EDUCATION.degree} · {EDUCATION.gpa} GPA</p>
            <p className="mt-1 text-ink-2">{EDUCATION.coursework.join(' · ')}</p>
          </div>
          <p className="font-mono text-[0.78rem] text-ink-3 md:text-right">{EDUCATION.graduation}</p>
        </div>
      </Rows>

      <Rows title="Skills">
        <dl>
          {SKILLS.map((s) => (
            <div key={s.group} className="grid gap-1 border-b border-border py-3.5 md:grid-cols-[1.4fr_3.2fr] md:gap-5">
              <dt className="font-mono text-[0.78rem] uppercase tracking-[0.06em] text-ink-3 pt-0.5">{s.group}</dt>
              <dd className="text-[0.95rem] leading-relaxed text-ink">{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Rows>

      <Rows title="Recognition">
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
      </Rows>

      <Rows title="Certifications">
        <ul>
          {CERTIFICATIONS.map((c) => (
            <li key={c.name} className="grid gap-1 border-b border-border py-3.5 md:grid-cols-[1.4fr_3.2fr] md:gap-5">
              <p className="font-bold text-ink">{c.name}</p>
              <p className="text-[0.95rem] text-ink-2">{c.org}</p>
            </li>
          ))}
        </ul>
      </Rows>
      <NextPage to="/resume" label="Résumé" />
    </main>
  )
}
