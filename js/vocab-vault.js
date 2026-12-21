/* ==========================================================================
   GrammarSimulator Studio — 6,000+ Entries Verbs & Vocabulary Vault + Practice Games
   Includes: Verbs (V1/V2/V3), A-Z Words (Animals/Fruits/Electrical/etc.),
   4-Col Daily Phrases, Idioms, Synonyms/Antonyms, EN/HI Audio + Stop,
   Pagination, and Practice & Games (MCQ, True/False, Jumble Word, V1-V2-V3 Drill)
   ========================================================================== */
(function (global) {
  'use strict';

  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const PAGE_SIZE = 50;

  function renderVocabVault(container, params) {
    const U = global.GrammarUtils;
    const vault = (global.GrammarData && global.GrammarData.vocabVault) || {
      categories: [], verbs: [], words: [], phrases: [], idioms: [], synonyms: [], antonyms: [], totalCount: 0
    };
    const oneWordList = ((global.GrammarData && global.GrammarData.examSpeechExtras && global.GrammarData.examSpeechExtras.oneWordSubstitutions) || []);
    const ncertVault = (global.GrammarData && global.GrammarData.ncertVault) || { entries: [], fullForms: [], meta: { classes: [], subjects: [], entryTypes: [] } };
    const tensesBank = (global.GrammarData && global.GrammarData.tensesBank) || { sentences: [], tenseMap: {} };
    const gkBank = (global.GrammarData && global.GrammarData.gk) || { questions: [] };
    const studioBank = (global.GrammarData && global.GrammarData.studio) || { confusingPairs: [] };
    const masterBank = (global.GrammarData && global.GrammarData.grammarMasterList) || { items: [] };

    const validTabs = ['verbs', 'words', 'phrases', 'idioms', 'synonyms', 'antonyms', 'oneword', 'ncert', 'swipe', 'roots', 'collocations', 'master', 'practice'];
    let activeTab = validTabs.includes(params && params.tab) ? params.tab : 'verbs';
    const splitCsvParam = (raw) => String(raw || '').split(',').map((s) => s.trim()).filter((s) => s && s.toUpperCase() !== 'ALL');
    let selectedLetters = new Set(splitCsvParam(params && params.letter).map((s) => s.toUpperCase()));
    let selectedCategories = new Set(splitCsvParam(params && params.cat));
    let selectedFlags = new Set(splitCsvParam(params && params.flag));
    let selectedPos = new Set();
    let selectedVerbTypes = new Set();
    let selectedVerbPatterns = new Set();
    let categoryMatchMode = 'OR'; // 'OR' (any selected) | 'AND' (all selected)
    let flagMatchMode = 'OR';     // 'OR' | 'AND'
    let sortOrder = 'default';    // 'default' | 'az' | 'za' | 'short' | 'long' | 'random'
    let savedOnly = false;
    let multiPickerOpen = false;
    let pickerSearchQuery = '';
    let randomSeed = 1;
    let query = (params && params.q) ? String(params.q) : '';
    let currentPage = 1;
    let cardViewMode = (typeof window !== 'undefined' && window.innerWidth < 640);
    let topicsExpanded = false;
    let pendingCustomSwipeDeck = null;
    let pendingCustomSwipeLabel = '';

    // Custom User Vocab Collections ("My Decks") persisted in localStorage
    const MY_DECKS_KEY = 'gs_my_decks_v1';
    function loadMyDecks() {
      try {
        const arr = JSON.parse(localStorage.getItem(MY_DECKS_KEY) || '[]');
        return Array.isArray(arr) ? arr : [];
      } catch (_) {
        return [];
      }
    }
    function saveMyDecks(arr) {
      try { localStorage.setItem(MY_DECKS_KEY, JSON.stringify((arr || []).slice(0, 20))); } catch (_) {}
    }
    function mapAnyToSwipeCard(item, tab) {
      if (tab === 'verbs') {
        return {
          uid: 'vb-' + String(item.v1 || '').toLowerCase(),
          badge: 'Verb (' + (item.type || 'Regular') + ')',
          cat: item.category || 'Verbs',
          frontEn: (item.v1 || '') + ' · ' + (item.v2 || '') + ' · ' + (item.v3 || ''),
          pronHi: item.pronHi || '',
          meaningHi: item.meaningHi || '',
          roman: item.roman || '',
          backExtra: 'V4: ' + (item.v4 || '') + ' · V5: ' + (item.v5 || ''),
          exampleEn: item.exampleEn || '',
          exampleHi: item.exampleHi || ''
        };
      }
      if (tab === 'phrases' || tab === 'idioms') {
        return {
          uid: (tab === 'idioms' ? 'id-' : 'ph-') + String(item.en || '').toLowerCase().slice(0, 40),
          badge: tab === 'idioms' ? 'Idiom / Proverb' : 'Spoken Phrase',
          cat: item.category || 'Daily Phrases',
          frontEn: item.en || '',
          pronHi: item.pronHi || '',
          meaningHi: item.meaningHi || item.hi || '',
          roman: item.roman || '',
          exampleEn: item.exampleEn || '',
          exampleHi: item.exampleHi || ''
        };
      }
      if (tab === 'oneword') {
        return {
          uid: 'ows-' + String(item.word || '').toLowerCase(),
          badge: 'One-Word Substitution',
          cat: item.cat || 'Exam',
          frontEn: item.word || '',
          pronHi: item.pronHi || '',
          meaningHi: item.meaningHi || '',
          roman: item.phrase || '',
          backExtra: item.phrase || '',
          exampleEn: item.phrase || '',
          exampleHi: item.meaningHi || ''
        };
      }
      if (tab === 'antonyms') {
        return {
          uid: 'ant-' + String(item.word || '').toLowerCase(),
          badge: 'Antonym Pair',
          cat: item.category || 'Antonyms',
          frontEn: (item.word || '') + ' ↔ ' + (item.antWord || ''),
          pronHi: item.pronHi || '',
          meaningHi: (item.meaningHi || '') + ' ↔ ' + (item.antMeaningHi || ''),
          roman: '',
          exampleEn: item.exampleEn || '',
          exampleHi: item.exampleHi || ''
        };
      }
      return {
        uid: 'wd-' + String(item.word || '').toLowerCase(),
        badge: item.pos || 'Word',
        cat: item.category || 'Vocab',
        frontEn: item.word || '',
        pronHi: item.pronHi || '',
        meaningHi: item.meaningHi || '',
        roman: item.roman || '',
        exampleEn: item.exampleEn || '',
        exampleHi: item.exampleHi || ''
      };
    }
    function enqueueSm2Card(card) {
      if (!card || !card.frontEn) return;
      try {
        const key = 'gs_sm2_cards_v1';
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        const arr = Array.isArray(list) ? list : [];
        const id = card.uid || ('sm-' + String(card.frontEn).toLowerCase().slice(0, 36));
        if (arr.some((x) => x.id === id)) return;
        arr.unshift({
          id,
          frontEn: card.frontEn,
          meaningHi: card.meaningHi || '',
          pronHi: card.pronHi || '',
          cat: card.cat || 'Vocab',
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueAt: Date.now()
        });
        localStorage.setItem(key, JSON.stringify(arr.slice(0, 250)));
      } catch (_) {}
    }

    function clearAllFilters(resetSearch) {
      selectedLetters.clear();
      selectedCategories.clear();
      selectedFlags.clear();
      selectedPos.clear();
      selectedVerbTypes.clear();
      selectedVerbPatterns.clear();
      savedOnly = false;
      sortOrder = 'default';
      if (resetSearch !== false) query = '';
      currentPage = 1;
    }

    function countActiveFilters() {
      return selectedLetters.size + selectedCategories.size + selectedFlags.size +
        selectedPos.size + selectedVerbTypes.size + selectedVerbPatterns.size +
        (savedOnly ? 1 : 0) + (sortOrder !== 'default' ? 1 : 0) + (query.trim() ? 1 : 0);
    }

    function getBookmarkIdSet() {
      try {
        const st = global.GrammarStorage && global.GrammarStorage.getState ? global.GrammarStorage.getState() : null;
        const bms = (st && st.progress && Array.isArray(st.progress.bookmarks)) ? st.progress.bookmarks : [];
        return new Set(bms.map((b) => String(b.id || '')));
      } catch (_) {
        return new Set();
      }
    }

    function getItemBookmarkKey(item, tab) {
      if (tab === 'verbs') return 'vb-' + String(item.v1 || '').toLowerCase();
      if (tab === 'words') return 'wd-' + String(item.word || '').toLowerCase();
      if (tab === 'phrases') return 'ph-' + String(item.en || '').toLowerCase().slice(0, 48);
      if (tab === 'idioms') return 'id-' + String(item.en || '').toLowerCase().slice(0, 48);
      if (tab === 'antonyms') return 'ant-' + String(item.word || '').toLowerCase().slice(0, 40);
      if (tab === 'oneword') return 'ows-' + (item.id || String(item.word || '').toLowerCase().slice(0, 40));
      return 'sy-' + String(item.word || '').toLowerCase();
    }

    function matchCategorySet(primaryCat, topicsArr) {
      if (!selectedCategories.size) return true;
      if (categoryMatchMode === 'AND') {
        for (const cat of selectedCategories) {
          if (primaryCat !== cat && !(Array.isArray(topicsArr) && topicsArr.includes(cat))) return false;
        }
        return true;
      }
      if (selectedCategories.has(primaryCat)) return true;
      if (Array.isArray(topicsArr)) {
        for (let i = 0; i < topicsArr.length; i += 1) {
          if (selectedCategories.has(topicsArr[i])) return true;
        }
      }
      return false;
    }

    function matchFlagSet(flagsArr) {
      if (!selectedFlags.size) return true;
      if (!Array.isArray(flagsArr) || !flagsArr.length) return false;
      if (flagMatchMode === 'AND') {
        for (const fl of selectedFlags) {
          if (!flagsArr.includes(fl)) return false;
        }
        return true;
      }
      for (let i = 0; i < flagsArr.length; i += 1) {
        if (selectedFlags.has(flagsArr[i])) return true;
      }
      return false;
    }

    function matchPosSet(posVal) {
      if (!selectedPos.size) return true;
      const p = String(posVal || '').toLowerCase();
      for (const want of selectedPos) {
        if (p.includes(want.toLowerCase())) return true;
      }
      return false;
    }

    // Sequential playlist state for current filtered page
    let playlistState = 'stopped';
    let playlistRate = 0.9;
    let playlistItems = [];

    function stopPlaylist() {
      playlistState = 'stopped';
      U.stopAllSpeech();
      container.querySelectorAll('tr.is-speaking-row').forEach((tr) => tr.classList.remove('is-speaking-row'));
    }

    container.innerHTML = '';

    // Studio Page Banner with live total count pill
    const headerCard = U.el('section', { class: 'card studio-vault-header', style: 'margin-bottom:16px;' });
    headerCard.appendChild(U.bilingualHeading('h1', {
      en: 'Verbs (Forms 1, 2, 3) & A–Z Vocabulary Vault (' + (vault.totalCount || 0) + '+ Entries)',
      hi: 'क्रिया रूप (1·2·3), A–Z शब्दावली, वाक्यांश, मुहावरे, पर्यायवाची व खेल'
    }));
    headerCard.appendChild(U.bilingualPair({
      en: 'Explore ' + (vault.totalCount || 0) + '+ entries across ' + (vault.categories ? vault.categories.length : 30) + ' topics—Civil/Mechanical/Electrical/Electronics/CS & AI/Robotics Engineering, IT & Corporate, Agriculture & Farming, One-Word Substitutions (' + oneWordList.length + '+), Antonyms (' + (vault.antonyms ? vault.antonyms.length : 0) + '+), Traveling, Interview & more—with English + Hindi audio and Tinder Card Swipe Mode.',
      hi: 'Civil, Electrical, Electronics, CS/AI, Robotics Engineering, IT-Corporate, Agriculture, One-Word Substitution (' + oneWordList.length + '+) व विलोम शब्दों सहित ' + (vault.totalCount || 0) + '+ प्रविष्टियाँ EN+HI ऑडियो व Tinder Card Swipe मोड में सीखें।'
    }, { noExpand: true }));
    const quickLaunchRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' });
    const btnLaunchSwipe = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (activeTab === 'swipe' ? 'btn-primary' : 'btn-outline'),
      id: 'vault-launch-swipe-btn',
      'data-qtab': 'swipe',
      'aria-pressed': String(activeTab === 'swipe'),
      text: '🃏 Open Tinder-Style Card Swipe Mode',
      onClick: () => {
        const swTab = tabBar.querySelector('[data-tab="swipe"]');
        if (swTab) swTab.click();
      }
    });
    const btnLaunchOneword = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (activeTab === 'oneword' ? 'btn-primary' : 'btn-outline'),
      id: 'vault-launch-oneword-btn',
      'data-qtab': 'oneword',
      'aria-pressed': String(activeTab === 'oneword'),
      text: '🎯 One-Word (' + oneWordList.length + '+)',
      onClick: () => {
        const owTab = tabBar.querySelector('[data-tab="oneword"]');
        if (owTab) owTab.click();
      }
    });
    const btnLaunchAntonyms = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (activeTab === 'antonyms' ? 'btn-primary' : 'btn-outline'),
      id: 'vault-launch-antonyms-btn',
      'data-qtab': 'antonyms',
      'aria-pressed': String(activeTab === 'antonyms'),
      text: '⚖️ Antonyms (' + (vault.antonyms ? vault.antonyms.length : 0) + '+)',
      onClick: () => {
        const antTab = tabBar.querySelector('[data-tab="antonyms"]');
        if (antTab) antTab.click();
      }
    });
    const btnLaunchNcert = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (activeTab === 'ncert' ? 'btn-primary' : 'btn-outline'),
      id: 'vault-launch-ncert-btn',
      'data-qtab': 'ncert',
      'aria-pressed': String(activeTab === 'ncert'),
      text: '🎓 NCERT Class 1–12 (' + (ncertVault.entries ? ncertVault.entries.length : 0) + '+)',
      onClick: () => {
        const nTab = tabBar.querySelector('[data-tab="ncert"]');
        if (nTab) nTab.click();
      }
    });
    quickLaunchRow.appendChild(btnLaunchSwipe);
    quickLaunchRow.appendChild(btnLaunchOneword);
    quickLaunchRow.appendChild(btnLaunchAntonyms);
    quickLaunchRow.appendChild(btnLaunchNcert);
    headerCard.appendChild(quickLaunchRow);

    function buildMultiExamples(item, kind) {
      if (!item) return [];
      if (Array.isArray(item.examples) && item.examples.length >= 2) return item.examples.slice(0, 4);

      const out = [];
      const seenEn = new Set();
      const pushEx = (en, hi) => {
        const cleanEn = String(en || '').trim();
        if (!cleanEn) return;
        const low = cleanEn.toLowerCase();
        if (seenEn.has(low)) return;
        seenEn.add(low);
        out.push({ en: cleanEn, hi: String(hi || '').trim() });
      };

      if (kind === 'verbs' || (item.v1 && item.v2 && item.v3)) {
        const v1 = item.v1 || 'act';
        const v2 = item.v2 || v1;
        const v3 = item.v3 || v2;
        const v4 = item.v4 || (v1 + 'ing');
        const v5 = item.v5 || (v1 + 's');
        const mHi = item.meaningHi || v1;
        pushEx(item.exampleEn, item.exampleHi);
        pushEx(
          'Daily Routine (V1 / V5): I ' + v1.toLowerCase() + ' daily, and Riya ' + v5.toLowerCase() + ' carefully too.',
          'नियमित अभ्यास (V1/V5): मैं रोज़ "' + mHi + '" करता हूँ और रिया भी ध्यान से करती है।'
        );
        pushEx(
          'Past Completed (V2): Yesterday, Aarav ' + v2.toLowerCase() + ' cleanly before evening.',
          'भूतकाल (V2): कल शाम से पहले आरव ने यह कार्य ("' + mHi + '") पूरा किया।'
        );
        pushEx(
          'Perfect & Continuous (V3 / V4): They have already ' + v3.toLowerCase() + ', and we are ' + v4.toLowerCase() + ' now.',
          'पूर्ण व जारी काल (V3/V4): वे पहले ही कर चुके हैं और अभी हम "' + mHi + '" कर रहे हैं।'
        );
        return out.slice(0, 4);
      }

      if (kind === 'antonyms') {
        const w = item.word || '';
        const aw = item.antWord || '';
        const mHi = item.meaningHi || w;
        const amHi = item.antMeaningHi || aw;
        pushEx(item.exampleEn, item.exampleHi);
        pushEx(
          'Contrast: Prefer "' + w.toLowerCase() + '" instead of "' + aw.toLowerCase() + '" when expressing "' + mHi + '".',
          'अंतर प्रयोग: "' + amHi + '" (' + aw + ') की बजाय सही संदर्भ में "' + mHi + '" (' + w + ') बोलें।'
        );
        pushEx(
          'Exam Recall: Both "' + w + '" and its opposite "' + aw + '" sharpen essay vocabulary.',
          'परीक्षा स्मरण: "' + w + '" और उसका विलोम "' + aw + '" दोनों निबंध शब्दावली को सशक्त बनाते हैं।'
        );
        return out.slice(0, 4);
      }

      if (kind === 'synonyms') {
        const w = item.word || '';
        const mHi = item.meaningHi || w;
        const syns = (item.synonyms || []).slice(0, 3);
        const ants = (item.antonyms || []).slice(0, 2);
        pushEx('Direct Use: We use "' + w.toLowerCase() + '" naturally when talking about "' + mHi + '".', 'सीधा प्रयोग: "' + mHi + '" बताने के लिए "' + w + '" का स्वाभाविक उपयोग करें।');
        if (syns.length) {
          pushEx(
            'Synonyms Link: Instead of "' + w + '", you can also choose "' + syns.join('" or "') + '" for variety.',
            'समानार्थी विकल्प: "' + w + '" (' + mHi + ') की जगह आप ' + syns.join(', ') + ' भी प्रयोग कर सकते हैं।'
          );
        }
        if (ants.length) {
          pushEx(
            'Antonym Contrast: Its direct opposite meaning is shown by "' + ants.join(' / ') + '".',
            'विलोम अंतर: इसके ठीक विपरीत अर्थ को "' + ants.join(' / ') + '" द्वारा दिखाया जाता है।'
          );
        }
        return out.slice(0, 4);
      }

      if (kind === 'idioms' || kind === 'phrases') {
        const phraseEn = item.en || item.frontEn || '';
        const mHi = item.meaningHi || item.hi || '';
        pushEx(item.exampleEn || phraseEn, item.exampleHi || mHi);
        pushEx(
          'Conversation Cue: Try using "' + phraseEn + '" while speaking with friends or teachers.',
          'बोलचाल अभ्यास: मित्रों या शिक्षकों से अंग्रेज़ी में बात करते समय "' + phraseEn + '" (' + mHi + ') का प्रयोग करें।'
        );
        pushEx(
          'Remember the Meaning: "' + phraseEn + '" conveys "' + mHi + '" smoothly.',
          'अर्थ स्मरण: "' + phraseEn + '" का सटीक भाव "' + mHi + '" होता है।'
        );
        return out.slice(0, 4);
      }

      if (kind === 'tenses') {
        const def = (tensesBank.tenseMap && tensesBank.tenseMap[item.tenseId]) || {};
        const r = def.rules || {};
        pushEx(item.en, (item.hi || '') + (item.markerHi ? ' [पहचान: ' + item.markerHi + ']' : ''));
        if (def.sampleEn) {
          pushEx('Classic Model: ' + def.sampleEn, def.sampleHi || def.summaryHi || '');
        }
        if (r.affirmative || r.negative) {
          pushEx(
            'Affirmative (+) / Negative (−): ' + (r.affirmative || '') + (r.negative ? '  ||  ' + r.negative : ''),
            def.summaryHi || ('पहचान चिह्न: ' + (item.markerHi || ''))
          );
        }
        if (r.interrogative || r.wh) {
          pushEx(
            'Question Formula (? / WH): ' + (r.interrogative || '') + (r.wh ? '  ||  ' + r.wh : ''),
            'सहायक क्रिया (Helpers): ' + (Array.isArray(def.helpers) ? def.helpers.join(', ') : (def.helpers || item.formula || ''))
          );
        }
        return out.slice(0, 4);
      }

      if (kind === 'gk') {
        const opts = Array.isArray(item.options) ? item.options : [];
        const ans = opts[item.answer] || '';
        const qEn = (item.question && item.question.en) || '';
        const qHi = (item.question && item.question.hi) || '';
        const expEn = (item.explanation && item.explanation.en) || '';
        const expHi = (item.explanation && item.explanation.hi) || '';
        pushEx('Correct Answer: ' + ans + (expEn ? ' — ' + expEn : ''), 'सही उत्तर: ' + ans + (expHi ? ' — ' + expHi : ''));
        if (opts.length) {
          pushEx('All Choices: ' + opts.join('  •  '), qHi ? ('प्रश्न (हिंदी): ' + qHi) : '');
        }
        if (qEn) {
          pushEx('Quick Revision: ' + qEn + ' → ' + ans, 'याद रखें: ' + (qHi || qEn) + ' → ' + ans);
        }
        return out.slice(0, 4);
      }

      if (kind === 'silent') {
        const w = item.word || '';
        pushEx(item.exampleEn || ('Pronounce "' + w + '" carefully in speech.'), item.exampleHi || (item.meaningHi || ''));
        if (item.silentRuleEn || item.silentRuleHi) {
          pushEx('Silent Letter Rule: ' + (item.silentRuleEn || ''), 'नियम: ' + (item.silentRuleHi || item.silentRuleEn || ''));
        }
        if (item.silentReasonEn || item.silentReasonHi) {
          pushEx('Why is it silent?: ' + (item.silentReasonEn || ''), 'ऐतिहासिक कारण: ' + (item.silentReasonHi || item.silentReasonEn || ''));
        }
        pushEx('Speak Check: Read "' + w + '" (' + (item.pronHi || w) + ') slowly without sounding the silent letter.', 'उच्चारण अभ्यास: "' + w + '" को "' + (item.pronHi || w) + '" बोलें।');
        return out.slice(0, 4);
      }

      if (kind === 'confusing') {
        pushEx('Word 1 — ' + item.wordA + ': ' + (item.exA || ''), (item.wordA || '') + ' = ' + (item.hintA || ''));
        pushEx('Word 2 — ' + item.wordB + ': ' + (item.exB || ''), (item.wordB || '') + ' = ' + (item.hintB || ''));
        if (item.hiNote) {
          pushEx('Key Difference: ' + item.wordA + ' vs ' + item.wordB, 'अंतर समझें: ' + item.hiNote);
        }
        return out.slice(0, 4);
      }

      if (kind === 'grammar') {
        const w = item.word || '';
        const mHi = item.meaningHi || '';
        pushEx(item.exampleEn || ('Use "' + w + '" accurately in your sentence.'), item.exampleHi || mHi);
        if (item.usageEn) {
          pushEx('Grammar Usage (' + (item.category || 'Rule') + '): ' + item.usageEn, 'श्रेणी: ' + (item.category || '') + ' — अर्थ: ' + mHi);
        }
        pushEx('Practice Tip: Build one Affirmative and one Question using "' + w + '".', 'अभ्यास सुझाव: "' + w + '" (' + mHi + ') से एक नया वाक्य बनाएँ।');
        return out.slice(0, 4);
      }

      const rawWord = String(item.word || item.frontEn || '').trim();
      const cleanW = rawWord.replace(/\s*\(.*?\)/g, '').trim() || rawWord;
      const wLow = cleanW.toLowerCase();
      const mHi = String(item.meaningHi || '').trim();
      const cat = item.category || item.cat || 'English';
      const pos = String(item.pos || item.badge || '');

      pushEx(item.exampleEn, item.exampleHi);

      if (/verb|(-ing)|gerund|past/i.test(pos) || /ing$/i.test(wLow)) {
        pushEx(
          'Active Sentence: Students are practising "' + wLow + '" carefully in class today.',
          'सक्रिय वाक्य: छात्र आज कक्षा में "' + cleanW + '" (' + mHi + ') का सावधानी से अभ्यास कर रहे हैं।'
        );
        pushEx(
          'Daily Question: Have you tried ' + (/ing$/i.test(wLow) ? wLow : ('using "' + wLow + '"')) + ' properly at home?',
          'दैनिक प्रश्न: क्या आपने घर पर "' + mHi + '" (' + cleanW + ') का सही प्रयोग किया है?'
        );
      } else if (/adj/i.test(pos)) {
        pushEx(
          'Descriptive Sentence: That explanation feels clear and ' + wLow + ' for beginners.',
          'वर्णनात्मक वाक्य: शुरुआती छात्रों के लिए यह व्याख्या बहुत "' + mHi + '" (' + cleanW + ') है।'
        );
        pushEx(
          'Comparative Check: Always verify whether "' + wLow + '" fits before a noun in writing.',
          'लेखन जाँच: लिखते समय देखें कि विशेषण "' + cleanW + '" (' + mHi + ') संज्ञा के साथ सही जँच रहा है।'
        );
      } else {
        pushEx(
          'Conversation Use: Could you explain "' + wLow + '" in simple words with an example?',
          'वार्तालाप प्रयोग: क्या आप "' + cleanW + '" (' + mHi + ') को एक सरल उदाहरण के साथ समझा सकते हैं?'
        );
        pushEx(
          'Topic Context: In ' + cat + ', knowing "' + wLow + '" helps you read and speak fluently.',
          'विषय संदर्भ: ' + cat + ' में "' + cleanW + '" (' + mHi + ') जानने से पढ़ना व बोलना आसान होता है।'
        );
      }
      pushEx(
        'Quick Recall: Read "' + cleanW + '" aloud three times and use "' + mHi + '" in your own sentence.',
        'त्वरित स्मरण: "' + cleanW + '" को तीन बार बोलकर "' + mHi + '" पर अपना एक नया वाक्य बनाएँ।'
      );
      return out.slice(0, 4);
    }

    function renderMultiExamplesScrollList(examplesList, clsName) {
      const box = U.el('div', { class: clsName || 'vocab-examples-scroll' });
      (examplesList || []).forEach((ex, i) => {
        const card = U.el('div', { class: 'tinder-example-item' });
        card.appendChild(U.el('div', { style: 'font-weight:700; color:var(--text-primary);', text: (i + 1) + '. ' + ex.en }));
        if (ex.hi) {
          card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: ex.hi }));
        }
        card.appendChild(U.el('div', { style: 'margin-top:4px;' }, [U.createBilingualAudioCell(ex.en, ex.hi || '')]));
        box.appendChild(card);
      });
      return box;
    }

    function buildOneWordDetailBox(item) {
      if (global.GrammarData && typeof global.GrammarData.enrichOneWordItem === 'function') {
        global.GrammarData.enrichOneWordItem(item);
      }
      const det = U.el('details', { class: 'accordion-item', style: 'margin-top:6px;' });
      det.appendChild(U.el('summary', {
        style: 'padding:5px 9px; font-size:0.75rem; font-weight:700;',
        text: 'Click to see Multiple Examples & Usage Rules / कब प्रयोग करें व उदाहरण देखें'
      }));
      const body = U.el('div', { class: 'accordion-body', style: 'padding:8px 10px; font-size:0.8rem;' });
      if (item.posTag) {
        body.appendChild(U.el('div', { style: 'margin-bottom:6px;' }, [
          U.el('span', { class: 'badge badge-primary', text: item.posTag })
        ]));
      }
      if (item.whenToUseEn || item.whenToUseHi) {
        body.appendChild(U.semanticPanel('rule', 'When & How to Use (कब और कैसे प्रयोग करें)', '', 'spark',
          U.bilingualPair({ en: item.whenToUseEn || '', hi: item.whenToUseHi || '' }, { noExpand: true })));
      }
      const exList = Array.isArray(item.examples) ? item.examples : [];
      if (exList.length) {
        const exWrap = U.el('div', { style: 'margin-top:6px;' });
        exWrap.appendChild(U.el('div', { style: 'font-weight:700; font-size:0.78rem; color:var(--primary); margin-bottom:4px;', text: 'Multiple Examples / अनेक वाक्य उदाहरण (' + exList.length + '):' }));
        exList.forEach((ex, i) => {
          const exCard = U.el('div', { style: 'padding:6px 8px; margin-bottom:5px; border-radius:6px; background:var(--bg-surface-2); border-left:3px solid var(--secondary);' });
          exCard.appendChild(U.el('div', { style: 'font-weight:600;', text: (i + 1) + '. ' + ex.en }));
          if (ex.hi) exCard.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: ex.hi }));
          exCard.appendChild(U.el('div', { style: 'margin-top:4px;' }, [U.createBilingualAudioCell(ex.en, ex.hi || '')]));
          exWrap.appendChild(exCard);
        });
        body.appendChild(exWrap);
      }
      det.appendChild(body);
      return det;
    }
    container.appendChild(headerCard);

    // Tab Strip
    const tabBar = U.el('div', { class: 'tab-strip', role: 'tablist', 'aria-label': 'Vocabulary sections' });
    const masterData = (global.GrammarData && global.GrammarData.grammarMasterList) || {
      categories: [], items: [], topics50: [], wordClassDifferences: [], checklist12: []
    };
    const tabsMeta = [
      { id: 'verbs', en: 'Verbs (V1 · V2 · V3)', hi: 'क्रिया: ' + vault.verbs.length },
      { id: 'words', en: 'A–Z Word Meanings', hi: 'शब्दावली: ' + vault.words.length },
      { id: 'phrases', en: 'Daily Phrases (4-Col)', hi: 'वाक्यांश: ' + vault.phrases.length },
      { id: 'idioms', en: 'Idioms & Proverbs', hi: 'मुहावरे: ' + vault.idioms.length },
      { id: 'synonyms', en: 'Synonyms & Antonyms', hi: 'पर्यायवाची: ' + vault.synonyms.length },
      { id: 'antonyms', en: '⚖️ Antonyms (विलोम)', hi: 'विलोम: ' + (vault.antonyms ? vault.antonyms.length : 0) },
      { id: 'oneword', en: '🎯 One-Word Substitution', hi: '1 शब्द: ' + oneWordList.length },
      { id: 'ncert', en: '🎓 NCERT Class 1–12', hi: 'कक्षा 1–12: ' + (ncertVault.entries ? ncertVault.entries.length : 0) },
      { id: 'swipe', en: '🃏 Card Swipe (Tinder)', hi: 'स्वाइप मोड' },
      { id: 'roots', en: '🌱 Roots & Affixes', hi: 'मूल शब्द व उपसर्ग-प्रत्यय' },
      { id: 'collocations', en: '🔗 Collocations & Matrix', hi: 'शब्द-संयोजन व Phrasal Verbs' },
      { id: 'master', en: 'Grammar Master List', hi: 'Parts 1–6: ' + (masterData.items.length || 0) },
      { id: 'practice', en: 'Practice & Games', hi: 'अभ्यास व खेल: MCQ / Jumble / T-F' }
    ];

    const filterArea = U.el('section', { class: 'card', style: 'margin-bottom:16px;' });
    const listArea = U.el('section', { class: 'card' });

    function updateTabButtons() {
      tabBar.querySelectorAll('.tab-btn').forEach((b) => {
        const isOn = b.dataset.tab === activeTab;
        b.classList.toggle('is-active', isOn);
        b.setAttribute('aria-selected', String(isOn));
      });
      quickLaunchRow.querySelectorAll('[data-qtab]').forEach((qb) => {
        const isOn = qb.dataset.qtab === activeTab;
        qb.classList.toggle('btn-primary', isOn);
        qb.classList.toggle('btn-outline', !isOn);
        qb.setAttribute('aria-pressed', String(isOn));
      });
      try {
        const targetHash = '#/vocab?tab=' + encodeURIComponent(activeTab);
        if (window.location.hash !== targetHash && global.history && typeof global.history.replaceState === 'function') {
          global.history.replaceState(null, '', targetHash);
        }
      } catch (_) {}
      if (global.GrammarNav && typeof global.GrammarNav.setActiveRoute === 'function') {
        global.GrammarNav.setActiveRoute('vocab');
      }
    }

    tabsMeta.forEach((t) => {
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
        clearAllFilters(false);
        multiPickerOpen = false;
        pickerSearchQuery = '';
        updateTabButtons();
        if (activeTab === 'practice') {
          filterArea.hidden = true;
          renderPracticeGameArena();
        } else if (activeTab === 'ncert') {
          filterArea.hidden = true;
          renderNcertSection();
        } else if (activeTab === 'swipe') {
          filterArea.hidden = true;
          headerCard.classList.add('is-swipe-compact');
          renderTinderSwipeSection();
          if (window.innerWidth < 768) {
            const rootEl = document.getElementById('tinder-swipe-root');
            if (rootEl && rootEl.scrollIntoView) rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else if (activeTab === 'master') {
          headerCard.classList.remove('is-swipe-compact');
          filterArea.hidden = true;
          renderMasterListSection();
        } else if (activeTab === 'roots') {
          headerCard.classList.remove('is-swipe-compact');
          filterArea.hidden = true;
          renderRootsSection();
        } else if (activeTab === 'collocations') {
          headerCard.classList.remove('is-swipe-compact');
          filterArea.hidden = true;
          renderCollocationsSection();
        } else {
          headerCard.classList.remove('is-swipe-compact');
          filterArea.hidden = false;
          renderFilters();
          renderTable();
        }
      });
      tabBar.appendChild(btn);
    });
    container.appendChild(tabBar);
    container.appendChild(filterArea);
    container.appendChild(listArea);

    function getPrimaryText(item, tab) {
      if (tab === 'verbs') return String(item.v1 || '');
      if (tab === 'phrases' || tab === 'idioms') return String(item.en || '');
      return String(item.word || '');
    }

    function getSourceArray(tab) {
      if (tab === 'oneword') return oneWordList;
      if (tab === 'antonyms') return vault.antonyms || [];
      return vault[tab] || [];
    }

    function getFilteredItems() {
      const src = getSourceArray(activeTab);
      const q = query.trim().toLowerCase();
      const hasFilters = Boolean(
        q || savedOnly || selectedLetters.size || selectedCategories.size ||
        selectedFlags.size || selectedPos.size || selectedVerbTypes.size || selectedVerbPatterns.size
      );

      let out;
      if (!hasFilters) {
        out = src;
      } else {
        const bmSet = savedOnly ? getBookmarkIdSet() : null;
        out = [];
        for (let i = 0; i < src.length; i += 1) {
          const item = src[i];
          if (bmSet && !bmSet.has(getItemBookmarkKey(item, activeTab))) continue;

          if (activeTab === 'verbs') {
            const v1 = String(item.v1 || '');
            if (selectedLetters.size && !selectedLetters.has(v1.charAt(0).toUpperCase())) continue;
            if (selectedCategories.size && !matchCategorySet(item.category || 'Daily & Action Verbs', null)) continue;
            if (selectedVerbTypes.size) {
              let vtOk = false;
              if (selectedVerbTypes.has('Prefixed') && item.prefixed) vtOk = true;
              if (selectedVerbTypes.has(item.type)) vtOk = true;
              if (!vtOk) continue;
            }
            if (selectedVerbPatterns.size && !selectedVerbPatterns.has(item.pattern || '')) continue;
            if (q && !(
              v1.toLowerCase().includes(q) ||
              String(item.v2 || '').toLowerCase().includes(q) ||
              String(item.v3 || '').toLowerCase().includes(q) ||
              String(item.v4 || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.roman || '').toLowerCase().includes(q) ||
              String(item.category || '').toLowerCase().includes(q) ||
              String(item.exampleEn || '').toLowerCase().includes(q)
            )) continue;
          } else if (activeTab === 'words') {
            if (selectedLetters.size && !selectedLetters.has(item.letter)) continue;
            if (selectedCategories.size && !matchCategorySet(item.category, item.topics)) continue;
            if (selectedFlags.size && !matchFlagSet(item.flags)) continue;
            if (selectedPos.size && !matchPosSet(item.pos)) continue;
            if (q && !(
              String(item.word || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.roman || '').toLowerCase().includes(q) ||
              String(item.category || '').toLowerCase().includes(q) ||
              String(item.pos || '').toLowerCase().includes(q) ||
              (Array.isArray(item.topics) && item.topics.some((t) => String(t).toLowerCase().includes(q))) ||
              (Array.isArray(item.flags) && item.flags.some((f) => String(f).toLowerCase().includes(q)))
            )) continue;
          } else if (activeTab === 'phrases') {
            const en = String(item.en || '');
            if (selectedLetters.size && !selectedLetters.has(en.charAt(0).toUpperCase())) continue;
            if (selectedCategories.size && !matchCategorySet(item.category, null)) continue;
            if (q && !(
              en.toLowerCase().includes(q) ||
              String(item.category || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.meaningHi || item.hi || '').toLowerCase().includes(q) ||
              String(item.roman || '').toLowerCase().includes(q)
            )) continue;
          } else if (activeTab === 'idioms') {
            if (selectedLetters.size && !selectedLetters.has(item.letter)) continue;
            if (selectedCategories.size && !matchCategorySet(item.category, null)) continue;
            if (q && !(
              String(item.en || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.roman || '').toLowerCase().includes(q) ||
              String(item.exampleEn || '').toLowerCase().includes(q)
            )) continue;
          } else if (activeTab === 'antonyms') {
            if (selectedLetters.size && !selectedLetters.has(item.letter)) continue;
            if (selectedCategories.size && !matchCategorySet(item.category, null)) continue;
            if (q && !(
              String(item.word || '').toLowerCase().includes(q) ||
              String(item.antWord || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.antMeaningHi || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.antPronHi || '').toLowerCase().includes(q) ||
              String(item.category || '').toLowerCase().includes(q)
            )) continue;
          } else if (activeTab === 'oneword') {
            const ltr = String(item.word || '').charAt(0).toUpperCase();
            if (selectedLetters.size && !selectedLetters.has(ltr)) continue;
            if (selectedCategories.size && !matchCategorySet(item.cat, null)) continue;
            if (q && !(
              String(item.word || '').toLowerCase().includes(q) ||
              String(item.phrase || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.cat || '').toLowerCase().includes(q)
            )) continue;
          } else {
            if (selectedLetters.size && !selectedLetters.has(item.letter)) continue;
            if (q && !(
              String(item.word || '').toLowerCase().includes(q) ||
              String(item.pronHi || '').toLowerCase().includes(q) ||
              String(item.meaningHi || '').toLowerCase().includes(q) ||
              String(item.roman || '').toLowerCase().includes(q) ||
              (Array.isArray(item.synonyms) && item.synonyms.some((x) => String(x).toLowerCase().includes(q))) ||
              (Array.isArray(item.antonyms) && item.antonyms.some((x) => String(x).toLowerCase().includes(q)))
            )) continue;
          }
          out.push(item);
        }
      }

      if (sortOrder === 'default') return out;

      // Avoid mutating original vault arrays when sorting
      const sortable = out === src ? src.slice() : out;
      if (sortOrder === 'az') {
        sortable.sort((a, b) => getPrimaryText(a, activeTab).localeCompare(getPrimaryText(b, activeTab)));
      } else if (sortOrder === 'za') {
        sortable.sort((a, b) => getPrimaryText(b, activeTab).localeCompare(getPrimaryText(a, activeTab)));
      } else if (sortOrder === 'short') {
        sortable.sort((a, b) => getPrimaryText(a, activeTab).length - getPrimaryText(b, activeTab).length);
      } else if (sortOrder === 'long') {
        sortable.sort((a, b) => getPrimaryText(b, activeTab).length - getPrimaryText(a, activeTab).length);
      } else if (sortOrder === 'random') {
        const hash = (idx) => {
          let x = Math.imul(idx + 1, 2654435761) ^ Math.imul(randomSeed + 17, 1597334677);
          x = Math.imul(x ^ (x >>> 15), 2246822507);
          return (x >>> 0);
        };
        const keyed = sortable.map((item, i) => ({ item, k: hash(i) }));
        keyed.sort((a, b) => a.k - b.k);
        return keyed.map((x) => x.item);
      }
      return sortable;
    }

    function exportFilteredCsv(rows) {
      const cap = Math.min(rows.length, 5000);
      if (!cap) {
        if (U.toast) U.toast('No matching items to export!', 'warn');
        return;
      }
      const esc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      let header = [];
      const lines = [];
      if (activeTab === 'verbs') {
        header = ['V1', 'V2', 'V3', 'V4', 'V5', 'Type', 'Pattern', 'Category', 'Pronunciation_Hi', 'Meaning_Hi'];
        for (let i = 0; i < cap; i += 1) {
          const v = rows[i];
          lines.push([v.v1, v.v2, v.v3, v.v4, v.v5, v.type, v.pattern || '', v.category || '', v.pronHi, v.meaningHi].map(esc).join(','));
        }
      } else if (activeTab === 'phrases' || activeTab === 'idioms') {
        header = ['English', 'Pronunciation_Hi', 'Meaning_Hi', 'Roman', 'Category'];
        for (let i = 0; i < cap; i += 1) {
          const p = rows[i];
          lines.push([p.en, p.pronHi, p.meaningHi || p.hi || '', p.roman, p.category].map(esc).join(','));
        }
      } else if (activeTab === 'oneword') {
        header = ['OneWord', 'Phrase', 'Pronunciation_Hi', 'Meaning_Hi', 'Category'];
        for (let i = 0; i < cap; i += 1) {
          const o = rows[i];
          lines.push([o.word, o.phrase, o.pronHi, o.meaningHi, o.cat].map(esc).join(','));
        }
      } else if (activeTab === 'antonyms') {
        header = ['Word', 'Meaning_Hi', 'Antonym', 'Antonym_Meaning_Hi', 'Category'];
        for (let i = 0; i < cap; i += 1) {
          const a = rows[i];
          lines.push([a.word, a.meaningHi, a.antWord, a.antMeaningHi, a.category].map(esc).join(','));
        }
      } else {
        header = ['Word', 'POS', 'Category', 'Flags', 'Pronunciation_Hi', 'Meaning_Hi', 'Roman'];
        for (let i = 0; i < cap; i += 1) {
          const w = rows[i];
          lines.push([w.word, w.pos || '', w.category || '', (w.flags || w.synonyms || []).join(' | '), w.pronHi, w.meaningHi, w.roman].map(esc).join(','));
        }
      }
      const csvContent = '\uFEFF' + header.map(esc).join(',') + '\n' + lines.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const filename = 'GrammarSimulator-' + activeTab + '-filtered-' + cap + '.csv';
      try {
        if (global.AndroidBridge && typeof global.AndroidBridge.saveBase64File === 'function') {
          const rd = new FileReader();
          rd.onload = () => {
            const b64 = String(rd.result || '').split(',')[1] || '';
            global.AndroidBridge.saveBase64File(filename, 'text/csv', b64);
          };
          rd.readAsDataURL(blob);
          return;
        }
      } catch (_) {}
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (U.toast) U.toast('Exported ' + cap + ' entries to ' + filename + (rows.length > 5000 ? ' (first 5,000 capped)' : ''), 'success');
    }

    function getCategoryCountsForActiveTab() {
      const counts = new Map();
      const src = getSourceArray(activeTab);
      for (let i = 0; i < src.length; i += 1) {
        const x = src[i];
        const cVal = x.category || x.cat || (activeTab === 'verbs' ? 'Daily & Action Verbs' : '');
        if (cVal) counts.set(cVal, (counts.get(cVal) || 0) + 1);
        if (Array.isArray(x.topics)) {
          for (let j = 0; j < x.topics.length; j += 1) {
            const tc = x.topics[j];
            if (tc && tc !== cVal) counts.set(tc, (counts.get(tc) || 0) + 1);
          }
        }
      }
      return counts;
    }

    function toggleSetValue(setObj, val) {
      if (setObj.has(val)) setObj.delete(val);
      else setObj.add(val);
      currentPage = 1;
      stopPlaylist();
    }

    function renderFilters() {
      filterArea.innerHTML = '';

      // Top Control Row: Search + Multi-Select Picker Button + Sort + Saved Only
      const row1 = U.el('div', { class: 'vault-filter-row vault-filter-row-enhanced' });

      const searchWrap = U.el('div', { class: 'filter-group', style: 'flex:1 1 240px; min-width:190px;' });
      searchWrap.appendChild(U.el('label', { for: 'vault-search-input', text: 'Search English, Devanagari, Hindi or Romanized' }));
      const searchIn = U.el('input', {
        type: 'search',
        id: 'vault-search-input',
        class: 'input-field',
        placeholder: 'Search AI, agriculture, verb, idiom or हिंदी शब्द...',
        value: query
      });
      const handleSearchInput = U.debounce(() => {
        query = searchIn.value;
        currentPage = 1;
        stopPlaylist();
        renderSmartSuggestBar();
        renderActiveChipsBar();
        renderTable();
      }, 150);
      searchIn.addEventListener('input', handleSearchInput);
      searchWrap.appendChild(searchIn);
      row1.appendChild(searchWrap);

      const sortWrap = U.el('div', { class: 'filter-group', style: 'flex:0 1 170px; min-width:140px;' });
      sortWrap.appendChild(U.el('label', { for: 'vault-sort-select', text: 'Sort / क्रम' }));
      const sortSel = U.el('select', { id: 'vault-sort-select', class: 'select-field' });
      [
        ['default', 'Default Order'],
        ['az', 'A → Z'],
        ['za', 'Z → A'],
        ['short', 'Shortest First'],
        ['long', 'Longest First'],
        ['random', 'Random Shuffle']
      ].forEach(([val, lbl]) => {
        const opt = U.el('option', { value: val, text: lbl });
        if (val === sortOrder) opt.selected = true;
        sortSel.appendChild(opt);
      });
      sortSel.addEventListener('change', () => {
        sortOrder = sortSel.value;
        if (sortOrder === 'random') randomSeed += 1;
        currentPage = 1;
        stopPlaylist();
        renderActiveChipsBar();
        renderTable();
      });
      sortWrap.appendChild(sortSel);
      row1.appendChild(sortWrap);

      const quickToolsWrap = U.el('div', { class: 'vault-multi-tools-row' });

      const multiBtn = U.el('button', {
        type: 'button',
        id: 'vault-multi-picker-btn',
        class: 'btn btn-sm ' + (multiPickerOpen ? 'btn-primary' : 'btn-outline'),
        'aria-expanded': String(multiPickerOpen),
        text: '☑️ Multi-Select Filters' + (countActiveFilters() ? ' (' + countActiveFilters() + ')' : '')
      });
      multiBtn.addEventListener('click', () => {
        multiPickerOpen = !multiPickerOpen;
        renderFilters();
      });
      quickToolsWrap.appendChild(multiBtn);

      const savedBtn = U.el('button', {
        type: 'button',
        id: 'vault-saved-only-btn',
        class: 'btn btn-sm ' + (savedOnly ? 'btn-amber' : 'btn-outline'),
        'aria-pressed': String(savedOnly),
        text: savedOnly ? '★ Saved Only: ON' : '☆ Saved Only'
      });
      savedBtn.addEventListener('click', () => {
        savedOnly = !savedOnly;
        currentPage = 1;
        stopPlaylist();
        renderFilters();
        renderTable();
      });
      quickToolsWrap.appendChild(savedBtn);

      const shuffleBtn = U.el('button', {
        type: 'button',
        id: 'vault-shuffle-btn',
        class: 'btn btn-sm btn-outline',
        text: '🔀 Shuffle',
        onClick: () => {
          sortOrder = 'random';
          randomSeed += 1;
          currentPage = 1;
          stopPlaylist();
          renderFilters();
          renderTable();
        }
      });
      quickToolsWrap.appendChild(shuffleBtn);

      const csvBtn = U.el('button', {
        type: 'button',
        id: 'vault-export-csv-btn',
        class: 'btn btn-sm btn-outline',
        text: '📥 Export CSV',
        onClick: () => exportFilteredCsv(getFilteredItems())
      });
      quickToolsWrap.appendChild(csvBtn);

      const swipeFilteredBtn = U.el('button', {
        type: 'button',
        id: 'vault-swipe-filtered-btn',
        class: 'btn btn-sm btn-primary',
        text: '🃏 Swipe Filtered',
        onClick: () => {
          const filtered = getFilteredItems();
          if (!filtered.length) {
            if (U.toast) U.toast('No matching entries to swipe!', 'warn');
            return;
          }
          pendingCustomSwipeDeck = filtered.slice(0, 100).map((it) => mapAnyToSwipeCard(it, activeTab));
          pendingCustomSwipeLabel = 'Active Filter (' + pendingCustomSwipeDeck.length + ' cards)';
          stopPlaylist();
          activeTab = 'swipe';
          updateTabButtons();
          headerCard.classList.add('is-swipe-compact');
          filterArea.hidden = true;
          renderTinderSwipeSection();
        }
      });
      quickToolsWrap.appendChild(swipeFilteredBtn);

      const saveDeckBtn = U.el('button', {
        type: 'button',
        id: 'vault-save-deck-btn',
        class: 'btn btn-sm btn-amber',
        text: '📂 + My Deck',
        onClick: () => {
          const filtered = getFilteredItems();
          if (!filtered.length) {
            if (U.toast) U.toast('Filter some entries first to save a deck!', 'warn');
            return;
          }
          const nameIn = U.el('input', {
            type: 'text',
            id: 'new-deck-name-in',
            class: 'input-field',
            placeholder: 'e.g., SSC CGL Week 1 / Interview Verbs',
            value: 'My ' + activeTab.toUpperCase() + ' Deck (' + Math.min(filtered.length, 60) + ')'
          });
          const body = U.el('div', { style: 'display:flex; flex-direction:column; gap:10px;' }, [
            U.el('p', { style: 'margin:0; font-size:0.88rem;', text: 'Save the first ' + Math.min(filtered.length, 60) + ' matching entries into a personal offline Deck (launchable anytime in Tinder Swipe!).' }),
            nameIn
          ]);
          U.showModal({ en: 'Save to My Decks', hi: 'अपना कस्टम डेक बनाएँ' }, body, [
            { label: 'Cancel', className: 'btn-outline' },
            {
              label: 'Save Deck ✓',
              className: 'btn-primary',
              onClick: () => {
                const nm = String(nameIn.value || '').trim() || 'Custom Deck';
                const decks = loadMyDecks();
                decks.unshift({
                  id: 'dk-' + Date.now(),
                  name: nm,
                  tab: activeTab,
                  createdAt: new Date().toISOString().slice(0, 10),
                  cards: filtered.slice(0, 60).map((it) => mapAnyToSwipeCard(it, activeTab))
                });
                saveMyDecks(decks);
                if (U.toast) U.toast('Saved deck "' + nm + '" (' + Math.min(filtered.length, 60) + ' cards)!', 'success');
                renderFilters();
              }
            }
          ]);
        }
      });
      quickToolsWrap.appendChild(saveDeckBtn);

      row1.appendChild(quickToolsWrap);
      filterArea.appendChild(row1);

      // Smart Hinglish + Fuzzy Typo-Tolerant Search Suggestions (reuses U.smartDictionaryLookup!)
      const smartSuggestBar = U.el('div', { class: 'vault-smart-suggest', id: 'vault-smart-suggest', hidden: true });
      function renderSmartSuggestBar() {
        smartSuggestBar.innerHTML = '';
        const qClean = String(query || '').trim();
        if (!qClean || qClean.length < 3 || typeof U.smartDictionaryLookup !== 'function') {
          smartSuggestBar.hidden = true;
          return;
        }
        let info = null;
        try { info = U.smartDictionaryLookup(qClean, 5); } catch (_) { info = null; }
        if (!info || !Array.isArray(info.matches) || !info.matches.length) {
          smartSuggestBar.hidden = true;
          return;
        }
        const topHits = info.matches.filter((m) => {
          const w = (m && (m.word || (m.rec && m.rec.en))) || '';
          return w && w.toLowerCase() !== qClean.toLowerCase();
        }).slice(0, 5);
        if (!topHits.length) {
          smartSuggestBar.hidden = true;
          return;
        }
        smartSuggestBar.hidden = false;
        const kindLabel = info.matchKind === 'roman-hindi'
          ? '🇮🇳 Hinglish Match / क्या आपका मतलब:'
          : '💡 Did you mean / स्मार्ट सुझाव:';
        smartSuggestBar.appendChild(U.el('span', { class: 'vault-preset-lbl', text: kindLabel }));
        topHits.forEach((m) => {
          const enWord = m.word || (m.rec && m.rec.en) || '';
          const rawHi = m.hi || (m.rec && m.rec.hi) || '';
          const hiSub = rawHi ? ' (' + String(rawHi).split('/')[0].trim() + ')' : '';
          const b = U.el('button', {
            type: 'button',
            class: 'az-pill vault-suggest-pill',
            text: enWord + hiSub
          });
          b.addEventListener('click', () => {
            query = enWord;
            searchIn.value = enWord;
            currentPage = 1;
            stopPlaylist();
            renderSmartSuggestBar();
            renderActiveChipsBar();
            renderTable();
          });
          smartSuggestBar.appendChild(b);
        });
      }
      renderSmartSuggestBar();
      filterArea.appendChild(smartSuggestBar);

      // Saved Custom "My Decks" Bar (1-click Swipe or Delete)
      const myDecks = loadMyDecks();
      if (myDecks.length) {
        const decksBar = U.el('div', { class: 'az-pill-scroll vault-my-decks-bar', id: 'vault-my-decks-bar' });
        decksBar.appendChild(U.el('span', { class: 'vault-preset-lbl', text: '📂 My Decks:' }));
        myDecks.forEach((dk) => {
          const wrap = U.el('span', { class: 'vault-deck-chip-wrap' });
          const launch = U.el('button', {
            type: 'button',
            class: 'az-pill vault-preset-pill',
            text: '🃏 ' + dk.name + ' (' + (dk.cards ? dk.cards.length : 0) + ')',
            onClick: () => {
              pendingCustomSwipeDeck = (dk.cards || []).slice();
              pendingCustomSwipeLabel = dk.name;
              stopPlaylist();
              activeTab = 'swipe';
              updateTabButtons();
              headerCard.classList.add('is-swipe-compact');
              filterArea.hidden = true;
              renderTinderSwipeSection();
            }
          });
          const del = U.el('button', {
            type: 'button',
            class: 'vault-deck-del-btn',
            title: 'Delete deck',
            text: '×',
            onClick: () => {
              saveMyDecks(loadMyDecks().filter((x) => x.id !== dk.id));
              renderFilters();
            }
          });
          wrap.appendChild(launch);
          wrap.appendChild(del);
          decksBar.appendChild(wrap);
        });
        filterArea.appendChild(decksBar);
      }

      // Multi-Select Preset Combos Strip (Words / Phrases / Verbs)
      if (activeTab === 'words' || activeTab === 'phrases' || activeTab === 'verbs') {
        const presetBar = U.el('div', { class: 'az-pill-scroll vault-presets-bar', id: 'vault-presets-bar', role: 'group', 'aria-label': 'Smart multi-filter presets' });
        presetBar.appendChild(U.el('span', { class: 'vault-preset-lbl', text: '⚡ Combos:' }));
        const presets = [
          {
            id: 'exam-news', label: '🎯 Exam + Editorial',
            apply: () => {
              clearAllFilters(true);
              if (activeTab === 'words') {
                selectedFlags.add('Exam Essential');
                selectedFlags.add('Newspaper & Editorial');
                flagMatchMode = 'OR';
              } else {
                selectedCategories.add('IELTS / GRE / SSC Exam Core');
                selectedCategories.add('Academic & Exams');
              }
            }
          },
          {
            id: 'tech-ai-eng', label: '💻 Tech · AI · Eng',
            apply: () => {
              clearAllFilters(true);
              ['AI, Data & Cybersecurity', 'Computer Science & AI', 'Civil Engineering', 'Electronics & Embedded', 'Robotics & Automation', 'IT & Corporate Sector'].forEach((c) => selectedCategories.add(c));
              categoryMatchMode = 'OR';
            }
          },
          {
            id: 'daily-talk', label: '🗣️ Daily Speaking',
            apply: () => {
              clearAllFilters(true);
              ['Daily Life & Home', 'Daily Talking & Conversation', 'Greetings & Courtesy', 'Shopping & Market', 'Food & Kitchen'].forEach((c) => selectedCategories.add(c));
              categoryMatchMode = 'OR';
            }
          },
          {
            id: 'silent-irreg', label: '🤫 Silent + Irregular',
            apply: () => {
              clearAllFilters(true);
              if (activeTab === 'verbs') {
                selectedVerbTypes.add('Irregular');
                selectedVerbTypes.add('Prefixed');
              } else {
                selectedFlags.add('Silent Letter');
                selectedFlags.add('Irregular');
                flagMatchMode = 'AND';
              }
            }
          },
          {
            id: 'farming-rural', label: '🌾 Farming & Spices',
            apply: () => {
              clearAllFilters(true);
              ['Agriculture & Farming', 'Agriculture & Rural Life', 'Spices, Pulses & Grains', 'Green Energy & Sustainability'].forEach((c) => selectedCategories.add(c));
              categoryMatchMode = 'OR';
            }
          },
          {
            id: 'ncert-all', label: '🎓 NCERT 1–12 All',
            apply: () => {
              clearAllFilters(true);
              ['NCERT Class 1–5 (Primary)', 'NCERT Class 6–8 (Middle)', 'NCERT Class 9–10 (Secondary)', 'NCERT Class 11–12 (Senior Secondary)', 'NCERT Full Forms & Acronyms'].forEach((c) => selectedCategories.add(c));
              categoryMatchMode = 'OR';
            }
          }
        ];
        presets.forEach((pr) => {
          const pb = U.el('button', { type: 'button', class: 'az-pill vault-preset-pill', 'data-preset': pr.id, text: pr.label });
          pb.addEventListener('click', () => {
            pr.apply();
            stopPlaylist();
            renderFilters();
            renderTable();
          });
          presetBar.appendChild(pb);
        });
        filterArea.appendChild(presetBar);
      }

      // Active Filter Chips Bar (removable individually!)
      const activeChipsWrap = U.el('div', { class: 'vault-active-chips', id: 'vault-active-chips' });
      function renderActiveChipsBar() {
        activeChipsWrap.innerHTML = '';
        const chips = [];
        selectedLetters.forEach((ltr) => chips.push({ lbl: 'Letter: ' + ltr, rm: () => selectedLetters.delete(ltr) }));
        selectedCategories.forEach((cat) => chips.push({ lbl: 'Cat: ' + cat, rm: () => selectedCategories.delete(cat) }));
        selectedFlags.forEach((fl) => chips.push({ lbl: 'Flag: ' + fl, rm: () => selectedFlags.delete(fl) }));
        selectedPos.forEach((ps) => chips.push({ lbl: 'POS: ' + ps, rm: () => selectedPos.delete(ps) }));
        selectedVerbTypes.forEach((vt) => chips.push({ lbl: 'Type: ' + vt, rm: () => selectedVerbTypes.delete(vt) }));
        selectedVerbPatterns.forEach((vp) => chips.push({ lbl: 'Pattern: ' + vp, rm: () => selectedVerbPatterns.delete(vp) }));
        if (savedOnly) chips.push({ lbl: '★ Saved Only', rm: () => { savedOnly = false; } });
        if (sortOrder !== 'default') chips.push({ lbl: 'Sort: ' + sortOrder.toUpperCase(), rm: () => { sortOrder = 'default'; } });
        if (query.trim()) chips.push({ lbl: 'Search: "' + query.trim() + '"', rm: () => { query = ''; } });

        if (!chips.length) {
          activeChipsWrap.hidden = true;
          return;
        }
        activeChipsWrap.hidden = false;
        if (selectedCategories.size > 1) {
          activeChipsWrap.appendChild(U.el('button', {
            type: 'button',
            class: 'badge badge-primary vault-mode-toggle-chip',
            title: 'Toggle OR / AND category match mode',
            text: 'Cat Mode: ' + categoryMatchMode + ' ⇄',
            onClick: () => {
              categoryMatchMode = categoryMatchMode === 'OR' ? 'AND' : 'OR';
              currentPage = 1;
              renderActiveChipsBar();
              renderTable();
            }
          }));
        }
        if (selectedFlags.size > 1) {
          activeChipsWrap.appendChild(U.el('button', {
            type: 'button',
            class: 'badge badge-success vault-mode-toggle-chip',
            title: 'Toggle OR / AND flag match mode',
            text: 'Flag Mode: ' + flagMatchMode + ' ⇄',
            onClick: () => {
              flagMatchMode = flagMatchMode === 'OR' ? 'AND' : 'OR';
              currentPage = 1;
              renderActiveChipsBar();
              renderTable();
            }
          }));
        }
        chips.forEach((ch) => {
          const b = U.el('button', {
            type: 'button',
            class: 'vault-filter-chip',
            text: ch.lbl + ' ×'
          });
          b.addEventListener('click', () => {
            ch.rm();
            currentPage = 1;
            stopPlaylist();
            renderFilters();
            renderTable();
          });
          activeChipsWrap.appendChild(b);
        });
        activeChipsWrap.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline vault-clear-all-chip',
          text: 'Clear All',
          onClick: () => {
            clearAllFilters(true);
            stopPlaylist();
            renderFilters();
            renderTable();
          }
        }));
      }
      renderActiveChipsBar();
      filterArea.appendChild(activeChipsWrap);

      // Expandable Multi-Select Category / Flags / POS / Verb Pattern Picker Drawer
      if (multiPickerOpen) {
        const drawer = U.el('div', { class: 'vault-multi-drawer', id: 'vault-multi-picker' });
        const dHead = U.el('div', { class: 'vault-multi-drawer-head' });
        dHead.appendChild(U.el('strong', { text: '☑️ Multi-Select Categories, Flags, POS & Patterns (Select multiple at once)' }));
        const dActions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; align-items:center;' });
        if (activeTab === 'words' || activeTab === 'phrases' || activeTab === 'verbs') {
          dActions.appendChild(U.el('button', {
            type: 'button',
            id: 'vault-cat-mode-btn',
            class: 'btn btn-sm ' + (categoryMatchMode === 'AND' ? 'btn-amber' : 'btn-outline'),
            text: 'Match: ' + (categoryMatchMode === 'OR' ? 'Any Selected (OR)' : 'All Selected (AND)'),
            onClick: () => {
              categoryMatchMode = categoryMatchMode === 'OR' ? 'AND' : 'OR';
              currentPage = 1;
              renderFilters();
              renderTable();
            }
          }));
        }
        dActions.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: 'Close ✕',
          onClick: () => {
            multiPickerOpen = false;
            renderFilters();
          }
        }));
        dHead.appendChild(dActions);
        drawer.appendChild(dHead);

        // Verbs: Multi-Select Verb Types & Patterns
        if (activeTab === 'verbs') {
          const vtRow = U.el('div', { class: 'vault-multi-subrow' });
          vtRow.appendChild(U.el('span', { class: 'vault-multi-sublabel', text: 'Verb Types:' }));
          ['Regular', 'Irregular', 'Prefixed'].forEach((vt) => {
            const on = selectedVerbTypes.has(vt);
            const btn = U.el('button', {
              type: 'button',
              class: 'az-pill' + (on ? ' is-active' : ''),
              'data-vtype': vt,
              text: (on ? '✓ ' : '') + vt
            });
            btn.addEventListener('click', () => {
              toggleSetValue(selectedVerbTypes, vt);
              renderFilters();
              renderTable();
            });
            vtRow.appendChild(btn);
          });
          drawer.appendChild(vtRow);

          const vpRow = U.el('div', { class: 'vault-multi-subrow' });
          vpRow.appendChild(U.el('span', { class: 'vault-multi-sublabel', text: 'Verb Patterns:' }));
          ['AAA (Same)', 'ABB Pattern', 'ABA Pattern', 'ABC Pattern'].forEach((vp) => {
            const on = selectedVerbPatterns.has(vp);
            const btn = U.el('button', {
              type: 'button',
              class: 'az-pill' + (on ? ' is-active' : ''),
              'data-vpattern': vp,
              text: (on ? '✓ ' : '') + vp
            });
            btn.addEventListener('click', () => {
              toggleSetValue(selectedVerbPatterns, vp);
              renderFilters();
              renderTable();
            });
            vpRow.appendChild(btn);
          });
          drawer.appendChild(vpRow);
        }

        // Words: Multi-Select Flags & POS
        if (activeTab === 'words') {
          const flRow = U.el('div', { class: 'vault-multi-subrow' });
          flRow.appendChild(U.el('span', { class: 'vault-multi-sublabel', text: 'Word Flags (' + flagMatchMode + '):' }));
          const allFlags = (vault.wordFlags && vault.wordFlags.length) ? vault.wordFlags : ['Daily Use', 'Regular', 'Irregular', 'Silent Letter', 'Formal / Academic', 'Exam Essential', 'Countable', 'Uncountable', 'Word Family', 'Oxford 3000', 'Newspaper & Editorial', 'Modern 2020s', 'Prefixed Form'];
          allFlags.forEach((fl) => {
            const on = selectedFlags.has(fl);
            const btn = U.el('button', {
              type: 'button',
              class: 'az-pill' + (on ? ' is-active' : ''),
              text: (on ? '✓ ' : '') + fl
            });
            btn.addEventListener('click', () => {
              toggleSetValue(selectedFlags, fl);
              renderFilters();
              renderTable();
            });
            flRow.appendChild(btn);
          });
          drawer.appendChild(flRow);

          const posRow = U.el('div', { class: 'vault-multi-subrow' });
          posRow.appendChild(U.el('span', { class: 'vault-multi-sublabel', text: 'Part of Speech (POS):' }));
          ['Noun', 'Verb', 'Adjective', 'Adverb', 'Collocation', 'Gerund', 'Plural', 'Acronym'].forEach((ps) => {
            const on = selectedPos.has(ps);
            const btn = U.el('button', {
              type: 'button',
              class: 'az-pill' + (on ? ' is-active' : ''),
              'data-pos': ps,
              text: (on ? '✓ ' : '') + ps
            });
            btn.addEventListener('click', () => {
              toggleSetValue(selectedPos, ps);
              renderFilters();
              renderTable();
            });
            posRow.appendChild(btn);
          });
          drawer.appendChild(posRow);
        }

        // Multi-Select Categories Checklist with Search & Item Counts
        if (activeTab !== 'synonyms') {
          const catCounts = getCategoryCountsForActiveTab();
          const allCats = Array.from(catCounts.keys()).sort();
          const pickerTop = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:8px;' });
          const pSearch = U.el('input', {
            type: 'search',
            id: 'vault-cat-picker-search',
            class: 'input-field',
            style: 'flex:1 1 200px; min-width:160px; padding:6px 10px;',
            placeholder: 'Filter ' + allCats.length + ' categories (e.g., AI, Civil, NCERT)...',
            value: pickerSearchQuery
          });
          const selVisBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Select Visible' });
          const clrCatBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Clear Cats (' + selectedCategories.size + ')' });
          pickerTop.appendChild(pSearch);
          pickerTop.appendChild(selVisBtn);
          pickerTop.appendChild(clrCatBtn);
          drawer.appendChild(pickerTop);

          const checkGrid = U.el('div', { class: 'vault-cat-check-grid', id: 'vault-cat-check-grid' });
          const drawCatChecks = () => {
            checkGrid.innerHTML = '';
            const pq = pickerSearchQuery.trim().toLowerCase();
            const vis = pq ? allCats.filter((c) => c.toLowerCase().includes(pq)) : allCats;
            vis.forEach((c) => {
              const lbl = U.el('label', { class: 'vault-cat-check-item' + (selectedCategories.has(c) ? ' is-checked' : '') });
              const cb = U.el('input', { type: 'checkbox', value: c });
              cb.checked = selectedCategories.has(c);
              cb.addEventListener('change', () => {
                if (cb.checked) selectedCategories.add(c);
                else selectedCategories.delete(c);
                lbl.classList.toggle('is-checked', cb.checked);
                clrCatBtn.textContent = 'Clear Cats (' + selectedCategories.size + ')';
                currentPage = 1;
                stopPlaylist();
                renderActiveChipsBar();
                renderTable();
              });
              lbl.appendChild(cb);
              lbl.appendChild(U.el('span', { class: 'vault-cat-name', text: c }));
              lbl.appendChild(U.el('span', { class: 'vault-cat-cnt', text: String(catCounts.get(c) || 0) }));
              checkGrid.appendChild(lbl);
            });
            return vis;
          };
          let lastVisible = drawCatChecks();
          pSearch.addEventListener('input', () => {
            pickerSearchQuery = pSearch.value;
            lastVisible = drawCatChecks();
          });
          selVisBtn.addEventListener('click', () => {
            lastVisible.slice(0, 30).forEach((c) => selectedCategories.add(c));
            currentPage = 1;
            stopPlaylist();
            drawCatChecks();
            clrCatBtn.textContent = 'Clear Cats (' + selectedCategories.size + ')';
            renderActiveChipsBar();
            renderTable();
          });
          clrCatBtn.addEventListener('click', () => {
            selectedCategories.clear();
            currentPage = 1;
            stopPlaylist();
            drawCatChecks();
            clrCatBtn.textContent = 'Clear Cats (0)';
            renderActiveChipsBar();
            renderTable();
          });
          drawer.appendChild(checkGrid);
        }

        filterArea.appendChild(drawer);
      }

      // Sequential Playlist Bar
      const audioGroup = U.el('div', { class: 'vault-playlist-bar no-print' });
      const supported = U.isSpeechSupported ? U.isSpeechSupported() : Boolean(global.AndroidBridge || 'speechSynthesis' in window);
      const statusBadge = U.el('span', { class: 'badge badge-primary', id: 'vault-audio-status', text: supported ? 'Listen Page / सुनें' : 'Speech Unavailable' });
      let handsFreeLoop = false;

      function playAllAt(idx, mode) {
        if (playlistState !== 'playing' || !playlistItems.length) {
          stopPlaylist();
          statusBadge.textContent = 'Listen Page / सुनें';
          statusBadge.className = 'badge badge-primary';
          return;
        }
        if (idx >= playlistItems.length) {
          if (handsFreeLoop) {
            idx = 0;
          } else {
            stopPlaylist();
            statusBadge.textContent = 'Listen Page / सुनें';
            statusBadge.className = 'badge badge-primary';
            return;
          }
        }
        container.querySelectorAll('tr.is-speaking-row').forEach((tr) => tr.classList.remove('is-speaking-row'));
        const cur = playlistItems[idx];
        if (cur.rowEl) {
          cur.rowEl.classList.add('is-speaking-row');
          if (typeof cur.rowEl.scrollIntoView === 'function') {
            cur.rowEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
        }
        statusBadge.textContent = (handsFreeLoop ? '🔁 ' : '') + 'Playing ' + (idx + 1) + ' / ' + playlistItems.length;
        statusBadge.className = 'badge badge-success';
        U.speakBilingual(cur.enText, cur.hiText, mode, {
          rate: playlistRate,
          onEnd: () => {
            if (playlistState === 'playing') playAllAt(idx + 1, mode);
          },
          onError: () => stopPlaylist()
        });
      }

      const startSeq = (mode) => {
        if (!supported || !playlistItems.length) return;
        stopPlaylist();
        playlistState = 'playing';
        playAllAt(0, mode);
      };

      const btnBoth = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', disabled: !supported }, [
        U.iconSvg('play', 13), U.el('span', { text: 'Play Page (EN + HI)' })
      ]);
      btnBoth.addEventListener('click', () => startSeq('both'));

      const btnEn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: 'Play EN' });
      btnEn.addEventListener('click', () => startSeq('en'));

      const btnHi = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: 'Play HI' });
      btnHi.addEventListener('click', () => startSeq('hi'));

      const btnStop = U.el('button', { type: 'button', class: 'btn btn-sm btn-danger', disabled: !supported, id: 'vault-stop-audio-btn' }, [
        U.iconSvg('stop', 13), U.el('span', { text: 'Stop Audio / रोकें' })
      ]);
      btnStop.addEventListener('click', () => {
        stopPlaylist();
        statusBadge.textContent = 'Stopped / रोका गया';
        statusBadge.className = 'badge badge-warn';
      });

      const btnSpeed = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: '1.0x' });
      btnSpeed.addEventListener('click', () => {
        playlistRate = playlistRate < 0.8 ? 0.9 : 0.72;
        btnSpeed.textContent = playlistRate < 0.8 ? '0.75x Slow' : '1.0x';
      });

      const btnLoop = U.el('button', { type: 'button', id: 'vault-loop-audio-btn', class: 'btn btn-sm btn-outline', disabled: !supported, text: '🔁 Loop: OFF' });
      btnLoop.addEventListener('click', () => {
        handsFreeLoop = !handsFreeLoop;
        btnLoop.textContent = handsFreeLoop ? '🔁 Loop: ON' : '🔁 Loop: OFF';
        btnLoop.className = 'btn btn-sm ' + (handsFreeLoop ? 'btn-primary' : 'btn-outline');
        if (handsFreeLoop && playlistState !== 'playing' && playlistItems.length) startSeq('both');
      });

      audioGroup.appendChild(btnBoth);
      audioGroup.appendChild(btnEn);
      audioGroup.appendChild(btnHi);
      audioGroup.appendChild(btnStop);
      audioGroup.appendChild(btnSpeed);
      audioGroup.appendChild(btnLoop);
      audioGroup.appendChild(statusBadge);
      filterArea.appendChild(audioGroup);

      // Multi-Select A-Z Alphabet Pill Strip (click multiple letters!)
      const azBar = U.el('div', { class: 'az-pill-bar', role: 'group', 'aria-label': 'Filter alphabetically A to Z (multi-select)' });
      const syncAzPills = () => {
        azBar.querySelectorAll('.az-pill').forEach((x) => {
          const code = x.dataset.letter;
          x.classList.toggle('is-active', code === 'ALL' ? selectedLetters.size === 0 : selectedLetters.has(code));
        });
      };
      const makeAzBtn = (code, label) => {
        const isAct = code === 'ALL' ? selectedLetters.size === 0 : selectedLetters.has(code);
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (isAct ? ' is-active' : ''),
          'data-letter': code,
          text: label
        });
        b.addEventListener('click', () => {
          if (code === 'ALL') selectedLetters.clear();
          else toggleSetValue(selectedLetters, code);
          currentPage = 1;
          syncAzPills();
          stopPlaylist();
          renderActiveChipsBar();
          renderTable();
        });
        return b;
      };
      azBar.appendChild(makeAzBtn('ALL', 'All (A–Z)'));
      ALPHABET.forEach((ltr) => azBar.appendChild(makeAzBtn(ltr, ltr)));
      filterArea.appendChild(azBar);

      // Quick Multi-Select Topic Pills (tap multiple topics at once!)
      if (activeTab === 'words' || activeTab === 'phrases' || activeTab === 'verbs') {
        const quickTopics = [
          ['ALL', 'All Topics'],
          ['AI, Data & Cybersecurity', 'AI & Cyber'],
          ['FinTech, Crypto & Digital Economy', 'FinTech'],
          ['Green Energy & Sustainability', 'Green Energy'],
          ['Space, Aviation & Drones', 'Space & Drones'],
          ['Mental Wellness & Healthcare', 'Wellness & Health'],
          ['Remote Work & Productivity', 'Remote Work'],
          ['Digital Media & Creator Economy', 'Creator Media'],
          ['Indian Heritage & Culture', 'Indian Heritage'],
          ['Civic Rights & Governance', 'Civic & Law'],
          ['IELTS / GRE / SSC Exam Core', 'IELTS/SSC Core'],
          ['NCERT Class 1–5 (Primary)', 'NCERT 1–5'],
          ['NCERT Class 6–8 (Middle)', 'NCERT 6–8'],
          ['NCERT Class 9–10 (Secondary)', 'NCERT 9–10'],
          ['NCERT Class 11–12 (Senior Secondary)', 'NCERT 11–12'],
          ['NCERT Full Forms & Acronyms', 'NCERT Full Forms'],
          ['Civil Engineering', 'Civil Eng.'],
          ['Mechanical Engineering', 'Mechanical Eng.'],
          ['Electrical & Power Engineering', 'Electrical Eng.'],
          ['Electronics & Embedded', 'Electronics'],
          ['Computer Science & AI', 'CS & AI'],
          ['Robotics & Automation', 'Robotics'],
          ['IT & Corporate Sector', 'IT & Corporate'],
          ['Agriculture & Farming', 'Agriculture'],
          activeTab === 'words' ? ['Helping & Modal Verbs', 'Helping & Modals'] : ['Helping Verbs in Daily Talk', 'Helping Verbs'],
          ['Spices, Pulses & Grains', 'Spices & Grains'],
          ['Silent Letters & Words', 'Silent Letters'],
          ['Traveling & Tourism', 'Traveling'],
          ['Shopping & Market', 'Shopping'],
          ['Daily Talking & Conversation', 'Daily Talking'],
          ['Job Interview & Career', 'Interview'],
          ['Programming & Software', 'Programming'],
          ['Office, Email & Phone', 'Office & Email'],
          ['Banking, Tax & Finance', 'Banking & Tax'],
          ['Sports, Fitness & Yoga', 'Sports & Yoga'],
          ['Business, Startups & Marketing', 'Business & Startups']
        ];

        const barHead = U.el('div', { class: 'topic-bar-header' });
        barHead.appendChild(U.el('span', { style: 'font-size:0.78rem; font-weight:700; color:var(--text-secondary);', text: 'Topics (tap multiple / एक साथ कई चुनें):' }));
        const barRight = U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap;' });
        barRight.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: 'All ' + vault.categories.length + ' Cats ▾',
          onClick: () => {
            multiPickerOpen = true;
            renderFilters();
          }
        }));
        const expBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          id: 'vault-topics-toggle',
          text: topicsExpanded ? 'Compact Row ▴' : 'Expand Row ▾'
        });
        barRight.appendChild(expBtn);
        barHead.appendChild(barRight);
        filterArea.appendChild(barHead);

        const topicBar = U.el('div', {
          class: 'az-pill-scroll' + (topicsExpanded ? ' is-expanded' : ''),
          id: 'vault-topic-pills',
          role: 'group',
          'aria-label': 'Real-life situational topics (multi-select)'
        });
        expBtn.addEventListener('click', () => {
          topicsExpanded = !topicsExpanded;
          topicBar.classList.toggle('is-expanded', topicsExpanded);
          expBtn.textContent = topicsExpanded ? 'Compact Row ▴' : 'Expand Row ▾';
        });
        const syncTopicPills = () => {
          topicBar.querySelectorAll('.az-pill').forEach((x) => {
            const k = x.dataset.topic;
            x.classList.toggle('is-active', k === 'ALL' ? selectedCategories.size === 0 : selectedCategories.has(k));
          });
        };
        quickTopics.forEach(([catKey, catLabel]) => {
          const isAct = catKey === 'ALL' ? selectedCategories.size === 0 : selectedCategories.has(catKey);
          const pill = U.el('button', {
            type: 'button',
            class: 'az-pill' + (isAct ? ' is-active' : ''),
            'data-topic': catKey,
            text: catLabel
          });
          pill.addEventListener('click', () => {
            if (catKey === 'ALL') selectedCategories.clear();
            else toggleSetValue(selectedCategories, catKey);
            currentPage = 1;
            syncTopicPills();
            stopPlaylist();
            renderActiveChipsBar();
            renderTable();
          });
          topicBar.appendChild(pill);
        });
        filterArea.appendChild(topicBar);

        if (activeTab === 'words') {
          const flagBar = U.el('div', {
            class: 'az-pill-scroll',
            id: 'vault-flag-pills',
            style: 'margin-top:8px;',
            role: 'group',
            'aria-label': 'Filter words by multiple usage flags'
          });
          const quickFlags = ['ALL', 'Modern 2020s', 'Daily Use', 'Regular', 'Irregular', 'Silent Letter', 'Formal / Academic', 'Exam Essential', 'Prefixed Form', 'Countable', 'Uncountable', 'Word Family'];
          const syncFlagPills = () => {
            flagBar.querySelectorAll('.az-pill').forEach((x) => {
              const fl = x.dataset.flag;
              x.classList.toggle('is-active', fl === 'ALL' ? selectedFlags.size === 0 : selectedFlags.has(fl));
            });
          };
          quickFlags.forEach((fl) => {
            const isAct = fl === 'ALL' ? selectedFlags.size === 0 : selectedFlags.has(fl);
            const fBtn = U.el('button', {
              type: 'button',
              class: 'az-pill' + (isAct ? ' is-active' : ''),
              'data-flag': fl,
              text: fl === 'ALL' ? 'All Flags' : fl
            });
            fBtn.addEventListener('click', () => {
              if (fl === 'ALL') selectedFlags.clear();
              else toggleSetValue(selectedFlags, fl);
              currentPage = 1;
              syncFlagPills();
              stopPlaylist();
              renderActiveChipsBar();
              renderTable();
            });
            flagBar.appendChild(fBtn);
          });
          filterArea.appendChild(flagBar);
        }
      }
    }

    function renderTable() {
      const allRows = getFilteredItems();
      const totalPages = Math.max(1, Math.ceil(allRows.length / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = totalPages;
      const startIdx = (currentPage - 1) * PAGE_SIZE;
      const rows = allRows.slice(startIdx, startIdx + PAGE_SIZE);

      playlistItems = [];
      listArea.innerHTML = '';

      const totalSrcLen = getSourceArray(activeTab).length || 1;
      const pctMatch = ((allRows.length / totalSrcLen) * 100).toFixed(allRows.length && (allRows.length / totalSrcLen) < 0.01 ? 2 : 1);
      const summary = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;' });
      const sumLeft = U.el('div');
      sumLeft.appendChild(U.el('h2', {
        style: 'margin:0; font-size:1.1rem;',
        text: 'Showing ' + (allRows.length ? (startIdx + 1) + '–' + (startIdx + rows.length) : 0) + ' of ' + allRows.length.toLocaleString() + ' matching items'
      }));
      sumLeft.appendChild(U.el('div', {
        id: 'vault-analytics-strip',
        class: 'vault-analytics-strip',
        text: pctMatch + '% of ' + totalSrcLen.toLocaleString() + ' in this tab · Active Filters: ' + countActiveFilters() + (selectedCategories.size > 1 ? ' · Cat Mode: ' + categoryMatchMode : '')
      }));
      summary.appendChild(sumLeft);
      const summaryRight = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' });
      summaryRight.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline no-print',
        id: 'vault-view-mode-btn',
        text: cardViewMode ? 'Table View / तालिका' : 'Card View / कार्ड',
        onClick: () => {
          cardViewMode = !cardViewMode;
          stopPlaylist();
          renderTable();
        }
      }));
      if (countActiveFilters() > 0) {
        summaryRight.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: 'Reset Filters / सभी दिखाएँ',
          onClick: () => {
            clearAllFilters(true);
            stopPlaylist();
            renderFilters();
            renderTable();
          }
        }));
      }
      summary.appendChild(summaryRight);
      listArea.appendChild(summary);

      if (!rows.length) {
        listArea.appendChild(U.semanticPanel('warning', 'No Matching Entries', 'कोई मेल खाती प्रविष्टि नहीं मिली', 'search', [
          U.bilingualPair({
            en: 'Try selecting "All (A–Z)" or clearing the category/search filter.',
            hi: 'कृपया "All (A–Z)" चुनें या श्रेणी/खोज शब्द साफ़ करें।'
          }, { noExpand: true })
        ]));
        return;
      }

      function buildBookmarkForItem(item) {
        if (activeTab === 'verbs') {
          return {
            id: 'vb-' + item.v1.toLowerCase(),
            chapterId: 'vocab',
            route: '#/vocab?tab=verbs&q=' + encodeURIComponent(item.v1),
            titleEn: 'Verb: ' + item.v1 + ' · ' + item.v2 + ' · ' + item.v3,
            titleHi: item.meaningHi,
            type: 'vocab'
          };
        }
        if (activeTab === 'words') {
          return {
            id: 'wd-' + item.word.toLowerCase(),
            chapterId: 'vocab',
            route: '#/vocab?tab=words&q=' + encodeURIComponent(item.word),
            titleEn: 'Word: ' + item.word + ' (' + item.category + ')',
            titleHi: item.meaningHi,
            type: 'vocab'
          };
        }
        if (activeTab === 'phrases') {
          return {
            id: 'ph-' + item.en.toLowerCase().slice(0, 48),
            chapterId: 'vocab',
            route: '#/vocab?tab=phrases&q=' + encodeURIComponent(item.en),
            titleEn: 'Phrase: ' + item.en,
            titleHi: item.meaningHi,
            type: 'vocab'
          };
        }
        if (activeTab === 'idioms') {
          return {
            id: 'id-' + item.en.toLowerCase().slice(0, 48),
            chapterId: 'vocab',
            route: '#/vocab?tab=idioms&q=' + encodeURIComponent(item.en),
            titleEn: 'Idiom: ' + item.en,
            titleHi: item.meaningHi,
            type: 'vocab'
          };
        }
        if (activeTab === 'antonyms') {
          return {
            id: 'ant-' + item.word.toLowerCase().slice(0, 40),
            chapterId: 'vocab',
            route: '#/vocab?tab=antonyms&q=' + encodeURIComponent(item.word),
            titleEn: 'Antonym: ' + item.word + ' ↔ ' + item.antWord,
            titleHi: item.meaningHi + ' ↔ ' + item.antMeaningHi,
            type: 'vocab'
          };
        }
        if (activeTab === 'oneword') {
          return {
            id: 'ows-' + (item.id || item.word.toLowerCase().slice(0, 40)),
            chapterId: 'vocab',
            route: '#/vocab?tab=oneword&q=' + encodeURIComponent(item.word),
            titleEn: 'One-Word: ' + item.word + ' — ' + item.phrase,
            titleHi: item.meaningHi,
            type: 'vocab'
          };
        }
        return {
          id: 'sy-' + item.word.toLowerCase(),
          chapterId: 'vocab',
          route: '#/vocab?tab=synonyms&q=' + encodeURIComponent(item.word),
          titleEn: 'Synonym/Antonym: ' + item.word,
          titleHi: item.meaningHi + ' | ' + (item.synonyms || []).slice(0, 3).join(', '),
          type: 'vocab'
        };
      }

      if (cardViewMode) {
        const cardsGrid = U.el('div', { class: 'vocab-cards-grid', id: 'vault-cards-view' });
        const fragCards = document.createDocumentFragment();
        rows.forEach((item) => {
          const card = U.el('article', { class: 'card vocab-mobile-card' });
          let mainEn = '';
          let subEn = '';
          let audEn = '';
          let audHi = item.meaningHi;
          if (activeTab === 'verbs') {
            mainEn = item.v1 + '  ·  ' + item.v2 + '  ·  ' + item.v3;
            subEn = 'V4/V5: ' + item.v4 + ' / ' + item.v5 + ' (' + item.type + ')';
            audEn = item.v1 + ', ' + item.v2 + ', ' + item.v3 + '. ' + item.exampleEn;
            audHi = item.meaningHi + '. ' + item.exampleHi;
          } else if (activeTab === 'words') {
            mainEn = item.word;
            subEn = item.pos + ' · ' + item.category;
            audEn = item.word + (item.exampleEn ? '. ' + item.exampleEn : '');
            audHi = item.meaningHi + (item.exampleHi ? '. ' + item.exampleHi : '');
          } else if (activeTab === 'phrases') {
            mainEn = item.en;
            subEn = item.category;
            audEn = item.en;
          } else if (activeTab === 'idioms') {
            mainEn = item.en;
            subEn = item.exampleEn;
            audEn = item.en + '. ' + item.exampleEn;
          } else if (activeTab === 'antonyms') {
            mainEn = item.word + '  ↔  ' + item.antWord;
            subEn = (item.category || '') + ' • Opposite Meaning';
            audEn = item.word + ', opposite ' + item.antWord;
            audHi = item.meaningHi + ' का विलोम ' + item.antMeaningHi;
          } else if (activeTab === 'oneword') {
            mainEn = item.word;
            subEn = item.cat + ' • ' + item.phrase;
            audEn = item.word + '. ' + item.phrase;
            audHi = item.meaningHi;
          } else {
            mainEn = item.word;
            subEn = 'Syn: ' + (item.synonyms || []).join(', ') + ' | Ant: ' + (item.antonyms || []).join(', ');
            audEn = item.word + '. Synonyms: ' + (item.synonyms || []).join(', ');
          }
          const topBar = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; gap:8px;' });
          topBar.appendChild(U.el('strong', { style: 'font-size:1.04rem; color:var(--primary);', text: mainEn }));
          topBar.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          card.appendChild(topBar);
          if (subEn) card.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-muted); margin-top:2px;', text: subEn }));
          if (activeTab === 'words' && Array.isArray(item.flags) && item.flags.length) {
            const fRow = U.el('div', { class: 'word-flags-row' });
            item.flags.slice(0, 4).forEach((fl) => fRow.appendChild(U.el('span', { class: 'word-flag-chip', 'data-flag': fl, text: fl })));
            card.appendChild(fRow);
          }
          if (item.pronHi) {
            card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:4px;', text: 'उच्चारण: ' + item.pronHi }));
          }
          const cardMeaning = item.meaningHi || item.hi || '';
          if (cardMeaning) {
            card.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700; font-size:0.96rem; margin-top:2px;', text: cardMeaning }));
          }
          if (activeTab === 'antonyms' && item.antMeaningHi) {
            card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.82rem; font-weight:700; color:var(--tertiary); margin-bottom:6px;', text: 'विलोम (' + item.antWord + '): ' + item.antMeaningHi }));
          } else if (item.roman) {
            card.appendChild(U.el('div', { style: 'font-size:0.76rem; color:var(--text-muted); margin-bottom:6px;', text: 'Roman: ' + item.roman }));
          }
          if (activeTab === 'oneword') {
            card.appendChild(buildOneWordDetailBox(item));
          } else {
            const multiEx = buildMultiExamples(item, activeTab);
            const det = U.el('details', { class: 'accordion-item', style: 'margin:6px 0;' });
            det.appendChild(U.el('summary', {
              style: 'padding:4px 8px; font-size:0.74rem;',
              text: item.silentRuleEn
                ? 'Click to see Rule & Multiple Examples (' + multiEx.length + ' EN + हिंदी)'
                : 'Click to see Multiple Examples (' + multiEx.length + ' EN + हिंदी) & Usage'
            }));
            const detBody = U.el('div', { class: 'accordion-body', style: 'padding:6px 8px; font-size:0.8rem;' });
            if (item.silentRuleEn) {
              detBody.appendChild(U.semanticPanel('rule', 'Rule / नियम', '', 'spark',
                U.bilingualPair({ en: item.silentRuleEn, hi: item.silentRuleHi || '' }, { noExpand: true })));
              if (item.silentReasonEn) {
                detBody.appendChild(U.semanticPanel('tip', 'Reason / कारण', '', 'info',
                  U.bilingualPair({ en: item.silentReasonEn, hi: item.silentReasonHi || '' }, { noExpand: true })));
              }
            } else if (item.usageEn) {
              detBody.appendChild(U.el('div', { style: 'font-weight:700; color:var(--primary); margin-bottom:4px;', text: 'Usage: ' + item.usageEn }));
            }
            detBody.appendChild(renderMultiExamplesScrollList(multiEx, 'vocab-examples-scroll'));
            det.appendChild(detBody);
            card.appendChild(det);
          }
          card.appendChild(U.createBilingualAudioCell(audEn, audHi));
          fragCards.appendChild(card);
          playlistItems.push({ enText: mainEn, hiText: item.meaningHi, rowEl: card });
        });
        cardsGrid.appendChild(fragCards);
        listArea.appendChild(cardsGrid);
      } else {
      const wrap = U.el('div', { class: 'table-wrap' });
      const table = U.el('table', { class: 'grammar-table vocab-table' });
      const thead = U.el('thead');
      const trH = U.el('tr');

      let headers = [];
      if (activeTab === 'verbs') {
        headers = ['V1 (Base Form)', 'V2 (Past Simple)', 'V3 (Past Participle)', 'V4 (-ing) / V5 (-s/es)', 'Hindi Meaning & Pronunciation', 'Example & Listen'];
      } else if (activeTab === 'words') {
        headers = ['English Word', 'Pronunciation (Devanagari)', 'Hindi Meaning', 'Romanized Meaning', 'Category', 'Listen (EN + HI + Stop)'];
      } else if (activeTab === 'phrases') {
        headers = ['English Phrase', 'Pronunciation (Devanagari)', 'Hindi Meaning', 'Romanized Meaning', 'Listen (EN + HI + Stop)'];
      } else if (activeTab === 'idioms') {
        headers = ['English Idiom & Example', 'Pronunciation (Devanagari)', 'Hindi Meaning', 'Romanized Meaning', 'Listen (EN + HI + Stop)'];
      } else if (activeTab === 'antonyms') {
        headers = ['Word (शब्द)', 'Hindi Meaning & Pron.', 'Antonym / Opposite (विलोम)', 'Opposite Meaning (हिंदी)', 'Category', 'Listen (EN + HI + Stop)'];
      } else if (activeTab === 'oneword') {
        headers = ['One-Word Substitution', 'Definition / Description (अनेक शब्द)', 'Pronunciation', 'Hindi Meaning', 'Category', 'Listen (EN + HI + Stop)'];
      } else {
        headers = ['English Word', 'Pronunciation (Devanagari)', 'Hindi Meaning', 'Romanized Meaning', 'Synonyms (समानार्थी)', 'Antonyms (विलोम)', 'Listen (EN + HI + Stop)'];
      }

      headers.forEach((h) => trH.appendChild(U.el('th', { text: h })));
      thead.appendChild(trH);
      table.appendChild(thead);

      const tbody = U.el('tbody');
      const frag = document.createDocumentFragment();
      rows.forEach((item) => {
        const tr = U.el('tr');

        if (activeTab === 'verbs') {
          const td1 = U.el('td');
          td1.appendChild(U.el('strong', { text: item.v1 }));
          td1.appendChild(U.el('div', { style: 'margin-top:3px;' }, [
            U.el('span', { class: 'badge ' + (item.type === 'Irregular' ? 'badge-warn' : 'badge-success'), text: item.type })
          ]));
          tr.appendChild(td1);
          tr.appendChild(U.el('td', { text: item.v2, style: 'font-weight:700; color:var(--primary);' }));
          tr.appendChild(U.el('td', { text: item.v3, style: 'font-weight:700; color:var(--secondary);' }));
          tr.appendChild(U.el('td', { text: item.v4 + ' / ' + item.v5 }));
          const tdMean = U.el('td');
          tdMean.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tdMean.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:2px;', text: item.pronHi }));
          tdMean.appendChild(U.el('div', { style: 'font-size:0.76rem; color:var(--text-muted); margin-top:1px;', text: item.roman }));
          tr.appendChild(tdMean);
          const tdEx = U.el('td');
          tdEx.appendChild(U.bilingualPair({ en: item.exampleEn, hi: item.exampleHi }, { noExpand: true }));
          const vDet = U.el('details', { class: 'accordion-item', style: 'margin:5px 0;' });
          const vExList = buildMultiExamples(item, 'verbs');
          vDet.appendChild(U.el('summary', { style: 'padding:4px 8px; font-size:0.73rem;', text: 'See All Verb Tense Examples (' + vExList.length + ' EN + हिंदी)' }));
          vDet.appendChild(U.el('div', { class: 'accordion-body', style: 'padding:6px 8px;' }, [
            renderMultiExamplesScrollList(vExList, 'vocab-examples-scroll')
          ]));
          tdEx.appendChild(vDet);
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.v1 + ', ' + item.v2 + ', ' + item.v3 + '. ' + item.exampleEn, item.meaningHi + '. ' + item.exampleHi));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdEx.appendChild(actRow);
          tr.appendChild(tdEx);
          playlistItems.push({ enText: item.v1 + ', ' + item.v2 + ', ' + item.v3, hiText: item.meaningHi, rowEl: tr });
        } else if (activeTab === 'words') {
          const tdW = U.el('td');
          tdW.appendChild(U.el('strong', { text: item.word }));
          tdW.appendChild(U.el('span', { class: 'badge', style: 'margin-left:6px;', text: item.pos }));
          if (Array.isArray(item.flags) && item.flags.length) {
            const fRow = U.el('div', { class: 'word-flags-row' });
            item.flags.slice(0, 4).forEach((fl) => fRow.appendChild(U.el('span', { class: 'word-flag-chip', 'data-flag': fl, text: fl })));
            tdW.appendChild(fRow);
          }
          const cleanEn = item.word.replace(/\s*\(.*?\)/g, '').trim();
          const exEn = item.exampleEn || ('We use "' + cleanEn.toLowerCase() + '" as a ' + item.pos.toLowerCase() + ' in ' + item.category + '.');
          const exHi = item.exampleHi || ('दैनिक प्रयोग में "' + item.meaningHi + '" (' + item.roman + ') शब्द का उपयोग सीखें।');
          const usageTxt = item.usageEn || (item.category + ' • Part of Speech: ' + item.pos);
          const det = U.el('details', { class: 'accordion-item', style: 'margin-top:6px;' });
          const wExList = buildMultiExamples(item, 'words');
          det.appendChild(U.el('summary', {
            style: 'padding:4px 8px; font-size:0.74rem;',
            text: item.silentRuleEn
              ? 'Click to see Rule & Multiple Examples (' + wExList.length + ' EN + हिंदी)'
              : 'Click to see Multiple Examples (' + wExList.length + ' EN + हिंदी) & Usage'
          }));
          const detBody = U.el('div', { class: 'accordion-body', style: 'padding:6px 8px; font-size:0.8rem;' });
          if (item.silentRuleEn) {
            detBody.appendChild(U.semanticPanel('rule', 'Silent Letter Rule / नियम', '', 'spark',
              U.bilingualPair({ en: item.silentRuleEn, hi: item.silentRuleHi || '' }, { noExpand: true })));
            if (item.silentReasonEn) {
              detBody.appendChild(U.semanticPanel('tip', 'Reason / कारण', '', 'info',
                U.bilingualPair({ en: item.silentReasonEn, hi: item.silentReasonHi || '' }, { noExpand: true })));
            }
          } else {
            detBody.appendChild(U.el('div', { style: 'font-weight:700; color:var(--primary); margin-bottom:4px;', text: 'Usage: ' + usageTxt }));
          }
          detBody.appendChild(renderMultiExamplesScrollList(wExList, 'vocab-examples-scroll'));
          det.appendChild(detBody);
          tdW.appendChild(det);
          tr.appendChild(tdW);
          tr.appendChild(U.el('td', { lang: 'hi', text: item.pronHi }));
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tr.appendChild(U.el('td', { text: item.roman }));
          tr.appendChild(U.el('td', { text: item.category }));
          const tdAud = U.el('td');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.word + '. ' + exEn, item.meaningHi + '. ' + exHi));
          actRow.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            title: 'Word Association Web',
            text: '🌐 Web',
            onClick: () => U.openWordWebModal && U.openWordWebModal(item.word)
          }));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.word, hiText: item.meaningHi, rowEl: tr });
        } else if (activeTab === 'phrases') {
          const pMeaning = item.meaningHi || item.hi || '';
          const tdP = U.el('td');
          tdP.appendChild(U.el('strong', { text: item.en }));
          tdP.appendChild(U.el('div', { style: 'font-size:0.75rem; color:var(--text-muted); margin-top:2px;', text: item.category }));
          tr.appendChild(tdP);
          tr.appendChild(U.el('td', { lang: 'hi', text: item.pronHi }));
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: pMeaning }));
          tr.appendChild(U.el('td', { text: item.roman }));
          const tdAud = U.el('td');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.en, pMeaning));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.en, hiText: pMeaning, rowEl: tr });
        } else if (activeTab === 'idioms') {
          const tdI = U.el('td');
          tdI.appendChild(U.el('strong', { text: item.en }));
          tdI.appendChild(U.bilingualPair({ en: item.exampleEn, hi: item.exampleHi }, { noExpand: true }));
          tr.appendChild(tdI);
          tr.appendChild(U.el('td', { lang: 'hi', text: item.pronHi }));
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tr.appendChild(U.el('td', { text: item.roman }));
          const tdAud = U.el('td');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.en + '. ' + item.exampleEn, item.meaningHi));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.en, hiText: item.meaningHi, rowEl: tr });
        } else if (activeTab === 'antonyms') {
          const tdA1 = U.el('td');
          tdA1.appendChild(U.el('strong', { text: item.word, style: 'color:var(--primary);' }));
          tr.appendChild(tdA1);
          const tdM1 = U.el('td');
          tdM1.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tdM1.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary);', text: item.pronHi }));
          tr.appendChild(tdM1);
          const tdA2 = U.el('td');
          tdA2.appendChild(U.el('strong', { text: item.antWord, style: 'color:var(--tertiary);' }));
          tdA2.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.76rem; color:var(--text-secondary);', text: item.antPronHi }));
          tr.appendChild(tdA2);
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: item.antMeaningHi }));
          tr.appendChild(U.el('td', { text: item.category }));
          const tdAud = U.el('td');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.word + ', opposite ' + item.antWord, item.meaningHi + ' का विलोम ' + item.antMeaningHi));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.word + ' opposite ' + item.antWord, hiText: item.meaningHi, rowEl: tr });
        } else if (activeTab === 'oneword') {
          const tdOw = U.el('td');
          tdOw.appendChild(U.el('strong', { text: item.word, style: 'color:var(--primary); font-size:1.02rem;' }));
          tdOw.appendChild(buildOneWordDetailBox(item));
          tr.appendChild(tdOw);
          tr.appendChild(U.el('td', { text: item.phrase }));
          tr.appendChild(U.el('td', { lang: 'hi', text: item.pronHi }));
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tr.appendChild(U.el('td', { text: item.cat }));
          const tdAud = U.el('td');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(item.word + '. ' + item.phrase, item.meaningHi));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.word + '. ' + item.phrase, hiText: item.meaningHi, rowEl: tr });
        } else {
          const tdS = U.el('td');
          tdS.appendChild(U.el('strong', { text: item.word }));
          tr.appendChild(tdS);
          tr.appendChild(U.el('td', { lang: 'hi', text: item.pronHi }));
          tr.appendChild(U.el('td', { lang: 'hi', style: 'font-weight:700;', text: item.meaningHi }));
          tr.appendChild(U.el('td', { text: item.roman }));
          tr.appendChild(U.el('td', { text: (item.synonyms || []).join(', '), style: 'color:var(--secondary); font-weight:600;' }));
          tr.appendChild(U.el('td', { text: (item.antonyms || []).join(', '), style: 'color:var(--tertiary); font-weight:600;' }));
          const tdAud = U.el('td');
          const synEn = item.word + '. Synonyms: ' + (item.synonyms || []).join(', ') + '. Antonyms: ' + (item.antonyms || []).join(', ');
          const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
          actRow.appendChild(U.createBilingualAudioCell(synEn, item.meaningHi));
          actRow.appendChild(U.createBookmarkBtn(buildBookmarkForItem(item)));
          tdAud.appendChild(actRow);
          tr.appendChild(tdAud);
          playlistItems.push({ enText: item.word, hiText: item.meaningHi, rowEl: tr });
        }

        frag.appendChild(tr);
      });

      tbody.appendChild(frag);
      table.appendChild(tbody);
      wrap.appendChild(table);
      listArea.appendChild(wrap);
      }

      // Pagination Bar + Direct Page-Jump
      if (totalPages > 1) {
        const pager = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:12px;' });
        pager.appendChild(U.el('span', { style: 'font-size:0.85rem; font-weight:700;', text: 'Page ' + currentPage + ' of ' + totalPages + ' (' + PAGE_SIZE + ' per page)' }));
        const btns = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' });
        btns.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          disabled: currentPage <= 1,
          text: '← Previous',
          onClick: () => { currentPage -= 1; stopPlaylist(); renderTable(); }
        }));
        btns.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-primary',
          disabled: currentPage >= totalPages,
          text: 'Next →',
          onClick: () => { currentPage += 1; stopPlaylist(); renderTable(); }
        }));
        btns.appendChild(U.createPageJumpControl(currentPage, totalPages, (targetPage) => {
          currentPage = targetPage;
          stopPlaylist();
          renderTable();
        }));
        pager.appendChild(btns);
        listArea.appendChild(pager);
      }
    }

    /* ----------------------------------------------------------------------
       Practice & Fast Self-Check Games inside #/vocab
       Modes: 1) MCQ Quiz, 2) True / False Blitz, 3) Jumble Word Game, 4) Verb V1-V2-V3 Drill
       ---------------------------------------------------------------------- */
    function renderPracticeGameArena() {
      listArea.innerHTML = '';

      let gameMode = 'mcq'; // 'mcq' | 'tf' | 'jumble' | 'verbdrill'
      let topicSource = 'ALL'; // 'ALL' | 'verbs' | 'words' | 'synonyms' | 'idioms' | 'phrases'
      let gameCat = 'ALL';
      let score = 0;
      let played = 0;
      let streak = 0;

      const topBar = U.el('div', { class: 'filter-bar' });
      const modeSel = U.el('select', { class: 'select-field', id: 'vault-game-mode' });
      [
        ['mcq', 'MCQ Challenge (अर्थ व क्रिया चुनें)'],
        ['tf', 'True / False Blitz (सही या गलत)'],
        ['jumble', 'Jumble Word Game (अक्षर जोड़कर शब्द बनाएँ)'],
        ['verbdrill', 'Verb V1 → V2 & V3 Drill (क्रिया रूप जाँच)'],
        ['oneword', 'One-Word Substitution Quiz (1,070+ वाक्यांश)'],
        ['antonym', 'Antonym / विलोम Duel (964+ जोड़े)']
      ].forEach(([v, lbl]) => modeSel.appendChild(U.el('option', { value: v, text: lbl })));

      const catSel = U.el('select', { class: 'select-field', id: 'vault-game-cat' });
      catSel.appendChild(U.el('option', { value: 'ALL', text: 'All Categories / सभी श्रेणियाँ' }));
      (vault.categories || []).forEach((c) => catSel.appendChild(U.el('option', { value: c, text: c })));

      const srcSel = U.el('select', { class: 'select-field', id: 'vault-game-src' });
      [
        ['ALL', 'Mixed (Verbs + Words + Synonyms + Idioms + Phrases)'],
        ['oxford', '📕 Oxford 3000™ Core (1,389+)'],
        ['newspaper', '📰 10-Yr Newspaper & Editorial (2016–2026)'],
        ['verbs', 'Verbs Only (क्रिया रूप)'],
        ['words', 'A–Z Words Only (शब्द-अर्थ)'],
        ['synonyms', 'Synonyms & Antonyms'],
        ['idioms', 'Idioms & Proverbs'],
        ['phrases', 'Daily Phrases']
      ].forEach(([v, lbl]) => srcSel.appendChild(U.el('option', { value: v, text: lbl })));

      topBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'vault-game-mode', text: 'Game Mode / खेल प्रकार' }), modeSel]));
      topBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'vault-game-src', text: 'Topic / विषय' }), srcSel]));
      topBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'vault-game-cat', text: 'Category Filter (Words/Phrases)' }), catSel]));

      const prevHs = (global.GrammarProgress && global.GrammarProgress.getHighScore) ? global.GrammarProgress.getHighScore('vocab-practice') : null;
      const statsBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px;' });
      const scoreWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; align-items:center;' });
      const scoreBadge = U.el('span', { class: 'badge badge-primary', id: 'vault-game-score', text: 'Score: 0 / 0 • Streak: 0' });
      const bestBadge = U.el('span', { class: 'highscore-badge', id: 'vault-game-best', text: '🏆 Best: ' + (prevHs ? prevHs.bestScore : 0) });
      scoreWrap.appendChild(scoreBadge);
      scoreWrap.appendChild(bestBadge);
      const nextBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-amber', text: 'New Question / नया प्रश्न →' });
      statsBar.appendChild(scoreWrap);
      statsBar.appendChild(nextBtn);

      const arena = U.el('div', { id: 'vault-game-arena' });

      listArea.appendChild(topBar);
      listArea.appendChild(statsBar);
      listArea.appendChild(arena);

      function updateScore(ok) {
        played += 1;
        if (ok) {
          score += 1;
          streak += 1;
          if (U.playSfx) U.playSfx('correct');
          if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
            const best = global.GrammarProgress.recordHighScore('vocab-practice', score, streak);
            bestBadge.textContent = '🏆 Best: ' + (best && best.bestScore ? best.bestScore : score);
          }
          if (global.GrammarProgress && global.GrammarProgress.recordDailyGoalProgress) {
            global.GrammarProgress.recordDailyGoalProgress('vocab', 1);
          }
        } else {
          streak = 0;
          if (U.playSfx) U.playSfx('wrong');
        }
        scoreBadge.textContent = 'Score: ' + score + ' / ' + played + ' • Streak: ' + streak;
      }

      function pickPool() {
        const filterCat = (arr) => gameCat === 'ALL' ? arr : arr.filter((x) => x.category === gameCat);
        const wPool = filterCat(vault.words);
        const pPool = filterCat(vault.phrases);
        if (topicSource === 'oxford') {
          const oxP = filterCat(vault.words.filter((w) => w.flags && w.flags.includes('Oxford 3000')));
          return { kind: 'words', list: oxP.length ? oxP : vault.words.filter((w) => w.flags && w.flags.includes('Oxford 3000')) };
        }
        if (topicSource === 'newspaper') {
          const nwP = filterCat(vault.words.filter((w) => w.flags && w.flags.includes('Newspaper & Editorial')));
          return { kind: 'words', list: nwP.length ? nwP : vault.words.filter((w) => w.flags && w.flags.includes('Newspaper & Editorial')) };
        }
        if (topicSource === 'verbs') return { kind: 'verbs', list: vault.verbs };
        if (topicSource === 'words') return { kind: 'words', list: wPool.length ? wPool : vault.words };
        if (topicSource === 'synonyms') return { kind: 'synonyms', list: vault.synonyms };
        if (topicSource === 'idioms') return { kind: 'idioms', list: vault.idioms };
        if (topicSource === 'phrases') return { kind: 'phrases', list: pPool.length ? pPool : vault.phrases };

        if (gameCat !== 'ALL' && wPool.length >= 4) return { kind: 'words', list: wPool };
        const buckets = ['verbs', 'words', 'synonyms', 'idioms', 'phrases'];
        const chosen = buckets[Math.floor(Math.random() * buckets.length)];
        return { kind: chosen, list: vault[chosen] };
      }

      function renderRound() {
        U.stopAllSpeech();
        arena.innerHTML = '';

        if (gameMode === 'oneword' && oneWordList.length >= 4) {
          const item = oneWordList[Math.floor(Math.random() * oneWordList.length)];
          const dist = U.shuffleArray(oneWordList.filter((o) => o.word !== item.word)).slice(0, 3);
          const opts = U.shuffleArray([item].concat(dist));
          const box = U.el('div', { class: 'panel panel-definition' });
          box.appendChild(U.bilingualHeading('h3', {
            en: 'One-Word Substitution: "' + item.phrase + '"',
            hi: 'अनेक शब्दों के लिए एक सटीक शब्द चुनें — "' + item.meaningHi + '"'
          }));
          const optList = U.el('div', { class: 'option-list' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;
          opts.forEach((o) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn', text: o.word + (o.pronHi ? ' (' + o.pronHi + ')' : '') });
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = o.word === item.word;
              btn.classList.add(ok ? 'is-correct' : 'is-wrong');
              updateScore(ok);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact One-Word! (' + item.word + ')' : 'Answer: ' + item.word, ok ? 'बिल्कुल सही!' : 'सही उत्तर: ' + item.word, ok ? 'check' : 'warning',
                [U.bilingualPair({ en: item.word + ': ' + item.phrase, hi: item.meaningHi }, { noExpand: true }), U.createBilingualAudioCell(item.word, item.meaningHi)]));
            });
            optList.appendChild(btn);
          });
          box.appendChild(optList);
          box.appendChild(fb);
          arena.appendChild(box);
          return;
        }

        if (gameMode === 'antonym' && vault.antonyms && vault.antonyms.length >= 4) {
          const item = vault.antonyms[Math.floor(Math.random() * vault.antonyms.length)];
          const dist = U.shuffleArray(vault.antonyms.filter((a) => a.antWord !== item.antWord)).slice(0, 3);
          const opts = U.shuffleArray([item].concat(dist));
          const box = U.el('div', { class: 'panel panel-tip' });
          box.appendChild(U.bilingualHeading('h3', {
            en: 'Pick the Antonym (Opposite) of "' + item.word + '" (' + item.meaningHi + '):',
            hi: '"' + item.word + '" (' + item.meaningHi + ') का सही विलोम शब्द चुनें:'
          }));
          box.appendChild(U.createBilingualAudioCell(item.word, item.meaningHi));
          const optList = U.el('div', { class: 'option-list' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;
          opts.forEach((o) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn', text: o.antWord + ' (' + o.antMeaningHi + ')' });
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = o.antWord === item.antWord;
              btn.classList.add(ok ? 'is-correct' : 'is-wrong');
              updateScore(ok);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Exact Antonym!' : 'Answer: ' + item.antWord, ok ? 'बिल्कुल सही!' : 'सही विलोम: ' + item.antWord + ' (' + item.antMeaningHi + ')', ok ? 'check' : 'warning',
                [U.bilingualPair({ en: item.word + ' ↔ ' + item.antWord + '. ' + (item.exampleEn || ''), hi: item.exampleHi || '' }, { noExpand: true })]));
            });
            optList.appendChild(btn);
          });
          box.appendChild(optList);
          box.appendChild(fb);
          arena.appendChild(box);
          return;
        }

        if (gameMode === 'verbdrill') {
          const item = vault.verbs[Math.floor(Math.random() * vault.verbs.length)];
          const distractors = U.shuffleArray(vault.verbs.filter((v) => v.v1 !== item.v1)).slice(0, 3);
          const correctLabel = item.v2 + '  |  ' + item.v3;
          const opts = U.shuffleArray([correctLabel].concat(distractors.map((d) => d.v2 + '  |  ' + d.v3)));

          const box = U.el('div', { class: 'panel panel-definition' });
          box.appendChild(U.bilingualHeading('h3', { en: 'Select V2 (Past) & V3 (Past Participle) for: "' + item.v1 + '"', hi: '"' + item.meaningHi + '" (' + item.roman + ') के रूप चुनें' }));
          box.appendChild(U.createBilingualAudioCell(item.v1, item.meaningHi));

          const optList = U.el('div', { class: 'option-list' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let answered = false;
          opts.forEach((o) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn', text: o });
            btn.addEventListener('click', () => {
              if (answered) return;
              answered = true;
              const ok = o === correctLabel;
              btn.classList.add(ok ? 'is-correct' : 'is-wrong');
              updateScore(ok);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Review Answer', ok ? 'बिल्कुल सही!' : 'सही उत्तर देखें', ok ? 'check' : 'warning', [
                U.bilingualPair({ en: item.v1 + ' → ' + item.v2 + ' → ' + item.v3 + ' (' + item.pronHi + ')', hi: item.meaningHi + ' — ' + item.exampleHi }, { noExpand: true })
              ]));
            });
            optList.appendChild(btn);
          });
          box.appendChild(optList);
          box.appendChild(fb);
          arena.appendChild(box);
          return;
        }

        if (gameMode === 'jumble') {
          const pool = (gameCat !== 'ALL' ? vault.words.filter((w) => w.category === gameCat) : vault.words)
            .filter((w) => /^[A-Za-z]{4,10}$/.test(w.word));
          const candidates = pool.length ? pool : vault.words.filter((w) => /^[A-Za-z]{4,10}$/.test(w.word));
          const item = candidates[Math.floor(Math.random() * candidates.length)];
          const targetUpper = item.word.toUpperCase();
          let letters = U.shuffleArray(targetUpper.split(''));
          if (letters.join('') === targetUpper) letters.reverse();

          const box = U.el('div', { class: 'panel panel-tip' });
          box.appendChild(U.bilingualHeading('h3', {
            en: 'Jumble Word Game: Unscramble the letters!',
            hi: 'अक्षर जोड़कर सही अंग्रेज़ी शब्द बनाएँ — अर्थ: "' + item.meaningHi + '" (' + item.roman + ')'
          }));
          box.appendChild(U.el('p', { style: 'font-size:0.88rem; color:var(--text-secondary);', text: 'Category: ' + item.category + ' • Pronunciation hint: ' + item.pronHi }));
          box.appendChild(U.createBilingualAudioCell(item.word, item.meaningHi));

          const scrambledView = U.el('div', { class: 'chip-tray', style: 'justify-content:center; font-size:1.15rem; font-weight:800; letter-spacing:4px;' });
          scrambledView.textContent = letters.join('  ');

          const answerInp = U.el('input', {
            type: 'text',
            class: 'input-field',
            id: 'jumble-answer-input',
            placeholder: 'Type or tap letters below...',
            style: 'margin-top:10px; text-transform:uppercase; font-weight:700;'
          });

          const chipTray = U.el('div', { class: 'chip-tray' });
          letters.forEach((ch) => {
            const c = U.el('button', { type: 'button', class: 'token-chip', text: ch });
            c.addEventListener('click', () => {
              if (c.classList.contains('is-used')) return;
              c.classList.add('is-used');
              c.disabled = true;
              answerInp.value += ch;
            });
            chipTray.appendChild(c);
          });

          const ctrlRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' });
          const checkBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: 'Check Word / जाँचें' });
          const clearBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Reset Letters' });
          const fb = U.el('div', { style: 'margin-top:8px;' });

          clearBtn.addEventListener('click', () => {
            answerInp.value = '';
            chipTray.querySelectorAll('.token-chip').forEach((b) => { b.classList.remove('is-used'); b.disabled = false; });
          });

          let checked = false;
          checkBtn.addEventListener('click', () => {
            if (checked) return;
            checked = true;
            const ok = answerInp.value.trim().toUpperCase() === targetUpper;
            updateScore(ok);
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Well Done!' : 'Correct Word: ' + targetUpper, ok ? 'शाबाश!' : 'सही शब्द: ' + targetUpper, ok ? 'check' : 'warning', [
              U.bilingualPair({ en: item.word + ' (' + item.pronHi + ')', hi: item.meaningHi + ' (' + item.roman + ')' }, { noExpand: true })
            ]));
          });

          ctrlRow.appendChild(checkBtn);
          ctrlRow.appendChild(clearBtn);
          box.appendChild(scrambledView);
          box.appendChild(chipTray);
          box.appendChild(answerInp);
          box.appendChild(ctrlRow);
          box.appendChild(fb);
          arena.appendChild(box);
          return;
        }

        const { kind, list } = pickPool();
        const item = list[Math.floor(Math.random() * list.length)];
        const promptEn = item.v1 ? (item.v1 + ' (' + item.v2 + ', ' + item.v3 + ')') : (item.word || item.en);
        const targetHi = item.meaningHi || item.hi || promptEn;

        if (gameMode === 'tf') {
          const isTrueRound = Math.random() >= 0.45;
          let shownMeaning = targetHi;
          let shownRoman = item.roman || '';
          if (!isTrueRound) {
            const other = list[Math.floor(Math.random() * list.length)];
            const otherHi = other && (other.meaningHi || other.hi);
            if (otherHi && otherHi !== targetHi) {
              shownMeaning = otherHi;
              shownRoman = other.roman || '';
            } else {
              shownMeaning = 'अज्ञात / गलत अर्थ';
              shownRoman = 'Galat arth';
            }
          }
          const actualBool = (shownMeaning === targetHi);
          const box = U.el('div', { class: 'panel panel-rule' });
          box.appendChild(U.bilingualHeading('h3', {
            en: 'True or False: Does "' + promptEn + '" mean "' + shownMeaning + '" (' + shownRoman + ')?',
            hi: 'सही या गलत: क्या "' + promptEn + '" का अर्थ "' + shownMeaning + '" है?'
          }));
          box.appendChild(U.createBilingualAudioCell(promptEn, targetHi));

          const row = U.el('div', { style: 'display:flex; gap:10px; margin-top:10px;' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let answered = false;
          [[true, 'True / सही ✓'], [false, 'False / गलत ✗']].forEach(([val, lbl]) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', style: 'width:auto; min-width:140px; text-align:center;', text: lbl });
            b.addEventListener('click', () => {
              if (answered) return;
              answered = true;
              const ok = val === actualBool;
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              updateScore(ok);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Incorrect', ok ? 'सही उत्तर!' : 'ध्यान दें', ok ? 'check' : 'warning', [
                U.bilingualPair({ en: promptEn + ' = ' + targetHi + ' (' + item.roman + ')', hi: 'उच्चारण: ' + item.pronHi }, { noExpand: true })
              ]));
            });
            row.appendChild(b);
          });
          box.appendChild(row);
          box.appendChild(fb);
          arena.appendChild(box);
          return;
        }

        // Default: MCQ Quiz
        const getHi = (x) => (x && (x.meaningHi || x.hi)) || '';
        const distractors = U.shuffleArray(list.filter((x) => getHi(x) && getHi(x) !== targetHi)).slice(0, 3);
        const options = U.shuffleArray([targetHi].concat(distractors.map(getHi)));
        const box = U.el('div', { class: 'panel panel-example' });
        box.appendChild(U.bilingualHeading('h3', {
          en: 'Choose the correct Hindi meaning of: "' + promptEn + '"',
          hi: '"' + promptEn + '" (' + (item.pronHi || '') + ') का सही हिंदी अर्थ चुनें (' + kind + ')'
        }));
        box.appendChild(U.createBilingualAudioCell(promptEn, targetHi));

        const optList = U.el('div', { class: 'option-list' });
        const fb = U.el('div', { style: 'margin-top:8px;' });
        let answered = false;
        options.forEach((optHi) => {
          const btn = U.el('button', { type: 'button', class: 'option-btn', lang: 'hi', text: optHi });
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const ok = optHi === targetHi;
            btn.classList.add(ok ? 'is-correct' : 'is-wrong');
            updateScore(ok);
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'mistake', ok ? 'Correct!' : 'Answer Check', ok ? 'शाबाश! बिल्कुल सही!' : 'सही उत्तर: ' + targetHi, ok ? 'check' : 'warning', [
              U.bilingualPair({ en: promptEn + ' — Romanized: ' + item.roman, hi: 'हिंदी अर्थ: ' + targetHi }, { noExpand: true })
            ]));
          });
          optList.appendChild(btn);
        });
        box.appendChild(optList);
        box.appendChild(fb);
        arena.appendChild(box);
      }

      modeSel.addEventListener('change', () => { gameMode = modeSel.value; renderRound(); });
      srcSel.addEventListener('change', () => { topicSource = srcSel.value; renderRound(); });
      catSel.addEventListener('change', () => { gameCat = catSel.value; renderRound(); });
      nextBtn.addEventListener('click', renderRound);
      renderRound();
    }

    /* ----------------------------------------------------------------------
       Grammar Vocabulary Master List (Parts 1–6) with Click-to-See & 0/12 Checklist
       ---------------------------------------------------------------------- */
    function renderMasterListSection() {
      listArea.innerHTML = '';
      let subCat = 'ALL';
      let subQ = '';
      let masterPage = 1;
      const MASTER_PAGE_SIZE = 36;

      const CHECKLIST_KEY = 'grammarsetu_master_checklist_v1';
      let checkedSet = new Set();
      try {
        const raw = window.localStorage.getItem(CHECKLIST_KEY);
        if (raw) checkedSet = new Set(JSON.parse(raw));
      } catch (e) {}
      function saveChecklist() {
        try { window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(Array.from(checkedSet))); } catch (e) {}
      }

      // Intro banner
      listArea.appendChild(U.semanticPanel('definition', 'Complete English Grammar Vocabulary Master List (Parts 1–6)', 'संपूर्ण अंग्रेज़ी व्याकरण शब्द-कोश (भाग 1–6)', 'book', [
        U.bilingualPair({
          en: 'Covers WH Family, How Family, Demonstratives, Pronouns, Helping Verbs, Modals, Articles, Determiners, Prepositions, Conjunctions, Adverbs, Question Tags, Time Words, 50 Topics, Word-Class Differences, and the 12-Step Checklist.',
          hi: 'प्रत्येक शब्द का हिंदी अर्थ, व्याकरण श्रेणी, उपयोग नियम, अंग्रेज़ी उदाहरण और हिंदी अनुवाद "Click to see" द्वारा देखें तथा EN+HI ऑडियो सुनें।'
        }, { noExpand: true })
      ]));

      // Filter & Search bar for Parts 1, 2 & 4
      const bar = U.el('div', { class: 'filter-bar' });
      const searchIn = U.el('input', {
        type: 'search',
        id: 'master-search-input',
        class: 'input-field',
        placeholder: 'Search grammar word (e.g. How long, Although, Myself, Since, Who)...'
      });
      const catSel = U.el('select', { id: 'master-cat-select', class: 'select-field' });
      catSel.appendChild(U.el('option', { value: 'ALL', text: 'All Grammar Categories (' + masterData.items.length + ')' }));
      masterData.categories.forEach((c) => catSel.appendChild(U.el('option', { value: c, text: c })));

      const stopBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-danger', id: 'master-stop-audio-btn' }, [
        U.iconSvg('stop', 13), U.el('span', { text: 'Stop Audio / रोकें' })
      ]);
      stopBtn.addEventListener('click', () => U.stopAllSpeech());

      bar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'master-search-input', text: 'Search Grammar Word' }), searchIn]));
      bar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'master-cat-select', text: 'Grammar Category' }), catSel]));
      bar.appendChild(stopBtn);
      listArea.appendChild(bar);

      const cardsWrap = U.el('div', { class: 'grid-2', id: 'master-cards-grid', style: 'margin-bottom:14px;' });
      listArea.appendChild(cardsWrap);
      const masterPager = U.el('div', { id: 'master-cards-pager', style: 'margin-bottom:24px;' });
      listArea.appendChild(masterPager);

      function renderMasterCards() {
        cardsWrap.innerHTML = '';
        masterPager.innerHTML = '';
        const q = subQ.trim().toLowerCase();
        const filtered = masterData.items.filter((it) => {
          if (subCat !== 'ALL' && it.category !== subCat) return false;
          if (!q) return true;
          return [it.word, it.category, it.meaningHi, it.pronHi, it.roman, it.usageEn]
            .some((f) => String(f || '').toLowerCase().includes(q));
        });

        if (!filtered.length) {
          cardsWrap.appendChild(U.semanticPanel('warning', 'No Grammar Words Match', 'कोई शब्द नहीं मिला', 'info',
            U.bilingualPair({ en: 'Try another category or clear search.', hi: 'कृपया दूसरी श्रेणी चुनें या खोज साफ़ करें।' }, { noExpand: true })));
          return;
        }

        const totalPages = Math.max(1, Math.ceil(filtered.length / MASTER_PAGE_SIZE));
        if (masterPage > totalPages) masterPage = totalPages;
        const startIdx = (masterPage - 1) * MASTER_PAGE_SIZE;
        const pageSlice = filtered.slice(startIdx, startIdx + MASTER_PAGE_SIZE);

        const frag = document.createDocumentFragment();
        pageSlice.forEach((it) => {
          const card = U.el('article', { class: 'card', style: 'padding:14px;' });
          card.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;' }, [
            U.el('strong', { style: 'font-size:1.08rem; color:var(--primary);', text: it.word }),
            U.el('span', { class: 'badge badge-primary', text: it.category })
          ]));
          card.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700; font-size:0.95rem;', text: it.meaningHi + '  (' + it.pronHi + ' • ' + it.roman + ')' }));
          card.appendChild(U.el('div', { style: 'font-size:0.82rem; color:var(--text-secondary); margin:4px 0 8px;', text: 'Use: ' + it.usageEn }));

          // Click to see English Example + Hindi Translation + Listen
          const det = U.el('details', { class: 'accordion-item' });
          det.appendChild(U.el('summary', { style: 'padding:6px 10px; font-size:0.8rem;', text: 'Click to see Example & Hindi / उदाहरण और हिंदी अनुवाद देखें' }));
          const body = U.el('div', { class: 'accordion-body', style: 'padding:8px 10px;' });
          body.appendChild(U.bilingualPair({ en: it.exampleEn, hi: it.exampleHi }, { noExpand: true }));
          det.appendChild(body);
          card.appendChild(det);

          card.appendChild(U.createBilingualAudioCell(it.word + '. ' + it.exampleEn, it.meaningHi + '. ' + it.exampleHi));
          frag.appendChild(card);
        });
        cardsWrap.appendChild(frag);

        if (totalPages > 1) {
          const bar = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; background:var(--bg-surface-alt); border:1px solid var(--border-subtle); border-radius:var(--radius-md);' });
          bar.appendChild(U.el('span', {
            style: 'font-weight:700; font-size:0.9rem;',
            text: 'Showing ' + (startIdx + 1) + '–' + (startIdx + pageSlice.length) + ' of ' + filtered.length + ' grammar words (Page ' + masterPage + ' / ' + totalPages + ')'
          }));
          const navBtns = U.el('div', { style: 'display:flex; gap:8px;' });
          navBtns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            disabled: masterPage <= 1,
            text: 'Prev / पिछला',
            onClick: () => { masterPage -= 1; renderMasterCards(); }
          }));
          navBtns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            disabled: masterPage >= totalPages,
            text: 'Next / अगला',
            onClick: () => { masterPage += 1; renderMasterCards(); }
          }));
          bar.appendChild(navBtns);
          masterPager.appendChild(bar);
        }
      }

      searchIn.addEventListener('input', U.debounce(() => { subQ = searchIn.value; masterPage = 1; renderMasterCards(); }, 150));
      catSel.addEventListener('change', () => { subCat = catSel.value; masterPage = 1; renderMasterCards(); });
      renderMasterCards();

      // Part 5: Important Differences Table
      const diffSection = U.el('section', { class: 'card', style: 'margin-bottom:20px;' });
      diffSection.appendChild(U.bilingualHeading('h2', {
        en: 'PART 5 – Important Differences (One Word, Multiple Grammar Categories)',
        hi: 'महत्वपूर्ण अंतर: एक शब्द, कई व्याकरण श्रेणियाँ'
      }));
      const diffWrap = U.el('div', { class: 'table-wrap' });
      const diffTable = U.el('table', { class: 'grammar-table vocab-table' });
      const dHead = U.el('thead');
      dHead.appendChild(U.el('tr', {}, [
        U.el('th', { text: 'Word' }),
        U.el('th', { text: 'Grammar Roles' }),
        U.el('th', { text: 'Hindi Summary' }),
        U.el('th', { text: 'Click to See Examples & Listen' })
      ]));
      diffTable.appendChild(dHead);
      const dBody = U.el('tbody');
      masterData.wordClassDifferences.forEach((d) => {
        const tr = U.el('tr');
        tr.appendChild(U.el('td', {}, [U.el('strong', { text: d.word + ' (' + d.pronHi + ')' })]));
        tr.appendChild(U.el('td', { text: d.roles, style: 'font-weight:600; color:var(--primary);' }));
        tr.appendChild(U.el('td', { lang: 'hi', text: d.hiSummary }));
        const tdEx = U.el('td');
        const det = U.el('details', { class: 'accordion-item' });
        det.appendChild(U.el('summary', { style: 'padding:5px 8px; font-size:0.78rem;', text: 'Click to see Role Examples / उदाहरण देखें' }));
        const ul = U.el('ul', { class: 'accordion-body', style: 'margin:0; padding:8px 22px;' });
        d.examples.forEach((ex) => ul.appendChild(U.el('li', { text: ex })));
        det.appendChild(ul);
        tdEx.appendChild(det);
        tdEx.appendChild(U.createBilingualAudioCell(d.word + '. ' + d.examples.join(' '), d.hiSummary));
        tr.appendChild(tdEx);
        dBody.appendChild(tr);
      });
      diffTable.appendChild(dBody);
      diffWrap.appendChild(diffTable);
      diffSection.appendChild(diffWrap);
      listArea.appendChild(diffSection);

      // Part 6: Interactive 0/12 English Learning Checklist with Reset Progress
      const chkSection = U.el('section', { class: 'card', id: 'master-checklist-card', style: 'margin-bottom:20px;' });
      const chkTop = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;' });
      chkTop.appendChild(U.bilingualHeading('h2', {
        en: 'PART 6 – Recommended Learning Order Checklist',
        hi: 'सीखने का अनुशंसित क्रम (चेकलिस्ट)'
      }));
      const chkCounter = U.el('span', { class: 'badge badge-primary', id: 'master-checklist-count', text: checkedSet.size + ' / 12 Completed' });
      const resetChkBtn = U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', id: 'master-checklist-reset', text: 'Reset Progress / रीसेट करें' });
      chkTop.appendChild(U.el('div', { style: 'display:flex; gap:8px; align-items:center;' }, [chkCounter, resetChkBtn]));
      chkSection.appendChild(chkTop);

      const progTrack = U.el('div', { class: 'progress-track', style: 'margin-bottom:14px;' });
      const progFill = U.el('div', { class: 'progress-fill', style: 'width:' + Math.round((checkedSet.size / 12) * 100) + '%' });
      progTrack.appendChild(progFill);
      chkSection.appendChild(progTrack);

      const chkGrid = U.el('div', { class: 'grid-3' });
      function syncChecklistHeader() {
        chkCounter.textContent = checkedSet.size + ' / 12 Completed';
        chkCounter.className = 'badge ' + (checkedSet.size === 12 ? 'badge-success' : 'badge-primary');
        progFill.style.width = Math.round((checkedSet.size / 12) * 100) + '%';
      }
      masterData.checklist12.forEach((step) => {
        const box = U.el('label', { class: 'subtopic-card', style: 'display:flex; flex-direction:column; gap:6px; cursor:pointer;' });
        const row = U.el('div', { style: 'display:flex; align-items:center; gap:8px;' });
        const cb = U.el('input', { type: 'checkbox' });
        cb.checked = checkedSet.has(step.id);
        cb.addEventListener('change', () => {
          if (cb.checked) checkedSet.add(step.id);
          else checkedSet.delete(step.id);
          saveChecklist();
          syncChecklistHeader();
        });
        row.appendChild(cb);
        row.appendChild(U.el('strong', { text: step.title + ' (' + step.hi + ')' }));
        box.appendChild(row);
        box.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: step.desc }));
        box.appendChild(U.el('a', { href: step.link, style: 'font-size:0.78rem; font-weight:700;', text: 'Open Lesson / पाठ खोलें →' }));
        chkGrid.appendChild(box);
      });
      resetChkBtn.addEventListener('click', () => {
        checkedSet.clear();
        saveChecklist();
        chkGrid.querySelectorAll('input[type="checkbox"]').forEach((c) => { c.checked = false; });
        syncChecklistHeader();
      });
      chkSection.appendChild(chkGrid);
      listArea.appendChild(chkSection);

      // Part 3: 50 Important Grammar Topics Linked to Chapters
      const topSection = U.el('section', { class: 'card' });
      topSection.appendChild(U.bilingualHeading('h2', {
        en: 'PART 3 – 50 Important Grammar Topics You Must Learn',
        hi: '50 महत्वपूर्ण व्याकरण विषय (सीधे पाठ से जुड़े)'
      }));
      const tGrid = U.el('div', { class: 'grid-3' });
      masterData.topics50.forEach((tp) => {
        const a = U.el('a', {
          href: '#/chapter/' + tp.chId,
          class: 'subtopic-card',
          style: 'text-decoration:none; color:inherit; display:flex; flex-direction:column; gap:4px;'
        }, [
          U.el('strong', { style: 'color:var(--primary);', text: tp.no + '. ' + tp.title }),
          U.el('span', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary);', text: tp.hi })
        ]);
        tGrid.appendChild(a);
      });
      topSection.appendChild(tGrid);
      listArea.appendChild(topSection);
    }

    function renderRootsSection() {
      listArea.innerHTML = '';
      const rc = (global.GrammarData && global.GrammarData.rootsAndCollocations) || { roots: [], affixes: [] };
      const top = U.el('div', { style: 'margin-bottom:14px;' });
      top.appendChild(U.bilingualHeading('h2', {
        en: 'Root Words, Prefixes & Suffixes Vault (' + rc.roots.length + ' Roots · ' + rc.affixes.length + ' Affixes)',
        hi: 'मूल शब्द, उपसर्ग (Prefixes) और प्रत्यय (Suffixes) — 1 मूल से 10+ शब्द सीखें'
      }));
      const ctrl = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center;' });
      const searchBox = U.el('input', { type: 'search', id: 'roots-search-input', class: 'input-field', placeholder: 'Search root, prefix, suffix, or word...', style: 'max-width:290px;' });
      let typeF = 'ALL';
      const fRow = U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap;' });
      [['ALL', 'All'], ['Root', 'Latin/Greek Roots'], ['Prefix', 'Prefixes (उपसर्ग)'], ['Suffix', 'Suffixes (प्रत्यय)']].forEach(([id, lbl]) => {
        const b = U.el('button', { type: 'button', class: 'az-pill' + (id === 'ALL' ? ' is-active' : ''), text: lbl });
        b.addEventListener('click', () => {
          typeF = id;
          fRow.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x === b));
          paintRoots();
        });
        fRow.appendChild(b);
      });
      ctrl.appendChild(searchBox);
      ctrl.appendChild(fRow);
      top.appendChild(ctrl);
      listArea.appendChild(top);

      const mount = U.el('div', { id: 'roots-cards-mount' });
      listArea.appendChild(mount);

      function paintRoots() {
        mount.innerHTML = '';
        const q2 = searchBox.value.trim().toLowerCase();
        const grid = U.el('div', { class: 'grid-2' });

        if (typeF === 'ALL' || typeF === 'Root') {
          rc.roots.forEach((r) => {
            const blob = (r.root + ' ' + r.origin + ' ' + r.meaningEn + ' ' + r.meaningHi + ' ' + r.examples.map((e) => e.word + ' ' + e.meaningHi).join(' ')).toLowerCase();
            if (q2 && !blob.includes(q2)) return;
            const c = U.el('article', { class: 'subtopic-card', style: 'margin:0;' });
            c.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;' }, [
              U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: 'Root: "' + r.root + '"' }),
              U.el('span', { class: 'badge badge-primary', text: r.origin + ' Origin' })
            ]));
            c.appendChild(U.bilingualPair({ en: 'Meaning: ' + r.meaningEn, hi: 'अर्थ: ' + r.meaningHi }, { noExpand: true }));
            const ul = U.el('ul', { style: 'margin:8px 0 6px; padding-left:18px; font-size:0.86rem;' });
            r.examples.forEach((ex) => {
              ul.appendChild(U.el('li', { text: ex.word + ' [' + ex.breakdown + '] → ' + ex.meaningHi }));
            });
            c.appendChild(ul);
            c.appendChild(U.createBilingualAudioCell(r.examples.map((e) => e.word).join(', '), r.meaningHi));
            grid.appendChild(c);
          });
        }

        rc.affixes.forEach((af) => {
          if (typeF === 'Root') return;
          if (typeF !== 'ALL' && af.type !== typeF) return;
          const blob = (af.affix + ' ' + af.type + ' ' + af.meaningEn + ' ' + af.meaningHi + ' ' + af.examples.join(' ')).toLowerCase();
          if (q2 && !blob.includes(q2)) return;
          const c = U.el('article', { class: 'subtopic-card', style: 'margin:0; border-left:4px solid var(--secondary);' });
          c.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;' }, [
            U.el('strong', { style: 'font-size:1.05rem; color:var(--secondary);', text: af.affix }),
            U.el('span', { class: 'badge badge-success', text: af.type })
          ]));
          c.appendChild(U.bilingualPair({ en: af.meaningEn, hi: af.meaningHi }, { noExpand: true }));
          c.appendChild(U.el('div', { style: 'font-size:0.85rem; margin:6px 0;', text: 'Examples: ' + af.examples.join(' · ') }));
          c.appendChild(U.createBilingualAudioCell(af.examples.map((e) => e.split(' ')[0]).join(', '), af.meaningHi));
          grid.appendChild(c);
        });

        mount.appendChild(grid);
      }

      searchBox.addEventListener('input', U.debounce(paintRoots, 150));
      paintRoots();
    }

    function renderCollocationsSection() {
      listArea.innerHTML = '';
      const rc = (global.GrammarData && global.GrammarData.rootsAndCollocations) || { collocations: [], phrasalMatrix: [] };
      const top = U.el('div', { style: 'margin-bottom:14px;' });
      top.appendChild(U.bilingualHeading('h2', {
        en: 'Collocations (Make / Do / Take / Get) & Phrasal Verbs Matrix',
        hi: 'सही शब्द-संयोजन (Collocations) और Phrasal Verbs मैट्रिक्स'
      }));
      let headF = 'ALL';
      const heads = ['ALL', 'Make', 'Do', 'Take', 'Get', 'Have', 'Pay', 'Keep', 'Break', 'Give', 'Catch'];
      const fRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;' });
      const mount = U.el('div', { id: 'collocations-cards-mount', style: 'margin-top:12px;' });

      function paintCollocs() {
        mount.innerHTML = '';
        const list = rc.collocations.filter((x) => headF === 'ALL' || x.head === headF);
        const grid = U.el('div', { class: 'grid-2' });
        list.forEach((it) => {
          const c = U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
              U.el('strong', { style: 'font-size:1.02rem; color:var(--primary);', text: it.phrase }),
              U.el('span', { class: 'badge badge-primary', text: it.head })
            ]),
            U.el('div', { lang: 'hi', style: 'font-weight:700; margin-top:4px;', text: it.hi }),
            U.el('div', { style: 'font-size:0.84rem; margin-top:4px;', text: '✓ ' + it.exEn }),
            U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary);', text: it.exHi }),
            U.el('div', { style: 'font-size:0.78rem; color:var(--error-text); margin-top:4px;', text: 'Avoid / ग़लत प्रयोग: ' + it.mistake }),
            U.el('div', { style: 'margin-top:6px;' }, [U.createBilingualAudioCell(it.exEn, it.exHi)])
          ]);
          grid.appendChild(c);
        });
        mount.appendChild(grid);

        // Phrasal Verb Matrix
        const pHead = U.bilingualHeading('h3', { en: 'Phrasal Verbs Matrix (Root Verb + Preposition)', hi: 'Phrasal Verbs मैट्रिक्स (एक क्रिया, अलग-अलग Preposition)' });
        pHead.style.marginTop = '20px';
        mount.appendChild(pHead);
        const pGrid = U.el('div', { class: 'grid-2', style: 'margin-top:10px;' });
        (rc.phrasalMatrix || []).forEach((grp) => {
          const card = U.el('article', { class: 'card', style: 'margin:0;' });
          card.appendChild(U.el('strong', { style: 'font-size:1rem; color:var(--primary);', text: grp.baseVerb }));
          const ul = U.el('ul', { style: 'margin:8px 0 0; padding-left:18px; font-size:0.86rem;' });
          grp.items.forEach((p) => {
            ul.appendChild(U.el('li', { style: 'margin-bottom:5px;' }, [
              U.el('strong', { text: p.phrasal }),
              U.el('span', { lang: 'hi', text: ' (' + p.hi + ') — ' }),
              U.el('span', { style: 'color:var(--text-secondary);', text: p.exEn })
            ]));
          });
          card.appendChild(ul);
          pGrid.appendChild(card);
        });
        mount.appendChild(pGrid);
      }

      heads.forEach((h) => {
        const b = U.el('button', { type: 'button', class: 'az-pill' + (h === 'ALL' ? ' is-active' : ''), text: h });
        b.addEventListener('click', () => {
          headF = h;
          fRow.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x === b));
          paintCollocs();
        });
        fRow.appendChild(b);
      });
      top.appendChild(fRow);
      listArea.appendChild(top);
      listArea.appendChild(mount);
      paintCollocs();
    }

    /* ----------------------------------------------------------------------
       Tinder-Style Card Swipe Mode (#/vocab?tab=swipe)
       Supports Drag/Touch Swipe (Left/Right/Up), Flip, Audio, Undo & Filters
       ---------------------------------------------------------------------- */
    function renderTinderSwipeSection() {
      listArea.innerHTML = '';

      const ENG_CATS = new Set([
        'Civil Engineering', 'Mechanical Engineering', 'Electrical & Power Engineering',
        'Electronics & Embedded', 'Computer Science & AI', 'Robotics & Automation',
        'Chemical & Aerospace Engineering', 'Electrical & Electronics', 'Programming & Software',
        'Engineering & Tech'
      ]);

      const state = {
        deckSource: 'all-words',
        catFilter: 'ALL',
        letterFilter: 'ALL',
        batchSize: 50,
        frontMode: 'en-first', // 'en-first' | 'hi-first'
        autoSpeak: false,
        shuffle: true,
        showExampleFront: false,
        settingsOpen: false,
        flipped: false,
        busy: false,
        lastTouchEndMs: 0,
        lastFlipMs: 0,
        deck: [],
        idx: 0,
        knownCount: 0,
        reviewCount: 0,
        streak: 0,
        bestStreak: 0,
        starredCount: 0,
        reviewQueue: [],
        history: [] // undo stack
      };

      const shell = U.el('div', { class: 'tinder-swipe-shell', id: 'tinder-swipe-root' });

      const topRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;' });
      topRow.appendChild(U.bilingualHeading('h2', {
        en: 'Tinder-Style Vocabulary & Verb Card Swipe',
        hi: 'स्वाइप कार्ड मोड (दाएँ स्वाइप = याद है ✓ · बाएँ स्वाइप = फिर दोहराएँ ↻ · टैप = पलटें)'
      }));
      const settingsToggleBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        id: 'swipe-settings-toggle',
        text: '⚙️ Swipe Settings & Filters ▾'
      });
      topRow.appendChild(settingsToggleBtn);
      shell.appendChild(topRow);

      // Collapsible Settings & Options Drawer
      const settingsBox = U.el('div', { class: 'tinder-settings-drawer', id: 'swipe-settings-panel', hidden: true });
      settingsToggleBtn.addEventListener('click', () => {
        state.settingsOpen = !state.settingsOpen;
        settingsBox.hidden = !state.settingsOpen;
        settingsToggleBtn.textContent = state.settingsOpen ? '⚙️ Hide Settings ▴' : '⚙️ Swipe Settings & Filters ▾';
      });

      const sGrid = U.el('div', { class: 'tinder-settings-grid' });

      // 1) Deck Source Selector
      const srcGrp = U.el('div', { class: 'filter-group' });
      srcGrp.appendChild(U.el('label', { for: 'swipe-deck-source', text: 'Card Deck Source / स्रोत' }));
      const srcSel = U.el('select', { id: 'swipe-deck-source', class: 'select-field' });
      [
        ['all-words', 'All A–Z Word Meanings (' + vault.words.length + ')'],
        ['tenses', 'All 12 Tenses & Flagged Sentences (' + (tensesBank.sentences ? tensesBank.sentences.length : 0) + ')'],
        ['verbs', 'Verbs Forms V1 · V2 · V3 (' + vault.verbs.length + ')'],
        ['phrases', 'Daily Spoken Phrases (' + vault.phrases.length + ')'],
        ['idioms', 'Idioms & Proverbs (' + vault.idioms.length + ')'],
        ['silent', 'Silent Letters & Words'],
        ['confusing', 'Confusing Words & Homophones (' + (studioBank.confusingPairs ? studioBank.confusingPairs.length : 0) + ')'],
        ['grammar', 'Grammar Words (WH, Modals, Prepositions: ' + (masterBank.items ? masterBank.items.length : 0) + ')'],
        ['gk', 'General Knowledge Q&A (' + (gkBank.questions ? gkBank.questions.length : 0) + ')'],
        ['ncert', 'NCERT Class 1–12 All Subjects (' + (ncertVault.entries ? ncertVault.entries.length : 0) + ')'],
        ['ncert-ff', 'NCERT Full Forms & Acronyms (' + (ncertVault.fullForms ? ncertVault.fullForms.length : 0) + ')'],
        ['oxford', 'Oxford 3000™ & Reference Dictionary'],
        ['newspaper', 'Indian / US / UK Newspaper & Editorial (2016–2026)'],
        ['oneword', 'One-Word Substitutions (' + oneWordList.length + ')'],
        ['antonyms', 'Antonyms / विलोम (' + (vault.antonyms ? vault.antonyms.length : 0) + ')'],
        ['synonyms', 'Synonyms & Antonyms (' + vault.synonyms.length + ')'],
        ['engineering', 'All Engineering & Robotics (Civil, Mech, CS, AI...)'],
        ['corporate', 'IT & Corporate Sector'],
        ['agriculture', 'Agriculture & Farming'],
        ['bookmarks', 'My Starred Bookmarks (★)']
      ].forEach(([val, lbl]) => {
        srcSel.appendChild(U.el('option', { value: val, text: lbl }));
      });
      srcGrp.appendChild(srcSel);
      sGrid.appendChild(srcGrp);

      // 2) Category Filter
      const catGrp = U.el('div', { class: 'filter-group' });
      catGrp.appendChild(U.el('label', { for: 'swipe-cat-filter', text: 'Topic / Category Filter' }));
      const catSel = U.el('select', { id: 'swipe-cat-filter', class: 'select-field' });
      catGrp.appendChild(catSel);
      sGrid.appendChild(catGrp);

      // 3) Letter Filter
      const ltrGrp = U.el('div', { class: 'filter-group' });
      ltrGrp.appendChild(U.el('label', { for: 'swipe-letter-filter', text: 'Starting Letter (A–Z)' }));
      const ltrSel = U.el('select', { id: 'swipe-letter-filter', class: 'select-field' });
      ltrSel.appendChild(U.el('option', { value: 'ALL', text: 'All Letters (A–Z)' }));
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch) => {
        ltrSel.appendChild(U.el('option', { value: ch, text: ch }));
      });
      ltrGrp.appendChild(ltrSel);
      sGrid.appendChild(ltrGrp);

      // 4) Front Mode & Batch Size
      const frontGrp = U.el('div', { class: 'filter-group' });
      frontGrp.appendChild(U.el('label', { for: 'swipe-front-mode', text: 'Card Front Face' }));
      const frontSel = U.el('select', { id: 'swipe-front-mode', class: 'select-field' });
      [
        ['en-first', 'English Word / Prompt First'],
        ['hi-first', 'Hindi Meaning First (Recall English)']
      ].forEach(([v, l]) => frontSel.appendChild(U.el('option', { value: v, text: l })));
      frontGrp.appendChild(frontSel);
      sGrid.appendChild(frontGrp);

      const batchGrp = U.el('div', { class: 'filter-group' });
      batchGrp.appendChild(U.el('label', { for: 'swipe-batch-size', text: 'Session Deck Size' }));
      const batchSel = U.el('select', { id: 'swipe-batch-size', class: 'select-field' });
      [
        ['25', '25 Cards (Quick Sprint)'],
        ['50', '50 Cards (Standard)'],
        ['100', '100 Cards (Deep Focus)'],
        ['200', '200 Cards (Marathon)']
      ].forEach(([v, l]) => {
        const o = U.el('option', { value: v, text: l });
        if (v === '50') o.selected = true;
        batchSel.appendChild(o);
      });
      batchGrp.appendChild(batchSel);
      sGrid.appendChild(batchGrp);

      settingsBox.appendChild(sGrid);

      // Toggles row
      const tRow = U.el('div', { class: 'tinder-toggles-row' });
      function makeToggle(id, label, checkedVal, onChange) {
        const lbl = U.el('label', { class: 'tinder-toggle-chip', for: id });
        const cb = U.el('input', { type: 'checkbox', id });
        cb.checked = !!checkedVal;
        cb.addEventListener('change', () => onChange(cb.checked));
        lbl.appendChild(cb);
        lbl.appendChild(U.el('span', { text: label }));
        return lbl;
      }
      tRow.appendChild(makeToggle('swipe-opt-autospeak', '🔊 Auto-Speak Each Card', state.autoSpeak, (v) => { state.autoSpeak = v; }));
      tRow.appendChild(makeToggle('swipe-opt-shuffle', '🔀 Shuffle Cards', state.shuffle, (v) => { state.shuffle = v; rebuildDeck(true); }));
      tRow.appendChild(makeToggle('swipe-opt-exfront', '💡 Show Example on Front', state.showExampleFront, (v) => { state.showExampleFront = v; renderStage(); }));
      settingsBox.appendChild(tRow);
      shell.appendChild(settingsBox);

      // Quick Deck Pills row (always 1-click visible)
      const quickDeckRow = U.el('div', { class: 'az-pill-scroll', style: 'margin-top:-4px;' });
      [
        ['all-words', '📖 All Vocab'],
        ['tenses', '⏰ 12 Tenses'],
        ['verbs', '⚡ Verbs V1–V3'],
        ['phrases', '💬 Phrases (31k+)'],
        ['idioms', '💎 Idioms'],
        ['silent', '🔇 Silent Letters'],
        ['confusing', '🎭 Confusing Pairs'],
        ['grammar', '📘 Grammar Words'],
        ['gk', '🌍 GK (21k+)'],
        ['ncert', '🎓 NCERT 1–12'],
        ['ncert-ff', '🔤 NCERT Full Forms'],
        ['oxford', '📕 Oxford 3000'],
        ['newspaper', '📰 News & Editorial'],
        ['oneword', '🎯 One-Word (1k+)'],
        ['antonyms', '⚖️ Antonyms'],
        ['engineering', '⚙️ Engineering & Robotics'],
        ['corporate', '💼 IT & Corporate'],
        ['agriculture', '🌾 Agriculture'],
        ['bookmarks', '⭐ Saved']
      ].forEach(([k, lbl]) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (state.deckSource === k ? ' is-active' : ''),
          'data-sdeck': k,
          text: lbl
        });
        b.addEventListener('click', () => {
          state.deckSource = k;
          state.catFilter = 'ALL';
          srcSel.value = k;
          quickDeckRow.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.sdeck === k));
          populateCategorySelect();
          rebuildDeck(true);
        });
        quickDeckRow.appendChild(b);
      });
      shell.appendChild(quickDeckRow);

      // HUD Bar & Progress Track
      const hud = U.el('div', { class: 'tinder-hud-bar', id: 'swipe-hud-bar' });
      const statsWrap = U.el('div', { class: 'tinder-stats-chips' });
      const pCounter = U.el('span', { class: 'badge badge-primary', id: 'swipe-counter', text: '0 / 0' });
      const knownBadge = U.el('span', { class: 'badge badge-success', id: 'swipe-known-count', text: '✅ Known: 0' });
      const revBadge = U.el('span', { class: 'badge badge-warn', id: 'swipe-review-count', text: '🔁 Review: 0' });
      const streakBadge = U.el('span', { class: 'badge', id: 'swipe-streak-count', text: '🔥 Streak: 0' });
      statsWrap.appendChild(pCounter);
      statsWrap.appendChild(knownBadge);
      statsWrap.appendChild(revBadge);
      statsWrap.appendChild(streakBadge);
      hud.appendChild(statsWrap);

      const dealBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        id: 'swipe-reshuffle-btn',
        text: '🔀 New Shuffle',
        onClick: () => rebuildDeck(true)
      });
      hud.appendChild(dealBtn);
      shell.appendChild(hud);

      const progTrack = U.el('div', { class: 'tinder-progress-track' });
      const progFill = U.el('div', { class: 'tinder-progress-fill', id: 'swipe-progress-fill' });
      progTrack.appendChild(progFill);
      shell.appendChild(progTrack);

      const stage = U.el('div', { class: 'tinder-stage', id: 'tinder-stage' });
      shell.appendChild(stage);

      const controlsRow = U.el('div', { class: 'tinder-controls-row no-print', id: 'swipe-controls-row' });
      shell.appendChild(controlsRow);

      shell.appendChild(U.el('p', {
        style: 'text-align:center; font-size:0.78rem; color:var(--text-muted); margin:0;',
        text: 'Tip: Drag card Left (Review) or Right (Know It), Drag Up (Bookmark ★), Tap card or press Space to Flip, ← / → keys supported.'
      }));

      listArea.appendChild(shell);

      function mapRawSourceItems() {
        let items = [];
        if (state.deckSource === 'verbs') {
          items = vault.verbs.map((v) => ({
            uid: 'vb-' + v.v1.toLowerCase(),
            badge: 'Verb (' + v.type + ')',
            frontEn: v.v1,
            subFront: 'Tap to reveal V2 · V3 & Hindi',
            pronHi: v.pronHi,
            meaningHi: v.meaningHi,
            roman: v.roman,
            backExtra: 'V2: ' + v.v2 + '  |  V3: ' + v.v3 + '  |  V4/V5: ' + v.v4 + ' / ' + v.v5,
            exampleEn: v.exampleEn,
            exampleHi: v.exampleHi,
            speakEn: v.v1 + ', ' + v.v2 + ', ' + v.v3 + '. ' + v.exampleEn,
            speakHi: v.meaningHi,
            cat: 'Verbs (' + v.type + ')',
            route: '#/vocab?tab=verbs&q=' + encodeURIComponent(v.v1),
            _src: v,
            _kind: 'verbs'
          }));
        } else if (state.deckSource === 'ncert' || state.deckSource === 'ncert-ff') {
          const nPool = (ncertVault.entries || []).filter((x) => state.deckSource === 'ncert' || x.entryType === 'Full Form');
          items = nPool.map((n) => ({
            uid: 'ncert-' + (n.word || '').toLowerCase().slice(0, 42),
            badge: n.ncertClass + ' • ' + n.ncertSubject,
            frontEn: n.word,
            subFront: n.ncertBook + ' · ' + n.ncertChapter,
            pronHi: n.pronHi,
            meaningHi: n.meaningHi,
            roman: n.roman,
            backExtra: n.entryType + ' · ' + n.ncertChapter,
            exampleEn: n.exampleEn,
            exampleHi: n.exampleHi,
            speakEn: n.word + '. ' + (n.exampleEn || ''),
            speakHi: n.meaningHi,
            cat: n.ncertClass + ' — ' + n.ncertSubject,
            route: '#/vocab?tab=ncert&q=' + encodeURIComponent(n.shortForm || n.word),
            _src: n,
            _kind: 'ncert'
          }));
        } else if (state.deckSource === 'oneword') {
          items = oneWordList.map((o) => ({
            uid: 'ows-' + (o.id || o.word.toLowerCase()),
            badge: 'One-Word • ' + o.cat,
            frontEn: o.word,
            subFront: o.phrase,
            pronHi: o.pronHi,
            meaningHi: o.meaningHi,
            roman: '',
            backExtra: 'Definition: ' + o.phrase,
            exampleEn: o.phrase,
            exampleHi: o.meaningHi,
            speakEn: o.word + '. ' + o.phrase,
            speakHi: o.meaningHi,
            cat: o.cat,
            route: '#/vocab?tab=oneword&q=' + encodeURIComponent(o.word),
            _src: o,
            _kind: 'oneword'
          }));
        } else if (state.deckSource === 'antonyms') {
          items = (vault.antonyms || []).map((a) => ({
            uid: 'ant-' + a.word.toLowerCase(),
            badge: 'Antonym • ' + a.category,
            frontEn: a.word + '  ↔  ?',
            subFront: 'Opposite / विलोम शब्द क्या है?',
            pronHi: a.pronHi,
            meaningHi: a.meaningHi + '  ↔  ' + a.antWord + ' (' + a.antMeaningHi + ')',
            roman: '',
            backExtra: 'Opposite: ' + a.antWord + ' (' + a.antPronHi + ')',
            exampleEn: a.exampleEn,
            exampleHi: a.exampleHi,
            speakEn: a.word + ', opposite ' + a.antWord,
            speakHi: a.meaningHi + ' का विलोम ' + a.antMeaningHi,
            cat: a.category,
            route: '#/vocab?tab=antonyms&q=' + encodeURIComponent(a.word),
            _src: a,
            _kind: 'antonyms'
          }));
        } else if (state.deckSource === 'tenses') {
          items = (tensesBank.sentences || []).map((t) => ({
            uid: 'tns-' + t.id,
            badge: t.tenseName + ' • ' + t.mood,
            frontEn: t.en,
            subFront: (t.signalFlag ? t.signalFlag + ' · ' : '') + t.tenseName + ' (' + t.tenseNameHi + ')',
            pronHi: t.pronHi,
            meaningHi: t.hi,
            roman: t.roman,
            backExtra: 'Rule: ' + (t.formula || '') + (t.markerHi ? '  |  पहचान: ' + t.markerHi : ''),
            exampleEn: t.category + ' · ' + (t.formula || ''),
            exampleHi: t.hi,
            speakEn: t.en,
            speakHi: t.hi,
            cat: t.tenseName,
            route: '#/tenses',
            _src: t,
            _kind: 'tenses'
          }));
        } else if (state.deckSource === 'phrases') {
          items = (vault.phrases || []).map((p, idx) => ({
            uid: 'phr-' + idx,
            badge: 'Daily Phrase • ' + p.category,
            frontEn: p.en,
            subFront: p.category,
            pronHi: p.pronHi,
            meaningHi: p.hi,
            roman: p.roman,
            backExtra: 'Spoken Topic: ' + p.category,
            exampleEn: p.en,
            exampleHi: p.hi,
            speakEn: p.en,
            speakHi: p.hi,
            cat: p.category,
            route: '#/vocab?tab=phrases&cat=' + encodeURIComponent(p.category),
            _src: p,
            _kind: 'phrases'
          }));
        } else if (state.deckSource === 'idioms') {
          items = (vault.idioms || []).map((idm) => ({
            uid: 'idm-' + idm.en.toLowerCase().slice(0, 36),
            badge: 'Idiom & Proverb',
            frontEn: idm.en,
            subFront: 'Idiom / मुहावरा या कहावत',
            pronHi: idm.pronHi,
            meaningHi: idm.meaningHi,
            roman: idm.roman || '',
            backExtra: idm.exampleEn ? ('Usage: ' + idm.exampleEn) : 'Idiomatic Expression',
            exampleEn: idm.exampleEn || idm.en,
            exampleHi: idm.exampleHi || idm.meaningHi,
            speakEn: idm.en + (idm.exampleEn ? '. ' + idm.exampleEn : ''),
            speakHi: idm.meaningHi,
            cat: 'Idioms & Proverbs',
            route: '#/vocab?tab=idioms&q=' + encodeURIComponent(idm.en),
            _src: idm,
            _kind: 'idioms'
          }));
        } else if (state.deckSource === 'silent') {
          items = vault.words
            .filter((w) => w.silentRuleEn || w.category === 'Silent Letters & Words')
            .map((w) => ({
              uid: 'sil-' + w.word.toLowerCase(),
              badge: 'Silent Letter • ' + (w.pos || 'Rule'),
              frontEn: w.word,
              subFront: w.silentRuleEn || 'Tap to reveal silent letter rule',
              pronHi: w.pronHi,
              meaningHi: w.meaningHi,
              roman: w.roman || '',
              backExtra: (w.silentRuleHi || w.silentRuleEn || '') + (w.silentReasonHi ? ' — ' + w.silentReasonHi : ''),
              exampleEn: w.exampleEn || '',
              exampleHi: w.exampleHi || '',
              speakEn: w.word + (w.exampleEn ? '. ' + w.exampleEn : ''),
              speakHi: w.meaningHi,
              cat: w.silentRuleEn || 'Silent Letters & Words',
              route: '#/vocab?tab=words&cat=' + encodeURIComponent('Silent Letters & Words'),
              _src: w,
              _kind: 'silent'
            }));
        } else if (state.deckSource === 'confusing') {
          items = (studioBank.confusingPairs || []).map((c) => ({
            uid: 'cnf-' + c.id,
            badge: (c.category || 'Confusing Pair') + ' Contrast',
            frontEn: c.wordA + '  vs  ' + c.wordB,
            subFront: 'Know the difference? Tap to compare',
            pronHi: '',
            meaningHi: c.wordA + ': ' + c.hintA + '  ||  ' + c.wordB + ': ' + c.hintB,
            roman: '',
            backExtra: c.hiNote || '',
            exampleEn: (c.exA || '') + ' / ' + (c.exB || ''),
            exampleHi: c.hiNote || '',
            speakEn: c.wordA + ' versus ' + c.wordB + '. ' + (c.exA || '') + '. ' + (c.exB || ''),
            speakHi: c.hiNote || '',
            cat: c.category || 'Homophone',
            route: '#/studio?tab=confusing',
            _src: c,
            _kind: 'confusing'
          }));
        } else if (state.deckSource === 'grammar') {
          items = (masterBank.items || []).map((g) => ({
            uid: 'gm-' + (g.id || g.word.toLowerCase()),
            badge: 'Grammar • ' + g.category,
            frontEn: g.word,
            subFront: g.usageEn || g.category,
            pronHi: g.pronHi,
            meaningHi: g.meaningHi,
            roman: g.roman || '',
            backExtra: 'Use: ' + (g.usageEn || g.category),
            exampleEn: g.exampleEn || '',
            exampleHi: g.exampleHi || '',
            speakEn: g.word + (g.exampleEn ? '. ' + g.exampleEn : ''),
            speakHi: g.meaningHi,
            cat: g.category,
            route: '#/vocab?tab=master&q=' + encodeURIComponent(g.word),
            _src: g,
            _kind: 'grammar'
          }));
        } else if (state.deckSource === 'gk') {
          items = (gkBank.questions || []).map((q) => {
            const ansText = (q.options && q.options[q.answer]) || '';
            return {
              uid: 'gk-' + q.id,
              badge: 'GK • ' + q.category,
              frontEn: q.question.en,
              subFront: q.question.hi || q.category,
              pronHi: '',
              meaningHi: '✅ Answer: ' + ansText,
              roman: '',
              backExtra: 'Options: ' + (q.options || []).join(' | '),
              exampleEn: (q.explanation && q.explanation.en) || ('Answer: ' + ansText),
              exampleHi: (q.explanation && q.explanation.hi) || '',
              speakEn: q.question.en + '. Answer: ' + ansText,
              speakHi: (q.question.hi || '') + '. सही उत्तर: ' + ansText,
              cat: q.category,
              route: '#/gk',
              _src: q,
              _kind: 'gk'
            };
          });
        } else if (state.deckSource === 'synonyms') {
          items = vault.synonyms.map((s) => ({
            uid: 'sy-' + s.word.toLowerCase(),
            badge: 'Synonyms & Antonyms',
            frontEn: s.word,
            subFront: 'Synonyms & Antonyms',
            pronHi: s.pronHi,
            meaningHi: s.meaningHi,
            roman: s.roman,
            backExtra: 'Syn: ' + (s.synonyms || []).join(', ') + ' | Ant: ' + (s.antonyms || []).join(', '),
            exampleEn: 'Synonyms: ' + (s.synonyms || []).join(', '),
            exampleHi: s.meaningHi,
            speakEn: s.word + '. Synonyms: ' + (s.synonyms || []).join(', '),
            speakHi: s.meaningHi,
            cat: 'Synonyms & Antonyms',
            route: '#/vocab?tab=synonyms&q=' + encodeURIComponent(s.word),
            _src: s,
            _kind: 'synonyms'
          }));
        } else if (state.deckSource === 'bookmarks') {
          const stNow = (global.GrammarStorage && typeof global.GrammarStorage.getState === 'function')
            ? global.GrammarStorage.getState() : null;
          const bms = (stNow && stNow.progress && Array.isArray(stNow.progress.bookmarks))
            ? stNow.progress.bookmarks : [];
          items = bms.map((b) => ({
            uid: b.id,
            badge: '★ Saved (' + (b.type || 'vocab') + ')',
            frontEn: b.titleEn,
            subFront: 'From your Saved Bookmarks',
            pronHi: '',
            meaningHi: b.titleHi || 'Open bookmark to inspect',
            roman: '',
            backExtra: b.route || '',
            exampleEn: b.titleEn,
            exampleHi: b.titleHi || '',
            speakEn: b.titleEn,
            speakHi: b.titleHi || '',
            cat: b.type || 'Bookmarks',
            route: b.route || '#/notes'
          }));
        } else {
          // 'all-words' | 'engineering' | 'corporate' | 'agriculture' | 'oxford' | 'newspaper'
          const wordPool = vault.words.filter((w) => {
            if (state.deckSource === 'engineering') return ENG_CATS.has(w.category);
            if (state.deckSource === 'corporate') return w.category === 'IT & Corporate Sector' || w.category === 'Business, Startups & Marketing';
            if (state.deckSource === 'agriculture') return w.category === 'Agriculture & Farming' || w.category === 'Agriculture & Rural Life';
            if (state.deckSource === 'oxford') return (w.flags && w.flags.includes('Oxford 3000')) || String(w.category || '').includes('Oxford');
            if (state.deckSource === 'newspaper') return (w.flags && w.flags.includes('Newspaper & Editorial'));
            return true;
          });
          items = wordPool.map((w) => ({
            uid: 'wd-' + w.word.toLowerCase(),
            badge: w.pos + ' • ' + w.category,
            frontEn: w.word,
            subFront: (w.flags && w.flags.length) ? w.flags.slice(0, 2).join(' · ') : w.category,
            pronHi: w.pronHi,
            meaningHi: w.meaningHi,
            roman: w.roman,
            backExtra: w.category + ' (' + w.pos + ')',
            exampleEn: w.exampleEn || '',
            exampleHi: w.exampleHi || '',
            speakEn: w.word + (w.exampleEn ? '. ' + w.exampleEn : ''),
            speakHi: w.meaningHi,
            cat: w.category,
            route: '#/vocab?tab=words&q=' + encodeURIComponent(w.word),
            _src: w,
            _kind: 'words'
          }));
        }
        return items;
      }

      function populateCategorySelect() {
        const raw = mapRawSourceItems();
        const cats = Array.from(new Set(raw.map((x) => x.cat).filter(Boolean))).sort();
        catSel.innerHTML = '';
        catSel.appendChild(U.el('option', { value: 'ALL', text: 'All Categories (' + cats.length + ')' }));
        cats.forEach((c) => {
          const o = U.el('option', { value: c, text: c });
          if (c === state.catFilter) o.selected = true;
          catSel.appendChild(o);
        });
      }

      function shuffleArr(arr, maxTake) {
        const copy = arr.slice();
        const limit = typeof maxTake === 'number' ? Math.min(copy.length, maxTake) : copy.length;
        // Partial Fisher-Yates from front: O(batchSize) instead of O(N) on 31k+ decks
        for (let i = 0; i < limit; i++) {
          const j = i + Math.floor(Math.random() * (copy.length - i));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return limit < copy.length ? copy.slice(0, limit) : copy;
      }

      function rebuildDeck(resetStats, customReviewPool) {
        const base = Array.isArray(customReviewPool)
          ? customReviewPool.slice()
          : mapRawSourceItems().filter((x) => {
            if (state.catFilter !== 'ALL' && x.cat !== state.catFilter) return false;
            if (state.letterFilter !== 'ALL' && !(x.frontEn || '').toUpperCase().startsWith(state.letterFilter)) return false;
            return true;
          });
        state.deck = state.shuffle ? shuffleArr(base, state.batchSize) : base.slice(0, state.batchSize);
        state.idx = 0;
        state.flipped = false;
        if (resetStats) {
          state.knownCount = 0;
          state.reviewCount = 0;
          state.streak = 0;
          state.starredCount = 0;
          state.reviewQueue = [];
          state.history = [];
        }
        renderStage();
      }

      function updateHud() {
        const total = state.deck.length;
        const done = Math.min(state.idx, total);
        pCounter.textContent = (total ? Math.min(done + 1, total) : 0) + ' / ' + total;
        knownBadge.textContent = '✅ Known: ' + state.knownCount;
        revBadge.textContent = '🔁 Review: ' + state.reviewCount;
        streakBadge.textContent = '🔥 Streak: ' + state.streak;
        progFill.style.width = (total ? Math.round((done / total) * 100) : 0) + '%';
      }

      function pickHeroEmblem(cardObj) {
        const b = String(cardObj.badge || cardObj.cat || '').toLowerCase();
        if (b.includes('verb')) return '⚡';
        if (b.includes('present') || b.includes('past') || b.includes('future') || b.includes('tense')) return '⏰';
        if (b.includes('gk •') || b.startsWith('gk')) return '🌍';
        if (b.includes('phrase')) return '💬';
        if (b.includes('idiom')) return '💎';
        if (b.includes('silent')) return '🔇';
        if (b.includes('contrast') || b.includes('confusing') || b.includes('homophone') || b.includes('minimal')) return '🎭';
        if (b.includes('grammar')) return '📘';
        if (b.includes('oxford')) return '📕';
        if (b.includes('editorial') || b.includes('hindu') || b.includes('geopolitics') || b.includes('climate') || b.includes('buzzword') || b.includes('tariffs') || b.includes('news')) return '📰';
        if (b.includes('ncert') && b.includes('math')) return '∑π';
        if (b.includes('ncert') && b.includes('phys')) return '⚛';
        if (b.includes('ncert') && b.includes('chem')) return '⚗️';
        if (b.includes('ncert') && b.includes('bio')) return '🧬';
        if (b.includes('ncert')) return '🎓';
        if (b.includes('one-word')) return '🎯';
        if (b.includes('antonym')) return '⚖️';
        if (b.includes('synonym')) return '🔗';
        if (b.includes('engineering') || b.includes('robot') || b.includes('computer')) return '</>';
        if (b.includes('corporate') || b.includes('it ')) return '💼';
        if (b.includes('agri')) return '🌾';
        return String(cardObj.frontEn || 'A').trim().slice(0, 2).toUpperCase();
      }

      function buildCardNode(cardObj, isUnder, cardIdx) {
        const d = U.getCardDecor ? U.getCardDecor(cardIdx) : { palIdx: 0, patIdx: 3, curveIdx: 0, c1: '#FF8A00', c2: '#FF2E00', accent: '#EA580C', patternCss: '' };
        const palIdx = d.palIdx;
        const patIdx = d.patIdx;
        const curveIdx = d.curveIdx;
        const cStart = d.c1;
        const cEnd = d.c2;
        const cAccent = d.accent;
        const patCss = d.patternCss;

        const card = U.el('div', {
          class: 'tinder-card ' + (isUnder ? 'is-under' : ('is-active' + (state.flipped ? ' is-flipped' : ''))),
          id: isUnder ? 'tinder-under-card' : 'tinder-active-card',
          'data-palette': String(palIdx),
          'data-pattern': String(patIdx),
          'data-curve': String(curveIdx),
          style: '--tc-g1:' + cStart + '; --tc-g2:' + cEnd + '; --tc-accent:' + cAccent + ';',
          tabindex: isUnder ? '-1' : '0'
        });
        if (!isUnder) {
          card.appendChild(U.el('div', { class: 'tinder-stamp is-right', text: 'KNOW IT ✓' }));
          card.appendChild(U.el('div', { class: 'tinder-stamp is-left', text: 'REVIEW ↻' }));
          card.appendChild(U.el('div', { class: 'tinder-stamp is-up', text: 'STARRED ★' }));
        }

        // Vivid Curved Gradient Hero Top (with unique color + geometric pattern!)
        const hero = U.el('div', {
          class: 'tinder-hero-banner is-curve-' + curveIdx,
          style: 'background-image:' + patCss + ', linear-gradient(135deg, ' + cStart + ' 0%, ' + cEnd + ' 100%);'
        });
        const top = U.el('div', { class: 'tinder-card-top' });
        top.appendChild(U.el('span', { class: 'tinder-hero-chip', text: cardObj.badge }));
        if (isUnder) {
          top.appendChild(U.el('span', { class: 'tinder-hero-flip-chip', text: 'Next' }));
        } else {
          const chipBtn = U.el('button', {
            type: 'button',
            class: 'tinder-hero-flip-chip',
            id: 'swipe-card-chip-flip',
            text: state.flipped ? '🔼 Back / पलटें' : 'Tap to Flip 🔄',
            onClick: (e) => {
              e.stopPropagation();
              toggleCardFlip();
            }
          });
          top.appendChild(chipBtn);
        }
        hero.appendChild(top);
        hero.appendChild(U.el('div', { class: 'tinder-hero-emblem', 'aria-hidden': 'true', text: pickHeroEmblem(cardObj) }));
        card.appendChild(hero);

        const body = U.el('div', { class: 'tinder-card-body' });
        const showHindiFront = (state.frontMode === 'hi-first');
        const frontText = showHindiFront ? (cardObj.meaningHi || cardObj.frontEn) : cardObj.frontEn;
        const sizeCls = frontText.length > 42 ? ' is-long-prompt' : (frontText.length > 22 ? ' is-medium-prompt' : '');
        if (!showHindiFront) {
          body.appendChild(U.el('div', { class: 'tinder-main-word' + sizeCls, text: cardObj.frontEn }));
          if (cardObj.subFront) body.appendChild(U.el('div', { style: 'font-size:0.84rem; color:var(--text-secondary); font-weight:600;', text: cardObj.subFront }));
        } else {
          body.appendChild(U.el('div', { class: 'tinder-main-word' + sizeCls, lang: 'hi', text: frontText }));
          if (cardObj.pronHi) body.appendChild(U.el('div', { class: 'tinder-pron', lang: 'hi', text: 'उच्चारण: ' + cardObj.pronHi }));
        }

        if (state.showExampleFront && cardObj.exampleEn && !state.flipped) {
          body.appendChild(U.el('div', { class: 'tinder-meaning-box', style: 'font-size:0.82rem;', text: cardObj.exampleEn }));
        }

        if (!isUnder && state.flipped) {
          const back = U.el('div', { class: 'tinder-back-reveal' });
          if (showHindiFront) {
            back.appendChild(U.el('div', { style: 'font-weight:800; font-size:1.12rem; color:var(--tc-accent);', text: cardObj.frontEn }));
          } else {
            back.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:800; font-size:1.05rem;', text: cardObj.meaningHi || '' }));
            if (cardObj.pronHi) back.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: 'उच्चारण: ' + cardObj.pronHi }));
          }
          if (cardObj.backExtra) back.appendChild(U.el('div', { style: 'font-size:0.84rem; font-weight:700; color:var(--secondary);', text: cardObj.backExtra }));
          if (cardObj.roman) back.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-muted);', text: 'Roman: ' + cardObj.roman }));
          const exItems = buildMultiExamples(cardObj._src || cardObj, cardObj._kind || 'words');
          if (exItems.length) {
            back.appendChild(U.el('div', {
              style: 'font-size:0.75rem; font-weight:800; color:var(--tc-accent); margin-top:4px;',
              text: '📖 Multiple Examples (' + exItems.length + ' — Scroll inside ↓ / अनेक उदाहरण हिंदी + EN):'
            }));
            back.appendChild(renderMultiExamplesScrollList(exItems, 'tinder-examples-scroll'));
          } else if (cardObj.exampleEn) {
            back.appendChild(U.bilingualPair({ en: cardObj.exampleEn, hi: cardObj.exampleHi || '' }, { noExpand: true }));
          }
          body.appendChild(back);
        }
        card.appendChild(body);

        const foot = U.el('div', { class: 'tinder-card-footer' });
        foot.appendChild(U.el('span', { class: 'tinder-foot-hint', text: '← Review' }));
        foot.appendChild(U.el('span', {
          class: 'tinder-foot-pill',
          style: 'background:linear-gradient(135deg, ' + cStart + ' 0%, ' + cEnd + ' 100%);',
          text: cardObj.cat ? String(cardObj.cat).slice(0, 22) : 'Vocabulary'
        }));
        foot.appendChild(U.el('span', { class: 'tinder-foot-hint', text: 'Know It →' }));
        card.appendChild(foot);
        return card;
      }

      function swipeDecision(dir, cardEl) {
        if (state.busy || state.idx >= state.deck.length) return;
        state.busy = true;
        const item = state.deck[state.idx];

        const finalize = () => {
          state.busy = false;
          state.history.push({
            idx: state.idx,
            dir,
            prevStreak: state.streak,
            hadReview: state.reviewQueue.includes(item)
          });
          if (dir === 'right') {
            state.knownCount += 1;
            state.streak += 1;
            if (state.streak > state.bestStreak) state.bestStreak = state.streak;
            if (global.GrammarProgress && typeof global.GrammarProgress.recordDailyActivity === 'function') {
              global.GrammarProgress.recordDailyActivity('vocab', 1);
            }
          } else if (dir === 'left') {
            state.reviewCount += 1;
            state.streak = 0;
            if (!state.reviewQueue.includes(item)) state.reviewQueue.push(item);
            enqueueSm2Card(item);
          } else if (dir === 'up') {
            state.starredCount += 1;
            if (global.GrammarProgress && typeof global.GrammarProgress.toggleBookmark === 'function') {
              global.GrammarProgress.toggleBookmark({
                id: item.uid,
                chapterId: 'vocab',
                titleEn: item.frontEn + (item.backExtra ? ' — ' + item.backExtra : ''),
                titleHi: item.meaningHi,
                type: 'vocab'
              });
            }
          }
          if (U.triggerHaptic) U.triggerHaptic('swipe');
          if (global.GrammarStorage && global.GrammarStorage.update) {
            global.GrammarStorage.update((st) => {
              if (!st.progress.swipeStats) st.progress.swipeStats = { total: 0, known: 0, review: 0 };
              st.progress.swipeStats.total += 1;
              if (dir === 'right') st.progress.swipeStats.known += 1;
              if (dir === 'left') st.progress.swipeStats.review = (st.progress.swipeStats.review || 0) + 1;
            });
          }
          state.idx += 1;
          state.flipped = false;
          renderStage();
        };

        if (cardEl) {
          cardEl.classList.add('is-animating');
          if (dir === 'right') cardEl.style.transform = 'translate3d(420px, -24px, 0) rotate(22deg)';
          else if (dir === 'left') cardEl.style.transform = 'translate3d(-420px, -24px, 0) rotate(-22deg)';
          else cardEl.style.transform = 'translate3d(0, -340px, 0) scale(0.92)';
          cardEl.style.opacity = '0';
          setTimeout(finalize, 190);
        } else {
          finalize();
        }
      }

      function undoLastSwipe() {
        const last = state.history.pop();
        if (!last) return;
        state.idx = last.idx;
        state.streak = last.prevStreak;
        state.flipped = false;
        if (last.dir === 'right') state.knownCount = Math.max(0, state.knownCount - 1);
        else if (last.dir === 'left') {
          state.reviewCount = Math.max(0, state.reviewCount - 1);
          if (!last.hadReview) state.reviewQueue.pop();
        } else if (last.dir === 'up') {
          state.starredCount = Math.max(0, state.starredCount - 1);
        }
        renderStage();
      }

      function toggleCardFlip() {
        const now = Date.now();
        if (state.busy || now - state.lastFlipMs < 180) return;
        state.lastFlipMs = now;
        state.flipped = !state.flipped;
        renderStage(true);
      }

      function attachDragHandlers(cardEl) {
        let startX = 0;
        let startY = 0;
        let curDx = 0;
        let curDy = 0;
        let dragging = false;
        let mode = 'none'; // 'touch' | 'mouse'
        let inScrollBox = false;
        let scrollDecided = false;
        const stampR = cardEl.querySelector('.tinder-stamp.is-right');
        const stampL = cardEl.querySelector('.tinder-stamp.is-left');
        const stampU = cardEl.querySelector('.tinder-stamp.is-up');

        function setNativeLock(on) {
          if (global.AndroidBridge && typeof global.AndroidBridge.setNativeSwipeActive === 'function') {
            try { global.AndroidBridge.setNativeSwipeActive(Boolean(on)); } catch (_) {}
          }
        }

        function applyDragVisual(dx, dy) {
          const rot = Math.max(-18, Math.min(18, dx * 0.08));
          cardEl.style.transform = 'translate3d(' + dx + 'px, ' + (dy * 0.65) + 'px, 0) rotate(' + rot + 'deg)';
          const isUpDominant = dy < -32 && Math.abs(dy) >= Math.abs(dx) * 1.05;
          if (stampR) stampR.style.opacity = (!isUpDominant && dx > 18) ? String(Math.min(1, (dx - 18) / 52)) : '0';
          if (stampL) stampL.style.opacity = (!isUpDominant && dx < -18) ? String(Math.min(1, (-dx - 18) / 52)) : '0';
          if (stampU) stampU.style.opacity = isUpDominant ? String(Math.min(1, (-dy - 32) / 48)) : '0';
          if (!isUpDominant && dx > 24) {
            cardEl.style.boxShadow = '0 22px 46px -8px rgba(22, 163, 74, 0.34), 0 0 0 2px rgba(22, 163, 74, 0.55)';
          } else if (!isUpDominant && dx < -24) {
            cardEl.style.boxShadow = '0 22px 46px -8px rgba(220, 38, 38, 0.34), 0 0 0 2px rgba(220, 38, 38, 0.55)';
          } else if (isUpDominant) {
            cardEl.style.boxShadow = '0 22px 46px -8px rgba(217, 119, 6, 0.34), 0 0 0 2px rgba(217, 119, 6, 0.55)';
          } else {
            cardEl.style.boxShadow = '';
          }
        }

        function snapReset() {
          cardEl.classList.add('is-animating');
          cardEl.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
          cardEl.style.boxShadow = '';
          if (stampR) stampR.style.opacity = '0';
          if (stampL) stampL.style.opacity = '0';
          if (stampU) stampU.style.opacity = '0';
        }

        function finishSwipeGesture(isTouch) {
          const thresholdX = isTouch ? 56 : 65;
          const thresholdY = isTouch ? -60 : -68;
          const tapTol = isTouch ? 16 : 12;
          const isUpSwipe = curDy < thresholdY && Math.abs(curDy) >= Math.abs(curDx) * 1.05;
          if (isUpSwipe) { swipeDecision('up', cardEl); return; }
          if (curDx > thresholdX) { swipeDecision('right', cardEl); return; }
          if (curDx < -thresholdX) { swipeDecision('left', cardEl); return; }
          if (Math.abs(curDx) < tapTol && Math.abs(curDy) < tapTol) {
            toggleCardFlip();
            return;
          }
          snapReset();
        }

        cardEl.addEventListener('dragstart', (e) => e.preventDefault());

        // Native Touch Events (rock-solid in Android WebView APK & mobile browsers)
        cardEl.addEventListener('touchstart', (e) => {
          if (state.busy || !e.touches || e.touches.length !== 1) return;
          if (e.target && e.target.closest && e.target.closest('button, a, summary, details, input, select')) return;
          const exScroll = e.target && e.target.closest && e.target.closest('.tinder-examples-scroll');
          const flippedBody = !exScroll && state.flipped && e.target && e.target.closest && e.target.closest('.tinder-card-body');
          inScrollBox = Boolean(exScroll || (flippedBody && flippedBody.scrollHeight > flippedBody.clientHeight + 2));
          scrollDecided = !inScrollBox;
          dragging = true;
          mode = 'touch';
          const t = e.touches[0];
          startX = t.clientX;
          startY = t.clientY;
          curDx = 0;
          curDy = 0;
          if (!inScrollBox) {
            cardEl.classList.add('is-dragging');
            cardEl.classList.remove('is-animating');
            setNativeLock(true);
          }
        }, { passive: true });

        cardEl.addEventListener('touchmove', (e) => {
          if (!dragging || mode !== 'touch' || !e.touches || !e.touches.length) return;
          const t = e.touches[0];
          curDx = t.clientX - startX;
          curDy = t.clientY - startY;

          if (inScrollBox && !scrollDecided) {
            if (Math.hypot(curDx, curDy) < 8) return;
            if (Math.abs(curDx) > Math.abs(curDy) * 1.15) {
              // Horizontal swipe over flipped examples: take over as card swipe!
              inScrollBox = false;
              scrollDecided = true;
              cardEl.classList.add('is-dragging');
              cardEl.classList.remove('is-animating');
              setNativeLock(true);
            } else {
              // Vertical scroll inside examples list: yield cleanly
              dragging = false;
              mode = 'none';
              return;
            }
          }

          if (Math.abs(curDx) > 4 || Math.abs(curDy) > 4) {
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
          }
          applyDragVisual(curDx, curDy);
        }, { passive: false });

        cardEl.addEventListener('touchend', () => {
          state.lastTouchEndMs = Date.now();
          if (!dragging || mode !== 'touch') return;
          dragging = false;
          mode = 'none';
          setNativeLock(false);
          cardEl.classList.remove('is-dragging');
          finishSwipeGesture(true);
        }, { passive: true });

        cardEl.addEventListener('touchcancel', () => {
          if (!dragging || mode !== 'touch') return;
          dragging = false;
          mode = 'none';
          setNativeLock(false);
          cardEl.classList.remove('is-dragging');
          snapReset();
        }, { passive: true });

        // Mouse Events for Desktop / Laptop
        function onWinMouseMove(e) {
          if (!dragging || mode !== 'mouse') return;
          curDx = e.clientX - startX;
          curDy = e.clientY - startY;
          applyDragVisual(curDx, curDy);
        }

        function onWinMouseUp() {
          window.removeEventListener('mousemove', onWinMouseMove);
          window.removeEventListener('mouseup', onWinMouseUp);
          if (!dragging || mode !== 'mouse') return;
          dragging = false;
          mode = 'none';
          cardEl.classList.remove('is-dragging');
          finishSwipeGesture(false);
        }

        cardEl.addEventListener('mousedown', (e) => {
          if (Date.now() - state.lastTouchEndMs < 750) return;
          if (state.busy || e.button !== 0) return;
          if (e.target && e.target.closest && e.target.closest('.tinder-examples-scroll, button, a, summary, details, input, select')) return;
          dragging = true;
          mode = 'mouse';
          startX = e.clientX;
          startY = e.clientY;
          curDx = 0;
          curDy = 0;
          cardEl.classList.add('is-dragging');
          cardEl.classList.remove('is-animating');
          window.addEventListener('mousemove', onWinMouseMove);
          window.addEventListener('mouseup', onWinMouseUp);
        });
      }

      function renderControls(curItem) {
        controlsRow.innerHTML = '';
        if (!curItem) return;
        const activeNode = () => stage.querySelector('#tinder-active-card');

        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn is-reject',
          id: 'swipe-btn-left',
          text: '❌ Review (←)',
          onClick: () => swipeDecision('left', activeNode())
        }));
        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn',
          id: 'swipe-btn-undo',
          disabled: !state.history.length,
          text: '↩ Undo',
          onClick: undoLastSwipe
        }));
        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn',
          id: 'swipe-btn-flip',
          text: state.flipped ? '🔼 Hide Back' : '🔄 Flip',
          onClick: toggleCardFlip
        }));
        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn',
          id: 'swipe-btn-speak',
          text: '🔊 Listen',
          onClick: () => {
            if (U.speakSequence) {
              U.speakSequence([
                { text: curItem.speakEn || curItem.frontEn, lang: 'en-US', rate: 0.9 },
                { text: curItem.speakHi || curItem.meaningHi || '', lang: 'hi-IN', rate: 0.9 }
              ]);
            }
          }
        }));
        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn is-star',
          id: 'swipe-btn-up',
          text: '⭐ Save (↑)',
          onClick: () => swipeDecision('up', activeNode())
        }));
        controlsRow.appendChild(U.el('button', {
          type: 'button',
          class: 'tinder-action-btn is-accept',
          id: 'swipe-btn-right',
          text: '✅ Know It (→)',
          onClick: () => swipeDecision('right', activeNode())
        }));
      }

      function renderStage(isFlipOnly) {
        stage.innerHTML = '';
        updateHud();

        if (!state.deck.length) {
          controlsRow.innerHTML = '';
          stage.appendChild(U.semanticPanel('info', 'No Cards in Selected Filter', 'चयनित फ़िल्टर में कोई कार्ड नहीं मिला', 'search', [
            U.el('p', { text: 'Try choosing another category, letter, or deck source above.' }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-primary',
              text: 'Reset to All A–Z Words',
              onClick: () => {
                state.deckSource = 'all-words';
                state.catFilter = 'ALL';
                state.letterFilter = 'ALL';
                srcSel.value = 'all-words';
                ltrSel.value = 'ALL';
                populateCategorySelect();
                rebuildDeck(true);
              }
            })
          ]));
          return;
        }

        if (state.idx >= state.deck.length) {
          controlsRow.innerHTML = '';
          const totalSwiped = state.knownCount + state.reviewCount;
          const acc = totalSwiped ? Math.round((state.knownCount / totalSwiped) * 100) : 100;
          const doneBox = U.el('div', { class: 'card', id: 'swipe-summary-box', style: 'text-align:center; padding:22px;' });
          doneBox.appendChild(U.bilingualHeading('h3', {
            en: 'Deck Complete! (' + acc + '% Known)',
            hi: 'स्वाइप सत्र पूर्ण! (सटीकता: ' + acc + '%)'
          }));
          doneBox.appendChild(U.el('p', {
            text: 'Known: ' + state.knownCount + ' · Marked for Review: ' + state.reviewCount + ' · Best Streak: ' + state.bestStreak + ' · Starred: ' + state.starredCount
          }));
          const btnWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:12px;' });
          if (state.reviewQueue.length) {
            btnWrap.appendChild(U.el('button', {
              type: 'button',
              class: 'btn btn-primary',
              id: 'swipe-practice-missed-btn',
              text: '🔁 Practice Only Review Cards (' + state.reviewQueue.length + ')',
              onClick: () => {
                const retry = state.reviewQueue.slice();
                state.reviewQueue = [];
                rebuildDeck(false, retry);
              }
            }));
          }
          btnWrap.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            id: 'swipe-mini-quiz-btn',
            text: '⚡ Quick 5-Word Swipe Review Quiz',
            onClick: () => {
              const sampleCards = U.shuffleArray(state.deck).slice(0, Math.min(5, state.deck.length));
              let mqIdx = 0;
              let mqScore = 0;
              const quizMount = U.el('div', { id: 'swipe-mini-quiz-box', style: 'margin-top:14px; text-align:left;' });
              doneBox.appendChild(quizMount);
              function paintMq() {
                quizMount.innerHTML = '';
                if (mqIdx >= sampleCards.length) {
                  quizMount.appendChild(U.semanticPanel('tip', 'Swipe Quiz Complete: ' + mqScore + ' / ' + sampleCards.length, 'स्वाइप री-टेस्ट पूर्ण: ' + mqScore + ' / ' + sampleCards.length, 'award'));
                  return;
                }
                const c = sampleCards[mqIdx];
                quizMount.appendChild(U.el('h4', { text: 'Q' + (mqIdx + 1) + '/' + sampleCards.length + ': Meaning of "' + c.frontEn + '"?' }));
                const others = U.shuffleArray(state.deck.filter((x) => x.uid !== c.uid && x.meaningHi)).slice(0, 3);
                const opts = U.shuffleArray([c].concat(others));
                opts.forEach((op) => {
                  const ob = U.el('button', { type: 'button', class: 'option-btn', style: 'margin-top:6px;', text: op.meaningHi });
                  ob.addEventListener('click', () => {
                    if (op.uid === c.uid) mqScore += 1;
                    mqIdx += 1;
                    paintMq();
                  });
                  quizMount.appendChild(ob);
                });
              }
              paintMq();
            }
          }));
          btnWrap.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-outline',
            id: 'swipe-restart-deck-btn',
            text: '🔀 Deal Fresh Deck',
            onClick: () => rebuildDeck(true)
          }));
          doneBox.appendChild(btnWrap);
          stage.appendChild(doneBox);
          return;
        }

        const nextItem = state.deck[state.idx + 1];
        if (nextItem) stage.appendChild(buildCardNode(nextItem, true, state.idx + 1));

        const curItem = state.deck[state.idx];
        const activeCard = buildCardNode(curItem, false, state.idx);
        attachDragHandlers(activeCard);
        stage.appendChild(activeCard);
        renderControls(curItem);

        if (!isFlipOnly && state.autoSpeak && U.speak) {
          U.speakEnglish(curItem.speakEn || curItem.frontEn, { rate: 0.9 });
        }
      }

      // Wire Settings Controls
      srcSel.addEventListener('change', () => {
        state.deckSource = srcSel.value;
        state.catFilter = 'ALL';
        quickDeckRow.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.sdeck === state.deckSource));
        populateCategorySelect();
        rebuildDeck(true);
      });
      catSel.addEventListener('change', () => {
        state.catFilter = catSel.value;
        rebuildDeck(true);
      });
      ltrSel.addEventListener('change', () => {
        state.letterFilter = ltrSel.value;
        rebuildDeck(true);
      });
      frontSel.addEventListener('change', () => {
        state.frontMode = frontSel.value;
        state.flipped = false;
        renderStage();
      });
      batchSel.addEventListener('change', () => {
        state.batchSize = Number(batchSel.value) || 50;
        rebuildDeck(true);
      });

      // Keyboard Support (auto-detaches cleanly when navigating away from Swipe tab)
      function onSwipeKeyDown(e) {
        if (!document.body.contains(shell)) {
          document.removeEventListener('keydown', onSwipeKeyDown);
          return;
        }
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        const activeNode = stage.querySelector('#tinder-active-card');
        if (!activeNode) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); swipeDecision('right', activeNode); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); swipeDecision('left', activeNode); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); swipeDecision('up', activeNode); }
        else if (e.key === ' ') { e.preventDefault(); state.flipped = !state.flipped; renderStage(); }
      }
      document.addEventListener('keydown', onSwipeKeyDown);

      populateCategorySelect();
      if (Array.isArray(pendingCustomSwipeDeck) && pendingCustomSwipeDeck.length) {
        const customBanner = U.el('div', {
          class: 'badge badge-success',
          id: 'swipe-custom-deck-banner',
          style: 'display:inline-flex; align-items:center; gap:8px; margin-bottom:8px; padding:6px 12px;'
        }, [
          U.el('span', { text: '📂 Playing Custom Deck: ' + (pendingCustomSwipeLabel || 'My Deck') + ' (' + pendingCustomSwipeDeck.length + ')' }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            style: 'padding:2px 8px; font-size:0.72rem;',
            text: 'Exit Deck ×',
            onClick: () => {
              pendingCustomSwipeDeck = null;
              pendingCustomSwipeLabel = '';
              customBanner.remove();
              rebuildDeck(true);
            }
          })
        ]);
        shell.insertBefore(customBanner, shell.children[1] || null);
        const loaded = pendingCustomSwipeDeck.slice();
        pendingCustomSwipeDeck = null;
        rebuildDeck(true, loaded);
      } else {
        rebuildDeck(true);
      }
    }

    /* ----------------------------------------------------------------------
       NCERT Class 1 to 12 Books Vocabulary, Chapters & Full Forms (#/vocab?tab=ncert)
       Filters: Stage Band, Exact Class (1–12), Subject, Chapter, Entry Type & Search
       ---------------------------------------------------------------------- */
    function renderNcertSection() {
      listArea.innerHTML = '';
      const entries = (ncertVault.entries || []);
      const metaClasses = (ncertVault.meta && ncertVault.meta.classes) || [
        'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6',
        'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'
      ];
      const metaSubjects = ['ALL', 'English', 'Mathematics', 'EVS', 'Science', 'Physics', 'Chemistry', 'Biology'];
      const metaTypes = ['ALL', 'Vocabulary', 'Concept / Formula', 'Full Form', 'Chapter Key Term'];

      let nClasses = new Set();
      let nStageBand = 'ALL'; // 'ALL' | '1-5' | '6-8' | '9-10' | '11-12'
      let nSubjects = new Set();
      let nChapter = 'ALL';
      let nTypes = new Set();
      let nQuery = '';
      let nPage = 1;
      const N_PAGE_SIZE = 30;
      let nCardMode = (typeof window !== 'undefined' && window.innerWidth < 680);

      const shell = U.el('div', { id: 'ncert-vault-root' });
      shell.appendChild(U.bilingualHeading('h2', {
        en: 'NCERT Class 1 to 12 Books — English, Mathematics, EVS & Sciences (' + entries.length + '+ Entries)',
        hi: 'NCERT कक्षा 1 से 12 तक अंग्रेज़ी, गणित, पर्यावरण, विज्ञान, भौतिकी, रसायन व जीवविज्ञान अध्याय-वार शब्द व Full Forms'
      }));
      shell.appendChild(U.bilingualPair({
        en: 'Multi-select Classes (e.g., Class 9 + 10), Subjects (e.g., Physics + Chemistry), exact Chapter, or Entry Types (Vocabulary, Formula, Full Form) at the same time.',
        hi: 'एक साथ कई कक्षाएँ (जैसे 9 + 10), कई विषय (जैसे Physics + Chemistry), अध्याय और प्रकार चुनकर तुरंत छानें।'
      }, { noExpand: true }));

      // Stage quick pills + Multi-Select Class 1..12 pills
      const stageBar = U.el('div', { class: 'az-pill-scroll', id: 'ncert-stage-pills', style: 'margin-top:10px;' });
      [
        ['ALL', 'All Classes (1–12)'],
        ['1-5', 'Primary (Class 1–5)'],
        ['6-8', 'Middle (Class 6–8)'],
        ['9-10', 'Secondary (Class 9–10)'],
        ['11-12', 'Sr. Secondary (Class 11–12)']
      ].forEach(([code, lbl]) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (nStageBand === code ? ' is-active' : ''),
          'data-nband': code,
          text: lbl
        });
        b.addEventListener('click', () => {
          nStageBand = code;
          nClasses.clear();
          nChapter = 'ALL';
          nPage = 1;
          stageBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nband === code));
          classBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nclass === 'ALL'));
          refreshChapterOptions();
          renderNcertList();
        });
        stageBar.appendChild(b);
      });
      shell.appendChild(stageBar);

      const classBar = U.el('div', { class: 'az-pill-scroll', id: 'ncert-class-pills', style: 'margin-top:6px;' });
      ['ALL'].concat(metaClasses).forEach((cls) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + ((cls === 'ALL' ? nClasses.size === 0 : nClasses.has(cls)) ? ' is-active' : ''),
          'data-nclass': cls,
          text: cls === 'ALL' ? 'All Classes' : cls
        });
        b.addEventListener('click', () => {
          if (cls === 'ALL') {
            nClasses.clear();
          } else {
            if (nClasses.has(cls)) nClasses.delete(cls);
            else nClasses.add(cls);
            if (nClasses.size) {
              nStageBand = 'ALL';
              stageBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nband === 'ALL'));
            }
          }
          nChapter = 'ALL';
          nPage = 1;
          classBar.querySelectorAll('.az-pill').forEach((x) => {
            const dc = x.dataset.nclass;
            x.classList.toggle('is-active', dc === 'ALL' ? nClasses.size === 0 : nClasses.has(dc));
          });
          refreshChapterOptions();
          renderNcertList();
        });
        classBar.appendChild(b);
      });
      shell.appendChild(classBar);

      // Multi-Select Subject Pills
      const subjBar = U.el('div', { class: 'az-pill-scroll', id: 'ncert-subject-pills', style: 'margin-top:6px;' });
      metaSubjects.forEach((s) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + ((s === 'ALL' ? nSubjects.size === 0 : nSubjects.has(s)) ? ' is-active' : ''),
          'data-nsubject': s,
          text: s === 'ALL' ? 'All Subjects' : s
        });
        b.addEventListener('click', () => {
          if (s === 'ALL') nSubjects.clear();
          else if (nSubjects.has(s)) nSubjects.delete(s);
          else nSubjects.add(s);
          nChapter = 'ALL';
          nPage = 1;
          subjBar.querySelectorAll('.az-pill').forEach((x) => {
            const ds = x.dataset.nsubject;
            x.classList.toggle('is-active', ds === 'ALL' ? nSubjects.size === 0 : nSubjects.has(ds));
          });
          refreshChapterOptions();
          renderNcertList();
        });
        subjBar.appendChild(b);
      });
      shell.appendChild(subjBar);

      // Filter Selects + Search Grid
      const filterGrid = U.el('div', { class: 'tinder-settings-grid', style: 'margin:12px 0;' });

      const sWrap = U.el('div', { class: 'filter-group' });
      sWrap.appendChild(U.el('label', { for: 'ncert-search-in', text: 'Search NCERT Term / Chapter / Full Form / हिंदी' }));
      const searchIn = U.el('input', {
        type: 'search',
        id: 'ncert-search-in',
        class: 'input-field',
        placeholder: 'Search IUPAC, DNA, Ohms Law, Flamingo, Chandrayaan...'
      });
      sWrap.appendChild(searchIn);
      filterGrid.appendChild(sWrap);

      const chWrap = U.el('div', { class: 'filter-group' });
      chWrap.appendChild(U.el('label', { for: 'ncert-chapter-sel', text: 'NCERT Chapter / अध्याय' }));
      const chSel = U.el('select', { id: 'ncert-chapter-sel', class: 'select-field' });
      chWrap.appendChild(chSel);
      filterGrid.appendChild(chWrap);

      const typeWrap = U.el('div', { class: 'filter-group' });
      typeWrap.appendChild(U.el('label', { text: 'Entry Types (Multi-Select) / प्रकार' }));
      const typePills = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px;', id: 'ncert-type-pills' });
      metaTypes.forEach((tp) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + ((tp === 'ALL' ? nTypes.size === 0 : nTypes.has(tp)) ? ' is-active' : ''),
          'data-ntype': tp,
          text: tp === 'ALL' ? 'All' : tp
        });
        b.addEventListener('click', () => {
          if (tp === 'ALL') nTypes.clear();
          else if (nTypes.has(tp)) nTypes.delete(tp);
          else nTypes.add(tp);
          nPage = 1;
          typePills.querySelectorAll('.az-pill').forEach((x) => {
            const dt = x.dataset.ntype;
            x.classList.toggle('is-active', dt === 'ALL' ? nTypes.size === 0 : nTypes.has(dt));
          });
          renderNcertList();
        });
        typePills.appendChild(b);
      });
      typeWrap.appendChild(typePills);
      filterGrid.appendChild(typeWrap);

      shell.appendChild(filterGrid);

      const mount = U.el('div', { id: 'ncert-list-mount' });
      shell.appendChild(mount);
      listArea.appendChild(shell);

      function matchesBand(cls) {
        if (nStageBand === 'ALL') return true;
        const num = parseInt(String(cls || '').replace(/\D+/g, ''), 10) || 0;
        if (nStageBand === '1-5') return num >= 1 && num <= 5;
        if (nStageBand === '6-8') return num >= 6 && num <= 8;
        if (nStageBand === '9-10') return num >= 9 && num <= 10;
        if (nStageBand === '11-12') return num >= 11 && num <= 12;
        return true;
      }

      function refreshChapterOptions() {
        const chSet = new Set();
        entries.forEach((e) => {
          if (nClasses.size && !nClasses.has(e.ncertClass)) return;
          if (!matchesBand(e.ncertClass)) return;
          if (nSubjects.size && !nSubjects.has(e.ncertSubject)) return;
          if (e.ncertChapter) chSet.add(e.ncertChapter);
        });
        const sortedCh = Array.from(chSet).sort();
        chSel.innerHTML = '';
        chSel.appendChild(U.el('option', { value: 'ALL', text: 'All Chapters (' + sortedCh.length + ')' }));
        sortedCh.forEach((c) => {
          const o = U.el('option', { value: c, text: c });
          if (c === nChapter) o.selected = true;
          chSel.appendChild(o);
        });
      }

      function getNcertFiltered() {
        const q = nQuery.trim().toLowerCase();
        return entries.filter((e) => {
          if (nClasses.size && !nClasses.has(e.ncertClass)) return false;
          if (!matchesBand(e.ncertClass)) return false;
          if (nSubjects.size && !nSubjects.has(e.ncertSubject)) return false;
          if (nChapter !== 'ALL' && e.ncertChapter !== nChapter) return false;
          if (nTypes.size && !nTypes.has(e.entryType)) return false;
          if (!q) return true;
          if (!e._sKey) {
            e._sKey = (e.word + ' ' + e.pronHi + ' ' + e.meaningHi + ' ' + e.ncertClass + ' ' + e.ncertSubject + ' ' + e.ncertBook + ' ' + e.ncertChapter + ' ' + (e.exampleEn || '')).toLowerCase();
          }
          return e._sKey.includes(q);
        });
      }

      function renderNcertList() {
        mount.innerHTML = '';
        const rowsAll = getNcertFiltered();
        const totalPages = Math.max(1, Math.ceil(rowsAll.length / N_PAGE_SIZE));
        if (nPage > totalPages) nPage = 1;
        const rows = rowsAll.slice((nPage - 1) * N_PAGE_SIZE, nPage * N_PAGE_SIZE);

        const bar = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;' });
        bar.appendChild(U.el('strong', { text: 'Showing ' + rows.length + ' of ' + rowsAll.length + ' NCERT entries (Page ' + nPage + '/' + totalPages + ')' }));
        const barBtns = U.el('div', { style: 'display:flex; gap:8px; flex-wrap:wrap;' });
        barBtns.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          id: 'ncert-view-toggle',
          text: nCardMode ? 'Table View / तालिका' : 'Card View / कार्ड',
          onClick: () => { nCardMode = !nCardMode; renderNcertList(); }
        }));
        if (nClasses.size || nStageBand !== 'ALL' || nSubjects.size || nChapter !== 'ALL' || nTypes.size || nQuery) {
          barBtns.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: 'Reset NCERT Filters',
            onClick: () => {
              nClasses.clear(); nStageBand = 'ALL'; nSubjects.clear(); nChapter = 'ALL'; nTypes.clear(); nQuery = ''; nPage = 1;
              searchIn.value = '';
              stageBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nband === 'ALL'));
              classBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nclass === 'ALL'));
              subjBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.nsubject === 'ALL'));
              typePills.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.dataset.ntype === 'ALL'));
              refreshChapterOptions();
              renderNcertList();
            }
          }));
        }
        bar.appendChild(barBtns);
        mount.appendChild(bar);

        if (!rows.length) {
          mount.appendChild(U.semanticPanel('info', 'No Matching NCERT Entries', 'चयनित कक्षा/विषय फ़िल्टर में कोई प्रविष्टि नहीं मिली', 'search', [
            U.el('p', { text: 'Try resetting Class/Subject/Chapter filters above.' })
          ]));
          return;
        }

        if (nCardMode) {
          const grid = U.el('div', { class: 'vocab-cards-grid', id: 'ncert-cards-view' });
          rows.forEach((e) => {
            const c = U.el('article', { class: 'card vocab-mobile-card' });
            const top = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:6px;' });
            top.appendChild(U.el('strong', { style: 'font-size:1.02rem; color:var(--primary);', text: e.word }));
            top.appendChild(U.createBookmarkBtn({
              id: 'nc-' + (e.word || '').toLowerCase().slice(0, 40),
              chapterId: 'vocab',
              route: '#/vocab?tab=ncert',
              titleEn: e.ncertClass + ' ' + e.ncertSubject + ': ' + e.word,
              titleHi: e.meaningHi,
              type: 'vocab'
            }));
            c.appendChild(top);
            c.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px; margin:5px 0;' }, [
              U.el('span', { class: 'badge badge-primary', text: e.ncertClass }),
              U.el('span', { class: 'badge badge-success', text: e.ncertSubject }),
              U.el('span', { class: 'badge', text: e.entryType })
            ]));
            c.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-muted);', text: e.ncertBook + ' · ' + e.ncertChapter }));
            c.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:4px;', text: 'उच्चारण: ' + e.pronHi }));
            c.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700; margin-top:2px;', text: e.meaningHi }));
            if (e.exampleEn) {
              const det = U.el('details', { class: 'accordion-item', style: 'margin:6px 0;' });
              det.appendChild(U.el('summary', { style: 'padding:4px 8px; font-size:0.74rem;', text: 'Click to see Chapter Example (EN + हिंदी)' }));
              det.appendChild(U.el('div', { class: 'accordion-body', style: 'padding:6px 8px; font-size:0.8rem;' }, [
                U.bilingualPair({ en: e.exampleEn, hi: e.exampleHi || '' }, { noExpand: true })
              ]));
              c.appendChild(det);
            }
            c.appendChild(U.createBilingualAudioCell(e.word + '. ' + (e.exampleEn || ''), e.meaningHi + '. ' + (e.exampleHi || '')));
            grid.appendChild(c);
          });
          mount.appendChild(grid);
        } else {
          const wrap = U.el('div', { class: 'table-wrap' });
          const tbl = U.el('table', { class: 'grammar-table vocab-table', id: 'ncert-table-view' });
          tbl.innerHTML = '<thead><tr><th>Term / Full Form / Concept</th><th>Class · Subject · Book & Chapter</th><th>Hindi Meaning & Pron.</th><th>Type</th><th>Listen & Save</th></tr></thead>';
          const tb = U.el('tbody');
          rows.forEach((e) => {
            const tr = U.el('tr');
            const td1 = U.el('td');
            td1.appendChild(U.el('strong', { text: e.word, style: 'color:var(--primary);' }));
            if (e.exampleEn) {
              const det = U.el('details', { class: 'accordion-item', style: 'margin-top:6px;' });
              det.appendChild(U.el('summary', { style: 'padding:4px 8px; font-size:0.74rem;', text: 'Click to see NCERT Usage Example' }));
              det.appendChild(U.el('div', { class: 'accordion-body', style: 'padding:6px 8px; font-size:0.8rem;' }, [
                U.bilingualPair({ en: e.exampleEn, hi: e.exampleHi || '' }, { noExpand: true })
              ]));
              td1.appendChild(det);
            }
            tr.appendChild(td1);
            const td2 = U.el('td');
            td2.appendChild(U.el('div', {}, [
              U.el('span', { class: 'badge badge-primary', text: e.ncertClass }),
              U.el('span', { class: 'badge badge-success', style: 'margin-left:5px;', text: e.ncertSubject })
            ]));
            td2.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:4px;', text: e.ncertBook + ' · ' + e.ncertChapter }));
            tr.appendChild(td2);
            const td3 = U.el('td');
            td3.appendChild(U.el('div', { lang: 'hi', style: 'font-weight:700;', text: e.meaningHi }));
            td3.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: e.pronHi }));
            tr.appendChild(td3);
            tr.appendChild(U.el('td', { text: e.entryType }));
            const td5 = U.el('td');
            const act = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; align-items:center;' });
            act.appendChild(U.createBilingualAudioCell(e.word + '. ' + (e.exampleEn || ''), e.meaningHi + '. ' + (e.exampleHi || '')));
            act.appendChild(U.createBookmarkBtn({
              id: 'nc-' + (e.word || '').toLowerCase().slice(0, 40),
              chapterId: 'vocab',
              route: '#/vocab?tab=ncert',
              titleEn: e.ncertClass + ' ' + e.ncertSubject + ': ' + e.word,
              titleHi: e.meaningHi,
              type: 'vocab'
            }));
            td5.appendChild(act);
            tr.appendChild(td5);
            tb.appendChild(tr);
          });
          tbl.appendChild(tb);
          wrap.appendChild(tbl);
          mount.appendChild(wrap);
        }

        if (totalPages > 1) {
          const pager = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-top:12px;' });
          pager.appendChild(U.el('span', { style: 'font-size:0.85rem; font-weight:700;', text: 'Page ' + nPage + ' of ' + totalPages }));
          const pBtns = U.el('div', { style: 'display:flex; gap:8px; flex-wrap:wrap; align-items:center;' }, [
            U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: nPage <= 1, text: '← Previous', onClick: () => { nPage -= 1; renderNcertList(); } }),
            U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', disabled: nPage >= totalPages, text: 'Next →', onClick: () => { nPage += 1; renderNcertList(); } }),
            U.createPageJumpControl(nPage, totalPages, (tp) => { nPage = tp; renderNcertList(); })
          ]);
          pager.appendChild(pBtns);
          mount.appendChild(pager);
        }
      }

      searchIn.addEventListener('input', U.debounce(() => { nQuery = searchIn.value; nPage = 1; renderNcertList(); }, 150));
      chSel.addEventListener('change', () => { nChapter = chSel.value; nPage = 1; renderNcertList(); });

      refreshChapterOptions();
      renderNcertList();
    }

    // Memory-lean note: direct tight-loop filtering avoids duplicating 108k+ _sKey strings on mobile RAM
    vault._idleWarmed = true;

    if (activeTab === 'practice') {
      filterArea.hidden = true;
      renderPracticeGameArena();
    } else if (activeTab === 'ncert') {
      filterArea.hidden = true;
      renderNcertSection();
    } else if (activeTab === 'swipe') {
      filterArea.hidden = true;
      headerCard.classList.add('is-swipe-compact');
      renderTinderSwipeSection();
      if (window.innerWidth < 768) {
        setTimeout(() => {
          const rootEl = document.getElementById('tinder-swipe-root');
          if (rootEl && rootEl.scrollIntoView) rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    } else if (activeTab === 'master') {
      filterArea.hidden = true;
      renderMasterListSection();
    } else if (activeTab === 'roots') {
      filterArea.hidden = true;
      renderRootsSection();
    } else if (activeTab === 'collocations') {
      filterArea.hidden = true;
      renderCollocationsSection();
    } else {
      filterArea.hidden = false;
      renderFilters();
      renderTable();
    }
  }

  global.GrammarVocabVault = {
    renderVocabVault
  };
})(window);
