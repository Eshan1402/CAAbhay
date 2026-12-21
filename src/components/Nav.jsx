import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from '@phosphor-icons/react'
import { FIRM } from '../site'

const LINKS = [['Why us', 'why'], ['Services', 'services'], ['Calendar', 'calendar'], ['Approach', 'approach'], ['Global', 'global']]

export function Mark() {
  return <span className="mark" aria-hidden="true"><span className="mark__ini">AA</span><svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8" /></svg></span>
}

// Header background is its own scene: drifting copper aurora under frosted glass, a light sheen that sweeps across,
// and a ledger rule along the bottom that fills with page progress. An underline slides to the hovered or current link.
export default function Nav() {
  const header = useRef(null)
  const links = useRef({})
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const [hover, setHover] = useState(null)
  const [pill, setPill] = useState(null)

  useEffect(() => {
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
      header.current.style.setProperty('--sp', s.progress.toFixed(4))
      setSolid(s.scroll() > 40)
    } })
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActive(LINKS.some(([, id]) => id === e.target.id) ? e.target.id : '')
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main > section').forEach(el => io.observe(el))
    return () => { st.kill(); io.disconnect() }
  }, [])

  const target = hover ?? active
  useLayoutEffect(() => {
    const el = links.current[target]
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null)
  }, [target])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header ref={header} className={`header${solid || open ? ' is-solid' : ' dark'}`}>
      <div className="header__bg" aria-hidden="true">
        <span className="header__aurora" /><span className="header__aurora header__aurora--2" />
        <span className="header__sheen" />
        <span className="header__rule"><span className="header__rule-fill" /></span>
      </div>
      <nav className="wrap header__inner" aria-label="Primary">
        <a href="#top" className="brand" aria-label={`${FIRM.name}, back to top`}>
          <Mark />
          <span className="brand__text"><b>{FIRM.name}</b><small>{FIRM.tagline}</small></span>
        </a>
        <ul className="header__nav" onMouseLeave={() => setHover(null)}>
          {pill && <li aria-hidden="true" className="header__pill" style={{ '--x': `${pill.x}px`, '--w': `${pill.w}px` }} />}
          {LINKS.map(([label, id]) => (
            <li key={id}>
              <a ref={el => (links.current[id] = el)} href={`#${id}`} className={active === id ? 'is-active' : ''}
                aria-current={active === id ? 'location' : undefined} onMouseEnter={() => setHover(id)} onFocus={() => setHover(id)} onBlur={() => setHover(null)}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn--primary btn--sm header__cta">Book a consultation <span className="btn__icon"><ArrowRight weight="bold" /></span></a>
        <button type="button" className={`burger${open ? ' is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
      {open && (
        <div id="menu" className="menu">
          <ul>
            {[...LINKS, ['Contact', 'contact']].map(([label, id], i) => (
              <li key={id} style={{ '--d': i }}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn--primary" style={{ '--d': LINKS.length + 1 }}>Book a consultation</a>
        </div>
      )}
    </header>
  )
}
