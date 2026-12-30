import { REASONS } from '../site'
import Unfold from './Unfold'

export default function Reasons() {
  return (
    <section id="why" className="section why">
      <div className="why__spine"><div className="fig" data-fig="spiral" /></div>
      <div className="wrap">
        <Unfold as="h2" className="h2">Four reasons, one signature.</Unfold>
        <ul className="why__list">{REASONS.map(r => <Unfold as="li" key={r.title}><h3 className="h3">{r.title}</h3><p>{r.text}</p></Unfold>)}</ul>
      </div>
    </section>
  )
}
