// Enarche Offline Service Worker
// Network-first for app shell so updates propagate immediately, with offline fallback.
// Stale-while-revalidate / cache-first for visited bolls.life Scripture chapters.

const SHELL_CACHE = 'enarche-shell-v6';
const API_CACHE = 'logos-scripture-v3';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './js/bibleClient.mjs',
  './data/books.mjs',
  './data/curated.mjs',
  './data/johnCurated.mjs',
  './data/wisdomCurated.mjs',
  './data/greekLexicon.mjs',
  './data/verseThemes.mjs',
  './data/bibleThemeIndex.mjs'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== API_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache-first for Bible text API responses (Scripture chapters don't change)
  if (url.hostname === 'bolls.life' && url.pathname.startsWith('/get-text/')) {
    event.respondWith(
      caches.open(API_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        } catch (e) {
          return cached || new Response('[]', { status: 503, headers: { 'Content-Type': 'application/json' } });
        }
      })
    );
    return;
  }

  // Network-first for same-origin app shell so deployments arrive immediately
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
  }
});
