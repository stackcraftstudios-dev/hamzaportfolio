import { ArrowUp, Mail, MessageCircle, Database } from 'lucide-react'
import { scrollToTarget } from '../lib/scroll'
import type { PortfolioContent } from '../lib/portfolio'

const LINKS = [
  { label: 'About', target: '#about' },
  { label: 'Experience', target: '#experience' },
  { label: 'Skills', target: '#skills' },
  { label: 'Services', target: '#services' },
  { label: 'Education', target: '#education' },
  { label: 'Contact', target: '#contact' },
]

export default function Footer({ content }: { content: PortfolioContent }) {
  const { hero } = content

  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-6 pt-20 sm:pt-24">
        <p className="eyebrow">Ready when you are</p>
        <h2 className="serif-display mt-6 max-w-4xl text-4xl font-semibold leading-[1.02] text-cream sm:text-6xl">
          Let&apos;s build a
          <br />
          <span className="italic text-accent">well-run office.</span>
        </h2>

        <div className="mt-10 flex flex-col gap-10 border-t border-line pt-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-6">
            <button className="btn-primary" onClick={() => scrollToTarget('#contact')}>
              Start a conversation
            </button>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${hero.email}`} className="btn-ghost !px-5 !py-2.5">
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a href={hero.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost !px-5 !py-2.5">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <nav className="flex flex-col gap-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">Explore</p>
            <div className="flex flex-wrap gap-x-7 gap-y-3">
              {LINKS.map((link) => (
                <button key={link.target} onClick={() => scrollToTarget(link.target)} className="nav-link">
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hamza Bin Zia · Rawalpindi, Pakistan</p>
          <p className="flex items-center gap-2">
            <Database className="h-3.5 w-3.5 text-accent" />
            {content.source === 'supabase'
              ? 'Content served live from Supabase'
              : 'Offline mode — bundled CV content'}
          </p>
          <button
            onClick={() => scrollToTarget('#home')}
            className="flex items-center gap-2 transition-colors duration-300 hover:text-cream"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
