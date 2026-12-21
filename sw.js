/* ==========================================================================
   GrammarSimulator Studio — Offline Cache Service Worker (HTTP / HTTPS Only)
   ========================================================================== */
const CACHE_NAME = 'grammarsimulator-shell-v98';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/themes.css',
  './css/styles.css',
  './css/components.css',
  './css/responsive.css',
  './data/vocab-silent-words.js',
  './data/vocab-silent-words-2000.js',
  './data/vocab-words-20000.js',
  './data/vocab-engineering-sectors.js',
  './data/ncert-class1-12-vocab.js',
  './data/ncert-expanded-20000.js',
  './data/vocab-oxford-3000.js',
  './data/vocab-oxford-3000-part2.js',
  './data/vocab-newspaper-global.js',
  './data/vocab-newspaper-10yr.js',
  './data/vocab-roots-collocations.js',
  './data/chapters/chapter-boost.js',
  './data/studio-data.js',
  './data/exam-speech-extras.js',
  './js/utils.js',
  './js/storage.js',
  './js/settings.js',
  './js/progress.js',
  './js/curriculum.js',
  './js/diagrams.js',
  './js/simulations.js',
  './js/activity-engine.js',
  './js/flashcards.js',
  './js/lesson-renderer.js',
  './js/games-arcade.js',
  './js/games.js',
  './js/mock-exam.js',
  './js/vocab-vault.js',
  './js/tenses-hub.js',
  './js/gk-hub.js',
  './js/language-studio.js',
  './js/power-features.js',
  './js/views.js',
  './js/navigation.js',
  './js/eyecare.js',
  './js/router.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then((resp) => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return resp;
    }).catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
