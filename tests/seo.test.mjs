// Tests for the coach SEO pages (src/lib/coachSeo.ts, src/lib/integrations.ts): every link,
// related guide and download points at something that exists, and every page has a rewrite.
// Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { PAGES } from '@/lib/pages'
import { ARTICLES, findArticle } from '@/lib/articles'
import { PRO_IN_HUB } from '@/lib/coachSeo'
import { INTEGRATIONS } from '@/lib/integrations'

const paths = new Set(PAGES.map(p => p.path))
const coach = ARTICLES.filter(a => a.coach)
const text = a => [a.shortAnswer, ...a.body.map(b => b.p ?? b.tip ?? (b.list ?? []).join(' ') ?? ''), ...a.faqs.map(f => f.a)].join(' ')

test('coach pages: every internal link goes to a real page', () => {
  for (const a of coach) {
    for (const [, href] of text(a).matchAll(/\]\((\/[^)#]*)/g)) assert.ok(paths.has(href), `${a.slug} links to missing ${href}`)
    assert.ok(paths.has(a.calculator.path.split('#')[0]), `${a.slug} CTA goes to missing ${a.calculator.path}`)
  }
})

test('coach pages: related guides and hub extras exist', () => {
  for (const a of coach) for (const r of a.related) assert.ok(findArticle(r), `${a.slug} relates to missing ${r}`)
  for (const list of Object.values(PRO_IN_HUB)) for (const s of list) assert.ok(findArticle(s), `hub lists missing ${s}`)
})

test('templates: every download file is in public/', () => {
  for (const a of coach) for (const d of a.downloads ?? []) assert.ok(fs.existsSync(`public${d.href}`), `${a.slug}: missing ${d.href}`)
})

test('integrations: one page per record, unique slugs', () => {
  const slugs = INTEGRATIONS.map(i => i.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const s of slugs) assert.ok(paths.has(`/integrations/${s}`), `no page for ${s}`)
})

test('every page has a vercel.json rewrite', () => {
  const { rewrites } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
  for (const p of PAGES) if (p.path !== '/') assert.ok(rewrites.some(r => r.source === p.path && r.destination === `${p.path}.html`), p.path)
})

test('spanish pages: each has an English original, and Spanish links stay in Spanish', () => {
  const es = ARTICLES.filter(a => a.lang === 'es')
  assert.ok(es.length > 0)
  for (const a of es) {
    assert.ok(findArticle(a.en), `${a.slug}: missing English page ${a.en}`)
    for (const [, href] of text(a).matchAll(/\]\((\/[^)#]*)/g)) assert.ok(href.startsWith('/es/'), `${a.slug} links to English ${href}`)
    for (const r of a.related) assert.equal(findArticle(r)?.lang, 'es', `${a.slug} relates to non-Spanish ${r}`)
  }
})
