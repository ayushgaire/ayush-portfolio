import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { m, useReducedMotion } from 'motion/react'
import { Github, Linkedin, Mail, Download, ArrowRight, ArrowDown } from 'lucide-react'
import { SOCIALS, IDENTITY, HERO_INTRO, ASSETS, CAREER } from '../data/content'
import StatusLine from './StatusLine'
import GithubActivity from './GithubActivity'
import PokeAyush from './PokeAyush'
import Snowfall, { useSnowfall } from './motion/Snowfall'

const GLANCE = [
  { k: 'Role', v: 'Full-Stack Developer' },
  { k: 'Seeking', v: 'Summer 2027 internship' },
  { k: 'Based', v: 'Marshall, MN · open to relocation' },
  { k: 'School', v: 'SMSU — B.S. CS (May 2028)' },
]
const TOP_SKILLS = ['TypeScript', 'React', 'Next.js', 'Python', 'PostgreSQL', 'Supabase']

function Portrait() {
  const [ok, setOk] = useState(true)
  const base = 'h-28 w-28 sm:h-32 sm:w-32 rounded-2xl border border-border'
  if (!ASSETS.portrait || !ok) {
    return <div className={`${base} bg-bg-deep`} role="img" aria-label="Portrait of Ayush Gaire — image not yet added" />
  }
  return (
    <img
      src={ASSETS.portrait}
      onError={() => setOk(false)}
      alt="Ayush Gaire, full-stack developer and computer science student in Marshall, Minnesota"
      className={`${base} object-cover object-center`}
      width="128"
      height="128"
    />
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const lenis = useLenis()
  const resumeReady = Boolean(ASSETS.resume)
  const snowActive = useSnowfall()

  const toWork = (e) => {
    e.preventDefault()
    if (lenis) lenis.scrollTo('#work', { offset: -20 })
    else document.querySelector('#work')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  const container = reduce
    ? {}
    : { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } } }
  const item = reduce
    ? {}
    : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }

  return (
    <section id="top" className="relative px-5 sm:px-6 pt-32 sm:pt-36 pb-16" aria-labelledby="hero-name">
      <Snowfall active={snowActive} />

      <m.div
        className="mx-auto w-full max-w-6xl grid gap-10 lg:grid-cols-[1.35fr_0.9fr] lg:gap-16 items-start"
        variants={container}
        initial={reduce ? false : 'hidden'}
        animate={reduce ? false : 'show'}
      >
        {/* Left — headline */}
        <div>
          <m.p variants={item} className="label mb-6">
            Full-Stack Developer · Marshall, MN · Available Summer 2027
          </m.p>

          <m.h1
            id="hero-name"
            variants={item}
            className="font-serif font-normal tracking-tight text-ink leading-[0.95]"
            style={{ fontSize: 'clamp(52px, 8.5vw, 104px)' }}
          >
            Ayush Gaire
          </m.h1>

          <m.p variants={item} className="mt-5 text-xl sm:text-2xl text-ink font-medium leading-snug max-w-2xl">
            {IDENTITY}
          </m.p>

          <m.p variants={item} className="mt-6 text-base sm:text-lg text-ink-2 leading-relaxed max-w-xl">
            {HERO_INTRO}
          </m.p>

          <m.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <a href="#work" onClick={toWork} className="btn-primary">
              View work <ArrowRight size={16} strokeWidth={2.2} />
            </a>
            {resumeReady && (
              <Link to="/resume" className="btn-secondary">
                <Download size={16} strokeWidth={2.2} /> Résumé
              </Link>
            )}
          </m.div>

          <m.div variants={item} className="mt-7 flex flex-wrap items-center gap-5 text-sm text-ink-2">
            <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-ink transition-colors">
              <Github size={15} strokeWidth={2.2} /> GitHub
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-ink transition-colors">
              <Linkedin size={15} strokeWidth={2.2} /> LinkedIn
            </a>
            <a href={`mailto:${SOCIALS.email}`} className="inline-flex items-center gap-2 hover:text-ink transition-colors">
              <Mail size={15} strokeWidth={2.2} /> {SOCIALS.email}
            </a>
          </m.div>

          {/* A light, honest engagement touch — real counter, nothing invented. */}
          <m.div variants={item} className="mt-7">
            <PokeAyush />
          </m.div>
        </div>

        {/* Right — at-a-glance card (recruiter-focused) */}
        <div>
          <m.aside
            variants={item}
            className="lg:mt-2 rounded-2xl border border-border bg-surface/60 p-5 sm:p-6"
            aria-label="At a glance"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label mb-1">At a glance</p>
                <p className="text-sm text-ink-2">{CAREER.availability} · {CAREER.relocation.includes('relocation') ? 'open to relocation' : ''}</p>
              </div>
              <Portrait />
            </div>

            <dl className="mt-5 space-y-3">
              {GLANCE.map((g) => (
                <div key={g.k} className="grid grid-cols-[84px_1fr] gap-3 text-sm">
                  <dt className="label pt-0.5">{g.k}</dt>
                  <dd className="text-ink">{g.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 pt-5 border-t border-border">
              <p className="label mb-2">Core stack</p>
              <div className="flex flex-wrap gap-1.5">
                {TOP_SKILLS.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          </m.aside>

          {/* Live signals — real local time + real GitHub activity. No invented numbers. */}
          <m.div variants={item} className="mt-3 px-1">
            <StatusLine snowActive={snowActive} />
            <div className="mt-1.5">
              <GithubActivity />
            </div>
          </m.div>
        </div>
      </m.div>

      {/* Scroll cue */}
      {!reduce && (
        <m.div
          className="mx-auto w-full max-w-6xl mt-14 flex items-center gap-2 text-ink-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <ArrowDown size={14} className="animate-bounce" />
          <span className="label">Scroll</span>
        </m.div>
      )}
    </section>
  )
}
