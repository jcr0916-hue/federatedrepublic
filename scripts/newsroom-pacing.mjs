#!/usr/bin/env node
// Print the election pacing report (every milestone against today's date, and one verdict),
// then the story-arc report from the Arcs table in the same file.
//   npm run newsroom:pacing            overdue and due-within-a-week milestones
//   npm run newsroom:pacing -- --all   every milestone and every arc
//   npm run newsroom:pacing -- --check validate both tables (exit 1 on a problem): doneBy records exist, arc owners are roster desks
//   --date YYYY-MM-DD                  pretend today is that day
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pacing = require('../api/_newsroom-pacing.js');

const args = process.argv.slice(2);
const at = args.indexOf('--date');
const now = at >= 0 ? new Date(args[at + 1] + 'T12:00:00Z') : new Date();
const text = fs.readFileSync(pacing.MILESTONES_PATH, 'utf8');
const plan = pacing.parseClock(text);
const arcs = pacing.parseArcs(text);
const errors = [...pacing.validate(plan), ...pacing.validateArcs(arcs)];
for (const m of [...(plan.milestones || []), ...(arcs || [])]) if (m.doneBy && !fs.existsSync(m.doneBy)) errors.push(`${m.id}: doneBy ${m.doneBy} does not exist`);
const roster = JSON.parse(fs.readFileSync('docs/torenthia/agents/desks.json', 'utf8'));
const deskIds = new Set([...(roster.desks || []).map((d) => d.id), 'editor']);
for (const a of arcs || []) for (const o of a.owner) if (!deskIds.has(o)) errors.push(`${a.id}: owner ${o} is not a roster desk (or "editor")`);
if (args.includes('--check')) {
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log(`[pacing] ${plan.milestones.length} milestones and ${arcs.length} arcs valid.`);
  process.exit(0);
}
if (errors.length) console.error('Problems in the milestones file:\n' + errors.join('\n') + '\n');
console.log(pacing.renderPacing(pacing.pacingStatus(plan, now), { all: args.includes('--all') }));
if (arcs) console.log('\n' + pacing.renderArcs(pacing.arcsStatus(arcs, now), { all: args.includes('--all') }));
