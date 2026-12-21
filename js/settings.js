/* ==========================================================================
   GrammarSimulator — Learner Settings & Theme Controller
   ========================================================================== */
(function (global) {
  'use strict';

  function getSettings() {
    return global.GrammarStorage.getState().settings;
  }

  const VALID_THEMES = ['light', 'sepia', 'dark', 'glass', 'frost', 'bento', 'motorsport', 'oled', 'sage'];

  const THEME_CATALOG = [
    { id: 'light', label: 'Studio Light', short: 'Light', bg: '#F7F9FF', accent: '#1D4ED8', metaColor: '#273C75' },
    { id: 'sepia', label: 'Sepia Paper (आरामदायक)', short: 'Sepia', bg: '#FAF3E6', accent: '#8A5628', metaColor: '#6D431E' },
    { id: 'dark', label: 'Studio Dark', short: 'Dark', bg: '#031427', accent: '#B7C4FF', metaColor: '#0B1C30' },
    { id: 'glass', label: '🔮 Frosted Glassmorphism', short: '🔮 Glass', bg: '#EAEAF3', accent: '#5B46F6', metaColor: '#5B46F6' },
    { id: 'frost', label: '🧊 Bento Frost White', short: '🧊 Frost', bg: '#F6F7FB', accent: '#0A84FF', metaColor: '#0A84FF' },
    { id: 'bento', label: '✨ Bento Recap Pastel', short: '✨ Bento', bg: '#F4F5F7', accent: '#10B981', metaColor: '#059669' },
    { id: 'motorsport', label: '🏁 Carbon Race Telemetry', short: '🏁 Race', bg: '#090A0C', accent: '#E10600', metaColor: '#090A0C' },
    { id: 'oled', label: '🌑 OLED Midnight Black', short: '🌑 OLED', bg: '#000000', accent: '#38BDF8', metaColor: '#000000' },
    { id: 'sage', label: '🌿 Mint Sage Paper', short: '🌿 Sage', bg: '#ECF3EE', accent: '#15803D', metaColor: '#123828' }
  ];

  const ACCENT_PRESETS = {
    indigo: { label: 'Royal Indigo', light: '#1D4ED8', dark: '#93C5FD', container: '#1D4ED8' },
    emerald: { label: 'Emerald Mint', light: '#059669', dark: '#34D399', container: '#059669' },
    violet: { label: 'Electric Violet', light: '#5B46F6', dark: '#C4B5FD', container: '#5B46F6' },
    crimson: { label: 'Race Crimson', light: '#DC2626', dark: '#FB7185', container: '#E10600' },
    amber: { label: 'Warm Amber', light: '#B45309', dark: '#FBBF24', container: '#D97706' },
    teal: { label: 'Ocean Teal', light: '#0F766E', dark: '#2DD4BF', container: '#0D9488' }
  };

  function resolveTheme(mode) {
    if (VALID_THEMES.includes(mode)) return mode;
    if (mode === 'auto-schedule') {
      const hr = new Date().getHours();
      if (hr >= 6 && hr < 17) return 'frost';
      if (hr >= 17 && hr < 21) return 'sepia';
      return 'motorsport';
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyCustomAccent(html, settings, isDarkLike) {
    const accentKey = settings.accentColor || 'theme';
    if (accentKey === 'theme') {
      html.style.removeProperty('--primary');
      html.style.removeProperty('--primary-container');
      html.style.removeProperty('--primary-hover');
      html.style.removeProperty('--svg-stroke');
      return;
    }
    if (accentKey === 'custom') {
      const hex = /^#[0-9a-fA-F]{6}$/.test(settings.customHex || '') ? settings.customHex : '#1D4ED8';
      html.style.setProperty('--primary', isDarkLike ? '#93C5FD' : hex);
      html.style.setProperty('--primary-container', hex);
      html.style.setProperty('--primary-hover', hex);
      html.style.setProperty('--svg-stroke', isDarkLike ? '#93C5FD' : hex);
      return;
    }
    const preset = ACCENT_PRESETS[accentKey];
    if (preset) {
      html.style.setProperty('--primary', isDarkLike ? preset.dark : preset.light);
      html.style.setProperty('--primary-container', preset.container);
      html.style.setProperty('--primary-hover', preset.container);
      html.style.setProperty('--svg-stroke', isDarkLike ? preset.dark : preset.light);
    }
  }

  function applySettings(s) {
    const settings = s || getSettings();
    const html = document.documentElement;
    const effectiveTheme = resolveTheme(settings.theme);
    const fs = settings.fontSize === 'xl' ? 'xlarge' : (settings.fontSize || 'normal');
    const isDarkLike = effectiveTheme === 'dark' || effectiveTheme === 'motorsport' || effectiveTheme === 'oled';

    html.setAttribute('data-theme', effectiveTheme);
    html.setAttribute('data-font-size', fs);
    html.setAttribute('data-font-style', settings.fontStyle || 'sans');
    html.setAttribute('data-reading-width', settings.readingWidth || 'comfortable');
    html.setAttribute('data-corner-style', settings.cornerStyle || 'standard');
    html.setAttribute('data-reduced-motion', String(Boolean(settings.reducedMotion)));
    html.setAttribute('data-ui-mode', settings.uiMode || 'bilingual');
    html.setAttribute('data-roman-hindi', String(settings.showRomanHindi !== false));
    html.setAttribute('data-hide-bottom-nav', String(Boolean(settings.hideMobileBottomNav)));
    html.setAttribute('data-sunlight', String(Boolean(settings.sunlightBoost)));
    html.setAttribute('data-wallpaper', settings.wallpaperBg || 'none');
    const zoomEnabled = settings.pinchDoubleTapZoom !== false;
    html.setAttribute('data-zoom-enabled', String(zoomEnabled));
    const topSwipeOn = settings.gestureTopBarSwipe !== false;
    const botSwipeOn = settings.gestureBottomBarSwipe !== false;
    const sideSwipeOn = settings.gestureSidebarSwipe !== false;
    html.setAttribute('data-gesture-topbar', String(topSwipeOn));
    html.setAttribute('data-gesture-bottombar', String(botSwipeOn));
    html.setAttribute('data-gesture-sidebar', String(sideSwipeOn));
    html.setAttribute('data-gesture-scroll', String(Boolean(settings.gestureAutoHideOnScroll)));
    if (global.GrammarNav && typeof global.GrammarNav.setRibbonsHidden === 'function') {
      const hideTop = topSwipeOn && document.body.classList.contains('is-top-ribbon-hidden');
      const hideBot = botSwipeOn && document.body.classList.contains('is-bottom-ribbon-hidden');
      if (hideTop !== document.body.classList.contains('is-top-ribbon-hidden') || hideBot !== document.body.classList.contains('is-bottom-ribbon-hidden')) {
        global.GrammarNav.setRibbonsHidden(hideTop, hideBot);
      }
    }

    const vpMeta = document.querySelector('meta[name="viewport"]');
    if (vpMeta) {
      vpMeta.setAttribute(
        'content',
        zoomEnabled
          ? 'width=device-width, initial-scale=1.0, maximum-scale=4.0, user-scalable=yes'
          : 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
      );
    }
    if (global.AndroidBridge && typeof global.AndroidBridge.setZoomEnabled === 'function') {
      try { global.AndroidBridge.setZoomEnabled(zoomEnabled); } catch (e) {}
    }
    if (!zoomEnabled && global.GrammarNav && typeof global.GrammarNav.resetZoom === 'function') {
      global.GrammarNav.resetZoom();
    }

    applyCustomAccent(html, settings, isDarkLike);

    // Dynamic mobile browser status bar / address bar color
    const themeInfo = THEME_CATALOG.find((t) => t.id === effectiveTheme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && themeInfo) {
      metaTheme.setAttribute('content', themeInfo.metaColor);
    }

    const iconSlot = document.getElementById('theme-toggle-icon');
    const themeLabel = document.getElementById('theme-toggle-label');
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (iconSlot) {
      iconSlot.dataset.icon = isDarkLike ? 'sun' : 'moon';
      iconSlot.innerHTML = '';
      iconSlot.appendChild(global.GrammarUtils.iconSvg(iconSlot.dataset.icon));
    }
    if (themeLabel) {
      themeLabel.textContent = isDarkLike ? 'Light Mode' : 'Dark Mode';
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isDarkLike ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.title = isDarkLike ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  }

  const DARK_THEMES = new Set(['dark', 'motorsport', 'oled']);

  function updateSetting(key, value) {
    const next = global.GrammarStorage.update((state) => {
      state.settings[key] = value;
      if (key === 'theme' && VALID_THEMES.includes(value)) {
        if (DARK_THEMES.has(value)) state.settings.lastDarkTheme = value;
        else state.settings.lastLightTheme = value;
      }
    });
    applySettings(next.settings);
    return next.settings;
  }

  function toggleTheme() {
    const s = getSettings();
    const currentEffective = resolveTheme(s.theme);
    const isDarkNow = DARK_THEMES.has(currentEffective);
    const nextTheme = isDarkNow
      ? (VALID_THEMES.includes(s.lastLightTheme) && !DARK_THEMES.has(s.lastLightTheme) ? s.lastLightTheme : 'light')
      : (VALID_THEMES.includes(s.lastDarkTheme) && DARK_THEMES.has(s.lastDarkTheme) ? s.lastDarkTheme : 'dark');
    updateSetting('theme', nextTheme);
    const labelObj = THEME_CATALOG.find((t) => t.id === nextTheme);
    const titleStr = labelObj ? labelObj.short : nextTheme;
    global.GrammarUtils.toast(
      isDarkNow
        ? titleStr + ' Light mode enabled / लाइट मोड सक्रिय'
        : titleStr + ' Dark mode enabled / डार्क मोड सक्रिय',
      'info'
    );
  }

  function init() {
    applySettings(getSettings());
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => {
        if (getSettings().theme === 'system') applySettings(getSettings());
      };
      if (mq.addEventListener) mq.addEventListener('change', listener);
    }
    window.setInterval(() => {
      if (getSettings().theme === 'auto-schedule') applySettings(getSettings());
    }, 60000);
  }

  global.GrammarSettings = {
    init,
    getSettings,
    updateSetting,
    applySettings,
    toggleTheme,
    resolveTheme,
    THEME_CATALOG,
    ACCENT_PRESETS
  };
})(window);
