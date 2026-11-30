import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { m, useScroll, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, ASSETS, SOCIALS } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'

  // Thin reading-progress bar under the nav.
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })

  // Show "Résumé" only when the PDF is configured, so no one hits a dead link.
  const links = NAV_LINKS.filter((l) => !l.requiresResume || ASSETS.resume)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const activate = (link) => {
    if (link.to) {
      if (location.pathname !== link.to) navigate(link.to)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (link.scroll) {
      if (!onHome) {
        navigate('/')
        setTimeout(() => {
          document.getElementById(link.scroll)?.scrollIntoView({ behavior: 'smooth' })
        }, 240)
      } else {
        document.getElementById(link.scroll)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const isActive = (link) => (link.to ? location.pathname === link.to : false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || !onHome ? 'nav-surface' : ''
      }`}
    >
      <m.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-ink/70"
        style={{ scaleX: progress }}
      />
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-6 py-4"
        aria-label="Primary"
      >
        <Link
          to="/"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="font-bold tracking-tight text-ink text-base sm:text-lg hover:text-ink-2 transition-colors"
          aria-label="Home — Ayush Gaire"
        >
          AYUSH GAIRE
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {links.map((l) => (
              <li key={l.label}>
                <button
                  onClick={() => activate(l)}
                  className={`text-sm font-medium transition-colors ${
                    isActive(l)
                      ? 'text-ink underline underline-offset-[6px] decoration-1'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <a href={`mailto:${SOCIALS.email}`} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-black transition-colors">
            Say hi to Ayush
          </a>
        </div>

        <button
          className="md:hidden text-ink p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mx-5 mb-4 overflow-hidden rounded-lg border border-border bg-surface">
          <ul className="flex flex-col p-2">
            {links.map((l) => (
              <li key={l.label}>
                <button
                  onClick={() => activate(l)}
                  className={`w-full text-left rounded-md px-4 py-3 text-base font-medium transition-colors ${
                    isActive(l)
                      ? 'bg-bg-deep text-ink'
                      : 'text-ink-2 hover:bg-bg-deep hover:text-ink'
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="px-2 pb-2 pt-1">
            <a
              href={`mailto:${SOCIALS.email}`}
              className="block w-full rounded-md bg-ink px-4 py-3 text-center text-base font-semibold text-white"
            >
              Say hi to Ayush
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
