import { useEffect, useRef, useState } from 'react'

// A real model (Google Gemini), grounded only in this site's own real content
// (see src/server/groundingContext.js) — free text in, no suggested-question
// pills, visibly labeled as AI-generated. Sits next to Query the repo (no
// model, deterministic buttons) rather than replacing it: the two are
// intentionally different tools, not two skins on the same idea.
export default function AskAnything() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [remaining, setRemaining] = useState(null)
  const [limit, setLimit] = useState(null)
  const threadEndRef = useRef(null)
  const submittingRef = useRef(false)

  useEffect(() => {
    fetch('/api/ask')
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.remaining === 'number') setRemaining(data.remaining)
        if (typeof data.limit === 'number') setLimit(data.limit)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, loading])

  async function submit(e) {
    e.preventDefault()
    const question = input.trim()
    if (!question || loading || submittingRef.current) return
    submittingRef.current = true

    setInput('')
    setError(null)
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    setLoading(true)

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Request failed')
      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }])
      if (typeof data.remaining === 'number') setRemaining(data.remaining)
      if (typeof data.limit === 'number') setLimit(data.limit)
    } catch (err) {
      console.error(err)
      setError(
        err.message && err.message !== 'Request failed'
          ? err.message
          : "Couldn't reach the assistant just now — try again in a moment."
      )
    } finally {
      setLoading(false)
      submittingRef.current = false
    }
  }

  const atLimit = remaining === 0

  return (
    <section
      aria-label="Ask AI about Ayush"
      className="mx-auto w-full max-w-[1040px] border-t-2 border-ink px-5 py-6 sm:px-8 sm:py-8 print:hidden"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-[0.78rem] text-ink-3">
          <span className="text-ink">$</span> ask AI about Ayush
        </p>
        {typeof remaining === 'number' && typeof limit === 'number' && (
          <p className="font-mono text-[0.7rem] text-ink-3">
            {remaining}/{limit} questions left today
          </p>
        )}
      </div>
      <p className="mt-1.5 max-w-[60ch] text-[0.86rem] leading-relaxed text-ink-3">
        Real AI, grounded in everything on this site. Ask it anything about his work.
      </p>

      {messages.length > 0 && (
        <div
          className="mt-4 flex max-h-[420px] flex-col gap-3 overflow-y-auto border-t border-dashed border-border pt-4"
          aria-live="polite"
        >
          {messages.map((m, i) => (
            <p key={i} className="font-mono text-[0.84rem] leading-relaxed">
              <span className={m.role === 'user' ? 'text-ink' : 'text-accent'}>
                {m.role === 'user' ? '>' : '*'}
              </span>{' '}
              <span className={m.role === 'user' ? 'text-ink-3' : 'text-ink'}>{m.content}</span>
            </p>
          ))}
          {loading && (
            <p className="font-mono text-[0.84rem] text-ink-3">
              <span aria-hidden="true">…</span>
              <span className="sr-only">Loading response…</span>
            </p>
          )}
          <div ref={threadEndRef} />
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 font-mono text-[0.8rem] text-ink-3">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading || atLimit}
          placeholder={atLimit ? 'Daily limit reached' : 'e.g. what did he actually build on NepalBuddy?'}
          maxLength={500}
          aria-label="Ask a question about Ayush's work"
          className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-1.5 font-mono text-[0.84rem] text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || atLimit || !input.trim()}
          className="shrink-0 rounded-md border border-ink bg-ink px-3 py-1.5 font-mono text-[0.8rem] text-white transition-opacity disabled:opacity-40"
        >
          ask
        </button>
      </form>
    </section>
  )
}
