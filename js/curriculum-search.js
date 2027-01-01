/* ==========================================================================
   GrammarSimulator Studio v3.5.0 — Smart Fuzzy Curriculum Search Engine
   100% Offline, fast pre-indexed search across all 75 Chapters:
   - Exact chapter numbers ("ch 35", "#35", "35")
   - English + Devanagari Hindi titles, summaries & PDF-Style lesson objectives
   - Rich Hinglish / Roman-Hindi & exam grammar topic aliases (all 75 chapters)
   - Phonetic skeleton matching (catches "pasiv", "artical", "narasion", "fonics")
   - Damerau-Levenshtein edit-distance fuzzy match + bigram Dice fallback
   - Returns ranked matches with Match Reason badge + "Did you mean?" hint
   ========================================================================== */
(function (global) {
  'use strict';

  const RECENT_KEY = 'gs_cur_recent_searches_v1';

  const POPULAR_TOPICS = [
    { label: 'Active–Passive', query: 'active passive' },
    { label: '12 Tenses / काल', query: 'tenses' },
    { label: 'Articles (a/an/the)', query: 'articles' },
    { label: 'Prepositions', query: 'prepositions' },
    { label: 'Direct–Indirect', query: 'reported speech' },
    { label: 'Question Tags', query: 'question tags' },
    { label: 'Conditionals', query: 'conditionals' },
    { label: 'Hindi Mistakes', query: 'hindi errors' },
    { label: 'Punctuation', query: 'punctuation' },
    { label: 'Causative Verbs', query: 'causative' },
    { label: 'Idioms / मुहावरे', query: 'idioms' },
    { label: 'Pronunciation / ध्वनि', query: 'pronunciation' },
    { label: 'Syntax Tree', query: 'syntax tree' },
    { label: 'Email & Resume', query: 'email resume' }
  ];

  // Rich English + Hinglish + Hindi + Rule Alias Map (zero missing chapters)
  const CHAPTER_ALIASES = {
    'ch-01-how-to-use': 'guide start zero beginner shuruat kaise padhe roadmap syllabus symbols',
    'ch-02-alphabet': 'alphabet letters abc abcd a-z uppercase lowercase capital small akshar varnmala',
    'ch-03-vowels-consonants': 'vowels consonants swar vyanjan aeiou a e i o u sound letter',
    'ch-04-sounds-pronunciation': 'pronunciation phonics phonemes sounds syllables stress silent letters ucharan dhvani bolna ipa',
    'ch-05-words-word-classes': 'words word classes parts of speech shabd bhed word family act action active activity',
    'ch-06-what-is-sentence': 'sentence vakya kya hai complete thought subject verb capital full stop',
    'ch-07-basic-sentence-building': 'sv svo sov sentence building word order banana saral vakya hindi english order',
    'ch-08-nouns': 'noun nouns sangya proper common collective abstract countable uncountable plural possessive singular',
    'ch-09-pronouns': 'pronoun pronouns sarvnam he she it they we you reflexive demonstrative this that these those relative who',
    'ch-10-articles': 'article articles a an the zero article definite indefinite consonant vowel sound hour honest university',
    'ch-11-determiners': 'determiner determiners quantifiers some any much many few a few little a little each every this that these those',
    'ch-12-adjectives': 'adjective adjectives visheshan describing words order osascomp ing ed degrees',
    'ch-13-adverbs': 'adverb adverbs kriyavisheshan ly manner frequency always never often place time degree',
    'ch-14-verbs-intro': 'verb verbs kriya v1 v2 v3 v4 v5 action state stative linking transitive intransitive regular irregular',
    'ch-15-auxiliaries': 'helping verb auxiliary auxiliaries sahayak kriya be am is are was were do does did have has had contractions',
    'ch-16-modals': 'modal modals can could may might must shall should will would ought to have to permission ability advice',
    'ch-17-prepositions': 'preposition prepositions purvsarg sambandhbodhak in on at under over between among behind into through across since for to from by with',
    'ch-18-conjunctions': 'conjunction conjunctions connector connectors fanboys samuchaybodhak and but or so because although though yet nor',
    'ch-19-interjections': 'interjection interjections wow oh alas discourse markers well actually exclamation',
    'ch-20-sentence-elements': 'subject predicate object complement adjunct direct indirect karta vidhey karm poorak',
    'ch-21-sentence-patterns': 'sentence pattern patterns sv svo svc svoo svoc structure frame dhanche',
    'ch-22-sentence-purpose': 'declarative interrogative imperative exclamatory statement question order command feeling exclamation',
    'ch-23-sentence-structure': 'simple compound complex compound-complex structure sentence types saral sanyukt mishra',
    'ch-24-sv-agreement': 'subject verb agreement sv agreement concordance singular plural either neither each everyone',
    'ch-25-tense-big-picture': 'tense tenses kaal samay time aspect timeline 12 tenses present past future school grammar linguistics',
    'ch-26-present-simple': 'present simple indefinite ta hai ti hai te hain do does s es habit routine daily truth',
    'ch-27-present-other-forms': 'present continuous perfect perfect continuous raha hai rahi hai chuka hai chuki hai se raha hai since for is am are has have been',
    'ch-28-past-forms': 'past simple indefinite continuous perfect raha tha chuka tha gaya tha did was were had been v2 yesterday',
    'ch-29-future-forms': 'future simple continuous perfect will shall going to ga ge gi hoga hogi arrangement timetable',
    'ch-30-tense-contrast': 'tense contrast comparison present perfect vs past simple sequence timeline stative',
    'ch-31-negatives-questions': 'negative question questions question tags tag short answers wh family who what where when why which whose whom how do support inversion',
    'ch-32-non-finite': 'non finite infinitive to v1 bare infinitive gerund participle ing ed',
    'ch-33-gerunds-infinitives': 'gerund infinitive stop remember try forget verb pattern preposition ing',
    'ch-34-phrasal-verbs': 'phrasal verb verbs prepositional particle get up take off look after put off turn on give up separable',
    'ch-35-passive-voice': 'active passive voice active-passive active and passive karmavachya kartrivachya by phrase be v3 object subject voice change',
    'ch-36-reported-speech': 'reported speech indirect direct narration backshift say said told ask pronoun change time shift',
    'ch-37-conditionals': 'conditional conditionals if unless wish only zero first second third mixed shart vakya',
    'ch-38-mood-modality': 'mood modality indicative imperative subjunctive hypothetical epistemic deontic wish were',
    'ch-39-comparison': 'comparison degrees positive comparative superlative taller tallest good better best as as than double comparative',
    'ch-40-phrases': 'phrase phrases vakyansh noun phrase verb phrase adjective adverb prepositional phrase',
    'ch-41-clauses-intro': 'clause clauses upvakya independent dependent main subordinate fragment',
    'ch-42-noun-clauses': 'noun clause sangya upvakya that what whether why it test embedded',
    'ch-43-relative-clauses': 'relative adjective clause visheshan upvakya who whom whose which that where defining non-defining',
    'ch-44-adverbial-clauses': 'adverbial clause kriyavisheshan upvakya time reason contrast condition purpose result because although unless when',
    'ch-45-reduced-clauses': 'reduced non-finite clause participle having v3 dangling participle compact',
    'ch-46-coordination-subordination': 'coordination subordination fanboys comma splice compound complex joining clauses',
    'ch-47-sentence-transformation': 'transformation rupantaran too to so that no sooner than only none but affirmative negative',
    'ch-48-ellipsis-emphasis': 'ellipsis substitution emphasis cleft it was inversion never have i rarely seldom do support',
    'ch-49-parallelism-modifiers': 'parallelism modifier modifiers samantarta misplaced dangling only almost list balance',
    'ch-50-punctuation': 'punctuation capitalisation capital viram chinh comma apostrophe its vs it\'s quotation marks semicolon colon full stop question mark',
    'ch-51-morphology': 'word formation morphology prefix suffix root upsarg pratyay shabd nirman un re dis tion ful ly',
    'ch-52-spelling': 'spelling orthographic vartani rules silent e drop doubling ies i before e receive believe writing',
    'ch-53-countability-np': 'countability uncountable noun phrase advice information furniture luggage news scenery piece of head noun',
    'ch-54-collocations': 'collocation collocations make vs do heavy rain take exam tell truth word pairs sangati',
    'ch-55-idioms': 'idiom idioms proverbs muhavre muhavra piece of cake break the ice blue moon spill the beans',
    'ch-56-hindi-errors': 'hindi speaker errors hinglish indian english galti mistakes myself return back repeat again discuss about didnt went enter into confusing words their there your youre then than',
    'ch-57-editing': 'editing proofreading cups check error correction essay check samapan',
    'ch-58-practical-writing': 'writing email formal informal letter application leave notice resume cv bio data paragraph yours faithfully sincerely',
    'ch-59-academic-grammar': 'academic professional office grammar hedging however therefore numerous formal connectors nominalisation',
    'ch-60-style-register': 'style register tone casual neutral formal polite boss friend shaili',
    'ch-61-descriptive-prescriptive': 'descriptive prescriptive grammar real usage rules linguistics approach',
    'ch-62-traditional-modern': 'traditional modern grammar 12 tenses tense aspect latin cambridge huddleston',
    'ch-63-morphology-depth': 'morphology depth morpheme free bound inflectional derivational affixes linguistics',
    'ch-64-syntax-depth': 'syntax tree diagram np vp pp constituency ambiguity phrase structure rule chomsky',
    'ch-65-category-diagnostics': 'category diagnostics word classes frame test syntactic morphological behavior',
    'ch-66-semantics': 'semantics meaning arthvigyan denotation connotation polysemy homonymy synonym antonym',
    'ch-67-pragmatics': 'pragmatics context speech acts implicature politeness grice intended meaning',
    'ch-68-discourse-grammar': 'discourse text grammar cohesion coherence reference chains connectors theme rheme given new',
    'ch-69-phonetics-phonology': 'phonetics phonology ed sounds t d id voiced voiceless word stress record ipa',
    'ch-70-world-englishes': 'world englishes uk us british american indian english colour color lift elevator flat apartment',
    'ch-71-historical-english': 'history historical old middle early modern english shakespeare great vowel shift guru jungle bungalow',
    'ch-72-corpus-linguistics': 'corpus linguistics evidence frequency oxford news data real usage',
    'ch-73-grammar-frameworks': 'frameworks generative chomsky functional halliday sfl cognitive usage based theory',
    'ch-74-research-methods': 'research methods project question data sample limitations study',
    'ch-75-analysis-projects': 'capstone analysis project final mastery newspaper edit 5 layer review'
  };

  let _indexCache = null;

  function normalizeText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/['’`]/g, '')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Lightweight phonetic skeleton for English/Hinglish typo resilience. */
  function phoneticKey(token) {
    const t = String(token || '').toLowerCase().replace(/[^a-z]/g, '');
    if (t.length < 2) return t;
    return t
      .replace(/tion|sion|cion|xion/g, 'shn')
      .replace(/ph/g, 'f')
      .replace(/ck/g, 'k')
      .replace(/qu/g, 'kw')
      .replace(/gh/g, 'g')
      .replace(/wh/g, 'w')
      .replace(/wr/g, 'r')
      .replace(/kn/g, 'n')
      .replace(/ee|ea|ie|ei/g, 'i')
      .replace(/oo|ou/g, 'u')
      .replace(/c([eiy])/g, 's$1')
      .replace(/c/g, 'k')
      .replace(/w/g, 'v')
      .replace(/z/g, 's')
      .replace(/(.)\1+/g, '$1')
      .replace(/e$/, '')
      .replace(/[aeiou]+/g, 'a');
  }

  /** Fast Damerau-Levenshtein edit distance (supports adjacent transpositions like "tense"↔"tenes"). */
  function editDistance(a, b, maxAllowed) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (Math.abs(al - bl) > maxAllowed) return maxAllowed + 1;
    const dp = new Array(al + 1);
    for (let i = 0; i <= al; i += 1) {
      dp[i] = new Array(bl + 1);
      dp[i][0] = i;
    }
    for (let j = 0; j <= bl; j += 1) dp[0][j] = j;
    for (let i = 1; i <= al; i += 1) {
      let rowMin = maxAllowed + 1;
      for (let j = 1; j <= bl; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, dp[i - 2][j - 2] + 1);
        }
        dp[i][j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > maxAllowed) return maxAllowed + 1;
    }
    return dp[al][bl];
  }

  function bigramDice(a, b) {
    if (a.length < 2 || b.length < 2) return 0;
    const ba = new Map();
    for (let i = 0; i < a.length - 1; i += 1) {
      const g = a.slice(i, i + 2);
      ba.set(g, (ba.get(g) || 0) + 1);
    }
    let hit = 0;
    for (let j = 0; j < b.length - 1; j += 1) {
      const g = b.slice(j, j + 2);
      const cnt = ba.get(g) || 0;
      if (cnt > 0) { hit += 1; ba.set(g, cnt - 1); }
    }
    return (2 * hit) / ((a.length - 1) + (b.length - 1));
  }

  function buildIndex(chapters) {
    const pdfReg = (global.GrammarData && global.GrammarData.pdfLessonsById) || {};
    const pdfCount = Object.keys(pdfReg).length;
    if (_indexCache && _indexCache.chLen === chapters.length && _indexCache.pdfCount === pdfCount) {
      return _indexCache.items;
    }

    const items = chapters.map((ch) => {
      const pdf = pdfReg[ch.id] || null;
      const aliasStr = CHAPTER_ALIASES[ch.id] || '';
      const kwStr = (ch.keywords || []).join(' ');
      const titleEnNorm = normalizeText(ch.title && ch.title.en);
      const titleHiNorm = normalizeText(ch.title && ch.title.hi);
      const sumEnNorm = normalizeText(ch.summaryLine && ch.summaryLine.en);
      const sumHiNorm = normalizeText(ch.summaryLine && ch.summaryLine.hi);
      const pdfStr = pdf ? normalizeText([
        pdf.titleEn || '',
        pdf.titleHi || '',
        Array.isArray(pdf.learningObjectives) ? pdf.learningObjectives.join(' ') : '',
        (pdf.summary && pdf.summary.en) || '',
        (pdf.summary && pdf.summary.hi) || ''
      ].join(' ')) : '';

      const fullHay = normalizeText([
        'ch ' + ch.number,
        'chapter ' + ch.number,
        titleEnNorm,
        titleHiNorm,
        kwStr,
        aliasStr,
        sumEnNorm,
        sumHiNorm,
        pdfStr
      ].join(' '));

      const rawTokens = Array.from(new Set(fullHay.split(' ').filter((tk) => tk.length >= 2)));
      const titleTokens = new Set(normalizeText(titleEnNorm + ' ' + titleHiNorm).split(' ').filter((tk) => tk.length >= 2));
      const kwTokens = new Set(normalizeText(kwStr + ' ' + aliasStr).split(' ').filter((tk) => tk.length >= 2));
      const phoneMap = new Map();
      const phoneTier = new Map(); // 3=title, 2=kw/alias, 1=summary/pdf
      const tokenObjs = rawTokens.map((tk) => {
        const tier = titleTokens.has(tk) ? 3 : (kwTokens.has(tk) ? 2 : 1);
        const pk = /^[a-z]+$/.test(tk) ? phoneticKey(tk) : '';
        if (pk) {
          if (!phoneMap.has(pk) || tier > (phoneTier.get(pk) || 0)) {
            phoneMap.set(pk, tk);
            phoneTier.set(pk, tier);
          }
        }
        return { tk, pk, tier };
      });

      return {
        ch,
        hasPdf: Boolean(pdf),
        titleEnNorm,
        titleHiNorm,
        kwNorm: normalizeText(kwStr),
        aliasNorm: normalizeText(aliasStr),
        sumNorm: normalizeText(sumEnNorm + ' ' + sumHiNorm + ' ' + pdfStr),
        fullHay,
        tokenObjs,
        kwTokens,
        phoneMap,
        phoneTier
      };
    });

    _indexCache = { chLen: chapters.length, pdfCount, items };
    return items;
  }

  /**
   * Smart search over all 75 chapters.
   * Returns { results: [{ ch, score, reasonEn, reasonHi, didYouMean, hasPdf }], closest: [...], didYouMean: string }
   */
  function searchChapters(chapters, rawQuery) {
    const qNorm = normalizeText(rawQuery);
    if (!qNorm) return { results: [], closest: [], didYouMean: '' };

    const items = buildIndex(chapters);
    const numMatch = qNorm.match(/^(?:ch|chapter)?\s*(\d{1,2})$/);
    const wantedNum = numMatch ? Number(numMatch[1]) : 0;
    const qTokens = qNorm.split(' ').filter((t) => t.length >= 1 && !/^(the|of|is|in|to|ka|ki|ke|mein|me|se|aur|what|how|chapter|ch)$/.test(t));
    const effectiveTokens = qTokens.length ? qTokens : [qNorm];

    const scored = [];
    let bestCorrection = '';
    let bestCorrectionScore = 0;

    for (let i = 0; i < items.length; i += 1) {
      const it = items[i];
      let score = 0;
      let matchedTokens = 0;
      let reasonEn = '';
      let reasonHi = '';
      let localCorr = '';

      if (wantedNum && it.ch.number === wantedNum) {
        score += 220;
        reasonEn = 'Exact Chapter #' + wantedNum;
        reasonHi = 'सटीक अध्याय #' + wantedNum;
      }

      if (qNorm.length >= 2) {
        if (it.titleEnNorm.includes(qNorm)) {
          score += 130;
          reasonEn = reasonEn || 'Title match: "' + rawQuery.trim() + '"';
          reasonHi = reasonHi || 'शीर्षक मिलान';
        } else if (it.titleHiNorm.includes(qNorm)) {
          score += 130;
          reasonEn = reasonEn || 'Hindi title match';
          reasonHi = reasonHi || 'हिंदी शीर्षक मिलान';
        } else if (it.kwNorm.includes(qNorm) || it.aliasNorm.includes(qNorm)) {
          score += 105;
          reasonEn = reasonEn || 'Topic / Hinglish match';
          reasonHi = reasonHi || 'टॉपिक / हिंग्लिश मिलान';
        } else if (it.sumNorm.includes(qNorm)) {
          score += 78;
          reasonEn = reasonEn || 'Inside lesson summary & PDF objectives';
          reasonHi = reasonHi || 'पाठ सारांश व PDF उद्देश्य में मिला';
        }
      }

      for (let t = 0; t < effectiveTokens.length; t += 1) {
        const qt = effectiveTokens[t];
        if (qt.length < 2) continue;

        if (it.titleEnNorm.includes(qt) || it.titleHiNorm.includes(qt)) {
          score += 48;
          matchedTokens += 1;
          if (!reasonEn) { reasonEn = 'Title match: "' + qt + '"'; reasonHi = 'शीर्षक मिलान'; }
          continue;
        }
        if (it.kwNorm.includes(qt) || it.aliasNorm.includes(qt)) {
          const exactWord = it.kwTokens.has(qt);
          score += exactWord ? 58 : 32;
          matchedTokens += 1;
          if (!reasonEn) { reasonEn = 'Topic keyword: "' + qt + '"'; reasonHi = 'विषय मिलान: "' + qt + '"'; }
          continue;
        }
        if (it.sumNorm.includes(qt)) {
          score += 24;
          matchedTokens += 1;
          if (!reasonEn) { reasonEn = 'Inside lesson: "' + qt + '"'; reasonHi = 'पाठ सामग्री में मिला'; }
          continue;
        }

        // Typo / Fuzzy Matching for ASCII tokens
        if (/^[a-z]+$/.test(qt) && qt.length >= 3) {
          const qpk = phoneticKey(qt);
          if (qpk.length >= 2 && it.phoneMap.has(qpk)) {
            const fixedWord = it.phoneMap.get(qpk);
            const tier = it.phoneTier.get(qpk) || 1;
            const pts = tier === 3 ? 96 : (tier === 2 ? 72 : 42);
            score += pts;
            matchedTokens += 1;
            localCorr = fixedWord;
            if (!reasonEn) {
              reasonEn = 'Approx match: "' + qt + '" → "' + fixedWord + '"';
              reasonHi = 'अनुमानित वर्तनी सुधार: "' + fixedWord + '"';
            }
            if (pts > bestCorrectionScore && fixedWord !== qt) {
              bestCorrectionScore = pts;
              bestCorrection = fixedWord;
            }
            continue;
          }

          const maxDist = qt.length <= 4 ? 1 : (qt.length <= 8 ? 2 : 3);
          let bestDist = maxDist + 1;
          let bestWord = '';
          let bestTier = 1;
          for (let k = 0; k < it.tokenObjs.length; k += 1) {
            const obj = it.tokenObjs[k];
            const cand = obj.tk;
            if (!/^[a-z]+$/.test(cand)) continue;
            if (Math.abs(cand.length - qt.length) > maxDist) continue;
            const d = editDistance(qt, cand, maxDist);
            if (d < bestDist || (d === bestDist && obj.tier > bestTier)) {
              bestDist = d;
              bestWord = cand;
              bestTier = obj.tier;
            }
          }
          if (bestWord && bestDist <= maxDist) {
            const basePts = bestDist === 1 ? 48 : (bestDist === 2 ? 34 : 24);
            const tierBoost = bestTier === 3 ? 34 : (bestTier === 2 ? 18 : 0);
            const pts = basePts + tierBoost;
            score += pts;
            matchedTokens += 1;
            localCorr = bestWord;
            if (!reasonEn) {
              reasonEn = 'Spelling fix: "' + qt + '" → "' + bestWord + '"';
              reasonHi = 'संभावित सुधार: "' + bestWord + '"';
            }
            if (pts > bestCorrectionScore && bestWord !== qt) {
              bestCorrectionScore = pts;
              bestCorrection = bestWord;
            }
            continue;
          }

          // Bigram similarity fallback for scrambled/multi-typo words
          let bestDice = 0.48;
          let diceWord = '';
          let diceTier = 1;
          for (let k = 0; k < it.tokenObjs.length; k += 1) {
            const obj = it.tokenObjs[k];
            const cand = obj.tk;
            if (!/^[a-z]+$/.test(cand) || cand.length < 4) continue;
            const sim = bigramDice(qt, cand);
            if (sim > bestDice || (Math.abs(sim - bestDice) < 0.02 && obj.tier > diceTier)) {
              bestDice = sim;
              diceWord = cand;
              diceTier = obj.tier;
            }
          }
          if (diceWord) {
            const pts = Math.round(bestDice * 32) + (diceTier === 3 ? 22 : (diceTier === 2 ? 10 : 0));
            score += pts;
            matchedTokens += 1;
            localCorr = diceWord;
            if (!reasonEn) {
              reasonEn = 'Similar topic: "' + qt + '" → "' + diceWord + '"';
              reasonHi = 'मिलता-जुलता विषय: "' + diceWord + '"';
            }
            if (pts > bestCorrectionScore && diceWord !== qt) {
              bestCorrectionScore = pts;
              bestCorrection = diceWord;
            }
          }
        }
      }

      if (effectiveTokens.length > 1 && matchedTokens >= 2) {
        score += matchedTokens * 22;
      }

      if (score > 0) {
        scored.push({
          ch: it.ch,
          score,
          matchedTokens,
          hasPdf: it.hasPdf,
          reasonEn: reasonEn || 'Related grammar topic',
          reasonHi: reasonHi || 'संबंधित व्याकरण अध्याय',
          didYouMean: localCorr
        });
      }
    }

    scored.sort((a, b) => b.score - a.score || b.matchedTokens - a.matchedTokens || a.ch.number - b.ch.number);
    const strong = scored.filter((x) => x.score >= 22);
    const results = strong.slice(0, 75);
    const closest = scored.slice(0, 3);
    const topCh = results[0] || closest[0];
    const didYouMean = (bestCorrection && topCh && !topCh.ch.title.en.toLowerCase().includes(qNorm))
      ? bestCorrection
      : '';

    return { results, closest, didYouMean };
  }

  function getRecentSearches() {
    try {
      const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()).slice(0, 6) : [];
    } catch (_) {
      return [];
    }
  }

  function pushRecentSearch(q) {
    const clean = String(q || '').trim();
    if (clean.length < 2) return;
    try {
      const next = [clean].concat(getRecentSearches().filter((x) => x.toLowerCase() !== clean.toLowerCase())).slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch (_) {}
  }

  function clearRecentSearches() {
    try { localStorage.removeItem(RECENT_KEY); } catch (_) {}
  }

  global.GrammarCurriculumSearch = {
    POPULAR_TOPICS,
    searchChapters,
    getRecentSearches,
    pushRecentSearch,
    clearRecentSearches
  };
})(window);
