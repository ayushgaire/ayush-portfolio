import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { EARLIER_WORK } from '../data/content'

export default function EarlierWorkPage() {
  useEffect(() => {
    document.title = 'Earlier Work — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Earlier work by Ayush Gaire — small websites, learning projects, and freelance builds kept here for reference.'
      )
    }
  }, [])

  const featured = EARLIER_WORK.filter((w) => w.featured)
  const other = EARLIER_WORK.filter((w) => !w.featured)

  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-6 pt-28 sm:pt-32 pb-20">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink mb-10">
        <ArrowLeft size={14} strokeWidth={2.2} /> All projects
      </Link>

      <header className="mb-12">
        <p className="label mb-3">Archive</p>
        <h1 className="font-serif font-normal text-4xl sm:text-5xl tracking-tight text-ink">Earlier Work</h1>
        <p className="mt-4 text-base sm:text-lg text-ink-2 max-w-2xl leading-relaxed">
          Earlier builds kept here for reference. For current engineering work, see{' '}
          <Link to="/projects" className="underline underline-offset-4 text-ink">Projects</Link>.
        </p>
      </header>

      {/* Featured — the strongest earlier work */}
      <div className="grid gap-5 sm:grid-cols-2">
        {featured.map((w) => (
          <div key={w.name} className="rounded-xl border border-border p-5 sm:p-6">
            <p className="label mb-2">{w.category}</p>
            <h2 className="text-xl font-semibold text-ink">{w.name}</h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink-2 leading-relaxed">{w.description}</p>
            {w.tech && (
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {w.tech.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
            <div className="mt-4 flex items-center gap-4 text-sm">
              {w.url && (
                <a href={w.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4">
                  Live <ArrowUpRight size={13} strokeWidth={2.2} />
                </a>
              )}
              {w.github && (
                <a href={w.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 text-ink-2 hover:text-ink">
                  Code <ArrowUpRight size={13} strokeWidth={2.2} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Everything else — compact */}
      {other.length > 0 && (
        <div className="mt-12">
          <p className="label mb-4">Other projects</p>
          <ul className="divide-y divide-border border-y border-border">
            {other.map((w) => (
              <li key={w.name} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <div>
                  <span className="font-medium text-ink">{w.name}</span>
                  <span className="text-ink-3"> — {w.category}</span>
                </div>
                {w.url ? (
                  <a href={w.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-ink-2 hover:text-ink shrink-0">
                    Visit <ArrowUpRight size={12} strokeWidth={2.2} />
                  </a>
                ) : w.github ? (
                  <a href={w.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-ink-2 hover:text-ink shrink-0">
                    Code <ArrowUpRight size={12} strokeWidth={2.2} />
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  )
}
