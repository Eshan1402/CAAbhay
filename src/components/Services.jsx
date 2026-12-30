import { useEffect, useRef, useState } from 'react'
import { SERVICES } from '../site'
import { reduceMotion, useScrub } from '../lib/motion'

// The section stays put while scrolling leafs through the files; the buttons jump straight to one.
export default function Services() {
  const ref = useRef(null), tabs = useRef(null)
  const [at, setAt] = useState(0)
  const n = SERVICES.length
  useScrub(ref, p => setAt(Math.min(n - 1, Math.floor(p * n))), 'top top', 'bottom bottom')

  useEffect(() => { const el = tabs.current, b = el.children[at]; el.scrollTo({ left: b.offsetLeft - (el.clientWidth - b.offsetWidth) / 2 }) }, [at])

  function open(i) {
    setAt(i)
    const el = ref.current
    if (!reduceMotion) scrollTo(0, el.getBoundingClientRect().top + scrollY + (i + .5) / n * (el.offsetHeight - innerHeight))
  }
  function keys(e) {
    const i = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: n - 1 }[e.key]
    if (i === undefined) return
    e.preventDefault(); open((i + n) % n); tabs.current.children[(i + n) % n].focus({ preventScroll: true })
  }
  return (
    <section id="services" ref={ref} className="services">
      <div className="services__stage wrap">
        <h2 className="h2">Seven services, one partner accountable.</h2>
        <div className="fig" data-fig="files" data-v={at} />
        <div className="services__panels">
          {SERVICES.map((s, i) => (
            <div key={s.title} id={`svc-${i}`} role="tabpanel" aria-labelledby={`tab-${i}`} className={i === at ? 'is-on' : ''}>
              <div><h3 className="h3">{s.title}</h3><p>{s.text}</p></div>
              <ul>{s.includes.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <div ref={tabs} className="services__tabs" role="tablist" aria-label="Services" onKeyDown={keys}>
          {SERVICES.map((s, i) => <button key={s.title} id={`tab-${i}`} type="button" role="tab" aria-selected={i === at} aria-controls={`svc-${i}`} tabIndex={i === at ? 0 : -1} onClick={() => open(i)}>{s.title}</button>)}
        </div>
      </div>
    </section>
  )
}
