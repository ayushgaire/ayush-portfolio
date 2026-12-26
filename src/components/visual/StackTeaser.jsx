import { Link } from 'react-router-dom'
import { topTools } from './StackMatrix'

// A one-line pointer instead of the full tool × project matrix — that
// detail now lives on the About page, for visitors who choose to read on.
export default function StackTeaser() {
  return (
    <p className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-10 sm:pt-12 pb-2 font-mono text-[0.82rem] text-ink-3">
      Primary stack: {topTools(4).join(', ')} —{' '}
      <Link to="/about" className="text-accent hover:underline underline-offset-4">
        full breakdown on About
      </Link>
    </p>
  )
}
