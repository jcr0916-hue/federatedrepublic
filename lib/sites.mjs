// Sister-site manifest and link rewriting (docs/torenthia/SISTER-SITE-PLAN.md, phase 2).
//
// One repository builds two sites. `SITE` selects which one a build emits:
//   unset        the current single site (everything, as today). This is what ships.
//   framework    only the framework pages; links into the world are rewritten to torenthia.org
//   torenthia    only the world pages; links into the framework are rewritten to thefederatedrepublic.org
//
// Pages are assigned to a site by their output file name, so the assignment follows what
// readers see in the address bar (flattened record URLs included).

export const SITES = {
  framework: { id: 'framework', origin: 'https://thefederatedrepublic.org' },
  torenthia: { id: 'torenthia', origin: 'https://torenthia.org' },
};

// Output file names (without extension) that belong to the Torenthia site.
// Everything else belongs to the framework site.
const TORENTHIA_PAGE = /^(?:torenthia(?:-.+)?|atlas|republic-at-a-glance|crossroads|dossier-.+|state-tests|state-constitution-.+|territory-.+)$/;

export function currentSite(env = process.env) {
  const value = (env.SITE || '').trim().toLowerCase();
  if (!value) return null;
  if (!SITES[value]) throw new Error(`SITE must be "framework" or "torenthia" (got "${env.SITE}")`);
  return SITES[value];
}

// '/torenthia-news-089.html', 'atlas.html' or 'https://x/atlas.html' -> 'torenthia' | 'framework'.
// Returns null for anything that is not a page or a State Constitution download (assets are shared).
export function siteOfPath(pathname) {
  const clean = String(pathname).split('#')[0].split('?')[0];
  const segments = clean.split('/').filter(Boolean);
  let top = segments[0] || '';
  try { top = decodeURIComponent(top); } catch { /* keep as written */ }
  // The State test pages and State Constitution downloads live in directories.
  if (segments.length > 1 && (top === 'state-tests' || top === 'State Constitutions')) return 'torenthia';
  const file = segments.at(-1) || 'index.html';
  const match = /^(.+)\.html$/.exec(file);
  if (!match) return null;
  return TORENTHIA_PAGE.test(match[1]) ? 'torenthia' : 'framework';
}

const KNOWN_ORIGINS = Object.values(SITES).map((s) => s.origin);

// Rewrite one URL found in an href. `from` is the site being built.
// Same-site, non-page and external URLs are returned untouched.
export function rewriteUrl(url, from) {
  if (!url || url.startsWith('#') || /^(?:mailto:|tel:|javascript:|data:)/i.test(url)) return url;
  let path = url;
  const absolute = KNOWN_ORIGINS.find((origin) => url.startsWith(origin + '/') || url === origin);
  if (absolute) path = url.slice(absolute.length) || '/';
  else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) return url; // some other origin
  const bare = path.replace(/^(?:\.?\/)+/, '');
  const owner = bare === '' ? 'framework' : siteOfPath(bare);
  if (!owner) return url; // not a page: assets stay where they are
  if (owner === from && !absolute) return url;
  return SITES[owner].origin + '/' + bare;
}

// Rewrite every href/content URL in an HTML document for a given build.
export function rewriteHtmlLinks(html, from) {
  return html
    // A relative canonical becomes absolute on the site that owns the page it names.
    .replace(/(<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=)(["'])([^"']+)\2/gi, (m, pre, q, url) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return m;
      const bare = url.replace(/^(?:\.?\/)+/, '');
      return `${pre}${q}${SITES[siteOfPath(bare) || 'framework'].origin}/${bare}${q}`;
    })
    .replace(/(\bhref\s*=\s*)(["'])([^"']*)\2/gi, (m, pre, q, url) => `${pre}${q}${rewriteUrl(url, from)}${q}`)
    .replace(/(<(?:link|meta)\b[^>]*?\b(?:content|href)\s*=\s*)(["'])(https:\/\/(?:thefederatedrepublic|torenthia)\.org[^"']*)\2/gi,
      (m, pre, q, url) => `${pre}${q}${rewriteUrl(url, from)}${q}`);
}

// Paths the framework site must redirect to the Torenthia site at cutover (phase 4).
export function movedPaths(htmlFileNames) {
  return htmlFileNames.filter((f) => siteOfPath(f) === 'torenthia').sort();
}

// Remove the other site's pages from a flagged build's output directory.
// `outputPaths` are absolute or output-relative paths of every emitted page.
export function pruneOtherSite(fs, path, outputDir, outputPaths, site) {
  const removed = [];
  for (const out of outputPaths) {
    const rel = path.relative(outputDir, path.resolve(out)).split(path.sep).join('/');
    const owner = siteOfPath(rel);
    if (owner && owner !== site.id && fs.existsSync(path.join(outputDir, rel))) {
      fs.rmSync(path.join(outputDir, rel));
      removed.push(rel);
    }
  }
  // Downloads of the State Constitutions belong to the Torenthia site.
  const downloads = path.join(outputDir, 'State Constitutions');
  if (site.id !== 'torenthia' && fs.existsSync(downloads)) {
    fs.rmSync(downloads, { recursive: true, force: true });
    removed.push('State Constitutions/');
  }
  // Drop directories the removals left empty (for example state-tests/).
  for (const rel of removed) {
    let dir = path.dirname(path.join(outputDir, rel));
    while (dir !== outputDir && fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
      fs.rmdirSync(dir);
      dir = path.dirname(dir);
    }
  }
  return removed;
}

// A sitemap for one site's HTML pages (flagged builds only).
export function sitemapXml(site, relativeHtmlPaths) {
  const urls = [...relativeHtmlPaths].sort().map((p) => `  <url><loc>${site.origin}/${encodeURI(p)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// Cutover (phase 4, step 2): the deployment is the framework site at the root plus the Torenthia
// site under /_torenthia. Given the page lists (output-relative .html paths) of the single-site build
// and the two flagged builds, return every way they fail to partition it. Empty means clean.
export function partitionProblems(single, framework, torenthia) {
  const problems = [];
  const keep = (p) => p !== '404.html';
  for (const p of framework) if (keep(p) && siteOfPath(p) !== 'framework') problems.push(`framework tree contains ${p}, which belongs to the Torenthia site`);
  for (const p of torenthia) if (keep(p) && siteOfPath(p) !== 'torenthia') problems.push(`Torenthia tree contains ${p}, which belongs to the framework site`);
  const inFw = new Set(framework), inTor = new Set(torenthia);
  for (const p of single) if (keep(p) && !inFw.has(p) && !inTor.has(p)) problems.push(`${p} is in the single-site build but in neither tree`);
  for (const p of inFw) if (keep(p) && !single.has(p)) problems.push(`${p} is in the framework tree but not in the single-site build`);
  for (const p of inTor) if (keep(p) && !single.has(p)) problems.push(`${p} is in the Torenthia tree but not in the single-site build`);
  return problems;
}
