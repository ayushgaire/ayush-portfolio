import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Ledger from '../components/ledger/Ledger'

export default function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) {
      meta.setAttribute(
        'content',
        'Projects by Ayush Gaire — NepalDisaster.com, Namaste Kalika, NepalBuddy.com, and FORESIGHT, with what he did on each and proof.'
      )
    }
  }, [])

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
      <PageHeader
        title="Work"
        lede="Every project with what it is, what I did on it, and where you can check. Switch to Full for decisions, stack and a screenshot."
      />

      <Ledger heading="Projects" id="projects" />

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-5">
        <p className="text-[0.92rem] text-ink-2">Smaller sites and learning projects are kept on a separate page.</p>
        <Link to="/earlier-work" className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
          Earlier work →
        </Link>
      </div>
    </main>
  )
}
