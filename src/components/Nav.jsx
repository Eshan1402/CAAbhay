import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FIRM, LINKS, PAGE } from '../site'
import Button from './Button'
import Ripple from './Ripple'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hover, setHover] = useState('')
  const links = useRef(null), mark = useRef(null)
  const at = hover || active

  useEffect(() => {
    if (PAGE) return
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) setActive(LINKS.some(([, id]) => id === e.target.id) ? e.target.id : '')
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main > section').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  // The black tab slides to the hovered link, then back to the current one.
  useLayoutEffect(() => {
    const place = () => {
      const a = at && links.current.querySelector(`[data-id="${at}"]`), m = mark.current
      m.style.opacity = a ? 1 : 0
      if (a) { m.style.width = `${a.offsetWidth}px`; m.style.transform = `translateX(${a.offsetLeft}px)` }
    }
    place()
    const size = new ResizeObserver(place)                         // also runs when the web font arrives
    size.observe(links.current)
    return () => size.disconnect()
  }, [at])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const esc = e => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  const item = ([label, id, href]) => (
    <a key={id} data-id={id} href={href} className={at === id ? 'is-at' : ''} aria-current={active === id ? 'location' : undefined}
      onPointerEnter={() => setHover(id)} onFocus={() => setHover(id)} onBlur={() => setHover('')}>{label}</a>
  )
  const close = () => setOpen(false)

  return (
    <header className="header">
      <nav className="bar" aria-label="Primary">
        <Ripple />
        <a href={PAGE ? '/' : '#top'} className="brand" onClick={close}>{FIRM.name}<small>{FIRM.tagline}</small></a>
        <div ref={links} className="bar__links" onPointerLeave={() => setHover('')}>
          <i ref={mark} className="bar__mark" aria-hidden="true" />
          {LINKS.map(item)}
        </div>
        <Button href={PAGE ? '/#contact' : '#contact'} className="btn--sm btn--ink">Book a consultation</Button>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </nav>
      {open && (
        <div id="menu" className="menu">
          {[...LINKS, ['Contact', 'contact', PAGE ? '/#contact' : '#contact']].map(([label, id, href], i) => <a key={id} href={href} style={{ '--i': i }} onClick={close}>{label}</a>)}
        </div>
      )}
    </header>
  )
}
