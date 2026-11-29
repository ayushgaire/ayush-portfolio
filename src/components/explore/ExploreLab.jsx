import { useState } from 'react'
import ExploreMap from './ExploreMap'
import AskAssistant from './AskAssistant'

const EMPTY = { cells: [], rows: [], facts: [], answered: false }

// Holds the state shared between the heat map and the assistant: when the
// assistant answers, it hands up the cells/rows/facts to highlight; the map
// renders them and can be cleared independently.
export default function ExploreLab() {
  const [highlight, setHighlight] = useState(EMPTY)
  const clear = () => setHighlight(EMPTY)

  return (
    <section
      id="explore"
      className="scroll-mt-20 rule mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="explore-heading"
    >
      <header className="mb-10">
        <p className="label mb-3">02 · Explore my work</p>
        <h2
          id="explore-heading"
          className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink"
        >
          Explore my work
        </h2>
        <p className="mt-4 max-w-2xl text-ink-2 leading-relaxed">
          A map of documented work across five capabilities. Open any filled
          square to see what I or the team did. Or ask a question below — the
          answer cites its evidence and lights up the matching squares.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <ExploreMap highlight={highlight} onClear={clear} />
        </div>
        <div className="lg:border-l lg:border-border lg:pl-14">
          <AskAssistant onAnswer={setHighlight} onReset={clear} />
        </div>
      </div>
    </section>
  )
}
