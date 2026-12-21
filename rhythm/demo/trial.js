/* The Rhythm free demo: 3-day trial + paid-only sections.
   Load FIRST in the demo page (before /demo-guard.js), then call window.__rhLock()
   in a script right after the app's own script. Never load it in the paid app. */
(function () {
  'use strict';
  var me = document.currentScript;
  var BUY = (me && me.getAttribute('data-buy')) || 'https://thepetalo.etsy.com';
  var DAYS = 3, HOUR = 36e5, LEN = DAYS * 24 * HOUR;
  var NAME = 'rhythm-tr';
  var LOCKED = {
    groceries: ['Groceries', 'Your shopping list sorted by aisle, with quick add for the things you always buy.'],
    fitness: ['Fitness', 'A weekly workout plan that repeats every week, with your sessions and minutes moved.'],
    notebook: ['Notebook', 'Lined pages you can write and draw on with a pen or your finger.'],
    money: ['Money', 'Income, spending and monthly bills, with what is left this month and where it went.'],
    intentions: ['Intentions', 'The promises you keep to yourself, ticked off day by day.']
  };

  /* --- keep the trial start in several places, captured before the demo guard runs --- */
  var LS = null; try { LS = window.localStorage; } catch (e) {}
  var IDB = null, rOpen = null;
  try { IDB = window.indexedDB; rOpen = IDBFactory.prototype.open; } catch (e) {}
  var now = Date.now();
  var start = now, seen = now;

  function take(s, m) {
    s = +s; m = +m;
    if (s > 0 && s < start) start = s;
    if (m > seen) seen = m;
  }
  try { var j = JSON.parse(LS.getItem(NAME) || 'null'); if (j) take(j.s, j.m); } catch (e) {}
  try {
    var c = /(?:^|;\s*)rhythm_tr=(\d+)\.(\d+)/.exec(document.cookie);
    if (c) take(c[1], c[2]);
  } catch (e) {}

  function write() {
    var m = Math.max(seen, Date.now());
    try { LS.setItem(NAME, JSON.stringify({ s: start, m: m })); } catch (e) {}
    try { document.cookie = 'rhythm_tr=' + start + '.' + m + ';path=/;max-age=31536000;SameSite=Lax;Secure'; } catch (e) {}
    try {
      var r = rOpen.call(IDB, NAME, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
      r.onsuccess = function () {
        try { var db = r.result, tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put({ s: start, m: m }, 't'); tx.oncomplete = function () { db.close(); }; } catch (e) {}
      };
    } catch (e) {}
    try { if (window.caches) caches.open(NAME).then(function (ch) { return ch.put('/rhythm/__tr', new Response(JSON.stringify({ s: start, m: m }))); }).catch(function () {}); } catch (e) {}
  }

  /* the slower stores may hold an earlier start */
  function readSlow() {
    var jobs = [];
    try {
      jobs.push(new Promise(function (res) {
        var r = rOpen.call(IDB, NAME, 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('kv'); };
        r.onerror = function () { res(); };
        r.onsuccess = function () {
          try {
            var db = r.result, g = db.transaction('kv', 'readonly').objectStore('kv').get('t');
            g.onsuccess = function () { if (g.result) take(g.result.s, g.result.m); db.close(); res(); };
            g.onerror = function () { db.close(); res(); };
          } catch (e) { res(); }
        };
      }));
    } catch (e) {}
    try {
      if (window.caches) jobs.push(caches.open(NAME).then(function (ch) { return ch.match('/rhythm/__tr'); })
        .then(function (r) { return r ? r.json() : null; }).then(function (j) { if (j) take(j.s, j.m); }).catch(function () {}));
    } catch (e) {}
    return Promise.all(jobs);
  }

  /* a look ahead in time, for checking the end screen; it changes nothing stored */
  var extra = 0;
  try { var q = /[?&]rt_age=(\d+)/.exec(location.search); if (q) extra = Math.min(+q[1], 9999) * HOUR; } catch (e) {}

  function left() {
    var t = Math.max(Date.now(), seen) + extra;
    return LEN - (t - start);
  }
  write();

  /* --- look --- */
  var LOCK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function css() {
    if (document.getElementById('rt-css')) return;
    var s = document.createElement('style'); s.id = 'rt-css';
    s.textContent =
      '.nav button.rt-l{display:inline-flex;align-items:center;gap:5px}.nav button.rt-l svg{opacity:.55;flex:none}' +
      '.rt-pill{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:var(--pill);color:var(--pillInk);font-size:13px;font-weight:600;text-decoration:none;white-space:nowrap}' +
      '.rt-wrap{position:relative;min-height:520px}' +
      '.rt-prev{filter:blur(7px) saturate(.9);opacity:.6;pointer-events:none;user-select:none;-webkit-user-select:none;max-height:820px;overflow:hidden}' +
      '.rt-card{position:absolute;left:50%;top:90px;transform:translateX(-50%);width:min(440px,calc(100% - 8px));text-align:center;padding:30px 26px 24px}' +
      '.rt-ic{width:52px;height:52px;border-radius:50%;margin:0 auto 14px;display:grid;place-items:center;background:var(--pill);color:var(--pillInk)}.rt-ic svg{width:22px;height:22px}' +
      '.rt-card h2{font-size:22px;margin-bottom:8px}.rt-card p{color:var(--ink2);margin-bottom:18px}' +
      '.rt-card .btn{text-decoration:none;font-size:15px;padding:12px 18px;flex:none}.rt-card .rt-sub{color:var(--muted);font-size:12.5px;margin:14px 0 0}' +
      '.rt-end{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(18,16,14,.35);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}' +
      '.rt-end .rt-card{position:static;transform:none;background:var(--bg);-webkit-backdrop-filter:none;backdrop-filter:none}' +
      '.rt-end ul{list-style:none;text-align:left;margin:0 auto 20px;max-width:300px;color:var(--ink2);font-size:14px}.rt-end li{padding:3px 0}.rt-end li::before{content:"\\2713";margin-right:9px;color:var(--good);font-weight:700}' +
      '@media (max-width:760px){.rt-card{top:40px;padding:26px 18px 20px}.rt-pill{padding:7px 10px;font-size:12px}}';
    (document.head || document.documentElement).appendChild(s);
  }
  function buyBtn(label) { return '<a class="btn dark" href="' + BUY + '" target="_blank" rel="noopener">' + label + '</a>'; }

  function lockedView(k, orig) {
    var L = LOCKED[k], prev = '';
    try { prev = orig(); } catch (e) {}
    return '<div class="rt-wrap"><div class="rt-prev" aria-hidden="true" inert>' + prev + '</div>' +
      '<div class="card rt-card"><div class="rt-ic">' + LOCK + '</div><h2>' + L[0] + ' is in the full app</h2><p>' + L[1] +
      '</p>' + buyBtn('Get The Rhythm') +
      '<p class="rt-sub">Free in the demo: Today, Work, Calendar and Self-care.</p></div></div>';
  }

  function decorateNav() {
    var nav = document.getElementById('nav'); if (!nav) return;
    nav.querySelectorAll('button[data-t]').forEach(function (b) {
      if (LOCKED[b.getAttribute('data-t')] && !b.classList.contains('rt-l')) {
        b.classList.add('rt-l'); b.insertAdjacentHTML('beforeend', LOCK);
        b.setAttribute('title', 'Full app only');
      }
    });
  }

  function pill() {
    var tools = document.querySelector('.tools'); if (!tools) return;
    var p = document.getElementById('rt-pill');
    if (!p) { p = document.createElement('a'); p.id = 'rt-pill'; p.className = 'rt-pill'; p.href = BUY; p.target = '_blank'; p.rel = 'noopener'; tools.insertBefore(p, tools.firstChild); }
    var ms = left(), d = Math.ceil(ms / (24 * HOUR));
    p.textContent = ms <= 0 ? 'Trial ended' : d <= 1 ? 'Free trial · last day' : 'Free trial · ' + d + ' days left';
    p.title = 'Get the full app';
  }

  function ended() {
    if (document.querySelector('.rt-end')) return;
    css();
    var ov = document.createElement('div'); ov.className = 'rt-end';
    ov.innerHTML = '<div class="card rt-card" role="dialog" aria-modal="true" aria-labelledby="rt-h"><div class="rt-ic">' + LOCK + '</div>' +
      '<h2 id="rt-h">Your 3-day free trial has ended</h2><p>Thanks for trying The Rhythm. Get the full app to keep planning your days.</p>' +
      '<ul><li>All 9 planners, nothing locked</li><li>Your plans stay saved on your device</li><li>Works offline, on phone, tablet and computer</li><li>Light and dark mode</li></ul>' +
      buyBtn('Get The Rhythm on Etsy') + '</div>';
    var w = document.querySelector('.wrap'); if (w) { w.setAttribute('inert', ''); w.setAttribute('aria-hidden', 'true'); }
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(ov);
  }

  function check() { pill(); if (left() <= 0) ended(); }

  /* called right after the app's script */
  window.__rhLock = function () {
    css();
    try {
      Object.keys(LOCKED).forEach(function (k) {
        var orig = V[k];
        if (typeof orig === 'function') V[k] = function () { return lockedView(k, orig); };
      });
    } catch (e) {}
    try { render(); } catch (e) {}
    var nav = document.getElementById('nav');
    if (nav && window.MutationObserver) new MutationObserver(decorateNav).observe(nav, { childList: true });
    decorateNav();
    check();
    readSlow().then(function () { write(); check(); });
    setInterval(function () { write(); check(); }, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  };
})();
