import { Building2, BellRing, Mail, FolderCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

const ICONS = [Building2, BellRing, Mail, FolderCheck]

export default function Services({ content }: { content: PortfolioContent }) {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Expertise"
          title="How I can support your office"
          description="Four areas where I take ownership end to end — so records stay clean, visitors stay welcome and nothing falls through the cracks."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.services.map((service, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <Reveal key={service.title} delay={index * 0.08} className="h-full">
                <article
                  className="glass card-shine group flex h-full flex-col gap-5 rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-accent/35"
                  data-cursor="More"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-5.5 w-5.5" />
                    </span>
                    <span className="font-mono text-xs text-muted">0{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-cream transition-colors duration-300 group-hover:text-accent">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
                  </div>
                  <div className="mt-auto h-px w-full bg-gradient-to-r from-accent/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
