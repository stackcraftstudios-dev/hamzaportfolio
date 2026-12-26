import { Download, Languages, Quote } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

export default function About({ content }: { content: PortfolioContent }) {
  const { about } = content

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="glow-orb right-[-10%] top-[10%] h-[30rem] w-[30rem] bg-accent-3/10" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="01" eyebrow="About Me" title="Built on discipline, driven by results" />
            <Reveal delay={0.1}>
              <p className="mt-7 text-base leading-relaxed text-muted">{about.bio}</p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="glass card-shine rounded-2xl p-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-muted">{fact.label}</p>
                    <p className="mt-2 font-display text-lg font-semibold text-cream">{fact.value}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost mt-10" data-cursor="CV">
                <Download className="h-4 w-4" />
                Download Full CV
              </a>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <div className="glass card-shine relative overflow-hidden rounded-3xl p-8">
                <Quote className="h-8 w-8 text-accent" />
                <p className="mt-5 font-display text-xl font-medium leading-relaxed text-cream">
                  “{about.objective}”
                </p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-muted">Career objective</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass rounded-3xl p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Languages className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-cream">Languages</h3>
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {about.languages.map((language) => (
                    <div
                      key={language.name}
                      className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="font-medium text-cream">{language.name}</span>
                      <span className="text-sm text-muted">{language.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="rounded-3xl border border-accent/25 bg-accent/[0.06] p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">Background</p>
                <p className="mt-4 text-sm leading-relaxed text-cream/90">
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
