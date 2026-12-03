/* Site search for the Federated Republic: one box that jumps, searches and (optionally) asks.
   - "Article III", "art 3", "§2.6", "section 3.7"   → straight to that spot in the annotated Constitution
   - titles of scenarios, quick sheets, diagrams, defined terms and pages → straight to them
   - anything else                                    → ranked results across all of the above, including provision text
   - a real question ("how is a law made?")           → the same results plus the optional Ask the Constitution tool
   Everything runs in the browser from data the site already ships (site-search-data.js, search-index.js);
   no query leaves the page unless the reader chooses the optional AI tool. */
(function () {
  'use strict';

  const ROMAN_VALUES = {i: 1, v: 5, x: 10, l: 50};
  const NUMBER_WORDS = {one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20};
  const STOP = new Set('a an and are as at be by can do does for from get got how i in is it of on or the to was what when where which who why with you my me'.split(' '));
  const QUESTION_START = /^(who|what|when|where|why|how|can|could|does|do|did|is|are|may|must|should|will|would|which)\b/;
  const LEAD = /^(?:please\s+)?(?:take me to|bring me to|go to|jump to|navigate to|show me|open|read|find|where is|where's|look up)\s+/;
  const GROUPS = [['jump', 'Go to'], ['article', 'Articles'], ['provision', 'Provisions'], ['scenario', 'Scenarios'], ['sheet', 'Quick sheets'], ['term', 'Defined terms'], ['diagram', 'Diagrams'], ['page', 'Pages']];
  const GROUP_LIMIT = {jump: 1, article: 3, provision: 5, scenario: 4, sheet: 3, term: 3, diagram: 2, page: 3};

  function romanToInt(text) {
    if (!/^[ivxl]+$/.test(text)) return 0;
    let total = 0;
    for (let i = 0; i < text.length; i++) {
      const value = ROMAN_VALUES[text[i]], next = ROMAN_VALUES[text[i + 1]] || 0;
      total += value < next ? -value : value;
    }
    return total;
  }
  const articleNumber = text => {
    const t = String(text).toLowerCase();
    const n = /^\d{1,2}$/.test(t) ? Number(t) : (NUMBER_WORDS[t] || romanToInt(t));
    return n >= 1 && n <= 20 ? n : 0;
  };
  const normalize = q => String(q || '').toLowerCase().replace(/[“”"']/g, '').replace(/[^a-z0-9§.\s&-]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text => String(text).toLowerCase().match(/[a-z0-9]+/g) || [];
  const stem = w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  /* ── Jump commands: exact places, no scoring needed ── */
  function parseJump(raw, provisions, articles) {
    let q = normalize(raw).replace(LEAD, '').replace(/^the\s+/, '');
    let m = q.match(/^(?:§|sec(?:tion)?\.?\s*|s\s*)?\s*(\d{1,2})\.(\d{1,2})(?:\s*\.?\s*\(?([a-z])\)?)?$/);
    if (!m) {
      const a = q.match(/^art(?:icle|\.)?\s*([a-z0-9]+)[\s,.-]+(?:sec(?:tion)?\.?\s*|§\s*)?(\d{1,2})$/);
      if (a && articleNumber(a[1])) m = [a[0], String(articleNumber(a[1])), a[2], undefined];
    }
    if (m) {
      const base = 's' + m[1] + '-' + m[2];
      const hit = provisions.find(p => p.id === base + (m[3] || '')) || provisions.find(p => p.id === base);
      if (hit) return {group: 'jump', kind: 'provision', title: hit.num + ' · ' + hit.name, sub: 'In the annotated Constitution', href: 'annotated.html#' + hit.id, text: hit.text};
      return null;
    }
    m = q.match(/^art(?:icle|\.)?\s*([a-z0-9]+)$/) || q.match(/^([ivxl]{1,5})$/);
    if (m && articleNumber(m[1])) {
      const article = articles.find(a => a.number === articleNumber(m[1]));
      if (article) return {group: 'jump', kind: 'article', title: 'Article ' + article.roman + ' — ' + article.title, sub: article.desc, href: article.href};
    }
    return null;
  }

  /* ── Text search across everything else ── */
  const IRREGULAR = {made: 'make', passed: 'pass', removed: 'remove', selected: 'select', elected: 'elect', appointed: 'appoint', chosen: 'choose', held: 'hold', led: 'lead', paid: 'pay', judges: 'judge', laws: 'law', vetoes: 'veto', vetoed: 'veto'};
  // Everyday words readers use for what the text calls something else.
  const SYNONYMS = {law: ['legislation', 'bill', 'statute', 'enact'], made: ['enact', 'passage', 'adopt'], make: ['enact', 'passage'], judge: ['judicial', 'justice', 'court'], military: ['armed', 'defense', 'defence'], remove: ['removal', 'recall', 'dismiss'], fired: ['removal', 'dismiss'], vote: ['ballot', 'election'], citizen: ['citizenship', 'naturalization'], money: ['fiscal', 'budget', 'revenue', 'tax'], tax: ['taxing', 'revenue'], police: ['law-enforcement', 'enforcement'], president: ['consul'], leader: ['consul'], parliament: ['legislature', 'assembly'], congress: ['legislature', 'assembly']};
  const KIND_WORDS = {sheet: 'quick sheet quicksheet one-page guide', scenario: 'scenario story case', term: 'glossary term definition meaning', diagram: 'diagram flowchart', article: 'article', provision: 'provision section'};
  function matchWord(haystackWords, token) {
    const alts = [token, stem(token)];
    if (IRREGULAR[token]) alts.push(IRREGULAR[token]);
    for (const a of (SYNONYMS[token] || []).concat(SYNONYMS[stem(token)] || [])) alts.push(a);
    return haystackWords.some(w => { const ws = stem(w); return alts.some(a => a.length <= 3 ? (w === a || ws === a) : (w.startsWith(a) || ws.startsWith(a))); });
  }
  function snippet(text, tokens) {
    const flat = String(text || '').replace(/\s+/g, ' ');
    const lower = flat.toLowerCase();
    let at = -1;
    for (const t of tokens) { const i = lower.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; }
    if (at < 0) return flat.slice(0, 130) + (flat.length > 130 ? '…' : '');
    const start = Math.max(0, at - 50);
    return (start ? '…' : '') + flat.slice(start, start + 140) + (start + 140 < flat.length ? '…' : '');
  }

  function scoreEntry(entry, phrase, tokens) {
    const title = String(entry.title || '').toLowerCase();
    const titleWords = words(title);
    const descWords = words(entry.desc || '');
    const keyWords = words((entry.keywords || '') + ' ' + (KIND_WORDS[entry.kind] || ''));
    const textWords = entry.text ? words(entry.text) : [];
    let score = 0;
    const bare = title.replace(/^the\s+/, '');
    if (title === phrase || bare === phrase) score += 100;
    else if (title.startsWith(phrase) || bare.startsWith(phrase)) score += 60;
    else if (title.includes(phrase)) score += 45;
    let hits = 0;
    for (const t of tokens) {
      let hit = false;
      if (matchWord(titleWords, t)) { score += 12; hit = true; }
      if (matchWord(keyWords, t)) { score += 6; hit = true; }
      if (matchWord(descWords, t)) { score += 3; hit = true; }
      if (textWords.length && matchWord(textWords, t)) { score += 2; hit = true; }
      if (hit) hits++;
    }
    // Short queries need one word (entries matching both rank first); longer questions may drop a word or two.
    const needed = tokens.length <= 2 ? 1 : Math.ceil(tokens.length * 0.7);
    return hits >= needed ? score : 0;
  }

  function search(rawQuery, data, provisions) {
    const query = String(rawQuery || '').trim();
    const result = {items: [], ask: false, query};
    if (!query) return result;
    const articles = data.filter(e => e.kind === 'article');
    const jump = parseJump(query, provisions, articles);
    const phrase = normalize(query).replace(LEAD, '').replace(/^the\s+/, '');
    const tokens = words(phrase).filter(w => !STOP.has(w));
    const searchTokens = tokens.length ? tokens : words(phrase);
    const wordCount = words(query).length;
    result.ask = /\?\s*$/.test(query) || (QUESTION_START.test(normalize(query)) && wordCount >= 4);

    const pool = data.map(e => ({...e})).concat(provisions.map(p => ({kind: 'provision', title: p.num + ' ' + p.name, name: p.name, num: p.num, text: p.text, href: 'annotated.html#' + p.id, desc: ''})));
    const scored = [];
    if (searchTokens.length) {
      for (const entry of pool) {
        const score = scoreEntry(entry, phrase, searchTokens);
        if (score > 0) scored.push({entry, score});
      }
    }
    scored.sort((a, b) => b.score - a.score || String(a.entry.title).localeCompare(String(b.entry.title)));
    // A jump ("§2.6", "Article III") is an exact place; show only exact-title siblings beside it, not word matches.
    if (jump) scored.splice(0, scored.length, ...scored.filter(s => s.score >= 45));
    const taken = {};
    // An entry whose title is exactly what was typed ("Civic Consul", "The Vote") is a jump too.
    let exact = null;
    if (!jump && scored.length && scored[0].score >= 100) { exact = scored.shift().entry; }
    if (jump) { result.items.push(jump); taken.jump = 1; }
    else if (exact) { result.items.push({...toItem(exact, searchTokens), group: 'jump'}); taken.jump = 1; }
    for (const [group] of GROUPS) {
      if (group === 'jump') continue;
      for (const {entry} of scored) {
        if (entry.kind !== group) continue;
        if (jump && jump.href === entry.href) continue;
        if ((taken[group] || 0) >= GROUP_LIMIT[group]) break;
        taken[group] = (taken[group] || 0) + 1;
        result.items.push(toItem(entry, searchTokens));
      }
    }
    return result;
  }

  function toItem(entry, tokens) {
    const base = {group: entry.kind, kind: entry.kind, title: entry.title, href: entry.href};
    if (entry.kind === 'provision') return {...base, title: entry.num + ' · ' + entry.name, sub: snippet(entry.text, tokens), tokens};
    if (entry.kind === 'article') return {...base, title: 'Article ' + entry.roman + ' — ' + entry.title, sub: entry.desc};
    if (entry.kind === 'scenario') return {...base, sub: entry.desc, meta: (entry.refs || []).slice(0, 3).join(' · ')};
    if (entry.kind === 'term') return {...base, sub: entry.desc, meta: (entry.refs || []).join(' · ')};
    return {...base, sub: entry.desc};
  }

  const api = {search, parseJump, articleNumber, normalize, GROUPS};
  if (typeof module === 'object' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;
  window.FRSearch = api;

  /* ── Interface ── */
  let ready = null;
  function loadScript(src) {
    return new Promise(resolve => {
      const s = document.createElement('script');
      s.src = src; s.async = true; s.onload = () => resolve(true); s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }
  function loadData() {
    if (ready) return ready;
    const need = [];
    if (typeof window.SITE_SEARCH_DATA === 'undefined') need.push(loadScript('/site-search-data.js'));
    if (typeof SEARCH_INDEX === 'undefined') need.push(loadScript('/search-index.js'));
    ready = Promise.all(need).then(() => ({
      data: window.SITE_SEARCH_DATA || [],
      provisions: typeof SEARCH_INDEX !== 'undefined' ? SEARCH_INDEX : [],
    }));
    return ready;
  }

  let uid = 0;
  function highlight(text, tokens) {
    let out = esc(text);
    for (const t of (tokens || []).slice().sort((a, b) => b.length - a.length)) {
      if (t.length < 2) continue;
      out = out.replace(new RegExp('(\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    }
    return out;
  }

  function mount(host, options) {
    options = options || {};
    const id = 'fs' + (++uid);
    host.innerHTML =
      '<form class="fs-form" role="search" autocomplete="off">' +
      '<label class="sr-only" for="' + id + '-q">Search the Constitution, scenarios, quick sheets and defined terms</label>' +
      '<div class="fs-row"><svg class="fs-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
      '<input id="' + id + '-q" class="fs-input" type="text" role="combobox" aria-expanded="false" aria-controls="' + id + '-list" aria-autocomplete="list" enterkeyhint="go" spellcheck="false" placeholder="' + esc(options.placeholder || 'Try “Article III”, “§2.6”, or “how is a law made?”') + '">' +
      '<button class="fs-go" type="submit">Go</button></div>' +
      '<div class="fs-list" id="' + id + '-list" role="listbox" aria-label="Search results" hidden></div>' +
      '<p class="fs-status sr-only" role="status" aria-live="polite"></p></form>';
    const form = host.querySelector('form'), input = host.querySelector('input'), list = host.querySelector('.fs-list'), status = host.querySelector('.fs-status');
    let options_ = [], active = -1, token = 0;

    function setActive(i) {
      options_.forEach((el, n) => { el.classList.toggle('is-active', n === i); el.setAttribute('aria-selected', String(n === i)); });
      active = i;
      if (i >= 0) { input.setAttribute('aria-activedescendant', options_[i].id); options_[i].scrollIntoView({block: 'nearest'}); }
      else input.removeAttribute('aria-activedescendant');
    }
    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); setActive(-1); }

    function suggestions() {
      const picks = ['Article III', '§2.6', 'How is a law made?', 'quick sheets', 'Suspensive Veto'];
      list.innerHTML = '<p class="fs-hint">Jump to a place, search the text, or ask a question.</p><div class="fs-chips">' +
        picks.map(p => '<button type="button" class="fs-chip" data-q="' + esc(p) + '">' + esc(p) + '</button>').join('') + '</div>';
      options_ = []; setActive(-1);
      list.hidden = false; input.setAttribute('aria-expanded', 'false');
    }

    function render(result) {
      const parts = [];
      options_ = [];
      let n = 0, lastGroup = '';
      const askRow = result.ask
        ? '<a class="fs-opt fs-ask" role="option" id="' + id + '-o' + (n++) + '" href="index.html#ask" data-ask="1"><span class="fs-title">Ask the Constitution: “' + esc(result.query) + '”</span><span class="fs-sub">Optional AI tool. Answers in plain English with the sections it relied on.</span></a>'
        : '';
      if (askRow) parts.push('<div class="fs-group" role="group" aria-label="Ask">' + askRow + '</div>');
      for (const [group, label] of GROUPS) {
        const rows = result.items.filter(i => i.group === group);
        if (!rows.length) continue;
        lastGroup = group;
        parts.push('<div class="fs-group" role="group" aria-label="' + esc(label) + '"><p class="fs-label" aria-hidden="true">' + esc(label) + '</p>' +
          rows.map(r => '<a class="fs-opt" role="option" id="' + id + '-o' + (n++) + '" href="' + esc(r.href) + '"><span class="fs-title">' + highlight(r.title, group === 'jump' ? [] : r.tokens) + '</span>' +
            (r.sub ? '<span class="fs-sub">' + (r.kind === 'provision' && group !== 'jump' ? highlight(r.sub, r.tokens) : esc(r.sub)) + '</span>' : '') +
            (r.meta ? '<span class="fs-meta">' + esc(r.meta) + '</span>' : '') + '</a>').join('') + '</div>');
      }
      if (!parts.length) parts.push('<p class="fs-empty">Nothing matched “' + esc(result.query) + '”. Try an article number (“Article IV”), a section (“§3.7”), or a word like “veto”.</p>');
      list.innerHTML = parts.join('');
      options_ = [...list.querySelectorAll('.fs-opt')];
      list.hidden = false; input.setAttribute('aria-expanded', String(options_.length > 0));
      setActive(options_.length ? 0 : -1);
      status.textContent = options_.length ? options_.length + ' results. Use the arrow keys, then Enter.' : 'No results.';
      void lastGroup;
    }

    async function update() {
      const q = input.value;
      const mine = ++token;
      if (!q.trim()) { suggestions(); status.textContent = ''; return; }
      const loaded = await loadData();
      if (mine !== token) return;
      render(search(q, loaded.data, loaded.provisions));
    }

    function follow(el) {
      if (!el) return;
      if (el.dataset.ask) { ask(input.value.trim()); return; }
      if (options.onNavigate) options.onNavigate(el.getAttribute('href'));
      location.href = el.getAttribute('href');
    }
    function ask(q) {
      if (!q) return;
      if (typeof window.runNav === 'function' && document.getElementById('navQ')) {
        document.getElementById('navQ').value = q;
        window.runNav();
        if (options.onNavigate) options.onNavigate('#ask');
        return;
      }
      try { sessionStorage.setItem('fr-ask', q); } catch (e) { /* storage blocked: the homepage opens with the box ready instead */ }
      location.href = '/index.html#ask';
    }

    input.addEventListener('input', update);
    input.addEventListener('focus', () => { loadData(); if (!input.value.trim()) suggestions(); else update(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && options_.length) { e.preventDefault(); setActive((active + 1) % options_.length); }
      else if (e.key === 'ArrowUp' && options_.length) { e.preventDefault(); setActive((active - 1 + options_.length) % options_.length); }
      else if (e.key === 'Escape') { if (!list.hidden || input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; close(); } }
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!input.value.trim()) return;
      if (!options_.length) await update();
      follow(options_[active >= 0 ? active : 0]);
    });
    list.addEventListener('click', e => {
      const chip = e.target.closest('.fs-chip');
      if (chip) { input.value = chip.dataset.q; input.focus(); update(); return; }
      const opt = e.target.closest('.fs-opt');
      if (opt && opt.dataset.ask) { e.preventDefault(); ask(input.value.trim()); }
      else if (opt && options.onNavigate) options.onNavigate(opt.getAttribute('href'));
    });
    list.addEventListener('mousemove', e => { const i = options_.indexOf(e.target.closest('.fs-opt')); if (i >= 0 && i !== active) setActive(i); });
    document.addEventListener('click', e => { if (options.closeOnOutside !== false && !host.contains(e.target)) close(); });
    return {input, close, focus: () => input.focus(), reset: () => { input.value = ''; close(); }};
  }
  api.mount = mount;

  /* Home page: the hero box. Every other page: a modal opened from the menu button or the / key. */
  const home = document.querySelector('[data-fs-home]');
  let homeBox = null;
  if (home) homeBox = mount(home);

  let modal = null, modalBox = null, opener = null;
  function openModal(from) {
    if (home && homeBox) {
      home.scrollIntoView({block: 'center', behavior: 'smooth'});
      homeBox.focus();
      return;
    }
    opener = from || document.activeElement;
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'fs-modal'; modal.hidden = true;
      modal.innerHTML = '<div class="fs-dialog" role="dialog" aria-modal="true" aria-label="Search the site"><button type="button" class="fs-close" aria-label="Close search">✕</button><div class="fs-host"></div></div>';
      document.body.appendChild(modal);
      modalBox = mount(modal.querySelector('.fs-host'), {onNavigate: () => closeModal(false), closeOnOutside: false});
      modal.addEventListener('mousedown', e => { if (e.target === modal) closeModal(true); });
      modal.querySelector('.fs-close').addEventListener('click', () => closeModal(true));
      modal.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(true); return; }
        if (e.key !== 'Tab') return;
        const items = [...modal.querySelectorAll('input,button,a[href]')].filter(el => !el.disabled && el.getClientRects().length);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    }
    modal.hidden = false; document.body.style.overflow = 'hidden';
    modalBox.focus();
  }
  function closeModal(restore) {
    if (!modal || modal.hidden) return;
    modal.hidden = true; document.body.style.overflow = '';
    modalBox.reset();
    if (restore && opener && opener.isConnected) opener.focus();
  }
  api.open = openModal;
  api.close = closeModal;
})();
