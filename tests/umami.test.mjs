// Tests for the UTM-only Umami tracking (src/lib/umami.ts).
// Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { utmQuery } from '../src/lib/umami.ts'

test('keeps only utm_ parameters', () => {
  assert.equal(
    utmQuery('?utm_source=sellbird&ref=x&utm_medium=email&utm_campaign=coach_research'),
    '?utm_source=sellbird&utm_medium=email&utm_campaign=coach_research',
  )
})

test('no utm_ parameters means nothing to track', () => {
  assert.equal(utmQuery(''), '')
  assert.equal(utmQuery('?ref=x&weight=80'), '')
})
