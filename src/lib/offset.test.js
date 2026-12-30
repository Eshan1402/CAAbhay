import test from 'node:test'
import assert from 'node:assert/strict'
import { offsetFromIndia } from './offset.js'

test('offset from India follows daylight saving and half hours', () => {
  const winter = new Date('2026-01-15T12:00:00Z'), summer = new Date('2026-07-15T12:00:00Z')
  assert.equal(offsetFromIndia('Europe/London', winter), '5 h 30 min behind India')
  assert.equal(offsetFromIndia('Europe/London', summer), '4 h 30 min behind India')
  assert.equal(offsetFromIndia('Asia/Singapore', winter), '2 h 30 min ahead of India')
  assert.equal(offsetFromIndia('Asia/Kolkata', winter), 'Same time as India')
})
