/* ==========================================================================
   GrammarSimulator Studio — General Knowledge Hub & 5 GK Games (#/gk)
   Features:
   - 7,600+ Bilingual GK Q&As across 18 Categories
   - Collapsible Horizontal Category Pills + Search + Page-Jump Pagination
   - EN / HI / EN+HI Sequential Audio + Stop + Bookmarks (★ Save)
   - Quiz Arena: GK MCQ Challenge & Category-Aware True/False Blitz
   - 5 Interactive GK Games:
     1) GK Pair Matcher (Score, Streak & Accuracy)
     2) GK Word Scramble (Clickable Letter Tiles + Hint + Streak)
     3) GK Odd One Out Challenge (बेमेल पहचानें)
     4) GK Fact Builder (रिक्त स्थान पहेली)
     5) GK Rapid-Fire 10-Question Sprint (तेज़ रफ़्तार चुनौती)
   ========================================================================== */
(function (global) {
  'use strict';

  const PAGE_SIZE = 24;

  function renderGKHub(container, params) {
    const U = global.GrammarUtils;
    const gk = (global.GrammarData && global.GrammarData.gk) || {
      categories: [], questions: [], trueFalseBank: [], matchPairs: [], scrambleTerms: [], oddOneOutBank: []
    };

    const validTabs = ['study', 'quiz', 'games'];
    let activeTab = validTabs.includes(params && params.tab) ? params.tab : 'study';
    const splitCsv = (raw) => String(raw || '').split(',').map((s) => s.trim()).filter((s) => s && s !== 'ALL');
    let selectedCats = new Set(splitCsv(params && params.cat));
    let selectedExamTargets = new Set();
    let radioLoop = false;
    let query = (params && params.q) ? params.q : '';
    let currentPage = 1;
    let catsExpanded = false;

    function toggleSet(s, v) {
      if (s.has(v)) s.delete(v);
      else s.add(v);
      currentPage = 1;
      stopPlaylist();
    }

    let playlistState = 'stopped';
    let playlistRate = 0.9;
    let playlistItems = [];

    function stopPlaylist() {
      playlistState = 'stopped';
      U.stopAllSpeech();
      container.querySelectorAll('.is-speaking-row').forEach((el) => el.classList.remove('is-speaking-row'));
    }

    container.innerHTML = '';

    const headCard = U.el('section', { class: 'card studio-vault-header', style: 'margin-bottom:16px;' });
    headCard.appendChild(U.bilingualHeading('h1', {
      en: 'General Knowledge Hub & GK Games (' + gk.questions.length.toLocaleString() + '+ Q&As · ' + gk.categories.length + ' Categories)',
      hi: 'सामान्य ज्ञान केंद्र (' + gk.questions.length.toLocaleString() + '+ प्रश्न-उत्तर · ' + gk.categories.length + ' श्रेणियाँ व 8 खेल)'
    }));
    headCard.appendChild(U.bilingualPair({
      en: 'Explore 28 GK categories—India Heritage, World Geography, Freedom Fighters, Astronomy, Math, Wonders, Constitution, Chemistry, Digital India & more—with audio + 8 GK games.',
      hi: '28 सामान्य ज्ञान श्रेणियाँ—भारत व विश्व इतिहास, स्वतंत्रता सेनानी, खगोल विज्ञान, गणित, विश्व अजूबे, संविधान, रसायन, डिजिटल इंडिया आदि—ऑडियो व 8 खेलों के साथ सीखें।'
    }, { noExpand: true }));
    container.appendChild(headCard);

    const tabBar = U.el('div', { class: 'tab-strip', role: 'tablist', 'aria-label': 'General knowledge sections' });
    const stageArea = U.el('div', { id: 'gk-stage-area' });

    function updateTabs() {
      tabBar.querySelectorAll('.tab-btn').forEach((b) => {
        const on = b.dataset.tab === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    [
      { id: 'study', label: 'GK Q&A Bank / प्रश्न-उत्तर (' + gk.questions.length + ')' },
      { id: 'quiz', label: 'GK Quiz Arena (MCQ & True/False)' },
      { id: 'games', label: 'GK Games Arena (8 Games / खेल)' }
    ].forEach((t) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'tab-btn' + (t.id === activeTab ? ' is-active' : ''),
        'data-tab': t.id,
        text: t.label
      });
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

    /* ====================================================================
       TAB 1: GK Q&A STUDY BANK (Paginated, Collapsible Pills, Audio & Bookmarks)
       ==================================================================== */
    function renderStudy() {
      stageArea.innerHTML = '';

      const filterCard = U.el('section', { class: 'card', style: 'margin-bottom:16px;' });
      const fBar = U.el('div', { class: 'filter-bar' });
      const searchIn = U.el('input', {
        type: 'search',
        id: 'gk-search-input',
        class: 'input-field',
        placeholder: 'Search GK question, answer or हिंदी शब्द...',
        value: query
      });
      const catSel = U.el('select', { id: 'gk-cat-select', class: 'select-field' });
      catSel.appendChild(U.el('option', { value: 'ALL', text: 'All GK Categories (' + gk.categories.length + ') / जोड़ने के लिए चुनें' }));
      gk.categories.forEach((c) => {
        const o = U.el('option', { value: c, text: (selectedCats.has(c) ? '✓ ' : '') + c });
        catSel.appendChild(o);
      });

      const EXAM_TARGET_MATCH = {
        ssc: ['polity', 'constitution', 'history', 'geography', 'economy', 'economics', 'static', 'award', 'book', 'author', 'indian'],
        railway: ['science', 'physics', 'chemistry', 'biology', 'rail', 'transport', 'geography', 'computer', 'tech'],
        olympiad: ['science', 'math', 'space', 'planet', 'invention', 'biology', 'environment', 'computer'],
        current: ['india', 'world', 'sport', 'culture', 'art', 'day', 'organization', 'summit']
      };
      fBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-search-input', text: 'Search GK / खोजें' }), searchIn]));
      fBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-cat-select', text: '+ Add GK Category (Multi-Select)' }), catSel]));

      const examWrap = U.el('div', { class: 'filter-group' });
      examWrap.appendChild(U.el('label', { text: 'Exam Targets (Multi-Select) / परीक्षा लक्ष्य' }));
      const examPills = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px;', id: 'gk-exam-target-pills' });
      [['ALL', 'All'], ['ssc', 'SSC/UPSC'], ['railway', 'Rail/Bank'], ['olympiad', 'Olympiad'], ['current', 'India/World']].forEach(([val, lbl]) => {
        const isAct = val === 'ALL' ? selectedExamTargets.size === 0 : selectedExamTargets.has(val);
        const eb = U.el('button', { type: 'button', class: 'az-pill' + (isAct ? ' is-active' : ''), 'data-gkexam': val, text: lbl });
        eb.addEventListener('click', () => {
          if (val === 'ALL') selectedExamTargets.clear();
          else toggleSet(selectedExamTargets, val);
          currentPage = 1;
          stopPlaylist();
          renderStudy();
        });
        examPills.appendChild(eb);
      });
      examWrap.appendChild(examPills);
      fBar.appendChild(examWrap);
      filterCard.appendChild(fBar);

      // Active Multi-Select Chips Strip
      if (selectedCats.size || selectedExamTargets.size) {
        const chipBar = U.el('div', { class: 'vault-active-chips', id: 'gk-active-chips', style: 'margin-bottom:8px;' });
        selectedCats.forEach((c) => {
          const cb = U.el('button', { type: 'button', class: 'vault-filter-chip', text: 'Cat: ' + c + ' ×' });
          cb.addEventListener('click', () => { selectedCats.delete(c); currentPage = 1; stopPlaylist(); renderStudy(); });
          chipBar.appendChild(cb);
        });
        selectedExamTargets.forEach((t) => {
          const cb = U.el('button', { type: 'button', class: 'vault-filter-chip', text: 'Exam: ' + t.toUpperCase() + ' ×' });
          cb.addEventListener('click', () => { selectedExamTargets.delete(t); currentPage = 1; stopPlaylist(); renderStudy(); });
          chipBar.appendChild(cb);
        });
        chipBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline vault-clear-all-chip',
          text: 'Clear All',
          onClick: () => { selectedCats.clear(); selectedExamTargets.clear(); currentPage = 1; stopPlaylist(); renderStudy(); }
        }));
        filterCard.appendChild(chipBar);
      }

      // Collapsible Single-Row Horizontal Category Pills
      const catBarHead = U.el('div', { class: 'topic-bar-header' });
      catBarHead.appendChild(U.el('span', { style: 'font-size:0.78rem; font-weight:700; color:var(--text-secondary);', text: 'GK Categories / सामान्य ज्ञान श्रेणियाँ:' }));
      const catToggleBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        id: 'gk-cats-toggle',
        text: catsExpanded ? 'Compact Row ▴' : 'All Categories (' + gk.categories.length + ') ▾'
      });
      catBarHead.appendChild(catToggleBtn);
      filterCard.appendChild(catBarHead);

      const catBar = U.el('div', {
        class: 'az-pill-scroll' + (catsExpanded ? ' is-expanded' : ''),
        id: 'gk-cat-pills',
        role: 'group',
        'aria-label': 'Filter GK questions by category'
      });
      catToggleBtn.addEventListener('click', () => {
        catsExpanded = !catsExpanded;
        catBar.classList.toggle('is-expanded', catsExpanded);
        catToggleBtn.textContent = catsExpanded ? 'Compact Row ▴' : 'All Categories (' + gk.categories.length + ') ▾';
      });

      [['ALL', 'All Categories']].concat(gk.categories.map((c) => [c, c])).forEach(([ck, cl]) => {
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
          renderStudy();
        });
        catBar.appendChild(p);
      });
      filterCard.appendChild(catBar);

      // Audio Playlist Bar (Play Page EN+HI, EN, HI, Stop, Speed)
      const audioGroup = U.el('div', { class: 'vault-playlist-bar no-print', style: 'margin-top:12px;' });
      const supported = U.isSpeechSupported ? U.isSpeechSupported() : Boolean(global.AndroidBridge || 'speechSynthesis' in window);
      const statusBadge = U.el('span', { class: 'badge badge-primary', id: 'gk-audio-status', text: supported ? 'Listen Page / सुनें' : 'Speech Unavailable' });

      function playAt(idx, mode) {
        if (playlistState !== 'playing' || !playlistItems.length) {
          stopPlaylist();
          statusBadge.textContent = 'Listen Page / सुनें';
          statusBadge.className = 'badge badge-primary';
          return;
        }
        if (idx >= playlistItems.length) {
          if (radioLoop) {
            idx = 0;
          } else {
            stopPlaylist();
            statusBadge.textContent = 'Listen Page / सुनें';
            statusBadge.className = 'badge badge-primary';
            return;
          }
        }
        container.querySelectorAll('.is-speaking-row').forEach((el) => el.classList.remove('is-speaking-row'));
        const cur = playlistItems[idx];
        if (cur.rowEl) {
          cur.rowEl.classList.add('is-speaking-row');
          if (typeof cur.rowEl.scrollIntoView === 'function') cur.rowEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
        statusBadge.textContent = (radioLoop ? '📻 ' : '') + 'Playing ' + (idx + 1) + ' / ' + playlistItems.length;
        statusBadge.className = 'badge badge-success';
        U.speakBilingual(cur.enText, cur.hiText, mode, {
          rate: playlistRate,
          onEnd: () => { if (playlistState === 'playing') playAt(idx + 1, mode); },
          onError: () => stopPlaylist()
        });
      }

      const startSeq = (mode) => {
        if (!supported || !playlistItems.length) return;
        stopPlaylist();
        playlistState = 'playing';
        playAt(0, mode);
      };

      const btnBoth = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', disabled: !supported }, [U.iconSvg('play', 13), U.el('span', { text: 'Play Page (EN + HI)' })]);
      btnBoth.addEventListener('click', () => startSeq('both'));
      const btnEn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported }, [U.iconSvg('volume', 13), U.el('span', { text: 'Play EN' })]);
      btnEn.addEventListener('click', () => startSeq('en'));
      const btnHi = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported }, [U.iconSvg('volume', 13), U.el('span', { text: 'Play HI / सुनें' })]);
      btnHi.addEventListener('click', () => startSeq('hi'));

      const stopBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-danger', id: 'gk-stop-audio-btn' }, [
        U.iconSvg('stop', 13), U.el('span', { text: 'Stop Audio / रोकें' })
      ]);
      stopBtn.addEventListener('click', () => {
        stopPlaylist();
        statusBadge.textContent = 'Stopped / रुका हुआ';
        statusBadge.className = 'badge badge-warning';
      });

      const speedBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Speed: ' + playlistRate + 'x' });
      speedBtn.addEventListener('click', () => {
        playlistRate = playlistRate === 0.9 ? 1.1 : playlistRate === 1.1 ? 0.75 : 0.9;
        speedBtn.textContent = 'Speed: ' + playlistRate + 'x';
      });

      const radioBtn = U.el('button', { type: 'button', id: 'gk-radio-loop-btn', class: 'btn btn-sm btn-outline', text: '📻 Fact Radio: OFF' });
      radioBtn.addEventListener('click', () => {
        radioLoop = !radioLoop;
        radioBtn.textContent = radioLoop ? '📻 Fact Radio: LOOP ON' : '📻 Fact Radio: OFF';
        radioBtn.className = 'btn btn-sm ' + (radioLoop ? 'btn-primary' : 'btn-outline');
        if (radioLoop && playlistState !== 'playing' && playlistItems.length) {
          startSeq('both');
        }
      });

      audioGroup.appendChild(btnBoth);
      audioGroup.appendChild(btnEn);
      audioGroup.appendChild(btnHi);
      audioGroup.appendChild(stopBtn);
      audioGroup.appendChild(speedBtn);
      audioGroup.appendChild(radioBtn);
      audioGroup.appendChild(statusBadge);
      filterCard.appendChild(audioGroup);

      stageArea.appendChild(filterCard);

      const resultsBox = U.el('div', { id: 'gk-results-box' });
      stageArea.appendChild(resultsBox);

      function paintList() {
        resultsBox.innerHTML = '';
        playlistItems = [];
        const q = query.trim().toLowerCase();
        const items = gk.questions.filter((item) => {
          if (selectedCats.size && !selectedCats.has(item.category)) return false;
          if (selectedExamTargets.size) {
            const catLc = String(item.category || '').toLowerCase();
            let hit = false;
            selectedExamTargets.forEach((et) => {
              const kws = EXAM_TARGET_MATCH[et] || [];
              if (kws.some((k) => catLc.includes(k))) hit = true;
            });
            if (!hit) return false;
          }
          if (!q) return true;
          if (!item._search) {
            item._search = (item.category + ' ' + item.question.en + ' ' + item.question.hi + ' ' + item.options.join(' ') + ' ' + item.explanation.en + ' ' + item.explanation.hi).toLowerCase();
          }
          return item._search.includes(q);
        });

        const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = totalPages;
        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const pageItems = items.slice(startIdx, startIdx + PAGE_SIZE);

        const printGkBtn = U.el('button', {
          type: 'button',
          id: 'gk-print-20q-btn',
          class: 'btn btn-sm btn-outline no-print',
          text: '🖨 Print 20-Q Sheet / अभ्यास शीट प्रिंट',
          disabled: !items.length,
          onClick: () => {
            const sample = items.slice(0, 20).map((it) => ({
              promptEn: '[' + it.category + '] ' + it.question.en,
              promptHi: it.question.hi,
              options: it.options,
              answer: it.options[it.answer] || '',
              noteHi: (it.explanation && it.explanation.hi) || ''
            }));
            if (U.openPrintableWorksheet) {
              U.openPrintableWorksheet({
                en: 'GK 20-Question Practice Sheet — ' + (selectedCat === 'ALL' ? 'All Categories' : selectedCat),
                hi: 'सामान्य ज्ञान 20-प्रश्न अभ्यास शीट'
              }, sample);
            }
          }
        });

        const summaryBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Showing ' + (items.length ? (startIdx + 1) + '–' + (startIdx + pageItems.length) : 0) + ' of ' + items.length + ' GK Q&As' }),
          U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' }, [
            printGkBtn,
            U.el('span', { class: 'badge', text: 'Page ' + currentPage + ' of ' + totalPages })
          ])
        ]);
        resultsBox.appendChild(summaryBar);

        if (!pageItems.length) {
          resultsBox.appendChild(U.semanticPanel('warning', 'No GK Questions Found', 'कोई प्रश्न नहीं मिला', 'info',
            U.bilingualPair({ en: 'Try clearing search or choosing All Categories.', hi: 'खोज साफ़ करें या सभी श्रेणियाँ चुनें।' }, { noExpand: true })));
          return;
        }

        const listWrap = U.el('div', { class: 'grid-2' });
        const frag = document.createDocumentFragment();
        pageItems.forEach((item, idx) => {
          const ansText = item.options[item.answer];
          const card = U.el('article', { class: 'card' });
          card.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;' }, [
            U.el('span', { class: 'badge badge-primary', text: item.category }),
            U.el('div', { style: 'display:flex; align-items:center; gap:6px;' }, [
              U.createBookmarkBtn({
                id: 'gk-' + item.id,
                chapterId: 'gk',
                route: '#/gk?q=' + encodeURIComponent(item.question.en.slice(0, 60)),
                titleEn: '[' + item.category + '] ' + item.question.en,
                titleHi: item.question.hi + ' — उत्तर: ' + ansText,
                type: 'gk'
              }),
              U.el('span', { class: 'badge', text: 'Q' + (startIdx + idx + 1) })
            ])
          ]));
          card.appendChild(U.bilingualHeading('h3', item.question));
          card.appendChild(U.el('div', { style: 'margin:8px 0;' }, [
            U.el('span', { class: 'badge badge-success', text: 'Answer / उत्तर: ' + ansText })
          ]));
          card.appendChild(U.bilingualPair(item.explanation, { noExpand: true }));
          const enFull = item.question.en + ' Answer: ' + ansText + '. ' + item.explanation.en;
          const hiFull = item.question.hi + ' उत्तर: ' + ansText + '. ' + item.explanation.hi;
          card.appendChild(U.createBilingualAudioCell(enFull, hiFull));
          frag.appendChild(card);
          playlistItems.push({ enText: enFull, hiText: hiFull, rowEl: card });
        });
        listWrap.appendChild(frag);
        resultsBox.appendChild(listWrap);

        if (totalPages > 1) {
          const pager = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-top:16px;' });
          pager.appendChild(U.el('span', { style: 'font-weight:600;', text: 'Page ' + currentPage + ' of ' + totalPages }));
          const btns = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' });
          btns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            disabled: currentPage <= 1,
            text: 'Prev / पिछला',
            onClick: () => { currentPage -= 1; stopPlaylist(); paintList(); }
          }));
          btns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            disabled: currentPage >= totalPages,
            text: 'Next / अगला',
            onClick: () => { currentPage += 1; stopPlaylist(); paintList(); }
          }));
          btns.appendChild(U.createPageJumpControl(currentPage, totalPages, (targetPage) => {
            currentPage = targetPage;
            stopPlaylist();
            paintList();
          }));
          pager.appendChild(btns);
          resultsBox.appendChild(pager);
        }
      }

      searchIn.addEventListener('input', U.debounce(() => { query = searchIn.value; currentPage = 1; stopPlaylist(); paintList(); }, 150));
      catSel.addEventListener('change', () => {
        stopPlaylist();
        if (catSel.value === 'ALL') selectedCats.clear();
        else toggleSet(selectedCats, catSel.value);
        currentPage = 1;
        renderStudy();
      });
      paintList();
    }

    /* ====================================================================
       TAB 2: GK QUIZ ARENA (MCQ + Category-Filtered True/False Blitz)
       ==================================================================== */
    function renderQuiz() {
      stageArea.innerHTML = '';
      let mode = 'mcq'; // 'mcq' | 'tf'
      let cat = 'ALL';
      let score = 0;
      let total = 0;
      let streak = 0;

      const bar = U.el('div', { class: 'filter-bar' });
      const modeSel = U.el('select', { class: 'select-field', id: 'gk-quiz-mode' });
      modeSel.appendChild(U.el('option', { value: 'mcq', text: 'GK MCQ Challenge (बहुविकल्पीय)' }));
      modeSel.appendChild(U.el('option', { value: 'tf', text: 'GK True / False Blitz (सही / गलत)' }));

      const catSel = U.el('select', { class: 'select-field', id: 'gk-quiz-cat' });
      catSel.appendChild(U.el('option', { value: 'ALL', text: 'All GK Categories (' + gk.categories.length + ')' }));
      gk.categories.forEach((c) => catSel.appendChild(U.el('option', { value: c, text: c })));

      const scoreBadge = U.el('span', { class: 'badge badge-primary', id: 'gk-quiz-score', text: 'Score: 0 / 0 • Streak: 0' });
      const nextBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-amber', text: 'Next GK Question →' });

      bar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-quiz-mode', text: 'Quiz Mode / मोड' }), modeSel]));
      bar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-quiz-cat', text: 'Category / श्रेणी' }), catSel]));
      bar.appendChild(scoreBadge);
      bar.appendChild(nextBtn);
      stageArea.appendChild(bar);

      const arena = U.el('div', { class: 'card', id: 'gk-quiz-arena' });
      stageArea.appendChild(arena);

      function updateScore(ok) {
        total += 1;
        if (ok) { score += 1; streak += 1; } else { streak = 0; }
        scoreBadge.textContent = 'Score: ' + score + ' / ' + total + ' • Streak: ' + streak;
        if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
          global.GrammarProgress.recordDailyActivity('gk', 1);
        }
      }

      function nextQuestion() {
        U.stopAllSpeech();
        arena.innerHTML = '';

        if (mode === 'tf') {
          const tfFiltered = cat === 'ALL'
            ? gk.trueFalseBank
            : gk.trueFalseBank.filter((x) => x.category === cat);
          const tfPool = tfFiltered.length ? tfFiltered : gk.trueFalseBank;
          const item = tfPool[Math.floor(Math.random() * tfPool.length)];
          if (item.category) {
            arena.appendChild(U.el('span', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: item.category }));
          }
          arena.appendChild(U.bilingualHeading('h3', { en: 'True or False: ' + item.statementEn, hi: item.statementHi }));
          arena.appendChild(U.createBilingualAudioCell(item.statementEn, item.statementHi));

          const row = U.el('div', { style: 'display:flex; gap:10px; margin-top:10px; flex-wrap:wrap;' });
          const fb = U.el('div', { style: 'margin-top:10px;' });
          let locked = false;
          [[true, 'True / सही ✓'], [false, 'False / गलत ✗']].forEach(([val, lbl]) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', style: 'width:auto; min-width:140px; text-align:center;', text: lbl });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = val === item.answer;
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              updateScore(ok);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Explanation', ok ? 'सही उत्तर!' : 'व्याख्या', ok ? 'check' : 'warning', [
                U.bilingualPair({ en: item.reasonEn, hi: item.reasonHi }, { noExpand: true })
              ]));
            });
            row.appendChild(b);
          });
          arena.appendChild(row);
          arena.appendChild(fb);
          return;
        }

        const pool = cat === 'ALL' ? gk.questions : gk.questions.filter((q) => q.category === cat);
        const item = pool[Math.floor(Math.random() * pool.length)];
        arena.appendChild(U.el('span', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: item.category }));
        arena.appendChild(U.bilingualHeading('h3', item.question));
        arena.appendChild(U.createBilingualAudioCell(item.question.en, item.question.hi));

        const optList = U.el('div', { class: 'option-list' });
        const fb = U.el('div', { style: 'margin-top:10px;' });
        let locked = false;
        item.options.forEach((opt, i) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const ok = i === item.answer;
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) {
              optList.querySelectorAll('.option-btn')[item.answer].classList.add('is-correct');
            }
            updateScore(ok);
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Correct Answer: ' + item.options[item.answer], ok ? 'शाबाश!' : 'सही उत्तर देखें', ok ? 'check' : 'warning', [
              U.bilingualPair(item.explanation, { noExpand: true })
            ]));
          });
          optList.appendChild(b);
        });
        arena.appendChild(optList);
        arena.appendChild(fb);
      }

      modeSel.addEventListener('change', () => { mode = modeSel.value; nextQuestion(); });
      catSel.addEventListener('change', () => { cat = catSel.value; nextQuestion(); });
      nextBtn.addEventListener('click', nextQuestion);
      nextQuestion();
    }

    /* ====================================================================
       TAB 3: GK GAMES ARENA (2 Upgraded Classics + 3 Brand-New Interactive Games)
       ==================================================================== */
    function renderGames() {
      stageArea.innerHTML = '';
      let gameCat = 'ALL';

      const topBar = U.el('div', { class: 'filter-bar', style: 'margin-bottom:16px;' });
      const gCatSel = U.el('select', { class: 'select-field', id: 'gk-games-cat' });
      gCatSel.appendChild(U.el('option', { value: 'ALL', text: 'All GK Categories (' + gk.categories.length + ')' }));
      gk.categories.forEach((c) => gCatSel.appendChild(U.el('option', { value: c, text: c })));
      topBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-games-cat', text: 'Filter Games by Category / श्रेणी चुनें' }), gCatSel]));
      const pairCountSel = U.el('select', { class: 'select-field', id: 'gk-pair-size' });
      pairCountSel.appendChild(U.el('option', { value: '5', text: '5 Pairs (Standard)' }));
      pairCountSel.appendChild(U.el('option', { value: '8', text: '8 Pairs (Pro Challenge)' }));
      topBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'gk-pair-size', text: 'Matcher Difficulty / स्तर' }), pairCountSel]));
      const refreshAllBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Refresh All 8 Games' });
      topBar.appendChild(refreshAllBtn);
      stageArea.appendChild(topBar);

      let focusedGame = 'ALL';
      const gameDefs = [
        ['ALL', 'All 8 Games / सभी 8 खेल', ''],
        ['match', '1. Pair Matcher', 'gk-match'],
        ['scramble', '2. Scramble', 'gk-scramble'],
        ['odd', '3. Odd One Out', 'gk-odd'],
        ['cloze', '4. Fact Cloze', 'gk-cloze'],
        ['sprint', '5. Sprint 10', 'gk-sprint'],
        ['tf', '6. True/False Streak', 'gk-tf'],
        ['det', '7. Detective', 'gk-detective'],
        ['hang', '8. Secret Hangman', 'gk-hangman']
      ];
      const switcherBar = U.el('div', { class: 'game-switcher-strip no-print', id: 'gk-game-switcher', role: 'tablist', 'aria-label': 'GK games selector' });
      stageArea.appendChild(switcherBar);

      const grid = U.el('div', { class: 'grid-2' });
      stageArea.appendChild(grid);

      function renderSwitcher() {
        const P = global.GrammarProgress;
        switcherBar.innerHTML = '';
        gameDefs.forEach(([id, label, scoreKey]) => {
          const hs = (scoreKey && P && P.getHighScore) ? P.getHighScore(scoreKey) : null;
          const btn = U.el('button', {
            type: 'button',
            class: 'game-switch-btn' + (focusedGame === id ? ' is-active' : ''),
            'data-gk-switch': id
          }, [
            U.el('span', { text: label }),
            (hs && hs.bestScore > 0) ? U.el('span', { class: 'highscore-badge', text: '🏆 ' + hs.bestScore }) : null
          ]);
          btn.addEventListener('click', () => {
            focusedGame = id;
            renderSwitcher();
            applyGameFocus();
          });
          switcherBar.appendChild(btn);
        });
      }

      function applyGameFocus() {
        Array.from(grid.children).forEach((card) => {
          const gKey = card.dataset.gameKey;
          const show = focusedGame === 'ALL' || focusedGame === gKey;
          card.hidden = !show;
          if (focusedGame !== 'ALL' && show) {
            card.style.gridColumn = '1 / -1';
          } else if (gKey === 'hang') {
            card.style.gridColumn = '1 / -1';
          } else {
            card.style.gridColumn = '';
          }
        });
      }

      function recordGkScore(scoreKey, scoreVal, streakVal) {
        if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
          global.GrammarProgress.recordHighScore(scoreKey, scoreVal, streakVal || 0);
          renderSwitcher();
        }
      }

      renderSwitcher();

      function buildFilteredPool(arr, fallbackArr) {
        if (gameCat === 'ALL') return arr;
        const sub = arr.filter((x) => x.category === gameCat);
        return sub.length ? sub : (fallbackArr || arr);
      }

      function paintGames() {
        grid.innerHTML = '';

        // ------------------------------------------------------------------
        // GAME 1 (Upgraded): GK Pair Matcher Game (Score, Mistakes & Streak)
        // ------------------------------------------------------------------
        const matchCard = U.el('section', { class: 'card' });
        matchCard.appendChild(U.bilingualHeading('h2', { en: '1. GK Pair Matcher Game', hi: '1. सामान्य ज्ञान जोड़ी मिलाएँ' }));
        const matchWrap = U.el('div');
        matchCard.appendChild(matchWrap);
        let pairRoundsWon = 0;

        function startPairRound() {
          matchWrap.innerHTML = '';
          const pool = buildFilteredPool(gk.matchPairs, gk.matchPairs);
          const pairLim = parseInt(pairCountSel.value, 10) || 5;
          const roundPairs = U.shuffleArray(pool).slice(0, pairLim);
          let selectedLeft = null;
          let matched = 0;
          let misses = 0;

          const matchStatus = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:10px;', text: 'Tap Clue on left → Match on right (0/' + roundPairs.length + ') · Rounds Won: ' + pairRoundsWon });
          const cols = U.el('div', { class: 'grid-2' });
          const leftCol = U.el('div', { class: 'option-list' });
          const rightCol = U.el('div', { class: 'option-list' });

          roundPairs.forEach((pr) => {
            const lb = U.el('button', { type: 'button', class: 'option-btn', text: pr.left + (pr.hintHi ? ' (' + pr.hintHi + ')' : '') });
            lb.addEventListener('click', () => {
              if (lb.disabled) return;
              leftCol.querySelectorAll('.option-btn').forEach((x) => x.classList.remove('is-selected'));
              lb.classList.add('is-selected');
              selectedLeft = { pair: pr, btn: lb };
            });
            leftCol.appendChild(lb);
          });

          U.shuffleArray(roundPairs).forEach((pr) => {
            const rb = U.el('button', { type: 'button', class: 'option-btn', text: pr.right });
            rb.addEventListener('click', () => {
              if (rb.disabled || !selectedLeft) return;
              if (selectedLeft.pair.right === pr.right) {
                selectedLeft.btn.classList.remove('is-selected');
                selectedLeft.btn.classList.add('is-correct');
                selectedLeft.btn.disabled = true;
                rb.classList.add('is-correct');
                rb.disabled = true;
                matched += 1;
                selectedLeft = null;
                if (matched === roundPairs.length) {
                  pairRoundsWon += 1;
                  matchStatus.className = 'badge badge-success';
                  matchStatus.textContent = 'All 5 Matched! Misses: ' + misses + ' · Rounds Won: ' + pairRoundsWon + ' 🎉';
                } else {
                  matchStatus.textContent = 'Matched ' + matched + ' / ' + roundPairs.length + ' · Misses: ' + misses;
                }
              } else {
                misses += 1;
                rb.classList.add('is-wrong');
                matchStatus.textContent = 'Matched ' + matched + ' / ' + roundPairs.length + ' · Misses: ' + misses;
                setTimeout(() => rb.classList.remove('is-wrong'), 500);
              }
            });
            rightCol.appendChild(rb);
          });

          cols.appendChild(leftCol);
          cols.appendChild(rightCol);
          matchWrap.appendChild(matchStatus);
          matchWrap.appendChild(cols);
          matchWrap.appendChild(U.el('button', {
            type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Play New Pair Round ↻',
            onClick: startPairRound
          }));
        }
        startPairRound();

        // ------------------------------------------------------------------
        // GAME 2 (Upgraded): GK Word Scramble (Clickable Letter Tiles + Hint + Streak)
        // ------------------------------------------------------------------
        const scramCard = U.el('section', { class: 'card' });
        scramCard.appendChild(U.bilingualHeading('h2', { en: '2. GK Word Scramble (Tiles + Hint)', hi: '2. सामान्य ज्ञान शब्द पहेली' }));
        const scramWrap = U.el('div');
        scramCard.appendChild(scramWrap);
        let scramScore = 0;

        function startScramRound() {
          scramWrap.innerHTML = '';
          const pool = buildFilteredPool(gk.scrambleTerms, gk.scrambleTerms);
          const term = pool[Math.floor(Math.random() * pool.length)];
          let letters = U.shuffleArray(term.word.split(''));
          if (letters.join('') === term.word) letters.reverse();

          const scBadge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: (term.category || 'GK') + ' · Solved: ' + scramScore });
          scramWrap.appendChild(scBadge);
          scramWrap.appendChild(U.bilingualPair({ en: 'Clue: ' + term.hintEn, hi: 'संकेत: ' + term.hintHi }, { noExpand: true }));

          const tray = U.el('div', { class: 'chip-tray', style: 'justify-content:center; gap:6px; flex-wrap:wrap; margin:10px 0;' });
          const inp = U.el('input', { type: 'text', class: 'input-field', placeholder: 'Tap letter tiles or type GK answer...', style: 'text-transform:uppercase; font-weight:700; letter-spacing:2px;' });
          const scramFb = U.el('div', { style: 'margin-top:8px;' });

          letters.forEach((ch) => {
            const tileBtn = U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-outline',
              style: 'min-width:34px; font-weight:800; font-size:1rem;',
              text: ch
            });
            tileBtn.addEventListener('click', () => {
              inp.value = (inp.value + ch).toUpperCase();
              tileBtn.disabled = true;
            });
            tray.appendChild(tileBtn);
          });

          function evaluateScram() {
            const ok = inp.value.trim().toUpperCase() === term.word;
            if (ok) scramScore += 1;
            scBadge.textContent = (term.category || 'GK') + ' · Solved: ' + scramScore;
            if (ok) recordGkScore('gk-scramble', scramScore, 0);
            scramFb.innerHTML = '';
            scramFb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Answer: ' + term.word, ok ? 'सही!' : 'सही उत्तर: ' + term.word, ok ? 'check' : 'warning',
              U.bilingualPair({ en: term.word + ' — ' + term.hintEn, hi: term.hintHi }, { noExpand: true })));
          }

          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') evaluateScram(); });

          const checkBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: 'Check GK Word', onClick: evaluateScram });
          const hintBtn = U.el('button', {
            type: 'button', class: 'btn btn-sm btn-outline', text: 'Hint (1st Letter)',
            onClick: () => {
              const cur = inp.value.trim();
              const nextLen = Math.min(term.word.length, cur.length + 1);
              inp.value = term.word.slice(0, nextLen);
            }
          });
          const clearBtn = U.el('button', {
            type: 'button', class: 'btn btn-sm btn-outline', text: 'Clear',
            onClick: () => {
              inp.value = '';
              tray.querySelectorAll('button').forEach((b) => { b.disabled = false; });
            }
          });
          const backBtn = U.el('button', {
            type: 'button', class: 'btn btn-sm btn-outline', text: '⌫ Backspace',
            onClick: () => {
              const val = inp.value;
              if (!val.length) return;
              const removed = val.slice(-1);
              inp.value = val.slice(0, -1);
              const disBtns = Array.from(tray.querySelectorAll('button:disabled'));
              const matchBtn = disBtns.reverse().find((b) => b.textContent === removed);
              if (matchBtn) matchBtn.disabled = false;
            }
          });
          const nextScBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-amber', text: 'New Term →', onClick: startScramRound });

          scramWrap.appendChild(tray);
          scramWrap.appendChild(inp);
          scramWrap.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [checkBtn, hintBtn, backBtn, clearBtn, nextScBtn]));
          scramWrap.appendChild(scramFb);
        }
        startScramRound();

        // ------------------------------------------------------------------
        // GAME 3 (Brand New!): GK Odd One Out Challenge (बेमेल पहचानें खेल)
        // ------------------------------------------------------------------
        const oddCard = U.el('section', { class: 'card' });
        oddCard.appendChild(U.bilingualHeading('h2', { en: '3. GK Odd One Out Challenge', hi: '3. बेमेल (असंगत) पहचानें खेल' }));
        const oddWrap = U.el('div');
        oddCard.appendChild(oddWrap);
        let oddScore = 0;
        let oddPlayed = 0;

        function buildOddSet() {
          const bankList = buildFilteredPool(gk.oddOneOutBank || [], []);
          if (bankList.length && Math.random() < 0.55) {
            return bankList[Math.floor(Math.random() * bankList.length)];
          }
          // Dynamic 3-from-Category + 1-from-Other-Category challenge from 1,000+ MatchPairs
          const targetCat = gameCat === 'ALL'
            ? gk.categories[Math.floor(Math.random() * gk.categories.length)]
            : gameCat;
          const samePairs = U.shuffleArray(gk.matchPairs.filter((p) => p.category === targetCat));
          const diffPairs = U.shuffleArray(gk.matchPairs.filter((p) => p.category !== targetCat));
          if (samePairs.length >= 3 && diffPairs.length >= 1) {
            const three = samePairs.slice(0, 3).map((x) => x.right);
            const outsider = diffPairs[0];
            if (!three.includes(outsider.right)) {
              const combined = three.map((v) => ({ val: v, isOdd: false }));
              combined.push({ val: outsider.right, isOdd: true });
              const mixed = U.shuffleArray(combined);
              return {
                category: targetCat,
                promptEn: 'Spot the item that does NOT belong to "' + targetCat + '":',
                promptHi: 'उस एक विकल्प को पहचानें जो "' + targetCat + '" से संबंधित नहीं है:',
                options: mixed.map((m) => m.val),
                oddIdx: mixed.findIndex((m) => m.isOdd),
                reasonEn: '"' + outsider.right + '" belongs to ' + outsider.category + ' (' + outsider.left + '), whereas the other three belong to ' + targetCat + '.',
                reasonHi: '"' + outsider.right + '" का संबंध ' + outsider.category + ' (' + (outsider.hintHi || outsider.left) + ') से है।'
              };
            }
          }
          return (gk.oddOneOutBank && gk.oddOneOutBank[0]) || null;
        }

        function startOddRound() {
          oddWrap.innerHTML = '';
          const item = buildOddSet();
          if (!item) return;
          const stBadge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: 'Score: ' + oddScore + ' / ' + oddPlayed });
          oddWrap.appendChild(stBadge);
          oddWrap.appendChild(U.bilingualPair({ en: item.promptEn, hi: item.promptHi }, { noExpand: true }));

          const optsBox = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;

          item.options.forEach((opt, i) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              oddPlayed += 1;
              const ok = i === item.oddIdx;
              if (ok) oddScore += 1;
              stBadge.textContent = 'Score: ' + oddScore + ' / ' + oddPlayed;
              if (ok) recordGkScore('gk-odd', oddScore, 0);
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) optsBox.querySelectorAll('.option-btn')[item.oddIdx].classList.add('is-correct');
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact Spot!' : 'Odd One: ' + item.options[item.oddIdx], ok ? 'बिल्कुल सही!' : 'सही बेमेल: ' + item.options[item.oddIdx], ok ? 'check' : 'warning',
                U.bilingualPair({ en: item.reasonEn, hi: item.reasonHi }, { noExpand: true })));
            });
            optsBox.appendChild(b);
          });

          oddWrap.appendChild(optsBox);
          oddWrap.appendChild(fb);
          oddWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Next Odd-One-Out →', onClick: startOddRound }));
        }
        startOddRound();

        // ------------------------------------------------------------------
        // GAME 4 (Brand New!): GK Fact Builder (Fill-in-the-Blank Match Sprint)
        // ------------------------------------------------------------------
        const clozeCard = U.el('section', { class: 'card' });
        clozeCard.appendChild(U.bilingualHeading('h2', { en: '4. GK Fact Builder (Missing Blank)', hi: '4. रिक्त स्थान सामान्य ज्ञान पहेली' }));
        const clozeWrap = U.el('div');
        clozeCard.appendChild(clozeWrap);
        let clScore = 0;
        let clStreak = 0;

        function startClozeRound() {
          clozeWrap.innerHTML = '';
          const pool = buildFilteredPool(gk.matchPairs, gk.matchPairs);
          const target = pool[Math.floor(Math.random() * pool.length)];
          const sameCatRights = Array.from(new Set(pool.map((x) => x.right))).filter((v) => v !== target.right);
          const fallbackRights = Array.from(new Set(gk.matchPairs.map((x) => x.right))).filter((v) => v !== target.right);
          const distPool = sameCatRights.length >= 3 ? sameCatRights : fallbackRights;
          const choices = U.shuffleArray([target.right].concat(U.shuffleArray(distPool).slice(0, 3)));
          const ansIdx = choices.indexOf(target.right);

          const clBadge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: (target.category || 'GK') + ' · Correct: ' + clScore + ' · Streak: ' + clStreak });
          clozeWrap.appendChild(clBadge);
          clozeWrap.appendChild(U.bilingualPair({
            en: 'Complete: "' + target.left + ' = ____"',
            hi: 'पूरा करें (' + (target.hintHi || target.left) + '): "' + target.left + ' = ____"'
          }, { noExpand: true }));

          const optsBox = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;

          choices.forEach((opt, i) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = i === ansIdx;
              if (ok) { clScore += 1; clStreak += 1; } else { clStreak = 0; }
              clBadge.textContent = (target.category || 'GK') + ' · Correct: ' + clScore + ' · Streak: ' + clStreak;
              if (ok) recordGkScore('gk-cloze', clScore, clStreak);
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) optsBox.querySelectorAll('.option-btn')[ansIdx].classList.add('is-correct');
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Fact Built!' : 'Correct Fact: ' + target.right, ok ? 'शाबाश!' : 'सही तथ्य: ' + target.right, ok ? 'check' : 'warning',
                U.bilingualPair({ en: target.left + ' → ' + target.right, hi: (target.hintHi || target.left) + ' → ' + target.right }, { noExpand: true })));
            });
            optsBox.appendChild(b);
          });

          clozeWrap.appendChild(optsBox);
          clozeWrap.appendChild(fb);
          clozeWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Next Fact Blank →', onClick: startClozeRound }));
        }
        startClozeRound();

        // ------------------------------------------------------------------
        // GAME 5 (Brand New!): GK Rapid-Fire 10-Question Sprint (Spanning Full Width)
        // ------------------------------------------------------------------
        const sprintCard = U.el('section', { class: 'card', style: 'grid-column: 1 / -1;' });
        sprintCard.appendChild(U.bilingualHeading('h2', { en: '5. GK Rapid-Fire 10-Question Sprint', hi: '5. सामान्य ज्ञान 10-प्रश्न तेज़ चुनौती' }));
        const sprintWrap = U.el('div', { id: 'gk-sprint-arena' });
        sprintCard.appendChild(sprintWrap);

        function startSprint() {
          const pool = U.shuffleArray(buildFilteredPool(gk.questions, gk.questions)).slice(0, 10);
          let qIdx = 0;
          let spScore = 0;

          function renderSprintQ() {
            sprintWrap.innerHTML = '';
            if (qIdx >= pool.length) {
              const pct = Math.round((spScore / Math.max(1, pool.length)) * 100);
              sprintWrap.appendChild(U.semanticPanel(pct >= 70 ? 'success' : 'info',
                'Sprint Complete! Score: ' + spScore + ' / ' + pool.length + ' (' + pct + '%)',
                'चुनौती पूर्ण! आपका स्कोर: ' + spScore + ' / ' + pool.length,
                'award',
                U.bilingualPair({ en: 'Try another category or restart a fresh 10-question round!', hi: 'अन्य श्रेणी चुनें या नया 10-प्रश्न राउंड खेलें!' }, { noExpand: true })));
              sprintWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-primary', style: 'margin-top:10px;', text: 'Play New 10-Question Sprint ↻', onClick: startSprint }));
              return;
            }
            const cur = pool[qIdx];
            sprintWrap.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;' }, [
              U.el('span', { class: 'badge badge-primary', text: 'Question ' + (qIdx + 1) + ' / ' + pool.length + ' · ' + cur.category }),
              U.el('span', { class: 'badge badge-success', text: 'Sprint Score: ' + spScore })
            ]));
            sprintWrap.appendChild(U.bilingualHeading('h3', cur.question));
            const optGrid = U.el('div', { class: 'grid-2', style: 'margin-top:10px;' });
            const fb = U.el('div', { style: 'margin-top:10px;' });
            let locked = false;

            cur.options.forEach((opt, i) => {
              const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
              b.addEventListener('click', () => {
                if (locked) return;
                locked = true;
                const ok = i === cur.answer;
                if (ok) spScore += 1;
                if (ok) recordGkScore('gk-sprint', spScore, 0);
                b.classList.add(ok ? 'is-correct' : 'is-wrong');
                if (!ok) optGrid.querySelectorAll('.option-btn')[cur.answer].classList.add('is-correct');
                fb.innerHTML = '';
                fb.appendChild(U.bilingualPair(cur.explanation, { noExpand: true }));
                fb.appendChild(U.el('button', {
                  type: 'button', class: 'btn btn-sm btn-amber', style: 'margin-top:8px;',
                  text: qIdx + 1 < pool.length ? 'Next Question (' + (qIdx + 2) + '/10) →' : 'See Final Sprint Score →',
                  onClick: () => { qIdx += 1; renderSprintQ(); }
                }));
              });
              optGrid.appendChild(b);
            });
            sprintWrap.appendChild(optGrid);
            sprintWrap.appendChild(fb);
          }
          renderSprintQ();
        }
        startSprint();

        // ------------------------------------------------------------------
        // GAME 6 (Brand New!): GK True / False Lightning Streak
        // ------------------------------------------------------------------
        const tfCard = U.el('section', { class: 'card' });
        tfCard.appendChild(U.bilingualHeading('h2', { en: '6. GK True/False Lightning Streak', hi: '6. सही-गलत तेज़ स्ट्रीक खेल' }));
        const tfWrap = U.el('div');
        tfCard.appendChild(tfWrap);
        let tfStreak = 0;
        let tfBest = 0;

        function startTFRound() {
          tfWrap.innerHTML = '';
          const pool = buildFilteredPool(gk.trueFalseBank, gk.trueFalseBank);
          const item = pool[Math.floor(Math.random() * pool.length)];
          const tfBadge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: (item.category || 'GK') + ' · Streak: ' + tfStreak + ' · Best: ' + tfBest });
          tfWrap.appendChild(tfBadge);
          tfWrap.appendChild(U.bilingualHeading('h3', { en: item.statementEn, hi: item.statementHi }));

          const row = U.el('div', { style: 'display:flex; gap:10px; flex-wrap:wrap; margin-top:10px;' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;

          [[true, 'True / सही ✓'], [false, 'False / गलत ✗']].forEach(([val, lbl]) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', style: 'width:auto; min-width:130px; text-align:center;', text: lbl });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = val === item.answer;
              if (ok) {
                tfStreak += 1;
                if (tfStreak > tfBest) tfBest = tfStreak;
                recordGkScore('gk-tf', tfBest, tfStreak);
              } else {
                tfStreak = 0;
              }
              tfBadge.textContent = (item.category || 'GK') + ' · Streak: ' + tfStreak + ' · Best: ' + tfBest;
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Streak Continues!' : 'Streak Reset', ok ? 'सही जवाब!' : 'सही तथ्य देखें', ok ? 'check' : 'warning',
                U.bilingualPair({ en: item.reasonEn, hi: item.reasonHi }, { noExpand: true })));
            });
            row.appendChild(b);
          });
          tfWrap.appendChild(row);
          tfWrap.appendChild(fb);
          tfWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Next Statement →', onClick: startTFRound }));
        }
        startTFRound();

        // ------------------------------------------------------------------
        // GAME 7 (Brand New!): GK Category Detective (28 Categories)
        // ------------------------------------------------------------------
        const detCard = U.el('section', { class: 'card' });
        detCard.appendChild(U.bilingualHeading('h2', { en: '7. GK Category Detective', hi: '7. सामान्य ज्ञान श्रेणी पहचानें' }));
        const detWrap = U.el('div');
        detCard.appendChild(detWrap);
        let detScore = 0;
        let detTotal = 0;

        function startDetectiveRound() {
          detWrap.innerHTML = '';
          const p = gk.matchPairs[Math.floor(Math.random() * gk.matchPairs.length)];
          const rightCat = p.category || 'India GK & Heritage';
          const otherCats = U.shuffleArray(gk.categories.filter((c) => c !== rightCat)).slice(0, 3);
          const choices = U.shuffleArray([rightCat].concat(otherCats));
          const ansIdx = choices.indexOf(rightCat);

          const detBadge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: 'Detective Score: ' + detScore + ' / ' + detTotal });
          detWrap.appendChild(detBadge);
          detWrap.appendChild(U.bilingualPair({
            en: 'Which GK Category covers: "' + p.left + ' → ' + p.right + '"?',
            hi: 'पहचानें कि यह तथ्य किस GK श्रेणी से है: "' + (p.hintHi || p.left) + ' → ' + p.right + '"?'
          }, { noExpand: true }));

          const optBox = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;

          choices.forEach((opt, i) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              detTotal += 1;
              const ok = i === ansIdx;
              if (ok) detScore += 1;
              detBadge.textContent = 'Detective Score: ' + detScore + ' / ' + detTotal;
              if (ok) recordGkScore('gk-detective', detScore, 0);
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) optBox.querySelectorAll('.option-btn')[ansIdx].classList.add('is-correct');
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Case Solved!' : 'Category: ' + rightCat, ok ? 'सही पहचान!' : 'सही श्रेणी: ' + rightCat, ok ? 'check' : 'warning',
                U.bilingualPair({ en: p.left + ' → ' + p.right + ' (' + rightCat + ')', hi: (p.hintHi || p.left) + ' → ' + p.right }, { noExpand: true })));
            });
            optBox.appendChild(b);
          });
          detWrap.appendChild(optBox);
          detWrap.appendChild(fb);
          detWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Next Mystery Clue →', onClick: startDetectiveRound }));
        }
        startDetectiveRound();

        // ------------------------------------------------------------------
        // GAME 8 (Brand New!): GK Secret Word Hangman (6 Lives + A-Z Keypad)
        // ------------------------------------------------------------------
        const hangCard = U.el('section', { class: 'card', style: 'grid-column: 1 / -1;' });
        hangCard.appendChild(U.bilingualHeading('h2', { en: '8. GK Secret Word Hangman (अक्षर अनुमान खेल)', hi: '8. सामान्य ज्ञान गुप्त शब्द अनुमान खेल' }));
        const hangWrap = U.el('div', { id: 'gk-hangman-arena' });
        hangCard.appendChild(hangWrap);
        let hangWins = 0;

        function startHangman() {
          hangWrap.innerHTML = '';
          const pool = buildFilteredPool(gk.scrambleTerms, gk.scrambleTerms);
          const item = pool[Math.floor(Math.random() * pool.length)];
          const word = item.word;
          const guessed = new Set();
          let lives = 6;

          const statusEl = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: (item.category || 'GK') + ' · Lives Left: ' + lives + ' / 6 · Wins: ' + hangWins });
          const wordBox = U.el('div', { style: 'font-size:1.35rem; font-weight:800; letter-spacing:0.28em; text-align:center; margin:12px 0; color:var(--primary);' });
          const keyGrid = U.el('div', { class: 'az-pill-bar', style: 'justify-content:center; gap:5px;' });
          const fb = U.el('div', { style: 'margin-top:10px;' });

          function renderWord() {
            const masked = word.split('').map((c) => (guessed.has(c) ? c : '_')).join(' ');
            wordBox.textContent = masked;
            return !masked.includes('_');
          }

          hangWrap.appendChild(statusEl);
          hangWrap.appendChild(U.bilingualPair({ en: 'Clue: ' + item.hintEn, hi: 'संकेत: ' + item.hintHi }, { noExpand: true }));
          hangWrap.appendChild(wordBox);
          renderWord();

          'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ltr) => {
            const kb = U.el('button', { type: 'button', class: 'az-pill', text: ltr, style: 'min-width:34px; text-align:center;' });
            kb.addEventListener('click', () => {
              if (kb.disabled || lives <= 0) return;
              kb.disabled = true;
              guessed.add(ltr);
              if (word.includes(ltr)) {
                kb.classList.add('is-active');
                const won = renderWord();
                if (won) {
                  hangWins += 1;
                  recordGkScore('gk-hangman', hangWins, 0);
                  statusEl.className = 'badge badge-success';
                  statusEl.textContent = 'Solved! ' + word + ' · Wins: ' + hangWins + ' 🎉';
                  keyGrid.querySelectorAll('button').forEach((b) => { b.disabled = true; });
                  fb.innerHTML = '';
                  fb.appendChild(U.semanticPanel('success', 'You guessed: ' + word, 'शाबाश! सही उत्तर: ' + word, 'check',
                    U.bilingualPair({ en: item.hintEn, hi: item.hintHi }, { noExpand: true })));
                }
              } else {
                lives -= 1;
                kb.style.opacity = '0.35';
                statusEl.textContent = (item.category || 'GK') + ' · Lives Left: ' + lives + ' / 6 · Wins: ' + hangWins;
                if (lives <= 0) {
                  wordBox.textContent = word.split('').join(' ');
                  statusEl.className = 'badge badge-warning';
                  statusEl.textContent = 'Out of Lives! Answer: ' + word;
                  keyGrid.querySelectorAll('button').forEach((b) => { b.disabled = true; });
                  fb.innerHTML = '';
                  fb.appendChild(U.semanticPanel('mistake', 'Secret Word was: ' + word, 'सही शब्द: ' + word, 'warning',
                    U.bilingualPair({ en: item.hintEn, hi: item.hintHi }, { noExpand: true })));
                }
              }
            });
            keyGrid.appendChild(kb);
          });

          hangWrap.appendChild(keyGrid);
          hangWrap.appendChild(fb);
          hangWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Play New Secret Word ↻', onClick: startHangman }));
        }
        startHangman();

        matchCard.dataset.gameKey = 'match';
        scramCard.dataset.gameKey = 'scramble';
        oddCard.dataset.gameKey = 'odd';
        clozeCard.dataset.gameKey = 'cloze';
        sprintCard.dataset.gameKey = 'sprint';
        tfCard.dataset.gameKey = 'tf';
        detCard.dataset.gameKey = 'det';
        hangCard.dataset.gameKey = 'hang';
        grid.appendChild(matchCard);
        grid.appendChild(scramCard);
        grid.appendChild(oddCard);
        grid.appendChild(clozeCard);
        grid.appendChild(sprintCard);
        grid.appendChild(tfCard);
        grid.appendChild(detCard);
        grid.appendChild(hangCard);
        applyGameFocus();
      }

      gCatSel.addEventListener('change', () => { gameCat = gCatSel.value; paintGames(); });
      pairCountSel.addEventListener('change', paintGames);
      refreshAllBtn.addEventListener('click', paintGames);
      paintGames();
    }

    function renderActiveTab() {
      if (activeTab === 'study') renderStudy();
      else if (activeTab === 'quiz') renderQuiz();
      else renderGames();
    }

    renderActiveTab();
  }

  global.GrammarGKHub = {
    renderGKHub
  };
})(window);
