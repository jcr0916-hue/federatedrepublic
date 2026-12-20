// Torenthia newsroom: the names check a desk runs on its own story before filing.
//
// The Central Editor's most common fix was renaming a new character whose name sat one letter
// from someone already in the cast (Tannis Rehl beside Casimir Rehn, Marl Dace beside Maren Dael),
// shared a surname or first name with a cast member (Olenna Farr beside Lena Farr, Maren Holt beside
// three Marens), or a story filed with no byline. The rule was in every prompt and was still missed,
// so the runner now checks the draft against docs/torenthia/KNOWN-NAMES.md (already loaded as a
// shared source) and gives the writer one pass to fix what it finds. Report only: a finding never
// stops a filing, and anything left after the fix pass goes to the editor in the notes ledger.

const TITLES = new Set(('Governor Senator Speaker Consul Monitor Justice Judge Deputy Mayor Lieutenant President Chief Clerk Director '
  + 'Delegate Minister Secretary Auditor Commissioner Registrar Councillor Councilor Superintendent Treasurer Chair Chairman Chairwoman '
  + 'Professor Doctor Dr Mr Mrs Ms Mx Captain Officer Inspector Warden Administrator Reverend Sister Brother Elder Assemblymember Member '
  + 'Representative Unit Incumbent Candidate Former Acting Interim Coordinator Pilot Engineer Reporter Editor Legat Civic Executive Judicial Sheriff Constable Marshal Ambassador').split(' '));
// Words that open the capitalized runs of bodies, places and sentence starts rather than names.
const NOT_FIRST = new Set(('The A An And But Or Of In On At For From To By With As If When While Since After Before This That These Those '
  + 'It Its He She They We I You His Her Their Our My Your Year Month Day State Federal Territorial Territory County City Town North South '
  + 'East West Upper Lower New Old Port Harbor Lake River Mount Saint St National Republic Public Joint General Supreme High Office '
  + 'Department Council Assembly Senate Committee Panel Commission Board Authority Service Court Registry Record Records January February '
  + 'March April May June July August September October November December Monday Tuesday Wednesday Thursday Friday Saturday Sunday').split(' '));

