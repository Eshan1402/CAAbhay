import { useEffect, useState } from 'react'
import { CITIES } from '../site'
import { offsetFromIndia } from '../lib/offset'
import Unfold from './Unfold'

const time = tz => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date())

// Choosing a city turns the globe until that city faces you; paper planes leave Delhi for all of them.
export default function Global() {
  const [live, tick] = useState(0)                             // 0 in the built page, where no clock can be right
  const [at, setAt] = useState(0)
  useEffect(() => { const next = () => tick(x => x + 1), t = setInterval(next, 30000); next(); return () => clearInterval(t) }, [])
  const [city, tz, lat, lon] = CITIES[at]
  return (
    <section id="global" className="section global">
      <div className="wrap global__grid">
        <div className="fig" data-fig="globe" data-at={`${lat},${lon}`} />
        <div>
        <Unfold as="h2" className="h2">Consultations by video, in your time zone.</Unfold>
        <p className="lead">Clients abroad work with us entirely online: secure document exchange, calls set across time zones, and Indian compliance handled while you are away.</p>
        <p className="global__now" aria-live="polite"><b>{live ? time(tz) : '00:00'}</b><span>{city}<br />{live ? offsetFromIndia(tz) : '\u00a0'}</span></p>
        <div className="global__cities" role="group" aria-label="Turn the globe to a city">
          {CITIES.map(([name], i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{name}</button>)}
        </div>
        </div>
      </div>
    </section>
  )
}
