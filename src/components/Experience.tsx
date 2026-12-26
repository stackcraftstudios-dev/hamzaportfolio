import { useEffect, useRef } from 'react'
import { Building2, MapPin, Check, CircleDot } from 'lucide-react'
import gsap from '../lib/gsap'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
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
            scrollTrigger: { trigger: item, start: 'top 88%', once: true },
          },
        )
      })
    })
    return () => ctx.revert()
  }, [items])

  return (
    <section id="experience" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1">
            <SectionHeading
              index="02"
              eyebrow="Career Journey"
              title="Experience that delivers"
              description="From sales floors to front desks and central registries — a track record of responsibility, consistency and public dealing."
            />
          </div>
          <Reveal delay={0.2} className="shrink-0">
            <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost">
              Download CV
            </a>
          </Reveal>
        </div>

        <div ref={listRef} className="relative mt-16">
          <div className="timeline-line absolute bottom-0 left-[5px] top-0 w-px lg:left-[27px]" />
          <div className="timeline-progress absolute bottom-0 left-[5px] top-0 w-px lg:left-[27px]" />

          <div className="flex flex-col">
            {items.map((item, index) => {
              const isCurrent = item.period.toLowerCase().includes('present')
              const number = String(index + 1).padStart(2, '0')
              return (
                <div key={item.id} className="exp-item relative mb-4 pl-14 last:mb-0 lg:pl-20">
                  <span className="absolute left-[5px] top-7 flex h-3 w-3 -translate-x-1/2 items-center justify-center lg:left-[27px]">
                    <span
                      className={`h-3 w-3 rounded-full border ${
                        isCurrent ? 'border-accent bg-accent' : 'border-accent/50 bg-ink'
                      }`}
                    />
                  </span>

                  <article className="group grid grid-cols-1 gap-4 border-t border-line py-8 transition-colors duration-300 hover:bg-ink-2/40 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <span className="serif-display text-4xl italic text-accent">{number}</span>
                      <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">
                        {item.duration ?? item.period}
                      </p>
                      {isCurrent && (
                        <span className="mt-3 inline-flex items-center gap-1.5 border border-accent/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                          <CircleDot className="h-3 w-3" />
                          Current
                        </span>
                      )}
                    </div>

                    <div className="lg:col-span-9 lg:pl-8">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                        <h3 className="serif-display text-2xl font-semibold leading-tight text-cream transition-colors duration-300 group-hover:text-accent sm:text-[1.75rem]">
                          {item.role}
                        </h3>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{item.period}</span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                        <span className="flex items-center gap-1.5 font-medium text-cream/85">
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
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{item.summary}</p>
                      )}

                      <ul className="mt-6 grid gap-x-8 gap-y-2.5 border-t border-line pt-6 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5 text-sm text-cream/80">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
