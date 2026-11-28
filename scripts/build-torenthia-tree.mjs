// Builds the Torenthia site into _site/_torenthia so one Vercel deployment can serve both
// sites (docs/torenthia/SISTER-SITE-PLAN.md, phase 4). Vercel runs this through the
// `vercel-build` script after the normal build; local checks use `npm run build` and
// never see the nested tree. vercel.json routes requests for torenthia.org into it.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { optimizeDir } from './optimize-site-images.mjs';

const root = process.cwd();
const out = path.join(root, '_site/_torenthia');
const manifest = path.join(root, '.cache/public-assets.json');

if (!fs.existsSync(path.join(root, '_site/index.html'))) throw new Error('Run the normal build first: _site is missing.');
fs.rmSync(out, { recursive: true, force: true });
const saved = fs.existsSync(manifest) ? fs.readFileSync(manifest) : null;

const r = spawnSync(process.execPath, [path.join(root, 'node_modules/@11ty/eleventy/cmd.cjs')], {
  cwd: root, env: { ...process.env, SITE: 'torenthia', SITE_OUT: '_site/_torenthia' }, encoding: 'utf8',
});
if (saved) fs.writeFileSync(manifest, saved); // the Torenthia run must not replace the main site's asset manifest
if (r.status !== 0) { console.error(r.stdout + r.stderr); throw new Error('Torenthia build failed'); }

// The service worker precaches pages; give this site its own cache and page list.
const swFile = path.join(out, 'sw.js');
let sw = fs.readFileSync(swFile, 'utf8');
const pages = /const PAGES = \[[\s\S]*?\];/;
const cache = /const CACHE = '[^']+';/;
if (!pages.test(sw) || !cache.test(sw)) throw new Error('sw.js changed shape; update scripts/build-torenthia-tree.mjs');
sw = sw.replace(cache, "const CACHE = 'torenthia-v1';")
  .replace(pages, "const PAGES = [\n  '/', '/torenthia.html', '/torenthia-record.html', '/atlas.html'\n];");
fs.writeFileSync(swFile, sw);

await optimizeDir(out);
const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : e.name.endsWith('.html') ? 1 : 0), 0);
if (!fs.existsSync(path.join(out, 'torenthia.html'))) throw new Error('Torenthia tree has no torenthia.html');
console.log(`Torenthia tree staged: ${count(out)} pages in _site/_torenthia`);
