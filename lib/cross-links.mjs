// Two-way links between the Constitution, scenarios and quick sheets, derived from data the site already
// curates so the two directions cannot disagree:
//   scenario → provisions: the scenario's bridge (the "What this tested" rail on every scenario page)
//   provision → scenarios: the same bridge, read backwards
//   quick sheet ↔ scenarios: bridge links that point at a sheet, plus the article groupings in reading.json
// Pure functions: the Eleventy transform (eleventy.config.mjs) and the tests both call these.

export const provisionAnchor = ref => 's' + ref.slice(1).replace('.', '-').replaceAll('.', '');
const SHEET = /^quicksheet-[a-z0-9-]+\.html$/;
const slugOf = href => href.replace(/\.html$/, '');

export function buildCrossLinks({entries, bridges, curatedBridges = {}, reading = []}) {
  const order = new Map(entries.map((entry, i) => [entry.href, i]));
  const byHref = new Map(entries.map(entry => [entry.href, {href: entry.href, title: entry.title}]));
  const sortBy = list => [...new Map(list.map(item => [item.href, item])).values()].sort((a, b) => order.get(a.href) - order.get(b.href));
  const provisions = new Map();
  const sheets = new Map();
  const add = (map, key, entry) => { if (!map.has(key)) map.set(key, []); map.get(key).push(byHref.get(entry.href)); };

  for (const entry of entries) {
    const bridge = curatedBridges[slugOf(entry.href)] || bridges[slugOf(entry.href)];
    if (!bridge) continue;
    for (const provision of bridge.provisions || []) add(provisions, provisionAnchor(provision.ref), entry);
    for (const link of bridge.links || []) if (SHEET.test(link.url)) add(sheets, link.url, entry);
  }
  for (const article of reading) {
    const sheet = (article.links || []).find(([, url]) => SHEET.test(url))?.[1];
    if (!sheet) continue;
    for (const [, url] of article.links || []) if (byHref.has(url)) add(sheets, sheet, {href: url});
  }
  const finish = map => new Map([...map].map(([key, list]) => [key, sortBy(list)]));
  return {provisions: finish(provisions), sheets: finish(sheets)};
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Adds "Tested in: …" to the end of each provision block of the annotated Constitution.
export function injectProvisionScenarios(html, provisions, {limit = 3} = {}) {
  const open = /<div class="provision" id="([^"]+)"[^>]*>/g;
  let out = '', cursor = 0, match;
  while ((match = open.exec(html))) {
    const list = provisions.get(match[1]);
    if (!list?.length) continue;
    // Find this block's closing </div> by counting nested divs.
    const tag = /<div\b|<\/div>/g;
    tag.lastIndex = open.lastIndex;
    let depth = 1, end = -1, t;
    while ((t = tag.exec(html))) {
      depth += t[0] === '</div>' ? -1 : 1;
      if (depth === 0) { end = t.index; break; }
    }
    if (end < 0) continue;
    const shown = list.slice(0, limit).map(s => `<a href="${esc(s.href)}">${esc(s.title)}</a>`).join(' · ');
    const more = list.length > limit ? ` · <a href="scenarios.html">${list.length - limit} more</a>` : '';
    out += html.slice(cursor, end) + `<p class="prov-tested"><span class="prov-tested-label">Tested in</span> ${shown}${more}</p>`;
    cursor = end;
    open.lastIndex = end;
  }
  return out + html.slice(cursor);
}

// Adds a "Scenarios that put this sheet to work" block above the page footer of a quick sheet.
export function injectSheetScenarios(html, scenarios) {
  if (!scenarios?.length || html.includes('class="qs-scenarios"')) return html;
  const index = html.indexOf('<footer');
  if (index < 0) return html;
  const items = scenarios.map(s => `<li><a href="${esc(s.href)}">${esc(s.title)}</a></li>`).join('');
  const block = `<section class="qs-scenarios" aria-labelledby="qs-scenarios-h"><h2 id="qs-scenarios-h">Scenarios that put this sheet to work</h2><ul>${items}</ul><p><a href="scenarios.html">Browse all scenarios</a> · <a href="quicksheets.html">All quick sheets</a></p></section>\n`;
  return html.slice(0, index) + block + html.slice(index);
}
