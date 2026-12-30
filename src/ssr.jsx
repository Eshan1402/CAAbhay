// Run at build time by scripts/prerender.js: one page's finished HTML and the search tags for its <head>.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { LEGAL } from './legal'
import { FIRM, ORIGIN, PAGE, SERVICES } from './site'

export const html = renderToString(<App />)

const page = LEGAL[PAGE]
export const title = page && `${page.title} | ${FIRM.name}`            // the home page keeps the ones in index.html
export const description = page?.intro
export const url = PAGE === 'notfound' ? null : `${ORIGIN}/${PAGE}`

const me = { '@id': `${ORIGIN}/#abhay-agarwal` }
export const data = PAGE ? null : {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: FIRM.name, inLanguage: 'en', publisher: me },
    {
      '@type': 'Person', ...me, name: 'Abhay Agarwal', honorificPrefix: 'CA', jobTitle: FIRM.tagline, url: `${ORIGIN}/`,
      email: FIRM.email, telephone: FIRM.phone.replace(/\s/g, ''),
      makesOffer: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text, provider: me } })),
    },
  ],
}
