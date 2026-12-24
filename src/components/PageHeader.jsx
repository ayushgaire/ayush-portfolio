import { Link } from 'react-router-dom'

// Header for inner pages, in the ledger style: a mono breadcrumb, a bold
// title on a 2px ink rule, and an optional short lede under it.
// `flush` drops the bottom margin so ledger rows can sit right on the rule.
export default function PageHeader({ crumb = { to: '/', label: 'Home' }, title, note, lede, flush = false, children }) {
  return (
    <header className={flush ? '' : 'mb-8 sm:mb-10'}>
      {crumb && (
        <Link to={crumb.to} className="font-mono text-[0.8rem] text-ink-3 hover:text-ink transition-colors">
          ← {crumb.label}
        </Link>
      )}
      <div className="mt-6 flex items-end justify-between gap-4 border-b-2 border-ink pb-3">
        <h1 className="font-bold tracking-[-0.01em] text-ink leading-[1.1]" style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)' }}>
          {title}
        </h1>
        {note && <span className="pb-1 font-mono text-[0.8rem] text-ink-3 text-right">{note}</span>}
      </div>
      {lede && <p className="mt-5 max-w-[60ch] text-[1.05rem] leading-[1.6] text-ink-2">{lede}</p>}
      {children}
    </header>
  )
}
