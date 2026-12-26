import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [hovering, setHovering] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)

    const pos = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf = 0

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
    }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      ring.x += (pos.x - ring.x) * 0.16
      ring.y += (pos.y - ring.y) * 0.16
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      }
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const hit = target?.closest?.('[data-cursor]')
      if (hit) {
        setHovering(true)
        setLabel((hit.getAttribute('data-cursor') ?? '').toUpperCase())
      } else {
        setHovering(false)
        setLabel('')
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    loop()

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[300] h-1.5 w-1.5 rounded-full bg-accent"
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 z-[299] flex items-center justify-center rounded-full border transition-all duration-300 ${
          hovering ? 'h-16 w-16 border-accent/70 bg-accent/10 backdrop-blur-sm' : 'h-8 w-8 border-white/40'
        }`}
      >
        {hovering && label && (
          <span className="font-display text-[9px] font-semibold tracking-[0.22em] text-accent">{label}</span>
        )}
      </div>
    </>
  )
}
