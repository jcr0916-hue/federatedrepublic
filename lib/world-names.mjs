// Known names for the World: the bodies, programs and places the published record already uses.
//
// The desks are free to invent people, places and bodies. What they need is to know what is
// already there, so they reuse it and do not create a near-twin by accident (Terrene and
// Terenne, a "Harbor Authority" beside a Port Authority). This module builds that list from the
// published records and the cast registry, and checks a draft against it.
//
// No model is involved. Extraction is deliberately narrow: a phrase is kept only when it ends in
// (or starts with) a body or place word, so template labels and sentence fragments stay out. Every
// check result is a note for the editor; nothing here blocks a filing.

import { editDistance } from "./world-registry.mjs";

export const JURISDICTIONS = [
  "Harren", "Merath", "Orath", "Aldenmere", "Caldenmere", "Kelvant", "Selvane", "Arvane",
  "Varek", "Rhovane", "Norvane", "Corindal", "Korda", "Morantine", "Solara", "Verdmont",
];

const BODY_END = /^(Authority|Office|Offices|Council|Commission|Board|Panel|Bureau|Service|Services|Program|Programme|Fund|Committee|Court|Agency|Department|Registry|Monitor|Assembly|Trust|Directorate|Ministry|Institute|Administration|Treasury|Secretariat|Inspectorate|Library|School|Hospital|Corporation|Company|Union|Compact|Academy|University|College|Museum)$/;
const BODY_START = /^(Department|Office|Ministry|Bureau|Board|Commission|Council|Committee|Court|Fund|Trust|Directorate)$/;
const BODY_CONNECTOR = /^(of|for|on)$/;
const PLACE_END = /^(Lake|River|Bay|Harbor|Harbour|Port|Ridge|Valley|Island|Islands|Ford|Crossing|Station|Bridge|Road|Ferry|Point|Pass|Mountain|Hill|Hills|Coast|Cape|Strait|Sound|Falls|Landing|Heights|Junction|City|Town|Village|County|Territory|Basin|Plain|Plains|Wharf|Quay|Canal|Square|Market|Terminal|Depot|Mill|Marsh|Forest|Woods)$/;
const PLACE_START = /^(Lake|Mount|Fort|Port|Cape|Saint|Isle)$/;

