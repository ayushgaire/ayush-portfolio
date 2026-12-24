import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Download, ArrowUpRight } from 'lucide-react'
import { ASSETS } from '../data/content'
import PageHeader from '../components/PageHeader'

export default function ResumePage() {
  useEffect(() => {
    document.title = 'Résumé — Ayush Gaire'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', 'Résumé of Ayush Gaire — full-stack developer and Computer Science student. View inline or download the PDF.')
  }, [])

  const resume = ASSETS.resume

  return (
    <main id="main" tabIndex={-1} className="outline-none mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-24 sm:pt-28 pb-20 min-h-screen">
      <PageHeader title="Résumé" note="PDF">

        {resume ? (
          <>
            <p className="mt-5 text-[1.05rem] text-ink-2 max-w-2xl leading-relaxed">
              Full-stack developer and Computer Science student. Download the PDF or
              read it below.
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
      </PageHeader>

      {resume && (
        <div className="rounded-md border border-border overflow-hidden bg-white">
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
