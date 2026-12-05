/* Glossary and people pop-ups.
   The build (glossaryDefine in eleventy.config.mjs) marks the first use of each
   uncommon term with <span class="def"> and a gold underline. Without this
   script the definition still shows on hover or focus. With it, a tap or click
   opens one shared box that always stays fully on screen: a panel along the
   bottom on phones, a bubble beside the term on wider screens.
   People of note (personAnnotate in eleventy.config.mjs) use the same box, with
   data-img for their picture and data-link for their profile. */
(function () {
  if (window.__glossaryPop) return;
  window.__glossaryPop = true;
  document.documentElement.classList.add('defs-js');

  var box = document.createElement('div');
  box.className = 'def-box';
  box.id = 'def-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'false');
  box.hidden = true;
  box.innerHTML = '<img class="def-box-img" alt="" width="64" height="64" hidden><div class="def-box-head"><span class="def-box-term"></span>' +
    '<button type="button" class="def-box-close" aria-label="Close definition">&times;</button></div>' +
    '<p class="def-box-text"></p><a class="def-box-ref" hidden></a>';
  var termEl = box.querySelector('.def-box-term');
  var textEl = box.querySelector('.def-box-text');
  var refEl = box.querySelector('.def-box-ref');
  var imgEl = box.querySelector('.def-box-img');
  var current = null;

  function attach() { if (!box.isConnected) document.body.appendChild(box); }
  function narrow() { return window.matchMedia('(max-width: 640px)').matches; }

  function place() {
    if (!current) return;
    box.classList.toggle('def-box-sheet', narrow());
    box.style.left = box.style.top = '';
    if (narrow()) return;
    var r = current.getBoundingClientRect();
    var gap = 8, margin = 12;
    var w = box.offsetWidth, h = box.offsetHeight;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(margin, r.left), vw - w - margin);
    var top = r.top - h - gap;
    if (top < margin + 64) top = r.bottom + gap; // below the term when the sticky header is in the way
    if (top + h > vh - margin) top = Math.max(margin, vh - h - margin);
    box.style.left = left + window.scrollX + 'px';
    box.style.top = top + window.scrollY + 'px';
  }

  function open(def) {
    if (current === def) { close(); return; }
    if (current) current.setAttribute('aria-expanded', 'false');
    attach();
    current = def;
    var pop = def.querySelector('.def-pop');
    termEl.textContent = def.getAttribute('data-term') || def.firstChild.textContent;
    textEl.textContent = pop ? pop.textContent : '';
    var img = def.getAttribute('data-img');
    if (img) { imgEl.src = img; imgEl.hidden = false; } else { imgEl.hidden = true; imgEl.removeAttribute('src'); }
    box.classList.toggle('def-box-person', !!def.getAttribute('data-link'));
    var ref = def.getAttribute('data-ref');
    var link = def.getAttribute('data-link');
    if (link) {
      refEl.href = link;
      refEl.textContent = 'Read their profile →';
      refEl.hidden = false;
    } else if (ref) {
      refEl.href = ref;
      refEl.textContent = 'Read ' + (def.getAttribute('data-cite') || 'the provision') + ' in the Constitution →';
      refEl.hidden = false;
    } else refEl.hidden = true;
    def.setAttribute('aria-expanded', 'true');
    def.setAttribute('aria-controls', 'def-box');
    box.hidden = false;
    place();
  }

  function close(refocus) {
    if (!current) return;
    current.setAttribute('aria-expanded', 'false');
    if (refocus) current.focus();
    current = null;
    box.hidden = true;
  }

  document.addEventListener('click', function (e) {
    var def = e.target.closest && e.target.closest('.def');
    if (def && !box.contains(def)) { e.preventDefault(); open(def); return; }
    if (e.target.closest && e.target.closest('.def-box-close')) { close(true); return; }
    if (current && !box.contains(e.target)) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) { close(true); return; }
    var def = e.target.closest && e.target.closest('.def');
    if (def && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(def); }
  });
  window.addEventListener('resize', place);
})();
