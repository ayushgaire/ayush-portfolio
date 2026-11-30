import AskAssistant from './AskAssistant'

// Standalone "Ask about my work" section — a real, grounded assistant
// (Gemini + a deterministic fallback), not a demo widget.
export default function ExploreLab() {
  return (
    <section
      id="ask"
      className="scroll-mt-20 rule mx-auto w-full max-w-3xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="ask-heading"
    >
      <header className="mb-8 text-center">
        <p className="label mb-3">02 · Ask about my work</p>
        <h2 id="ask-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink">
          Have a question?
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-ink-2 leading-relaxed">
          Ask directly — about any project, my skills, or my background. Answers are
          grounded in confirmed information, with links to where you can read more.
        </p>
      </header>

      <AskAssistant />
    </section>
  )
}
