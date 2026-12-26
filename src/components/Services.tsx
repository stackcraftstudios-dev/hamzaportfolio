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

        <div className="mt-16 grid grid-cols-1 gap-x-12 lg:grid-cols-2">
          {content.services.map((service, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <article className="group flex gap-6 border-t border-line py-7 transition-colors duration-300 hover:border-accent/50">
                  <div className="flex flex-col items-start">
                    <span className="serif-display text-3xl italic text-accent transition-transform duration-500 group-hover:translate-x-1.5">
                      0{index + 1}
                    </span>
                    <span className="mt-4 flex h-11 w-11 items-center justify-center border border-line text-muted transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex-1 pt-1">
                    <h3 className="serif-display text-xl font-semibold text-cream transition-colors duration-300 group-hover:text-accent">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{service.desc}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
          <div className="hairline lg:col-span-2" />
        </div>
      </div>
    </section>
  )
}
