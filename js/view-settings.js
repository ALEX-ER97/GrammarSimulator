/* ==========================================================================
   GrammarSimulator Studio — Modular Settings & Backup Safety View
   Extracted from js/views.js (v3.0.0) + Auto-Backup Snapshots & Restore Preview
   ========================================================================== */
(function (global) {
  'use strict';

  const SNAP_KEY = 'gs_auto_snapshots_v1';

  function summarizeState(st) {
    const p = (st && st.progress) || {};
    return {
      chapters: Array.isArray(p.completedChapters) ? p.completedChapters.length : 0,
      bookmarks: Array.isArray(p.bookmarks) ? p.bookmarks.length : 0,
      errors: Array.isArray(p.quizMistakes) ? p.quizMistakes.length : 0,
      streak: Number(p.streakDays || 0),
      xp: Number(p.xpPoints || 0),
      notes: p.chapterNotes ? Object.keys(p.chapterNotes).length : 0
    };
  }

  function loadSnapshots() {
    try {
      const arr = JSON.parse(localStorage.getItem(SNAP_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveAutoSnapshot(label) {
    try {
      const rawJson = global.GrammarStorage.exportJson();
      const st = global.GrammarStorage.getState();
      const sum = summarizeState(st);
      const list = loadSnapshots();
      list.unshift({
        id: 'sn-' + Date.now(),
        label: label || 'Auto Snapshot',
        time: new Date().toLocaleString(),
        summary: sum,
        json: rawJson
      });
      localStorage.setItem(SNAP_KEY, JSON.stringify(list.slice(0, 3)));
    } catch (_) {}
  }

  function showRestorePreviewModal(U, titleEn, rawJson, onConfirm) {
    let parsed = null;
    try {
      parsed = JSON.parse(rawJson);
    } catch (_) {
      if (U.toast) U.toast('Invalid JSON backup file!', 'error');
      return;
    }
    const curSum = summarizeState(global.GrammarStorage.getState());
    const newSum = summarizeState(parsed && parsed.state ? parsed.state : parsed);
    const body = U.el('div', { id: 'restore-preview-modal-body' });
    body.appendChild(U.el('p', {
      style: 'margin:0 0 10px; font-size:0.86rem; color:var(--text-secondary);',
      text: 'Compare current progress vs backup before restoring (an automatic restore point will be saved first).'
    }));
    const tbl = U.el('table', { class: 'data-table', style: 'width:100%; font-size:0.86rem;' });
    tbl.appendChild(U.el('thead', {}, [U.el('tr', {}, [
      U.el('th', { text: 'Metric' }),
      U.el('th', { text: 'Current' }),
      U.el('th', { text: 'Backup' })
    ])]));
    const tb = U.el('tbody');
    [
      ['Completed Chapters', curSum.chapters, newSum.chapters],
      ['Bookmarks', curSum.bookmarks, newSum.bookmarks],
      ['Quiz Mistakes', curSum.errors, newSum.errors],
      ['Streak Days', curSum.streak, newSum.streak],
      ['XP Points', curSum.xp, newSum.xp],
      ['Chapter Notes', curSum.notes, newSum.notes]
    ].forEach(([m, c, b]) => {
      const diff = c !== b;
      tb.appendChild(U.el('tr', {}, [
        U.el('td', { text: m }),
        U.el('td', { text: String(c) }),
        U.el('td', { style: diff ? 'font-weight:800; color:var(--primary);' : '', text: String(b) })
      ]));
    });
    tbl.appendChild(tb);
    body.appendChild(tbl);
    U.showModal({ en: titleEn || 'Backup Restore Preview', hi: 'बैकअप रिस्टोर करने से पहले तुलना देखें' }, body, [
      { label: 'Cancel', className: 'btn-outline' },
      {
        label: 'Confirm Restore ✓',
        className: 'btn-primary',
        onClick: () => {
          saveAutoSnapshot('Before Restore');
          onConfirm();
        }
      }
    ]);
  }

  function renderSettings(container) {
    const U = global.GrammarUtils;
    const s = global.GrammarSettings.getSettings();
    const progNow = global.GrammarProgress ? global.GrammarProgress.getProgress() : {};
    container.innerHTML = '';

    function confirmFullReset() {
      const body = U.bilingualPair({
        en: 'This will permanently erase your completed chapters, quiz history, bookmarks, custom words, and settings on this device. Are you sure?',
        hi: 'इससे आपके पूर्ण अध्याय, परीक्षा इतिहास, बुकमार्क, कस्टम शब्द और सेटिंग्स स्थायी रूप से रीसेट हो जाएँगे। क्या आप निश्चित हैं?'
      });
      U.showModal({ en: 'Confirm Complete Reset', hi: 'संपूर्ण रीसेट की पुष्टि करें' }, body, [
        { label: 'Cancel / रद्द करें', className: 'btn-outline' },
        {
          label: 'Yes, Reset Everything / हाँ, सब रीसेट करें',
          className: 'btn-danger',
          onClick: () => {
            if (global.GrammarEyeCare) {
              if (global.GrammarEyeCare.stopAmbientSound) global.GrammarEyeCare.stopAmbientSound();
              if (global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
            }
            global.GrammarStorage.resetAll();
            global.GrammarSettings.applySettings();
            if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('All progress and settings reset to factory default! / सब कुछ रीसेट हो गया!', 'info');
            renderSettings(container);
          }
        }
      ]);
    }

    function performSettingsOnlyReset() {
      if (global.GrammarEyeCare && global.GrammarEyeCare.stopAmbientSound) {
        global.GrammarEyeCare.stopAmbientSound();
      }
      global.GrammarStorage.resetSettingsOnly();
      global.GrammarSettings.applySettings();
      if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
      U.toast('All settings restored to default (progress kept)! / केवल सेटिंग्स डिफ़ॉल्ट हुईं!', 'success');
      renderSettings(container);
    }

    function confirmClearErrorsAndNotes() {
      const body = U.bilingualPair({
        en: 'Clear only your saved Error Notebook, Bookmarks, and Personal Notes? Completed chapters and high scores will stay safe.',
        hi: 'क्या केवल त्रुटि पुस्तिका, बुकमार्क और व्यक्तिगत नोट्स साफ़ करें? पूर्ण अध्याय और हाई-स्कोर सुरक्षित रहेंगे।'
      });
      U.showModal({ en: 'Clear Notes & Errors', hi: 'नोट्स व त्रुटियाँ साफ़ करें' }, body, [
        { label: 'Cancel / रद्द करें', className: 'btn-outline' },
        {
          label: 'Clear Notes & Errors / साफ़ करें',
          className: 'btn-amber',
          onClick: () => {
            global.GrammarStorage.clearErrorsAndNotes();
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('Error log, bookmarks & notes cleared!', 'info');
            renderSettings(container);
          }
        }
      ]);
    }

    const card = U.el('div', { class: 'card' });
    card.appendChild(U.bilingualHeading('h1', { en: 'Settings & Learning Data', hi: 'सेटिंग्स और डेटा प्रबंधन' }));

    // Top Quick Reset & Action Strip
    const topResetBar = U.el('div', {
      id: 'settings-top-reset-bar',
      style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; margin-top:10px; border-radius:var(--radius-md); background:var(--bg-surface-2); border:1px solid var(--border-subtle);'
    }, [
      U.el('span', { style: 'font-size:0.84rem; font-weight:700;', text: '⚡ Quick Reset & Controls / त्वरित रीसेट विकल्प:' }),
      U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
        U.el('button', {
          type: 'button',
          id: 'settings-reset-prefs-top-btn',
          class: 'btn btn-sm btn-outline',
          text: '↺ Reset Settings Only / सेटिंग्स रीसेट',
          onClick: performSettingsOnlyReset
        }),
        U.el('button', {
          type: 'button',
          id: 'settings-reset-all-top-btn',
          class: 'btn btn-sm btn-danger',
          text: '⚠️ Reset All / सब कुछ रीसेट करें',
          onClick: confirmFullReset
        })
      ])
    ]);
    card.appendChild(topResetBar);

    const form = U.el('div', { class: 'grid-2', style: 'margin-top:16px;' });

    function makeSelect(label, value, options, onChange) {
      const box = U.el('div');
      box.appendChild(U.el('label', { text: label, style: 'display:block; font-weight:700; margin-bottom:6px;' }));
      const sel = U.el('select', { class: 'select-field' });
      options.forEach(([v, t]) => sel.appendChild(U.el('option', { value: v, text: t })));
      sel.value = String(value);
      sel.addEventListener('change', () => onChange(sel.value));
      box.appendChild(sel);
      return box;
    }

    let themeSelectEl = null;
    const themeSelWrap = makeSelect('Theme / थीम (9 Studio & GUI Themes + Auto)', s.theme, [
      ['system', 'System Preference (Auto)'],
      ['auto-schedule', '🕒 Day → Sepia → Night Schedule (Auto)'],
      ['light', 'Studio Light (Saved Original)'],
      ['sepia', 'Sepia / Warm Paper (आरामदायक)'],
      ['dark', 'Studio Dark (Saved Original)'],
      ['glass', '🔮 Frosted Glassmorphism (GUI Design)'],
      ['frost', '🧊 Bento Frost White (Screen-Time UI)'],
      ['bento', '✨ Bento Recap Pastel (Peach & Sky)'],
      ['motorsport', '🏁 Carbon Race Telemetry (Dark Flag)'],
      ['oled', '🌑 OLED Midnight Pure Black (AMOLED)'],
      ['sage', '🌿 Mint Sage Calm Paper (Botanical)']
    ], (v) => {
      global.GrammarSettings.updateSetting('theme', v);
      syncVisualThemeCards(v);
    });
    themeSelectEl = themeSelWrap.querySelector('select');
    form.appendChild(themeSelWrap);

    form.appendChild(makeSelect('Font Style / फ़ॉन्ट शैली', s.fontStyle || 'sans', [
      ['sans', 'Sans-Serif (Modern Clean)'],
      ['serif', 'Serif Book (किताबी पढ़ने योग्य)']
    ], (v) => global.GrammarSettings.updateSetting('fontStyle', v)));

    form.appendChild(makeSelect('Text Size / अक्षर आकार', s.fontSize, [
      ['small', 'Small'],
      ['normal', 'Normal (Recommended)'],
      ['large', 'Large'],
      ['xlarge', 'Extra Large']
    ], (v) => global.GrammarSettings.updateSetting('fontSize', v)));

    form.appendChild(makeSelect('Reading Width / पढ़ने की चौड़ाई', s.readingWidth, [
      ['compact', 'Compact'],
      ['comfortable', 'Comfortable'],
      ['wide', 'Wide']
    ], (v) => global.GrammarSettings.updateSetting('readingWidth', v)));

    form.appendChild(makeSelect('Double-Tap Zoom Level / डबल-टैप ज़ूम स्तर', String(s.doubleTapZoomScale || 1.65), [
      ['1.4', '1.4× Gentle Zoom'],
      ['1.65', '1.65× Clear Reading (Recommended)'],
      ['2', '2.0× Large Close-Up']
    ], (v) => global.GrammarSettings.updateSetting('doubleTapZoomScale', Number(v))));

    form.appendChild(makeSelect('Chapter Test Pass Threshold / उत्तीर्ण प्रतिशत', String(s.passThreshold), [
      ['60', '60%'],
      ['70', '70% (Default)'],
      ['80', '80%'],
      ['90', '90%']
    ], (v) => global.GrammarSettings.updateSetting('passThreshold', Number(v))));

    form.appendChild(makeSelect('Learning Goal / कक्षा व परीक्षा लक्ष्य', s.learningGoal || 'all', [
      ['all', 'All Levels / सभी स्तर (Class 1–PhD)'],
      ['class1-5', 'Class 1–5 Foundation (शुरुआती छात्र)'],
      ['class6-8', 'Class 6–8 Middle School (माध्यमिक)'],
      ['class9-12', 'Class 9–12 Board Exams (बोर्ड परीक्षा)'],
      ['competitive', 'Competitive Exams (SSC / Banking / NDA)'],
      ['spoken', 'Spoken & Daily Fluency (बोलचाल अंग्रेज़ी)']
    ], (v) => global.GrammarSettings.updateSetting('learningGoal', v)));

    form.appendChild(makeSelect('UI Language Mode / भाषा मोड (Instant Live Switch)', s.uiMode || 'bilingual', [
      ['bilingual', 'EN + हिंदी — Standard Bilingual (दोनों साथ)'],
      ['hi-priority', 'हिंदी प्रमुख — Hindi First & Bold'],
      ['en-only', 'EN Only — English Immersion (व्याख्या अंग्रेज़ी में)'],
      ['hi-only', 'हिंदी — Hindi Explanations First (उदाहरण EN सुरक्षित)']
    ], (v) => {
      global.GrammarSettings.updateSetting('uiMode', v);
      U.toast('Language mode updated: ' + v, 'info');
    }));

    form.appendChild(makeSelect('Default Audio Speed / ऑडियो गति', String(s.speechSpeed || 0.92), [
      ['0.75', '0.75× Slow (धीमी स्पष्ट आवाज़)'],
      ['0.85', '0.85× Calm Study'],
      ['0.92', '0.92× Natural (Default)'],
      ['1', '1.0× Standard'],
      ['1.15', '1.15× Brisk'],
      ['1.25', '1.25× Fast']
    ], (v) => global.GrammarSettings.updateSetting('speechSpeed', Number(v))));

    form.appendChild(makeSelect('Daily Study Target / दैनिक अध्याय लक्ष्य', String(s.dailyTarget || 2), [
      ['1', '1 Chapter / Day (Light)'],
      ['2', '2 Chapters / Day (Default)'],
      ['3', '3 Chapters / Day (Steady)'],
      ['5', '5 Chapters / Day (Intensive)'],
      ['10', '10 Chapters / Day (Sprint)']
    ], (v) => global.GrammarSettings.updateSetting('dailyTarget', Number(v))));

    form.appendChild(makeSelect('Default Question Difficulty / अभ्यास स्तर', s.defaultDifficulty || 'all', [
      ['all', 'All Levels (Recommended)'],
      ['easy', 'Easy / सरल'],
      ['medium', 'Medium / मध्यम'],
      ['hard', 'Hard / कठिन']
    ], (v) => global.GrammarSettings.updateSetting('defaultDifficulty', v)));

    // Student Name for Personalized Certificate & Report Card
    const nameBox = U.el('div');
    nameBox.appendChild(U.el('label', { for: 'settings-student-name-input', text: 'Student Name (For Certificate) / छात्र का नाम', style: 'display:block; font-weight:700; margin-bottom:6px;' }));
    const studentNameIn = U.el('input', {
      type: 'text',
      id: 'settings-student-name-input',
      class: 'input-field',
      value: s.studentName || '',
      placeholder: 'Enter your name for Certificate & PNG Report Card...'
    });
    studentNameIn.addEventListener('input', U.debounce(() => {
      global.GrammarSettings.updateSetting('studentName', studentNameIn.value.trim());
    }, 180));
    nameBox.appendChild(studentNameIn);
    form.appendChild(nameBox);

    // Daily Study Reminder Time (Android Native Alarm / Browser Check)
    const remBox = U.el('div');
    remBox.appendChild(U.el('label', { for: 'settings-reminder-time-input', text: 'Daily Study Reminder / दैनिक अध्ययन समय', style: 'display:block; font-weight:700; margin-bottom:6px;' }));
    const remRow = U.el('div', { style: 'display:flex; gap:6px; align-items:center;' });
    const remIn = U.el('input', {
      type: 'time',
      id: 'settings-reminder-time-input',
      class: 'input-field',
      value: s.reminderTime || '19:00',
      style: 'flex:1 1 auto;'
    });
    const remSetBtn = U.el('button', {
      type: 'button',
      id: 'settings-set-reminder-btn',
      class: 'btn btn-sm btn-primary',
      text: '🔔 Set Reminder',
      onClick: () => {
        const val = remIn.value || '19:00';
        global.GrammarSettings.updateSetting('reminderTime', val);
        const parts = val.split(':');
        const hh = parseInt(parts[0], 10) || 19;
        const mm = parseInt(parts[1], 10) || 0;
        if (global.AndroidBridge && typeof global.AndroidBridge.scheduleReminder === 'function') {
          try { global.AndroidBridge.scheduleReminder(hh, mm); } catch (e) {}
        } else if ('Notification' in window && window.Notification.requestPermission) {
          try { window.Notification.requestPermission().catch(() => {}); } catch (e) {}
        }
        U.toast('Daily study reminder set for ' + val + '!', 'success');
      }
    });
    const remOffBtn = U.el('button', {
      type: 'button',
      id: 'settings-clear-reminder-btn',
      class: 'btn btn-sm btn-outline',
      text: 'Off',
      onClick: () => {
        global.GrammarSettings.updateSetting('reminderTime', '');
        if (global.AndroidBridge && typeof global.AndroidBridge.cancelReminder === 'function') {
          try { global.AndroidBridge.cancelReminder(); } catch (e) {}
        }
        U.toast('Daily study reminder turned off.', 'info');
      }
    });
    remRow.appendChild(remIn);
    remRow.appendChild(remSetBtn);
    remRow.appendChild(remOffBtn);
    remBox.appendChild(remRow);
    form.appendChild(remBox);

    card.appendChild(form);

    // Quick Feature ON / OFF Switch Controls
    function makeSwitchCard(id, titleEn, subHi, isOn, onToggle) {
      const wrap = U.el('div', { class: 'setting-switch-card', id });
      const meta = U.el('div', { class: 'setting-switch-meta' }, [
        U.el('span', { class: 'setting-switch-title', text: titleEn }),
        U.el('span', { class: 'setting-switch-sub', text: subHi })
      ]);
      const grp = U.el('div', { class: 'setting-switch-group', role: 'group', 'aria-label': titleEn });
      const onBtn = U.el('button', {
        type: 'button',
        class: 'setting-switch-btn' + (isOn ? ' is-active' : ''),
        'data-switch-val': 'on',
        'aria-pressed': String(Boolean(isOn)),
        text: 'ON'
      });
      const offBtn = U.el('button', {
        type: 'button',
        class: 'setting-switch-btn' + (!isOn ? ' is-active' : ''),
        'data-switch-val': 'off',
        'aria-pressed': String(!isOn),
        text: 'OFF'
      });
      function setVisual(nextState) {
        onBtn.classList.toggle('is-active', nextState);
        offBtn.classList.toggle('is-active', !nextState);
        onBtn.setAttribute('aria-pressed', String(nextState));
        offBtn.setAttribute('aria-pressed', String(!nextState));
      }
      onBtn.addEventListener('click', () => { setVisual(true); onToggle(true); });
      offBtn.addEventListener('click', () => { setVisual(false); onToggle(false); });
      grp.appendChild(onBtn);
      grp.appendChild(offBtn);
      wrap.appendChild(meta);
      wrap.appendChild(grp);
      return wrap;
    }

    const switchBox = U.el('div', { id: 'settings-switch-controls', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    switchBox.appendChild(U.bilingualHeading('h2', {
      en: 'Quick Feature ON / OFF Switches (All Controls)',
      hi: 'सभी फ़ीचर के त्वरित ON / OFF स्विच बटन'
    }));
    const ecNow = (s && s.eyeCare) || {};
    const switchGrid = U.el('div', { class: 'setting-switch-grid' });
    switchGrid.appendChild(makeSwitchCard('sw-pinch-zoom', 'Double-Tap & Two-Finger Pinch Zoom', 'डबल-टैप व दो उँगली से ज़ूम इन / ज़ूम आउट', s.pinchDoubleTapZoom !== false, (val) => {
      global.GrammarSettings.updateSetting('pinchDoubleTapZoom', val);
      U.toast('Pinch & Double-Tap Zoom ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-topbar', 'Top Ribbon Up/Down Swipe Gesture', 'ऊपरी पट्टी को ऊपर स्वाइप से बंद व शीर्ष से नीचे स्वाइप से खोलें', s.gestureTopBarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureTopBarSwipe', val);
      U.toast('Top Ribbon Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-bottombar', 'Bottom Menu Bar Up/Down Swipe Gesture', 'निचली पट्टी को नीचे स्वाइप से बंद व तल से ऊपर स्वाइप से खोलें', s.gestureBottomBarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureBottomBarSwipe', val);
      U.toast('Bottom Bar Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-sidebar', 'Sidebar Left/Right Swipe Open/Close', 'बाएँ/दाएँ स्वाइप से साइडबार व मेन्यू ड्रॉअर स्मूद खोलें/बंद करें', s.gestureSidebarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureSidebarSwipe', val);
      U.toast('Sidebar Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-scroll-hide', 'Auto-Hide Ribbons on Page Scroll', 'पढ़ते समय पेज स्क्रॉल करने पर पट्टियाँ स्वतः छुपें (वैकल्पिक)', Boolean(s.gestureAutoHideOnScroll), (val) => {
      global.GrammarSettings.updateSetting('gestureAutoHideOnScroll', val);
      U.toast('Scroll Auto-Hide Ribbons ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-sunlight', 'Sunlight High-Contrast Boost', 'तेज़ धूप में साफ पढ़ने का हाई-कंट्रास्ट मोड', Boolean(s.sunlightBoost), (val) => {
      global.GrammarSettings.updateSetting('sunlightBoost', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-reduced-motion', 'Reduced Motion (Calm UI)', 'कम एनिमेशन व हल्का शांत दृश्य', Boolean(s.reducedMotion), (val) => {
      global.GrammarSettings.updateSetting('reducedMotion', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-timed-games', 'Timed Game Countdown Mode', 'खेल व क्विज़ में 15-सेकंड टाइमर चालू रखें', Boolean(s.timedGames), (val) => {
      global.GrammarSettings.updateSetting('timedGames', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-sfx', 'Quiz & Milestone Sound Effects', 'सही उत्तर और ट्रॉफ़ी पर मधुर घंटी ध्वनि', Boolean(s.soundEffects), (val) => {
      global.GrammarSettings.updateSetting('soundEffects', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-roman-hindi', 'Romanized Hindi Hints', 'हिंदी शब्दों के साथ रोमन उच्चारण (जैसे: Paalan)', s.showRomanHindi !== false, (val) => {
      global.GrammarSettings.updateSetting('showRomanHindi', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-bottom-nav', 'Mobile Scrollable Bottom Bar', 'मोबाइल में निचला शॉर्टकट बार दिखाएँ', !s.hideMobileBottomNav, (val) => {
      global.GrammarSettings.updateSetting('hideMobileBottomNav', !val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-voice-ducking', 'Voice Ducking During Speech', 'अंग्रेज़ी/हिंदी बोलते समय बैकग्राउंड ध्वनि धीमी हो', ecNow.voiceDucking !== false, (val) => {
      if (global.GrammarEyeCare && global.GrammarEyeCare.setVoiceDucking) {
        global.GrammarEyeCare.setVoiceDucking(val);
      } else {
        global.GrammarStorage.update((st) => { st.settings.eyeCare.voiceDucking = val; });
      }
    }));
    switchGrid.appendChild(makeSwitchCard('sw-haptic', 'Haptic Vibration Feedback', 'सही उत्तर, स्वाइप व पज़ल पूर्ण पर हल्का कंपन', s.hapticFeedback !== false, (val) => {
      global.GrammarSettings.updateSetting('hapticFeedback', val);
      if (val && U.triggerHaptic) U.triggerHaptic('ok');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-confetti', 'Celebration Confetti Effects', '100% अध्याय या 80%+ मॉक स्कोर पर रंगीन उत्सव', s.confettiEnabled !== false, (val) => {
      global.GrammarSettings.updateSetting('confettiEnabled', val);
      if (val && U.launchCelebrationConfetti) U.launchCelebrationConfetti('Confetti Enabled!', 'उत्सव प्रभाव चालू!');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-auto-update-popup', 'Auto-Check Update Popup on Launch', 'नया अपडेट आने पर ऐप खुलते ही पॉपअप दिखाएँ (इंटरनेट होने पर)', s.autoUpdatePopup !== false, (val) => {
      global.GrammarSettings.updateSetting('autoUpdatePopup', val);
      U.toast('Launch Update Popup ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchBox.appendChild(switchGrid);
    card.appendChild(switchBox);

    // Visual Theme Swatches + Accent Color + Corner Style Customizer
    const customBox = U.el('div', { style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    customBox.appendChild(U.bilingualHeading('h2', {
      en: 'Visual Theme Swatches, Custom Accent & Card Corners',
      hi: 'थीम रंग प्रिव्यू, पसंदीदा एक्सेंट रंग और कोने की शैली'
    }));

    const catalog = (global.GrammarSettings && global.GrammarSettings.THEME_CATALOG) || [];
    const themeGrid = U.el('div', { class: 'settings-theme-grid', id: 'settings-theme-swatch-grid' });
    const allThemeCards = catalog.concat([
      { id: 'auto-schedule', label: '🕒 Auto Day–Night', bg: '#FAF3E6', accent: '#0A84FF' }
    ]);
    function syncVisualThemeCards(activeId) {
      themeGrid.querySelectorAll('[data-theme-card]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.themeCard === activeId);
      });
    }
    allThemeCards.forEach((item) => {
      const tBtn = U.el('button', {
        type: 'button',
        class: 'settings-theme-card' + (s.theme === item.id ? ' is-active' : ''),
        'data-theme-card': item.id
      });
      const pair = U.el('span', { class: 'dp-swatch-pair' });
      pair.appendChild(U.el('span', { class: 'dp-swatch-dot', style: 'background:' + item.bg + ';' }));
      pair.appendChild(U.el('span', { class: 'dp-swatch-dot', style: 'background:' + item.accent + ';' }));
      tBtn.appendChild(pair);
      tBtn.appendChild(U.el('span', { text: item.label }));
      tBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('theme', item.id);
        if (themeSelectEl) themeSelectEl.value = item.id;
        syncVisualThemeCards(item.id);
      });
      themeGrid.appendChild(tBtn);
    });
    customBox.appendChild(themeGrid);

    // Accent Color Picker
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Primary Accent Override / मुख्य बटन व लिंक रंग'
    }));
    const accentRow = U.el('div', { class: 'accent-picker-row', id: 'settings-accent-row' });
    const presets = (global.GrammarSettings && global.GrammarSettings.ACCENT_PRESETS) || {};
    const accentOpts = [{ id: 'theme', label: 'Theme Default', dot: 'linear-gradient(135deg,#1D4ED8,#10B981)' }]
      .concat(Object.keys(presets).map((k) => ({ id: k, label: presets[k].label, dot: presets[k].container })));

    function syncAccentUI(activeKey) {
      accentRow.querySelectorAll('[data-accent-key]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.accentKey === activeKey);
      });
    }
    accentOpts.forEach((opt) => {
      const aBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.accentColor || 'theme') === opt.id ? ' is-active' : ''),
        'data-accent-key': opt.id
      });
      aBtn.appendChild(U.el('span', { class: 'accent-chip-dot', style: 'background:' + opt.dot + ';' }));
      aBtn.appendChild(U.el('span', { text: opt.label }));
      aBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('accentColor', opt.id);
        syncAccentUI(opt.id);
      });
      accentRow.appendChild(aBtn);
    });

    const colorInput = U.el('input', {
      type: 'color',
      value: s.customHex || '#1D4ED8',
      'aria-label': 'Custom accent color picker',
      style: 'width:34px; height:30px; padding:0; border:1px solid var(--border-subtle); border-radius:6px; cursor:pointer; background:transparent;'
    });
    const customChip = U.el('button', {
      type: 'button',
      class: 'accent-chip' + (s.accentColor === 'custom' ? ' is-active' : ''),
      'data-accent-key': 'custom',
      text: 'Custom Hex'
    });
    customChip.addEventListener('click', () => {
      global.GrammarSettings.updateSetting('accentColor', 'custom');
      syncAccentUI('custom');
    });
    colorInput.addEventListener('input', () => {
      global.GrammarSettings.updateSetting('customHex', colorInput.value);
      global.GrammarSettings.updateSetting('accentColor', 'custom');
      syncAccentUI('custom');
    });
    accentRow.appendChild(customChip);
    accentRow.appendChild(colorInput);
    customBox.appendChild(accentRow);

    // Corner Style Picker
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Card Corner Style / कार्ड कोने की गोलाई'
    }));
    const cornerRow = U.el('div', { class: 'corner-picker-row', id: 'settings-corner-row' });
    [['sharp', 'Sharp (तेज़ कोने)'], ['standard', 'Standard (मानक)'], ['pill', 'Pill Bento (गोल बेंटो)']].forEach(([cid, clabel]) => {
      const cBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.cornerStyle || 'standard') === cid ? ' is-active' : ''),
        'data-corner-key': cid,
        text: clabel
      });
      cBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('cornerStyle', cid);
        cornerRow.querySelectorAll('[data-corner-key]').forEach((b) => b.classList.toggle('is-active', b.dataset.cornerKey === cid));
      });
      cornerRow.appendChild(cBtn);
    });
    customBox.appendChild(cornerRow);

    // Study Wallpaper Selector
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Soft Study Canvas Wallpaper / हल्का पृष्ठभूमि वॉलपेपर'
    }));
    const wpRow = U.el('div', { class: 'corner-picker-row', id: 'settings-wallpaper-row' });
    [
      ['none', 'None (Clean)'],
      ['aurora', '🌌 Aurora Glow'],
      ['mesh-blue', '💎 Sapphire Mesh'],
      ['warm-paper', '📜 Warm Parchment'],
      ['forest', '🌿 Mint Forest'],
      ['sunset', '🌅 Sunset Rose']
    ].forEach(([wid, wlbl]) => {
      const wBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.wallpaperBg || 'none') === wid ? ' is-active' : ''),
        'data-wp-key': wid,
        text: wlbl
      });
      wBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('wallpaperBg', wid);
        wpRow.querySelectorAll('[data-wp-key]').forEach((b) => b.classList.toggle('is-active', b.dataset.wpKey === wid));
      });
      wpRow.appendChild(wBtn);
    });
    customBox.appendChild(wpRow);

    // Multi-Student Profile Manager inside Settings
    if (global.GrammarStorage && global.GrammarStorage.getProfiles) {
      const profWrap = U.el('div', { id: 'settings-profiles-box', style: 'margin-top:16px; padding-top:12px; border-top:1px dashed var(--border-subtle);' });
      profWrap.appendChild(U.el('div', { style: 'font-weight:700; font-size:0.86rem; margin-bottom:8px;', text: '👨‍🎓 Multi-Student Profiles (Separate Progress on One Device)' }));
      const pInfo = global.GrammarStorage.getProfiles();
      const profArr = (pInfo && pInfo.profiles) || [];
      const pRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' });
      profArr.forEach((pf) => {
        const isCur = pf.id === pInfo.activeId;
        const wrap = U.el('div', { style: 'display:inline-flex; align-items:center; gap:4px;' });
        wrap.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm ' + (isCur ? 'btn-primary' : 'btn-outline'),
          text: (isCur ? '✓ ' : '') + pf.name,
          onClick: () => {
            if (!isCur) {
              global.GrammarStorage.switchProfile(pf.id);
              if (global.GrammarSettings && global.GrammarSettings.applyAllSettings) global.GrammarSettings.applyAllSettings();
              if (global.GrammarProgress && global.GrammarProgress.refreshHeaderBadge) global.GrammarProgress.refreshHeaderBadge();
              U.toast('Switched profile to ' + pf.name, 'success');
              renderSettings(container);
            }
          }
        }));
        if (profArr.length > 1 && !isCur) {
          wrap.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            title: 'Delete profile',
            text: '✕',
            onClick: () => {
              global.GrammarStorage.deleteProfile(pf.id);
              renderSettings(container);
            }
          }));
        }
        pRow.appendChild(wrap);
      });
      const newProfIn = U.el('input', { type: 'text', id: 'settings-new-profile-input', class: 'input-field', placeholder: 'New student name...', style: 'max-width:170px;' });
      const addProfBtn = U.el('button', {
        type: 'button',
        id: 'settings-add-profile-btn',
        class: 'btn btn-sm btn-primary',
        text: '+ Add Profile',
        onClick: () => {
          const nm = (newProfIn.value || '').trim();
          if (!nm) return;
          global.GrammarStorage.createProfile(nm);
          U.toast('Created & switched to "' + nm + '"', 'success');
          renderSettings(container);
        }
      });
      pRow.appendChild(newProfIn);
      pRow.appendChild(addProfBtn);
      profWrap.appendChild(pRow);
      customBox.appendChild(profWrap);
    }

    card.appendChild(customBox);

    // Voice Selector & Shadowing Practice Box
    const voiceBox = U.el('div', { id: 'settings-voice-box', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    voiceBox.appendChild(U.bilingualHeading('h2', {
      en: 'Voice Picker, Speech Repeat & Shadowing Practice',
      hi: 'वॉइस चयन (EN/HI), दोहराव व बोलकर अभ्यास विराम (Shadowing)'
    }));
    const voiceGrid = U.el('div', { class: 'grid-2', style: 'gap:12px; margin-top:8px;' });
    const enVoiceSel = U.el('select', { id: 'settings-en-voice', class: 'select-field' });
    const hiVoiceSel = U.el('select', { id: 'settings-hi-voice', class: 'select-field' });

    function populateVoices() {
      const av = U.getAvailableVoices ? U.getAvailableVoices() : { enVoices: [], hiVoices: [] };
      const curS = global.GrammarSettings.getSettings();
      enVoiceSel.innerHTML = '';
      enVoiceSel.appendChild(U.el('option', { value: '', text: 'Auto System English Voice' }));
      av.enVoices.forEach((v) => enVoiceSel.appendChild(U.el('option', { value: v.name, text: v.name + ' (' + v.lang + ')' })));
      enVoiceSel.value = curS.enVoice || '';

      hiVoiceSel.innerHTML = '';
      hiVoiceSel.appendChild(U.el('option', { value: '', text: 'Auto System Hindi Voice' }));
      av.hiVoices.forEach((v) => hiVoiceSel.appendChild(U.el('option', { value: v.name, text: v.name + ' (' + v.lang + ')' })));
      hiVoiceSel.value = curS.hiVoice || '';
    }
    populateVoices();
    if ('speechSynthesis' in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener('voiceschanged', populateVoices, { once: true });
    }
    enVoiceSel.addEventListener('change', () => global.GrammarSettings.updateSetting('enVoice', enVoiceSel.value));
    hiVoiceSel.addEventListener('change', () => global.GrammarSettings.updateSetting('hiVoice', hiVoiceSel.value));

    const enWrap = U.el('div', {}, [U.el('label', { style: 'display:block; font-weight:700; font-size:0.84rem; margin-bottom:4px;', text: 'Preferred English Voice (UK / US / IN)' }), enVoiceSel]);
    const hiWrap = U.el('div', {}, [U.el('label', { style: 'display:block; font-weight:700; font-size:0.84rem; margin-bottom:4px;', text: 'Preferred Hindi Voice / हिंदी आवाज़' }), hiVoiceSel]);
    voiceGrid.appendChild(enWrap);
    voiceGrid.appendChild(hiWrap);

    voiceGrid.appendChild(makeSelect('Default Repeat Loop / दोहराव', String(s.speechRepeat || 1), [
      ['1', '1× (Single Read)'],
      ['2', '2× (Repeat Twice)'],
      ['3', '3× (Deep Practice)']
    ], (v) => global.GrammarSettings.updateSetting('speechRepeat', Number(v))));

    voiceGrid.appendChild(makeSelect('Shadowing Gap Pause / बोलने का विराम', String(s.shadowingGap || 0), [
      ['0', 'Off (0s)'],
      ['2000', '2 Seconds Shadowing Pause'],
      ['3000', '3 Seconds Deep Shadowing Pause']
    ], (v) => global.GrammarSettings.updateSetting('shadowingGap', Number(v))));

    voiceBox.appendChild(voiceGrid);
    voiceBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-test-voice-btn',
        class: 'btn btn-sm btn-outline',
        text: '🔊 Test Selected Voice & Shadowing',
        onClick: () => U.speakBilingual('Practice makes English easy and clear.', 'अभ्यास से अंग्रेज़ी सरल और स्पष्ट हो जाती है।', 'both')
      }),
      U.el('button', {
        type: 'button',
        id: 'settings-test-sfx-btn',
        class: 'btn btn-sm btn-outline',
        text: '🔔 Test Quiz Chime SFX',
        onClick: () => U.playSfx && U.playSfx('milestone', { force: true })
      })
    ]));
    card.appendChild(voiceBox);

    // Eye-Care & Ambient Quick Settings Card
    const ecPref = (s && s.eyeCare) || {};
    const ecCard = U.el('div', { id: 'settings-eyecare-card', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    ecCard.appendChild(U.bilingualHeading('h2', {
      en: 'Eye-Care Warmth, Reading Comfort & Ambient Controls',
      hi: 'नेत्र सुरक्षा, स्क्रीन गर्माहट व अध्ययन ध्वनि सेटिंग्स'
    }));
    const ecGrid = U.el('div', { class: 'grid-2', style: 'gap:12px; margin-top:8px;' });
    ecGrid.appendChild(makeSelect('Eye-Care Warmth Preset / स्क्रीन मोड', ecPref.warmth || 'day', [
      ['day', '☀️ Day Crisp (Default)'],
      ['cozy', '🌤️ Cozy Amber Reading'],
      ['night', '🌙 Night Warm Guard'],
      ['candle', '🕯️ Candlelight Deep Warm']
    ], (v) => {
      const bMap = { day: 100, cozy: 84, night: 60, candle: 70 };
      const patch = { warmth: v, brightness: bMap[v] || 100, mildWarm: v === 'cozy' || v === 'candle' };
      if (global.GrammarEyeCare && global.GrammarEyeCare.saveEC) {
        global.GrammarEyeCare.saveEC(patch);
      } else {
        global.GrammarStorage.update((st) => { Object.assign(st.settings.eyeCare, patch); });
      }
      if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
      U.toast('Eye-Care warmth set to ' + v, 'info');
    }));
    ecCard.appendChild(ecGrid);
    ecCard.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-open-eyecare-btn',
        class: 'btn btn-sm btn-outline',
        text: '🕯️ Open Eye-Care & 29 Ambient Sounds Panel',
        onClick: () => {
          const trigger = document.getElementById('eyecare-btn');
          if (trigger) trigger.click();
        }
      })
    ]));
    card.appendChild(ecCard);

    // Export / Import / Reset + One-Line GS1 Progress Code & IndexedDB Mirror Status
    const dataSection = U.el('div', { style: 'margin-top:24px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    dataSection.appendChild(U.bilingualHeading('h2', { en: 'Backup, Storage Stats & Granular Reset', hi: 'बैकअप, स्टोरेज स्थिति और रीसेट विकल्प' }));

    const idbStatusNow = (global.GrammarStorage && global.GrammarStorage.getIdbStatus) ? global.GrammarStorage.getIdbStatus() : 'synced';
    let savedBytes = 0;
    try { savedBytes = (window.localStorage.getItem('grammarsetu_state_v1') || '').length; } catch (e) {}
    const completedN = (progNow.completedChapters && progNow.completedChapters.length) || 0;
    const bmN = (progNow.bookmarks && progNow.bookmarks.length) || 0;
    const errN = (progNow.errorNotebook && progNow.errorNotebook.length) || 0;
    const custN = (progNow.customVocab && progNow.customVocab.length) || 0;

    dataSection.appendChild(U.el('div', {
      style: 'margin:8px 0; font-size:0.84rem;',
      id: 'settings-idb-badge',
      text: '🛡️ IndexedDB Mirror: ' + idbStatusNow.toUpperCase() + ' · Saved Size: ' + Math.max(1, Math.round(savedBytes / 1024)) + ' KB (' + completedN + ' chapters · ' + bmN + ' bookmarks · ' + errN + ' errors · ' + custN + ' custom words)'
    }));

    const codeWrap = U.el('div', { id: 'settings-code-backup-box', style: 'background:var(--bg-surface-2); border:1px solid var(--border-subtle); border-radius:10px; padding:12px; margin-bottom:12px;' });
    const codeInput = U.el('input', {
      type: 'text',
      id: 'settings-gs1-code-input',
      class: 'input-field',
      placeholder: 'Click "Generate GS1 Code" or paste saved GS1:... code here to restore',
      style: 'margin-bottom:8px; font-family:monospace; font-size:0.8rem;'
    });
    const codeBtns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-gen-gs1-btn',
        class: 'btn btn-sm btn-primary',
        text: '📋 Generate & Copy GS1 Code',
        onClick: () => {
          const code = global.GrammarStorage.exportCompactCode();
          codeInput.value = code;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {});
          }
          U.toast('Compact GS1 Progress Code generated!', 'success');
        }
      }),
      U.el('button', {
        type: 'button',
        id: 'settings-restore-gs1-btn',
        class: 'btn btn-sm btn-outline',
        text: '📥 Restore From GS1 Code',
        onClick: () => {
          const res = global.GrammarStorage.importCompactCode(codeInput.value);
          if (!res.ok) U.toast(res.error, 'error');
          else {
            global.GrammarSettings.applySettings(res.state.settings);
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('Progress restored from GS1 Code! / कोड से प्रगति पुनर्स्थापित हुई!', 'success');
            renderSettings(container);
          }
        }
      })
    ]);
    codeWrap.appendChild(codeInput);
    codeWrap.appendChild(codeBtns);
    dataSection.appendChild(codeWrap);

    const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; margin-top:10px;' });

    btnRow.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Export Progress JSON / डेटा डाउनलोड करें',
      onClick: () => {
        saveAutoSnapshot('Manual Export');
        U.downloadFile('grammarsimulator-backup.json', global.GrammarStorage.exportJson(), 'application/json');
        U.toast('Exported progress JSON & saved restore point!', 'success');
        renderSettings(container);
      }
    }));

    const fileInput = U.el('input', { type: 'file', accept: '.json,application/json', class: 'sr-only', id: 'import-json-file' });
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result || '');
        showRestorePreviewModal(U, 'Preview JSON Backup Restore', raw, () => {
          const res = global.GrammarStorage.importJson(raw);
          if (!res.ok) {
            U.toast(res.error, 'error');
          } else {
            global.GrammarSettings.applySettings(res.state.settings);
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('Progress imported safely (auto-snapshot saved)! / डेटा आयात हुआ!', 'success');
            renderSettings(container);
          }
        });
      };
      reader.readAsText(f);
    });

    btnRow.appendChild(fileInput);
    btnRow.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-outline',
      text: 'Import Progress JSON / डेटा आयात करें',
      onClick: () => fileInput.click()
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-reset-prefs-btn',
      class: 'btn btn-outline',
      text: '↺ Reset Only Settings / केवल सेटिंग्स रीसेट करें',
      onClick: performSettingsOnlyReset
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-clear-errors-btn',
      class: 'btn btn-amber',
      text: '🧹 Clear Errors & Bookmarks / त्रुटियाँ व बुकमार्क साफ़ करें',
      onClick: confirmClearErrorsAndNotes
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-reset-all-btn',
      class: 'btn btn-danger',
      text: '⚠️ Reset All Progress & Settings / सब कुछ रीसेट करें',
      onClick: confirmFullReset
    }));

    dataSection.appendChild(btnRow);

    // Auto-Backup Restore Points (last 3 snapshots)
    const snapBox = U.el('div', { id: 'settings-auto-snapshots', style: 'margin-top:12px; padding:10px 12px; border-radius:10px; border:1px dashed var(--border-subtle); background:var(--bg-surface-2);' });
    const snaps = loadSnapshots();
    snapBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;' }, [
      U.el('strong', { style: 'font-size:0.84rem;', text: '🕒 Auto-Backup Restore Points (' + snaps.length + '/3)' }),
      U.el('button', {
        type: 'button',
        id: 'settings-take-snapshot-btn',
        class: 'btn btn-sm btn-outline',
        text: '📸 Save Restore Point Now',
        onClick: () => {
          saveAutoSnapshot('Manual Snapshot');
          U.toast('Restore point saved locally!', 'success');
          renderSettings(container);
        }
      })
    ]));
    if (!snaps.length) {
      snapBox.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-secondary);', text: 'No snapshots yet — click "Save Restore Point Now" or export/restore to auto-create one.' }));
    } else {
      snaps.forEach((sn) => {
        snapBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; padding:5px 0; border-top:1px solid var(--border-subtle); font-size:0.8rem;' }, [
          U.el('span', { text: sn.label + ' · ' + sn.time + ' (' + sn.summary.chapters + ' ch · ' + sn.summary.bookmarks + ' ★)' }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: 'Restore ↺',
            onClick: () => {
              showRestorePreviewModal(U, 'Restore Snapshot: ' + sn.label, sn.json, () => {
                const res = global.GrammarStorage.importJson(sn.json);
                if (res.ok) {
                  global.GrammarSettings.applySettings(res.state.settings);
                  global.GrammarProgress.refreshHeaderBadge();
                  U.toast('Snapshot restored!', 'success');
                  renderSettings(container);
                }
              });
            }
          })
        ]));
      });
    }
    dataSection.appendChild(snapBox);
    card.appendChild(dataSection);
    card.appendChild(U.el('div', { style: 'margin-top:16px; padding-top:14px; border-top:1px dashed var(--border-subtle); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;' }, [
      U.el('span', { style: 'font-size:0.86rem; color:var(--text-secondary);', text: 'Looking for Internet App Update or Wi-Fi / Hotspot / Bluetooth APK Sharing?' }),
      U.el('a', { href: '#/update-share', class: 'btn btn-sm btn-primary', text: '🔄 Open App Update & Share Tab →' })
    ]));
    container.appendChild(card);
  }

  global.GrammarSettingsView = {
    renderSettings,
    saveAutoSnapshot,
    showRestorePreviewModal
  };
})(window);
