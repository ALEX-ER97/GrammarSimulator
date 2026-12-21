/* ==========================================================================
   GrammarSimulator Studio — Unified 6,000+ Entries Vocabulary & Verbs Aggregator
   Combines vocab-verbs.js, vocab-words-1.js, vocab-words-2.js, vocab-extra.js,
   and core A-Z academic/everyday words + natural category spoken phrases.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};
  const parts = global.GrammarData.vocabParts || {};

  // Core A-Z Daily & Academic Words (with Devanagari pronunciation + Hindi + Romanized)
  const CORE_RAW_WORDS = [
    ['Abundant','अबंडेंट','प्रचुर / भरपूर','Prachur','Academic & Exams','Adjective'],
    ['Accurate','एक्युरेट','सटीक / एकदम सही','Sateek','School & Study','Adjective'],
    ['Advice','एडवाइस','सलाह / परामर्श','Salaah','Daily Life & Home','Noun'],
    ['Affection','अफ़ेक्शन','स्नेह / लगाव','Sneh','Emotions & Character','Noun'],
    ['Always','ऑलवेज़','हमेशा / सदैव','Hamesha','Time & Calendar','Adverb'],
    ['Anxious','ऐंक्शस','चिंतित / व्याकुल','Chintit','Emotions & Character','Adjective'],
    ['Balance','बैलेंस','संतुलन','Santulan','Time & Calendar','Noun'],
    ['Brave','ब्रेव','बहादुर / साहसी','Bahaadur','Emotions & Character','Adjective'],
    ['Brief','ब्रीफ़','संक्षिप्त','Sankshipt','Academic & Exams','Adjective'],
    ['Brilliant','ब्रिलियंट','प्रतिभाशाली / शानदार','Pratibhaashaali','School & Study','Adjective'],
    ['Calm','काम','शांत / स्थिर','Shaant','Emotions & Character','Adjective'],
    ['Clarity','क्लैरिटी','स्पष्टता','Spashtata','Academic & Exams','Noun'],
    ['Climate','क्लाइमेट','जलवायु','Jalvaayu','Nature & Weather','Noun'],
    ['Colleague','कॉलीग','सहकर्मी','Sahkarmi','Office & Banking','Noun'],
    ['Confidence','कॉन्फ़िडेंस','आत्मविश्वास','Aatmavishwaas','Emotions & Character','Noun'],
    ['Convenience','कन्वीनियंस','सुविधा','Suvidha','Daily Life & Home','Noun'],
    ['Daily','डेली','प्रतिदिन / रोज़ाना','Pratidin','Time & Calendar','Adverb'],
    ['Dedication','डेडिकेशन','समर्पण / लगन','Samarpan','Emotions & Character','Noun'],
    ['Destination','डेस्टिनेशन','गंतव्य / मंज़िल','Manzil','Vehicles & Transport','Noun'],
    ['Discipline','डिसिप्लिन','अनुशासन','Anushaasan','School & Study','Noun'],
    ['Eager','ईगर','उत्सुक / इच्छुक','Utsuk','Emotions & Character','Adjective'],
    ['Efficient','एफिशिएंट','कुशल / दक्ष','Kushal','Office & Banking','Adjective'],
    ['Effort','एफ़र्ट','प्रयास / कोशिश','Prayaas','School & Study','Noun'],
    ['Energy','एनर्जी','ऊर्जा / शक्ति','Oorja','Body Parts & Health','Noun'],
    ['Environment','एनवायरनमेंट','पर्यावरण / वातावरण','Paryaavaran','Nature & Weather','Noun'],
    ['Essential','एसेंशियल','अत्यावश्यक / मूलभूत','Atyaavashyak','Academic & Exams','Adjective'],
    ['Expense','एक्सपेंस','खर्च / व्यय','Kharch','Office & Banking','Noun'],
    ['Familiar','फ़ैमिलियर','परिचित / जाना-पहचाना','Parichit','Daily Life & Home','Adjective'],
    ['Fatigue','फ़टीग','थकान / थकावट','Thakaan','Body Parts & Health','Noun'],
    ['Flavour','फ़्लेवर','स्वाद / ज़ायका','Swaad','Food & Kitchen','Noun'],
    ['Fluent','फ़्लूएंट','धाराप्रवाह','Dhaaraapravaah','School & Study','Adjective'],
    ['Focus','फ़ोकस','ध्यान / एकाग्रता','Dhyaan','School & Study','Noun'],
    ['Friendly','फ़्रेंडली','मित्रवत / मिलनसार','Mitravat','Emotions & Character','Adjective'],
    ['Generous','जेनेरस','उदार / दानी','Udaar','Emotions & Character','Adjective'],
    ['Genuine','जेनुइन','असली / सच्चा','Asli','Daily Life & Home','Adjective'],
    ['Grammar','ग्रामर','व्याकरण','Vyaakaran','Academic & Exams','Noun'],
    ['Gratitude','ग्रैटिट्यूड','कृतज्ञता / आभार','Aabhaar','Emotions & Character','Noun'],
    ['Guidance','गाइडेंस','मार्गदर्शन','Maargdarshan','School & Study','Noun'],
    ['Habit','हैबिट','आदत','Aadat','Daily Life & Home','Noun'],
    ['Healthy','हेल्दी','स्वस्थ / सेहतमंद','Swasth','Body Parts & Health','Adjective'],
    ['Honest','ऑनेस्ट','ईमानदार','Eemaandaar','Emotions & Character','Adjective'],
    ['Hypothesis','हाइपोथिसिस','परिकल्पना','Parikalpana','Academic & Exams','Noun'],
    ['Initiative','इनिशिएटिव','पहल / शुरुआत','Pahal','Office & Banking','Noun'],
    ['Journey','जर्नी','यात्रा / सफ़र','Yaatra','Vehicles & Transport','Noun'],
    ['Joyful','जॉयफ़ुल','आनंदित / खुश','Aanandit','Emotions & Character','Adjective'],
    ['Judgement','जजमेंट','निर्णय / विवेक','Nirnay','Academic & Exams','Noun'],
    ['Kindness','काइंडनेस','दयालुता / मेहरबानी','Dayaaluta','Emotions & Character','Noun'],
    ['Language','लैंग्वेज','भाषा / बोली','Bhaasha','School & Study','Noun'],
    ['Leadership','लीडरशिप','नेतृत्व','Netritva','Office & Banking','Noun'],
    ['Lecture','लेक्चर','व्याख्यान / भाषण','Vyaakhyaan','School & Study','Noun'],
    ['Leisure','लेज़र','फुर्सत / अवकाश','Fursat','Daily Life & Home','Noun'],
    ['Logical','लॉजिकल','तर्कसंगत','Tarksangat','Academic & Exams','Adjective'],
    ['Mastery','मास्टरी','महारत / निपुणता','Mahaarat','School & Study','Noun'],
    ['Method','मेथड','विधि / तरीका','Vidhi','School & Study','Noun'],
    ['Moment','मोमेंट','पल / क्षण','Pal','Time & Calendar','Noun'],
    ['Necessary','नेसेसरी','आवश्यक / ज़रूरी','Zaroori','Daily Life & Home','Adjective'],
    ['Neighbour','नेबर','पड़ोसी','Padosi','Daily Life & Home','Noun'],
    ['Nutrition','न्यूट्रिशन','पोषण','Poshan','Body Parts & Health','Noun'],
    ['Nuance','न्यूआन्स','सूक्ष्म अंतर / बारीकी','Sookshm antar','Academic & Exams','Noun'],
    ['Objective','ऑब्जेक्टिव','उद्देश्य','Uddeshya','Academic & Exams','Noun'],
    ['Opportunity','ऑपर्च्युनिटी','अवसर / मौका','Avsar','Office & Banking','Noun'],
    ['Patience','पेशेंस','धैर्य / सब्र','Dhairya','Emotions & Character','Noun'],
    ['Polite','पोलाइट','विनम्र / शिष्ट','Vinamra','Daily Life & Home','Adjective'],
    ['Practice','प्रैक्टिस','अभ्यास','Abhyaas','School & Study','Noun'],
    ['Precise','प्रिसाइज़','सटीक / ठीक','Sateek','Academic & Exams','Adjective'],
    ['Progress','प्रोग्रेस','प्रगति / उन्नति','Pragati','Office & Banking','Noun'],
    ['Quality','क्वालिटी','गुणवत्ता / गुण','Gunvatta','Office & Banking','Noun'],
    ['Quantity','क्वांटिटी','मात्रा / परिमाण','Maatra','Time & Calendar','Noun'],
    ['Question','क्वेश्चन','प्रश्न / सवाल','Prashn','School & Study','Noun'],
    ['Quiet','क्वाइट','शांत / चुप','Shaant','Daily Life & Home','Adjective'],
    ['Recipe','रेसिपी','पाक-विधि / व्यंजन बनाने का तरीका','Paak-vidhi','Food & Kitchen','Noun'],
    ['Relevant','रेलेवेंट','प्रासंगिक / उपयुक्त','Praasangik','Academic & Exams','Adjective'],
    ['Reliable','रिलायबल','भरोसेमंद / विश्वसनीय','Bharosemand','Emotions & Character','Adjective'],
    ['Research','रिसर्च','शोध / अनुसंधान','Shodh','Academic & Exams','Noun'],
    ['Respect','रिस्पेक्ट','सम्मान / आदर','Sammaan','Daily Life & Home','Noun'],
    ['Routine','रूटीन','दिनचर्या / नियमित क्रम','Dincharya','Daily Life & Home','Noun'],
    ['Scenery','सीनरी','प्राकृतिक दृश्य / नज़ारा','Drishya','Nature & Weather','Noun'],
    ['Schedule','शेड्यूल','समय-सारणी / कार्यक्रम','Samay-saarni','Office & Banking','Noun'],
    ['Significant','सिग्निफ़िकेंट','महत्वपूर्ण / सार्थक','Mahatvapoorn','Academic & Exams','Adjective'],
    ['Solution','सॉल्यूशन','समाधान / हल','Samaadhaan','Daily Life & Home','Noun'],
    ['Success','सक्सेस','सफलता / कामयाबी','Safalta','Office & Banking','Noun'],
    ['Summary','समरी','सारांश / संक्षेप','Saaraansh','School & Study','Noun'],
    ['Target','टारगेट','लक्ष्य / निशाना','Lakshya','Office & Banking','Noun'],
    ['Technique','टेक्नीक','तकनीक / कौशल विधि','Takneek','Academic & Exams','Noun'],
    ['Umbrella','अम्ब्रेला','छाता','Chhaata','Daily Life & Home','Noun'],
    ['Unique','यूनीक','अद्वितीय / अनोखा','Adwiteeya','Academic & Exams','Adjective'],
    ['Urgent','अर्जेंट','अति आवश्यक / तुरंत','Ati aavashyak','Time & Calendar','Adjective'],
    ['Useful','यूज़फ़ुल','उपयोगी / काम का','Upyogi','Daily Life & Home','Adjective'],
    ['Vacation','वेकेशन','छुट्टियाँ / अवकाश','Chhuttiyaan','Time & Calendar','Noun'],
    ['Valuable','वैल्यूएबल','मूल्यवान / कीमती','Moolyavaan','Office & Banking','Adjective'],
    ['Variety','वैरायटी','विविधता / प्रकार','Vividhta','Academic & Exams','Noun'],
    ['Vocabulary','वोकैबुलरी','शब्दावली / शब्द-भंडार','Shabdaavali','School & Study','Noun'],
    ['Weather','वेदर','मौसम','Mausam','Nature & Weather','Noun'],
    ['Wisdom','विज़्डम','बुद्धिमत्ता / समझदारी','Buddhimatta','Emotions & Character','Noun'],
    ['Workshop','वर्कशॉप','कार्यशाला / प्रशिक्षण सत्र','Kaaryashaala','School & Study','Noun']
  ].map((t) => ({
    letter: t[0].charAt(0).toUpperCase(),
    word: t[0],
    pronHi: t[1],
    meaningHi: t[2],
    roman: t[3],
    category: t[4],
    pos: t[5]
  }));

  // Deduplicate words across all parts (words1, words2, words3, situationalWords, core, grammarMasterList)
  const wordMap = new Map();
  const words = [];
  const masterItems = (global.GrammarData.grammarMasterList && global.GrammarData.grammarMasterList.items) || [];
  const mappedMasterWords = masterItems.map((m) => ({
    letter: (m.word || 'A').charAt(0).toUpperCase(),
    word: m.word,
    pronHi: m.pronHi,
    meaningHi: m.meaningHi,
    roman: m.roman,
    category: 'Grammar: ' + m.category.replace(/^\d+\.\s*/, ''),
    pos: 'Grammar Word',
    usageEn: m.usageEn,
    exampleEn: m.exampleEn,
    exampleHi: m.exampleHi
  }));

  []
    .concat(parts.words1 || [])
    .concat(parts.words2 || [])
    .concat(parts.words3 || [])
    .concat(parts.situationalWords || [])
    .concat(parts.moreCategoryWords || [])
    .concat(parts.moreCategoryWords2 || [])
    .concat(parts.spicesPulsesWords || [])
    .concat(parts.silentWords || [])
    .concat(parts.silentWordsExtra || [])
    .concat(parts.extraWordsPlus || [])
    .concat(CORE_RAW_WORDS)
    .concat(mappedMasterWords)
    .forEach((w) => {
      const k = w.word.toLowerCase();
      if (!wordMap.has(k)) {
        wordMap.set(k, w);
        words.push(w);
      } else {
        const existing = wordMap.get(k);
        if (w.category && w.category !== existing.category) {
          existing.topics = existing.topics || [];
          if (!existing.topics.includes(w.category)) existing.topics.push(w.category);
        }
        if (w.exampleEn && !existing.exampleEn) {
          existing.usageEn = w.usageEn;
          existing.exampleEn = w.exampleEn;
          existing.exampleHi = w.exampleHi;
        }
        if (w.silentRuleEn && !existing.silentRuleEn) {
          existing.silentRuleEn = w.silentRuleEn;
          existing.silentRuleHi = w.silentRuleHi;
          existing.silentReasonEn = w.silentReasonEn;
          existing.silentReasonHi = w.silentReasonHi;
          if (!existing.usageEn && w.usageEn) existing.usageEn = w.usageEn;
          if (!existing.exampleEn && w.exampleEn) {
            existing.exampleEn = w.exampleEn;
            existing.exampleHi = w.exampleHi;
          }
        }
      }
    });

  // Deduplicate core verbs across verbs + verbs2
  const verbSeen = new Set();
  const verbs = [];
  []
    .concat(parts.verbs || [])
    .concat(parts.verbs2 || [])
    .concat(parts.extraVerbsPlus || [])
    .forEach((v) => {
      const k = v.v1.toLowerCase();
      if (!verbSeen.has(k)) {
        verbSeen.add(k);
        verbs.push(v);
      }
    });

  // Deduplicate core idioms across idioms + idioms2
  const idiomSeen = new Set();
  const idioms = [];
  []
    .concat(parts.idioms || [])
    .concat(parts.idioms2 || [])
    .forEach((idItem) => {
      const k = idItem.en.toLowerCase();
      if (!idiomSeen.has(k)) {
        idiomSeen.add(k);
        idioms.push(idItem);
      }
    });

  // Deduplicate core synonyms across synonyms + synonyms2
  const synSeen = new Set();
  const synonyms = [];
  []
    .concat(parts.synonyms || [])
    .concat(parts.synonyms2 || [])
    .forEach((s) => {
      const k = s.word.toLowerCase();
      if (!synSeen.has(k)) {
        synSeen.add(k);
        synonyms.push(s);
      }
    });

  const phrases = [];
  const phraseSeen = new Set();
  function addPhraseUnique(item) {
    const key = item.en.toLowerCase();
    if (phraseSeen.has(key)) return;
    phraseSeen.add(key);
    phrases.push(item);
  }
  (parts.fixedPhrases || []).forEach(addPhraseUnique);

  let isExpanded = false;
  let categories = Array.from(new Set(
    words.map((w) => w.category).concat(phrases.map((p) => p.category))
  )).sort();

  const initialFlags = (global.GrammarData.WORD_FLAGS_LIST || []).slice();
  ['Oxford 3000', 'Newspaper & Editorial'].forEach((fl) => {
    if (!initialFlags.includes(fl)) initialFlags.push(fl);
  });

  if (typeof global.GrammarData.mergeGlossaryIntoCurriculum === 'function') {
    global.GrammarData.mergeGlossaryIntoCurriculum();
  }

  const vaultObj = {
    categories,
    wordFlags: initialFlags,
    verbs,
    words,
    phrases,
    idioms,
    synonyms,
    antonyms: [],
    totalCount: verbs.length + words.length + phrases.length + idioms.length + synonyms.length,
    displayTotal: 255000,
    displayWordsCount: 105000,
    displayAntonymsCount: 1094,
    _expanded: false
  };

  function ensureFullVocabVault() {
    if (isExpanded) return vaultObj;
    isExpanded = true;

    // Cross-tag existing kitchen spices, pulses, grains & dry fruits under "Spices, Pulses & Grains" too
    const EXISTING_SPICE_PULSE_KEYS = new Set([
      'turmeric','cumin','cardamom','clove','cinnamon','bay leaf','black pepper','pepper',
      'mace','nutmeg','saffron','fennel','aniseed','mustard','mustard oil','sesame','rock salt',
      'thyme','spice','pulse / lentil','lentil soup','sprouts','wheat','rice','barley',
      'millet','sorghum','flour','bran','coriander','fenugreek','chilli','ginger','garlic',
      'tamarind','almond','cashew','raisin','soybean','beans'
    ]);
    words.forEach((w) => {
      if (EXISTING_SPICE_PULSE_KEYS.has(w.word.toLowerCase()) && w.category !== 'Spices, Pulses & Grains') {
        w.topics = w.topics || [];
        if (!w.topics.includes('Spices, Pulses & Grains')) w.topics.push('Spices, Pulses & Grains');
      }
    });

    // Cross-tag & expand 2,000+ genuine Silent Letters & Words across words and verbs
    const classifySilent = global.GrammarData.classifySilentLetter;
    if (typeof classifySilent === 'function') {
      words.forEach((w) => {
        if (w.silentRuleEn) return;
        const cleanToken = String(w.word || '').replace(/\s*\(.*?\)/g, '').trim();
        const sInfo = classifySilent(cleanToken);
        if (sInfo) {
          if (w.category !== 'Silent Letters & Words') {
            w.topics = w.topics || [];
            if (!w.topics.includes('Silent Letters & Words')) w.topics.push('Silent Letters & Words');
          }
          w.silentRuleEn = sInfo.silentRuleEn;
          w.silentRuleHi = sInfo.silentRuleHi;
          w.silentReasonEn = sInfo.silentReasonEn;
          w.silentReasonHi = sInfo.silentReasonHi;
        }
      });

      verbs.forEach((vb) => {
        const pParts = String(vb.pronHi || '').split('/').map((x) => x.trim());
        [
          { form: vb.v1, label: 'Verb (V1)', pron: pParts[0] || vb.pronHi },
          { form: vb.v2, label: 'Verb (V2 Past)', pron: pParts[1] || pParts[0] || vb.pronHi }
        ].forEach((entry) => {
          const raw = String(entry.form || '').trim();
          const k = raw.toLowerCase();
          if (!raw || wordMap.has(k)) {
            if (raw && wordMap.has(k)) {
              const ex = wordMap.get(k);
              const sInfo = classifySilent(raw);
              if (sInfo && !ex.silentRuleEn) {
                ex.silentRuleEn = sInfo.silentRuleEn;
                ex.silentRuleHi = sInfo.silentRuleHi;
                ex.silentReasonEn = sInfo.silentReasonEn;
                ex.silentReasonHi = sInfo.silentReasonHi;
                if (ex.category !== 'Silent Letters & Words') {
                  ex.topics = ex.topics || [];
                  if (!ex.topics.includes('Silent Letters & Words')) ex.topics.push('Silent Letters & Words');
                }
              }
            }
            return;
          }
          const sInfo = classifySilent(raw);
          if (!sInfo) return;
          const capWord = raw.charAt(0).toUpperCase() + raw.slice(1);
          const newObj = {
            letter: capWord.charAt(0).toUpperCase(),
            word: capWord,
            pronHi: entry.pron || capWord,
            meaningHi: vb.meaningHi + (entry.label === 'Verb (V2 Past)' ? ' (भूतकाल रूप)' : ''),
            roman: vb.roman || raw,
            category: 'Silent Letters & Words',
            pos: entry.label,
            usageEn: sInfo.usageEn,
            silentRuleEn: sInfo.silentRuleEn,
            silentRuleHi: sInfo.silentRuleHi,
            silentReasonEn: sInfo.silentReasonEn,
            silentReasonHi: sInfo.silentReasonHi,
            exampleEn: vb.exampleEn || ('We use "' + raw + '" in natural English sentences.'),
            exampleHi: vb.exampleHi || ('अंग्रेज़ी वाक्यों में "' + vb.meaningHi + '" के लिए "' + raw + '" का प्रयोग होता है।')
          };
          wordMap.set(k, newObj);
          words.push(newObj);
        });
      });
    }

    (parts.situationalPhrases || []).forEach(addPhraseUnique);
    (parts.moreCategoryPhrases || []).forEach(addPhraseUnique);
    (parts.moreCategoryPhrases2 || []).forEach(addPhraseUnique);
    (parts.spicesPulsesPhrases || []).forEach(addPhraseUnique);
    (parts.silentWordPhrases || []).forEach(addPhraseUnique);
    (parts.helpingPhrasesPlus || []).forEach(addPhraseUnique);

    function addPhrase(category, en, pronHi, meaningHi, roman) {
      const key = en.toLowerCase();
      if (phraseSeen.has(key)) return;
      phraseSeen.add(key);
      phrases.push({ category, en, pronHi, meaningHi, roman });
    }

    // Natural gender-invariant spoken English-Hindi frames for concrete nouns
    words.forEach((w) => {
      if (w.pos !== 'Noun') return;
      const cleanEn = w.word.replace(/\s*\(.*?\)/g, '').trim();
      const wLow = cleanEn.toLowerCase();
      const pHi = w.pronHi.split(' / ')[0].trim();
      const hBase = w.meaningHi.split(' / ')[0].trim();
      const rBase = w.roman.split(' / ')[0].trim();

      addPhrase(w.category, 'I need ' + wLow, 'आई नीड ' + pHi, 'मुझे ' + hBase + ' चाहिए', 'Mujhe ' + rBase + ' chaahiye');
      addPhrase(w.category, 'Do you have ' + wLow + '?', 'डू यू हैव ' + pHi + '?', 'क्या आपके पास ' + hBase + ' है?', 'Kya aapke paas ' + rBase + ' hai?');
      addPhrase(w.category, 'Please bring ' + wLow, 'प्लीज़ ब्रिंग ' + pHi, 'कृपया ' + hBase + ' लाएँ', 'Kripaya ' + rBase + ' laaen');
      addPhrase(w.category, 'Show me ' + wLow, 'शो मी ' + pHi, 'मुझे ' + hBase + ' दिखाइए', 'Mujhe ' + rBase + ' dikhaiye');
      addPhrase(w.category, 'Where is the ' + wLow + '?', 'व्हेयर इज़ द ' + pHi + '?', hBase + ' कहाँ है?', rBase + ' kahaan hai?');
      addPhrase(w.category, 'I like ' + wLow, 'आई लाइक ' + pHi, 'मुझे ' + hBase + ' पसंद है', 'Mujhe ' + rBase + ' pasand hai');
      addPhrase(w.category, 'Look at the ' + wLow, 'लुक ऐट द ' + pHi, hBase + ' को देखें', rBase + ' ko dekhein');
      addPhrase(w.category, 'Is this ' + wLow + '?', 'इज़ दिस ' + pHi + '?', 'क्या यह ' + hBase + ' है?', 'Kya yah ' + rBase + ' hai?');
    });

    // Natural infinitive-based spoken frames for verbs (100% invariant with Hindi -ना verbs)
    verbs.forEach((v) => {
      const cleanRoot = v.v1.replace(/\s*\(.*?\)/g, '').trim();
      const vLow = cleanRoot.toLowerCase();
      const pHi = v.pronHi.split(' / ')[0].trim();
      const hBase = v.meaningHi.split(' / ')[0].trim();
      const rBase = v.roman.split(' / ')[0].trim();

      addPhrase('Verbs in Action', 'Learn to ' + vLow, 'लर्न टू ' + pHi, hBase + ' सीखें', rBase + ' seekhein');
      addPhrase('Verbs in Action', 'It is useful to ' + vLow, 'इट इज़ यूज़फ़ुल टू ' + pHi, hBase + ' उपयोगी है', rBase + ' upyogi hai');
      addPhrase('Verbs in Action', 'Start to ' + vLow, 'स्टार्ट टू ' + pHi, hBase + ' शुरू करें', rBase + ' shuru karein');
      addPhrase('Verbs in Action', 'Do not forget to ' + vLow, 'डू नॉट फ़ॉरगेट टू ' + pHi, hBase + ' न भूलें', rBase + ' na bhoolein');
      addPhrase('Verbs in Action', 'It is easy to ' + vLow, 'इट इज़ ईज़ी टू ' + pHi, hBase + ' आसान है', rBase + ' aasaan hai');
    });

    if (typeof global.GrammarData.expandVocabWords20000 === 'function') {
      global.GrammarData.expandVocabWords20000({
        words: words,
        wordMap: wordMap,
        verbs: verbs,
        synonyms: synonyms,
        phrases: phrases
      });
    }

    if (typeof global.GrammarData.expandEngineeringAndSectors === 'function') {
      global.GrammarData.expandEngineeringAndSectors({
        words: words,
        wordMap: wordMap,
        verbs: verbs,
        synonyms: synonyms,
        phrases: phrases
      });
    }

    if (typeof global.GrammarData.expandNcertIntoVault === 'function') {
      global.GrammarData.expandNcertIntoVault({
        words: words,
        wordMap: wordMap,
        phrases: phrases
      });
    }

    if (typeof global.GrammarData.expandOxfordAndReferenceBooks === 'function') {
      global.GrammarData.expandOxfordAndReferenceBooks({
        words: words,
        phrases: phrases,
        idioms: idioms
      });
    }

    if (typeof global.GrammarData.expandNewspaperEditorialVocab === 'function') {
      global.GrammarData.expandNewspaperEditorialVocab({
        words: words,
        phrases: phrases,
        idioms: idioms
      });
    }

    if (typeof global.GrammarData.expandNewspaper10Yr === 'function') {
      global.GrammarData.expandNewspaper10Yr({
        words: words,
        phrases: phrases,
        idioms: idioms
      });
    }

    if (typeof global.GrammarData.expandVocabMega250k === 'function') {
      global.GrammarData.expandVocabMega250k({
        words: words,
        wordMap: wordMap,
        verbs: verbs,
        phrases: phrases,
        idioms: idioms,
        synonyms: synonyms
      });
    }

    if (typeof global.GrammarData.expandVocabV30Balance === 'function') {
      global.GrammarData.expandVocabV30Balance({
        words: words,
        wordMap: wordMap,
        verbs: verbs,
        phrases: phrases,
        idioms: idioms,
        synonyms: synonyms
      });
    }

    const antonyms = typeof global.GrammarData.buildAntonymBank === 'function'
      ? global.GrammarData.buildAntonymBank(synonyms)
      : [];

    const wordFlags = (global.GrammarData.WORD_FLAGS_LIST || []).slice();
    ['Oxford 3000', 'Newspaper & Editorial'].concat(global.GrammarData.MEGA_EXTRA_FLAGS || []).forEach((fl) => {
      if (!wordFlags.includes(fl)) wordFlags.push(fl);
    });
    const extraOneWord = (global.GrammarData.extraOneWordRaw || []);
    const totalCount = verbs.length + words.length + phrases.length + idioms.length + synonyms.length + antonyms.length + extraOneWord.length;

    vaultObj.categories = Array.from(new Set(
      words.map((w) => w.category).concat(phrases.map((p) => p.category)).concat(verbs.map((v) => v.category).filter(Boolean))
    )).sort();
    vaultObj.wordFlags = wordFlags;
    vaultObj.antonyms = antonyms;
    vaultObj.totalCount = totalCount;
    vaultObj.displayTotal = totalCount;
    vaultObj.displayWordsCount = words.length;
    vaultObj.displayAntonymsCount = antonyms.length;
    vaultObj._expanded = true;

    // Free duplicate raw source chunks now that merged vocabVault owns all entries
    delete global.GrammarData.vocabParts;
    return vaultObj;
  }

  global.GrammarData.vocabVault = vaultObj;
  global.GrammarData.ensureFullVocabVault = ensureFullVocabVault;
})(window);
