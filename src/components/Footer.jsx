import { FIRM, LINKS, LEGAL_LINKS, PAGE } from '../site'
import Ripple from './Ripple'

export default function Footer() {
  const link = ([label, id, href]) => <a key={id} href={href} aria-current={PAGE === id ? 'page' : undefined}>{label}</a>
  return (
    <footer className="footer">
      <div className="footer__sheet">
        <Ripple large />
        <div className="footer__row">
          <div>
            <p className="footer__name">{FIRM.name}</p>
            <p>{FIRM.tagline}, {FIRM.city}. Advising clients worldwide.</p>
          </div>
          <p className="footer__contact">
            <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
            <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`}>{FIRM.phone}</a>
          </p>
        </div>
        <div className="footer__row footer__end">
          <nav aria-label="Footer">{[...LINKS, ['Contact', 'contact', PAGE ? '/#contact' : '#contact']].map(link)}</nav>
          <nav aria-label="Legal">{LEGAL_LINKS.map(link)}</nav>
        </div>
        <p className="footer__copy">&copy; {new Date().getFullYear()} {FIRM.name}</p>
      </div>
    </footer>
  )
}
