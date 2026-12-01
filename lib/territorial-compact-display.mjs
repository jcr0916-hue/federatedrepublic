import fs from 'node:fs';
import path from 'node:path';
import {renderStateConstitutionBody} from './state-constitution-display.mjs';

// Territorial Compacts are kept in docs/ as the approved editorial sources. The public
// page shows only the Compact itself (preamble or purpose, then the Articles). Editorial
// notes, decision registers and source manifests that follow the last Article stay in the
// source file and are not published.

// Source bodies use Markdown bold and, in places, italics; the shared renderer handles bold.
const withItalics = html => html.replace(/(^|[\s(>])\*([^*<>\s][^*<>]*?)\*(?=[\s).,;:<]|$)/g, '$1<em>$2</em>');

export function parseTerritorialCompact(text, id, source) {
  const lines = String(text).split(/\r?\n/);
  let title = '', intro = null, introTitle = '', current = null, seenArticle = false;
  const articles = [];
  const flush = () => { if (current) { current.body = current.body.join('\n').trim(); current = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!title && /^#\s+/.test(line)) { title = line.replace(/^#\s+/, '').trim(); continue; }
    const article = /^##\s+Article\s+(\d+)\s*[—–-]\s*(.+)$/.exec(line);
    if (article) {
      flush(); seenArticle = true;
      current = {number: article[1], title: article[2].trim(), body: []};
      articles.push(current);
      continue;
    }
    const lead = /^##\s+(Preamble|Purpose)\s*$/.exec(line);
    if (lead && !seenArticle) { flush(); current = intro = {body: []}; introTitle = lead[1]; continue; }
    if (/^##\s+/.test(line) || /^#\s+/.test(line)) { if (seenArticle) break; flush(); continue; }
    if (line.trim() === '---') { if (seenArticle) break; flush(); continue; }
    if (current) current.body.push(line);
  }
  flush();
  return {id, source, title, introTitle, intro: intro ? intro.body : '', articles};
}

export function renderCompactBody(text = '') {
  return withItalics(renderStateConstitutionBody(text));
}

export function loadTerritorialCompacts(root = '.') {
  const config = JSON.parse(fs.readFileSync(path.join(root, '_data/territorialCompactsMeta.json'), 'utf8'));
  const out = {};
  for (const [id, meta] of Object.entries(config)) {
    const parsed = parseTerritorialCompact(fs.readFileSync(path.join(root, meta.source), 'utf8'), id, meta.source);
    out[id] = {...meta, ...parsed, title: meta.title};
  }
  return out;
}
