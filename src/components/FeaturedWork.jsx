import { ArrowUpRight, QrCode } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import Reveal from './motion/Reveal'
import { PROJECTS } from '../data/content'

function Attribution({ kind }) {
  const individual = kind === 'individual'
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-2"
      title={individual ? 'Work Ayush did personally' : 'Built as part of a team'}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${individual ? 'bg-ink' : 'bg-ink-4'}`} aria-hidden="true" />
      {individual ? 'Individual' : 'Team'}
    </span>
  )
}

function CurryFlow({ who, steps }) {
  return (
    <div className="rounded-xl border border-border bg-surface-2 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <QrCode size={15} strokeWidth={2.1} />
        {who}
      </p>
      <ol className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-sm text-ink-2">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-border text-[0.68rem] font-mono text-ink">
              {i + 1}
            </span>
            <span className="text-ink">{s}</span>
            {i < steps.length - 1 && <span className="hidden sm:inline text-ink-4" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const reduce = useReducedMotion()
  const num = `0${index + 1}`.slice(-2)
  const primaryLink = project.links?.[0]

  return (
    <m.article
      id={project.slug}
      className="scroll-mt-24 group rounded-2xl border border-border bg-surface/40 p-6 sm:p-8 md:p-9 transition-colors hover:border-ink/35"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      <div className="grid gap-8 md:grid-cols-[260px_1fr] md:gap-10">
        {/* Thumbnail */}
        <div>
          {project.image ? (
            <a
              href={primaryLink?.href || project.live || '#'}
              target="_blank"
              rel="noreferrer noopener"
              className="block overflow-hidden rounded-xl border border-border"
              aria-label={`Open ${project.name}`}
            >
              <img
                src={project.image}
                alt={`${project.name} — screenshot`}
                loading="lazy"
                width="640"
                height="480"
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </a>
          ) : (
            <div className="w-full aspect-[4/3] rounded-xl border border-border bg-bg-deep grid place-items-center">
              <span className="label">{project.name}</span>
            </div>
          )}
        </div>

        {/* Content — one flowing story, not a stack of labeled fields */}
        <div>
          <span className="font-mono text-xs text-ink-4">Chapter {num} · {project.tagline}</span>

          <h3 className="mt-3 font-serif text-xl sm:text-2xl text-ink leading-snug max-w-xl">
            {project.hook}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <span className="text-sm font-semibold text-ink">{project.name}</span>
            <Attribution kind={project.attribution} />
          </div>

          <p className="mt-4 text-base text-ink-2 leading-relaxed">{project.story}</p>

          {project.curryFlow && (
            <div className="mt-4">
              <CurryFlow who={project.curryWho} steps={project.curryFlow} />
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
            {project.techNamed?.length ? (
              <div className="flex flex-wrap gap-1.5">
                {project.techNamed.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            ) : project.stackNote ? (
              <p className="text-sm italic text-ink-3">{project.stackNote}</p>
            ) : (
              <span />
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm">
              {project.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4"
                >
                  {l.label}
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </m.article>
  )
}

export default function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-20 mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24" aria-labelledby="work-heading">
      <header className="mb-10 sm:mb-12">
        <p className="label mb-3">01 · Chapters</p>
        <h2 id="work-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          Projects
        </h2>
        <p className="mt-4 max-w-2xl text-ink-2 leading-relaxed">
          Four chapters, individual and team work attributed clearly.
        </p>
      </header>

      <div className="space-y-6 sm:space-y-7">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} delay={Math.min(i * 0.06, 0.18)}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
