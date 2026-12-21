import { useState } from 'react'
import { ArrowRight, CheckCircle, EnvelopeSimple, Phone } from '@phosphor-icons/react'
import { FIRM, SERVICES } from '../site'
import Reveal from './Reveal'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setStatus('sending'); setErrors({}); setFormError('')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) })
      const body = await res.json().catch(() => ({}))
      if (res.ok) return setStatus('sent')
      setErrors(body.errors || {}); setFormError(body.error || ''); setStatus('idle')
    } catch {
      setFormError(`Network error. Please email ${FIRM.email}.`); setStatus('idle')
    }
  }

  const Err = ({ k }) => errors[k] ? <p id={`${k}-err`} className="field__err">{errors[k]}</p> : null
  const aria = k => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <section id="contact" className="section section--alt contact">
      <div className="wrap contact__grid">
        <div>
          <Reveal as="h2" className="h2">Let us look at your numbers <span className="g">together.</span></Reveal>
          <Reveal as="p" i={1} className="lead">Tell us what you need. We reply within one working day to arrange a free 30-minute consultation.</Reveal>
          <Reveal i={2} className="contact__lines">
            <a href={`mailto:${FIRM.email}`}><span className="icon-tile"><EnvelopeSimple weight="duotone" aria-hidden="true" /></span><span><small>Email</small>{FIRM.email}</span></a>
            <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`}><span className="icon-tile"><Phone weight="duotone" aria-hidden="true" /></span><span><small>Phone / WhatsApp</small>{FIRM.phone}</span></a>
          </Reveal>
        </div>

        {status === 'sent' ? (
          <div role="status" className="form-card form-card--done">
            <CheckCircle size={48} weight="duotone" className="acc" aria-hidden="true" />
            <p className="h3">Thank you.</p>
            <p>Your enquiry is in. We will be in touch within one working day.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="form-card">
            <div className="form-card__row">
              <label className="field">Full name<input name="name" autoComplete="name" required {...aria('name')} /><Err k="name" /></label>
              <label className="field">Email<input name="email" type="email" autoComplete="email" required {...aria('email')} /><Err k="email" /></label>
            </div>
            <div className="form-card__row">
              <label className="field">Country<input name="country" autoComplete="country-name" {...aria('country')} /><Err k="country" /></label>
              <label className="field">Service
                <select name="service" defaultValue="">
                  <option value="">Not sure yet</option>
                  {SERVICES.map(s => <option key={s.title}>{s.title}</option>)}
                </select>
              </label>
            </div>
            <label className="field">How can we help?<textarea name="message" rows={5} required {...aria('message')} /><Err k="message" /></label>
            {formError && <p role="alert" className="field__err">{formError}</p>}
            <button type="submit" disabled={status === 'sending'} className="btn btn--primary">
              {status === 'sending' ? 'Sending...' : 'Book a consultation'} <span className="btn__icon"><ArrowRight weight="bold" /></span>
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
