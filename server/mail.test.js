import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mailEnquiry } from './mail.js'
import { FIRM } from '../src/site.js'

const enquiry = { name: 'Riya\nShah', email: 'r@x.com', country: '', service: 'Direct Tax', message: 'Need help with a notice.' }

test('emails the enquiry to the firm, with replies going to the visitor', async t => {
  const f = t.mock.method(globalThis, 'fetch', async () => new Response('{}'))
  await mailEnquiry(enquiry, 'key')
  const sent = JSON.parse(f.mock.calls[0].arguments[1].body)
  assert.equal(sent.to, FIRM.email)
  assert.deepEqual(sent.reply_to, ['r@x.com'])
  assert.equal(sent.subject, 'Website enquiry from Riya Shah')
  assert.match(sent.text, /Direct Tax[^]*Need help with a notice\./)
})

test('reports a missing key and a refused email', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('no', { status: 403 }))
  await assert.rejects(mailEnquiry(enquiry, ''), /not set/)
  await assert.rejects(mailEnquiry(enquiry, 'key'), /403/)
})
