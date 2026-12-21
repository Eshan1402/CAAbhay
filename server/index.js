import express from 'express'
import { appendFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { validateEnquiry } from './validate.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const app = express()
// Behind Nginx on the same machine: take the visitor IP from X-Forwarded-For, but only when the request comes from localhost.
app.set('trust proxy', 'loopback')
app.use(express.json({ limit: '20kb' }))

// shortcut: in-memory per-IP limit, resets on restart; use a shared store if you run several instances.
const hits = new Map()
app.post('/api/contact', async (req, res) => {
  const now = Date.now(), recent = (hits.get(req.ip) || []).filter(t => now - t < 3600_000)
  if (recent.length >= 5) return res.status(429).json({ error: 'Too many requests. Please try again later.' })
  hits.set(req.ip, [...recent, now])

  const { data, errors } = validateEnquiry(req.body)
  if (errors) return res.status(400).json({ errors })
  try {
    // shortcut: enquiries go to data/enquiries.jsonl; hook up email/CRM before going live.
    await mkdir(root + 'data', { recursive: true })
    await appendFile(root + 'data/enquiries.jsonl', JSON.stringify({ ...data, at: new Date().toISOString() }) + '\n')
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not save your enquiry. Please email us instead.' })
  }
})

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(root + 'dist'))
  app.get('/{*splat}', (_req, res) => res.sendFile(root + 'dist/index.html'))
}

const port = process.env.PORT || 5050
app.listen(port, () => console.log(`Server on http://localhost:${port}`))
