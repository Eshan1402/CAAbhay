import { ShieldCheck, Receipt, Invoice, Globe, Buildings, ChartLineUp, Check } from '@phosphor-icons/react'
import { SERVICES } from '../site'
import Reveal from './Reveal'

const ICONS = [ShieldCheck, Receipt, Invoice, Globe, Buildings, ChartLineUp]

// Bento of six practices; the pointer position lights each card from where the cursor is.
export default function Services() {
  const spot = e => {
    const c = e.target.closest('.svc')
    if (!c) return
    const r = c.getBoundingClientRect()
    c.style.setProperty('--mx', `${e.clientX - r.left}px`)
    c.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <section id="services" className="section">
      <span className="ghost-word" aria-hidden="true">Practice</span>
      <div className="wrap">
        <Reveal as="h2" className="h2">Six practices, <span className="g">one partner accountable.</span></Reveal>
        <Reveal as="p" i={1} className="lead">From a single return to a group restructuring, every engagement is scoped, priced and staffed before work begins.</Reveal>
        <ul className="svc-grid" onPointerMove={spot}>
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <Reveal as="li" key={s.title} i={i % 3} className={`svc${i === 0 ? ' svc--lead' : ''}`}>
                {i === 0 && <img className="svc__img" src={`https://picsum.photos/seed/${s.img}/900/700`} alt="" loading="lazy" />}
                <span className="icon-tile"><Icon weight="duotone" aria-hidden="true" /></span>
                <h3 className="h3">{s.title}</h3>
                <p>{s.text}</p>
                <ul className="svc__inc">
                  {s.includes.map(t => <li key={t}><Check weight="bold" aria-hidden="true" />{t}</li>)}
                </ul>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
