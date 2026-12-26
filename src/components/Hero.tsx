import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, MapPin, Zap, Clock } from 'lucide-react'
import gsap from '../lib/gsap'
import HeroScene from './HeroScene'
import { useTypewriter } from '../hooks/useTypewriter'
import { scrollToTarget } from '../lib/scroll'
import type { PortfolioContent } from '../lib/portfolio'

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const match = value.match(/^(\d+)(.*)$/)
    const target = match ? parseInt(match[1], 10) : 0
    const suffix = match ? match[2] : value
    const state = { n: 0 }
    const ctx = gsap.context(() => {
      gsap.to(state, {
        n: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(state.n)}${suffix}`
        },
      })
    })
    return () => ctx.revert()
  }, [value])

  return <span ref={ref}>{value}</span>
}

interface HeroProps {
  content: PortfolioContent
}

export default function Hero({ content }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const role = useTypewriter(content.hero.roles)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })
      timeline
        .fromTo('.hero-word', { yPercent: 115 }, { yPercent: 0, duration: 1.15, stagger: 0.09 }, 0)
        .fromTo('.hero-fade', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.34)
        .fromTo(
          '.hero-photo',
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 1.3 },
          0.44,
        )
    }, heroRef)
    return () => ctx.revert()
  }, [])

  // Parallax fade of the 3D canvas while the hero scrolls away.
  useEffect(() => {
    const el = canvasWrapRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        el.style.transform = `translateY(${y * 0.16}px)`
        el.style.opacity = String(Math.max(0, 1 - y / 720))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      cancelAnimationFrame(raf)
    }
  }, [])

  const { hero, stats } = content

  return (
    <section id="home" ref={heroRef} className="relative overflow-hidden">
      <div ref={canvasWrapRef} className="absolute inset-0 z-0">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(22,19,14,0.78)_0%,rgba(22,19,14,0.42)_40%,rgba(22,19,14,0.32)_66%,#16130e_100%)]" />

      {/* Masthead strip */}
      <div className="hero-fade relative z-10 border-b border-line pt-[72px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">
          <span>Hamza Bin Zia — Portfolio</span>
          <span className="hidden sm:inline">Rawalpindi, Punjab, Pakistan</span>
          <span className="hidden md:inline">Est. 2026</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid min-h-[calc(100vh-220px)] grid-cols-1 items-center gap-14 pb-14 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-10">
          {/* Copy */}
          <div className="lg:col-span-8">
            <div className="hero-fade inline-flex items-center gap-2.5 border border-line bg-ink/60 px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">{hero.availability}</span>
            </div>

            <h1 className="serif-display mt-7 text-[clamp(3.8rem,9.4vw,8.25rem)] font-semibold leading-[0.9] text-cream">
              <span className="block overflow-hidden pb-2 pl-1">
                <span className="hero-word block">Hamza</span>
              </span>
              <span className="block overflow-hidden pb-3 pl-1">
                <span className="hero-word block">
                  Bin Zia<span className="italic text-accent">.</span>
                </span>
              </span>
            </h1>

            <div className="hero-fade mt-8 flex h-10 items-center gap-3 border-l border-line pl-5">
              <span className="font-display text-2xl italic text-accent">/</span>
              <span className="inline-block min-w-[19ch] font-display text-xl text-cream sm:text-2xl">{role}</span>
              <span className="animate-blink font-display text-xl text-accent">_</span>
            </div>

            <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.tagline}</p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <button className="btn-primary" onClick={() => scrollToTarget('#experience')}>
                View My Journey
                <ArrowDown className="h-4 w-4" />
              </button>
              <button className="btn-ghost" onClick={() => scrollToTarget('#contact')}>
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href="/Hamza-Bin-Zia-CV.pdf" download className="nav-link inline-flex items-center gap-2 text-sm">
                Download CV
              </a>
            </div>
          </div>

          {/* Profile card */}
          <div className="lg:col-span-4">
            <div className="hero-photo relative mx-auto w-full max-w-[19rem] lg:max-w-none">
              <div className="group relative overflow-hidden border border-line bg-ink-2/80 p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1.5">
                <div className="relative overflow-hidden">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Hamza Bin Zia"
                    className="aspect-[3/4] w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,rgba(22,19,14,0.85),transparent)]" />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="serif-display text-xl font-semibold text-cream">{hero.name}</p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                      Admin &amp; Operations
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-line px-3 py-3 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    Rawalpindi, PK
                  </span>
                  <span className="flex items-center gap-1.5 text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                    Open to work
                  </span>
                </div>
              </div>

              <div className="hero-fade absolute -left-6 top-10 hidden animate-float items-center gap-2.5 border border-line bg-ink-2/95 px-4 py-3 lg:flex">
                <Zap className="h-4 w-4 text-accent" />
                <div className="leading-tight">
                  <p className="serif-display text-base font-semibold text-cream">35 WPM</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">English typing</p>
                </div>
              </div>

              <div className="hero-fade absolute -bottom-6 -right-4 hidden animate-float-slow items-center gap-2.5 border border-line bg-ink-2/95 px-4 py-3 lg:flex">
                <Clock className="h-4 w-4 text-accent-2" />
                <div className="leading-tight">
                  <p className="serif-display text-base font-semibold text-cream">3+ Years</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="hero-fade relative z-10 border-t border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2 px-6 py-6 sm:py-7 ${[
                '',
                'border-l border-line',
                'border-t border-line sm:border-t-0 sm:border-l',
                'border-t border-l border-line',
              ][index] ?? ''}`}
            >
              <span className="serif-display text-3xl font-semibold text-cream sm:text-4xl">
                <Counter value={stat.value} />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-[11px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
