// StudySpark embedded Worksheet Generator — offline support within this module.
const CACHE_PREFIX = 'studyspark-worksheets-';
const CACHE_NAME = `${CACHE_PREFIX}v2`;
const SCOPE = new URL(self.registration.scope);
const STATIC_ASSETS = [
  './',
  './index.html',
  './quiz.html',
  './preview.svg',
  './manifest.json',
  './data/curriculum.js',
  './data/free-banks.js',
  './data/topic-banks.js',
  '../suite-shell.css',
  '../suite-shell.js',
  '../icon-192.png',
  '../icon-512.png'
].map(path => new URL(path, SCOPE).href);
const INDEX_URL = new URL('./index.html', SCOPE).href;
const SHARED_ASSETS = new Set(STATIC_ASSETS.filter(url => !url.startsWith(SCOPE.href)));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

// Prefer fresh deployed assets; fall back to the module's own offline cache.
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin ||
      (!url.href.startsWith(SCOPE.href) && !SHARED_ASSETS.has(url.href))) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        return await cache.match(INDEX_URL) || new Response('Offline', { status: 503 });
      }
      return new Response('Offline', { status: 503 });
    }
  })());
});
