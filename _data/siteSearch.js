// Build-time entries for the site search box (site-search.js). Everything here comes from files the
// site already publishes, so the search never drifts from the pages it points to:
//   articles   → reading.json (annotated.html#artN)
//   scenarios  → lib/scenarios.mjs (the same loader as the Scenario Library)
//   quick sheets, diagrams → their own pages; defined terms → their provision
// Provisions are searched from search-index.js, which the annotated page already ships.
import fs from 'node:fs';
import {loadScenarios} from '../lib/scenarios.mjs';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
const read = file => fs.readFileSync(file, 'utf8');
const decode = s => s.replace(/&amp;/g, '&').replace(/&rsquo;|&#8217;/g, '’').replace(/&mdash;/g, '—').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const tag = (html, re) => (html.match(re) || [])[1]?.trim();

export default function () {
  const entries = [];

  for (const article of JSON.parse(read('_data/reading.json'))) {
    const name = article.title.replace(/^Article [IVXL]+\s+—\s+/, '');
    entries.push({
      kind: 'article', roman: ROMAN[article.number], number: article.number, title: name,
      desc: article.summary, href: `annotated.html#art${article.number}`,
      sheet: (article.links || []).find(([label]) => label === 'Quick Sheet')?.[1] || '',
    });
  }

  for (const file of fs.readdirSync('.').filter(f => /^quicksheet-.*\.html$/.test(f)).sort()) {
    const html = read(file);
    const title = decode(tag(html, /<title>([^<]*)<\/title>/) || '').replace(/^Quick Sheet\s+—\s+/, '').replace(/\s+—\s+The Federated Republic$/, '');
    if (!title) throw new Error(`${file}: missing <title> for site search`);
    entries.push({kind: 'sheet', title, desc: decode(tag(html, /<meta name="description" content="([^"]*)"/) || ''), href: file});
  }

  for (const s of loadScenarios().entries) {
    entries.push({kind: 'scenario', title: s.title, desc: s.desc, href: s.href, refs: s.refs.slice(0, 6), minutes: s.minutes});
  }

  // Defined terms (the pop-up definitions) jump to the provision that defines them.
  const glossary = JSON.parse(read('_data/glossary.json'));
  for (const term of Object.values(glossary)) {
    entries.push({kind: 'term', title: term.label, desc: term.popup, href: term.ref ? `annotated.html#${term.ref}` : 'annotated.html', refs: term.citation || []});
  }

  const diagrams = read('diagrams.html');
  for (const m of diagrams.matchAll(/class="dcard(?: dcard-active)?" data-tab="([^"]+)"[\s\S]*?class="dcard-title">([^<]*)<[\s\S]*?class="dcard-hook">([^<]*)</g)) {
    entries.push({kind: 'diagram', title: decode(m[2].trim()), desc: decode(m[3].trim()), href: `diagrams.html#tab-${m[1]}`});
  }

  const pages = [
    ['Read the annotated Constitution', 'annotated.html', 'All twenty articles with optional design rationale', 'constitution text annotated read'],
    ['Scenario Library', 'scenarios.html', 'Every scenario, grouped by topic', 'stories cases examples'],
    ['Quick Sheets', 'quicksheets.html', 'One-page guides to how each part works', 'summaries reference cheat'],
    ['Diagrams', 'diagrams.html', 'Follow a bill, an appointment or an emergency step by step', 'flowchart process visual'],
    ['Torenthia, our fictional world', 'torenthia.html', 'A country that runs on this Constitution', 'fiction country world news'],
    ['Design History & Change Log', 'constitutional-history.html', 'How the Constitution changed over time', 'history changes amendments log'],
    ['Download the Constitution (PDF)', 'constitution-current.pdf', 'The current text as a PDF', 'pdf download print'],
    ['About the Project', 'about.html', 'What the project is, its numbers and milestones', 'about project milestones timeline stats numbers history follow'],
    ['Sources & Inspiration', 'sources.html', 'What the framework draws on', 'sources bibliography inspiration'],
    ['Contact', 'contact.html', 'Get in touch', 'email feedback'],
    ['AI Features & Privacy', 'ai-features.html', 'How the optional AI tools work and what they keep', 'ai privacy navigator'],
  ];
  for (const [title, href, desc, keywords] of pages) entries.push({kind: 'page', title, desc, href, keywords});

  return entries;
}
