import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, ASSETS, SOCIALS } from '../data/content'

// Ledger nav: the name on the left, plain text links on the right,
// a hairline underneath once the page scrolls. No pills, no blur.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  const links = NAV_LINKS.filter((l) => !l.requiresResume || ASSETS.resume)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }) =>
    `border-b-[1.5px] pb-0.5 text-[0.95rem] font-medium transition-colors duration-200 ${
      isActive ? 'border-ink text-ink' : 'border-transparent text-ink hover:border-ink'
    }`

  return (
    <header
      className={`print:hidden fixed inset-x-0 top-0 z-50 bg-white/95 transition-[border-color] duration-200 border-b ${
        scrolled || open || !onHome ? 'border-border' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1040px] items-center justify-between px-5 sm:px-8 py-4" aria-label="Primary">
        <Link
          to="/"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="text-[0.95rem] font-bold text-ink"
        >
          Ayush Gaire
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <NavLink to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a href={`mailto:${SOCIALS.email}`} className="border-b-[1.5px] border-transparent pb-0.5 text-[0.95rem] font-medium text-accent hover:border-accent transition-colors">
              Email
            </a>
          </li>
        </ul>

        <button
          className="md:hidden -mr-2 p-2 text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-border px-5 pb-3">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label} className="border-b border-border">
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-base font-medium ${isActive ? 'text-ink' : 'text-ink-2'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && <span className="font-mono text-[0.72rem] uppercase text-ink-3">Here</span>}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={`mailto:${SOCIALS.email}`} className="block py-3.5 text-base font-medium text-accent">
                Email {SOCIALS.email}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
