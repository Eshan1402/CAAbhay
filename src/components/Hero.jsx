import { useRef } from 'react'
import { useScrub } from '../lib/motion'
import Button from './Button'

const part = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))).toFixed(3)

export default function Hero() {
  const ref = useRef(null)
  useScrub(ref, p => { ref.current.style.setProperty('--out', part(p, .08, .34)); ref.current.style.setProperty('--next', part(p, .55, .75)) }, 'top top', 'bottom bottom')
  return (
    <section id="top" ref={ref} className="hero">
      <span id="stacked" className="hero__mark" aria-hidden="true" />
      <div className="hero__stage">
        <div className="fig" data-fig="storm" />
        <div className="hero__one">
          <h1 className="h1"><span>Books that balance. </span><span>Advice that travels.</span></h1>
          <p className="lead">Chartered Accountant in India for audit, tax, GST and CFO advisory, working with founders, families and NRIs worldwide.</p>
          <div className="hero__cta">
            <Button href="#contact">Book a consultation</Button>
            <a href="#services" className="link">See services</a>
          </div>
        </div>
        <div className="hero__two wrap">
          <p className="h2">You send the paperwork. We put it in order.</p>
          <div className="fig" data-fig="stack" data-from="stacked" />
        </div>
      </div>
    </section>
  )
}
