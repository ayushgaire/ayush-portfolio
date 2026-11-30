import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { m, useReducedMotion } from 'motion/react'
import Reveal from './motion/Reveal'
import Attribution from './Attribution'
import { PROJECTS } from '../data/content'

function ProjectCard({ project }) {
  const reduce = useReducedMotion()
  const primaryLink = project.links?.[0]

  return (
    <m.article
      id={project.slug}
      className="scroll-mt-24 group"
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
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

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <h3 className="text-base sm:text-lg font-semibold text-ink">{project.name}</h3>
        <Attribution kind={project.attribution} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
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
        {project.caseStudy && (
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4"
          >
            Case study
            <ArrowRight size={13} strokeWidth={2.2} />
          </Link>
        )}
      </div>
    </m.article>
  )
}

export default function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-20 mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24" aria-labelledby="work-heading">
      <header className="mb-10 sm:mb-12">
        <p className="label mb-3">01 · Work</p>
        <h2 id="work-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          Projects
        </h2>
        <p className="mt-4 max-w-2xl text-ink-2 leading-relaxed">
          Individual and team work, attributed clearly.
        </p>
      </header>

      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} delay={Math.min(i * 0.06, 0.18)}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
