import { useEffect } from 'react'
import { FIRM } from '../site'
import { UPDATED } from '../legal'

export default function Legal({ title, intro, parts }) {
  useEffect(() => { document.title = `${title} | ${FIRM.name}` }, [title])
  return (
    <main id="main" className="legal wrap">
      <article className="legal__sheet">
        <h1 className="h1">{title}</h1>
        <p className="legal__intro">{intro}</p>
        {parts.map(([head, text]) => (
          <section key={head}><h2 className="h3">{head}</h2><div>{text.map(t => <p key={t}>{t}</p>)}</div></section>
        ))}
        <p className="legal__date">Last updated {UPDATED}</p>
      </article>
    </main>
  )
}
