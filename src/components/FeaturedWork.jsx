import { ArrowUpRight, QrCode } from 'lucide-react'
import { PROJECTS } from '../data/content'

function Attribution({ kind }) {
  const individual = kind === 'individual'
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-2"
      title={individual ? 'Work Ayush did personally' : 'Team work — individual ownership not documented'}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${individual ? 'bg-ink' : 'bg-ink-4'}`}
        aria-hidden="true"
      />
      {individual ? 'Individual work' : 'Team work'}
    </span>
  )
}

function QA({ label, children }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
      <p className="label pt-0.5">{label}</p>
      <div className="text-ink-2 leading-relaxed">{children}</div>
    </div>
  )
}

function CurryFlow({ who, steps }) {
  return (
    <div className="rounded-lg border border-border bg-surface-2 p-4 sm:p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <QrCode size={16} strokeWidth={2.1} />
        Daily curry — {who}
      </p>
      <ol className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-sm text-ink-2">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-border text-[0.7rem] font-mono text-ink">
              {i + 1}
            </span>
            <span className="text-ink">{s}</span>
            {i < steps.length - 1 && (
              <span className="hidden sm:inline text-ink-4" aria-hidden="true">→</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function ProjectBlock({ project, index }) {
  const num = `0${index + 1}`.slice(-2)
  return (
    <article
      id={project.slug}
      className="scroll-mt-24 grid gap-8 md:grid-cols-[300px_1fr] md:gap-12"
    >
      {/* Thumbnail */}
      <div>
        {project.image ? (
          <a
            href={project.links?.[0]?.href || project.live || '#'}
            target="_blank"
            rel="noreferrer noopener"
            className="block group"
            aria-label={`Open ${project.name}`}
          >
            <img
              src={project.image}
              alt={`${project.name} — screenshot`}
              loading="lazy"
              width="640"
              height="480"
              className="w-full aspect-[4/3] object-cover rounded-lg border border-border group-hover:border-ink transition-colors"
            />
          </a>
        ) : (
          <div className="w-full aspect-[4/3] rounded-lg border border-border bg-bg-deep grid place-items-center">
            <span className="label">{project.name}</span>
          </div>
        )}
      </div>

      {/* Content — the five questions, answered in order */}
      <div>
        <p className="label mb-2">{num} · {project.tagline}</p>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
            {project.name}
          </h3>
          <Attribution kind={project.attribution} />
        </div>

        <div className="mt-5 space-y-4 text-base">
          <QA label="What it does">{project.does}</QA>
          <QA label="My role">{project.roleShort}</QA>
          <QA label={project.attribution === 'individual' ? 'What I did' : 'What the team did'}>
            {project.contribution}
          </QA>

          {/* Namaste Kalika — daily curry flow + admin, kept separate */}
          {project.curryFlow && (
            <QA label="Daily curry flow">
              <CurryFlow who={project.curryWho} steps={project.curryFlow} />
              {project.adminNote && (
                <p className="mt-3 text-sm text-ink-2 leading-relaxed">
                  {project.adminNote}
                </p>
              )}
            </QA>
          )}

          <QA label="Technologies">
            {project.techNamed?.length ? (
              <div className="flex flex-wrap gap-1.5">
                {project.techNamed.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-ink-3">{project.stackNote}</p>
            )}
          </QA>

          <QA label="Read more">
            <div className="flex flex-wrap items-center gap-4">
              {project.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline underline-offset-4"
                >
                  {l.label}
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </a>
              ))}
            </div>
          </QA>
        </div>
      </div>
    </article>
  )
}

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="scroll-mt-20 mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="work-heading"
    >
      <header className="mb-12 sm:mb-14">
        <p className="label mb-3">01 · Featured work</p>
        <h2
          id="work-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
        >
          Projects
        </h2>
        <p className="mt-4 max-w-2xl text-ink-2 leading-relaxed">
          Four projects, with individual and team work attributed clearly. Each
          has a stable link so the map and the assistant below can jump straight to it.
        </p>
      </header>

      <div className="space-y-16 sm:space-y-20">
        {PROJECTS.map((p, i) => (
          <ProjectBlock key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
