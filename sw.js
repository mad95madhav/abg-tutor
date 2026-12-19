// ABG Tutor: fully offline. Everything is stored on install; the app never needs the network.
// Bump VERSION whenever any file changes.
const VERSION = 'icu-tutor-v7c';
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-1024.png", "./icons/icon.svg", "./icons/icon-32.png", "./icons/logo.png", "./fonts/Bodoni-400i.woff2", "./fonts/Bodoni-500.woff2", "./fonts/Bodoni-700.woff2", "./fonts/Caveat-600.woff2", "./fonts/ChakraPetch-500.woff2", "./fonts/ChakraPetch-600.woff2", "./fonts/ChakraPetch-700.woff2", "./fonts/Cinzel-500.woff2", "./fonts/Cinzel-700.woff2", "./fonts/Fell-400.woff2", "./fonts/Fell-400i.woff2", "./fonts/FellSC-400.woff2", "./fonts/Garamond-400.woff2", "./fonts/Garamond-600.woff2", "./fonts/IBMPlexMono-400-latin-ext.woff2", "./fonts/IBMPlexMono-400-latin.woff2", "./fonts/IBMPlexMono-600-latin-ext.woff2", "./fonts/IBMPlexMono-600-latin.woff2", "./fonts/IBMPlexSans-400-greek.woff2", "./fonts/IBMPlexSans-400-latin-ext.woff2", "./fonts/IBMPlexSans-400-latin.woff2", "./fonts/IBMPlexSans-500-greek.woff2", "./fonts/IBMPlexSans-500-latin-ext.woff2", "./fonts/IBMPlexSans-500-latin.woff2", "./fonts/IBMPlexSans-600-greek.woff2", "./fonts/IBMPlexSans-600-latin-ext.woff2", "./fonts/IBMPlexSans-600-latin.woff2", "./fonts/IBMPlexSansCondensed-600-latin-ext.woff2", "./fonts/IBMPlexSansCondensed-600-latin.woff2", "./fonts/IBMPlexSansCondensed-700-latin-ext.woff2", "./fonts/IBMPlexSansCondensed-700-latin.woff2", "./fonts/Jost-300.woff2", "./fonts/Jost-400.woff2", "./fonts/Jost-500.woff2", "./fonts/Manrope-400.woff2", "./fonts/Manrope-600.woff2", "./fonts/Manrope-800.woff2", "./fonts/Newsreader-400i.woff2", "./fonts/Newsreader-500.woff2", "./fonts/Newsreader-600.woff2", "./fonts/Outfit-300.woff2", "./fonts/Outfit-400.woff2", "./fonts/Outfit-600.woff2", "./fonts/Sora-300.woff2", "./fonts/Sora-600.woff2", "./fonts/Unbounded-400.woff2", "./fonts/Unbounded-700.woff2", "./fonts/VT323-400.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/classic/')) return; // the old app has its own worker
  const key = req.mode === 'navigate' ? './index.html' : req;
  // Cache first (works with no signal); refresh quietly in the background for next launch.
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(key, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(key, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
