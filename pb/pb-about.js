/* Progetto Benessere, About page ("Lo studio" / "The studio"). Markup: build/site-gen/page_about.py; styles: pb-about.css.
   - hero: the studio photo is pinned for a short scroll (CSS) and closes into a rounded card while the title lifts
     away (progress written here); html.pba-nopin when the hero text does not fit the window
   - since 2006: the ghost numeral drifts sideways; rooms: the two photos drift in opposite directions
   Version 2 of the page has three blocks only (hero + story, rooms, closing): the method cards and the services
   lines are gone, and so is their code. Every element is looked up once and every use is guarded, so a missing
   block never throws.
   One rAF-throttled passive scroll handler writes CSS variables; the page is complete and at rest without it.
   Works beside pb-page.js (arrival, reveals, header, bar, Next transition), never instead of it. */
(function () {
  'use strict';
  var d = document, w = window, html = d.documentElement, body = d.body;
  if (!body || !body.classList.contains('pb-page--about')) return;
  function qs(s, r) { return (r || d).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  var raf = w.requestAnimationFrame ? function (f) { return w.requestAnimationFrame(f); } : function (f) { return setTimeout(f, 16); };
  var mq = w.matchMedia ? w.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced() { return html.classList.contains('pb-rm') || !!(mq && mq.matches); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function put(el, name, v) {
    var s = v.toFixed(4);
    if (!el.__pba) el.__pba = {};
    if (el.__pba[name] === s) return;
    el.__pba[name] = s;
    el.style.setProperty(name, s);
  }
  function drop(el, name) { if (el && el.__pba && name in el.__pba) { delete el.__pba[name]; el.style.removeProperty(name); } }

  var hero = qs('[data-pba-hero]');
  var stage = hero && qs('[data-pba-stage]', hero);
  var run = hero && qs('.pba-hero__run', hero);
  var story = qs('[data-pba-story]');
  var rooms = qs('[data-pba-rooms]');

  var motion = false, pin = false, runLen = 1, ticking = false;

  function layout() {
    motion = !reduced();
    var vh = w.innerHeight;
    // hero pin: CSS pins the stage (script + motion + a window at least 521 px tall); never hold words behind it
    if (hero && stage && run) {
      html.classList.remove('pba-nopin');
      var sticky = getComputedStyle(stage).position === 'sticky';
      if (sticky && stage.offsetHeight > vh + 2) { html.classList.add('pba-nopin'); sticky = false; }
      pin = sticky && motion;
      if (!pin) { drop(hero, '--pba-h'); drop(hero, '--pba-t'); }
      runLen = Math.max(1, run.offsetHeight);
    } else {
      pin = false;
    }
    if (!motion) { drop(story, '--pba-s'); drop(rooms, '--pba-r'); }
    frame();
  }

  function centred(el, vh) {
    // -1 (element below the window) .. 0 (centred) .. 1 (above); null when out of view
    var r = el.getBoundingClientRect();
    if (r.bottom < -40 || r.top > vh + 40) return null;
    return clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1);
  }

  function frame() {
    ticking = false;
    if (!motion) return;
    var vh = w.innerHeight, v;
    if (pin && hero) {
      var p = clamp(-hero.getBoundingClientRect().top / runLen, 0, 1);
      put(hero, '--pba-h', smooth(p));
      // title: held for the first 15% of the run, then fades out by 75% (before the photo has closed into its card)
      put(hero, '--pba-t', smooth(clamp((p - 0.15) / 0.6, 0, 1)));
    }
    if (story && (v = centred(story, vh)) !== null) put(story, '--pba-s', v);
    if (rooms && (v = centred(rooms, vh)) !== null) put(rooms, '--pba-r', v);
  }
  function request() { if (!ticking) { ticking = true; raf(frame); } }

  w.addEventListener('scroll', request, { passive: true });
  var rt = 0;
  w.addEventListener('resize', function () { request(); clearTimeout(rt); rt = setTimeout(layout, 140); });
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', layout);
    else if (mq.addListener) mq.addListener(layout);
  }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(layout);
  w.addEventListener('load', layout);
  // printing: lazy photos that were never scrolled to are fetched now
  w.addEventListener('beforeprint', function () { qsa('img[loading="lazy"]').forEach(function (i) { i.loading = 'eager'; }); });
  // back / forward cache: measure again, nothing stays half-way
  w.addEventListener('pageshow', function (e) { if (e.persisted) layout(); });
  layout();
})();
