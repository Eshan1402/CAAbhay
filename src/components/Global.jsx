import { useEffect, useState } from 'react'
import { CITIES } from '../site'
import Reveal from './Reveal'

const time = tz => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date())

// Live local time in the cities our clients work from, on a slow belt that pauses on hover.
export default function Global() {
  const [, tick] = useState(0)
  useEffect(() => { const t = setInterval(() => tick(x => x + 1), 30000); return () => clearInterval(t) }, [])
  const Row = ({ hidden }) => CITIES.map(([city, tz]) => (
    <li key={city + hidden} className="clock" aria-hidden={hidden || undefined}>
      <span className="clock__time">{time(tz)}</span><span className="clock__city">{city}</span>
    </li>
  ))
  return (
    <section id="global" className="section global">
      <div className="wrap">
        <Reveal as="h2" className="h2">Consultations by video, <span className="g">in your time zone.</span></Reveal>
        <Reveal as="p" i={1} className="lead">Clients abroad work with us entirely online: secure document exchange, calls scheduled across time zones, and Indian compliance handled while you are away.</Reveal>
      </div>
      <div className="belt" aria-label="Current local time in cities where we advise clients">
        <ul className="belt__track"><Row hidden={false} /><Row hidden /></ul>
      </div>
    </section>
  )
}
