// Election pacing: compares the milestone table in the Story Clock (docs/torenthia/STORY-CLOCK.md,
// section "## Milestones") with today's date and says, per milestone, whether it is done, due or overdue, with one on-track / behind verdict.
// The desk editor's daily triage carries this report at the top, and `npm run newsroom:pacing` prints it.
// Real-world dates here are internal: this report goes to the Central Editor and John, never to desks.

const MILESTONES_PATH = 'docs/torenthia/STORY-CLOCK.md';

// Read the Story Clock's "## Milestones" section: a "Target:" line naming two dates (results payoff,
// hard limit) and a table | ID | Publish by | Milestone | Files | John decides | Status |.
// Status is "open", "dropped", or "done: <path of the published record>".
function parseClock(text) {
  const sec = String(text || '').match(/^## Milestones[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!sec) return { target: {}, milestones: null };
  const body = sec[1];
  const t = body.match(/Target:?\**[^\n]*?(\d{4}-\d{2}-\d{2})[^\n]*?(\d{4}-\d{2}-\d{2})/);
  const target = t ? { payoff: t[1], hardLimit: t[2] } : {};
  const milestones = [];
  for (const line of body.split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 6 || !/^\**M\d{2}\**$/.test(cells[0])) continue;
    const st = cells[5].replace(/\*/g, '');
    const done = st.match(/^done\b:?\s*`?([^`\s]+)?`?/i);
    const clean = (c) => c.replace(/\*\*/g, '').trim();
    milestones.push({
      id: clean(cells[0]), due: clean(cells[1]), step: clean(cells[2]),
      owner: clean(cells[3]).split(/,\s*|\s+and\s+/).map((x) => x.trim().toLowerCase()).filter(Boolean),
      john: /^(—|-|n\/a|)(\s|$)/i.test(clean(cells[4])) ? null : clean(cells[4]),
      status: done ? 'done' : /^dropped/i.test(st) ? 'dropped' : /^open/i.test(st) ? 'open' : st.toLowerCase(),
      doneBy: done && done[1] ? done[1] : null,
    });
  }
  return { target, milestones };
}
const DAY_MS = 86400000;
const SOON_DAYS = 3; // a milestone due within this many days is "due soon"

function dayOf(date) {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

function parseDay(s) {
  const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
}

// Problems with the file itself (not with the schedule): duplicate ids, bad dates, a done milestone with no record.
function validate(plan) {
  const errors = [];
  const list = plan && Array.isArray(plan.milestones) ? plan.milestones : null;
  if (!list) return ['milestones list missing'];
  const seen = new Set();
  for (const m of list) {
    if (seen.has(m.id)) errors.push(`duplicate id: ${m.id}`);
    seen.add(m.id);
    if (Number.isNaN(parseDay(m.due))) errors.push(`${m.id}: bad due date ${m.due}`);
    if (!['open', 'done', 'dropped'].includes(m.status)) errors.push(`${m.id}: bad status ${m.status}`);
    if (m.status === 'done' && !m.doneBy) errors.push(`${m.id}: done without doneBy (the published record that met it)`);
    if (!Array.isArray(m.owner) || !m.owner.length) errors.push(`${m.id}: no owner desk`);
  }
  for (const k of ['payoff', 'hardLimit']) if (Number.isNaN(parseDay(plan.target && plan.target[k]))) errors.push(`target.${k} missing or bad`);
  return errors;
}

function pacingStatus(plan, now = new Date()) {
  const today = dayOf(now);
  const rows = (plan.milestones || []).map((m) => {
    const due = parseDay(m.due);
    const late = Math.round((today - due) / DAY_MS);
    let state = m.status === 'done' ? 'done' : m.status === 'dropped' ? 'dropped' : late > 0 ? 'overdue' : -late <= SOON_DAYS ? 'due-soon' : 'upcoming';
    return { id: m.id, step: m.step, due: m.due, owner: m.owner || [], john: m.john || null, doneBy: m.doneBy || null, state, daysLate: state === 'overdue' ? late : 0, daysLeft: state === 'due-soon' || state === 'upcoming' ? -late : null };
  });
  const overdue = rows.filter((r) => r.state === 'overdue');
  const worst = overdue.reduce((n, r) => Math.max(n, r.daysLate), 0);
  const hardLimit = parseDay(plan.target && plan.target.hardLimit);
  const verdict = !overdue.length ? 'on track' : worst > 7 || today > hardLimit ? 'behind (serious)' : 'behind';
  return { verdict, today: new Date(today).toISOString().slice(0, 10), target: plan.target || {}, rows, overdue, worstDaysLate: worst };
}

function renderPacing(status, { all = false } = {}) {
  const out = [`## Election pacing: ${status.verdict.toUpperCase()}`, ''];
  const t = status.target || {};
  out.push(`Today ${status.today}. Results payoff target ${t.payoff || '?'}; hard limit ${t.hardLimit || '?'}.${status.overdue.length ? ` ${status.overdue.length} milestone(s) overdue, the worst by ${status.worstDaysLate} day(s).` : ''}`, '');
  const icon = { done: '✓', overdue: '✗', 'due-soon': '!', upcoming: '·', dropped: '–' };
  for (const r of status.rows) {
    if (!all && (r.state === 'done' || r.state === 'dropped' || r.state === 'upcoming') && !(r.state === 'upcoming' && r.daysLeft <= 7)) continue;
    const when = r.state === 'overdue' ? `overdue ${r.daysLate} d` : r.state === 'done' ? `done (${r.doneBy})` : r.state === 'dropped' ? 'dropped' : `due ${r.due} (${r.daysLeft} d)`;
    out.push(`- ${icon[r.state]} **${r.id}** ${r.step} — ${when} · ${r.owner.join(', ')}${r.john && r.state !== 'done' ? ` · needs John: ${r.john}` : ''}`);
  }
  if (!all) out.push('', '(Shown: overdue, due within 7 days. `npm run newsroom:pacing -- --all` lists every milestone.)');
  return out.join('\n');
}

