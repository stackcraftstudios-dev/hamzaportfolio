import { Download, Languages, Quote } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

export default function About({ content }: { content: PortfolioContent }) {
  const { about } = content

  return (
    <section id="about" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left: heading + facts */}
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Built on discipline, driven by results"
            />
            <Reveal delay={0.1}>
              <p className="mt-7 text-base leading-relaxed text-muted">{about.bio}</p>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-10">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="detail-row flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">{fact.label}</dt>
                    <dd className="serif-display text-lg font-medium text-cream">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.26}>
              <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost mt-9">
                <Download className="h-4 w-4" />
                Download Full CV
              </a>
            </Reveal>
          </div>

          {/* Right: objective + languages + background */}
          <div className="flex flex-col gap-10 lg:col-span-6">
            <Reveal delay={0.1}>
              <figure className="border-l-2 border-accent pl-6 sm:pl-8">
                <Quote className="h-6 w-6 text-accent" />
                <blockquote className="serif-display mt-4 text-xl font-medium leading-relaxed text-cream sm:text-[1.35rem]">
                  “{about.objective}”
                </blockquote>
                <figcaption className="mt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
                  Career objective
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.2}>
              <div>
                <div className="flex items-center gap-3">
                  <Languages className="h-5 w-5 text-accent" />
                  <h3 className="serif-display text-lg font-semibold text-cream">Languages</h3>
                </div>
                <dl className="mt-5">
                  {about.languages.map((language) => (
                    <div
                      key={language.name}
                      className="detail-row flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-sm font-medium text-cream">{language.name}</dt>
                      <dd className="text-sm text-muted">{language.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="border border-line bg-ink-2 p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">Background</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/85">
                  Groomed in the well-cultured environment of the Pakistan Air Force and educated at the prestigious
                  Fazaia Educational School / College — a foundation built on punctuality, discipline and pride in
                  work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
