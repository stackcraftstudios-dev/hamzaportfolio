import { useEffect, useRef, type ReactNode } from 'react'
import gsap from '../lib/gsap'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
}

/** Section heading with a staggered word-mask reveal. */
export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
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
        { opacity: 0, y: 20 },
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

  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div ref={ref} className={`flex flex-col gap-5 ${alignClass}`}>
      <div className="sh-fade flex items-center gap-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        <span className="h-px w-10 bg-accent/50" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-6xl">
        {typeof title === 'string'
          ? title.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <span className="sh-word inline-block">
                  {word}
                  {i < title.split(' ').length - 1 ? ' ' : ''}
                </span>
              </span>
            ))
          : title}
      </h2>
      {description && <div className="sh-fade max-w-2xl text-base leading-relaxed text-muted">{description}</div>}
    </div>
  )
}
