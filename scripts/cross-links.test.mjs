// Provision ↔ scenario ↔ quick sheet links are derived from the scenario bridges and reading.json.
// These tests keep both directions honest and every target real.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildCrossLinks, injectProvisionScenarios, injectSheetScenarios, provisionAnchor} from '../lib/cross-links.mjs';
import {loadScenarios} from '../lib/scenarios.mjs';
import learning from '../_data/learning.js';

const library = loadScenarios();
const entries = library.categories.flatMap(c => c.entries);
const curated = JSON.parse(fs.readFileSync('_data/scenarioBridges.json', 'utf8'));
const reading = JSON.parse(fs.readFileSync('_data/reading.json', 'utf8'));
const links = buildCrossLinks({entries, bridges: library.bridges, curatedBridges: curated, reading});
const annotated = fs.readFileSync('annotated.html', 'utf8');

test('every scenario appears under each provision its bridge names, and that provision exists', () => {
  for (const entry of entries) {
    const bridge = curated[entry.href.replace(/\.html$/, '')] || library.bridges[entry.href.replace(/\.html$/, '')];
    for (const {ref} of bridge.provisions) {
      const anchor = provisionAnchor(ref);
      assert.ok(annotated.includes(`id="${anchor}"`), `${entry.href} names ${ref}, but annotated.html has no #${anchor}`);
      assert.ok(links.provisions.get(anchor).some(s => s.href === entry.href), `${anchor} should list ${entry.href}`);
    }
  }
});

test('every quick sheet lists at least one scenario, and every listed scenario exists', () => {
  const sheets = fs.readdirSync('.').filter(f => /^quicksheet-.*\.html$/.test(f));
  const hrefs = new Set(entries.map(e => e.href));
  for (const sheet of sheets) {
    const list = links.sheets.get(sheet);
    assert.ok(list?.length, `${sheet} has no scenario`);
    for (const s of list) assert.ok(hrefs.has(s.href), `${sheet} → ${s.href}`);
  }
});

test('lists follow library order and never repeat a scenario', () => {
  const order = new Map(entries.map((e, i) => [e.href, i]));
  for (const list of [...links.provisions.values(), ...links.sheets.values()]) {
    assert.equal(new Set(list.map(s => s.href)).size, list.length);
    assert.deepEqual(list.map(s => order.get(s.href)), list.map(s => order.get(s.href)).sort((a, b) => a - b));
  }
});

test('injection lands inside the right provision block, with nested divs, and caps the list', () => {
  const html = '<div class="provision" id="s1-1"><div class="prov-text"><p>a</p></div></div><div class="provision" id="s1-2"><p>b</p></div>';
  const map = new Map([['s1-1', [1, 2, 3, 4].map(n => ({href: `scenario-${n}.html`, title: `S${n}`}))]]);
  const out = injectProvisionScenarios(html, map);
  assert.match(out, /<p>a<\/p><\/div><p class="prov-tested">.*S3<\/a> · <a href="scenarios.html">1 more<\/a><\/p><\/div><div class="provision" id="s1-2"><p>b<\/p><\/div>$/);
  assert.equal((out.match(/prov-tested"/g) || []).length, 1);
});

test('quick sheet block goes above the footer once', () => {
  const html = '<main></main><footer>x</footer>';
  const out = injectSheetScenarios(html, [{href: 'scenario-a.html', title: 'A & B'}]);
  assert.match(out, /<\/main><section class="qs-scenarios".*A &amp; B.*<\/section>\n<footer>/s);
  assert.equal(injectSheetScenarios(out, [{href: 'x', title: 'x'}]), out);
});

test('every scenario category belongs to exactly one topic, and the topic counts add up', () => {
  const data = learning();
  assert.equal(data.topics.reduce((n, t) => n + t.count, 0), data.count);
  assert.ok(data.topics.every(t => t.count > 0));
});
