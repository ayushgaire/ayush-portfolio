import AskAssistant from './AskAssistant'

// Standalone "Ask about my work" section — a real, grounded assistant
// (Gemini + a deterministic fallback), not a demo widget.
export default function ExploreLab() {
  return (
    <section
      id="ask"
      className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 py-16 sm:py-20"
      aria-labelledby="ask-heading"
    >
      <header className="mb-6 border-b-2 border-ink pb-2.5">
        <h2 id="ask-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Ask about my work
        </h2>
      </header>
      <div className="max-w-3xl">
        <p className="mb-6 max-w-xl text-ink-2 leading-relaxed">
          Ask directly — about any project, my skills, or my background. Answers are
          grounded in confirmed information, with links to where you can read more.
        </p>

        <AskAssistant />
      </div>
    </section>
  )
}
