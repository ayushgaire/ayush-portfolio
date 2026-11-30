import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Download, ArrowUpRight, ArrowLeft } from 'lucide-react'
import { ASSETS } from '../data/content'

export default function ResumePage() {
  useEffect(() => {
    document.title = 'Résumé — Ayush Gaire'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const resume = ASSETS.resume

  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-6 pt-28 sm:pt-32 pb-20 min-h-screen">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink mb-10"
      >
        <ArrowLeft size={14} strokeWidth={2.2} />
        Back to home
      </Link>

      <header className="mb-10">
        <p className="label mb-3">Résumé</p>
        <h1 className="font-serif font-normal text-4xl sm:text-5xl tracking-tight text-ink">
          Ayush Gaire — Résumé
        </h1>

        {resume ? (
          <>
            <p className="mt-4 text-base text-ink-2 max-w-2xl leading-relaxed">
              Full-stack developer and Computer Science student. Download the PDF or
              view it inline below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={resume} download="Ayush-Gaire-Resume.pdf" className="btn-primary">
                <Download size={16} strokeWidth={2.2} />
                Download PDF
              </a>
              <a href={resume} target="_blank" rel="noreferrer noopener" className="btn-secondary">
                Open in new tab
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>
            </div>
          </>
        ) : (
          <p className="mt-4 text-base text-ink-2 max-w-2xl leading-relaxed">
            The downloadable résumé isn’t posted yet. In the meantime, the full
            story of my work, experience, and skills is on the{' '}
            <Link to="/" className="font-semibold text-ink underline underline-offset-4">
              home page
            </Link>
            . Prefer to talk?{' '}
            <Link to="/contact" className="font-semibold text-ink underline underline-offset-4">
              Get in touch
            </Link>
            .
          </p>
        )}
      </header>

      {resume && (
        <div className="rounded-lg border border-border overflow-hidden bg-white">
          <object
            data={`${resume}#view=FitH`}
            type="application/pdf"
            aria-label="Ayush Gaire — Résumé PDF"
            className="w-full"
            style={{ height: 'min(90vh, 1100px)' }}
          >
            <div className="p-8 text-center">
              <p className="text-ink-2 mb-4">Your browser can&apos;t display the PDF inline.</p>
              <a href={resume} download="Ayush-Gaire-Resume.pdf" className="btn-primary">
                <Download size={16} strokeWidth={2.2} />
                Download Résumé
              </a>
            </div>
          </object>
        </div>
      )}
    </main>
  )
}
