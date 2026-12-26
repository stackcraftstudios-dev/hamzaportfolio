import { GraduationCap, Award, Download, ShieldCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent } from '../lib/portfolio'

export default function Education({ content }: { content: PortfolioContent }) {
  return (
    <section id="education" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="05"
          eyebrow="Education & Growth"
          title="Learning that keeps compounding"
          description="Formal education through FBISE, an ongoing degree in English literature, and practical certifications that keep the skill set current."
        />

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 border-b border-line pb-6">
                <span className="flex h-11 w-11 items-center justify-center border border-line text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="serif-display text-lg font-semibold text-cream">Education</h3>
              </div>
              <dl className="mt-2">
                {content.education.map((item) => (
                  <div key={item.title} className="detail-row flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <dt className="serif-display text-base font-semibold text-cream">{item.title}</dt>
                      <dd className="mt-1 text-sm text-muted">{item.org}</dd>
                    </div>
                    <span className="chip w-fit shrink-0">{item.period}</span>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.12}>
              <div>
                <div className="flex items-center gap-3 border-b border-line pb-6">
                  <span className="flex h-11 w-11 items-center justify-center border border-line text-accent-2">
                    <Award className="h-5 w-5" />
                  </span>
                  <h3 className="serif-display text-lg font-semibold text-cream">Courses &amp; Training</h3>
                </div>
                <ul className="mt-2">
                  {content.courses.map((course) => (
                    <li key={course.title} className="detail-row flex items-baseline justify-between gap-4 py-4">
                      <span className="text-sm text-cream/85">{course.title}</span>
                      <span className="shrink-0 text-xs text-muted">{course.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border border-line bg-ink-2 p-7">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="serif-display text-base font-semibold text-cream">
                      Documents furnished on demand
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Certificates, transcripts, experience letters and references are available on request. A full
                      copy of the CV can be downloaded directly.
                    </p>
                    <a href="/Hamza-Bin-Zia-CV.pdf" download className="btn-ghost mt-6 !px-5 !py-2.5">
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
