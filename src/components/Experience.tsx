import { useEffect, useRef } from 'react'
import { Building2, MapPin, Check, CircleDot } from 'lucide-react'
import gsap from '../lib/gsap'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import type { PortfolioContent } from '../lib/portfolio'

export default function Experience({ content }: { content: PortfolioContent }) {
  const items = content.experiences
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: { trigger: listRef.current, start: 'top 78%', end: 'bottom 65%', scrub: 1 },
        },
      )
      gsap.utils.toArray<HTMLElement>('.exp-item').forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 55 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 86%', once: true },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [items])

  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Career Journey"
            title="Experience that delivers"
            description="From sales floors to front desks and central registries — a track record of responsibility, consistency and public dealing."
          />
          <Reveal delay={0.2} className="shrink-0">
            <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost" data-cursor="CV">
              Download CV
            </a>
          </Reveal>
        </div>

        <div ref={listRef} className="relative mt-20">
          <div className="absolute left-[21px] top-0 h-full w-px bg-white/10 lg:left-1/2" />
          <div className="exp-progress timeline-line absolute left-[21px] top-0 h-full w-px lg:left-1/2" />

          {items.map((item, index) => {
            const isCurrent = item.period.toLowerCase().includes('present')
            const leftSide = index % 2 === 0
            return (
              <div
                key={item.id}
                className={`exp-item relative mb-12 last:mb-0 lg:grid lg:grid-cols-2 lg:gap-0 ${
                  leftSide ? '' : ''
                }`}
              >
                <span className="absolute left-[21px] top-7 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center lg:left-1/2">
                  <span
                    className={`h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink ${
                      isCurrent ? 'shadow-[0_0_0_6px_rgba(212,243,74,0.18)]' : ''
                    }`}
                  />
                </span>

                <div
                  className={`pl-14 lg:pl-0 ${
                    leftSide ? 'lg:col-start-1 lg:pr-16' : 'lg:col-start-2 lg:pl-16'
                  }`}
                >
                  <TiltCard max={4} scale={1.01}>
                    <article
                      className="glass card-shine group rounded-3xl p-7 transition-colors duration-500 hover:border-accent/30 sm:p-8"
                      data-cursor="View"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                          {item.period}
                        </span>
                        {item.duration && item.duration !== 'Current' && (
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-muted">
                            {item.duration}
                          </span>
                        )}
                        {isCurrent && (
                          <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 text-[11px] font-medium text-accent">
                            <CircleDot className="h-3 w-3" />
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-semibold text-cream transition-colors duration-300 group-hover:text-accent sm:text-[1.7rem]">
                        {item.role}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                        <span className="flex items-center gap-1.5">
                          <Building2 className="h-4 w-4 text-accent" />
                          {item.company}
                        </span>
                        {item.location && (
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-accent-2" />
                            {item.location}
                          </span>
                        )}
                      </div>

                      {item.summary && (
                        <p className="mt-5 text-sm leading-relaxed text-muted">{item.summary}</p>
                      )}

                      <ul className="mt-6 grid gap-2.5 border-t border-white/5 pt-6 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5 text-sm text-cream/80">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </TiltCard>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
