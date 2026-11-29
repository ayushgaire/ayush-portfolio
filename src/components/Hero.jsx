import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Github, Mail, Download, ArrowRight } from 'lucide-react'
import { SOCIALS, IDENTITY, HERO_INTRO, ASSETS } from '../data/content'

// Quick facts, in the brief's order.
const FACTS = [
  { label: 'Based', value: 'Marshall, Minnesota' },
  { label: 'School', value: 'Southwest Minnesota State University' },
  { label: 'Studying', value: 'B.S. Computer Science' },
  { label: 'Grad', value: 'Expected 2028' },
]

function Portrait() {
  const [imgOk, setImgOk] = useState(true)
  const size =
    'h-40 w-40 sm:h-52 sm:w-52 md:h-60 md:w-60 rounded-full'

  // Empty slot → quiet warm-gray circle, same size so the page never shifts.
  if (!ASSETS.portrait || !imgOk) {
    return (
      <div
        className={`${size} border border-border bg-bg-deep`}
        role="img"
        aria-label="Portrait of Ayush Gaire — image not yet added"
      />
    )
  }

  return (
    <img
      src={ASSETS.portrait}
      alt="Ayush Gaire, full-stack developer and computer science student in Marshall, Minnesota"
      onError={() => setImgOk(false)}
      className={`${size} object-cover object-center border border-border`}
      width="240"
      height="240"
    />
  )
}

export default function Hero() {
  const resumeReady = Boolean(ASSETS.resume)

  return (
    <section
      id="home"
      className="relative px-5 sm:px-6 pt-28 sm:pt-32 pb-14 sm:pb-16"
      aria-labelledby="hero-name"
    >
      <div className="mx-auto w-full max-w-6xl grid gap-10 md:gap-14 items-center md:grid-cols-[1fr_auto]">
        {/* Left — content */}
        <div>
          <p className="label mb-4">Full-Stack Developer · Marshall, Minnesota</p>

          <h1
            id="hero-name"
            className="font-semibold tracking-tight text-ink leading-[1.02]"
            style={{ fontSize: 'clamp(46px, 6.4vw, 80px)' }}
          >
            Ayush Gaire
          </h1>

          <p className="mt-5 text-xl sm:text-2xl text-ink font-medium leading-snug max-w-2xl">
            {IDENTITY}
          </p>

          <p className="mt-6 text-base sm:text-lg text-ink-2 leading-relaxed max-w-2xl">
            {HERO_INTRO}
          </p>

          {/* Quick facts — plain text, no cards */}
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 max-w-xl text-sm">
            {FACTS.map((f) => (
              <div key={f.label} className="flex gap-3">
                <dt className="label min-w-[72px] pt-0.5">{f.label}</dt>
                <dd className="text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          {/* Primary actions */}
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              View Projects
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>

            {resumeReady && (
              <Link to="/resume" className="btn-secondary">
                <Download size={16} strokeWidth={2.2} />
                Résumé
              </Link>
            )}

            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-ghost"
            >
              <Github size={16} strokeWidth={2.2} />
              GitHub
            </a>
          </div>

          {/* Email — minimal */}
          <div className="mt-8 flex items-center gap-5 text-sm text-ink-2">
            <a
              href={`mailto:${SOCIALS.email}`}
              className="inline-flex items-center gap-2 hover:text-ink transition-colors"
            >
              <Mail size={14} strokeWidth={2.2} />
              {SOCIALS.email}
            </a>
          </div>
        </div>

        {/* Right — portrait slot (configurable). Compact + centered on mobile. */}
        <div className="order-first md:order-last flex justify-center md:block">
          <Portrait />
        </div>
      </div>

      {/* Thin rule below the hero */}
      <div className="mx-auto w-full max-w-6xl mt-14 sm:mt-16 border-t border-border" />
    </section>
  )
}
