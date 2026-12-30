import test from 'node:test'
import assert from 'node:assert/strict'
import { FORMS, N, STRIDE } from './forms.js'
import { H, sheet } from './paper.js'
import { SERVICES } from '../site.js'

const area = s => { let sum = 0; for (let i = 0; i < s.length; i += 9) { const [a, b, c] = [0, 3, 6].map(j => s.slice(i + j, i + j + 3)), u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]); sum += Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) / 2 } return sum }

test('folding never stretches or tears the sheet', () => {
  const states = sheet()
  assert.equal(states.length, 5)
  for (const s of states) assert.ok(Math.abs(area(s) - 2 * H) < .02, `area ${area(s)}`)
  assert.ok(Math.max(...states[4].filter((_, i) => i % 3 === 0)) < .45, 'the plane is narrower than the sheet')
})

test('every scene gives every sheet a real position', () => {
  const o = new Float32Array(N * STRIDE)
  for (const [name, form] of Object.entries(FORMS)) for (const v of [0, .5, 1, 5]) for (const t of [0, 7.3]) {
    form(o, t, v, 1.6)
    assert.ok(o.every(Number.isFinite), `${name} at v=${v}`)
    for (let k = 0; k < N; k++) assert.ok(Math.abs(Math.hypot(...o.slice(k * STRIDE + 4, k * STRIDE + 8)) - 1) < 1e-3, `${name} sheet ${k} is turned properly`)
  }
})

test('every service has its own document at the front of its file', () => {
  const o = new Float32Array(N * STRIDE), n = SERVICES.length
  FORMS.files(o, 0, 0)
  const docs = Array.from({ length: n }, (_, k) => o[k * STRIDE + 11])
  assert.equal(new Set(docs).size, n)
  assert.ok(docs.every(d => d > 0 && d < 9 && d !== 7), docs.join())
})
