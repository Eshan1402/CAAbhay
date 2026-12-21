import { useEffect, useRef } from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import { DEADLINES } from '../site'
import { reduceMotion } from '../lib/motion'
import { Mark } from './Nav'

const TILT = [-3, 2.4, -1.6, 3.2] // resting angle of each paper, so the pile looks hand-placed

function Stamp({ date }) {
  return (
    <svg className="stamp" viewBox="0 0 220 110" aria-hidden="true">
      <rect x="6" y="6" width="208" height="98" rx="12" className="stamp__outer" />
      <rect x="14" y="14" width="192" height="82" rx="7" className="stamp__inner" />
      <text x="110" y="58" className="stamp__big">FILED</text>
      <text x="110" y="84" className="stamp__small">BEFORE {date.toUpperCase()}</text>
    </svg>
  )
}

// Rough ink edges for the stamps (SVG displacement + noise gaps), defined once.
function InkFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="ink-rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="1" seed="3" result="g" />
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.55" result="gaps" />
        <feComposite in="d" in2="gaps" operator="in" />
      </filter>
    </svg>
  )
}

// The compliance year as a pile of notices: each lands as you scroll (reversible), then gets stamped FILED.
export default function Deadlines() {
  const section = useRef(null)

  useEffect(() => {
    if (reduceMotion) return
    const el = section.current
    const papers = [...el.querySelectorAll('.notice')]
    let raf = 0
    const paint = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const t = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))) * (papers.length + 0.4)
      papers.forEach((p, i) => {
        const local = Math.min(1, Math.max(0, t - i))
        p.style.setProperty('--e', (1 - (1 - Math.min(1, local * 1.45)) ** 3).toFixed(4))
        p.classList.toggle('is-stamped', local >= 0.72)
        p.classList.toggle('is-buried', t - i > 1.6)
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint) }
    paint()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="calendar" ref={section} className={`stamped dark${reduceMotion ? ' stamped--static' : ''}`} style={{ '--n': DEADLINES.length }} aria-labelledby="cal-title">
      <InkFilter />
      <div className="stamped__sticky">
        <div className="wrap stamped__inner">
          <div>
            <h2 className="h2" id="cal-title">Every due date, <span className="g">filed before it lands.</span></h2>
            <p className="lead">We keep a compliance calendar for each entity you own, so returns go in early and notices stay rare.</p>
            <p className="stamped__note">Usual statutory dates. Extensions are notified by the government from time to time.</p>
            <a href="#contact" className="text-link">Get your calendar set up <ArrowRight aria-hidden="true" /></a>
          </div>
          <ol className="stamped__pile">
            {DEADLINES.map((u, i) => (
              <li key={u.label} className={`notice${reduceMotion ? ' is-stamped' : ''}`} style={{ '--tilt': `${TILT[i]}deg`, '--i': i, zIndex: i + 1 }}>
                <div className="notice__paper">
                  <header className="notice__head"><span>Compliance calendar</span><span>No. {String(i + 1).padStart(2, '0')}</span></header>
                  <p className="notice__act">{u.act}</p>
                  <p className="notice__date">{u.label}</p>
                  <h3 className="notice__title">{u.title}</h3>
                  <div className="notice__rules" aria-hidden="true" />
                  <footer className="notice__foot"><Mark /><span>Partner reviewed</span></footer>
                  <div className="notice__stamp"><Stamp date={u.label} /><span className="sr-only">Filed on time</span></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
