import { useState } from 'react'
import { Mail, CalendarClock, Copy, Check } from 'lucide-react'
import { SOCIALS, BOOKING } from '../data/content'

// One contact method, on purpose: email. A mailto link does nothing on a
// computer with no mail app set up, so the address can also be copied.
export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIALS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the address is still shown as text */
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 mx-auto w-full max-w-[1040px] px-5 sm:px-8 py-16 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="border-t-2 border-ink pt-6">
        <h2 id="contact-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
          Contact
        </h2>
        <p className="mt-4 font-mono text-[0.95rem] text-ink select-all break-all">{SOCIALS.email}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3 print:hidden">
          <a href={`mailto:${SOCIALS.email}`} className="btn-primary">
            <Mail size={16} strokeWidth={2.2} aria-hidden="true" /> Email me
          </a>
          <button type="button" onClick={copy} className="btn-secondary" aria-live="polite">
            {copied ? <Check size={16} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={16} strokeWidth={2.2} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
          {BOOKING.url && (
            <a href={BOOKING.url} target="_blank" rel="noreferrer noopener" className="btn-secondary">
              <CalendarClock size={16} strokeWidth={2.2} aria-hidden="true" /> {BOOKING.label}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
