import { useState, type FormEvent } from 'react'
import { Mail, Phone, Send } from 'lucide-react'
import { contact } from '../data/content'
import { Github, Linkedin, MaybeLink, Reveal } from './ui'

type Errors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
type Feedback = { type: 'success' | 'error'; text: string } | null

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [sending, setSending] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const v = (k: string) => String(data.get(k) ?? '').trim()
    const errs: Errors = {}
    if (v('name').length < 2) errs.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) errs.email = 'Please enter a valid email address.'
    if (v('subject').length < 2) errs.subject = 'Please add a subject.'
    if (v('message').length < 10) errs.message = 'Message should be at least 10 characters.'
    setErrors(errs)
    setFeedback(null)
    if (Object.keys(errs).length) return

    if (!contact.formEndpoint) {
      setFeedback({ type: 'error', text: 'The form is not connected to a delivery service yet, so your message was not sent. Please use the email link instead.' })
      return
    }
    setSending(true)
    try {
      const res = await fetch(contact.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      if (!res.ok) throw new Error()
      setFeedback({ type: 'success', text: 'Thank you! Your message has been sent.' })
      form.reset()
    } catch {
      setFeedback({ type: 'error', text: 'Something went wrong sending your message. Please try again later.' })
    } finally {
      setSending(false)
    }
  }

  const field = 'mt-1.5 w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-white placeholder:text-muted/60 focus:border-accent'
  const social = 'inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-white transition hover:border-accent hover:text-accent'

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-accent">&gt; contact --open</p>
          <h2 id="contact-title" className="mt-3 text-3xl font-bold text-white sm:text-4xl">Let's Connect and Build a Safer Digital Future.</h2>
          <p className="mt-4 text-lg text-muted">I'm always interested in learning, connecting with the cybersecurity community, and exploring opportunities to grow my skills.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MaybeLink href={contact.email ? `mailto:${contact.email}` : ''} pending="Email coming soon" className={social}><Mail size={16} /> Email</MaybeLink>
            <MaybeLink href={`tel:${contact.phone.replace(/\s/g, '')}`} className={social}><Phone size={16} /> {contact.phone}</MaybeLink>
            <MaybeLink href={contact.linkedin} pending="LinkedIn coming soon" className={social}><Linkedin size={16} /> LinkedIn</MaybeLink>
            <MaybeLink href={contact.github} pending="GitHub coming soon" className={social}><Github size={16} /> GitHub</MaybeLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 hover:translate-y-0">
            {([['name', 'Full Name', 'text'], ['email', 'Email Address', 'email'], ['subject', 'Subject', 'text']] as const).map(([k, label, type]) => (
              <div key={k}>
                <label htmlFor={k} className="text-sm text-muted">{label}</label>
                <input id={k} name={k} type={type} className={field} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
                {errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-red-400">{errors[k]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="text-sm text-muted">Message</label>
              <textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
              {errors.message && <p id="message-err" className="mt-1 text-xs text-red-400">{errors.message}</p>}
            </div>
            <button disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:shadow-[0_0_28px_rgb(44_245_166/0.45)] disabled:opacity-60">
              {sending ? 'Sending…' : 'Send Message'} <Send size={16} />
            </button>
            <div role="status" aria-live="polite">
              {feedback && <p className={`text-sm ${feedback.type === 'success' ? 'text-accent' : 'text-red-400'}`}>{feedback.text}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
