// Builds the framework and Torenthia sites from the same sources and checks that they
// partition the single site cleanly (docs/torenthia/SISTER-SITE-PLAN.md, phase 2).
//
//   node scripts/check-sites.mjs            build both flagged sites into .cache/sites and check them
//   node scripts/check-sites.mjs --no-build check what is already in .cache/sites
//
// Checks: every page of the single `_site` build lands in exactly one site; each site's
// relative page links resolve inside that site; links into the other site are absolute and
// point at a page that exists there; canonical URLs use the site's own domain.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { SITES, siteOfPath } from '../lib/sites.mjs';

const root = process.cwd();
const base = path.join(root, '.cache/sites');
const out = (id) => path.join(base, id);

const manifest = path.join(root, '.cache/public-assets.json');
const savedManifest = fs.existsSync(manifest) ? fs.readFileSync(manifest) : null;
if (!process.argv.includes('--no-build')) {
  for (const id of Object.keys(SITES)) {
    fs.rmSync(out(id), { recursive: true, force: true });
    const r = spawnSync(process.execPath, [path.join(root, 'node_modules/@11ty/eleventy/cmd.cjs')], {
      cwd: root, env: { ...process.env, SITE: id, SITE_OUT: path.relative(root, out(id)) }, encoding: 'utf8',
    });
    if (r.status !== 0) { console.error(r.stdout + r.stderr); throw new Error(`${id} build failed`); }
  }
}

if (savedManifest) fs.writeFileSync(manifest, savedManifest); // flagged builds must not replace the main site's asset manifest

const walk = (dir) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const rel = (id, file) => path.relative(out(id), file).split(path.sep).join('/');

const pages = Object.fromEntries(Object.keys(SITES).map((id) =>
  [id, new Set(walk(out(id)).map((f) => rel(id, f)).filter((p) => p.endsWith('.html')))]));
const everything = Object.fromEntries(Object.keys(SITES).map((id) =>
  [id, new Set(walk(out(id)).map((f) => rel(id, f)))]));

const problems = [];

// 1. Partition: no page in both sites, none in the wrong one; the union is the single site.
for (const id of Object.keys(SITES)) {
  for (const p of pages[id]) {
    const owner = siteOfPath(p);
    if (owner !== id && p !== '404.html') problems.push(`${id}: contains ${p}, which belongs to ${owner}`);
  }
}
const single = path.join(root, '_site');
if (fs.existsSync(single)) {
  const all = new Set(walk(single).map((f) => path.relative(single, f).split(path.sep).join('/')).filter((p) => p.endsWith('.html')));
  const union = new Set([...pages.framework, ...pages.torenthia]);
  for (const p of all) if (!union.has(p)) problems.push(`single-site page ${p} is in neither site`);
  for (const p of union) if (!all.has(p) && p !== '404.html') problems.push(`${p} is in a flagged site but not in the single build`);
}

// 2. Links.
const ATTR = /\b(?:href|src)\s*=\s*(["'])([^"']*)\1/gi;
let checked = 0;
for (const id of Object.keys(SITES)) {
  const otherId = id === 'framework' ? 'torenthia' : 'framework';
  for (const p of pages[id]) {
    const html = fs.readFileSync(path.join(out(id), p), 'utf8');
    for (const [, , url] of html.matchAll(ATTR)) {
      if (!url || url.startsWith('#') || /^(?:mailto:|tel:|javascript:|data:|blob:)/i.test(url)) continue;
      const own = SITES[id].origin, other = SITES[otherId].origin;
      let target, where;
      if (url.startsWith(other + '/') || url === other) { target = url.slice(other.length).replace(/^\//, '') || 'index.html'; where = otherId; }
      else if (url.startsWith(own + '/') || url === own) { target = url.slice(own.length).replace(/^\//, '') || 'index.html'; where = id; }
      else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) continue; // some other site
      else { target = url.replace(/^(?:\.?\/)+/, ''); where = id; }
      target = target.split('#')[0].split('?')[0];
      if (target === '') target = p;
      try { target = decodeURIComponent(target); } catch { /* keep */ }
      if (target.endsWith('/')) target += 'index.html';
      if (target.startsWith('api/') || target.startsWith('_vercel/')) continue; // functions are served by the framework project
      // Relative links to pages must stay inside the site; absolute links must reach the owner.
      const owner = siteOfPath(target);
      checked++;
      if (where === id && owner && owner !== id) { problems.push(`${id}/${p}: relative link to ${target} belongs to ${owner}`); continue; }
      if (where !== id && owner && owner !== where) { problems.push(`${id}/${p}: ${url} points at the wrong site`); continue; }
      if (owner && !pages[where].has(target) && target !== '' && !everything[where].has(target))
        problems.push(`${id}/${p}: broken link ${url}`);
    }
    // The Torenthia site says it is fictional on every page; the framework site never carries that footer.
    if (id === 'torenthia' && /<footer\b/.test(html) && !html.includes('footer-fiction')) problems.push(`torenthia/${p}: footer lacks the fictional-country notice`);
    if (id === 'framework' && html.includes('footer-fiction')) problems.push(`framework/${p}: carries the Torenthia footer`);
    // Torenthia pages carry Torenthia's own look; framework pages never do.
    if (id === 'torenthia' && /<\/head>/i.test(html) && !html.includes('href="/torenthia.css"')) problems.push(`torenthia/${p}: missing torenthia.css`);
    if (id === 'framework' && html.includes('href="/torenthia.css"')) problems.push(`framework/${p}: loads torenthia.css`);
    // 3. Canonical / og:url use the site's own origin.
    for (const m of html.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/gi)) {
      if (!m[1].startsWith(SITES[id].origin + '/')) problems.push(`${id}/${p}: canonical ${m[1]} is not on ${SITES[id].origin}`);
    }
  }
}

if (problems.length) {
  const shown = [...new Set(problems)];
  console.error(`Sister-site check found ${shown.length} problem(s):\n` + shown.slice(0, 60).join('\n') + (shown.length > 60 ? `\n… and ${shown.length - 60} more` : ''));
  process.exit(1);
}
console.log(`Sister sites verified: framework ${pages.framework.size} pages, torenthia ${pages.torenthia.size} pages, ${checked} page links checked, partition matches the single build.`);
