import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import stats from '../_data/stats.js';
import { marginOfError, allocate, areasFrom, pollProblems, latestApproval, withPolls, CAP } from '../lib/polls.mjs';

const areas = areasFrom(stats);
const good = (over = {}) => ({
  pollster: 'Test Polling', scope: 'national', population: 'Adults', fieldwork: 'Year 14, Month 2, Days 3–6',
  method: 'Mixed', n: 1200, moe: 3.2, weighting: 'Area, age', undecided: 'Shown as Not sure',
  allocation: allocate(1200, areas), shiftCause: [],
  questions: [{ id: 'cc', measure: 'approval', subject: 'Elin Thoss', text: 'Approve?', results: { Approve: 44, Disapprove: 41, 'Not sure': 15 } }],
  ...over,
});

test('margin of error and allocation', () => {
  assert.equal(marginOfError(1000), 3.1);
  assert.equal(marginOfError(400), 4.9);
  const a = allocate(1200, areas);
  assert.equal(Object.values(a).reduce((s, v) => s + v, 0), 1200);
  assert.ok(a.Harren > a.Verdmont);
});

test('a complete poll passes; gaps and impossible numbers are named', () => {
  assert.deepEqual(pollProblems(good(), { areas }), []);
  assert.ok(pollProblems(good({ moe: 1.5 }), { areas }).some((p) => /below/.test(p)));
  assert.ok(pollProblems(good({ allocation: { Harren: 1200 } }), { areas }).some((p) => /allocation for Merath/.test(p)));
  assert.ok(pollProblems(good({ fieldwork: '' }), { areas }).some((p) => /fieldwork/.test(p)));
  const bad = good({ questions: [{ id: 'x', text: 'q', results: { Yes: 70, No: 50 } }] });
  assert.ok(pollProblems(bad, { areas }).some((p) => /add to 120/.test(p)));
  assert.deepEqual(pollProblems(good({ scope: 'local', area: 'Korda', allocation: undefined }), { areas }), []);
});

test('approval moves slowly unless a published record explains it', () => {
  const prior = { 'Elin Thoss': { value: 40, fromLedger: false } };
  assert.ok(pollProblems(good(), { areas, prior }).some((p) => /moved 4 points/.test(p)));
  const known = new Set(['torenthia-news-150']);
  assert.deepEqual(pollProblems(good({ shiftCause: ['torenthia-news-150'] }), { areas, prior, known }), []);
  assert.ok(pollProblems(good({ shiftCause: ['torenthia-news-999'] }), { areas, prior, known }).some((p) => /not published/.test(p)));
  assert.deepEqual(pollProblems(good(), { areas, prior: { 'Elin Thoss': { value: 43 - 0, fromLedger: true } } }), []);
  assert.equal(CAP.firstPoll, 5);
});

test('the newest national poll feeds the Consuls approval; Assembly support is untouched', () => {
  const rec = (seq, date, value, scope = 'national') => ({ url: `/p${seq}.html`, data: { worldSeq: seq, worldDate: date, worldTitle: `Poll ${seq}`, worldPoll: { ...good(), scope, area: scope === 'local' ? 'Korda' : undefined, questions: [{ measure: 'approval', subject: 'Elin Thoss', results: { Approve: value } }] } } });
  const pieces = [rec(2, '14.03', 45), rec(1, '14.02', 44), rec(3, '14.04', 30, 'local')];
  assert.equal(latestApproval(pieces)['Elin Thoss'].value, 45);
  const ex = withPolls(stats.executive, pieces);
  const thoss = ex.find((e) => e.name === 'Elin Thoss');
  assert.equal(thoss.metrics.find((m) => m.label === 'Public approval').value, 45);
  assert.equal(thoss.metrics.find((m) => m.label === 'Assembly support').value, stats.executive[0].metrics[0].value);
  assert.equal(ex.find((e) => e.name === 'Casimir Rehn').poll, undefined);
});

test('the committed sampling frame matches the Stats ledger', () => {
  const r = spawnSync(process.execPath, ['scripts/poll-frame.mjs', '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});
