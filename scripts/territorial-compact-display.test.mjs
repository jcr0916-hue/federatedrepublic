import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadTerritorialCompacts, parseTerritorialCompact, renderCompactBody} from '../lib/territorial-compact-display.mjs';

const compacts = loadTerritorialCompacts();
const IDS = ['korda', 'morantine', 'solara', 'verdmont'];

test('each Territory has a Compact page file, a profile to return to and a status notice', () => {
  assert.deepEqual(Object.keys(compacts).sort(), IDS);
  for (const id of IDS) {
    const c = compacts[id];
    assert.ok(fs.existsSync(`territory-${id}-compact.html`), `${id} page`);
    assert.ok(fs.existsSync(c.profile), `${id} profile ${c.profile}`);
    if (c.inForce) {
      assert.match(c.status, /^In force/, `${id} says it is in force`);
      assert.doesNotMatch(c.status + c.kind, /editorial|not (?:been )?enacted|reconstruction/i, `${id} carries no draft wording`);
    } else {
      assert.match(c.status, /not (?:been )?(?:enacted|a verified)/i, `${id} says it is not enacted law`);
    }
  }
});

test('the parser keeps every Article and stops before editorial notes', () => {
  const expected = {korda: 12, morantine: 13, solara: 14, verdmont: 13};
  for (const id of IDS) {
    const c = compacts[id];
    assert.equal(c.articles.length, expected[id], `${id} article count`);
    assert.deepEqual(c.articles.map(a => Number(a.number)), c.articles.map((_, i) => i + 1), `${id} numbering`);
    for (const a of c.articles) assert.ok(a.body.length > 40, `${id} article ${a.number} has text`);
    const all = c.articles.map(a => a.body).join('\n') + c.intro;
    assert.doesNotMatch(all, /Editorial decision register|Presidential approval and outstanding|Source and verification manifest|Canon and source checklist/);
  }
});

test('the parser ignores material after the last Article', () => {
  const doc = '# T\n\n## Purpose\n\nIntro.\n\n---\n\n## Article 1 — One\n\n1. First.\n\n---\n\n# Editorial notes\n\nInternal.\n';
  const c = parseTerritorialCompact(doc, 'x', 'x.md');
  assert.equal(c.articles.length, 1);
  assert.equal(c.introTitle, 'Purpose');
  assert.doesNotMatch(JSON.stringify(c), /Internal/);
});

test('bodies render lists, bold and italics without stray Markdown', () => {
  const html = renderCompactBody('1. The **Assembly** sits *within* each section.\n2. Second <b>.');
  assert.match(html, /<strong>Assembly<\/strong>/);
  assert.match(html, /<em>within<\/em>/);
  assert.match(html, /&lt;b&gt;/);
  for (const id of IDS) for (const a of compacts[id].articles) assert.doesNotMatch(renderCompactBody(a.body), /\*\*|`/, `${id} article ${a.number}`);
});

test('in-force Compacts carry no draft wording or later-year record citations in their published text', () => {
  for (const [id, c] of Object.entries(compacts)) {
    if (!c.inForce) continue;
    const published = c.intro + '\n' + c.articles.map(a => a.body).join('\n');
    assert.doesNotMatch(published, /editorial|agent training|President-approved|not established here|left open|NRS[ -]?(?:Y\d+-)?\d{3}|Continuity:/i, `${id} published text`);
  }
});

test('the Korda Compact source has no draft header and its notes stay unpublished', () => {
  const src = fs.readFileSync('docs/torenthia/KORDA-TERRITORIAL-COMPACT.md', 'utf8');
  assert.match(src, /^\*\*Status:\*\* In force\./m);
  assert.doesNotMatch(src.split('# Editorial notes')[0], /reconstruction for|agent training|this Constitution/);
  const published = JSON.stringify(compacts.korda.articles) + compacts.korda.intro;
  assert.doesNotMatch(published, /Editorial notes|Numbered edits/);
});

test('profiles link to the on-site Compact page, not to GitHub', () => {
  const files = {korda: 'territory-korda.html', morantine: 'territory-morantine.html', solara: 'territory-solara.html', verdmont: 'territory-verdmont.html'};
  for (const [id, file] of Object.entries(files)) {
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(html.includes(`href="territory-${id}-compact.html"`), `${file} links to the page`);
    assert.doesNotMatch(html, /github\.com\/[^"]*COMPACT/i, `${file} has no GitHub Compact link`);
  }
});

test('each Compact page carries a short Background that names no date, vote count or officeholder of its own', () => {
  for (const id of IDS) {
    const bg = compacts[id].background;
    assert.ok(Array.isArray(bg) && bg.length >= 3, `${id} has a Background`);
    const text = bg.join(' ');
    const words = text.split(/\s+/).length;
    assert.ok(words >= 200 && words <= 500, `${id} Background is short (${words} words)`);
    assert.doesNotMatch(text, /editorial|working report|desk|not (?:been )?enacted|reconstruction|placeholder|\b(?:Year (?:[0-9]|1[0-2])\b)/i, `${id} Background reads as in-world history`);
    assert.doesNotMatch(text, /\bsigned\b|\bsignator/i, `${id} names no signatory`);
    if (id !== 'korda') {
      assert.match(text, /§19\.6\(2\)/, `${id} gives the Day Zero route`);
      assert.match(text, /§19\.3/, `${id} gives the continuity rule`);
      assert.doesNotMatch(text, /\b\d+ to \d+\b|\d+–\d+/, `${id} gives no vote count`);
    }
  }
  assert.match(compacts.verdmont.background.join(' '), /remains open/, 'the Verdmont equality question stays open');
});
