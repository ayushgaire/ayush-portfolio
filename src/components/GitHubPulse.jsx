import { useEffect, useState } from 'react'

const REPO = 'ayushgaire/ayush-portfolio'

function relativeTime(iso) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60_000)
  if (mins < 60) return `${Math.max(mins, 1)}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

// Live read of this repo's own commit history — not a screenshot, proof the
// site is actively built, in the same "proof over claims" spirit as the
// Ledger. Merge commits are filtered out: they're real too, just noise next
// to the handful of substantive commits they bracket.
export default function GitHubPulse() {
  const [commits, setCommits] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://api.github.com/repos/${REPO}/commits?per_page=10`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error')
        return res.json()
      })
      .then((data) => {
        const real = data
          .map((c) => ({
            sha: c.sha.slice(0, 7),
            message: c.commit.message.split('\n')[0],
            date: c.commit.author.date,
          }))
          .filter((c) => !c.message.startsWith('Merge pull request'))
          .slice(0, 3)
        setCommits(real)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setFailed(true)
      })

    return () => controller.abort()
  }, [])

  if (failed || commits?.length === 0) return null

  return (
    <section aria-label="Live commit history" className="border-t-2 border-ink py-5 sm:py-6 print:hidden">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-[0.78rem] text-ink-3">
          <span className="text-ink">$</span> git log --oneline -3
        </p>
        <a
          href={`https://github.com/${REPO}`}
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-[0.7rem] text-ink-3 hover:text-accent whitespace-nowrap"
        >
          github.com/{REPO} ↗
        </a>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {(commits ?? Array.from({ length: 3 })).map((c, i) => (
          <div key={c?.sha ?? i} className="flex items-baseline gap-3 font-mono text-[0.84rem]">
            {c ? (
              <>
                <span className="shrink-0 text-accent">{c.sha}</span>
                <span className="min-w-0 flex-1 truncate text-ink">{c.message}</span>
                <span className="ml-auto shrink-0 whitespace-nowrap text-ink-3">{relativeTime(c.date)}</span>
              </>
            ) : (
              <span className="h-[1em] w-full animate-pulse rounded bg-border-light" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[0.72rem] leading-relaxed text-ink-3">
        This strip itself, pulled live from a public repo — not a screenshot.
      </p>
    </section>
  )
}
