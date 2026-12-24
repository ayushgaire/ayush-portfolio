import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Not Found — Ayush Gaire'
    // Unknown routes still return the app shell, so tell crawlers not to index them.
    const robots = document.querySelector('meta[name="robots"]')
    const before = robots?.getAttribute('content')
    robots?.setAttribute('content', 'noindex, follow')
    return () => {
      if (robots && before) robots.setAttribute('content', before)
    }
  }, [])

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-28 sm:pt-32 pb-20 min-h-screen flex flex-col justify-center">
      <p className="font-mono text-[0.8rem] text-ink-3 mb-3">404</p>
      <h1 className="border-b-2 border-ink pb-3 text-4xl sm:text-5xl font-bold tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mt-4 text-base text-ink-2 max-w-xl">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} strokeWidth={2.2} />
          Back to home
        </Link>
      </div>
    </main>
  )
}
