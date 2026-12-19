import { useState } from 'react'
import { Check, Copy, Github, Globe, Linkedin, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { links, profile } from '../data/portfolio'

const rows = [
  { icon: Mail, label: 'Email', value: profile.email, href: links.email },
  { icon: Phone, label: 'Phone', value: profile.phone, href: links.phone },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat now', href: links.whatsapp },
  { icon: Linkedin, label: 'LinkedIn', value: 'r-yogaselvam', href: links.linkedin },
  { icon: Github, label: 'GitHub', value: 'ryogaselvam04-byte', href: links.github },
  { icon: Globe, label: 'Live portfolio', value: 'ryogaselvam04-byte.github.io/yoga-portfolio', href: links.portfolio },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.message.trim()) {
      setError('Add your name and a message so I know how to reply.')
      return
    }
    setError('')
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(`${form.message.trim()}\n\nFrom: ${form.name.trim()}${form.email ? ` (${form.email.trim()})` : ''}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setError('Copy failed. The email address is shown above.')
    }
  }

  return (
    <section id="contact" className="section contact">
      <span className="decor decor-star decor-spin" data-speed="-100" style={{ right: '4%', top: '6%' }} aria-hidden="true" />
      <span className="decor decor-ring decor-paper" data-speed="60" style={{ left: '45%', bottom: '4%' }} aria-hidden="true" />
      <div className="wrap contact-grid">
        <div>
          <h2 className="display-xl contact-title">Let us build something.</h2>
          <a className="contact-mail" href={links.email}>{profile.email}</a>
          <p className="section-sub">
            Have a project, an internship or a freelance job? Send a message and I will reply with next steps.
          </p>
          <ul className="contact-list">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <Icon size={19} />
                  <span className="cl-label">{label}</span>
                  <span className="cl-value">{value}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-ink" onClick={copyEmail}>
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Email copied' : 'Copy email address'}
          </button>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <label>
            <span>Your name</span>
            <input value={form.name} onChange={set('name')} autoComplete="name" placeholder="Priya Sharma" />
          </label>
          <label>
            <span>Your email (optional)</span>
            <input type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea rows="6" value={form.message} onChange={set('message')} placeholder="Tell me about your project, timeline and budget." />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-lime"><Send size={17} /> Open in my email app</button>
          <p className="form-note">This opens your email app with the message filled in. Nothing is stored on this site.</p>
        </form>
      </div>
    </section>
  )
}
