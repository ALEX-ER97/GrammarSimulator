/* ==========================================================================
   GrammarSimulator — Educational Grammar Games (Untimed/Calm & Timed Modes)
   ========================================================================== */
(function (global) {
  'use strict';

  const GAMES = [
    { id: 'wordpath-quest', title: { en: 'WordPath Quest (Levels & Hearts)', hi: 'शब्द-पथ क्वेस्ट (लेवल व हार्ट्स)' }, desc: { en: '12-unit level path, 5 Hearts, XP & Streak mixing Meaning MCQ, V1–V2–V3, Missing-Letter Spelling, Letter Tiles, Audio & Match Pairs from 2.67L+ entries!', hi: '12-लेवल पाथ, 5 Hearts, XP व Streak के साथ एक ही राउंड में शब्दार्थ, V1–V2–V3, वर्तनी, लेटर टाइल्स, ऑडियो व जोड़ी मिलान!' } },
    { id: 'quest', title: { en: 'Grammar Quest', hi: 'व्याकरण यात्रा (क्वेस्ट)' }, desc: { en: 'Complete progressive stages from nouns and articles to clauses.', hi: 'संज्ञा और आर्टिकल से लेकर उपवाक्यों तक क्रमिक चरण पूरे करें।' } },
    { id: 'detective', title: { en: 'Tense Detective', hi: 'काल जासूस (टेंस डिटेक्टिव)' }, desc: { en: 'Read time clues and context to pick the accurate verb form.', hi: 'समय के संकेतों और संदर्भ को देखकर सही क्रिया रूप चुनें।' } },
    { id: 'sorting', title: { en: 'Grammar Sorting', hi: 'व्याकरण वर्गीकरण' }, desc: { en: 'Classify words into parts of speech or countability categories.', hi: 'शब्दों को संज्ञा, क्रिया, विशेषण या गणनीय/अगणनीय में बाँटें।' } },
    { id: 'error-hunter', title: { en: 'Error Hunter', hi: 'त्रुटि खोजक' }, desc: { en: 'Find and fix common English grammar mistakes in real sentences.', hi: 'वास्तविक वाक्यों में सामान्य व्याकरण त्रुटियों को पहचानें और सुधारें।' } },
    { id: 'word-order', title: { en: 'Word Order Builder', hi: 'शब्द-क्रम चुनौती' }, desc: { en: 'Arrange scrambled English words into natural SVO or question order.', hi: 'बिखरे शब्दों को सही अंग्रेज़ी वाक्य क्रम में व्यवस्थित करें।' } },
    { id: 'clause-connect', title: { en: 'Clause Connect', hi: 'उपवाक्य संयोजक' }, desc: { en: 'Choose the right conjunction to express reason, contrast, or condition.', hi: 'कारण, विरोध या शर्त दिखाने के लिए सही संयोजक चुनें।' } },
    { id: 'helping-verb', title: { en: 'Helping Verb Hero', hi: 'सहायक क्रिया चैंपियन' }, desc: { en: 'Master is/am/are, was/were, do/does/did, has/have/had, and modals.', hi: 'सहायक क्रियाओं (Be, Do, Have, Modals) और संक्षिप्त रूपों का सटीक अभ्यास।' } },
    { id: 'vocab-match', title: { en: 'Vocab & Idiom Sprint', hi: 'शब्दावली व मुहावरा खेल' }, desc: { en: 'Play fresh rounds matching Hindi meanings, idioms, and V1-V2-V3 verb forms.', hi: 'शब्दार्थ, मुहावरों और V1-V2-V3 क्रिया रूपों के साथ नए राउंड खेलें।' } },
    { id: 'synonym-duel', title: { en: 'Synonym & Antonym Duel', hi: 'पर्यायवाची व विलोम द्वंद्व' }, desc: { en: 'Pick the closest synonym or exact opposite from 1,680+ synonyms & 2,048+ antonyms.', hi: '1,680+ समानार्थी और 2,048+ विलोम शब्दों में से सटीक जोड़ी पहचानें।' } },
    { id: 'tense-flip', title: { en: 'Tense Time-Machine', hi: 'काल समय-यात्रा खेल' }, desc: { en: 'Spot the exact tense out of 12 tenses from real flagged bilingual sentences.', hi: '7,400+ द्विभाषी वाक्यों से सभी 12 कालों की सटीक पहचान करें।' } },
    { id: 'dictation', title: { en: 'Audio Dictation Challenge', hi: 'श्रुतलेख (सुनकर लिखें)' }, desc: { en: 'Listen to English words, verbs, or sentences and type the exact spelling.', hi: 'अंग्रेज़ी शब्द, क्रिया या वाक्य सुनकर सही वर्तनी टाइप करें।' } },
    { id: 'translation-lab', title: { en: 'Hindi → English Sandbox', hi: 'अनुवाद अभ्यास प्रयोगशाला' }, desc: { en: 'Translate Hindi sentences into English with instant rule-based Tense, Article & S-V checks.', hi: 'हिंदी वाक्यों का अंग्रेज़ी अनुवाद लिखें और तुरंत नियम-आधारित जाँच पाएँ।' } },
    { id: 'spelling-fixer', title: { en: 'Spelling & Word-Mistake Fixer', hi: 'वर्तनी और गलत शब्द सुधार खेल' }, desc: { en: 'Master tricky English spellings, fill missing letters, and fix misspelled or confused words in sentences.', hi: 'कठिन अंग्रेज़ी वर्तनी पहचानें, छूटे अक्षर भरें और वाक्यों में गलत शब्द सुधारें।' } },
    { id: 'spot-error', title: { en: 'Spot-the-Error (A/B/C/D)', hi: 'प्रतियोगी परीक्षा त्रुटि पहचान (A/B/C/D)' }, desc: { en: 'Find the grammatical error across split clauses (A/B/C/D) just like SSC, Banking & Board exams.', hi: 'SSC, Banking और बोर्ड परीक्षाओं की तरह (A/B/C/D) भागों में से त्रुटि पहचानें।' } },
    { id: 'pass-play', title: { en: '2-Player Pass & Play Battle', hi: '2-खिलाड़ी आमने-सामने मुकाबला' }, desc: { en: 'Compete turn-by-turn with a friend on the same phone or laptop across 10 quick questions.', hi: 'एक ही फ़ोन या लैपटॉप पर दो मित्र बारी-बारी से 10 सवालों का मुकाबला खेलें।' } },
    { id: 'speaking-mic', title: { en: 'Speaking Mic Pronunciation Lab', hi: 'बोलकर उच्चारण जाँच खेल' }, desc: { en: 'Speak English sentences into your microphone (or type fallback) to test word-by-word accuracy.', hi: 'अंग्रेज़ी वाक्य बोलकर या लिखकर तुरंत शब्दों की सटीकता प्रतिशत देखें।' } }
  ];

  function getAllGames() {
    const arcade = (global.GrammarGamesArcade && global.GrammarGamesArcade.ARCADE_GAMES) || [];
    return GAMES.concat(arcade);
  }

  let gameState = {
    difficulty: 'all',
    mode: 'endless',
    cat: 'all',
    search: ''
  };
  let activeTimerId = null;

  const GAME_CAT_MAP = {
    'wordpath-quest': 'vocab',
    quest: 'grammar', detective: 'grammar', sorting: 'grammar', 'error-hunter': 'grammar', 'word-order': 'grammar',
    'clause-connect': 'grammar', 'helping-verb': 'grammar', 'tense-flip': 'grammar', 'spot-error': 'grammar',
    'vocab-match': 'vocab', 'synonym-duel': 'vocab', 'spelling-fixer': 'vocab', 'translation-lab': 'vocab',
    hangman: 'vocab', 'word-search': 'vocab', 'memory-cards': 'vocab', 'idiom-phrasal': 'vocab', 'picture-quiz': 'vocab',
    'word-ladder': 'vocab', 'falling-words': 'vocab', 'connect-pairs': 'vocab', 'four-clues': 'vocab',
    'rapid-fire': 'brain', 'punctuation-doc': 'brain', 'para-jumble': 'brain', crossword: 'brain', 'pass-play': 'brain', 'spin-wheel': 'brain',
    dictation: 'speaking', 'speaking-mic': 'speaking', 'voice-challenge': 'speaking', 'voice-narration-flip': 'grammar'
  };

  function clearActiveTimer() {
    if (activeTimerId) {
      clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function scrollToGameArena(behavior) {
    const arena = document.getElementById('game-arena');
    if (!arena) return;
    const header = document.getElementById('app-header') || document.querySelector('.app-header');
    const offset = (header && header.getBoundingClientRect().height && !document.body.classList.contains('is-top-ribbon-hidden'))
      ? Math.round(header.getBoundingClientRect().height + 10)
      : 14;
    const y = Math.max(0, Math.round(arena.getBoundingClientRect().top + window.scrollY - offset));
    window.scrollTo({ top: y, behavior: behavior || 'smooth' });
    arena.classList.remove('is-arena-pulse');
    void arena.offsetWidth;
    arena.classList.add('is-arena-pulse');
  }

  function renderGamesHub(container, activeGameId) {
    const U = global.GrammarUtils;
    const settings = global.GrammarSettings.getSettings();
    const allGames = getAllGames();
    const chosen = activeGameId === 'duo-quest' ? 'wordpath-quest' : (activeGameId || 'wordpath-quest');
    const P = global.GrammarProgress;
    container.innerHTML = '';

    const header = U.el('div', { class: 'card games-hub-header' });
    const hTop = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;' });
    hTop.appendChild(U.bilingualHeading('h1', { en: 'Grammar Games & Arcade (' + allGames.length + ')', hi: 'व्याकरण खेल व आर्केड (' + allGames.length + ' खेल)' }));
    const hActions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' }, [
      U.el('button', {
        type: 'button',
        id: 'games-jump-arena-btn',
        class: 'btn btn-xs btn-primary',
        text: '🎮 Play Active Game',
        onClick: () => scrollToGameArena('smooth')
      }),
      U.el('button', {
        type: 'button',
        id: 'games-jump-catalog-btn',
        class: 'btn btn-xs btn-outline',
        text: '↓ All ' + allGames.length + ' Games',
        onClick: () => {
          const catSec = document.getElementById('games-catalog-section');
          if (catSec) catSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }),
      U.el('a', { href: '#/mock-exam', class: 'btn btn-xs btn-amber', text: '🎯 Mock Exam →' })
    ]);
    hTop.appendChild(hActions);
    header.appendChild(hTop);
    header.appendChild(U.bilingualPair({
      en: 'Calm Mode is ' + (settings.timedGames ? 'OFF (Timed 15s progress bar active)' : 'ON (Untimed, no stress)') + '. Pick any game below — it opens right here in the Live Game Arena!',
      hi: 'शांत मोड ' + (settings.timedGames ? 'बंद है (15-सेकंड टाइमर चालू)' : 'चालू है (बिना तनाव)') + '। कोई भी खेल चुनें — वह ठीक यहीं तुरंत खुलकर चलेगा।'
    }));

    // Controls bar: Difficulty + Endless / Round of 10 + Quick Timed Toggle
    const ctrlBar = U.el('div', { class: 'arcade-controls-bar no-print', id: 'games-controls-bar' });
    const diffWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px; align-items:center;' });
    diffWrap.appendChild(U.el('span', { style: 'font-size:0.78rem; font-weight:800; color:var(--text-secondary);', text: 'Difficulty:' }));
    [['all', 'All'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']].forEach(([val, lbl]) => {
      diffWrap.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (gameState.difficulty === val ? 'btn-primary' : 'btn-outline'),
        'data-gdiff': val,
        text: lbl,
        onClick: () => { gameState.difficulty = val; renderGamesHub(container, activeGameId); }
      }));
    });
    ctrlBar.appendChild(diffWrap);

    const modeWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px; align-items:center;' });
    [['endless', '∞ Endless'], ['round10', '🎯 Round of 10']].forEach(([val, lbl]) => {
      modeWrap.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (gameState.mode === val ? 'btn-primary' : 'btn-outline'),
        'data-gmode': val,
        text: lbl,
        onClick: () => { gameState.mode = val; renderGamesHub(container, activeGameId); }
      }));
    });
    modeWrap.appendChild(U.el('button', {
      type: 'button',
      id: 'games-timed-toggle-btn',
      class: 'btn btn-xs ' + (settings.timedGames ? 'btn-amber' : 'btn-outline'),
      text: settings.timedGames ? '⏱️ 15s Timer: ON' : '😌 Calm Mode: ON',
      onClick: () => {
        global.GrammarSettings.updateSetting('timedGames', !settings.timedGames);
        renderGamesHub(container, activeGameId);
      }
    }));
    ctrlBar.appendChild(modeWrap);
    header.appendChild(ctrlBar);

    // Category Filter Tabs + Search Input (updates catalog in-place so typing never loses focus!)
    const catRow = U.el('div', { class: 'az-pill-bar no-print', id: 'games-cat-filter-bar', style: 'margin-top:8px;' });
    [['all', 'All (' + allGames.length + ')'], ['grammar', 'Grammar'], ['vocab', 'Vocab & Spelling'], ['brain', 'Brain & Speed'], ['speaking', 'Listening & Voice'], ['pinned', '★ Pinned']].forEach(([cid, clbl]) => {
      catRow.appendChild(U.el('button', {
        type: 'button',
        class: 'az-pill' + (gameState.cat === cid ? ' is-active' : ''),
        'data-gcat': cid,
        text: clbl,
        onClick: () => {
          gameState.cat = cid;
          catRow.querySelectorAll('[data-gcat]').forEach((b) => b.classList.toggle('is-active', b.dataset.gcat === cid));
          renderCatalogGrid();
        }
      }));
    });
    const gSearch = U.el('input', {
      type: 'search',
      id: 'games-search-input',
      class: 'input-field',
      style: 'max-width:220px; min-height:34px; padding:4px 10px;',
      value: gameState.search,
      placeholder: 'Search ' + allGames.length + ' games...'
    });
    gSearch.addEventListener('input', U.debounce(() => {
      gameState.search = gSearch.value || '';
      renderCatalogGrid();
    }, 120));
    catRow.appendChild(gSearch);
    header.appendChild(catRow);
    container.appendChild(header);

    const switcher = U.el('div', { class: 'game-switcher-strip no-print', id: 'grammar-game-switcher', style: 'margin-top:12px;' });
    function paintSwitcher() {
      switcher.innerHTML = '';
      const pinSet = new Set(((P && P.getProgress && P.getProgress().pinnedGames) || []));
      allGames.forEach((g) => {
        const hs = P && P.getHighScore ? P.getHighScore('game-' + g.id) : null;
        const chip = U.el('a', {
          href: '#/games/' + g.id,
          class: 'game-switch-btn' + (chosen === g.id ? ' is-active' : ''),
          style: 'text-decoration:none;'
        }, [
          U.el('span', { text: (pinSet.has(g.id) ? '★ ' : '') + g.title.en }),
          (hs && hs.bestScore > 0) ? U.el('span', { class: 'highscore-badge', text: '🏆 ' + hs.bestScore }) : null
        ]);
        chip.addEventListener('click', (ev) => {
          const targetHash = '#/games/' + g.id;
          if ((window.location.hash || '#/games') === targetHash || (!activeGameId && g.id === 'wordpath-quest')) {
            ev.preventDefault();
            scrollToGameArena('smooth');
          }
        });
        switcher.appendChild(chip);
      });
      const activeChip = switcher.querySelector('.game-switch-btn.is-active');
      if (activeChip && activeChip.scrollIntoView) {
        setTimeout(() => {
          try {
            switcher.scrollLeft = Math.max(0, activeChip.offsetLeft - Math.round(switcher.clientWidth / 2 - activeChip.offsetWidth / 2));
          } catch (_) {}
        }, 20);
      }
    }
    paintSwitcher();
    container.appendChild(switcher);

    // LIVE GAME ARENA RIGHT AT THE TOP (immediately visible & playable!)
    const arena = U.el('section', { class: 'card games-live-arena', id: 'game-arena', style: 'margin-top:12px;' });
    renderGameArena(arena, chosen);
    container.appendChild(arena);

    // 33-Game Browse Catalog BELOW the active arena
    const catalogSec = U.el('section', { id: 'games-catalog-section', style: 'margin-top:16px; scroll-margin-top:76px;' });
    const catHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
      U.el('div', { style: 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;' }, [
        U.el('h2', { style: 'margin:0; font-size:1.1rem;', text: 'Browse All ' + allGames.length + ' Games / सभी खेल देखें' }),
        U.el('span', { class: 'badge badge-primary', id: 'games-catalog-count', text: 'Showing ' + allGames.length + '/' + allGames.length })
      ]),
      U.el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: '↑ Back to Active Game',
        onClick: () => scrollToGameArena('smooth')
      })
    ]);
    catalogSec.appendChild(catHead);
    const grid = U.el('div', { class: 'grid-3', id: 'games-catalog-grid', style: 'margin:0;' });
    catalogSec.appendChild(grid);
    container.appendChild(catalogSec);

    function renderCatalogGrid() {
      const pinnedSet = new Set(((P && P.getProgress && P.getProgress().pinnedGames) || []));
      const filteredGames = allGames.filter((g) => {
        if (gameState.cat === 'pinned' && !pinnedSet.has(g.id)) return false;
        if (gameState.cat !== 'all' && gameState.cat !== 'pinned' && GAME_CAT_MAP[g.id] !== gameState.cat) return false;
        if (gameState.search.trim()) {
          const ql = gameState.search.trim().toLowerCase();
          if (!(g.title.en + ' ' + g.title.hi + ' ' + g.desc.en).toLowerCase().includes(ql)) return false;
        }
        return true;
      }).sort((a, b) => (pinnedSet.has(b.id) ? 1 : 0) - (pinnedSet.has(a.id) ? 1 : 0));

      const countEl = document.getElementById('games-catalog-count');
      if (countEl) {
        countEl.textContent = filteredGames.length
          ? ('Showing ' + filteredGames.length + '/' + allGames.length)
          : ('No match — showing all ' + allGames.length);
      }

      grid.innerHTML = '';
      (filteredGames.length ? filteredGames : allGames).forEach((g) => {
        const hs = P && P.getHighScore ? P.getHighScore('game-' + g.id) : null;
        const isPin = pinnedSet.has(g.id);
        const card = U.el('div', { class: 'card', 'data-game-card': g.id, style: chosen === g.id ? 'border:2px solid var(--primary);' : '' });
        const cHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; gap:6px;' }, [
          U.bilingualHeading('h3', g.title),
          U.el('button', {
            type: 'button',
            class: 'btn btn-xs ' + (isPin ? 'btn-amber' : 'btn-outline'),
            title: 'Pin game to top',
            text: isPin ? '★' : '☆',
            onClick: () => {
              global.GrammarStorage.update((st) => {
                if (!Array.isArray(st.progress.pinnedGames)) st.progress.pinnedGames = [];
                if (st.progress.pinnedGames.includes(g.id)) st.progress.pinnedGames = st.progress.pinnedGames.filter((x) => x !== g.id);
                else st.progress.pinnedGames.push(g.id);
              });
              paintSwitcher();
              renderCatalogGrid();
            }
          })
        ]);
        card.appendChild(cHead);
        if (hs && hs.bestScore > 0) {
          card.appendChild(U.el('div', { class: 'highscore-badge', style: 'margin-bottom:6px;', text: '🏆 Best Score: ' + hs.bestScore + ' (' + hs.plays + ' plays)' }));
        }
        card.appendChild(U.bilingualPair(g.desc));
        const playBtn = U.el('a', {
          href: '#/games/' + g.id,
          'data-play-game': g.id,
          class: 'btn btn-sm ' + (chosen === g.id ? 'btn-primary' : 'btn-outline'),
          text: chosen === g.id ? '▶ Continue Playing / खेलें' : 'Play / खेलें'
        });
        playBtn.addEventListener('click', (ev) => {
          const targetHash = '#/games/' + g.id;
          if ((window.location.hash || '#/games') === targetHash || (!activeGameId && g.id === 'wordpath-quest')) {
            ev.preventDefault();
            scrollToGameArena('smooth');
          }
        });
        card.appendChild(U.el('div', { style: 'margin-top:12px;' }, [playBtn]));
        grid.appendChild(card);
      });
    }
    renderCatalogGrid();
  }

  function renderGameArena(arena, gameId) {
    const U = global.GrammarUtils;
    clearActiveTimer();
    arena.innerHTML = '';
    const allGames = getAllGames();
    const info = allGames.find((g) => g.id === gameId) || allGames[0];
    const headFlex = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
      U.bilingualHeading('h2', info.title),
      U.createBilingualAudioCell(info.title.en + '. ' + info.desc.en, info.title.hi + '। ' + info.desc.hi)
    ]);
    arena.appendChild(headFlex);
    if (info && info.desc) {
      arena.appendChild(U.bilingualPair(info.desc));
    }

    const settings = global.GrammarSettings.getSettings();
    if (settings.timedGames) {
      let secs = 15;
      const tHead = U.el('div', { style: 'display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700; color:var(--text-secondary); margin-top:6px;' }, [
        U.el('span', { text: '⏱️ 15s Round Pace Timer' }),
        U.el('span', { id: 'game-timer-sec', text: '15s' })
      ]);
      const tWrap = U.el('div', { class: 'game-timer-bar-wrap', id: 'game-timer-bar' });
      const tFill = U.el('div', { class: 'game-timer-bar-fill', style: 'width:100%;' });
      tWrap.appendChild(tFill);
      arena.appendChild(tHead);
      arena.appendChild(tWrap);

      activeTimerId = setInterval(() => {
        if (!document.getElementById('game-timer-bar')) { clearActiveTimer(); return; }
        secs = Math.max(0, secs - 1);
        tFill.style.width = Math.round((secs / 15) * 100) + '%';
        const secEl = document.getElementById('game-timer-sec');
        if (secEl) secEl.textContent = secs === 0 ? 'Time up! Take your time or refresh round.' : (secs + 's');
        if (secs === 0) clearActiveTimer();
      }, 1000);
    }

    if ((gameId === 'wordpath-quest' || gameId === 'duo-quest') && global.GrammarWordPathQuest && global.GrammarWordPathQuest.renderWordPathQuest) {
      global.GrammarWordPathQuest.renderWordPathQuest(arena);
      return;
    }

    if (global.GrammarGamesArcade && global.GrammarGamesArcade.ARCADE_GAMES.some((ag) => ag.id === gameId)) {
      global.GrammarGamesArcade.renderArcadeGame(arena, gameId, gameState);
      return;
    }

    if (global.GrammarPowerLab) {
      if (gameId === 'spot-error' && global.GrammarPowerLab.renderSpotErrorGame) {
        global.GrammarPowerLab.renderSpotErrorGame(arena);
        return;
      }
      if (gameId === 'pass-play' && global.GrammarPowerLab.renderPassAndPlayGame) {
        global.GrammarPowerLab.renderPassAndPlayGame(arena);
        return;
      }
      if (gameId === 'speaking-mic' && global.GrammarPowerLab.renderSpeakingMicGame) {
        global.GrammarPowerLab.renderSpeakingMicGame(arena);
        return;
      }
    }

    function pickByDifficultyAndShuffle(arr) {
      const d = gameState.difficulty;
      let filtered = d === 'all' ? arr : arr.filter((x) => x.difficulty === d);
      if (filtered.length < 2) filtered = arr;
      const count = gameState.mode === 'round10' ? Math.min(10, filtered.length) : Math.min(6, filtered.length);
      return U.shuffleArray(filtered).slice(0, count);
    }

    function mountDynamicActivitySet(rawItems, trackerId) {
      const chosen = pickByDifficultyAndShuffle(rawItems);
      const wrap = U.el('div');
      wrap.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin:8px 0;' }, [
        U.el('span', { class: 'badge badge-primary', text: 'Fresh Dynamic Set (' + chosen.length + ' items) · Difficulty: ' + gameState.difficulty.toUpperCase() }),
        U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', id: 'game-refresh-round-btn', text: '↻ New Fresh Questions', onClick: () => renderGameArena(arena, gameId) })
      ]));
      const setEl = global.GrammarActivityEngine.renderActivitySet(chosen, trackerId, false);
      let solvedWins = 0;
      setEl.addEventListener('click', () => {
        setTimeout(() => {
          const winsNow = setEl.querySelectorAll('.panel-success').length;
          if (winsNow > solvedWins) {
            solvedWins = winsNow;
            if (U.playSfx) U.playSfx('correct');
            if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
              global.GrammarProgress.recordHighScore(trackerId, solvedWins, solvedWins);
            }
            if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
              global.GrammarProgress.recordDailyActivity('games', 1);
            }
            if (solvedWins >= 10) U.toast('🏆 10-Streak Mastery Unlocked!', 'success');
          }
        }, 40);
      });
      wrap.appendChild(setEl);
      arena.appendChild(wrap);
    }

    if (gameId === 'quest') {
      const questions = [
        {
          id: 'gq-1', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Stage 1 (Foundations): Which sentence follows standard English word order?', hi: 'चरण 1: इनमें से कौन-सा वाक्य सही अंग्रेज़ी शब्द क्रम (SVO) में है?' },
          options: ['Aarav apples eats.', 'Aarav eats apples.', 'Eats Aarav apples.'],
          answer: 'Aarav eats apples.',
          explanation: { en: 'English statements follow Subject (Aarav) + Verb (eats) + Object (apples).', hi: 'अंग्रेज़ी वाक्यों में कर्ता + क्रिया + कर्म (SVO) क्रम होता है।' }
        },
        {
          id: 'gq-2', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Stage 2 (Articles & Nouns): Choose the correct phrase.', hi: 'चरण 2: सही वाक्यांश चुनें।' },
          options: ['an honest man', 'a honest man', 'an university'],
          answer: 'an honest man',
          explanation: { en: '"honest" starts with a vowel sound (/ɒ/), so it takes "an". "university" starts with /j/ consonant sound, so it takes "a university".', hi: '"honest" में "h" मूक है और स्वर ध्वनि से शुरू होता है, इसलिए "an honest man" सही है।' }
        },
        {
          id: 'gq-3', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Stage 3 (Present Simple): Complete the sentence: "My sister ____ in Pune."', hi: 'चरण 3: वाक्य पूरा करें: "My sister ____ in Pune."' },
          options: ['work', 'works', 'working'],
          answer: 'works',
          explanation: { en: '"My sister" is third-person singular (she), so Present Simple takes -s: "works".', hi: '"My sister" तृतीय पुरुष एकवचन है, इसलिए Present Simple में क्रिया के साथ -s ("works") लगता है।' }
        },
        {
          id: 'gq-4', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Stage 4 (Clauses): "____ it was raining, they continued the match."', hi: 'चरण 4: सही संयोजक चुनें।' },
          options: ['Because', 'Although', 'Unless'],
          answer: 'Although',
          explanation: { en: '"Although" expresses contrast between raining and continuing the match.', hi: 'बारिश होने के बावजूद मैच जारी रहा — यह विरोध (contrast) दिखाता है, इसलिए "Although" सही है।' }
        },
        {
          id: 'gq-5', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Stage 5 (Prepositions): "She has been living in Jaipur ____ 2019."', hi: 'चरण 5 (पूर्वसर्ग): सही विकल्प चुनें — "She has been living in Jaipur ____ 2019."' },
          options: ['for', 'since', 'from'],
          answer: 'since',
          explanation: { en: 'Use "since" with a definite starting point (2019) and "for" with a duration (five years).', hi: 'निश्चित शुरुआती बिंदु (2019) के लिए "since" और अवधि के लिए "for" लगता है।' }
        },
        {
          id: 'gq-6', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Stage 6 (Passive Voice): "Clean drinking water ____ boiled every morning here."', hi: 'चरण 6 (कर्मवाच्य): सही विकल्प चुनें।' },
          options: ['is', 'are', 'does'],
          answer: 'is',
          explanation: { en: '"Clean drinking water" is uncountable singular, taking "is" + V3 ("is boiled") in Present Simple Passive.', hi: '"drinking water" अगणनीय एकवचन है, इसलिए Passive में "is boiled" सही है।' }
        },
        {
          id: 'gq-7', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Stage 7 (Conditionals): "If she studies regularly, she ____ top the merit list."', hi: 'चरण 7 (शर्त वाक्य): सही भविष्य परिणाम चुनें।' },
          options: ['will', 'would have', 'was'],
          answer: 'will',
          explanation: { en: 'Type-1 Real Conditional uses If + Present Simple ("studies"), Main Clause with "will + V1".', hi: 'संभावित भविष्य शर्त (First Conditional) में मुख्य उपवाक्य में "will + V1" आता है।' }
        },
        {
          id: 'gq-8', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Stage 8 (Reported Speech): "He said that he ____ finish the report the next day."', hi: 'चरण 8 (परोक्ष कथन): सही रूप चुनें।' },
          options: ['would', 'will', 'shall'],
          answer: 'would',
          explanation: { en: 'When reporting verb is past ("said"), "will" backshifts to "would".', hi: 'जब reporting verb भूतकाल ("said") हो, तो "will" बदलकर "would" हो जाता है।' }
        },
        {
          id: 'gq-9', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Stage 9 (Pronouns): "This grammar notebook belongs to me. It is ____."', hi: 'चरण 9 (सर्वनाम): सही अधिकारवाचक सर्वनाम चुनें।' },
          options: ['mine', 'my', "mine's"],
          answer: 'mine',
          explanation: { en: 'Use standalone possessive pronoun "mine" at the end (no apostrophe).', hi: 'वाक्य के अंत में बिना संज्ञा के "mine" प्रयोग होता है।' }
        },
        {
          id: 'gq-10', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Stage 10 (Editorial Subject–Verb): "Neither the editors nor the reporter ____ confirmed the rumour."', hi: 'चरण 10 (समाचार व्याकरण): सही सहायक क्रिया चुनें।' },
          options: ['has', 'have', 'are'],
          answer: 'has',
          explanation: { en: 'With "Neither ... nor", the verb agrees with the nearer subject ("the reporter" → singular "has").', hi: '"Neither...nor" में क्रिया पास वाले कर्ता ("the reporter" = एकवचन) के अनुसार "has" होगी।' }
        }
      ];
      mountDynamicActivitySet(questions, 'game-quest');
    } else if (gameId === 'detective') {
      const tb = (global.GrammarData && global.GrammarData.tensesBank) || { sentences: [] };
      const items = [
        {
          id: 'td-1', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Clue: "every Sunday" → "We ____ our grandparents every Sunday."', hi: 'संकेत: "every Sunday" → सही काल चुनें।' },
          options: ['visit', 'are visiting', 'visited'],
          answer: 'visit',
          explanation: { en: 'Repeated weekly routine uses Present Simple ("visit").', hi: 'हर रविवार की नियमित आदत के लिए Present Simple ("visit") प्रयोग होता है।' }
        },
        {
          id: 'td-2', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Clue: "since 2021" → "She ____ English here since 2021."', hi: 'संकेत: "since 2021" → सही रूप चुनें।' },
          options: ['teaches', 'has been teaching', 'taught'],
          answer: 'has been teaching',
          explanation: { en: 'Action that started in 2021 and continues into the present uses Present Perfect Continuous ("has been teaching").', hi: 'जो काम भूतकाल (2021) में शुरू होकर अभी भी चल रहा है, उसके लिए Present Perfect Continuous लगता है।' }
        },
        {
          id: 'td-3', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Clue: "last night" → "I ____ a great documentary last night."', hi: 'संकेत: "last night" → सही रूप चुनें।' },
          options: ['have watched', 'watched', 'watch'],
          answer: 'watched',
          explanation: { en: '"last night" is a finished past time expression, so Past Simple ("watched") is required.', hi: '"last night" बीता हुआ निश्चित समय है, इसलिए Past Simple ("watched") का उपयोग होगा।' }
        },
        {
          id: 'td-4', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Clue: "by 8 PM tomorrow" → "We ____ finished the entire chapter by 8 PM tomorrow."', hi: 'संकेत: "by 8 PM tomorrow" → भविष्य पूर्ण काल चुनें।' },
          options: ['will have', 'will be', 'have'],
          answer: 'will have',
          explanation: { en: '"by [future time]" with V3 ("finished") marks Future Perfect ("will have").', hi: 'भविष्य की समय-सीमा ("by 8 PM tomorrow") के साथ V3 आने पर Future Perfect ("will have") लगता है।' }
        },
        {
          id: 'td-5', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Clue: "already before the train arrived" → "They ____ booked the cab before the train arrived."', hi: 'संकेत: "before the train arrived" → दो भूतकाल घटनाओं का क्रम चुनें।' },
          options: ['had already', 'have already', 'were already'],
          answer: 'had already',
          explanation: { en: 'The earlier of two past actions uses Past Perfect ("had already booked").', hi: 'भूतकाल की दो घटनाओं में से पहले हुई घटना Past Perfect ("had already") में होती है।' }
        }
      ];
      // Add dynamic Tense Detective questions directly from 7,400+ tensesBank
      const sampleSents = U.shuffleArray(tb.sentences || []).slice(0, 6);
      sampleSents.forEach((s, idx) => {
        const otherNames = U.shuffleArray(['Present Simple', 'Past Simple', 'Future Simple', 'Present Continuous', 'Present Perfect', 'Past Continuous'].filter((n) => n !== s.tenseName)).slice(0, 2);
        items.push({
          id: 'td-dyn-' + idx,
          type: 'mcq',
          difficulty: idx % 2 === 0 ? 'easy' : 'hard',
          prompt: { en: 'Identify the exact Tense of: "' + s.en + '"', hi: 'इस वाक्य का काल पहचानें: "' + s.hi + '"' },
          options: U.shuffleArray([s.tenseName].concat(otherNames)),
          answer: s.tenseName,
          explanation: { en: 'Formula: ' + (s.formula || s.tenseName), hi: 'पहचान: ' + (s.markerHi || s.tenseNameHi || '') }
        });
      });
      mountDynamicActivitySet(items, 'game-detective');
    } else if (gameId === 'sorting') {
      const sortQ = [
        {
          id: 'gs-1', type: 'drag-drop', difficulty: 'easy',
          prompt: { en: 'Sort each noun into Countable or Uncountable:', hi: 'प्रत्येक संज्ञा को Countable (गणनीय) या Uncountable (अगणनीय) में रखें:' },
          categories: [{ id: 'count', label: 'Countable (गणनीय)' }, { id: 'uncount', label: 'Uncountable (अगणनीय)' }],
          items: [
            { text: 'chair', category: 'count' },
            { text: 'information', category: 'uncount' },
            { text: 'apple', category: 'count' },
            { text: 'furniture', category: 'uncount' },
            { text: 'advice', category: 'uncount' },
            { text: 'pen', category: 'count' }
          ],
          answer: 'chair→count; information→uncount; apple→count; furniture→uncount; advice→uncount; pen→count',
          explanation: { en: '"chair", "apple", and "pen" can be counted (one/two). "information", "furniture", and "advice" are uncountable in English!', hi: 'अंग्रेज़ी में information, furniture और advice अगणनीय (uncountable) संज्ञाएँ हैं; इनके साथ s/es नहीं लगता।' }
        },
        {
          id: 'gs-2', type: 'drag-drop', difficulty: 'medium',
          prompt: { en: 'Sort each word into Auxiliary (Helping) Verb or Preposition:', hi: 'प्रत्येक शब्द को Helping Verb (सहायक क्रिया) या Preposition (पूर्वसर्ग) में रखें:' },
          categories: [{ id: 'aux', label: 'Helping Verb (सहायक क्रिया)' }, { id: 'prep', label: 'Preposition (पूर्वसर्ग)' }],
          items: [
            { text: 'does', category: 'aux' },
            { text: 'between', category: 'prep' },
            { text: 'were', category: 'aux' },
            { text: 'through', category: 'prep' },
            { text: 'should', category: 'aux' },
            { text: 'despite', category: 'prep' }
          ],
          answer: 'does→aux; between→prep; were→aux; through→prep; should→aux; despite→prep',
          explanation: { en: 'does, were, should are Helping/Modal verbs; between, through, despite show relationships as Prepositions.', hi: 'does, were, should सहायक/मॉडल क्रियाएँ हैं और between, through, despite पूर्वसर्ग (Prepositions) हैं।' }
        },
        {
          id: 'gs-3', type: 'drag-drop', difficulty: 'easy',
          prompt: { en: 'Sort into Adjective (विशेषण) or Adverb (क्रियाविशेषण):', hi: 'प्रत्येक शब्द को Adjective या Adverb में वर्गीकृत करें:' },
          categories: [{ id: 'adj', label: 'Adjective (विशेषण)' }, { id: 'adv', label: 'Adverb (क्रियाविशेषण)' }],
          items: [
            { text: 'brave', category: 'adj' },
            { text: 'slowly', category: 'adv' },
            { text: 'honest', category: 'adj' },
            { text: 'always', category: 'adv' },
            { text: 'clean', category: 'adj' },
            { text: 'quickly', category: 'adv' }
          ],
          answer: 'brave→adj; slowly→adv; honest→adj; always→adv; clean→adj; quickly→adv',
          explanation: { en: 'Adjectives describe nouns (brave, honest, clean); Adverbs modify verbs/frequency (slowly, always, quickly).', hi: 'Adjective संज्ञा की विशेषता बताते हैं और Adverb क्रिया या आवृत्ति बताते हैं।' }
        },
        {
          id: 'gs-4', type: 'drag-drop', difficulty: 'hard',
          prompt: { en: 'Sort into WH Question Word or Conjunction (संयोजक):', hi: 'प्रश्नवाचक (WH) या संयोजक (Conjunction) में बाँटें:' },
          categories: [{ id: 'wh', label: 'WH Question' }, { id: 'conj', label: 'Conjunction' }],
          items: [
            { text: 'whose', category: 'wh' },
            { text: 'although', category: 'conj' },
            { text: 'whom', category: 'wh' },
            { text: 'unless', category: 'conj' },
            { text: 'whereas', category: 'conj' },
            { text: 'which', category: 'wh' }
          ],
          answer: 'whose→wh; although→conj; whom→wh; unless→conj; whereas→conj; which→wh',
          explanation: { en: 'whose, whom, which ask questions; although, unless, whereas join clauses.', hi: 'whose, whom, which प्रश्न पूछते हैं; although, unless, whereas उपवाक्य जोड़ते हैं।' }
        }
      ];
      mountDynamicActivitySet(sortQ, 'game-sorting');
    } else if (gameId === 'error-hunter') {
      const errQ = [
        {
          id: 'eh-1', type: 'error-correction', difficulty: 'easy',
          prompt: { en: 'Correct this sentence: "He do not likes tea."', hi: 'इस वाक्य को सही करके लिखें: "He do not likes tea."' },
          answer: 'He does not like tea.',
          acceptedVariants: ['He does not like tea', "He doesn't like tea.", "He doesn't like tea"],
          explanation: { en: 'With "He", use "does not" + base verb "like" (never add -s to both "does" and "like").', hi: '"He" के साथ "does not" आता है और मुख्य क्रिया मूल रूप ("like") में रहती है।' }
        },
        {
          id: 'eh-2', type: 'error-correction', difficulty: 'medium',
          prompt: { en: 'Correct this sentence: "She gave me many advices."', hi: 'इस वाक्य को सही करके लिखें: "She gave me many advices."' },
          answer: 'She gave me a lot of advice.',
          acceptedVariants: ['She gave me some advice.', 'She gave me some advice', 'She gave me a lot of advice', 'She gave me much advice.', 'She gave me pieces of advice.'],
          explanation: { en: '"advice" is uncountable, so avoid "many" and "*advices". Use "some advice", "a lot of advice", or "pieces of advice".', hi: '"advice" अगणनीय है, इसलिए *many advices गलत है। "some advice" या "pieces of advice" कहें।' }
        },
        {
          id: 'eh-3', type: 'error-correction', difficulty: 'medium',
          prompt: { en: 'Correct this sentence: "I did not went to the market yesterday."', hi: 'इस वाक्य को सही करके लिखें: "I did not went to the market yesterday."' },
          answer: 'I did not go to the market yesterday.',
          acceptedVariants: ['I did not go to the market yesterday', "I didn't go to the market yesterday.", "I didn't go to the market yesterday"],
          explanation: { en: 'After "did not", always use the base V1 form ("go"), never Past V2 ("went").', hi: '"did not" के बाद हमेशा क्रिया का पहला रूप V1 ("go") आता है, "went" नहीं।' }
        },
        {
          id: 'eh-4', type: 'error-correction', difficulty: 'hard',
          prompt: { en: 'Correct this sentence: "Despite of heavy rain, we reached on time."', hi: 'इस वाक्य को सही करके लिखें: "Despite of heavy rain, we reached on time."' },
          answer: 'Despite heavy rain, we reached on time.',
          acceptedVariants: ['Despite heavy rain we reached on time', 'In spite of heavy rain, we reached on time.', 'In spite of heavy rain, we reached on time'],
          explanation: { en: 'Never use "of" after "Despite" (say "Despite heavy rain" OR "In spite of heavy rain").', hi: '"Despite" के बाद कभी "of" नहीं लगता ("Despite" या "In spite of" कहें)।' }
        },
        {
          id: 'eh-5', type: 'error-correction', difficulty: 'easy',
          prompt: { en: 'Correct this sentence: "She is a honest girl."', hi: 'इस वाक्य को सुधारें: "She is a honest girl."' },
          answer: 'She is an honest girl.',
          acceptedVariants: ['She is an honest girl'],
          explanation: { en: 'Silent "h" in "honest" begins with a vowel sound, so use "an honest".', hi: '"honest" स्वर ध्वनि से शुरू होता है, इसलिए "an honest" लिखें।' }
        },
        {
          id: 'eh-6', type: 'error-correction', difficulty: 'hard',
          prompt: { en: 'Correct this sentence: "One of my friend live in Delhi."', hi: 'इस वाक्य को सुधारें: "One of my friend live in Delhi."' },
          answer: 'One of my friends lives in Delhi.',
          acceptedVariants: ['One of my friends lives in Delhi'],
          explanation: { en: '"One of my friends" needs plural noun ("friends") and singular verb ("lives").', hi: '"One of + plural noun (friends) + singular verb (lives)" सही नियम है।' }
        },
        {
          id: 'eh-7', type: 'error-correction', difficulty: 'medium',
          prompt: { en: 'Correct this sentence: "I am having two brothers."', hi: 'इस वाक्य को सुधारें: "I am having two brothers."' },
          answer: 'I have two brothers.',
          acceptedVariants: ['I have two brothers'],
          explanation: { en: 'Stative possession uses "have", never "*am having".', hi: 'संबंध/स्वामित्व बताने के लिए "I have" लिखते हैं, *am having नहीं।' }
        },
        {
          id: 'eh-8', type: 'error-correction', difficulty: 'medium',
          prompt: { en: 'Correct this Indian-English error: "We will discuss about the budget tomorrow."', hi: 'त्रुटि सुधारें: "We will discuss about the budget tomorrow."' },
          answer: 'We will discuss the budget tomorrow.',
          acceptedVariants: ['We will discuss the budget tomorrow'],
          explanation: { en: '"discuss" is transitive and never takes "about" after it.', hi: '"discuss" के साथ कभी "about" नहीं लगता — सीधे "discuss the budget" कहें।' }
        },
        {
          id: 'eh-9', type: 'error-correction', difficulty: 'easy',
          prompt: { en: 'Correct this sentence: "Please return back my dictionary."', hi: 'त्रुटि सुधारें: "Please return back my dictionary."' },
          answer: 'Please return my dictionary.',
          acceptedVariants: ['Please return my dictionary'],
          explanation: { en: '"return" already means give/come back — do not repeat "back".', hi: '"return" में "वापस" पहले से जुड़ा है, इसलिए साथ में "back" न लगाएँ।' }
        },
        {
          id: 'eh-10', type: 'error-correction', difficulty: 'hard',
          prompt: { en: 'Correct this sentence: "Unless you do not work hard, you cannot pass."', hi: 'त्रुटि सुधारें: "Unless you do not work hard, you cannot pass."' },
          answer: 'Unless you work hard, you cannot pass.',
          acceptedVariants: ['Unless you work hard you cannot pass'],
          explanation: { en: '"Unless" already means "if not", so never put "do not" inside the Unless-clause.', hi: '"Unless" नकारात्मक अर्थ देता है, इसलिए उसके बाद "do not" नहीं लगाते।' }
        },
        {
          id: 'eh-11', type: 'error-correction', difficulty: 'medium',
          prompt: { en: 'Correct this sentence: "She is more taller than her sister."', hi: 'त्रुटि सुधारें: "She is more taller than her sister."' },
          answer: 'She is taller than her sister.',
          acceptedVariants: ['She is taller than her sister'],
          explanation: { en: 'Never combine "more" with an "-er" comparative ("double comparative" error).', hi: '"taller" के साथ दोबारा "more" नहीं लगाते।' }
        }
      ];
      mountDynamicActivitySet(errQ, 'game-error-hunter');
    } else if (gameId === 'word-order') {
      const orderQ = [
        {
          id: 'wo-1', type: 'order', difficulty: 'easy',
          prompt: { en: 'Translate & Arrange: "क्या प्रिया जयपुर में रहती है?"', hi: 'हिंदी संकेत: "क्या प्रिया जयपुर में रहती है?" — सही क्रम में लगाएँ:' },
          tokens: ['Does', 'Priya', 'live', 'in', 'Jaipur?'],
          answer: 'Does Priya live in Jaipur?',
          explanation: { en: 'Present Simple question order: Does + Subject + Base Verb (V1) + Place?', hi: 'प्रश्न क्रम: Does + कर्ता + क्रिया (V1) + स्थान?' }
        },
        {
          id: 'wo-2', type: 'order', difficulty: 'medium',
          prompt: { en: 'Translate & Arrange: "वे हमेशा गुनगुना पानी पीते हैं।"', hi: 'हिंदी संकेत: "वे हमेशा गुनगुना पानी पीते हैं।" — सही क्रम में लगाएँ:' },
          tokens: ['They', 'always', 'drink', 'warm', 'water.'],
          answer: 'They always drink warm water.',
          explanation: { en: 'Frequency adverb "always" goes before the main verb "drink".', hi: 'आवृत्ति क्रियाविशेषण "always" मुख्य क्रिया "drink" से पहले आता है।' }
        },
        {
          id: 'wo-3', type: 'order', difficulty: 'medium',
          prompt: { en: 'Translate & Arrange: "तुमने वह रसीद क्यों सहेजी?"', hi: 'हिंदी संकेत: "तुमने वह रसीद क्यों सहेजी?" — सही WH क्रम:' },
          tokens: ['Why', 'did', 'you', 'save', 'that', 'receipt?'],
          answer: 'Why did you save that receipt?',
          explanation: { en: 'WH question formula: WH + Auxiliary (did) + Subject (you) + Base Verb (save) + Object?', hi: 'WH प्रश्न सूत्र: WH + सहायक क्रिया (did) + कर्ता + मूल क्रिया (V1) + कर्म?' }
        },
        {
          id: 'wo-4', type: 'order', difficulty: 'easy',
          prompt: { en: 'Translate & Arrange: "रिया रोज़ एक किताब पढ़ती है।"', hi: 'हिंदी संकेत: "रिया रोज़ एक किताब पढ़ती है।" (English SVO):' },
          tokens: ['Riya', 'reads', 'a', 'book', 'daily.'],
          answer: 'Riya reads a book daily.',
          explanation: { en: 'English SVO order: Subject (Riya) + Verb (reads) + Object (a book) + daily.', hi: 'अंग्रेज़ी में Subject + Verb + Object क्रम होता है।' }
        },
        {
          id: 'wo-5', type: 'order', difficulty: 'hard',
          prompt: { en: 'Translate & Arrange: "बारिश होने के बावजूद हम समय पर पहुँचे।"', hi: 'हिंदी संकेत: "हालाँकि बारिश हो रही थी, हम समय पर पहुँचे।"' },
          tokens: ['Although', 'it', 'rained,', 'we', 'reached', 'on', 'time.'],
          answer: 'Although it rained, we reached on time.',
          explanation: { en: 'Clause order: Subordinating Conjunction + Clause 1, Clause 2 (no "but").', hi: '"Although" वाले वाक्य के साथ "but" नहीं लगाते।' }
        },
        {
          id: 'wo-6', type: 'order', difficulty: 'hard',
          prompt: { en: 'Translate & Arrange: "मेरा बड़ा भाई दिल्ली में रहता है।"', hi: 'हिंदी संकेत: "मेरा बड़ा भाई दिल्ली में रहता है।"' },
          tokens: ['My', 'elder', 'brother', 'lives', 'in', 'Delhi.'],
          answer: 'My elder brother lives in Delhi.',
          explanation: { en: 'Use "elder" for family members and singular verb "lives".', hi: 'परिवार के बड़े भाई के लिए "elder" और एकवचन क्रिया "lives" लगती है।' }
        },
        {
          id: 'wo-7', type: 'order', difficulty: 'medium',
          prompt: { en: 'Newspaper Headline Order: "केंद्रीय बैंक ने महंगाई पर लगाम लगाई।"', hi: 'हिंदी संकेत: "केंद्रीय बैंक ने महंगाई पर लगाम लगाई।"' },
          tokens: ['The', 'central', 'bank', 'reined', 'in', 'inflation.'],
          answer: 'The central bank reined in inflation.',
          explanation: { en: 'Subject ("The central bank") + phrasal verb ("reined in") + object ("inflation").', hi: 'कर्ता + Phrasal Verb ("reined in") + कर्म ("inflation")।' }
        },
        {
          id: 'wo-8', type: 'order', difficulty: 'easy',
          prompt: { en: 'Translate & Arrange: "छात्रों को रोज़ संपादकीय पढ़ना चाहिए।"', hi: 'हिंदी संकेत: "छात्रों को रोज़ संपादकीय पढ़ना चाहिए।"' },
          tokens: ['Students', 'should', 'read', 'editorials', 'daily.'],
          answer: 'Students should read editorials daily.',
          explanation: { en: 'Modal order: Subject + should + V1 + Object + Frequency.', hi: 'कर्ता + should + मूल क्रिया + कर्म + समय।' }
        },
        {
          id: 'wo-9', type: 'order', difficulty: 'hard',
          prompt: { en: 'Translate & Arrange: "वह दो घंटे से अभ्यास कर रही है।"', hi: 'हिंदी संकेत: "वह दो घंटे से अभ्यास कर रही है।"' },
          tokens: ['She', 'has', 'been', 'practising', 'for', 'two', 'hours.'],
          answer: 'She has been practising for two hours.',
          explanation: { en: 'Present Perfect Continuous: She + has been + V4 + for two hours.', hi: 'अवधि के साथ "has been + V-ing + for" क्रम।' }
        },
        {
          id: 'wo-10', type: 'order', difficulty: 'hard',
          prompt: { en: 'Reported Question Order: "उसने मुझसे पूछा कि मैं कहाँ रहता हूँ।"', hi: 'हिंदी संकेत: "उसने मुझसे पूछा कि मैं कहाँ रहता हूँ।"' },
          tokens: ['He', 'asked', 'me', 'where', 'I', 'lived.'],
          answer: 'He asked me where I lived.',
          explanation: { en: 'Indirect questions keep Statement order ("where I lived", NOT "*where did I live").', hi: 'अप्रत्यक्ष प्रश्न में "where I lived" (कर्ता पहले, क्रिया बाद में) क्रम रहता है।' }
        }
      ];
      mountDynamicActivitySet(orderQ, 'game-word-order');
    } else if (gameId === 'clause-connect') {
      const clauseQ = [
        {
          id: 'cc-1', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Join the clauses: "You will miss the bus ____ you hurry."', hi: 'सही संयोजक चुनें: "You will miss the bus ____ you hurry."' },
          options: ['unless', 'because', 'if'],
          answer: 'unless',
          explanation: { en: '"unless" means "if not" — You will miss the bus if you do not hurry.', hi: '"unless" का अर्थ है "यदि नहीं" (यदि तुम जल्दी नहीं करोगे तो बस छूट जाएगी)।' }
        },
        {
          id: 'cc-2', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Join the clauses: "We stayed indoors ____ the storm was severe."', hi: 'सही संयोजक चुनें:' },
          options: ['because', 'although', 'unless'],
          answer: 'because',
          explanation: { en: '"because" introduces the reason why we stayed indoors.', hi: '"because" अंदर रुकने का कारण बताता है।' }
        },
        {
          id: 'cc-3', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Join the clauses: "Neither Aarav ____ his friends forgot to lock the gate."', hi: 'सही युग्म संयोजक चुनें:' },
          options: ['or', 'nor', 'and'],
          answer: 'nor',
          explanation: { en: '"Neither" always pairs correlatively with "nor" (not "or").', hi: '"Neither" की सही जोड़ी हमेशा "nor" होती है।' }
        },
        {
          id: 'cc-4', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Join cleanly: "Keep a backup copy ____ your device runs out of battery."', hi: 'सही स्थिति संयोजक चुनें:' },
          options: ['in case', 'despite', 'however'],
          answer: 'in case',
          explanation: { en: '"in case" prepares for a possible future situation cleanly.', hi: '"in case" का अर्थ है "यदि ऐसा हो जाए तो पहले से तैयारी"। ' }
        },
        {
          id: 'cc-5', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Join cleanly: "Not only did he read the chapter ____ he solved all quizzes."', hi: 'सही युग्म संयोजक चुनें:' },
          options: ['but also', 'or also', 'and nor'],
          answer: 'but also',
          explanation: { en: 'Correlative pair: "Not only ... but also".', hi: '"Not only" की सही जोड़ी हमेशा "but also" होती है।' }
        },
        {
          id: 'cc-6', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Join cleanly: "Wait here ____ I return from the bank."', hi: 'सही समय संयोजक चुनें:' },
          options: ['until', 'because', 'although'],
          answer: 'until',
          explanation: { en: '"until" means up to the time when I return.', hi: '"until" का अर्थ है "जब तक न"। ' }
        },
        {
          id: 'cc-7', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Join cleanly: "The summit achieved consensus ____ sharp initial differences."', hi: 'विपरीत स्थिति जोड़ें:' },
          options: ['despite', 'because', 'unless'],
          answer: 'despite',
          explanation: { en: '"despite" (without "of") connects a surprising result with a noun phrase.', hi: 'किसी बाधा के बावजूद परिणाम दिखाने के लिए "despite" लगता है।' }
        },
        {
          id: 'cc-8', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Correlative Pair: "Scarcely had the train arrived ____ it started raining."', hi: '"Scarcely ... ____" की सही जोड़ी चुनें:' },
          options: ['when', 'than', 'then'],
          answer: 'when',
          explanation: { en: '"Hardly / Scarcely" always pair with "when", while "No sooner" pairs with "than".', hi: '"Scarcely / Hardly" की जोड़ी "when" से और "No sooner" की "than" से बनती है।' }
        },
        {
          id: 'cc-9', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Choose the right connector: "Digital literacy is vital ____ citizens can spot deepfakes."', hi: 'उद्देश्य ("ताकि") दिखाने वाला संयोजक चुनें:' },
          options: ['so that', 'whereas', 'lest'],
          answer: 'so that',
          explanation: { en: '"so that" introduces a clear purpose ("ताकि").', hi: 'उद्देश्य बताने के लिए "so that" (ताकि) प्रयोग होता है।' }
        },
        {
          id: 'cc-10', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Correct clause pairing: "Walk carefully ____ you should slip on the wet floor."', hi: 'सावधानी ("कहीं ऐसा न हो कि") के लिए चुनें:' },
          options: ['lest', 'unless', 'because'],
          answer: 'lest',
          explanation: { en: '"lest" means "for fear that" and pairs naturally with "should".', hi: '"lest" के साथ "should" लगता है (और कभी "not" नहीं लगाते)।' }
        }
      ];
      mountDynamicActivitySet(clauseQ, 'game-clause-connect');
    } else if (gameId === 'helping-verb') {
      const hvQ = [
        {
          id: 'hv-1', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Choose the right Helping Verb: "____ she verify her UPI receipt daily?"', hi: 'सही सहायक क्रिया चुनें: "____ she verify her UPI receipt daily?"' },
          options: ['Do', 'Does', 'Is'],
          answer: 'Does',
          explanation: { en: 'Singular third-person "she" in Present Simple questions takes "Does" + base verb V1 ("verify").', hi: 'एकवचन "she" के साथ प्रश्न में "Does" + मूल क्रिया V1 ("verify") लगती है।' }
        },
        {
          id: 'hv-2', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Pick the correct negative: "They ____ attend the morning class yesterday."', hi: 'सही भूतकाल नकारात्मक रूप चुनें:' },
          options: ['did not', 'do not', 'was not'],
          answer: 'did not',
          explanation: { en: '"yesterday" requires Past Simple negative "did not" + V1 ("attend").', hi: '"yesterday" भूतकाल है, इसलिए "did not" + V1 ("attend") सही है।' }
        },
        {
          id: 'hv-3', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Identify the full form of "Won\'t":', hi: '"Won\'t" संक्षिप्त रूप का सही पूर्ण रूप (Full Form) पहचानें:' },
          options: ['Would not', 'Will not', 'Was not'],
          answer: 'Will not',
          explanation: { en: '"Won\'t" is the standard contraction of "Will not" ("Wouldn\'t" = Would not).', hi: '"Won\'t" का पूर्ण रूप "Will not" होता है।' }
        },
        {
          id: 'hv-4', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Complete the sentence: "One of my friends ____ already reached Jaipur."', hi: 'सही सहायक क्रिया चुनें ("One of my friends ____ already reached"):' },
          options: ['have', 'has', 'are'],
          answer: 'has',
          explanation: { en: 'The head subject is singular "One" (not "friends"), so singular "has" is required.', hi: 'मुख्य कर्ता "One" एकवचन है, इसलिए "has" लगेगा।' }
        },
        {
          id: 'hv-5', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Pick the right Question Tag: "He works hard, ____?"', hi: 'सही Question Tag चुनें: "He works hard, ____?"' },
          options: ["isn't he", "doesn't he", "don't he"],
          answer: "doesn't he",
          explanation: { en: 'Positive Present Simple statement with "He" takes negative tag "doesn\'t (does not) he?".', hi: 'सकारात्मक वाक्य "He works" के लिए नकारात्मक टैग "doesn\'t he?" सही है।' }
        },
        {
          id: 'hv-6', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Complete: "You ____ carry an umbrella; the sky looks dark."', hi: 'सही सलाह मॉडल क्रिया चुनें:' },
          options: ['had better', 'used to', 'am going to'],
          answer: 'had better',
          explanation: { en: '"had better + V1" expresses strong urgent recommendation in a situation.', hi: '"had better" का अर्थ है "बेहतर होगा कि..."।' }
        },
        {
          id: 'hv-7', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Complete: "I ____ swim across this river when I was young."', hi: 'भूतकाल की योग्यता या आदत बताएँ:' },
          options: ['could', 'can', 'must'],
          answer: 'could',
          explanation: { en: '"could" expresses past ability ("when I was young").', hi: 'भूतकाल की क्षमता बताने के लिए "could" का उपयोग होता है।' }
        },
        {
          id: 'hv-8', type: 'mcq', difficulty: 'easy',
          prompt: { en: 'Pick the right verb: "Everyone in the hall ____ listening silently."', hi: 'अनिश्चित सर्वनाम "Everyone" के साथ सही क्रिया चुनें:' },
          options: ['was', 'were', 'are'],
          answer: 'was',
          explanation: { en: '"Everyone / Somebody / Nobody / Each" are grammatically singular and take "was / is / has".', hi: '"Everyone" हमेशा एकवचन होता है, इसलिए "was" सही है।' }
        },
        {
          id: 'hv-9', type: 'mcq', difficulty: 'medium',
          prompt: { en: 'Complete: "She ____ rather read the newspaper than watch reels."', hi: 'प्राथमिकता दिखाने वाली सही क्रिया चुनें:' },
          options: ['would', 'used', 'ought'],
          answer: 'would',
          explanation: { en: '"would rather + V1 ... than + V1" expresses preference.', hi: 'पसंद या वरीयता बताने के लिए "would rather" लगता है।' }
        },
        {
          id: 'hv-10', type: 'mcq', difficulty: 'hard',
          prompt: { en: 'Complete: "Had we known earlier, we ____ have prevented the delay."', hi: 'काल्पनिक भूतकाल (Third Conditional) चुनें:' },
          options: ['would', 'will', 'can'],
          answer: 'would',
          explanation: { en: 'Inverted Third Conditional: "Had + S + V3, S + would have + V3".', hi: 'तीसरे काल्पनिक शर्त वाक्य में "would have + V3" आता है।' }
        }
      ];
      mountDynamicActivitySet(hvQ, 'game-helping-verb');
    } else if (gameId === 'vocab-match') {
      // Dynamic Vocab, Verbs, Oxford 3000, Newspaper & Idiom Sprint pulling live entries from full 2.67L+ Vault
      const vault = (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function')
        ? global.GrammarData.ensureFullVocabVault()
        : ((global.GrammarData && global.GrammarData.vocabVault) || { words: [], idioms: [], verbs: [] });
      const owList = (global.GrammarData && global.GrammarData.examSpeechExtras && global.GrammarData.examSpeechExtras.oneWordSubstitutions) || [];
      let vSrc = 'all';
      let vScore = 0;
      let vPlayed = 0;
      let vStreak = 0;
      const topSrc = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;' });
      [
        ['all', 'All Words (108k+)'],
        ['verbs', '⚡ Verbs (V1→V2/V3)'],
        ['oxford', '📕 Core 3000 Essential'],
        ['newspaper', '📰 10-Yr Newspaper'],
        ['idioms', '💎 Idioms & Editorial'],
        ['oneword', '🎯 One-Word (1.8k+)']
      ].forEach(([id, lbl]) => {
        topSrc.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (vSrc === id ? 'btn-primary' : 'btn-outline'),
          'data-vm-src': id,
          text: lbl,
          onClick: () => {
            vSrc = id;
            topSrc.querySelectorAll('button').forEach((b) => {
              b.className = 'btn btn-xs ' + (b.dataset.vmSrc === vSrc ? 'btn-primary' : 'btn-outline');
            });
            nextVocabChallenge();
          }
        }));
      });
      arena.appendChild(topSrc);
      const vBox = U.el('div');
      arena.appendChild(vBox);

      function getVocabPool() {
        if (vSrc === 'verbs') {
          return (vault.verbs || []).filter((x) => x.v1 && x.v2 && x.v3 && x.meaningHi).map((x) => ({
            word: x.v1 + ' (' + x.meaningHi + ')', pos: x.type || 'Verb', category: 'Verbs V1–V2–V3', pronHi: x.pronHi || '',
            meaningHi: x.v2 + ' / ' + x.v3, roman: x.pattern || '', exampleEn: x.exampleEn || (x.v1 + ' → ' + x.v2 + ' → ' + x.v3), exampleHi: x.exampleHi || x.meaningHi
          }));
        }
        if (vSrc === 'idioms') {
          return (vault.idioms || []).filter((x) => x.meaningHi).map((x) => ({
            word: x.en, pos: 'Idiom / Proverb', category: 'Editorial & Idioms', pronHi: x.pronHi || '',
            meaningHi: x.meaningHi, roman: x.roman || x.en, exampleEn: x.exampleEn || x.en, exampleHi: x.exampleHi || x.meaningHi
          }));
        }
        if (vSrc === 'oneword') {
          return owList.map((o) => ({
            word: o.word, pos: 'One-Word (' + o.cat + ')', category: o.cat, pronHi: o.pronHi || '',
            meaningHi: o.meaningHi, roman: o.phrase || '', exampleEn: o.phrase, exampleHi: o.meaningHi
          }));
        }
        if (vSrc === 'oxford') return (vault.words || []).filter((w) => w.flags && w.flags.includes('Oxford 3000') && w.meaningHi);
        if (vSrc === 'newspaper') return (vault.words || []).filter((w) => w.flags && w.flags.includes('Newspaper & Editorial') && w.meaningHi);
        return (vault.words || []).filter((w) => w.meaningHi);
      }

      function nextVocabChallenge() {
        vBox.innerHTML = '';
        const wPool = getVocabPool();
        if (wPool.length < 4) return;
        const pick = wPool[Math.floor(Math.random() * wPool.length)];
        const dist = U.shuffleArray(wPool.filter((w) => w.word !== pick.word)).slice(0, 3);
        const opts = U.shuffleArray([pick].concat(dist));
        const ansIdx = opts.findIndex((x) => x.word === pick.word);

        vBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;' }, [
          U.el('span', { class: 'badge badge-primary', text: (pick.category || 'Vocab') + ' · Score: ' + vScore + ' / ' + vPlayed + ' · 🔥 ' + vStreak }),
          U.createBilingualAudioCell(pick.word, pick.meaningHi)
        ]));
        vBox.appendChild(U.bilingualHeading('h3', {
          en: 'Choose the Hindi meaning for "' + pick.word + '" (' + (pick.pos || 'Word') + '):',
          hi: 'अंग्रेज़ी शब्द "' + pick.word + '" (' + (pick.pronHi || '') + ') का सही हिंदी अर्थ चुनें:'
        }));
        const optList = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
        const fb = U.el('div', { style: 'margin-top:10px;' });
        let locked = false;

        opts.forEach((o, i) => {
          const btn = U.el('button', { type: 'button', class: 'option-btn', text: o.meaningHi + (o.roman ? ' (' + o.roman + ')' : '') });
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            vPlayed += 1;
            const ok = i === ansIdx;
            if (ok) {
              vScore += 1;
              vStreak += 1;
              if (U.playSfx) U.playSfx('correct');
              if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
                global.GrammarProgress.recordHighScore('game-vocab-match', vScore, vStreak);
              }
              if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
                global.GrammarProgress.recordDailyActivity('games', 1);
              }
              if (global.GrammarProgress && global.GrammarProgress.addXp) {
                global.GrammarProgress.addXp(5 + (vStreak >= 3 ? 2 : 0));
              }
            } else {
              vStreak = 0;
              if (U.playSfx) U.playSfx('wrong');
            }
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) optList.querySelectorAll('.option-btn')[ansIdx].classList.add('is-correct');
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Answer: ' + pick.meaningHi, ok ? 'सही उत्तर!' : 'सही अर्थ: ' + pick.meaningHi, ok ? 'check' : 'warning',
              U.bilingualPair({ en: pick.exampleEn || (pick.word + ' (' + pick.category + ')'), hi: pick.exampleHi || pick.meaningHi }, { noExpand: true })));
          });
          optList.appendChild(btn);
        });
        vBox.appendChild(optList);
        vBox.appendChild(fb);
        vBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Vocab Word →', onClick: nextVocabChallenge }));
      }
      nextVocabChallenge();
    } else if (gameId === 'synonym-duel') {
      const vault = (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function')
        ? global.GrammarData.ensureFullVocabVault()
        : ((global.GrammarData && global.GrammarData.vocabVault) || { synonyms: [] });
      const synPool = (vault.synonyms || []).filter((s) => s.synonyms && s.synonyms.length && s.antonyms && s.antonyms.length);
      let sScore = 0;
      let sTotal = 0;
      let sStreak = 0;
      let sMode = 'mix';
      const sModeBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;' });
      [['mix', 'Mixed (Syn + Ant)'], ['syn', '≈ Synonyms Only'], ['ant', '↔ Antonyms Only']].forEach(([id, lbl]) => {
        sModeBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (sMode === id ? 'btn-primary' : 'btn-outline'),
          'data-smode': id,
          text: lbl,
          onClick: () => {
            sMode = id;
            sModeBar.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-xs ' + (b.dataset.smode === sMode ? 'btn-primary' : 'btn-outline'); });
            nextSynChallenge();
          }
        }));
      });
      arena.appendChild(sModeBar);
      const sBox = U.el('div');
      arena.appendChild(sBox);

      function nextSynChallenge() {
        sBox.innerHTML = '';
        if (synPool.length < 4) return;
        const askAnt = sMode === 'ant' ? true : (sMode === 'syn' ? false : Math.random() < 0.5);
        const pick = synPool[Math.floor(Math.random() * synPool.length)];
        const targetAns = askAnt ? pick.antonyms[0] : pick.synonyms[0];
        const dist = U.shuffleArray(synPool.filter((x) => x.word !== pick.word)).slice(0, 3).map((x) => (askAnt ? x.antonyms[0] : x.synonyms[0]));
        const opts = U.shuffleArray([targetAns].concat(dist));
        const ansIdx = opts.indexOf(targetAns);

        sBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;' }, [
          U.el('span', { class: 'badge badge-primary', text: (askAnt ? 'Antonym (विलोम)' : 'Synonym (पर्यायवाची)') + ' · Score: ' + sScore + ' / ' + sTotal + ' · 🔥 ' + sStreak }),
          U.createBilingualAudioCell(pick.word, pick.meaningHi)
        ]));
        sBox.appendChild(U.bilingualHeading('h3', {
          en: 'Pick the ' + (askAnt ? 'ANTONYM (opposite)' : 'SYNONYM (similar meaning)') + ' of "' + pick.word + '" (' + pick.meaningHi + '):',
          hi: 'शब्द "' + pick.word + '" (' + pick.meaningHi + ') का सही ' + (askAnt ? 'विलोम (विपरीत शब्द)' : 'समानार्थी (पर्यायवाची)') + ' चुनें:'
        }));
        const optList = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
        const fb = U.el('div', { style: 'margin-top:10px;' });
        let locked = false;

        opts.forEach((o, i) => {
          const btn = U.el('button', { type: 'button', class: 'option-btn', text: o });
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            sTotal += 1;
            const ok = i === ansIdx;
            if (ok) {
              sScore += 1;
              sStreak += 1;
              if (U.playSfx) U.playSfx('correct');
              if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
                global.GrammarProgress.recordHighScore('game-synonym-duel', sScore, sStreak);
              }
              if (global.GrammarProgress && global.GrammarProgress.addXp) global.GrammarProgress.addXp(5 + (sStreak >= 3 ? 2 : 0));
              if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) global.GrammarProgress.recordDailyActivity('games', 1);
            } else {
              sStreak = 0;
              if (U.playSfx) U.playSfx('wrong');
            }
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) optList.querySelectorAll('.option-btn')[ansIdx].classList.add('is-correct');
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact Duel Win!' : 'Answer: ' + targetAns, ok ? 'सही!' : 'सही उत्तर: ' + targetAns, ok ? 'check' : 'warning',
              U.bilingualPair({ en: 'Synonyms: ' + pick.synonyms.join(', ') + ' | Antonyms: ' + pick.antonyms.join(', '), hi: pick.meaningHi }, { noExpand: true })));
          });
          optList.appendChild(btn);
        });
        sBox.appendChild(optList);
        sBox.appendChild(fb);
        sBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Duel →', onClick: nextSynChallenge }));
      }
      nextSynChallenge();
    } else if (gameId === 'tense-flip') {
      // Dynamic Tense Time-Machine Flip pulling live sentences from 7,400+ tensesBank
      const tb = (global.GrammarData && global.GrammarData.tensesBank) || { tenses: [], sentences: [] };
      let tmScore = 0;
      let tmTotal = 0;
      const tmBox = U.el('div');
      arena.appendChild(tmBox);

      function nextTenseFlip() {
        tmBox.innerHTML = '';
        if (!tb.sentences.length || tb.tenses.length < 4) return;
        const sent = tb.sentences[Math.floor(Math.random() * tb.sentences.length)];
        const distT = U.shuffleArray(tb.tenses.filter((t) => t.nameEn !== sent.tenseName)).slice(0, 3);
        const opts = U.shuffleArray([{ nameEn: sent.tenseName, nameHi: sent.tenseNameHi }].concat(distT));
        const ansIdx = opts.findIndex((t) => t.nameEn === sent.tenseName);

        tmBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:10px;', text: sent.category + ' (' + sent.mood + ') · Score: ' + tmScore + ' / ' + tmTotal }));
        tmBox.appendChild(U.bilingualHeading('h3', {
          en: 'Which of the 12 Tenses is used in: "' + sent.en + '"?',
          hi: 'इस वाक्य में कौन-सा काल (Tense) उपयोग हुआ है: "' + sent.hi + '"?'
        }));
        const optList = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
        const fb = U.el('div', { style: 'margin-top:10px;' });
        let locked = false;

        opts.forEach((o, i) => {
          const btn = U.el('button', { type: 'button', class: 'option-btn', text: o.nameEn + ' (' + o.nameHi + ')' });
          btn.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            tmTotal += 1;
            const ok = i === ansIdx;
            if (ok) {
              tmScore += 1;
              if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
                global.GrammarProgress.recordHighScore('game-tense-flip', tmScore, 0);
              }
            }
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) optList.querySelectorAll('.option-btn')[ansIdx].classList.add('is-correct');
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Time-Machine Locked!' : 'Tense: ' + sent.tenseName, ok ? 'सटीक पहचान!' : 'सही काल: ' + sent.tenseNameHi, ok ? 'check' : 'warning',
              U.bilingualPair({ en: 'Formula: ' + sent.formula, hi: 'पहचान: ' + sent.markerHi }, { noExpand: true })));
          });
          optList.appendChild(btn);
        });
        tmBox.appendChild(optList);
        tmBox.appendChild(fb);
        tmBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Tense Sentence →', onClick: nextTenseFlip }));
      }
      nextTenseFlip();
    } else if (gameId === 'dictation') {
      const vault = (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function')
        ? global.GrammarData.ensureFullVocabVault()
        : ((global.GrammarData && global.GrammarData.vocabVault) || { words: [], verbs: [] });
      const tb = (global.GrammarData && global.GrammarData.tensesBank) || { sentences: [] };
      let dScore = 0;
      let dTotal = 0;
      let dStreak = 0;
      let dSrc = 'mix';
      const dSrcBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;' });
      [['mix', 'Mixed'], ['words', 'Words (108k+)'], ['verbs', '⚡ Verbs V1–V3'], ['sent', 'Sentences (7.4k+)']].forEach(([id, lbl]) => {
        dSrcBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (dSrc === id ? 'btn-primary' : 'btn-outline'),
          'data-dsrc': id,
          text: lbl,
          onClick: () => {
            dSrc = id;
            dSrcBar.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-xs ' + (b.dataset.dsrc === dSrc ? 'btn-primary' : 'btn-outline'); });
            nextDictation();
          }
        }));
      });
      arena.appendChild(dSrcBar);
      const dBox = U.el('div', { id: 'dictation-game-box' });
      arena.appendChild(dBox);

      function pickDictationItem() {
        if ((dSrc === 'sent' || (dSrc === 'mix' && Math.random() < 0.3)) && tb.sentences.length) {
          const s = tb.sentences[Math.floor(Math.random() * tb.sentences.length)];
          return { text: s.en, hintHi: s.hi, tag: s.tenseName || 'Sentence' };
        }
        if ((dSrc === 'verbs' || (dSrc === 'mix' && Math.random() < 0.45)) && vault.verbs && vault.verbs.length) {
          const v = vault.verbs[Math.floor(Math.random() * vault.verbs.length)];
          return { text: v.v1, hintHi: (v.meaningHi || '') + ' (Verb V1: ' + v.v1 + ' / ' + v.v2 + ' / ' + v.v3 + ')', tag: 'Verb Spelling' };
        }
        const wPool = (vault.words || []).filter((w) => w.word && w.word.length >= 3);
        const w = wPool[Math.floor(Math.random() * wPool.length)] || { word: 'knowledge', meaningHi: 'ज्ञान', category: 'Vocab' };
        return { text: w.word, hintHi: w.meaningHi || '', tag: w.category || 'Vocab Spelling' };
      }

      function nextDictation() {
        dBox.innerHTML = '';
        const item = pickDictationItem();
        const badge = U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:10px;', text: item.tag + ' · Score: ' + dScore + ' / ' + dTotal + ' · Streak: ' + dStreak });
        dBox.appendChild(badge);
        dBox.appendChild(U.bilingualPair({
          en: 'Press Listen, hear the English pronunciation carefully, and type the exact spelling below.',
          hi: 'Listen दबाएँ, ध्यान से सुनें और नीचे सटीक अंग्रेज़ी वर्तनी लिखें।'
        }, { noExpand: true }));

        const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0;' });
        btnRow.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '🔊 Listen (1.0x)', onClick: () => U.speakEnglish(item.text, { rate: 0.95 }) }));
        btnRow.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '🐢 Listen Slowly (0.7x)', onClick: () => U.speakEnglish(item.text, { rate: 0.7 }) }));
        btnRow.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-danger', text: '■ Stop', onClick: () => U.stopAllSpeech() }));
        const hintEl = U.el('div', { class: 'panel panel-tip', style: 'margin:8px 0; display:none;', text: 'Hindi Meaning / संकेत: ' + item.hintHi + ' · Starts with: "' + item.text.slice(0, 2) + '..." (' + item.text.length + ' chars)' });
        btnRow.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: '💡 Show Hint',
          onClick: () => { hintEl.style.display = 'block'; }
        }));
        dBox.appendChild(btnRow);
        dBox.appendChild(hintEl);

        const inp = U.el('input', { type: 'text', id: 'dictation-input', class: 'input-field', placeholder: 'Type what you heard / जो सुना वह लिखें...', style: 'max-width:440px;' });
        const checkBtn = U.el('button', { type: 'button', id: 'dictation-check-btn', class: 'btn btn-sm btn-primary', text: 'Check Spelling ✓' });
        const fb = U.el('div', { style: 'margin-top:10px;' });
        let locked = false;

        function evaluate() {
          if (locked) return;
          const userNorm = U.normalizeAnswer(inp.value || '');
          const ansNorm = U.normalizeAnswer(item.text);
          if (!userNorm) {
            U.toast('Type your answer first / पहले अपना उत्तर लिखें', 'info');
            return;
          }
          locked = true;
          dTotal += 1;
          const ok = userNorm === ansNorm;
          if (ok) {
            dScore += 1;
            dStreak += 1;
            if (U.playSfx) U.playSfx('correct');
            if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
              global.GrammarProgress.recordHighScore('game-dictation', dScore, dStreak);
            }
            if (global.GrammarProgress && global.GrammarProgress.addXp) global.GrammarProgress.addXp(6 + (dStreak >= 3 ? 2 : 0));
            if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) global.GrammarProgress.recordDailyActivity('games', 1);
          } else {
            dStreak = 0;
            if (U.playSfx) U.playSfx('wrong');
          }
          badge.textContent = item.tag + ' · Score: ' + dScore + ' / ' + dTotal + ' · Streak: ' + dStreak;
          fb.innerHTML = '';
          const saveWordBtn = U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            style: 'margin-top:6px;',
            text: '+ Save "' + item.text.slice(0, 22) + '" to Custom Vocab',
            onClick: () => {
              if (global.GrammarProgress && global.GrammarProgress.addCustomVocab) {
                global.GrammarProgress.addCustomVocab({ word: item.text, meaningHi: item.hintHi || 'Dictation Practice' });
                saveWordBtn.textContent = '✓ Saved to My Vocab';
                saveWordBtn.disabled = true;
              }
            }
          });
          fb.appendChild(U.semanticPanel(
            ok ? 'success' : 'mistake',
            ok ? 'Exact Spelling! (' + item.text + ')' : 'Correct Spelling: ' + item.text,
            ok ? 'सटीक वर्तनी!' : 'सही वर्तनी: ' + item.text,
            ok ? 'check' : 'warning',
            [
              U.bilingualPair({ en: 'Meaning: ' + item.hintHi, hi: 'हिंदी अर्थ: ' + item.hintHi }, { noExpand: true }),
              saveWordBtn
            ]
          ));
        }

        checkBtn.addEventListener('click', evaluate);
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') evaluate(); });
        dBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [inp, checkBtn]));
        dBox.appendChild(fb);
        dBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:10px;', text: 'Next Dictation Item →', onClick: nextDictation }));
      }
      nextDictation();
    } else if (gameId === 'translation-lab') {
      const prompts = [
        { hi: 'वह हर रोज़ सुबह अख़बार पढ़ता है।', expected: ['He reads the newspaper every morning.', 'He reads newspaper every morning.'], checks: ['presentSimple3sg', 'caps', 'punct'], ruleHi: 'Present Simple एकवचन "He" के साथ क्रिया में -s ("reads") लगता है।' },
        { hi: 'वह कल स्कूल नहीं गया।', expected: ['He did not go to school yesterday.', "He didn't go to school yesterday."], checks: ['didV1', 'caps', 'punct'], ruleHi: 'Past Simple नकारात्मक में "did not" के साथ V1 ("go") आता है, *went नहीं!' },
        { hi: 'वह एक ईमानदार अधिकारी है।', expected: ['She is an honest officer.', 'He is an honest officer.'], checks: ['articleAnHonest', 'caps', 'punct'], ruleHi: '"honest" स्वर ध्वनि से शुरू होता है, इसलिए "an honest" लगेगा।' },
        { hi: 'वह दो घंटे से पढ़ रही है।', expected: ['She has been studying for two hours.', 'She has been reading for two hours.'], checks: ['sinceForPerfect', 'caps', 'punct'], ruleHi: 'जारी समय अवधि ("दो घंटे से") के लिए Present Perfect Continuous ("has been + V-ing ... for") प्रयोग होता है।' },
        { hi: 'मेरे पास दो किताबें हैं।', expected: ['I have two books.'], checks: ['stativeHave', 'caps', 'punct'], ruleHi: 'स्वामित्व दिखाने वाली अवस्था क्रिया "have" में *am having नहीं, केवल "I have" लिखते हैं।' },
        { hi: 'क्या तुम कल जयपुर जाओगे?', expected: ['Will you go to Jaipur tomorrow?'], checks: ['questionMark', 'caps'], ruleHi: 'प्रश्नवाचक भविष्य वाक्य में "Will + Subject + V1" और अंत में (?) आता है।' },
        { hi: 'हालाँकि बारिश हो रही थी, हम खेलते रहे।', expected: ['Although it was raining, we kept playing.', 'Although it was raining, we continued playing.'], checks: ['noDoubleConj', 'caps', 'punct'], ruleHi: '"Although" वाले वाक्य में दोबारा "but" नहीं लगाते।' },
        { hi: 'मेरे पिताजी आज आ रहे हैं।', expected: ['My father is coming today.', 'My father is arriving today.'], checks: ['singularElder', 'caps', 'punct'], ruleHi: 'एक व्यक्ति ("My father") के साथ आदर के बावजूद एकवचन क्रिया "is" लगती है।' }
      ];
      let trIdx = 0;
      let trScore = 0;
      const trBox = U.el('div', { id: 'translation-sandbox-box' });
      arena.appendChild(trBox);

      function analyzeTranslation(raw, item) {
        const txt = String(raw || '').trim();
        const issues = [];
        if (!txt) return { ok: false, issues: [{ en: 'Please write an English sentence first.', hi: 'कृपया पहले अंग्रेज़ी वाक्य लिखें।' }] };

        if (txt[0] && txt[0] !== txt[0].toUpperCase()) {
          issues.push({ en: 'Start the sentence with a Capital letter.', hi: 'वाक्य की शुरुआत बड़े अक्षर (Capital) से करें।' });
        }
        if (item.checks.includes('questionMark')) {
          if (!txt.endsWith('?')) issues.push({ en: 'Questions must end with "?".', hi: 'प्रश्न के अंत में प्रश्नवाचक चिह्न (?) लगाएँ।' });
        } else if (item.checks.includes('punct') && !/[.!?]$/.test(txt)) {
          issues.push({ en: 'End statements with a period (.).', hi: 'वाक्य के अंत में पूर्ण विराम (.) लगाएँ।' });
        }
        if (/\bdid\b[^.?!]*\bwent\b/i.test(txt)) {
          issues.push({ en: 'Use base verb V1 "go" after "did", never *did went.', hi: '"did" के बाद हमेशा V1 ("go") आता है, *went नहीं!' });
        }
        if (/\ba\s+honest\b/i.test(txt)) {
          issues.push({ en: 'Silent "h" in "honest" takes "an honest", not *a honest.', hi: '"honest" स्वर ध्वनि देता है, इसलिए "an honest" लिखें।' });
        }
        if (/\balthough\b[^.?!]*\bbut\b/i.test(txt)) {
          issues.push({ en: 'Drop "but" when using "Although".', hi: '"Although" के साथ "but" न लगाएँ।' });
        }
        if (/\bmy father\s+are\b/i.test(txt)) {
          issues.push({ en: 'Singular "My father" takes "is", not *are.', hi: 'एकवचन कर्ता के साथ "is" लगाएँ, *are नहीं।' });
        }
        if (/\bam having\b|\bis having\b/i.test(txt) && item.checks.includes('stativeHave')) {
          issues.push({ en: 'Possession uses stative "have", not *am having.', hi: 'स्वामित्व के लिए "I have" लिखें, *am having नहीं।' });
        }
        if (item.checks.includes('sinceForPerfect') && /\bis (studying|reading)\b/i.test(txt)) {
          issues.push({ en: 'Duration up to now ("दो घंटे से") needs "has been studying/reading for...".', hi: 'समय अवधि ("दो घंटे से") के लिए "has been + V-ing ... for" प्रयोग करें।' });
        }
        if (item.checks.includes('presentSimple3sg') && /\bhe\s+read\b/i.test(txt)) {
          issues.push({ en: 'Third-person singular "He" needs -s: "He reads...".', hi: 'एकवचन "He" के साथ क्रिया में -s ("reads") जोड़ें।' });
        }

        const normIn = U.normalizeAnswer(txt);
        const exactMatch = item.expected.some((exp) => U.normalizeAnswer(exp) === normIn);
        return { ok: issues.length === 0 && (exactMatch || txt.split(/\s+/).length >= 3), exactMatch: exactMatch, issues: issues };
      }

      function renderPrompt() {
        trBox.innerHTML = '';
        const item = prompts[trIdx % prompts.length];
        trBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:10px;', text: 'Prompt ' + ((trIdx % prompts.length) + 1) + ' / ' + prompts.length + ' · Score: ' + trScore }));
        trBox.appendChild(U.bilingualHeading('h3', {
          en: 'Translate this Hindi sentence into standard English:',
          hi: item.hi
        }));

        const ta = U.el('textarea', {
          id: 'trans-sandbox-input',
          class: 'input-field',
          rows: '2',
          placeholder: 'Write your English translation here...',
          style: 'margin-top:8px;'
        });
        const checkBtn = U.el('button', { type: 'button', id: 'trans-check-btn', class: 'btn btn-sm btn-primary', style: 'margin-top:8px;', text: 'Check Grammar & Meaning ✓' });
        const nextBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          style: 'margin-top:8px;',
          text: 'Next Hindi Sentence →',
          onClick: () => { trIdx += 1; renderPrompt(); }
        });
        const fb = U.el('div', { id: 'trans-sandbox-fb', style: 'margin-top:10px;' });

        checkBtn.addEventListener('click', () => {
          const res = analyzeTranslation(ta.value, item);
          fb.innerHTML = '';
          if (res.ok && res.issues.length === 0) {
            trScore += 1;
            if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
              global.GrammarProgress.recordHighScore('game-translation-lab', trScore, 0);
            }
            fb.appendChild(U.semanticPanel('success', 'Clean Translation!', 'बिल्कुल सही अनुवाद!', 'check',
              U.bilingualPair({ en: 'Model answer: ' + item.expected[0], hi: 'नियम: ' + item.ruleHi }, { noExpand: true })));
          } else {
            const box = U.el('div');
            res.issues.forEach((iss) => box.appendChild(U.bilingualPair(iss, { noExpand: true })));
            box.appendChild(U.el('p', { style: 'margin-top:6px; font-weight:700;', text: 'Model English: ' + item.expected[0] }));
            box.appendChild(U.el('p', { lang: 'hi', style: 'margin:0;', text: 'नियम: ' + item.ruleHi }));
            fb.appendChild(U.semanticPanel('mistake', 'Review & Refine', 'सुधार देखें', 'warning', box));
          }
        });

        trBox.appendChild(ta);
        trBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [checkBtn, nextBtn]));
        trBox.appendChild(fb);
      }
      renderPrompt();
    } else if (gameId === 'spelling-fixer') {
      const SPELL_BANK = [
        { word: 'accommodate', hi: 'ठहराना / समायोजित करना', wrong: ['acommodate', 'accomodate', 'acomodate'], tip: 'Remember: Double C (cc) and Double M (mm).' },
        { word: 'necessary', hi: 'आवश्यक / ज़रूरी', wrong: ['neccessary', 'necesary', 'neccesary'], tip: '1 Collar (c) and 2 Sleeves (ss) → necessary.' },
        { word: 'separate', hi: 'अलग करना', wrong: ['seperate', 'separete', 'seprate'], tip: 'There is "a rat" inside sep-a-rat-e.' },
        { word: 'definitely', hi: 'निश्चित रूप से', wrong: ['definately', 'definetly', 'definitly'], tip: 'Comes from "finite" → de-finite-ly (no "a").' },
        { word: 'receive', hi: 'प्राप्त करना', wrong: ['recieve', 'receve', 'reciive'], tip: 'Rule: "i before e, except after c" → r-e-c-e-i-v-e.' },
        { word: 'believe', hi: 'विश्वास करना', wrong: ['beleive', 'belive', 'beleeve'], tip: 'Always "i before e" after b/l → be-lie-ve.' },
        { word: 'environment', hi: 'पर्यावरण', wrong: ['enviroment', 'enviornment', 'environement'], tip: 'Do not drop the "n" before "ment" (environ + ment).' },
        { word: 'government', hi: 'सरकार', wrong: ['goverment', 'govarnment', 'governmant'], tip: 'Built from "govern" + "-ment" (keep the "n").' },
        { word: 'grammar', hi: 'व्याकरण', wrong: ['grammer', 'gramar', 'grammr'], tip: 'Ends in "-ar", NOT "-er" (gramm-ar).' },
        { word: 'calendar', hi: 'पंचांग / कैलेंडर', wrong: ['calender', 'calandar', 'calander'], tip: 'Ends in "-dar" (calen-dar), not "-der".' },
        { word: 'tomorrow', hi: 'आने वाला कल', wrong: ['tommorow', 'tomorow', 'tommorrow'], tip: 'One M, Double R → to-mo-rr-ow.' },
        { word: 'recommend', hi: 'सिफ़ारिश करना', wrong: ['reccomend', 'recomend', 'recommand'], tip: 'One C, Double M → re-c-o-mm-end.' },
        { word: 'restaurant', hi: 'भोजनालय', wrong: ['resturant', 'restaraunt', 'restorant'], tip: 'Remember "au" in the middle: rest-au-rant.' },
        { word: 'pronunciation', hi: 'उच्चारण', wrong: ['pronounciation', 'pronanciation', 'pronunciasion'], tip: 'No "ou" in the middle! Say pro-nun-ci-ation.' },
        { word: 'knowledge', hi: 'ज्ञान', wrong: ['knowlege', 'knoledge', 'knolledge'], tip: 'Know + ledge (with silent d before g).' },
        { word: 'embarrass', hi: 'शर्मिंदा करना', wrong: ['embarass', 'embaress', 'embarras'], tip: 'Double R (rr) AND Double S (ss).' },
        { word: 'maintenance', hi: 'रख-रखाव', wrong: ['maintainance', 'maintanance', 'maintenence'], tip: 'No "tain" in the middle! Main-ten-ance.' },
        { word: 'achieve', hi: 'हासिल करना', wrong: ['acheive', 'achive', 'acheeve'], tip: 'i before e → ach-ie-ve.' },
        { word: 'privilege', hi: 'विशेषाधिकार', wrong: ['priviledge', 'privilage', 'prevelege'], tip: 'No "d" in privilege! Ended with "-lege".' },
        { word: 'committee', hi: 'समिति', wrong: ['comittee', 'commitee', 'comitee'], tip: 'Double M, Double T, Double E!' },
        { word: 'independent', hi: 'स्वतंत्र', wrong: ['independant', 'independint', 'indipendent'], tip: 'All vowels in the suffix are "e" → -ent.' },
        { word: 'schedule', hi: 'समय-सारणी', wrong: ['shedule', 'scedule', 'schedual'], tip: 'Starts with "sch-" + "-edule".' },
        { word: 'grateful', hi: 'आभारी', wrong: ['greatful', 'gratefull', 'greteful'], tip: 'From gratitude → grate-ful (not great).' },
        { word: 'immediately', hi: 'तुरंत', wrong: ['immediatly', 'imediately', 'immidiatly'], tip: 'Keep silent "e" before "-ly": immediate + ly.' },
        { word: 'surprise', hi: 'आश्चर्य', wrong: ['suprise', 'surprize', 'surprice'], tip: 'Keep the first "r" in sur-prise.' },
        { word: 'business', hi: 'व्यवसाय / व्यापार', wrong: ['buisness', 'busness', 'bussiness'], tip: 'Busy (y → i) + ness = busi-ness.' },
        { word: 'argument', hi: 'तर्क / बहस', wrong: ['arguement', 'argumant', 'argyument'], tip: 'Drop the "e" from argue → argu-ment.' },
        { word: 'beautiful', hi: 'सुंदर', wrong: ['beatiful', 'beautifull', 'beutiful'], tip: 'B-e-a-u-t-i-ful (only single "l" at end).' },
        { word: 'queue', hi: 'कतार / पंक्ति', wrong: ['que', 'queu', 'quew'], tip: '"Q" followed by "ueue".' },
        { word: 'twelfth', hi: 'बारहवाँ', wrong: ['twelth', 'twelveth', 'twefth'], tip: 'Keep the "f" in twel-f-th.' },
        { word: 'rhythm', hi: 'ताल / लय', wrong: ['rythm', 'rhythym', 'rythem'], tip: 'No standard vowel; two h’s: r-h-y-t-h-m.' },
        { word: 'parallel', hi: 'समानांतर', wrong: ['paralel', 'parrallel', 'parellel'], tip: 'Double "l" in the middle ("ll"), single "r" and single "l" at end.' }
      ];

      const SENTENCE_FIX_BANK = [
        { sentHtml: 'She gave me some useful <del style="color:var(--error-text)">advise</del> before the exam.', answer: 'advice', options: ['advice', 'advise', 'advices', 'advising'], hi: 'सलाह (Noun) के लिए "advice" प्रयोग होता है; "advise" क्रिया है।' },
        { sentHtml: 'Please write your notes on fresh <del style="color:var(--error-text)">stationary</del>.', answer: 'stationery', options: ['stationery', 'stationary', 'stationry', 'stasionary'], hi: 'कागज-कलम सामग्री के लिए "stationery" (e) और स्थिर के लिए "stationary" (a) आता है।' },
        { sentHtml: 'Do not <del style="color:var(--error-text)">loose</del> your bus ticket!', answer: 'lose', options: ['lose', 'loose', 'losted', 'loosing'], hi: 'खो देने (Verb) के लिए "lose" (एक o) आता है; "loose" का अर्थ ढीला होता है।' },
        { sentHtml: 'Our school <del style="color:var(--error-text)">principle</del> announced a holiday.', answer: 'principal', options: ['principal', 'principle', 'princple', 'principel'], hi: 'प्रधानाचार्य के लिए "principal" और सिद्धांत के लिए "principle" आता है।' },
        { sentHtml: 'Everyone came <del style="color:var(--error-text)">accept</del> Rohan.', answer: 'except', options: ['except', 'accept', 'exsept', 'acsept'], hi: '"को छोड़कर" के लिए "except" आता है; "accept" का अर्थ स्वीकार करना है।' },
        { sentHtml: 'The heavy rain had a bad <del style="color:var(--error-text)">affect</del> on crops.', answer: 'effect', options: ['effect', 'affect', 'efects', 'affact'], hi: 'Noun ("असर") के लिए "effect" और Verb ("प्रभावित करना") के लिए "affect" आता है।' },
        { sentHtml: 'She is <del style="color:var(--error-text)">quiet</del> confident about her speech.', answer: 'quite', options: ['quite', 'quiet', 'quate', 'quit'], hi: '"काफ़ी / बहुत हद तक" के लिए "quite" और "शांत" के लिए "quiet" आता है।' },
        { sentHtml: 'I will check the <del style="color:var(--error-text)">calender</del> for next Monday.', answer: 'calendar', options: ['calendar', 'calender', 'calandar', 'callendar'], hi: 'सही वर्तनी "calendar" (-ar) होती है।' },
        { sentHtml: 'He wants to improve his English <del style="color:var(--error-text)">grammer</del>.', answer: 'grammar', options: ['grammar', 'grammer', 'gramar', 'grammarr'], hi: 'सही वर्तनी "grammar" (-ar) है।' },
        { sentHtml: 'Did you <del style="color:var(--error-text)">recieve</del> my formal email yesterday?', answer: 'receive', options: ['receive', 'recieve', 'receve', 'receeve'], hi: '"c" के बाद "ei" आता है: receive।' },
        { sentHtml: 'We should <del style="color:var(--error-text)">seperate</del> dry and wet waste.', answer: 'separate', options: ['separate', 'seperate', 'seprate', 'separete'], hi: 'सही वर्तनी sep-a-rate है।' },
        { sentHtml: 'The desert wind blew across the Sahara <del style="color:var(--error-text)">dessert</del>.', answer: 'desert', options: ['desert', 'dessert', 'desart', 'dezert'], hi: 'रेगिस्तान के लिए "desert" (एक s) और मिठाई के लिए "dessert" (दो s) आता है।' }
      ];

      // Add extra shuffled multi-letter words (incl. Oxford 3000 & Newspaper) from full 2.67L+ Vault
      const spVault = (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function')
        ? global.GrammarData.ensureFullVocabVault()
        : ((global.GrammarData && global.GrammarData.vocabVault) || { words: [] });
      const eligibleSpellWords = (spVault.words || [])
        .filter((w) => /^[a-z]{6,13}$/i.test(w.word) && w.meaningHi);
      const newsAndOxPriority = eligibleSpellWords.filter((w) => w.flags && (w.flags.includes('Newspaper & Editorial') || w.flags.includes('Oxford 3000')));
      const vaultWords = U.shuffleArray(newsAndOxPriority).slice(0, 60).concat(U.shuffleArray(eligibleSpellWords).slice(0, 60));
      vaultWords.forEach((vw) => {
        const w = vw.word.toLowerCase();
        if (SPELL_BANK.some((x) => x.word === w)) return;
        const swap = w.replace(/([a-z])([a-z])$/, '$2$1');
        const dup = w.replace(/([aeiou])/, '$1$1');
        const drop = w.slice(0, 2) + w.slice(3);
        const fakes = Array.from(new Set([swap, dup, drop].filter((f) => f && f !== w)));
        while (fakes.length < 3) fakes.push(w + 'e');
        SPELL_BANK.push({ word: w, hi: vw.meaningHi, wrong: fakes.slice(0, 3), tip: 'Hindi meaning: ' + vw.meaningHi + ' (' + (vw.pronHi || w) + ').' });
      });

      let mode = 'mcq'; // 'mcq' | 'fill' | 'sentence'
      let spScore = 0;
      let spAttempts = 0;
      let spStreak = 0;
      let qIdx = 0;

      const modeBar = U.el('div', { class: 'tab-strip', id: 'spell-mode-bar', style: 'margin:10px 0;' });
      const statsBadge = U.el('div', { id: 'spell-stats-badge', class: 'badge badge-primary', style: 'margin-bottom:10px;', text: 'Score: 0 · Streak: 0' });
      const spArena = U.el('div', { id: 'spell-fixer-stage' });
      arena.appendChild(modeBar);
      arena.appendChild(statsBadge);
      arena.appendChild(spArena);

      function updateBadge() {
        statsBadge.textContent = 'Score: ' + spScore + ' / ' + spAttempts + ' · Streak: ' + spStreak + ' 🔥';
      }

      function syncModes() {
        modeBar.innerHTML = '';
        [
          ['mcq', '1. Pick Correct Spelling (सही वर्तनी चुनें)'],
          ['fill', '2. Fill Missing Letters (अक्षर भरें व लिखें)'],
          ['sentence', '3. Fix Wrong Word in Sentence (वाक्य सुधारें)']
        ].forEach(([id, lbl]) => {
          const b = U.el('button', {
            type: 'button',
            class: 'tab-btn' + (mode === id ? ' is-active' : ''),
            'data-spell-mode': id,
            text: lbl,
            onClick: () => { mode = id; syncModes(); paintRound(); }
          });
          modeBar.appendChild(b);
        });
      }

      function shuffleArr(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      function recordResult(ok) {
        spAttempts += 1;
        if (ok) {
          spScore += 1;
          spStreak += 1;
          if (U.playSfx) U.playSfx('correct');
          if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
            global.GrammarProgress.recordHighScore('game-spelling-fixer', spScore, spStreak);
          }
          if (global.GrammarProgress && global.GrammarProgress.addXp) global.GrammarProgress.addXp(5 + (spStreak >= 3 ? 2 : 0));
        } else {
          spStreak = 0;
          if (U.playSfx) U.playSfx('wrong');
        }
        if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
          global.GrammarProgress.recordDailyActivity('games', 1);
        }
        updateBadge();
      }

      function paintRound() {
        spArena.innerHTML = '';
        updateBadge();

        if (mode === 'mcq') {
          const item = SPELL_BANK[qIdx % SPELL_BANK.length];
          const choices = shuffleArr([item.word, item.wrong[0], item.wrong[1], item.wrong[2]]);
          spArena.appendChild(U.el('div', { class: 'panel panel-tip' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
              U.el('strong', { text: 'Choose the 100% accurate English spelling for:' }),
              U.createSpeakButton(item.word, '🔊 Listen Word')
            ]),
            U.el('div', { lang: 'hi', style: 'font-size:1.1rem; font-weight:800; color:var(--primary); margin-top:6px;', text: item.hi })
          ]));

          const optsWrap = U.el('div', { class: 'option-list', style: 'margin-top:10px;' });
          const fb = U.el('div', { id: 'spell-mcq-fb', style: 'margin-top:10px;' });
          let locked = false;

          choices.forEach((opt) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn', text: opt });
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = opt === item.word;
              recordResult(ok);
              btn.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) {
                optsWrap.querySelectorAll('.option-btn').forEach((b) => {
                  if (b.textContent === item.word) b.classList.add('is-correct');
                });
              }
              fb.innerHTML = '';
              const saveSpBtn = U.el('button', {
                type: 'button',
                class: 'btn btn-xs btn-outline',
                style: 'margin-top:6px;',
                text: '+ Save "' + item.word + '" to Custom Vocab',
                onClick: () => {
                  if (global.GrammarProgress && global.GrammarProgress.addCustomVocab) {
                    global.GrammarProgress.addCustomVocab({ word: item.word, meaningHi: item.hi });
                    saveSpBtn.textContent = '✓ Saved to My Vocab';
                    saveSpBtn.disabled = true;
                  }
                }
              });
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct Spelling!' : 'Spelling Fix:', ok ? 'सही वर्तनी!' : 'सही वर्तनी देखें', ok ? 'check' : 'warning', [
                U.el('p', { style: 'margin:0; font-weight:700;', text: 'Correct word: ' + item.word + ' (' + item.hi + ')' }),
                U.el('p', { style: 'margin:4px 0 0;', text: 'Tip: ' + item.tip }),
                saveSpBtn
              ]));
            });
            optsWrap.appendChild(btn);
          });
          spArena.appendChild(optsWrap);
          spArena.appendChild(fb);
          spArena.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Spelling →', onClick: () => { qIdx += 1; paintRound(); } }));
        } else if (mode === 'fill') {
          const item = SPELL_BANK[qIdx % SPELL_BANK.length];
          const chars = item.word.split('');
          const masked = chars.map((ch, idx) => (idx === 0 || idx === chars.length - 1 || idx % 3 === 0) ? ch : '_').join(' ');

          spArena.appendChild(U.el('div', { class: 'panel panel-tip' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
              U.el('strong', { text: 'Complete the spelling pattern:' }),
              U.createSpeakButton(item.word, '🔊 Listen Word')
            ]),
            U.el('div', { style: 'font-family:var(--font-mono); font-size:1.35rem; font-weight:800; letter-spacing:0.12em; color:var(--primary); margin:8px 0;', text: masked }),
            U.el('div', { lang: 'hi', style: 'font-weight:700;', text: 'Meaning: ' + item.hi })
          ]));

          const inp = U.el('input', { type: 'text', id: 'spell-fill-input', class: 'input-field', placeholder: 'Type full correct word...', style: 'margin-top:10px;', autocomplete: 'off', spellcheck: 'false' });
          const checkBtn = U.el('button', { type: 'button', id: 'spell-fill-check', class: 'btn btn-sm btn-primary', text: 'Check Spelling ✓' });
          const hintBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '💡 Tip' });
          const nextBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Word →', onClick: () => { qIdx += 1; paintRound(); } });
          const fb = U.el('div', { id: 'spell-fill-fb', style: 'margin-top:10px;' });

          hintBtn.addEventListener('click', () => {
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel('tip', 'Spelling Hint', 'संकेत', 'info', U.el('p', { style: 'margin:0;', text: item.tip })));
          });

          checkBtn.addEventListener('click', () => {
            const val = String(inp.value || '').trim().toLowerCase();
            if (!val) return;
            const ok = val === item.word.toLowerCase();
            recordResult(ok);
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact Match!' : 'Needs Correction', ok ? 'बिल्कुल सही वर्तनी!' : 'सुधार देखें', ok ? 'check' : 'warning', [
              U.el('p', { style: 'margin:0; font-weight:700;', text: 'Your spelling: ' + val + '  |  Correct: ' + item.word }),
              U.el('p', { style: 'margin:4px 0 0;', text: 'Tip: ' + item.tip })
            ]));
          });

          spArena.appendChild(inp);
          spArena.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [checkBtn, hintBtn, nextBtn]));
          spArena.appendChild(fb);
        } else {
          const sItem = SENTENCE_FIX_BANK[qIdx % SENTENCE_FIX_BANK.length];
          const pBox = U.el('div', { class: 'panel panel-mistake' });
          pBox.appendChild(U.el('div', { style: 'font-size:0.84rem; font-weight:700; color:var(--text-secondary); margin-bottom:6px;', text: 'Replace the struck-out wrong word in this sentence:' }));
          const sentP = U.el('p', { style: 'font-size:1.05rem; font-weight:700; margin:0;' });
          sentP.innerHTML = sItem.sentHtml;
          pBox.appendChild(sentP);
          spArena.appendChild(pBox);

          const opts = shuffleArr(sItem.options);
          const optsWrap = U.el('div', { class: 'option-list', style: 'margin-top:10px;' });
          const fb = U.el('div', { id: 'spell-sent-fb', style: 'margin-top:10px;' });
          let locked = false;

          opts.forEach((opt) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn', text: opt });
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = opt === sItem.answer;
              recordResult(ok);
              btn.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) {
                optsWrap.querySelectorAll('.option-btn').forEach((b) => {
                  if (b.textContent === sItem.answer) b.classList.add('is-correct');
                });
              }
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Sentence Fixed!' : 'Correct Replacement:', ok ? 'वाक्य बिल्कुल सही सुधरा!' : 'सही शब्द देखें', ok ? 'check' : 'warning', [
                U.el('p', { style: 'margin:0; font-weight:700;', text: 'Correct Word: ' + sItem.answer }),
                U.el('p', { lang: 'hi', style: 'margin:4px 0 0;', text: sItem.hi })
              ]));
            });
            optsWrap.appendChild(btn);
          });
          spArena.appendChild(optsWrap);
          spArena.appendChild(fb);
          spArena.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Sentence Fix →', onClick: () => { qIdx += 1; paintRound(); } }));
        }
      }

      syncModes();
      paintRound();
    }
  }

  global.GrammarGames = {
    renderGamesHub,
    GAMES
  };
})(window);
