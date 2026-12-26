import { GraduationCap, Award, Download, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

export default function Education({ content }: { content: PortfolioContent }) {
  return (
    <section id="education" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="05"
          eyebrow="Education & Growth"
          title="Learning that keeps compounding"
          description="Formal education through FBISE, an ongoing degree in English literature, and practical certifications that keep the skill set current."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass flex h-full flex-col gap-6 rounded-3xl p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-cream">Education</h3>
              </div>
              <div className="flex flex-col gap-6">
                {content.education.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-2 border-l-2 border-accent/30 pl-5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-cream">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.org}</p>
                    </div>
                    <span className="chip w-fit shrink-0">{item.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.12}>
              <div className="glass rounded-3xl p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-2/10 text-accent-2">
                    <Award className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-cream">Courses &amp; Training</h3>
                </div>
                <ul className="mt-6 flex flex-col gap-4">
                  {content.courses.map((course) => (
                    <li key={course.title} className="flex items-start justify-between gap-4">
                      <span className="text-sm text-cream/85">{course.title}</span>
                      <span className="shrink-0 font-mono text-xs text-muted">{course.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-accent/25 bg-accent/[0.06] p-8">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-display text-base font-semibold text-cream">
                      Documents furnished on demand
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Certificates, transcripts, experience letters and references are available on request. A full
                      copy of the CV can be downloaded directly.
                    </p>
                    <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost mt-6 !px-5 !py-2.5" data-cursor="CV">
                      <Download className="h-4 w-4" />
                      Download CV
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
