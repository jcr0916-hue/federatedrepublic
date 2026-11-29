#!/usr/bin/env node
// Checks every published poll (a world record with a `worldPoll` block) before the site builds:
// required method fields, sample allocation by population, margin of error, and how far an approval
// figure may move from the one before it. See lib/polls.mjs and the Public Opinion desk brief.
import { readPublishingRecords } from '../lib/world-publishing.mjs';
import { pollProblems, areasFrom } from '../lib/polls.mjs';
import stats from '../_data/stats.js';

const records = readPublishingRecords();
const known = new Set(records.map((r) => r.data.worldId));
const polls = records.filter((r) => r.data.worldPoll)
  .sort((a, b) => a.data.worldDate.localeCompare(b.data.worldDate, 'en', { numeric: true }) || (a.data.worldSeq ?? 0) - (b.data.worldSeq ?? 0));

// Before the first documented national poll, the Stats ledger's figures are the baseline.
const ledger = Object.fromEntries(stats.executive.flatMap((ex) => ex.metrics.filter((m) => m.label === 'Public approval').map((m) => [ex.name, { value: m.value, fromLedger: true }])));
const priorByScope = { national: { ...ledger } };
const areas = areasFrom(stats);
let failed = 0;

for (const r of polls) {
  const poll = r.data.worldPoll;
  const scopeKey = poll.scope === 'local' ? `local:${poll.area}` : 'national';
  const prior = priorByScope[scopeKey] || {};
  const problems = pollProblems(poll, { areas, prior, known });
  for (const msg of problems) { console.error(`[polls FAIL] ${r.inputPath}: ${msg}`); failed++; }
  const next = { ...prior };
  for (const q of poll.questions || []) if (q.measure === 'approval' && q.subject && typeof q.results?.Approve === 'number') next[q.subject] = { value: q.results.Approve, fromLedger: false };
  priorByScope[scopeKey] = next;
}

if (failed) process.exitCode = 1;
else console.log(`[polls PASS] ${polls.length} published poll(s) checked.`);