// A filing carries out a milestone when its title or summary names it: "MILESTONE M02".
function milestoneOf(item) {
  const m = `${item.title || ''} ${item.summary || ''}`.match(/\bMILESTONE\s+(M\d{2})\b/i);
  return m ? m[1].toUpperCase() : null;
}


// Story arcs: the "## Arcs" table in the same Story Clock, for planned storylines beyond the election
// milestones (John, 2026-12-09). Columns: | ID | Check by | Arc | Next step | Plan in | Owner | John decides | Status |.
// "Check by" is the real-world day by which the arc's next step should publish, or the row be re-dated
// with a reason. Status is "open", "parked" (deliberately quiet; still re-checked on its date),
// "idea" (John mentioned it; he must say whether it is an arc), "dropped", or "done: <record path>".
const ARC_STATES = ['open', 'parked', 'idea', 'done', 'dropped'];
function parseArcs(text) {
  const sec = String(text || '').match(/^## Arcs[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!sec) return null;
  const clean = (c) => c.replace(/\*\*/g, '').trim();
  const arcs = [];
  for (const line of sec[1].split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 8 || !/^\**A\d{2}\**$/.test(cells[0])) continue;
    const st = cells[7].replace(/\*/g, '');
    const done = st.match(/^done\b:?\s*`?([^`\s]+)?`?/i);
    const word = (st.match(/^[a-z]+/i) || [''])[0].toLowerCase();
    arcs.push({
      id: clean(cells[0]), checkBy: clean(cells[1]), arc: clean(cells[2]), next: clean(cells[3]), plan: clean(cells[4]),
      owner: clean(cells[5]).split(/,\s*|\s+and\s+/).map((x) => x.trim().toLowerCase()).filter((x) => x && !/^(—|-)$/.test(x)),
      john: /^(—|-|n\/a|)(\s|$)/i.test(clean(cells[6])) ? null : clean(cells[6]),
      status: done ? 'done' : ARC_STATES.includes(word) ? word : st.toLowerCase(),
      doneBy: done && done[1] ? done[1] : null,
    });
  }
  return arcs;
}

function validateArcs(arcs) {
  if (!Array.isArray(arcs)) return ['arcs table missing'];
  const errors = [];
  const seen = new Set();
  for (const a of arcs) {
    if (seen.has(a.id)) errors.push(`duplicate arc id: ${a.id}`);
    seen.add(a.id);
    if (Number.isNaN(parseDay(a.checkBy))) errors.push(`${a.id}: bad check-by date ${a.checkBy}`);
    if (!ARC_STATES.includes(a.status)) errors.push(`${a.id}: bad status ${a.status}`);
    if (a.status === 'done' && !a.doneBy) errors.push(`${a.id}: done without doneBy (the published record that finished it)`);
    if (a.status !== 'idea' && a.status !== 'dropped' && !a.owner.length) errors.push(`${a.id}: no owner desk`);
  }
  return errors;
}

const ARC_SOON_DAYS = 14; // an arc whose check-by day is within two weeks is "due soon"
function arcsStatus(arcs, now = new Date()) {
  const today = dayOf(now);
  return (arcs || []).map((a) => {
    const late = Math.round((today - parseDay(a.checkBy)) / DAY_MS);
    const closed = a.status === 'done' || a.status === 'dropped';
    const state = closed ? a.status : late > 0 ? 'overdue' : -late <= ARC_SOON_DAYS ? 'due-soon' : 'upcoming';
    return { ...a, state, daysLate: state === 'overdue' ? late : 0, daysLeft: state === 'due-soon' || state === 'upcoming' ? -late : null };
  });
}

function renderArcs(rows, { all = false } = {}) {
  const shown = rows.filter((r) => all || r.state === 'overdue' || r.state === 'due-soon' || (r.status === 'idea' && r.state !== 'dropped'));
  const overdue = rows.filter((r) => r.state === 'overdue').length;
  const out = [`## Story arcs: ${overdue ? `${overdue} past check-by` : 'none past check-by'}`, ''];
  if (!shown.length) out.push('No arc is due within two weeks.');
  const icon = { done: '✓', overdue: '✗', 'due-soon': '!', upcoming: '·', dropped: '–' };
  for (const r of shown) {
    const when = r.state === 'overdue' ? `check-by passed ${r.daysLate} d ago` : r.state === 'done' ? `done (${r.doneBy})` : r.state === 'dropped' ? 'dropped' : `check by ${r.checkBy} (${r.daysLeft} d)`;
    const tag = r.status === 'parked' ? ' [parked]' : r.status === 'idea' ? ' [idea: needs John]' : '';
    out.push(`- ${icon[r.state]} **${r.id}** ${r.arc}${tag} — ${when}${r.owner.length ? ` · ${r.owner.join(', ')}` : ''}${r.state !== 'done' && r.state !== 'dropped' ? ` · next: ${r.next}` : ''}${r.john && r.state !== 'done' ? ` · needs John: ${r.john}` : ''}`);
  }
  if (!all) out.push('', '(Shown: past check-by, due within 14 days, and ideas awaiting John. `npm run newsroom:pacing -- --all` lists every arc.) A past check-by means: publish the next step, or re-date the row in STORY-CLOCK.md with a reason.');
  return out.join('\n');
}

module.exports = { MILESTONES_PATH, parseClock, validate, pacingStatus, renderPacing, milestoneOf, parseDay, parseArcs, validateArcs, arcsStatus, renderArcs };
