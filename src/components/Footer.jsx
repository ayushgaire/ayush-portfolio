import { SOCIALS, IDENTITY } from '../data/content'
import GithubActivity from './GithubActivity'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 pb-10">
      <div className="flex flex-col gap-4 border-t border-border pt-5 text-[0.85rem] text-ink-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-ink">Ayush Gaire</p>
          <p className="mt-0.5">{IDENTITY}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="text-ink hover:text-accent transition-colors">
            GitHub
          </a>
          <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer noopener" className="text-ink hover:text-accent transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${SOCIALS.email}`} className="text-ink hover:text-accent transition-colors">
            Email
          </a>
        </nav>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.75rem] text-ink-3">
        <span>© {year} Ayush Gaire</span>
        <GithubActivity />
      </div>
    </footer>
  )
}
