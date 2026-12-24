/* The Lagoon: offline support */
const VERSION = 'the-lagoon-v1.0.0-1aatz3i';
const SHELL = ['./', './index.html', './manifest.webmanifest', './fonts/hanken.woff2', './img/jelly-day.webp', './img/jelly-night.webp', './img/mini-a-day.webp', './img/mini-a-night.webp', './img/mini-b-day.webp', './img/mini-b-night.webp', './img/mini-c-day.webp', './img/mini-c-night.webp', './img/mini-z-day.webp', './img/mini-z-night.webp', './img/sea-day-p.webp', './img/sea-day.webp', './img/sea-night-p.webp', './img/sea-night.webp', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-64.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('the-lagoon') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') { e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put('./index.html', c)); } return r; }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; })));
});
