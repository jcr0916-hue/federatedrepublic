// Assembles the Vercel deployment from the two sites (docs/torenthia/SISTER-SITE-PLAN.md, phase 4).
// Vercel runs this through the `vercel-build` script after the normal single-site build, which stays
// the gate: it runs every check and validates the full public URL graph.
//
//   _site/              the framework site (thefederatedrepublic.org)
//   _site/_torenthia/   the Torenthia site (torenthia.org); vercel.json routes that host into it
//
// Both come from flagged builds of the same sources, so they cannot drift. The script fails the
// build when either flagged build fails or the two do not partition the single-site build, because
// the main site now depends on it. A failed build leaves the previous deployment serving.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { optimizeDir } from './optimize-site-images.mjs';
import { partitionProblems } from '../lib/sites.mjs';

const root = process.cwd();
const single = path.join(root, '_site');
const work = path.join(root, '.cache/deploy');
const manifest = path.join(root, '.cache/public-assets.json');

const walk = (dir) => !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const htmlIn = (dir) => new Set(walk(dir).map((f) => path.relative(dir, f).split(path.sep).join('/')).filter((p) => p.endsWith('.html')));

if (!fs.existsSync(path.join(single, 'index.html'))) throw new Error('Run the normal build first: _site is missing.');
fs.rmSync(work, { recursive: true, force: true });
const saved = fs.existsSync(manifest) ? fs.readFileSync(manifest) : null;

function build(id) {
  const out = path.join(work, id);
  const r = spawnSync(process.execPath, [path.join(root, 'node_modules/@11ty/eleventy/cmd.cjs')], {
    cwd: root, env: { ...process.env, SITE: id, SITE_OUT: path.relative(root, out) }, encoding: 'utf8',
  });
  if (saved) fs.writeFileSync(manifest, saved); // a flagged run must not replace the main site's asset manifest
  if (r.status !== 0) { console.error(r.stdout + r.stderr); throw new Error(`${id} build failed`); }
  return out;
}
const framework = build('framework');
const torenthia = build('torenthia');

// The two trees must partition the single-site build exactly.
const problems = partitionProblems(htmlIn(single), htmlIn(framework), htmlIn(torenthia));
if (problems.length) throw new Error(`The sites do not partition the build:\n${problems.slice(0, 40).join('\n')}`);
for (const [dir, page] of [[framework, 'index.html'], [torenthia, 'torenthia.html']])
  for (const f of [page, 'sitemap.xml', 'sw.js']) if (!fs.existsSync(path.join(dir, f))) throw new Error(`${path.relative(work, dir)} tree has no ${f}`);

// Every non-page file of the single build (images, scripts, data) is in the framework tree, except
// the State Constitution downloads, which belong to the Torenthia site.
const missing = walk(single).map((f) => path.relative(single, f).split(path.sep).join('/'))
  .filter((p) => !p.endsWith('.html') && !p.startsWith('State Constitutions/') && p !== 'sitemap.xml' && !fs.existsSync(path.join(framework, p)));
if (missing.length) throw new Error(`The framework tree is missing ${missing.length} asset(s), for example ${missing.slice(0, 5).join(', ')}`);

// The Torenthia site gets its own service worker cache and page list.
const swFile = path.join(torenthia, 'sw.js');
let sw = fs.readFileSync(swFile, 'utf8');
const pages = /const PAGES = \[[\s\S]*?\];/;
const cache = /const CACHE = '[^']+';/;
if (!pages.test(sw) || !cache.test(sw)) throw new Error('sw.js changed shape; update scripts/build-sites.mjs');
sw = sw.replace(cache, "const CACHE = 'torenthia-v1';")
  .replace(pages, "const PAGES = [\n  '/', '/torenthia.html', '/torenthia-record.html', '/atlas.html'\n];");
fs.writeFileSync(swFile, sw);

await optimizeDir(framework);
await optimizeDir(torenthia);

// Swap the assembled deployment into _site.
const move = (from, to) => { try { fs.renameSync(from, to); } catch (e) { if (e.code !== 'EXDEV') throw e; fs.cpSync(from, to, { recursive: true }); fs.rmSync(from, { recursive: true, force: true }); } };
fs.rmSync(single, { recursive: true, force: true });
move(framework, single);
move(torenthia, path.join(single, '_torenthia'));
fs.rmSync(work, { recursive: true, force: true });

console.log(`Deployment staged: ${htmlIn(single).size - htmlIn(path.join(single, '_torenthia')).size} framework pages in _site, ${htmlIn(path.join(single, '_torenthia')).size} Torenthia pages in _site/_torenthia`);
