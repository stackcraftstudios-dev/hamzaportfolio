import { Building2, BellRing, Mail, FolderCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

const ICONS = [Building2, BellRing, Mail, FolderCheck]

export default function Services({ content }: { content: PortfolioContent }) {
  return (
    <section id="services" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Expertise"
          title="How I can support your office"
          description="Four areas where I take ownership end to end — so records stay clean, visitors stay welcome and nothing falls through the cracks."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-14 lg:grid-cols-2">
          {content.services.map((service, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <article className="group relative border-t border-line py-8 transition-colors duration-300 hover:bg-ink-2/40">
                  <div className="flex items-start gap-6">
                    <span className="serif-display text-4xl font-medium italic leading-none text-accent transition-transform duration-500 group-hover:translate-x-1.5">
                      0{index + 1}
                    </span>
                    <div className="flex-1 pt-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="serif-display text-xl font-semibold text-cream transition-colors duration-300 group-hover:text-accent">
                          {service.title}
                        </h3>
                        <span className="hidden h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent sm:flex">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
        <div className="hairline" />
      </div>
    </section>
  )
}
