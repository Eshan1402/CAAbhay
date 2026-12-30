// Writes each page's finished HTML into dist, so search engines and link previews can read it without running JavaScript.
import { readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url), template = await readFile(new URL('index.html', dist), 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const swap = (html, find, to) => { if (!html.match(find)) throw new Error(`index.html has no ${find}`); return html.replace(find, () => to) }

for (const [path, file] of [['', 'index'], ['privacy', 'privacy'], ['terms', 'terms'], ['cookies', 'cookies'], ['notfound', '404']]) {
  globalThis.location = { pathname: `/${path}` }                       // site.js reads the page from here
  const p = await import(`../node_modules/.prerender/ssr.js?${file}`)  // a new query loads it afresh for each page
  if (!p.html.includes('<h1')) throw new Error(`${file} came out without its heading`)
  let out = template
  if (p.title) {
    out = swap(out, /<title>.*?<\/title>/, `<title>${esc(p.title)}</title>`)
    out = swap(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.description)}" />`)
  }
  const title = out.match(/<title>(.*?)<\/title>/)[1], about = out.match(/name="description" content="(.*?)"/)[1]
  const tags = p.url
    ? [`<link rel="canonical" href="${p.url}" />`, `<meta property="og:url" content="${p.url}" />`, `<meta property="og:title" content="${title}" />`, `<meta property="og:description" content="${about}" />`]
    : ['<meta name="robots" content="noindex" />']
  if (p.data) tags.push(`<script type="application/ld+json">${JSON.stringify(p.data).replace(/</g, '\\u003c')}</script>`)
  out = swap(out, '</head>', `  ${tags.join('\n    ')}\n  </head>`)
  await writeFile(new URL(`${file}.html`, dist), swap(out, '<div id="root"></div>', `<div id="root">${p.html}</div>`))
}
