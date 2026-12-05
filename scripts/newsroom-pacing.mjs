#!/usr/bin/env node
// Print the election pacing report: every milestone against today's date, and one verdict.
//   npm run newsroom:pacing            overdue and due-within-a-week milestones
//   npm run newsroom:pacing -- --all   every milestone
//   npm run newsroom:pacing -- --check validate the file (exit 1 on a problem) and check each doneBy record exists
//   --date YYYY-MM-DD                  pretend today is that day
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pacing = require('../api/_newsroom-pacing.js');

const args = process.argv.slice(2);
const at = args.indexOf('--date');
const now = at >= 0 ? new Date(args[at + 1] + 'T12:00:00Z') : new Date();
const plan = pacing.parseClock(fs.readFileSync(pacing.MILESTONES_PATH, 'utf8'));
const errors = pacing.validate(plan);
for (const m of plan.milestones || []) if (m.doneBy && !fs.existsSync(m.doneBy)) errors.push(`${m.id}: doneBy ${m.doneBy} does not exist`);
if (args.includes('--check')) {
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  console.log(`[pacing] ${plan.milestones.length} milestones valid.`);
  process.exit(0);
}
if (errors.length) console.error('Problems in the milestones file:\n' + errors.join('\n') + '\n');
console.log(pacing.renderPacing(pacing.pacingStatus(plan, now), { all: args.includes('--all') }));
