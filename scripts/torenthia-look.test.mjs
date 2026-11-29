import test from 'node:test';
import assert from 'node:assert/strict';
import { torenthiaHead, firstSentence, roleLine, recentAreas, TORENTHIA_CSS, ICONS } from '../lib/torenthia-look.mjs';

const head = `<!DOCTYPE html><html><head>
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="site.css">
</head><body></body></html>`;

test('Torenthia pages: own stylesheet last, flag icons, no Google Fonts', () => {
  const out = torenthiaHead(head);
  assert.ok(!out.includes('fonts.googleapis') && !out.includes('fonts.gstatic'));
  assert.ok(!out.includes('favicon.ico') && !out.includes('href="apple-touch-icon.png"'));
  assert.ok(out.includes(ICONS.favicon32) && out.includes(ICONS.touch));
  assert.ok(out.indexOf('site.css') < out.indexOf(TORENTHIA_CSS), 'torenthia.css must come after site.css');
  assert.equal(torenthiaHead(out), out, 'running twice changes nothing');
  assert.equal(torenthiaHead('<p>fragment</p>'), '<p>fragment</p>');
  assert.ok(out.includes('og:image" content="https://torenthia.org/torenthia-share.png"') && out.includes('summary_large_image'));
  const own = torenthiaHead('<html><head><meta property="og:image" content="x.png"></head></html>');
  assert.ok(!own.includes('torenthia-share.png'), 'a page with its own image keeps it');
});

test('role lines read as a description under the name', () => {
  assert.equal(firstSentence('Neris Vann is a harbor pilot in Calden. She keeps a log.'), 'Neris Vann is a harbor pilot in Calden.');
  assert.equal(roleLine('Neris Vann is a harbor pilot in Calden. She keeps a log.', 'Neris Vann'), 'A harbor pilot in Calden.');
  assert.equal(roleLine('Yelka Sarn runs a hardware store.', 'Yelka Sarn'), 'Runs a hardware store.');
  assert.equal(roleLine('A deputy registrar in Selvane.', 'Ottoline Pree'), 'A deputy registrar in Selvane.');
});

test('places in the news: newest first, only places with coverage, each with a page', () => {
  const areas = [
    { name: 'Varek', key: 'varek', kind: 'State', items: [{ published: '2026-11-01T00:00:00Z' }] },
    { name: 'Korda', key: 'korda', kind: 'Territory', items: [{ published: '2026-11-20T00:00:00Z' }] },
    { name: 'Verdmont', key: 'verdmont', kind: 'Territory', items: [] },
  ];
  const exists = (f) => ['torenthia-state-varek.html', 'dossier-korda.html'].includes(f);
  const got = recentAreas(areas, 4, exists);
  assert.deepEqual(got.map((a) => [a.name, a.url]), [['Korda', 'dossier-korda.html'], ['Varek', 'torenthia-state-varek.html']]);
});
