import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    let lastScrollY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const dir = y > lastScrollY ? 'down' : 'up'
      if (dir === 'down' && y > 60) {
        gsap.to(navRef.current, { y: -60, duration: 0.25, ease: 'sine.inOut', overwrite: true })
      } else if (dir === 'up') {
        gsap.to(navRef.current, { y: 0, duration: 0.25, ease: 'sine.inOut', overwrite: true })
      }
      lastScrollY = y > 0 ? y : 0
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[50] border-b border-line/60 bg-mist/80 backdrop-blur"
      aria-label="Main navigation"
    >
      <div className="container px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 font-bold text-[0.9rem] tracking-wider uppercase text-ink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="10" r="2.5" fill="#0a0a0a" />
              <circle cx="12" cy="26" r="2" fill="#0a0a0a" opacity="0.4" />
            </svg>
            <span className="hidden sm:inline">kilo.</span>
          </a>
          <div className="hidden lg:flex items-center gap-8 text-[0.85rem] font-medium tracking-wide uppercase">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-ink/70 hover:text-blood transition-colors"
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.15, ease: 'sine.inOut' })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.15, ease: 'sine.inOut' })}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            className="lg:hidden p-2 rounded-none text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle menu"
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.15, ease: 'sine.inOut' })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.15, ease: 'sine.inOut' })}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-line/60 bg-mist/90 backdrop-blur">
          <div className="container px-6 py-6 space-y-4">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-3 text-[0.95rem] font-medium tracking-wide uppercase text-ink/80 hover:text-blood transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
