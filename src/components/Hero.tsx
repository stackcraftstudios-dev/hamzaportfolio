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
        .fromTo('.hero-word', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.09 }, 0)
        .fromTo('.hero-fade', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09 }, 0.32)
        .fromTo(
          '.hero-photo',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.3 },
          0.42,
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
    <section id="home" ref={heroRef} className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32">
      <div ref={canvasWrapRef} className="absolute inset-0 z-0">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(22,19,14,0.82)_0%,rgba(22,19,14,0.45)_38%,rgba(22,19,14,0.35)_68%,#16130e_100%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="hero-fade inline-flex items-center gap-2.5 border border-line px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            {hero.availability}
          </div>

          <h1 className="serif-display mt-7 text-[clamp(3.4rem,8.6vw,6.6rem)] font-semibold leading-[0.96] text-cream">
            <span className="block overflow-hidden pb-2">
              <span className="hero-word block">Hamza</span>
            </span>
            <span className="block overflow-hidden pb-3">
              <span className="hero-word block">
                Bin Zia<span className="italic text-accent">.</span>
              </span>
            </span>
          </h1>

          <div className="hero-fade mt-6 flex h-10 items-center gap-3 border-l border-line pl-5">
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

          <div className="hero-fade mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <span className="serif-display text-3xl font-semibold text-cream sm:text-4xl">
                  <Counter value={stat.value} />
                </span>
                <span className="text-[11px] leading-snug tracking-wide text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Profile card */}
        <div className="lg:col-span-5">
          <div className="hero-photo relative mx-auto w-full max-w-[20rem]">
            <div className="surface relative overflow-hidden p-3">
              <div className="relative overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Portrait of Hamza Bin Zia"
                  className="aspect-[3/4] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_top,rgba(22,19,14,0.82),transparent)]" />
                <div className="absolute inset-x-4 bottom-4">
                  <p className="serif-display text-xl font-semibold text-cream">{hero.name}</p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
                    Admin &amp; Operations
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-line px-3 py-3.5 text-xs text-muted">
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

            <div className="hero-fade absolute -left-6 top-10 hidden animate-float items-center gap-2.5 border border-line bg-ink-2/90 px-4 py-3 sm:flex">
              <Zap className="h-4 w-4 text-accent" />
              <div className="leading-tight">
                <p className="serif-display text-base font-semibold">35 WPM</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">English typing</p>
              </div>
            </div>

            <div className="hero-fade absolute -bottom-6 -right-6 hidden animate-float-slow items-center gap-2.5 border border-line bg-ink-2/90 px-4 py-3 sm:flex">
              <Clock className="h-4 w-4 text-accent-2" />
              <div className="leading-tight">
                <p className="serif-display text-base font-semibold">3+ Years</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-fade absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted">
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll</span>
        <span className="flex h-9 w-px flex-col items-center overflow-hidden bg-line">
          <span className="h-2 w-px animate-float bg-accent" style={{ animationDuration: '1.6s' }} />
        </span>
      </div>
    </section>
  )
}
