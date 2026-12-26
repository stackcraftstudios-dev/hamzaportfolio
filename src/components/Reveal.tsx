import { useEffect, useRef, type ReactNode } from 'react'
import gsap from '../lib/gsap'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  x?: number
  once?: boolean
}

/** Scroll-triggered fade/slide reveal. */
export default function Reveal({ children, className, delay = 0, y = 42, x = 0, once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once },
        },
      )
    })
    return () => ctx.revert()
  }, [delay, y, x, once])

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  )
}
