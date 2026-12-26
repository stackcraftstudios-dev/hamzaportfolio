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
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-6">
          <div
            className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
              scrolled ? 'glass-strong shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'border border-transparent'
            }`}
          >
            <button
              onClick={() => go('#home')}
              className="group flex items-center gap-3"
              aria-label="Back to top"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-sm font-bold text-ink transition-transform duration-300 group-hover:rotate-[-8deg]">
                HZ
              </span>
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="font-display text-sm font-semibold tracking-wide">Hamza Bin Zia</span>
                <span className="text-[10px] uppercase tracking-[0.28em] text-muted">Portfolio · 2026</span>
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
              <span className="hidden items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-xs text-accent md:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                {availability}
              </span>
              <button onClick={() => go('#contact')} className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
                Hire Me
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[180] flex flex-col bg-ink/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-lg font-semibold tracking-wide">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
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
              className={`group flex items-baseline gap-4 py-2 font-display text-4xl font-semibold text-cream transition-all duration-500 hover:text-accent ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${120 + i * 70}ms` }}
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              {link.label}
            </button>
          ))}
        </nav>
        <div className="px-8 pb-10">
          <div className="h-px w-full bg-white/10" />
          <p className="pt-5 text-sm text-muted">Rawalpindi, Punjab, Pakistan</p>
        </div>
      </div>
    </>
  )
}
