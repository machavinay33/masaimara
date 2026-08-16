import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#suites', label: 'Suites' },
  { href: '#packages', label: 'Packages' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-mara-cream/90 backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.08)] py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo + brand wordmark filling navbar width */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav('#home') }}
          className="flex items-center gap-2 sm:gap-3 shrink-0 group"
        >
          <img
            src="/images/logo.png"
            alt="Masai Mara Hyderabad logo"
            className="h-12 sm:h-[3.25rem] md:h-14 w-auto transition-transform duration-500 group-hover:scale-105 drop-shadow-sm"
          />
          <div className="brand-word leading-[0.82] select-none">
            <div
              className="font-display font-medium tracking-tight text-[2rem] sm:text-3xl md:text-4xl lg:text-[2.6rem]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              <span className="block whitespace-nowrap">
                <span className="c1">m</span>
                <span className="c2">a</span>
                <span className="c3">s</span>
                <span className="c4">a</span>
                <span className="c5">i</span>
              </span>
              <span className="block whitespace-nowrap">
                <span className="c6">m</span>
                <span className="c7">a</span>
                <span className="c8">r</span>
                <span className="c9">a</span>
                <span className="dot">.</span>
              </span>
            </div>
            <div className="block text-[0.48rem] sm:text-[0.6rem] md:text-xs tracking-[0.22em] sm:tracking-[0.35em] uppercase text-mara-charcoal/70 font-body mt-1 whitespace-nowrap">
              The Spirit of Africa
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8 font-body text-[0.95rem] font-medium text-mara-charcoal">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                className="gold-underline cursor-pointer"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://wa.me/918179383742"
            target="_blank"
            rel="noreferrer"
            className="magnetic-btn flex items-center gap-2 bg-mara-charcoal text-mara-cream px-5 py-2.5 rounded-full text-sm font-medium hover:bg-mara-green transition-colors duration-300"
          >
            <Phone size={15} /> Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-mara-charcoal p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-mara-cream z-40 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ paddingTop: '5.5rem' }}
      >
        <ul className="flex flex-col items-center gap-7 pt-10 font-display text-2xl">
          {LINKS.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${i * 60}ms` }}>
              <a
                href={l.href}
                onClick={(e) => { e.preventDefault(); handleNav(l.href) }}
                className="text-mara-charcoal"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-4 mt-10">
          <a
            href="https://wa.me/918179383742"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-mara-green text-white px-8 py-3 rounded-full font-medium"
          >
            <Phone size={16} /> Book on WhatsApp
          </a>
          <a href="tel:+918179383742" className="text-mara-charcoal/70 text-sm tracking-wide">
            +91 81793 83742
          </a>
        </div>
      </div>
    </header>
  )
}
