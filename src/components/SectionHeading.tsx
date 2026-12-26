import { useEffect, useRef, type ReactNode } from 'react'
import gsap from '../lib/gsap'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
}

/** Editorial section heading: large italic index numeral + serif title on a hairline rule. */
export default function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.sh-word'),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        },
      )
      gsap.fromTo(
        el.querySelectorAll('.sh-fade'),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <div className="flex items-baseline gap-5 sm:gap-8">
        <span className="sh-fade serif-display text-4xl font-medium italic leading-none text-accent sm:text-6xl">
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <div className="sh-fade flex items-center gap-3">
            <span className="hairline w-10 shrink-0" />
            <span className="eyebrow truncate">{eyebrow}</span>
          </div>
          <h2 className="serif-display mt-3 text-3xl font-semibold leading-[1.04] text-cream sm:text-4xl lg:text-[3.25rem]">
            {typeof title === 'string'
              ? title.split(' ').map((word, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
                    <span className="sh-word inline-block">
                      {word}
                      {i < title.split(' ').length - 1 ? ' ' : ''}
                    </span>
                  </span>
                ))
              : title}
          </h2>
        </div>
      </div>
      <div className="hairline mt-7" />
      {description && (
        <p className="sh-fade mt-6 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
      )}
    </div>
  )
}
