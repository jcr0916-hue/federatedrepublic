// The site search jumps to exact places and ranks everything else. These tests pin the jump rules
// ("take me to Article III" must land on #art3) against the real data the pages ship.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import siteSearch from '../_data/siteSearch.js';

const require = createRequire(import.meta.url);
const api = require('../site-search.js');
const data = siteSearch();
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync('search-index.js', 'utf8').replace(/\bconst\b/g, 'var'), ctx);
const provisions = ctx.SEARCH_INDEX;
const first = q => api.search(q, data, provisions).items[0];

test('articles: roman, digits, words and lead-ins all jump to the article anchor', () => {
  for (const q of ['Article III', 'art 3', 'article iii', 'Article three', 'take me to Article III', 'go to the article 3', 'iii']) {
    assert.equal(first(q)?.href, 'annotated.html#art3', q);
    assert.equal(first(q)?.group, 'jump', q);
  }
  assert.equal(first('Article XX').href, 'annotated.html#art20');
  assert.notEqual(first('article 21')?.group, 'jump');
});

test('provisions: section references jump to the provision anchor, sub-letters included', () => {
  assert.equal(first('§2.6').href, 'annotated.html#s2-6');
  assert.equal(first('section 3.7').href, 'annotated.html#s3-7');
  assert.equal(first('sec. 3.7').href, 'annotated.html#s3-7');
  assert.equal(first('article 3 section 7').href, 'annotated.html#s3-7');
  assert.equal(first('§1.14.a').href, 'annotated.html#s1-14a');
  assert.notEqual(first('§99.9')?.group, 'jump');
});

test('every provision in the index is reachable by its own reference', () => {
  for (const p of provisions) assert.equal(first(p.num).href, 'annotated.html#' + p.id, p.num);
});

test('exact titles jump: glossary terms, scenarios, quick sheets', () => {
  assert.equal(first('Civic Consul').href, 'glossary.html#term-civic-consul');
  assert.equal(first('the vote').href, 'scenario-the-vote.html');
  assert.equal(first('Fiscal Architecture').href, 'quicksheet-fiscal.html');
});

test('questions add the optional Ask row and still return local results', () => {
  const r = api.search('how is a law made?', data, provisions);
  assert.equal(r.ask, true);
  assert.ok(r.items.some(i => i.href === 'annotated.html#s3-7'));
  assert.ok(r.items.some(i => i.href === 'diagrams.html#tab-lifecycle'));
  assert.equal(api.search('veto', data, provisions).ask, false);
});

test('every search target exists in the built site data', () => {
  const pages = new Set(fs.readdirSync('.').filter(f => f.endsWith('.html')));
  for (const e of data) {
    const file = e.href.split('#')[0];
    assert.ok(pages.has(file) || file === 'constitution-current.pdf', `${e.kind} ${e.title} → ${e.href}`);
  }
});

test('empty and unmatched queries return nothing', () => {
  assert.deepEqual(api.search('', data, provisions).items, []);
  assert.deepEqual(api.search('xyzzyplugh', data, provisions).items, []);
});
