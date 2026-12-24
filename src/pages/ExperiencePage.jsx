import { useEffect } from 'react'
import { EXPERIENCE } from '../data/content'
import PageHeader from '../components/PageHeader'
import NextPage from '../components/NextPage'

export default function ExperiencePage() {
  useEffect(() => {
    document.title = 'Experience — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Experience and leadership of Ayush Gaire — Codyza, the YMCA in Marshall, Minnesota, and the American Red Cross.'
      )
    }
  }, [])

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
      <PageHeader title="Experience" note={`${EXPERIENCE.length} roles`} flush />

      <ol>
        {EXPERIENCE.map((e, i) => (
          <li key={`${e.org}-${i}`} className="grid gap-2 border-b border-border py-5 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
            <div>
              <p className="font-bold text-ink">
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noreferrer noopener" className="hover:text-accent transition-colors">{e.org}</a>
                ) : (
                  e.org
                )}
              </p>
              <p className="text-[0.9rem] text-ink">{e.role}</p>
              {e.location && <p className="text-[0.84rem] text-ink-3">{e.location}</p>}
            </div>
            {e.bullets ? (
              <ul className="space-y-2 text-[0.95rem] leading-relaxed text-ink">
                {e.bullets.map((b, j) => (
                  <li key={j} className="grid grid-cols-[14px_1fr]">
                    <span className="text-ink-3" aria-hidden="true">–</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <span />
            )}
            <p className="font-mono text-[0.78rem] text-ink-3 md:text-right tabular">{e.period}</p>
          </li>
        ))}
      </ol>
      <NextPage to="/projects" label="Work" />
    </main>
  )
}
