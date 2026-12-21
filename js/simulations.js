/* ==========================================================================
   GrammarSimulator — Interactive Grammar Simulations (Rule-Based & Bilingual)
   ========================================================================== */
(function (global) {
  'use strict';

  function renderSimulation(simSpec) {
    const U = global.GrammarUtils;
    const type = (simSpec && simSpec.type) || 'sentence-builder';
    const box = U.el('div', { class: 'sim-box' });

    if (simSpec && simSpec.title) {
      box.appendChild(U.bilingualHeading('h3', simSpec.title));
    }
    if (simSpec && simSpec.instructions) {
      const p = U.bilingualPair(simSpec.instructions);
      p.style.marginBottom = '12px';
      box.appendChild(p);
    }

    const mount = U.el('div');
    box.appendChild(mount);

    const builders = {
      'noun-classifier': buildNounClassifier,
      'tense-timeline': buildTenseTimeline,
      'sentence-builder': buildSentenceBuilder,
      'pos-highlighter': buildPosHighlighter,
      'article-tool': buildArticleTool,
      'active-passive': buildActivePassive,
      'reported-speech': buildReportedSpeech,
      'conditional-builder': buildConditionalBuilder,
      'punctuation-lab': buildPunctuationLab,
      'word-formation': buildWordFormation,
      'pronoun-explorer': buildPronounExplorer,
      'clause-analyser': buildClauseAnalyser,
      'sound-explorer': buildSoundExplorer,
      'sov-svo-sandbox': buildSovSvoSandbox,
      'phonics-soundboard': buildPhonicsSoundboard,
      'sv-agreement-lab': buildSvAgreementLab,
      'kwic-corpus': buildKwicCorpus
    };

    const fn = builders[type] || buildSentenceBuilder;
    fn(mount, simSpec || {});
    return box;
  }

  /* 1. Interactive Noun Classifier (Sample Chapter: Nouns) */
  function buildNounClassifier(mount) {
    const U = global.GrammarUtils;
    const samples = [
      { word: 'Riya', kind: 'Proper Noun (व्यक्तिवाचक संज्ञा)', count: 'Usually singular / uncountable as a unique name', concrete: 'Concrete (specific person)', en: '"Riya" names one particular person, so it always starts with a capital letter.', hi: '"Riya" एक विशेष व्यक्ति का नाम है, इसलिए यह हमेशा बड़े अक्षर (Capital letter) से शुरू होता है।' },
      { word: 'book', kind: 'Common & Countable Noun (जातिवाचक और गणनीय संज्ञा)', count: 'Countable: one book, two books', concrete: 'Concrete (physical object)', en: '"book" is a general name for any book. You can count books (a book, three books).', hi: '"book" किसी भी किताब का सामान्य नाम है। हम किताबें गिन सकते हैं (a book, three books)।' },
      { word: 'honesty', kind: 'Abstract & Uncountable Noun (भाववाचक और अगणनीय संज्ञा)', count: 'Uncountable (do not say *honesties)', concrete: 'Abstract (quality/idea)', en: '"honesty" is a quality you cannot touch or count. Use a singular verb: "Honesty matters."', hi: '"honesty" (ईमानदारी) एक गुण है जिसे छुआ या गिना नहीं जा सकता। इसके साथ एकवचन क्रिया लगती है।' },
      { word: 'water', kind: 'Material & Uncountable Noun (द्रव्यवाचक और अगणनीय संज्ञा)', count: 'Uncountable (use "a glass of water")', concrete: 'Concrete (substance)', en: '"water" names a substance. Do not write *two waters in general grammar; use a measure phrase like "two glasses of water".', hi: '"water" एक पदार्थ है। सामान्यतः *two waters नहीं कहते; माप के लिए "two glasses of water" कहते हैं।' },
      { word: 'team', kind: 'Collective & Countable Noun (समूहवाचक संज्ञा)', count: 'Countable: one team, two teams', concrete: 'Group of people', en: '"team" names a group acting as a unit. "The team is ready" (single unit) or in British English "The team are arguing" (members).', hi: '"team" खिलाड़ियों या सदस्यों के समूह का नाम है। एक इकाई के रूप में इसके साथ सामान्यतः एकवचन क्रिया आती है।' },
      { word: 'advice', kind: 'Abstract & Uncountable Noun (अगणनीय संज्ञा)', count: 'Uncountable (say "a piece of advice", NOT *an advice)', concrete: 'Abstract (guidance)', en: 'Common Hindi-speaker trap: "advice" is uncountable in English! Never say *an advice or *advices.', hi: 'महत्वपूर्ण सावधानी: अंग्रेज़ी में "advice" अगणनीय है! *an advice या *advices न कहें; "a piece of advice" कहें।' }
    ];

    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function show(item) {
      out.innerHTML = '';
      out.appendChild(U.el('h4', { text: 'Selected Noun: ' + item.word }));
      out.appendChild(U.el('p', { html: '' }, [U.el('strong', { text: 'Category: ' }), item.kind]));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Countability: ' }), item.count]));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Nature: ' }), item.concrete]));
      out.appendChild(U.bilingualPair({ en: item.en, hi: item.hi }));
    }

    samples.forEach((s, idx) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (idx === 0 ? 'btn-primary' : 'btn-outline'),
        text: s.word,
        onClick: () => {
          controls.querySelectorAll('button').forEach((b) => {
            b.className = 'btn btn-sm btn-outline';
          });
          btn.className = 'btn btn-sm btn-primary';
          show(s);
        }
      });
      controls.appendChild(btn);
    });

    mount.appendChild(controls);
    mount.appendChild(out);
    show(samples[0]);
  }

  /* 2. Interactive Tense Timeline Explorer (Sample Chapter: Present Simple & Tenses) */
  function buildTenseTimeline(mount, simSpec) {
    const U = global.GrammarUtils;
    const items = [
      {
        id: 'present-simple',
        label: 'Present Simple',
        formula: 'Subject + V1 / V1+s/es',
        example: 'Riya walks to school every morning.',
        hi: 'रिया हर सुबह पैदल स्कूल जाती है।',
        dotX: [110, 200, 290, 380, 470, 560],
        range: null,
        noteEn: 'Shows regular habits, routines, permanent facts, and timetables across past, present, and future.',
        noteHi: 'नियमित आदत, दिनचर्या, स्थायी सत्य और समय-सारणी दिखाता है।'
      },
      {
        id: 'present-continuous',
        label: 'Present Continuous',
        formula: 'Subject + am/is/are + V-ing',
        example: 'Riya is walking to school right now.',
        hi: 'रिया अभी पैदल स्कूल जा रही है।',
        dotX: [380],
        range: [315, 445],
        noteEn: 'Shows an action happening right now or around the present moment (temporary).',
        noteHi: 'ऐसा कार्य जो बोलने के समय या वर्तमान अवधि में चल रहा है।'
      },
      {
        id: 'present-perfect',
        label: 'Present Perfect',
        formula: 'Subject + have/has + V3',
        example: 'Riya has already reached school.',
        hi: 'रिया पहले ही स्कूल पहुँच चुकी है।',
        dotX: [270],
        range: [270, 380],
        noteEn: 'Connects a completed past action to a present result or relevance.',
        noteHi: 'भूतकाल में पूर्ण हुए कार्य को वर्तमान परिणाम से जोड़ता है।'
      },
      {
        id: 'past-simple',
        label: 'Past Simple',
        formula: 'Subject + V2',
        example: 'Riya walked to school yesterday.',
        hi: 'रिया कल पैदल स्कूल गई थी।',
        dotX: [185],
        range: null,
        noteEn: 'Shows a finished action at a definite past time (yesterday, last week).',
        noteHi: 'भूतकाल के निश्चित समय पर समाप्त हुए कार्य को दर्शाता है।'
      },
      {
        id: 'future-will',
        label: 'Future (will / going to)',
        formula: 'Subject + will + V1',
        example: 'Riya will walk to school tomorrow.',
        hi: 'रिया कल पैदल स्कूल जाएगी।',
        dotX: [545],
        range: null,
        noteEn: 'Predicts or decides a future action after the moment of speaking.',
        noteHi: 'बोलने के समय के बाद होने वाले भविष्य के कार्य या अनुमान को बताता है।'
      }
    ];

    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function render(item) {
      out.innerHTML = '';
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 680 120');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', item.label + ' timeline');
      svg.style.width = '100%';
      svg.style.height = 'auto';

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', '40'); line.setAttribute('y1', '64');
      line.setAttribute('x2', '640'); line.setAttribute('y2', '64');
      line.setAttribute('stroke', 'var(--svg-stroke)'); line.setAttribute('stroke-width', '3');
      svg.appendChild(line);

      const nowLine = document.createElementNS(svgNS, 'line');
      nowLine.setAttribute('x1', '380'); nowLine.setAttribute('y1', '26');
      nowLine.setAttribute('x2', '380'); nowLine.setAttribute('y2', '104');
      nowLine.setAttribute('stroke', 'var(--secondary)'); nowLine.setAttribute('stroke-width', '2.5');
      nowLine.setAttribute('stroke-dasharray', '4 3');
      svg.appendChild(nowLine);

      const labels = [['PAST', 70], ['NOW', 380], ['FUTURE', 600]];
      labels.forEach(([txt, lx]) => {
        const t = document.createElementNS(svgNS, 'text');
        t.setAttribute('x', String(lx)); t.setAttribute('y', txt === 'NOW' ? '20' : '96');
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('fill', txt === 'NOW' ? 'var(--secondary)' : 'var(--svg-muted)');
        t.setAttribute('font-size', '12'); t.setAttribute('font-weight', '700');
        t.textContent = txt;
        svg.appendChild(t);
      });

      if (item.range) {
        const bar = document.createElementNS(svgNS, 'rect');
        bar.setAttribute('x', String(item.range[0])); bar.setAttribute('y', '54');
        bar.setAttribute('width', String(item.range[1] - item.range[0])); bar.setAttribute('height', '20');
        bar.setAttribute('rx', '10'); bar.setAttribute('fill', 'var(--primary-soft)');
        bar.setAttribute('stroke', 'var(--primary)'); bar.setAttribute('stroke-width', '2');
        svg.appendChild(bar);
      }

      item.dotX.forEach((cx) => {
        const c = document.createElementNS(svgNS, 'circle');
        c.setAttribute('cx', String(cx)); c.setAttribute('cy', '64'); c.setAttribute('r', '8');
        c.setAttribute('fill', 'var(--primary)');
        svg.appendChild(c);
      });

      out.appendChild(svg);
      out.appendChild(U.el('div', { class: 'formula-box', text: item.label + ': ' + item.formula }));
      out.appendChild(U.bilingualPair({ en: item.example, hi: item.hi }));
      const note = U.bilingualPair({ en: item.noteEn, hi: item.noteHi });
      note.style.marginTop = '10px';
      out.appendChild(note);
    }

    const defaultId = simSpec.defaultTense || 'present-simple';
    items.forEach((item) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (item.id === defaultId ? 'btn-primary' : 'btn-outline'),
        text: item.label,
        onClick: () => {
          controls.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-sm btn-outline'; });
          btn.className = 'btn btn-sm btn-primary';
          render(item);
        }
      });
      controls.appendChild(btn);
    });

    mount.appendChild(controls);
    mount.appendChild(out);
    render(items.find((i) => i.id === defaultId) || items[0]);
  }

  /* 3. Interactive Sentence Builder (SVO & Agreement) */
  function buildSentenceBuilder(mount) {
    const U = global.GrammarUtils;
    const subjects = [
      { label: 'Riya (singular)', val: 'Riya', person: '3s' },
      { label: 'They (plural)', val: 'They', person: '3p' },
      { label: 'I (first person)', val: 'I', person: '1s' },
      { label: 'The dogs (plural)', val: 'The dogs', person: '3p' }
    ];
    const verbs = [
      { label: 'reads / read', sForm: 'reads', baseForm: 'read', transitive: true },
      { label: 'writes / write', sForm: 'writes', baseForm: 'write', transitive: true },
      { label: 'enjoys / enjoy', sForm: 'enjoys', baseForm: 'enjoy', transitive: true },
      { label: 'sleeps / sleep', sForm: 'sleeps', baseForm: 'sleep', transitive: false }
    ];
    const objects = [
      { label: 'a book', val: 'a book' },
      { label: 'English stories', val: 'English stories' },
      { label: '(no object)', val: '' }
    ];

    let sIdx = 0, vIdx = 0, oIdx = 0;

    const grid = U.el('div', { class: 'grid-3', style: 'margin-bottom:12px;' });
    const sSel = U.el('select', { class: 'select-field', 'aria-label': 'Choose subject' });
    const vSel = U.el('select', { class: 'select-field', 'aria-label': 'Choose verb' });
    const oSel = U.el('select', { class: 'select-field', 'aria-label': 'Choose object' });

    subjects.forEach((s, i) => sSel.appendChild(U.el('option', { value: i, text: s.label })));
    verbs.forEach((v, i) => vSel.appendChild(U.el('option', { value: i, text: v.label })));
    objects.forEach((o, i) => oSel.appendChild(U.el('option', { value: i, text: o.label })));

    grid.appendChild(U.el('div', {}, [U.el('label', { text: '1. Subject (कर्ता)' }), sSel]));
    grid.appendChild(U.el('div', {}, [U.el('label', { text: '2. Verb (क्रिया)' }), vSel]));
    grid.appendChild(U.el('div', {}, [U.el('label', { text: '3. Object (कर्म)' }), oSel]));

    const out = U.el('div', { class: 'sim-output' });

    function update() {
      const s = subjects[sIdx];
      const v = verbs[vIdx];
      const o = objects[oIdx];
      const verbWord = s.person === '3s' ? v.sForm : v.baseForm;
      const sentence = s.val + ' ' + verbWord + (o.val ? ' ' + o.val : '') + '.';

      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: sentence }));

      if (!v.transitive && o.val) {
        out.appendChild(U.semanticPanel('warning', 'Transitivity Check', 'सकर्मक/अकर्मक जाँच', 'warning',
          U.bilingualPair({
            en: '"' + v.baseForm + '" is normally an intransitive verb, so it does not take a direct object like "' + o.val + '". Try "(no object)".',
            hi: '"' + v.baseForm + '" सामान्यतः अकर्मक क्रिया है, इसलिए इसके साथ सीधा कर्म (object) नहीं आता। "(no object)" चुनकर देखें।'
          })
        ));
      } else if (v.transitive && !o.val) {
        out.appendChild(U.semanticPanel('warning', 'Object Needed', 'कर्म की आवश्यकता', 'info',
          U.bilingualPair({
            en: '"' + v.baseForm + '" usually expects an object to complete the thought (unless used generally like "Riya reads"). Select an object or compare!',
            hi: '"' + v.baseForm + '" को अर्थ पूरा करने के लिए सामान्यतः एक कर्म (object) चाहिए।'
          })
        ));
      } else {
        out.appendChild(U.semanticPanel('success', 'Valid SVO / SV Structure', 'सही वाक्य संरचना', 'check',
          U.bilingualPair({
            en: 'Correct! Subject "' + s.val + '" agrees with verb "' + verbWord + '" in Present Simple.',
            hi: 'बिल्कुल सही! कर्ता "' + s.val + '" के साथ क्रिया "' + verbWord + '" का वचन-सामंजस्य सही है।'
          })
        ));
      }
    }

    sSel.addEventListener('change', () => { sIdx = Number(sSel.value); update(); });
    vSel.addEventListener('change', () => { vIdx = Number(vSel.value); update(); });
    oSel.addEventListener('change', () => { oIdx = Number(oSel.value); update(); });

    mount.appendChild(grid);
    mount.appendChild(out);
    update();
  }

  /* 4. Parts-of-Speech Interactive Word Highlighter */
  function buildPosHighlighter(mount) {
    const U = global.GrammarUtils;
    const tokens = [
      { word: 'The', pos: 'Article / Determiner', en: 'Definite article pointing to a specific student.', hi: 'निश्चित आर्टिकल जो किसी विशेष छात्र की ओर संकेत करता है।' },
      { word: 'bright', pos: 'Adjective', en: 'Describes the noun "student".', hi: 'विशेषण (Adjective) जो "student" की विशेषता बताता है।' },
      { word: 'student', pos: 'Noun', en: 'Common countable noun acting as the subject.', hi: 'जातिवाचक संज्ञा जो वाक्य का कर्ता है।' },
      { word: 'quickly', pos: 'Adverb', en: 'Adverb of manner modifying the verb "solved".', hi: 'क्रियाविशेषण जो बताता है कि काम कैसे हुआ।' },
      { word: 'solved', pos: 'Verb', en: 'Past simple transitive action verb.', hi: 'मुख्य क्रिया (भूतकाल) जो कार्य बताती है।' },
      { word: 'the', pos: 'Article / Determiner', en: 'Definite article before "puzzle".', hi: 'संज्ञा "puzzle" से पहले निश्चित आर्टिकल।' },
      { word: 'hard', pos: 'Adjective', en: 'Here "hard" describes the noun "puzzle", so it is an adjective (not an adverb!).', hi: 'यहाँ "hard" संज्ञा "puzzle" की विशेषता बता रहा है, इसलिए यह विशेषण है।' },
      { word: 'puzzle', pos: 'Noun', en: 'Common countable noun acting as the direct object.', hi: 'संज्ञा जो वाक्य का मुख्य कर्म (object) है।' },
      { word: 'in', pos: 'Preposition', en: 'Shows relation between the action and the place "class".', hi: 'संबंधबोधक अव्यय (Preposition) जो स्थान बताता है।' },
      { word: 'class', pos: 'Noun', en: 'Object of the preposition "in".', hi: 'संज्ञा जो preposition "in" के बाद आई है।' }
    ];

    const row = U.el('div', { class: 'chip-tray' });
    const out = U.el('div', { class: 'sim-output' });

    function select(tok, btn) {
      row.querySelectorAll('button').forEach((b) => b.classList.remove('is-selected'));
      if (btn) btn.classList.add('is-selected');
      out.innerHTML = '';
      out.appendChild(U.el('h4', { text: '"' + tok.word + '" → ' + tok.pos }));
      out.appendChild(U.bilingualPair({ en: tok.en, hi: tok.hi }));
    }

    tokens.forEach((tok, i) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'token-chip' + (i === 0 ? ' is-selected' : ''),
        text: tok.word,
        onClick: () => select(tok, btn)
      });
      row.appendChild(btn);
    });

    mount.appendChild(row);
    mount.appendChild(out);
    select(tokens[0], row.firstChild);
  }

  /* 5. Article Decision Tool */
  function buildArticleTool(mount) {
    const U = global.GrammarUtils;
    const cases = [
      { noun: 'hour', specific: false, countable: true, plural: false, sound: 'vowel (/aʊ/)', ans: 'an', en: '"hour" starts with a silent "h", so the first SOUND is a vowel sound → "an hour".', hi: '"hour" में "h" मूक (silent) है और पहला उच्चारण स्वर ध्वनि (आउर) है, इसलिए "an hour" होगा।' },
      { noun: 'university', specific: false, countable: true, plural: false, sound: 'consonant (/j/)', ans: 'a', en: '"university" starts with the consonant sound /juː/ (like "you"), NOT a vowel sound → "a university".', hi: '"university" की शुरुआत व्यंजन ध्वनि "य" (/juː/) से होती है, इसलिए "a university" होगा।' },
      { noun: 'water', specific: false, countable: false, plural: false, sound: 'uncountable', ans: 'zero article (Ø)', en: 'General uncountable nouns take no article: "Water is precious."', hi: 'सामान्य अगणनीय संज्ञाओं से पहले कोई article नहीं लगता।' },
      { noun: 'book on your desk', specific: true, countable: true, plural: false, sound: 'specific', ans: 'the', en: 'Both speaker and listener know which exact book is meant → "the book on your desk".', hi: 'जब वक्ता और श्रोता दोनों जानते हों कि किस विशेष वस्तु की बात हो रही है, तो "the" लगता है।' }
    ];

    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function show(c) {
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: 'Result: ' + c.ans + ' + ' + c.noun }));
      out.appendChild(U.bilingualPair({ en: c.en, hi: c.hi }));
    }

    cases.forEach((c, idx) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (idx === 0 ? 'btn-primary' : 'btn-outline'),
        text: c.noun,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(c);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(cases[0]);
  }

  /* 6. Active / Passive Converter (With Honest Intransitive Limitation) */
  function buildActivePassive(mount) {
    const U = global.GrammarUtils;
    const cases = [
      {
        active: 'The teacher praised Aarav.',
        possible: true,
        passive: 'Aarav was praised by the teacher.',
        en: 'Object "Aarav" becomes subject; Past simple verb "praised" becomes "was praised" (be + V3).',
        hi: 'कर्म "Aarav" नया कर्ता बन गया और भूतकाल की क्रिया "praised" बदलकर "was praised" हो गई।'
      },
      {
        active: 'People speak English worldwide.',
        possible: true,
        passive: 'English is spoken worldwide.',
        en: 'Object "English" becomes subject; vague agent "by people" is omitted naturally.',
        hi: 'कर्म "English" कर्ता बन गया; अनिश्चित कर्ता "by people" को स्वाभाविक रूप से हटा दिया गया।'
      },
      {
        active: 'The baby slept peacefully.',
        possible: false,
        passive: 'Cannot be converted into a standard passive.',
        en: 'Limitation: "slept" is intransitive (it has NO direct object). Only transitive verbs with an object normally form passives.',
        hi: 'सीमा: "slept" अकर्मक क्रिया (intransitive verb) है और इसका कोई कर्म (object) नहीं है, इसलिए इसका सामान्य Passive नहीं बनता।'
      },
      {
        active: 'She has a new car.',
        possible: false,
        passive: 'Not natural in passive (*A new car is had by her is avoided).',
        en: 'Limitation: Certain state verbs like "have" (possession) and "resemble" do not form natural passives.',
        hi: 'सीमा: स्वामित्व बताने वाली कुछ अवस्था-क्रियाएँ जैसे "have" या "resemble" का स्वाभाविक Passive नहीं बनता।'
      }
    ];

    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function show(c) {
      out.innerHTML = '';
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Active: ' }), c.active]));
      out.appendChild(U.el('div', { class: 'formula-box', text: 'Passive: ' + c.passive }));
      out.appendChild(U.semanticPanel(
        c.possible ? 'success' : 'warning',
        c.possible ? 'Transformation Breakdown' : 'Grammar Boundary / Limitation',
        c.possible ? 'परिवर्तन विश्लेषण' : 'व्याकरण की सीमा',
        c.possible ? 'check' : 'warning',
        U.bilingualPair({ en: c.en, hi: c.hi })
      ));
    }

    cases.forEach((c, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: c.active,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(c);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(cases[0]);
  }

  /* 7. Reported Speech Explorer */
  function buildReportedSpeech(mount) {
    const U = global.GrammarUtils;
    const cases = [
      {
        label: 'Past reporting verb + Present Simple',
        direct: 'Meera said, "I work here today."',
        indirect: 'Meera said that she worked there that day.',
        en: 'Backshift applies: "I" → "she", "work" → "worked", "here" → "there", "today" → "that day".',
        hi: 'Past reporting verb के कारण काल और संदर्भ बदलते हैं: I → she, work → worked, here → there, today → that day।'
      },
      {
        label: 'Universal truth / Present reporting verb',
        direct: 'The teacher says / said, "The Earth orbits the Sun."',
        indirect: 'The teacher said that the Earth orbits the Sun.',
        en: 'No backshift is required for universal scientific truths that remain true now.',
        hi: 'सार्वभौमिक सत्य (universal truth) होने पर क्रिया का काल बदलना आवश्यक नहीं होता।'
      },
      {
        label: 'Yes/No question',
        direct: 'He asked me, "Are you ready?"',
        indirect: 'He asked me if/whether I was ready.',
        en: 'Use "if/whether" and change question order back to statement order (I was, NOT *was I).',
        hi: 'Yes/No प्रश्न में "if/whether" लगाएँ और प्रश्न क्रम को सामान्य कथन क्रम (I was) में बदलें।'
      }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(c) {
      out.innerHTML = '';
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Direct: ' }), c.direct]));
      out.appendChild(U.el('div', { class: 'formula-box', text: 'Reported: ' + c.indirect }));
      out.appendChild(U.bilingualPair({ en: c.en, hi: c.hi }));
    }
    cases.forEach((c, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: c.label,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(c);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(cases[0]);
  }

  /* 8. Conditional Builder */
  function buildConditionalBuilder(mount) {
    const U = global.GrammarUtils;
    const types = [
      { label: 'Zero Conditional', cond: 'If you heat water to 100°C,', res: 'it boils.', en: 'Always true scientific or general fact (Present + Present).', hi: 'हमेशा सत्य रहने वाला वैज्ञानिक या सामान्य नियम।' },
      { label: 'First Conditional', cond: 'If you study regularly,', res: 'you will improve quickly.', en: 'Real, likely future situation (If + Present Simple, will + V1).', hi: 'भविष्य की वास्तविक और संभावित स्थिति।' },
      { label: 'Second Conditional', cond: 'If I had a bicycle,', res: 'I would ride to college.', en: 'Imaginary or unlikely present situation (If + V2, would + V1).', hi: 'वर्तमान की काल्पनिक या असंभावित स्थिति।' },
      { label: 'Third Conditional', cond: 'If she had left earlier,', res: 'she would have caught the train.', en: 'Imaginary past that cannot be changed (If + had + V3, would have + V3).', hi: 'भूतकाल की काल्पनिक स्थिति जिसे अब बदला नहीं जा सकता।' }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(t) {
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: t.cond + ' ' + t.res }));
      out.appendChild(U.bilingualPair({ en: t.en, hi: t.hi }));
    }
    types.forEach((t, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: t.label,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(t);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(types[0]);
  }

  /* 9. Punctuation Lab */
  function buildPunctuationLab(mount) {
    const U = global.GrammarUtils;
    const rawText = 'when the rain stopped we went outside however the roads were wet';
    const input = U.el('input', { type: 'text', class: 'input-field', value: rawText, 'aria-label': 'Punctuate the sentence' });
    const checkBtn = U.el('button', { type: 'button', class: 'btn btn-primary', text: 'Check Punctuation / जाँचें', style: 'margin-top:8px;' });
    const out = U.el('div', { class: 'sim-output', style: 'margin-top:10px;' });

    checkBtn.addEventListener('click', () => {
      const val = input.value.trim();
      out.innerHTML = '';
      const hasCap = /^[A-Z]/.test(val);
      const hasEnd = /[.!?]$/.test(val);
      const hasBreak = /;|,\s*however|\.\s*However/i.test(val);

      if (hasCap && hasEnd && hasBreak) {
        out.appendChild(U.semanticPanel('success', 'Well Punctuated!', 'सही विराम चिह्न!', 'check',
          U.bilingualPair({
            en: 'Great! Capital letter, end punctuation, and proper separation before "however" are all present. Model: "When the rain stopped, we went outside; however, the roads were wet."',
            hi: 'बहुत बढ़िया! बड़ा अक्षर, अंत का पूर्ण विराम और "however" से पहले सही विभाजन मौजूद है।'
          })
        ));
      } else {
        out.appendChild(U.semanticPanel('warning', 'Needs Punctuation Refinement', 'विराम चिह्न सुधारें', 'warning',
          U.bilingualPair({
            en: 'Check three items: (1) Start with capital "W", (2) Comma after "stopped", (3) Semicolon or full stop before "however," + final period. Model: "When the rain stopped, we went outside; however, the roads were wet."',
            hi: 'तीन बातें जाँचें: (1) बड़े अक्षर "W" से शुरुआत, (2) "stopped" के बाद अल्प विराम, (3) "however," से पहले अर्ध विराम (;) या पूर्ण विराम (.)।'
          })
        ));
      }
    });

    mount.appendChild(U.el('p', { text: 'Edit and punctuate this sentence:' }));
    mount.appendChild(input);
    mount.appendChild(checkBtn);
    mount.appendChild(out);
  }

  /* 10. Word Formation Tree */
  function buildWordFormation(mount) {
    const U = global.GrammarUtils;
    const roots = [
      { root: 'happy', basePos: 'Adjective', pre: 'un-', suf: '-ness', result: 'unhappiness', resPos: 'Noun', hi: 'अप्रसन्नता (संज्ञा)' },
      { root: 'care', basePos: 'Noun/Verb', pre: 'care-', suf: '-less', result: 'careless', resPos: 'Adjective', hi: 'लापरवाह (विशेषण)' },
      { root: 'agree', basePos: 'Verb', pre: 'dis-', suf: '-ment', result: 'disagreement', resPos: 'Noun', hi: 'असहमति (संज्ञा)' },
      { root: 'read', basePos: 'Verb', pre: 're-', suf: '-able', result: 'readable', resPos: 'Adjective', hi: 'पठनीय (विशेषण)' }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(r) {
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: '[' + r.pre + '] + [' + r.root + ' (' + r.basePos + ')] + [' + r.suf + ']  →  ' + r.result + ' (' + r.resPos + ')' }));
      out.appendChild(U.bilingualPair({
        en: 'Prefix "' + r.pre + '" changes meaning; suffix "' + r.suf + '" shifts the word class to ' + r.resPos + '.',
        hi: 'उपसर्ग "' + r.pre + '" अर्थ बदलता है और प्रत्यय "' + r.suf + '" शब्द वर्ग को ' + r.resPos + ' (' + r.hi + ') में बदलता है।'
      }));
    }
    roots.forEach((r, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: r.result,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(r);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(roots[0]);
  }

  /* 11. Pronoun Reference Explorer */
  function buildPronounExplorer(mount) {
    const U = global.GrammarUtils;
    const cases = [
      { sentence: 'Aarav met Kabir after he finished lunch.', status: 'Ambiguous (अस्पष्ट)', en: '"he" could refer to Aarav OR Kabir! Better: "Aarav met Kabir after Aarav finished lunch."', hi: '"he" किसके लिए है (Aarav या Kabir), यह स्पष्ट नहीं है। स्पष्टता के लिए नाम दोहराएँ या वाक्य बदलें।' },
      { sentence: 'When the cup fell on the floor, it broke.', status: 'Clear (स्पष्ट)', en: 'Meaning makes it clear that "it" refers to "the cup" (antecedent).', hi: 'अर्थ से स्पष्ट है कि "it" पूर्ववर्ती संज्ञा "the cup" के लिए आया है।' }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(c) {
      out.innerHTML = '';
      out.appendChild(U.el('p', {}, [U.el('strong', { text: c.sentence })]));
      out.appendChild(U.el('span', { class: 'badge badge-primary', text: c.status, style: 'margin-bottom:8px;' }));
      out.appendChild(U.bilingualPair({ en: c.en, hi: c.hi }));
    }
    cases.forEach((c, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: 'Case ' + (i + 1),
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(c);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(cases[0]);
  }

  /* 12. Clause Analyser */
  function buildClauseAnalyser(mount) {
    const U = global.GrammarUtils;
    const items = [
      { s: 'I stayed inside because it rained heavily.', ind: 'I stayed inside', dep: 'because it rained heavily (Adverbial clause of reason)', hi: '"I stayed inside" स्वतंत्र उपवाक्य है; "because it rained heavily" कारण बताने वाला आश्रित उपवाक्य है।' },
      { s: 'The book that you lent me is fascinating.', ind: 'The book is fascinating', dep: 'that you lent me (Defining relative clause)', hi: '"that you lent me" विशेषण उपवाक्य (Relative clause) है जो "book" को परिभाषित करता है।' },
      { s: 'What she said surprised everyone.', ind: '[Entire clause acts as subject] surprised everyone', dep: 'What she said (Noun clause as subject)', hi: '"What she said" संज्ञा उपवाक्य है जो पूरे वाक्य का कर्ता बना है।' }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(it) {
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: it.s }));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Independent Clause: ' }), it.ind]));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Dependent Clause: ' }), it.dep]));
      out.appendChild(U.bilingualPair({ en: 'Notice how every clause has its own Subject + Finite Verb.', hi: it.hi }));
    }
    items.forEach((it, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: 'Sentence ' + (i + 1),
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(it);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(items[0]);
  }

  /* 13. Sound & Letter Explorer (Stage 0) */
  function buildSoundExplorer(mount) {
    const U = global.GrammarUtils;
    const pairs = [
      { word: 'cat', letters: 'c-a-t (3 letters)', sound: '/kæt/ — short "a" sound', hi: 'यहाँ "a" की छोटी ध्वनि (ऐ) निकलती है।' },
      { word: 'cake', letters: 'c-a-k-e (4 letters, silent e)', sound: '/keɪk/ — long "a" sound', hi: 'अंत का "e" मूक है, जिससे "a" की लंबी ध्वनि (ए) बनती है।' },
      { word: 'know', letters: 'k-n-o-w (silent k)', sound: '/nəʊ/ — starts with /n/', hi: '"know" में "k" लिखा जाता है पर बोला नहीं जाता।' },
      { word: 'ship vs sheep', letters: 'i vs ee', sound: '/ʃɪp/ (short) vs /ʃiːp/ (long)', hi: 'छोटे "इ" (ship) और लंबे "ई" (sheep) के अंतर से अर्थ बदल जाता है।' }
    ];
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });
    function show(p) {
      out.innerHTML = '';
      out.appendChild(U.el('h4', { text: p.word }));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Spelling: ' }), p.letters]));
      out.appendChild(U.el('p', {}, [U.el('strong', { text: 'Speech sound: ' }), p.sound]));
      out.appendChild(U.bilingualPair({ en: 'Letters are written symbols; sounds are spoken units.', hi: p.hi }));
      const spk = U.createSpeakButton(p.word);
      spk.style.marginTop = '8px';
      out.appendChild(spk);
    }
    pairs.forEach((p, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: p.word,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(p);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show(pairs[0]);
  }

  /* 14. Hindi SOV -> English SVO Interactive Sandbox (Stage 0 / Stage 1) */
  function buildSovSvoSandbox(mount) {
    const U = global.GrammarUtils;
    const sentences = [
      {
        hi: 'रिया एक किताब पढ़ती है।',
        hiParts: [
          { role: 'Subject (कर्ता)', hi: 'रिया', en: 'Riya', cls: 'tok-subj' },
          { role: 'Object (कर्म)', hi: 'एक किताब', en: 'a book', cls: 'tok-obj' },
          { role: 'Verb (क्रिया)', hi: 'पढ़ती है', en: 'reads', cls: 'tok-verb' }
        ],
        enOrder: ['Riya', 'reads', 'a book'],
        noteEn: 'Hindi puts the verb "पढ़ती है" at the end (SOV). In English, move the verb "reads" right after the subject "Riya" (SVO)!',
        noteHi: 'हिंदी में क्रिया "पढ़ती है" अंत में है (SOV)। अंग्रेज़ी बनाने के लिए क्रिया "reads" को कर्ता "Riya" के ठीक बाद लाएँ (SVO)!'
      },
      {
        hi: 'हम हर दिन अंग्रेज़ी सीखते हैं।',
        hiParts: [
          { role: 'Subject (कर्ता)', hi: 'हम', en: 'We', cls: 'tok-subj' },
          { role: 'Time (समय)', hi: 'हर दिन', en: 'every day', cls: 'tok-mod' },
          { role: 'Object (कर्म)', hi: 'अंग्रेज़ी', en: 'English', cls: 'tok-obj' },
          { role: 'Verb (क्रिया)', hi: 'सीखते हैं', en: 'learn', cls: 'tok-verb' }
        ],
        enOrder: ['We', 'learn', 'English', 'every day'],
        noteEn: 'English places Subject ("We") + Verb ("learn") + Object ("English") first, and time phrase ("every day") at the end.',
        noteHi: 'अंग्रेज़ी में पहले कर्ता ("We") + क्रिया ("learn") + कर्म ("English") और अंत में समय ("every day") आता है।'
      },
      {
        hi: 'मेरे पिता चाय बनाते हैं।',
        hiParts: [
          { role: 'Subject (कर्ता)', hi: 'मेरे पिता', en: 'My father', cls: 'tok-subj' },
          { role: 'Object (कर्म)', hi: 'चाय', en: 'tea', cls: 'tok-obj' },
          { role: 'Verb (क्रिया)', hi: 'बनाते हैं', en: 'makes', cls: 'tok-verb' }
        ],
        enOrder: ['My father', 'makes', 'tea'],
        noteEn: 'Singular subject "My father" takes 3rd-person -s ("makes") directly before the object "tea".',
        noteHi: 'एकवचन कर्ता "My father" के साथ "makes" क्रिया कर्म "tea" से पहले आती है।'
      }
    ];

    let activeIdx = 0;
    let transformed = false;
    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function draw() {
      const item = sentences[activeIdx];
      out.innerHTML = '';
      out.appendChild(U.el('p', { lang: 'hi', style: 'font-weight:700; font-size:1.05rem;', text: 'Hindi Sentence: ' + item.hi }));

      const hiRow = U.el('div', { class: 'chip-tray', 'aria-label': 'Hindi SOV blocks' });
      item.hiParts.forEach((p) => {
        hiRow.appendChild(U.el('span', { class: p.cls, style: 'padding:6px 10px;', text: p.hi + ' [' + p.role + ']' }));
      });
      out.appendChild(hiRow);

      const toggleBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (transformed ? 'btn-secondary' : 'btn-primary'),
        text: transformed ? 'Show Step-by-Step Reset / रीसेट करें' : 'Convert Hindi SOV → English SVO / अंग्रेज़ी क्रम में बदलें',
        style: 'margin:8px 0;',
        onClick: () => {
          transformed = !transformed;
          draw();
        }
      });
      out.appendChild(toggleBtn);

      if (transformed) {
        const enRow = U.el('div', { class: 'chip-tray', style: 'border-color:var(--secondary-border);' });
        const byEn = {};
        item.hiParts.forEach((p) => { byEn[p.en] = p; });
        item.enOrder.forEach((word) => {
          const part = byEn[word];
          enRow.appendChild(U.el('span', { class: part ? part.cls : 'tok-mark', style: 'padding:6px 10px;', text: word }));
        });
        out.appendChild(enRow);
        out.appendChild(U.el('div', { class: 'formula-box', text: 'English SVO Result: ' + item.enOrder.join(' ') + '.' }));
        out.appendChild(U.createAudioBar(item.enOrder.join(' ') + '.', 'Listen English'));
        const note = U.bilingualPair({ en: item.noteEn, hi: item.noteHi });
        note.style.marginTop = '10px';
        out.appendChild(note);
      }
    }

    sentences.forEach((s, i) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: 'Example ' + (i + 1),
        onClick: () => {
          activeIdx = i;
          transformed = true;
          controls.querySelectorAll('button').forEach((b) => { b.className = 'btn btn-sm btn-outline'; });
          btn.className = 'btn btn-sm btn-primary';
          draw();
        }
      });
      controls.appendChild(btn);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    draw();
  }

  /* 15. Interactive A-Z Phonics & Letter Soundboard (Stage 0) */
  function buildPhonicsSoundboard(mount) {
    const U = global.GrammarUtils;
    const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
    const HINTS = {
      A: ['apple', '/æ/ (ऐ) /eɪ/ (ए)'], B: ['ball', '/b/ (ब)'], C: ['cat / city', '/k/ (क) या /s/ (स)'],
      D: ['dog', '/d/ (ड)'], E: ['egg', '/e/ (ए) /iː/ (ई)'], F: ['fish', '/f/ (फ़)'],
      G: ['goat / gem', '/g/ (ग) या /dʒ/ (ज)'], H: ['hat / hour', '/h/ (ह) या मूक'], I: ['ink / ice', '/ɪ/ (इ) /aɪ/ (आइ)'],
      J: ['jug', '/dʒ/ (ज)'], K: ['kite / know', '/k/ (क) या मूक'], L: ['lamp', '/l/ (ल)'],
      M: ['mango', '/m/ (म)'], N: ['nest', '/n/ (न)'], O: ['orange', '/ɒ/ (ऑ) /əʊ/ (ओ)'],
      P: ['pen', '/p/ (प)'], Q: ['queen', '/kw/ (क्व)'], R: ['rain', '/r/ (र)'],
      S: ['sun', '/s/ (स)'], T: ['tree', '/t/ (ट/त)'], U: ['umbrella / unit', '/ʌ/ (अ) /juː/ (यू)'],
      V: ['van', '/v/ (व)'], W: ['water / write', '/w/ (व) या मूक'], X: ['box / x-ray', '/ks/ (क्स)'],
      Y: ['yellow / sky', '/j/ (य) या स्वर ध्वनि'], Z: ['zebra', '/z/ (ज़)']
    };
    const letters = Object.keys(HINTS);
    let filter = 'all';
    let selected = 'A';

    const filterRow = U.el('div', { class: 'sim-controls' });
    const grid = U.el('div', { class: 'chip-tray' });
    const out = U.el('div', { class: 'sim-output' });

    function drawDetail() {
      const info = HINTS[selected];
      const isVowel = VOWELS.has(selected);
      out.innerHTML = '';
      out.appendChild(U.el('h4', { text: 'Letter ' + selected + ' / ' + selected.toLowerCase() + ' — ' + (isVowel ? 'Vowel Letter (स्वर अक्षर)' : 'Consonant Letter (व्यंजन अक्षर)') }));
      out.appendChild(U.bilingualPair({
        en: 'Common word: "' + info[0] + '" • Typical sound(s): ' + info[1],
        hi: 'उदाहरण शब्द: "' + info[0] + '" • हिंदी ध्वनि संकेत: ' + info[1]
      }));
      const bar = U.createAudioBar(selected + ', as in ' + info[0].split('/')[0].trim(), 'Listen Letter');
      bar.style.marginTop = '8px';
      out.appendChild(bar);
    }

    function drawGrid() {
      grid.innerHTML = '';
      letters.filter((ch) => {
        if (filter === 'vowels') return VOWELS.has(ch);
        if (filter === 'consonants') return !VOWELS.has(ch);
        return true;
      }).forEach((ch) => {
        const isV = VOWELS.has(ch);
        const b = U.el('button', {
          type: 'button',
          class: 'token-chip' + (selected === ch ? ' is-selected' : ''),
          style: isV ? 'border-color:var(--secondary-border);' : '',
          text: ch + ch.toLowerCase(),
          onClick: () => {
            selected = ch;
            drawGrid();
            drawDetail();
          }
        });
        grid.appendChild(b);
      });
    }

    [['all', 'All 26 Letters'], ['vowels', '5 Vowel Letters (A,E,I,O,U)'], ['consonants', '21 Consonant Letters']].forEach(([key, lbl]) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (key === 'all' ? 'btn-primary' : 'btn-outline'),
        text: lbl,
        onClick: () => {
          filter = key;
          filterRow.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          btn.className = 'btn btn-sm btn-primary';
          drawGrid();
        }
      });
      filterRow.appendChild(btn);
    });

    mount.appendChild(filterRow);
    mount.appendChild(grid);
    mount.appendChild(out);
    drawGrid();
    drawDetail();
  }

  /* 16. Subject-Verb Agreement Live Tester (Ch 24) */
  function buildSvAgreementLab(mount) {
    const U = global.GrammarUtils;
    const subjects = [
      { label: 'One of my friends', verbPair: ['lives', 'live'], correct: 'lives', en: 'Head noun is singular "One" (ignore prepositional phrase "of my friends") → singular verb "lives".', hi: 'मुख्य कर्ता एकवचन "One" है ("of my friends" को अनदेखा करें), इसलिए एकवचन क्रिया "lives" सही है।' },
      { label: 'Neither Aman nor his brothers', verbPair: ['was', 'were'], correct: 'were', en: 'With "neither…nor", the verb agrees with the CLOSER noun ("his brothers", plural) → "were".', hi: '"neither…nor" में क्रिया पास वाले कर्ता ("his brothers" — बहुवचन) के अनुसार "were" लगती है।' },
      { label: 'The latest news', verbPair: ['is', 'are'], correct: 'is', en: '"news" ends in -s but is uncountable and singular → "is".', hi: '"news" के अंत में -s होने पर भी यह अगणनीय एकवचन संज्ञा है → "is"।' },
      { label: 'The number of applicants', verbPair: ['is', 'are'], correct: 'is', en: '"The number of + plural noun" refers to one total number → singular verb "is".', hi: '"The number of" कुल एक संख्या बताता है, इसलिए एकवचन क्रिया "is" लगती है।' },
      { label: 'A number of students', verbPair: ['is', 'are'], correct: 'are', en: '"A number of + plural noun" means "several / many" → plural verb "are".', hi: '"A number of" का अर्थ "कई" होता है, इसलिए बहुवचन क्रिया "are" लगती है।' }
    ];

    let sIdx = 0;
    let chosenVerb = 'lives';
    const subSel = U.el('select', { class: 'select-field', 'aria-label': 'Choose tricky subject' });
    subjects.forEach((s, i) => subSel.appendChild(U.el('option', { value: i, text: s.label })));

    const verbBtns = U.el('div', { class: 'sim-controls', style: 'margin-top:10px;' });
    const out = U.el('div', { class: 'sim-output' });

    function draw() {
      const s = subjects[sIdx];
      verbBtns.innerHTML = '';
      s.verbPair.forEach((v) => {
        verbBtns.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm ' + (chosenVerb === v ? 'btn-primary' : 'btn-outline'),
          text: v,
          onClick: () => {
            chosenVerb = v;
            draw();
          }
        }));
      });
      const isOk = chosenVerb === s.correct;
      out.innerHTML = '';
      out.appendChild(U.el('div', { class: 'formula-box', text: s.label + ' ' + chosenVerb + ' ...' }));
      out.appendChild(U.semanticPanel(
        isOk ? 'success' : 'mistake',
        isOk ? 'Correct Agreement!' : 'Agreement Mismatch',
        isOk ? 'सही कर्ता-क्रिया सामंजस्य!' : 'वचन मेल नहीं खाया',
        isOk ? 'check' : 'warning',
        U.bilingualPair({ en: s.en, hi: s.hi })
      ));
    }

    subSel.addEventListener('change', () => {
      sIdx = Number(subSel.value);
      chosenVerb = subjects[sIdx].verbPair[0];
      draw();
    });

    mount.appendChild(U.el('label', { text: '1. Select Subject Phrase / कर्ता चुनें:', style: 'display:block; font-weight:700; margin-bottom:4px;' }));
    mount.appendChild(subSel);
    mount.appendChild(verbBtns);
    mount.appendChild(out);
    draw();
  }

  /* 17. KWIC (Key Word in Context) Corpus Explorer (Stage 5 Ch 72) */
  function buildKwicCorpus(mount) {
    const U = global.GrammarUtils;
    const data = {
      interested: {
        noteEn: 'Illustrative concordance lines show "interested" collocating predominantly with "in + Noun / V-ing" across both academic and spoken registers.',
        noteHi: 'नमूना कॉनकॉर्डेंस दिखाता है कि "interested" सामान्यतः "in + संज्ञा / V-ing" के साथ आता है।',
        lines: [
          { reg: 'Academic', left: 'Participants who were', kw: 'interested in', right: 'improving reading fluency completed...' },
          { reg: 'Spoken', left: 'Are you really', kw: 'interested in', right: 'joining the weekend club?' },
          { reg: 'Academic', left: 'Researchers remain', kw: 'interested in', right: 'exploring longitudinal data.' }
        ]
      },
      discuss: {
        noteEn: 'In edited academic prose, "discuss" is directly transitive (discuss + NP), avoiding "discuss about".',
        noteHi: 'औपचारिक लेखन में "discuss" के साथ सीधे कर्म आता है ("discuss about" नहीं)।',
        lines: [
          { reg: 'Academic', left: 'Section 4 will', kw: 'discuss', right: 'the limitations of small corpora.' },
          { reg: 'News', left: 'Ministers met to', kw: 'discuss', right: 'regional water management.' },
          { reg: 'Academic', left: 'We next', kw: 'discuss', right: 'how frequency shapes usage.' }
        ]
      },
      'fewer/less': {
        noteEn: 'Register comparison: Edited academic writing favours "fewer + plural countable", while casual speech often shows "less + plural countable".',
        noteHi: 'रजिस्टर तुलना: औपचारिक लेखन में गणनीय बहुवचन के साथ "fewer" प्रमुख है, जबकि बोलचाल में कभी-कभी "less" दिखता है।',
        lines: [
          { reg: 'Academic', left: 'This group made', kw: 'fewer errors', right: 'than the control group.' },
          { reg: 'Spoken', left: 'There were way', kw: 'less people', right: 'at the station today.' },
          { reg: 'Academic', left: 'Because', kw: 'fewer resources', right: 'were available, scope narrowed.' }
        ]
      }
    };

    const controls = U.el('div', { class: 'sim-controls' });
    const out = U.el('div', { class: 'sim-output' });

    function show(key) {
      const entry = data[key];
      out.innerHTML = '';
      out.appendChild(U.bilingualPair({ en: entry.noteEn, hi: entry.noteHi }));
      const wrap = U.el('div', { class: 'table-wrap', style: 'margin-top:10px;' });
      const tbl = U.el('table', { class: 'grammar-table' });
      tbl.innerHTML = '<thead><tr><th>Register</th><th>Left Context</th><th>Keyword</th><th>Right Context</th></tr></thead>';
      const tbody = U.el('tbody');
      entry.lines.forEach((ln) => {
        const tr = U.el('tr');
        tr.appendChild(U.el('td', {}, U.el('span', { class: 'badge', text: ln.reg })));
        tr.appendChild(U.el('td', { style: 'text-align:right; color:var(--text-secondary);', text: ln.left }));
        tr.appendChild(U.el('td', {}, U.el('span', { class: 'tok-mark', text: ln.kw })));
        tr.appendChild(U.el('td', { text: ln.right }));
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      wrap.appendChild(tbl);
      out.appendChild(wrap);
    }

    Object.keys(data).forEach((k, i) => {
      const b = U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + (i === 0 ? 'btn-primary' : 'btn-outline'),
        text: 'Query: ' + k,
        onClick: () => {
          controls.querySelectorAll('button').forEach((x) => { x.className = 'btn btn-sm btn-outline'; });
          b.className = 'btn btn-sm btn-primary';
          show(k);
        }
      });
      controls.appendChild(b);
    });
    mount.appendChild(controls);
    mount.appendChild(out);
    show('interested');
  }

  /**
   * Interactive Tense Timeline Slider (Past <-> Now <-> Future across verbs)
   */
  function renderTenseTimelineSlider(targetMount) {
    const U = global.GrammarUtils;
    const mount = targetMount || document.createElement('div');
    mount.innerHTML = '';

    const VERBS = [
      { v1: 'write', v5: 'writes', v2: 'wrote', v3: 'written', ving: 'writing', obj: 'a story', objHi: 'एक कहानी', vHi: 'लिखना' },
      { v1: 'read', v5: 'reads', v2: 'read', v3: 'read', ving: 'reading', obj: 'English books', objHi: 'अंग्रेज़ी किताबें', vHi: 'पढ़ना' },
      { v1: 'learn', v5: 'learns', v2: 'learned', v3: 'learned', ving: 'learning', obj: 'grammar rules', objHi: 'व्याकरण के नियम', vHi: 'सीखना' },
      { v1: 'travel', v5: 'travels', v2: 'traveled', v3: 'traveled', ving: 'traveling', obj: 'to Jaipur', objHi: 'जयपुर यात्रा', vHi: 'यात्रा करना' },
      { v1: 'cook', v5: 'cooks', v2: 'cooked', v3: 'cooked', ving: 'cooking', obj: 'dinner', objHi: 'रात का खाना', vHi: 'पकाना' }
    ];

    const SLOTS = [
      { idx: 0, x: 75, zone: 'PAST', nameEn: 'Past Perfect', nameHi: 'पूर्ण भूतकाल', formula: 'had + V3', ruleEn: 'Completed before another past event', ruleHi: 'किसी दूसरे भूतकाल कार्य से पहले पूरा हुआ', mkEn: (v) => 'She had ' + v.v3 + ' ' + v.obj + ' before noon.' },
      { idx: 1, x: 165, zone: 'PAST', nameEn: 'Past Continuous', nameHi: 'अपूर्ण भूतकाल', formula: 'was / were + V-ing', ruleEn: 'Action in progress at a past moment', ruleHi: 'भूतकाल में किसी समय कार्य चल रहा था', mkEn: (v) => 'She was ' + v.ving + ' ' + v.obj + ' at 5 PM.' },
      { idx: 2, x: 255, zone: 'PAST', nameEn: 'Past Simple', nameHi: 'सामान्य भूतकाल', formula: 'Subject + V2', ruleEn: 'Finished action at a specific past time', ruleHi: 'बीते समय में समाप्त हो चुका कार्य', mkEn: (v) => 'She ' + v.v2 + ' ' + v.obj + ' yesterday.' },
      { idx: 3, x: 340, zone: 'NOW', nameEn: 'Present Perfect Continuous', nameHi: 'पूर्ण निरंतर वर्तमान', formula: 'has / have been + V-ing', ruleEn: 'Started in past and still continuing', ruleHi: 'पहले शुरू हुआ और अभी तक जारी है', mkEn: (v) => 'She has been ' + v.ving + ' ' + v.obj + ' for two hours.' },
      { idx: 4, x: 400, zone: 'NOW', nameEn: 'Present Continuous', nameHi: 'अपूर्ण वर्तमान काल', formula: 'am / is / are + V-ing', ruleEn: 'Happening right now at this moment', ruleHi: 'बोलते समय अभी-अभी चल रहा कार्य', mkEn: (v) => 'She is ' + v.ving + ' ' + v.obj + ' right now.' },
      { idx: 5, x: 485, zone: 'ALL-TIME', nameEn: 'Present Simple', nameHi: 'सामान्य वर्तमान काल', formula: 'Subject + V1 / V5', ruleEn: 'Daily habit, routine or universal fact', ruleHi: 'दैनिक आदत, दिनचर्या या स्थायी सत्य', mkEn: (v) => 'She ' + v.v5 + ' ' + v.obj + ' every day.' },
      { idx: 6, x: 575, zone: 'FUTURE', nameEn: 'Future Simple', nameHi: 'सामान्य भविष्य काल', formula: 'will + V1', ruleEn: 'Planned or predicted future action', ruleHi: 'आने वाले समय में होने वाला कार्य', mkEn: (v) => 'She will ' + v.v1 + ' ' + v.obj + ' tomorrow.' },
      { idx: 7, x: 645, zone: 'FUTURE', nameEn: 'Future Perfect', nameHi: 'पूर्ण भविष्य काल', formula: 'will have + V3', ruleEn: 'Will finish before a future deadline', ruleHi: 'भविष्य की किसी समय-सीमा से पहले पूरा हो चुका होगा', mkEn: (v) => 'She will have ' + v.v3 + ' ' + v.obj + ' by Friday.' }
    ];

    let curSlot = 4;
    let curVerbIdx = 0;

    const topCtrl = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:10px;' });
    const verbSel = U.el('select', { id: 'tl-verb-select', class: 'select-field', style: 'max-width:210px;' });
    VERBS.forEach((vb, i) => verbSel.appendChild(U.el('option', { value: String(i), text: 'Verb: ' + vb.v1 + ' (' + vb.vHi + ')' })));
    const slider = U.el('input', {
      type: 'range',
      id: 'tl-timeline-slider',
      min: '0',
      max: String(SLOTS.length - 1),
      value: String(curSlot),
      'aria-label': 'Slide along Past Now Future timeline',
      style: 'flex:1; min-width:190px; accent-color:var(--primary); cursor:pointer;'
    });
    const prevB = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '◀ Past' });
    const nextB = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: 'Future ▶' });

    topCtrl.appendChild(verbSel);
    topCtrl.appendChild(prevB);
    topCtrl.appendChild(slider);
    topCtrl.appendChild(nextB);
    mount.appendChild(topCtrl);

    const svgHost = U.el('div', { id: 'tl-svg-host' });
    const infoHost = U.el('div', { id: 'tl-info-host', style: 'margin-top:10px;' });
    mount.appendChild(svgHost);
    mount.appendChild(infoHost);

    function drawSliderState() {
      const slot = SLOTS[curSlot];
      const v = VERBS[curVerbIdx];
      slider.value = String(curSlot);

      svgHost.innerHTML =
        '<svg viewBox="0 0 700 105" style="width:100%; height:auto; display:block; background:var(--svg-bg); border:1px solid var(--border-subtle); border-radius:10px;">' +
        '<rect x="18" y="12" width="250" height="22" rx="6" fill="var(--warn-bg)"/>' +
        '<text x="143" y="27" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">◀ PAST (भूतकाल)</text>' +
        '<rect x="280" y="12" width="205" height="22" rx="6" fill="var(--success-bg)"/>' +
        '<text x="382" y="27" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">NOW (वर्तमान)</text>' +
        '<rect x="498" y="12" width="184" height="22" rx="6" fill="var(--example-bg)"/>' +
        '<text x="590" y="27" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-text)">FUTURE (भविष्य) ▶</text>' +
        '<line x1="40" y1="62" x2="665" y2="62" stroke="var(--svg-muted)" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="382" y1="42" x2="382" y2="88" stroke="var(--secondary)" stroke-width="2" stroke-dasharray="4 3"/>' +
        SLOTS.map((s) => '<circle cx="' + s.x + '" cy="62" r="' + (s.idx === curSlot ? 10 : 5) + '" fill="' + (s.idx === curSlot ? 'var(--primary)' : 'var(--bg-surface-3)') + '" stroke="var(--svg-text)" stroke-width="' + (s.idx === curSlot ? 2.5 : 1) + '"/>').join('') +
        '<text x="' + slot.x + '" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="var(--primary)">' + slot.nameEn + '</text>' +
        '</svg>';

      const exEn = slot.mkEn(v);
      infoHost.innerHTML = '';
      const card = U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
        U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
          U.el('div', {}, [
            U.el('span', { class: 'badge badge-primary', text: slot.zone }),
            U.el('strong', { style: 'margin-left:8px; font-size:1rem;', text: slot.nameEn + ' (' + slot.nameHi + ')' })
          ]),
          U.el('code', { text: slot.formula })
        ]),
        U.el('div', { style: 'font-size:1.05rem; font-weight:700; margin-top:8px; color:var(--primary);', text: exEn }),
        U.el('div', { lang: 'hi', style: 'font-size:0.9rem; color:var(--text-secondary); margin-top:3px;', text: slot.ruleHi + ' (' + slot.ruleEn + ')' }),
        U.el('div', { style: 'margin-top:8px;' }, [
          U.createBilingualAudioCell(exEn, slot.nameHi + ' — ' + slot.ruleHi)
        ])
      ]);
      infoHost.appendChild(card);
    }

    slider.addEventListener('input', () => {
      curSlot = Math.max(0, Math.min(SLOTS.length - 1, Number(slider.value)));
      drawSliderState();
    });
    verbSel.addEventListener('change', () => {
      curVerbIdx = Number(verbSel.value) || 0;
      drawSliderState();
    });
    prevB.addEventListener('click', () => {
      if (curSlot > 0) { curSlot -= 1; drawSliderState(); }
    });
    nextB.addEventListener('click', () => {
      if (curSlot < SLOTS.length - 1) { curSlot += 1; drawSliderState(); }
    });

    drawSliderState();
    return mount;
  }

  global.GrammarSimulations = {
    renderSimulation,
    renderTenseTimelineSlider
  };
})(window);
