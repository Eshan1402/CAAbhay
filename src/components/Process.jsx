import { useEffect, useRef, useState } from 'react'
import { PROCESS } from '../site'
import { reduceMotion, useScrub } from '../lib/motion'

function Step({ title, text, on, onRead }) {
  const ref = useRef(null)
  const phone = typeof window !== 'undefined' && innerWidth < 900                              // there the paper takes the upper half
  useScrub(ref, onRead, phone ? 'top 86%' : 'top 62%', phone ? 'top 53%' : 'bottom 38%')
  return <li ref={ref} className={on ? 'is-on' : ''}><h3 className="h3">{title}</h3><p>{text}</p></li>
}

// One sheet of paper gets a fold for every stage, and flies at the last one.
export default function Process() {
  const [at, setAt] = useState(0)
  useEffect(() => { if (reduceMotion) setAt(PROCESS.length) }, [])
  return (
    <section id="approach" className="section approach">
      <div className="wrap approach__grid">
        <div>
          <h2 className="h2">How an engagement runs.</h2>
          <div className="fig" data-fig="fold" data-v={at} />
        </div>
        <ol>{PROCESS.map(([title, text], i) => <Step key={title} title={title} text={text} on={at === i + 1} onRead={p => { if (p > 0 && p < 1) setAt(i + 1) }} />)}</ol>
      </div>
    </section>
  )
}
