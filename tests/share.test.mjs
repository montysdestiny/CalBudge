import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NETWORKS, shareUrl } from '../src/lib/shareLinks.ts';

test('share: links point at calbudge.com and carry utm tags', () => {
  const u = new URL(shareUrl('/tdee-calculator?x=1', 'whatsapp'));
  assert.equal(u.origin + u.pathname, 'https://calbudge.com/tdee-calculator');
  assert.equal(u.searchParams.get('utm_source'), 'whatsapp');
  assert.equal(u.searchParams.get('utm_medium'), 'share');
});

test('share: every network link is https or mailto and contains the encoded page address', () => {
  const url = shareUrl('/pro', 'x');
  for (const n of NETWORKS) {
    const href = n.href(url, 'CalBudge Pro & more');
    assert.match(href, /^(https:\/\/|mailto:)/, n.id);
    assert.ok(href.includes(encodeURIComponent(url)) || href.includes(encodeURIComponent(`CalBudge Pro & more ${url}`)) || href.includes(encodeURIComponent(`CalBudge Pro & more\n\n${url}`)), n.id);
  }
});
