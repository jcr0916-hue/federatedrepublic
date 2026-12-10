import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pacing = require('../api/_newsroom-pacing.js');
const tri = require('../api/_newsroom-triage.js');

const CLOCK = `# Story clock

## Milestones

**Target:** results payoff 2027-01-22; hard limit 2027-02-05.

| ID | Publish by | Milestone | Files | John decides | Status |
|---|---|---|---|---|---|
| M01 | 2026-12-09 | Window closes | federal | Close date | open |
| M02 | 2026-12-11 | Panel notice | federal, election-tracker | Election Day | done: \`torenthia/nrs/torenthia-nrs-128.html\` |
| M03 | 2026-12-30 | Nomination | federal | — | open |

## Next section

| M99 | 2027-01-01 | Not a milestone | x | — | open |
`;

test('the Story Clock on main has a valid milestone table whose done records exist', () => {
  const plan = pacing.parseClock(fs.readFileSync(pacing.MILESTONES_PATH, 'utf8'));
  assert.ok(plan.milestones.length >= 10);
  assert.deepEqual(pacing.validate(plan), []);
  for (const m of plan.milestones) if (m.doneBy) assert.ok(fs.existsSync(m.doneBy), m.doneBy);
});

test('the milestone table parses target, owners, decisions and done records, and stops at the next section', () => {
  const plan = pacing.parseClock(CLOCK);
  assert.deepEqual(plan.target, { payoff: '2027-01-22', hardLimit: '2027-02-05' });
  assert.equal(plan.milestones.length, 3);
  assert.deepEqual(plan.milestones[1].owner, ['federal', 'election-tracker']);
  assert.equal(plan.milestones[1].status, 'done');
  assert.equal(plan.milestones[1].doneBy, 'torenthia/nrs/torenthia-nrs-128.html');
  assert.equal(plan.milestones[2].john, null);
});

test('on track before any due date; behind once one passes; serious after a week', () => {
  const plan = pacing.parseClock(CLOCK);
  assert.equal(pacing.pacingStatus(plan, new Date('2026-12-08T10:00:00Z')).verdict, 'on track');
  const late = pacing.pacingStatus(plan, new Date('2026-12-11T10:00:00Z'));
  assert.equal(late.verdict, 'behind');
  assert.deepEqual(late.overdue.map((r) => r.id), ['M01']);
  assert.equal(pacing.pacingStatus(plan, new Date('2026-12-20T10:00:00Z')).verdict, 'behind (serious)');
  const text = pacing.renderPacing(late);
  assert.match(text, /BEHIND/);
  assert.match(text, /M01\*\* Window closes — overdue 2 d · federal · needs John: Close date/);
  assert.doesNotMatch(text, /M02/, 'done milestones are left out of the short report');
});

test('a filing names its milestone in its title or summary', () => {
  assert.equal(pacing.milestoneOf({ title: 'MILESTONE M02: Elections Panel notice' }), 'M02');
  assert.equal(pacing.milestoneOf({ title: 'Notice', summary: '[canon · high] milestone m05 lot' }), 'M05');
  assert.equal(pacing.milestoneOf({ title: 'A milestone for the town' }), null);
});

