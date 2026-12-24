import { SOCIALS, IDENTITY } from '../data/content'

/* global __BUILD__ */
const BUILD = typeof __BUILD__ !== 'undefined' ? __BUILD__ : { sha: '', date: '' }

function fmt(d) {
  if (!d) return ''
  return new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 pb-10">
      <div className="flex flex-col gap-4 border-t border-border pt-5 text-[0.85rem] text-ink-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-ink">Ayush Gaire</p>
          <p className="mt-0.5">{IDENTITY}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 print:hidden">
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
      {/* Colophon: when this build went out, from which commit. Shows the site is kept up. */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.72rem] text-ink-3">
        <span>© {year} Ayush Gaire</span>
        {BUILD.date && (
          <span>
            Last deploy {fmt(BUILD.date)}
            {BUILD.sha && (
              <>
                {' · '}
                <a
                  href={`https://github.com/ayushgaire/ayush-portfolio/commit/${BUILD.sha}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline decoration-border underline-offset-[3px] hover:text-accent"
                >
                  commit {BUILD.sha}
                </a>
              </>
            )}
          </span>
        )}
      </div>
    </footer>
  )
}
