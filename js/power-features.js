/* ==========================================================================
   GrammarSimulator Studio — Power Learning Lab, Visual Room, Sentence Analyzer,
   Phrasal Wheel, Hindi->Tense Detector, Wall Poster, Mnemonics, Real Forms,
   Branching Stories, Mic Practice, Spot-the-Error & 2-Player Pass-and-Play
   Developer: RAJ KUMAR
   ========================================================================== */
(function (global) {
  'use strict';

  /* ---------- 1. Sentence Anatomy Analyzer ---------- */
  const ANALYZER_SAMPLES = [
    'Yesterday Riya carefully wrote a long letter in her room.',
    'She has been studying English grammar since morning.',
    'They can solve this difficult question quickly.',
    'My brother bought two fresh apples from the market.',
    'Are you going to Jaipur with your friends tomorrow?',
    'Honesty always brings respect and peace.'
  ];

  const ART_DET = new Set(['a', 'an', 'the', 'this', 'that', 'these', 'those', 'my', 'our', 'your', 'his', 'her', 'its', 'their', 'some', 'any', 'many', 'much', 'few', 'each', 'every', 'either', 'neither', 'all', 'both', 'no', 'one', 'two', 'three', 'four', 'five']);
  const PRON_SET = new Set(['i', 'we', 'you', 'he', 'she', 'it', 'they', 'me', 'us', 'him', 'her', 'them', 'myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'themselves', 'who', 'whom', 'whose', 'which', 'what']);
  const HELP_VERB = new Set(['is', 'am', 'are', 'was', 'were', 'be', 'been', 'being', 'has', 'have', 'had', 'do', 'does', 'did', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must']);
  const PREP_SET = new Set(['in', 'on', 'at', 'under', 'over', 'above', 'below', 'between', 'among', 'behind', 'beside', 'near', 'into', 'onto', 'to', 'from', 'for', 'with', 'without', 'by', 'of', 'about', 'since', 'during', 'before', 'after', 'until', 'till', 'through', 'across', 'along', 'around', 'against', 'towards']);
  const CONJ_SET = new Set(['and', 'but', 'or', 'so', 'yet', 'nor', 'because', 'although', 'though', 'if', 'unless', 'while', 'when', 'whenever', 'whereas', 'that', 'than', 'as']);
  const TIME_ADV = new Set(['today', 'yesterday', 'tomorrow', 'now', 'then', 'soon', 'later', 'already', 'yet', 'still', 'recently', 'always', 'usually', 'often', 'sometimes', 'never', 'rarely', 'seldom', 'daily', 'morning', 'evening', 'night']);
  const MANNER_ADV = new Set(['well', 'fast', 'hard', 'late', 'early', 'very', 'too', 'quite', 'rather', 'almost', 'really', 'here', 'there', 'everywhere']);
  const ADJ_COMMON = new Set(['good', 'bad', 'big', 'small', 'long', 'short', 'new', 'old', 'young', 'fresh', 'hot', 'cold', 'warm', 'happy', 'sad', 'kind', 'brave', 'honest', 'clever', 'difficult', 'easy', 'beautiful', 'clean', 'important', 'red', 'blue', 'green', 'white', 'black']);

  function buildVerbLookup() {
    const map = {};
    const verbs = (global.GrammarData && global.GrammarData.vocabVault && global.GrammarData.vocabVault.verbs) || [];
    verbs.forEach((v) => {
      if (v.v1) map[v.v1.toLowerCase()] = { form: 'V1 (Base Verb)', hi: v.meaningHi || '' };
      if (v.v2) map[v.v2.toLowerCase()] = { form: 'V2 (Past Form)', hi: v.meaningHi || '' };
      if (v.v3) map[v.v3.toLowerCase()] = { form: 'V3 (Past Participle)', hi: v.meaningHi || '' };
      if (v.v4) map[v.v4.toLowerCase()] = { form: 'V4 (-ing Verb)', hi: v.meaningHi || '' };
      if (v.v5) map[v.v5.toLowerCase()] = { form: 'V5 (s/es Present)', hi: v.meaningHi || '' };
    });
    return map;
  }

  function analyzeSentenceTokens(sentence) {
    const verbMap = buildVerbLookup();
    const rawTokens = String(sentence || '').trim().split(/\s+/).filter(Boolean);
    let seenVerb = false;
    return rawTokens.map((raw, idx) => {
      const clean = raw.replace(/^[^a-zA-Z0-9']+|[^a-zA-Z0-9']+$/g, '');
      const low = clean.toLowerCase();
      let role = 'Noun / Noun Phrase';
      let cls = 'tok-obj';
      let hi = 'संज्ञा (Noun): व्यक्ति, वस्तु, स्थान या भाव का नाम।';

      if (!low) {
        return { raw, clean: raw, role: 'Symbol', cls: 'tok-mark', hi: 'विराम चिह्न।' };
      }
      if (ART_DET.has(low)) {
        role = 'Article / Determiner';
        cls = 'tok-mod';
        hi = 'निर्धारक (Determiner): यह संज्ञा से पहले आकर उसकी संख्या, स्वामित्व या निश्चितता बताता है।';
      } else if (CONJ_SET.has(low)) {
        role = 'Conjunction';
        cls = 'tok-mark';
        hi = 'संयोजक (Conjunction): शब्दों या दो उपवाक्यों को जोड़ने वाला शब्द।';
      } else if (PREP_SET.has(low)) {
        role = 'Preposition';
        cls = 'tok-mark';
        hi = 'पूर्वसर्ग (Preposition): संज्ञा/सर्वनाम का स्थान, समय या दिशा से संबंध दिखाता है।';
      } else if (HELP_VERB.has(low)) {
        seenVerb = true;
        role = 'Helping / Modal Verb';
        cls = 'tok-verb';
        hi = 'सहायक क्रिया (Helping/Modal): वाक्य का काल (Tense), प्रश्न या क्षमता बताती है।';
      } else if (TIME_ADV.has(low)) {
        role = 'Adverb of Time / Freq';
        cls = 'tok-mod';
        hi = 'कालवाचक/आवृत्ति क्रिया-विशेषण: कार्य का समय या बारंबारता बताता है।';
      } else if (MANNER_ADV.has(low) || (/ly$/.test(low) && low.length > 4 && !/^(family|only|early|friendly)$/.test(low))) {
        role = 'Adverb';
        cls = 'tok-mod';
        hi = 'क्रिया-विशेषण (Adverb): क्रिया या विशेषण की रीति, मात्रा या तरीका (-ly) बताता है।';
      } else if (PRON_SET.has(low)) {
        role = idx <= 2 && !seenVerb ? 'Subject Pronoun' : 'Object Pronoun';
        cls = idx <= 2 && !seenVerb ? 'tok-subj' : 'tok-obj';
        hi = idx <= 2 && !seenVerb
          ? 'कर्ता सर्वनाम (Subject): वाक्य में मुख्य कार्य करने वाला।'
          : 'कर्म सर्वनाम (Object): जिस पर क्रिया का प्रभाव पड़ता है।';
      } else if (verbMap[low]) {
        seenVerb = true;
        role = verbMap[low].form;
        cls = 'tok-verb';
        hi = 'मुख्य क्रिया (' + verbMap[low].form + '): "' + verbMap[low].hi + '" — कार्य दर्शाने वाला मुख्य शब्द।';
      } else if (/ing$/.test(low) && low.length > 5) {
        seenVerb = true;
        role = 'Verb (-ing) / Gerund';
        cls = 'tok-verb';
        hi = 'निरंतर क्रिया रूप (V4 -ing): चल रहा कार्य या क्रियावाचक संज्ञा।';
      } else if (/ed$/.test(low) && low.length > 4 && seenVerb === false) {
        seenVerb = true;
        role = 'Verb (V2/V3 Past)';
        cls = 'tok-verb';
        hi = 'भूतकाल क्रिया (-ed): बीता हुआ या पूर्ण कार्य।';
      } else if (ADJ_COMMON.has(low) || /(ful|less|ous|ive|able|ible|ish)$/.test(low)) {
        role = 'Adjective';
        cls = 'tok-mod';
        hi = 'विशेषण (Adjective): किसी संज्ञा या सर्वनाम के गुण, रंग, संख्या या अवस्था बताता है।';
      } else if (!seenVerb && idx <= 2) {
        role = 'Subject (Noun)';
        cls = 'tok-subj';
        hi = 'कर्ता (Subject): वाक्य में जिसके बारे में बात की जा रही है या जो काम कर रहा है।';
      } else if (/^[A-Z]/.test(clean) && idx > 0) {
        role = 'Proper Noun (Name/Place)';
        cls = 'tok-subj';
        hi = 'व्यक्तिवाचक संज्ञा (Proper Noun): किसी विशेष व्यक्ति, शहर या भाषा का नाम।';
      } else {
        role = seenVerb ? 'Object / Complement Noun' : 'Noun';
        cls = 'tok-obj';
        hi = seenVerb
          ? 'कर्म/पूरक संज्ञा (Object): क्रिया के बाद आने वाला लक्ष्य या वस्तु।'
          : 'संज्ञा (Noun): व्यक्ति, वस्तु या विचार।';
      }

      return { raw, clean, role, cls, hi };
    });
  }

  function renderSentenceAnalyzer(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'sentence-analyzer-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Sentence Anatomy Analyzer (Word-by-Word Role & Hindi Reason)',
      hi: 'वाक्य विश्लेषण यंत्र (कोई भी वाक्य डालें → हर शब्द की भूमिका व हिंदी कारण देखें)'
    }));

    const inpRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:12px 0;' });
    const inp = U.el('input', {
      type: 'text',
      id: 'analyzer-input',
      class: 'input-field',
      style: 'flex:1 1 260px;',
      value: ANALYZER_SAMPLES[0],
      placeholder: 'Type any English sentence here...'
    });
    const analyzeBtn = U.el('button', { type: 'button', id: 'analyzer-run-btn', class: 'btn btn-primary', text: '🔍 Analyze Sentence' });
    const speakBtn = U.el('button', { type: 'button', class: 'btn btn-outline', text: '🔊 Listen', onClick: () => U.speakEnglish(inp.value) });
    inpRow.appendChild(inp);
    inpRow.appendChild(analyzeBtn);
    inpRow.appendChild(speakBtn);
    card.appendChild(inpRow);

    const sampleStrip = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px;' });
    ANALYZER_SAMPLES.forEach((sTxt, idx) => {
      sampleStrip.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: 'Sample ' + (idx + 1),
        onClick: () => { inp.value = sTxt; runAnalysis(); }
      }));
    });
    card.appendChild(sampleStrip);

    const legend = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; font-size:0.78rem;' }, [
      U.el('span', { class: 'tok-subj', text: 'Subject / Noun' }),
      U.el('span', { class: 'tok-verb', text: 'Verb / Helping Verb' }),
      U.el('span', { class: 'tok-obj', text: 'Object / Noun' }),
      U.el('span', { class: 'tok-mod', text: 'Determiner / Adj / Adv' }),
      U.el('span', { class: 'tok-mark', text: 'Preposition / Conjunction' })
    ]);
    card.appendChild(legend);

    const tokensBox = U.el('div', { id: 'analyzer-tokens-box', style: 'display:flex; flex-wrap:wrap; gap:8px; padding:14px; border-radius:var(--radius-md); background:var(--bg-surface-2); border:1px solid var(--border-subtle);' });
    const detailBox = U.el('div', { id: 'analyzer-detail-box', class: 'panel panel-definition', style: 'margin-top:12px;' });
    card.appendChild(tokensBox);
    card.appendChild(detailBox);

    function showTokenDetail(t) {
      detailBox.innerHTML = '';
      detailBox.appendChild(U.el('div', { style: 'font-weight:800; font-size:1rem; color:var(--primary);', text: '"' + t.clean + '" → ' + t.role }));
      detailBox.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:4px; font-weight:600;', text: t.hi }));
    }

    function runAnalysis() {
      const toks = analyzeSentenceTokens(inp.value);
      tokensBox.innerHTML = '';
      if (!toks.length) {
        detailBox.textContent = 'Type a sentence above to inspect each word.';
        return;
      }
      toks.forEach((t) => {
        const chip = U.el('button', {
          type: 'button',
          class: 'btn btn-sm ' + t.cls,
          style: 'flex-direction:column; align-items:flex-start; gap:2px; padding:6px 10px; border:1px solid var(--border-subtle);',
          onClick: () => showTokenDetail(t)
        }, [
          U.el('strong', { style: 'font-size:0.92rem;', text: t.raw }),
          U.el('span', { style: 'font-size:0.68rem; opacity:0.86;', text: t.role })
        ]);
        tokensBox.appendChild(chip);
      });
      showTokenDetail(toks[0]);
      if (global.GrammarProgress) global.GrammarProgress.addXp(5);
    }

    analyzeBtn.addEventListener('click', runAnalysis);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') runAnalysis(); });
    runAnalysis();
    container.appendChild(card);
  }

  /* ---------- 2. Visual Preposition Room ---------- */
  const PREP_SCENES = [
    { prep: 'in', x: 118, y: 146, arrow: '', en: 'The ball is IN the box.', hi: 'गेंद बॉक्स के अंदर (in) है। (अंदर बंद/घिरे स्थान के लिए)', rule: 'Use "in" for enclosed spaces or interiors.' },
    { prep: 'on', x: 228, y: 108, arrow: '', en: 'The ball is ON the table.', hi: 'गेंद मेज़ के ऊपर (on — सतह से छूती हुई) रखी है।', rule: 'Use "on" when touching the top surface.' },
    { prep: 'under', x: 228, y: 184, arrow: '', en: 'The ball is UNDER the table.', hi: 'गेंद मेज़ के ठीक नीचे (under) है।', rule: 'Use "under" for directly beneath something.' },
    { prep: 'over', x: 228, y: 42, arrow: 'M 175 60 Q 228 18 282 60', en: 'The bird/ball flies OVER the table.', hi: 'गेंद मेज़ के ऊपर से (over — बिना छुए या पार जाते हुए) जा रही है।', rule: 'Use "over" for higher position or movement across above.' },
    { prep: 'above', x: 348, y: 45, arrow: '', en: 'The clock hangs ABOVE the shelf.', hi: 'गेंद/घड़ी अलमारी से ऊँचाई पर ऊपर (above) है।', rule: 'Use "above" for higher level without touching.' },
    { prep: 'beside', x: 296, y: 174, arrow: '', en: 'The ball is BESIDE the table.', hi: 'गेंद मेज़ के बगल में (beside / next to) है।', rule: 'Use "beside" for right next to an object.' },
    { prep: 'between', x: 170, y: 168, arrow: '', en: 'The ball is BETWEEN the box and the table.', hi: 'गेंद बॉक्स और मेज़ के बीच में (between — दो के बीच) है।', rule: 'Use "between" when positioned between two items.' },
    { prep: 'behind', x: 142, y: 124, arrow: '', en: 'The ball is BEHIND the box.', hi: 'गेंद बॉक्स के पीछे (behind) छिपी है।', rule: 'Use "behind" at the back side of something.' },
    { prep: 'in front of', x: 96, y: 188, arrow: '', en: 'The ball is IN FRONT OF the box.', hi: 'गेंद बॉक्स के सामने (in front of) है।', rule: 'Use "in front of" directly ahead/facing.' },
    { prep: 'into', x: 118, y: 132, arrow: 'M 72 86 Q 108 92 118 124', en: 'The ball falls INTO the box.', hi: 'गेंद बाहर से बॉक्स के अंदर की ओर (into — गति सहित) जा रही है।', rule: 'Use "into" for motion from outside to inside.' },
    { prep: 'through', x: 398, y: 152, arrow: 'M 332 152 L 424 152', en: 'The ball passes THROUGH the tunnel/arch.', hi: 'गेंद सुरंग/द्वार के आर-पार होकर (through) निकल रही है।', rule: 'Use "through" for movement entering one side and exiting the other.' },
    { prep: 'across', x: 266, y: 204, arrow: 'M 178 206 L 288 206', en: 'The ball rolls ACROSS the rug.', hi: 'गेंद चटाई के एक किनारे से दूसरे किनारे पार (across) जा रही है।', rule: 'Use "across" for moving from one side to the other on a surface.' }
  ];

  function renderPrepositionRoom(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'preposition-room-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Visual Preposition Room (Tap Prepositions to Move the Ball)',
      hi: 'विज़ुअल पूर्वसर्ग कक्ष (बटन दबाकर देखें गेंद कहाँ जाती है)'
    }));

    const svgNS = 'http://www.w3.org/2000/svg';
    const stage = document.createElementNS(svgNS, 'svg');
    stage.setAttribute('viewBox', '0 0 460 225');
    stage.setAttribute('id', 'prep-room-svg');
    stage.style.cssText = 'width:100%; max-width:620px; height:auto; display:block; margin:12px auto; border-radius:12px; border:1px solid var(--border-subtle); background:linear-gradient(180deg, #EFF6FF 0%, #DBEAFE 68%, #E2E8F0 68%, #CBD5E1 100%);';
    stage.innerHTML =
      '<rect x="172" y="196" width="128" height="16" rx="8" fill="#86EFAC" stroke="#16A34A" stroke-width="1.5"/>' +
      '<rect x="86" y="132" width="64" height="44" rx="6" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>' +
      '<text x="118" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#78350F">BOX</text>' +
      '<rect x="184" y="122" width="90" height="12" rx="4" fill="#B45309"/>' +
      '<rect x="192" y="134" width="8" height="62" fill="#92400E"/>' +
      '<rect x="258" y="134" width="8" height="62" fill="#92400E"/>' +
      '<rect x="330" y="72" width="52" height="10" rx="3" fill="#475569"/>' +
      '<path d="M352 192 L352 132 A26 26 0 0 1 404 132 L404 192 Z" fill="#94A3B8" opacity="0.45" stroke="#475569" stroke-width="2"/>' +
      '<path id="prep-motion-arrow" d="" fill="none" stroke="#DC2626" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>' +
      '<g id="prep-ball-group" style="transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);">' +
        '<circle cx="0" cy="0" r="14" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="-4" cy="-4" r="4" fill="#93C5FD"/>' +
      '</g>';
    card.appendChild(stage);

    const btnStrip = U.el('div', { id: 'prep-room-buttons', style: 'display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:10px 0;' });
    const infoBox = U.el('div', { id: 'prep-room-info', class: 'panel panel-example', style: 'margin-top:8px;' });

    function selectPrep(item) {
      const ball = stage.querySelector('#prep-ball-group');
      const arrow = stage.querySelector('#prep-motion-arrow');
      if (ball) ball.setAttribute('transform', 'translate(' + item.x + ',' + item.y + ')');
      if (arrow) arrow.setAttribute('d', item.arrow || '');

      btnStrip.querySelectorAll('button').forEach((b) => {
        b.className = 'btn btn-sm ' + (b.dataset.prep === item.prep ? 'btn-primary' : 'btn-outline');
      });

      infoBox.innerHTML = '';
      infoBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
        U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: item.en }),
        U.createBilingualAudioCell(item.en, item.hi)
      ]));
      infoBox.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:4px; font-weight:700;', text: item.hi }));
      infoBox.appendChild(U.el('div', { style: 'margin-top:4px; font-size:0.84rem; color:var(--text-secondary);', text: 'Rule: ' + item.rule }));
    }

    PREP_SCENES.forEach((sc) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        'data-prep': sc.prep,
        text: sc.prep.toUpperCase(),
        onClick: () => selectPrep(sc)
      });
      btnStrip.appendChild(b);
    });
    card.appendChild(btnStrip);
    card.appendChild(infoBox);
    selectPrep(PREP_SCENES[1]); // 'on' default
    container.appendChild(card);
  }

  /* ---------- 3. Phrasal Verb Particle Wheel ---------- */
  const PHRASAL_WHEEL_DATA = {
    Get: [
      ['up', 'उठना / जागना', 'Wake up and rise from bed.', 'I get up at 6 a.m. daily.', 'मैं रोज़ सुबह 6 बजे उठता हूँ।'],
      ['in', 'अंदर प्रवेश करना', 'Enter a room, car, or building.', 'Please get in the car quickly.', 'कृपया जल्दी कार में बैठें/अंदर आएँ।'],
      ['out', 'बाहर निकलना', 'Leave or exit a place.', 'Get out before the rain starts.', 'बारिश शुरू होने से पहले बाहर निकलें।'],
      ['on', 'चढ़ना / तरक्की करना', 'Board a bus/train or progress.', 'We got on the morning train.', 'हम सुबह की ट्रेन में चढ़े।'],
      ['off', 'उतरना', 'Leave a bus, train, or bicycle.', 'Get off at the next station.', 'अगले स्टेशन पर उतर जाएँ।'],
      ['over', 'उबरना / ठीक होना', 'Recover from illness or shock.', 'She soon got over her fear.', 'वह जल्द ही अपने डर से उबर गई।'],
      ['along', 'मिलजुल कर रहना', 'Have a friendly relationship.', 'Both sisters get along very well.', 'दोनों बहनें मिलजुल कर रहती हैं।'],
      ['away', 'बच निकलना / दूर जाना', 'Escape or go on holiday.', 'The thief could not get away.', 'चोर बचकर भाग नहीं सका।']
    ],
    Look: [
      ['after', 'देखभाल करना', 'Take care of someone/something.', 'Nurses look after patients kindly.', 'नर्सें मरीजों की देखभाल करती हैं।'],
      ['for', 'खोजना / ढूँढना', 'Try to find something lost.', 'I am looking for my keys.', 'मैं अपनी चाबियाँ ढूँढ रहा हूँ।'],
      ['up', 'शब्दकोश में खोजना / ऊपर देखना', 'Search for information or a word.', 'Look up new words in GrammarSimulator.', 'नए शब्द GrammarSimulator में खोजें।'],
      ['into', 'जाँच-पड़ताल करना', 'Investigate a matter carefully.', 'The police will look into the case.', 'पुलिस मामले की जाँच करेगी।'],
      ['out', 'सावधान रहना', 'Be careful / watch for danger.', 'Look out! A bike is coming fast.', 'सावधान! एक बाइक तेज़ी से आ रही है।'],
      ['forward to', 'बेसब्री से इंतज़ार करना', 'Await happily/eagerly.', 'We look forward to your reply.', 'हम आपके उत्तर की प्रतीक्षा कर रहे हैं।']
    ],
    Take: [
      ['off', 'उड़ान भरना / कपड़े-जूते उतारना', 'Plane leaves ground or remove clothes.', 'The flight took off on time.', 'विमान ने समय पर उड़ान भरी।'],
      ['care', 'ध्यान रखना', 'Look after health or safety.', 'Take care of your parents.', 'अपने माता-पिता का ध्यान रखें।'],
      ['up', 'नया शौक/काम शुरू करना', 'Begin a hobby, sport, or study.', 'He took up English debate.', 'उसने अंग्रेज़ी वाद-विवाद शुरू किया।'],
      ['out', 'बाहर निकालना', 'Remove or withdraw something.', 'Please take out your notebook.', 'कृपया अपनी कॉपी बाहर निकालें।'],
      ['over', 'ज़िम्मेदारी या नियंत्रण लेना', 'Assume control of a role.', 'Riya took over the project.', 'रिया ने प्रोजेक्ट की कमान संभाली।'],
      ['back', 'वापस लेना', 'Withdraw words or return item.', 'I take back my harsh words.', 'मैं अपने कठोर शब्द वापस लेता हूँ।']
    ],
    Put: [
      ['on', 'पहनना / चालू करना', 'Wear clothes or switch on.', 'Put on a warm coat in winter.', 'सर्दियों में गर्म कोट पहनें।'],
      ['off', 'टालना / स्थगित करना', 'Postpone to a later time.', 'Never put off today’s study.', 'आज की पढ़ाई कल पर न टालें।'],
      ['out', 'आग/रोशनी बुझाना', 'Extinguish a fire or candle.', 'Put out the candle before sleep.', 'सोने से पहले मोमबत्ती बुझा दें।'],
      ['up with', 'सहन करना', 'Tolerate noise or difficulty.', 'Do not put up with bad manners.', 'बदतमीज़ी सहन न करें।'],
      ['away', 'जगह पर सहेज कर रखना', 'Store items neatly after use.', 'Put away your books cleanly.', 'अपनी किताबें सलीके से रखें।']
    ],
    Turn: [
      ['on', 'चालू करना', 'Start a light, fan, or device.', 'Please turn on the study lamp.', 'कृपया स्टडी लैंप चालू करें।'],
      ['off', 'बंद करना', 'Switch off power or water.', 'Turn off the tap after washing.', 'धोने के बाद नल बंद कर दें।'],
      ['up', 'आवाज़ बढ़ाना / प्रकट होना', 'Increase volume or arrive.', 'Many guests turned up early.', 'कई मेहमान समय से पहले आ गए।'],
      ['down', 'अस्वीकार करना / आवाज़ कम करना', 'Refuse an offer or lower volume.', 'He turned down the risky offer.', 'उसने जोखिम भरा प्रस्ताव ठुकरा दिया।'],
      ['around', 'मुड़ना / स्थिति बदलना', 'Reverse direction or improve.', 'Hard work turned his life around.', 'मेहनत ने उसका जीवन बदल दिया।']
    ]
  };

  function renderPhrasalWheel(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'phrasal-wheel-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Phrasal Verb Particle Wheel (1 Verb + Particle = New Meaning)',
      hi: 'फ़्रेज़ल वर्ब पहिया (1 क्रिया के साथ अलग शब्द जुड़ने से नया अर्थ)'
    }));

    const baseRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0 14px;' });
    const wheelStage = U.el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; align-items:center;' });
    const hubWrap = U.el('div', { style: 'display:flex; flex-direction:column; align-items:center; gap:10px; padding:16px; border-radius:var(--radius-lg); background:var(--bg-surface-2); border:1px solid var(--border-subtle);' });
    const detailPanel = U.el('div', { id: 'phrasal-wheel-detail', class: 'panel panel-example' });

    let activeBase = 'Get';
    let activeIdx = 0;

    function paintWheel() {
      baseRow.querySelectorAll('button').forEach((b) => {
        b.className = 'btn btn-sm ' + (b.dataset.vbase === activeBase ? 'btn-primary' : 'btn-outline');
      });
      const list = PHRASAL_WHEEL_DATA[activeBase] || [];
      if (activeIdx >= list.length) activeIdx = 0;
      const cur = list[activeIdx];

      hubWrap.innerHTML = '';
      hubWrap.appendChild(U.el('div', {
        style: 'padding:12px 22px; border-radius:var(--radius-pill); background:var(--primary-container); color:#fff; font-weight:900; font-size:1.15rem;',
        text: activeBase + ' + ' + cur[0]
      }));
      const pGrid = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; justify-content:center;' });
      list.forEach((item, idx) => {
        pGrid.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (idx === activeIdx ? 'btn-amber' : 'btn-outline'),
          text: activeBase.toLowerCase() + ' ' + item[0],
          onClick: () => { activeIdx = idx; paintWheel(); }
        }));
      });
      hubWrap.appendChild(pGrid);

      detailPanel.innerHTML = '';
      detailPanel.appendChild(U.el('h3', { style: 'color:var(--primary); margin-bottom:4px;', text: activeBase + ' ' + cur[0] + ' — ' + cur[1] }));
      detailPanel.appendChild(U.el('div', { style: 'font-size:0.86rem; color:var(--text-secondary); margin-bottom:8px;', text: 'Meaning: ' + cur[2] }));
      detailPanel.appendChild(U.el('div', { style: 'font-weight:700;', text: cur[3] }));
      detailPanel.appendChild(U.el('div', { lang: 'hi', style: 'color:var(--primary); margin:4px 0 8px;', text: cur[4] }));
      detailPanel.appendChild(U.createBilingualAudioCell(activeBase + ' ' + cur[0] + '. ' + cur[3], cur[1] + '. ' + cur[4]));
    }

    Object.keys(PHRASAL_WHEEL_DATA).forEach((vb) => {
      baseRow.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        'data-vbase': vb,
        text: vb + ' (' + PHRASAL_WHEEL_DATA[vb].length + ')',
        onClick: () => { activeBase = vb; activeIdx = 0; paintWheel(); }
      }));
    });

    wheelStage.appendChild(hubWrap);
    wheelStage.appendChild(detailPanel);
    card.appendChild(baseRow);
    card.appendChild(wheelStage);
    paintWheel();
    container.appendChild(card);
  }

  /* ---------- 4. Hindi Ending -> English Tense Detector ---------- */
  const HINDI_ENDING_RULES = [
    { keys: ['ता है', 'ती है', 'ते हैं', 'ता हूँ'], end: 'ता है / ती है / ते हैं', tense: 'Present Simple (Indefinite)', hv: 'Do / Does (in ?, −)', verb: 'V1 or V5 (s/es)', formula: 'Subject + V1/V5 + Object', exEn: 'Riya writes neatly every day.', exHi: 'रिया रोज़ साफ़ लिखती है।' },
    { keys: ['रहा है', 'रही है', 'रहे हैं', 'रहा हूँ'], end: 'रहा है / रही है / रहे हैं', tense: 'Present Continuous', hv: 'Is / Am / Are', verb: 'V4 (Verb + ing)', formula: 'Subject + is/am/are + V-ing + Object', exEn: 'They are learning English now.', exHi: 'वे अभी अंग्रेज़ी सीख रहे हैं।' },
    { keys: ['चुका है', 'चुकी है', 'चुके हैं', 'लिया है', 'दी है'], end: 'चुका है / लिया है / दिया है', tense: 'Present Perfect', hv: 'Has / Have', verb: 'V3 (Past Participle)', formula: 'Subject + has/have + V3 + Object', exEn: 'She has completed her homework.', exHi: 'उसने अपना गृहकार्य पूरा कर लिया है।' },
    { keys: ['से रहा है', 'से रही है', 'से रहे हैं'], end: 'समय + से रहा है / रही है', tense: 'Present Perfect Continuous', hv: 'Has been / Have been + since/for', verb: 'V4 (Verb + ing)', formula: 'Subject + has/have + been + V-ing + since/for + time', exEn: 'He has been reading since 6 a.m.', exHi: 'वह सुबह 6 बजे से पढ़ रहा है।' },
    { keys: ['ता था', 'ती थी', 'ते थे', 'या', 'यी', 'ये', 'आ', 'ई', 'ए'], end: 'ता था / आ / ई / गया / खाया', tense: 'Past Simple (Indefinite)', hv: 'Did (in ?, −)', verb: 'V2 (+), V1 (? / −)', formula: 'Subject + V2 + Object', exEn: 'We visited Jaipur yesterday.', exHi: 'हम कल जयपुर गए।' },
    { keys: ['रहा था', 'रही थी', 'रहे थे'], end: 'रहा था / रही थी / रहे थे', tense: 'Past Continuous', hv: 'Was / Were', verb: 'V4 (Verb + ing)', formula: 'Subject + was/were + V-ing + Object', exEn: 'The children were playing outside.', exHi: 'बच्चे बाहर खेल रहे थे।' },
    { keys: ['चुका था', 'चुकी थी', 'चुके थे', 'लिया था'], end: 'चुका था / लिया था / चुकी थी', tense: 'Past Perfect', hv: 'Had', verb: 'V3 (Past Participle)', formula: 'Subject + had + V3 + Object', exEn: 'The train had left before we arrived.', exHi: 'हमारे पहुँचने से पहले ट्रेन जा चुकी थी।' },
    { keys: ['से रहा था', 'से रही थी', 'से रहे थे'], end: 'समय + से रहा था / रही थी', tense: 'Past Perfect Continuous', hv: 'Had been + since/for', verb: 'V4 (Verb + ing)', formula: 'Subject + had been + V-ing + since/for + time', exEn: 'She had been waiting for two hours.', exHi: 'वह दो घंटे से प्रतीक्षा कर रही थी।' },
    { keys: ['गा', 'गी', 'गे', 'एगा', 'एगी'], end: 'गा / गी / गे (खाएगा / जाएगी)', tense: 'Future Simple (Indefinite)', hv: 'Will / Shall', verb: 'V1 (Base Form)', formula: 'Subject + will/shall + V1 + Object', exEn: 'I will call you tomorrow morning.', exHi: 'मैं तुम्हें कल सुबह फ़ोन करूँगा।' },
    { keys: ['रहा होगा', 'रही होगी', 'रहे होंगे'], end: 'रहा होगा / रही होगी / रहे होंगे', tense: 'Future Continuous', hv: 'Will be / Shall be', verb: 'V4 (Verb + ing)', formula: 'Subject + will be + V-ing + Object', exEn: 'At 8 p.m., we will be studying.', exHi: 'रात 8 बजे हम पढ़ रहे होंगे।' },
    { keys: ['चुका होगा', 'चुकी होगी', 'चुके होंगे', 'लिया होगा'], end: 'चुका होगा / लिया होगा', tense: 'Future Perfect', hv: 'Will have / Shall have', verb: 'V3 (Past Participle)', formula: 'Subject + will have + V3 + Object', exEn: 'She will have finished the work by Friday.', exHi: 'वह शुक्रवार तक काम पूरा कर चुकी होगी।' },
    { keys: ['से रहा होगा', 'से रही होगी', 'से रहे होंगे'], end: 'समय + से रहा होगा', tense: 'Future Perfect Continuous', hv: 'Will have been + since/for', verb: 'V4 (Verb + ing)', formula: 'Subject + will have been + V-ing + since/for', exEn: 'By June, they will have been living here for 5 years.', exHi: 'जून तक वे यहाँ 5 साल से रह रहे होंगे।' }
  ];

  function renderHindiTenseDetector(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'hindi-tense-detector-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Hindi Ending → English Tense Detector (12 Tenses Bridge)',
      hi: 'हिंदी पहचान से तुरंत English Tense पहचानें (ता है / रहा था / चुका होगा आदि)'
    }));

    const inp = U.el('input', {
      type: 'text',
      id: 'hindi-detector-input',
      class: 'input-field',
      style: 'margin:10px 0;',
      placeholder: 'हिंदी वाक्य या अंत लिखें — जैसे: मैं पढ़ रहा हूँ / वह जा चुका था / हम खेलेंगे...'
    });
    card.appendChild(inp);

    const chips = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;' });
    const outBox = U.el('div', { id: 'hindi-detector-result', class: 'panel panel-rule' });

    function showRule(rule) {
      outBox.innerHTML = '';
      outBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:6px;' }, [
        U.el('span', { class: 'badge badge-primary', text: rule.tense }),
        U.el('span', { class: 'badge badge-success', text: 'Helping Verb: ' + rule.hv }),
        U.el('span', { class: 'badge badge-warn', text: 'Verb: ' + rule.verb })
      ]));
      outBox.appendChild(U.el('div', { class: 'formula-box', text: 'Formula: ' + rule.formula }));
      outBox.appendChild(U.el('div', { style: 'margin-top:8px; font-weight:700;', text: rule.exEn }));
      outBox.appendChild(U.el('div', { lang: 'hi', style: 'color:var(--primary); margin-bottom:6px;', text: rule.exHi }));
      outBox.appendChild(U.createBilingualAudioCell(rule.exEn, rule.exHi));
      outBox.appendChild(U.el('div', { style: 'margin-top:8px;' }, [
        U.el('a', { href: '#/tenses', class: 'btn btn-xs btn-outline', text: 'Explore 7,404+ Tenses →' })
      ]));
    }

    function detectFromText() {
      const txt = (inp.value || '').trim();
      if (!txt) {
        showRule(HINDI_ENDING_RULES[0]);
        return;
      }
      if (/से\s+.*(रहा\s+(है|हूँ)|रही\s+(है|हूँ)|रहे\s+(हैं|हो))/.test(txt)) {
        showRule(HINDI_ENDING_RULES[3]);
        return;
      }
      if (/से\s+.*(रहा\s+था|रही\s+थी|रहे\s+थे)/.test(txt)) {
        showRule(HINDI_ENDING_RULES[7]);
        return;
      }
      if (/से\s+.*(रहा\s+होगा|रही\s+होगी|रहे\s+होंगे)/.test(txt)) {
        showRule(HINDI_ENDING_RULES[11]);
        return;
      }
      // Prefer longer / more specific ending matches
      const priority = [3, 7, 11, 1, 2, 5, 6, 9, 10, 0, 4, 8];
      for (let i = 0; i < priority.length; i++) {
        const rule = HINDI_ENDING_RULES[priority[i]];
        if (rule.keys.some((k) => txt.includes(k))) {
          showRule(rule);
          return;
        }
      }
      showRule(HINDI_ENDING_RULES[0]);
    }

    HINDI_ENDING_RULES.forEach((r) => {
      chips.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: r.end,
        onClick: () => { inp.value = r.exHi; showRule(r); }
      }));
    });
    inp.addEventListener('input', U.debounce(detectFromText, 120));
    card.appendChild(chips);
    card.appendChild(outBox);
    showRule(HINDI_ENDING_RULES[0]);
    container.appendChild(card);
  }

  /* ---------- 5. 1-Page Wall Chart Poster Generator (.png / Print) ---------- */
  const POSTER_TEMPLATES = {
    tenses: {
      title: 'ALL 12 ENGLISH TENSES — QUICK WALL CHART',
      sub: 'Helping Verbs + Verb Forms + Hindi Recognition Cues',
      rows: [
        ['Present Simple', 'do / does', 'V1 / V5 (s/es)', 'ता है / ती है / ते हैं', 'She writes daily.'],
        ['Present Continuous', 'is / am / are', 'V4 (V-ing)', 'रहा है / रही है / रहे हैं', 'She is writing now.'],
        ['Present Perfect', 'has / have', 'V3', 'चुका है / लिया है', 'She has written a note.'],
        ['Present Perf. Cont.', 'has / have been', 'V-ing + since/for', 'से रहा है / रही है', 'She has been writing for 1 hr.'],
        ['Past Simple', 'did (?/−)', 'V2 (+) / V1 (?/−)', 'ता था / आ / ई / ए', 'She wrote yesterday.'],
        ['Past Continuous', 'was / were', 'V4 (V-ing)', 'रहा था / रही थी', 'She was writing then.'],
        ['Past Perfect', 'had', 'V3', 'चुका था / लिया था', 'She had written before noon.'],
        ['Past Perf. Cont.', 'had been', 'V-ing + since/for', 'से रहा था / रही थी', 'She had been writing since 9am.'],
        ['Future Simple', 'will / shall', 'V1 (Base)', 'गा / गी / गे', 'She will write tomorrow.'],
        ['Future Continuous', 'will be', 'V4 (V-ing)', 'रहा होगा / रही होगी', 'She will be writing at 5pm.'],
        ['Future Perfect', 'will have', 'V3', 'चुका होगा / लिया होगा', 'She will have written by Friday.'],
        ['Future Perf. Cont.', 'will have been', 'V-ing + since/for', 'से रहा होगा', 'She will have been writing for 2 yrs.']
      ]
    },
    modals: {
      title: 'MODALS, PREPOSITIONS & VERB CHEAT WALL POSTER',
      sub: 'Essential Spoken & Exam Rules at One Glance',
      rows: [
        ['Can / Could', 'Ability / Polite Request', 'सकता है / सकता था', 'Can you help? Could you wait?'],
        ['May / Might', 'Permission / Possibility', 'शायद / अनुमति', 'May I come in? It might rain.'],
        ['Must / Have to', 'Strong Duty / Rule', 'अवश्य / करना पड़ता है', 'You must obey traffic rules.'],
        ['Should / Ought to', 'Advice / Moral Duty', 'चाहिए', 'We should respect elders.'],
        ['In / On / At (Place)', 'Inside / Surface / Point', 'में / पर (सतह) / पर (बिंदु)', 'In India, on the desk, at the gate.'],
        ['Since / For (Time)', 'Point of Time / Duration', 'निश्चित समय से / अवधि तक', 'Since 2020 · For three hours.'],
        ['Between / Among', 'Two items / More than two', 'दो के बीच / बहुतों के बीच', 'Between Ram & Shyam · Among friends.'],
        ['Active -> Passive', 'Obj + Be + V3 + by Subj', 'कर्म प्रधान वाक्य', 'Letter was written by Riya.']
      ]
    },
    verbs: {
      title: 'TOP IRREGULAR VERBS (V1 • V2 • V3) POSTER',
      sub: 'High-Frequency Forms for Fluent Speaking & Writing',
      rows: [
        ['Go / Went / Gone', 'Eat / Ate / Eaten', 'Write / Wrote / Written', 'जाना / खाना / लिखना'],
        ['Come / Came / Come', 'Speak / Spoke / Spoken', 'Give / Gave / Given', 'आना / बोलना / देना'],
        ['Take / Took / Taken', 'See / Saw / Seen', 'Do / Did / Done', 'लेना / देखना / करना'],
        ['Know / Knew / Known', 'Think / Thought / Thought', 'Teach / Taught / Taught', 'जानना / सोचना / पढ़ाना'],
        ['Bring / Brought / Brought', 'Buy / Bought / Bought', 'Catch / Caught / Caught', 'लाना / खरीदना / पकड़ना'],
        ['Begin / Began / Begun', 'Drink / Drank / Drunk', 'Sing / Sang / Sung', 'शुरू करना / पीना / गाना'],
        ['Break / Broke / Broken', 'Choose / Chose / Chosen', 'Drive / Drove / Driven', 'तोड़ना / चुनना / चलाना'],
        ['Find / Found / Found', 'Make / Made / Made', 'Win / Won / Won', 'पाना / बनाना / जीतना']
      ]
    }
  };

  function renderWallChartStudio(container) {
    const U = global.GrammarUtils;
    const s = global.GrammarSettings ? global.GrammarSettings.getSettings() : {};
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'wall-chart-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: '1-Page Study Wall Poster Generator (.png & Print)',
      hi: 'स्टडी वॉल पोस्टर मेकर (कमरे की दीवार या रिवीज़न के लिए PNG डाउनलोड करें)'
    }));

    const ctrlRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0;' });
    const sel = U.el('select', { id: 'poster-template-select', class: 'select-field', style: 'max-width:280px;' }, [
      U.el('option', { value: 'tenses', text: 'All 12 Tenses Master Poster' }),
      U.el('option', { value: 'modals', text: 'Modals & Prepositions Map' }),
      U.el('option', { value: 'verbs', text: 'Irregular Verbs V1-V2-V3 Poster' })
    ]);
    const nameIn = U.el('input', {
      type: 'text',
      id: 'poster-student-name',
      class: 'input-field',
      style: 'max-width:220px;',
      value: s.studentName || '',
      placeholder: 'Student Name (Optional)...'
    });
    const dlBtn = U.el('button', { type: 'button', id: 'poster-download-btn', class: 'btn btn-primary', text: '🖼️ Download Wall Poster (.png)' });
    const sharePosterBtn = U.el('button', {
      type: 'button',
      id: 'poster-share-btn',
      class: 'btn btn-outline',
      text: '📤 Share Poster PNG',
      onClick: () => {
        drawPoster();
        try {
          const url = canvas.toDataURL('image/png');
          U.shareContent && U.shareContent('GrammarSimulator Wall Poster', 'Bilingual Grammar Poster by RAJ KUMAR', url);
        } catch (e) {}
      }
    });
    ctrlRow.appendChild(sel);
    ctrlRow.appendChild(nameIn);
    ctrlRow.appendChild(dlBtn);
    ctrlRow.appendChild(sharePosterBtn);
    card.appendChild(ctrlRow);

    const canvas = document.createElement('canvas');
    canvas.id = 'wall-poster-canvas';
    canvas.width = 1200;
    canvas.height = 820;
    canvas.style.cssText = 'width:100%; max-width:780px; height:auto; display:block; border-radius:12px; border:1px solid var(--border-strong); margin-top:10px;';
    card.appendChild(canvas);

    function drawPoster() {
      const tpl = POSTER_TEMPLATES[sel.value] || POSTER_TEMPLATES.tenses;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 1200, 820);
      grad.addColorStop(0, '#0B2152');
      grad.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1200, 820);

      ctx.fillStyle = '#FBBF24';
      ctx.fillRect(0, 0, 1200, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(tpl.title, 44, 68);
      ctx.fillStyle = '#BFDBFE';
      ctx.font = '20px sans-serif';
      const studentTag = (nameIn.value || '').trim() ? ('  |  Learner: ' + nameIn.value.trim()) : '';
      ctx.fillText(tpl.sub + studentTag, 44, 102);

      const rows = tpl.rows;
      const topY = 126;
      const rowH = Math.floor(625 / rows.length);
      rows.forEach((r, idx) => {
        const y = topY + idx * rowH;
        ctx.fillStyle = idx % 2 === 0 ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.05)';
        ctx.fillRect(44, y, 1112, rowH - 5);
        ctx.strokeStyle = 'rgba(147,197,253,0.35)';
        ctx.strokeRect(44, y, 1112, rowH - 5);

        const colW = Math.floor(1100 / r.length);
        r.forEach((cell, cIdx) => {
          ctx.fillStyle = cIdx === 0 ? '#FBBF24' : '#FFFFFF';
          ctx.font = cIdx === 0 ? 'bold 17px sans-serif' : '16px sans-serif';
          ctx.fillText(String(cell).slice(0, 34), 56 + cIdx * colW, y + Math.round(rowH * 0.58));
        });
      });

      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('GrammarSimulator Studio  •  Developer: RAJ KUMAR  •  100% Offline Bilingual Study Poster', 44, 792);
    }

    sel.addEventListener('change', drawPoster);
    nameIn.addEventListener('input', U.debounce(drawPoster, 150));
    dlBtn.addEventListener('click', () => {
      drawPoster();
      try {
        const url = canvas.toDataURL('image/png');
        U.downloadDataUrl('grammarsimulator-' + sel.value + '-poster.png', url, 'image/png');
      } catch (e) {
        U.toast('Poster PNG export failed on this device.', 'warn');
      }
    });
    drawPoster();
    container.appendChild(card);
  }

  /* ---------- 6. Memory Mnemonic Tricks Vault ---------- */
  const MNEMONICS = [
    { word: 'Abundant', pron: 'अबंडेंट', hi: 'प्रचुर / भरपूर', trick: 'अब + अंडे (Ab-undant) → "अब अंडे बहुत मात्रा में हैं" = प्रचुर!', ex: 'India has abundant sunshine.' },
    { word: 'Candid', pron: 'कैन्डिड', hi: 'स्पष्टवादी / सच्चा', trick: 'कैंडी (Candy) → बच्चे कैंडी खाते ही सच बोल देते हैं = स्पष्टवादी!', ex: 'Give me your candid opinion.' },
    { word: 'Diligent', pron: 'डिलिजेंट', hi: 'परिश्रमी / मेहनती', trick: 'दिल्ली + एजेंट → दिल्ली के एजेंट बहुत मेहनती होते हैं!', ex: 'Riya is a diligent student.' },
    { word: 'Frugal', pron: 'फ़्रूगल', hi: 'मितव्ययी / कम खर्च करने वाला', trick: 'फ़्री + गल → जो हर चीज़ फ़्री या कम खर्च में चलाए!', ex: 'Frugal habits save money.' },
    { word: 'Gregarious', pron: 'ग्रिगेरियस', hi: 'मिलनसार / झुंड में रहने वाला', trick: 'Group + यार → जो ग्रुप और यारों के साथ रहना पसंद करे!', ex: 'Humans are gregarious by nature.' },
    { word: 'Lethargic', pron: 'लिथार्जिक', hi: 'आलसी / सुस्त', trick: 'लेट + अर्जी → जो हमेशा लेट कर अर्जी दे, बड़ा आलसी है!', ex: 'Heavy meals make us lethargic.' },
    { word: 'Benevolent', pron: 'बेनेवॉलेंट', hi: 'दयालु / परोपकारी', trick: 'Bene (अच्छा) + वेल → भला करने वाला दयालु व्यक्ति!', ex: 'The benevolent teacher helped everyone.' },
    { word: 'Audacious', pron: 'ऑडेशस', hi: 'साहसी / निडर', trick: 'ऑडी (Audi) → बिना डर के तेज़ Audi चलाने वाला साहसी!', ex: 'It was an audacious plan.' },
    { word: 'Lucid', pron: 'ल्यूसिड', hi: 'स्पष्ट / सरल समझने योग्य', trick: 'Light / ल्यू → बिल्कुल रोशनी की तरह साफ-साफ समझाया गया!', ex: 'Her explanation was very lucid.' },
    { word: 'Ephemeral', pron: 'इफ़ेमरल', hi: 'क्षणभंगुर / अल्पकालिक', trick: 'ई-फ़ेम (e-Fame) → इंटरनेट की शोहरत दो दिन की होती है!', ex: 'Fame is often ephemeral.' },
    { word: 'Meticulous', pron: 'मेटिक्युलस', hi: 'अति सावधान / बारीकी से करने वाला', trick: 'मैथ + कैलकुलस → मैथ-कैलकुलस हल करने में हर बारीकी का ध्यान!', ex: 'A surgeon must be meticulous.' },
    { word: 'Verbose', pron: 'वर्बोस', hi: 'वाचाल / ज़रूरत से ज़्यादा शब्दों वाला', trick: 'Verbs + बोस → बात-बात में बहुत सारे शब्द/बोस गिराने वाला!', ex: 'Avoid verbose answers in exams.' },
    { word: 'Pragmatic', pron: 'प्रैगमैटिक', hi: 'व्यावहारिक', trick: 'प्रैक्टिकल + मैट → जो प्रैक्टिकल सोच रखे!', ex: 'Take a pragmatic approach.' },
    { word: 'Resilient', pron: 'रेज़िलिएंट', hi: 'लचीला / मुसीबत से तुरंत उबरने वाला', trick: 'Re-सेटल → गिरकर फिर से संभल जाने वाला!', ex: 'Children are remarkably resilient.' },
    { word: 'Ambiguous', pron: 'ऐम्बिग्युअस', hi: 'अस्पष्ट / दो अर्थों वाला', trick: 'अम्बी (दो) + गेस → दो मतलब निकलने से अंदाज़ा लगाना कठिन!', ex: 'His reply was ambiguous.' },
    { word: 'Zealous', pron: 'ज़ेलस', hi: 'उत्साही / जोशीला', trick: 'Zeal (जोश) → पूरे जोश व लगन से काम करने वाला!', ex: 'She is a zealous learner.' }
  ];

  function renderMnemonicVault(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'mnemonic-vault-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Memory Mnemonic Tricks Vault (' + MNEMONICS.length + ' Unforgettable Words)',
      hi: 'मज़ेदार हिंदी-कनेक्शन ट्रिक शब्दकोश (एक बार पढ़ें, कभी न भूलें)'
    }));

    const searchIn = U.el('input', { type: 'search', class: 'input-field', style: 'margin:10px 0;', placeholder: 'Search mnemonic word or Hindi meaning...' });
    const grid = U.el('div', { class: 'grid-2', style: 'gap:12px;' });

    function paint() {
      const q = (searchIn.value || '').trim().toLowerCase();
      const rows = MNEMONICS.filter((m) => !q || (m.word + ' ' + m.hi + ' ' + m.trick).toLowerCase().includes(q));
      grid.innerHTML = '';
      rows.forEach((m) => {
        const box = U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: m.word + ' (' + m.pron + ')' }),
            U.createSpeakButton(m.word + '. ' + m.ex)
          ]),
          U.el('div', { lang: 'hi', style: 'font-weight:700; margin:4px 0;', text: 'अर्थ: ' + m.hi }),
          U.el('div', { lang: 'hi', style: 'padding:6px 9px; border-radius:8px; background:var(--warn-bg); border:1px solid var(--warn-border); font-size:0.84rem;', text: '💡 Trick: ' + m.trick }),
          U.el('div', { style: 'font-size:0.82rem; color:var(--text-secondary); margin-top:6px;', text: 'Example: ' + m.ex })
        ]);
        grid.appendChild(box);
      });
    }
    searchIn.addEventListener('input', U.debounce(paint, 100));
    paint();
    card.appendChild(searchIn);
    card.appendChild(grid);
    container.appendChild(card);
  }

  /* ---------- 7. Real-Life Forms & Document Simulator ---------- */
  function renderRealFormsSim(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'real-forms-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Real-Life Forms & Formal Document Simulator',
      hi: 'बैंक पर्ची, अवकाश पत्र और बायो-डाटा फ़ॉर्म भरने का लाइव अभ्यास'
    }));

    const typeSel = U.el('select', { id: 'realform-type', class: 'select-field', style: 'max-width:320px; margin:10px 0;' }, [
      U.el('option', { value: 'leave', text: '1. Formal School / Office Leave Application' }),
      U.el('option', { value: 'bank', text: '2. Bank Deposit / Account Help Request' }),
      U.el('option', { value: 'resume', text: '3. Student Resume / Bio-Data Header' })
    ]);
    const host = U.el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px;' });
    const feedback = U.el('div', { id: 'realform-feedback', class: 'panel panel-rule', style: 'margin-top:12px;' });

    function buildForm() {
      host.innerHTML = '';
      feedback.textContent = 'Fill all boxes cleanly and click Verify Form Format.';
      const mode = typeSel.value;

      const fCol = U.el('div', { style: 'display:flex; flex-direction:column; gap:8px;' });
      const salSel = U.el('select', { class: 'select-field' }, [
        U.el('option', { value: 'good', text: mode === 'resume' ? 'Objective: Seeking learning & growth role' : 'Respected Sir / Madam,' }),
        U.el('option', { value: 'bad', text: mode === 'resume' ? 'Give me any job fast' : 'Hey buddy / Dear bro,' })
      ]);
      const nameIn = U.el('input', { type: 'text', class: 'input-field', value: 'Aarav Sharma', placeholder: 'Full Name' });
      const subjIn = U.el('input', { type: 'text', class: 'input-field', value: mode === 'bank' ? 'Update mobile number in savings account' : (mode === 'resume' ? 'B.Sc. Student | Spoken & Written English' : 'Application for two days sick leave'), placeholder: 'Subject / Headline' });
      const signSel = U.el('select', { class: 'select-field' }, [
        U.el('option', { value: 'good', text: mode === 'resume' ? 'Declaration: Information above is true.' : 'Yours faithfully / Yours obediently' }),
        U.el('option', { value: 'bad', text: 'Bye see you later!' })
      ]);
      const checkBtn = U.el('button', { type: 'button', id: 'realform-check-btn', class: 'btn btn-primary', text: '✓ Verify Format & Score' });

      fCol.appendChild(U.el('label', { style: 'font-weight:700; font-size:0.82rem;', text: 'Applicant / Student Name' }));
      fCol.appendChild(nameIn);
      fCol.appendChild(U.el('label', { style: 'font-weight:700; font-size:0.82rem;', text: 'Subject / Title' }));
      fCol.appendChild(subjIn);
      fCol.appendChild(U.el('label', { style: 'font-weight:700; font-size:0.82rem;', text: 'Formal Salutation / Opening' }));
      fCol.appendChild(salSel);
      fCol.appendChild(U.el('label', { style: 'font-weight:700; font-size:0.82rem;', text: 'Closing / Sign-Off' }));
      fCol.appendChild(signSel);
      fCol.appendChild(checkBtn);

      const preview = U.el('pre', { style: 'margin:0; padding:12px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); white-space:pre-wrap; font-family:inherit; font-size:0.86rem; line-height:1.6;' });

      function updatePreview() {
        const dt = new Date().toLocaleDateString();
        const salTxt = salSel.options[salSel.selectedIndex].text;
        const signTxt = signSel.options[signSel.selectedIndex].text;
        if (mode === 'resume') {
          preview.textContent = 'CURRICULUM VITAE / BIO-DATA\nName: ' + (nameIn.value || '___') + '\nHeadline: ' + (subjIn.value || '___') + '\n' + salTxt + '\nDate: ' + dt + '\n' + signTxt;
        } else {
          preview.textContent = 'Date: ' + dt + '\nTo, The Authority / Manager,\nSubject: ' + (subjIn.value || '___') + '\n\n' + salTxt + '\nI respectfully submit this formal request regarding ' + (subjIn.value || 'the subject') + '.\n\n' + signTxt + '\n' + (nameIn.value || '___');
        }
      }

      checkBtn.addEventListener('click', () => {
        let score = 0;
        const tips = [];
        if ((nameIn.value || '').trim().length >= 3) score += 25; else tips.push('Enter full name properly.');
        if ((subjIn.value || '').trim().length >= 8) score += 25; else tips.push('Write a clear, specific subject line.');
        if (salSel.value === 'good') score += 25; else tips.push('Avoid casual greetings ("Hey buddy") in formal documents.');
        if (signSel.value === 'good') score += 25; else tips.push('Always end formal letters with "Yours faithfully / sincerely".');
        feedback.innerHTML = '<strong>Format Score: ' + score + '/100</strong>' + (tips.length ? (' — Tips: ' + tips.join(' ')) : ' — Perfect formal structure! / बिल्कुल सही औपचारिक प्रारूप!');
        if (score === 100 && global.GrammarProgress) global.GrammarProgress.addXp(15);
      });

      [nameIn, subjIn, salSel, signSel].forEach((el) => el.addEventListener('input', updatePreview));
      salSel.addEventListener('change', updatePreview);
      signSel.addEventListener('change', updatePreview);
      updatePreview();

      host.appendChild(fCol);
      host.appendChild(preview);
    }

    typeSel.addEventListener('change', buildForm);
    card.appendChild(typeSel);
    card.appendChild(host);
    card.appendChild(feedback);
    buildForm();
    container.appendChild(card);
  }

  /* ---------- 8. Interactive Branching Dialogue Stories ---------- */
  const BRANCHING_STORIES = [
    {
      id: 'interview',
      title: 'Job Interview Scenario / नौकरी साक्षात्कार',
      turns: [
        {
          speakerEn: 'Interviewer: "Good morning! Please take a seat and tell me about yourself."',
          speakerHi: 'साक्षात्कारकर्ता: "सुप्रभात! कृपया बैठिए और अपने बारे में बताइए।"',
          choices: [
            { text: 'Good morning! Thank you. I am a Commerce graduate with strong communication skills.', pts: 20, nextReply: 'Great start! Confidence and politeness work best in interviews.', ok: true },
            { text: 'Morning! Ask me whatever you want.', pts: 5, nextReply: 'Too casual! Better to greet politely and summarize your education.', ok: false },
            { text: 'Myself Riya from Jaipur.', pts: 8, nextReply: 'Tip: Avoid "Myself + Name"; always say "I am Riya" or "My name is Riya".', ok: false }
          ]
        },
        {
          speakerEn: 'Interviewer: "What is your biggest strength in teamwork?"',
          speakerHi: 'साक्षात्कारकर्ता: "टीमवर्क में आपकी सबसे बड़ी ताकत क्या है?"',
          choices: [
            { text: 'I listen carefully to teammates and help complete deadlines on time.', pts: 20, nextReply: 'Excellent! Clear action verbs show real reliability.', ok: true },
            { text: 'I am having no weakness only strength.', pts: 5, nextReply: 'Tip: Never use "am having" for permanent traits; use Simple Present.', ok: false },
            { text: 'I always do work fast.', pts: 12, nextReply: 'Good, though "I consistently meet deadlines" sounds more professional.', ok: true }
          ]
        },
        {
          speakerEn: 'Interviewer: "When can you join if selected?"',
          speakerHi: 'साक्षात्कारकर्ता: "चयन होने पर आप कब से काम शुरू कर सकते हैं?"',
          choices: [
            { text: 'I can join immediately from next Monday.', pts: 20, nextReply: 'Clear, direct, and polite — interview cleared!', ok: true },
            { text: 'I am join tomorrow itself.', pts: 5, nextReply: 'Tip: Say "I can join" instead of "I am join".', ok: false },
            { text: 'I will thinking and tell.', pts: 5, nextReply: 'Tip: With "will", always use V1: "I will think and let you know."', ok: false }
          ]
        }
      ]
    },
    {
      id: 'airport',
      title: 'Airport Check-In Desk / हवाई अड्डा चेक-इन',
      turns: [
        {
          speakerEn: 'Staff: "Welcome! May I see your passport and boarding pass, please?"',
          speakerHi: 'कर्मचारी: "स्वागत है! कृपया अपना पासपोर्ट और बोर्डिंग पास दिखाइए?"',
          choices: [
            { text: 'Sure, here they are. Could I get a window seat if available?', pts: 20, nextReply: 'Wonderful! "Could I..." is the gold standard for polite requests.', ok: true },
            { text: 'Give me window seat now.', pts: 5, nextReply: 'Too demanding! Use "May I" or "Could I please".', ok: false },
            { text: 'Take this.', pts: 10, nextReply: 'Better to say "Certainly, here you go."', ok: true }
          ]
        },
        {
          speakerEn: 'Staff: "Where is your luggage? Is it under 15 kg?"',
          speakerHi: 'कर्मचारी: "आपका सामान कहाँ है? क्या यह 15 किलो से कम है?"',
          choices: [
            { text: 'Yes, I weighed it at home. It is 13 kg.', pts: 20, nextReply: 'Accurate Past Simple ("weighed") and crisp reply!', ok: true },
            { text: 'My luggages are 13 kg.', pts: 5, nextReply: 'Grammar Rule: "Luggage" is uncountable — never say "luggages" or "are"!', ok: false },
            { text: 'I am not knowing weight.', pts: 5, nextReply: 'Tip: Know is a stative verb — say "I do not know".', ok: false }
          ]
        }
      ]
    },
    {
      id: 'doctor',
      title: 'Doctor Clinic Consultation / डॉक्टर क्लिनिक',
      turns: [
        {
          speakerEn: 'Doctor: "Hello! How long have you had this fever and cough?"',
          speakerHi: 'डॉक्टर: "नमस्ते! आपको यह बुखार और खाँसी कितने दिनों से है?"',
          choices: [
            { text: 'I have had this fever since Tuesday evening.', pts: 20, nextReply: 'Perfect Present Perfect + "since" for a starting point!', ok: true },
            { text: 'I am having fever from two days.', pts: 5, nextReply: 'Indianism Fix: Say "I have had fever for two days", not "from".', ok: false },
            { text: 'Since two days I got cough.', pts: 10, nextReply: 'Use "for" with duration ("for two days") and "since" with exact day.', ok: true }
          ]
        },
        {
          speakerEn: 'Doctor: "Please take these tablets twice a day after meals."',
          speakerHi: 'डॉक्टर: "कृपया ये गोलियाँ दिन में दो बार भोजन के बाद लें।"',
          choices: [
            { text: 'Thank you, Doctor. Should I avoid cold water too?', pts: 20, nextReply: 'Polite follow-up question using Modal "Should"!', ok: true },
            { text: 'Ok I will takes it.', pts: 5, nextReply: 'Grammar Rule: Never add -s after modal "will": use "I will take them".', ok: false },
            { text: 'When I coming next time?', pts: 5, nextReply: 'Say: "When should I come for a check-up?"', ok: false }
          ]
        }
      ]
    }
  ];

  function renderBranchingStories(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'branching-stories-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Interactive Branching Dialogue Stories',
      hi: 'इंटरैक्टिव संवाद कहानियाँ (सही वाक्य चुनें और कहानी आगे बढ़ाएँ)'
    }));

    const storySel = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0 14px;' });
    const stage = U.el('div', { id: 'branching-story-stage' });

    let activeStory = BRANCHING_STORIES[0];
    let turnIdx = 0;
    let totalScore = 0;

    function paintStory() {
      storySel.querySelectorAll('button').forEach((b) => {
        b.className = 'btn btn-sm ' + (b.dataset.sid === activeStory.id ? 'btn-primary' : 'btn-outline');
      });
      stage.innerHTML = '';

      if (turnIdx >= activeStory.turns.length) {
        stage.appendChild(U.semanticPanel('success', 'Dialogue Completed! Score: ' + totalScore, 'संवाद पूर्ण! आपका स्कोर: ' + totalScore, 'spark', [
          U.el('p', { text: 'Great communication practice! Replay or choose another real-life scenario.' }),
          U.el('button', { type: 'button', class: 'btn btn-primary btn-sm', text: '↻ Replay Scenario', onClick: () => { turnIdx = 0; totalScore = 0; paintStory(); } })
        ]));
        if (global.GrammarProgress) global.GrammarProgress.addXp(totalScore);
        return;
      }

      const turn = activeStory.turns[turnIdx];
      stage.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
        U.el('span', { class: 'badge badge-primary', text: 'Turn ' + (turnIdx + 1) + ' / ' + activeStory.turns.length }),
        U.el('span', { class: 'badge badge-warn', text: 'Score: ' + totalScore + ' XP' })
      ]));

      const bubble = U.el('div', { class: 'panel panel-definition', style: 'margin-bottom:12px;' }, [
        U.el('div', { style: 'font-weight:800; font-size:0.98rem;', text: turn.speakerEn }),
        U.el('div', { lang: 'hi', style: 'color:var(--text-secondary); margin:4px 0 8px;', text: turn.speakerHi }),
        U.createSpeakButton(turn.speakerEn)
      ]);
      stage.appendChild(bubble);

      const fb = U.el('div', { style: 'margin-top:10px;' });
      const chWrap = U.el('div', { style: 'display:flex; flex-direction:column; gap:8px;' });
      let picked = false;
      turn.choices.forEach((ch) => {
        const btn = U.el('button', {
          type: 'button',
          class: 'btn btn-outline',
          style: 'justify-content:flex-start; text-align:left; white-space:normal;',
          text: ch.text,
          onClick: () => {
            if (picked) return;
            picked = true;
            totalScore += ch.pts;
            btn.className = 'btn ' + (ch.ok ? 'btn-primary' : 'btn-danger');
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ch.ok ? 'success' : 'warning', '+' + ch.pts + ' pts Feedback', 'सुझाव', 'info', [
              U.el('div', { style: 'font-weight:700;', text: ch.nextReply }),
              U.el('button', {
                type: 'button',
                class: 'btn btn-sm btn-primary',
                style: 'margin-top:8px;',
                text: 'Continue →',
                onClick: () => { turnIdx += 1; paintStory(); }
              })
            ]));
          }
        });
        chWrap.appendChild(btn);
      });
      stage.appendChild(chWrap);
      stage.appendChild(fb);
    }

    BRANCHING_STORIES.forEach((st) => {
      storySel.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        'data-sid': st.id,
        text: st.title,
        onClick: () => { activeStory = st; turnIdx = 0; totalScore = 0; paintStory(); }
      }));
    });
    card.appendChild(storySel);
    card.appendChild(stage);
    paintStory();
    container.appendChild(card);
  }

  /* ---------- 9. Competitive Spot-the-Error (A/B/C/D) Game ---------- */
  const SPOT_ERROR_BANK = [
    { parts: ['One of my best friend', 'lives near', 'the railway station.', 'No Error'], err: 0, fix: 'One of my best friends', hi: '"One of..." के बाद हमेशा बहुवचन संज्ञा (friends) आती है।' },
    { parts: ['She has been waiting', 'for the bus', 'since two hours.', 'No Error'], err: 2, fix: 'for two hours', hi: 'अनिश्चित अवधि (two hours) के साथ "since" नहीं, "for" लगता है।' },
    { parts: ['Neither Ram nor his brothers', 'was present', 'at the function.', 'No Error'], err: 1, fix: 'were present', hi: '"Neither...nor" में क्रिया नजदीकी कर्ता (brothers = plural) के अनुसार "were" होगी।' },
    { parts: ['He did not wrote', 'any letter to', 'his parents last week.', 'No Error'], err: 0, fix: 'He did not write', hi: '"did not" के बाद हमेशा V1 (write) लगती है, V2 (wrote) नहीं।' },
    { parts: ['Unless you do not work hard,', 'you cannot pass', 'this examination.', 'No Error'], err: 0, fix: 'Unless you work hard,', hi: '"Unless" स्वयं नकारात्मक है, इसलिए उसके साथ "do not" नहीं लगाते।' },
    { parts: ['My cousin brother', 'is a doctor', 'in a government hospital.', 'No Error'], err: 0, fix: 'My cousin', hi: 'अंग्रेज़ी में "cousin brother/sister" गलत है—केवल "cousin" लिखते हैं।' },
    { parts: ['Please return back', 'all library books', 'before Monday.', 'No Error'], err: 0, fix: 'Please return', hi: '"Return" में वापस लौटना पहले से है, साथ में "back" अनावश्यक है।' },
    { parts: ['Every student in the class', 'have submitted', 'their project report.', 'No Error'], err: 1, fix: 'has submitted', hi: '"Every student" एकवचन (Singular) है, अतः क्रिया "has" लगेगी।' },
    { parts: ['Gold is more heavier', 'than silver', 'or aluminium.', 'No Error'], err: 0, fix: 'Gold is heavier', hi: 'दो Comparative ("more" + "heavier") एक साथ नहीं लगाते।' },
    { parts: ['The sceneries of Kashmir', 'attracts tourists', 'from all over the world.', 'No Error'], err: 0, fix: 'The scenery of Kashmir', hi: '"Scenery", "luggage", "furniture" आदि हमेशा एकवचन में रहते हैं।' },
    { parts: ['I look forward to meet', 'all my childhood friends', 'this Sunday.', 'No Error'], err: 0, fix: 'I look forward to meeting', hi: '"Look forward to" के बाद हमेशा Verb-ing (Gerund: meeting) आता है।' },
    { parts: ['Although he was tired,', 'but he finished', 'his revision completely.', 'No Error'], err: 1, fix: 'yet he finished / he finished', hi: '"Although" के साथ "but" नहीं लगाते (केवल comma या "yet" लगाते हैं)।' }
  ];

  function renderSpotErrorGame(arena) {
    const U = global.GrammarUtils;
    arena.innerHTML = '';

    const pool = U.shuffleArray(SPOT_ERROR_BANK.slice());
    let idx = 0;
    let score = 0;
    let answered = false;

    const head = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
    const wrap = U.el('div', { id: 'spot-error-stage' });
    arena.appendChild(head);
    arena.appendChild(wrap);

    function paint() {
      answered = false;
      const q = pool[idx % pool.length];
      head.innerHTML = '';
      head.appendChild(U.el('strong', { text: '🎯 Spot-the-Error (SSC / Banking / Board Pattern)' }));
      head.appendChild(U.el('span', { class: 'badge badge-primary', text: 'Q ' + (idx + 1) + ' / ' + pool.length + ' · Score: ' + score }));

      wrap.innerHTML = '';
      wrap.appendChild(U.el('p', { style: 'font-size:0.88rem; color:var(--text-secondary); margin-bottom:10px;', text: 'Tap the part (A / B / C / D) that contains a grammatical error:' }));

      const partsRow = U.el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; margin-bottom:12px;' });
      const fb = U.el('div');
      const labels = ['(A)', '(B)', '(C)', '(D)'];
      q.parts.forEach((pTxt, pIdx) => {
        const b = U.el('button', {
          type: 'button',
          class: 'btn btn-outline',
          style: 'white-space:normal; text-align:left; justify-content:flex-start;',
          text: labels[pIdx] + ' ' + pTxt,
          onClick: () => {
            if (answered) return;
            answered = true;
            const ok = pIdx === q.err;
            if (ok) {
              score += 10;
              b.className = 'btn btn-primary';
              if (global.GrammarProgress) {
                global.GrammarProgress.addXp(10);
                global.GrammarProgress.recordHighScore('spot-error', score, 1);
              }
            } else {
              b.className = 'btn btn-danger';
            }
            fb.innerHTML = '';
            fb.appendChild(U.semanticPanel(ok ? 'success' : 'warning', (ok ? '✓ Correct! ' : '✗ Correct Part: ' + labels[q.err] + ' — ') + 'Fix: ' + q.fix, q.hi, 'info', [
              U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', style: 'margin-top:8px;', text: 'Next Question →', onClick: () => { idx += 1; paint(); } })
            ]));
          }
        });
        partsRow.appendChild(b);
      });
      wrap.appendChild(partsRow);
      wrap.appendChild(fb);
    }
    paint();
  }

  /* ---------- 10. 2-Player Same-Device Pass & Play Quiz Battle ---------- */
  function renderPassAndPlayGame(arena) {
    const U = global.GrammarUtils;
    arena.innerHTML = '';

    const setupBox = U.el('div', { id: 'pass-play-stage' });
    arena.appendChild(setupBox);

    const QUESTIONS = [
      { q: 'Choose the correct article: "He is ___ honest officer."', opts: ['a', 'an', 'the', 'no article'], ans: 1 },
      { q: 'Identify V2 of "Write":', opts: ['writed', 'written', 'wrote', 'writes'], ans: 2 },
      { q: 'Which preposition fits? "We reached Mumbai ___ Monday."', opts: ['in', 'on', 'at', 'since'], ans: 1 },
      { q: 'Correct Passive of "She sings a song."', opts: ['A song is sung by her.', 'A song was sung by her.', 'A song is singing by her.', 'Her sang a song.'], ans: 0 },
      { q: 'Meaning of idiom "Once in a blue moon":', opts: ['Every night', 'Very rarely', 'Under water', 'Quickly'], ans: 1 },
      { q: 'Choose the right tag: "Riya works here, ___?"', opts: ['isn’t she', 'doesn’t she', 'didn’t she', 'don’t she'], ans: 1 },
      { q: 'Synonym of "Abundant":', opts: ['Scarce', 'Plentiful', 'Tiny', 'Angry'], ans: 1 },
      { q: 'Which is an Abstract Noun?', opts: ['Table', 'Honesty', 'Jaipur', 'Mango'], ans: 1 },
      { q: 'Fill modal: "___ I come in, Sir?"', opts: ['Can', 'Must', 'May', 'Should'], ans: 2 },
      { q: 'Correct spelling:', opts: ['Recieve', 'Receive', 'Receeve', 'Recive'], ans: 1 }
    ];

    let p1Name = 'Player 1';
    let p2Name = 'Player 2';
    let scores = [0, 0];
    let turn = 0; // 0 -> P1, 1 -> P2
    let qIdx = 0;

    function showStart() {
      setupBox.innerHTML = '';
      setupBox.appendChild(U.el('h3', { text: '👥 2-Player Same-Device Pass & Play Battle' }));
      setupBox.appendChild(U.el('p', { style: 'font-size:0.86rem; color:var(--text-secondary);', text: 'Compete turn-by-turn on the same phone or laptop across 10 fast questions!' }));
      const row = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0;' });
      const in1 = U.el('input', { type: 'text', class: 'input-field', value: p1Name, style: 'max-width:190px;', placeholder: 'Player 1 Name' });
      const in2 = U.el('input', { type: 'text', class: 'input-field', value: p2Name, style: 'max-width:190px;', placeholder: 'Player 2 Name' });
      const startBtn = U.el('button', {
        type: 'button',
        id: 'pass-play-start-btn',
        class: 'btn btn-primary',
        text: '⚔️ Start 10-Q Battle',
        onClick: () => {
          p1Name = (in1.value || '').trim() || 'Player 1';
          p2Name = (in2.value || '').trim() || 'Player 2';
          scores = [0, 0];
          turn = 0;
          qIdx = 0;
          paintTurn();
        }
      });
      row.appendChild(in1);
      row.appendChild(in2);
      row.appendChild(startBtn);
      setupBox.appendChild(row);
    }

    function paintTurn() {
      setupBox.innerHTML = '';
      const board = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 12px; border-radius:10px; background:var(--bg-surface-2); margin-bottom:12px;' }, [
        U.el('span', { class: 'badge ' + (turn === 0 ? 'badge-primary' : ''), text: p1Name + ': ' + scores[0] }),
        U.el('span', { class: 'badge badge-warn', text: qIdx < QUESTIONS.length ? ('Turn: ' + (turn === 0 ? p1Name : p2Name) + ' (Q' + (qIdx + 1) + '/10)') : 'Match Over' }),
        U.el('span', { class: 'badge ' + (turn === 1 ? 'badge-primary' : ''), text: p2Name + ': ' + scores[1] })
      ]);
      setupBox.appendChild(board);

      if (qIdx >= QUESTIONS.length) {
        const winMsg = scores[0] === scores[1] ? '🤝 Match Draw!' : ('🏆 Winner: ' + (scores[0] > scores[1] ? p1Name : p2Name) + '!');
        setupBox.appendChild(U.semanticPanel('success', winMsg, 'मुकाबला समाप्त!', 'spark', [
          U.el('button', { type: 'button', class: 'btn btn-primary btn-sm', text: '↻ Play Again', onClick: showStart })
        ]));
        return;
      }

      const item = QUESTIONS[qIdx];
      setupBox.appendChild(U.el('h4', { style: 'margin-bottom:10px;', text: item.q }));
      const grid = U.el('div', { style: 'display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px;' });
      let done = false;
      item.opts.forEach((opt, oIdx) => {
        const btn = U.el('button', {
          type: 'button',
          class: 'btn btn-outline',
          text: opt,
          onClick: () => {
            if (done) return;
            done = true;
            if (oIdx === item.ans) {
              scores[turn] += 10;
              btn.className = 'btn btn-primary';
            } else {
              btn.className = 'btn btn-danger';
            }
            setTimeout(() => {
              qIdx += 1;
              turn = turn === 0 ? 1 : 0;
              paintTurn();
            }, 650);
          }
        });
        grid.appendChild(btn);
      });
      setupBox.appendChild(grid);
    }

    showStart();
  }

  /* ---------- 11. Speaking Mic Pronunciation Practice (with Offline Type Fallback) ---------- */
  const SPEAK_LINES = [
    { en: 'I practice English grammar every morning.', hi: 'मैं हर सुबह अंग्रेज़ी व्याकरण का अभ्यास करता हूँ।' },
    { en: 'Could you please help me find the library?', hi: 'क्या आप पुस्तकालय खोजने में मेरी मदद कर सकते हैं?' },
    { en: 'She has been working hard since last month.', hi: 'वह पिछले महीने से कड़ी मेहनत कर रही है।' },
    { en: 'Honesty and patience always bring success.', hi: 'ईमानदारी और धैर्य हमेशा सफलता लाते हैं।' },
    { en: 'Please write your name clearly on the form.', hi: 'कृपया फ़ॉर्म पर अपना नाम साफ़-साफ़ लिखें।' }
  ];

  function renderSpeakingMicGame(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'speaking-mic-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Speaking Mic Practice (Pronunciation & Fluency Checker)',
      hi: 'बोलकर उच्चारण जाँचें (माइक या टाइपिंग द्वारा वाक्य मिलान % देखें)'
    }));

    let idx = 0;
    const targetBox = U.el('div', { class: 'panel panel-example', style: 'margin:10px 0;' });
    const statusLine = U.el('div', { style: 'font-size:0.84rem; color:var(--text-secondary); margin:8px 0;' });
    const input = U.el('input', { type: 'text', id: 'mic-spoken-input', class: 'input-field', placeholder: 'Spoken text appears here (or type sentence to test accuracy)...' });
    const scoreBox = U.el('div', { id: 'mic-score-box', style: 'margin-top:10px;' });

    function scoreText(spoken) {
      const targetWords = SPEAK_LINES[idx].en.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean);
      const gotSet = new Set(String(spoken || '').toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean));
      let matched = 0;
      scoreBox.innerHTML = '';
      const row = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;' });
      targetWords.forEach((w) => {
        const hit = gotSet.has(w);
        if (hit) matched += 1;
        row.appendChild(U.el('span', { class: 'badge ' + (hit ? 'badge-success' : 'badge-warn'), text: (hit ? '✓ ' : '✗ ') + w }));
      });
      const pct = Math.round((matched / Math.max(1, targetWords.length)) * 100);
      scoreBox.appendChild(row);
      scoreBox.appendChild(U.el('strong', { style: 'color:var(--primary);', text: 'Accuracy: ' + pct + '% (' + matched + '/' + targetWords.length + ' words matched)' }));
      if (pct >= 80 && global.GrammarProgress) global.GrammarProgress.addXp(15);
    }

    function paint() {
      const item = SPEAK_LINES[idx];
      targetBox.innerHTML = '';
      targetBox.appendChild(U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: item.en }));
      targetBox.appendChild(U.el('div', { lang: 'hi', style: 'margin:4px 0 8px;', text: item.hi }));
      targetBox.appendChild(U.createSpeakButton(item.en));
      input.value = '';
      scoreBox.innerHTML = '';
      statusLine.textContent = 'Step 1: Listen 🔊 → Step 2: Tap 🎤 Speak Now (or type below) to check word accuracy.';
    }

    const ctrl = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
      U.el('button', {
        type: 'button',
        id: 'mic-start-btn',
        class: 'btn btn-primary btn-sm',
        text: '🎤 Speak Now',
        onClick: () => {
          const SR = global.SpeechRecognition || global.webkitSpeechRecognition;
          if (!SR) {
            statusLine.textContent = 'Browser mic SpeechRecognition is unavailable here — type the sentence below and click Check Match!';
            input.focus();
            return;
          }
          try {
            const rec = new SR();
            rec.lang = 'en-IN';
            rec.interimResults = false;
            statusLine.textContent = '🎙️ Listening... Speak the sentence clearly!';
            rec.onresult = (ev) => {
              const transcript = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
              input.value = transcript;
              scoreText(transcript);
              statusLine.textContent = 'Captured: "' + transcript + '"';
            };
            rec.onerror = () => {
              statusLine.textContent = 'Mic unavailable/blocked — use Check Match input below.';
            };
            rec.start();
          } catch (e) {
            statusLine.textContent = 'Use Check Match input below.';
          }
        }
      }),
      U.el('button', { type: 'button', id: 'mic-check-btn', class: 'btn btn-outline btn-sm', text: '✓ Check Match', onClick: () => scoreText(input.value) }),
      U.el('button', { type: 'button', class: 'btn btn-outline btn-sm', text: 'Next Sentence →', onClick: () => { idx = (idx + 1) % SPEAK_LINES.length; paint(); } })
    ]);

    paint();
    card.appendChild(targetBox);
    card.appendChild(statusLine);
    card.appendChild(ctrl);
    card.appendChild(input);
    card.appendChild(scoreBox);
    container.appendChild(card);
  }

  /* ---------- 12. Unified SRS Daily 10-Word & Mistake Review Deck ---------- */
  function renderUnifiedSrs10(container) {
    const U = global.GrammarUtils;
    const p = global.GrammarProgress ? global.GrammarProgress.getProgress() : {};
    const vault = (global.GrammarData && global.GrammarData.vocabVault) || {};
    container.innerHTML = '';

    const deck = [];
    const seen = new Set();
    function pushItem(word, hi, note) {
      const k = String(word || '').toLowerCase();
      if (!k || seen.has(k) || deck.length >= 10) return;
      seen.add(k);
      deck.push({ word, hi, note });
    }
    (p.errorNotebook || []).forEach((e) => pushItem(e.correctAnswer || e.promptEn, e.reasonHi || 'त्रुटि सुधार', 'From Error Log'));
    (p.bookmarks || []).forEach((b) => pushItem(b.titleEn, b.titleHi || '', 'Bookmarked'));
    (p.customVocab || []).forEach((c) => pushItem(c.word, c.meaningHi || '', 'My Custom Vocab'));
    (vault.words || []).slice(0, 15).forEach((w) => pushItem(w.word, w.meaningHi || '', w.category || 'Vocab'));

    const card = U.el('section', { class: 'card', id: 'unified-srs10-card', style: 'margin-bottom:18px; border-left:5px solid var(--amber-cta);' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Unified SRS Daily 10-Word Smart Review Deck',
      hi: 'दैनिक 10 कठिन शब्द व त्रुटि रिवीज़न डेक'
    }));

    let cur = 0;
    let revealed = false;
    const stage = U.el('div', { style: 'margin-top:10px;' });

    function paintDeck() {
      stage.innerHTML = '';
      if (!deck.length) {
        stage.textContent = 'No review items available yet.';
        return;
      }
      if (cur >= deck.length) {
        stage.appendChild(U.semanticPanel('success', 'Daily 10-Word Review Completed! (+25 XP)', 'आज का 10-शब्द रिवीज़न पूर्ण!', 'spark', [
          U.el('button', { type: 'button', class: 'btn btn-primary btn-sm', text: '↻ Restart 10-Word Deck', onClick: () => { cur = 0; revealed = false; paintDeck(); } })
        ]));
        if (global.GrammarProgress) global.GrammarProgress.addXp(25);
        return;
      }
      const item = deck[cur];
      const strength = global.GrammarProgress && global.GrammarProgress.getWordStrength ? global.GrammarProgress.getWordStrength(item.word) : { label: 'New', cls: '' };
      stage.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;' }, [
        U.el('span', { class: 'badge badge-primary', text: 'Card ' + (cur + 1) + ' / ' + deck.length + ' · ' + item.note }),
        U.el('span', { class: 'badge ' + strength.cls, text: 'Strength: ' + strength.label })
      ]));
      const box = U.el('div', { style: 'padding:16px; border-radius:12px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); text-align:center;' }, [
        U.el('div', { style: 'font-size:1.3rem; font-weight:900; color:var(--primary);', text: item.word }),
        revealed ? U.el('div', { lang: 'hi', style: 'margin-top:8px; font-weight:700; font-size:1.05rem;', text: item.hi || '—' }) : U.el('div', { style: 'margin-top:8px; font-size:0.84rem; color:var(--text-muted);', text: 'Tap "Reveal Meaning" to check yourself' }),
        U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:12px;' }, [
          U.createSpeakButton(item.word),
          U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: revealed ? 'Hide' : '👁 Reveal Meaning', onClick: () => { revealed = !revealed; paintDeck(); } }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            text: '✓ Know It (+5 XP)',
            onClick: () => {
              if (global.GrammarProgress && global.GrammarProgress.bumpWordMastery) global.GrammarProgress.bumpWordMastery(item.word, 1);
              cur += 1;
              revealed = false;
              paintDeck();
            }
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-amber',
            text: '↻ Review Again',
            onClick: () => { cur += 1; revealed = false; paintDeck(); }
          })
        ])
      ]);
      stage.appendChild(box);
    }

    paintDeck();
    card.appendChild(stage);
    container.appendChild(card);
  }

  /* ---------- 10. Interactive Tense Time-Travel Slider ---------- */
  function renderTenseTimeTravel(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'lab-timetravel-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Interactive Tense Time-Travel Slider (Past ← Now → Future)',
      hi: 'इंटरैक्टिव काल समय-रेखा स्लाइडर (एक क्रिया के सभी समय-बिंदु)'
    }));

    const VERBS = [
      { v1: 'write', v2: 'wrote', v3: 'written', ving: 'writing', v5: 'writes', obj: 'a letter', hi: 'लिखना' },
      { v1: 'study', v2: 'studied', v3: 'studied', ving: 'studying', v5: 'studies', obj: 'grammar', hi: 'अध्ययन करना' },
      { v1: 'speak', v2: 'spoke', v3: 'spoken', ving: 'speaking', v5: 'speaks', obj: 'English', hi: 'बोलना' },
      { v1: 'play', v2: 'played', v3: 'played', ving: 'playing', v5: 'plays', obj: 'cricket', hi: 'खेलना' }
    ];
    let vIdx = 0;
    let timePos = 2;
    const POINTS = [
      { label: 'Far Past', tense: 'Past Perfect', build: (v) => 'She had ' + v.v3 + ' ' + v.obj + ' before noon.', hi: 'उसने दोपहर से पहले ही यह कार्य पूरा कर लिया था।' },
      { label: 'Past Action', tense: 'Past Simple / Cont.', build: (v) => 'She ' + v.v2 + ' ' + v.obj + ' yesterday (was ' + v.ving + ').', hi: 'उसने कल यह कार्य किया (या कर रही थी)।' },
      { label: 'Present Habit', tense: 'Present Simple', build: (v) => 'She ' + v.v5 + ' ' + v.obj + ' every day.', hi: 'वह रोज़ यह कार्य करती है (नियमित आदत)।' },
      { label: 'Right Now', tense: 'Present Continuous / Perfect', build: (v) => 'She is ' + v.ving + ' ' + v.obj + ' right now (has ' + v.v3 + ').', hi: 'वह अभी यह कार्य कर रही है।' },
      { label: 'Future Plan', tense: 'Future Simple / Cont.', build: (v) => 'She will ' + v.v1 + ' ' + v.obj + ' tomorrow (will be ' + v.ving + ').', hi: 'वह कल यह कार्य करेगी।' }
    ];

    const vSel = U.el('select', { class: 'select-field', style: 'max-width:220px; margin:10px 0;' });
    VERBS.forEach((v, i) => vSel.appendChild(U.el('option', { value: String(i), text: v.v1 + ' / ' + v.v2 + ' / ' + v.v3 + ' (' + v.hi + ')' })));
    const slider = U.el('input', { type: 'range', id: 'lab-timetravel-slider', min: '0', max: '4', value: '2', style: 'width:100%; accent-color:var(--primary);' });
    const rail = U.el('div', { style: 'display:flex; justify-content:space-between; font-size:0.75rem; font-weight:700; color:var(--text-secondary); margin-bottom:10px;' },
      POINTS.map((pt) => U.el('span', { text: pt.label }))
    );
    const out = U.el('div');

    function paint() {
      const v = VERBS[vIdx];
      const pt = POINTS[timePos];
      const sent = pt.build(v);
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'panel panel-definition' }, [
        U.el('span', { class: 'badge badge-primary', text: pt.label + ' · ' + pt.tense }),
        U.el('div', { style: 'font-size:1.12rem; font-weight:800; margin-top:6px;', text: sent }),
        U.el('div', { lang: 'hi', style: 'margin-top:4px; color:var(--text-secondary);', text: pt.hi }),
        U.el('div', { style: 'margin-top:8px;' }, [U.createBilingualAudioCell(sent, pt.hi)])
      ]));
    }
    vSel.addEventListener('change', () => { vIdx = Number(vSel.value) || 0; paint(); });
    slider.addEventListener('input', () => { timePos = Number(slider.value) || 0; paint(); });
    card.appendChild(vSel);
    card.appendChild(slider);
    card.appendChild(rail);
    card.appendChild(out);
    paint();
    container.appendChild(card);
  }

  /* ---------- 11. Active ↔ Passive & Direct ↔ Indirect Live Step-Animator ---------- */
  function renderVoiceNarrationAnimator(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'lab-voice-anim-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Active ↔ Passive & Reported Speech Step-by-Step Animator',
      hi: 'Active से Passive और Direct से Indirect परिवर्तन के चरण-दर-चरण नियम'
    }));

    const SAMPLES = [
      { active: 'Riya writes a letter.', subj: 'Riya', verb: 'writes (V5)', obj: 'a letter', aux: 'is', v3: 'written', passive: 'A letter is written by Riya.', direct: 'Riya said, "I am reading now."', indirect: 'Riya said that she was reading then.' },
      { active: 'Aman broke the glass.', subj: 'Aman', verb: 'broke (V2)', obj: 'the glass', aux: 'was', v3: 'broken', passive: 'The glass was broken by Aman.', direct: 'Aman said, "I finished my work."', indirect: 'Aman said that he had finished his work.' },
      { active: 'They are planting trees.', subj: 'They', verb: 'are planting', obj: 'trees', aux: 'are being', v3: 'planted', passive: 'Trees are being planted by them.', direct: 'He said, "We will win today."', indirect: 'He said that they would win that day.' }
    ];
    let idx = 0;
    const bar = U.el('div', { class: 'az-pill-bar', style: 'margin:10px 0;' });
    const stage = U.el('div');

    function paint() {
      bar.querySelectorAll('.az-pill').forEach((b, i) => b.classList.toggle('is-active', i === idx));
      const s = SAMPLES[idx];
      stage.innerHTML = '';
      stage.appendChild(U.el('div', { class: 'grid-4', style: 'gap:8px; margin-bottom:12px;' }, [
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [U.el('span', { class: 'badge badge-primary', text: 'Step 1: Object Front' }), U.el('strong', { style: 'display:block; margin-top:4px;', text: s.obj })]),
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [U.el('span', { class: 'badge badge-warn', text: 'Step 2: Be Aux' }), U.el('strong', { style: 'display:block; margin-top:4px;', text: s.aux })]),
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [U.el('span', { class: 'badge badge-success', text: 'Step 3: Main V3' }), U.el('strong', { style: 'display:block; margin-top:4px;', text: s.v3 })]),
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [U.el('span', { class: 'badge', text: 'Step 4: by + Agent' }), U.el('strong', { style: 'display:block; margin-top:4px;', text: 'by ' + s.subj })])
      ]));
      stage.appendChild(U.semanticPanel('rule', 'Active → Passive Transformation', 'कर्मवाच्य परिवर्तन', 'spark', [
        U.el('div', { text: 'Active: ' + s.active }),
        U.el('strong', { style: 'display:block; color:var(--primary); margin:4px 0;', text: 'Passive: ' + s.passive }),
        U.createBilingualAudioCell(s.active + ' ' + s.passive, '')
      ]));
      stage.appendChild(U.semanticPanel('definition', 'Direct → Indirect Speech Transformation', 'प्रत्यक्ष से अप्रत्यक्ष कथन', 'book', [
        U.el('div', { text: 'Direct: ' + s.direct }),
        U.el('strong', { style: 'display:block; color:var(--secondary); margin:4px 0;', text: 'Indirect: ' + s.indirect }),
        U.createBilingualAudioCell(s.direct + ' ' + s.indirect, '')
      ]));
    }
    SAMPLES.forEach((_, i) => {
      const b = U.el('button', { type: 'button', class: 'az-pill' + (i === 0 ? ' is-active' : ''), text: 'Model ' + (i + 1) });
      b.addEventListener('click', () => { idx = i; paint(); });
      bar.appendChild(b);
    });
    card.appendChild(bar);
    card.appendChild(stage);
    paint();
    container.appendChild(card);
  }

  /* ---------- 12. Degrees of Comparison & Article Visual Machine ---------- */
  function renderDegreesArticleMachine(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'lab-degrees-articles-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Degrees of Comparison & Article (a / an / the) Visual Machine',
      hi: 'तुलना की अवस्थाएँ (Positive · Comparative · Superlative) व आर्टिकल निर्णय यंत्र'
    }));

    const DEGREES = [
      ['tall', 'taller', 'tallest', 'लंबा', 'Riya is tall, Neha is taller, Ananya is the tallest.'],
      ['good', 'better', 'best', 'अच्छा', 'This book is good, that one is better, yours is the best.'],
      ['beautiful', 'more beautiful', 'most beautiful', 'सुंदर', 'Rose is beautiful, lotus is more beautiful.'],
      ['fast', 'faster', 'fastest', 'तेज़', 'Train is fast, airplane is faster, rocket is the fastest.']
    ];
    const degSel = U.el('select', { class: 'select-field', style: 'max-width:260px; margin:10px 0;' });
    DEGREES.forEach((d, i) => degSel.appendChild(U.el('option', { value: String(i), text: d[0] + ' → ' + d[1] + ' → ' + d[2] + ' (' + d[3] + ')' })));
    const degOut = U.el('div');
    function paintDeg() {
      const [p, c, s, hi, ex] = DEGREES[Number(degSel.value) || 0];
      degOut.innerHTML = '';
      degOut.appendChild(U.el('div', { style: 'display:flex; gap:12px; align-items:flex-end; height:120px; padding:10px; border-radius:10px; background:var(--bg-surface-2); border:1px solid var(--border-subtle);' }, [
        U.el('div', { style: 'flex:1; background:#3B82F6; color:#fff; height:45%; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:800; padding:4px;', text: '1. ' + p }),
        U.el('div', { style: 'flex:1; background:#8B5CF6; color:#fff; height:72%; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:800; padding:4px;', text: '2. ' + c }),
        U.el('div', { style: 'flex:1; background:#10B981; color:#fff; height:100%; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:800; padding:4px;', text: '3. the ' + s })
      ]));
      degOut.appendChild(U.bilingualPair({ en: ex, hi: hi + ' — उदाहरण व उच्चारण' }, { noExpand: true }));
      degOut.appendChild(U.el('div', { style: 'margin-top:6px;' }, [U.createBilingualAudioCell(ex, hi)]));
    }
    degSel.addEventListener('change', paintDeg);
    card.appendChild(degSel);
    card.appendChild(degOut);
    paintDeg();

    const artWrap = U.el('div', { class: 'subtopic-card', style: 'margin-top:16px;' });
    artWrap.appendChild(U.bilingualHeading('h3', { en: 'Instant Article Checker (a vs an vs the)', hi: 'कोई भी संज्ञा लिखें → a / an का ध्वनि-नियम देखें' }));
    const aRow = U.el('div', { style: 'display:flex; gap:8px; margin:8px 0;' });
    const aInp = U.el('input', { type: 'text', id: 'lab-article-input', class: 'input-field', value: 'honest man', placeholder: 'e.g. university, umbrella, hour, MLA...' });
    const aOut = U.el('div', { class: 'panel panel-tip' });
    function checkArticle() {
      const w = (aInp.value || '').trim();
      const low = w.toLowerCase();
      if (!low) return;
      const vowelSound = (/^(honest|hour|heir|honor|honour)/.test(low) || (/^[aeiou]/.test(low) && !/^(uni|use|eu|one)/.test(low)) || /^(m\.?a\.?|m\.?l\.?a|s\.?p\.?|x-?ray|f\.?i\.?r)/.test(low));
      const art = vowelSound ? 'an' : 'a';
      aOut.textContent = '→ Use "' + art + ' ' + w + '" (' + (vowelSound ? 'Starts with vowel sound / स्वर ध्वनि (अ/आ/इ/उ/ए/ओ)' : 'Starts with consonant sound / व्यंजन ध्वनि (क, य, व आदि)') + ').';
    }
    aInp.addEventListener('input', checkArticle);
    aRow.appendChild(aInp);
    artWrap.appendChild(aRow);
    artWrap.appendChild(aOut);
    checkArticle();
    card.appendChild(artWrap);
    container.appendChild(card);
  }

  /* ---------- Tool 13: Smart Bilingual Comprehension & Listening Lab ---------- */
  function renderComprehensionLab(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const PASSAGES = [
      {
        id: 'solar-village',
        level: 'Board / SSC Easy–Medium',
        title: 'Sunlight Powers a Rural School',
        hiTitle: 'सौर ऊर्जा से रोशन हुआ ग्रामीण विद्यालय',
        text: 'Last summer, a small village school in Rajasthan installed twelve solar panels on its flat roof. Before this change, frequent power cuts stopped students from using ceiling fans and computers during hot afternoons. Within two weeks, the school generated clean electricity for six hours every day. Attendance improved rapidly because the classrooms stayed cool and bright. The headmistress noted that students also learned to save energy by switching off lights whenever a room was empty. Inspired by their success, nearby panchayats are now planning similar green projects.',
        vocab: [
          ['installed', 'स्थापित किया (लगाया)'],
          ['frequent', 'बार-बार होने वाला'],
          ['attendance', 'उपस्थिति'],
          ['inspired', 'प्रेरित होकर']
        ],
        qs: [
          { q: 'Where were the twelve solar panels installed?', opts: ['In a nearby city', 'On the school roof', 'Inside the library', 'Near the river'], ans: 1, exp: 'Passage says: "installed twelve solar panels on its flat roof."' },
          { q: 'Why did attendance improve rapidly?', opts: ['Free lunches started', 'Classrooms stayed cool and bright', 'Holidays were extended', 'Exams were cancelled'], ans: 1, exp: 'Passage says: "because the classrooms stayed cool and bright."' },
          { q: 'How many hours of clean electricity did the school generate daily?', opts: ['Two hours', 'Four hours', 'Six hours', 'Twelve hours'], ans: 2, exp: 'Passage says: "for six hours every day."' },
          { q: 'Which word in the passage is closest in meaning to "often happening"?', opts: ['empty', 'frequent', 'similar', 'clean'], ans: 1, exp: '"frequent" means happening often (बार-बार होने वाला).' },
          { q: 'What habit did students learn along with solar power?', opts: ['Buying generators', 'Saving energy by switching off lights', 'Skipping afternoon class', 'Painting walls'], ans: 1, exp: 'Passage says: "learned to save energy by switching off lights."' }
        ]
      },
      {
        id: 'reading-habit',
        level: 'Class 9–12 / Competitive',
        title: 'The Quiet Power of Daily Reading',
        hiTitle: 'प्रतिदिन पढ़ने की शांत शक्ति',
        text: 'People often believe that strong vocabulary comes only from memorizing thick dictionaries. However, linguists find that reading just fifteen minutes of well-written prose each day builds natural grammar intuition far better than rote lists. When you encounter a word inside a story or newspaper, your brain links its meaning, tone, and exact preposition automatically. Over a single year, daily readers meet thousands of fresh expressions without feeling tired. Consistency, rather than sudden intensity, is the secret behind effortless communication.',
        vocab: [
          ['intuition', 'सहज समझ (अंतर्ज्ञान)'],
          ['rote', 'रटकर याद करना'],
          ['encounter', 'सामना होना / मिलना'],
          ['consistency', 'निरंतरता']
        ],
        qs: [
          { q: 'What do linguists recommend instead of memorizing thick dictionaries?', opts: ['Watching movies without subtitles', 'Reading fifteen minutes daily', 'Writing only essays', 'Learning only grammar formulas'], ans: 1, exp: 'Passage states reading fifteen minutes of prose each day builds natural intuition.' },
          { q: 'What does encountering a word in a story help your brain link?', opts: ['Font color only', 'Meaning, tone, and exact preposition', 'Page number', 'Author age'], ans: 1, exp: 'Passage: "links its meaning, tone, and exact preposition automatically."' },
          { q: 'What is the opposite of "consistency" in this passage?', opts: ['habit', 'sudden intensity', 'daily reading', 'clarity'], ans: 1, exp: 'Passage contrasts "Consistency, rather than sudden intensity."' },
          { q: 'What is the tone of the author?', opts: ['Angry', 'Encouraging & informative', 'Sarcastic', 'Fearful'], ans: 1, exp: 'The author politely guides readers with practical research.' },
          { q: 'What does "rote" mean?', opts: ['Mechanical memorization without context', 'Fast typing', 'Loud speaking', 'Creative drawing'], ans: 0, exp: '"rote" means memorizing blindly (रटना).' }
        ]
      },
      {
        id: 'digital-safety',
        level: 'Banking / NDA / Real Life',
        title: 'Thinking Twice Before You Click',
        hiTitle: 'क्लिक करने से पहले दो बार सोचें',
        text: 'As online banking and instant payments grow across India, cyber scammers increasingly rely on urgency rather than technical tricks. A typical fake message claims that a bank account will be blocked within thirty minutes unless the user shares a one-time password. Genuine banks never ask for passwords, PINs, or OTPs over phone calls or links. Whenever an unexpected alert arrives, pausing for two minutes and checking the official app directly prevents almost every financial fraud.',
        vocab: [
          ['urgency', 'जल्दबाज़ी / तात्कालिकता'],
          ['genuine', 'असली / वास्तविक'],
          ['unexpected', 'अप्रत्याशित / अचानक'],
          ['fraud', 'धोखाधड़ी']
        ],
        qs: [
          { q: 'What do cyber scammers mostly rely on?', opts: ['Slow internet', 'Creating urgency', 'Paper letters', 'School teachers'], ans: 1, exp: 'Passage says: "rely on urgency rather than technical tricks."' },
          { q: 'What do genuine banks NEVER ask for?', opts: ['Account name for deposit', 'Passwords, PINs, or OTPs', 'Branch city', 'Email receipt'], ans: 1, exp: 'Passage clearly says genuine banks never ask for passwords, PINs, or OTPs.' },
          { q: 'What should you do when an unexpected alert arrives?', opts: ['Call the sender number immediately', 'Pause and check the official app directly', 'Share the OTP quickly', 'Forward it to friends'], ans: 1, exp: 'Check the official app directly after pausing.' },
          { q: 'Find the synonym for "authentic" from the passage:', opts: ['typical', 'fake', 'genuine', 'instant'], ans: 2, exp: '"genuine" means authentic/real (असली).' },
          { q: 'Why do fake messages mention "within thirty minutes"?', opts: ['To help the bank close early', 'To make users panic and act without thinking', 'To give useful reminders', 'To check network speed'], ans: 1, exp: 'Urgency pushes victims to click without verifying.' }
        ]
      }
    ];

    let curIdx = 0;
    let timerSec = 180;
    let timerId = null;

    const card = U.el('section', { class: 'card', id: 'lab-comprehension-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Smart Unseen Passage & Listening Lab (5 MCQs)',
      hi: 'अनसीन पैसेज व श्रवण अभ्यास लैब (SSC / बोर्ड पैटर्न)'
    }));

    const pickBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:10px 0;' });
    const stage = U.el('div', { id: 'lab-comp-stage' });
    card.appendChild(pickBar);
    card.appendChild(stage);
    container.appendChild(card);

    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }

    function drawPassage() {
      stopTimer();
      timerSec = 180;
      pickBar.innerHTML = '';
      PASSAGES.forEach((ps, i) => {
        pickBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (i === curIdx ? 'btn-primary' : 'btn-outline'),
          text: (i + 1) + '. ' + ps.title,
          onClick: () => { curIdx = i; drawPassage(); }
        }));
      });

      const ps = PASSAGES[curIdx];
      stage.innerHTML = '';
      const timerBadge = U.el('span', { class: 'badge badge-primary', id: 'comp-timer-badge', text: '⏱️ 03:00' });
      const topRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; justify-content:space-between; margin-bottom:8px;' }, [
        U.el('div', {}, [
          U.el('strong', { style: 'font-size:1rem;', text: ps.title }),
          U.el('div', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary);', text: ps.hiTitle + ' · ' + ps.level })
        ]),
        U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap; align-items:center;' }, [
          timerBadge,
          U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-amber',
            text: '▶ Start Timer',
            onClick: () => {
              stopTimer();
              timerId = setInterval(() => {
                if (!document.body.contains(timerBadge)) { stopTimer(); return; }
                timerSec = Math.max(0, timerSec - 1);
                const m = String(Math.floor(timerSec / 60)).padStart(2, '0');
                const s = String(timerSec % 60).padStart(2, '0');
                timerBadge.textContent = '⏱️ ' + m + ':' + s;
                if (timerSec === 0) stopTimer();
              }, 1000);
            }
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            text: '🔊 Listen EN',
            onClick: () => U.speakEnglish(ps.text, { rate: 0.92 })
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            text: '■ Stop',
            onClick: () => U.stopAllSpeech && U.stopAllSpeech()
          })
        ])
      ]);
      stage.appendChild(topRow);

      stage.appendChild(U.el('div', {
        style: 'padding:14px; border-radius:14px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); line-height:1.72; font-size:0.95rem; margin-bottom:10px;',
        text: ps.text
      }));

      const vocabRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;' });
      ps.vocab.forEach(([w, hi]) => {
        vocabRow.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          text: '💡 ' + w + ' = ' + hi,
          onClick: () => U.speakEnglish(w, { rate: 0.9 })
        }));
      });
      stage.appendChild(vocabRow);

      const qBox = U.el('div', { class: 'grid-2', style: 'gap:10px;' });
      const chosen = {};
      ps.qs.forEach((q, qi) => {
        const cardQ = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
        cardQ.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.86rem; margin-bottom:6px;', text: 'Q' + (qi + 1) + '. ' + q.q }));
        const fb = U.el('div', { style: 'font-size:0.78rem; margin-top:6px; font-weight:700;' });
        const oWrap = U.el('div', { style: 'display:flex; flex-direction:column; gap:4px;' });
        q.opts.forEach((op, oi) => {
          const btn = U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            style: 'justify-content:flex-start; text-align:left;',
            text: String.fromCharCode(65 + oi) + '. ' + op,
            onClick: () => {
              chosen[qi] = oi;
              Array.from(oWrap.children).forEach((c, ci) => {
                c.className = 'btn btn-xs ' + (ci === oi ? (oi === q.ans ? 'us-btn-emerald' : 'btn-danger') : 'btn-outline');
              });
              fb.style.color = oi === q.ans ? 'var(--success-text)' : 'var(--error-text)';
              fb.textContent = (oi === q.ans ? '✅ Correct! ' : '❌ Answer: ' + String.fromCharCode(65 + q.ans) + '. ') + q.exp;
            }
          });
          oWrap.appendChild(btn);
        });
        cardQ.appendChild(oWrap);
        cardQ.appendChild(fb);
        qBox.appendChild(cardQ);
      });
      stage.appendChild(qBox);
    }
    drawPassage();
  }

  /* ---------- Tool 14: Handwriting Letter-Trace Canvas & 44 Phonics Board ---------- */
  function renderPhonicsTraceLab(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'lab-phonics-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Handwriting Letter Trace & 44 Phonics Soundboard',
      hi: 'अक्षर लेखन ट्रेसिंग कैनवास और 44 अंग्रेज़ी फ़ोनिक्स ध्वनि बोर्ड'
    }));

    // Part A: Interactive Canvas Tracing Pad
    const traceBox = U.el('div', { class: 'subtopic-card', style: 'margin:10px 0 14px;' });
    let curLetter = 'A';
    let inkColor = '#1D4ED8';
    let guideStyle = 'print';

    const alphaBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:4px; margin-bottom:10px;' });
    const canvas = document.createElement('canvas');
    canvas.id = 'phonics-trace-canvas';
    canvas.width = 360;
    canvas.height = 200;
    canvas.style.cssText = 'width:100%; max-width:460px; height:auto; aspect-ratio:360/200; background:#FFFFFF; border:2px dashed var(--primary-border); border-radius:14px; touch-action:none; cursor:crosshair; display:block;';
    const ctx = canvas.getContext('2d');

    function drawGuide() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Four-line notebook guide
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      [38, 92, 146, 178].forEach((y, i) => {
        ctx.beginPath();
        ctx.setLineDash(i === 1 ? [6, 5] : []);
        ctx.strokeStyle = (i === 0 || i === 2) ? '#94A3B8' : '#CBD5E1';
        ctx.moveTo(16, y);
        ctx.lineTo(canvas.width - 16, y);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.34)';
      ctx.font = (guideStyle === 'cursive' ? 'italic 600 120px Georgia, serif' : '800 122px system-ui, sans-serif');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(curLetter + '  ' + curLetter.toLowerCase(), canvas.width / 2, 144);
    }

    let drawing = false;
    let lastPt = null;
    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      const cx = (e.touches ? e.touches[0].clientX : e.clientX);
      const cy = (e.touches ? e.touches[0].clientY : e.clientY);
      return {
        x: (cx - r.left) * (canvas.width / r.width),
        y: (cy - r.top) * (canvas.height / r.height)
      };
    }
    function startDraw(e) {
      drawing = true;
      lastPt = getPos(e);
    }
    function moveDraw(e) {
      if (!drawing || !lastPt) return;
      const pt = getPos(e);
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPt.x, lastPt.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      lastPt = pt;
    }
    function endDraw() { drawing = false; lastPt = null; }

    canvas.addEventListener('pointerdown', startDraw);
    canvas.addEventListener('pointermove', moveDraw);
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
    canvas.addEventListener('pointerleave', endDraw);

    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (ch === curLetter ? 'btn-primary' : 'btn-outline'),
        style: 'min-width:28px; padding:3px 6px;',
        text: ch,
        onClick: () => {
          curLetter = ch;
          Array.from(alphaBar.children).forEach((btn) => btn.className = 'btn btn-xs ' + (btn.textContent === ch ? 'btn-primary' : 'btn-outline'));
          drawGuide();
          U.speakEnglish(ch, { rate: 0.85 });
        }
      });
      alphaBar.appendChild(b);
    });

    const ctrlRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px;' }, [
      U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '🔊 Speak "' + curLetter + '"', id: 'trace-speak-btn', onClick: () => U.speakEnglish(curLetter, { rate: 0.85 }) }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: '✒️ Toggle Cursive / Print',
        onClick: () => { guideStyle = guideStyle === 'print' ? 'cursive' : 'print'; drawGuide(); }
      }),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-amber', text: '🧹 Clear Pad', onClick: drawGuide }),
      U.el('span', { style: 'font-size:0.75rem; font-weight:700; color:var(--text-muted);', text: 'Ink:' }),
      ...[['#1D4ED8', 'Blue'], ['#DC2626', 'Red'], ['#059669', 'Green'], ['#7C3AED', 'Purple']].map(([col, nm]) =>
        U.el('button', {
          type: 'button',
          'aria-label': nm + ' ink',
          style: 'width:22px; height:22px; border-radius:50%; border:2px solid var(--bg-surface); box-shadow:0 0 0 1px var(--border-strong); background:' + col + '; cursor:pointer;',
          onClick: () => { inkColor = col; }
        })
      )
    ]);

    traceBox.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.9rem; margin-bottom:6px;', text: '✍️ Trace A–Z on Four-Line Notebook (चार-लाइन कॉपी पर उँगली/माउस से लिखें)' }));
    traceBox.appendChild(alphaBar);
    traceBox.appendChild(canvas);
    traceBox.appendChild(ctrlRow);
    drawGuide();
    card.appendChild(traceBox);

    // Part B: 44 English Phonics Soundboard
    const PHONICS_44 = [
      ['Short Vowels', [
        ['/æ/', 'a', 'cat', 'कैट (ऐ)'], ['/ɛ/', 'e', 'bed', 'बेड (ए)'], ['/ɪ/', 'i', 'sit', 'सिट (इ)'], ['/ɒ/', 'o', 'hot', 'हॉट (ऑ)'], ['/ʌ/', 'u', 'cup', 'कप (अ)'], ['/ʊ/', 'oo', 'book', 'बुक (उ)'], ['/ə/', 'a', 'about', 'अबाउट (अ)']
      ]],
      ['Long Vowels', [
        ['/iː/', 'ee', 'see', 'सी (ई)'], ['/ɑː/', 'ar', 'car', 'कार (आ)'], ['/ɔː/', 'or', 'fork', 'फ़ॉर्क (ऑ)'], ['/uː/', 'oo', 'moon', 'मून (ऊ)'], ['/ɜː/', 'ir', 'bird', 'बर्ड (अर्)']
      ]],
      ['Diphthongs (Sliding Vowels)', [
        ['/eɪ/', 'ai', 'rain', 'रेन (एइ)'], ['/aɪ/', 'igh', 'light', 'लाइट (आइ)'], ['/ɔɪ/', 'oi', 'coin', 'कॉइन (ऑइ)'], ['/aʊ/', 'ou', 'house', 'हाउस (आउ)'], ['/oʊ/', 'oa', 'boat', 'बोट (ओउ)'], ['/ɪə/', 'ear', 'near', 'निअर (इअ)'], ['/eə/', 'air', 'chair', 'चेअर (एअ)'], ['/ʊə/', 'ure', 'tour', 'टुअर (उअ)']
      ]],
      ['Digraphs & Special Consonants', [
        ['/ʃ/', 'sh', 'ship', 'शिप (श)'], ['/tʃ/', 'ch', 'chat', 'चैट (च)'], ['/θ/', 'th', 'think', 'थिंक (थ)'], ['/ð/', 'th', 'this', 'दिस (द)'], ['/ŋ/', 'ng', 'ring', 'रिंग (ङ्)'], ['/ʒ/', 'si', 'vision', 'विज़न (झ़)'], ['/dʒ/', 'j/g', 'jump', 'जंप (ज)'], ['/f/', 'ph', 'phone', 'फ़ोन (फ़)']
      ]],
      ['Core Consonants', [
        ['/p/', 'p', 'pen', 'प'], ['/b/', 'b', 'bat', 'ब'], ['/t/', 't', 'top', 'ट'], ['/d/', 'd', 'dog', 'ड'], ['/k/', 'k', 'kite', 'क'], ['/ɡ/', 'g', 'go', 'ग'], ['/v/', 'v', 'van', 'व'], ['/s/', 's', 'sun', 'स'], ['/z/', 'z', 'zoo', 'ज़'], ['/h/', 'h', 'hat', 'ह'], ['/m/', 'm', 'man', 'म'], ['/n/', 'n', 'net', 'न'], ['/l/', 'l', 'lamp', 'ल'], ['/r/', 'r', 'red', 'र'], ['/w/', 'w', 'web', 'व'], ['/j/', 'y', 'yes', 'य']
      ]]
    ];

    PHONICS_44.forEach(([groupName, items]) => {
      const grp = U.el('div', { style: 'margin-top:12px;' });
      grp.appendChild(U.el('h3', { style: 'font-size:0.9rem; margin:0 0 6px; color:var(--primary);', text: '🔊 ' + groupName + ' (' + items.length + ')' }));
      const pGrid = U.el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fill, minmax(112px, 1fr)); gap:7px;' });
      items.forEach(([ipa, grapheme, example, hi]) => {
        pGrid.appendChild(U.el('button', {
          type: 'button',
          class: 'subtopic-card phonics-tile',
          style: 'margin:0; padding:8px; text-align:left; cursor:pointer; border-top:3px solid var(--primary-container);',
          onClick: () => U.speakEnglish(example, { rate: 0.85 })
        }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center;' }, [
            U.el('strong', { style: 'font-size:0.95rem;', text: grapheme }),
            U.el('span', { style: 'font-size:0.7rem; color:var(--text-muted);', text: ipa })
          ]),
          U.el('div', { style: 'font-size:0.8rem; font-weight:700; color:var(--primary); margin-top:2px;', text: '🔊 ' + example }),
          U.el('div', { lang: 'hi', style: 'font-size:0.71rem; color:var(--text-secondary);', text: hi })
        ]));
      });
      grp.appendChild(pGrid);
      card.appendChild(grp);
    });

    container.appendChild(card);
  }

  /* ---------- Main Unified Route: #/lab ---------- */
  function renderPowerLab(container, params) {
    const U = global.GrammarUtils;
    const p = params || {};
    let activeTab = p.tab || 'analyzer';
    container.innerHTML = '';

    const card = U.el('div', { class: 'card', style: 'margin-bottom:16px;' });
    card.appendChild(U.bilingualHeading('h1', {
      en: 'Interactive Grammar & Exam Lab (28 Smart Tools)',
      hi: 'इंटरैक्टिव व्याकरण और परीक्षा लैब (28 स्मार्ट विज़ुअल टूल्स)'
    }));

    const tabs = [
      ['analyzer', '🔍 Sentence Analyzer'],
      ['prepositions', '🏠 Visual Prepositions'],
      ['wheel', '☸️ Phrasal Wheel'],
      ['hindi-tense', '🇮🇳 Hindi→Tense'],
      ['poster', '🖼️ Wall Chart PNG'],
      ['mnemonics', '🧠 Memory Tricks'],
      ['forms', '📄 Real Forms'],
      ['stories', '💬 Branching Stories'],
      ['mic', '🎤 Mic Practice'],
      ['timetravel', '⏳ Tense Time-Travel'],
      ['voice-anim', '🔺 Active↔Passive Steps'],
      ['degrees-articles', '📐 Degrees & Articles'],
      ['comprehension', '🧠 Unseen Passage Lab'],
      ['phonics', '✍️ Trace & 44 Phonics'],
      ['syntax-tree', '🌳 Syntax Tree SVG'],
      ['typing', '⌨️ Typing WPM Test'],
      ['podcast', '🎧 30-Day Podcast'],
      ['cheatcards', '🃏 Pocket Cheat-Cards'],
      ['idiom-stories', '😄 Idioms Stories'],
      ['deck-share', '🔗 Offline Deck + QR'],
      ['recorder', '🎙️ Voice Recorder Lab'],
      ['timetable', '📅 Exam Timetable'],
      ['writer', '✍️ Essay & Letter Builder'],
      ['writing-blueprints', '📐 18 Writing Layouts'],
      ['challenge', '🏅 Challenge Card PNG'],
      ['sm2', '🧠 SM-2 Revision Hub'],
      ['debate', '🗣️ Debate & Upgrade Coach'],
      ['mindmap', '🗺️ 75-Ch Mind-Map']
    ];
    const bar = U.el('div', { class: 'game-switcher-strip', id: 'power-lab-tabs', style: 'margin-top:10px;' });
    const host = U.el('div', { id: 'power-lab-host' });

    function paintTab() {
      const M = global.GrammarMegaToolsV26;
      const P = global.GrammarProToolsV28;
      const V30 = global.GrammarSmartToolsV30;
      bar.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b.dataset.pltab === activeTab));
      if (activeTab === 'analyzer') renderSentenceAnalyzer(host);
      else if (activeTab === 'prepositions') renderPrepositionRoom(host);
      else if (activeTab === 'wheel') renderPhrasalWheel(host);
      else if (activeTab === 'hindi-tense') renderHindiTenseDetector(host);
      else if (activeTab === 'poster') renderWallChartStudio(host);
      else if (activeTab === 'mnemonics') renderMnemonicVault(host);
      else if (activeTab === 'forms') renderRealFormsSim(host);
      else if (activeTab === 'stories') renderBranchingStories(host);
      else if (activeTab === 'mic') renderSpeakingMicGame(host);
      else if (activeTab === 'timetravel') renderTenseTimeTravel(host);
      else if (activeTab === 'voice-anim') renderVoiceNarrationAnimator(host);
      else if (activeTab === 'degrees-articles') renderDegreesArticleMachine(host);
      else if (activeTab === 'comprehension') renderComprehensionLab(host);
      else if (activeTab === 'phonics') renderPhonicsTraceLab(host);
      else if (activeTab === 'syntax-tree' && M) M.renderSyntaxTreeTool(host);
      else if (activeTab === 'typing' && M) M.renderTypingTrainerTool(host);
      else if (activeTab === 'podcast' && M) M.renderPodcastModeTool(host);
      else if (activeTab === 'cheatcards' && M) M.renderPocketCheatCardsTool(host);
      else if (activeTab === 'idiom-stories' && M) M.renderIdiomsStoriesTool(host);
      else if (activeTab === 'deck-share' && M) M.renderDeckShareTool(host);
      else if (activeTab === 'recorder' && P) P.renderVoiceRecorderTool(host);
      else if (activeTab === 'timetable' && P) P.renderExamTimetableTool(host);
      else if (activeTab === 'writer' && P) P.renderEssayWriterTool(host);
      else if (activeTab === 'writing-blueprints' && global.GrammarWritingBlueprints) global.GrammarWritingBlueprints.renderWritingBlueprints(host);
      else if (activeTab === 'challenge' && P) P.renderChallengeCardTool(host);
      else if (activeTab === 'sm2' && V30) V30.renderSm2HubTool(host);
      else if (activeTab === 'debate' && V30) V30.renderDebateCoachTool(host);
      else if (activeTab === 'mindmap' && V30) V30.renderMindMapTool(host);
    }

    tabs.forEach(([tid, tlbl]) => {
      bar.appendChild(U.el('button', {
        type: 'button',
        class: 'game-switch-btn' + (tid === activeTab ? ' is-active' : ''),
        'data-pltab': tid,
        text: tlbl,
        onClick: () => { activeTab = tid; paintTab(); }
      }));
    });
    card.appendChild(bar);
    container.appendChild(card);
    container.appendChild(host);
    paintTab();
  }

  global.GrammarPowerLab = {
    renderPowerLab,
    renderSentenceAnalyzer,
    renderPrepositionRoom,
    renderPhrasalWheel,
    renderHindiTenseDetector,
    renderWallChartStudio,
    renderMnemonicVault,
    renderRealFormsSim,
    renderBranchingStories,
    renderSpeakingMicGame,
    renderSpotErrorGame,
    renderPassAndPlayGame,
    renderUnifiedSrs10,
    renderComprehensionLab,
    renderPhonicsTraceLab
  };
})(window);
