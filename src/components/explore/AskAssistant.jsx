import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Sparkles, RotateCcw, CornerDownLeft } from 'lucide-react'

const STARTERS = [
  'Who is Ayush Gaire?',
  'What did Ayush build for Namaste Kalika?',
  'What internships is he looking for?',
]
const MORE = [
  'What is Codyza and how large is it?',
  'What technologies does Ayush use?',
  'What did he contribute to FORESIGHT?',
  'How does the QR daily-curry system work?',
  'What did he contribute to NepalDisaster.com?',
  'What languages does he speak?',
  'Does he have Docker and database experience?',
  'How can I contact him?',
]

const MAX_LEN = 500

function scrollToSection(section) {
  const el = document.querySelector(section)
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export default function AskAssistant({ onAnswer, onReset }) {
  const [thread, setThread] = useState([]) // {role, content, links?, error?}
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const [remaining, setRemaining] = useState(null) // questions left today
  const [limit, setLimit] = useState(null)
  const lastQuestionRef = useRef('')

  const outOfQuestions = remaining === 0

  // Load the remaining-question count on mount (persists per visitor via cookie).
  useEffect(() => {
    let alive = true
    fetch('/api/ask', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return
        if (typeof d.remaining === 'number') setRemaining(d.remaining)
        if (typeof d.limit === 'number') setLimit(d.limit)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  async function ask(question) {
    const q = question.trim()
    if (!q || loading || outOfQuestions) return
    lastQuestionRef.current = q
    setInput('')

    const history = thread
      .filter((t) => !t.error)
      .map((t) => ({ role: t.role, content: t.content }))
    const nextThread = [...thread.filter((t) => !t.error), { role: 'user', content: q }]
    setThread(nextThread)
    setLoading(true)

    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 20000)
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: [...history, { role: 'user', content: q }] }),
        signal: controller.signal,
      })
      clearTimeout(timer)
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Request failed')

      setThread([...nextThread, { role: 'assistant', content: data.answer, links: data.links || [] }])
      if (typeof data.remaining === 'number') setRemaining(data.remaining)
      if (typeof data.limit === 'number') setLimit(data.limit)
      onAnswer?.({
        cells: data.highlight?.cells || [],
        rows: data.highlight?.rows || [],
        facts: data.facts || [],
        answered: true,
      })
    } catch (err) {
      const msg =
        err.name === 'AbortError'
          ? 'That took too long. Please try again.'
          : 'The assistant is unavailable right now — the rest of the page still works. Try again in a moment.'
      setThread([...nextThread, { role: 'assistant', content: msg, error: true }])
      onAnswer?.({ cells: [], rows: [], facts: [], answered: true })
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setThread([])
    setInput('')
    onReset?.()
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex items-center gap-1.5 label">
          <Sparkles size={13} strokeWidth={2.2} /> AI assistant
        </span>
        {remaining !== null && limit !== null && (
          <span className="ml-auto text-xs text-ink-3" aria-live="polite">
            {remaining} of {limit} questions remaining
          </span>
        )}
      </div>

      {/* Conversation */}
      {thread.length > 0 && (
        <div className="mb-5 space-y-4" aria-live="polite">
          {thread.map((t, i) =>
            t.role === 'user' ? (
              <p key={i} className="text-sm font-semibold text-ink">{t.content}</p>
            ) : (
              <div key={i} className={t.error ? 'text-sm text-ink-2' : ''} role={t.error ? 'alert' : undefined}>
                <p className="text-base text-ink leading-relaxed">{t.content}</p>
                {t.links?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-3">
                    {t.links.map((l) => {
                      const internal = l.href?.startsWith('#')
                      return internal ? (
                        <button
                          key={l.href}
                          type="button"
                          onClick={() => scrollToSection(l.href)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline underline-offset-4"
                        >
                          {l.label}
                          <ArrowUpRight size={13} strokeWidth={2.2} />
                        </button>
                      ) : (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline underline-offset-4"
                        >
                          {l.label}
                          <ArrowUpRight size={13} strokeWidth={2.2} />
                        </a>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          )}
          {loading && (
            <p className="text-sm text-ink-3 animate-pulse">Thinking…</p>
          )}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); ask(input) }}
        className="flex items-stretch gap-2"
      >
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            maxLength={MAX_LEN}
            disabled={outOfQuestions}
            onChange={(e) => setInput(e.target.value)}
            placeholder={outOfQuestions ? 'Daily question limit reached' : 'Ask about my work…'}
            aria-label="Ask a question about Ayush's work"
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 pr-10 text-base text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
          />
          <CornerDownLeft
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-4"
            aria-hidden="true"
          />
        </div>
        <button type="submit" className="btn-primary" disabled={loading || !input.trim() || outOfQuestions}>
          {loading ? 'Asking…' : 'Ask'}
        </button>
      </form>

      {outOfQuestions && (
        <p className="mt-3 text-sm text-ink-2" role="status">
          You&apos;ve reached your daily question limit. Feel free to explore my
          portfolio or contact me directly.
        </p>
      )}

      {/* Starters + reset */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {STARTERS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            disabled={loading || outOfQuestions}
            className="rounded-full border border-border px-3 py-1.5 text-sm text-ink-2 hover:border-ink hover:text-ink transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowMore((s) => !s)}
          className="rounded-full px-3 py-1.5 text-sm font-medium text-ink hover:underline underline-offset-4"
          aria-expanded={showMore}
        >
          {showMore ? 'Fewer questions' : 'More questions'}
        </button>
        {thread.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="ml-auto inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink"
          >
            <RotateCcw size={13} strokeWidth={2.2} /> Reset
          </button>
        )}
      </div>

      {showMore && (
        <div className="mt-3 flex flex-wrap gap-2">
          {MORE.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              disabled={loading || outOfQuestions}
              className="rounded-full border border-border px-3 py-1.5 text-sm text-ink-2 hover:border-ink hover:text-ink transition-colors disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
