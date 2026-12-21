import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowRight } from '@phosphor-icons/react'

const ROWS = [['Sales', null, 48.6], ['Purchases', 31.2, null], ['Salaries', 9.75, null], ['GST payable', null, 2.35], ['Bank', 10, null]]
const DR = ROWS.reduce((s, r) => s + (r[1] || 0), 0)
const CR = ROWS.reduce((s, r) => s + (r[2] || 0), 0)
const fmt = v => v.toFixed(2)
const WORDS = ['Books', 'that', 'balance.', 'Advice', 'that', 'travels.']

// On load the trial balance fills row by row, the totals count up to the same figure and the switch clicks to Balanced.
// Scrolling away, the content drifts up and fades while the photo parallaxes behind it.
export default function Hero() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const card = ref.current.querySelector('.ledger')
      card.classList.remove('is-on')
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__word > span', { yPercent: 120, rotate: 6, duration: 1.1, stagger: 0.06 })
        .from('.hero__in', { y: 24, opacity: 0, filter: 'blur(6px)', duration: 0.9, stagger: 0.1 }, '-=0.7')
        .from(card, { y: 60, opacity: 0, rotateX: 12, duration: 1.2 }, '-=0.9')
        .from('.ledger__row', { opacity: 0, x: -16, duration: 0.5, stagger: 0.09 }, '-=0.6')
      ref.current.querySelectorAll('[data-v]').forEach(el => {
        const o = { v: 0 }
        tl.to(o, { v: +el.dataset.v, duration: 1.2, ease: 'power2.out', onUpdate: () => (el.textContent = fmt(o.v)) }, 1.2)
      })
      tl.call(() => card.classList.add('is-on'), null, '>-0.1')
      gsap.to('[data-fx=content]', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('[data-fx=bg]', { yPercent: 25, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, { scope: ref })

  return (
    <section id="top" ref={ref} className="hero dark">
      <div className="hero__bg" data-fx="bg" aria-hidden="true">
        <img src="https://picsum.photos/seed/cityfinance/1920/1080" alt="" fetchPriority="high" />
      </div>
      <div className="wrap hero__grid" data-fx="content">
        <div>
          <h1 className="hero__title">
            {WORDS.map((w, i) => <Fragment key={i}><span className={`hero__word${i === 2 || i === 5 ? ' g' : ''}`}><span>{w}</span></span>{i === 2 && <br />}</Fragment>)}
          </h1>
          <p className="lead hero__in">Audit, tax, GST and CFO advisory from a practising Chartered Accountant, for founders, families and NRIs worldwide.</p>
          <div className="hero__ctas hero__in">
            <a href="#contact" className="btn btn--primary">Book a consultation <span className="btn__icon"><ArrowRight weight="bold" /></span></a>
            <a href="#services" className="btn btn--outline">Explore services</a>
          </div>
        </div>

        <figure className="ledger is-on" aria-label={`Illustrative trial balance: debits and credits both total ${fmt(DR)} lakh, so the books balance.`}>
          <div aria-hidden="true">
            <header className="ledger__head"><span>Trial balance</span><span>Rs. lakh</span></header>
            <div className="ledger__row ledger__row--h"><span>Account</span><span>Debit</span><span>Credit</span></div>
            {ROWS.map(([a, d, c]) => (
              <div key={a} className="ledger__row">
                <span>{a}</span>
                <span>{d != null && <span data-v={d}>{fmt(d)}</span>}</span>
                <span>{c != null && <span data-v={c}>{fmt(c)}</span>}</span>
              </div>
            ))}
            <div className="ledger__row ledger__row--t"><span>Total</span><span data-v={DR}>{fmt(DR)}</span><span data-v={CR}>{fmt(CR)}</span></div>
            <div className="ledger__foot">
              <span className="tickbox"><svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span>
              <span className="ledger__state"><span className="off">Reconciling</span><span className="on">Balanced</span></span>
              <span className="ledger__note">Illustration</span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
