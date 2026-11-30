import { Mail, ArrowUpRight, CalendarClock } from 'lucide-react'
import { SOCIALS, BOOKING } from '../data/content'

// One contact method, on purpose: email. GitHub/LinkedIn live in the Hero
// and footer as professional links, not duplicated here as "contact" tiles.
export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 rule mx-auto w-full max-w-6xl px-5 sm:px-6 py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-xl">
        <p className="label mb-3">06 · Contact</p>
        <h2 id="contact-heading" className="font-serif font-normal text-3xl sm:text-4xl tracking-tight text-ink leading-tight">
          Let’s work together.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-ink-2 leading-relaxed">
          Seeking Summer 2027 software engineering and full-stack internships,
          open to relocation anywhere in the U.S. Email is the fastest way to
          reach me.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href={`mailto:${SOCIALS.email}`} className="btn-primary">
            <Mail size={16} strokeWidth={2.2} /> Email me
          </a>
          {BOOKING.url && (
            <a href={BOOKING.url} target="_blank" rel="noreferrer noopener" className="btn-secondary">
              <CalendarClock size={16} strokeWidth={2.2} /> {BOOKING.label}
            </a>
          )}
        </div>

        <a
          href={`mailto:${SOCIALS.email}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-2 hover:text-ink transition-colors"
        >
          {SOCIALS.email}
          <ArrowUpRight size={13} strokeWidth={2.2} />
        </a>
      </div>
    </section>
  )
}