function editDistance(a, b) {
  a = a.toLowerCase(); b = b.toLowerCase();
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

function section(md, heading) {
  const at = md.indexOf(`\n## ${heading}`);
  if (at < 0) return '';
  const next = md.indexOf('\n## ', at + 4);
  return md.slice(at, next < 0 ? undefined : next);
}

// People and avoided names from KNOWN-NAMES.md ("- Full Name: note" bullets).
function knownCast(md) {
  const bullets = (text) => [...String(text).matchAll(/^- ([^:\n]+):/gm)].map((m) => m[1].trim());
  const people = bullets(section(md, 'People in the cast registry'))
    .map((n) => n.split(/\s+/)).filter((w) => w.length >= 2 && w.every((x) => /^[A-Z][\p{L}'’-]+$/u.test(x)))
    .map((w) => ({ name: w.join(' '), first: w[0], last: w[w.length - 1] }));
  const avoid = bullets(section(md, 'Names to avoid')).filter((n) => /^[A-Z][\p{L}'’-]+ [A-Z][\p{L}'’-]+$/u.test(n));
  return { people, avoid, text: String(md) };
}

// "First Last" pairs in the story, skipping titles and the openings of bodies and places.
function personCandidates(story) {
  const out = new Set();
  const text = String(story);
  const lowerWords = new Set((text.match(/(?<![\p{L}'’-])\p{Ll}[\p{Ll}'’-]*/gu) || []));
  const cap = /^[A-Z][\p{Ll}'’-]+$/u;
  // Runs of capitalized words joined by spaces only (no line break or punctuation between them).
  for (const m of text.matchAll(/[A-Z][\p{Ll}'’-]+(?:[ \t]+[A-Z][\p{Ll}'’-]+)+/gu)) {
    const w = m[0].split(/[ \t]+/).map((x) => x.replace(/['’]s$/, ''));
    for (let i = 0; i + 1 < w.length; i++) {
      const first = w[i]; const last = w[i + 1];
      if (!cap.test(first) || !cap.test(last) || last.length < 3) continue;
      if (TITLES.has(first) || NOT_FIRST.has(first) || NOT_FIRST.has(last) || TITLES.has(last)) continue;
      // An ordinary word capitalized by a headline or sentence start ("Keeping Thoss", "Water Mark").
      if (lowerWords.has(first.toLowerCase())) continue;
      out.add(`${first} ${last}`);
    }
  }
  return [...out];
}

function hasByline(story) {
  return /(^|\n)\s*[*_]*\s*by\s+[A-Z][\p{L}'’.-]+(\s+[A-Z][\p{L}'’.-]+)*/iu.test(String(story).slice(0, 800));
}

// What a desk's story draft should fix before filing. Each finding is one plain sentence.
function nameFindings(story, knownNamesMd, { requireByline = true, knownText = '' } = {}) {
  const cast = knownCast(knownNamesMd || '');
  const findings = [];
  if (requireByline && !hasByline(story)) findings.push('No byline: put a line "By <reporter> · <outlet>" under the headline, using a registered outlet and byline where one fits.');
  if (!cast.people.length) return findings;
  const known = new Set(cast.people.map((p) => p.name));
  const firsts = new Map(); const lasts = new Map();
  for (const p of cast.people) {
    if (!firsts.has(p.first)) firsts.set(p.first, []); firsts.get(p.first).push(p.name);
    if (!lasts.has(p.last)) lasts.set(p.last, []); lasts.get(p.last).push(p.name);
  }
  for (const name of personCandidates(story)) {
    if (known.has(name)) continue;
    if (cast.avoid.includes(name)) { findings.push(`"${name}" is on the names-to-avoid list.`); continue; }
    if (cast.text.includes(name) || knownText.includes(name)) continue; // a listed body or place, or a name the desk's sources already use
    const [first, last] = name.split(' ');
    const same = lasts.get(last);
    if (same) { findings.push(`"${name}" shares the surname of ${same.join(', ')}.`); continue; }
    const nearLast = cast.people.find((p) => last.length >= 4 && p.last.length >= 4 && p.last[0] === last[0] && editDistance(p.last, last) === 1);
    if (nearLast) { findings.push(`"${name}": ${last} is one letter from ${nearLast.name}.`); continue; }
    const sameFirst = firsts.get(first);
    if (sameFirst) { findings.push(`"${name}" shares the first name of ${sameFirst.join(', ')}.`); continue; }
  }
  return findings;
}

// The story part of a filed body (the notes ledger follows "\n\n---\nNotes for the editor:").
function storyPart(body) {
  const at = String(body).indexOf('\n\n---\nNotes for the editor:');
  return at < 0 ? String(body) : String(body).slice(0, at);
}

// Filings other than articles that also get the check: profiles (kind character) and any filing
// whose title starts with PROFILE: or DOMAIN:, with or without a MILESTONE Mxx: prefix.
function namesCheckedFiling(proposal) {
  if (!proposal) return false;
  if (proposal.kind === 'character') return true;
  return /^\s*(?:MILESTONE\s+M\d+:\s*)?(?:PROFILE|DOMAIN):/i.test(String(proposal.title || ''));
}

function fixRequest(findings) {
  return ['A names check against KNOWN-NAMES.md found:', ...findings.map((f) => `- ${f}`), '',
    'Send the same filing again as one valid JSON object with the same fields, fixing these and changing nothing else. '
    + 'Rename any new person the check flags to a name that is not one letter from, and shares neither first name nor surname with, anyone in KNOWN-NAMES.md; '
    + 'if the flagged person is meant to be someone already listed, use that person\'s listed name exactly. List every rename in notesForEditor. JSON only.'].join('\n');
}

module.exports = { nameFindings, namesCheckedFiling, personCandidates, knownCast, hasByline, storyPart, fixRequest, editDistance };
