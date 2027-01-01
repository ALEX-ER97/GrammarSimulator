/* ==========================================================================
   GrammarSimulator — LocalStorage Data-Access Layer (Schema Validated & Safe)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'grammarsetu_state_v1';
  const SCHEMA_VERSION = 1;

  function defaultState() {
    return {
      version: SCHEMA_VERSION,
      settings: {
        theme: 'system', // 'light' | 'sepia' | 'dark' | 'glass' | 'frost' | 'bento' | 'motorsport' | 'oled' | 'sage' | 'auto-schedule' | 'system'
        lastLightTheme: 'light',
        lastDarkTheme: 'dark',
        accentColor: 'theme', // 'theme' | 'indigo' | 'emerald' | 'crimson' | 'violet' | 'amber' | 'teal' | 'custom'
        customHex: '#1D4ED8',
        cornerStyle: 'standard', // 'sharp' | 'standard' | 'pill'
        fontSize: 'normal', // 'small' | 'normal' | 'large' | 'xlarge'
        fontStyle: 'sans', // 'sans' | 'serif'
        readingWidth: 'comfortable', // 'compact' | 'comfortable' | 'wide'
        reducedMotion: false,
        soundEffects: false,
        timedGames: false,
        defaultDifficulty: 'all',
        passThreshold: 70,
        dailyTarget: 2,
        revisionIntervals: [0, 1, 3, 7, 14],
        uiMode: 'bilingual', // 'bilingual' | 'hi-priority'
        showRomanHindi: true,
        hideMobileBottomNav: false,
        sunlightBoost: false,
        pinchDoubleTapZoom: true,
        doubleTapZoomScale: 1.65,
        gestureTopBarSwipe: true,
        gestureBottomBarSwipe: true,
        gestureSidebarSwipe: true,
        gestureAutoHideOnScroll: false,
        learningGoal: 'all',
        hapticFeedback: true,
        confettiEnabled: true,
        autoUpdatePopup: true,
        wallpaperBg: 'none',
        studentName: '',
        reminderTime: '',
        enVoice: '',
        hiVoice: '',
        speechSpeed: 0.92,
        shadowingGap: 0, // 0 | 2000 | 3000 ms
        speechRepeat: 1, // 1 | 2 | 3
        eyeCare: {
          brightness: 100,
          warmth: 'day', // 'day' | 'cozy' | 'night' | 'candle'
          mildWarm: false,
          autoCycle: false,
          soundId: 'cozy-campfire',
          soundVolume: 45,
          mixEnabled: false,
          mixSoundId: 'soft-piano',
          mixVolume: 35,
          toneMode: 'natural', // 'warm' | 'natural' | 'crisp'
          sleepMinutes: 0, // 0 | 15 | 30
          voiceDucking: true
        }
      },
      progress: {
        completedChapters: [],
        completedSections: {}, // { chapterId: [sectionId, ...] }
        currentChapterId: 'ch-01-how-to-use',
        lastVisitedSection: '',
        recentChapters: [],
        quizAttempts: {}, // { chapterId: { bestScore, attempts, lastPassed, lastAttemptAt } }
        questionHistory: {}, // { qId: { attempts, correct, lastWrong, chapterId, topicTag } }
        errorNotebook: [], // [{ id, chapterId, promptEn, userAnswer, correctAnswer, reasonEn, reasonHi, timestamp }]
        flashcardStatus: {}, // { cardId: 'know' | 'review' | 'unsure' }
        flashcardMeta: {}, // { cardId: { status, intervalIndex, nextReviewAt, lastReviewedAt, chapterId } }
        bookmarks: [], // [{ id, chapterId, titleEn, titleHi, type, createdAt }]
        notes: {}, // { chapterId: string }
        noteColors: {}, // { chapterId: 'indigo' | 'teal' | 'amber' | 'violet' | 'emerald' | 'rose' }
        studyDays: [], // ['YYYY-MM-DD']
        dailyActivity: {}, // { 'YYYY-MM-DD': { vocab: n, tenses: n, gk: n, games: n } }
        highScores: {}, // { gameId: { best: n, streak: n, attempts: n } }
        customVocab: [], // [{ id, word, meaningHi, pronHi, exampleEn, createdAt }]
        placementResult: null,
        challengeCompletedDays: [], // [1..30]
        challengeCurrentDay: 1,
        xp: 0,
        streakShields: 1,
        dailyMissions: { date: '', bonusClaimed: false },
        mockExamHistory: [], // [{ date, blueprint, pct, score, total }]
        examPlan: { examName: '', targetDate: '', chaptersPerDay: 2 },
        pinnedGames: [], // [gameId]
        swipeStats: { total: 0, known: 0, review: 0 },
        chapterHighlights: {}, // { chapterId: [{ id, text, color }] }
        lastSpot: null, // { hash, labelEn, labelHi, updatedAt }
        wordMastery: {} // { wordLower: count }
      }
    };
  }

  function isPlainObject(v) {
    return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
  }

  function mergeValidState(raw) {
    const base = defaultState();
    if (!isPlainObject(raw)) return base;

    if (isPlainObject(raw.settings)) {
      const s = raw.settings;
      if (['light', 'sepia', 'dark', 'glass', 'frost', 'bento', 'motorsport', 'oled', 'sage', 'auto-schedule', 'system'].includes(s.theme)) base.settings.theme = s.theme;
      if (['light', 'sepia', 'glass', 'frost', 'bento', 'sage'].includes(s.lastLightTheme)) base.settings.lastLightTheme = s.lastLightTheme;
      if (['dark', 'motorsport', 'oled'].includes(s.lastDarkTheme)) base.settings.lastDarkTheme = s.lastDarkTheme;
      if (['theme', 'indigo', 'emerald', 'crimson', 'violet', 'amber', 'teal', 'custom'].includes(s.accentColor)) base.settings.accentColor = s.accentColor;
      if (typeof s.customHex === 'string' && /^#[0-9a-fA-F]{6}$/.test(s.customHex)) base.settings.customHex = s.customHex;
      if (['sharp', 'standard', 'pill'].includes(s.cornerStyle)) base.settings.cornerStyle = s.cornerStyle;
      if (['small', 'normal', 'large', 'xlarge'].includes(s.fontSize)) base.settings.fontSize = s.fontSize;
      if (['sans', 'serif'].includes(s.fontStyle)) base.settings.fontStyle = s.fontStyle;
      if (['compact', 'comfortable', 'wide'].includes(s.readingWidth)) base.settings.readingWidth = s.readingWidth;
      if (typeof s.reducedMotion === 'boolean') base.settings.reducedMotion = s.reducedMotion;
      if (typeof s.soundEffects === 'boolean') base.settings.soundEffects = s.soundEffects;
      if (typeof s.timedGames === 'boolean') base.settings.timedGames = s.timedGames;
      if (['all', 'easy', 'medium', 'hard'].includes(s.defaultDifficulty)) base.settings.defaultDifficulty = s.defaultDifficulty;
      if (typeof s.passThreshold === 'number' && s.passThreshold >= 40 && s.passThreshold <= 100) {
        base.settings.passThreshold = Math.round(s.passThreshold);
      }
      if (typeof s.dailyTarget === 'number' && s.dailyTarget >= 1 && s.dailyTarget <= 20) {
        base.settings.dailyTarget = Math.round(s.dailyTarget);
      }
      if (Array.isArray(s.revisionIntervals) && s.revisionIntervals.length) {
        base.settings.revisionIntervals = s.revisionIntervals
          .map((n) => Number(n))
          .filter((n) => Number.isFinite(n) && n >= 0 && n <= 365);
      }
      if (['bilingual', 'hi-priority', 'en-only', 'hi-only'].includes(s.uiMode)) base.settings.uiMode = s.uiMode;
      if (typeof s.showRomanHindi === 'boolean') base.settings.showRomanHindi = s.showRomanHindi;
      if (typeof s.hideMobileBottomNav === 'boolean') base.settings.hideMobileBottomNav = s.hideMobileBottomNav;
      if (typeof s.sunlightBoost === 'boolean') base.settings.sunlightBoost = s.sunlightBoost;
      if (typeof s.pinchDoubleTapZoom === 'boolean') base.settings.pinchDoubleTapZoom = s.pinchDoubleTapZoom;
      if ([1.4, 1.65, 2, 2.0].includes(Number(s.doubleTapZoomScale))) base.settings.doubleTapZoomScale = Number(s.doubleTapZoomScale);
      if (typeof s.gestureTopBarSwipe === 'boolean') base.settings.gestureTopBarSwipe = s.gestureTopBarSwipe;
      if (typeof s.gestureBottomBarSwipe === 'boolean') base.settings.gestureBottomBarSwipe = s.gestureBottomBarSwipe;
      if (typeof s.gestureSidebarSwipe === 'boolean') base.settings.gestureSidebarSwipe = s.gestureSidebarSwipe;
      if (typeof s.gestureAutoHideOnScroll === 'boolean') base.settings.gestureAutoHideOnScroll = s.gestureAutoHideOnScroll;
      if (['all', 'class1-5', 'class6-8', 'class9-12', 'competitive', 'spoken'].includes(s.learningGoal)) base.settings.learningGoal = s.learningGoal;
      if (typeof s.hapticFeedback === 'boolean') base.settings.hapticFeedback = s.hapticFeedback;
      if (typeof s.confettiEnabled === 'boolean') base.settings.confettiEnabled = s.confettiEnabled;
      if (typeof s.autoUpdatePopup === 'boolean') base.settings.autoUpdatePopup = s.autoUpdatePopup;
      if (['none', 'aurora', 'mesh-blue', 'warm-paper', 'forest', 'sunset'].includes(s.wallpaperBg)) base.settings.wallpaperBg = s.wallpaperBg;
      if (typeof s.studentName === 'string') base.settings.studentName = s.studentName.slice(0, 80);
      if (typeof s.reminderTime === 'string' && (/^$|^\d{2}:\d{2}$/.test(s.reminderTime))) base.settings.reminderTime = s.reminderTime;
      if (typeof s.enVoice === 'string') base.settings.enVoice = s.enVoice.slice(0, 140);
      if (typeof s.hiVoice === 'string') base.settings.hiVoice = s.hiVoice.slice(0, 140);
      if (typeof s.speechSpeed === 'number' && s.speechSpeed >= 0.6 && s.speechSpeed <= 1.6) base.settings.speechSpeed = Number(s.speechSpeed);
      if ([0, 2000, 3000].includes(Number(s.shadowingGap))) base.settings.shadowingGap = Number(s.shadowingGap);
      if ([1, 2, 3].includes(Number(s.speechRepeat))) base.settings.speechRepeat = Number(s.speechRepeat);
      if (isPlainObject(s.eyeCare)) {
        const ec = s.eyeCare;
        if (typeof ec.brightness === 'number' && ec.brightness >= 40 && ec.brightness <= 100) {
          base.settings.eyeCare.brightness = Math.round(ec.brightness);
        }
        if (['day', 'cozy', 'night', 'candle'].includes(ec.warmth)) base.settings.eyeCare.warmth = ec.warmth;
        if (typeof ec.mildWarm === 'boolean') base.settings.eyeCare.mildWarm = ec.mildWarm;
        if (typeof ec.autoCycle === 'boolean') base.settings.eyeCare.autoCycle = ec.autoCycle;
        const VALID_EC_SOUNDS = [
          'rain-thunder', 'wildflower-meadow', 'cozy-campfire', 'spring-morning',
          'island-ocean', 'forest-waterfall', 'summer-night', 'arctic-wind',
          'deep-space', 'soft-piano', 'quiet-library',
          'lofi-rhodes', 'tibetan-bowls', 'acoustic-guitar', 'bamboo-flute', 'tanpura-drone',
          'gamma-40hz', 'alpha-10hz', 'pink-white-blend',
          'night-train', 'vintage-clock', 'book-cafe', 'monsoon-pond', 'temple-chimes',
          'cello-strings', 'kalimba-santoor', 'rain-tent', 'mountain-stream', 'pen-paper-asmr'
        ];
        if (VALID_EC_SOUNDS.includes(ec.soundId)) {
          base.settings.eyeCare.soundId = ec.soundId;
        }
        if (typeof ec.soundVolume === 'number' && ec.soundVolume >= 0 && ec.soundVolume <= 100) {
          base.settings.eyeCare.soundVolume = Math.round(ec.soundVolume);
        }
        if (typeof ec.mixEnabled === 'boolean') base.settings.eyeCare.mixEnabled = ec.mixEnabled;
        if (VALID_EC_SOUNDS.includes(ec.mixSoundId)) base.settings.eyeCare.mixSoundId = ec.mixSoundId;
        if (typeof ec.mixVolume === 'number' && ec.mixVolume >= 0 && ec.mixVolume <= 100) {
          base.settings.eyeCare.mixVolume = Math.round(ec.mixVolume);
        }
        if (['warm', 'natural', 'crisp'].includes(ec.toneMode)) base.settings.eyeCare.toneMode = ec.toneMode;
        if ([0, 15, 30].includes(Number(ec.sleepMinutes))) base.settings.eyeCare.sleepMinutes = Number(ec.sleepMinutes);
        if (typeof ec.voiceDucking === 'boolean') base.settings.eyeCare.voiceDucking = ec.voiceDucking;
      }
    }

    if (isPlainObject(raw.progress)) {
      const p = raw.progress;
      if (Array.isArray(p.completedChapters)) {
        base.progress.completedChapters = p.completedChapters.filter((x) => typeof x === 'string');
      }
      if (isPlainObject(p.completedSections)) base.progress.completedSections = p.completedSections;
      if (typeof p.currentChapterId === 'string' && p.currentChapterId) base.progress.currentChapterId = p.currentChapterId;
      if (typeof p.lastVisitedSection === 'string') base.progress.lastVisitedSection = p.lastVisitedSection;
      if (Array.isArray(p.recentChapters)) {
        base.progress.recentChapters = p.recentChapters.filter((x) => typeof x === 'string').slice(0, 12);
      }
      if (isPlainObject(p.quizAttempts)) base.progress.quizAttempts = p.quizAttempts;
      if (isPlainObject(p.questionHistory)) base.progress.questionHistory = p.questionHistory;
      if (Array.isArray(p.errorNotebook)) base.progress.errorNotebook = p.errorNotebook.slice(0, 200);
      if (isPlainObject(p.flashcardStatus)) base.progress.flashcardStatus = p.flashcardStatus;
      if (isPlainObject(p.flashcardMeta)) base.progress.flashcardMeta = p.flashcardMeta;
      if (Array.isArray(p.bookmarks)) base.progress.bookmarks = p.bookmarks.slice(0, 200);
      if (isPlainObject(p.notes)) base.progress.notes = p.notes;
      if (isPlainObject(p.noteColors)) base.progress.noteColors = p.noteColors;
      if (Array.isArray(p.studyDays)) base.progress.studyDays = p.studyDays.filter((x) => typeof x === 'string');
      if (isPlainObject(p.dailyActivity)) base.progress.dailyActivity = p.dailyActivity;
      if (isPlainObject(p.highScores)) base.progress.highScores = p.highScores;
      if (Array.isArray(p.customVocab)) base.progress.customVocab = p.customVocab.slice(0, 300);
      if (isPlainObject(p.placementResult)) base.progress.placementResult = p.placementResult;
      if (Array.isArray(p.challengeCompletedDays)) {
        base.progress.challengeCompletedDays = p.challengeCompletedDays
          .map((n) => Number(n))
          .filter((n) => Number.isInteger(n) && n >= 1 && n <= 30)
          .slice(0, 30);
      }
      if (typeof p.challengeCurrentDay === 'number' && p.challengeCurrentDay >= 1 && p.challengeCurrentDay <= 30) {
        base.progress.challengeCurrentDay = Math.round(p.challengeCurrentDay);
      }
      if (typeof p.xp === 'number' && p.xp >= 0) base.progress.xp = Math.round(p.xp);
      if (typeof p.streakShields === 'number' && p.streakShields >= 0 && p.streakShields <= 5) base.progress.streakShields = Math.round(p.streakShields);
      if (isPlainObject(p.dailyMissions)) {
        base.progress.dailyMissions = {
          date: String(p.dailyMissions.date || '').slice(0, 20),
          bonusClaimed: Boolean(p.dailyMissions.bonusClaimed)
        };
      }
      if (Array.isArray(p.mockExamHistory)) base.progress.mockExamHistory = p.mockExamHistory.slice(0, 25);
      if (isPlainObject(p.examPlan)) {
        base.progress.examPlan = {
          examName: String(p.examPlan.examName || '').slice(0, 80),
          targetDate: String(p.examPlan.targetDate || '').slice(0, 20),
          chaptersPerDay: Math.max(1, Math.min(8, Number(p.examPlan.chaptersPerDay) || 2))
        };
      }
      if (Array.isArray(p.pinnedGames)) base.progress.pinnedGames = p.pinnedGames.filter((x) => typeof x === 'string').slice(0, 20);
      if (isPlainObject(p.swipeStats)) {
        base.progress.swipeStats = {
          total: Number(p.swipeStats.total) || 0,
          known: Number(p.swipeStats.known) || 0,
          review: Number(p.swipeStats.review) || 0
        };
      }
      if (isPlainObject(p.chapterHighlights)) base.progress.chapterHighlights = p.chapterHighlights;
      if (isPlainObject(p.lastSpot) && typeof p.lastSpot.hash === 'string') {
        base.progress.lastSpot = {
          hash: p.lastSpot.hash.slice(0, 220),
          labelEn: String(p.lastSpot.labelEn || '').slice(0, 120),
          labelHi: String(p.lastSpot.labelHi || '').slice(0, 120),
          updatedAt: Number(p.lastSpot.updatedAt) || Date.now()
        };
      }
      if (isPlainObject(p.wordMastery)) base.progress.wordMastery = p.wordMastery;
    }

    return base;
  }

  let memoryState = null;
  let storageAvailable = true;
  let idbStatus = 'checking';

  function openIdb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        idbStatus = 'unavailable';
        return reject(new Error('IndexedDB unsupported'));
      }
      try {
        const req = window.indexedDB.open('grammarsetu_idb_v1', 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('state')) {
            db.createObjectStore('state');
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => {
          idbStatus = 'unavailable';
          reject(req.error || new Error('IDB open error'));
        };
      } catch (e) {
        idbStatus = 'unavailable';
        reject(e);
      }
    });
  }

  function mirrorSaveToIdb(stateObj) {
    openIdb().then((db) => {
      try {
        const tx = db.transaction('state', 'readwrite');
        tx.objectStore('state').put(stateObj, 'primary');
        tx.oncomplete = () => { idbStatus = 'synced'; db.close(); };
        tx.onerror = () => { db.close(); };
      } catch (e) {
        try { db.close(); } catch (err2) {}
      }
    }).catch(() => {});
  }

  function initIdbMirror() {
    let hasLocal = false;
    try { hasLocal = Boolean(window.localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    return openIdb().then((db) => new Promise((resolve) => {
      try {
        const tx = db.transaction('state', 'readonly');
        const req = tx.objectStore('state').get('primary');
        req.onsuccess = () => {
          idbStatus = 'synced';
          if (!hasLocal && req.result && isPlainObject(req.result)) {
            memoryState = mergeValidState(req.result);
            try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState)); } catch (e) {}
          }
          db.close();
          resolve(true);
        };
        req.onerror = () => { db.close(); resolve(false); };
      } catch (e) {
        try { db.close(); } catch (err2) {}
        resolve(false);
      }
    })).catch(() => false);
  }

  function load() {
    if (memoryState) return memoryState;
    try {
      const rawText = window.localStorage.getItem(STORAGE_KEY);
      if (!rawText) {
        memoryState = defaultState();
        return memoryState;
      }
      const parsed = JSON.parse(rawText);
      memoryState = mergeValidState(parsed);
      return memoryState;
    } catch (err) {
      storageAvailable = false;
      memoryState = defaultState();
      return memoryState;
    }
  }

  function save(nextState) {
    memoryState = mergeValidState(nextState || memoryState);
    mirrorSaveToIdb(memoryState);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
      storageAvailable = true;
      return true;
    } catch (err) {
      // Attempt safe quota recovery by trimming non-essential history before giving up
      try {
        if (memoryState && memoryState.progress) {
          if (Array.isArray(memoryState.progress.errorNotebook) && memoryState.progress.errorNotebook.length > 60) {
            memoryState.progress.errorNotebook = memoryState.progress.errorNotebook.slice(0, 60);
          }
          if (Array.isArray(memoryState.progress.mockExamHistory) && memoryState.progress.mockExamHistory.length > 10) {
            memoryState.progress.mockExamHistory = memoryState.progress.mockExamHistory.slice(0, 10);
          }
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
        storageAvailable = true;
        return true;
      } catch (_) {
        storageAvailable = false;
        return false;
      }
    }
  }

  function exportCompactCode() {
    const cur = load();
    const compact = {
      v: 1,
      s: {
        theme: cur.settings.theme,
        accentColor: cur.settings.accentColor,
        cornerStyle: cur.settings.cornerStyle,
        fontSize: cur.settings.fontSize,
        uiMode: cur.settings.uiMode,
        shadowingGap: cur.settings.shadowingGap,
        speechRepeat: cur.settings.speechRepeat
      },
      p: {
        c: cur.progress.completedChapters,
        cur: cur.progress.currentChapterId,
        q: cur.progress.quizAttempts,
        b: cur.progress.bookmarks,
        n: cur.progress.notes,
        d: cur.progress.studyDays,
        h: cur.progress.highScores,
        cv: cur.progress.customVocab,
        ch: cur.progress.challengeCompletedDays
      }
    };
    const json = JSON.stringify(compact);
    const bytes = encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode('0x' + p1));
    return 'GS1:' + window.btoa(bytes);
  }

  function importCompactCode(codeStr) {
    try {
      const clean = String(codeStr || '').trim();
      if (!clean.startsWith('GS1:')) {
        return { ok: false, error: 'Code must start with GS1: / कोड GS1: से शुरू होना चाहिए।' };
      }
      const b64 = clean.slice(4);
      const bin = window.atob(b64);
      const pct = Array.prototype.map.call(bin, (ch) => '%' + ('00' + ch.charCodeAt(0).toString(16)).slice(-2)).join('');
      const parsed = JSON.parse(decodeURIComponent(pct));
      if (!parsed || parsed.v !== 1 || !isPlainObject(parsed.p)) {
        return { ok: false, error: 'Corrupted progress code. / प्रगति कोड अमान्य है।' };
      }
      const cur = load();
      const merged = mergeValidState({
        version: SCHEMA_VERSION,
        settings: Object.assign({}, cur.settings, parsed.s || {}),
        progress: Object.assign({}, cur.progress, {
          completedChapters: parsed.p.c || cur.progress.completedChapters,
          currentChapterId: parsed.p.cur || cur.progress.currentChapterId,
          quizAttempts: parsed.p.q || cur.progress.quizAttempts,
          bookmarks: parsed.p.b || cur.progress.bookmarks,
          notes: parsed.p.n || cur.progress.notes,
          studyDays: parsed.p.d || cur.progress.studyDays,
          highScores: parsed.p.h || cur.progress.highScores,
          customVocab: parsed.p.cv || cur.progress.customVocab,
          challengeCompletedDays: parsed.p.ch || cur.progress.challengeCompletedDays
        })
      });
      save(merged);
      return { ok: true, state: merged };
    } catch (e) {
      return { ok: false, error: 'Could not decode GS1 code. / कोड डीकोड नहीं हो सका।' };
    }
  }

  function getState() {
    return load();
  }

  function update(mutator) {
    const state = load();
    mutator(state);
    save(state);
    return state;
  }

  function exportJson() {
    return JSON.stringify(load(), null, 2);
  }

  function validateImportPayload(jsonText) {
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      return { ok: false, error: 'Invalid JSON syntax. / अमान्य JSON फ़ाइल।' };
    }
    if (!isPlainObject(parsed)) {
      return { ok: false, error: 'Imported file must be a JSON object. / फ़ाइल एक JSON ऑब्जेक्ट होनी चाहिए।' };
    }
    if (!isPlainObject(parsed.settings) && !isPlainObject(parsed.progress)) {
      return { ok: false, error: 'Missing GrammarSimulator settings or progress fields. / GrammarSimulator डेटा फ़ील्ड नहीं मिले।' };
    }
    if (parsed.version !== undefined && typeof parsed.version !== 'number') {
      return { ok: false, error: 'Invalid version field. / अमान्य संस्करण मान।' };
    }
    return { ok: true, state: mergeValidState(parsed) };
  }

  function importJson(jsonText) {
    const check = validateImportPayload(jsonText);
    if (!check.ok) return check;
    save(check.state);
    return { ok: true, state: check.state };
  }

  function resetSettingsOnly() {
    const cur = load();
    const fresh = defaultState();
    cur.settings = fresh.settings;
    save(cur);
    return cur;
  }

  function clearErrorsAndNotes() {
    const cur = load();
    cur.progress.errorNotebook = [];
    cur.progress.bookmarks = [];
    cur.progress.notes = {};
    cur.progress.noteColors = {};
    save(cur);
    return cur;
  }

  function resetAll() {
    const fresh = defaultState();
    save(fresh);
    return fresh;
  }

  const PROFILES_KEY = 'grammarsimulator_profiles_v1';

  function loadProfileStore() {
    const curState = load();
    try {
      const raw = window.localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length) {
          return parsed;
        }
      }
    } catch (e) {}
    return {
      activeId: 'default',
      profiles: [{
        id: 'default',
        name: (curState.settings && curState.settings.studentName) || 'Primary Learner',
        goal: (curState.settings && curState.settings.learningGoal) || 'all',
        state: curState
      }]
    };
  }

  function saveProfileStore(store) {
    try {
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  function getProfiles() {
    const st = loadProfileStore();
    const cur = load();
    const active = st.profiles.find((p) => p.id === st.activeId);
    if (active) {
      active.state = cur;
      if (cur.settings && cur.settings.studentName) active.name = cur.settings.studentName;
      active.goal = (cur.settings && cur.settings.learningGoal) || active.goal || 'all';
      saveProfileStore(st);
    }
    return st;
  }

  function switchProfile(profileId) {
    const store = getProfiles();
    const target = store.profiles.find((p) => p.id === profileId);
    if (!target) return false;
    store.activeId = profileId;
    saveProfileStore(store);
    const merged = mergeValidState(target.state);
    if (target.name && !merged.settings.studentName) merged.settings.studentName = target.name;
    save(merged);
    return true;
  }

  function createProfile(name, goal) {
    const store = getProfiles();
    const cleanName = String(name || ('Student ' + (store.profiles.length + 1))).trim().slice(0, 40) || 'Learner';
    const fresh = defaultState();
    fresh.settings.studentName = cleanName;
    if (goal) fresh.settings.learningGoal = goal;
    const newId = 'prof-' + Date.now();
    store.profiles.push({ id: newId, name: cleanName, goal: fresh.settings.learningGoal, state: fresh });
    store.activeId = newId;
    saveProfileStore(store);
    save(fresh);
    return newId;
  }

  function deleteProfile(profileId) {
    const store = getProfiles();
    if (store.profiles.length <= 1 || store.activeId === profileId) return false;
    store.profiles = store.profiles.filter((p) => p.id !== profileId);
    saveProfileStore(store);
    return true;
  }

  global.GrammarStorage = {
    getState,
    save,
    update,
    exportJson,
    importJson,
    validateImportPayload,
    exportCompactCode,
    importCompactCode,
    initIdbMirror,
    getIdbStatus: () => idbStatus,
    resetSettingsOnly,
    clearErrorsAndNotes,
    resetAll,
    getProfiles,
    switchProfile,
    createProfile,
    deleteProfile,
    isAvailable: () => storageAvailable
  };
})(window);
