import express from 'express'
import { appendFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { ORIGIN } from '../src/site.js'
import { mailEnquiry } from './mail.js'
import { validateEnquiry } from './validate.js'

const root = fileURLToPath(new URL('..', import.meta.url))
try { process.loadEnvFile(root + '.env') } catch (err) { if (err.code !== 'ENOENT') throw err }
if (!process.env.RESEND_API_KEY) console.warn('RESEND_API_KEY is not set: enquiries are saved but not emailed.')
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
    await mkdir(root + 'data', { recursive: true })
    await appendFile(root + 'data/enquiries.jsonl', JSON.stringify({ ...data, at: new Date().toISOString() }) + '\n')
    res.json({ ok: true })
    // The enquiry is already saved, so a failed email is only logged.
    mailEnquiry(data).catch(err => console.error('Enquiry saved but not emailed:', err.message))
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not save your enquiry. Please email us instead.' })
  }
})

if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => req.hostname === `www.${new URL(ORIGIN).hostname}` ? res.redirect(301, ORIGIN + req.originalUrl) : next())
  app.use(express.static(root + 'dist', { extensions: ['html'] }))
  app.get(['/privacy', '/terms', '/cookies'], (req, res) => res.redirect(301, req.path.replace(/\/+$/, '')))   // only /privacy/ and the like get this far
  app.use((_req, res) => res.status(404).sendFile(root + 'dist/404.html'))
}

const port = process.env.PORT || 5050
app.listen(port, () => console.log(`Server on http://localhost:${port}`))
