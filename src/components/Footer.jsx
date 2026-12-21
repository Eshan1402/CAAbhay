import { FIRM } from '../site'
import { Mark } from './Nav'

const LINKS = [['Why us', 'why'], ['Services', 'services'], ['Calendar', 'calendar'], ['Approach', 'approach'], ['Global', 'global'], ['Contact', 'contact']]

export default function Footer() {
  return (
    <footer className="footer dark">
      <div className="footer__bg" aria-hidden="true">
        <span className="footer__glow" /><span className="footer__glow footer__glow--2" />
      </div>
      <div className="wrap footer__top">
        <a href="#top" className="brand"><Mark /><span className="brand__text"><b>{FIRM.name}</b><small>{FIRM.tagline}</small></span></a>
        <nav aria-label="Footer">{LINKS.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
      </div>
      <p className="wrap footer__word" aria-hidden="true">Balanced.</p>
      <div className="wrap footer__bottom">
        <p>{FIRM.tagline}, {FIRM.city}. Advising clients worldwide.</p>
        <p>&copy; {new Date().getFullYear()} {FIRM.name}</p>
      </div>
    </footer>
  )
}
