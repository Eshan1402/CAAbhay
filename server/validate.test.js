import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateEnquiry } from './validate.js'

test('accepts a valid enquiry and trims it', () => {
  const r = validateEnquiry({ name: ' Riya ', email: 'r@x.com', message: 'Need help with GST filing.' })
  assert.equal(r.data.name, 'Riya')
  assert.equal(r.errors, undefined)
})

test('rejects bad email, short message and non-string input', () => {
  const r = validateEnquiry({ name: ['x'], email: 'nope', message: 'hi' })
  assert.deepEqual(Object.keys(r.errors).sort(), ['email', 'message', 'name'])
})
