import test from 'node:test';
import assert from 'node:assert/strict';
import { siteHead, canonicalUrl, robotsTxt, rssItems } from '../lib/site-head.mjs';
import { SITES } from '../lib/sites.mjs';

const page = (head) => `<html><head><title>T</title>${head}</head><body></body></html>`;

test('canonical addresses follow the site that owns the page', () => {
  assert.equal(canonicalUrl('index.html'), 'https://thefederatedrepublic.org/');
  assert.equal(canonicalUrl('torenthia.html'), 'https://torenthia.org/torenthia.html');
  assert.equal(canonicalUrl('scenarios.html'), 'https://thefederatedrepublic.org/scenarios.html');
  assert.equal(canonicalUrl('torenthia-nrs-053.html'), 'https://torenthia.org/torenthia-nrs-053.html');
  assert.equal(canonicalUrl('404.html'), null);
});

test('framework pages get a canonical, preview card and no feed link', () => {
  const out = siteHead(page('<meta name="description" content="D">'), 'scenarios.html');
  assert.match(out, /rel="canonical" href="https:\/\/thefederatedrepublic.org\/scenarios.html"/);
  assert.match(out, /og:image" content="https:\/\/thefederatedrepublic.org\/seal-share.png"/);
  assert.match(out, /og:title" content="T"/);
  assert.match(out, /og:description" content="D"/);
  assert.doesNotMatch(out, /rss\+xml/);
});

test('Torenthia records get their blurb as description and a feed link; own tags are kept', () => {
  const out = siteHead(page('<link rel="canonical" href="x.html"><meta property="og:image" content="y.png">'), 'torenthia-nrs-001.html', { blurb: 'A "b" & c' });
  assert.match(out, /name="description" content="A &quot;b&quot; &amp; c"/);
  assert.match(out, /application\/rss\+xml/);
  assert.equal((out.match(/rel="canonical"/g) || []).length, 1);
  assert.equal((out.match(/og:image"/g) || []).length, 1);
});

test('every page, 404 included, loads Vercel Web Analytics once', () => {
  for (const rel of ['scenarios.html', 'torenthia-nrs-001.html', '404.html']) {
    const out = siteHead(page(''), rel);
    assert.equal((out.match(/_vercel\/insights\/script.js/g) || []).length, 1, rel);
    assert.equal(siteHead(out, rel).match(/_vercel\/insights\/script.js/g).length, 1);
  }
});

test('robots.txt keeps the Torenthia tree off the framework host', () => {
  assert.match(robotsTxt(SITES.framework), /Disallow: \/_torenthia\//);
  assert.doesNotMatch(robotsTxt(SITES.torenthia), /_torenthia/);
  assert.match(robotsTxt(SITES.torenthia), /Sitemap: https:\/\/torenthia.org\/sitemap.xml/);
});

test('feed items are newest first by real publication time', () => {
  const p = (id, title) => ({ url: `/${id}.html`, data: { worldId: id, worldTitle: title, worldBlurb: 'b', worldOutlet: 'O' } });
  const items = rssItems([p('a', 'A'), p('b', 'B'), p('c', 'C')], { a: '2026-12-01T00:00:00Z', b: '2026-12-03T00:00:00Z' }, 5);
  assert.deepEqual(items.map((i) => i.title), ['B', 'A']);
  assert.equal(items[0].link, 'https://torenthia.org/b.html');
  assert.equal(items[0].description, 'O. b');
});
