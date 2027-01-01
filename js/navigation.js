/* ==========================================================================
   GrammarSimulator Studio — Responsive Navigation (Navy Desktop Sidebar + Mobile Drawer)
   ========================================================================== */
(function (global) {
  'use strict';

  let lastFocusedEl = null;

  const PILL_CLASSES = ['pill-purple', 'pill-green', 'pill-blue', 'pill-amber', 'pill-red', 'pill-indigo'];
  const FEATURED_SIDEBAR_IDS = [
    'ch-01-how-to-use',
    'ch-02-alphabet',
    'ch-06-what-is-sentence',
    'ch-08-nouns',
    'ch-09-pronouns',
    'ch-10-articles',
    'ch-12-adjectives',
    'ch-14-verbs-intro',
    'ch-16-modals',
    'ch-17-prepositions',
    'ch-24-sv-agreement',
    'ch-26-present-simple',
    'ch-28-past-forms',
    'ch-35-passive-voice',
    'ch-36-reported-speech',
    'ch-50-punctuation'
  ];

  function populateChapterShortcuts() {
    const meta = global.GrammarCurriculum && global.GrammarCurriculum.getCurriculumMeta
      ? global.GrammarCurriculum.getCurriculumMeta()
      : null;
    if (!meta || !meta.chapters) return;

    const featured = FEATURED_SIDEBAR_IDS
      .map((id) => meta.chapters.find((c) => c.id === id))
      .filter(Boolean);

    const desktopList = document.getElementById('sidebar-chapters-nav');
    const mobileGrid = document.getElementById('drawer-chapters-grid');

    if (desktopList) {
      desktopList.innerHTML = '';
      featured.forEach((ch, idx) => {
        const pillCls = PILL_CLASSES[idx % PILL_CLASSES.length];
        const a = document.createElement('a');
        a.href = '#/chapter/' + ch.id;
        a.className = 'sidebar-ch-link';
        a.dataset.chapterId = ch.id;
        a.title = 'Chapter ' + ch.number + ': ' + ch.title.en + ' (' + ch.title.hi + ')';

        const num = document.createElement('span');
        num.className = 'ch-pill-num ' + pillCls;
        num.textContent = String(ch.number);

        const lbl = document.createElement('span');
        lbl.className = 'sidebar-ch-title';
        lbl.textContent = ch.title.en;

        a.appendChild(num);
        a.appendChild(lbl);
        desktopList.appendChild(a);
      });
    }

    if (mobileGrid) {
      mobileGrid.innerHTML = '';
      featured.slice(0, 8).forEach((ch, idx) => {
        const pillCls = PILL_CLASSES[idx % PILL_CLASSES.length];
        const a = document.createElement('a');
        a.href = '#/chapter/' + ch.id;
        a.className = 'drawer-ch-chip';
        a.dataset.chapterId = ch.id;

        const num = document.createElement('span');
        num.className = 'ch-pill-num ' + pillCls;
        num.textContent = String(ch.number);

        const lbl = document.createElement('span');
        lbl.textContent = ch.title.en;

        a.appendChild(num);
        a.appendChild(lbl);
        mobileGrid.appendChild(a);
      });
    }
  }

  let drawerCloseTimer = null;

  function settleDrawer(shouldOpen, immediate) {
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (!drawer || !backdrop) return;
    if (drawerCloseTimer) {
      clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }

    if (shouldOpen) {
      if (drawer.hidden) {
        lastFocusedEl = document.activeElement;
      }
      drawer.hidden = false;
      backdrop.hidden = false;
      drawer.setAttribute('aria-hidden', 'false');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.classList.remove('is-dragging');
      backdrop.classList.remove('is-dragging');
      void drawer.offsetWidth;
      drawer.style.transform = '';
      backdrop.style.opacity = '';
      if (!immediate) {
        const closeBtn = document.getElementById('drawer-close-btn');
        if (closeBtn && typeof closeBtn.focus === 'function') {
          try { closeBtn.focus({ preventScroll: true }); } catch (_) {}
        }
      }
      return;
    }

    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-dragging');
    backdrop.classList.remove('is-dragging');
    void drawer.offsetWidth;
    drawer.style.transform = '';
    backdrop.style.opacity = '';
    drawer.setAttribute('aria-hidden', 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');

    const finishHide = () => {
      drawerCloseTimer = null;
      drawer.hidden = true;
      backdrop.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        try { lastFocusedEl.focus({ preventScroll: true }); } catch (_) {}
      }
    };
    if (immediate) {
      finishHide();
    } else {
      drawerCloseTimer = setTimeout(finishHide, 300);
    }
  }

  function openDrawer() {
    settleDrawer(true, false);
  }

  function closeDrawer(immediate) {
    settleDrawer(false, Boolean(immediate));
  }

  function setActiveRoute(routeName) {
    const hash = window.location.hash || '';
    const isSwipeTab = routeName === 'vocab' && /[?&]tab=swipe(?:&|$)/.test(hash);

    document.querySelectorAll('.ribbon-link, .drawer-link, .mb-nav-item').forEach((link) => {
      const target = link.dataset.route;
      const active = isSwipeTab
        ? (target === 'vocab-swipe' || (target === 'vocab' && !link.classList.contains('mb-nav-item')))
        : (target === routeName);
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    const activeMob = document.querySelector('#mobile-bottom-nav .mb-nav-item.is-active');
    if (activeMob && activeMob.scrollIntoView) {
      try { activeMob.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'auto' }); } catch (e) {}
    }

    const chMatch = hash.match(/#\/chapter\/([^?]+)/);
    const activeChId = chMatch ? decodeURIComponent(chMatch[1]) : '';
    document.querySelectorAll('.sidebar-ch-link, .drawer-ch-chip').forEach((link) => {
      const active = Boolean(activeChId && link.dataset.chapterId === activeChId);
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function init() {
    populateChapterShortcuts();

    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('drawer-backdrop');
    const drawer = document.getElementById('mobile-drawer');
    const themeBtn = document.getElementById('theme-toggle-btn');
    const drawerThemeBtn = document.getElementById('drawer-theme-btn');
    const drawerSearchBtn = document.getElementById('drawer-search-go');
    const drawerSearchInput = document.getElementById('drawer-search-input');
    const topSearchBtn = document.getElementById('top-search-go');
    const topSearchInput = document.getElementById('top-search-input');
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    const displayBtn = document.getElementById('display-prefs-btn');
    const displayPop = document.getElementById('display-prefs-popover');
    const progressBar = document.getElementById('reading-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top-btn');

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => closeDrawer(false));

    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        const collapsed = document.body.classList.toggle('is-sidebar-collapsed');
        collapseBtn.setAttribute('aria-expanded', String(!collapsed));
      });
    }

    // Quick Display Prefs Popover (Theme + Font Size + Font Style + Width + Bilingual Priority)
    function syncDisplayPrefsUI() {
      if (!displayPop || !global.GrammarSettings) return;
      const s = global.GrammarSettings.getSettings();
      const validThemes = ['light', 'sepia', 'dark', 'glass', 'frost', 'bento', 'motorsport', 'oled', 'sage', 'auto-schedule'];
      const activeTheme = validThemes.includes(s.theme)
        ? s.theme
        : (document.documentElement.getAttribute('data-theme') || 'light');
      displayPop.querySelectorAll('[data-dp-theme]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpTheme === activeTheme);
      });
      displayPop.querySelectorAll('[data-dp-accent]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpAccent === (s.accentColor || 'theme'));
      });
      displayPop.querySelectorAll('[data-dp-font]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpFont === (s.fontSize || 'normal'));
      });
      displayPop.querySelectorAll('[data-dp-style]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpStyle === (s.fontStyle || 'sans'));
      });
      displayPop.querySelectorAll('[data-dp-width]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpWidth === (s.readingWidth || 'comfortable'));
      });
      displayPop.querySelectorAll('[data-dp-mode]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.dpMode === (s.uiMode || 'bilingual'));
      });
      const sunBtn = displayPop.querySelector('[data-dp-sunlight]');
      if (sunBtn) sunBtn.classList.toggle('is-active', Boolean(s.sunlightBoost));
    }
    if (displayBtn && displayPop) {
      displayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ecPop = document.getElementById('eyecare-popover');
        const ecBtn = document.getElementById('eyecare-btn');
        if (ecPop && !ecPop.hidden) {
          ecPop.hidden = true;
          if (ecBtn) ecBtn.setAttribute('aria-expanded', 'false');
        }
        const willOpen = displayPop.hidden;
        displayPop.hidden = !willOpen;
        displayBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) syncDisplayPrefsUI();
      });
      displayPop.addEventListener('click', (e) => {
        e.stopPropagation();
        const tBtn = e.target.closest('[data-dp-theme]');
        const aBtn = e.target.closest('[data-dp-accent]');
        const fBtn = e.target.closest('[data-dp-font]');
        const sBtn = e.target.closest('[data-dp-style]');
        const wBtn = e.target.closest('[data-dp-width]');
        const mBtn = e.target.closest('[data-dp-mode]');
        const sunBtn = e.target.closest('[data-dp-sunlight]');
        if (tBtn) {
          global.GrammarSettings.updateSetting('theme', tBtn.dataset.dpTheme);
          syncDisplayPrefsUI();
        } else if (aBtn) {
          global.GrammarSettings.updateSetting('accentColor', aBtn.dataset.dpAccent);
          syncDisplayPrefsUI();
        } else if (fBtn) {
          global.GrammarSettings.updateSetting('fontSize', fBtn.dataset.dpFont);
          syncDisplayPrefsUI();
        } else if (sBtn) {
          global.GrammarSettings.updateSetting('fontStyle', sBtn.dataset.dpStyle);
          syncDisplayPrefsUI();
        } else if (wBtn) {
          global.GrammarSettings.updateSetting('readingWidth', wBtn.dataset.dpWidth);
          syncDisplayPrefsUI();
        } else if (mBtn) {
          global.GrammarSettings.updateSetting('uiMode', mBtn.dataset.dpMode);
          syncDisplayPrefsUI();
        } else if (sunBtn) {
          const curSun = Boolean(global.GrammarSettings.getSettings().sunlightBoost);
          global.GrammarSettings.updateSetting('sunlightBoost', !curSun);
          syncDisplayPrefsUI();
        }
      });
      ['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach((evtName) => {
        displayPop.addEventListener(evtName, (e) => e.stopPropagation(), { passive: true });
      });
      document.addEventListener('click', () => {
        if (!displayPop.hidden) {
          displayPop.hidden = true;
          displayBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Reading Progress Bar + Floating Back-to-Top (rAF throttled, GPU transform scaleX, zero scrollHeight reflow)
    if (progressBar || backToTopBtn) {
      let scrollTicking = false;
      let cachedMaxScroll = 0;
      let lastTopVisible = null;
      const measureScrollRange = () => {
        cachedMaxScroll = Math.max(1, (document.documentElement.scrollHeight || 0) - window.innerHeight);
      };
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(measureScrollRange);
        ro.observe(document.documentElement);
      }
      window.addEventListener('resize', measureScrollRange, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(measureScrollRange, 60));

      const updateScrollChrome = () => {
        scrollTicking = false;
        const top = window.scrollY || document.documentElement.scrollTop || 0;
        if (!cachedMaxScroll) measureScrollRange();
        if (progressBar) {
          const ratio = Math.min(1, Math.max(0, top / cachedMaxScroll));
          progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        }
        if (backToTopBtn) {
          const shouldHide = top < 340;
          if (shouldHide !== lastTopVisible) {
            lastTopVisible = shouldHide;
            backToTopBtn.hidden = shouldHide;
          }
        }
      };
      window.addEventListener('scroll', () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(updateScrollChrome);
        }
      }, { passive: true });
      if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
      updateScrollChrome();
    }

    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target.closest('a.drawer-link, a.drawer-ch-chip')) {
          closeDrawer(false);
        }
      });
    }

    initRibbonAndSidebarGestures();

    // Mobile Bottom Bar Scroll Visual Swipe Cue (#mobile-nav-swipe-hint)
    const mobNav = document.getElementById('mobile-bottom-nav');
    const mobHint = document.getElementById('mobile-nav-swipe-hint');
    if (mobNav && mobHint) {
      const updateMobSwipeHint = () => {
        const atEnd = mobNav.scrollLeft + mobNav.clientWidth >= mobNav.scrollWidth - 8;
        mobHint.classList.toggle('is-at-end', atEnd);
      };
      mobNav.addEventListener('scroll', updateMobSwipeHint, { passive: true });
      mobHint.addEventListener('click', () => {
        mobNav.scrollBy({ left: 180, behavior: 'smooth' });
      });
      window.addEventListener('resize', updateMobSwipeHint, { passive: true });
      window.addEventListener('hashchange', () => setTimeout(updateMobSwipeHint, 120));
      setTimeout(updateMobSwipeHint, 80);
    }

    const liveDrop = document.getElementById('live-search-dropdown');

    function closeLiveSearch() {
      if (liveDrop) {
        liveDrop.hidden = true;
        liveDrop.innerHTML = '';
      }
    }

    const SMART_ACTIONS = [
      { keys: 'dark theme mode night रात्रि थीम', tag: 'Action', title: '🌙 Switch Theme: Dark Mode', sub: 'Apply Dark study theme immediately', run: () => global.GrammarSettings && global.GrammarSettings.updateSetting('theme', 'dark') },
      { keys: 'oled black amoled theme थीम', tag: 'Action', title: '🌑 Switch Theme: OLED Black', sub: 'True black battery-saving theme', run: () => global.GrammarSettings && global.GrammarSettings.updateSetting('theme', 'oled') },
      { keys: 'light theme day सफेद थीम', tag: 'Action', title: '☀️ Switch Theme: Light Mode', sub: 'Clean bright daylight theme', run: () => global.GrammarSettings && global.GrammarSettings.updateSetting('theme', 'light') },
      { keys: 'sepia paper warm book theme', tag: 'Action', title: '📜 Switch Theme: Sepia Paper', sub: 'Warm eye-comfort book paper mode', run: () => global.GrammarSettings && global.GrammarSettings.updateSetting('theme', 'sepia') },
      { keys: 'eyecare eye care sound music play stop audio ध्यान ध्वनि', tag: 'Action', title: '🕯️ Eye-Care: Play / Stop Focus Sound', sub: 'Toggle ambient focus audio instantly', run: () => global.GrammarEyeCare && global.GrammarEyeCare.toggleAmbientSound && global.GrammarEyeCare.toggleAmbientSound() },
      { keys: 'focus timer pomodoro 25 min study टाइमर', tag: 'Action', title: '⏱️ Start 25-Min Focus Timer', sub: 'Launch Pomodoro study timer with bell', run: () => global.GrammarEyeCare && global.GrammarEyeCare.startFocusTimer && global.GrammarEyeCare.startFocusTimer(25) },
      { keys: 'swipe card vocab flashcard स्वाइप', tag: 'Jump', title: '🃏 Open Swipeable Card Deck', sub: 'Swipe verbs, vocab, tenses & NCERT cards', hash: '#/vocab?tab=swipe' },
      { keys: 'tenses 12 kaal काल', tag: 'Jump', title: '🔁 Open All 12 Tenses (7,404+)', sub: 'Explore tenses with audio & filters', hash: '#/tenses' },
      { keys: 'comprehension unseen passage reading mcq गद्यांश', tag: 'Jump', title: '🧠 Open Comprehension & Listening Lab', sub: 'Unseen passages with audio & 5 MCQs', hash: '#/lab?tab=comprehension' },
      { keys: 'phonics trace handwriting canvas a-z alphabet कर्सिव', tag: 'Jump', title: '✍️ Open Phonics & Letter-Trace Board', sub: 'A–Z tracing canvas + 44 phonics sounds', hash: '#/lab?tab=phonics' },
      { keys: 'update share apk version history archive अपडेट', tag: 'Jump', title: '🚀 Open App Update & Share', sub: 'Check OTA updates & older APK archive', hash: '#/update-share' },
      { keys: 'syntax tree diagram np vp svg वाक्य', tag: 'Jump', title: '🌳 Open Syntax Tree Visualizer', sub: 'Color-coded SVG phrase structure diagram', hash: '#/lab?tab=syntax-tree' },
      { keys: 'typing wpm speed test accuracy टाइपिंग', tag: 'Jump', title: '⌨️ Open Typing Speed (WPM) Test', sub: '1/3/5 min grammar & Oxford 3000 typing', hash: '#/lab?tab=typing' },
      { keys: 'podcast walk listen audio 30 day पॉडकास्ट', tag: 'Jump', title: '🎧 Open 30-Day Walk & Listen Podcast', sub: 'Hands-free auto-play EN→HI speaking lessons', hash: '#/lab?tab=podcast' },
      { keys: 'cheat card pocket exam conditionals causative', tag: 'Jump', title: '🃏 Open Pocket Exam Cheat-Cards', sub: 'Conditionals, Causatives, Preposition Traps PNG', hash: '#/lab?tab=cheatcards' },
      { keys: 'idioms phrasal story मुहावरे कहानी', tag: 'Jump', title: '😄 Open Idioms Mini-Stories Reader', sub: 'Funny stories with clickable idioms & quiz', hash: '#/lab?tab=idiom-stories' },
      { keys: 'deck share code gsdeck export import qr शिक्षक', tag: 'Jump', title: '🔗 Open Offline Deck + QR Share', sub: 'Share custom word decks via GSDECK1 & QR SVG', hash: '#/lab?tab=deck-share' },
      { keys: 'voice recorder record audio pronunciation आवाज़ रिकॉर्ड', tag: 'Jump', title: '🎙️ Open Self-Voice Recorder Lab', sub: 'Record & compare your voice vs Model Audio', hash: '#/lab?tab=recorder' },
      { keys: 'exam countdown timetable schedule परीक्षा टाइमटेबल', tag: 'Jump', title: '📅 Open Exam Countdown & Timetable', sub: 'Auto daily study plan & missed-day reschedule', hash: '#/lab?tab=timetable' },
      { keys: 'essay letter notice resume writer निबंध पत्र रिज़्यूमे', tag: 'Jump', title: '✍️ Open Essay / Letter / Resume Builder', sub: 'Guided templates + live Word Count & CEFR', hash: '#/lab?tab=writer' },
      { keys: 'writing layout blueprint structure cv speech article report debate diary message poster invitation पत्र भाषण नोटिस लेख', tag: 'Jump', title: '📐 Open 18 Writing Layouts & Blueprints', sub: 'Box-by-box Letter, CV/Resume, Notice, Speech, Article & more', hash: '#/lab?tab=writing-blueprints' },
      { keys: 'challenge score card league friend png चैलेंज', tag: 'Jump', title: '🏅 Open Friend Challenge Card PNG', sub: 'Export PNG score card & GSCHAL1 compare code', hash: '#/lab?tab=challenge' },
      { keys: 'srs csv export flashcards bookmarks डाउनलोड', tag: 'Action', title: '📤 Export Bookmarks to Flashcard CSV', sub: 'Download saved words, verbs & notes as .csv', run: () => global.GrammarProToolsV28 && global.GrammarProToolsV28.exportBookmarksCsv && global.GrammarProToolsV28.exportBookmarksCsv() },
      { keys: 'keyboard shortcuts help keybindings शॉर्टकट', tag: 'Action', title: '⌨️ Show Keyboard Shortcuts (Shift + ?)', sub: 'Open quick laptop shortcut cheat-sheet', run: () => openShortcutsModal() },
      { keys: 'wordpath quest levels hearts games arcade quiz खेल', tag: 'Jump', title: '🎮 Open All 33 Grammar Games', sub: 'WordPath Quest, Crossword, Word Ladder & more', hash: '#/games' }
    ];

    function collectInstantHits(rawQ) {
      const q = String(rawQ || '').trim().toLowerCase();
      if (!q) {
        return SMART_ACTIONS.slice(0, 6);
      }
      if (q.length < 2) return [];
      const hits = [];

      // 0. Smart Quick Actions (up to 3)
      for (let i = 0; i < SMART_ACTIONS.length && hits.length < 3; i++) {
        const act = SMART_ACTIONS[i];
        if ((act.keys + ' ' + act.title + ' ' + act.sub).toLowerCase().includes(q)) {
          hits.push(act);
        }
      }

      const D = global.GrammarData || {};
      if (typeof D.ensureFullVocabVault === 'function') D.ensureFullVocabVault();
      const U = global.GrammarUtils;

      // 1. Chapters (up to 3)
      const chapters = (D.chapters && Array.isArray(D.chapters))
        ? D.chapters
        : ((D.curriculum && Array.isArray(D.curriculum.chapters)) ? D.curriculum.chapters : []);
      for (let i = 0; i < chapters.length && hits.length < 3; i++) {
        const ch = chapters[i];
        const hay = ('ch ' + ch.number + ' ' + ch.title.en + ' ' + ch.title.hi + ' ' + (ch.topics || []).join(' ')).toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            tag: 'Ch ' + ch.number,
            title: ch.title.en,
            sub: ch.title.hi,
            hash: '#/chapter/' + ch.id
          });
        }
      }

      // 2. Smart Bilingual Vocab Vault (Exact + Roman Hindi + Fuzzy Spelling)
      const V = D.vocabVault || {};
      if (U && typeof U.smartDictionaryLookup === 'function') {
        const smart = U.smartDictionaryLookup(rawQ.trim(), 3);
        (smart.matches || []).forEach((m) => {
          hits.push({
            tag: m.kind && m.kind.includes('roman') ? 'HI→EN' : (m.forms ? 'Verb' : 'Vocab'),
            title: m.word + (m.forms ? ' (' + m.forms + ')' : ''),
            sub: (m.hi || '') + (m.roman ? ' · ' + m.roman : ''),
            hash: '#/vocab?tab=' + (m.cat === 'Verb Forms' ? 'verbs' : 'words') + '&q=' + encodeURIComponent(m.word)
          });
        });
      } else {
        let vCount = 0;
        const words = Array.isArray(V.words) ? V.words : [];
        for (let i = 0; i < words.length && vCount < 2; i++) {
          const w = words[i];
          const wTxt = w.word || w.en || '';
          const wHi = w.meaningHi || w.hi || '';
          if ((wTxt + ' ' + wHi + ' ' + (w.category || '')).toLowerCase().includes(q)) {
            hits.push({
              tag: 'Vocab',
              title: wTxt,
              sub: wHi + (w.category ? ' · ' + w.category : ''),
              hash: '#/vocab?tab=words&q=' + encodeURIComponent(wTxt)
            });
            vCount++;
          }
        }
        const verbs = Array.isArray(V.verbs) ? V.verbs : [];
        for (let i = 0; i < verbs.length && vCount < 2; i++) {
          const v = verbs[i];
          const vHi = v.meaningHi || v.hi || '';
          if ((v.v1 + ' ' + v.v2 + ' ' + v.v3 + ' ' + vHi).toLowerCase().includes(q)) {
            hits.push({
              tag: 'Verb',
              title: v.v1 + ' / ' + v.v2 + ' / ' + v.v3,
              sub: vHi,
              hash: '#/vocab?tab=verbs&q=' + encodeURIComponent(v.v1)
            });
            vCount++;
          }
        }
      }

      // 3. Tenses (up to 2)
      const tList = (D.tensesBank && Array.isArray(D.tensesBank.sentences)) ? D.tensesBank.sentences : [];
      let tCount = 0;
      for (let i = 0; i < tList.length && tCount < 2; i++) {
        const s = tList[i];
        if ((s.en + ' ' + (s.hi || '') + ' ' + (s.tenseName || '') + ' ' + (s.category || '')).toLowerCase().includes(q)) {
          hits.push({
            tag: (s.time || 'Tense'),
            title: s.en,
            sub: (s.hi || '') + ' (' + (s.tenseName || '') + ')',
            hash: '#/search?q=' + encodeURIComponent(rawQ.trim())
          });
          tCount++;
        }
      }

      // 4. GK Q&A (up to 2)
      const gkList = (D.gk && Array.isArray(D.gk.questions)) ? D.gk.questions : [];
      let gCount = 0;
      for (let i = 0; i < gkList.length && gCount < 2; i++) {
        const gq = gkList[i];
        const qEn = (gq.question && gq.question.en) || gq.q || '';
        const qHi = (gq.question && gq.question.hi) || gq.qHi || '';
        const ans = (Array.isArray(gq.options) && typeof gq.answer === 'number') ? (gq.options[gq.answer] || '') : (gq.a || '');
        const cat = gq.category || gq.cat || 'GK';
        if ((qEn + ' ' + qHi + ' ' + ans + ' ' + cat).toLowerCase().includes(q)) {
          hits.push({
            tag: 'GK',
            title: qEn,
            sub: ans + (qHi ? ' · ' + qHi : ''),
            hash: '#/search?q=' + encodeURIComponent(rawQ.trim())
          });
          gCount++;
        }
      }

      if (!U) return [];
      return hits.slice(0, 8);
    }

    function renderLiveDropdown() {
      const U = global.GrammarUtils;
      if (!liveDrop || !topSearchInput || !U) return;
      const raw = topSearchInput.value || '';
      if (raw.trim().length === 1) {
        closeLiveSearch();
        return;
      }
      const hits = collectInstantHits(raw);
      liveDrop.innerHTML = '';
      if (!hits.length) {
        liveDrop.appendChild(U.el('div', {
          class: 'live-search-footer',
          text: 'No instant matches — press Enter to search everything'
        }));
        liveDrop.hidden = false;
        return;
      }
      if (!raw.trim()) {
        liveDrop.appendChild(U.el('div', {
          class: 'live-search-footer',
          style: 'font-size:0.72rem; font-weight:800; color:var(--primary); cursor:default;',
          text: '⚡ Quick Actions & Instant Launch (Ctrl+K)'
        }));
      }
      hits.forEach((h) => {
        const item = U.el('button', { type: 'button', class: 'live-search-item', role: 'option' }, [
          U.el('div', { class: 'live-search-main' }, [
            U.el('span', { class: 'live-search-title', text: h.title }),
            U.el('span', { class: 'live-search-sub', text: h.sub })
          ]),
          U.el('span', { class: 'live-search-tag', text: h.tag })
        ]);
        item.addEventListener('mousedown', (ev) => {
          ev.preventDefault();
          closeLiveSearch();
          if (typeof h.run === 'function') {
            h.run();
          } else if (h.hash) {
            global.location.hash = h.hash;
          }
        });
        liveDrop.appendChild(item);
      });
      if (raw.trim().length >= 2) {
        const footer = U.el('button', {
          type: 'button',
          class: 'live-search-item live-search-footer',
          text: 'See all full search results for "' + raw.trim() + '" →'
        });
        footer.addEventListener('mousedown', (ev) => {
          ev.preventDefault();
          closeLiveSearch();
          runSearch(topSearchInput, false);
        });
        liveDrop.appendChild(footer);
      }
      liveDrop.hidden = false;
    }

    function openShortcutsModal() {
      const U = global.GrammarUtils;
      if (!U || typeof U.showModal !== 'function') return;
      const body = U.el('div', { style: 'display:flex; flex-direction:column; gap:8px;' });
      const rows = [
        ['Ctrl + K  or  /', 'Open Smart Command Palette & Instant Search'],
        ['Shift + ?', 'Open this Keyboard Shortcuts Cheat-Sheet'],
        ['Esc', 'Close active modal, popover, or mobile drawer'],
        ['N / P', 'Next / Previous Chapter (while reading a chapter)'],
        ['S', 'Speak current lesson rule / example audio'],
        ['B', 'Toggle Bookmark on current chapter']
      ];
      rows.forEach(([key, desc]) => {
        body.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 10px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle);' }, [
          U.el('kbd', { style: 'padding:3px 8px; border-radius:6px; background:var(--bg-surface); border:1px solid var(--border-strong); font-family:var(--font-mono, monospace); font-weight:800; font-size:0.8rem;', text: key }),
          U.el('span', { style: 'font-size:0.84rem; color:var(--text-secondary); text-align:right;', text: desc })
        ]));
      });
      U.showModal({ en: 'Keyboard Shortcuts', hi: 'कीबोर्ड शॉर्टकट्स' }, body);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === '?' && e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        const isEditable = tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          openShortcutsModal();
          return;
        }
      }
      if (e.key === 'Escape') {
        if (drawer && !drawer.hidden) closeDrawer(true);
        if (displayPop && !displayPop.hidden) {
          displayPop.hidden = true;
          if (displayBtn) displayBtn.setAttribute('aria-expanded', 'false');
        }
        closeLiveSearch();
      }
      // "/" or Ctrl+K / Cmd+K Global Search Shortcut
      const isCtrlK = (e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K');
      const isSlash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey;
      if ((isCtrlK || isSlash) && topSearchInput) {
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        const isEditable = tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable);
        if (isCtrlK || !isEditable) {
          e.preventDefault();
          topSearchInput.focus();
          if (typeof topSearchInput.select === 'function') topSearchInput.select();
          renderLiveDropdown();
        }
      }
    });

    if (themeBtn) themeBtn.addEventListener('click', () => global.GrammarSettings.toggleTheme());
    if (drawerThemeBtn) drawerThemeBtn.addEventListener('click', () => global.GrammarSettings.toggleTheme());

    const runSearch = (inputEl, fromDrawer) => {
      const q = (inputEl && inputEl.value.trim()) || '';
      if (fromDrawer) closeDrawer();
      closeLiveSearch();
      window.location.hash = '#/search' + (q ? '?q=' + encodeURIComponent(q) : '');
    };

    if (drawerSearchBtn) drawerSearchBtn.addEventListener('click', () => runSearch(drawerSearchInput, true));
    if (drawerSearchInput) {
      drawerSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runSearch(drawerSearchInput, true);
      });
    }

    if (topSearchBtn) topSearchBtn.addEventListener('click', () => runSearch(topSearchInput, false));
    if (topSearchInput) {
      const debouncedDrop = (global.GrammarUtils && global.GrammarUtils.debounce)
        ? global.GrammarUtils.debounce(renderLiveDropdown, 130)
        : renderLiveDropdown;
      topSearchInput.addEventListener('input', debouncedDrop);
      topSearchInput.addEventListener('focus', () => {
        renderLiveDropdown();
      });
      document.addEventListener('click', (e) => {
        if (liveDrop && !liveDrop.hidden && !e.target.closest('.header-search-wrap')) {
          closeLiveSearch();
        }
      });
      topSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' && liveDrop && !liveDrop.hidden) {
          const items = Array.from(liveDrop.querySelectorAll('.live-search-item'));
          if (items.length) {
            e.preventDefault();
            const idx = items.findIndex((el) => el.classList.contains('is-focused'));
            items.forEach((el) => el.classList.remove('is-focused'));
            items[(idx + 1) % items.length].classList.add('is-focused');
          }
          return;
        }
        if (e.key === 'ArrowUp' && liveDrop && !liveDrop.hidden) {
          const items = Array.from(liveDrop.querySelectorAll('.live-search-item'));
          if (items.length) {
            e.preventDefault();
            const idx = items.findIndex((el) => el.classList.contains('is-focused'));
            items.forEach((el) => el.classList.remove('is-focused'));
            items[(idx <= 0 ? items.length - 1 : idx - 1)].classList.add('is-focused');
          }
          return;
        }
        if (e.key === 'Enter') {
          const focused = liveDrop && !liveDrop.hidden ? liveDrop.querySelector('.live-search-item.is-focused') : null;
          if (focused) {
            e.preventDefault();
            focused.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
            return;
          }
          runSearch(topSearchInput, false);
        }
      });
    }

    initZoomController();

    const quickLookupBtn = document.getElementById('quick-lookup-btn');
    if (quickLookupBtn && !quickLookupBtn.dataset.bound) {
      quickLookupBtn.dataset.bound = '1';
      quickLookupBtn.addEventListener('click', () => {
        if (global.GrammarUtils && typeof global.GrammarUtils.openWordWebModal === 'function') {
          global.GrammarUtils.openWordWebModal('');
        }
      });
    }
  }

  function getGestureFlags() {
    const s = (global.GrammarSettings && global.GrammarSettings.getSettings) ? global.GrammarSettings.getSettings() : {};
    return {
      topBar: s.gestureTopBarSwipe !== false,
      bottomBar: s.gestureBottomBarSwipe !== false,
      sidebar: s.gestureSidebarSwipe !== false,
      autoScroll: Boolean(s.gestureAutoHideOnScroll)
    };
  }

  let manualHideTop = false;
  let manualHideBottom = false;

  function anyHeaderOverlayOpen() {
    const ecPop = document.getElementById('eyecare-popover');
    const dpPop = document.getElementById('display-prefs-popover');
    const srPop = document.getElementById('live-search-dropdown');
    const modal = document.getElementById('modal-root');
    return Boolean(
      (ecPop && !ecPop.hidden) ||
      (dpPop && !dpPop.hidden) ||
      (srPop && !srPop.hidden) ||
      (modal && !modal.hidden)
    );
  }

  function isOverlayOrControlTarget(target) {
    if (!target || !target.closest) return false;
    return Boolean(target.closest('.eyecare-popover, .display-prefs-popover, .live-search-dropdown, .modal-card, .modal-root, input, textarea, select, [role="slider"]'));
  }

  function closeOpenHeaderPopovers() {
    const ecPop = document.getElementById('eyecare-popover');
    const ecBtn = document.getElementById('eyecare-btn');
    if (ecPop && !ecPop.hidden) {
      ecPop.hidden = true;
      if (ecBtn) ecBtn.setAttribute('aria-expanded', 'false');
    }
    const dpPop = document.getElementById('display-prefs-popover');
    const dpBtn = document.getElementById('display-prefs-btn');
    if (dpPop && !dpPop.hidden) {
      dpPop.hidden = true;
      if (dpBtn) dpBtn.setAttribute('aria-expanded', 'false');
    }
    const srPop = document.getElementById('live-search-dropdown');
    if (srPop && !srPop.hidden) {
      srPop.hidden = true;
    }
  }

  function syncRestorePills() {
    const hideTop = document.body.classList.contains('is-top-ribbon-hidden');
    const hideBottom = document.body.classList.contains('is-bottom-ribbon-hidden');
    const topBtn = document.getElementById('ribbon-restore-top');
    const botBtn = document.getElementById('ribbon-restore-bottom');
    if (topBtn) topBtn.hidden = !hideTop;
    if (botBtn) {
      const isMob = window.innerWidth < 1024;
      botBtn.hidden = !(hideBottom && isMob);
    }
  }

  function setRibbonsHidden(hideTop, hideBottom) {
    const headerEl = document.getElementById('app-header');
    const mobNav = document.getElementById('mobile-bottom-nav');
    if (headerEl && headerEl.offsetHeight > 0 && !document.body.classList.contains('is-top-ribbon-hidden')) {
      document.documentElement.style.setProperty('--gs-header-h', headerEl.offsetHeight + 'px');
    }
    if (hideTop) closeOpenHeaderPopovers();
    if (mobNav) {
      mobNav.classList.remove('is-dragging');
      mobNav.style.transform = '';
    }
    document.body.classList.toggle('is-top-ribbon-hidden', Boolean(hideTop));
    document.body.classList.toggle('is-bottom-ribbon-hidden', Boolean(hideBottom));
    if (!hideTop) manualHideTop = false;
    if (!hideBottom) manualHideBottom = false;
    syncRestorePills();
  }

  function initRibbonAndSidebarGestures() {
    const headerEl = document.getElementById('app-header');
    const mobNav = document.getElementById('mobile-bottom-nav');
    const mobHint = document.getElementById('mobile-nav-swipe-hint');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const topRestore = document.getElementById('ribbon-restore-top');
    const botRestore = document.getElementById('ribbon-restore-bottom');
    const collapseBtn = document.getElementById('sidebar-collapse-btn');

    if (topRestore && !topRestore.dataset.bound) {
      topRestore.dataset.bound = '1';
      topRestore.addEventListener('click', () => {
        manualHideTop = false;
        setRibbonsHidden(false, document.body.classList.contains('is-bottom-ribbon-hidden'));
      });
    }
    if (botRestore && !botRestore.dataset.bound) {
      botRestore.dataset.bound = '1';
      botRestore.addEventListener('click', () => {
        manualHideBottom = false;
        setRibbonsHidden(document.body.classList.contains('is-top-ribbon-hidden'), false);
      });
    }
    if (!document.body.dataset.restoreResizeBound) {
      document.body.dataset.restoreResizeBound = '1';
      window.addEventListener('resize', syncRestorePills, { passive: true });
    }

    // 1) Optional Scroll Auto-Hide (OFF by default; NEVER re-opens manually closed ribbons on normal scroll)
    let lastScrollY = window.scrollY || 0;
    let scrollAccum = 0;
    let scrollDir = 0;
    window.addEventListener('scroll', () => {
      const flags = getGestureFlags();
      if (!flags.autoScroll) return;
      const curY = window.scrollY || document.documentElement.scrollTop || 0;
      const dy = curY - lastScrollY;
      lastScrollY = curY;
      const activeEl = document.activeElement;
      const headerBusy = (activeEl && activeEl.closest && activeEl.closest('.app-header input, .app-header select')) ||
        anyHeaderOverlayOpen();
      if (headerBusy) return;

      if (curY <= 16) {
        scrollAccum = 0;
        setRibbonsHidden(manualHideTop, manualHideBottom);
        return;
      }
      const dir = dy > 0 ? 1 : (dy < 0 ? -1 : 0);
      if (dir !== scrollDir) {
        scrollDir = dir;
        scrollAccum = 0;
      }
      scrollAccum += dy;
      if (scrollAccum > 36 && curY > 90) {
        scrollAccum = 0;
        setRibbonsHidden(flags.topBar || manualHideTop, flags.bottomBar || manualHideBottom);
      } else if (scrollAccum < -28) {
        scrollAccum = 0;
        setRibbonsHidden(manualHideTop, manualHideBottom);
      }
    }, { passive: true });

    // 2) Direct Up/Down Touch Swipe on Upper Header Bar (NEVER on open Eye-Care/Aa/Search popovers!)
    if (headerEl && !headerEl.dataset.swipeBound) {
      headerEl.dataset.swipeBound = '1';
      let hTracking = false, hx = 0, hy = 0, ht = 0;
      const resetHeaderTrack = () => { hTracking = false; };
      headerEl.addEventListener('touchstart', (e) => {
        hTracking = false;
        if (e.touches.length !== 1) return;
        const flags = getGestureFlags();
        if (!flags.topBar) return;
        if (anyHeaderOverlayOpen() || isOverlayOrControlTarget(e.target)) return;
        hx = e.touches[0].clientX;
        hy = e.touches[0].clientY;
        ht = Date.now();
        hTracking = true;
      }, { passive: true });
      headerEl.addEventListener('touchmove', (e) => {
        if (!hTracking) return;
        if (e.touches.length !== 1 || anyHeaderOverlayOpen()) {
          hTracking = false;
        }
      }, { passive: true });
      headerEl.addEventListener('touchcancel', resetHeaderTrack, { passive: true });
      headerEl.addEventListener('touchend', (e) => {
        if (!hTracking) return;
        hTracking = false;
        if (e.changedTouches.length !== 1) return;
        const flags = getGestureFlags();
        if (!flags.topBar || anyHeaderOverlayOpen() || isOverlayOrControlTarget(e.target)) return;
        const dt = Date.now() - ht;
        const dx = e.changedTouches[0].clientX - hx;
        const dy = e.changedTouches[0].clientY - hy;
        if (dt < 700 && dy < -20 && Math.abs(dy) > Math.abs(dx) * 1.2) {
          manualHideTop = true;
          setRibbonsHidden(true, document.body.classList.contains('is-bottom-ribbon-hidden'));
        }
      }, { passive: true });
    }

    // 3) Smooth Bottom Bar Swipe Down (live drag + touchcancel commit so Android bottom bezel never swallows it)
    const bindBottomSwipe = (el) => {
      if (!el || el.dataset.swipeBound) return;
      el.dataset.swipeBound = '1';
      let bTracking = false, bx = 0, by = 0, bt = 0, bDir = '', bLastDy = 0, bLastDx = 0;

      const cancelBottomDrag = () => {
        bTracking = false;
        bDir = '';
        if (mobNav) {
          mobNav.classList.remove('is-dragging');
          mobNav.style.transform = '';
        }
      };

      el.addEventListener('touchstart', (e) => {
        bTracking = false;
        bDir = '';
        bLastDy = 0;
        bLastDx = 0;
        if (e.touches.length !== 1) return;
        const flags = getGestureFlags();
        if (!flags.bottomBar || anyHeaderOverlayOpen()) return;
        if (document.body.classList.contains('is-bottom-ribbon-hidden')) return;
        bx = e.touches[0].clientX;
        by = e.touches[0].clientY;
        bt = Date.now();
        bTracking = true;
      }, { passive: true });

      el.addEventListener('touchmove', (e) => {
        if (!bTracking || e.touches.length !== 1) {
          cancelBottomDrag();
          return;
        }
        const t = e.touches[0];
        const dx = t.clientX - bx;
        const dy = t.clientY - by;
        bLastDx = dx;
        bLastDy = dy;

        if (!bDir) {
          if (Math.hypot(dx, dy) < 7) return;
          if (Math.abs(dx) >= Math.abs(dy) * 0.9 || dy < 0) {
            cancelBottomDrag();
            return;
          }
          bDir = 'vert';
          if (mobNav) mobNav.classList.add('is-dragging');
        }

        if (bDir === 'vert' && mobNav) {
          const clampY = Math.max(0, Math.min(64, dy));
          mobNav.style.transform = 'translate3d(0,' + clampY.toFixed(1) + 'px,0)';
          if (dy >= 24 && Math.abs(dy) > Math.abs(dx) * 1.15) {
            bTracking = false;
            bDir = '';
            manualHideBottom = true;
            setRibbonsHidden(document.body.classList.contains('is-top-ribbon-hidden'), true);
          }
        }
      }, { passive: true });

      const finishBottomDrag = () => {
        if (!bTracking) { cancelBottomDrag(); return; }
        const wasVert = bDir === 'vert';
        const dt = Date.now() - bt;
        const dy = bLastDy;
        const dx = bLastDx;
        cancelBottomDrag();
        if (wasVert && dt < 750 && dy >= 14 && Math.abs(dy) > Math.abs(dx) * 1.15) {
          manualHideBottom = true;
          setRibbonsHidden(document.body.classList.contains('is-top-ribbon-hidden'), true);
        }
      };

      el.addEventListener('touchend', finishBottomDrag, { passive: true });
      el.addEventListener('touchcancel', finishBottomDrag, { passive: true });
    };
    bindBottomSwipe(mobNav);
    bindBottomSwipe(mobHint);

    // 4) Interactive Finger-Following Left/Right Swipe for Sidebar/Drawer + Very-Top/Very-Bottom Edge Reveal for Ribbons
    const SWIPE_IGNORE_SEL = '.app-header, .eyecare-popover, .display-prefs-popover, .live-search-dropdown, .ribbon-restore-pill, .zoom-reset-pill, .tinder-card, .tinder-stage, .swipe-deck, .hero-carousel-track, .quote-carousel-track, .prog-chart-track, .mobile-bottom-nav, .mobile-nav-swipe-hint, .table-wrap, input, textarea, select, [contenteditable="true"], svg.grammar-sim-svg, canvas, .modal-card, .quick-chips-bar, .tabs, .az-strip, .setting-switch-group, .cal-90-grid';
    function hasHorizScroller(node) {
      let cur = node;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (cur.scrollWidth > cur.clientWidth + 6) {
          const ov = window.getComputedStyle(cur).overflowX;
          if (ov === 'auto' || ov === 'scroll') return true;
        }
        cur = cur.parentElement;
      }
      return false;
    }
    if (!document.body.dataset.globalSwipeBound) {
      document.body.dataset.globalSwipeBound = '1';
      let mode = ''; // 'open-drawer' | 'open-drawer-soft' | 'close-drawer' | 'edge-top' | 'edge-bottom' | 'desktop-sidebar'
      let sx = 0, sy = 0, st = 0, lastDx = 0, lastDy = 0, drawerW = 300;
      let locked = false;

      document.addEventListener('touchstart', (e) => {
        mode = '';
        locked = false;
        lastDx = 0;
        lastDy = 0;
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        sx = t.clientX;
        sy = t.clientY;
        st = Date.now();

        if (anyHeaderOverlayOpen()) return;
        if (e.target && e.target.closest && e.target.closest('.eyecare-popover, .display-prefs-popover, .live-search-dropdown, .modal-root')) return;

        const flags = getGestureFlags();
        const isMob = window.innerWidth < 1024;
        const drawerOpen = drawer && !drawer.hidden;
        const topHidden = document.body.classList.contains('is-top-ribbon-hidden');
        const botHidden = document.body.classList.contains('is-bottom-ribbon-hidden');

        // Drawer already open: swipe left to close smoothly (protect search input inside drawer)
        if (isMob && drawerOpen && (e.target.closest('#mobile-drawer') || e.target === backdrop)) {
          if (flags.sidebar && !e.target.closest('input, textarea, select')) {
            mode = 'close-drawer';
            drawerW = drawer.offsetWidth || 300;
          }
          return;
        }

        // Priority: Very-top edge or restore pill swipe DOWN restores hidden Top Bar; very-bottom edge or restore pill swipe UP restores hidden Bottom Bar
        if (flags.topBar && topHidden && ((e.target.closest && e.target.closest('#ribbon-restore-top')) || sy <= 48)) {
          mode = 'edge-top';
          return;
        }
        if (isMob && flags.bottomBar && botHidden && ((e.target.closest && e.target.closest('#ribbon-restore-bottom')) || sy >= window.innerHeight - 48)) {
          mode = 'edge-bottom';
          return;
        }

        if (!flags.sidebar) return;
        if (e.target && e.target.closest && e.target.closest(SWIPE_IGNORE_SEL)) return;

        if (isMob && !drawerOpen && sx <= 38) {
          mode = 'open-drawer';
          drawerW = Math.min(340, window.innerWidth * 0.9);
          return;
        }
        if (hasHorizScroller(e.target)) return;
        if (!isMob) {
          mode = 'desktop-sidebar';
          return;
        }
        if (isMob && !drawerOpen) {
          mode = 'open-drawer-soft';
          drawerW = Math.min(340, window.innerWidth * 0.9);
        }
      }, { passive: true });

      document.addEventListener('touchmove', (e) => {
        if (!mode || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        lastDx = dx;
        lastDy = dy;

        if (!locked) {
          const dist = Math.hypot(dx, dy);
          if (dist < 12) return;
          if (mode === 'edge-top') {
            if (dy < -6 || Math.abs(dy) < Math.abs(dx) * 1.15) { mode = ''; return; }
            locked = true;
          } else if (mode === 'edge-bottom') {
            if (dy > 6 || Math.abs(dy) < Math.abs(dx) * 1.15) { mode = ''; return; }
            locked = true;
          } else {
            const minHorizRatio = mode === 'open-drawer-soft' ? 2.1 : (mode === 'desktop-sidebar' ? 1.8 : 1.35);
            if (Math.abs(dx) < Math.abs(dy) * minHorizRatio) { mode = ''; return; }
            if (mode === 'open-drawer-soft' && dx < 22) {
              if (dx < -6) mode = '';
              return;
            }
            if (mode === 'open-drawer' && dx < 8) {
              if (dx < -6) mode = '';
              return;
            }
            if (mode === 'close-drawer' && dx > -10) {
              if (dx > 8) mode = '';
              return;
            }
            locked = true;
            if ((mode === 'open-drawer' || mode === 'open-drawer-soft') && drawer && backdrop) {
              if (drawerCloseTimer) {
                clearTimeout(drawerCloseTimer);
                drawerCloseTimer = null;
              }
              drawer.classList.remove('is-open');
              backdrop.classList.remove('is-open');
              drawer.hidden = false;
              backdrop.hidden = false;
              drawer.classList.add('is-dragging');
              backdrop.classList.add('is-dragging');
            } else if (mode === 'close-drawer' && drawer && backdrop) {
              drawer.classList.add('is-dragging');
              backdrop.classList.add('is-dragging');
            }
          }
        }

        if ((mode === 'open-drawer' || mode === 'open-drawer-soft') && drawer && backdrop) {
          const prog = Math.max(0, Math.min(1, dx / drawerW));
          drawer.style.transform = 'translate3d(' + ((prog - 1) * 100).toFixed(2) + '%, 0, 0)';
          backdrop.style.opacity = prog.toFixed(2);
        } else if (mode === 'close-drawer' && drawer && backdrop) {
          const prog = Math.max(0, Math.min(1, 1 + dx / drawerW));
          drawer.style.transform = 'translate3d(' + ((prog - 1) * 100).toFixed(2) + '%, 0, 0)';
          backdrop.style.opacity = prog.toFixed(2);
        }
      }, { passive: true });

      const finishGlobalSwipe = (isCancel) => {
        if (!mode) return;
        const m = mode;
        const wasLocked = locked;
        const dx = lastDx;
        const dy = lastDy;
        const dt = Math.max(1, Date.now() - st);
        mode = '';
        locked = false;
        if (!wasLocked) return;
        const fast = dt < 280;

        if (m === 'open-drawer' || m === 'open-drawer-soft') {
          const shouldOpen = !isCancel && (dx > drawerW * 0.26 || (fast && dx > 48));
          settleDrawer(shouldOpen, false);
        } else if (m === 'close-drawer') {
          const shouldClose = !isCancel && (dx < -drawerW * 0.22 || (fast && dx < -42));
          settleDrawer(!shouldClose, false);
        } else if (m === 'edge-top' && !isCancel && dy > 18) {
          manualHideTop = false;
          setRibbonsHidden(false, document.body.classList.contains('is-bottom-ribbon-hidden'));
        } else if (m === 'edge-bottom' && !isCancel && dy < -18) {
          manualHideBottom = false;
          setRibbonsHidden(document.body.classList.contains('is-top-ribbon-hidden'), false);
        } else if (m === 'desktop-sidebar' && !isCancel) {
          const collapsed = document.body.classList.contains('is-sidebar-collapsed');
          if (!collapsed && dx < -65) {
            document.body.classList.add('is-sidebar-collapsed');
            if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'false');
          } else if (collapsed && dx > 65) {
            document.body.classList.remove('is-sidebar-collapsed');
            if (collapseBtn) collapseBtn.setAttribute('aria-expanded', 'true');
          }
        }
      };

      document.addEventListener('touchend', () => finishGlobalSwipe(false), { passive: true });
      document.addEventListener('touchcancel', () => finishGlobalSwipe(true), { passive: true });
    }
  }

  let currentZoomLevel = 1;

  function applyContentZoom(scale) {
    const viewEl = document.getElementById('view-container');
    const resetPill = document.getElementById('zoom-reset-pill');
    const clamped = Math.max(1, Math.min(2.5, Math.round(scale * 100) / 100));
    currentZoomLevel = clamped;
    if (viewEl) {
      viewEl.style.zoom = clamped === 1 ? '' : String(clamped);
    }
    if (resetPill) {
      resetPill.hidden = clamped <= 1.02;
      if (!resetPill.hidden) {
        resetPill.textContent = '🔍 ' + Math.round(clamped * 100) + '% · Reset Zoom';
      }
    }
  }

  function resetZoom() {
    applyContentZoom(1);
  }

  function isZoomEnabled() {
    if (!global.GrammarSettings || !global.GrammarSettings.getSettings) return true;
    return global.GrammarSettings.getSettings().pinchDoubleTapZoom !== false;
  }

  function getDoubleTapScale() {
    if (!global.GrammarSettings || !global.GrammarSettings.getSettings) return 1.65;
    return Number(global.GrammarSettings.getSettings().doubleTapZoomScale) || 1.65;
  }

  function initZoomController() {
    const mainEl = document.getElementById('main-content');
    const resetPill = document.getElementById('zoom-reset-pill');
    if (resetPill && !resetPill.dataset.bound) {
      resetPill.dataset.bound = '1';
      resetPill.addEventListener('click', resetZoom);
    }

    // Smart Android Hardware Back Handler
    global.__handleAndroidBack = function () {
      const modal = document.getElementById('modal-root');
      if (modal && !modal.hidden) {
        if (global.GrammarUtils && typeof global.GrammarUtils.closeModal === 'function') {
          global.GrammarUtils.closeModal();
        } else {
          modal.hidden = true;
        }
        return 'HANDLED';
      }
      const drawer = document.getElementById('mobile-drawer');
      if (drawer && !drawer.hidden) {
        closeDrawer(true);
        return 'HANDLED';
      }
      const ecPop = document.getElementById('eyecare-popover');
      if (ecPop && !ecPop.hidden) {
        ecPop.hidden = true;
        return 'HANDLED';
      }
      const dpPop = document.getElementById('display-prefs-popover');
      if (dpPop && !dpPop.hidden) {
        dpPop.hidden = true;
        return 'HANDLED';
      }
      if (currentZoomLevel > 1.05) {
        resetZoom();
        return 'HANDLED';
      }
      const h = (window.location.hash || '').replace(/^#\/?/, '');
      if (h && h !== 'home' && !h.startsWith('home?')) {
        if (window.history && window.history.length > 1) {
          window.history.back();
        } else {
          window.location.hash = '#/home';
        }
        return 'HANDLED';
      }
      return 'EXIT_OK';
    };
    if (!mainEl || mainEl.dataset.zoomBound) return;
    mainEl.dataset.zoomBound = '1';

    const IGNORE_SEL = 'button, a, input, select, textarea, label, summary, [role="button"], .flashcard-card, .tinder-card, .no-zoom';

    let lastTapTime = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    let tapValid = false;
    let tapStartX = 0;
    let tapStartY = 0;
    let tapStartT = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;

    function toggleDoubleTapZoom() {
      if (!isZoomEnabled() || anyHeaderOverlayOpen()) return;
      const targetScale = currentZoomLevel > 1.05 ? 1 : getDoubleTapScale();
      applyContentZoom(targetScale);
    }

    mainEl.addEventListener('dblclick', (e) => {
      if (!isZoomEnabled() || anyHeaderOverlayOpen()) return;
      if (e.target && e.target.closest(IGNORE_SEL)) return;
      toggleDoubleTapZoom();
    });

    mainEl.addEventListener('touchstart', (e) => {
      if (!isZoomEnabled()) return;
      if (e.touches.length === 2) {
        tapValid = false;
        lastTapTime = 0;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = currentZoomLevel;
        return;
      }
      if (e.touches.length === 1 && !anyHeaderOverlayOpen()) {
        tapValid = true;
        tapStartX = e.touches[0].clientX;
        tapStartY = e.touches[0].clientY;
        tapStartT = Date.now();
      } else {
        tapValid = false;
      }
    }, { passive: true });

    mainEl.addEventListener('touchmove', (e) => {
      if (!isZoomEnabled()) return;
      if (tapValid && e.touches.length === 1) {
        if (Math.hypot(e.touches[0].clientX - tapStartX, e.touches[0].clientY - tapStartY) > 12) {
          tapValid = false;
          lastTapTime = 0;
        }
      }
      if (e.touches.length !== 2 || pinchStartDist < 12) return;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0) {
        const nextScale = pinchStartZoom * (dist / pinchStartDist);
        applyContentZoom(nextScale);
      }
    }, { passive: true });

    mainEl.addEventListener('touchcancel', () => {
      tapValid = false;
      pinchStartDist = 0;
    }, { passive: true });

    mainEl.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
      if (!isZoomEnabled() || anyHeaderOverlayOpen()) { tapValid = false; return; }
      if (e.touches.length !== 0 || e.changedTouches.length !== 1) { tapValid = false; return; }
      if (!tapValid) return;
      tapValid = false;
      if (e.target && e.target.closest(IGNORE_SEL)) return;
      const t = e.changedTouches[0];
      const moveDist = Math.hypot(t.clientX - tapStartX, t.clientY - tapStartY);
      const holdMs = Date.now() - tapStartT;
      if (moveDist > 12 || holdMs > 280) {
        lastTapTime = 0;
        return;
      }
      const now = Date.now();
      const dt = now - lastTapTime;
      const dist = Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY);
      if (dt > 40 && dt < 300 && dist < 42) {
        lastTapTime = 0;
        toggleDoubleTapZoom();
      } else {
        lastTapTime = now;
        lastTapX = t.clientX;
        lastTapY = t.clientY;
      }
    }, { passive: true });
  }

  global.GrammarNav = {
    init,
    openDrawer,
    closeDrawer,
    setActiveRoute,
    setRibbonsHidden,
    resetZoom,
    applyContentZoom
  };
})(window);
