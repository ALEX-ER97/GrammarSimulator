/* ==========================================================================
   GrammarSimulator Studio — Offline Cache Service Worker (HTTP / HTTPS Only)
   ========================================================================== */
const CACHE_NAME = 'grammarsimulator-shell-v121';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/components.css',
  './css/responsive.css',
  './css/styles.css',
  './css/themes.css',
  './data/chapters/chapter-boost.js',
  './data/pdf-lessons-pilot.js',
  './data/pdf-lessons-stage0-1.js',
  './data/pdf-lessons-stage2.js',
  './data/pdf-lessons-stage3.js',
  './data/pdf-lessons-stage4-5.js',
  './data/curriculum.js',
  './data/exam-speech-extras.js',
  './data/gk-bank.js',
  './data/gk-expanded-part1.js',
  './data/gk-expanded-part2.js',
  './data/gk-expanded-part3.js',
  './data/gk-expanded-part4.js',
  './data/gk-expanded-part5.js',
  './data/gk-expanded-part6.js',
  './data/grammar-master-list.js',
  './data/ncert-class1-12-vocab.js',
  './data/ncert-expanded-20000.js',
  './data/studio-data.js',
  './data/tenses-bank.js',
  './data/tenses-expanded.js',
  './data/tenses-expanded-5000.js',
  './data/tenses-more-categories.js',
  './data/tenses-more-categories-2.js',
  './data/tenses-spices-kitchen.js',
  './data/vocab-engineering-sectors.js',
  './data/vocab-extra.js',
  './data/vocab-helping-words-plus.js',
  './data/vocab-idioms-2.js',
  './data/vocab-mega-250k.js',
  './data/vocab-v30-balance.js',
  './data/vocab-more-categories.js',
  './data/vocab-more-categories-2.js',
  './data/vocab-newspaper-10yr.js',
  './data/vocab-newspaper-global.js',
  './data/vocab-oxford-3000.js',
  './data/vocab-oxford-3000-part2.js',
  './data/vocab-roots-collocations.js',
  './data/vocab-silent-words.js',
  './data/vocab-silent-words-2000.js',
  './data/vocab-situational.js',
  './data/vocab-spices-pulses.js',
  './data/vocab-syn-2.js',
  './data/vocab-vault.js',
  './data/vocab-verbs.js',
  './data/vocab-verbs-2.js',
  './data/vocab-words-1.js',
  './data/vocab-words-2.js',
  './data/vocab-words-20000.js',
  './data/vocab-words-3.js',
  './js/activity-engine.js',
  './js/app.js',
  './js/chapter-study-aids.js',
  './js/curriculum.js',
  './js/curriculum-search.js',
  './js/diagrams.js',
  './js/eyecare.js',
  './js/flashcards.js',
  './js/wordpath-quest.js',
  './js/games.js',
  './js/games-arcade.js',
  './js/gk-hub.js',
  './js/language-studio.js',
  './js/lesson-renderer.js',
  './js/mega-tools-v26.js',
  './js/mock-exam.js',
  './js/navigation.js',
  './js/pdf-lesson-mode.js',
  './js/power-features.js',
  './js/pro-tools-v28.js',
  './js/writing-blueprints.js',
  './js/progress.js',
  './js/qr-mini.js',
  './js/router.js',
  './js/settings.js',
  './js/simulations.js',
  './js/smart-tools-v30.js',
  './js/storage.js',
  './js/tenses-hub.js',
  './js/utils.js',
  './js/view-settings.js',
  './js/view-update-share.js',
  './js/views.js',
  './js/vocab-vault.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((asset) =>
          fetch(asset, { cache: 'no-store' })
            .then((resp) => (resp && resp.ok ? cache.put(asset, resp) : null))
            .catch(() => cache.add(asset).catch(() => {}))
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then((clients) => clients.forEach((client) => {
        try { client.postMessage({ type: 'GS_SW_UPDATED', cache: CACHE_NAME }); } catch (_) {}
      }))
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url = null;
  try { url = new URL(req.url); } catch (_) { return; }
  // Only intercept same-origin app assets; never stall external APIs (e.g. GitHub update.json)
  if (url.origin !== self.location.origin) return;

  const isCodeOrShell =
    req.mode === 'navigate' ||
    /\.(html|css|js|json)(\?.*)?$/i.test(url.pathname + url.search);

  // Bypass HTTP disk cache for HTML/CSS/JS so users NEVER need Ctrl+Shift+R!
  const netReq = isCodeOrShell
    ? new Request(req.url, { cache: 'no-store', credentials: 'same-origin' })
    : req;

  event.respondWith(
    fetch(netReq).then((resp) => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
      }
      return resp;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'GS_SKIP_WAITING') {
    self.skipWaiting();
  }
});
