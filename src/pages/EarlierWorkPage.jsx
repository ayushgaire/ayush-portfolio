import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { EARLIER_WORK } from '../data/content'
import PageHeader from '../components/PageHeader'
import NextPage from '../components/NextPage'

function ProofLinks({ w }) {
  return (
    <div className="flex flex-col gap-1 text-[0.88rem] md:items-end md:text-right">
      {w.url && (
        <a href={w.url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
          Live site <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
          <span className="sr-only"> for {w.name} (opens in a new tab)</span>
        </a>
      )}
      {w.github && (
        <a href={w.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent transition-colors">
          Code <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
          <span className="sr-only"> for {w.name} (opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}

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
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
      <PageHeader
        crumb={{ to: '/projects', label: 'All work' }}
        title="Earlier work"
        note={`${EARLIER_WORK.length} entries`}
        lede="Smaller and older builds, kept for reference. Current work is on the Work page."
      />

      <div className="border-t-2 border-ink">
        {featured.map((w) => (
          <article key={w.name} className="grid gap-2 border-b border-border py-5 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
            <div>
              <h2 className="text-[1.1rem] font-bold text-ink">{w.name}</h2>
              <p className="mt-1 text-[0.86rem] text-ink-3">{w.category}</p>
            </div>
            <div>
              <p className="text-[0.95rem] leading-[1.5] text-ink">{w.description}</p>
              {w.tech?.length > 0 && (
                <p className="mt-2 font-mono text-[0.76rem] text-ink-3">{w.tech.join(' · ')}</p>
              )}
            </div>
            <ProofLinks w={w} />
          </article>
        ))}

        {other.map((w) => (
          <article key={w.name} className="grid gap-1 border-b border-border py-3.5 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5">
            <h2 className="font-bold text-ink">{w.name}</h2>
            <p className="text-[0.9rem] text-ink-2">{w.category}</p>
            <ProofLinks w={w} />
          </article>
        ))}
      </div>
      <NextPage to="/experience" label="Experience" />
    </main>
  )
}
