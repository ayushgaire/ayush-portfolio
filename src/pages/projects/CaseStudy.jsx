import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../../data/content'
import { CASE_STUDIES } from './caseStudyData'
import OwnershipBar from '../../components/ledger/OwnershipBar'

/**
 * Case-study page, set like one expanded ledger entry: what it is, my part
 * with its ownership bar, proof, then each section as a labeled row.
 * Driven by caseStudyData.js so all facts live in one place.
 */
export default function CaseStudy() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)
  const detail = CASE_STUDIES[slug]

  useEffect(() => {
    if (!project || !detail) return
    document.title = `${project.name} — ${project.tagline.split('·')[0].trim()} | Ayush Gaire`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', detail.metaDescription || project.shortDescription)
  }, [project, detail, slug])

  if (!project || !detail) return <Navigate to="/projects" replace />

  const withStudy = PROJECTS.filter((p) => p.caseStudy && CASE_STUDIES[p.slug])
  const i = withStudy.findIndex((p) => p.slug === slug)
  const next = withStudy[(i + 1) % withStudy.length]
  const l = project.ledger

  const links = [
    project.live && { label: 'Live site', href: project.live },
    l?.proof && l.proof.href !== project.live && l.proof,
    project.github && { label: 'Code', href: project.github },
    project.devpost && project.devpost !== l?.proof?.href && { label: 'Devpost', href: project.devpost },
  ].filter(Boolean)

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20">
      <Link to="/projects" className="font-mono text-[0.8rem] text-ink-3 hover:text-ink transition-colors">
        ← All work
      </Link>

      <header className="mt-6">
        <p className="font-mono text-[0.8rem] text-ink-3">{project.tagline}</p>
        <h1 className="mt-2 border-b-2 border-ink pb-3 font-bold tracking-[-0.01em] text-ink leading-[1.1]" style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}>
          {project.name}
        </h1>
        <p className="mt-5 max-w-[62ch] text-[1.05rem] leading-[1.6] text-ink-2">
          {detail.overview || project.shortDescription}
        </p>
      </header>

      {/* The ledger line for this project */}
      <section className="mt-8 grid gap-4 border-y border-border py-5 md:grid-cols-[1.4fr_2.2fr_1fr] md:gap-5" aria-label="Summary">
        <div>
          <p className="label mb-1">Role</p>
          <p className="text-ink font-medium">{project.role}</p>
          {detail.timeframe && <p className="mt-1 text-[0.86rem] text-ink-3">{detail.timeframe}</p>}
        </div>
        <div>
          <p className="label mb-1">What I did</p>
          <p className="text-[0.98rem] leading-[1.5] text-ink">{l?.did || project.shortDescription}</p>
          {l?.ownership && <OwnershipBar ownership={l.ownership} />}
        </div>
        <div className="md:text-right">
          <p className="label mb-1">Proof</p>
          <ul className="space-y-1 text-[0.9rem]">
            {links.map((x) => (
              <li key={x.href}>
                <a href={x.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
                  {x.label} <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {project.techNamed?.length > 0 && (
        <p className="mt-4 font-mono text-[0.8rem] text-ink-3">{project.techNamed.join(' · ')}</p>
      )}

      {project.image && (
        <figure className="mt-8">
          <img
            src={project.image}
            alt={`${project.name} home page`}
            loading="lazy"
            width="1200"
            height="900"
            className="w-full aspect-[4/3] object-cover object-top rounded-md border border-border"
          />
        </figure>
      )}

      {/* Sections as labeled rows */}
      <article className="mt-10 border-t-2 border-ink">
        {detail.sections.map((s) => (
          <section key={s.title} className="grid gap-2 border-b border-border py-5 md:grid-cols-[1.4fr_3.2fr] md:gap-5">
            <h2 className="font-mono text-[0.78rem] uppercase tracking-[0.06em] text-ink-3 pt-1">{s.title}</h2>
            {Array.isArray(s.body) ? (
              <ul className="space-y-1.5 text-[0.98rem] leading-relaxed text-ink">
                {s.body.map((b, k) => (
                  <li key={k} className="grid grid-cols-[14px_1fr]">
                    <span className="text-ink-3" aria-hidden="true">–</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="max-w-[65ch] text-[0.98rem] leading-relaxed text-ink">{s.body}</p>
            )}
          </section>
        ))}
      </article>

      {next && next.slug !== slug && (
        <nav className="mt-12 flex items-center justify-between gap-4" aria-label="More case studies">
          <Link to="/projects" className="text-[0.92rem] text-ink-2 hover:text-ink">
            ← All work
          </Link>
          <Link to={`/projects/${next.slug}`} className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
            Next: {next.name} →
          </Link>
        </nav>
      )}
    </main>
  )
}
