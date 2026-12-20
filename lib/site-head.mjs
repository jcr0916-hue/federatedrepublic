// Head tags every public page needs for search engines and link previews.
// Each tag is added only when the page does not already carry its own.
//
//   canonical      the page's one address on the site that owns it (sister sites share sources)
//   description    the record's worldBlurb, for pages without a description
//   og:title etc.  link-preview fallbacks taken from the page's own title and description
//   og:image       the Federated Republic card for framework pages (Torenthia pages get theirs
//                  from torenthiaHead)
//   RSS            Torenthia pages point feed readers at /feed.xml
//   analytics      Vercel Web Analytics (cookie-free page counts), served by Vercel on both hosts
import { SITES, siteOfPath } from './sites.mjs';

export const FRAMEWORK_SHARE = {
  url: `${SITES.framework.origin}/seal-share.png`,
  alt: 'The seal of the Federated Republic: a dachshund standing on a green hill',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const has = (html, re) => re.test(html.slice(0, html.search(/<\/head>/i) + 1 || undefined));

// 'index.html' -> 'https://thefederatedrepublic.org/', 'torenthia.html' -> 'https://torenthia.org/torenthia.html'.
export const ANALYTICS = '<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script><script defer src="/_vercel/insights/script.js"></script>';

export function canonicalUrl(rel) {
  const owner = siteOfPath(rel);
  if (!owner || rel === '404.html') return null;
  const origin = SITES[owner].origin;
  // torenthia.html keeps its file name: the sister-site link rewrite reads a bare torenthia.org/ as the framework home.
  if (rel === 'index.html') return origin + '/';
  return origin + '/' + encodeURI(rel);
}

export function siteHead(html, rel, { blurb } = {}) {
  const head = html.search(/<\/head>/i);
  if (head < 0) return html;
  const owner = siteOfPath(rel);
  const canonical = canonicalUrl(rel);
  const tags = [];
  if (!html.includes('/_vercel/insights/script.js')) tags.push(ANALYTICS);
  if (!canonical) return tags.length ? html.slice(0, head) + tags.map((t) => `  ${t}\n`).join('') + html.slice(head) : html;
  const title = (/<title>([^<]*)<\/title>/i.exec(html) || [])[1]?.trim();
  if (!has(html, /<link\b[^>]*rel=["']canonical["']/i)) tags.push(`<link rel="canonical" href="${canonical}">`);
  let description = (/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i.exec(html) || [])[1];
  if (!description && blurb) {
    description = esc(blurb);
    tags.push(`<meta name="description" content="${description}">`);
  }
  if (!has(html, /property=["']og:title["']/i) && title) tags.push(`<meta property="og:title" content="${title}">`);
  if (!has(html, /property=["']og:description["']/i) && description) tags.push(`<meta property="og:description" content="${description}">`);
  if (!has(html, /property=["']og:url["']/i)) tags.push(`<meta property="og:url" content="${canonical}">`);
  if (!has(html, /property=["']og:type["']/i)) tags.push(`<meta property="og:type" content="${owner === 'torenthia' ? 'article' : 'website'}">`);
  if (owner === 'framework' && !has(html, /property=["']og:image["']/i)) {
    tags.push(`<meta property="og:image" content="${FRAMEWORK_SHARE.url}">`,
      `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="${FRAMEWORK_SHARE.alt}">`);
    if (!has(html, /name=["']twitter:card["']/i)) tags.push(`<meta name="twitter:card" content="summary_large_image">`);
  }
  if (owner === 'torenthia' && !has(html, /application\/rss\+xml/i))
    tags.push(`<link rel="alternate" type="application/rss+xml" title="Torenthia: new records" href="${SITES.torenthia.origin}/feed.xml">`);
  if (!tags.length) return html;
  return html.slice(0, head) + tags.map((t) => `  ${t}\n`).join('') + html.slice(head);
}

// robots.txt for one sister site. The framework deployment also holds the Torenthia tree under
// /_torenthia/, which only torenthia.org should serve.
export function robotsTxt(site) {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /api/'];
  if (site.id === 'framework') lines.push('Disallow: /_torenthia/');
  return `${lines.join('\n')}\n\nSitemap: ${site.origin}/sitemap.xml\n`;
}

// The newest records for the Torenthia RSS feed, by their real publication time
// (_data/worldPublished.json), each dated in RFC 822 form and escaped for XML.
export function rssItems(pieces, published = {}, n = 50) {
  const when = (p) => published[p.data.worldId] || published[(p.url || '').replace(/^\/|\.html$/g, '')];
  return pieces.filter((p) => when(p))
    .sort((a, b) => Date.parse(when(b)) - Date.parse(when(a)))
    .slice(0, n)
    .map((p) => {
      const outlet = p.data.worldOutlet ? `${p.data.worldOutlet}. ` : '';
      return {
        title: esc(p.data.worldTitle || ''),
        link: `${SITES.torenthia.origin}/${p.url.replace(/^\//, '')}`,
        pubDate: new Date(when(p)).toUTCString(),
        description: esc(outlet + (p.data.worldBlurb || '')),
      };
    });
}
