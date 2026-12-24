// Section header in the ledger style: bold title on a 2px ink rule,
// with an optional mono note on the right (a count, a date).
export default function SectionHead({ id, title, note, as: Tag = 'h2' }) {
  return (
    <header className="mb-2 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-2.5">
      <Tag id={id} className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
        {title}
      </Tag>
      {note && <span className="font-mono text-[0.8rem] text-ink-3 text-right">{note}</span>}
    </header>
  )
}
