// Static SVG overlay for the regional map: State and national borders, State and Territory
// names, neighbors, water and cities, drawn at build time from the same data as the interactive
// map on Republic at a Glance (tier2-borders.json, tier2-labels.json, 1536 × 1024 canvas).
// The country's own name is left off: the reader already knows they are looking at Torenthia.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const d = (pts) => 'M' + pts.map(([x, y]) => `${x} ${y}`).join('L');

export function mapOverlaySvg({ borders, labels }, { width = 1536, height = 1024 } = {}) {
  const parts = [];
  const line = (pts, cls, w) => parts.push(`<path d="${d(pts)}" class="${cls}" stroke-width="${w}"/>`);
  const text = (str, x, y, cls, size) => parts.push(`<text x="${x}" y="${y}" text-anchor="middle" class="${cls}" font-size="${size}">${esc(str)}</text>`);
  for (const l of borders.state) line(l, 'mo-halo', 5);
  for (const l of borders.state) line(l, 'mo-state', 2.6);
  for (const l of borders.national) line(l, 'mo-halo', 7);
  for (const l of borders.national) line(l, 'mo-national', 3);
  for (const [raw, [x, y]] of Object.entries(labels.states)) {
    const name = raw.replace(' (S)', '');
    text(name, x, y + 8, 'mo-area', name.includes('TERRITORY') ? 23 : 25);
  }
  for (const [n, [x, y]] of Object.entries(labels.neighbors)) text(n, x, y + 8, 'mo-neighbor', n === 'CALDRIS' || n === 'VALEDON' ? 31 : 23);
  for (const [n, [x, y]] of Object.entries(labels.water)) text(n, x, y + 7, 'mo-water', n === 'Western Sea' ? 27 : 24);
  for (const [n, v] of Object.entries(labels.cities)) {
    const capital = v[2] === 'capital';
    parts.push(`<circle cx="${v[0]}" cy="${v[1]}" r="${capital ? 7 : 5}" class="${capital ? 'mo-capital' : 'mo-city-dot'}"/>`);
    text(capital ? n.toUpperCase() : n, v[0], v[1] + 26, 'mo-city', capital ? 20 : 19);
  }
  return `<svg class="map-overlay" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${parts.join('')}</svg>`;
}
