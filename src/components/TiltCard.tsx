import { useRef, type MouseEvent, type ReactNode } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  max?: number
  scale?: number
  perspective?: number
}

/** Pointer-driven 3D tilt wrapper. */
export default function TiltCard({ children, className, max = 9, scale = 1.02, perspective = 1100 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `rotateY(${(px * max).toFixed(2)}deg) rotateX(${(-py * max).toFixed(2)}deg) scale(${scale})`
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)'
  }

  return (
    <div style={{ perspective }} className="relative">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`tilt-card transition-transform duration-200 ease-out ${className ?? ''}`}
      >
        {children}
      </div>
    </div>
  )
}
