import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setScrolled(window.scrollY > 50)
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['#about', '#skills', '#projects', '#contact']
      .map((sel) => document.querySelector(sel))
      .filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ]

  const linkTheme = (id) =>
    scrolled
      ? active === id
        ? 'text-white'
        : 'text-white/70 hover:text-white'
      : active === id
        ? 'text-ink'
        : 'text-ink/70 hover:text-ink'

  const mobileLinkTheme = (id) => (active === id ? 'text-white' : 'text-white/70 hover:text-white')

  const underlineClass = (id) =>
    `absolute -bottom-2 left-0 h-[2px] bg-spider transition-all duration-300 ease-out ${
      active === id ? 'w-full' : 'w-0 group-hover:w-full'
    }`

  const renderLink = ({ label, href }, mobile) => (
    <a
      key={label}
      href={href}
      aria-current={active === href.slice(1) ? 'true' : undefined}
      className={`relative text-xs md:text-sm font-bold uppercase tracking-[0.15em] transition-colors duration-300 group ${
        mobile ? mobileLinkTheme(href.slice(1)) : linkTheme(href.slice(1))
      }`}
      onClick={mobile ? () => setOpen(false) : undefined}
    >
      {label}
      <span className={underlineClass(href.slice(1))} />
    </a>
  )

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled ? 'bg-ink/95 backdrop-blur-md border-spider/40 py-3' : 'bg-paper/85 backdrop-blur-md border-ink/10 py-5'
      }`}
      aria-label="Main navigation"
    >
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-spider" style={{ transform: `scaleX(${progress})` }} />
      <div className="shell flex items-center justify-between">
        <a href="/" className={`text-2xl font-black tracking-tighter italic uppercase group flex items-center transition-colors duration-300 ${scrolled ? 'text-white' : 'text-ink'}`}>
          <span className="text-spider">S</span>
          <span className="transition-colors duration-300">HAMKUMAR.</span>
        </a>
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((link) => renderLink(link, false))}
          <a href="/Shamkumar_Naicker_Resume.pdf" download className="bg-spider hover:bg-spider-dark text-white type-button px-4 py-2 rounded-md transition-colors duration-300">Resume</a>
        </div>
        <button
          className={`md:hidden transition-colors ${scrolled ? 'text-white' : 'text-ink'} hover:text-spider`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </button>
      </div>
      <div className={`absolute top-full left-0 w-full bg-ink/95 backdrop-blur-md border-b border-spider/40 md:hidden overflow-hidden transition-all duration-300 ease-out ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`} inert={!open}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((link) => renderLink(link, true))}
          <a href="/Shamkumar_Naicker_Resume.pdf" download onClick={() => setOpen(false)} className="bg-spider hover:bg-spider-dark text-white type-button px-4 py-2 rounded-md transition-colors duration-300 text-center">Resume</a>
        </div>
      </div>
    </nav>
  )
}
