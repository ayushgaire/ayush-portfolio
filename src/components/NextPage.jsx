import { Link } from 'react-router-dom'

// A page should not end in nothing. One quiet link to the next useful page,
// set like the "Next" link at the foot of a case study.
export default function NextPage({ to, label }) {
  return (
    <nav className="mt-12 flex justify-end print:hidden" aria-label="Next page">
      <Link to={to} className="text-[0.92rem] font-medium text-accent hover:underline underline-offset-4">
        Next: {label} →
      </Link>
    </nav>
  )
}
