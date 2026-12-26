import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, MapPin, Zap, Clock } from 'lucide-react'
import gsap from '../lib/gsap'
import TiltCard from './TiltCard'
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
        duration: 2,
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
  loaded: boolean
}

export default function Hero({ content, loaded }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const role = useTypewriter(content.hero.roles)

  useEffect(() => {
    if (!loaded) return
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })
      timeline
        .fromTo('.hero-word', { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.08 }, 0)
        .fromTo('.hero-fade', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.3)
        .fromTo(
          '.hero-photo',
          { opacity: 0, y: 70, rotate: 5, scale: 0.94 },
          { opacity: 1, y: 0, rotate: 0, scale: 1, duration: 1.35 },
          0.4,
        )
    }, heroRef)
    return () => ctx.revert()
  }, [loaded])

  // Parallax fade of the 3D canvas while the hero scrolls away.
  useEffect(() => {
    const el = canvasWrapRef.current
    if (!el) return
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        el.style.transform = `translateY(${y * 0.22}px)`
        el.style.opacity = String(Math.max(0, 1 - y / 700))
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
    <section id="home" ref={heroRef} className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-36">
      <div ref={canvasWrapRef} className="absolute inset-0 z-0">
        <HeroScene />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,8,12,0.5)_68%,#06080c_100%)]" />
      <div className="glow-orb -left-40 -top-40 h-[38rem] w-[38rem] bg-accent/10" />
      <div className="glow-orb -bottom-52 -right-32 h-[42rem] w-[42rem] bg-accent-2/10" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-20 px-6 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="hero-fade inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-xs font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            {hero.availability}
          </div>

          <h1 className="mt-7 font-display text-[clamp(3.2rem,9vw,6.8rem)] font-bold leading-[0.95] tracking-tight text-cream">
            <span className="block overflow-hidden pb-1">
              <span className="hero-word block">Hamza</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-word block">
                Bin Zia<span className="text-accent">.</span>
              </span>
            </span>
          </h1>

          <div className="hero-fade mt-5 flex h-9 items-center gap-3 font-display text-xl text-muted sm:text-2xl">
            <span className="text-accent">/</span>
            <span className="inline-block min-w-[16ch] text-cream">{role}</span>
            <span className="animate-blink text-accent">_</span>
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
            <a
              href="/Hamza-Bin-Zia-CV.pdf"
              download
              className="nav-link inline-flex items-center gap-2 text-sm"
              data-cursor="CV"
            >
              Download CV
            </a>
          </div>

          <div className="hero-fade mt-14 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <span className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                  <Counter value={stat.value} />
                </span>
                <span className="text-xs leading-snug text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Profile card */}
        <div className="lg:col-span-5">
          <div className="hero-photo relative mx-auto w-full max-w-[21rem]">
            <div className="absolute -inset-7 rounded-[2.6rem] border border-dashed border-white/15 animate-rotate-slow" />
            <div className="absolute -inset-2 rounded-[2.2rem] bg-accent/10 blur-2xl" />

            <TiltCard max={8} scale={1.015}>
              <div className="glass relative overflow-hidden rounded-[2rem] p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                <div className="relative overflow-hidden rounded-[1.6rem]">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Hamza Bin Zia"
                    className="aspect-[3/4] w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-xl font-semibold text-cream">{hero.name}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.28em] text-accent">
                      Admin &amp; Operations
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 py-3.5">
                  <span className="flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    Rawalpindi, PK
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
                    Open to work
                  </span>
                </div>
              </div>
            </TiltCard>

            <div className="hero-fade absolute -left-10 top-10 hidden animate-float items-center gap-2 rounded-2xl border border-white/10 bg-ink-2/80 px-4 py-3 backdrop-blur-md sm:flex">
              <Zap className="h-4 w-4 text-accent" />
              <div className="leading-tight">
                <p className="font-display text-sm font-semibold">35 WPM</p>
                <p className="text-[10px] text-muted">English typing</p>
              </div>
            </div>

            <div className="hero-fade absolute -bottom-6 -right-6 hidden animate-float-slow items-center gap-2 rounded-2xl border border-white/10 bg-ink-2/80 px-4 py-3 backdrop-blur-md sm:flex">
              <Clock className="h-4 w-4 text-accent-2" />
              <div className="leading-tight">
                <p className="font-display text-sm font-semibold">3+ Years</p>
                <p className="text-[10px] text-muted">Professional experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-fade absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted">
        <span className="text-[10px] uppercase tracking-[0.32em]">Scroll to explore</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-1.5 w-1 animate-float rounded-full bg-accent" style={{ animationDuration: '1.4s' }} />
        </span>
      </div>
    </section>
  )
}
