import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { currentSite, siteOfPath, rewriteUrl, rewriteHtmlLinks, pruneOtherSite, sitemapXml, movedPaths, partitionProblems, SITES } from '../lib/sites.mjs';

test('SITE flag: unset means the single site; bad values fail loudly', () => {
  assert.equal(currentSite({}), null);
  assert.equal(currentSite({ SITE: '' }), null);
  assert.equal(currentSite({ SITE: 'Torenthia' }).id, 'torenthia');
  assert.throws(() => currentSite({ SITE: 'both' }), /SITE must be/);
});

test('manifest assigns pages by what readers see', () => {
  for (const p of ['torenthia.html', 'torenthia-news-089.html', 'torenthia-state-harren.html', 'atlas.html', 'republic-at-a-glance.html',
    'crossroads.html', 'dossier-korda.html', 'state-tests.html', 'state-constitution-varek.html', 'territory-solara.html',
    'state-tests/harren/test-1.html', 'State%20Constitutions/harren-state-constitution.md', '/torenthia-nrs-087.html#x'])
    assert.equal(siteOfPath(p), 'torenthia', p);
  for (const p of ['index.html', 'annotated.html', 'glossary.html', 'scenario-the-first-twelve-years.html', 'quicksheet-states.html',
    'constitutional-history.html', 'before-the-republic.html', 'torenthia-flag.html'.replace('torenthia-flag', 'scenarios')])
    assert.equal(siteOfPath(p), 'framework', p);
  assert.equal(siteOfPath('site.css'), null);
  assert.equal(siteOfPath('flags/torenthia-four-founders.svg'), null);
});

test('links: same-site untouched, cross-site made absolute, assets and others untouched', () => {
  assert.equal(rewriteUrl('torenthia-nrs-087.html', 'torenthia'), 'torenthia-nrs-087.html');
  assert.equal(rewriteUrl('annotated.html#s4-2a', 'torenthia'), 'https://thefederatedrepublic.org/annotated.html#s4-2a');
  assert.equal(rewriteUrl('/atlas.html', 'framework'), 'https://torenthia.org/atlas.html');
  assert.equal(rewriteUrl('./index.html', 'torenthia'), 'https://thefederatedrepublic.org/index.html');
  assert.equal(rewriteUrl('/', 'torenthia'), 'https://thefederatedrepublic.org/');
  assert.equal(rewriteUrl('https://thefederatedrepublic.org/torenthia.html', 'torenthia'), 'https://torenthia.org/torenthia.html');
  for (const u of ['#top', 'site.css', 'mailto:a@b.c', 'https://example.com/atlas.html', 'flags/x.svg']) assert.equal(rewriteUrl(u, 'framework'), u);
});

test('html: hrefs and canonicals follow the page that owns them', () => {
  const html = '<link rel="canonical" href="atlas.html"><a href="annotated.html">a</a><a href="torenthia.html">t</a><meta property="og:url" content="https://thefederatedrepublic.org/atlas.html">';
  const t = rewriteHtmlLinks(html, 'torenthia');
  assert.match(t, /rel="canonical" href="https:\/\/torenthia\.org\/atlas\.html"/);
  assert.match(t, /href="https:\/\/thefederatedrepublic\.org\/annotated\.html"/);
  assert.match(t, /href="torenthia\.html"/);
  assert.match(t, /content="https:\/\/torenthia\.org\/atlas\.html"/);
  assert.match(rewriteHtmlLinks(html, 'framework'), /href="https:\/\/torenthia\.org\/torenthia\.html"/);
});

test('prune removes only the other site, then empty directories; sitemap lists own pages', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sites-'));
  const put = (rel) => { fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true }); fs.writeFileSync(path.join(dir, rel), 'x'); return path.join(dir, rel); };
  const outs = ['glossary.html', 'atlas.html', 'state-tests/harren/a.html'].map(put);
  put('State Constitutions/harren.md');
  const removed = pruneOtherSite(fs, path, dir, outs, SITES.framework);
  assert.deepEqual(removed.sort(), ['State Constitutions/', 'atlas.html', 'state-tests/harren/a.html']);
  assert.ok(fs.existsSync(path.join(dir, 'glossary.html')));
  assert.ok(!fs.existsSync(path.join(dir, 'state-tests')));
  const xml = sitemapXml(SITES.torenthia, ['b.html', 'a.html']);
  assert.ok(xml.indexOf('a.html') < xml.indexOf('b.html'));
  assert.match(xml, /<loc>https:\/\/torenthia\.org\/a\.html<\/loc>/);
  fs.rmSync(dir, { recursive: true });
});

test('moved paths for the cutover redirect list', () => {
  assert.deepEqual(movedPaths(['glossary.html', 'torenthia.html', 'atlas.html']), ['atlas.html', 'torenthia.html']);
});

test('partitionProblems: a clean split passes; leaks, gaps and strays are named', () => {
  const single = new Set(['index.html', 'atlas.html', '404.html']);
  assert.deepEqual(partitionProblems(single, new Set(['index.html', '404.html']), new Set(['atlas.html'])), []);
  const bad = partitionProblems(single, new Set(['index.html', 'atlas.html']), new Set(['index.html', 'extra.html']));
  assert.ok(bad.some((p) => /framework tree contains atlas\.html/.test(p)));
  assert.ok(bad.some((p) => /Torenthia tree contains index\.html/.test(p)));
  assert.ok(bad.some((p) => /extra\.html is in the Torenthia tree but not in the single-site build/.test(p)));
  assert.ok(partitionProblems(single, new Set(['index.html']), new Set()).some((p) => /atlas\.html is in the single-site build but in neither tree/.test(p)));
});
