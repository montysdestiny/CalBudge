// Tests for what Umami records (src/lib/umami.ts).
// Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { trackedUrl, utmQuery } from '../src/lib/umami.ts'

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

test('every page view records the path; only utm_ parameters are kept', () => {
  assert.equal(trackedUrl('/', ''), '/')
  assert.equal(trackedUrl('/tdee-calculator', '?weight=80&age=30'), '/tdee-calculator')
  assert.equal(trackedUrl('/', '?utm_source=instagram&utm_medium=bio&weight=80'), '/?utm_source=instagram&utm_medium=bio')
})
