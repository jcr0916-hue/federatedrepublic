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
  assert.deepEqual(resolve('thefederatedrepublic.org', '/torenthia.html'), { dest: '/torenthia.html' });
  assert.deepEqual(resolve('example.vercel.app', '/'), { dest: '/index.html' });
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
