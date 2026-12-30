import { useRef, useState } from 'react'
import { CheckCircle, EnvelopeSimple, Phone } from '@phosphor-icons/react'
import { FIRM, SERVICES } from '../site'
import { useScrub } from '../lib/motion'
import Button from './Button'
import Unfold from './Unfold'

export default function Contact() {
  const card = useRef(null)
  useScrub(card, p => card.current.style.setProperty('--in', p.toFixed(3)), 'top bottom', 'top 45%')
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
    <section id="contact" className="contact">
      <div className="wrap contact__grid">
        <div>
          <Unfold as="h2" className="h2">Let us look at your numbers together.</Unfold>
          <p className="lead">Tell us what you need. We reply within one working day to arrange a free 30-minute consultation.</p>
          <p className="contact__lines">
            <a href={`mailto:${FIRM.email}`}><EnvelopeSimple aria-hidden="true" />{FIRM.email}</a>
            <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`}><Phone aria-hidden="true" />{FIRM.phone}</a>
          </p>
          <div className="fig" data-fig="desk" data-v={status === 'sent' ? 1 : 0} />
        </div>

        <div ref={card} className="card">{status === 'sent' ? (
          <div role="status" className="form">
            <CheckCircle size={48} aria-hidden="true" />
            <p className="form__done">Thank you.</p>
            <p>Your enquiry is in. We will be in touch within one working day.</p>
          </div>
        ) : (
          <form method="post" action="/api/contact" onSubmit={submit} noValidate className="form">
            <div className="form__row">
              <label className="field">Full name<input name="name" autoComplete="name" required {...aria('name')} /><Err k="name" /></label>
              <label className="field">Email<input name="email" type="email" autoComplete="email" required {...aria('email')} /><Err k="email" /></label>
            </div>
            <div className="form__row">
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
            <Button as="button" type="submit" disabled={status === 'sending'} className="btn--ink">{status === 'sending' ? 'Sending...' : 'Book a consultation'}</Button>
          </form>
        )}</div>
      </div>
    </section>
  )
}
