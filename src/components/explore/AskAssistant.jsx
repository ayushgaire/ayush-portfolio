import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Sparkles, RotateCcw, ArrowUp } from 'lucide-react'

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

// Answers link to a section by id. Most sections now live on their own
// pages, so when the id isn't on the current page, go to the page instead
// of doing nothing.
const SECTION_ROUTES = {
  '#about': '/about',
  '#recognition': '/about',
  '#experience': '/experience',
  '#work': '/projects',
  '#nepaldisaster': '/projects/nepaldisaster',
  '#namaste-kalika': '/projects/namaste-kalika',
  '#foresight': '/projects/foresight',
  '#nepalbuddy': '/projects',
  '#contact': '/contact',
}

function scrollToSection(section, navigate) {
  const el = document.querySelector(section)
  if (!el) {
    const to = SECTION_ROUTES[section]
    if (to && navigate) navigate(to)
    return
  }
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

function Bubble({ role, children, error }) {
  const reduce = useReducedMotion()
  const isUser = role === 'user'
  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] rounded-md px-4 py-2.5 text-sm sm:text-base leading-relaxed ${
          isUser
            ? 'bg-ink text-white'
            : error
              ? 'bg-bg-deep text-ink-2'
              : 'bg-surface border border-border text-ink'
        }`}
        role={error ? 'alert' : undefined}
      >
        {children}
      </div>
    </m.div>
  )
}

export default function AskAssistant() {
  const navigate = useNavigate()
  const [thread, setThread] = useState([]) // {role, content, links?, error?}
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const [remaining, setRemaining] = useState(null)
  const [limit, setLimit] = useState(null)
  const endRef = useRef(null)

  const outOfQuestions = remaining === 0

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

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' })
  }, [thread, loading])

  async function ask(question) {
    const q = question.trim()
    if (!q || loading || outOfQuestions) return
    setInput('')

    const history = thread.filter((t) => !t.error).map((t) => ({ role: t.role, content: t.content }))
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
    } catch (err) {
      const msg =
        err.name === 'AbortError'
          ? 'That took too long. Please try again.'
          : 'The assistant is unavailable right now — the rest of the page still works. Try again in a moment.'
      setThread([...nextThread, { role: 'assistant', content: msg, error: true }])
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setThread([])
    setInput('')
  }

  return (
    <div className="rounded-md border border-border bg-surface overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-border">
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
      <div className="px-5 sm:px-6 py-5 min-h-[88px] max-h-[440px] overflow-y-auto">
        {thread.length === 0 ? (
          <p className="text-sm text-ink-3">
            Ask anything about my background, projects, skills, or experience — grounded in confirmed information only.
          </p>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {thread.map((t, i) => (
                <div key={i}>
                  <Bubble role={t.role} error={t.error}>
                    {t.content}
                  </Bubble>
                  {t.links?.length > 0 && (
                    <div className="mt-1.5 ml-1 flex flex-wrap gap-3">
                      {t.links.map((l) =>
                        l.href?.startsWith('#') ? (
                          <button
                            key={l.href}
                            type="button"
                            onClick={() => scrollToSection(l.href, navigate)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline underline-offset-4"
                          >
                            {l.label} <ArrowUpRight size={11} strokeWidth={2.2} />
                          </button>
                        ) : (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:underline underline-offset-4"
                          >
                            {l.label} <ArrowUpRight size={11} strokeWidth={2.2} />
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}
            </AnimatePresence>
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-md border border-border bg-surface px-4 py-2.5">
                  <span className="inline-flex gap-1" aria-label="Thinking">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-3 animate-bounce [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-3 animate-bounce [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-3 animate-bounce" />
                  </span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-5 sm:px-6 pb-5">
        <form onSubmit={(e) => { e.preventDefault(); ask(input) }} className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            maxLength={MAX_LEN}
            disabled={outOfQuestions}
            onChange={(e) => setInput(e.target.value)}
            placeholder={outOfQuestions ? 'Daily question limit reached' : 'Ask about my work…'}
            aria-label="Ask a question about Ayush's work"
            className="flex-1 rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm sm:text-base text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            aria-label="Ask"
            disabled={loading || !input.trim() || outOfQuestions}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-ink text-white hover:bg-accent disabled:opacity-40 disabled:hover:bg-ink transition-colors"
          >
            <ArrowUp size={16} strokeWidth={2.4} />
          </button>
        </form>

        {outOfQuestions && (
          <p className="mt-3 text-sm text-ink-2" role="status">
            You&apos;ve reached your daily question limit. Feel free to explore my portfolio or contact me directly.
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {STARTERS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              disabled={loading || outOfQuestions}
              className="rounded border border-border px-2.5 py-1 font-mono text-[0.75rem] sm:text-[0.8rem] text-ink-2 hover:border-ink hover:text-ink transition-colors disabled:opacity-50"
            >
              {q}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowMore((s) => !s)}
            className="px-2 py-1 font-mono text-[0.75rem] sm:text-[0.8rem] font-medium text-accent hover:underline underline-offset-4"
            aria-expanded={showMore}
          >
            {showMore ? 'Fewer' : 'More'}
          </button>
          {thread.length > 0 && (
            <button
              type="button"
              onClick={reset}
              className="ml-auto inline-flex items-center gap-1.5 text-xs sm:text-sm text-ink-2 hover:text-ink"
            >
              <RotateCcw size={12} strokeWidth={2.2} /> Reset
            </button>
          )}
        </div>

        {showMore && (
          <div className="mt-2 flex flex-wrap gap-2">
            {MORE.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => ask(q)}
                disabled={loading || outOfQuestions}
                className="rounded border border-border px-2.5 py-1 font-mono text-[0.75rem] sm:text-[0.8rem] text-ink-2 hover:border-ink hover:text-ink transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
