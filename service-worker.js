'use strict';

importScripts(
  './js/packs.js',
  './games/cat-triple-match/js/config.js',
  './games/cat-zhuyin-treasure/js/config.js',
  './games/cat-gomoku/js/config.js',
  './games/cat-gomoku/js/core.js',
  './games/cat-gomoku/js/storage.js',
  './js/game-catalog.js',
);

const CACHE_PREFIX = 'game-house';
const CACHE_VERSION = 'v42';
const CACHE_NAME = `${CACHE_PREFIX}:${CACHE_VERSION}`;
const PORTAL_ASSETS = [
  './',
  './index.html',
  './portal.css',
  './manifest.webmanifest',
  './js/game-catalog.js',
  './js/progress-backup.js',
  './js/progress-ui.js',
  './js/portal.js',
  './js/pwa.js',
  './assets/icons/icon.svg',
  './assets/icons/app-icon-192-v2.png',
  './assets/icons/app-icon-512-v2.png',
];
const GAME_ASSETS = self.CAT_GAME_CATALOG.flatMap(
  (game) => game.offlineAssets,
);
const OFFLINE_ASSETS = [...new Set([...PORTAL_ASSETS, ...GAME_ASSETS])];
const PRECACHE_CHUNK_SIZE = 40;

async function cacheInChunks(cache, assets) {
  for (let index = 0; index < assets.length; index += PRECACHE_CHUNK_SIZE) {
    await cache.addAll(assets.slice(index, index + PRECACHE_CHUNK_SIZE));
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cacheInChunks(cache, OFFLINE_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter(
              (name) => name.startsWith(`${CACHE_PREFIX}:`) && name !== CACHE_NAME,
            )
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      if (request.mode === 'navigate' && url.pathname.endsWith('/')) {
        const indexUrl = new URL('index.html', url).toString();
        return caches.match(indexUrl).then((indexResponse) => indexResponse || fetch(request));
      }

      return fetch(request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }

        const responseCopy = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy));
        return networkResponse;
      });
    }),
  );
});
