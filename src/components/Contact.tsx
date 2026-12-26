import { useState, type FormEvent } from 'react'
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Copy,
  Check,
  Send,
  Loader2,
  Database,
  CircleCheck,
  AlertCircle,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { supabase } from '../lib/supabase'
import type { PortfolioContent } from '../lib/portfolio'

type Status = 'idle' | 'sending' | 'success' | 'error'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
  company: string
}

const EMPTY_FORM: ContactForm = { name: '', email: '', subject: '', message: '', company: '' }

export default function Contact({ content }: { content: PortfolioContent }) {
  const { hero } = content
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const update = (field: keyof ContactForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopied(null)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return

    // Honeypot — real users never fill this in.
    if (form.company) {
      setStatus('success')
      setForm(EMPTY_FORM)
      return
    }

    if (form.name.trim().length < 2) {
      setError('Please enter your name.')
      setStatus('error')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      setStatus('error')
      return
    }
    if (form.message.trim().length < 10) {
      setError('Please write a message of at least 10 characters.')
      setStatus('error')
      return
    }

    setError('')
    setStatus('sending')

    const { error: supabaseError } = await supabase.from('hamza_contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || 'Website enquiry',
      message: form.message.trim(),
    })

    if (supabaseError) {
      console.error('[contact] Supabase insert failed:', supabaseError)
      setError('Your message could not be sent — please try again or email me directly.')
      setStatus('error')
      return
    }

    setStatus('success')
    setForm(EMPTY_FORM)
  }

  const channels = [
    {
      key: 'email',
      icon: Mail,
      label: 'Email',
      value: hero.email,
      href: `mailto:${hero.email}`,
      copyValue: hero.email,
    },
    {
      key: 'phone',
      icon: Phone,
      label: 'Phone',
      value: hero.phone,
      href: `tel:${hero.phoneDial}`,
      copyValue: hero.phoneDial,
    },
    {
      key: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+92 330 5284999',
      href: hero.whatsapp,
      copyValue: hero.phoneDial,
    },
    {
      key: 'location',
      icon: MapPin,
      label: 'Location',
      value: hero.location,
      href: 'https://maps.google.com/?q=Rawalpindi,+Punjab,+Pakistan',
      copyValue: 'Rawalpindi, Punjab, Pakistan',
    },
  ]

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="glow-orb bottom-[-10%] left-1/2 h-[30rem] w-[40rem] -translate-x-1/2 bg-accent/10" />
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's make your office run smoother"
          description="Whether you need an administrator, front-desk cover or reliable dispatch and records support — my inbox is open."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Channels */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {channels.map((channel, index) => (
              <Reveal key={channel.key} delay={index * 0.08}>
                <div className="glass card-shine group flex items-center gap-5 rounded-2xl p-5 transition-all duration-500 hover:border-accent/35">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <channel.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-muted">{channel.label}</p>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="mt-1 block truncate font-display text-base font-semibold text-cream transition-colors duration-300 hover:text-accent"
                    >
                      {channel.value}
                    </a>
                  </div>
                  <button
                    onClick={() => copyValue(channel.key, channel.copyValue)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition-all duration-300 hover:border-accent/50 hover:text-accent"
                    aria-label={`Copy ${channel.label}`}
                    data-cursor="Copy"
                  >
                    {copied === channel.key ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.35}>
              <div className="mt-2 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-xs leading-relaxed text-muted">
                <Database className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p>
                  This form writes directly to a Supabase database. Messages are stored securely and reviewed
                  personally — no mailing list, no spam.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

                {status === 'success' ? (
                  <div className="relative flex min-h-[26rem] flex-col items-center justify-center gap-6 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                      <CircleCheck className="h-9 w-9" />
                    </span>
                    <div>
                      <h3 className="font-display text-3xl font-semibold text-cream">Message sent</h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                        Thank you — your message has been recorded. Hamza will get back to you as soon as possible.
                      </p>
                    </div>
                    <button
                      onClick={() => setStatus('idle')}
                      className="btn-ghost"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative flex flex-col gap-5" noValidate>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl font-semibold text-cream">Send a message</h3>
                      <span className="hidden font-mono text-xs text-muted sm:block">* required</span>
                    </div>

                    {/* Honeypot */}
                    <div className="absolute -left-[9999px] top-0" aria-hidden="true">
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={update('company')}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-medium text-muted">Your name *</span>
                        <input
                          className="input-field"
                          type="text"
                          name="name"
                          placeholder="e.g. Ali Khan"
                          value={form.name}
                          onChange={update('name')}
                          maxLength={80}
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-medium text-muted">Email address *</span>
                        <input
                          className="input-field"
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={update('email')}
                          maxLength={120}
                        />
                      </label>
                    </div>

                    <label className="flex flex-col gap-2">
                      <span className="text-xs font-medium text-muted">Subject</span>
                      <input
                        className="input-field"
                        type="text"
                        name="subject"
                        placeholder="How can I help?"
                        value={form.subject}
                        onChange={update('subject')}
                        maxLength={140}
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="text-xs font-medium text-muted">Message *</span>
                      <textarea
                        className="input-field min-h-36 resize-y"
                        name="message"
                        placeholder="Tell me about the role, the team or the task…"
                        value={form.message}
                        onChange={update('message')}
                        maxLength={2000}
                      />
                    </label>

                    {status === 'error' && (
                      <p className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        {error}
                      </p>
                    )}

                    <div className="mt-1 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <p className="text-[11px] leading-relaxed text-muted">
                        Stored in Supabase · reviewed personally
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                        data-cursor="Send"
                      >
                        {status === 'sending' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
