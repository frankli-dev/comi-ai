// Comi website: the Ctrl Alt R playground and the rules / local AI switch.
// No tracking, no network: everything here runs in the page.
(function () {
  'use strict';

  // The demo's clock: 14:42, so the examples always read the same way.
  var NOW = 14 * 60 + 42;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var hhmm = function (t) { return pad(Math.floor(t / 60) % 24) + ':' + pad(t % 60); };

  /** A small copy of how Comi reads a reminder line. */
  function read(raw) {
    var rest = (raw || '').trim();
    var when = null;
    var m;
    var take = function (re) {
      var x = rest.match(re);
      if (x) rest = rest.slice(0, x.index) + ' ' + rest.slice(x.index + x[0].length);
      return x;
    };
    if (take(/\bat my next break\b/i)) {
      when = 'at your next break';
    } else if ((m = take(/\bin (\d+)\s*(minutes|minute|mins|min|m|hours|hour|hrs|hr|h)\b/i))) {
      var n = Number(m[1]);
      var mins = /^h/i.test(m[2]) ? n * 60 : n;
      var t = NOW + mins;
      var ahead = mins >= 60 && mins % 60 === 0 ? 'in ' + mins / 60 + ' h' : 'in ' + mins + ' min';
      when = (t >= 1440 ? 'tomorrow ' : 'today ') + hhmm(t) + ' (' + ahead + ')';
    } else {
      var tom = take(/\btomorrow\b/i);
      var c = take(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i) || take(/\bat\s+(\d{1,2}):(\d{2})\b/);
      if (c) {
        var h = Number(c[1]);
        var ap = (c[3] || '').toLowerCase();
        if (ap === 'pm' && h < 12) h += 12;
        if (ap === 'am' && h === 12) h = 0;
        var at = h * 60 + Number(c[2] || 0);
        when = (tom || at <= NOW ? 'tomorrow ' : 'today ') + hhmm(at);
      } else if (tom) {
        when = 'tomorrow, at your first break';
      }
    }
    var what = rest.replace(/\s+/g, ' ').replace(/^[\s:,-]+|[\s:,-]+$/g, '').trim();
    return {
      what: what ? '“' + what + '”' : '(write what to remind you of)',
      when: when || 'at your next break',
      note: when
        ? 'Comi read the time from your words. This demo’s clock says 14:42.'
        : 'No time found, so it waits for your next break. Add “in 1 hour”, “at 3pm” or “tomorrow 9am”.',
    };
  }

  function playground() {
    var input = document.getElementById('line');
    if (!input) return;
    var what = document.getElementById('what');
    var when = document.getElementById('when');
    var note = document.getElementById('note');
    var show = function () {
      var r = read(input.value);
      what.textContent = r.what;
      when.textContent = r.when;
      note.textContent = r.note;
    };
    input.addEventListener('input', show);
    document.querySelectorAll('.chips [data-line]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-line');
        show();
        input.focus();
      });
    });
    show();
  }

  function flip() {
    var buttons = document.querySelectorAll('.seg [data-by]');
    var lines = document.querySelectorAll('#flip [data-ai]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var by = b.getAttribute('data-by');
        buttons.forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
        lines.forEach(function (dd) { dd.textContent = dd.getAttribute('data-' + by); });
      });
    });
  }

  playground();
  flip();
})();
