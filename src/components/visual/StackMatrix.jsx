import { Link } from 'react-router-dom'
import { PROJECTS, SKILLS } from '../../data/content'

// Stack × project: which tools each project actually uses, instead of a
// wall of skill tags. A filled dot is a project Ayush built himself or led;
// an open dot is a team project's stack, where his part was narrower.
// Column labels break at the <wbr> on narrow phones, so all four columns fit
// without sideways scrolling (a scrolled-off column looked like "not used").
// Lives on the About page — the home page only links to it (see PlacesStrip
// / Hero), since the full tool × project grid is a "read more" level of
// detail rather than something every home-page visitor needs to scroll past.
const SHORT = {
  nepaldisaster: <>Nepal<wbr />Disaster</>,
  'namaste-kalika': 'Namaste Kalika',
  nepalbuddy: <>Nepal<wbr />Buddy</>,
  foresight: 'FORESIGHT',
}

const NORMALIZE = {
  'HTML/CSS': 'HTML & CSS',
  'Google Gemini API': 'Gemini API',
}

const STACKED_PROJECTS = PROJECTS.filter((p) => p.techNamed?.length)

// Tools ranked by how many real projects use them — shared by the full
// matrix below and the one-line home-page teaser in StackTeaser.jsx.
function rankTools() {
  const counts = new Map()
  STACKED_PROJECTS.forEach((p) =>
    p.techNamed.forEach((t) => {
      const k = NORMALIZE[t] || t
      counts.set(k, (counts.get(k) || 0) + 1)
    })
  )
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)
}

export function topTools(n = 4) {
  return rankTools().slice(0, n)
}

export default function StackMatrix() {
  const projects = STACKED_PROJECTS
  const ownsIt = (p) => p.attribution === 'individual' || p.ledger?.ownership?.kind === 'commits'
  const tools = rankTools()
  const has = (p, tool) => p.techNamed.some((t) => (NORMALIZE[t] || t) === tool)

  const shown = new Set(tools)
  const also = SKILLS.flatMap((g) => g.items).filter((t) => !shown.has(t) && t !== 'HTML' && t !== 'CSS')

  return (
    <>
      <p className="mt-4 font-mono text-[0.8rem] text-ink-3">{tools.length} tools across {projects.length} projects</p>

      <div className="mt-3">
        <table className="w-full table-fixed border-collapse text-[0.84rem] sm:text-[0.88rem]">
          <caption className="sr-only">Which tools each project uses</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-[32%] sm:w-auto py-2 pr-2 sm:pr-4 text-left font-mono text-[0.7rem] font-normal uppercase tracking-[0.06em] text-ink-3">Tool</th>
              {projects.map((p) => (
                <th key={p.slug} scope="col" className="sm:w-[17%] py-2 px-0.5 text-center align-bottom font-mono text-[0.6rem] sm:text-[0.7rem] leading-tight font-normal uppercase tracking-normal sm:tracking-[0.06em] text-ink-3">
                  <Link to={`/projects/${p.slug}`} className="hover:text-accent">{SHORT[p.slug] || p.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((tool) => (
              <tr key={tool} className="border-b border-border-light hover:bg-surface-2">
                <th scope="row" className="py-1.5 pr-2 sm:pr-4 text-left font-medium text-ink">{tool}</th>
                {projects.map((p) => (
                  <td key={p.slug} className="py-1.5 text-center">
                    {has(p, tool) ? (
                      <span
                        className={`inline-block h-[10px] w-[10px] rounded-full ${ownsIt(p) ? 'bg-accent' : 'border-[1.5px] border-ink-3'}`}
                        role="img"
                        aria-label={ownsIt(p) ? 'Used, built by Ayush' : 'Used by the team'}
                      />
                    ) : (
                      <span className="sr-only">Not used</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.78rem] text-ink-3">
        <span className="inline-flex items-center gap-1.5"><span className="h-[10px] w-[10px] rounded-full bg-accent" />I built or led it</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-[10px] w-[10px] rounded-full border-[1.5px] border-ink-3" />Team project&apos;s stack</span>
      </p>

      {also.length > 0 && (
        <p className="mt-3 max-w-[80ch] text-[0.86rem] leading-relaxed text-ink-2">
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-ink-3 mr-2">Also</span>
          {also.join(' · ')}
        </p>
      )}
    </>
  )
}