test('in triage, a milestone filing is never banked, leads the editor list, and the pacing report opens the triage', () => {
  const now = new Date('2026-12-11T16:00:00Z');
  const pace = pacing.pacingStatus(pacing.parseClock(CLOCK), now);
  const items = [
    { key: 'submissions/federal/m.json', desk: 'federal', kind: 'nrs-proposal', title: 'MILESTONE M01: Window closed', summary: '[canon · high] x' },
    { key: 'submissions/korda/k.json', desk: 'korda', kind: 'article', title: 'Ferry', summary: '[canon · high] y' },
    { key: 'submissions/arvane/a.json', desk: 'arvane', kind: 'article', title: 'Bridge', summary: '[canon · normal] z' },
    { key: 'submissions/varek/v.json', desk: 'varek', kind: 'article', title: 'Pass', summary: '[canon · normal] w' },
  ];
  const reply = { summary: 'Day.', items: [
    { key: items[1].key, route: 'editor', rank: 1, line: 'Ferry.' },
    { key: items[2].key, route: 'editor', rank: 2, line: 'Bridge.' },
    { key: items[3].key, route: 'editor', rank: 3, line: 'Pass.' },
    { key: items[0].key, route: 'bank', rank: 4, line: 'Dry.' },
  ] };
  const body = tri.renderTriage(reply, items, now, [], null, { pace });
  assert.match(body, /^Desk editor triage[^\n]*\n\n## Election pacing: BEHIND/);
  assert.match(body, /## editor\n- MILESTONE M01 · \*\*federal\*\*: MILESTONE M01: Window closed/);
  assert.match(body, /- #1 \*\*korda\*\*: Ferry/);
  assert.match(body, /## bank\n- #2 \*\*arvane\*\*[^\n]*Banked by the pacing rule: M01 overdue/);
  assert.match(body, /\*\*varek\*\*[^\n]*Banked by the pacing rule/);
});

test('with nothing overdue, the pacing rule banks nothing', () => {
  const now = new Date('2026-12-01T16:00:00Z');
  const pace = pacing.pacingStatus(pacing.parseClock(CLOCK), now);
  const items = ['a', 'b', 'c'].map((x) => ({ key: `submissions/${x}/${x}.json`, desk: x, kind: 'article', title: x.toUpperCase(), summary: '[canon · normal] s' }));
  const reply = { summary: 'Day.', items: items.map((it, i) => ({ key: it.key, route: 'editor', rank: i + 1, line: 'ok' })) };
  const body = tri.renderTriage(reply, items, now, [], null, { pace });
  assert.doesNotMatch(body, /## bank/);
  assert.match(body, /## Election pacing: ON TRACK/);
});

const ARCS = `# Story clock

## Arcs

| ID | Check by | Arc | Next step | Plan in | Owner | John decides | Status |
|---|---|---|---|---|---|---|---|
| A01 | 2027-01-29 | Court seats | Seat-class record | STORY-STATUS | federal | Nominees | open |
| A02 | 2026-12-20 | Wexler for Governor | Nothing yet | PCP §11 | kelvant | — | parked |
| A03 | 2026-12-16 | A remembered Governor | None | — | — | Keep or drop | idea |
| A04 | 2026-12-01 | Old thread | Done | — | federal | — | done: \`torenthia/nrs/torenthia-nrs-128.html\` |

## Next section

| A99 | 2027-01-01 | Not an arc | x | x | x | — | open |
`;

test('the Story Clock on main has a valid arcs table whose owners are roster desks', () => {
  const arcs = pacing.parseArcs(fs.readFileSync(pacing.MILESTONES_PATH, 'utf8'));
  assert.ok(arcs.length >= 5);
  assert.deepEqual(pacing.validateArcs(arcs), []);
  const roster = JSON.parse(fs.readFileSync('docs/torenthia/agents/desks.json', 'utf8'));
  const ids = new Set([...roster.desks.map((d) => d.id), 'editor']);
  for (const a of arcs) for (const o of a.owner) assert.ok(ids.has(o), `${a.id}: ${o}`);
});

test('the arcs table parses owners, decisions, statuses and stops at the next section', () => {
  const arcs = pacing.parseArcs(ARCS);
  assert.equal(arcs.length, 4);
  assert.deepEqual(arcs[2].owner, []);
  assert.equal(arcs[1].john, null);
  assert.equal(arcs[3].status, 'done');
  assert.equal(arcs[3].doneBy, 'torenthia/nrs/torenthia-nrs-128.html');
  assert.deepEqual(pacing.validateArcs(arcs), []);
  assert.equal(pacing.parseArcs('# no table'), null);
  assert.deepEqual(pacing.validateArcs([{ ...arcs[0], status: 'someday' }, { ...arcs[0], owner: [] }]), ['A01: bad status someday', 'duplicate arc id: A01', 'A01: no owner desk']);
});

test('arcs past check-by or within two weeks are shown, with ideas awaiting John; done and far-off arcs are not', () => {
  const rows = pacing.arcsStatus(pacing.parseArcs(ARCS), new Date('2026-12-18T10:00:00Z'));
  assert.deepEqual(rows.map((r) => r.state), ['upcoming', 'due-soon', 'overdue', 'done']);
  const text = pacing.renderArcs(rows);
  assert.match(text, /1 past check-by/);
  assert.match(text, /A03\*\* A remembered Governor \[idea: needs John\] — check-by passed 2 d ago/);
  assert.match(text, /A02\*\* Wexler for Governor \[parked\] — check by 2026-12-20 \(2 d\) · kelvant/);
  assert.doesNotMatch(text, /A01|A04/);
  assert.match(pacing.renderArcs(rows, { all: true }), /A04\*\* Old thread — done/);
});

test('the triage report carries the arcs below the pacing report', () => {
  const plan = pacing.parseClock(CLOCK);
  const pace = pacing.pacingStatus(plan, new Date('2026-12-11T10:00:00Z'));
  const arcRows = pacing.arcsStatus(pacing.parseArcs(ARCS), new Date('2026-12-18T10:00:00Z'));
  const body = tri.renderTriage({ summary: 'Quiet day.', rows: [] }, [], new Date('2026-12-11T10:00:00Z'), [], null, { pace, arcRows });
  assert.ok(body.indexOf('## Election pacing') < body.indexOf('## Story arcs'));
  assert.match(body, /A03/);
});
