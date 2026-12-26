import { useState } from 'react'
import { PROJECTS } from '../data/content'

const REPO = 'ayushgaire/ayush-portfolio'
const PROJECTS_WITH_LEDGER = PROJECTS.filter((p) => p.ledger)

const COMMANDS = [
  { id: 'latest-commit', label: 'latest commit' },
  { id: 'repo-stats', label: 'repo stats' },
  { id: 'verify-ownership', label: 'verify ownership' },
]

function timeAgo(iso) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000)
  if (mins < 60) return `${Math.max(mins, 1)}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 30) return `${days}d ago`
  return `${Math.round(days / 30)}mo ago`
}

const dateFmt = (iso) => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

// Not a chatbot: no model, no free-text input, nothing to hallucinate.
// Three real questions, each answered by a live GitHub fetch or by the
// already-sourced ownership data that backs the Ledger. Built as the
// deliberately different replacement for the old Gemini-backed assistant —
// that one was removed for overlapping another site's near-identical "ask
// my AI" feature; this one isn't AI at all.
export default function QueryRepo() {
  const [active, setActive] = useState(null)
  const [cache, setCache] = useState({})
  const [loadingId, setLoadingId] = useState(null)
  const [errorId, setErrorId] = useState(null)

  async function run(id) {
    setActive(id)
    setErrorId(null)
    if (cache[id] || id === 'verify-ownership') return

    setLoadingId(id)
    try {
      if (id === 'latest-commit') {
        const res = await fetch(`https://api.github.com/repos/${REPO}/commits?per_page=1`)
        if (!res.ok) throw new Error('GitHub API error')
        const [c] = await res.json()
        setCache((prev) => ({
          ...prev,
          [id]: { sha: c.sha.slice(0, 7), message: c.commit.message.split('\n')[0], date: c.commit.author.date },
        }))
      } else if (id === 'repo-stats') {
        const res = await fetch(`https://api.github.com/repos/${REPO}`)
        if (!res.ok) throw new Error('GitHub API error')
        const r = await res.json()
        setCache((prev) => ({
          ...prev,
          [id]: { createdAt: r.created_at, pushedAt: r.pushed_at, stars: r.stargazers_count, openIssues: r.open_issues_count },
        }))
      }
    } catch {
      setErrorId(id)
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <section
      aria-label="Query the repo"
      className="mx-auto w-full max-w-[1040px] border-t-2 border-ink px-5 py-6 sm:px-8 sm:py-8 print:hidden"
    >
      <p className="font-mono text-[0.78rem] text-ink-3">
        <span className="text-ink">$</span> query the repo
      </p>
      <p className="mt-1.5 max-w-[60ch] text-[0.86rem] leading-relaxed text-ink-3">
        No model, no guessing — every answer below is a live fetch or a sourced fact. Not a chatbot: pick a real question.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Questions">
        {COMMANDS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => run(c.id)}
            aria-pressed={active === c.id}
            className={`rounded-md border px-3 py-1.5 font-mono text-[0.8rem] transition-colors ${
              active === c.id ? 'border-ink bg-ink text-white' : 'border-border text-ink-3 hover:border-ink hover:text-ink'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-4 border-t border-dashed border-border pt-4 font-mono text-[0.84rem]" aria-live="polite">
          <p className="text-ink-3">
            <span className="text-ink">$</span> {active}
          </p>

          {loadingId === active && <p className="mt-2 text-ink-3">…</p>}

          {errorId === active && (
            <p className="mt-2 text-ink-3">
              Couldn&apos;t reach the GitHub API just now — see it directly at{' '}
              <a href={`https://github.com/${REPO}`} target="_blank" rel="noreferrer noopener" className="text-accent hover:underline">
                github.com/{REPO}
              </a>
              .
            </p>
          )}

          {active === 'latest-commit' && cache[active] && (
            <p className="mt-2 text-ink">
              <span className="text-accent">{cache[active].sha}</span> {cache[active].message}{' '}
              <span className="text-ink-3">· {timeAgo(cache[active].date)}</span>
            </p>
          )}

          {active === 'repo-stats' && cache[active] && (
            <ul className="mt-2 space-y-1 text-ink">
              <li>repo created: {dateFmt(cache[active].createdAt)}</li>
              <li>last push: {timeAgo(cache[active].pushedAt)}</li>
              <li>open issues: {cache[active].openIssues}</li>
              <li>stars: {cache[active].stars}</li>
            </ul>
          )}

          {active === 'verify-ownership' && (
            <ul className="mt-2 space-y-2 text-ink">
              {PROJECTS_WITH_LEDGER.map((p) => (
                <li key={p.slug}>
                  <span className="font-bold">{p.name}</span> — {p.ledger.ownership.label}
                  {p.ledger.ownership.source && (
                    <>
                      {' '}
                      <a
                        href={p.ledger.ownership.source}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-accent hover:underline"
                      >
                        contributor graph ↗
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
