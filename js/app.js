/* ==========================================================================
   GrammarSimulator — Application Bootstrap
   ========================================================================== */
(function (global) {
  'use strict';

  // Resilient global error & promise-rejection ring buffer (keeps app usable instead of blank screen)
  global.__gsErrorLog = Array.isArray(global.__gsErrorLog) ? global.__gsErrorLog : [];
  function pushRuntimeError(source, msg) {
    try {
      global.__gsErrorLog.unshift({ source, msg: String(msg || 'Unknown error').slice(0, 220), at: new Date().toISOString() });
      if (global.__gsErrorLog.length > 30) global.__gsErrorLog.length = 30;
    } catch (_) {}
  }
  window.addEventListener('error', (ev) => {
    pushRuntimeError('error', (ev && ev.message) || 'Script error');
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const r = ev && ev.reason;
    pushRuntimeError('promise', (r && r.message) || String(r || 'Rejected promise'));
  });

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

    // Silent Launch Update Check — shows popup ONLY if remote versionCode > installed versionCode
    window.setTimeout(() => {
      try {
        const sNow = global.GrammarSettings && global.GrammarSettings.getSettings ? global.GrammarSettings.getSettings() : {};
        if (sNow.autoUpdatePopup !== false && global.GrammarUpdateShareView && typeof global.GrammarUpdateShareView.checkLaunchUpdatePopup === 'function') {
          global.GrammarUpdateShareView.checkLaunchUpdatePopup();
        }
      } catch (e) {
        pushRuntimeError('update-popup', e && e.message);
      }
    }, 1800);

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

    // Zero-Ctrl+Shift+R Progressive Web App Auto-Update (HTTP/HTTPS only — safe no-op on file://)
    if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && 'serviceWorker' in navigator) {
      let hadController = Boolean(navigator.serviceWorker.controller);
      let refreshing = false;

      const triggerSafeReload = (cacheTag) => {
        if (refreshing) return;
        const guardKey = 'gs_auto_reloaded_v';
        const tag = String(cacheTag || 'latest');
        try {
          if (tag !== 'ctrl' && sessionStorage.getItem(guardKey) === tag) return;
          if (tag === 'ctrl' && sessionStorage.getItem(guardKey)) return;
          sessionStorage.setItem(guardKey, tag);
        } catch (_) {}
        refreshing = true;
        if (global.GrammarUtils && typeof global.GrammarUtils.toast === 'function') {
          global.GrammarUtils.toast('New update ready — refreshing automatically...', 'info');
        }
        window.setTimeout(() => window.location.reload(), 250);
      };

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController) {
          hadController = true;
          return;
        }
        triggerSafeReload('ctrl');
      });

      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'GS_SW_UPDATED' && hadController) {
          triggerSafeReload(event.data.cache || 'msg');
        }
      });

      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        const checkUpdate = () => {
          try { reg.update().catch(() => {}); } catch (_) {}
        };
        checkUpdate();
        window.addEventListener('focus', checkUpdate);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkUpdate();
        });
        // Check silently every 10 minutes while tab stays open
        window.setInterval(checkUpdate, 600000);

        if (reg.waiting && hadController) {
          reg.waiting.postMessage({ type: 'GS_SKIP_WAITING' });
        }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && hadController) {
              nw.postMessage({ type: 'GS_SKIP_WAITING' });
            }
          });
        });
      }).catch(() => {});
    }
  });
})(window);
