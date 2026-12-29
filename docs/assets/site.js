// Comi website: day and night, the self-touring app window, the before/after tabs and the
// Ctrl Alt R playground. No tracking, no network: everything here runs in the page.
(function () {
  'use strict';
  var root = document.documentElement;

  // Day and night: the system's choice first, then the button, remembered on this browser.
  var theme = document.getElementById('theme');
  if (theme) theme.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'day' ? 'night' : 'day';
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('comi.theme', t); } catch (e) {}
  });

  // The app window: one page at a time; it moves on by itself until a page is clicked.
  var ORDER = ['today', 'timeline', 'projects', 'people', 'inbox', 'vault', 'assets', 'cues', 'map', 'api', 'ssh', 'settings'];
  var current = 'today';
  var playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = true;
  var tourBtn = document.getElementById('tour');
  var tourNote = document.getElementById('tournote');
  function show(id) {
    current = id;
    document.querySelectorAll('.wpage').forEach(function (p) { p.hidden = p.getAttribute('data-page') !== id; });
    document.querySelectorAll('.wnav').forEach(function (b) {
      if (b.getAttribute('data-page') === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  function label() {
    if (!tourBtn) return;
    tourBtn.textContent = playing ? '❚❚ Pause the tour' : '▶ Play the tour';
    tourNote.textContent = (playing ? 'The window walks through every page.' : 'Click any page on the left.') + ' Every name here is made up.';
  }
  document.querySelectorAll('.wnav').forEach(function (b) {
    b.addEventListener('click', function () { playing = false; label(); show(b.getAttribute('data-page')); });
  });
  if (tourBtn) tourBtn.addEventListener('click', function () { playing = !playing; label(); });
  var app = document.getElementById('app');
  if (app && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(app);
  setInterval(function () {
    if (!playing || !visible || document.hidden) return;
    show(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);
  }, 5000);
  show('today'); label();

  // Without / with Comi.
  function tab(k) {
    document.querySelectorAll('.tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === k)); });
    document.querySelectorAll('.cmp').forEach(function (p) { p.hidden = p.id !== 'compare-' + k; });
  }
  document.querySelectorAll('[data-tab]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); tab(b.getAttribute('data-tab')); if (b.tagName === 'A') document.getElementById('compare').scrollIntoView(); });
  });

  // The Ctrl Alt R playground: a small copy of how Comi reads a line (the demo's clock says 14:42).
  var NOW = 14 * 60 + 42;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var hhmm = function (t) { return pad(Math.floor(t / 60) % 24) + ':' + pad(t % 60); };
  function read(raw) {
    var rest = (raw || '').trim(), when = null, m;
    var take = function (re) { var x = rest.match(re); if (x) rest = rest.slice(0, x.index) + ' ' + rest.slice(x.index + x[0].length); return x; };
    if (take(/\bat my next break\b/i)) when = 'at your next break';
    else if ((m = take(/\bin (\d+)\s*(minutes|minute|mins|min|m|hours|hour|hrs|hr|h)\b/i))) {
      var n = Number(m[1]), mins = /^h/i.test(m[2]) ? n * 60 : n, t = NOW + mins;
      when = (t >= 1440 ? 'tomorrow ' : 'today ') + hhmm(t);
    } else {
      var tom = take(/\btomorrow\b/i);
      var c = take(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i) || take(/\bat\s+(\d{1,2}):(\d{2})\b/);
      if (c) {
        var h = Number(c[1]), ap = (c[3] || '').toLowerCase();
        if (ap === 'pm' && h < 12) h += 12;
        if (ap === 'am' && h === 12) h = 0;
        var at = h * 60 + Number(c[2] || 0);
        when = (tom || at <= NOW ? 'tomorrow ' : 'today ') + hhmm(at);
      } else if (tom) when = 'tomorrow, at your first break';
    }
    var what = rest.replace(/\s+/g, ' ').replace(/^[\s:,-]+|[\s:,-]+$/g, '').trim();
    return {
      what: what ? '“' + what + '”' : '(write what to remind you of)',
      when: when || 'at your next break',
      note: when ? 'Comi read the time from your words. This demo’s clock says 14:42.' : 'No time found, so it waits for your next break, and shows in the 18:00 summary until done.',
    };
  }
  var input = document.getElementById('line');
  if (input) {
    var out = function () {
      var r = read(input.value);
      document.getElementById('what').textContent = r.what;
      document.getElementById('when').textContent = r.when;
      document.getElementById('note').textContent = r.note;
    };
    input.addEventListener('input', out);
    document.querySelectorAll('.chips [data-line]').forEach(function (b) {
      b.addEventListener('click', function () { input.value = b.getAttribute('data-line'); out(); input.focus(); });
    });
    out();
  }
})();
