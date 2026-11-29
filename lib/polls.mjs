// Public opinion polls in Torenthia (the Public Opinion desk, docs/torenthia/agents/public-opinion/).
//
// A published poll is an ordinary world record (worldKind "news", the pollster as worldOutlet) with a
// structured `worldPoll` block in its front matter. This module keeps polls believable and wires them
// into the site:
//   - the sample is allocated across States and Territories by population;
//   - the margin of error follows from the sample size;
//   - an approval figure cannot jump from one poll to the next without a published cause;
//   - the newest Republic-wide poll supplies each Consul's public approval on the front page.

export const Z95 = 1.96;
export const CAP = { normal: 3, withCause: 6, firstPoll: 5 };

// ±percentage points at 95% for a proportion near 50%, with an optional design effect.
export function marginOfError(n, designEffect = 1) {
  return Math.round(Z95 * Math.sqrt((0.25 * designEffect) / n) * 1000) / 10;
}

// Largest-remainder allocation of n respondents over areas [{ name, pop }].
export function allocate(n, areas) {
  const total = areas.reduce((s, a) => s + a.pop, 0);
  const raw = areas.map((a) => ({ name: a.name, exact: (n * a.pop) / total }));
  const out = raw.map((r) => ({ name: r.name, n: Math.floor(r.exact), rem: r.exact - Math.floor(r.exact) }));
  let left = n - out.reduce((s, r) => s + r.n, 0);
  for (const r of [...out].sort((a, b) => b.rem - a.rem)) { if (left-- <= 0) break; r.n += 1; }
  return Object.fromEntries(out.map((r) => [r.name, r.n]));
}

export const areasFrom = (stats) => [...stats.states, ...stats.territories].map((a) => ({ name: a.name, pop: a.pop }));

const num = (v) => typeof v === 'number' && Number.isFinite(v);

// Every way a poll block falls short. `prior` is the newest earlier approval per subject in the same
// scope: { [subject]: { value, fromLedger } }; `known` is the set of published record ids.
export function pollProblems(poll, { areas, prior = {}, known = new Set() } = {}) {
  const p = [];
  if (!poll || typeof poll !== 'object') return ['worldPoll is missing'];
  for (const k of ['pollster', 'population', 'method', 'weighting', 'undecided'])
    if (typeof poll[k] !== 'string' || !poll[k].trim()) p.push(`${k} is required`);
  if (!poll.fieldwork || typeof poll.fieldwork !== 'string') p.push('fieldwork dates are required (for example "Year 14, Month 2, Days 3–6")');
  if (!['national', 'local'].includes(poll.scope)) p.push('scope must be "national" or "local"');
  if (poll.scope === 'local' && !(typeof poll.area === 'string' && poll.area.trim())) p.push('a local poll names its area');
  if (!Number.isInteger(poll.n) || poll.n < 300 || poll.n > 5000) p.push('n must be a whole number from 300 to 5,000');
  if (Number.isInteger(poll.n) && num(poll.moe)) {
    const floor = marginOfError(poll.n);
    if (poll.moe < floor - 0.1) p.push(`moe ±${poll.moe} is below the ±${floor} that n=${poll.n} allows`);
  } else p.push('moe (± points at 95%) is required');
  if (poll.scope === 'national' && Number.isInteger(poll.n) && areas) {
    const expected = allocate(poll.n, areas);
    const given = poll.allocation || {};
    const sum = Object.values(given).reduce((s, v) => s + (Number(v) || 0), 0);
    if (sum !== poll.n) p.push(`allocation adds to ${sum}, not n=${poll.n}`);
    for (const [name, want] of Object.entries(expected)) {
      const got = Number(given[name]) || 0;
      if (Math.abs(got - want) > Math.max(5, want * 0.1)) p.push(`allocation for ${name} is ${got}; population share gives about ${want}`);
    }
  }
  if (!Array.isArray(poll.questions) || !poll.questions.length) p.push('at least one question is required');
  const causes = Array.isArray(poll.shiftCause) ? poll.shiftCause.filter((id) => known.has(String(id).replace(/\.html$/, ''))) : [];
  for (const q of poll.questions || []) {
    const label = q.id || q.text || '(question)';
    if (!q.text) p.push(`${label}: question text is required`);
    const r = q.results && typeof q.results === 'object' ? q.results : null;
    if (!r || !Object.keys(r).length) { p.push(`${label}: results are required`); continue; }
    const total = Object.values(r).reduce((s, v) => s + (Number(v) || 0), 0);
    if (Math.abs(total - 100) > 2) p.push(`${label}: results add to ${total}, not about 100`);
    if (q.measure === 'approval') {
      if (!q.subject) p.push(`${label}: an approval question names its subject`);
      if (!num(r.Approve)) p.push(`${label}: an approval question reports "Approve"`);
      const before = prior[q.subject];
      if (before && num(r.Approve)) {
        const cap = before.fromLedger ? CAP.firstPoll : causes.length ? CAP.withCause : CAP.normal;
        const move = Math.abs(r.Approve - before.value);
        if (move > cap) p.push(`${label}: approval moved ${move} points from ${before.value}; the limit is ${cap}${before.fromLedger ? ' for the first documented poll' : causes.length ? '' : ' without a published cause (shiftCause)'}`);
      }
    }
  }
  if (Array.isArray(poll.shiftCause) && causes.length !== poll.shiftCause.length) p.push('shiftCause names a record that is not published');
  return p;
}

// Poll records, oldest first (world chronology order is supplied by the caller's sort).
export const pollRecords = (pieces) => [...pieces].filter((p) => p.data.worldPoll).sort((a, b) =>
  a.data.worldDate.localeCompare(b.data.worldDate, 'en', { numeric: true }) || (a.data.worldSeq ?? 0) - (b.data.worldSeq ?? 0));

// The newest Republic-wide approval for each subject: { [subject]: { value, url, pollster, date, n, moe } }.
export function latestApproval(pieces) {
  const out = {};
  for (const p of pollRecords(pieces)) {
    const poll = p.data.worldPoll;
    if (poll.scope !== 'national') continue;
    for (const q of poll.questions || []) {
      if (q.measure === 'approval' && q.subject && num(q.results?.Approve))
        out[q.subject] = { value: q.results.Approve, url: p.url, title: p.data.worldTitle, pollster: poll.pollster, date: p.data.worldDate, n: poll.n, moe: poll.moe };
    }
  }
  return out;
}

// The executive ledger with each "Public approval" taken from the newest national poll, when there is one.
export function withPolls(executive, pieces) {
  const latest = latestApproval(pieces);
  return executive.map((ex) => {
    const poll = latest[ex.name];
    if (!poll) return ex;
    return { ...ex, poll, metrics: ex.metrics.map((m) => m.label === 'Public approval' ? { ...m, value: poll.value, polled: true } : m) };
  });
}
