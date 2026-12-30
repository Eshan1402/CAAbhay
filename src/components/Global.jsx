import { useEffect, useState } from 'react'
import { CITIES } from '../site'
import { offsetFromIndia } from '../lib/offset'
import Unfold from './Unfold'

const time = tz => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date())

// Choosing a city turns the globe until that city faces you; paper planes leave Delhi for all of them.
export default function Global() {
  const [, tick] = useState(0)
  const [at, setAt] = useState(0)
  useEffect(() => { const t = setInterval(() => tick(x => x + 1), 30000); return () => clearInterval(t) }, [])
  const [city, tz, lat, lon] = CITIES[at]
  return (
    <section id="global" className="section global">
      <div className="wrap global__grid">
        <div className="fig" data-fig="globe" data-at={`${lat},${lon}`} />
        <div>
        <Unfold as="h2" className="h2">Consultations by video, in your time zone.</Unfold>
        <p className="lead">Clients abroad work with us entirely online: secure document exchange, calls set across time zones, and Indian compliance handled while you are away.</p>
        <p className="global__now" aria-live="polite"><b>{time(tz)}</b><span>{city}<br />{offsetFromIndia(tz)}</span></p>
        <div className="global__cities" role="group" aria-label="Turn the globe to a city">
          {CITIES.map(([name], i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{name}</button>)}
        </div>
        </div>
      </div>
    </section>
  )
}
