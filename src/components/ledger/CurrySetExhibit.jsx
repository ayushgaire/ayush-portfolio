import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CURRY_CHOICES, LUNCH_SETS, MODIFIERS } from '../../data/namasteKalikaMenu'

// A real build-your-lunch-set calculator using Bhawana's actual numbered
// curry choices and prices -- not a mockup of their internal QR tool.
export default function CurrySetExhibit() {
  const [setKey, setSetKey] = useState('a')
  const [curryN, setCurryN] = useState(LUNCH_SETS.a.curryRange[0])
  const [mods, setMods] = useState([])

  const set = LUNCH_SETS[setKey]
  const choices = CURRY_CHOICES.filter((c) => c.n >= set.curryRange[0] && c.n <= set.curryRange[1])
  const curry = choices.find((c) => c.n === curryN) ?? choices[0]
  const total = set.price + mods.reduce((sum, key) => sum + MODIFIERS.find((m) => m.key === key).price, 0)

  function selectSet(key) {
    setSetKey(key)
    setCurryN(LUNCH_SETS[key].curryRange[0])
  }

  function toggleMod(key) {
    setMods((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
  }

  return (
    <div className="print:hidden mt-4 max-w-[70ch] border border-border rounded-md p-4">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
        From the live site — build a lunch set
      </p>

      <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Set">
        {Object.entries(LUNCH_SETS).map(([key, s]) => (
          <button
            key={key}
            type="button"
            aria-pressed={setKey === key}
            onClick={() => selectSet(key)}
            className={`rounded-md px-3 py-1.5 font-mono text-[0.78rem] font-medium transition-colors duration-200 ${
              setKey === key ? 'bg-ink text-white' : 'bg-border text-ink-3 hover:text-ink'
            }`}
          >
            {s.label} · ¥{s.price}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Curry">
        {choices.map((c) => (
          <button
            key={c.n}
            type="button"
            aria-pressed={curryN === c.n}
            onClick={() => setCurryN(c.n)}
            className={`rounded-md px-2.5 py-1 text-[0.82rem] transition-colors duration-200 ${
              curryN === c.n ? 'bg-ink text-white' : 'bg-border text-ink-3 hover:text-ink'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-1.5">
        {MODIFIERS.map((m) => (
          <label key={m.key} className="flex items-center gap-2 text-[0.84rem] text-ink">
            <input
              type="checkbox"
              checked={mods.includes(m.key)}
              onChange={() => toggleMod(m.key)}
              className="h-3.5 w-3.5 accent-accent"
            />
            {m.label} (+¥{m.price})
          </label>
        ))}
      </div>

      <p className="mt-3 text-[0.92rem] text-ink">
        {set.label} · {curry.name}
        {curry.note ? ` (${curry.note})` : ''} — <span className="font-bold">¥{total}</span>
      </p>

      <a
        href="https://www.namastekalika.com/kanoya/menu/"
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex items-center gap-0.5 text-[0.84rem] font-medium text-accent hover:underline underline-offset-4"
      >
        See the full menu on the live site
        <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
      </a>
    </div>
  )
}
