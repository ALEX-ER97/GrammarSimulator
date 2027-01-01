/* ==========================================================================
   GrammarSimulator — 8 New Arcade Games Module (100% Offline, EN + हिंदी)
   1) Hangman / Word Rescue
   2) Word Search 8x8 Grid
   3) 60-Second Rapid Fire Blitz
   4) Voice & Pronunciation Challenge (Speak OR Listen & Match)
   5) Active ↔ Passive & Direct ↔ Indirect Flipper
   6) Memory Flip Pairs (12 / 16 cards)
   7) Idioms Story Context & Phrasal Verb Builder
   8) Punctuation & Capitalisation Doctor
   ========================================================================== */
(function (global) {
  'use strict';

  const ARCADE_GAMES = [
    { id: 'hangman', title: { en: 'Hangman / Word Rescue', hi: 'अक्षर अनुमान खेल (वर्ड रेस्क्यू)' }, desc: { en: 'Guess hidden English letters from Hindi meaning using the A–Z keyboard before 6 misses.', hi: 'हिंदी अर्थ देखकर 6 गलत प्रयासों से पहले A–Z कीबोर्ड से सही शब्द पहचानें।' } },
    { id: 'word-search', title: { en: 'Word Search Grid (8×8)', hi: 'शब्द खोज पहेली ग्रिड' }, desc: { en: 'Find category-based hidden English words inside an interactive 8×8 puzzle grid.', hi: '8×8 अक्षर ग्रिड के अंदर छिपे हुए श्रेणी-वार अंग्रेज़ी शब्द खोजें।' } },
    { id: 'rapid-fire', title: { en: '60-Second Rapid Fire', hi: '60-सेकंड तेज़ चुनौती' }, desc: { en: 'Race against a 60s countdown across Articles, Prepositions, Verbs, and Synonyms with combo multipliers.', hi: '60 सेकंड में Articles, Prepositions, क्रिया रूप और पर्यायवाची के तेज़ प्रश्न हल करें।' } },
    { id: 'voice-challenge', title: { en: 'Voice & Pronunciation Lab', hi: 'उच्चारण व श्रवण चुनौती' }, desc: { en: 'Practice Minimal Pairs (ship/sheep, live/leave) via microphone check or 100% offline Listen-Match.', hi: 'बोलकर उच्चारण जाँचें या बिना माइक वाले फ़ोन पर सुनकर समान ध्वनि शब्दों में अंतर पहचानें।' } },
    { id: 'voice-narration-flip', title: { en: 'Voice & Narration Flipper', hi: 'वाच्य व कथन परिवर्तन खेल' }, desc: { en: 'Transform Active ↔ Passive Voice and Direct ↔ Indirect Speech using clickable word tiles.', hi: 'टाइल्स जोड़कर Active को Passive और Direct को Indirect Speech में बदलें।' } },
    { id: 'memory-cards', title: { en: 'Memory Flip Pairs (12/16)', hi: 'मेमोरी कार्ड मिलान खेल' }, desc: { en: 'Flip bilingual cards to match English words or V1 verbs with their Hindi meanings or V2 forms.', hi: 'कार्ड पलटकर अंग्रेज़ी शब्दों व क्रियाओं का हिंदी अर्थ या V2 रूप से मिलान करें।' } },
    { id: 'idiom-phrasal', title: { en: 'Idioms & Phrasal Context', hi: 'मुहावरे व वाक्यांश-क्रिया खेल' }, desc: { en: 'Pick the natural Idiom or Phrasal Verb (look after, give up) that fits each real-life situation.', hi: 'परिस्थिति के अनुसार सही मुहावरा या Phrasal Verb (look after, give up) चुनें।' } },
    { id: 'punctuation-doc', title: { en: 'Punctuation Doctor', hi: 'विराम चिह्न व कैपिटल सुधारक' }, desc: { en: 'Repair unpunctuated sentences by fixing Capital letters, commas, apostrophes, and end marks.', hi: 'बिना विराम चिह्न वाले वाक्यों में बड़े अक्षर, अल्प विराम, अपॉस्ट्रॉफी और (?) / (.) सुधारें।' } },
    { id: 'para-jumble', title: { en: 'Para-Jumble (PQRS Order)', hi: 'अनुच्छेद क्रम (PQRS) खेल' }, desc: { en: 'Arrange 4 jumbled sentences (P, Q, R, S) into a logical coherent paragraph for board & SSC exams.', hi: 'SSC, Banking व स्कूल परीक्षाओं के लिए P, Q, R, S वाक्यों को तार्किक क्रम में जमाएँ।' } },
    { id: 'picture-quiz', title: { en: 'Visual SVG Picture-Word Quiz', hi: 'चित्र देखकर शब्द पहचानें खेल' }, desc: { en: 'Look at clear vector illustrations and match the exact English word with Hindi meaning and audio.', hi: 'रंगीन SVG चित्र देखकर सही अंग्रेज़ी और हिंदी शब्द पहचानें व उच्चारण सुनें।' } },
    { id: 'crossword', title: { en: 'Interactive Crossword Puzzle', hi: 'अंग्रेज़ी–हिंदी वर्ग पहेली' }, desc: { en: 'Fill interlocking Across and Down grid cells from bilingual Hindi clues and hints.', hi: 'द्विभाषी हिंदी संकेतों की सहायता से Across और Down वर्ग पहेली भरें।' } },
    { id: 'word-ladder', title: { en: 'Word Ladder (1-Letter Step)', hi: 'शब्द सीढ़ी (1-अक्षर बदलाव खेल)' }, desc: { en: 'Transform Start Word into Goal Word one letter per step (e.g., CAT → COT → DOT → DOG).', hi: 'हर चरण में केवल 1 अक्षर बदलकर शुरुआती शब्द से लक्ष्य शब्द तक पहुँचें।' } },
    { id: 'spin-wheel', title: { en: 'Spin-the-Wheel Daily Challenge', hi: 'स्पिन व्हील बोनस चुनौती' }, desc: { en: 'Spin the colorful topic wheel (Tenses, Idioms, Silent Letters, Prepositions, GK) for bonus XP!', hi: 'रंगीन पहिया घुमाकर चुनी हुई श्रेणी के बोनस सवाल हल करें और XP कमाएँ!' } },
    { id: 'falling-words', title: { en: 'Word Defender (Speed Choice)', hi: 'वर्ड डिफ़ेंडर (तेज़ शब्द चुनाव)' }, desc: { en: 'Stop falling words before the bar hits 0 by picking the exact Hindi meaning or grammar fix.', hi: 'समय समाप्त होने से पहले गिरते हुए शब्द का सही अर्थ या सुधार चुनकर स्कोर बचाएँ।' } },
    { id: 'connect-pairs', title: { en: 'Connect-the-Pairs Tap Matrix', hi: 'जोड़ी मिलान मैट्रिक्स खेल' }, desc: { en: 'Match 5 English words or V1 verbs on the left with their exact Hindi meanings or V2 forms on the right.', hi: 'बाएँ दिए अंग्रेज़ी शब्दों/V1 क्रियाओं को दाएँ उनके सही हिंदी अर्थ/V2 से मिलाएँ।' } },
    { id: 'four-clues', title: { en: '4-Clue Word Guess', hi: '4-संकेत शब्द पहचान खेल' }, desc: { en: 'Reveal up to 4 progressive hints (Category, Synonym, Hindi Meaning, Example) — fewer hints = higher XP!', hi: '1 शब्द के 4 संकेत एक-एक कर खोलें — कम संकेतों में पहचानने पर ज़्यादा अंक पाएं!' } }
  ];

  function saveScore(gameKey, score, streak) {
    if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
      global.GrammarProgress.recordHighScore(gameKey, score, streak || 0);
    }
    if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
      global.GrammarProgress.recordDailyActivity('games', 1);
    }
    if (global.GrammarProgress && global.GrammarProgress.addXp && score > 0) {
      global.GrammarProgress.addXp(Math.min(12, Math.max(2, Math.round(score / 2))));
    }
    if (streak && streak >= 10 && global.GrammarUtils) {
      global.GrammarUtils.toast('🏆 10-Streak Mastery! / लगातार 10 सही उत्तर!', 'success');
    }
  }

  function renderArcadeGame(arena, gameId, ctx) {
    const U = global.GrammarUtils;
    const vault = (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function')
      ? global.GrammarData.ensureFullVocabVault()
      : ((global.GrammarData && global.GrammarData.vocabVault) || { words: [], verbs: [], synonyms: [] });
    const diff = (ctx && ctx.difficulty) || 'all';
    const maxRounds = (ctx && ctx.mode === 'round10') ? 10 : 0;

    /* 1. HANGMAN / WORD RESCUE */
    if (gameId === 'hangman') {
      let hmSrc = 'all';
      const srcRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;' });
      [
        ['all', 'All Words (108k+)'],
        ['oxford', '📕 Oxford 3000'],
        ['newspaper', '📰 10-Yr Newspaper'],
        ['verbs', '⚡ Verbs V1']
      ].forEach(([id, lbl]) => {
        srcRow.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (hmSrc === id ? 'btn-primary' : 'btn-outline'),
          'data-hm-src': id,
          text: lbl,
          onClick: () => {
            hmSrc = id;
            srcRow.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-xs ' + (b.dataset.hmSrc === hmSrc ? 'btn-primary' : 'btn-outline'); });
            round = 0;
            startHangmanRound();
          }
        }));
      });
      arena.appendChild(srcRow);

      const fallbackWords = [
        { word: 'honesty', meaningHi: 'ईमानदारी', category: 'Values' },
        { word: 'grammar', meaningHi: 'व्याकरण', category: 'Language' },
        { word: 'calendar', meaningHi: 'पंचांग / कैलेंडर', category: 'Time' },
        { word: 'courage', meaningHi: 'साहस / हिम्मत', category: 'Values' }
      ];
      function getHangmanPool() {
        let base = hmSrc === 'verbs'
          ? (vault.verbs || []).map((v) => ({ word: v.v1, meaningHi: v.meaningHi, category: 'Verbs', exampleHi: v.exampleHi }))
          : (vault.words || []).filter((w) => {
            if (hmSrc === 'oxford') return w.flags && w.flags.includes('Oxford 3000');
            if (hmSrc === 'newspaper') return w.flags && w.flags.includes('Newspaper & Editorial');
            return true;
          });
        const filtered = base.filter((w) => {
          if (!/^[a-z]{4,11}$/i.test(w.word) || !w.meaningHi) return false;
          const len = w.word.length;
          if (diff === 'easy') return len <= 5;
          if (diff === 'medium') return len >= 6 && len <= 8;
          if (diff === 'hard') return len >= 9;
          return true;
        });
        return filtered.length >= 4 ? filtered : fallbackWords;
      }
      let score = 0;
      let streak = 0;
      let round = 0;
      const box = U.el('div', { id: 'hangman-stage' });
      arena.appendChild(box);

      function startHangmanRound() {
        box.innerHTML = '';
        if (maxRounds && round >= maxRounds) {
          box.appendChild(U.semanticPanel('success', 'Round of 10 Complete! Score: ' + score + ' / 10', '10 शब्दों का राउंड पूरा हुआ!', 'check',
            U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Play Again', onClick: () => { score = 0; round = 0; streak = 0; startHangmanRound(); } })));
          return;
        }
        round += 1;
        const activePool = getHangmanPool();
        const pick = activePool[Math.floor(Math.random() * activePool.length)];
        const word = pick.word.toUpperCase();
        const guessed = new Set();
        let misses = 0;
        const maxMiss = 6;
        let finished = false;

        const statusRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-bottom:8px;' });
        const livesBadge = U.el('span', { class: 'badge badge-warn', id: 'hangman-lives', text: 'Mistakes: 0 / 6' });
        const scoreBadge = U.el('span', { class: 'badge badge-primary', text: 'Score: ' + score + ' · Streak: ' + streak });
        statusRow.appendChild(livesBadge);
        statusRow.appendChild(scoreBadge);
        box.appendChild(statusRow);

        box.appendChild(U.el('div', { class: 'panel panel-tip' }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
            U.el('span', { class: 'badge', text: 'Category: ' + (pick.category || 'Vocab') }),
            U.createSpeakButton(pick.word, '🔊 Hint Audio')
          ]),
          U.el('div', { lang: 'hi', style: 'font-size:1.15rem; font-weight:800; color:var(--primary); margin-top:6px;', text: 'Hindi Meaning / संकेत: ' + pick.meaningHi })
        ]));

        const slotsWrap = U.el('div', { class: 'hangman-word-slots', id: 'hangman-slots' });
        const kbdWrap = U.el('div', { class: 'hangman-kbd', id: 'hangman-kbd' });
        const fb = U.el('div', { id: 'hangman-fb', style: 'margin-top:8px;' });
        const nextBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:8px;', text: 'Next Word →', onClick: startHangmanRound });

        function redrawSlots() {
          slotsWrap.innerHTML = '';
          let solved = true;
          word.split('').forEach((ch) => {
            const shown = guessed.has(ch) || finished ? ch : '';
            if (!guessed.has(ch)) solved = false;
            slotsWrap.appendChild(U.el('span', { class: 'hangman-slot', text: shown }));
          });
          livesBadge.textContent = 'Mistakes: ' + misses + ' / ' + maxMiss;
          if (solved && !finished) {
            finished = true;
            score += 1;
            streak += 1;
            saveScore('game-hangman', score, streak);
            if (U.playSfx) U.playSfx('correct');
            U.speakEnglish(pick.word);
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel('success', 'Word Rescued! (' + pick.word + ')', 'शाबाश! बिल्कुल सही शब्द!', 'check',
              U.bilingualPair({ en: 'Pronunciation & Meaning: ' + pick.word + ' — ' + pick.meaningHi, hi: pick.exampleHi || '' }, { noExpand: true })));
          } else if (misses >= maxMiss && !finished) {
            finished = true;
            streak = 0;
            fb.innerHTML = '';
            const saveBtn = U.el('button', {
              type: 'button',
              class: 'btn btn-xs btn-outline',
              text: '+ Save to Custom Vocab',
              onClick: () => {
                if (global.GrammarProgress && global.GrammarProgress.addCustomVocab) {
                  global.GrammarProgress.addCustomVocab({ word: pick.word, meaningHi: pick.meaningHi, pronHi: pick.pronHi || '', exampleEn: pick.exampleEn || '' });
                  saveBtn.textContent = '✓ Saved!';
                  saveBtn.disabled = true;
                }
              }
            });
            fb.appendChild(U.semanticPanel('mistake', 'Out of Attempts! Word: ' + pick.word, 'प्रयास समाप्त! सही शब्द: ' + pick.word, 'warning', [
              U.el('p', { style: 'margin:0 0 6px;', text: pick.word + ' — ' + pick.meaningHi }),
              saveBtn
            ]));
            redrawSlots();
          }
        }

        function handleLetter(ltr, btn) {
          if (finished || guessed.has(ltr)) return;
          guessed.add(ltr);
          if (word.includes(ltr)) {
            if (btn) btn.classList.add('is-hit');
          } else {
            misses += 1;
            if (btn) btn.classList.add('is-miss');
          }
          if (btn) btn.disabled = true;
          redrawSlots();
        }

        'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ltr) => {
          const kb = U.el('button', { type: 'button', class: 'kbd-key', 'data-key': ltr, text: ltr });
          kb.addEventListener('click', () => handleLetter(ltr, kb));
          kbdWrap.appendChild(kb);
        });

        box.appendChild(slotsWrap);
        box.appendChild(kbdWrap);
        box.appendChild(fb);
        box.appendChild(nextBtn);
        redrawSlots();
      }
      startHangmanRound();
      return;
    }

    /* 2. WORD SEARCH 8×8 GRID */
    if (gameId === 'word-search') {
      const catSel = U.el('select', { class: 'select-field', id: 'ws-cat-sel', style: 'max-width:260px; margin-bottom:10px;' });
      const cats = ['ALL', 'Oxford 3000', 'Newspaper & Editorial', 'Animals', 'Spices & Herbs', 'Fruits', 'Electrical & Electronics', 'Vegetables & Greens'];
      cats.forEach((c) => catSel.appendChild(U.el('option', { value: c, text: c === 'ALL' ? 'All Categories' : c })));
      const wsMount = U.el('div', { id: 'ws-mount' });
      let wsSolvedTotal = 0;

      arena.appendChild(catSel);
      arena.appendChild(wsMount);

      function buildPuzzle() {
        wsMount.innerHTML = '';
        const SIZE = 8;
        const cat = catSel.value;
        let pool = (vault.words || []).filter((w) => {
          if (!/^[a-z]{3,7}$/i.test(w.word)) return false;
          if (cat === 'Oxford 3000') return w.flags && w.flags.includes('Oxford 3000');
          if (cat === 'Newspaper & Editorial') return w.flags && w.flags.includes('Newspaper & Editorial');
          return cat === 'ALL' || (w.category || '').toLowerCase().includes(cat.split(' ')[0].toLowerCase());
        });
        if (pool.length < 5) {
          pool = [
            { word: 'TIGER', meaningHi: 'बाघ' },
            { word: 'CUMIN', meaningHi: 'जीरा' },
            { word: 'APPLE', meaningHi: 'सेब' },
            { word: 'VOLT', meaningHi: 'वोल्ट' },
            { word: 'MANGO', meaningHi: 'आम' },
            { word: 'READ', meaningHi: 'पढ़ना' }
          ];
        }
        const chosenWords = U.shuffleArray(pool).slice(0, 5).map((w) => ({
          word: w.word.toUpperCase(),
          hi: w.meaningHi || w.word,
          found: false,
          cells: []
        }));

        const grid = Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
        chosenWords.forEach((item) => {
          for (let tries = 0; tries < 40; tries += 1) {
            const horiz = Math.random() < 0.55;
            const r = Math.floor(Math.random() * (horiz ? SIZE : SIZE - item.word.length + 1));
            const c = Math.floor(Math.random() * (horiz ? SIZE - item.word.length + 1 : SIZE));
            let ok = true;
            for (let i = 0; i < item.word.length; i += 1) {
              const rr = horiz ? r : r + i;
              const cc = horiz ? c + i : c;
              if (grid[rr][cc] && grid[rr][cc] !== item.word[i]) { ok = false; break; }
            }
            if (ok) {
              for (let i = 0; i < item.word.length; i += 1) {
                const rr = horiz ? r : r + i;
                const cc = horiz ? c + i : c;
                grid[rr][cc] = item.word[i];
                item.cells.push(rr + ',' + cc);
              }
              break;
            }
          }
        });

        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let r = 0; r < SIZE; r += 1) {
          for (let c = 0; c < SIZE; c += 1) {
            if (!grid[r][c]) grid[r][c] = letters[Math.floor(Math.random() * letters.length)];
          }
        }

        const activeWords = chosenWords.filter((w) => w.cells.length > 0);
        const picked = [];
        const foundCells = new Set();

        wsMount.appendChild(U.bilingualPair({
          en: 'Tap letters of any hidden word in sequence (Row or Column) to mark it found!',
          hi: 'ग्रिड में छिपे शब्दों के अक्षरों पर क्रम से टैप करें!'
        }, { noExpand: true }));

        const chipsWrap = U.el('div', { id: 'ws-targets', style: 'display:flex; flex-wrap:wrap; gap:6px; margin:8px 0;' });
        const gridEl = U.el('div', { class: 'ws-grid', id: 'ws-grid' });
        const clearSelBtn = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: 'Clear Tap Selection' });
        const newBtn = U.el('button', { type: 'button', class: 'btn btn-xs btn-primary', text: '↻ New Puzzle Grid', onClick: buildPuzzle });

        function syncTargets() {
          chipsWrap.innerHTML = '';
          activeWords.forEach((w) => {
            chipsWrap.appendChild(U.el('span', {
              class: 'badge ' + (w.found ? 'badge-success' : 'badge-primary'),
              style: w.found ? 'text-decoration:line-through;' : '',
              text: w.word + ' (' + w.hi + ')' + (w.found ? ' ✓' : '')
            }));
          });
        }

        function paintGrid() {
          gridEl.innerHTML = '';
          for (let r = 0; r < SIZE; r += 1) {
            for (let c = 0; c < SIZE; c += 1) {
              const key = r + ',' + c;
              const isFound = foundCells.has(key);
              const isPicked = picked.includes(key);
              const cell = U.el('button', {
                type: 'button',
                class: 'ws-cell' + (isFound ? ' is-found' : '') + (isPicked ? ' is-picked' : ''),
                'data-cell': key,
                text: grid[r][c]
              });
              cell.addEventListener('click', () => {
                if (picked.includes(key)) {
                  picked.splice(picked.indexOf(key), 1);
                } else {
                  picked.push(key);
                }
                const pickedStr = picked.map((k) => {
                  const [rr, cc] = k.split(',').map(Number);
                  return grid[rr][cc];
                }).join('');
                const match = activeWords.find((w) => !w.found && (w.word === pickedStr || w.word === pickedStr.split('').reverse().join('')));
                if (match && match.cells.every((mc) => picked.includes(mc))) {
                  match.found = true;
                  match.cells.forEach((mc) => foundCells.add(mc));
                  picked.length = 0;
                  wsSolvedTotal += 1;
                  saveScore('game-word-search', wsSolvedTotal, 0);
                  U.speakEnglish(match.word);
                  U.toast('Found ' + match.word + ' (' + match.hi + ')!', 'success');
                  syncTargets();
                }
                paintGrid();
              });
              gridEl.appendChild(cell);
            }
          }
        }

        clearSelBtn.addEventListener('click', () => { picked.length = 0; paintGrid(); });
        syncTargets();
        paintGrid();
        wsMount.appendChild(chipsWrap);
        wsMount.appendChild(gridEl);
        wsMount.appendChild(U.el('div', { style: 'display:flex; justify-content:center; gap:8px; margin-top:8px;' }, [clearSelBtn, newBtn]));
      }

      catSel.addEventListener('change', buildPuzzle);
      buildPuzzle();
      return;
    }

    /* 3. 60-SECOND RAPID FIRE BLITZ */
    if (gameId === 'rapid-fire') {
      const box = U.el('div', { id: 'rapid-fire-stage' });
      arena.appendChild(box);
      let timeLeft = 60;
      let running = false;
      let score = 0;
      let combo = 0;
      let timerId = null;

      function nextRapidQ() {
        const typePick = Math.random();
        if (typePick < 0.28 && vault.verbs && vault.verbs.length >= 4) {
          const v = vault.verbs[Math.floor(Math.random() * vault.verbs.length)];
          const dist = U.shuffleArray(vault.verbs.filter((x) => x.v1 !== v.v1)).slice(0, 3).map((x) => x.v2 + ' / ' + x.v3);
          const ans = v.v2 + ' / ' + v.v3;
          return { prompt: 'V2 / V3 forms of "' + v.v1 + '" (' + v.meaningHi + '):', opts: U.shuffleArray([ans].concat(dist)), ans: ans };
        }
        if (typePick < 0.56 && vault.synonyms && vault.synonyms.length >= 4) {
          const s = vault.synonyms[Math.floor(Math.random() * vault.synonyms.length)];
          const ans = s.synonyms[0];
          const dist = U.shuffleArray(vault.synonyms.filter((x) => x.word !== s.word)).slice(0, 3).map((x) => x.synonyms[0]);
          return { prompt: 'Synonym of "' + s.word + '" (' + s.meaningHi + '):', opts: U.shuffleArray([ans].concat(dist)), ans: ans };
        }
        if (typePick < 0.82 && vault.words && vault.words.length >= 4) {
          const newsOrOx = vault.words.filter((w) => w.meaningHi && w.flags && (w.flags.includes('Newspaper & Editorial') || w.flags.includes('Oxford 3000')));
          const pool = newsOrOx.length >= 4 ? newsOrOx : vault.words.filter((w) => w.meaningHi);
          const w = pool[Math.floor(Math.random() * pool.length)];
          const dist = U.shuffleArray(pool.filter((x) => x.word !== w.word)).slice(0, 3).map((x) => x.meaningHi);
          return { prompt: '[' + (w.category || 'Vocab') + '] Hindi meaning of "' + w.word + '":', opts: U.shuffleArray([w.meaningHi].concat(dist)), ans: w.meaningHi };
        }
        const artPrep = [
          { prompt: 'Fill article: "She is ___ honest judge."', opts: ['a', 'an', 'the', 'no article'], ans: 'an' },
          { prompt: 'Fill article: "He studies at ___ university."', opts: ['a', 'an', 'the', 'no article'], ans: 'a' },
          { prompt: 'Fill preposition: "We meet ___ Monday morning."', opts: ['in', 'on', 'at', 'by'], ans: 'on' },
          { prompt: 'Fill preposition: "She has lived here ___ 2021."', opts: ['for', 'from', 'since', 'by'], ans: 'since' },
          { prompt: 'Fill preposition: "Wait ___ the bus stop."', opts: ['at', 'in', 'on', 'into'], ans: 'at' },
          { prompt: 'Choose correct verb: "Neither Aman nor his friends ___ ready."', opts: ['is', 'was', 'are', 'has'], ans: 'are' }
        ];
        return artPrep[Math.floor(Math.random() * artPrep.length)];
      }

      function paintState() {
        box.innerHTML = '';
        const head = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px; margin-bottom:10px;' }, [
          U.el('span', { class: 'badge badge-warn', id: 'rf-timer', text: '⏱️ ' + timeLeft + 's' }),
          U.el('span', { class: 'badge badge-primary', id: 'rf-score', text: 'Score: ' + score + ' · Combo ×' + Math.min(4, 1 + Math.floor(combo / 3)) })
        ]);
        box.appendChild(head);

        if (!running && timeLeft === 60) {
          box.appendChild(U.bilingualPair({
            en: 'Answer as many grammar & vocabulary questions as you can in 60 seconds! Streak builds ×2, ×3, ×4 combo points.',
            hi: '60 सेकंड में अधिक से अधिक सही उत्तर दें। लगातार सही उत्तर पर कॉम्बो बोनस मिलेगा!'
          }, { noExpand: true }));
          box.appendChild(U.el('button', {
            type: 'button',
            id: 'rf-start-btn',
            class: 'btn btn-primary',
            style: 'margin-top:10px;',
            text: '⚡ Start 60s Blitz / शुरू करें',
            onClick: () => {
              running = true;
              score = 0;
              combo = 0;
              timeLeft = 60;
              timerId = setInterval(() => {
                if (!document.getElementById('rf-timer')) { clearInterval(timerId); return; }
                timeLeft -= 1;
                if (timeLeft <= 0) {
                  timeLeft = 0;
                  running = false;
                  clearInterval(timerId);
                  saveScore('game-rapid-fire', score, combo);
                  paintState();
                  return;
                }
                const tEl = document.getElementById('rf-timer');
                if (tEl) tEl.textContent = '⏱️ ' + timeLeft + 's';
              }, 1000);
              paintState();
            }
          }));
          return;
        }

        if (!running && timeLeft === 0) {
          box.appendChild(U.semanticPanel('success', 'Time Up! Final Score: ' + score, 'समय समाप्त! कुल स्कोर: ' + score, 'check',
            U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Play Another 60s Round', onClick: () => { timeLeft = 60; paintState(); } })));
          return;
        }

        const q = nextRapidQ();
        box.appendChild(U.el('h3', { text: q.prompt }));
        const opts = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
        q.opts.forEach((opt) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
          b.addEventListener('click', () => {
            if (!running) return;
            if (opt === q.ans) {
              combo += 1;
              score += Math.min(4, 1 + Math.floor(combo / 3));
              saveScore('game-rapid-fire', score, combo);
            } else {
              combo = 0;
            }
            paintState();
          });
          opts.appendChild(b);
        });
        box.appendChild(opts);
      }
      paintState();
      return;
    }

    /* 4. VOICE & PRONUNCIATION CHALLENGE */
    if (gameId === 'voice-challenge') {
      const MIN_PAIRS = [
        { a: 'ship', b: 'sheep', hiA: 'जहाज़', hiB: 'भेड़', tip: 'Short /ɪ/ (ship) vs long /iː/ (sheep)' },
        { a: 'live', b: 'leave', hiA: 'रहना', hiB: 'छोड़ना / निकलना', tip: 'Short /ɪ/ vs long /iː/' },
        { a: 'sit', b: 'seat', hiA: 'बैठना', hiB: 'सीट', tip: 'Quick "sit" vs stretched "seat"' },
        { a: 'pull', b: 'pool', hiA: 'खींचना', hiB: 'तालाब / पूल', tip: 'Short /ʊ/ vs long /uː/' },
        { a: 'van', b: 'wan', hiA: 'गाड़ी (वैन)', hiB: 'पीला / फीका', tip: 'Teeth-on-lip /v/ vs rounded lips /w/' },
        { a: 'rice', b: 'rise', hiA: 'चावल', hiB: 'उगना / बढ़ना', tip: 'Sharp /s/ vs voiced buzzing /z/' },
        { a: 'pat', b: 'bat', hiA: 'थपथपाना', hiB: 'बल्ला / चमगादड़', tip: 'Unvoiced puff /p/ vs voiced /b/' },
        { a: 'bit', b: 'beat', hiA: 'टुकड़ा', hiB: 'हराना / धड़कन', tip: 'Short /ɪ/ vs long /iː/' }
      ];
      let vIdx = 0;
      let vScore = 0;
      const vBox = U.el('div', { id: 'voice-challenge-stage' });
      arena.appendChild(vBox);

      function renderVoiceRound() {
        vBox.innerHTML = '';
        const pair = MIN_PAIRS[vIdx % MIN_PAIRS.length];
        const target = Math.random() < 0.5 ? pair.a : pair.b;
        const targetHi = target === pair.a ? pair.hiA : pair.hiB;

        vBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:10px;', text: 'Pair ' + ((vIdx % MIN_PAIRS.length) + 1) + ' / ' + MIN_PAIRS.length + ' · Score: ' + vScore }));
        vBox.appendChild(U.el('div', { class: 'panel panel-tip' }, [
          U.el('strong', { text: 'Contrast: "' + pair.a + '" (' + pair.hiA + ') vs "' + pair.b + '" (' + pair.hiB + ')' }),
          U.el('p', { style: 'margin:4px 0 0; font-size:0.86rem;', text: 'Rule: ' + pair.tip })
        ]));

        // Mode A: Offline Listen & Distinguish
        const listenRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0; align-items:center;' }, [
          U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '🔊 Play Mystery Word', onClick: () => U.speakEnglish(target, { rate: 0.85 }) }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Speak "' + pair.a + '"', onClick: () => U.speakEnglish(pair.a) }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Speak "' + pair.b + '"', onClick: () => U.speakEnglish(pair.b) })
        ]);
        vBox.appendChild(listenRow);

        const fb = U.el('div', { id: 'voice-fb', style: 'margin-top:8px;' });
        const choiceRow = U.el('div', { class: 'option-list' });
        let answered = false;
        [pair.a, pair.b].forEach((word) => {
          const btn = U.el('button', { type: 'button', class: 'option-btn', text: 'I heard: "' + word + '"' });
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const ok = word === target;
            if (ok) {
              vScore += 1;
              saveScore('game-voice-challenge', vScore, 0);
            }
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Sharp Listening!' : 'Word was: "' + target + '"', ok ? 'बिल्कुल सही पहचाना!' : 'सही शब्द: ' + target + ' (' + targetHi + ')', ok ? 'check' : 'warning',
              U.el('p', { style: 'margin:0;', text: pair.tip })));
          });
          choiceRow.appendChild(btn);
        });
        vBox.appendChild(choiceRow);

        // Mode B: Optional Microphone Check via SpeechRecognition
        const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
        const micRow = U.el('div', { style: 'margin-top:10px; display:flex; flex-wrap:wrap; gap:8px; align-items:center;' });
        const micBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-amber', text: '🎙️ Speak "' + pair.a + ' ' + pair.b + '"' });
        micBtn.addEventListener('click', () => {
          if (!SR) {
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel('tip', 'Speech Recognition Unavailable Offline', 'इस ब्राउज़र में माइक जाँच उपलब्ध नहीं — ऊपर "Listen & Distinguish" अभ्यास का प्रयोग करें।', 'info'));
            return;
          }
          try {
            const rec = new SR();
            rec.lang = 'en-IN';
            micBtn.textContent = 'Listening...';
            rec.onresult = (ev) => {
              const said = (ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
              const matched = said.toLowerCase().includes(pair.a) || said.toLowerCase().includes(pair.b);
              if (matched) { vScore += 1; saveScore('game-voice-challenge', vScore, 0); }
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(matched ? 'success' : 'tip', 'Heard: "' + said + '"', matched ? 'बढ़िया उच्चारण!' : 'फिर प्रयास करें', matched ? 'check' : 'info'));
              micBtn.textContent = '🎙️ Speak "' + pair.a + ' ' + pair.b + '"';
            };
            rec.onerror = () => { micBtn.textContent = '🎙️ Speak "' + pair.a + ' ' + pair.b + '"'; };
            rec.start();
          } catch (e) {}
        });
        micRow.appendChild(micBtn);
        micRow.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Sound Pair →', onClick: () => { vIdx += 1; renderVoiceRound(); } }));
        vBox.appendChild(micRow);
        vBox.appendChild(fb);
      }
      renderVoiceRound();
      return;
    }

    /* 5. ACTIVE ↔ PASSIVE & DIRECT ↔ INDIRECT SENTENCE FLIPPER */
    if (gameId === 'voice-narration-flip') {
      const FLIPS = [
        { type: 'Active → Passive', src: 'Riya writes a letter.', hi: 'रिया एक पत्र लिखती है। → पत्र रिया द्वारा लिखा जाता है।', tokens: ['A', 'letter', 'is', 'written', 'by', 'Riya.'], answer: 'A letter is written by Riya.', note: 'Present Simple Passive: Object + is/am/are + V3 + by Subject.' },
        { type: 'Active → Passive', src: 'The chef cooked a delicious meal.', hi: 'रसोइए ने स्वादिष्ट भोजन पकाया।', tokens: ['A', 'delicious', 'meal', 'was', 'cooked', 'by', 'the', 'chef.'], answer: 'A delicious meal was cooked by the chef.', note: 'Past Simple Passive uses "was/were + V3".' },
        { type: 'Active → Passive', src: 'They are planting trees.', hi: 'वे पेड़ लगा रहे हैं।', tokens: ['Trees', 'are', 'being', 'planted', 'by', 'them.'], answer: 'Trees are being planted by them.', note: 'Continuous Passive adds "being + V3".' },
        { type: 'Direct → Indirect', src: 'Meera said, "I am happy today."', hi: 'मीरा ने कहा कि वह उस दिन खुश थी।', tokens: ['Meera', 'said', 'that', 'she', 'was', 'happy', 'that', 'day.'], answer: 'Meera said that she was happy that day.', note: 'I → she, am → was, today → that day.' },
        { type: 'Direct → Indirect', src: 'Aman said to me, "Will you help me?"', hi: 'अमन ने मुझसे पूछा कि क्या मैं उसकी मदद करूँगा।', tokens: ['Aman', 'asked', 'me', 'if', 'I', 'would', 'help', 'him.'], answer: 'Aman asked me if I would help him.', note: 'Yes/No question uses "asked + if", Will → would, statement order.' },
        { type: 'Active → Passive', src: 'Someone has cleaned the room.', hi: 'किसी ने कमरा साफ़ कर दिया है।', tokens: ['The', 'room', 'has', 'been', 'cleaned.'], answer: 'The room has been cleaned.', note: 'Present Perfect Passive: has/have + been + V3 (vague "someone" omitted).' }
      ];
      let fIdx = 0;
      let fScore = 0;
      const fBox = U.el('div', { id: 'flip-stage' });
      arena.appendChild(fBox);

      function renderFlip() {
        fBox.innerHTML = '';
        const item = FLIPS[fIdx % FLIPS.length];
        fBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: item.type + ' · Score: ' + fScore }));
        fBox.appendChild(U.el('div', { class: 'panel panel-tip' }, [
          U.el('div', { style: 'font-weight:800; font-size:1.05rem;', text: item.src }),
          U.el('div', { lang: 'hi', style: 'font-size:0.86rem; color:var(--text-secondary); margin-top:4px;', text: item.hi })
        ]));

        const tray = U.el('div', { class: 'order-tray', id: 'flip-tray', style: 'margin:10px 0;' });
        const bank = U.el('div', { class: 'token-bank', id: 'flip-bank' });
        const picked = [];
        const shuffled = U.shuffleArray(item.tokens.map((t, i) => ({ t, id: i })));

        function redrawTiles() {
          tray.innerHTML = '';
          picked.forEach((p, idx) => {
            tray.appendChild(U.el('button', { type: 'button', class: 'token-chip', text: p.t, onClick: () => { picked.splice(idx, 1); redrawTiles(); } }));
          });
          bank.innerHTML = '';
          shuffled.forEach((s) => {
            if (!picked.some((p) => p.id === s.id)) {
              bank.appendChild(U.el('button', { type: 'button', class: 'token-chip', text: s.t, onClick: () => { picked.push(s); redrawTiles(); } }));
            }
          });
        }
        redrawTiles();

        const fb = U.el('div', { id: 'flip-fb', style: 'margin-top:8px;' });
        const chkBtn = U.el('button', {
          type: 'button',
          id: 'flip-check-btn',
          class: 'btn btn-sm btn-primary',
          text: 'Check Transformation ✓',
          onClick: () => {
            const built = picked.map((p) => p.t).join(' ');
            const ok = U.normalizeAnswer(built) === U.normalizeAnswer(item.answer);
            if (ok) { fScore += 1; saveScore('game-voice-narration-flip', fScore, 0); }
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact Transformation!' : 'Expected: ' + item.answer, ok ? 'बिल्कुल सही रूपांतरण!' : 'सही उत्तर देखें', ok ? 'check' : 'warning',
              U.el('p', { style: 'margin:0;', text: item.note })));
          }
        });
        fBox.appendChild(tray);
        fBox.appendChild(bank);
        fBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
          chkBtn,
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Flip →', onClick: () => { fIdx += 1; renderFlip(); } })
        ]));
        fBox.appendChild(fb);
      }
      renderFlip();
      return;
    }

    /* 6. MEMORY FLIP PAIRS (12 OR 16 CARDS) */
    if (gameId === 'memory-cards') {
      let cardTotal = 12;
      let memDeckType = 'verbs'; // 'verbs' | 'oxford' | 'newspaper'
      const topRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:8px 0;' });
      const b12 = U.el('button', { type: 'button', class: 'btn btn-xs btn-primary', text: '12 Cards (6 Pairs)' });
      const b16 = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '16 Cards (8 Pairs)' });
      const deckSel = U.el('select', { class: 'select-field', id: 'memory-deck-sel', style: 'max-width:220px; min-height:32px; padding:4px 8px; font-size:0.8rem;' });
      [
        ['verbs', 'Verbs (V1 ↔ V2 + Hindi)'],
        ['oxford', '📕 Oxford 3000 (EN ↔ Hindi)'],
        ['newspaper', '📰 10-Yr Newspaper (EN ↔ Hindi)']
      ].forEach(([v, l]) => deckSel.appendChild(U.el('option', { value: v, text: l })));
      const mount = U.el('div', { id: 'memory-mount' });
      topRow.appendChild(b12);
      topRow.appendChild(b16);
      topRow.appendChild(deckSel);
      arena.appendChild(topRow);
      arena.appendChild(mount);

      function startMemory() {
        mount.innerHTML = '';
        b12.className = 'btn btn-xs ' + (cardTotal === 12 ? 'btn-primary' : 'btn-outline');
        b16.className = 'btn btn-xs ' + (cardTotal === 16 ? 'btn-primary' : 'btn-outline');

        const nPairs = cardTotal / 2;
        const cards = [];
        if (memDeckType === 'oxford' || memDeckType === 'newspaper') {
          const flagName = memDeckType === 'oxford' ? 'Oxford 3000' : 'Newspaper & Editorial';
          const wPool = (vault.words || []).filter((w) => w.flags && w.flags.includes(flagName) && w.meaningHi);
          const picks = U.shuffleArray(wPool).slice(0, nPairs);
          picks.forEach((p, idx) => {
            cards.push({ pairId: idx, label: p.word, open: false, matched: false, speak: p.word });
            cards.push({ pairId: idx, label: p.meaningHi, open: false, matched: false });
          });
        } else {
          const vPool = (vault.verbs || []).filter((v) => v.v1 && v.v2 && v.meaningHi);
          const picks = U.shuffleArray(vPool).slice(0, nPairs);
          picks.forEach((p, idx) => {
            cards.push({ pairId: idx, label: p.v1 + ' (V1)', open: false, matched: false, speak: p.v1 });
            cards.push({ pairId: idx, label: p.v2 + ' · ' + p.meaningHi, open: false, matched: false });
          });
        }
        const deck = U.shuffleArray(cards);
        let openIdxs = [];
        let moves = 0;
        let matchedCount = 0;
        let lock = false;

        const infoBadge = U.el('div', { class: 'badge badge-primary', text: 'Moves: 0 · Pairs: 0 / ' + nPairs });
        const gridEl = U.el('div', { class: 'memory-grid', id: 'memory-grid' });
        const fb = U.el('div', { style: 'margin-top:8px;' });

        function paintCards() {
          infoBadge.textContent = 'Moves: ' + moves + ' · Pairs: ' + matchedCount + ' / ' + nPairs;
          gridEl.innerHTML = '';
          deck.forEach((card, idx) => {
            const cBtn = U.el('button', {
              type: 'button',
              class: 'memory-card' + (card.open ? ' is-open' : '') + (card.matched ? ' is-matched' : ''),
              'data-mem-idx': String(idx),
              text: (card.open || card.matched) ? card.label : '❓ Card ' + (idx + 1)
            });
            cBtn.addEventListener('click', () => {
              if (lock || card.open || card.matched) return;
              card.open = true;
              if (card.speak) U.speakEnglish(card.speak);
              openIdxs.push(idx);
              paintCards();
              if (openIdxs.length === 2) {
                moves += 1;
                const [i1, i2] = openIdxs;
                if (deck[i1].pairId === deck[i2].pairId) {
                  deck[i1].matched = true;
                  deck[i2].matched = true;
                  matchedCount += 1;
                  openIdxs = [];
                  paintCards();
                  if (matchedCount === nPairs) {
                    const score = Math.max(1, nPairs * 3 - moves);
                    saveScore('game-memory-cards', score, nPairs);
                    fb.appendChild(U.semanticPanel('success', 'All ' + nPairs + ' Pairs Matched in ' + moves + ' Moves!', 'सभी जोड़ियाँ ' + moves + ' चालों में मिल गईं!', 'check'));
                  }
                } else {
                  lock = true;
                  setTimeout(() => {
                    deck[i1].open = false;
                    deck[i2].open = false;
                    openIdxs = [];
                    lock = false;
                    paintCards();
                  }, 650);
                }
              }
            });
            gridEl.appendChild(cBtn);
          });
        }
        paintCards();
        mount.appendChild(infoBadge);
        mount.appendChild(gridEl);
        mount.appendChild(fb);
        mount.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', style: 'margin-top:8px;', text: '↻ Shuffle New Deck', onClick: startMemory }));
      }

      b12.addEventListener('click', () => { cardTotal = 12; startMemory(); });
      b16.addEventListener('click', () => { cardTotal = 16; startMemory(); });
      deckSel.addEventListener('change', () => { memDeckType = deckSel.value; startMemory(); });
      startMemory();
      return;
    }

    /* 7. IDIOMS STORY CONTEXT & PHRASAL VERB BUILDER */
    if (gameId === 'idiom-phrasal') {
      const SCENARIOS = [
        { story: 'Riya’s grandparents are visiting alone, so Riya must ____ them properly.', hi: 'रिया को अपने दादा-दादी की अच्छी देखभाल करनी है।', ans: 'look after', opts: ['look after', 'look up', 'give up', 'call off'], exp: '"look after" = take care of (देखभाल करना).' },
        { story: 'Our school picnic was cancelled due to heavy rain — they had to ____ the trip.', hi: 'तेज़ बारिश के कारण पिकनिक रद्द करनी पड़ी।', ans: 'call off', opts: ['call off', 'carry on', 'put on', 'run into'], exp: '"call off" = cancel an event (रद्द करना).' },
        { story: 'At the new meeting nobody was talking, so Aman told a joke to ____.', hi: 'मीटिंग में झिझक तोड़ने के लिए अमन ने एक चुटकुला सुनाया।', ans: 'break the ice', opts: ['break the ice', 'spill the beans', 'under the weather', 'burn midnight oil'], exp: '"break the ice" = start friendly conversation comfortably.' },
        { story: 'Even when the math problem felt tough, Priya refused to ____.', hi: 'कठिन सवाल होने पर भी प्रिया ने हार मानने से इनकार कर दिया।', ans: 'give up', opts: ['give up', 'look for', 'turn down', 'put off'], exp: '"give up" = quit / surrender (हार मान लेना).' },
        { story: 'If you do not know a word’s meaning, ____ it ____ in GrammarSimulator!', hi: 'अर्थ न पता हो तो शब्दकोश में खोजें।', ans: 'look it up', opts: ['look it up', 'look after it', 'run out of it', 'turn it off'], exp: '"look up" = search in a reference/dictionary (खोजना).' },
        { story: 'That spelling quiz was so easy — it was ____!', hi: 'वह क्विज़ बहुत ही आसान था!', ans: 'a piece of cake', opts: ['a piece of cake', 'once in a blue moon', 'a blessing in disguise', 'hit the sack'], exp: '"a piece of cake" = very easy task (बहुत आसान काम).' },
        { story: 'We rarely see snow in Jaipur; it happens only ____.', hi: 'जयपुर में बर्फ़ बहुत ही दुर्लभ अवसर पर दिखती है।', ans: 'once in a blue moon', opts: ['once in a blue moon', 'under the weather', 'in hot water', 'cost an arm and a leg'], exp: '"once in a blue moon" = very rarely (कभी-कभार ही).' },
        { story: 'Please ____ the light before sleeping to save electricity.', hi: 'बिजली बचाने के लिए सोने से पहले बत्ती बंद कर दें।', ans: 'turn off', opts: ['turn off', 'turn up', 'put off', 'get over'], exp: '"turn off" = switch off (बंद करना).' },
        { story: 'Meera is absent today because she is feeling slightly sick / ____.', hi: 'मीरा आज थोड़ा अस्वस्थ महसूस कर रही है।', ans: 'under the weather', opts: ['under the weather', 'over the moon', 'hit the nail on the head', 'on cloud nine'], exp: '"under the weather" = feeling slightly unwell (तबीयत ठीक न होना).' },
        { story: 'Our bike stopped midway because we ____ petrol.', hi: 'हमारी बाइक बीच रास्ते में रुक गई क्योंकि पेट्रोल ख़त्म हो गया।', ans: 'ran out of', opts: ['ran out of', 'looked forward to', 'kept up with', 'got along with'], exp: '"run out of" = finish the supply (ख़त्म हो जाना).' }
      ];
      let iIdx = 0;
      let iScore = 0;
      let iStreak = 0;
      const iBox = U.el('div', { id: 'idiom-phrasal-stage' });
      arena.appendChild(iBox);

      function renderIdiomRound() {
        iBox.innerHTML = '';
        const item = SCENARIOS[iIdx % SCENARIOS.length];
        iBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: 'Scenario ' + ((iIdx % SCENARIOS.length) + 1) + ' / ' + SCENARIOS.length + ' · Score: ' + iScore + ' · Streak: ' + iStreak }));
        iBox.appendChild(U.bilingualHeading('h3', { en: item.story, hi: item.hi }));
        const opts = U.shuffleArray(item.opts);
        const list = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
        const fb = U.el('div', { style: 'margin-top:8px;' });
        let locked = false;
        opts.forEach((opt) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: opt });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const ok = opt === item.ans;
            if (ok) { iScore += 1; iStreak += 1; saveScore('game-idiom-phrasal', iScore, iStreak); }
            else iStreak = 0;
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) list.querySelectorAll('.option-btn').forEach((x) => { if (x.textContent === item.ans) x.classList.add('is-correct'); });
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Natural Choice!' : 'Best Fit: ' + item.ans, ok ? 'बिल्कुल सही!' : 'सही उत्तर देखें', ok ? 'check' : 'warning', U.el('p', { style: 'margin:0;', text: item.exp })));
          });
          list.appendChild(b);
        });
        iBox.appendChild(list);
        iBox.appendChild(fb);
        iBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Scenario →', onClick: () => { iIdx += 1; renderIdiomRound(); } }));
      }
      renderIdiomRound();
      return;
    }

    /* 8. PUNCTUATION & CAPITALISATION DOCTOR */
    if (gameId === 'punctuation-doc') {
      const DOCS = [
        { broken: 'dr sharma lives in delhi doesnt he', fixed: "Dr. Sharma lives in Delhi, doesn't he?", hi: 'डॉ. शर्मा दिल्ली में रहते हैं, है न? (Capital + . + , + ’ + ?)', tip: 'Capitalize Dr., Sharma, Delhi; add period after Dr., comma before tag, apostrophe in doesn\'t, and (?) at end.' },
        { broken: 'i bought apples bananas mangoes and grapes', fixed: 'I bought apples, bananas, mangoes, and grapes.', hi: 'सूची में अल्प विराम (,) व वाक्य की शुरुआत में बड़ा I लगाएँ।', tip: 'Always capitalize "I", separate list items with commas, and end with a period (.).' },
        { broken: 'wow what a clean river this is', fixed: 'Wow! What a clean river this is!', hi: 'विस्मय ("Wow!") के बाद विस्मयादिबोधक चिह्न (!) लगाएँ।', tip: 'Use exclamation mark (!) after interjection "Wow" and at the end.' },
        { broken: 'riyas sister asked are you ready', fixed: 'Riya\'s sister asked, "Are you ready?"', hi: 'रिया की बहन ने पूछा, "क्या तुम तैयार हो?"', tip: 'Use apostrophe (Riya\'s) for possession, comma before quote, Capital "Are", and ? inside quotes.' },
        { broken: 'we visited agra on monday in january', fixed: 'We visited Agra on Monday in January.', hi: 'शहर (Agra), दिन (Monday) और महीने (January) के नाम बड़े अक्षर से शुरू होते हैं।', tip: 'Proper nouns (Agra, Monday, January) always begin with Capital letters.' },
        { broken: 'its raining outside take my umbrella', fixed: "It's raining outside; take my umbrella.", hi: 'बाहर बारिश हो रही है; मेरा छाता ले जाओ। ("It\'s" = It is)', tip: '"It\'s" (It is) needs apostrophe; join two independent clauses with semicolon (;) or period (.).', alt: "It's raining outside. Take my umbrella." }
      ];
      let pIdx = 0;
      let pScore = 0;
      const pBox = U.el('div', { id: 'punct-doc-stage' });
      arena.appendChild(pBox);

      function renderDoc() {
        pBox.innerHTML = '';
        const item = DOCS[pIdx % DOCS.length];
        pBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:8px;', text: 'Case ' + ((pIdx % DOCS.length) + 1) + ' / ' + DOCS.length + ' · Score: ' + pScore }));
        pBox.appendChild(U.el('div', { class: 'panel panel-mistake' }, [
          U.el('strong', { text: 'Fix Capitals & Punctuation: ' }),
          U.el('span', { style: 'font-family:var(--font-mono); font-size:1rem;', text: item.broken }),
          U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:4px;', text: item.hi })
        ]));

        const ta = U.el('input', { type: 'text', id: 'punct-input', class: 'input-field', value: item.broken, style: 'margin-top:8px;' });
        const fb = U.el('div', { id: 'punct-fb', style: 'margin-top:8px;' });
        const chk = U.el('button', {
          type: 'button',
          id: 'punct-check-btn',
          class: 'btn btn-sm btn-primary',
          text: 'Examine & Fix ✓',
          onClick: () => {
            const val = String(ta.value || '').trim().replace(/\s+/g, ' ');
            const ok = val === item.fixed || (item.alt && val === item.alt);
            if (ok) { pScore += 1; saveScore('game-punctuation-doc', pScore, 0); }
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Perfect Punctuation!' : 'Model Prescription: ' + item.fixed, ok ? 'बिल्कुल सटीक विराम चिह्न!' : 'सही वाक्य देखें', ok ? 'check' : 'warning', U.el('p', { style: 'margin:0;', text: item.tip })));
          }
        });
        pBox.appendChild(ta);
        pBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [
          chk,
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Show Model Fix', onClick: () => { ta.value = item.fixed; } }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Case →', onClick: () => { pIdx += 1; renderDoc(); } })
        ]));
        pBox.appendChild(fb);
      }
      renderDoc();
      return;
    }

    /* 9. PQRS PARA-JUMBLE REARRANGER */
    if (gameId === 'para-jumble') {
      const extras = (global.GrammarData && global.GrammarData.examSpeechExtras) || { paraJumbles: [] };
      const list = extras.paraJumbles || [];
      let pjIdx = 0;
      let pjScore = 0;
      const pjBox = U.el('div', { id: 'para-jumble-stage' });
      arena.appendChild(pjBox);

      function renderPjRound() {
        pjBox.innerHTML = '';
        if (!list.length) { pjBox.textContent = 'No Para-Jumble sets loaded.'; return; }
        const item = list[pjIdx % list.length];
        let picked = [];

        pjBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Set ' + ((pjIdx % list.length) + 1) + ' / ' + list.length + ' · ' + item.level }),
          U.el('span', { class: 'badge badge-success', text: 'Score: ' + pjScore })
        ]));
        pjBox.appendChild(U.el('div', { class: 'panel panel-definition' }, [
          U.el('strong', { text: 'Opening Sentence: ' }),
          U.el('span', { text: item.opener })
        ]));

        const tray = U.el('div', { class: 'subtopic-card', id: 'pj-selected-tray', style: 'min-height:48px; margin-top:8px;' });
        const partsHost = U.el('div', { id: 'pj-parts-host', style: 'display:flex; flex-direction:column; gap:6px; margin-top:8px;' });
        const fb = U.el('div', { id: 'pj-fb', style: 'margin-top:8px;' });

        function paintTray() {
          tray.innerHTML = '';
          tray.appendChild(U.el('strong', { text: 'Your Order: ' + (picked.length ? picked.join(' → ') : 'Tap P, Q, R, S below in logical order...') }));
          partsHost.querySelectorAll('[data-pj-key]').forEach((b) => {
            b.disabled = picked.includes(b.dataset.pjKey);
          });
        }

        item.parts.forEach((pt) => {
          const b = U.el('button', {
            type: 'button',
            class: 'option-btn',
            'data-pj-key': pt.key,
            style: 'text-align:left;',
            text: '[' + pt.key + '] ' + pt.text,
            onClick: () => {
              if (!picked.includes(pt.key)) {
                picked.push(pt.key);
                paintTray();
              }
            }
          });
          partsHost.appendChild(b);
        });

        const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
          U.el('button', {
            type: 'button',
            id: 'pj-check-btn',
            class: 'btn btn-sm btn-primary',
            text: '✓ Check Order / क्रम जाँचें',
            onClick: () => {
              const userSeq = picked.join('');
              const ok = userSeq === item.answer;
              if (ok) { pjScore += 1; saveScore('game-para-jumble', pjScore, 0); }
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct Order: ' + item.answer : 'Correct Sequence: ' + item.answer, ok ? 'सही अनुच्छेद क्रम!' : item.expHi, ok ? 'check' : 'warning', U.el('p', { style: 'margin:0;', text: item.expEn + ' — ' + item.expHi })));
            }
          }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '↺ Clear Pick', onClick: () => { picked = []; fb.innerHTML = ''; paintTray(); } }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Set →', onClick: () => { pjIdx += 1; renderPjRound(); } })
        ]);

        pjBox.appendChild(tray);
        pjBox.appendChild(partsHost);
        pjBox.appendChild(btnRow);
        pjBox.appendChild(fb);
        paintTray();
      }
      renderPjRound();
      return;
    }

    /* 10. VISUAL SVG PICTURE-WORD QUIZ */
    if (gameId === 'picture-quiz') {
      const extras = (global.GrammarData && global.GrammarData.examSpeechExtras) || { pictureItems: [] };
      const allPics = extras.pictureItems || [];
      const pics = diff === 'all' ? allPics : allPics.filter((x) => x.diff === diff);
      const activeList = pics.length >= 4 ? pics : allPics;
      let picIdx = 0;
      let picScore = 0;
      const picBox = U.el('div', { id: 'picture-quiz-stage' });
      arena.appendChild(picBox);

      function renderPicRound() {
        picBox.innerHTML = '';
        if (activeList.length < 4) return;
        const target = activeList[picIdx % activeList.length];
        const dist = U.shuffleArray(allPics.filter((x) => x.word !== target.word)).slice(0, 3);
        const opts = U.shuffleArray([target].concat(dist));

        picBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Picture ' + ((picIdx % activeList.length) + 1) + ' · Category: ' + target.cat }),
          U.el('span', { class: 'badge badge-success', text: 'Score: ' + picScore })
        ]));

        const svgCard = U.el('div', { class: 'subtopic-card', style: 'text-align:center; padding:16px;' });
        svgCard.innerHTML = '<svg viewBox="0 0 120 90" style="width:150px; height:112px; display:inline-block; background:var(--svg-bg); border:1px solid var(--border-subtle); border-radius:12px;">' + target.svg + '</svg>';
        svgCard.appendChild(U.el('div', { style: 'font-weight:700; margin-top:8px;', text: 'Look at the picture & pick the English word / चित्र पहचानें:' }));
        picBox.appendChild(svgCard);

        const optGrid = U.el('div', { class: 'grid-2', style: 'margin-top:10px; gap:8px;' });
        const fb = U.el('div', { id: 'picture-quiz-fb', style: 'margin-top:8px;' });
        let locked = false;
        opts.forEach((o) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: o.word });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const ok = o.word === target.word;
            if (ok) { picScore += 1; saveScore('game-picture-quiz', picScore, 0); }
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) optGrid.querySelectorAll('.option-btn').forEach((x) => { if (x.textContent === target.word) x.classList.add('is-correct'); });
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', target.word + ' — ' + target.meaningHi + ' (' + target.pronHi + ')', ok ? 'सही पहचान!' : 'सही उत्तर ऊपर हरा है', ok ? 'check' : 'warning', U.createBilingualAudioCell(target.word, target.meaningHi)));
          });
          optGrid.appendChild(b);
        });

        picBox.appendChild(optGrid);
        picBox.appendChild(fb);
        picBox.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:10px;', text: 'Next Picture →', onClick: () => { picIdx += 1; renderPicRound(); } }));
      }
      renderPicRound();
      return;
    }

    /* 11. INTERACTIVE CROSSWORD PUZZLE */
    if (gameId === 'crossword') {
      const CW_PUZZLES = [
        {
          title: 'Puzzle 1: Daily Objects & Nature / दैनिक वस्तुएँ',
          rows: 6,
          cols: 6,
          words: [
            { num: 1, dir: 'A', r: 0, c: 0, ans: 'BOOK', clueEn: 'Pages you read (4)', clueHi: 'किताब जिसे आप पढ़ते हैं' },
            { num: 2, dir: 'D', r: 0, c: 2, ans: 'OPEN', clueEn: 'Opposite of close (4)', clueHi: 'बंद का विलोम (खोलना)' },
            { num: 3, dir: 'A', r: 2, c: 2, ans: 'EASY', clueEn: 'Not difficult (4)', clueHi: 'सरल / आसान' },
            { num: 4, dir: 'D', r: 2, c: 3, ans: 'ABLE', clueEn: 'Capable of doing (4)', clueHi: 'सक्षम / योग्य' },
            { num: 5, dir: 'A', r: 5, c: 1, ans: 'TREE', clueEn: 'Tall plant with leaves (4)', clueHi: 'पेड़ / वृक्ष' },
            { num: 6, dir: 'D', r: 2, c: 4, ans: 'STAR', clueEn: 'Shines in night sky (4)', clueHi: 'तारा जो रात में चमकता है' }
          ]
        },
        {
          title: 'Puzzle 2: Verbs & School / क्रियाएँ व स्कूल',
          rows: 6,
          cols: 6,
          words: [
            { num: 1, dir: 'A', r: 0, c: 0, ans: 'READ', clueEn: 'Look at words in a book (4)', clueHi: 'पढ़ना' },
            { num: 2, dir: 'D', r: 0, c: 3, ans: 'DOOR', clueEn: 'Room entrance you open (4)', clueHi: 'दरवाज़ा' },
            { num: 3, dir: 'A', r: 2, c: 1, ans: 'WORK', clueEn: 'Job or task you do (4)', clueHi: 'काम / कार्य करना' },
            { num: 4, dir: 'D', r: 2, c: 1, ans: 'WORD', clueEn: 'Unit of language (4)', clueHi: 'शब्द' },
            { num: 5, dir: 'A', r: 5, c: 0, ans: 'HAND', clueEn: 'Part of arm with fingers (4)', clueHi: 'हाथ' },
            { num: 6, dir: 'D', r: 1, c: 5, ans: 'RAIN', clueEn: 'Water falling from clouds (4)', clueHi: 'बारिश / वर्षा' }
          ]
        },
        {
          title: 'Puzzle 3: Grammar & Time / व्याकरण व समय',
          rows: 6,
          cols: 6,
          words: [
            { num: 1, dir: 'A', r: 0, c: 0, ans: 'NOUN', clueEn: 'Name of person/place/thing (4)', clueHi: 'संज्ञा (नाम बताने वाला शब्द)' },
            { num: 2, dir: 'D', r: 0, c: 0, ans: 'NEAR', clueEn: 'Close by, opposite of far (4)', clueHi: 'पास / नज़दीक' },
            { num: 3, dir: 'A', r: 3, c: 0, ans: 'ROOT', clueEn: 'Base origin of a word (4)', clueHi: 'मूल शब्द / जड़' },
            { num: 4, dir: 'D', r: 1, c: 2, ans: 'TIME', clueEn: 'Hours, minutes, seconds (4)', clueHi: 'समय / काल' },
            { num: 5, dir: 'A', r: 4, c: 2, ans: 'EVER', clueEn: 'At any time (4)', clueHi: 'कभी भी' }
          ]
        }
      ];

      let cwIdx = 0;
      let cwScore = 0;
      const cwHost = U.el('div', { id: 'crossword-game-stage' });
      arena.appendChild(cwHost);

      function renderCrossword() {
        cwHost.innerHTML = '';
        const puz = CW_PUZZLES[cwIdx % CW_PUZZLES.length];
        const sol = Array.from({ length: puz.rows }, () => Array(puz.cols).fill(''));
        const numMap = {};
        puz.words.forEach((w) => {
          numMap[w.r + ',' + w.c] = w.num;
          for (let i = 0; i < w.ans.length; i++) {
            const rr = w.dir === 'A' ? w.r : w.r + i;
            const cc = w.dir === 'A' ? w.c + i : w.c;
            if (rr < puz.rows && cc < puz.cols) sol[rr][cc] = w.ans[i];
          }
        });

        cwHost.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
          U.el('strong', { text: puz.title }),
          U.el('span', { class: 'badge badge-success', text: 'Solved Puzzles: ' + cwScore })
        ]));

        const inputs = {};
        const gridEl = U.el('div', {
          class: 'cw-grid',
          style: 'grid-template-columns: repeat(' + puz.cols + ', 38px);'
        });

        for (let r = 0; r < puz.rows; r++) {
          for (let c = 0; c < puz.cols; c++) {
            const ch = sol[r][c];
            if (!ch) {
              gridEl.appendChild(U.el('div', { class: 'cw-cell is-block' }));
            } else {
              const cellWrap = U.el('div', { class: 'cw-cell' });
              const nLbl = numMap[r + ',' + c];
              if (nLbl) cellWrap.appendChild(U.el('span', { class: 'cw-num', text: String(nLbl) }));
              const inp = U.el('input', {
                type: 'text',
                maxLength: '1',
                class: 'cw-input',
                'aria-label': 'Row ' + (r + 1) + ' Column ' + (c + 1)
              });
              inp.addEventListener('input', () => {
                inp.value = inp.value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 1);
              });
              inputs[r + ',' + c] = inp;
              cellWrap.appendChild(inp);
              gridEl.appendChild(cellWrap);
            }
          }
        }

        const layout = U.el('div', { class: 'grid-2', style: 'gap:14px; align-items:start;' }, [
          U.el('div', { style: 'display:flex; flex-direction:column; align-items:center; gap:10px;' }, [gridEl]),
          U.el('div', { class: 'subtopic-card', style: 'margin:0;' })
        ]);
        const cluesBox = layout.lastChild;
        cluesBox.appendChild(U.el('strong', { style: 'display:block; margin-bottom:6px;', text: 'Clues / संकेत (Across & Down):' }));
        puz.words.forEach((w) => {
          const item = U.el('div', { style: 'padding:6px 0; border-bottom:1px dashed var(--border-subtle); font-size:0.84rem; display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('div', {}, [
              U.el('strong', { text: w.num + (w.dir === 'A' ? ' Across → ' : ' Down ↓ ') }),
              document.createTextNode(w.clueEn),
              U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary);', text: w.clueHi })
            ]),
            U.createSpeakButton(w.clueEn)
          ]);
          cluesBox.appendChild(item);
        });

        cwHost.appendChild(layout);

        const fb = U.el('div', { id: 'crossword-fb', style: 'margin-top:10px;' });
        const btns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;' }, [
          U.el('button', {
            type: 'button',
            id: 'cw-check-btn',
            class: 'btn btn-sm btn-primary',
            text: '✓ Check Crossword / जाँचें',
            onClick: () => {
              let total = 0;
              let right = 0;
              Object.keys(inputs).forEach((k) => {
                total += 1;
                const [rr, cc] = k.split(',').map(Number);
                const el = inputs[k];
                const ok = el.value.toUpperCase() === sol[rr][cc];
                el.style.background = ok ? '#DCFCE7' : '#FEE2E2';
                el.style.color = ok ? '#14532D' : '#7F1D1D';
                if (ok) right += 1;
              });
              fb.innerHTML = '';
              if (right === total) {
                cwScore += 1;
                saveScore('game-crossword', cwScore * 10, cwScore);
                fb.appendChild(U.semanticPanel('success', 'Crossword Complete! (' + right + '/' + total + ')', 'शाबाश! पूरी वर्ग पहेली सही है!', 'check'));
              } else {
                fb.appendChild(U.semanticPanel('hint', 'Progress: ' + right + ' / ' + total + ' letters correct.', right + ' / ' + total + ' अक्षर सही हैं। बाकी लाल बॉक्स सुधारें।', 'info'));
              }
            }
          }),
          U.el('button', {
            type: 'button',
            id: 'cw-hint-btn',
            class: 'btn btn-sm btn-outline',
            text: '💡 Reveal 1 Letter',
            onClick: () => {
              const emptyKey = Object.keys(inputs).find((k) => {
                const [rr, cc] = k.split(',').map(Number);
                return inputs[k].value.toUpperCase() !== sol[rr][cc];
              });
              if (emptyKey) {
                const [rr, cc] = emptyKey.split(',').map(Number);
                inputs[emptyKey].value = sol[rr][cc];
                inputs[emptyKey].style.background = '#FEF3C7';
                inputs[emptyKey].style.color = '#78350F';
              }
            }
          }),
          U.el('button', {
            type: 'button',
            id: 'cw-next-btn',
            class: 'btn btn-sm btn-amber',
            text: 'Next Puzzle →',
            onClick: () => { cwIdx += 1; renderCrossword(); }
          })
        ]);
        cwHost.appendChild(btns);
        cwHost.appendChild(fb);
      }
      renderCrossword();
      return;
    }

    /* 12. WORD LADDER (1-LETTER STEP GAME) */
    if (gameId === 'word-ladder') {
      const LADDERS = [
        { start: 'CAT', target: 'DOG', path: ['CAT', 'COT', 'DOT', 'DOG'], hintsHi: ['बिल्ली (CAT)', 'खाट/चारपाई (COT)', 'बिंदु (DOT)', 'कुत्ता (DOG)'] },
        { start: 'COLD', target: 'WARM', path: ['COLD', 'CORD', 'WORD', 'WARD', 'WARM'], hintsHi: ['ठंडा', 'डोरी/रस्सी', 'शब्द', 'वार्ड/रक्षा', 'गर्म'] },
        { start: 'BOOK', target: 'GOAT', path: ['BOOK', 'BOOT', 'BOAT', 'GOAT'], hintsHi: ['किताब', 'जूता', 'नाव', 'बकरी'] },
        { start: 'HEAD', target: 'TALL', path: ['HEAD', 'HEAL', 'HELL', 'TELL', 'TALL'], hintsHi: ['सिर', 'ठीक होना', 'बहुत गहरा/कठिन', 'बताना', 'लंबा'] },
        { start: 'LOVE', target: 'HATE', path: ['LOVE', 'LATE', 'HATE'], hintsHi: ['प्रेम', 'देर से', 'नफ़रत'] },
        { start: 'WORK', target: 'LINE', path: ['WORK', 'WORE', 'LORE', 'LONE', 'LINE'], hintsHi: ['काम', 'पहना (wear V2)', 'लोककथा', 'अकेला', 'रेखा/पंक्ति'] }
      ];

      let ladIdx = 0;
      let ladScore = 0;
      const ladHost = U.el('div', { id: 'word-ladder-stage' });
      arena.appendChild(ladHost);

      function renderLadder() {
        ladHost.innerHTML = '';
        const cur = LADDERS[ladIdx % LADDERS.length];
        const stepsDone = [cur.start];

        const head = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
          U.el('strong', { text: 'Word Ladder: ' + cur.start + ' → ' + cur.target + ' (' + (cur.path.length - 1) + ' steps)' }),
          U.el('span', { class: 'badge badge-success', text: 'Completed: ' + ladScore })
        ]);
        ladHost.appendChild(head);

        const rungsEl = U.el('div', { style: 'display:flex; flex-direction:column; gap:6px; margin-bottom:12px;' });
        const fb = U.el('div', { id: 'ladder-fb', style: 'margin-top:8px;' });

        function paintRungs() {
          rungsEl.innerHTML = '';
          stepsDone.forEach((w, idx) => {
            const isGoal = w === cur.target;
            rungsEl.appendChild(U.el('div', { class: 'ladder-rung' + (isGoal ? ' is-goal' : '') }, [
              U.el('strong', { text: 'Step ' + idx + ': ' + w }),
              U.el('span', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary);', text: cur.hintsHi[idx] || '' }),
              U.createSpeakButton(w)
            ]));
          });
        }

        const nextStepRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' });
        const wordIn = U.el('input', {
          type: 'text',
          id: 'word-ladder-input',
          class: 'input-field',
          style: 'max-width:190px; text-transform:uppercase; font-weight:800; letter-spacing:0.12em;',
          maxLength: String(cur.start.length),
          placeholder: 'Next ' + cur.start.length + '-letter word...'
        });

        function diffCount(a, b) {
          if (a.length !== b.length) return 99;
          let d = 0;
          for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
          return d;
        }

        const tryBtn = U.el('button', {
          type: 'button',
          id: 'word-ladder-step-btn',
          class: 'btn btn-sm btn-primary',
          text: '+ Add Step / अगला कदम',
          onClick: () => {
            const val = (wordIn.value || '').trim().toUpperCase();
            const prev = stepsDone[stepsDone.length - 1];
            fb.innerHTML = '';
            if (val.length !== cur.start.length) {
              fb.appendChild(U.semanticPanel('mistake', 'Word must be ' + cur.start.length + ' letters long.', cur.start.length + ' अक्षर का शब्द लिखें।', 'warning'));
              return;
            }
            if (diffCount(prev, val) !== 1) {
              fb.appendChild(U.semanticPanel('mistake', 'Change EXACTLY ONE letter from "' + prev + '"!', '"' + prev + '" में केवल 1 अक्षर बदलें!', 'warning'));
              return;
            }
            const nextExpected = cur.path[stepsDone.length];
            const isValid = val === nextExpected || val === cur.target;
            if (!isValid) {
              fb.appendChild(U.semanticPanel('hint', 'Try closer toward "' + cur.target + '" — Hint: ' + (cur.hintsHi[stepsDone.length] || ''), 'लक्ष्य शब्द की ओर सोचें — संकेत: ' + (cur.hintsHi[stepsDone.length] || ''), 'info'));
              return;
            }
            stepsDone.push(val);
            wordIn.value = '';
            paintRungs();
            if (val === cur.target) {
              ladScore += 1;
              saveScore('game-word-ladder', ladScore * 15, ladScore);
              fb.appendChild(U.semanticPanel('success', 'Ladder Reached! ' + cur.start + ' → ' + cur.target, 'बधाई हो! आपने शब्द सीढ़ी पूरी कर ली!', 'check'));
            }
          }
        });

        const hintBtn = U.el('button', {
          type: 'button',
          id: 'word-ladder-hint-btn',
          class: 'btn btn-sm btn-outline',
          text: '💡 Next Word Hint',
          onClick: () => {
            const nxt = cur.path[stepsDone.length];
            if (nxt) wordIn.value = nxt;
          }
        });
        const nextBtn = U.el('button', {
          type: 'button',
          id: 'word-ladder-next-btn',
          class: 'btn btn-sm btn-amber',
          text: 'Next Ladder →',
          onClick: () => { ladIdx += 1; renderLadder(); }
        });

        nextStepRow.appendChild(wordIn);
        nextStepRow.appendChild(tryBtn);
        nextStepRow.appendChild(hintBtn);
        nextStepRow.appendChild(nextBtn);
        ladHost.appendChild(rungsEl);
        ladHost.appendChild(nextStepRow);
        ladHost.appendChild(fb);
        paintRungs();
      }
      renderLadder();
      return;
    }

    /* 13. SPIN-THE-WHEEL DAILY CHALLENGE */
    if (gameId === 'spin-wheel') {
      const WHEEL_SLICES = [
        { id: 'tenses', label: '⏰ 12 Tenses', col: '#2563EB' },
        { id: 'idioms', label: '💎 Idioms', col: '#7C3AED' },
        { id: 'silent', label: '🤫 Silent Words', col: '#059669' },
        { id: 'gk', label: '🌍 GK Blitz', col: '#EA580C' },
        { id: 'antonyms', label: '⚖️ Antonyms', col: '#DB2777' }
      ];
      let spinScore = 0;
      let curSlice = WHEEL_SLICES[0];
      const swHost = U.el('div', { id: 'spin-wheel-stage' });
      arena.appendChild(swHost);

      const spinBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin:10px 0;' });
      const spinBadge = U.el('span', { class: 'badge badge-primary', text: 'Ready to Spin · Score: 0' });
      const spinBtn = U.el('button', { type: 'button', id: 'spin-wheel-btn', class: 'btn btn-amber', text: '🎡 Spin Topic Wheel!' });
      const qMount = U.el('div', { id: 'spin-wheel-q' });
      spinBar.appendChild(spinBtn);
      spinBar.appendChild(spinBadge);
      swHost.appendChild(spinBar);

      const sliceStrip = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;' });
      WHEEL_SLICES.forEach((s) => {
        sliceStrip.appendChild(U.el('span', { class: 'badge', 'data-sw-slice': s.id, style: 'border-left:4px solid ' + s.col + ';', text: s.label }));
      });
      swHost.appendChild(sliceStrip);
      swHost.appendChild(qMount);

      function loadSpinQ(slice) {
        curSlice = slice;
        sliceStrip.querySelectorAll('[data-sw-slice]').forEach((el) => el.classList.toggle('badge-primary', el.dataset.swSlice === slice.id));
        qMount.innerHTML = '';
        let prompt = 'Pick the antonym of "Abundant":';
        let opts = ['Scarce', 'Plenty', 'Rich', 'Ample'];
        let ans = 'Scarce';
        let exp = 'Abundant (प्रचुर) ↔ Scarce (दुर्लभ)';

        if (slice.id === 'tenses') {
          const tb = (global.GrammarData && global.GrammarData.tensesBank && global.GrammarData.tensesBank.sentences) || [];
          if (tb.length) {
            const pick = tb[Math.floor(Math.random() * tb.length)];
            const allT = (global.GrammarData.tensesBank.tenses || []).map((t) => t.nameEn);
            prompt = 'Identify the Tense: "' + pick.en + '" (' + pick.hi + ')';
            ans = pick.tenseName;
            opts = U.shuffleArray([ans].concat(U.shuffleArray(allT.filter((x) => x !== ans)).slice(0, 3)));
            exp = pick.formula || pick.tenseName;
          }
        } else if (slice.id === 'idioms' && vault.idioms && vault.idioms.length >= 4) {
          const pick = vault.idioms[Math.floor(Math.random() * vault.idioms.length)];
          prompt = 'Meaning of Idiom: "' + pick.en + '"?';
          ans = pick.meaningHi;
          opts = U.shuffleArray([ans].concat(U.shuffleArray(vault.idioms.filter((x) => x.en !== pick.en)).slice(0, 3).map((x) => x.meaningHi)));
          exp = pick.exampleEn || pick.en;
        } else if (slice.id === 'silent' && vault.silentWords && vault.silentWords.length >= 4) {
          const pick = vault.silentWords[Math.floor(Math.random() * vault.silentWords.length)];
          prompt = 'Which letter is silent in "' + pick.word + '" (' + (pick.meaningHi || '') + ')?';
          ans = String(pick.silent || 'k').trim() || 'k';
          opts = U.shuffleArray([ans].concat(['k', 'b', 'h', 'w', 'l', 't'].filter((x) => x !== ans)).slice(0, 3));
          exp = pick.ruleHi || pick.ruleEn || '';
        } else if (slice.id === 'gk') {
          const gks = (global.GrammarData && global.GrammarData.gk && global.GrammarData.gk.questions) || [];
          if (gks.length >= 4) {
            const pick = gks[Math.floor(Math.random() * gks.length)];
            prompt = '[' + pick.cat + '] ' + pick.qEn;
            ans = pick.aEn;
            opts = U.shuffleArray([ans].concat(U.shuffleArray(gks.filter((x) => x.aEn !== ans)).slice(0, 3).map((x) => x.aEn)));
            exp = pick.aHi || ans;
          }
        } else if (vault.antonyms && vault.antonyms.length >= 4) {
          const pick = vault.antonyms[Math.floor(Math.random() * vault.antonyms.length)];
          prompt = 'Opposite of "' + pick.word + '" (' + (pick.meaningHi || '') + ')?';
          ans = pick.antWord;
          opts = U.shuffleArray([ans].concat(U.shuffleArray(vault.antonyms.filter((x) => x.antWord !== ans)).slice(0, 3).map((x) => x.antWord)));
          exp = (pick.meaningHi || '') + ' ↔ ' + (pick.antMeaningHi || '');
        }

        const box = U.el('div', { class: 'subtopic-card' });
        box.appendChild(U.el('div', { style: 'font-weight:800; margin-bottom:8px;', text: slice.label + ': ' + prompt }));
        const optGrid = U.el('div', { class: 'grid-2', style: 'gap:8px;' });
        const fb = U.el('div', { style: 'margin-top:8px;' });
        let locked = false;
        opts.forEach((o) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: o });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            const ok = o === ans;
            if (ok) {
              spinScore += 10;
              saveScore('game-spin-wheel', spinScore, spinScore / 10);
              U.triggerHaptic && U.triggerHaptic('success');
            }
            spinBadge.textContent = slice.label + ' · Score: ' + spinScore;
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) optGrid.querySelectorAll('.option-btn').forEach((x) => { if (x.textContent === ans) x.classList.add('is-correct'); });
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Spin Bonus +10 XP!' : 'Answer: ' + ans, exp, ok ? 'check' : 'warning'));
          });
          optGrid.appendChild(b);
        });
        box.appendChild(optGrid);
        box.appendChild(fb);
        qMount.appendChild(box);
      }

      spinBtn.addEventListener('click', () => {
        const pick = WHEEL_SLICES[Math.floor(Math.random() * WHEEL_SLICES.length)];
        spinBadge.textContent = 'Landed on ' + pick.label + '! Score: ' + spinScore;
        loadSpinQ(pick);
      });
      loadSpinQ(curSlice);
      return;
    }

    /* 14. FALLING WORDS / TYPING DEFENDER */
    if (gameId === 'falling-words') {
      let score = 0;
      let lives = 3;
      let dropTimer = null;
      const host = U.el('div', { id: 'falling-words-stage' });
      arena.appendChild(host);

      const bar = U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin:8px 0;' });
      const statBadge = U.el('span', { class: 'badge badge-primary', text: 'Score: 0 · Lives: ❤️❤️❤️' });
      const dropBar = U.el('div', { class: 'game-timer-bar-wrap' }, [U.el('div', { class: 'game-timer-bar-fill', id: 'fw-drop-fill', style: 'width:100%;' })]);
      const wordBanner = U.el('div', { class: 'subtopic-card', style: 'text-align:center; padding:16px;' });
      const optsWrap = U.el('div', { class: 'grid-2', style: 'gap:8px; margin-top:10px;' });
      const fb = U.el('div', { style: 'margin-top:8px;' });

      bar.appendChild(statBadge);
      host.appendChild(bar);
      host.appendChild(dropBar);
      host.appendChild(wordBanner);
      host.appendChild(optsWrap);
      host.appendChild(fb);

      const pool = (vault.words || []).filter((w) => w.word && w.meaningHi);
      function clearDrop() { if (dropTimer) { clearInterval(dropTimer); dropTimer = null; } }

      function nextWave() {
        clearDrop();
        fb.innerHTML = '';
        optsWrap.innerHTML = '';
        if (lives <= 0) {
          wordBanner.innerHTML = '<strong>Defense Ended! Final Score: ' + score + '</strong>';
          optsWrap.appendChild(U.el('button', { type: 'button', class: 'btn btn-primary', text: '↻ Play Again', onClick: () => { score = 0; lives = 3; nextWave(); } }));
          return;
        }
        const target = pool[Math.floor(Math.random() * pool.length)] || { word: 'Honest', meaningHi: 'ईमानदार' };
        const dist = U.shuffleArray(pool.filter((x) => x.word !== target.word)).slice(0, 3).map((x) => x.meaningHi);
        const opts = U.shuffleArray([target.meaningHi].concat(dist));
        wordBanner.innerHTML = '<div style="font-size:0.76rem; color:var(--text-muted);">CATCH MEANING BEFORE TIMER DROPS:</div><strong style="font-size:1.45rem; color:var(--primary);">' + target.word + '</strong>';
        statBadge.textContent = 'Score: ' + score + ' · Lives: ' + '❤️'.repeat(lives);

        let pct = 100;
        const fill = document.getElementById('fw-drop-fill');
        if (fill) fill.style.width = '100%';
        dropTimer = setInterval(() => {
          if (!document.body.contains(wordBanner)) { clearDrop(); return; }
          pct -= 4;
          if (fill) fill.style.width = Math.max(0, pct) + '%';
          if (pct <= 0) {
            clearDrop();
            lives -= 1;
            fb.appendChild(U.semanticPanel('mistake', 'Time up! "' + target.word + '" = ' + target.meaningHi, 'समय समाप्त!', 'warning'));
            setTimeout(nextWave, 800);
          }
        }, 280);

        let locked = false;
        opts.forEach((o) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', text: o });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            clearDrop();
            const ok = o === target.meaningHi;
            if (ok) { score += 1; saveScore('game-falling-words', score, score); }
            else { lives -= 1; }
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            setTimeout(nextWave, 550);
          });
          optsWrap.appendChild(b);
        });
      }
      nextWave();
      return;
    }

    /* 15. CONNECT-THE-PAIRS TAP MATRIX */
    if (gameId === 'connect-pairs') {
      const host = U.el('div', { id: 'connect-pairs-stage' });
      arena.appendChild(host);
      let cpScore = 0;

      function nextBoard() {
        host.innerHTML = '';
        const pool = (vault.words || []).filter((w) => w.word && w.meaningHi);
        const picked = U.shuffleArray(pool).slice(0, 5);
        const leftItems = picked.map((x, i) => ({ id: i, text: x.word }));
        const rightItems = U.shuffleArray(picked.map((x, i) => ({ id: i, text: x.meaningHi })));
        let selLeft = null;
        const matched = new Set();

        host.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Tap Left Word + Matching Hindi' }),
          U.el('span', { class: 'badge badge-success', text: 'Cleared: ' + cpScore })
        ]));

        const cols = U.el('div', { class: 'grid-2', style: 'gap:12px;' });
        const leftCol = U.el('div', { style: 'display:flex; flex-direction:column; gap:6px;' });
        const rightCol = U.el('div', { style: 'display:flex; flex-direction:column; gap:6px;' });

        leftItems.forEach((l) => {
          const lb = U.el('button', { type: 'button', class: 'option-btn', 'data-cp-l': String(l.id), text: l.text });
          lb.addEventListener('click', () => {
            if (matched.has(l.id)) return;
            selLeft = l.id;
            leftCol.querySelectorAll('button').forEach((x) => x.classList.toggle('is-selected', Number(x.dataset.cpL) === selLeft && !matched.has(Number(x.dataset.cpL))));
          });
          leftCol.appendChild(lb);
        });

        rightItems.forEach((r) => {
          const rb = U.el('button', { type: 'button', class: 'option-btn', 'data-cp-r': String(r.id), text: r.text });
          rb.addEventListener('click', () => {
            if (matched.has(r.id) || selLeft === null) return;
            if (selLeft === r.id) {
              matched.add(r.id);
              rb.classList.add('is-correct');
              const lBtn = leftCol.querySelector('[data-cp-l="' + r.id + '"]');
              if (lBtn) { lBtn.classList.remove('is-selected'); lBtn.classList.add('is-correct'); }
              selLeft = null;
              if (matched.size === picked.length) {
                cpScore += 1;
                saveScore('game-connect-pairs', cpScore * 10, cpScore);
                U.toast('All 5 Pairs Connected! (+10 pts)', 'success');
                setTimeout(nextBoard, 600);
              }
            } else {
              rb.classList.add('is-wrong');
              setTimeout(() => rb.classList.remove('is-wrong'), 400);
            }
          });
          rightCol.appendChild(rb);
        });

        cols.appendChild(leftCol);
        cols.appendChild(rightCol);
        host.appendChild(cols);
      }
      nextBoard();
      return;
    }

    /* 16. 4-CLUE WORD GUESS */
    if (gameId === 'four-clues') {
      const host = U.el('div', { id: 'four-clues-stage' });
      arena.appendChild(host);
      let fcScore = 0;

      function nextCluePuzzle() {
        host.innerHTML = '';
        const pool = (vault.words || []).filter((w) => w.word && /^[a-zA-Z]{4,9}$/.test(w.word) && w.meaningHi);
        const target = pool[Math.floor(Math.random() * pool.length)] || { word: 'Honest', category: 'Personality', meaningHi: 'ईमानदार', pronHi: 'ऑनेस्ट', exampleEn: 'Always be ___ in life.' };
        const maskedEx = (target.exampleEn || ('We respect ___ behavior.')).replace(new RegExp(target.word, 'ig'), '_____');
        const clues = [
          'Clue 1 (Category): ' + (target.category || 'Vocabulary') + ' · Length: ' + target.word.length + ' letters (Starts with "' + target.word[0].toUpperCase() + '")',
          'Clue 2 (Hindi Meaning): ' + target.meaningHi,
          'Clue 3 (Pronunciation): ' + (target.pronHi || target.word),
          'Clue 4 (Sentence Blank): ' + maskedEx
        ];
        let opened = 1;

        host.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Fewer Clues = More Points!' }),
          U.el('span', { class: 'badge badge-success', text: 'Score: ' + fcScore })
        ]));

        const cluesList = U.el('div', { style: 'display:flex; flex-direction:column; gap:6px; margin-bottom:10px;' });
        const inpRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' });
        const inp = U.el('input', { type: 'text', id: 'four-clues-input', class: 'input-field', style: 'max-width:240px;', placeholder: 'Guess English word...' });
        const fb = U.el('div', { style: 'margin-top:8px;' });

        function paintClues() {
          cluesList.innerHTML = '';
          clues.slice(0, opened).forEach((c) => {
            cluesList.appendChild(U.el('div', { class: 'subtopic-card', style: 'margin:0; padding:8px 12px; font-weight:600;', text: c }));
          });
        }

        const guessBtn = U.el('button', {
          type: 'button',
          id: 'four-clues-check-btn',
          class: 'btn btn-sm btn-primary',
          text: '✓ Guess Word',
          onClick: () => {
            const ok = (inp.value || '').trim().toLowerCase() === target.word.toLowerCase();
            fb.innerHTML = '';
            if (ok) {
              const pts = Math.max(5, 25 - (opened - 1) * 5);
              fcScore += pts;
              saveScore('game-four-clues', fcScore, opened);
              fb.appendChild(U.semanticPanel('success', 'Correct! "' + target.word + '" (+' + pts + ' pts)', target.meaningHi, 'check'));
            } else {
              fb.appendChild(U.semanticPanel('mistake', 'Not quite — open another clue or try again!', 'सही शब्द: ' + (opened >= 4 ? target.word : 'अगला संकेत देखें'), 'warning'));
            }
          }
        });
        const moreBtn = U.el('button', {
          type: 'button',
          id: 'four-clues-next-clue-btn',
          class: 'btn btn-sm btn-outline',
          text: '💡 Next Clue',
          onClick: () => { if (opened < clues.length) { opened += 1; paintClues(); } }
        });
        const nextBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-amber',
          text: 'Next Word →',
          onClick: nextCluePuzzle
        });

        inpRow.appendChild(inp);
        inpRow.appendChild(guessBtn);
        inpRow.appendChild(moreBtn);
        inpRow.appendChild(nextBtn);
        host.appendChild(cluesList);
        host.appendChild(inpRow);
        host.appendChild(fb);
        paintClues();
      }
      nextCluePuzzle();
    }
  }

  global.GrammarGamesArcade = {
    ARCADE_GAMES,
    renderArcadeGame
  };
})(window);
