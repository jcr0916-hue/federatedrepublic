// People of note on the Torenthia site: related records for a profile page, and the
// name pop-ups in articles. Both read _data/whoswho.js, which is derived from
// _data/worldRegistry.json (a registry entry with chart.story is a person of note).
import fs from "node:fs";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function nameRegex(person, flags = "") {
  const names = [...new Set(person.match || [person.name])].sort((a, b) => b.length - a.length);
  return new RegExp(`(?<![\\w-])(${names.map(esc).join("|")})(?![\\w-])`, flags);
}

const sourceCache = new Map();
function sourceText(item) {
  const file = item.inputPath;
  if (!sourceCache.has(file)) {
    let text = "";
    try { text = fs.readFileSync(file, "utf8"); } catch { /* unreadable: no matches */ }
    // Front matter title, blurb and author count; markup and template tags do not.
    text = text.replace(/\{%[\s\S]*?%\}/g, " ").replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ");
    sourceCache.set(file, text);
  }
  return sourceCache.get(file);
}
export function clearPeopleCache() { sourceCache.clear(); }

// Published World records that name this person (or that they wrote), newest first.
export function personRecords(world, person) {
  const re = nameRegex(person);
  return (world || []).filter((item) => item.data.worldAuthor === person.name || re.test(sourceText(item))).slice().reverse();
}

// Skip anything inside tags, links, headings, scripts, existing pop-ups and the like.
const BLOCKED = /<(script|style|code|a|h1|h2|h3|h4|title|button|label|select|option|summary|textarea)\b[^>]*>[\s\S]*?<\/\1>|<span class="(prov-name|prov-num|term-name|sccard-title|article-headline)"[^>]*>[\s\S]*?<\/span>|<div class="(prov-label|scenario-title|article-headline|qs-scope|qs-title)"[^>]*>[\s\S]*?<\/div>|<span class="def[^"]*"[\s\S]*?<\/span>\s*<\/span>|<[^>]+>/gi;

// Wrap the first mention of each person of note in a pop-up that reuses the glossary box.
// `self` is the profile id of the page being built, so a profile does not annotate its own subject.
export function annotatePeople(content, profiles, self = null) {
  const people = profiles.filter((p) => p.id !== self);
  if (!people.length) return content;
  const pieces = [];
  let last = 0, m;
  BLOCKED.lastIndex = 0;
  const bodyAt = content.search(/<body\b/i);
  while ((m = BLOCKED.exec(content)) !== null) {
    pieces.push({ text: content.slice(last, m.index), safe: m.index > bodyAt });
    pieces.push({ text: m[0], safe: false });
    last = m.index + m[0].length;
  }
  pieces.push({ text: content.slice(last), safe: true });

  const used = new Set();
  const inserted = [];
  for (const piece of pieces) {
    if (!piece.safe || !piece.text.trim()) continue;
    for (const person of people) {
      if (used.has(person.id)) continue;
      const re = nameRegex(person);
      const hit = re.exec(piece.text);
      if (!hit) continue;
      used.add(person.id);
      const img = person.portrait ? ` data-img="${escAttr(person.portrait)}"` : "";
      inserted.push(`<span class="def def-person" tabindex="0" role="button" aria-expanded="false" data-term="${escAttr(person.name)}" data-link="/${escAttr(person.url)}"${img}>${hit[0]}` +
        `<span class="def-pop" role="tooltip">${escAttr(person.line)}</span></span>`);
      piece.text = piece.text.slice(0, hit.index) + `\u0001${inserted.length - 1}\u0001` + piece.text.slice(hit.index + hit[0].length);
      piece.marked = true;
    }
  }
  if (!pieces.some((p) => p.marked)) return content;
  let out = pieces.map((p) => p.text).join("").replace(/\u0001(\d+)\u0001/g, (_, i) => inserted[+i]);
  if (!out.includes("glossary-pop.css")) out = out.replace(/<\/head>/i, '<link rel="stylesheet" href="/glossary-pop.css"></head>');
  if (!out.includes("glossary-pop.js")) out = out.replace(/<\/body>(?![\s\S]*<\/body>)/i, '<script src="/glossary-pop.js" defer></script></body>');
  return out;
}
