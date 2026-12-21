/* ==========================================================================
   GrammarSimulator Studio — Complete 12 Tenses Hub (#/tenses)
   Features: Past / Present / Future & all 12 Tenses, Real-life Categories
   (Daily Use, Shopping, Hospital & Medical, Judiciary & Law, Travel, Tech, etc.),
   Multi-Flag Badges (Time Flag, Tense Flag, Mood Flag, Category Flag, Usage Flag),
   EN / HI / EN+HI + Stop Audio, 12-Tense Formula Matrix, and Tense Quiz.
   ========================================================================== */
(function (global) {
  'use strict';

  const PAGE_SIZE = 24;

  function renderTensesHub(container, params) {
    const U = global.GrammarUtils;
    const bank = (global.GrammarData && global.GrammarData.tensesBank) || {
      tenses: [], tenseMap: {}, categories: [], sentences: []
    };

    const validTabs = ['sentences', 'chart', 'quiz'];
    let activeTab = validTabs.includes(params && params.tab) ? params.tab : 'sentences';
    const splitCsv = (raw) => String(raw || '').split(',').map((s) => s.trim()).filter((s) => s && s !== 'ALL');
    let selectedTimes = new Set(splitCsv(params && params.time));
    let selectedTenses = new Set(splitCsv(params && params.tense));
    let selectedCats = new Set(splitCsv(params && params.cat));
    let selectedMoods = new Set(splitCsv(params && params.mood));
    let query = (params && params.q) ? params.q : '';
    let currentPage = 1;
    let catsExpanded = false;

    function toggleSet(s, v) {
      if (s.has(v)) s.delete(v);
      else s.add(v);
      currentPage = 1;
      stopPlaylist();
    }
    function hasAnyTenseFilter() {
      return Boolean(selectedTimes.size || selectedTenses.size || selectedCats.size || selectedMoods.size || query.trim());
    }

    let playlistState = 'stopped';
    let playlistRate = 0.9;
    let playlistItems = [];

    function stopPlaylist() {
      playlistState = 'stopped';
      U.stopAllSpeech();
      container.querySelectorAll('.is-speaking-row').forEach((el) => el.classList.remove('is-speaking-row'));
    }

    function timeFlagClass(time) {
      if (time === 'Present') return 'tense-flag-present';
      if (time === 'Past') return 'tense-flag-past';
      return 'tense-flag-future';
    }

    function moodLabelHi(mood) {
      if (mood === 'Affirmative') return 'सकारात्मक (+)';
      if (mood === 'Negative') return 'नकारात्मक (-)';
      if (mood === 'Interrogative') return 'प्रश्नवाचक (?)';
      return 'WH-प्रश्न (WH)';
    }

    container.innerHTML = '';

    // Hero Header Card
    const headCard = U.el('section', { class: 'card studio-vault-header', style: 'margin-bottom:16px;' });
    headCard.appendChild(U.bilingualHeading('h1', {
      en: 'All 12 Tenses & Real-Life Flagged Sentences (' + bank.sentences.length + '+ Examples)',
      hi: 'सभी 12 काल (Past, Present, Future) — फ़्लैग, हिंदी अर्थ, नियम व ऑडियो अभ्यास'
    }));
    headCard.appendChild(U.bilingualPair({
      en: 'Filter Past, Present, and Future sentences across Daily Use, Shopping, Hospital & Medical, Judiciary & Law, Traveling, Office, and Programming—each clearly flagged by Time, Tense Type, Mood, and Context with English/Hindi audio & Stop controls.',
      hi: 'दैनिक उपयोग, खरीदारी, अस्पताल-चिकित्सा, न्यायालय-क़ानून, यात्रा और प्रोग्रामिंग के ' + bank.sentences.length + '+ वाक्यों को Time, Tense, Mood और Category फ़्लैग तथा EN/HI व Stop बटन के साथ सीखें।'
    }, { noExpand: true }));
    container.appendChild(headCard);

    // Collapsible Interactive Tense Timeline Slider (Past <-> Now <-> Future)
    if (global.GrammarSimulations && typeof global.GrammarSimulations.renderTenseTimelineSlider === 'function') {
      const tlWrap = U.el('section', { class: 'card', id: 'tense-timeline-card', style: 'margin-bottom:16px;' });
      const tlHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
        U.bilingualHeading('h2', { en: '🕰️ Interactive Tense Timeline Slider (Past ← Now → Future)', hi: 'काल समयरेखा स्लाइडर (क्रिया बदलकर समय देखें)' }),
        U.el('button', {
          type: 'button',
          id: 'tense-timeline-toggle',
          class: 'btn btn-sm btn-outline',
          text: 'Hide Slider ▴'
        })
      ]);
      const tlMount = U.el('div', { id: 'tense-timeline-mount', style: 'margin-top:10px;' });
      global.GrammarSimulations.renderTenseTimelineSlider(tlMount);
      tlHead.querySelector('#tense-timeline-toggle').addEventListener('click', (e) => {
        tlMount.hidden = !tlMount.hidden;
        e.currentTarget.textContent = tlMount.hidden ? 'Show Slider ▾' : 'Hide Slider ▴';
      });
      tlWrap.appendChild(tlHead);
      tlWrap.appendChild(tlMount);
      container.appendChild(tlWrap);
    }

    // Tab Strip
    const tabBar = U.el('div', { class: 'tab-strip', role: 'tablist', 'aria-label': 'Tenses sections' });
    const stageArea = U.el('div', { id: 'tenses-stage-area' });

    function updateTabs() {
      tabBar.querySelectorAll('.tab-btn').forEach((b) => {
        const on = b.dataset.tab === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    [
      { id: 'sentences', en: 'Sentences & Flags (' + bank.sentences.length + ')', hi: 'वाक्य व काल फ़्लैग' },
      { id: 'chart', en: '12 Tenses Formula Chart', hi: 'सभी 12 काल के सूत्र' },
      { id: 'quiz', en: 'Tense Identifier Quiz', hi: 'काल पहचानें अभ्यास' }
    ].forEach((t) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'tab-btn' + (t.id === activeTab ? ' is-active' : ''),
        role: 'tab',
        'data-tab': t.id
      }, [
        U.el('span', { text: t.en + ' ' }),
        U.el('span', { lang: 'hi', style: 'font-size:0.82em; opacity:0.9;', text: '(' + t.hi + ')' })
      ]);
      btn.addEventListener('click', () => {
        stopPlaylist();
        activeTab = t.id;
        updateTabs();
        renderActiveTab();
      });
      tabBar.appendChild(btn);
    });
    container.appendChild(tabBar);
    container.appendChild(stageArea);

    function getFilteredSentences() {
      const q = query.trim().toLowerCase();
      return bank.sentences.filter((s) => {
        if (selectedTimes.size && !selectedTimes.has(s.time)) return false;
        if (selectedTenses.size && !selectedTenses.has(s.tenseId)) return false;
        if (selectedCats.size && !selectedCats.has(s.category)) return false;
        if (selectedMoods.size && !selectedMoods.has(s.mood)) return false;
        if (!q) return true;
        return [s.en, s.hi, s.pronHi, s.roman, s.tenseName, s.tenseNameHi, s.category, s.signalFlag, s.mood]
          .some((f) => String(f || '').toLowerCase().includes(q));
      });
    }

    function renderSentencesTab() {
      stageArea.innerHTML = '';

      // Filter Card
      const filterCard = U.el('section', { class: 'card', style: 'margin-bottom:16px;' });

      // Time Period Multi-Select Quick Pills
      const timeBar = U.el('div', { class: 'az-pill-bar', id: 'tense-time-pills', style: 'margin-bottom:10px;', role: 'group', 'aria-label': 'Filter by Time (Multi-Select)' });
      [
        ['ALL', 'All Times (12)'],
        ['Present', 'Present / वर्तमान (4)'],
        ['Past', 'Past / भूतकाल (4)'],
        ['Future', 'Future / भविष्य (4)']
      ].forEach(([val, lbl]) => {
        const isAct = val === 'ALL' ? selectedTimes.size === 0 : selectedTimes.has(val);
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (isAct ? ' is-active' : ''),
          'data-time': val,
          text: lbl
        });
        b.addEventListener('click', () => {
          stopPlaylist();
          if (val === 'ALL') selectedTimes.clear();
          else toggleSet(selectedTimes, val);
          currentPage = 1;
          renderSentencesTab();
        });
        timeBar.appendChild(b);
      });
      filterCard.appendChild(timeBar);

      // Mood Multi-Select Pills
      const moodPillBar = U.el('div', { class: 'az-pill-bar', id: 'tense-mood-pills', style: 'margin-bottom:10px;', role: 'group', 'aria-label': 'Filter by Mood (Multi-Select)' });
      [
        ['ALL', 'All Moods'],
        ['Affirmative', '+ Affirmative'],
        ['Negative', '− Negative'],
        ['Interrogative', '? Interrogative'],
        ['WH-Question', 'WH-Question']
      ].forEach(([val, lbl]) => {
        const isAct = val === 'ALL' ? selectedMoods.size === 0 : selectedMoods.has(val);
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (isAct ? ' is-active' : ''),
          'data-mood': val,
          text: lbl
        });
        b.addEventListener('click', () => {
          stopPlaylist();
          if (val === 'ALL') selectedMoods.clear();
          else toggleSet(selectedMoods, val);
          currentPage = 1;
          renderSentencesTab();
        });
        moodPillBar.appendChild(b);
      });
      filterCard.appendChild(moodPillBar);

      // Search & Add-to-Selection Dropdown Row
      const row1 = U.el('div', { class: 'vault-filter-row' });

      const searchWrap = U.el('div', { class: 'filter-group' });
      searchWrap.appendChild(U.el('label', { for: 'tenses-search-input', text: 'Search Sentence, Law, Medical, Hindi / वाक्य खोजें' }));
      const searchIn = U.el('input', {
        type: 'search',
        id: 'tenses-search-input',
        class: 'input-field',
        placeholder: 'Search court, doctor, discount, had been, चुका, या वाक्य...',
        value: query
      });
      searchIn.addEventListener('input', U.debounce(() => {
        stopPlaylist();
        query = searchIn.value;
        currentPage = 1;
        renderSentenceCards();
      }, 150));
      searchWrap.appendChild(searchIn);
      row1.appendChild(searchWrap);

      const tenseWrap = U.el('div', { class: 'filter-group' });
      tenseWrap.appendChild(U.el('label', { for: 'tense-id-select', text: '+ Add Tense Sub-Type (Multi-Select 1–12)' }));
      const tenseSel = U.el('select', { id: 'tense-id-select', class: 'select-field' });
      tenseSel.appendChild(U.el('option', { value: 'ALL', text: 'All 12 Tenses / जोड़ने के लिए चुनें' }));
      bank.tenses.forEach((td) => {
        const opt = U.el('option', { value: td.id, text: (selectedTenses.has(td.id) ? '✓ ' : '') + td.nameEn + ' (' + td.nameHi + ')' });
        tenseSel.appendChild(opt);
      });
      tenseSel.addEventListener('change', () => {
        stopPlaylist();
        if (tenseSel.value === 'ALL') selectedTenses.clear();
        else toggleSet(selectedTenses, tenseSel.value);
        currentPage = 1;
        renderSentencesTab();
      });
      tenseWrap.appendChild(tenseSel);
      row1.appendChild(tenseWrap);

      const catWrap = U.el('div', { class: 'filter-group' });
      catWrap.appendChild(U.el('label', { for: 'tense-cat-select', text: '+ Add Situation Category (Multi-Select)' }));
      const catSel = U.el('select', { id: 'tense-cat-select', class: 'select-field' });
      catSel.appendChild(U.el('option', { value: 'ALL', text: 'All Categories / जोड़ने के लिए चुनें' }));
      bank.categories.forEach((c) => {
        const opt = U.el('option', { value: c, text: (selectedCats.has(c) ? '✓ ' : '') + c });
        catSel.appendChild(opt);
      });
      catSel.addEventListener('change', () => {
        stopPlaylist();
        if (catSel.value === 'ALL') selectedCats.clear();
        else toggleSet(selectedCats, catSel.value);
        currentPage = 1;
        renderSentencesTab();
      });
      catWrap.appendChild(catSel);
      row1.appendChild(catWrap);

      filterCard.appendChild(row1);

      // Active Multi-Select Chips Strip
      const activeChips = [];
      selectedTimes.forEach((v) => activeChips.push({ lbl: 'Time: ' + v, rm: () => selectedTimes.delete(v) }));
      selectedTenses.forEach((v) => activeChips.push({ lbl: (bank.tenseMap[v] ? bank.tenseMap[v].nameEn : v), rm: () => selectedTenses.delete(v) }));
      selectedCats.forEach((v) => activeChips.push({ lbl: 'Cat: ' + v, rm: () => selectedCats.delete(v) }));
      selectedMoods.forEach((v) => activeChips.push({ lbl: 'Mood: ' + v, rm: () => selectedMoods.delete(v) }));
      if (activeChips.length) {
        const chipBar = U.el('div', { class: 'vault-active-chips', id: 'tenses-active-chips', style: 'margin-bottom:10px;' });
        activeChips.forEach((ch) => {
          const cb = U.el('button', { type: 'button', class: 'vault-filter-chip', text: ch.lbl + ' ×' });
          cb.addEventListener('click', () => { ch.rm(); currentPage = 1; stopPlaylist(); renderSentencesTab(); });
          chipBar.appendChild(cb);
        });
        chipBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline vault-clear-all-chip',
          text: 'Clear All',
          onClick: () => { selectedTimes.clear(); selectedTenses.clear(); selectedCats.clear(); selectedMoods.clear(); currentPage = 1; stopPlaylist(); renderSentencesTab(); }
        }));
        filterCard.appendChild(chipBar);
      }

      const baseCatPills = [
        ['ALL', 'All Categories'],
        ['Helping Verbs in Tenses', 'Helping Verbs (Do/Is/Have/Will)'],
        ['Daily Use', 'Daily Use'],
        ['Spices, Pulses & Cooking', 'Spices, Daal & Cooking'],
        ['Shopping & Market', 'Shopping'],
        ['Hospital & Medical', 'Hospital & Medical'],
        ['Judiciary & Law', 'Judiciary & Law'],
        ['Digital Payments & UPI', 'Digital Payments & UPI'],
        ['Traveling & Transport', 'Traveling'],
        ['Job Interview & Office', 'Office & Interview'],
        ['Programming & Tech', 'Programming'],
        ['Letter, Essay & Writing', 'Letter · Essay · Paragraph'],
        ['Academic Research & Exams', 'Academic & Exams'],
        ['Family, School & Study', 'School & Family'],
        ['Communication & Everyday Talk', 'Communication & Talk'],
        ['Home Maintenance & Utilities', 'Home Repairs & Utilities'],
        ['Police, Emergency & Safety', 'Police & Safety'],
        ['Banking, Tax & Finance', 'Banking & Tax'],
        ['Agriculture & Rural Life', 'Agriculture'],
        ['Science, Physics & Space', 'Science & Space'],
        ['Festivals, Culture & Traditions', 'Festivals & Culture'],
        ['Social Media & Cyber Safety', 'Cyber & Social Media'],
        ['Hotel, Dining & Hospitality', 'Hotel & Dining'],
        ['Driving, Traffic & Road Rules', 'Traffic & Driving'],
        ['Sports, Fitness & Yoga', 'Sports & Yoga'],
        ['Mathematics & Economics', 'Math & Economics'],
        ['Real Estate, Renting & Housing', 'Real Estate & Rent'],
        ['Environment, Climate & Recycling', 'Environment & Climate'],
        ['Psychology, Habits & Self-Growth', 'Psychology & Habits'],
        ['Journalism, News & Public Speaking', 'Journalism & Speaking'],
        ['History, Civics & Constitution', 'History & Civics'],
        ['Photography, Video & Design', 'Photo & Design'],
        ['Home Repairs, Tailoring & Crafts', 'Repairs & Tailoring'],
        ['Parenting, Childcare & Elder Care', 'Parenting & Elders'],
        ['Business, Startups & Marketing', 'Business & Startups'],
        ['Books, Theatre & Fine Arts', 'Books & Fine Arts']
      ];
      const knownCatSet = new Set(baseCatPills.map((x) => x[0]));
      (bank.categories || []).forEach((c) => {
        if (!knownCatSet.has(c)) {
          knownCatSet.add(c);
          baseCatPills.push([c, c]);
        }
      });

      // Quick Category Pills Strip (Single-row scroll + Show All toggle)
      const catBarHead = U.el('div', { class: 'topic-bar-header' });
      catBarHead.appendChild(U.el('span', { style: 'font-size:0.78rem; font-weight:700; color:var(--text-secondary);', text: 'Real-Life Contexts / परिस्थितियाँ:' }));
      const catToggleBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        id: 'tense-cats-toggle',
        text: catsExpanded ? 'Compact Row ▴' : 'All Categories (' + (baseCatPills.length - 1) + ') ▾'
      });
      catBarHead.appendChild(catToggleBtn);
      filterCard.appendChild(catBarHead);

      const catBar = U.el('div', {
        class: 'az-pill-scroll' + (catsExpanded ? ' is-expanded' : ''),
        id: 'tense-cat-pills',
        role: 'group',
        'aria-label': 'Filter sentences by category'
      });
      catToggleBtn.addEventListener('click', () => {
        catsExpanded = !catsExpanded;
        catBar.classList.toggle('is-expanded', catsExpanded);
        catToggleBtn.textContent = catsExpanded ? 'Compact Row ▴' : 'All Categories (' + (baseCatPills.length - 1) + ') ▾';
      });
      baseCatPills.forEach(([ck, cl]) => {
        const isAct = ck === 'ALL' ? selectedCats.size === 0 : selectedCats.has(ck);
        const p = U.el('button', {
          type: 'button',
          class: 'az-pill' + (isAct ? ' is-active' : ''),
          'data-cat': ck,
          text: cl
        });
        p.addEventListener('click', () => {
          stopPlaylist();
          if (ck === 'ALL') selectedCats.clear();
          else toggleSet(selectedCats, ck);
          currentPage = 1;
          renderSentencesTab();
        });
        catBar.appendChild(p);
      });
      filterCard.appendChild(catBar);

      // Audio Playlist Bar with Play EN, Play HI, Play EN+HI, Stop, Speed
      const audioGroup = U.el('div', { class: 'vault-playlist-bar no-print', style: 'margin-top:12px;' });
      const supported = U.isSpeechSupported ? U.isSpeechSupported() : Boolean(global.AndroidBridge || 'speechSynthesis' in window);
      const statusBadge = U.el('span', { class: 'badge badge-primary', id: 'tenses-audio-status', text: supported ? 'Listen Page / सुनें' : 'Speech Unavailable' });

      function playAt(idx, mode) {
        if (playlistState !== 'playing' || idx >= playlistItems.length) {
          stopPlaylist();
          statusBadge.textContent = 'Listen Page / सुनें';
          statusBadge.className = 'badge badge-primary';
          return;
        }
        container.querySelectorAll('.is-speaking-row').forEach((el) => el.classList.remove('is-speaking-row'));
        const cur = playlistItems[idx];
        if (cur.rowEl) {
          cur.rowEl.classList.add('is-speaking-row');
          if (typeof cur.rowEl.scrollIntoView === 'function') {
            cur.rowEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
        }
        statusBadge.textContent = 'Playing ' + (idx + 1) + ' / ' + playlistItems.length;
        statusBadge.className = 'badge badge-success';
        U.speakBilingual(cur.enText, cur.hiText, mode, {
          rate: playlistRate,
          onEnd: () => {
            if (playlistState === 'playing') playAt(idx + 1, mode);
          },
          onError: () => stopPlaylist()
        });
      }

      const startSeq = (mode) => {
        if (!supported || !playlistItems.length) return;
        stopPlaylist();
        playlistState = 'playing';
        playAt(0, mode);
      };

      const btnBoth = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', disabled: !supported }, [
        U.iconSvg('play', 13), U.el('span', { text: 'Play Page (EN + HI)' })
      ]);
      btnBoth.addEventListener('click', () => startSeq('both'));
      const btnEn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: 'Play EN' });
      btnEn.addEventListener('click', () => startSeq('en'));
      const btnHi = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: 'Play HI' });
      btnHi.addEventListener('click', () => startSeq('hi'));
      const btnStop = U.el('button', { type: 'button', class: 'btn btn-sm btn-danger', disabled: !supported, id: 'tenses-stop-audio-btn' }, [
        U.iconSvg('stop', 13), U.el('span', { text: 'Stop Audio / रोकें' })
      ]);
      btnStop.addEventListener('click', () => {
        stopPlaylist();
        statusBadge.textContent = 'Stopped / रोका गया';
        statusBadge.className = 'badge badge-warn';
      });
      const btnSpeed = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: playlistRate < 0.8 ? '0.75x Slow' : '1.0x' });
      btnSpeed.addEventListener('click', () => {
        playlistRate = playlistRate < 0.8 ? 0.9 : 0.72;
        btnSpeed.textContent = playlistRate < 0.8 ? '0.75x Slow' : '1.0x';
      });

      audioGroup.appendChild(btnBoth);
      audioGroup.appendChild(btnEn);
      audioGroup.appendChild(btnHi);
      audioGroup.appendChild(btnStop);
      audioGroup.appendChild(btnSpeed);
      audioGroup.appendChild(statusBadge);
      filterCard.appendChild(audioGroup);

      // Selected Tense Formula Quick Rule Callout
      const singleTenseId = selectedTenses.size === 1 ? Array.from(selectedTenses)[0] : '';
      if (singleTenseId && bank.tenseMap[singleTenseId]) {
        const td = bank.tenseMap[singleTenseId];
        const ruleBox = U.el('div', { class: 'semantic-box semantic-rule', style: 'margin-top:12px;' });
        ruleBox.appendChild(U.el('strong', { text: td.nameEn + ' (' + td.nameHi + ') — ' + td.markerHi }));
        ruleBox.appendChild(U.el('div', { style: 'font-size:0.86rem; margin-top:4px;', text: 'Helpers: ' + td.helpers + ' • (+) ' + td.rules.affirmative + ' • (-) ' + td.rules.negative }));
        ruleBox.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; margin-top:2px; color:var(--text-secondary);', text: td.summaryHi }));
        filterCard.appendChild(ruleBox);
      }

      stageArea.appendChild(filterCard);

      const resultsCard = U.el('section', { class: 'card', id: 'tenses-results-card' });
      stageArea.appendChild(resultsCard);

      function renderSentenceCards() {
        const all = getFilteredSentences();
        const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = totalPages;
        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const rows = all.slice(startIdx, startIdx + PAGE_SIZE);

        playlistItems = [];
        resultsCard.innerHTML = '';

        const topRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;' });
        topRow.appendChild(U.el('h2', {
          style: 'margin:0; font-size:1.1rem;',
          text: 'Showing ' + (all.length ? (startIdx + 1) + '–' + (startIdx + rows.length) : 0) + ' of ' + all.length + ' flagged sentences'
        }));
        const topActionGroup = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' });
        topActionGroup.appendChild(U.el('button', {
          type: 'button',
          id: 'tenses-print-20q-btn',
          class: 'btn btn-sm btn-outline no-print',
          disabled: !all.length,
          text: '🖨 Print 20-Q Tenses Sheet / अभ्यास शीट',
          onClick: () => {
            const sample = all.slice(0, 20).map((s) => ({
              promptEn: '[' + s.time + ' · ' + s.mood + '] Translate / Identify Tense: "' + s.hi + '"',
              promptHi: s.en ? ('Hint formula: ' + s.formula) : '',
              answer: s.en + ' — [' + s.tenseName + ' / ' + s.tenseNameHi + ']',
              noteHi: s.category || ''
            }));
            if (U.openPrintableWorksheet) {
              U.openPrintableWorksheet({
                en: '12 Tenses Practice Worksheet (20 Sentences)',
                hi: 'सभी 12 काल अभ्यास शीट (20 वाक्य)'
              }, sample);
            }
          }
        }));
        if (hasAnyTenseFilter()) {
          topActionGroup.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: 'Reset Filters / सभी दिखाएँ',
            onClick: () => {
              selectedTimes.clear();
              selectedTenses.clear();
              selectedCats.clear();
              selectedMoods.clear();
              query = '';
              currentPage = 1;
              stopPlaylist();
              renderSentencesTab();
            }
          }));
        }
        topRow.appendChild(topActionGroup);
        resultsCard.appendChild(topRow);

        if (!rows.length) {
          resultsCard.appendChild(U.bilingualPair({
            en: 'No sentences matched these filters. Try resetting or picking another category/tense.',
            hi: 'इन फ़िल्टर से कोई वाक्य नहीं मिला। कृपया फ़िल्टर रीसेट करें।'
          }, { noExpand: true }));
          return;
        }

        const listGrid = U.el('div', { class: 'cards-grid', id: 'tenses-sentences-grid' });
        const frag = document.createDocumentFragment();
        rows.forEach((s) => {
          const card = U.el('article', { class: 'card tense-sentence-card', style: 'padding:14px;' });

          // Multi-Flag Strip: Time Flag + Exact Tense Flag + Mood Flag + Category Flag + Signal Flag
          const flagsRow = U.el('div', { class: 'tense-flags-bar' });
          flagsRow.appendChild(U.el('span', { class: 'badge ' + timeFlagClass(s.time), text: s.time.toUpperCase() + ' TIME' }));
          flagsRow.appendChild(U.el('span', { class: 'badge badge-primary', text: s.tenseName }));
          flagsRow.appendChild(U.el('span', { class: 'badge badge-warn', text: s.mood + ' • ' + moodLabelHi(s.mood) }));
          flagsRow.appendChild(U.el('span', { class: 'badge badge-success', text: s.category }));
          flagsRow.appendChild(U.el('span', { class: 'badge', text: 'Flag: ' + s.signalFlag }));
          card.appendChild(flagsRow);

          // English + Pronunciation + Hindi + Romanized
          card.appendChild(U.el('div', { style: 'font-size:1.06rem; font-weight:700; margin-top:8px;', text: s.en }));
          card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:3px;', text: 'उच्चारण: ' + s.pronHi }));
          card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.98rem; font-weight:700; color:var(--primary); margin-top:4px;', text: s.hi }));
          card.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-muted); margin-top:2px;', text: 'Roman: ' + s.roman }));

          // Bilingual Audio Cell (EN / HI / EN+HI) + ★ Save Bookmark
          const audWrap = U.el('div', { style: 'margin-top:8px; display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          audWrap.appendChild(U.createBilingualAudioCell(s.en, s.hi));
          audWrap.appendChild(U.createBookmarkBtn({
            id: 'ts-' + s.id,
            chapterId: 'tenses',
            route: '#/tenses?q=' + encodeURIComponent(s.en),
            titleEn: '[' + s.tenseName + ' | ' + s.category + '] ' + s.en,
            titleHi: s.hi,
            type: 'tense'
          }));
          card.appendChild(audWrap);

          // Expandable Formula & Tense Rule Accordion
          const det = U.el('details', { class: 'accordion-item', style: 'margin-top:8px;' });
          det.appendChild(U.el('summary', { style: 'padding:5px 9px; font-size:0.78rem;', text: 'Click to see Tense Rule & Formula / काल पहचान व सूत्र देखें' }));
          const detBody = U.el('div', { class: 'accordion-body', style: 'padding:7px 9px; font-size:0.82rem;' });
          detBody.appendChild(U.el('div', { style: 'font-weight:700; color:var(--primary);', text: 'Formula (' + s.mood + '): ' + s.formula }));
          detBody.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:3px;', text: 'काल पहचान (' + s.tenseNameHi + '): ' + s.markerHi }));
          det.appendChild(detBody);
          card.appendChild(det);

          frag.appendChild(card);
          playlistItems.push({ enText: s.en, hiText: s.hi, rowEl: card });
        });
        listGrid.appendChild(frag);
        resultsCard.appendChild(listGrid);

        // Pagination + Direct Page-Jump
        if (totalPages > 1) {
          const pager = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:14px;' });
          pager.appendChild(U.el('span', { style: 'font-weight:600;', text: 'Page ' + currentPage + ' of ' + totalPages }));
          const btns = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' });
          btns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            disabled: currentPage <= 1,
            text: 'Prev / पिछला',
            onClick: () => { currentPage -= 1; stopPlaylist(); renderSentenceCards(); }
          }));
          btns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            disabled: currentPage >= totalPages,
            text: 'Next / अगला',
            onClick: () => { currentPage += 1; stopPlaylist(); renderSentenceCards(); }
          }));
          btns.appendChild(U.createPageJumpControl(currentPage, totalPages, (targetPage) => {
            currentPage = targetPage;
            stopPlaylist();
            renderSentenceCards();
          }));
          pager.appendChild(btns);
          resultsCard.appendChild(pager);
        }
      }

      renderSentenceCards();
    }

    function renderChartTab() {
      stageArea.innerHTML = '';
      const intro = U.el('section', { class: 'card', style: 'margin-bottom:16px;' });
      intro.appendChild(U.bilingualHeading('h2', {
        en: 'All 12 Tenses — Structure Matrix (Present, Past, Future)',
        hi: 'सभी 12 काल — हिंदी पहचान, सहायक क्रिया और सूत्र (Click to filter sentences)'
      }));

      const grid = U.el('div', { class: 'cards-grid', id: 'tenses-chart-grid', style: 'margin-top:12px;' });
      bank.tenses.forEach((td) => {
        const c = U.el('article', { class: 'card', style: 'padding:14px;' });
        c.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;' }, [
          U.el('span', { class: 'badge ' + timeFlagClass(td.time), text: td.time.toUpperCase() }),
          U.el('span', { class: 'badge', text: td.aspect })
        ]));
        c.appendChild(U.el('h3', { style: 'margin:8px 0 2px; font-size:1.02rem;', text: td.nameEn }));
        c.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700; color:var(--primary); font-size:0.9rem;', text: td.nameHi + ' • पहचान: ' + td.markerHi }));
        c.appendChild(U.el('div', { style: 'font-size:0.82rem; font-weight:600; margin-top:4px;', text: 'Helpers: ' + td.helpers }));
        c.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:6px;', text: '(+) ' + td.rules.affirmative }));
        c.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: '(-) ' + td.rules.negative }));
        c.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: '(?) ' + td.rules.interrogative }));
        c.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: '(WH) ' + td.rules.wh }));
        c.appendChild(U.bilingualPair({ en: td.sampleEn, hi: td.sampleHi }, { noExpand: true }));
        c.appendChild(U.createBilingualAudioCell(td.sampleEn, td.sampleHi));
        const detBox = U.el('details', { class: 'accordion-item', style: 'margin-top:8px;' });
        detBox.appendChild(U.el('summary', { style: 'padding:5px 9px; font-size:0.78rem;', text: '👆 Click for Detailed EN + हिंदी Explanation' }));
        detBox.appendChild(U.el('div', { class: 'accordion-body', style: 'padding:8px 10px; font-size:0.83rem;' }, [
          U.el('div', { style: 'font-weight:700; margin-bottom:4px;', text: td.usageEn || (td.nameEn + ' expresses ' + td.aspect.toLowerCase() + ' action in ' + td.time.toLowerCase() + ' time using ' + td.helpers + '.') }),
          U.el('div', { lang: 'hi', style: 'color:var(--primary); font-weight:600;', text: td.usageHi || (td.nameHi + ' की पहचान: "' + td.markerHi + '" — सहायक क्रिया: ' + td.helpers + '।') })
        ]));
        c.appendChild(detBox);
        c.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-primary',
          style: 'margin-top:8px;',
          text: 'View Sentences / इस काल के वाक्य देखें',
          onClick: () => {
            selectedTime = td.time;
            selectedTense = td.id;
            selectedCat = 'ALL';
            selectedMood = 'ALL';
            currentPage = 1;
            activeTab = 'sentences';
            updateTabs();
            renderActiveTab();
          }
        }));
        grid.appendChild(c);
      });

      intro.appendChild(grid);
      stageArea.appendChild(intro);

      // Inline Tense Formula Transformer Sandbox
      const tfCard = U.el('section', { class: 'card', id: 'tenses-inline-transformer', style: 'margin-bottom:16px;' });
      tfCard.appendChild(U.bilingualHeading('h2', {
        en: '⚡ Instant Tense Formula Transformer Sandbox',
        hi: 'तुरंत काल सूत्र परिवर्तक — Subject + Verb चुनें और सभी 5 रूप देखें'
      }));
      const TF_VERBS = [
        { v1: 'write', v2: 'wrote', v3: 'written', v4: 'writing', v5: 'writes', hiRoot: 'लिख' },
        { v1: 'read', v2: 'read', v3: 'read', v4: 'reading', v5: 'reads', hiRoot: 'पढ़' },
        { v1: 'speak', v2: 'spoke', v3: 'spoken', v4: 'speaking', v5: 'speaks', hiRoot: 'बोल' },
        { v1: 'learn', v2: 'learned', v3: 'learned', v4: 'learning', v5: 'learns', hiRoot: 'सीख' },
        { v1: 'play', v2: 'played', v3: 'played', v4: 'playing', v5: 'plays', hiRoot: 'खेल' }
      ];
      const TF_SUBS = [
        { en: 'I', is3s: false, beNow: 'am', bePast: 'was', have: 'have' },
        { en: 'He', is3s: true, beNow: 'is', bePast: 'was', have: 'has' },
        { en: 'She', is3s: true, beNow: 'is', bePast: 'was', have: 'has' },
        { en: 'They', is3s: false, beNow: 'are', bePast: 'were', have: 'have' },
        { en: 'Riya', is3s: true, beNow: 'is', bePast: 'was', have: 'has' }
      ];
      const tfSubSel = U.el('select', { id: 'tf-sub-sel', class: 'select-field', style: 'max-width:130px;' });
      TF_SUBS.forEach((s, i) => tfSubSel.appendChild(U.el('option', { value: String(i), text: s.en })));
      const tfVerbSel = U.el('select', { id: 'tf-verb-sel', class: 'select-field', style: 'max-width:150px;' });
      TF_VERBS.forEach((v, i) => tfVerbSel.appendChild(U.el('option', { value: String(i), text: v.v1 + ' / ' + v.v2 + ' / ' + v.v3 })));
      const tfObjIn = U.el('input', { type: 'text', id: 'tf-obj-in', class: 'input-field', value: 'English daily', style: 'max-width:190px;' });
      const tfTenseSel = U.el('select', { id: 'tf-tense-sel', class: 'select-field', style: 'max-width:220px;' });
      bank.tenses.forEach((td) => tfTenseSel.appendChild(U.el('option', { value: td.id, text: td.nameEn })));
      const tfOut = U.el('div', { id: 'tf-output-box', style: 'margin-top:10px;' });

      function paintTransformer() {
        const sub = TF_SUBS[Number(tfSubSel.value) || 0];
        const vb = TF_VERBS[Number(tfVerbSel.value) || 0];
        const obj = (tfObjIn.value || 'a task').trim();
        const tid = tfTenseSel.value || (bank.tenses[0] && bank.tenses[0].id);
        let aff = '', neg = '', qst = '', whq = '', passive = '';
        if (tid.includes('present-simple') || tid === 't1') {
          const mv = sub.is3s ? vb.v5 : vb.v1;
          const aux = sub.is3s ? 'does' : 'do';
          aff = sub.en + ' ' + mv + ' ' + obj + '.';
          neg = sub.en + ' ' + aux + ' not ' + vb.v1 + ' ' + obj + '.';
          qst = (sub.is3s ? 'Does ' : 'Do ') + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          whq = 'Why ' + aux + ' ' + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          passive = obj + ' is ' + vb.v3 + ' by ' + sub.en.toLowerCase() + '.';
        } else if (tid.includes('past-simple') || tid === 't5') {
          aff = sub.en + ' ' + vb.v2 + ' ' + obj + '.';
          neg = sub.en + ' did not ' + vb.v1 + ' ' + obj + '.';
          qst = 'Did ' + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          whq = 'When did ' + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          passive = obj + ' was ' + vb.v3 + ' by ' + sub.en.toLowerCase() + '.';
        } else if (tid.includes('future-simple') || tid === 't9') {
          aff = sub.en + ' will ' + vb.v1 + ' ' + obj + '.';
          neg = sub.en + ' will not ' + vb.v1 + ' ' + obj + '.';
          qst = 'Will ' + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          whq = 'When will ' + sub.en + ' ' + vb.v1 + ' ' + obj + '?';
          passive = obj + ' will be ' + vb.v3 + ' by ' + sub.en.toLowerCase() + '.';
        } else if (tid.includes('continuous')) {
          const be = tid.includes('past') ? sub.bePast : tid.includes('future') ? 'will be' : sub.beNow;
          const beFirst = tid.includes('future') ? 'Will ' + sub.en + ' be' : be.charAt(0).toUpperCase() + be.slice(1) + ' ' + sub.en;
          aff = sub.en + ' ' + be + ' ' + vb.v4 + ' ' + obj + '.';
          neg = tid.includes('future') ? (sub.en + ' will not be ' + vb.v4 + ' ' + obj + '.') : (sub.en + ' ' + be + ' not ' + vb.v4 + ' ' + obj + '.');
          qst = beFirst + ' ' + vb.v4 + ' ' + obj + '?';
          whq = 'Why ' + (tid.includes('future') ? 'will ' + sub.en + ' be' : be + ' ' + sub.en) + ' ' + vb.v4 + ' ' + obj + '?';
          passive = obj + ' ' + (tid.includes('past') ? 'was' : 'is') + ' being ' + vb.v3 + '.';
        } else {
          const hv = tid.includes('past') ? 'had' : tid.includes('future') ? 'will have' : sub.have;
          const useIng = tid.includes('perfect-cont');
          const vForm = useIng ? 'been ' + vb.v4 : vb.v3;
          aff = sub.en + ' ' + hv + ' ' + vForm + ' ' + obj + '.';
          neg = tid.includes('future') ? (sub.en + ' will not have ' + vForm + ' ' + obj + '.') : (sub.en + ' ' + hv + ' not ' + vForm + ' ' + obj + '.');
          qst = (tid.includes('future') ? 'Will ' + sub.en + ' have' : hv.charAt(0).toUpperCase() + hv.slice(1) + ' ' + sub.en) + ' ' + vForm + ' ' + obj + '?';
          whq = 'How ' + (tid.includes('future') ? 'will ' + sub.en + ' have' : hv + ' ' + sub.en) + ' ' + vForm + ' ' + obj + '?';
          passive = useIng ? '(Perfect Continuous rarely uses Passive)' : (obj + ' ' + hv + ' been ' + vb.v3 + '.');
        }
        tfOut.innerHTML = '';
        [['(+) Affirmative', aff], ['(−) Negative', neg], ['(?) Question', qst], ['(WH) WH-Question', whq], ['(⇄) Passive Hint', passive]].forEach(([lbl, sent]) => {
          const row = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; padding:6px 10px; border-bottom:1px solid var(--border-subtle);' }, [
            U.el('span', { style: 'font-size:0.86rem;' }, [U.el('strong', { style: 'color:var(--primary); margin-right:6px;', text: lbl + ':' }), document.createTextNode(sent)]),
            U.createBilingualAudioCell(sent, '')
          ]);
          tfOut.appendChild(row);
        });
      }
      [tfSubSel, tfVerbSel, tfTenseSel].forEach((el) => el.addEventListener('change', paintTransformer));
      tfObjIn.addEventListener('input', paintTransformer);
      tfCard.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [tfSubSel, tfVerbSel, tfObjIn, tfTenseSel]));
      tfCard.appendChild(tfOut);
      paintTransformer();
      stageArea.appendChild(tfCard);
    }

    function renderQuizTab() {
      stageArea.innerHTML = '';
      const qCard = U.el('section', { class: 'card' });
      qCard.appendChild(U.bilingualHeading('h2', {
        en: 'Tense Identifier & 30s Time-Signal Flash Quiz',
        hi: 'काल पहचानें खेल — सामान्य क्विज़ या 30-सेकंड Time-Signal चुनौती'
      }));

      let score = 0;
      let total = 0;
      let signalTimerId = null;
      const arena = U.el('div', { id: 'tense-quiz-arena', style: 'margin-top:12px;' });
      const scoreEl = U.el('span', { class: 'badge badge-primary', id: 'tense-quiz-score', text: 'Score: 0 / 0' });
      const modeRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:8px;' });
      const stdBtn = U.el('button', { type: 'button', id: 'tense-std-quiz-btn', class: 'btn btn-sm btn-primary', text: '🎯 Standard Sentence Quiz' });
      const sigBtn = U.el('button', { type: 'button', id: 'tense-signal-quiz-btn', class: 'btn btn-sm btn-outline', text: '⏱ 30s Time-Signal Flash Quiz' });
      modeRow.appendChild(stdBtn);
      modeRow.appendChild(sigBtn);
      modeRow.appendChild(scoreEl);
      qCard.appendChild(modeRow);
      qCard.appendChild(arena);
      stageArea.appendChild(qCard);

      const SIGNAL_QUESTIONS = [
        { sig: 'since 2019 / for two hours', ans: 'Present Perfect Continuous', opts: ['Present Simple', 'Present Perfect Continuous', 'Past Simple', 'Future Simple'], hi: 'निश्चित/अवधि समय (since/for) + जारी कार्य → has/have been + V-ing' },
        { sig: 'yesterday / last night / ago', ans: 'Past Simple', opts: ['Past Simple', 'Present Perfect', 'Past Continuous', 'Future Perfect'], hi: 'बीते समय के संकेत (yesterday/ago) → V2 या did' },
        { sig: 'every day / usually / always', ans: 'Present Simple', opts: ['Present Continuous', 'Present Simple', 'Future Continuous', 'Past Perfect'], hi: 'रोज़ की आदत (always/every day) → V1 / V1+s/es' },
        { sig: 'already / just / yet', ans: 'Present Perfect', opts: ['Present Perfect', 'Past Simple', 'Future Simple', 'Present Continuous'], hi: 'अभी-अभी पूरा हुआ कार्य → has/have + V3' },
        { sig: 'right now / at this moment / Look!', ans: 'Present Continuous', opts: ['Present Continuous', 'Present Simple', 'Past Continuous', 'Future Perfect'], hi: 'बोलते समय चल रहा कार्य → is/am/are + V-ing' },
        { sig: 'by tomorrow / by next Monday', ans: 'Future Perfect', opts: ['Future Simple', 'Future Perfect', 'Present Perfect', 'Past Simple'], hi: 'भविष्य के तय समय तक काम पूरा → will have + V3' },
        { sig: 'tomorrow / next week / soon', ans: 'Future Simple', opts: ['Present Continuous', 'Future Simple', 'Past Perfect', 'Present Perfect'], hi: 'आने वाला समय → will/shall + V1' },
        { sig: 'at 8 PM yesterday / while', ans: 'Past Continuous', opts: ['Past Simple', 'Past Continuous', 'Present Continuous', 'Past Perfect'], hi: 'भूतकाल में किसी समय चल रहा कार्य → was/were + V-ing' }
      ];

      function runSignalQuiz() {
        if (signalTimerId) clearInterval(signalTimerId);
        stdBtn.className = 'btn btn-sm btn-outline';
        sigBtn.className = 'btn btn-sm btn-primary';
        let secs = 30;
        let sScore = 0;
        let sCount = 0;
        const poolSig = U.shuffleArray(SIGNAL_QUESTIONS);
        const timerBadge = U.el('span', { class: 'badge badge-warn', id: 'tense-signal-timer', text: '⏱ 30s left' });

        function nextSig() {
          if (secs <= 0 || !document.body.contains(arena)) {
            if (signalTimerId) clearInterval(signalTimerId);
            arena.innerHTML = '';
            arena.appendChild(U.semanticPanel('tip', '30s Time-Signal Blitz Complete! Score: ' + sScore + ' / ' + sCount, '30-सेकंड समय-संकेत चुनौती पूर्ण! स्कोर: ' + sScore + ' / ' + sCount, 'award', [
              U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:8px;', text: '↻ Play 30s Signal Quiz Again', onClick: runSignalQuiz })
            ]));
            return;
          }
          const cur = poolSig[sCount % poolSig.length];
          sCount += 1;
          arena.innerHTML = '';
          arena.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;' }, [
            U.el('span', { class: 'badge badge-primary', text: 'Signal #' + sCount + ' · Correct: ' + sScore }),
            timerBadge
          ]));
          arena.appendChild(U.el('h3', { style: 'margin:6px 0;', text: 'Time Signal: "' + cur.sig + '"' }));
          const optsEl = U.el('div', { class: 'options-list', style: 'margin-top:8px;' });
          cur.opts.forEach((op) => {
            const ob = U.el('button', { type: 'button', class: 'option-btn', text: op });
            ob.addEventListener('click', () => {
              if (op === cur.ans) {
                sScore += 1;
                if (U.triggerHaptic) U.triggerHaptic('ok');
                U.toast('✓ ' + cur.hi, 'success');
              } else {
                U.toast('✗ ' + cur.ans + ' — ' + cur.hi, 'warn');
              }
              nextSig();
            });
            optsEl.appendChild(ob);
          });
          arena.appendChild(optsEl);
        }
        signalTimerId = setInterval(() => {
          secs -= 1;
          if (!document.body.contains(timerBadge)) { clearInterval(signalTimerId); return; }
          timerBadge.textContent = '⏱ ' + Math.max(0, secs) + 's left';
          if (secs <= 0) nextSig();
        }, 1000);
        nextSig();
      }
      sigBtn.addEventListener('click', runSignalQuiz);
      stdBtn.addEventListener('click', () => {
        if (signalTimerId) { clearInterval(signalTimerId); signalTimerId = null; }
        stdBtn.className = 'btn btn-sm btn-primary';
        sigBtn.className = 'btn btn-sm btn-outline';
        loadQ();
      });

      const pool = U.shuffleArray(bank.sentences);
      let idx = 0;

      function loadQ() {
        const cur = pool[idx % pool.length];
        idx += 1;
        arena.innerHTML = '';
        arena.appendChild(U.el('div', { class: 'badge badge-success', style: 'margin-bottom:8px;', text: 'Category: ' + cur.category + ' • Mood: ' + cur.mood }));
        arena.appendChild(U.el('h3', { style: 'margin:6px 0;', text: cur.en }));
        arena.appendChild(U.el('p', { lang: 'hi', style: 'color:var(--text-secondary); margin:0 0 8px;', text: cur.hi }));
        arena.appendChild(U.createBilingualAudioCell(cur.en, cur.hi));

        const wrongTenses = U.shuffleArray(bank.tenses.filter((t) => t.id !== cur.tenseId)).slice(0, 3);
        const options = U.shuffleArray([bank.tenseMap[cur.tenseId]].concat(wrongTenses));
        const feedback = U.el('div', { style: 'margin-top:10px;' });
        const optWrap = U.el('div', { class: 'options-list', style: 'margin-top:10px;' });

        let locked = false;
        options.forEach((optT) => {
          const btn = U.el('button', {
            type: 'button',
            class: 'option-btn',
            text: optT.nameEn + ' (' + optT.nameHi + ')'
          });
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            total += 1;
            const ok = optT.id === cur.tenseId;
            if (ok) score += 1;
            scoreEl.textContent = 'Score: ' + score + ' / ' + total;
            if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
              global.GrammarProgress.recordDailyActivity('tenses', 1);
            }
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            feedback.innerHTML = '';
            feedback.appendChild(U.el('div', {
              class: ok ? 'semantic-box semantic-rule' : 'semantic-box semantic-mistake',
              text: (ok ? 'Correct! ' : 'Answer: ' + cur.tenseName + ' — ') + 'Time: ' + cur.time + ' | Formula: ' + cur.formula
            }));
            feedback.appendChild(U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-primary',
              style: 'margin-top:8px;',
              text: 'Next Sentence / अगला प्रश्न',
              onClick: loadQ
            }));
          });
          optWrap.appendChild(btn);
        });

        arena.appendChild(optWrap);
        arena.appendChild(feedback);
      }

      loadQ();
    }

    function renderActiveTab() {
      if (activeTab === 'chart') renderChartTab();
      else if (activeTab === 'quiz') renderQuizTab();
      else renderSentencesTab();
    }

    renderActiveTab();
  }

  global.GrammarTensesHub = { renderTensesHub };
})(window);
