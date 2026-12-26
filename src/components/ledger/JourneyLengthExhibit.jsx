import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { JOURNEY_BUCKETS } from '../../data/nepalbuddyJourneys'

// A small, real preview of NepalBuddy's own live filter, not a mockup --
// same three length buckets, same journey names, pulled from the live
// site. Print gets the static details above this instead.
export default function JourneyLengthExhibit() {
  const [bucketKey, setBucketKey] = useState(JOURNEY_BUCKETS[0].key)
  const bucket = JOURNEY_BUCKETS.find((b) => b.key === bucketKey)

  return (
    <div className="print:hidden mt-4 max-w-[70ch] border border-border rounded-md p-4">
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink-3">
        From the live site — how long do you have?
      </p>
      <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Trip length">
        {JOURNEY_BUCKETS.map((b) => (
          <button
            key={b.key}
            type="button"
            aria-pressed={bucketKey === b.key}
            onClick={() => setBucketKey(b.key)}
            className={`rounded-md px-3 py-1.5 font-mono text-[0.78rem] font-medium transition-colors duration-200 ${
              bucketKey === b.key ? 'bg-ink text-white' : 'bg-border text-ink-3 hover:text-ink'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {bucket.journeys.map((j) => (
          <li key={j.name} className="flex items-baseline justify-between gap-3 text-[0.9rem]">
            <span className="text-ink">{j.name}</span>
            <span className="shrink-0 font-mono text-[0.78rem] text-ink-3">{j.days}</span>
          </li>
        ))}
      </ul>
      <a
        href="https://nepalbuddy.com"
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex items-center gap-0.5 text-[0.84rem] font-medium text-accent hover:underline underline-offset-4"
      >
        See every journey on the live site
        <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
      </a>
    </div>
  )
}
