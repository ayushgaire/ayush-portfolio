import { Link } from 'react-router-dom'
import { m, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SOCIALS, ASSETS, LEDGER_HERO } from '../data/content'

// Ledger hero: four short lines, then the table starts right below.
// Precision is the whole personality, so there is no photo, no card and
// no animation beyond a short fade-in.
export default function Hero() {
  const reduce = useReducedMotion()
  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section id="top" className="pt-28 sm:pt-36 pb-8 sm:pb-10" aria-labelledby="hero-heading">
      <m.div {...fade}>
        <p className="font-mono text-[0.8rem] text-ink-3 mb-5">Ayush Gaire · Marshall, Minnesota</p>
        <h1
          id="hero-heading"
          className="max-w-[19ch] font-bold leading-[1.15] tracking-[-0.01em] text-ink [text-wrap:balance]"
          style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)' }}
        >
          {LEDGER_HERO.headline}
        </h1>
        <p className="mt-5 max-w-[52ch] text-[1.05rem] sm:text-[1.15rem] leading-[1.55] text-ink-2">
          {LEDGER_HERO.lede}
        </p>
        <p className="mt-2 text-[0.95rem] text-ink-2">{LEDGER_HERO.seeking}</p>

        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-medium">
          {ASSETS.resume && (
            <li>
              <Link to="/resume" className="text-ink underline decoration-border decoration-[1.5px] underline-offset-[5px] hover:decoration-ink">
                Résumé
              </Link>
            </li>
          )}
          <li>
            <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 text-ink underline decoration-border decoration-[1.5px] underline-offset-[5px] hover:decoration-ink">
              GitHub <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 text-ink underline decoration-border decoration-[1.5px] underline-offset-[5px] hover:decoration-ink">
              LinkedIn <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={`mailto:${SOCIALS.email}`} className="text-ink underline decoration-border decoration-[1.5px] underline-offset-[5px] hover:decoration-ink">
              Email
            </a>
          </li>
        </ul>
      </m.div>
    </section>
  )
}
