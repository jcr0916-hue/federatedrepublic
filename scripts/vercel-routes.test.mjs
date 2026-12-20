import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// A small model of Vercel's legacy `routes`: first match wins; `has` host conditions are
// regular expressions that must match the whole host; $n fills in capture groups.
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
function resolve(host, pathname) {
  for (const route of config.routes) {
    const m = new RegExp(`^${route.src}$`).exec(pathname);
    if (!m) continue;
    const hostRules = (route.has || []).filter((c) => c.type === 'host');
    if (!hostRules.every((c) => new RegExp(`^(?:${c.value})$`).test(host))) continue;
    const fill = (t) => t.replace(/\$(\d)/g, (_, n) => m[n] ?? '');
    if (route.status && route.headers?.Location) return { redirect: fill(route.headers.Location), status: route.status };
    if (route.dest) return { dest: fill(route.dest) };
  }
  return null;
}

test('torenthia.org is served from the staged Torenthia tree', () => {
  assert.deepEqual(resolve('torenthia.org', '/'), { dest: '/_torenthia/torenthia.html' });
  assert.deepEqual(resolve('torenthia.org', '/torenthia-record.html'), { dest: '/_torenthia/torenthia-record.html' });
  assert.deepEqual(resolve('torenthia.org', '/atlas'), { dest: '/_torenthia/atlas.html' });
  assert.deepEqual(resolve('torenthia.org', '/State%20Constitutions/harren-state-constitution.md'), { dest: '/_torenthia/State%20Constitutions/harren-state-constitution.md' });
  assert.deepEqual(resolve('torenthia.org', '/state-tests/harren/x.html'), { dest: '/_torenthia/state-tests/harren/x.html' });
});

test('torenthia.com and www redirect to torenthia.org, keeping the path', () => {
  assert.deepEqual(resolve('torenthia.com', '/atlas.html'), { redirect: 'https://torenthia.org/atlas.html', status: 308 });
  assert.deepEqual(resolve('www.torenthia.com', '/'), { redirect: 'https://torenthia.org/', status: 308 });
  assert.deepEqual(resolve('www.torenthia.org', '/x.html'), { redirect: 'https://torenthia.org/x.html', status: 308 });
});

test('APIs answer on both hosts, so Living Crossroads works on torenthia.org', () => {
  for (const host of ['thefederatedrepublic.org', 'torenthia.org']) assert.deepEqual(resolve(host, '/api/crossroads'), { dest: '/api/crossroads.js' });
});

test('the existing site is unchanged', () => {
  assert.deepEqual(resolve('thefederatedrepublic.org', '/'), { dest: '/index.html' });
  assert.deepEqual(resolve('thefederatedrepublic.org', '/annotated.html'), { dest: '/annotated.html' });
  assert.deepEqual(resolve('thefederatedrepublic.org', '/annotated'), { dest: '/annotated.html' });
  assert.deepEqual(resolve('example.vercel.app', '/'), { dest: '/index.html' });
  for (const page of ['/scenarios.html', '/quicksheet-fiscal.html', '/sources.html', '/constitution-current.pdf', '/site.css', '/images/x.png'])
    assert.ok(resolve('thefederatedrepublic.org', page)?.dest, `${page} must still be served by the main site`);
});

test('the retired glossary page redirects to the Constitution, where definitions now pop up', () => {
  for (const p of ['/glossary', '/glossary.html'])
    assert.deepEqual(resolve('thefederatedrepublic.org', p), { redirect: '/annotated.html', status: 308 }, p);
});

test('moved Torenthia paths redirect from the main site to torenthia.org', () => {
  const to = (p, t) => assert.deepEqual(resolve('thefederatedrepublic.org', p), { redirect: t, status: 308 }, p);
  to('/torenthia.html', 'https://torenthia.org/torenthia.html');
  to('/torenthia', 'https://torenthia.org/torenthia.html');
  to('/atlas.html', 'https://torenthia.org/atlas.html');
  to('/torenthia-news-089.html', 'https://torenthia.org/torenthia-news-089.html');
  to('/torenthia-state-harren.html', 'https://torenthia.org/torenthia-state-harren.html');
  to('/dossier-korda', 'https://torenthia.org/dossier-korda.html');
  to('/territory-solara.html', 'https://torenthia.org/territory-solara.html');
  to('/crossroads.html', 'https://torenthia.org/crossroads.html');
  to('/republic-at-a-glance.html', 'https://torenthia.org/republic-at-a-glance.html');
  to('/state-tests.html', 'https://torenthia.org/state-tests.html');
  to('/state-constitution-harren.html', 'https://torenthia.org/state-constitution-harren.html');
  to('/state-tests/harren/x.html', 'https://torenthia.org/state-tests/harren/x.html');
  to('/State%20Constitutions/harren-state-constitution.md', 'https://torenthia.org/State%20Constitutions/harren-state-constitution.md');
  to('/State Constitutions/harren-state-constitution.md', 'https://torenthia.org/State%20Constitutions/harren-state-constitution.md');
  // Preview deployments follow the same rules as the main host.
  assert.deepEqual(resolve('example.vercel.app', '/atlas'), { redirect: 'https://torenthia.org/atlas.html', status: 308 });
});

