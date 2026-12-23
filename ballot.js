/* Reader ballot and voter guide.
   - Opening gate: both pages stay closed until data-opens (the reader's own date); the ballot
     closes after data-closes. ?preview shows them early.
   - Ballot: one State or Territory at a time, one rank per candidate, and a keepsake PDF
     ("ballot return") made in the browser. Nothing is sent or stored. */
(function () {
  var root = document.querySelector('[data-ballot-page]');
  if (!root) return;
  var preview = /[?&]preview\b/.test(location.search);
  var today = new Date();
  var ymd = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  var opens = root.getAttribute('data-opens'), closes = root.getAttribute('data-closes');
  var gateSoon = document.getElementById('bl-gate-soon'), gateClosed = document.getElementById('bl-gate-closed');
  var body = document.getElementById('bl-body'), flag = document.getElementById('bl-preview');
  var state = preview ? 'open' : ymd < opens ? 'soon' : (closes && ymd > closes ? 'closed' : 'open');
  if (state === 'soon' && gateSoon) { gateSoon.hidden = false; body.hidden = true; return; }
  if (state === 'closed' && gateClosed) { gateClosed.hidden = false; body.hidden = true; return; }
  body.hidden = false; body.classList.add('bl-open');
  if (preview && flag && ymd < opens) flag.hidden = false;
  if (preview) [].forEach.call(document.querySelectorAll('a[data-keep-preview]'), function (a) { a.href += (a.href.indexOf('?') < 0 ? '?' : '&') + 'preview'; });

  var ballot = document.getElementById('bl-ballot');
  if (!ballot) return;

  // ---- place picker --------------------------------------------------------
  var buttons = [].slice.call(document.querySelectorAll('[data-pick]'));
  var sheets = [].slice.call(document.querySelectorAll('[data-place-ballot]'));
  var actions = document.getElementById('bl-actions');
  var current = null;
  function pick(id, scroll) {
    current = id;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pick') === id)); });
    sheets.forEach(function (s) { s.hidden = s.getAttribute('data-place-ballot') !== id; });
    var shared = document.getElementById('bl-shared');
    var slot = document.querySelector('#bl-paper-' + id + ' [data-shared-slot]');
    if (slot && shared.parentNode !== slot) slot.appendChild(shared);
    shared.hidden = false;
    actions.hidden = false;
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#' + id);
    if (scroll) document.getElementById('bl-paper-' + id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-pick'), true); }); });
  var hash = location.hash.slice(1);
  if (hash && document.querySelector('[data-pick="' + hash + '"]')) pick(hash, false);

  // ---- ranks: one rank per candidate, each rank used once -------------------
  ballot.addEventListener('change', function (e) {
    var sel = e.target;
    if (!sel.matches('select.bl-rank')) return;
    var group = sel.closest('[data-contest]');
    if (sel.value) [].forEach.call(group.querySelectorAll('select.bl-rank'), function (o) {
      if (o !== sel && o.value === sel.value) { o.value = ''; o.classList.remove('is-set'); }
    });
    sel.classList.toggle('is-set', !!sel.value);
  });

  document.getElementById('bl-clear').addEventListener('click', function () {
    var sheet = current && document.querySelector('[data-place-ballot="' + current + '"]');
    [].forEach.call(document.querySelectorAll('[data-shared] select.bl-rank, [data-shared] input'), clearOne);
    if (sheet) [].forEach.call(sheet.querySelectorAll('select.bl-rank, input'), clearOne);
    status('Ballot cleared.');
  });
  function clearOne(el) { if (el.tagName === 'SELECT') { el.value = ''; el.classList.remove('is-set'); } else el.checked = false; }
  var statusEl = document.getElementById('bl-status');
  function status(t) { statusEl.textContent = t; }

  // ---- read the marks -------------------------------------------------------
  function readContest(el) {
    var out = { title: el.getAttribute('data-title'), sub: el.getAttribute('data-sub') || '', kind: el.getAttribute('data-kind'), marks: [] };
    if (out.kind === 'choice') {
      var q = el.querySelector('input:checked');
      out.marks.push(q ? q.value : 'No mark');
      out.question = el.getAttribute('data-question');
      out.options = el.getAttribute('data-options').split('|');
      return out;
    }
    if (out.kind === 'confirm') {
      var c = el.querySelector('input:checked');
      out.marks.push(c ? c.value : 'No mark');
      out.nominee = el.getAttribute('data-nominee');
      return out;
    }
    var ranked = [];
    [].forEach.call(el.querySelectorAll('select.bl-rank'), function (s) {
      if (s.value) ranked.push({ rank: +s.value, name: s.getAttribute('data-name'), party: s.getAttribute('data-party') || '' });
    });
    ranked.sort(function (a, b) { return a.rank - b.rank; });
    out.marks = ranked;
    return out;
  }

  document.getElementById('bl-pdf').addEventListener('click', function () {
    if (!current) { status('Choose a State or Territory first.'); return; }
    var sheet = document.querySelector('[data-place-ballot="' + current + '"]');
    var contests = [].map.call(document.querySelectorAll('[data-shared] [data-contest]'), readContest)
      .concat([].filter.call(sheet.querySelectorAll('[data-contest]'), function (el) { return !el.closest('[data-shared]'); }).map(readContest));
    var blank = contests.every(function (c) { return c.kind === 'confirm' || c.kind === 'choice' ? c.marks[0] === 'No mark' : !c.marks.length; });
    if (blank) { status('Your ballot is empty. Mark at least one contest first.'); return; }
    var no = 'Y14-' + String(Math.floor(Math.random() * 900000) + 100000);
    var pdf = makeReturn({
      place: sheet.getAttribute('data-place-name'), kind: sheet.getAttribute('data-place-kind'),
      district: sheet.getAttribute('data-district'), day: root.getAttribute('data-election-day'),
      number: no, contests: contests, made: today.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    });
    var fileType = 'pdf'; // a download made on the device, not a site asset
    var url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    var a = document.createElement('a');
    a.href = url; a.download = ['ballot-return', current, no].join('-') + '.' + fileType;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    status('Downloaded ballot return ' + no + '. Nothing was sent or stored.');
  });

  // ---- a one-page PDF, written by hand (no library) --------------------------
  // Standard Type 1 fonts with WinAnsi encoding; text is mapped to that code page.
  var WIN = { '\u2013': 150, '\u2014': 151, '\u2018': 145, '\u2019': 146, '\u201c': 147, '\u201d': 148, '\u2022': 149, '\u00a7': 167, '\u00b7': 183 };
  function enc(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i], code = WIN[ch] || s.charCodeAt(i);
      if (code > 255) code = 63;
      if (ch === '(' || ch === ')' || ch === '\\') out += '\\' + ch;
      else out += String.fromCharCode(code);
    }
    return out;
  }
  // Helvetica/Times widths are close enough at these sizes with an average glyph width.
  function wrap(text, size, width) {
    var max = Math.floor(width / (size * 0.5)), words = text.split(' '), lines = [], line = '';
    words.forEach(function (w) { if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w; });
    if (line.trim()) lines.push(line.trim());
    return lines;
  }
  function makeReturn(d) {
    var W = 612, H = 792, M = 54, y = H - M, ops = [];
    function text(s, x, size, font, color) { ops.push((color || '0.07 0.14 0.25') + ' rg BT /' + (font || 'F1') + ' ' + size + ' Tf ' + x + ' ' + y.toFixed(1) + ' Td (' + enc(s) + ') Tj ET'); }
    function center(s, size, font, color) { text(s, (W - s.length * size * (font === 'F2' ? 0.6 : 0.5)) / 2, size, font, color); }
    function rule(w, c) { ops.push((c || '0.07 0.14 0.25') + ' RG ' + (w || 0.6) + ' w ' + M + ' ' + y.toFixed(1) + ' m ' + (W - M) + ' ' + y.toFixed(1) + ' l S'); }
    function box(x, yy, w, h) { ops.push('0.07 0.14 0.25 RG 0.8 w ' + x + ' ' + yy.toFixed(1) + ' ' + w + ' ' + h + ' re S'); }
    // header band
    ops.push('0.07 0.14 0.25 rg ' + M + ' ' + (y - 6) + ' ' + (W - 2 * M) + ' 6 re f');
    y -= 26; center('ELECTIONS PANEL OF THE FEDERATED REPUBLIC', 11, 'F2');
    y -= 22; center('Ballot Return', 24, 'F3');
    y -= 18; center('Spring Year 14 Federal Election  \u00b7  Election Day: ' + d.day, 10, 'F1', '0.4 0.4 0.4');
    y -= 22; rule(0.6);
    y -= 18;
    text('Jurisdiction', M, 8, 'F2', '0.54 0.14 0.2'); text('Assembly district', M + 200, 8, 'F2', '0.54 0.14 0.2'); text('Return number', M + 380, 8, 'F2', '0.54 0.14 0.2');
    y -= 14;
    text(d.place + ' (' + d.kind + ')', M, 12, 'F3'); text(d.district, M + 200, 12, 'F3'); text(d.number, M + 380, 12, 'F2');
    y -= 14; rule(0.4, '0.7 0.7 0.7');
    d.contests.forEach(function (c) {
      y -= 22; text(c.title.toUpperCase(), M, 10, 'F2');
      if (c.sub) { y -= 13; text(c.sub, M, 9, 'F1', '0.4 0.4 0.4'); }
      if (c.kind === 'confirm') {
        y -= 18; text(c.nominee, M + 12, 11, 'F3');
        ['Confirm', 'Reject'].forEach(function (opt, i) {
          var x = M + 260 + i * 110; box(x, y - 3, 11, 11);
          if (c.marks[0] === opt) text('X', x + 2.5, 10, 'F2');
          text(opt, x + 18, 11, 'F1');
        });
      } else if (c.kind === 'choice') {
        wrap(c.question, 10, W - 2 * M - 24).forEach(function (l) { y -= 14; text(l, M + 12, 10, 'F3'); });
        y -= 20;
        c.options.forEach(function (opt, i) {
          var x = M + 12 + i * 110; box(x, y - 3, 11, 11);
          if (c.marks[0] === opt) text('X', x + 2.5, 10, 'F2');
          text(opt, x + 18, 11, 'F1');
        });
      } else if (!c.marks.length) {
        y -= 18; text('No ranking marked', M + 12, 10, 'F1', '0.5 0.5 0.5');
      } else c.marks.forEach(function (m) {
        y -= 17; box(M + 12, y - 4, 16, 14); text(String(m.rank), M + 16.5, 10, 'F2');
        text(m.name + (m.party ? '  (' + m.party + ')' : ''), M + 38, 11, 'F3');
      });
      y -= 10; rule(0.4, '0.8 0.8 0.8');
    });
    y = Math.min(y - 24, 120);
    wrap('Reader keepsake from torenthia.org, made ' + d.made + '. This is not an official record and casts no vote. Nothing was sent or stored: this file was made on your own device.', 8.5, W - 2 * M)
      .forEach(function (l) { text(l, M, 8.5, 'F1', '0.4 0.4 0.4'); y -= 12; });
    ops.push('0.54 0.14 0.2 rg ' + M + ' ' + (M - 8) + ' ' + (W - 2 * M) + ' 3 re f');
    var stream = ops.join('\n');
    var objs = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>',
      '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream'
    ];
    var out = '%PDF-1.4\n', offsets = [];
    objs.forEach(function (o, i) { offsets.push(out.length); out += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var xref = out.length;
    out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
    offsets.forEach(function (o) { out += String(o).padStart(10, '0') + ' 00000 n \n'; });
    out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R /Info << /Title (' + enc('Ballot return ' + d.number) + ') /Producer (torenthia.org reader ballot) >> >>\nstartxref\n' + xref + '\n%%EOF';
    var bytes = new Uint8Array(out.length);
    for (var i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return bytes;
  }
})();
