import { useEffect, useRef, useState } from 'react'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const [removed, setRemoved] = useState(false)
  const completedRef = useRef(false)

  useEffect(() => {
    const duration = 1750
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setDone(true)
        if (!completedRef.current) {
          completedRef.current = true
          onComplete()
        }
        window.setTimeout(() => setRemoved(true), 1000)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  if (removed) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden="true">
      <div
        className={`absolute inset-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          done ? '-translate-y-full delay-300' : ''
        }`}
      />
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center gap-8 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          done ? '-translate-y-full' : ''
        }`}
      >
        <div className="overflow-hidden">
          <div className="font-display text-2xl font-semibold tracking-[0.28em] text-cream sm:text-3xl">
            {'HAMZA BIN ZIA'.split('').map((letter, i) => (
              <span
                key={i}
                className="inline-block animate-float"
                style={{ animationDelay: `${i * 60}ms`, animationDuration: '1.6s' }}
              >
                {letter === ' ' ? ' ' : letter}
              </span>
            ))}
          </div>
        </div>
        <div className="w-56">
          <div className="mb-3 flex items-end justify-between font-display text-xs tracking-[0.3em] text-muted">
            <span>LOADING</span>
            <span className="text-2xl tracking-normal text-accent">{progress}%</span>
          </div>
          <div className="h-px w-full bg-white/10">
            <div
              className="h-px bg-accent transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
