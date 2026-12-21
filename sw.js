
const CACHE_NAME = 'campus-one-v24';

const APP_FILES = [
  './',
  './index.html',
  './dashboard.html',
  './community.html',
  './messages.html',
  './student.html',
  './notifications.html',
  './search.html',
  './posts.html',
  './campus-ui.css',
  './manifest.json',
  './campus-icon-192.png',
  './campus-icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(APP_FILES)
    )
  );

  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
