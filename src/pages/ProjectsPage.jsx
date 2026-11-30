import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react'
import Attribution from '../components/Attribution'
import { PROJECTS } from '../data/content'

export default function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Projects by Ayush Gaire — NepalDisaster.com, Namaste Kalika, NepalBuddy.com, and FORESIGHT. Full-stack systems and data-driven applications.'
      )
    }
  }, [])

  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-6 pt-28 sm:pt-32 pb-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink mb-10"
      >
        <ArrowLeft size={14} strokeWidth={2.2} />
        Back to home
      </Link>

      <header className="mb-12">
        <p className="label mb-3">Projects</p>
        <h1 className="font-serif font-normal text-4xl sm:text-5xl tracking-tight text-ink">
          Projects
        </h1>
      </header>

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {PROJECTS.map((p) => (
          <article key={p.slug}>
            {p.image ? (
              <a
                href={p.live || p.links?.[0]?.href || '#'}
                target="_blank"
                rel="noreferrer noopener"
                className="block overflow-hidden rounded-xl border border-border"
                aria-label={`Open ${p.name}`}
              >
                <img
                  src={p.image}
                  alt={`${p.name} — screenshot`}
                  loading="lazy"
                  width="640"
                  height="480"
                  className="w-full aspect-[4/3] object-cover"
                />
              </a>
            ) : (
              <div className="w-full aspect-[4/3] rounded-xl border border-border bg-bg-deep grid place-items-center">
                <span className="label">{p.name}</span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <h2 className="text-base sm:text-lg font-semibold text-ink">{p.name}</h2>
              <Attribution kind={p.attribution} />
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
              {p.caseStudy && (
                <Link
                  to={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4"
                >
                  Case study
                  <ArrowRight size={14} strokeWidth={2.2} />
                </Link>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4"
                >
                  Live
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 pt-10 border-t border-border">
        <Link
          to="/earlier-work"
          className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink"
        >
          Earlier work
          <ArrowRight size={14} strokeWidth={2.2} />
        </Link>
      </div>
    </main>
  )
}
