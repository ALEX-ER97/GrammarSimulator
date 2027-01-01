/* ==========================================================================
   GrammarSimulator Studio v3.4.0 — WordPath Quest (Original Level-Path Game)
   100% Offline, Bilingual (EN + हिंदी), powered by the full 267k+ Vocab Vault
   Features:
   - 12-Unit Progressive Winding Level Path (with optional Unlock-All jump)
   - 5 Hearts (auto-refill 1/15min + instant 3-Q Practice-to-Refill)
   - Daily XP Goal (30/50/100 XP), Gems, Combo Multiplier & Streak sync
   - 6 Mixed Exercise Types per 8-question bite-sized round:
     1) Meaning MCQ (EN -> HI)          4) Letter-Tile Scramble (tap tiles)
     2) Verb Forms (V1 -> V2 + V3)      5) Audio Listen & Pick (1.0x / 0.7x)
     3) Missing-Letter Spelling         6) Match Pairs (4 EN/V1 <-> HI/V2)
   - 4 Tracks: Beginner · Intermediate · Exam (Core 3000/News) · Custom Category
   - Weak-word review + 1-click Save to SM-2 Spaced Repetition Hub
   - Cached indexed pools for instant start & low RAM usage on budget phones
   ========================================================================== */
(function (global) {
  'use strict';

  const STATE_KEY = 'gs_wordpath_quest_v1';
  const LEGACY_STATE_KEY = 'gs_duo_quest_v1';
  const SM2_KEY = 'gs_sm2_cards_v1';
  const MAX_HEARTS = 5;
  const HEART_REFILL_MS = 15 * 60 * 1000;

  let _poolCache = null;

  const UNITS = [
    { id: 'u1-starter', num: 1, icon: '🌱', titleEn: 'Starter Words', titleHi: 'रोज़ के आसान शब्द', pool: 'starter', types: ['meaning-mcq', 'audio-listen', 'letter-scramble', 'match-pairs'] },
    { id: 'u2-verbs-core', num: 2, icon: '⚡', titleEn: 'Core Verbs (V1–V2–V3)', titleHi: 'ज़रूरी क्रिया रूप', pool: 'verbs-core', types: ['verb-forms', 'meaning-mcq', 'match-pairs', 'missing-spell'] },
    { id: 'u3-spell-base', num: 3, icon: '🔤', titleEn: 'Spelling Builder', titleHi: 'वर्तनी की नींव', pool: 'spelling-easy', types: ['missing-spell', 'letter-scramble', 'audio-listen', 'meaning-mcq'] },
    { id: 'u4-listen-pair', num: 4, icon: '🎧', titleEn: 'Listen & Match Sprint', titleHi: 'सुनें व जोड़ी मिलाएँ', pool: 'daily', types: ['audio-listen', 'match-pairs', 'meaning-mcq', 'letter-scramble'] },
    { id: 'u5-daily-world', num: 5, icon: '🏠', titleEn: 'Home, Food & Travel', titleHi: 'घर, भोजन व यात्रा', pool: 'daily-life', types: ['meaning-mcq', 'missing-spell', 'match-pairs', 'audio-listen'] },
    { id: 'u6-verbs-irreg', num: 6, icon: '🔥', titleEn: 'Irregular Verbs', titleHi: 'अनियमित क्रियाएँ', pool: 'verbs-irregular', types: ['verb-forms', 'match-pairs', 'missing-spell', 'letter-scramble'] },
    { id: 'u7-core3000', num: 7, icon: '📕', titleEn: 'Core 3000 Essential', titleHi: '3000 प्रमुख उपयोगी शब्द', pool: 'oxford', types: ['meaning-mcq', 'missing-spell', 'audio-listen', 'match-pairs'] },
    { id: 'u8-syn-ant', num: 8, icon: '⚖️', titleEn: 'Synonyms & Antonyms', titleHi: 'समानार्थी व विलोम', pool: 'syn-ant', types: ['syn-ant', 'meaning-mcq', 'match-pairs', 'missing-spell'] },
    { id: 'u9-spell-traps', num: 9, icon: '🛡️', titleEn: 'Tricky Spelling Traps', titleHi: 'कठिन वर्तनी चुनौतियाँ', pool: 'spelling-tricky', types: ['missing-spell', 'letter-scramble', 'audio-listen', 'meaning-mcq'] },
    { id: 'u10-news', num: 10, icon: '📰', titleEn: '10-Yr Newspaper Vocab', titleHi: 'संपादकीय व परीक्षा शब्द', pool: 'newspaper', types: ['meaning-mcq', 'missing-spell', 'audio-listen', 'match-pairs'] },
    { id: 'u11-idioms', num: 11, icon: '💎', titleEn: 'Idioms & Phrases', titleHi: 'मुहावरे व भावार्थ', pool: 'idioms', types: ['idiom-mcq', 'match-pairs', 'meaning-mcq', 'audio-listen'] },
    { id: 'u12-boss', num: 12, icon: '👑', titleEn: 'Grandmaster Boss Mix', titleHi: 'महा-मिश्रित परीक्षा राउंड', pool: 'boss', types: ['meaning-mcq', 'verb-forms', 'missing-spell', 'letter-scramble', 'audio-listen', 'match-pairs', 'syn-ant', 'idiom-mcq'] }
  ];

  const TRICKY_SPELL_WORDS = [
    { word: 'accommodate', meaningHi: 'ठहराना / समायोजित करना', pronHi: 'अकॉमडेट', exampleEn: 'The hall can accommodate 200 guests.', exampleHi: 'हॉल में 200 मेहमान ठहर सकते हैं।' },
    { word: 'necessary', meaningHi: 'आवश्यक / ज़रूरी', pronHi: 'नेसेसरी', exampleEn: 'Daily practice is necessary for fluency.', exampleHi: 'प्रवाह के लिए रोज़ अभ्यास ज़रूरी है।' },
    { word: 'separate', meaningHi: 'अलग करना', pronHi: 'सेपरेट', exampleEn: 'Keep dry and wet waste separate.', exampleHi: 'सूखा और गीला कचरा अलग रखें।' },
    { word: 'definitely', meaningHi: 'निश्चित रूप से', pronHi: 'डेफ़िनिटली', exampleEn: 'She will definitely pass the exam.', exampleHi: 'वह निश्चित रूप से परीक्षा पास करेगी।' },
    { word: 'receive', meaningHi: 'प्राप्त करना', pronHi: 'रिसीव', exampleEn: 'Did you receive my email today?', exampleHi: 'क्या आपको आज मेरा ईमेल मिला?' },
    { word: 'believe', meaningHi: 'विश्वास करना', pronHi: 'बिलीव', exampleEn: 'Always believe in your effort.', exampleHi: 'हमेशा अपनी मेहनत पर भरोसा रखो।' },
    { word: 'government', meaningHi: 'सरकार', pronHi: 'गवर्नमेंट', exampleEn: 'The government launched a new portal.', exampleHi: 'सरकार ने नया पोर्टल शुरू किया।' },
    { word: 'environment', meaningHi: 'पर्यावरण', pronHi: 'एनवायरनमेंट', exampleEn: 'We must protect our environment.', exampleHi: 'हमें अपने पर्यावरण की रक्षा करनी चाहिए।' },
    { word: 'grammar', meaningHi: 'व्याकरण', pronHi: 'ग्रैमर', exampleEn: 'Clear grammar builds strong confidence.', exampleHi: 'साफ़ व्याकरण आत्मविश्वास बढ़ाता है।' },
    { word: 'calendar', meaningHi: 'पंचांग / कैलेंडर', pronHi: 'कैलेंडर', exampleEn: 'Mark the exam date on your calendar.', exampleHi: 'अपने कैलेंडर पर परीक्षा की तारीख़ लगाएँ।' },
    { word: 'tomorrow', meaningHi: 'आने वाला कल', pronHi: 'टुमॉरो', exampleEn: 'Our next lesson starts tomorrow.', exampleHi: 'हमारा अगला पाठ कल शुरू होगा।' },
    { word: 'recommend', meaningHi: 'सिफ़ारिश करना', pronHi: 'रेकमेंड', exampleEn: 'I recommend reading ten minutes daily.', exampleHi: 'मैं रोज़ दस मिनट पढ़ने की सिफ़ारिश करता हूँ।' },
    { word: 'restaurant', meaningHi: 'भोजनालय / रेस्तराँ', pronHi: 'रेस्टोरेंट', exampleEn: 'We ate lunch at a clean restaurant.', exampleHi: 'हमने एक साफ़ रेस्तराँ में दोपहर का भोजन किया।' },
    { word: 'pronunciation', meaningHi: 'उच्चारण', pronHi: 'प्रनंसिएशन', exampleEn: 'Listen carefully to improve pronunciation.', exampleHi: 'उच्चारण सुधारने के लिए ध्यान से सुनें।' },
    { word: 'knowledge', meaningHi: 'ज्ञान / जानकारी', pronHi: 'नॉलेज', exampleEn: 'Knowledge grows when shared kindly.', exampleHi: 'बाँटने से ज्ञान और बढ़ता है।' },
    { word: 'embarrass', meaningHi: 'शर्मिंदा करना', pronHi: 'एम्बैरेस', exampleEn: 'Do not embarrass anyone for mistakes.', exampleHi: 'गलतियों के लिए किसी को शर्मिंदा न करें।' },
    { word: 'committee', meaningHi: 'समिति', pronHi: 'कमिटी', exampleEn: 'The committee approved the final plan.', exampleHi: 'समिति ने अंतिम योजना मंजूर की।' },
    { word: 'schedule', meaningHi: 'समय-सारणी', pronHi: 'शेड्यूल', exampleEn: 'Follow a steady daily study schedule.', exampleHi: 'रोज़ की स्थिर अध्ययन समय-सारणी अपनाएँ।' },
    { word: 'grateful', meaningHi: 'आभारी / कृतज्ञ', pronHi: 'ग्रेटफ़ुल', exampleEn: 'I am grateful for your steady support.', exampleHi: 'मैं आपके निरंतर सहयोग के लिए आभारी हूँ।' },
    { word: 'independent', meaningHi: 'स्वतंत्र / आत्मनिर्भर', pronHi: 'इंडिपेंडेंट', exampleEn: 'Reading makes you an independent learner.', exampleHi: 'पढ़ने की आदत आपको आत्मनिर्भर बनाती है।' },
    { word: 'business', meaningHi: 'व्यवसाय / व्यापार', pronHi: 'बिज़नेस', exampleEn: 'Honest business earns lasting trust.', exampleHi: 'ईमानदार व्यापार टिकाऊ विश्वास जीतता है।' },
    { word: 'beautiful', meaningHi: 'सुंदर', pronHi: 'ब्यूटीफ़ुल', exampleEn: 'It was a beautiful morning walk.', exampleHi: 'सुबह की सैर बेहद सुंदर थी।' },
    { word: 'argument', meaningHi: 'तर्क / बहस', pronHi: 'आर्ग्यूमेंट', exampleEn: 'Avoid anger during any argument.', exampleHi: 'किसी भी बहस के दौरान क्रोध से बचें।' },
    { word: 'immediately', meaningHi: 'तुरंत', pronHi: 'इमीडिएटली', exampleEn: 'Reply immediately to urgent messages.', exampleHi: 'ज़रूरी संदेशों का तुरंत जवाब दें।' },
    { word: 'privilege', meaningHi: 'विशेषाधिकार', pronHi: 'प्रिविलेज', exampleEn: 'Good education is a valuable privilege.', exampleHi: 'अच्छी शिक्षा एक मूल्यवान सौभाग्य है।' },
    { word: 'parallel', meaningHi: 'समानांतर', pronHi: 'पैरेलल', exampleEn: 'The two railway lines run parallel.', exampleHi: 'दोनों रेल की पटरियाँ समानांतर चलती हैं।' },
    { word: 'maintenance', meaningHi: 'रख-रखाव', pronHi: 'मेंटेनेंस', exampleEn: 'Regular maintenance prevents breakdowns.', exampleHi: 'नियमित रख-रखाव ख़राबी रोकता है।' },
    { word: 'surprise', meaningHi: 'आश्चर्य', pronHi: 'सरप्राइज़', exampleEn: 'Her fast progress was a pleasant surprise.', exampleHi: 'उसकी तेज़ प्रगति सुखद आश्चर्य थी।' }
  ];

  const FALLBACK_VERBS = [
    { v1: 'Go', v2: 'Went', v3: 'Gone', meaningHi: 'जाना', type: 'Irregular', exampleEn: 'I go to school daily.', exampleHi: 'मैं रोज़ स्कूल जाता हूँ।' },
    { v1: 'Write', v2: 'Wrote', v3: 'Written', meaningHi: 'लिखना', type: 'Irregular', exampleEn: 'She wrote a neat letter.', exampleHi: 'उसने एक साफ़ पत्र लिखा।' },
    { v1: 'Speak', v2: 'Spoke', v3: 'Spoken', meaningHi: 'बोलना', type: 'Irregular', exampleEn: 'We speak English confidently.', exampleHi: 'हम आत्मविश्वास से अंग्रेज़ी बोलते हैं।' },
    { v1: 'Take', v2: 'Took', v3: 'Taken', meaningHi: 'लेना', type: 'Irregular', exampleEn: 'Take your notebook along.', exampleHi: 'अपनी कॉपी साथ ले लो।' },
    { v1: 'Begin', v2: 'Began', v3: 'Begun', meaningHi: 'शुरू करना', type: 'Irregular', exampleEn: 'The class began at nine.', exampleHi: 'कक्षा नौ बजे शुरू हुई।' },
    { v1: 'Know', v2: 'Knew', v3: 'Known', meaningHi: 'जानना', type: 'Irregular', exampleEn: 'I know the right rule.', exampleHi: 'मुझे सही नियम पता है।' }
  ];

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /** Strips trailing generated CEFR/POS metadata tags so quiz options stay clean & natural. */
  function cleanMeaning(raw) {
    return String(raw || '')
      .replace(/\s*\[(?:A1|A2|B1|B2|C1|C2|N|V|Adj|Adv|Core)\]\s*/gi, ' ')
      .replace(/\s*\((?:अनेक\s*\/\s*बहुवचन|बहुवचन|एकवचन|क्रियाविशेषण|संज्ञा|विशेषण|क्रिया|सर्वनाम)\)\s*/g, ' ')
      .replace(/\s*ढंग\s+से\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function loadState() {
    const def = {
      hearts: MAX_HEARTS,
      heartUpdatedAt: Date.now(),
      xp: 0,
      gems: 0,
      dailyXp: 0,
      dailyDate: todayKey(),
      dailyGoal: 50,
      track: 'beginner',
      customCats: ['Verbs V1–V3', 'Core 3000'],
      unlockAll: false,
      completed: {},
      mistakeBank: []
    };
    try {
      let rawText = localStorage.getItem(STATE_KEY);
      if (!rawText) {
        const legacy = localStorage.getItem(LEGACY_STATE_KEY);
        if (legacy) {
          rawText = legacy;
          try { localStorage.setItem(STATE_KEY, legacy); } catch (_) {}
        }
      }
      const raw = JSON.parse(rawText || '{}') || {};
      const st = Object.assign(def, raw);
      if (st.dailyDate !== todayKey()) {
        st.dailyDate = todayKey();
        st.dailyXp = 0;
      }
      if (st.hearts < MAX_HEARTS && st.heartUpdatedAt) {
        const elapsed = Math.max(0, Date.now() - Number(st.heartUpdatedAt));
        const gained = Math.floor(elapsed / HEART_REFILL_MS);
        if (gained > 0) {
          st.hearts = Math.min(MAX_HEARTS, st.hearts + gained);
          st.heartUpdatedAt = st.hearts >= MAX_HEARTS ? Date.now() : (Number(st.heartUpdatedAt) + gained * HEART_REFILL_MS);
        }
      }
      if (!Array.isArray(st.customCats)) st.customCats = [];
      if (!Array.isArray(st.mistakeBank)) st.mistakeBank = [];
      if (!st.completed || typeof st.completed !== 'object') st.completed = {};
      return st;
    } catch (_) {
      return def;
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(st));
    } catch (err) {
      if (st && Array.isArray(st.mistakeBank) && st.mistakeBank.length > 20) {
        st.mistakeBank = st.mistakeBank.slice(0, 20);
        try { localStorage.setItem(STATE_KEY, JSON.stringify(st)); } catch (_) {}
      }
    }
  }

  function pushSm2Card(item) {
    try {
      const arr = JSON.parse(localStorage.getItem(SM2_KEY) || '[]');
      const list = Array.isArray(arr) ? arr : [];
      const id = 'wpq_' + String(item.word || item.frontEn || '').toLowerCase().replace(/[^a-z0-9]+/g, '_');
      if (!id || id === 'wpq_' || list.some((x) => x.id === id)) return false;
      list.unshift({
        id,
        frontEn: item.frontEn || item.word,
        meaningHi: cleanMeaning(item.meaningHi || ''),
        pronHi: item.pronHi || '',
        cat: item.cat || 'WordPath Quest',
        reps: 0,
        interval: 0,
        ease: 2.5,
        dueAt: Date.now()
      });
      localStorage.setItem(SM2_KEY, JSON.stringify(list.slice(0, 350)));
      return true;
    } catch (_) {
      return false;
    }
  }

  function getVault() {
    if (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function') {
      return global.GrammarData.ensureFullVocabVault();
    }
    return (global.GrammarData && global.GrammarData.vocabVault) || { words: [], verbs: [], idioms: [], synonyms: [], antonyms: [], categories: [] };
  }

  function isSimpleAlphaWord(w) {
    return typeof w === 'string' && /^[A-Za-z]{3,14}$/.test(w.trim());
  }

  /** Builds and caches compact pool slices once per vault load to cut RAM/CPU spikes on mobile. */
  function getPoolCache(vault) {
    const wordsLen = (vault.words && vault.words.length) || 0;
    if (_poolCache && _poolCache.wordsLen === wordsLen) return _poolCache;

    const wordsAll = (vault.words || []).filter((w) => w && w.word && w.meaningHi);
    const starter = [];
    const spellingEasy = [];
    const dailyLife = [];
    const oxford = [];
    const newspaper = [];
    const midAlpha = [];
    const trickyExtra = [];

    for (let i = 0; i < wordsAll.length; i += 1) {
      const w = wordsAll[i];
      const txt = String(w.word).trim();
      const alpha = isSimpleAlphaWord(txt);
      const len = txt.length;
      if (alpha && len <= 6 && starter.length < 1800) starter.push(w);
      if (alpha && len >= 4 && len <= 7 && spellingEasy.length < 1800) spellingEasy.push(w);
      if (alpha && len >= 5 && len <= 10 && midAlpha.length < 1800) midAlpha.push(w);
      if (alpha && len >= 8 && len <= 12 && trickyExtra.length < 800) trickyExtra.push(w);
      if (alpha && dailyLife.length < 1200 && /Home|Food|Kitchen|Travel|Health|Body|Clothes|Animals|Colours|Family|School/i.test(w.category || '')) {
        dailyLife.push(w);
      }
      if (w.flags) {
        if (oxford.length < 1500 && w.flags.includes('Oxford 3000')) oxford.push(w);
        if (newspaper.length < 1500 && w.flags.includes('Newspaper & Editorial')) newspaper.push(w);
      }
    }

    const verbsAll = (vault.verbs || []).filter((v) => v && v.v1 && v.v2 && v.v3 && v.meaningHi);
    const verbsSimple = verbsAll.filter((v) => isSimpleAlphaWord(v.v1) && v.v1.length <= 6);
    const verbsIrreg = verbsAll.filter((v) => /Irregular/i.test(v.type || ''));
    const idiomsAll = (vault.idioms || []).filter((x) => x && x.en && x.meaningHi);
    const synAll = (vault.synonyms || []).filter((s) => s && s.word && s.meaningHi && Array.isArray(s.synonyms) && s.synonyms.length && Array.isArray(s.antonyms) && s.antonyms.length);

    _poolCache = {
      wordsLen,
      wordsAll,
      starter,
      spellingEasy,
      dailyLife,
      oxford,
      newspaper,
      midAlpha,
      tricky: TRICKY_SPELL_WORDS.concat(trickyExtra),
      verbsAll,
      verbsSimple: verbsSimple.length >= 6 ? verbsSimple : FALLBACK_VERBS,
      verbsIrreg: verbsIrreg.length >= 6 ? verbsIrreg : FALLBACK_VERBS,
      idiomsAll,
      synAll
    };
    return _poolCache;
  }

  function maskWord(word) {
    const clean = String(word).trim();
    const chars = clean.split('');
    const len = chars.length;
    const targetHoles = len <= 4 ? 1 : (len <= 7 ? 2 : 3);
    const idxs = [];
    for (let i = 1; i < len && idxs.length < targetHoles; i += 1) {
      if (/[aeiou]/i.test(chars[i]) || i === Math.floor(len / 2)) idxs.push(i);
    }
    for (let i = 1; i < len && idxs.length < targetHoles; i += 1) {
      if (!idxs.includes(i)) idxs.push(i);
    }
    idxs.sort((a, b) => a - b);
    return {
      masked: chars.map((ch, i) => (idxs.includes(i) ? '_' : ch)).join(' '),
      missing: idxs.map((i) => chars[i].toLowerCase()),
      holeIdxs: idxs
    };
  }

  function pickRandomSlice(U, arr, count) {
    if (!arr || !arr.length) return [];
    if (arr.length <= count) return U.shuffleArray(arr);
    const out = [];
    const seen = new Set();
    const maxTries = count * 4;
    let tries = 0;
    while (out.length < count && tries < maxTries) {
      tries += 1;
      const idx = Math.floor(Math.random() * arr.length);
      if (seen.has(idx)) continue;
      seen.add(idx);
      out.push(arr[idx]);
    }
    return out;
  }

  function samplePool(U, unit, st, vault) {
    const cache = getPoolCache(vault);
    const track = st.track || 'beginner';
    const custom = st.customCats || [];

    if (track === 'custom' && custom.length) {
      const catSet = new Set(custom);
      const wantCore3000 = catSet.has('Core 3000') || catSet.has('Oxford 3000');
      const wantNews = catSet.has('Newspaper & Editorial');
      const wantVerbs = catSet.has('Verbs V1–V3');
      const wantIdioms = catSet.has('Idioms & Proverbs');
      const wantSyns = catSet.has('Synonyms & Antonyms');

      const cw = [];
      for (let i = 0; i < cache.wordsAll.length && cw.length < 400; i += 1) {
        const w = cache.wordsAll[i];
        if (catSet.has(w.category) || (wantCore3000 && w.flags && w.flags.includes('Oxford 3000')) || (wantNews && w.flags && w.flags.includes('Newspaper & Editorial'))) {
          cw.push(w);
        }
      }
      const wPool = cw.length >= 8 ? pickRandomSlice(U, cw, 120) : pickRandomSlice(U, cache.starter.length ? cache.starter : cache.wordsAll, 60);
      return {
        words: wPool,
        verbs: pickRandomSlice(U, wantVerbs ? cache.verbsAll : (cache.verbsAll.length >= 4 ? cache.verbsAll : FALLBACK_VERBS), 60),
        idioms: pickRandomSlice(U, cache.idiomsAll, 40),
        syns: pickRandomSlice(U, cache.synAll, 40),
        onlyVerbs: wantVerbs && cw.length < 4 && !wantIdioms && !wantSyns,
        onlyIdioms: wantIdioms && cw.length < 4 && !wantVerbs && !wantSyns,
        onlySyns: wantSyns && cw.length < 4 && !wantVerbs && !wantIdioms
      };
    }

    let poolWords = cache.starter;
    const pool = unit.pool;
    if (pool === 'spelling-easy') poolWords = cache.spellingEasy;
    else if (pool === 'daily' || pool === 'daily-life') poolWords = cache.dailyLife;
    else if (pool === 'oxford') poolWords = cache.oxford;
    else if (pool === 'newspaper') poolWords = cache.newspaper;
    else if (pool === 'spelling-tricky') poolWords = cache.tricky;
    else if (track === 'intermediate') poolWords = cache.midAlpha;
    else if (track === 'exam') poolWords = cache.oxford.length >= 20 ? cache.oxford.concat(cache.newspaper) : cache.midAlpha;

    if (!poolWords || poolWords.length < 20) poolWords = cache.starter.length >= 20 ? cache.starter : cache.wordsAll;
    const useIrreg = pool === 'verbs-irregular';
    const poolVerbs = useIrreg ? cache.verbsIrreg : (track === 'beginner' ? cache.verbsSimple : cache.verbsAll);

    return {
      words: pickRandomSlice(U, poolWords, 120),
      verbs: pickRandomSlice(U, poolVerbs.length >= 6 ? poolVerbs : FALLBACK_VERBS, 60),
      idioms: pickRandomSlice(U, cache.idiomsAll, 40),
      syns: pickRandomSlice(U, cache.synAll, 40),
      onlyVerbs: false,
      onlyIdioms: false,
      onlySyns: false
    };
  }

  function buildLessonQuestions(U, unit, st, isRefill) {
    const vault = getVault();
    const pools = samplePool(U, unit, st, vault);
    const qTotal = isRefill ? 3 : 8;
    let types = isRefill
      ? ['meaning-mcq', 'match-pairs', 'letter-scramble']
      : unit.types.slice();
    if (st.track === 'custom') {
      if (pools.onlyVerbs) types = ['verb-forms', 'match-pairs', 'missing-spell', 'letter-scramble'];
      else if (pools.onlyIdioms) types = ['idiom-mcq', 'match-pairs'];
      else if (pools.onlySyns) types = ['syn-ant', 'match-pairs'];
      else if (st.customCats.includes('Verbs V1–V3') && !types.includes('verb-forms')) types.push('verb-forms');
    }

    const qs = [];
    const usedWords = new Set();

    function pickWord(requireAlpha, maxLen) {
      const cand = pools.words.find((w) => {
        const key = String(w.word).toLowerCase();
        if (usedWords.has(key)) return false;
        if (requireAlpha && !isSimpleAlphaWord(w.word)) return false;
        if (maxLen && String(w.word).trim().length > maxLen) return false;
        return true;
      });
      const chosen = cand || pools.words.find((w) => !requireAlpha || isSimpleAlphaWord(w.word)) || TRICKY_SPELL_WORDS[Math.floor(Math.random() * TRICKY_SPELL_WORDS.length)];
      usedWords.add(String(chosen.word).toLowerCase());
      return chosen;
    }

    for (let i = 0; i < qTotal; i += 1) {
      const t = types[i % types.length];

      if (t === 'verb-forms' && pools.verbs.length >= 4) {
        const v = pools.verbs[i % pools.verbs.length];
        const ans = v.v2 + ' · ' + v.v3;
        const dist = U.shuffleArray(pools.verbs.filter((x) => x.v1 !== v.v1 && (x.v2 + ' · ' + x.v3) !== ans))
          .slice(0, 3)
          .map((x) => x.v2 + ' · ' + x.v3);
        while (dist.length < 3) dist.push(v.v1 + 'ed · ' + v.v1 + 'ed');
        qs.push({
          type: 'verb-forms',
          promptEn: 'Choose V2 · V3 for verb "' + v.v1 + '"',
          promptHi: 'क्रिया "' + v.v1 + '" (' + cleanMeaning(v.meaningHi) + ') का सही V2 व V3 रूप चुनें',
          speakEn: v.v1,
          speakHi: cleanMeaning(v.meaningHi),
          badge: '⚡ Verb Forms',
          answer: ans,
          options: U.shuffleArray([ans].concat(dist.slice(0, 3))),
          explainEn: v.v1 + ' → ' + v.v2 + ' → ' + v.v3 + ' (' + (v.type || 'Verb') + ')',
          explainHi: v.exampleHi || (cleanMeaning(v.meaningHi) + ': ' + v.v1 + ' / ' + v.v2 + ' / ' + v.v3),
          reviewItem: { word: v.v1, frontEn: v.v1 + ' / ' + v.v2 + ' / ' + v.v3, meaningHi: cleanMeaning(v.meaningHi), cat: 'Verb Forms' }
        });
      } else if (t === 'syn-ant' && pools.syns.length >= 4) {
        const s = pools.syns[i % pools.syns.length];
        const askAnt = i % 2 === 1;
        const ans = askAnt ? s.antonyms[0] : s.synonyms[0];
        const dist = U.shuffleArray(pools.syns.filter((x) => x.word !== s.word)).slice(0, 3).map((x) => askAnt ? x.antonyms[0] : x.synonyms[0]);
        const hi = cleanMeaning(s.meaningHi);
        qs.push({
          type: 'syn-ant',
          promptEn: 'Pick the ' + (askAnt ? 'ANTONYM (Opposite)' : 'SYNONYM (Similar)') + ' of "' + s.word + '"',
          promptHi: '"' + s.word + '" (' + hi + ') का सही ' + (askAnt ? 'विलोम' : 'समानार्थी') + ' चुनें',
          speakEn: s.word,
          speakHi: hi,
          badge: askAnt ? '↔ Antonym' : '≈ Synonym',
          answer: ans,
          options: U.shuffleArray([ans].concat(dist)),
          explainEn: 'Synonyms: ' + s.synonyms.slice(0, 3).join(', ') + ' | Antonyms: ' + s.antonyms.slice(0, 2).join(', '),
          explainHi: hi,
          reviewItem: { word: s.word, frontEn: s.word + ' (' + (askAnt ? 'opp: ' : 'syn: ') + ans + ')', meaningHi: hi, cat: 'Synonyms & Antonyms' }
        });
      } else if (t === 'idiom-mcq' && pools.idioms.length >= 4) {
        const idm = pools.idioms[i % pools.idioms.length];
        const idmHi = cleanMeaning(idm.meaningHi);
        const dist = U.shuffleArray(pools.idioms.filter((x) => x.en !== idm.en)).slice(0, 3).map((x) => cleanMeaning(x.meaningHi));
        qs.push({
          type: 'idiom-mcq',
          promptEn: 'What does this idiom mean? "' + idm.en + '"',
          promptHi: 'मुहावरे "' + idm.en + '" का सही भावार्थ चुनें',
          speakEn: idm.en,
          speakHi: idmHi,
          badge: '💎 Idiom',
          answer: idmHi,
          options: U.shuffleArray([idmHi].concat(dist)),
          explainEn: idm.exampleEn || idm.en,
          explainHi: idm.exampleHi || idmHi,
          reviewItem: { word: idm.en, frontEn: idm.en, meaningHi: idmHi, cat: 'Idioms' }
        });
      } else if (t === 'missing-spell') {
        const w = pickWord(true, 12);
        const info = maskWord(w.word);
        const hi = cleanMeaning(w.meaningHi);
        qs.push({
          type: 'missing-spell',
          word: w.word.toLowerCase(),
          displayWord: w.word,
          masked: info.masked,
          promptEn: 'Type the complete correct spelling:',
          promptHi: 'हिंदी अर्थ: "' + hi + '" — पूरी सही अंग्रेज़ी स्पेलिंग लिखें',
          speakEn: w.word,
          speakHi: hi,
          badge: '🔤 Spelling Fill',
          answer: w.word.toLowerCase(),
          explainEn: w.exampleEn || w.word,
          explainHi: (w.pronHi ? 'उच्चारण: ' + w.pronHi + ' · ' : '') + hi,
          reviewItem: { word: w.word, frontEn: w.word, meaningHi: hi, pronHi: w.pronHi || '', cat: w.category || 'Spelling' }
        });
      } else if (t === 'letter-scramble') {
        const w = pickWord(true, st.track === 'beginner' ? 7 : 9);
        const hi = cleanMeaning(w.meaningHi);
        const letters = w.word.toLowerCase().split('');
        const shuffled = U.shuffleArray(letters);
        if (shuffled.join('') === letters.join('') && letters.length > 2) shuffled.reverse();
        qs.push({
          type: 'letter-scramble',
          word: w.word.toLowerCase(),
          displayWord: w.word,
          letters: shuffled,
          promptEn: 'Tap the letters in order to spell:',
          promptHi: 'अक्षरों को सही क्रम में जोड़ें — अर्थ: "' + hi + '"',
          speakEn: w.word,
          speakHi: hi,
          badge: '🧩 Letter Tiles',
          answer: w.word.toLowerCase(),
          explainEn: w.exampleEn || w.word,
          explainHi: (w.pronHi ? 'उच्चारण: ' + w.pronHi + ' · ' : '') + hi,
          reviewItem: { word: w.word, frontEn: w.word, meaningHi: hi, pronHi: w.pronHi || '', cat: w.category || 'Spelling' }
        });
      } else if (t === 'audio-listen') {
        const w = pickWord(true, 12);
        const hi = cleanMeaning(w.meaningHi);
        const dist = U.shuffleArray(pools.words.filter((x) => x.word.toLowerCase() !== w.word.toLowerCase() && isSimpleAlphaWord(x.word)))
          .slice(0, 3)
          .map((x) => x.word);
        while (dist.length < 3) dist.push(TRICKY_SPELL_WORDS[dist.length].word);
        qs.push({
          type: 'audio-listen',
          promptEn: 'Listen carefully and tap the word you hear:',
          promptHi: 'ध्यान से सुनें और सही अंग्रेज़ी शब्द चुनें (संकेत चाहिए तो Hint दबाएँ)',
          speakEn: w.word,
          speakHi: hi,
          hintHi: hi,
          badge: '🎧 Listen & Pick',
          answer: w.word,
          options: U.shuffleArray([w.word].concat(dist)),
          explainEn: w.word + ' — ' + (w.exampleEn || ''),
          explainHi: hi,
          reviewItem: { word: w.word, frontEn: w.word, meaningHi: hi, pronHi: w.pronHi || '', cat: w.category || 'Listening' }
        });
      } else if (t === 'match-pairs') {
        const pairs = [];
        const useVerbPairs = (unit.pool === 'verbs-core' || unit.pool === 'verbs-irregular' || pools.onlyVerbs) && pools.verbs.length >= 4;
        if (useVerbPairs) {
          U.shuffleArray(pools.verbs).slice(0, 4).forEach((v) => {
            pairs.push({ id: v.v1, left: v.v1, right: v.v2 + ' / ' + v.v3 });
          });
        } else {
          U.shuffleArray(pools.words).filter((x) => x.meaningHi).slice(0, 4).forEach((w) => {
            pairs.push({ id: w.word, left: w.word, right: cleanMeaning(w.meaningHi).split('/')[0].trim() });
          });
        }
        qs.push({
          type: 'match-pairs',
          promptEn: useVerbPairs ? 'Match each V1 Verb to its V2 / V3 pair:' : 'Match each English word to its Hindi meaning:',
          promptHi: useVerbPairs ? 'बाएँ V1 क्रिया को दाएँ सही V2 / V3 जोड़े से मिलाएँ' : 'बाएँ अंग्रेज़ी शब्द को दाएँ सही हिंदी अर्थ से मिलाएँ',
          badge: '🔗 Match Pairs',
          pairs,
          explainEn: pairs.map((p) => p.left + ' = ' + p.right).join(' · '),
          explainHi: 'सभी 4 जोड़ियाँ सही मिलाने पर यह प्रश्न पूरा होता है!',
          reviewItem: pairs[0] ? { word: pairs[0].left, frontEn: pairs[0].left, meaningHi: pairs[0].right, cat: 'Match Pairs' } : null
        });
      } else {
        const w = pickWord(false, 0);
        const hi = cleanMeaning(w.meaningHi);
        const dist = U.shuffleArray(pools.words.filter((x) => x.word !== w.word && cleanMeaning(x.meaningHi) !== hi))
          .slice(0, 3)
          .map((x) => cleanMeaning(x.meaningHi));
        qs.push({
          type: 'meaning-mcq',
          promptEn: 'Select the correct Hindi meaning of "' + w.word + '"',
          promptHi: '"' + w.word + '"' + (w.pronHi ? ' (' + w.pronHi + ')' : '') + ' का सही हिंदी अर्थ चुनें',
          speakEn: w.word,
          speakHi: hi,
          badge: '📖 Meaning',
          answer: hi,
          options: U.shuffleArray([hi].concat(dist)),
          explainEn: w.exampleEn || w.word,
          explainHi: w.exampleHi || hi,
          reviewItem: { word: w.word, frontEn: w.word, meaningHi: hi, pronHi: w.pronHi || '', cat: w.category || 'Vocab' }
        });
      }
    }
    return qs;
  }

  function renderWordPathQuest(arena) {
    const U = global.GrammarUtils;
    const vault = getVault();
    let st = loadState();
    let screen = 'path';
    let activeUnit = null;
    let questions = [];
    let qIdx = 0;
    let correctCount = 0;
    let combo = 0;
    let maxCombo = 0;
    let sessionXp = 0;
    let wrongItems = [];
    let isRefillMode = false;
    let startedAt = 0;
    let customSearch = '';
    let showCustomDrawer = false;

    const root = U.el('div', { class: 'dq-root', id: 'wordpath-quest-root' });
    arena.appendChild(root);

    function syncProgressXp(pts) {
      if (!pts) return;
      if (global.GrammarProgress && global.GrammarProgress.addXp) global.GrammarProgress.addXp(pts);
      if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) global.GrammarProgress.recordDailyActivity('games', 1);
      if (global.GrammarProgress && global.GrammarProgress.recordStudyToday) global.GrammarProgress.recordStudyToday();
    }

    function heartsStr(n) {
      return '❤️'.repeat(Math.max(0, n)) + '🤍'.repeat(Math.max(0, MAX_HEARTS - n));
    }

    function timeToNextHeart() {
      if (st.hearts >= MAX_HEARTS) return '';
      const rem = Math.max(1, Math.ceil((HEART_REFILL_MS - (Date.now() - Number(st.heartUpdatedAt || Date.now()))) / 60000));
      return rem + 'm';
    }

    function isUnlocked(idx) {
      if (st.unlockAll || idx === 0) return true;
      return Boolean(st.completed[UNITS[idx - 1].id]);
    }

    function startLesson(unit, refill) {
      st = loadState();
      if (!refill && st.hearts <= 0) {
        screen = 'refill';
        render();
        return;
      }
      activeUnit = unit || UNITS[0];
      isRefillMode = Boolean(refill);
      questions = buildLessonQuestions(U, activeUnit, st, isRefillMode);
      qIdx = 0;
      correctCount = 0;
      combo = 0;
      maxCombo = 0;
      sessionXp = 0;
      wrongItems = [];
      startedAt = Date.now();
      screen = 'lesson';
      render();
    }

    function renderStatsHeader() {
      const pStreak = (global.GrammarProgress && global.GrammarProgress.getStreakDays) ? global.GrammarProgress.getStreakDays() : 0;
      const pct = Math.min(100, Math.round((st.dailyXp / Math.max(10, st.dailyGoal)) * 100));
      const completedCount = Object.keys(st.completed).length;
      const bar = U.el('div', { class: 'dq-stats-bar' }, [
        U.el('div', { class: 'dq-stat-pill dq-pill-heart', title: 'Hearts auto-refill 1 every 15 min' }, [
          U.el('span', { id: 'dq-hearts-count', text: '❤️ ' + st.hearts + '/' + MAX_HEARTS }),
          st.hearts < MAX_HEARTS ? U.el('small', { text: ' (+1 in ' + timeToNextHeart() + ')' }) : null
        ]),
        U.el('div', { class: 'dq-stat-pill dq-pill-xp', text: '⚡ ' + st.dailyXp + '/' + st.dailyGoal + ' XP' }),
        U.el('div', { class: 'dq-stat-pill dq-pill-streak', text: '🔥 ' + pStreak + 'd Streak' }),
        U.el('div', { class: 'dq-stat-pill dq-pill-gem', text: '💎 ' + st.gems }),
        U.el('div', { class: 'dq-stat-pill', text: '🏆 ' + completedCount + '/' + UNITS.length })
      ]);
      const goalRow = U.el('div', { class: 'dq-goal-row' }, [
        U.el('div', { class: 'dq-goal-track' }, [
          U.el('div', { class: 'dq-goal-fill', style: 'width:' + pct + '%;' })
        ]),
        U.el('div', { class: 'dq-goal-btns' }, [30, 50, 100].map((g) => U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (st.dailyGoal === g ? 'btn-primary' : 'btn-outline'),
          text: g + ' XP',
          onClick: () => { st.dailyGoal = g; saveState(st); render(); }
        })))
      ]);
      return U.el('div', { class: 'dq-header-card' }, [bar, goalRow]);
    }

    function renderTrackBar() {
      const wrap = U.el('div', { class: 'dq-track-wrap' });
      const row = U.el('div', { class: 'dq-track-row' });
      [
        ['beginner', '🌱 Beginner'],
        ['intermediate', '🚀 Intermediate'],
        ['exam', '🎯 Exam (Core 3000/News)'],
        ['custom', '🎛️ Custom Category (' + st.customCats.length + ')']
      ].forEach(([id, lbl]) => {
        row.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (st.track === id ? 'btn-primary' : 'btn-outline'),
          'data-dq-track': id,
          text: lbl,
          onClick: () => {
            st.track = id;
            showCustomDrawer = id === 'custom';
            saveState(st);
            render();
          }
        }));
      });
      row.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (st.unlockAll ? 'btn-amber' : 'btn-outline'),
        id: 'dq-unlock-toggle',
        text: st.unlockAll ? '🔓 All Levels Open' : '🔒 Guided Path',
        onClick: () => { st.unlockAll = !st.unlockAll; saveState(st); render(); }
      }));
      wrap.appendChild(row);

      if (st.track === 'custom' && showCustomDrawer) {
        const drawer = U.el('div', { class: 'dq-custom-drawer', id: 'dq-custom-drawer' });
        const sInp = U.el('input', {
          type: 'search',
          class: 'input-field',
          style: 'max-width:260px; min-height:36px; padding:4px 10px;',
          value: customSearch,
          placeholder: 'Filter categories (AI, Food, Verbs...)'
        });
        const specialPools = ['Verbs V1–V3', 'Core 3000', 'Newspaper & Editorial', 'Idioms & Proverbs', 'Synonyms & Antonyms'];
        const allCats = specialPools.concat((vault.categories || []).filter((c) => !specialPools.includes(c)));
        const chipsBox = U.el('div', { class: 'dq-cat-chips' });

        function paintChips() {
          chipsBox.innerHTML = '';
          const ql = customSearch.trim().toLowerCase();
          const shown = allCats.filter((c) => !ql || c.toLowerCase().includes(ql)).slice(0, 42);
          shown.forEach((cat) => {
            const active = st.customCats.includes(cat);
            chipsBox.appendChild(U.el('button', {
              type: 'button',
              class: 'dq-cat-chip' + (active ? ' is-active' : ''),
              text: (active ? '✓ ' : '+ ') + cat,
              onClick: () => {
                if (active) st.customCats = st.customCats.filter((x) => x !== cat);
                else st.customCats = st.customCats.concat([cat]);
                saveState(st);
                render();
              }
            }));
          });
        }
        sInp.addEventListener('input', () => { customSearch = sInp.value || ''; paintChips(); });
        paintChips();
        drawer.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between;' }, [
          U.el('strong', { style: 'font-size:0.84rem;', text: 'Select 1 or more pools from 267,753+ entries:' }),
          sInp
        ]));
        drawer.appendChild(chipsBox);
        wrap.appendChild(drawer);
      }
      return wrap;
    }

    function renderPath() {
      root.appendChild(renderStatsHeader());
      root.appendChild(renderTrackBar());

      if (st.hearts <= 0) {
        root.appendChild(U.el('div', { class: 'dq-refill-banner' }, [
          U.el('span', { lang: 'hi', text: '💔 अभी Hearts ख़त्म हो गए हैं — 3 आसान सवाल हल करके तुरंत Hearts रीफ़िल करें!' }),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '❤️ Practice to Refill Hearts', onClick: () => startLesson(UNITS[0], true) })
        ]));
      }

      const pathWrap = U.el('div', { class: 'dq-path-wrap', id: 'dq-level-path' });
      UNITS.forEach((u, idx) => {
        const unlocked = isUnlocked(idx);
        const info = st.completed[u.id] || null;
        const offsetClass = idx % 4 === 1 ? 'dq-off-right' : (idx % 4 === 3 ? 'dq-off-left' : 'dq-off-mid');
        const stars = info ? ('⭐'.repeat(info.stars) + '☆'.repeat(3 - info.stars)) : '';
        pathWrap.appendChild(U.el('button', {
          type: 'button',
          class: 'dq-node ' + offsetClass + (info ? ' is-done' : (unlocked ? ' is-open' : ' is-locked')),
          'data-dq-unit': u.id,
          disabled: !unlocked,
          onClick: () => startLesson(u, false)
        }, [
          U.el('div', { class: 'dq-node-circle' }, [
            U.el('span', { class: 'dq-node-icon', text: unlocked ? u.icon : '🔒' })
          ]),
          U.el('div', { class: 'dq-node-meta' }, [
            U.el('div', { class: 'dq-node-num', text: 'UNIT ' + u.num + (stars ? ' · ' + stars : '') }),
            U.el('div', { class: 'dq-node-title', text: u.titleEn }),
            U.el('div', { lang: 'hi', class: 'dq-node-hi', text: u.titleHi + (info ? ' · Best ' + info.bestPct + '%' : '') })
          ])
        ]));
      });
      root.appendChild(pathWrap);

      if (st.hearts < MAX_HEARTS && st.hearts > 0) {
        root.appendChild(U.el('div', { style: 'text-align:center; margin-top:8px;' }, [
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '❤️ Practice 3 Quick Qs to Refill Hearts', onClick: () => startLesson(UNITS[0], true) })
        ]));
      }
    }

    function renderRefillPrompt() {
      root.appendChild(renderStatsHeader());
      root.appendChild(U.el('div', { class: 'dq-card-center' }, [
        U.el('div', { style: 'font-size:3rem;', text: '💔' }),
        U.el('h3', { text: 'Out of Hearts! / Hearts समाप्त हो गए' }),
        U.el('p', { lang: 'hi', style: 'color:var(--text-secondary);', text: 'कोई बात नहीं! 3 आसान अभ्यास प्रश्न हल करें और तुरंत 5 Hearts वापस पाएँ — या ' + timeToNextHeart() + ' में +1 अपने-आप जुड़ेगा।' }),
        U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:12px;' }, [
          U.el('button', { type: 'button', class: 'btn btn-primary', id: 'dq-start-refill-btn', text: '❤️ Start Heart Refill (3 Qs)', onClick: () => startLesson(UNITS[0], true) }),
          U.el('button', { type: 'button', class: 'btn btn-outline', text: '← Back to Path', onClick: () => { screen = 'path'; render(); } })
        ])
      ]));
    }

    function renderLesson() {
      const q = questions[qIdx];
      if (!q) { finishLesson(); return; }
      const pct = Math.round((qIdx / questions.length) * 100);

      root.appendChild(U.el('div', { class: 'dq-lesson-top' }, [
        U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '✕ Exit', onClick: () => { screen = 'path'; render(); } }),
        U.el('div', { class: 'dq-prog-track' }, [U.el('div', { class: 'dq-prog-fill', style: 'width:' + pct + '%;' })]),
        combo >= 2 ? U.el('span', { class: 'dq-combo-chip', text: '🔥 ' + combo + '×' }) : null,
        U.el('span', { class: 'dq-hearts-inline', id: 'dq-lesson-hearts', text: isRefillMode ? '❤️ Refill' : heartsStr(st.hearts) })
      ]));

      const qCard = U.el('div', { class: 'dq-q-card' });
      qCard.appendChild(U.el('div', { class: 'dq-q-head' }, [
        U.el('span', { class: 'badge badge-primary', text: q.badge + ' · ' + (qIdx + 1) + '/' + questions.length }),
        q.speakEn ? U.el('div', { style: 'display:flex; gap:6px;' }, [
          U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '🔊 1×', onClick: () => U.speakEnglish(q.speakEn, { rate: 0.95 }) }),
          U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '🐢 0.7×', onClick: () => U.speakEnglish(q.speakEn, { rate: 0.7 }) })
        ]) : null
      ]));
      qCard.appendChild(U.el('h3', { class: 'dq-q-title', text: q.promptEn }));
      qCard.appendChild(U.el('p', { lang: 'hi', class: 'dq-q-hi', text: q.promptHi }));

      const body = U.el('div', { class: 'dq-q-body' });
      const fbHost = U.el('div', { class: 'dq-fb-host', id: 'dq-feedback-box', hidden: true });
      let answered = false;

      function completeStep(isOk, detailText) {
        if (answered) return;
        answered = true;
        if (isOk) {
          correctCount += 1;
          combo += 1;
          maxCombo = Math.max(maxCombo, combo);
          const pts = 5 + (combo >= 3 ? 2 : 0);
          sessionXp += pts;
          st.xp += pts;
          st.dailyXp += pts;
          if (U.playSfx) U.playSfx('correct');
        } else {
          combo = 0;
          if (!isRefillMode) {
            st.hearts = Math.max(0, st.hearts - 1);
            st.heartUpdatedAt = Date.now();
          }
          if (q.reviewItem) wrongItems.push(q.reviewItem);
          if (U.playSfx) U.playSfx('wrong');
        }
        saveState(st);
        const hEl = document.getElementById('dq-lesson-hearts');
        if (hEl && !isRefillMode) hEl.textContent = heartsStr(st.hearts);

        fbHost.hidden = false;
        fbHost.className = 'dq-fb-host ' + (isOk ? 'is-ok' : 'is-bad');
        fbHost.innerHTML = '';
        fbHost.appendChild(U.el('div', { class: 'dq-fb-title', text: isOk ? ('✅ Awesome! / शानदार!' + (combo >= 2 ? ' · 🔥 ' + combo + ' Combo!' : '')) : '❌ Not quite! / फिर से सीखें:' }));
        if (detailText) fbHost.appendChild(U.el('div', { class: 'dq-fb-detail', text: detailText }));
        fbHost.appendChild(U.el('div', { lang: 'hi', class: 'dq-fb-hi', text: q.explainHi || q.explainEn || '' }));
        const nextBtn = U.el('button', {
          type: 'button',
          class: 'btn ' + (isOk ? 'btn-secondary' : 'btn-danger'),
          id: 'dq-continue-btn',
          text: (!isRefillMode && st.hearts <= 0) ? 'Refill Hearts →' : (qIdx + 1 >= questions.length ? 'Finish Lesson 🎉' : 'Continue →'),
          onClick: () => {
            if (!isRefillMode && st.hearts <= 0) { screen = 'refill'; render(); return; }
            qIdx += 1;
            if (qIdx >= questions.length) finishLesson();
            else render();
          }
        });
        fbHost.appendChild(nextBtn);
        setTimeout(() => { if (nextBtn.focus) nextBtn.focus(); }, 40);
      }

      if (q.type === 'meaning-mcq' || q.type === 'verb-forms' || q.type === 'syn-ant' || q.type === 'idiom-mcq' || q.type === 'audio-listen') {
        if (q.type === 'audio-listen') {
          body.appendChild(U.el('div', { class: 'dq-audio-hero' }, [
            U.el('button', { type: 'button', class: 'btn btn-primary', text: '🔊 Play Audio Word', onClick: () => U.speakEnglish(q.speakEn, { rate: 0.92 }) }),
            U.el('button', { type: 'button', class: 'btn btn-outline', text: '💡 Meaning Hint', onClick: (ev) => { ev.currentTarget.textContent = 'अर्थ: ' + (q.hintHi || '—'); } })
          ]));
        }
        const grid = U.el('div', { class: 'dq-opt-grid' });
        q.options.forEach((opt) => {
          const b = U.el('button', { type: 'button', class: 'option-btn dq-opt-btn', text: opt });
          b.addEventListener('click', () => {
            if (answered) return;
            const ok = opt === q.answer;
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            if (!ok) {
              grid.querySelectorAll('.dq-opt-btn').forEach((x) => { if (x.textContent === q.answer) x.classList.add('is-correct'); });
            }
            completeStep(ok, 'Correct Answer: ' + q.answer + (q.explainEn ? ' · ' + q.explainEn : ''));
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
      } else if (q.type === 'missing-spell') {
        body.appendChild(U.el('div', { class: 'dq-masked-word', text: q.masked }));
        const inp = U.el('input', { type: 'text', class: 'input-field dq-spell-input', id: 'dq-spell-input', placeholder: 'Type full spelling / पूरी वर्तनी लिखें...', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });
        const checkBtn = U.el('button', { type: 'button', class: 'btn btn-primary', id: 'dq-check-btn', text: 'Check ✓' });
        const submit = () => {
          if (answered) return;
          const val = String(inp.value || '').trim().toLowerCase();
          if (!val) { U.toast('Type the spelling first / पहले वर्तनी लिखें', 'info'); return; }
          completeStep(val === q.answer, 'Your spelling: ' + val + '  |  Correct: ' + q.displayWord);
        };
        checkBtn.addEventListener('click', submit);
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
        body.appendChild(U.el('div', { class: 'dq-spell-row' }, [inp, checkBtn]));
      } else if (q.type === 'letter-scramble') {
        const pool = q.letters.map((ch, idx) => ({ id: idx, ch }));
        const chosen = [];
        const slotRow = U.el('div', { class: 'dq-tile-slot', id: 'dq-tile-slot' });
        const bankRow = U.el('div', { class: 'dq-tile-bank', id: 'dq-tile-bank' });

        function paintTiles() {
          slotRow.innerHTML = '';
          if (!chosen.length) slotRow.appendChild(U.el('span', { class: 'dq-tile-placeholder', text: 'Tap letters below...' }));
          chosen.forEach((o, i) => {
            slotRow.appendChild(U.el('button', {
              type: 'button', class: 'dq-letter-tile is-chosen', text: o.ch.toUpperCase(),
              onClick: () => { if (answered) return; chosen.splice(i, 1); pool.push(o); paintTiles(); }
            }));
          });
          bankRow.innerHTML = '';
          pool.forEach((o, i) => {
            bankRow.appendChild(U.el('button', {
              type: 'button', class: 'dq-letter-tile', text: o.ch.toUpperCase(),
              onClick: () => { if (answered) return; pool.splice(i, 1); chosen.push(o); paintTiles(); }
            }));
          });
        }
        paintTiles();
        const checkBtn = U.el('button', {
          type: 'button', class: 'btn btn-primary', id: 'dq-check-btn', text: 'Check Word ✓',
          onClick: () => {
            if (answered) return;
            const built = chosen.map((x) => x.ch).join('').toLowerCase();
            if (!built) { U.toast('Tap letters first / पहले अक्षर चुनें', 'info'); return; }
            completeStep(built === q.answer, 'Built: ' + built + '  |  Correct: ' + q.displayWord);
          }
        });
        const clearBtn = U.el('button', {
          type: 'button', class: 'btn btn-outline', text: '↺ Clear',
          onClick: () => { if (answered) return; while (chosen.length) pool.push(chosen.pop()); paintTiles(); }
        });
        body.appendChild(slotRow);
        body.appendChild(bankRow);
        body.appendChild(U.el('div', { style: 'display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;' }, [checkBtn, clearBtn]));
      } else if (q.type === 'match-pairs') {
        const leftItems = U.shuffleArray(q.pairs.map((p) => ({ id: p.id, label: p.left })));
        const rightItems = U.shuffleArray(q.pairs.map((p) => ({ id: p.id, label: p.right })));
        const matched = new Set();
        let selL = null;
        let selR = null;
        let hadMistake = false;

        const grid = U.el('div', { class: 'dq-pairs-grid' });
        const colL = U.el('div', { class: 'dq-pairs-col' });
        const colR = U.el('div', { class: 'dq-pairs-col' });

        function syncPairState() {
          colL.querySelectorAll('button').forEach((b) => {
            b.classList.toggle('is-matched', matched.has(b.dataset.pid));
            b.classList.toggle('is-selected', selL === b.dataset.pid);
            b.disabled = matched.has(b.dataset.pid);
          });
          colR.querySelectorAll('button').forEach((b) => {
            b.classList.toggle('is-matched', matched.has(b.dataset.pid));
            b.classList.toggle('is-selected', selR === b.dataset.pid);
            b.disabled = matched.has(b.dataset.pid);
          });
        }
        function tryMatch() {
          if (!selL || !selR) return;
          if (selL === selR) {
            matched.add(selL);
            if (U.playSfx) U.playSfx('correct');
            selL = null; selR = null;
            syncPairState();
            if (matched.size === q.pairs.length) completeStep(!hadMistake, q.explainEn);
          } else {
            hadMistake = true;
            if (U.playSfx) U.playSfx('wrong');
            const bl = Array.from(colL.querySelectorAll('button')).find((b) => b.dataset.pid === selL);
            const br = Array.from(colR.querySelectorAll('button')).find((b) => b.dataset.pid === selR);
            if (bl) bl.classList.add('is-shake');
            if (br) br.classList.add('is-shake');
            setTimeout(() => {
              if (bl) bl.classList.remove('is-shake');
              if (br) br.classList.remove('is-shake');
            }, 350);
            selL = null; selR = null;
            syncPairState();
          }
        }
        leftItems.forEach((it) => {
          colL.appendChild(U.el('button', {
            type: 'button', class: 'dq-pair-btn', 'data-pid': it.id, text: it.label,
            onClick: () => { if (answered || matched.has(it.id)) return; selL = it.id; syncPairState(); tryMatch(); }
          }));
        });
        rightItems.forEach((it) => {
          colR.appendChild(U.el('button', {
            type: 'button', class: 'dq-pair-btn', 'data-pid': it.id, text: it.label,
            onClick: () => { if (answered || matched.has(it.id)) return; selR = it.id; syncPairState(); tryMatch(); }
          }));
        });
        grid.appendChild(colL);
        grid.appendChild(colR);
        body.appendChild(grid);
      }

      qCard.appendChild(body);
      qCard.appendChild(fbHost);
      root.appendChild(qCard);
    }

    function finishLesson() {
      const pct = Math.round((correctCount / Math.max(1, questions.length)) * 100);
      const secs = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      if (isRefillMode) {
        st.hearts = MAX_HEARTS;
        st.heartUpdatedAt = Date.now();
        st.gems += 5;
        sessionXp += 10;
        st.xp += 10;
        st.dailyXp += 10;
        saveState(st);
        syncProgressXp(sessionXp);
      } else {
        const stars = pct >= 90 ? 3 : (pct >= 70 ? 2 : (pct >= 50 ? 1 : 0));
        const bonus = (st.hearts === MAX_HEARTS ? 10 : 0) + (stars === 3 ? 10 : 5);
        sessionXp += bonus;
        st.xp += bonus;
        st.dailyXp += bonus;
        st.gems += stars * 5 + (st.hearts === MAX_HEARTS ? 5 : 0);
        const prev = st.completed[activeUnit.id] || { stars: 0, bestPct: 0, plays: 0 };
        if (pct >= 50 || stars >= 1) {
          st.completed[activeUnit.id] = {
            stars: Math.max(prev.stars, stars || 1),
            bestPct: Math.max(prev.bestPct, pct),
            plays: prev.plays + 1
          };
        }
        saveState(st);
        syncProgressXp(sessionXp);
        if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
          global.GrammarProgress.recordHighScore('game-wordpath-quest', st.xp, maxCombo);
        }
      }
      if (U.playSfx) U.playSfx('milestone');
      screen = 'summary';
      root._summary = { pct, secs, stars: pct >= 90 ? 3 : (pct >= 70 ? 2 : 1) };
      render();
    }

    function renderSummary() {
      const s = root._summary || { pct: 100, secs: 10, stars: 3 };
      const unitIdx = UNITS.findIndex((x) => activeUnit && x.id === activeUnit.id);
      const nextUnit = unitIdx >= 0 && unitIdx + 1 < UNITS.length ? UNITS[unitIdx + 1] : null;
      const card = U.el('div', { class: 'dq-card-center dq-summary-card' }, [
        U.el('div', { style: 'font-size:2.8rem;', text: isRefillMode ? '❤️' : '🏆' }),
        U.el('h2', { text: isRefillMode ? 'Hearts Restored! (5/5)' : (activeUnit.titleEn + ' Complete!') }),
        U.el('div', { class: 'dq-summary-stars', text: isRefillMode ? '❤️❤️❤️❤️❤️' : ('⭐'.repeat(s.stars) + '☆'.repeat(3 - s.stars)) }),
        U.el('div', { class: 'dq-summary-kpis' }, [
          U.el('div', { class: 'dq-kpi', text: '⚡ +' + sessionXp + ' XP' }),
          U.el('div', { class: 'dq-kpi', text: '🎯 ' + s.pct + '% Accuracy' }),
          U.el('div', { class: 'dq-kpi', text: '🔥 Max Combo ' + maxCombo + '×' }),
          U.el('div', { class: 'dq-kpi', text: '⏱️ ' + s.secs + 's' })
        ])
      ]);

      if (wrongItems.length) {
        const wBox = U.el('div', { class: 'dq-weak-box' });
        wBox.appendChild(U.el('strong', { text: 'Review Missed Words (' + wrongItems.length + ') / छूटे शब्द दोहराएँ:' }));
        wrongItems.slice(0, 6).forEach((it) => {
          wBox.appendChild(U.el('div', { class: 'dq-weak-row' }, [
            U.el('span', { text: it.frontEn + ' — ' + it.meaningHi }),
            U.el('button', {
              type: 'button', class: 'btn btn-xs btn-outline', text: '+ SM-2',
              onClick: (ev) => {
                const added = pushSm2Card(it);
                ev.currentTarget.textContent = added ? '✓ Added' : 'Saved';
                ev.currentTarget.disabled = true;
              }
            })
          ]));
        });
        card.appendChild(wBox);
      }

      const actions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin-top:14px;' });
      if (!isRefillMode && nextUnit) {
        actions.appendChild(U.el('button', { type: 'button', class: 'btn btn-primary', text: 'Next Unit: ' + nextUnit.titleEn + ' →', onClick: () => startLesson(nextUnit, false) }));
      }
      actions.appendChild(U.el('button', { type: 'button', class: 'btn btn-outline', text: '↺ Replay', onClick: () => startLesson(activeUnit, isRefillMode) }));
      actions.appendChild(U.el('button', { type: 'button', class: 'btn btn-outline', text: '← Level Path', onClick: () => { screen = 'path'; render(); } }));
      card.appendChild(actions);
      root.appendChild(card);
    }

    function render() {
      root.innerHTML = '';
      if (screen === 'path') renderPath();
      else if (screen === 'refill') renderRefillPrompt();
      else if (screen === 'lesson') renderLesson();
      else if (screen === 'summary') renderSummary();
    }

    render();
  }

  global.GrammarWordPathQuest = {
    renderWordPathQuest,
    UNITS
  };
})(window);
