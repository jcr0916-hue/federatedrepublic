// Torenthia's own look (the "Broadsheet" direction, chosen by John on 2026-11-29).
//
// Every page that belongs to the Torenthia site gets, at build time:
//   - /torenthia.css after its other stylesheets (paper, ink, type, front-page layout);
//   - no Google Fonts request: Torenthia self-hosts Newsreader and Instrument Sans;
//   - the Four Founders flag as its tab and home-screen icon instead of the Federated Republic seal.
// Framework pages are never touched. Applies in every build mode, so the single-site build,
// the flagged builds and the deployment agree.
import fs from 'node:fs';

export const TORENTHIA_CSS = '/torenthia.css';
export const SHARE_IMAGE = 'https://torenthia.org/torenthia-share.png';
export const ICONS = {
  favicon32: '/torenthia-favicon-32.png',
  touch: '/torenthia-apple-touch-icon.png',
};

const GOOGLE_FONTS = /[ \t]*<link\b[^>]*\bhref=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"']*["'][^>]*>\s*\n?/gi;
const ICON_LINK = /[ \t]*<link\b[^>]*\brel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]*>\s*\n?/gi;

export function torenthiaHead(html) {
  if (!/<\/head>/i.test(html) || html.includes(`href="${TORENTHIA_CSS}"`)) return html;
  const icons = `  <link rel="icon" type="image/png" href="${ICONS.favicon32}" sizes="32x32">\n  <link rel="apple-touch-icon" href="${ICONS.touch}">\n`;
  // Link previews: the Torenthia card, unless the page already names its own image.
  const share = /<meta\b[^>]*property=["']og:image["']/i.test(html) ? ''
    : `  <meta property="og:image" content="${SHARE_IMAGE}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="Torenthia, a fictional country, with the Four Founders flag">\n  <meta name="twitter:card" content="summary_large_image">\n`;
  return html
    .replace(GOOGLE_FONTS, '')
    .replace(ICON_LINK, '')
    .replace(/[ \t]*<meta\b[^>]*name=["']twitter:card["'][^>]*>\s*\n?/gi, share ? '' : '$&')
    .replace(/<\/head>/i, `${icons}${share}  <link rel="stylesheet" href="${TORENTHIA_CSS}">\n</head>`);
}

// "Ottoline Pree is the deputy registrar of Weller County. She verifies…" -> first sentence.
export function firstSentence(text = '') {
  const s = String(text).trim();
  const m = /^(.+?[.!?])(?:\s+[A-Z“"‘']|\s*$)/.exec(s);
  return m ? m[1] : s;
}

// "Neris Vann is a harbor pilot in Calden." with the name shown above it -> "A harbor pilot in Calden."
export function roleLine(blurb = '', name = '') {
  let s = firstSentence(blurb);
  if (name && s.startsWith(name + ' ')) {
    s = s.slice(name.length + 1).replace(/^is\s+/, '');
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  return s;
}

// The places with the most recent coverage, newest first, each with its own page.
export function recentAreas(areas, n = 4, exists = fs.existsSync) {
  const page = (key) => exists(`torenthia-state-${key}.html`) ? `torenthia-state-${key}.html`
    : exists(`territory-${key}.html`) ? `territory-${key}.html`
    : exists(`dossier-${key}.html`) ? `dossier-${key}.html`
    : 'republic-at-a-glance.html';
  return areas.filter((a) => a.items.length)
    .sort((a, b) => Date.parse(b.items[0].published) - Date.parse(a.items[0].published))
    .slice(0, n)
    .map((a) => ({ ...a, url: page(a.key), latest: a.items[0] }));
}
