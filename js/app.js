/* ==========================================================================
   GrammarSimulator — Application Bootstrap
   ========================================================================== */
(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    global.GrammarUtils.hydrateIcons(document);
    global.GrammarSettings.init();
    global.GrammarNav.init();
    if (global.GrammarEyeCare && global.GrammarEyeCare.init) global.GrammarEyeCare.init();
    global.GrammarProgress.refreshHeaderBadge();
    global.GrammarRouter.init();
    if (global.GrammarProToolsV28 && typeof global.GrammarProToolsV28.syncAndroidWidget === 'function') {
      global.GrammarProToolsV28.syncAndroidWidget();
    }

    // Signal native Android splash once initial dashboard frame is painted (zero post-splash wait)
    const signalReady = () => {
      try {
        if (global.AndroidBridge && typeof global.AndroidBridge.notifyAppReady === 'function') {
          global.AndroidBridge.notifyAppReady();
        }
      } catch (e) {}
    };
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => window.requestAnimationFrame(signalReady));
    } else {
      signalReady();
    }

    // Warm up full 2.5L+ Vocab/NCERT/Newspaper index cleanly in idle time well after opening animation
    if (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function') {
      const warmVault = () => {
        try { global.GrammarData.ensureFullVocabVault(); } catch (e) {}
      };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(warmVault, { timeout: 3600 });
      } else {
        window.setTimeout(warmVault, 2400);
      }
    }

    if (global.GrammarStorage && typeof global.GrammarStorage.initIdbMirror === 'function') {
      global.GrammarStorage.initIdbMirror().then((restored) => {
        if (restored) {
          global.GrammarSettings.applySettings();
          global.GrammarProgress.refreshHeaderBadge();
        }
      });
    }

    if (!global.GrammarStorage.isAvailable()) {
      global.GrammarUtils.toast('Local storage is restricted; progress will remain for this session only.', 'warn');
    }

    // Progressive Web App offline cache registration (HTTP/HTTPS only — safe no-op on file://)
    if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})(window);
