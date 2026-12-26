import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { getLenis, scrollToTarget } from '../lib/scroll'

const LINKS = [
  { label: 'About', target: '#about' },
  { label: 'Experience', target: '#experience' },
  { label: 'Skills', target: '#skills' },
  { label: 'Services', target: '#services' },
  { label: 'Education', target: '#education' },
  { label: 'Contact', target: '#contact' },
]

export default function Navbar({ availability }: { availability: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (target: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToTarget(target), 60)
  }

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[101] h-[3px] bg-accent" aria-hidden="true" />
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled ? 'border-b border-line bg-ink/95 py-3' : 'border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6">
          <button onClick={() => go('#home')} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="serif-display flex h-9 w-9 items-center justify-center border border-line bg-ink-2 text-sm font-semibold text-accent transition-colors duration-300 group-hover:border-accent">
              HZ
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="serif-display text-[15px] font-semibold tracking-wide">Hamza Bin Zia</span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-muted">Portfolio · 2026</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <button key={link.target} onClick={() => go(link.target)} className="nav-link">
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 border border-line px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
              {availability}
            </span>
            <button onClick={() => go('#contact')} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center border border-line bg-ink-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[180] flex flex-col bg-ink transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-6">
          <span className="serif-display text-lg font-semibold tracking-wide">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center border border-line bg-ink-2"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
          {LINKS.map((link, i) => (
            <button
              key={link.target}
              onClick={() => go(link.target)}
              className={`group flex items-baseline gap-4 border-b border-line py-3 font-display text-3xl font-semibold text-cream transition-all duration-500 hover:text-accent ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${120 + i * 70}ms` }}
            >
              <span className="serif-display text-sm italic text-accent">0{i + 1}</span>
              {link.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-line px-8 py-5">
          <p className="text-xs uppercase tracking-[0.24em] text-muted">Rawalpindi, Punjab, Pakistan</p>
        </div>
      </div>
    </>
  )
}