test('merged scenarios redirect to the sections that absorbed them', () => {
  const to = (p, t) => assert.deepEqual(resolve('thefederatedrepublic.org', p), { redirect: t, status: 308 }, p);
  to('/scenario-the-restoration.html', '/scenario-the-third-strike.html#restoration');
  to('/scenario-the-restoration', '/scenario-the-third-strike.html#restoration');
  to('/scenario-first-nomination.html', '/scenario-the-holdout.html#first-nomination');
  assert.deepEqual(resolve('thefederatedrepublic.org', '/scenario-the-holdout.html'), { dest: '/scenario-the-holdout.html' });
});

test('the staged Torenthia tree is not reachable on the main host', () => {
  assert.deepEqual(resolve('thefederatedrepublic.org', '/_torenthia/atlas.html'), { redirect: 'https://torenthia.org/atlas.html', status: 308 });
  assert.deepEqual(resolve('thefederatedrepublic.org', '/_torenthia/'), { redirect: 'https://torenthia.org/', status: 308 });
  assert.deepEqual(resolve('thefederatedrepublic.org', '/_torenthia'), { redirect: 'https://torenthia.org/', status: 308 });
});

test('Living Crossroads is in storage: its address returns to the front page', () => {
  assert.deepEqual(resolve('torenthia.org', '/crossroads.html'), { redirect: '/', status: 302 });
  assert.deepEqual(resolve('torenthia.org', '/crossroads'), { redirect: '/', status: 302 });
});

test('the redirects never fire on torenthia.org itself', () => {
  assert.deepEqual(resolve('torenthia.org', '/atlas.html'), { dest: '/_torenthia/atlas.html' });
  assert.deepEqual(resolve('torenthia.org', '/state-tests/harren/x.html'), { dest: '/_torenthia/state-tests/harren/x.html' });
});

test('every page of each built site is routed to its own site from the main host (when built)', { skip: !fs.existsSync('.cache/sites/torenthia') || !fs.existsSync('.cache/sites/framework') }, () => {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const rels = (base) => walk(base).map((f) => path.relative(base, f).split(path.sep).join('/'));
  for (const rel of rels('.cache/sites/torenthia')) {
    if (rel === 'sitemap.xml' || rel === 'sw.js') continue; // each site has its own; the main host keeps its own
    const got = resolve('thefederatedrepublic.org', '/' + encodeURI(rel));
    if (/\.html$/.test(rel) || rel.startsWith('State Constitutions/')) assert.equal(got?.redirect, 'https://torenthia.org/' + encodeURI(rel), `${rel} must move to torenthia.org`);
  }
  for (const rel of rels('.cache/sites/framework').filter((r) => r.endsWith('.html') && r !== '404.html')) {
    const got = resolve('thefederatedrepublic.org', '/' + encodeURI(rel));
    assert.ok(got?.dest && !got.redirect, `${rel} must stay on the main site`);
  }
});

test('every Torenthia page resolves on torenthia.org (when the sites have been built)', { skip: !fs.existsSync('.cache/sites/torenthia') }, () => {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  const base = '.cache/sites/torenthia';
  for (const file of walk(base)) {
    const rel = path.relative(base, file).split(path.sep).join('/');
    const got = resolve('torenthia.org', '/' + encodeURI(rel));
    assert.ok(got?.dest?.startsWith('/_torenthia/'), `${rel} did not resolve`);
    assert.ok(fs.existsSync(path.join(base, decodeURIComponent(got.dest.slice('/_torenthia/'.length)))), `${rel} -> ${got.dest} is missing`);
  }
});

test('torenthia.org sends framework pages to the main site instead of serving copies', () => {
  const to = (p, t) => assert.deepEqual(resolve('torenthia.org', p), { redirect: t, status: 308 }, p);
  to('/scenarios.html', 'https://thefederatedrepublic.org/scenarios.html');
  to('/annotated', 'https://thefederatedrepublic.org/annotated.html');
  to('/about.html', 'https://thefederatedrepublic.org/about.html');
  for (const p of ['/torenthia-record.html', '/atlas', '/republic-at-a-glance.html', '/dossier-korda.html', '/territory-korda.html',
    '/state-constitution-harren.html', '/state-tests.html', '/404.html', '/feed.xml', '/robots.txt', '/sitemap.xml', '/site.css', '/state-tests/harren/x.html'])
    assert.ok(resolve('torenthia.org', p)?.dest?.startsWith('/_torenthia/'), `${p} stays on torenthia.org`);
});
