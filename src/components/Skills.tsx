import { useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard } from 'lucide-react'
import gsap from '../lib/gsap'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import type { PortfolioContent, Skill } from '../lib/portfolio'

const TOOL_CHIPS = [
  'MS Word',
  'MS Excel',
  'PowerPoint',
  'Data Entry',
  'Internet & Email',
  'Social Media',
  'Record Keeping',
  'Registry Operations',
]

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const barRef = useRef<HTMLDivElement>(null)
  const valueRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const state = { value: 0 }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        state,
        { value: 0 },
        {
          value: skill.level,
          duration: 1.35,
          delay: index * 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: bar, start: 'top 92%', once: true },
          onUpdate: () => {
            const rounded = Math.round(state.value)
            bar.style.width = `${rounded}%`
            if (valueRef.current) valueRef.current.textContent = `${rounded}%`
          },
        },
      )
    })
    return () => ctx.revert()
  }, [skill.level, index])

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-end justify-between gap-4">
        <span className="text-sm font-medium text-cream">{skill.name}</span>
        <span ref={valueRef} className="serif-display text-sm italic text-accent">
          0%
        </span>
      </div>
      <div className="h-[3px] w-full overflow-hidden bg-line">
        <div ref={barRef} className="skill-bar-fill h-full w-0" />
      </div>
    </div>
  )
}

function SpeedRing({ level, value, sub }: { level: number; value: string; sub: string }) {
  const circleRef = useRef<SVGCircleElement>(null)
  const length = 2 * Math.PI * 54

  useEffect(() => {
    const circle = circleRef.current
    if (!circle) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        circle,
        { strokeDashoffset: length },
        {
          strokeDashoffset: length * (1 - level / 100),
          duration: 1.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: circle, start: 'top 90%', once: true },
        },
      )
    })
    return () => ctx.revert()
  }, [level, length])

  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(236,228,208,0.1)" strokeWidth="5" />
        <circle
          ref={circleRef}
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#c9a25e"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="serif-display text-4xl font-semibold text-cream">{value}</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-muted">{sub}</span>
      </div>
    </div>
  )
}

export default function Skills({ content }: { content: PortfolioContent }) {
  const skills = content.skills
  const categories = useMemo(() => ['All', ...Array.from(new Set(skills.map((s) => s.category)))], [skills])
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? skills : skills.filter((s) => s.category === active)

  return (
    <section id="skills" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="What I bring to the desk"
          description="A blend of communication, tooling and office-domain expertise — rated honestly against real daily use."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActive(category)}
                    className={`chip cursor-pointer transition-all duration-300 ${
                      active === category
                        ? 'border-accent bg-accent text-ink'
                        : 'hover:border-accent/50 hover:text-cream'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </Reveal>

            <div key={active} className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {filtered.map((skill, index) => (
                <SkillBar key={skill.id} skill={skill} index={index} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="surface p-8 lg:sticky lg:top-28">
                <div className="flex items-center gap-3 border-b border-line pb-6">
                  <span className="flex h-10 w-10 items-center justify-center border border-line text-accent">
                    <Keyboard className="h-5 w-5" />
                  </span>
                  <h3 className="serif-display text-lg font-semibold text-cream">Typing Speed</h3>
                </div>

                <div className="mt-9 flex justify-center">
                  <SpeedRing level={85} value="35" sub="WPM" />
                </div>
                <p className="mt-7 text-center text-sm leading-relaxed text-muted">
                  Fluent English typing at 35 words per minute — built for reports, registries and correspondence.
                </p>

                <div className="mt-8 border-t border-line pt-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">Tools and platforms</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {TOOL_CHIPS.map((tool) => (
                      <span key={tool} className="chip transition-colors duration-300 hover:border-accent/40 hover:text-cream">
                        {tool}
                      </span>
                    ))}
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
