/* MadrasaTech Academy — service worker (PWA, 19 Des 2026)
   Hanya menyimpan halaman & file milik situs ini.
   Data dari Apps Script (API) dan login Google TIDAK pernah disimpan di sini. */
var CACHE = 'mta-v1';
var ASET = ['./', 'config.js', 'manifest.webmanifest', 'logo_icon_1024.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(ASET.map(function (a) { return c.add(a).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('mta-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // Apps Script, Google, font: dibiarkan
  if (req.mode === 'navigate') {                     // halaman: selalu ambil yang terbaru, cadangan saat offline
    e.respondWith(fetch(req).then(function (r) {
      if (r && r.ok) { var salin = r.clone(); caches.open(CACHE).then(function (c) { c.put('./', salin); }); }
      return r;
    }).catch(function () { return caches.match('./'); }));
    return;
  }
  e.respondWith(fetch(req).then(function (r) {       // file lain: jaringan dulu, cadangan dari simpanan
    if (r && r.ok) { var salin = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, salin); }); }
    return r;
  }).catch(function () { return caches.match(req); }));
});
