const ITEMS = [
  'Office Administration',
  'Front Desk & Reception',
  'Dispatch & Registry',
  'MS Office & Excel',
  'Data Entry — 35 WPM',
  'Records & File Management',
  'Client Relations',
  'Time Management',
  'Communication',
  'Social Media Management',
  'Map Design',
  'Photography',
]

export default function Marquee() {
  return (
    <section className="marquee relative overflow-hidden border-y border-white/[0.07] bg-ink-2 py-5">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {ITEMS.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-7 px-7 font-display text-sm font-medium uppercase tracking-[0.24em] text-muted"
              >
                {item}
                <span className="h-1.5 w-1.5 rotate-45 bg-accent/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent" />
    </section>
  )
}