// Words that are capitalized only because they begin a sentence or a clause.
const LEAD_WORDS = new Set(["A", "An", "The", "At", "In", "On", "Of", "For", "From", "To", "By", "With", "Near", "Under", "Over", "After", "Before", "During", "Since", "Until", "While", "When", "Where", "If", "As", "But", "And", "Or", "So", "Then", "This", "That", "These", "Those", "Its", "Their", "His", "Her", "Our", "Some", "Many", "Most", "Each", "Every", "All", "No", "Not", "Both", "Between", "Across", "Along", "Into", "Through", "About", "Against", "Without", "Within", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Last", "Next", "First", "Second", "Third", "New", "Old", "Because", "Includes", "Whatever", "Whether", "Also", "Only", "Even", "Still", "Yet", "Now", "Here", "There", "Which", "What", "Who", "Whose", "How", "Why", "Any", "Another", "Other", "Such", "Subject", "Act", "Depleted", "Responding", "Certifying"]);
const NUMBER_WORD = /^(One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Twenty|Thirty|Forty|Fifty|Sixty|Seventy|Eighty|Ninety|Hundred)(-|$)/;
// Field labels in the NRS and diplomatic record templates, not names.
const LABELS = new Set(["filing authority", "issuing authority", "constitutional authority", "issuing authority office", "record identification", "record type", "document type", "public record", "federal office", "domestic notification", "executive communication", "national record system", "publication certificate"]);

// Second words that mark a sentence ("Lake Has frozen"), not a lake.
const PLACE_BAD = new Set(["Has", "Is", "Was", "Thaws", "Before", "After", "Corridor", "Report", "Incident", "Conference", "Will", "Would", "Could", "Can"]);

const CONNECTORS = new Set(["of", "for", "on", "and", "the", "de", "la", "du"]);

export function recordText(content) {
  const main = String(content).match(/<main[\s\S]*<\/main>/i);
  return (main ? main[0] : String(content))
    .replace(/<(script|style|nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6]|td|th|tr|dt|dd|figcaption|blockquote)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&rsquo;|&#8217;|&apos;|&#39;/g, "’")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/[ \t]+/g, " ");
}

const isCap = (w) => /^[A-Z][A-Za-z’'\-]*$/.test(w);
const stripPoss = (w) => w.replace(/[’']s$/, "");

// Runs of capitalized words (with of/for/on/and/the joining them) that do not cross punctuation.
export function capitalizedRuns(text) {
  const runs = [];
  for (const line of String(text).split(/\n+/)) {
    if (/Year \d+, Month \d+/.test(line) && line.length < 220) continue; // byline and dateline lines
    for (const chunk of line.split(/[.,;:!?()“”"—–\[\]]+/)) {
      const words = chunk.trim().split(/\s+/).filter(Boolean);
      let cur = [];
      const flush = () => {
        while (cur.length && !isCap(cur[cur.length - 1])) cur.pop();
        if (cur.length) runs.push(cur.map(stripPoss));
        cur = [];
      };
      for (const w of words) {
        if (isCap(w)) {
          cur.push(w);
          if (/[’']s$/.test(w)) flush();
        } else if (cur.length && CONNECTORS.has(w) && (w !== "the" || /^(of|for|on)$/.test(cur[cur.length - 1]))) cur.push(w);
        else flush();
      }
      flush();
    }
  }
  return runs;
}

function trimLead(run, personWords) {
  let r = run.slice();
  while (r.length > 1 && (LEAD_WORDS.has(r[0]) || CONNECTORS.has(r[0]) || NUMBER_WORD.test(r[0]) || (personWords && personWords.has(r[0])))) r = r.slice(1);
  return r;
}

const content = (r) => r.filter((w) => !CONNECTORS.has(w));

// A name may contain of/for/on/and only in a real body form: "Department of Health and Social Services",
// "Port of Calden". Anything else ("Name on the Registry", "Assembly and County") is a sentence fragment.
function connectorsOk(name) {
  if (!name.some((w) => CONNECTORS.has(w))) return true;
  if (name.some((w, i) => i > 0 && w === "and" && name[i + 1] === "the")) return false;
  return name.some((w, i) => (BODY_START.test(w) || w === "Port" || w === "Speaker") && BODY_CONNECTOR.test(name[i + 1] || ""));
}

// Classify a run: { name, kind: "body" | "place" } or null.
export function classify(run, personWords) {
  const r = trimLead(run, personWords);
  if (r.length < 2) return null;
  let kind = null;
  let name = null;
  const at = r.findIndex((w, i) => BODY_START.test(w) && BODY_CONNECTOR.test(r[i + 1] || ""));
  if (at > -1) { kind = "body"; name = r.slice(Math.max(0, at - 1)); }
  else if (r[0] === "Port" && r[1] === "of") { kind = "place"; name = r.slice(0, 3); }
  else if (BODY_END.test(r[r.length - 1])) { kind = "body"; name = r.slice(r.length >= 5 && r[r.length - 4] === "County" ? -5 : -4); } // keep "Brannen County Public Works Office" whole
  else if (PLACE_END.test(r[r.length - 1])) { kind = "place"; name = r.slice(-3); }
  else if (PLACE_START.test(r[0]) && !PLACE_BAD.has(r[1])) { kind = "place"; name = r.slice(0, 2); }
  if (!kind) return null;
  name = trimLead(name, personWords);
  while (name.length && CONNECTORS.has(name[name.length - 1])) name.pop();
  if (content(name).length < 2 || !connectorsOk(name) || name.some((w) => /^[A-Z]{2,}$/.test(w))) return null;
  const text = name.join(" ");
  if (LABELS.has(text.toLowerCase())) return null;
  return { name: text, kind };
}

// Words of the cast's names, so "Elin Thoss Assembly" reads as "Assembly" and is dropped.
export function personWordsOf(registry) {
  const out = new Set();
  for (const p of registry?.people || []) for (const n of [p.name, ...(p.aliases || [])]) for (const w of n.split(/\s+/)) if (/^[A-Z]/.test(w) && w.length > 2 && !BODY_END.test(w)) out.add(w);
  return out;
}

export function classifiedNames(text, personWords) {
  const out = new Map();
  for (const run of capitalizedRuns(text)) {
    const c = classify(run, personWords);
    if (c) out.set(c.name, c.kind);
    // A county named inside a longer body ("Brannen County Public Works Office") is a place too.
    const r = trimLead(run, personWords);
    r.forEach((w, i) => {
      if (w === "County" && i > 0 && isCap(r[i - 1]) && !CONNECTORS.has(r[i - 1]) && !LEAD_WORDS.has(r[i - 1]) && !JURISDICTIONS.includes(r[i - 1]) && !(personWords && personWords.has(r[i - 1]))) out.set(`${r[i - 1]} County`, out.get(`${r[i - 1]} County`) || "place");
    });
  }
  return out;
}

// records: [{ file, data, body }] where body is recordText() output.
export function buildNames(records, registry) {
  const names = new Map(); // name -> { kind, count, jurisdictions:Set, first }
  const seqOf = (r) => Number(r.data.worldKind === "nrs" ? r.data.nrsSeq : r.data.worldSeq) || 0;
  const pw = personWordsOf(registry);
  const ordered = records.slice().sort((a, b) => seqOf(a) - seqOf(b));
  for (const r of ordered) {
    const juris = (r.data.worldJurisdictions || []).filter((j) => JURISDICTIONS.includes(j));
    for (const [name, kind] of classifiedNames(r.body, pw)) {
      const e = names.get(name) || { kind, count: 0, jurisdictions: new Set(), first: r.data.worldId || r.file };
      e.count += 1;
      for (const j of juris) e.jurisdictions.add(j);
      names.set(name, e);
    }
  }
  // Outlets in the registry have their own section.
  for (const o of registry.outlets || []) for (const n of [o.name, ...(o.aliases || [])]) names.delete(n);
  return { names, frontier: { records: records.length } };
}

const section = (title, lines) => (lines.length ? [`## ${title}`, "", ...lines, ""] : []);

export function renderNames(index, registry) {
  const byJuris = (kind) => {
    const groups = new Map();
    for (const [name, e] of index.names) {
      if (e.kind !== kind) continue;
      const key = e.jurisdictions.size === 1 ? [...e.jurisdictions][0] : "Federal and shared";
      groups.set(key, [...(groups.get(key) || []), name]);
    }
    return ["Federal and shared", ...JURISDICTIONS].filter((k) => groups.has(k))
      .map((k) => `- **${k}:** ${groups.get(k).sort((a, b) => a.localeCompare(b)).join("; ")}`);
  };
  const people = (registry.people || []).map((p) => `- ${p.name}: ${p.role}${p.outlets?.length ? ` (${p.outlets.join(", ")})` : ""}${p.pronouns && p.pronounsLocked ? `, ${p.pronouns}` : ""}`);
  const outlets = (registry.outlets || []).map((o) => `- ${o.name}${o.aliases?.length ? ` (also ${o.aliases.join(", ")})` : ""}: ${o.kind}`);
  const avoid = (registry.avoid || []).map((a) => `- ${a.pattern.replace(/\[\^\.\]\{0,80\}/g, " … ")}: ${a.reason}`);
  const collisions = (registry.collisions || []).map((c) => `- ${c.names.join(" and ")}: ${c.note}`);
  return [
    "# Known names and places",
    "",
    `Generated by \`npm run world:names -- --write\` from the published records (${index.frontier.records}) and \`_data/worldRegistry.json\`. Do not edit by hand.`,
    "",
    "**How to use this list.** You are free to invent people, places, bodies and programs: a story needs them. Before you keep a new one, look here. If the thing already exists, use the name that is listed, spelled the same way. If it does not, choose a name that is not one letter from a listed name (Terrene and Terenne, Drue and Druse) and does not duplicate a listed body under another word (a Harbor Authority beside a Port Authority). The lists below are drawn from published prose by pattern, so a body or place missing here may still exist; when in doubt, look in the records you were given. When you invent people, vary gender, apparent background and age across the cast: not all men, not all white, and do not default to women. Ages follow a bell curve: most people, and most people in government, are middle-aged; older and younger fill out the rest, older slightly more common than younger, and people in their 20s and 30s are clearly present (staffers, reporters, first-term members, local officials). Keep it quiet; background is never a plot point.",
    "",
    ...section("People in the cast registry", people),
    ...section("Outlets", outlets),
    ...section("Bodies, offices and programs in published records", byJuris("body")),
    ...section("Places in published records", byJuris("place")),
    ...section("Pairs that may be one thing under two names", findTwins(index, registry).map((t) => `- ${t}`)),
    ...section("Names to avoid", avoid),
    ...section("Same surname, different people", collisions),
  ].join("\n");
}

const lower = (s) => s.toLowerCase();

// One letter apart, or (for longer names that open the same way) two: Terrene and Terenne.
export function nearSpelling(a, b) {
  if (a === b || a[0] !== b[0] || Math.abs(a.length - b.length) > 1) return false;
  if (a + "s" === b || b + "s" === a) return false;
  const d = editDistance(a, b);
  return d === 1 || (d === 2 && Math.min(a.length, b.length) >= 7 && a.slice(0, 3) === b.slice(0, 3));
}

const SYNONYM = { Port: "Harbor", Harbour: "Harbor" };

// Pairs already in the record that look like one thing under two spellings or two words: a name one
// letter from another (Terrene, Terenne), or two bodies that differ only by Harbor/Port.
export function findTwins(index, registry) {
  const twins = [];
  const words = new Map(); // word -> example full names
  const add = (full) => { for (const w of full.split(/\s+/)) if (/^[A-Z][a-z]{4,}$/.test(w) && !BODY_END.test(w) && !PLACE_END.test(w)) words.set(w, [...(words.get(w) || []), full]); };
  for (const n of index.names.keys()) add(n);
  for (const p of registry.people || []) add(p.name);
  const list = [...words.keys()].sort();
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    if (!nearSpelling(a, b)) continue;
    // Same stem plus a plural or ending ("Calden"/"Caldens") is rare here; list it and let the editor judge.
    twins.push(`"${a}" and "${b}": ${words.get(a)[0]}; ${words.get(b)[0]}`);
  }
  const folded = new Map();
  for (const n of index.names.keys()) {
    const key = n.split(/\s+/).map((w) => SYNONYM[w] || w).join(" ");
    folded.set(key, [...(folded.get(key) || []), n]);
  }
  for (const group of folded.values()) if (group.length > 1) twins.push(`${group.map((g) => `"${g}"`).join(" and ")}: one body under two words?`);
  return twins;
}

// Compare a draft with the known names. Returns { added: [{name, kind}], near: [{name, like, kind}] }.
// "Near" means a spelling one edit from a known name of the same shape, which is how Terrene/Terenne
// and Drue/Druse happened. New names are listed only so the editor can see what the filing
// introduces; a new name is never a problem in itself.
export function checkNames(text, index, registry) {
  const known = new Map(); // lowercased full name -> display
  for (const n of index.names.keys()) known.set(lower(n), n);
  for (const p of registry.people || []) for (const n of [p.name, ...(p.aliases || [])]) known.set(lower(n), n);
  for (const o of registry.outlets || []) for (const n of [o.name, ...(o.aliases || [])]) known.set(lower(n), n);
  const knownLoose = new Set();
  for (const k of known.values()) { knownLoose.add(k); for (const w of k.split(/\s+/)) knownLoose.add(w); }

  const pw = personWordsOf(registry);
  const candidates = classifiedNames(text, pw);
  const added = [...candidates].filter(([name]) => !known.has(lower(name))).map(([name, kind]) => ({ name, kind }));

  const loose = new Map(candidates);
  for (const run of capitalizedRuns(text)) {
    const r = content(trimLead(run, pw));
    if (r.length >= 1 && r.length <= 3) loose.set(r.join(" "), loose.get(r.join(" ")) || "name");
    for (const w of r) if (!loose.has(w)) loose.set(w, "name");
  }
  const near = [];
  const seen = new Set();
  for (const [name, kind] of loose) {
    if (name.length < 5 || known.has(lower(name)) || knownLoose.has(name)) continue;
    for (const other of knownLoose) {
      if (other.length < 5 || other.split(" ").length !== name.split(" ").length || !nearSpelling(other, name)) continue;
      const key = `${name}|${other}`;
      if (!seen.has(key)) { seen.add(key); near.push({ name, like: other, kind }); }
      break;
    }
  }
  return { added, near };
}

export function renderCheck(result) {
  const lines = [];
  if (result.near.length) {
    lines.push("Names one letter from a name already in use (check these first):");
    for (const n of result.near) lines.push(`- "${n.name}" is one letter from "${n.like}". The same thing, or two different things?`);
  }
  if (result.added.length) {
    if (lines.length) lines.push("");
    lines.push("New bodies and places this draft introduces (fine if intended):");
    for (const n of result.added) lines.push(`- ${n.name} (${n.kind})`);
  }
  if (!lines.length) lines.push("No new bodies or places, and no near-names.");
  return lines.join("\n");
}
