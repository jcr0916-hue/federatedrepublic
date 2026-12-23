// Navigation for the Torenthia pages (see lib/sites.mjs for which pages those are).
// The framework site's navigation stays in navigation.json. Stories come from
// currentFiles.json, so a new dossier appears here without a nav edit.
import fs from 'node:fs';

const files = JSON.parse(fs.readFileSync('_data/currentFiles.json', 'utf8'));

export default [
  { label: 'The Republic Now', url: 'torenthia.html' },
  { label: 'The Record', url: 'torenthia-record.html' },
  { label: "Who's Who", url: 'torenthia-people.html' },
  // Shown from the day the ballot opens (nav.js reads data-show-from); _data/ballot.json.
  { label: 'Election', showFrom: '2027-01-04', links: [
    ['Voter guide', 'torenthia-voter-guide.html'],
    ['Sample ballot', 'torenthia-ballot.html'],
  ] },
  { label: 'Places', links: [
    ['States and Territories', 'republic-at-a-glance.html'],
    ['Atlas', 'atlas.html'],
  ] },
  { label: 'Stories', links: [
    ...files.map((f) => [f.short, `dossier-${f.id}.html`]),
    ['Dispatches and voices', 'torenthia.html#dispatches'],
  ] },
  { label: 'The Constitution', links: [
    ['Read the Constitution', 'annotated.html'],
    ['Scenario Library', 'scenarios.html'],
    ['The Federated Republic home', 'index.html'],
  ] },
];
