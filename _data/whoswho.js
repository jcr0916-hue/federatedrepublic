// The visitor Who's Who page (torenthia-people.html), derived from _data/worldRegistry.json.
// Nothing is tracked here: a person appears only when their registry entry has a `chart`
// (place, group, line, optional portrait). Edit the registry, not this file.
import { readFileSync, existsSync } from 'node:fs';
import statepages from './statepages.js';

const registry = JSON.parse(readFileSync('_data/worldRegistry.json', 'utf8'));

const REPUBLIC_GROUPS = ['Government', 'Legat Consul race', 'Monitors', 'Supreme Court', 'Press', 'Opinion', 'Founding generation'];
const LOCAL_GROUPS = ['Senate', 'Government', 'Courts and law', 'Press', 'Residents'];
const TERRITORIES = [
  { name: 'Korda', url: 'territory-korda.html' },
  { name: 'Morantine', url: 'territory-morantine.html' },
  { name: 'Solara', url: 'territory-solara.html' },
  { name: 'Verdmont', url: 'territory-verdmont.html' },
];

function face(master) {
  if (!master) return null;
  const derived = master.replace(/\.[a-z]+$/i, '-face.webp');
  if (!existsSync(derived)) throw new Error(`worldRegistry: portrait ${master} has no ${derived}; see docs/torenthia/IMAGE-INVENTORY.md`);
  return '/' + derived.replace(/^images\//, '');
}
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const initials = (name) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2);
const surname = (name) => name.split(/\s+/).pop();

const people = (registry.people || []).filter((p) => p.chart).map((p) => ({
  id: p.id,
  name: p.name,
  line: p.chart.line,
  group: p.chart.group,
  place: p.chart.place,
  home: p.chart.home || null,
  story: p.chart.story || null,
  url: p.chart.story ? `torenthia-person-${p.id}.html` : null,
  // chart.portrait is the master in images/. Pages use its 400 px square -face.webp derivative;
  // images/x.webp is served at /x.webp (docs/ASSET-DEPLOYMENT.md).
  portrait: face(p.chart.portrait),
  initials: initials(p.name),
  // Names an article may use for this person: the full name and any aliases, plus the bare
  // surname when no one else in the registry shares it ("Justice Careth", "Vael said").
  match: [p.name, ...(p.aliases || [])],
}));
const surnames = new Map();
for (const p of registry.people || []) surnames.set(surname(p.name), (surnames.get(surname(p.name)) || 0) + 1);
// Surnames that are also ordinary English words, or another person's first name (Renn Alder,
// Renn Asdal), are never matched on their own.
const COMMON_WORDS = new Set(['Sole', 'Mire', 'Hale', 'Vale', 'Cobb', 'Pike', 'Grant', 'Renn', 'Umber']);
for (const p of people) {
  const s = surname(p.name);
  if (surnames.get(s) === 1 && s.length > 3 && !COMMON_WORDS.has(s)) p.match.push(s);
}

const known = new Set(['Republic', ...statepages.map((s) => s.name), ...TERRITORIES.map((t) => t.name)]);
for (const p of people) {
  if (!known.has(p.place)) throw new Error(`worldRegistry: ${p.name} has chart.place "${p.place}", which is not Republic, a State or a Territory`);
  const order = p.place === 'Republic' ? REPUBLIC_GROUPS : LOCAL_GROUPS;
  if (!order.includes(p.group)) throw new Error(`worldRegistry: ${p.name} has chart.group "${p.group}"; use one of ${order.join(', ')}`);
}

function section(name, kind, url, order) {
  const here = people.filter((p) => p.place === name);
  const groups = order.map((g) => ({
    name: g,
    people: here.filter((p) => p.group === g).sort((a, b) => surname(a.name).localeCompare(surname(b.name))),
  })).filter((g) => g.people.length);
  // National figures sit under the Republic; their home place lists them again, without counting them twice.
  const national = kind === 'republic' ? [] : people.filter((p) => p.place === 'Republic' && p.home === name)
    .sort((a, b) => surname(a.name).localeCompare(surname(b.name)));
  return { name, kind, url, id: slug(name), count: here.length, groups, national };
}

export default {
  total: people.length,
  // People of note: a registry entry with chart.story gets a profile page and a name pop-up in articles.
  profiles: people.filter((p) => p.url),
  republic: section('Republic', 'republic', null, REPUBLIC_GROUPS),
  states: statepages.map((s) => section(s.name, 'state', s.url, LOCAL_GROUPS)),
  territories: TERRITORIES.map((t) => section(t.name, 'territory', t.url, LOCAL_GROUPS)),
};
