import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PROCESS } from '../site'
import Reveal from './Reveal'

// The audit trail: a copper rule draws down the list with scroll, and each step ticks on as the rule reaches it.
export default function Process() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.trail__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.trail', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray('.trail__step').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 60%', toggleClass: 'is-on' }))
    })
    gsap.matchMedia().add('(prefers-reduced-motion: reduce)', () => { gsap.utils.toArray('.trail__step').forEach(el => el.classList.add('is-on')) })
  }, { scope: ref })

  return (
    <section id="approach" ref={ref} className="section section--alt">
      <div className="wrap trail-grid">
        <div className="trail-grid__head">
          <Reveal as="h2" className="h2">How an engagement <span className="g">actually runs.</span></Reveal>
          <Reveal as="p" i={1} className="lead">Five steps, the same for a salaried professional abroad as for a growing private company.</Reveal>
        </div>
        <ol className="trail">
          <span className="trail__line" aria-hidden="true"><span className="trail__fill" /></span>
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="trail__step">
              <span className="trail__dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span>
              <span className="trail__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3">{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
