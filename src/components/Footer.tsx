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
    <footer className="relative overflow-hidden border-t border-white/[0.07] pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl">
              Let&apos;s build a
              <br />
              well-run office<span className="text-accent">.</span>
            </h2>
            <button className="btn-primary mt-9" onClick={() => scrollToTarget('#contact')} data-cursor="Go">
              Start a conversation
            </button>
          </div>

          <div className="flex flex-col gap-7">
            <nav className="flex flex-wrap gap-x-7 gap-y-3">
              {LINKS.map((link) => (
                <button key={link.target} onClick={() => scrollToTarget(link.target)} className="nav-link">
                  {link.label}
                </button>
              ))}
            </nav>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${hero.email}`} className="btn-ghost !px-5 !py-2.5" data-cursor="Mail">
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href={hero.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost !px-5 !py-2.5"
                data-cursor="Chat"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.07] py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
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

      <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <p className="text-outline whitespace-nowrap text-center font-display text-[17vw] font-bold leading-[0.78] opacity-[0.07]">
          HAMZA BIN ZIA
        </p>
      </div>
    </footer>
  )
}
