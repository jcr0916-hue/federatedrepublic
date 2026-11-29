// The Vercel build entry point (`npm run vercel-build`).
//
// vercel.json lists the API functions as separate `@vercel/node` builds beside the static site,
// and each builder runs the package's `vercel-build` script in the same checkout. Without a guard
// the whole site is built once per builder (ten times), which made a deploy take about 25 minutes.
// The first run builds the site and the sister-site trees and leaves a marker for this deployment;
// later runs in the same deployment see the marker and finished output and stop at once.
//
// Outside Vercel (no deployment id), it always builds.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const id = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_URL || '';
const marker = id ? path.join(root, '.cache', `vercel-built-${id.replace(/[^A-Za-z0-9_.-]/g, '_')}`) : null;
const done = ['_site/index.html', '_site/_torenthia/torenthia.html'].every((f) => fs.existsSync(path.join(root, f)));

if (marker && fs.existsSync(marker) && done) {
  console.log(`vercel-build: already built for this deployment (${id}); skipping repeat run.`);
  process.exit(0);
}

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { cwd: root, stdio: 'inherit', env: process.env });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
run('npm', ['run', 'build']);
run(process.execPath, ['scripts/build-sites.mjs']);

if (marker) {
  fs.mkdirSync(path.dirname(marker), { recursive: true });
  fs.writeFileSync(marker, new Date().toISOString() + '\n');
}
