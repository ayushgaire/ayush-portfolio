export default function Attribution({ kind }) {
  const individual = kind === 'individual'
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-[0.7rem] font-medium text-ink-2"
      title={individual ? 'Work Ayush did personally' : 'Built as part of a team'}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${individual ? 'bg-ink' : 'bg-ink-4'}`} aria-hidden="true" />
      {individual ? 'Individual' : 'Team'}
    </span>
  )
}
