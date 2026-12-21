import { useEffect, useRef, useState } from 'react'
import { REASONS } from '../site'

const pad = n => String(n).padStart(2, '0')
const LEAD = 0.45 // start part-way in so the first reason is already written when the section pins

// "Four reasons, one signature": the section pins while you scroll. A row of ledger boxes gets ticked one per reason
// and the row turns copper at the end; each title rises word by word, then lifts away. Scroll writes --p, CSS does the rest.
export default function Reasons() {
  const track = useRef(null)
  const [p, setP] = useState(LEAD)
  const n = REASONS.length

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const r = track.current.getBoundingClientRect()
      setP(Math.min(n, Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))) * n + LEAD))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [n])

  const active = Math.min(n - 1, Math.floor(p))
  const on = p >= n - 0.25

  return (
    <section id="why" className="whyx" aria-labelledby="why-title">
      <div className="whyx__track" ref={track} style={{ '--n': n }}>
        <div className="whyx__stage" style={{ '--p': p.toFixed(3) }}>
          <div className="wrap whyx__grid">
            <div>
              <h2 className="h2" id="why-title">Four reasons, <span className="g">one signature.</span></h2>
              <div className={`whyx__switch${on ? ' is-on' : ''}`} aria-hidden="true">
                <div className="whyx__rail">
                  {REASONS.map((w, k) => (
                    <span key={w.title} className={`whyx__seg${p >= k + 0.5 ? ' is-lit' : ''}`}><svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span>
                  ))}
                  <span className="whyx__pen" />
                </div>
                <p className="whyx__state"><span className="off">{pad(active + 1)} / {pad(n)}</span><span className="on">All ticked.</span></p>
              </div>
            </div>
            <ol className="whyx__reasons">
              {REASONS.map((w, k) => (
                <li key={w.title} className={`whyx__reason${k === n - 1 ? ' is-last' : ''}`} style={{ '--l': Math.min(1, Math.max(0, p - k)).toFixed(3) }}>
                  <span className="whyx__ghost" aria-hidden="true">{pad(k + 1)}</span>
                  <h3 className="whyx__title">
                    {w.title.split(' ').map((word, i) => <span key={i} className="whyx__word" style={{ '--w': i }}><span>{word}</span></span>)}
                  </h3>
                  <p className="whyx__text">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="whyx__progress" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
