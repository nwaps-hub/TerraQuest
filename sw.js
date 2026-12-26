const CACHE_NAME = 'terraquest-v23';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './spain_data.js',
  './azores_data.js',
  './usa_data.js',
  './canada_data.js',
  './italy_data.js',
  './japan_data.js',
  './egypt_data.js',
  './guides_data.js',
  './audio.js',
  './app.js',
  './manifest.json',
  './assets/geobit.jpg',
  './assets/globe.jpg',
  './assets/banner.jpg',
  './assets/bgm_main.mp3',
  './assets/bgm_classic.mp3',
  './assets/bgm_flags.mp3',
  './assets/bgm_capitals.mp3',
  './assets/bgm_silhouette.mp3',
  './assets/bgm_survival.mp3',
  './assets/bgm_duel.mp3',
  './assets/icons_clay.jpg',
  './assets/icons_cartoon.jpg',
  './assets/icons_neon.jpg',
  './assets/icons_crazy.jpg',
  './assets/icons_bold.jpg',
  './assets/avatars_clay.jpg',
  './assets/badges_clay.jpg'
];
const WORLD_ATLAS_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await cache.addAll(CORE_ASSETS).catch(() => {});
      await cache.add(WORLD_ATLAS_URL).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(cached => {
        const net = fetch(e.request).then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
