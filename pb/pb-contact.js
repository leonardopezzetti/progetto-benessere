/* Progetto Benessere: Contact page behaviour (/contact/). Plain script, no library.
   Runs after pb-page.js (both deferred). Everything here is an enhancement: without it the page shows the
   hours table, the static map with its pin, and every link works.
   1 open-now status (Europe/Rome, holidays, closures)  2 today's row in the hours table
   3 map: pin drop, mouse drag, centre  4 scroll: the map sheet settles flat  5 back-forward cache */
(function () {
  'use strict';
  var d = document, w = window, html = d.documentElement, body = d.body;
  if (!body || !body.classList.contains('pb-page--contact')) return;
  var RM = html.classList.contains('pb-rm');
  try { if (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) RM = true; } catch (e) {}
  var raf = w.requestAnimationFrame ? w.requestAnimationFrame.bind(w) : function (f) { return setTimeout(f, 16); };
  function qs(s, r) { return (r || d).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function safe(fn) { try { fn(); } catch (e) { if (w.console && console.warn) console.warn('pb-contact:', e); } }
  var cfg = { s: {} };
  try { cfg = JSON.parse(d.getElementById('pbc-data').textContent); } catch (e) {}
  var S = cfg.s || {};

  /* ---------- 1. open now? always in the studio's own time zone ---------- */
  var fmt = null;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', { timeZone: cfg.tz || 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false });
  } catch (e) { fmt = null; }
  var WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  function rome(now) {
    var p = {};
    fmt.formatToParts(now).forEach(function (x) { p[x.type] = x.value; });
    var h = parseInt(p.hour, 10) % 24;
    return { y: +p.year, m: +p.month, d: +p.day, dow: WD[p.weekday], min: h * 60 + parseInt(p.minute, 10) };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(y, m, dd) { return y + '-' + pad(m) + '-' + pad(dd); }
  function addDays(t, n) {
    var x = new Date(Date.UTC(t.y, t.m - 1, t.d + n));
    return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate(), dow: x.getUTCDay() };
  }
  function easter(y) { // anonymous Gregorian algorithm
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return { y: y, m: month, d: day };
  }
  // Italian public holidays, plus 7 December (Sant'Ambrogio, Milan). 4 October (San Francesco) is a national holiday
  // again from 2026 (law 151 of 8 October 2025).
  var FIXED = ['01-01', '01-06', '04-25', '05-01', '06-02', '08-15', '10-04', '11-01', '12-07', '12-08', '12-25', '12-26'];
  function special(t) {
    var key = pad(t.m) + '-' + pad(t.d), date = iso(t.y, t.m, t.d);
    if (FIXED.indexOf(key) >= 0) return true;
    var ea = easter(t.y), em = addDays(ea, 1);
    if ((t.m === ea.m && t.d === ea.d) || (t.m === em.m && t.d === em.d)) return true;
    // page_contact.py writes closures as [from, to] pairs (both days included); a bare "YYYY-MM-DD" is one day, and a
    // bare pair of dates as the whole list (the build refuses it) is read as one range: "call first" is the safe side
    var cl = cfg.closures || [];
    if (cl.length === 2 && typeof cl[0] === 'string' && typeof cl[1] === 'string') cl = [cl];
    for (var i = 0; i < cl.length; i++) {
      var c = typeof cl[i] === 'string' ? [cl[i]] : cl[i];
      var from = c && c[0], to = c && (c[1] || c[0]);
      if (from && date >= from && date <= to) return true;
    }
    return false;
  }
  function toMin(s) { var p = String(s).split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function fill(tpl, o) { return String(tpl || '').replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
  function statusOf(now) {
    var t = rome(now), week = cfg.week || [];
    var today = week[t.dow];
    if (today) {
      var o = toMin(today[0]), c = toMin(today[1]);
      // a holiday or closure on an opening day: "call first" until the usual closing time; after it, and on a day
      // that is closed anyway (a Sunday), the pill reads as on any other evening or Sunday, like today's row
      if (special(t)) { if (t.min < c) return { cls: 'is-call', text: S.st_call, t: t }; }
      else {
        if (t.min >= o && t.min < c) return { cls: 'is-open', text: fill(S.st_open, { t: today[1] }), t: t };
        if (t.min < o) return { cls: 'is-closed', text: fill(S.st_closed, { d: S.st_today, t: today[0] }), t: t };
      }
    }
    for (var n = 1; n <= 7; n++) {
      var day = addDays(t, n), hrs = week[day.dow];
      if (!hrs) continue;
      if (special(day)) return { cls: 'is-closed', text: S.st_closed_call, t: t };
      var name = n === 1 ? S.st_tomorrow : (S.days_lc || [])[day.dow];
      return { cls: 'is-closed', text: fill(S.st_closed, { d: name, t: hrs[0] }), t: t };
    }
    return { cls: 'is-closed', text: S.st_closed_call, t: t };
  }
  var live = qs('[data-pbc-live]'), liveText = live && qs('[data-pbc-live-text]', live);
  var hourRows = qsa('[data-pbc-hours] tbody tr');
  var timer = 0;
  function update() {
    if (!fmt) return;
    var st = statusOf(new Date());
    if (live && liveText && st.text) {
      if (liveText.textContent !== st.text) liveText.textContent = st.text;
      live.classList.remove('is-open', 'is-closed', 'is-call');
      live.classList.add(st.cls);
      live.hidden = false;
    }
    /* 2. today's row: data-dow is one day or a list ("2,3,4,5" for the Tuesday to Friday row) */
    hourRows.forEach(function (tr) {
      var on = (tr.getAttribute('data-dow') || '').split(',').indexOf(String(st.t.dow)) >= 0;
      tr.classList.toggle('is-today', on);
      if (on) tr.setAttribute('aria-current', 'date'); else tr.removeAttribute('aria-current');
    });
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { safe(update); schedule(); }, 60000 - (Date.now() % 60000) + 250);
  }
  safe(update);
  schedule();
  d.addEventListener('visibilitychange', function () { if (!d.hidden) { safe(update); schedule(); } });

  /* ---------- 3. the map ---------- */
  var card = qs('[data-pbc-map]'), layer = card && qs('[data-pbc-layer]', card);
  var centreBtn = card && qs('[data-pbc-centre]', card), hint = card && qs('.pbc-map__hint', card);
  var px = 0, py = 0, drag = null, panRaf = 0;
  function drop(replay) {
    if (!card) return;
    if (replay && !RM) { card.classList.remove('is-dropped'); card.getBoundingClientRect(); }
    card.classList.add('is-dropped');
  }
  function bounds() {
    var lw = layer.offsetWidth, lh = layer.offsetHeight, cw = card.clientWidth, ch = card.clientHeight;
    return { x: Math.max(0, (lw - cw) / 2), y: Math.max(0, (lh - ch) / 2) };
  }
  function applyPan() {
    panRaf = 0;
    card.style.setProperty('--pbc-px', px.toFixed(1) + 'px');
    card.style.setProperty('--pbc-py', py.toFixed(1) + 'px');
    card.classList.toggle('is-centred', Math.abs(px) < 1 && Math.abs(py) < 1);
  }
  function pan(x, y) {
    var b = bounds();
    px = clamp(x, -b.x, b.x); py = clamp(y, -b.y, b.y);
    if (!panRaf) panRaf = raf(applyPan);
  }
  function centre(animate) {
    if (!card) return;
    if (animate && !RM) {
      card.classList.add('is-returning');
      setTimeout(function () { card.classList.remove('is-returning'); }, 950);
    }
    px = 0; py = 0; applyPan();
  }
  safe(function () {
    if (!card || !layer) return;
    if (RM || !('IntersectionObserver' in w)) drop();
    else {
      var io = new IntersectionObserver(function (en) {
        if (en[0] && en[0].isIntersecting) { drop(); io.disconnect(); }
      }, { threshold: 0.4 });
      io.observe(card);
    }
    // mouse only: a device that reports a hovering fine pointer, and never again once a finger has touched the screen
    // (some touch devices report a fine pointer; from the first touch the hint and the button stay hidden for good)
    var fine = w.matchMedia ? w.matchMedia('(hover: hover) and (pointer: fine)') : null, touched = false;
    function setMode() {
      var on = !!(fine && fine.matches) && !touched;
      card.classList.toggle('is-draggable', on);
      if (centreBtn) centreBtn.hidden = !on;
      if (hint) hint.hidden = !on;
      if (!on) centre(false);
    }
    setMode();
    if (fine) { if (fine.addEventListener) fine.addEventListener('change', setMode); else if (fine.addListener) fine.addListener(setMode); }
    function onTouch(e) {
      if (touched || (e.type === 'pointerdown' && e.pointerType !== 'touch')) return;
      touched = true;
      if (drag) end();
      setMode();
    }
    d.addEventListener('touchstart', onTouch, { capture: true, passive: true });
    d.addEventListener('pointerdown', onTouch, { capture: true, passive: true });
    applyPan();
    card.addEventListener('pointerdown', function (e) {
      // mouse only: touch and pen keep scrolling the page
      if (e.pointerType !== 'mouse' || e.button !== 0 || !card.classList.contains('is-draggable')) return;
      if (centreBtn && centreBtn.contains(e.target)) return;
      e.preventDefault();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: px, py: py, moved: false };
      try { card.setPointerCapture(e.pointerId); } catch (x) {}
      card.classList.remove('is-returning');
      card.classList.add('is-dragging');
    });
    card.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.buttons === 0) { end(e); return; } // the button came up where we never heard it: never stay stuck
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; card.classList.add('is-explored'); }
      pan(drag.px + dx, drag.py + dy);
    });
    function end(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      try { card.releasePointerCapture(drag.id); } catch (x) {}
      drag = null;
      card.classList.remove('is-dragging');
    }
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
    card.addEventListener('lostpointercapture', end);
    w.addEventListener('pointerup', end);
    w.addEventListener('blur', function () { end(); });
    card.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (centreBtn) centreBtn.addEventListener('click', function () { centre(true); drop(true); });
    w.addEventListener('resize', function () { pan(px, py); });
  });

  /* ---------- 4. scroll: the map sheet arrives slightly tilted and settles flat ---------- */
  var sheet = qs('[data-pbc-sheet]');
  var ticking = false, lastK = -1;
  function frame() {
    ticking = false;
    if (!sheet || RM) return;
    var vh = w.innerHeight, r = sheet.getBoundingClientRect();
    var k = clamp((vh - r.top) / (vh * 0.7), 0, 1);
    k = Math.round(k * 1000) / 1000;
    if (k !== lastK) { lastK = k; sheet.style.setProperty('--pbc-k', k); }
  }
  function request() { if (!ticking) { ticking = true; raf(frame); } }
  w.addEventListener('scroll', request, { passive: true });
  w.addEventListener('resize', request);
  safe(frame);

  /* ---------- 5. back-forward cache: come back clean and current ---------- */
  w.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    if (drag) { drag = null; }
    if (card) card.classList.remove('is-dragging', 'is-returning');
    safe(update); schedule();
    safe(frame);
  });

  w.__pbcBooted = true;
})();
