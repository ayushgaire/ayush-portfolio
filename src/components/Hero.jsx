import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Download } from 'lucide-react'
import { SOCIALS, ASSETS, HERO, PROJECTS } from '../data/content'
import ProjectIndex from './ProjectIndex'
import PhotoStack from './visual/PhotoStack'

// Built for a 7-second read: who (name, role, photo), the four facts a
// recruiter checks first, then the project table starts on the same screen.
function Facts() {
  return (
    <dl className="mt-6 grid grid-cols-2 gap-x-6 border-t border-ink">
      {HERO.facts.map((f) => (
        <div key={f.k} className="border-b border-border py-2.5">
          <dt className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-ink-3">{f.k}</dt>
          <dd className="mt-0.5 text-[0.88rem] sm:text-[0.95rem] font-medium leading-snug text-ink">{f.v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section id="top" className="relative isolate pt-24 sm:pt-28 pb-8 sm:pb-10" aria-labelledby="hero-name">
      {/* Soft wash of the four project colors behind the photo. Decorative. */}
      <div className="hero-glow print:hidden" aria-hidden="true" />
      <m.div {...fade} className="grid items-start gap-6 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_260px] md:gap-12">
        <div className="min-w-0">
          <div className="flex items-center gap-4 md:block">
            {/* Phone: small photo beside the name. Desktop uses the framed one on the right. */}
            <img
              src={HERO.photo.small}
              alt=""
              width="64"
              height="80"
              className="hero-mini h-20 w-16 shrink-0 border border-ink object-cover md:hidden"
            />
            <div>
              <h1
                id="hero-name"
                className="font-bold leading-[1.02] tracking-[-0.02em] text-ink"
                style={{ fontSize: 'clamp(2.8rem, 9vw, 7.5rem)' }}
              >
                {HERO.name}
              </h1>
              {/* One segment per project, in its color. */}
              <div className="mt-3 flex h-[6px] w-[min(100%,20rem)] gap-1" aria-hidden="true">
                {PROJECTS.filter((p) => p.color).map((p) => (
                  <span key={p.slug} className="flex-1 rounded-full" style={{ background: p.color }} />
                ))}
              </div>
              <p className="mt-3 text-[1.05rem] sm:text-[1.3rem] font-medium leading-snug text-ink">{HERO.role}</p>
            </div>
          </div>

          <Facts />

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
            {ASSETS.resume && (
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[0.95rem] font-semibold text-white hover:bg-ink transition-colors"
              >
                <Download size={16} strokeWidth={2.2} aria-hidden="true" /> Résumé
              </Link>
            )}
            <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 text-[0.95rem] font-medium text-ink hover:text-accent transition-colors">
              GitHub <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 text-[0.95rem] font-medium text-ink hover:text-accent transition-colors">
              LinkedIn <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a href={`mailto:${SOCIALS.email}`} className="text-[0.95rem] font-medium text-ink hover:text-accent transition-colors">
              Email
            </a>
          </div>
          {/* Printed copy gets plain addresses in place of the buttons. */}
          <p className="hidden print:block mt-4 font-mono text-[9pt] text-ink">
            {SOCIALS.email} · {SOCIALS.website.replace(/^https?:\/\//, '').replace(/\/$/, '')} · {SOCIALS.github.replace(/^https?:\/\//, '')} · {SOCIALS.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
          </p>

          <ProjectIndex />
        </div>

        <div className="hidden md:block print:block print:w-[30mm]">
          <PhotoStack src={HERO.photo.src} alt="Ayush Gaire" caption={HERO.photo.caption} />
        </div>
      </m.div>
    </section>
  )
}
