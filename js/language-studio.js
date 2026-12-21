/* ==========================================================================
   GrammarSimulator — Interactive Language Studio (#/studio)
   1) Reading Stories & Tap-to-Translate Word + MCQs
   2) Spoken Conversation Role-Play Simulator
   3) Guided Letter, Application, Email & Essay Studio
   4) 12-Tense · Active/Passive · Question Tag Live Transformer
   5) 150+ Confusing Words, Homophones & Minimal Pairs Lab + Quiz
   6) My Custom Vocab Notebook + Flashcard Drill + Quick JSON Backup
   ========================================================================== */
(function (global) {
  'use strict';

  const TRANSFORM_VERBS = [
    { v1: 'write', v2: 'wrote', v3: 'written', ving: 'writing', v5: 'writes', hi: 'लिखना', obj: 'a letter' },
    { v1: 'read', v2: 'read', v3: 'read', ving: 'reading', v5: 'reads', hi: 'पढ़ना', obj: 'this book' },
    { v1: 'cook', v2: 'cooked', v3: 'cooked', ving: 'cooking', v5: 'cooks', hi: 'पकाना', obj: 'dinner' },
    { v1: 'teach', v2: 'taught', v3: 'taught', ving: 'teaching', v5: 'teaches', hi: 'पढ़ाना', obj: 'English' },
    { v1: 'eat', v2: 'ate', v3: 'eaten', ving: 'eating', v5: 'eats', hi: 'खाना', obj: 'an apple' },
    { v1: 'play', v2: 'played', v3: 'played', ving: 'playing', v5: 'plays', hi: 'खेलना', obj: 'chess' },
    { v1: 'drink', v2: 'drank', v3: 'drunk', ving: 'drinking', v5: 'drinks', hi: 'पीना', obj: 'warm milk' },
    { v1: 'build', v2: 'built', v3: 'built', ving: 'building', v5: 'builds', hi: 'बनाना', obj: 'a bridge' },
    { v1: 'clean', v2: 'cleaned', v3: 'cleaned', ving: 'cleaning', v5: 'cleans', hi: 'साफ़ करना', obj: 'the room' },
    { v1: 'buy', v2: 'bought', v3: 'bought', ving: 'buying', v5: 'buys', hi: 'खरीदना', obj: 'notebooks' },
    { v1: 'speak', v2: 'spoke', v3: 'spoken', ving: 'speaking', v5: 'speaks', hi: 'बोलना', obj: 'the truth' },
    { v1: 'watch', v2: 'watched', v3: 'watched', ving: 'watching', v5: 'watches', hi: 'देखना', obj: 'the match' },
    { v1: 'help', v2: 'helped', v3: 'helped', ving: 'helping', v5: 'helps', hi: 'मदद करना', obj: 'neighbours' },
    { v1: 'learn', v2: 'learned', v3: 'learned', ving: 'learning', v5: 'learns', hi: 'सीखना', obj: 'grammar' },
    { v1: 'repair', v2: 'repaired', v3: 'repaired', ving: 'repairing', v5: 'repairs', hi: 'मरम्मत करना', obj: 'the bicycle' }
  ];

  const SUBJECT_PROFILES = [
    { label: 'I', subj: 'I', objPron: 'me', is3sg: false, bePres: 'am', bePast: 'was', havePres: 'have', doPres: 'do', tagPron: 'I', amTag: "aren't I?" },
    { label: 'We', subj: 'We', objPron: 'us', is3sg: false, bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', tagPron: 'we' },
    { label: 'You', subj: 'You', objPron: 'you', is3sg: false, bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', tagPron: 'you' },
    { label: 'He', subj: 'He', objPron: 'him', is3sg: true, bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', tagPron: 'he' },
    { label: 'She', subj: 'She', objPron: 'her', is3sg: true, bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', tagPron: 'she' },
    { label: 'Riya', subj: 'Riya', objPron: 'Riya', is3sg: true, bePres: 'is', bePast: 'was', havePres: 'has', doPres: 'does', tagPron: 'she' },
    { label: 'They', subj: 'They', objPron: 'them', is3sg: false, bePres: 'are', bePast: 'were', havePres: 'have', doPres: 'do', tagPron: 'they' }
  ];

  function lookupWordAnywhere(rawToken) {
    const clean = String(rawToken || '').replace(/^[^A-Za-z’'-]+|[^A-Za-z’'-]+$/g, '').toLowerCase();
    if (!clean) return null;
    const D = global.GrammarData || {};
    const V = D.vocabVault || {};

    const wHit = (V.words || []).find((w) => w.word && w.word.toLowerCase() === clean);
    if (wHit) {
      return {
        word: wHit.word,
        hi: wHit.meaningHi + (wHit.roman ? ' (' + wHit.roman + ')' : ''),
        pronHi: wHit.pronHi || '',
        pos: wHit.pos || wHit.category || 'Word',
        extra: wHit.exampleEn ? 'Ex: ' + wHit.exampleEn : ''
      };
    }

    const vHit = (V.verbs || []).find((v) =>
      [v.v1, v.v2, v.v3, v.v4].some((f) => f && f.toLowerCase() === clean)
    );
    if (vHit) {
      return {
        word: vHit.v1,
        hi: vHit.meaningHi || '',
        pronHi: vHit.pronHi || '',
        pos: 'Verb (' + vHit.v1 + ' · ' + vHit.v2 + ' · ' + vHit.v3 + ')',
        extra: vHit.exampleEn ? 'Ex: ' + vHit.exampleEn : ''
      };
    }

    const mList = (D.grammarMasterList && D.grammarMasterList.items) || [];
    const mHit = mList.find((m) => m.word && m.word.toLowerCase() === clean);
    if (mHit) {
      return {
        word: mHit.word,
        hi: mHit.meaningHi || '',
        pronHi: '',
        pos: mHit.category || 'Grammar Word',
        extra: mHit.usageEn || ''
      };
    }
    return null;
  }

  function renderLanguageStudio(container, params) {
    const U = global.GrammarUtils;
    const data = (global.GrammarData && global.GrammarData.studio) || { passages: [], dialogues: [], writingTemplates: [], confusingPairs: [] };
    const p = params || {};
    let activeTab = ['reading', 'cloze', 'checker', 'oneword', 'tone', 'conversation', 'hindicoach', 'paperstudio', 'writing', 'transformer', 'confusing', 'myvocab'].includes(p.tab) ? p.tab : 'reading';

    container.innerHTML = '';

    const headCard = U.el('section', { class: 'card studio-vault-header', style: 'margin-bottom:16px;' });
    headCard.appendChild(U.bilingualHeading('h1', {
      en: 'Interactive Language Studio (Read · Check · Chat Bot · Hindi Coach · Paper Studio)',
      hi: 'इंटरैक्टिव भाषा स्टूडियो (पठन · चैट बोट · हिंदी-अंग्रेज़ी कोच · A4 पेपर स्टूडियो)'
    }));
    headCard.appendChild(U.bilingualPair({
      en: '12 complete interactive labs: Karaoke Stories, Cloze Test, Grammar Checker, One-Word (325+), Tone & Stress, WhatsApp-Style Chat Role-Play Bot, Hindi→English Sentence Coach, Teacher A4 Test Paper Studio, Writing, 12-Tense/Passive Converter, Confusing Words, and Custom Vocab.',
      hi: '12 उपकरण एक ही जगह: कराओके कहानी, Cloze परीक्षा, पैराग्राफ़ जाँचक, WhatsApp-स्टाइल संवाद चैट, चरण-दर-चरण हिंदी→अंग्रेज़ी वाक्य कोच, A4 टेस्ट पेपर स्टूडियो, लेखन और 12-काल परिवर्तक।'
    }, { noExpand: true }));
    container.appendChild(headCard);

    const tabBar = U.el('div', { class: 'tab-strip', id: 'studio-tab-bar', role: 'tablist', 'aria-label': 'Language Studio tools' });
    const stageArea = U.el('div', { id: 'studio-stage-area' });

    const tabs = [
      ['reading', '📖 Reading + Karaoke'],
      ['cloze', '📝 Cloze Test'],
      ['checker', '🔍 Grammar Checker'],
      ['oneword', '📚 One-Word (325+)'],
      ['tone', '🗣️ Tone & Stress'],
      ['conversation', '💬 Chat Role-Play Bot'],
      ['hindicoach', '🇮🇳 Hindi→EN Coach'],
      ['paperstudio', '🖨 A4 Test Paper Studio'],
      ['writing', '✍️ Writing Builder'],
      ['transformer', '🔄 12-Tense & Passive'],
      ['confusing', '🎙️ Confusing Words (' + data.confusingPairs.length + ')'],
      ['myvocab', '📝 My Custom Vocab']
    ];

    function syncTabs() {
      tabBar.querySelectorAll('.tab-btn').forEach((b) => {
        const on = b.dataset.studioTab === activeTab;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    tabs.forEach(([id, lbl]) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'tab-btn' + (activeTab === id ? ' is-active' : ''),
        'data-studio-tab': id,
        role: 'tab',
        text: lbl
      });
      btn.addEventListener('click', () => {
        U.stopAllSpeech();
        activeTab = id;
        syncTabs();
        drawTab();
      });
      tabBar.appendChild(btn);
    });
    container.appendChild(tabBar);
    container.appendChild(stageArea);

    /* ----------------------------------------------------------------------
       TAB 1: Bilingual Reading Stories & Unseen Passages + Tap-to-Translate
       ---------------------------------------------------------------------- */
    function renderReading() {
      stageArea.innerHTML = '';
      let idx = 0;

      const wrap = U.el('section', { class: 'card' });
      const selBar = U.el('div', { class: 'az-pill-bar', style: 'margin-bottom:12px;' });
      const readerMount = U.el('div', { id: 'studio-reading-mount' });

      function paintPassage() {
        selBar.querySelectorAll('.az-pill').forEach((b, i) => b.classList.toggle('is-active', i === idx));
        const pas = data.passages[idx];
        if (!pas) return;
        readerMount.innerHTML = '';

        const topRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
          U.el('div', {}, [
            U.el('span', { class: 'badge badge-primary', text: 'Level: ' + pas.level }),
            U.bilingualHeading('h2', pas.title)
          ]),
          U.createBilingualAudioCell(pas.en, pas.hi)
        ]);
        readerMount.appendChild(topRow);
        readerMount.appendChild(U.el('p', {
          style: 'font-size:0.84rem; color:var(--text-secondary); margin-bottom:8px;',
          text: 'Tip: Tap or click ANY English word below to see its instant Hindi meaning & save it!'
        }));

        // Render passage with clickable word tokens + Karaoke Highlight Controls
        const box = U.el('div', { class: 'tap-passage-box', id: 'tap-passage-box' });
        const lookupMount = U.el('div', { id: 'tap-lookup-mount' });
        const wordBtns = [];

        const kBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px; align-items:center;' });
        let kRate = 0.88;
        const speedSel = U.el('select', { class: 'select-field', style: 'width:auto; min-height:32px; padding:2px 8px; font-size:0.8rem;', 'aria-label': 'Reading speed' }, [
          U.el('option', { value: '0.75', text: '0.75× Slow' }),
          U.el('option', { value: '0.88', text: '1.0× Natural' }),
          U.el('option', { value: '1.15', text: '1.25× Brisk' })
        ]);
        speedSel.value = '0.88';
        speedSel.addEventListener('change', () => { kRate = Number(speedSel.value) || 0.88; });

        let kTimer = null;
        function stopKaraoke() {
          if (kTimer) { clearInterval(kTimer); kTimer = null; }
          wordBtns.forEach((wb) => wb.classList.remove('is-karaoke'));
          U.stopAllSpeech();
        }
        const kPlay = U.el('button', {
          type: 'button',
          id: 'karaoke-play-btn',
          class: 'btn btn-sm btn-primary',
          text: '🎤 Karaoke Read Along (Auto-Scroll)',
          onClick: () => {
            stopKaraoke();
            let kIdx = 0;
            function highlightWord(i) {
              wordBtns.forEach((wb) => wb.classList.remove('is-karaoke'));
              if (wordBtns[i]) {
                wordBtns[i].classList.add('is-karaoke');
                if (typeof wordBtns[i].scrollIntoView === 'function') {
                  wordBtns[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                }
              }
            }
            highlightWord(0);
            let sawBoundary = false;
            const utter = U.speakEnglish(pas.en, {
              rate: kRate,
              onEnd: stopKaraoke,
              onError: stopKaraoke
            });
            if (utter) {
              utter.onboundary = (ev) => {
                if (ev.name === 'word') {
                  sawBoundary = true;
                  const prefix = pas.en.slice(0, ev.charIndex).trim();
                  const wCount = prefix ? prefix.split(/\s+/).length : 0;
                  kIdx = Math.min(wordBtns.length - 1, wCount);
                  highlightWord(kIdx);
                }
              };
            }
            kTimer = setInterval(() => {
              if (!document.body.contains(box)) { stopKaraoke(); return; }
              if (sawBoundary) return;
              kIdx = (kIdx + 1) % Math.max(1, wordBtns.length);
              highlightWord(kIdx);
            }, Math.round(370 / Math.max(0.6, kRate)));
          }
        });
        const kStop = U.el('button', {
          type: 'button',
          id: 'karaoke-stop-btn',
          class: 'btn btn-sm btn-outline',
          text: '⏹ Stop Karaoke',
          onClick: stopKaraoke
        });
        const customBtn = U.el('button', {
          type: 'button',
          id: 'reading-paste-custom-btn',
          class: 'btn btn-sm btn-amber',
          text: '📋 Paste Custom Text',
          onClick: () => {
            const txt = window.prompt('Paste any English paragraph to enable Tap-to-Translate & Karaoke:', 'Education empowers every learner to build a bright future with discipline and curiosity.');
            if (txt && txt.trim()) {
              pas.en = txt.trim();
              pas.hi = 'कस्टम पेस्ट किए गए गद्यांश के किसी भी शब्द पर टैप करके हिंदी अर्थ व उच्चारण देखें।';
              paintPassage();
            }
          }
        });
        kBar.appendChild(kPlay);
        kBar.appendChild(speedSel);
        kBar.appendChild(kStop);
        kBar.appendChild(customBtn);
        readerMount.appendChild(kBar);

        pas.en.split(/(\s+)/).forEach((tok) => {
          if (/^\s+$/.test(tok)) {
            box.appendChild(document.createTextNode(tok));
          } else {
            const btn = U.el('button', { type: 'button', class: 'tap-word', text: tok });
            wordBtns.push(btn);
            btn.addEventListener('click', () => {
              box.querySelectorAll('.tap-word').forEach((w) => w.classList.remove('is-active'));
              btn.classList.add('is-active');
              const clean = tok.replace(/^[^A-Za-z’'-]+|[^A-Za-z’'-]+$/g, '');
              const low = clean.toLowerCase();
              const info = (pas.vocabMap && pas.vocabMap[low]) || lookupWordAnywhere(low) || {
                word: clean,
                hi: 'संदर्भ देखने के लिए नीचे पूरा हिंदी अनुवाद देखें (या सर्च में खोजें)',
                pos: 'Word',
                extra: ''
              };
              lookupMount.innerHTML = '';
              const card = U.el('div', { class: 'tap-lookup-card' });
              const cHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
                U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: (info.word || clean) + ' (' + (info.pos || 'Word') + ')' }),
                U.el('div', { style: 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;' }, [
                  U.createBilingualAudioCell(info.word || clean, info.hi || ''),
                  U.el('button', {
                    type: 'button',
                    class: 'btn btn-xs btn-amber',
                    text: '+ Save to My Vocab',
                    onClick: () => {
                      global.GrammarProgress.addCustomVocab({ word: info.word || clean, meaningHi: info.hi || '', exampleEn: pas.en.split('.')[0] + '.' });
                      U.toast('Saved "' + (info.word || clean) + '" to My Custom Vocab!', 'success');
                    }
                  })
                ])
              ]);
              card.appendChild(cHead);
              card.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:6px; font-weight:700;', text: 'हिंदी अर्थ: ' + info.hi }));
              if (info.extra) card.appendChild(U.el('div', { style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:3px;', text: info.extra }));
              lookupMount.appendChild(card);
            });
            box.appendChild(btn);
          }
        });
        readerMount.appendChild(box);
        readerMount.appendChild(lookupMount);

        const hiDet = U.el('details', { class: 'accordion-item', style: 'margin-top:12px;' });
        hiDet.appendChild(U.el('summary', { text: 'Show Complete Hindi Translation / पूरा हिंदी अनुवाद देखें ▾' }));
        hiDet.appendChild(U.el('div', { class: 'accordion-body', lang: 'hi', text: pas.hi }));
        readerMount.appendChild(hiDet);

        // 5 Reading Comprehension MCQs
        readerMount.appendChild(U.bilingualHeading('h3', { en: 'Comprehension Check (' + pas.questions.length + ' Questions)', hi: 'गद्यांश बोध प्रश्न' }));
        let qScore = 0;
        const scEl = U.el('span', { class: 'badge badge-primary', style: 'margin-bottom:10px; display:inline-block;', text: 'Score: 0 / ' + pas.questions.length });
        readerMount.appendChild(scEl);

        pas.questions.forEach((q, qIdx) => {
          const qCard = U.el('div', { class: 'subtopic-card' });
          qCard.appendChild(U.bilingualPair({ en: (qIdx + 1) + '. ' + q.qEn, hi: q.qHi }, { noExpand: true }));
          const optRow = U.el('div', { class: 'option-list', style: 'margin-top:8px;' });
          let locked = false;
          q.options.forEach((oTxt, oIdx) => {
            const b = U.el('button', { type: 'button', class: 'option-btn', text: oTxt });
            b.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              const ok = oIdx === q.answer;
              if (ok) qScore += 1;
              scEl.textContent = 'Score: ' + qScore + ' / ' + pas.questions.length;
              b.classList.add(ok ? 'is-correct' : 'is-wrong');
              if (!ok) optRow.querySelectorAll('.option-btn')[q.answer].classList.add('is-correct');
              if (global.GrammarProgress.recordDailyActivity) global.GrammarProgress.recordDailyActivity('grammar', 1);
            });
            optRow.appendChild(b);
          });
          qCard.appendChild(optRow);
          readerMount.appendChild(qCard);
        });
      }

      data.passages.forEach((pItem, i) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (i === idx ? ' is-active' : ''),
          text: pItem.title.en
        });
        b.addEventListener('click', () => { idx = i; paintPassage(); });
        selBar.appendChild(b);
      });

      wrap.appendChild(selBar);
      wrap.appendChild(readerMount);
      stageArea.appendChild(wrap);
      paintPassage();
    }

    /* ----------------------------------------------------------------------
       TAB 2: Spoken Conversation Role-Play Simulator
       ---------------------------------------------------------------------- */
    function renderConversation() {
      stageArea.innerHTML = '';
      let scIdx = 0;
      const EXTRA_DIALOGUES = [
        {
          title: { en: '🚂 Railway Ticket Counter', hi: 'रेलवे टिकट काउंटर संवाद' },
          context: 'Booking an express train ticket',
          turns: [
            {
              speaker: 'Clerk',
              otherEn: 'Good morning! How can I help you today?',
              otherHi: 'सुप्रभात! मैं आज आपकी क्या मदद कर सकता हूँ?',
              options: [
                { en: 'Could I book two tickets for Jaipur on tomorrow’s Shatabdi Express, please?', hi: 'कृपया कल की शताब्दी एक्सप्रेस में जयपुर के दो टिकट बुक कर दीजिए।', ok: true, why: 'Polite request using "Could I..." with clear train details.' },
                { en: 'Give Jaipur ticket fast.', hi: 'जयपुर टिकट जल्दी दो।', ok: false, why: 'Too abrupt; add "Could I" and "please".' }
              ]
            },
            {
              speaker: 'Clerk',
              otherEn: 'Sure, would you prefer AC Chair Car or Sleeper?',
              otherHi: 'ज़़रूर, आप एसी चेयर कार लेना चाहेंगे या स्लीपर?',
              options: [
                { en: 'AC Chair Car would be great, preferably window seats.', hi: 'एसी चेयर कार ठीक रहेगी, यदि खिड़की वाली सीट मिल सके।', ok: true, why: 'Natural polite preference using "would be great".' },
                { en: 'Chair give me now.', hi: 'चेयर अभी दो।', ok: false, why: 'Missing polite modal framing.' }
              ]
            }
          ]
        },
        {
          title: { en: '🏨 Hotel Check-in', hi: 'होटल चेक-इन संवाद' },
          context: 'Arriving at hotel reception',
          turns: [
            {
              speaker: 'Receptionist',
              otherEn: 'Welcome to Grand Stay! Do you have a reservation?',
              otherHi: 'ग्रैंड स्टे में स्वागत है! क्या आपकी बुकिंग है?',
              options: [
                { en: 'Yes, I have a reservation under the name Raj Kumar for two nights.', hi: 'जी हाँ, राज कुमार के नाम से दो रातों की बुकिंग है।', ok: true, why: 'Clear and complete check-in statement.' },
                { en: 'Book room name Raj.', hi: 'रूम बुक नाम राज।', ok: false, why: 'Needs complete SVO grammar.' }
              ]
            }
          ]
        },
        {
          title: { en: '🏫 Parent-Teacher Meeting', hi: 'अभिभावक-शिक्षक बैठक' },
          context: 'Discussing student progress',
          turns: [
            {
              speaker: 'Teacher',
              otherEn: 'Your child participates well in class, especially in reading.',
              otherHi: 'आपका बच्चा कक्षा में अच्छी भागीदारी करता है, विशेषकर पठन में।',
              options: [
                { en: 'Thank you! Which areas should we practice more at home?', hi: 'धन्यवाद! घर पर हमें किन विषयों का अधिक अभ्यास कराना चाहिए?', ok: true, why: 'Respectful follow-up question.' },
                { en: 'Tell weak subject fast.', hi: 'कमज़ोर विषय जल्दी बताओ।', ok: false, why: 'Impolite phrasing.' }
              ]
            }
          ]
        },
        {
          title: { en: '💳 Bank / UPI Fraud Alert', hi: 'बैंक / UPI धोखाधड़ी सहायता' },
          context: 'Reporting an unauthorized transaction',
          turns: [
            {
              speaker: 'Bank Officer',
              otherEn: 'Please tell me the date and amount of the unauthorized transaction.',
              otherHi: 'कृपया अनधिकृत लेन-देन की तारीख़ और राशि बताएँ।',
              options: [
                { en: 'Two thousand rupees were debited today at 10 AM without my OTP.', hi: 'आज सुबह 10 बजे बिना मेरे OTP के 2,000 रुपये कट गए।', ok: true, why: 'Accurate passive voice + clear time.' },
                { en: 'Money gone 2000 today morning.', hi: 'पैसा गया 2000 आज सुबह।', ok: false, why: 'Use complete verb phrase "were debited".' }
              ]
            }
          ]
        },
        {
          title: { en: '🎓 College Admission / Visa Viva', hi: 'कॉलेज प्रवेश / साक्षात्कार' },
          context: 'Explaining your study goal',
          turns: [
            {
              speaker: 'Panelist',
              otherEn: 'Why did you choose this particular course?',
              otherHi: 'आपने यह विशेष पाठ्यक्रम क्यों चुना?',
              options: [
                { en: 'I chose it because it matches my career goals and strengthens my analytical skills.', hi: 'मैंने इसे चुना क्योंकि यह मेरे करियर लक्ष्य और विश्लेषणात्मक कौशल से मेल खाता है।', ok: true, why: 'Strong complex sentence with "because".' },
                { en: 'Because good course only.', hi: 'क्योंकि अच्छा कोर्स है।', ok: false, why: 'Incomplete fragment without subject+verb.' }
              ]
            }
          ]
        }
      ];
      const allDialogues = (data.dialogues || []).concat(EXTRA_DIALOGUES);

      const wrap = U.el('section', { class: 'card' });
      const selBar = U.el('div', { class: 'az-pill-bar', style: 'margin-bottom:12px;' });
      const chatMount = U.el('div', { id: 'studio-chat-mount' });

      function startScenario() {
        selBar.querySelectorAll('.az-pill').forEach((b, i) => b.classList.toggle('is-active', i === scIdx));
        const sc = allDialogues[scIdx];
        if (!sc) return;
        let turnIdx = 0;
        let okCount = 0;
        const history = [];

        function paintTurn() {
          chatMount.innerHTML = '';
          const waHeader = U.el('div', { class: 'wa-chat-header' }, [
            U.el('div', {}, [
              U.el('strong', { style: 'font-size:0.98rem;', text: '💬 ' + sc.title.en }),
              U.el('div', { style: 'font-size:0.75rem; opacity:0.88;', text: sc.context + ' · Turn ' + Math.min(turnIdx + 1, sc.turns.length) + '/' + sc.turns.length + ' · Online' })
            ]),
            U.el('span', { class: 'badge', style: 'background:rgba(255,255,255,0.2); color:#FFFFFF;', text: 'Score: ' + okCount })
          ]);
          chatMount.appendChild(waHeader);

          const waThread = U.el('div', { class: 'wa-chat-thread' });
          history.forEach((h) => {
            waThread.appendChild(U.el('div', { class: 'chat-bubble is-other wa-msg-in' }, [
              U.el('div', { style: 'font-size:0.72rem; font-weight:800; color:var(--primary);', text: h.speaker }),
              U.el('div', { text: h.otherEn }),
              U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: h.otherHi })
            ]));
            waThread.appendChild(U.el('div', { class: 'chat-bubble is-user wa-msg-out' }, [
              U.el('div', { style: 'font-size:0.72rem; font-weight:800; opacity:0.85;', text: 'You ✓✓' }),
              U.el('div', { text: h.userEn })
            ]));
          });

          if (turnIdx >= sc.turns.length) {
            chatMount.appendChild(waThread);
            chatMount.appendChild(U.semanticPanel('success',
              'Conversation Complete! (' + okCount + ' / ' + sc.turns.length + ' natural replies)',
              'संवाद अभ्यास पूर्ण!',
              'check',
              U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Replay Role-Play', onClick: startScenario })
            ));
            return;
          }

          const cur = sc.turns[turnIdx];
          waThread.appendChild(U.el('div', { class: 'chat-bubble is-other wa-msg-in' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;' }, [
              U.el('strong', { style: 'font-size:0.76rem; color:var(--primary);', text: cur.speaker }),
              U.createBilingualAudioCell(cur.otherEn, cur.otherHi)
            ]),
            U.el('div', { style: 'font-size:0.98rem; margin-top:4px;', text: cur.otherEn }),
            U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary); margin-top:3px;', text: cur.otherHi })
          ]));
          chatMount.appendChild(waThread);

          chatMount.appendChild(U.el('div', { style: 'font-weight:700; font-size:0.86rem; margin:10px 0 6px;', text: 'Reply by choosing a bubble or typing/speaking your own reply:' }));
          const freeReplyRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;' });
          const replyIn = U.el('input', { type: 'text', class: 'input-field', style: 'flex:1 1 200px;', placeholder: 'Or type custom English reply...' });
          const hintChip = U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-amber',
            text: '💡 Show Hint',
            onClick: () => {
              const best = cur.options.find((o) => o.ok) || cur.options[0];
              if (best) replyIn.value = best.en.split(' ').slice(0, 5).join(' ') + '...';
            }
          });
          const replySend = U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            text: 'Send Reply ➤',
            onClick: () => {
              const txt = replyIn.value.trim();
              if (!txt) return;
              history.push({ speaker: cur.speaker, otherEn: cur.otherEn, otherHi: cur.otherHi, userEn: txt });
              okCount += 1;
              turnIdx += 1;
              paintTurn();
            }
          });
          freeReplyRow.appendChild(replyIn);
          freeReplyRow.appendChild(hintChip);
          freeReplyRow.appendChild(replySend);
          chatMount.appendChild(freeReplyRow);
          const optBox = U.el('div', { class: 'option-list' });
          const fb = U.el('div', { style: 'margin-top:8px;' });
          let locked = false;

          cur.options.forEach((opt) => {
            const btn = U.el('button', { type: 'button', class: 'option-btn' }, [
              U.el('span', { style: 'display:block;', text: opt.en }),
              U.el('span', { lang: 'hi', style: 'display:block; font-size:0.82rem; color:var(--text-secondary);', text: opt.hi })
            ]);
            btn.addEventListener('click', () => {
              if (locked) return;
              locked = true;
              if (opt.ok) okCount += 1;
              btn.classList.add(opt.ok ? 'is-correct' : 'is-wrong');
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(
                opt.ok ? 'success' : 'mistake',
                opt.ok ? 'Natural Reply!' : 'Better Alternative Available',
                opt.ok ? 'उत्तम संवाद उत्तर!' : 'बेहतर विकल्प देखें',
                opt.ok ? 'check' : 'warning',
                U.el('div', {}, [
                  U.el('p', { style: 'margin:0;', text: opt.why }),
                  U.el('button', {
                    type: 'button',
                    class: 'btn btn-sm btn-primary',
                    style: 'margin-top:8px;',
                    text: turnIdx + 1 < sc.turns.length ? 'Continue Dialogue →' : 'Finish Conversation ✓',
                    onClick: () => {
                      const best = cur.options.find((o) => o.ok) || opt;
                      history.push({ speaker: cur.speaker, otherEn: cur.otherEn, otherHi: cur.otherHi, userEn: opt.ok ? opt.en : best.en });
                      turnIdx += 1;
                      paintTurn();
                    }
                  })
                ])
              ));
            });
            optBox.appendChild(btn);
          });
          chatMount.appendChild(optBox);
          chatMount.appendChild(fb);
        }
        paintTurn();
      }

      allDialogues.forEach((d, i) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (i === scIdx ? ' is-active' : ''),
          text: d.title.en
        });
        b.addEventListener('click', () => { scIdx = i; startScenario(); });
        selBar.appendChild(b);
      });

      wrap.appendChild(selBar);
      wrap.appendChild(chatMount);
      stageArea.appendChild(wrap);
      startScenario();
    }

    /* ----------------------------------------------------------------------
       TAB 3: Guided Letter, Application, Email & Essay Studio
       ---------------------------------------------------------------------- */
    function renderWriting() {
      stageArea.innerHTML = '';
      let tIdx = 0;

      const wrap = U.el('section', { class: 'card' });
      const selBar = U.el('div', { class: 'az-pill-bar', style: 'margin-bottom:12px;' });
      const studioGrid = U.el('div', { class: 'grid-2' });

      function paintTemplate() {
        selBar.querySelectorAll('.az-pill').forEach((b, i) => b.classList.toggle('is-active', i === tIdx));
        const tmpl = data.writingTemplates[tIdx];
        if (!tmpl) return;
        studioGrid.innerHTML = '';

        const values = {};
        tmpl.fields.forEach((f) => { values[f.key] = f.def; });

        const formCol = U.el('div', { class: 'subtopic-card', style: 'margin-bottom:0;' });
        formCol.appendChild(U.bilingualHeading('h3', tmpl.title));

        const prevCol = U.el('div', { class: 'subtopic-card', style: 'margin-bottom:0;' });
        const statsRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;' });
        const countBadge = U.el('span', { class: 'badge badge-primary', text: 'Words: 0' });
        const btnBar = U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap;' });
        const preBox = U.el('div', { class: 'writing-preview-box', id: 'writing-preview-box' });
        const toneBox = U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:8px;' });

        function updatePreview() {
          const text = tmpl.build(values);
          preBox.textContent = text;
          const wordsList = text.trim().split(/\s+/).filter(Boolean);
          const words = wordsList.length;
          const sents = (text.match(/[.!?]+/g) || []).length;
          const avgLen = words ? (wordsList.reduce((a, w) => a + w.length, 0) / words) : 4;
          const cefr = avgLen >= 5.3 ? 'B2/C1' : (avgLen >= 4.5 ? 'B1' : 'A2');
          const informalHits = text.match(/\b(gonna|wanna|stuff|ok|guys|hi)\b/gi);
          const politeScore = Math.max(45, 98 - (informalHits ? informalHits.length * 14 : 0));
          countBadge.textContent = 'Words: ' + words + ' · ' + sents + ' Sents · Grade: ' + cefr;
          toneBox.textContent = informalHits && informalHits.length
            ? ('Formal Politeness: ' + politeScore + '% — Avoid casual words (' + informalHits.join(', ') + ').')
            : ('Formal Politeness: ' + politeScore + '% ✓ — Polite, structured formal English.');
        }

        tmpl.fields.forEach((f) => {
          const fg = U.el('div', { style: 'margin-bottom:10px;' });
          fg.appendChild(U.el('label', { style: 'display:block; font-size:0.78rem; font-weight:700; margin-bottom:3px;', text: f.label }));
          const inp = U.el('input', { type: 'text', class: 'input-field', value: f.def });
          inp.addEventListener('input', () => {
            values[f.key] = inp.value || f.def;
            updatePreview();
          });
          fg.appendChild(inp);
          formCol.appendChild(fg);
        });

        btnBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-primary',
          text: '📋 Copy Text',
          onClick: () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(preBox.textContent).then(() => U.toast('Copied draft to clipboard!', 'success')).catch(() => U.toast('Select text inside box to copy.', 'info'));
            }
          }
        }));
        btnBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          text: '🔊 Listen Draft',
          onClick: () => U.speakEnglish(preBox.textContent, { rate: 0.92 })
        }));
        btnBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          text: '📤 Share Draft',
          onClick: () => U.shareContent && U.shareContent(tmpl.title.en, preBox.textContent)
        }));
        btnBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-amber',
          text: '🖨 Print Sheet',
          onClick: () => {
            if (U.openPrintableWorksheet) {
              U.openPrintableWorksheet(tmpl.title, [{
                promptEn: preBox.textContent,
                promptHi: tmpl.title.hi,
                answer: tmpl.title.en + ' (Formatted Reference)'
              }]);
            }
          }
        }));

        statsRow.appendChild(countBadge);
        statsRow.appendChild(btnBar);
        prevCol.appendChild(statsRow);
        prevCol.appendChild(preBox);
        prevCol.appendChild(toneBox);

        studioGrid.appendChild(formCol);
        studioGrid.appendChild(prevCol);
        updatePreview();
      }

      data.writingTemplates.forEach((wt, i) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (i === tIdx ? ' is-active' : ''),
          text: wt.title.en
        });
        b.addEventListener('click', () => { tIdx = i; paintTemplate(); });
        selBar.appendChild(b);
      });

      wrap.appendChild(selBar);
      wrap.appendChild(studioGrid);
      stageArea.appendChild(wrap);
      paintTemplate();
    }

    /* ----------------------------------------------------------------------
       TAB 4: Interactive 12-Tense + Active/Passive + Question Tag Converter
       ---------------------------------------------------------------------- */
    function renderTransformer() {
      stageArea.innerHTML = '';
      let subjIdx = 3; // He
      let verbIdx = 0; // write
      let mood = 'positive'; // 'positive' | 'negative' | 'question' | 'wh'
      let customObj = TRANSFORM_VERBS[0].obj;

      const wrap = U.el('section', { class: 'card' });
      wrap.appendChild(U.bilingualHeading('h2', {
        en: 'Live 12-Tense, Active ↔ Passive & Question Tag Transformer',
        hi: 'जीवंत 12-काल, वाच्य (Active ↔ Passive) और Question Tag परिवर्तक'
      }));

      const ctrlRow = U.el('div', { class: 'filter-bar', style: 'margin:12px 0;' });
      const subjSel = U.el('select', { id: 'tr-subj-sel', class: 'select-field' });
      SUBJECT_PROFILES.forEach((sp, i) => subjSel.appendChild(U.el('option', { value: String(i), text: sp.label })));
      subjSel.value = String(subjIdx);

      const verbSel = U.el('select', { id: 'tr-verb-sel', class: 'select-field' });
      TRANSFORM_VERBS.forEach((vb, i) => verbSel.appendChild(U.el('option', { value: String(i), text: vb.v1 + ' / ' + vb.v2 + ' / ' + vb.v3 + ' (' + vb.hi + ')' })));
      verbSel.value = String(verbIdx);

      const objInp = U.el('input', { type: 'text', id: 'tr-obj-input', class: 'input-field', value: customObj, placeholder: 'Object (e.g. a letter)' });

      const moodSel = U.el('select', { id: 'tr-mood-sel', class: 'select-field' });
      [['positive', 'Positive (+)'], ['negative', 'Negative (−)'], ['question', 'Yes/No Question (?)'], ['wh', 'WH Question (Why / When)']].forEach(([v, t]) => {
        moodSel.appendChild(U.el('option', { value: v, text: t }));
      });

      ctrlRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'tr-subj-sel', text: 'Subject / कर्ता' }), subjSel]));
      ctrlRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'tr-verb-sel', text: 'Action Verb / क्रिया' }), verbSel]));
      ctrlRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'tr-obj-input', text: 'Object / कर्म' }), objInp]));
      ctrlRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'tr-mood-sel', text: 'Sentence Mood / रूप' }), moodSel]));
      wrap.appendChild(ctrlRow);

      const outMount = U.el('div', { id: 'tr-output-mount' });
      wrap.appendChild(outMount);
      stageArea.appendChild(wrap);

      function buildSentence(auxBase, verbForm, S, obj) {
        const sLower = S.subj === 'I' ? 'I' : (S.subj === 'Riya' ? 'Riya' : S.subj.toLowerCase());
        if (mood === 'positive') return S.subj + ' ' + auxBase.pos + ' ' + obj + '.';
        if (mood === 'negative') return S.subj + ' ' + auxBase.neg + ' ' + obj + '.';
        if (mood === 'question') return auxBase.qHead + ' ' + sLower + ' ' + auxBase.qRest + ' ' + obj + '?';
        return 'Why ' + auxBase.qHead.toLowerCase() + ' ' + sLower + ' ' + auxBase.qRest + ' ' + obj + '?';
      }

      function paintAll() {
        outMount.innerHTML = '';
        const S = SUBJECT_PROFILES[subjIdx];
        const V = TRANSFORM_VERBS[verbIdx];
        const O = (objInp.value || V.obj || 'something').trim();

        const rows = [
          {
            tense: '1. Present Simple (सामान्य वर्तमान)',
            pos: S.is3sg ? V.v5 : V.v1,
            neg: S.doPres + ' not ' + V.v1,
            qHead: S.is3sg ? 'Does' : 'Do',
            qRest: V.v1,
            tag: mood === 'negative' ? (S.doPres + ' ' + S.tagPron + '?') : (S.is3sg ? "doesn't " + S.tagPron + '?' : "don't " + S.tagPron + '?')
          },
          {
            tense: '2. Present Continuous (अपूर्ण वर्तमान)',
            pos: S.bePres + ' ' + V.ving,
            neg: S.bePres + ' not ' + V.ving,
            qHead: S.bePres.charAt(0).toUpperCase() + S.bePres.slice(1),
            qRest: V.ving,
            tag: S.subj === 'I' ? (mood === 'negative' ? 'am I?' : "aren't I?") : (mood === 'negative' ? S.bePres + ' ' + S.tagPron + '?' : S.bePres + "n't " + S.tagPron + '?')
          },
          {
            tense: '3. Present Perfect (पूर्ण वर्तमान)',
            pos: S.havePres + ' ' + V.v3,
            neg: S.havePres + ' not ' + V.v3,
            qHead: S.havePres.charAt(0).toUpperCase() + S.havePres.slice(1),
            qRest: V.v3,
            tag: mood === 'negative' ? (S.havePres + ' ' + S.tagPron + '?') : (S.havePres + "n't " + S.tagPron + '?')
          },
          {
            tense: '4. Present Perfect Continuous (पूर्ण निरंतर वर्तमान)',
            pos: S.havePres + ' been ' + V.ving,
            neg: S.havePres + ' not been ' + V.ving,
            qHead: S.havePres.charAt(0).toUpperCase() + S.havePres.slice(1),
            qRest: 'been ' + V.ving,
            tag: mood === 'negative' ? (S.havePres + ' ' + S.tagPron + '?') : (S.havePres + "n't " + S.tagPron + '?')
          },
          {
            tense: '5. Past Simple (सामान्य भूतकाल)',
            pos: V.v2,
            neg: 'did not ' + V.v1,
            qHead: 'Did',
            qRest: V.v1,
            tag: mood === 'negative' ? ('did ' + S.tagPron + '?') : ("didn't " + S.tagPron + '?')
          },
          {
            tense: '6. Past Continuous (अपूर्ण भूतकाल)',
            pos: S.bePast + ' ' + V.ving,
            neg: S.bePast + ' not ' + V.ving,
            qHead: S.bePast.charAt(0).toUpperCase() + S.bePast.slice(1),
            qRest: V.ving,
            tag: mood === 'negative' ? (S.bePast + ' ' + S.tagPron + '?') : (S.bePast + "n't " + S.tagPron + '?')
          },
          {
            tense: '7. Past Perfect (पूर्ण भूतकाल)',
            pos: 'had ' + V.v3,
            neg: 'had not ' + V.v3,
            qHead: 'Had',
            qRest: V.v3,
            tag: mood === 'negative' ? ('had ' + S.tagPron + '?') : ("hadn't " + S.tagPron + '?')
          },
          {
            tense: '8. Past Perfect Continuous (पूर्ण निरंतर भूतकाल)',
            pos: 'had been ' + V.ving,
            neg: 'had not been ' + V.ving,
            qHead: 'Had',
            qRest: 'been ' + V.ving,
            tag: mood === 'negative' ? ('had ' + S.tagPron + '?') : ("hadn't " + S.tagPron + '?')
          },
          {
            tense: '9. Future Simple (सामान्य भविष्य)',
            pos: 'will ' + V.v1,
            neg: 'will not ' + V.v1,
            qHead: 'Will',
            qRest: V.v1,
            tag: mood === 'negative' ? ('will ' + S.tagPron + '?') : ("won't " + S.tagPron + '?')
          },
          {
            tense: '10. Future Continuous (अपूर्ण भविष्य)',
            pos: 'will be ' + V.ving,
            neg: 'will not be ' + V.ving,
            qHead: 'Will',
            qRest: 'be ' + V.ving,
            tag: mood === 'negative' ? ('will ' + S.tagPron + '?') : ("won't " + S.tagPron + '?')
          },
          {
            tense: '11. Future Perfect (पूर्ण भविष्य)',
            pos: 'will have ' + V.v3,
            neg: 'will not have ' + V.v3,
            qHead: 'Will',
            qRest: 'have ' + V.v3,
            tag: mood === 'negative' ? ('will ' + S.tagPron + '?') : ("won't " + S.tagPron + '?')
          },
          {
            tense: '12. Future Perfect Continuous (पूर्ण निरंतर भविष्य)',
            pos: 'will have been ' + V.ving,
            neg: 'will not have been ' + V.ving,
            qHead: 'Will',
            qRest: 'have been ' + V.ving,
            tag: mood === 'negative' ? ('will ' + S.tagPron + '?') : ("won't " + S.tagPron + '?')
          }
        ];

        const grid = U.el('div', { class: 'grid-2', id: 'tr-12-grid' });
        rows.forEach((r) => {
          const sent = buildSentence(r, V, S, O);
          const card = U.el('div', { class: 'subtopic-card', style: 'margin-bottom:0;' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:6px;' }, [
              U.el('span', { class: 'badge badge-primary', text: r.tense }),
              U.createSpeakButton(sent, 'Listen')
            ]),
            U.el('div', { style: 'font-size:1rem; font-weight:700;', text: sent }),
            (mood === 'positive' || mood === 'negative')
              ? U.el('div', { style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:4px;', text: 'Question Tag: ' + sent.replace(/\.$/, '') + ', ' + r.tag })
              : null
          ]);
          grid.appendChild(card);
        });
        outMount.appendChild(grid);

        // Active -> Passive Voice Comparison Panel
        const objCap = O.charAt(0).toUpperCase() + O.slice(1);
        const passBox = U.el('div', { class: 'card', id: 'tr-passive-box', style: 'margin-top:16px;' });
        passBox.appendChild(U.bilingualHeading('h3', { en: 'Active → Passive Voice Conversions', hi: 'कर्तृवाच्य → कर्मवाच्य (Passive Voice) रूप' }));
        const passRows = [
          ['Present Simple Passive', objCap + ' is/are ' + V.v3 + ' by ' + S.objPron + '.'],
          ['Present Continuous Passive', objCap + ' is/are being ' + V.v3 + ' by ' + S.objPron + '.'],
          ['Present Perfect Passive', objCap + ' has/have been ' + V.v3 + ' by ' + S.objPron + '.'],
          ['Past Simple Passive', objCap + ' was/were ' + V.v3 + ' by ' + S.objPron + '.'],
          ['Past Perfect Passive', objCap + ' had been ' + V.v3 + ' by ' + S.objPron + '.'],
          ['Future Simple Passive', objCap + ' will be ' + V.v3 + ' by ' + S.objPron + '.']
        ];
        passRows.forEach(([lbl, pSent]) => {
          passBox.appendChild(U.el('div', { class: 'subtopic-card', style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
            U.el('div', {}, [
              U.el('div', { class: 'badge', text: lbl }),
              U.el('div', { style: 'font-weight:700; margin-top:4px;', text: pSent })
            ]),
            U.createSpeakButton(pSent, 'Listen')
          ]));
        });
        outMount.appendChild(passBox);
      }

      subjSel.addEventListener('change', () => { subjIdx = parseInt(subjSel.value, 10) || 0; paintAll(); });
      verbSel.addEventListener('change', () => { verbIdx = parseInt(verbSel.value, 10) || 0; objInp.value = TRANSFORM_VERBS[verbIdx].obj; paintAll(); });
      objInp.addEventListener('input', U.debounce(paintAll, 120));
      moodSel.addEventListener('change', () => { mood = moodSel.value; paintAll(); });
      paintAll();
    }

    /* ----------------------------------------------------------------------
       TAB 5: 150+ Confusing Words, Homophones & Minimal Sound Pairs + Quiz
       ---------------------------------------------------------------------- */
    function renderConfusing() {
      stageArea.innerHTML = '';
      let catFilter = 'ALL';
      let query = '';
      let page = 1;
      const PAGE_SIZE = 18;

      const wrap = U.el('section', { class: 'card' });
      wrap.appendChild(U.bilingualHeading('h2', {
        en: 'Confusing Words, Homophones & Minimal Pronunciation Pairs (' + data.confusingPairs.length + ')',
        hi: 'भ्रमित करने वाले शब्द, समध्वनिक शब्द और उच्चारण अंतर (' + data.confusingPairs.length + ' जोड़े)'
      }));

      // Quick Spot-the-Right-Word Quiz Arena
      const quizBox = U.el('div', { class: 'panel panel-tip', id: 'confusing-quiz-box', style: 'margin:12px 0;' });
      let qScore = 0;
      let qTotal = 0;
      function loadQuizRound() {
        quizBox.innerHTML = '';
        const pair = data.confusingPairs[Math.floor(Math.random() * data.confusingPairs.length)];
        const askB = Math.random() < 0.5;
        const targetWord = askB ? pair.wordB : pair.wordA;
        const targetHint = askB ? pair.hintB : pair.hintA;
        quizBox.appendChild(U.el('div', { class: 'badge badge-primary', style: 'margin-bottom:6px;', text: 'Confusing Word Quick Quiz · Score: ' + qScore + ' / ' + qTotal }));
        quizBox.appendChild(U.bilingualPair({
          en: 'Pick the word meaning: "' + targetHint + '"',
          hi: 'सही शब्द चुनें (' + pair.hiNote + ')'
        }, { noExpand: true }));
        const row = U.el('div', { style: 'display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;' });
        const fb = U.el('div', { style: 'margin-top:8px; font-size:0.86rem; font-weight:700;' });
        let locked = false;
        [pair.wordA, pair.wordB].forEach((wOpt) => {
          const b = U.el('button', { type: 'button', class: 'option-btn', style: 'width:auto; min-width:140px;', text: wOpt });
          b.addEventListener('click', () => {
            if (locked) return;
            locked = true;
            qTotal += 1;
            const ok = wOpt === targetWord;
            if (ok) qScore += 1;
            b.classList.add(ok ? 'is-correct' : 'is-wrong');
            fb.textContent = (ok ? '✓ Correct! ' : '✗ Correct word: ' + targetWord + '. ') + (askB ? pair.exB : pair.exA);
          });
          row.appendChild(b);
        });
        row.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Next Pair →', onClick: loadQuizRound }));
        quizBox.appendChild(row);
        quizBox.appendChild(fb);
      }
      loadQuizRound();
      wrap.appendChild(quizBox);

      const fBar = U.el('div', { class: 'filter-bar', style: 'margin-bottom:12px;' });
      const searchIn = U.el('input', { type: 'search', id: 'confusing-search', class: 'input-field', placeholder: 'Search pair (e.g., accept, lose, ship)...' });
      const catBar = U.el('div', { class: 'az-pill-bar' });
      const listMount = U.el('div', { id: 'confusing-list-mount' });

      function paintPairs() {
        catBar.querySelectorAll('.az-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.cpCat === catFilter));
        const q = query.trim().toLowerCase();
        const filtered = data.confusingPairs.filter((cp) => {
          if (catFilter !== 'ALL' && cp.category !== catFilter) return false;
          if (!q) return true;
          return (cp.wordA + ' ' + cp.wordB + ' ' + cp.hintA + ' ' + cp.hintB + ' ' + cp.hiNote).toLowerCase().includes(q);
        });

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (page > totalPages) page = totalPages;
        const start = (page - 1) * PAGE_SIZE;
        const rows = filtered.slice(start, start + PAGE_SIZE);

        listMount.innerHTML = '';
        const grid = U.el('div', { class: 'grid-2' });
        rows.forEach((cp) => {
          const card = U.el('article', { class: 'subtopic-card', style: 'margin-bottom:0;' });
          card.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;' }, [
            U.el('span', { class: 'badge badge-primary', text: cp.category }),
            U.createSpeakButton(cp.wordA.replace(/\s*\([^)]*\)/g, '') + '. ' + cp.wordB.replace(/\s*\([^)]*\)/g, ''), 'Listen Pair')
          ]));
          card.appendChild(U.el('div', { style: 'font-size:1rem; font-weight:800; color:var(--primary);', text: cp.wordA + '  vs  ' + cp.wordB }));
          card.appendChild(U.el('div', { style: 'font-size:0.84rem; margin-top:4px;' }, [
            U.el('strong', { text: cp.wordA + ': ' }), cp.hintA + ' — "' + cp.exA + '"'
          ]));
          card.appendChild(U.el('div', { style: 'font-size:0.84rem; margin-top:2px;' }, [
            U.el('strong', { text: cp.wordB + ': ' }), cp.hintB + ' — "' + cp.exB + '"'
          ]));
          card.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:4px;', text: 'युक्ति: ' + cp.hiNote }));
          grid.appendChild(card);
        });
        listMount.appendChild(grid);

        if (totalPages > 1) {
          const pag = U.el('div', { style: 'display:flex; gap:8px; justify-content:center; align-items:center; margin-top:14px; flex-wrap:wrap;' }, [
            U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: page <= 1, text: '← Prev', onClick: () => { page -= 1; paintPairs(); } }),
            U.el('span', { class: 'badge', text: 'Page ' + page + ' / ' + totalPages }),
            U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', disabled: page >= totalPages, text: 'Next →', onClick: () => { page += 1; paintPairs(); } })
          ]);
          listMount.appendChild(pag);
        }
      }

      [['ALL', 'All Pairs'], ['Homophone', 'Homophones'], ['Grammar', 'Grammar Pairs'], ['Minimal Pair', 'Pronunciation Contrast']].forEach(([val, lbl]) => {
        const b = U.el('button', { type: 'button', class: 'az-pill' + (val === catFilter ? ' is-active' : ''), 'data-cp-cat': val, text: lbl });
        b.addEventListener('click', () => { catFilter = val; page = 1; paintPairs(); });
        catBar.appendChild(b);
      });
      searchIn.addEventListener('input', U.debounce(() => { query = searchIn.value; page = 1; paintPairs(); }, 120));

      fBar.appendChild(catBar);
      fBar.appendChild(searchIn);
      wrap.appendChild(fBar);
      wrap.appendChild(listMount);
      stageArea.appendChild(wrap);
      paintPairs();
    }

    /* ----------------------------------------------------------------------
       TAB 6: My Custom Vocab Notebook + Flashcards + Mobile Progress Backup
       ---------------------------------------------------------------------- */
    function renderMyVocab() {
      stageArea.innerHTML = '';
      const P = global.GrammarProgress;

      const wrap = U.el('section', { class: 'card' });
      wrap.appendChild(U.bilingualHeading('h2', {
        en: 'My Custom Vocabulary Notebook & Offline Backup',
        hi: 'मेरा निजी शब्द-कोश और प्रगति बैकअप'
      }));

      // Add Custom Word Form
      const form = U.el('form', { class: 'subtopic-card', id: 'custom-vocab-form', style: 'margin-top:12px;' });
      form.appendChild(U.el('h3', { text: 'Add Your Own English + Hindi Word / नया शब्द जोड़ें' }));
      const row = U.el('div', { class: 'filter-bar', style: 'margin-top:8px;' });
      const wIn = U.el('input', { type: 'text', id: 'cv-word-in', class: 'input-field', placeholder: 'English word (e.g., Diligent)', required: true });
      const hiIn = U.el('input', { type: 'text', id: 'cv-hi-in', class: 'input-field', placeholder: 'Hindi meaning (मेहनती)', required: true });
      const exIn = U.el('input', { type: 'text', id: 'cv-ex-in', class: 'input-field', placeholder: 'Example sentence (optional)' });
      const addBtn = U.el('button', { type: 'submit', id: 'cv-add-btn', class: 'btn btn-sm btn-primary', text: '+ Save Word' });
      row.appendChild(wIn);
      row.appendChild(hiIn);
      row.appendChild(exIn);
      row.appendChild(addBtn);
      form.appendChild(row);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!wIn.value.trim()) return;
        P.addCustomVocab({ word: wIn.value, meaningHi: hiIn.value, exampleEn: exIn.value });
        wIn.value = ''; hiIn.value = ''; exIn.value = '';
        U.toast('Word added to your Custom Vocab Notebook!', 'success');
        paintCustomList();
      });
      wrap.appendChild(form);

      // Quick JSON Backup Bar (Essential for Android content:// GrammarSimulator-Mobile.html)
      const bkBar = U.el('div', { class: 'panel panel-tip', style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;' }, [
        U.bilingualPair({
          en: 'Phone / Offline Backup: Export your study progress & custom words to a small .json file anytime.',
          hi: 'मोबाइल बैकअप: अपने फ़ोन पर अभ्यास और निजी शब्दों की प्रगति सुरक्षित रखने के लिए .json फ़ाइल सहेजें।'
        }, { noExpand: true }),
        U.el('div', { style: 'display:flex; gap:8px; flex-wrap:wrap;' }, [
          U.el('button', {
            type: 'button',
            id: 'cv-export-json-btn',
            class: 'btn btn-sm btn-amber',
            text: '⬇ Save Progress Backup (.json)',
            onClick: () => {
              const payload = global.GrammarStorage.exportJson();
              U.downloadFile('grammarsimulator-backup-' + new Date().toISOString().slice(0, 10) + '.json', payload, 'application/json');
              U.toast('Downloaded progress backup (.json)!', 'success');
            }
          }),
          U.el('label', { class: 'btn btn-sm btn-outline', style: 'cursor:pointer;' }, [
            U.el('span', { text: '⬆ Load Backup (.json)' }),
            U.el('input', {
              type: 'file',
              accept: '.json,application/json',
              style: 'display:none;',
              onChange: (ev) => {
                const file = ev.target.files && ev.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  const res = global.GrammarStorage.importJson(String(reader.result || ''));
                  if (res.ok) {
                    U.toast('Backup restored successfully!', 'success');
                    P.refreshHeaderBadge();
                    paintCustomList();
                  } else {
                    U.toast(res.error || 'Invalid backup file.', 'warn');
                  }
                };
                reader.readAsText(file);
              }
            })
          ])
        ])
      ]);
      wrap.appendChild(bkBar);

      const listMount = U.el('div', { id: 'custom-vocab-list' });
      wrap.appendChild(listMount);
      stageArea.appendChild(wrap);

      function paintCustomList() {
        listMount.innerHTML = '';
        const items = P.getProgress().customVocab || [];
        listMount.appendChild(U.bilingualHeading('h3', { en: 'Saved Personal Words (' + items.length + ')', hi: 'सहेजे गए निजी शब्द' }));
        if (!items.length) {
          listMount.appendChild(U.bilingualPair({
            en: 'No custom words added yet. Use the form above or click "+ Save to My Vocab" while reading stories!',
            hi: 'अभी कोई निजी शब्द नहीं जोड़ा गया है। ऊपर फ़ॉर्म भरें या कहानी पढ़ते समय शब्द सहेजें।'
          }));
          return;
        }
        const grid = U.el('div', { class: 'grid-2' });
        items.forEach((it) => {
          const c = U.el('div', { class: 'subtopic-card', style: 'margin-bottom:0;' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;' }, [
              U.el('strong', { style: 'font-size:1.05rem; color:var(--primary);', text: it.word }),
              U.el('div', { style: 'display:flex; gap:6px;' }, [
                U.createBilingualAudioCell(it.word, it.meaningHi),
                U.el('button', {
                  type: 'button',
                  class: 'btn btn-xs btn-outline',
                  text: '✕',
                  onClick: () => { P.removeCustomVocab(it.id); paintCustomList(); }
                })
              ])
            ]),
            U.el('div', { lang: 'hi', style: 'margin-top:4px; font-weight:700;', text: it.meaningHi }),
            it.exampleEn ? U.el('div', { style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:3px;', text: it.exampleEn }) : null
          ]);
          grid.appendChild(c);
        });
        listMount.appendChild(grid);
      }
      paintCustomList();
    }

    /* ----------------------------------------------------------------------
       TAB 1B: Cloze Paragraph Test (रिक्त स्थान गद्यांश परीक्षा)
       ---------------------------------------------------------------------- */
    function renderCloze() {
      stageArea.innerHTML = '';
      const rc = (global.GrammarData && global.GrammarData.rootsAndCollocations) || {};
      const passages = rc.clozePassages || [];
      const card = U.el('section', { class: 'card', id: 'studio-cloze-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'Cloze Paragraph Test (Articles · Prepositions · Tenses)',
        hi: 'अनुच्छेद रिक्त-स्थान परीक्षा (School, Board व SSC/Banking अभ्यास)'
      }));
      if (!passages.length) {
        card.appendChild(U.bilingualPair({ en: 'Cloze passages are loading.', hi: 'गद्यांश उपलब्ध नहीं हैं।' }));
        stageArea.appendChild(card);
        return;
      }

      let activeId = passages[0].id;
      const selBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0 14px;' });
      const bodyMount = U.el('div', { id: 'cloze-body-mount' });

      function drawPassage() {
        bodyMount.innerHTML = '';
        const item = passages.find((x) => x.id === activeId) || passages[0];
        bodyMount.appendChild(U.el('div', { style: 'display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
          U.bilingualHeading('h3', { en: item.titleEn, hi: item.titleHi }),
          U.el('span', { class: 'badge badge-primary', text: item.level })
        ]));

        const para = U.el('div', { class: 'subtopic-card', style: 'font-size:1.03rem; line-height:2.05; padding:16px;' });
        const selects = [];
        let bIdx = 0;
        item.segments.forEach((seg) => {
          if (seg === null && item.blanks[bIdx]) {
            const b = item.blanks[bIdx];
            const idxCopy = bIdx;
            const sel = U.el('select', {
              class: 'select-field cloze-blank-select',
              'data-cloze-idx': String(idxCopy),
              'aria-label': 'Blank ' + (idxCopy + 1),
              style: 'display:inline-block; width:auto; min-width:115px; padding:2px 8px; margin:0 4px; font-weight:700;'
            });
            sel.appendChild(U.el('option', { value: '', text: '(' + (idxCopy + 1) + ') Choose...' }));
            b.options.forEach((o) => sel.appendChild(U.el('option', { value: o, text: o })));
            selects.push({ sel, blank: b, num: idxCopy + 1 });
            para.appendChild(sel);
            bIdx += 1;
          } else if (seg !== null) {
            para.appendChild(document.createTextNode(seg));
          }
        });
        bodyMount.appendChild(para);

        const fbBox = U.el('div', { id: 'cloze-feedback-box', style: 'margin-top:12px;' });
        const actRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;' }, [
          U.el('button', {
            type: 'button',
            id: 'cloze-check-btn',
            class: 'btn btn-sm btn-primary',
            text: '✓ Check Cloze Answers / उत्तर जाँचें',
            onClick: () => {
              let ok = 0;
              fbBox.innerHTML = '';
              const list = U.el('div', { class: 'grid-2', style: 'margin-top:10px;' });
              selects.forEach((sObj) => {
                const chosen = sObj.sel.value;
                const isRight = chosen === sObj.blank.answer;
                if (isRight) ok += 1;
                sObj.sel.style.borderColor = isRight ? 'var(--success-border)' : 'var(--error-border)';
                const tip = U.el('div', {
                  class: 'subtopic-card',
                  style: 'margin:0; border-left:4px solid ' + (isRight ? 'var(--success-border)' : 'var(--error-border)') + ';'
                }, [
                  U.el('div', {
                    class: 'badge ' + (isRight ? 'badge-success' : 'badge-warn'),
                    text: 'Blank ' + sObj.num + ': ' + (isRight ? '✓ Correct (' + sObj.blank.answer + ')' : '✗ Answer: ' + sObj.blank.answer)
                  }),
                  U.bilingualPair({ en: sObj.blank.expEn, hi: sObj.blank.expHi }, { noExpand: true })
                ]);
                list.appendChild(tip);
              });
              const pct = Math.round((ok / selects.length) * 100);
              fbBox.appendChild(U.semanticPanel(
                pct >= 70 ? 'success' : 'warning',
                'Cloze Score: ' + ok + ' / ' + selects.length + ' (' + pct + '%)',
                'अंक: ' + ok + ' / ' + selects.length + ' (' + pct + '%)',
                pct >= 70 ? 'check' : 'alert',
                [list]
              ));
              if (global.GrammarProgress) global.GrammarProgress.recordHighScore('studio-cloze', pct, ok);
            }
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: '🔊 Listen Completed Passage',
            onClick: () => {
              let full = '';
              let i2 = 0;
              item.segments.forEach((seg) => {
                if (seg === null && item.blanks[i2]) full += item.blanks[i2++].answer;
                else if (seg !== null) full += seg;
              });
              U.speakEnglish(full);
            }
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: '↺ Reset',
            onClick: drawPassage
          })
        ]);
        bodyMount.appendChild(actRow);
        bodyMount.appendChild(fbBox);
      }

      passages.forEach((ps) => {
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (ps.id === activeId ? ' is-active' : ''),
          text: ps.titleEn,
          onClick: () => {
            activeId = ps.id;
            selBar.querySelectorAll('.az-pill').forEach((x) => x.classList.toggle('is-active', x.textContent === ps.titleEn));
            drawPassage();
          }
        });
        selBar.appendChild(b);
      });

      card.appendChild(selBar);
      card.appendChild(bodyMount);
      stageArea.appendChild(card);
      drawPassage();
    }

    /* ----------------------------------------------------------------------
       TAB 3: Offline Essay / Paragraph Grammar & Style Checker
       ---------------------------------------------------------------------- */
    function renderChecker() {
      stageArea.innerHTML = '';
      const card = U.el('section', { class: 'card', id: 'studio-checker-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'Offline Essay / Paragraph Grammar & Readability Checker',
        hi: 'ऑफ़लाइन पैराग्राफ़ व्याकरण, अशुद्धि और पठनीयता जाँचक'
      }));
      card.appendChild(U.bilingualPair({
        en: 'Paste any English paragraph, letter, or answer below. Checks a/an articles, Indian-English traps, Subject-Verb agreement, punctuation, Passive Voice %, and readability score 100% offline.',
        hi: 'अपना अंग्रेज़ी अनुच्छेद या पत्र नीचे लिखें—ऐप आर्टिकल, सामान्य भारतीय-अंग्रेज़ी त्रुटियाँ, कर्ता-क्रिया, विराम चिह्न, Passive Voice % और पठनीयता स्तर तुरंत जाँचेगा।'
      }, { noExpand: true }));

      const ta = U.el('textarea', {
        id: 'checker-textarea',
        class: 'textarea-field',
        rows: '6',
        style: 'margin-top:10px;',
        value: 'Yesterday, i met my cousin brother near a honest shopkeeper. We discussed about a university project, and he said he return back home quickly. One of the boy were happy.'
      });
      ta.value = 'Yesterday, i met my cousin brother near a honest shopkeeper. We discussed about a university project, and he said he don\'t return back home. One of the boy were happy';

      const outBox = U.el('div', { id: 'checker-results-box', style: 'margin-top:14px;' });

      function runCheck() {
        const text = String(ta.value || '').trim();
        outBox.innerHTML = '';
        if (!text) {
          outBox.appendChild(U.semanticPanel('warning', 'Empty Input', 'कृपया कुछ अंग्रेज़ी वाक्य लिखें', 'info', U.el('p', { text: 'Enter at least one sentence to analyse.' })));
          return;
        }

        const issues = [];
        const RULES = [
          { rx: /\b(a)\s+(apple|orange|egg|hour|honest|umbrella|elephant|idea|indian|officer|mba|mla)\b/gi, en: 'Use "an" before vowel sound: "$1 $2" → "an $2".', hi: 'स्वर ध्वनि से पहले "a" नहीं बल्कि "an" लगाएँ।' },
          { rx: /\b(an)\s+(university|european|useful|union|unit|one-eyed|unique|boy|girl|book|car|dog|house)\b/gi, en: 'Use "a" before consonant/you sound: "$1 $2" → "a $2".', hi: '"य" या व्यंजन ध्वनि से पहले "an" की जगह "a" लगाएँ।' },
          { rx: /\bcousin\s+(brother|sister)\b/gi, en: 'Use only "cousin" — never "cousin brother/sister".', hi: 'अंग्रेज़ी में केवल "cousin" बोलते हैं, "brother/sister" अतिरिक्त है।' },
          { rx: /\breturn\s+back\b/gi, en: 'Redundant: use "return" or "come back" (never "return back").', hi: '"return" में ही वापस आना शामिल है, "back" हटाएँ।' },
          { rx: /\bdiscuss(?:es|ed|ing)?\s+about\b/gi, en: 'Error: "discuss" takes no preposition — write "discuss the topic" (not "discuss about").', hi: '"discuss" के साथ "about" नहीं लगता।' },
          { rx: /\bmore\s+(better|faster|taller|easier|harder)\b/gi, en: 'Double comparative error: remove "more" before "$1".', hi: 'दो बार तुलनात्मक रूप ("more better ❌") गलत है।' },
          { rx: /\b(he|she|it)\s+don['’]t\b/gi, en: 'Subject-Verb Agreement: "$1 don\'t" → "$1 doesn\'t".', hi: 'He/She/It के साथ "don\'t" नहीं बल्कि "doesn\'t" आता है।' },
          { rx: /\b(they|we|you)\s+was\b/gi, en: 'Subject-Verb Agreement: "$1 was" → "$1 were".', hi: 'They/We/You के साथ "was" नहीं, "were" प्रयोग होता है।' },
          { rx: /\bone\s+of\s+the\s+[a-z]+\b/gi, checkFn: (m) => !m.endsWith('s'), en: 'After "One of the ...", the noun must be plural (e.g., "one of the boys").', hi: '"One of the ..." के बाद संज्ञा बहुवचन (boys/books) आती है।' },
          { rx: /(?:^|\s)i(?:\s|$)/g, en: 'Pronoun "I" must always be capitalised ("i" → "I").', hi: 'अंग्रेज़ी में "I" (मैं) हमेशा बड़े अक्षर में लिखा जाता है।' },
          { rx: /\b([a-z]+)\s+\1\b/gi, en: 'Repeated word detected: "$1 $1". Remove duplicate.', hi: 'एक ही शब्द लगातार दो बार लिखा है।' }
        ];

        RULES.forEach((r) => {
          let m;
          const rx = new RegExp(r.rx.source, r.rx.flags);
          while ((m = rx.exec(text)) !== null) {
            if (r.checkFn && !r.checkFn(m[0])) continue;
            let msgEn = r.en;
            m.forEach((grp, idx) => { if (idx > 0 && grp) msgEn = msgEn.split('$' + idx).join(grp); });
            issues.push({ match: m[0].trim(), en: msgEn, hi: r.hi });
          }
        });

        if (!/[.!?]["’”']?$/.test(text)) {
          issues.push({ match: 'End mark', en: 'Missing ending punctuation (., ?, or !) at the end of your text.', hi: 'अंत में पूर्ण विराम (.), प्रश्नचिह्न (?) या (!) लगाएँ।' });
        }

        const words = text.split(/\s+/).filter(Boolean);
        const sents = text.split(/[.!?]+/).map((x) => x.trim()).filter(Boolean);
        const passiveMatches = text.match(/\b(is|am|are|was|were|been|be)\s+[a-z]+(ed|en|written|spoken|built|done|made|taken|given)\b/gi) || [];
        const passivePct = sents.length ? Math.min(100, Math.round((passiveMatches.length / sents.length) * 100)) : 0;
        const avgWordsPerSent = sents.length ? (words.length / sents.length) : words.length;
        const readability = avgWordsPerSent <= 11 ? 'Easy (Class 4–7)' : (avgWordsPerSent <= 18 ? 'Balanced Standard (Class 8–12)' : 'Dense / Academic');

        const kpi = U.el('div', { class: 'cur-mastery-strip', style: 'margin-bottom:12px;' }, [
          U.el('div', { class: 'cur-stat-tile' }, [U.el('span', { class: 'cur-stat-val', text: String(words.length) }), U.el('span', { class: 'cur-stat-lbl', text: 'Words · ' + sents.length + ' Sentences' })]),
          U.el('div', { class: 'cur-stat-tile' }, [U.el('span', { class: 'cur-stat-val', text: String(issues.length) }), U.el('span', { class: 'cur-stat-lbl', text: 'Issues Found' })]),
          U.el('div', { class: 'cur-stat-tile' }, [U.el('span', { class: 'cur-stat-val', text: passivePct + '%' }), U.el('span', { class: 'cur-stat-lbl', text: 'Passive Voice Est.' })]),
          U.el('div', { class: 'cur-stat-tile' }, [U.el('span', { class: 'cur-stat-val', text: readability }), U.el('span', { class: 'cur-stat-lbl', text: 'Readability Level' })])
        ]);
        outBox.appendChild(kpi);

        if (!issues.length) {
          outBox.appendChild(U.semanticPanel('success', 'Clean English Text! No common rule errors found.', 'बढ़िया लेखन! कोई सामान्य त्रुटि नहीं मिली।', 'check', U.el('p', { text: 'Word count, capitalization, articles, and S-V patterns look clean.' })));
        } else {
          issues.forEach((iss) => {
            outBox.appendChild(U.semanticPanel('mistake', 'Flagged: "' + iss.match + '"', iss.hi, 'warning', U.el('p', { style: 'margin:0;', text: iss.en })));
          });
        }
      }

      const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
        U.el('button', { type: 'button', id: 'checker-run-btn', class: 'btn btn-sm btn-primary', text: '🔍 Check Grammar & Style / जाँच करें', onClick: runCheck }),
        U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Load Clean Sample', onClick: () => { ta.value = 'Riya reads an interesting book every morning. She writes neat notes and helps her friends with English grammar.'; runCheck(); } }),
        U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Clear', onClick: () => { ta.value = ''; outBox.innerHTML = ''; } })
      ]);

      card.appendChild(ta);
      card.appendChild(btnRow);
      card.appendChild(outBox);
      stageArea.appendChild(card);
      runCheck();
    }

    /* ----------------------------------------------------------------------
       TAB 4: One-Word Substitutions (325+) + Interactive Quiz
       ---------------------------------------------------------------------- */
    function renderOneWord() {
      stageArea.innerHTML = '';
      const extras = (global.GrammarData && global.GrammarData.examSpeechExtras) || { oneWordSubstitutions: [] };
      const all = extras.oneWordSubstitutions || [];
      const card = U.el('section', { class: 'card', id: 'studio-oneword-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'One-Word Substitutions (' + all.length + ' Exam & Daily Entries)',
        hi: 'अनेक शब्दों के लिए एक शब्द (SSC, Banking, Board व दैनिक प्रयोग)'
      }));

      let catFilter = 'ALL';
      let owPage = 1;
      const PAGE = 24;
      const cats = ['ALL'].concat(Array.from(new Set(all.map((x) => x.cat))));
      const ctrl = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0; align-items:center;' });
      const searchIn = U.el('input', { type: 'search', id: 'oneword-search-in', class: 'input-field', placeholder: 'Search word, phrase, or Hindi...', style: 'max-width:260px;' });
      const catSel = U.el('select', { id: 'oneword-cat-sel', class: 'select-field', style: 'max-width:190px;' });
      cats.forEach((c) => catSel.appendChild(U.el('option', { value: c, text: c === 'ALL' ? 'All Categories (' + all.length + ')' : c })));
      const quizBtn = U.el('button', { type: 'button', id: 'oneword-quiz-btn', class: 'btn btn-sm btn-amber', text: '🎯 Quick One-Word Quiz' });
      ctrl.appendChild(searchIn);
      ctrl.appendChild(catSel);
      ctrl.appendChild(quizBtn);
      card.appendChild(ctrl);

      const quizMount = U.el('div', { id: 'oneword-quiz-mount', style: 'margin-bottom:12px;' });
      const listMount = U.el('div', { id: 'oneword-list-mount' });
      card.appendChild(quizMount);
      card.appendChild(listMount);
      stageArea.appendChild(card);

      quizBtn.addEventListener('click', () => {
        if (all.length < 4) return;
        const target = all[Math.floor(Math.random() * all.length)];
        const dist = U.shuffleArray(all.filter((x) => x.id !== target.id)).slice(0, 3);
        const opts = U.shuffleArray([target].concat(dist));
        quizMount.innerHTML = '';
        const qCard = U.el('div', { class: 'subtopic-card', style: 'border-left:4px solid var(--amber-cta);' });
        qCard.appendChild(U.el('strong', { text: 'One-Word Challenge: "' + target.phrase + '"' }));
        qCard.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.86rem; color:var(--text-secondary); margin:4px 0 8px;', text: 'संकेत: ' + target.meaningHi }));
        const optRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
        const fb = U.el('div', { style: 'margin-top:6px; font-weight:700; font-size:0.85rem;' });
        opts.forEach((o) => {
          optRow.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            text: o.word,
            onClick: () => {
              const ok = o.id === target.id;
              fb.style.color = ok ? 'var(--success-text)' : 'var(--error-text)';
              fb.textContent = ok ? ('✓ Correct! ' + target.word + ' (' + target.meaningHi + ')') : ('✗ Answer: ' + target.word + ' (' + target.meaningHi + ')');
              if (ok && global.GrammarProgress) global.GrammarProgress.recordDailyActivity('vocab', 1);
            }
          }));
        });
        qCard.appendChild(optRow);
        qCard.appendChild(fb);
        quizMount.appendChild(qCard);
      });

      function paintList() {
        listMount.innerHTML = '';
        const q = searchIn.value.trim().toLowerCase();
        const rows = all.filter((it) => {
          if (catFilter !== 'ALL' && it.cat !== catFilter) return false;
          if (!q) return true;
          return (it.word + ' ' + it.phrase + ' ' + it.meaningHi + ' ' + it.cat).toLowerCase().includes(q);
        });
        const totalPages = Math.max(1, Math.ceil(rows.length / PAGE));
        if (owPage > totalPages) owPage = 1;
        const slice = rows.slice((owPage - 1) * PAGE, owPage * PAGE);

        listMount.appendChild(U.el('div', { style: 'font-size:0.84rem; font-weight:600; margin-bottom:8px;', text: 'Showing ' + slice.length + ' of ' + rows.length + ' entries (Page ' + owPage + '/' + totalPages + ')' }));
        const grid = U.el('div', { class: 'grid-2' });
        slice.forEach((it) => {
          if (global.GrammarData && typeof global.GrammarData.enrichOneWordItem === 'function') {
            global.GrammarData.enrichOneWordItem(it);
          }
          const det = U.el('details', { class: 'accordion-item', style: 'margin-top:8px;' });
          det.appendChild(U.el('summary', {
            style: 'padding:5px 8px; font-size:0.75rem; font-weight:700;',
            text: 'Click to see Multiple Examples & Usage Rules / कब प्रयोग करें व उदाहरण देखें'
          }));
          const detBody = U.el('div', { class: 'accordion-body', style: 'padding:8px 10px; font-size:0.8rem;' });
          if (it.posTag) {
            detBody.appendChild(U.el('div', { style: 'margin-bottom:6px;' }, [
              U.el('span', { class: 'badge badge-primary', text: it.posTag })
            ]));
          }
          if (it.whenToUseEn || it.whenToUseHi) {
            detBody.appendChild(U.semanticPanel('rule', 'When & How to Use (कब प्रयोग करें)', '', 'spark',
              U.bilingualPair({ en: it.whenToUseEn || '', hi: it.whenToUseHi || '' }, { noExpand: true })));
          }
          const exList = Array.isArray(it.examples) ? it.examples : [];
          if (exList.length) {
            const exWrap = U.el('div', { style: 'margin-top:6px;' });
            exWrap.appendChild(U.el('div', { style: 'font-weight:700; font-size:0.78rem; color:var(--primary); margin-bottom:4px;', text: 'Examples / वाक्य उदाहरण (' + exList.length + '):' }));
            exList.forEach((ex, idx) => {
              const exBox = U.el('div', { style: 'padding:5px 8px; margin-bottom:5px; border-radius:6px; background:var(--bg-surface-2); border-left:3px solid var(--secondary);' });
              exBox.appendChild(U.el('div', { style: 'font-weight:600;', text: (idx + 1) + '. ' + ex.en }));
              if (ex.hi) exBox.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.77rem; color:var(--text-secondary); margin-top:2px;', text: ex.hi }));
              exBox.appendChild(U.el('div', { style: 'margin-top:4px;' }, [U.createBilingualAudioCell(ex.en, ex.hi || '')]));
              exWrap.appendChild(exBox);
            });
            detBody.appendChild(exWrap);
          }
          det.appendChild(detBody);

          grid.appendChild(U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
              U.el('strong', { style: 'font-size:1rem; color:var(--primary);', text: it.word }),
              U.el('span', { class: 'badge badge-primary', text: it.cat })
            ]),
            U.el('div', { style: 'font-size:0.86rem; margin-top:4px;', text: it.phrase }),
            U.el('div', { lang: 'hi', style: 'font-weight:700; color:var(--secondary); margin-top:3px;', text: it.meaningHi + ' (' + it.pronHi + ')' }),
            U.el('div', { style: 'margin-top:6px;' }, [U.createBilingualAudioCell(it.word + '. ' + it.phrase, it.meaningHi)]),
            det
          ]));
        });
        listMount.appendChild(grid);

        if (totalPages > 1) {
          const pager = U.el('div', { style: 'display:flex; gap:8px; align-items:center; margin-top:12px;' }, [
            U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', disabled: owPage <= 1, text: 'Prev', onClick: () => { owPage -= 1; paintList(); } }),
            U.el('span', { text: 'Page ' + owPage + ' / ' + totalPages }),
            U.el('button', { type: 'button', class: 'btn btn-xs btn-primary', disabled: owPage >= totalPages, text: 'Next', onClick: () => { owPage += 1; paintList(); } })
          ]);
          listMount.appendChild(pager);
        }
      }

      searchIn.addEventListener('input', U.debounce(() => { owPage = 1; paintList(); }, 150));
      catSel.addEventListener('change', () => { catFilter = catSel.value; owPage = 1; paintList(); });
      paintList();
    }

    /* ----------------------------------------------------------------------
       TAB 5: Polite/Formal Tone Switcher + Word Stress + 40 Tongue Twisters
       ---------------------------------------------------------------------- */
    function renderToneAndStress() {
      stageArea.innerHTML = '';
      const extras = (global.GrammarData && global.GrammarData.examSpeechExtras) || { toneScenarios: [], stressPairs: [], tongueTwisters: [] };
      const card = U.el('section', { class: 'card', id: 'studio-tone-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'Polite / Formal Tone Switcher, Word Stress & 40 Tongue Twisters',
        hi: 'शिष्टाचार स्तर (Casual → Polite → Formal), शब्द-तनाव और 40 टंग ट्विस्टर्स'
      }));

      // 1) Tone Switcher
      card.appendChild(U.bilingualHeading('h3', { en: '1. Casual vs Polite vs Formal Tone Switcher', hi: 'बातचीत का सही लहज़ा चुनें' }));
      const tGrid = U.el('div', { class: 'grid-2', style: 'margin:10px 0 18px;' });
      (extras.toneScenarios || []).forEach((sc) => {
        tGrid.appendChild(U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('strong', { style: 'color:var(--primary);', text: sc.situation }),
          U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary); margin-bottom:6px;', text: sc.hi }),
          U.el('div', { style: 'font-size:0.84rem; margin-bottom:4px;' }, [U.el('span', { class: 'badge', text: 'Casual' }), ' ', sc.casual]),
          U.el('div', { style: 'font-size:0.84rem; margin-bottom:4px;' }, [U.el('span', { class: 'badge badge-success', text: 'Polite ✓' }), ' ', sc.polite]),
          U.el('div', { style: 'font-size:0.84rem; margin-bottom:6px;' }, [U.el('span', { class: 'badge badge-primary', text: 'Formal' }), ' ', sc.formal]),
          U.createBilingualAudioCell(sc.polite, sc.hi + ' — ' + sc.noteHi)
        ]));
      });
      card.appendChild(tGrid);

      // 2) Word Stress Pairs
      card.appendChild(U.bilingualHeading('h3', { en: '2. Noun vs Verb Syllable Stress Contrast', hi: 'उच्चारण तनाव बदलने से शब्द-भेद बदलाव (REcord vs reCORD)' }));
      const sGrid = U.el('div', { class: 'grid-2', style: 'margin:10px 0 18px;' });
      (extras.stressPairs || []).forEach((sp) => {
        sGrid.appendChild(U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('strong', { style: 'font-size:1rem; color:var(--primary);', text: sp.word }),
          U.el('div', { style: 'font-size:0.84rem; margin-top:4px;', text: sp.noun + ' — ' + sp.exN + ' (' + sp.nounHi + ')' }),
          U.el('div', { style: 'font-size:0.84rem; margin-top:3px;', text: sp.verb + ' — ' + sp.exV + ' (' + sp.verbHi + ')' }),
          U.el('div', { style: 'margin-top:6px;' }, [U.createSpeakButton(sp.exN + ' ' + sp.exV)])
        ]));
      });
      card.appendChild(sGrid);

      // 3) 40 Tongue Twisters Lab
      card.appendChild(U.bilingualHeading('h3', { en: '3. Pronunciation Fluency: ' + (extras.tongueTwisters || []).length + ' Tongue Twisters', hi: 'स्पष्ट उच्चारण हेतु 40 अभ्यास वाक्य (Tongue Twisters)' }));
      const twGrid = U.el('div', { class: 'grid-2', id: 'tongue-twisters-grid', style: 'margin-top:10px;' });
      (extras.tongueTwisters || []).forEach((tw, i) => {
        twGrid.appendChild(U.el('article', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('span', { class: 'badge badge-primary', text: '#' + (i + 1) + ' · ' + tw.focus }),
            U.createSpeakButton(tw.en)
          ]),
          U.el('div', { style: 'font-weight:700; font-size:0.94rem; margin-top:6px;', text: tw.en }),
          U.el('div', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:3px;', text: tw.hiTip })
        ]));
      });
      card.appendChild(twGrid);
      stageArea.appendChild(card);
    }

    /* ----------------------------------------------------------------------
       TAB 11: Step-by-Step Hindi -> English Sentence Coach
       ---------------------------------------------------------------------- */
    function renderHindiCoach() {
      stageArea.innerHTML = '';
      const COACH_ITEMS = [
        { hi: 'क्या तुम कल बाज़ार गए थे?', en: 'Did you go to the market yesterday?', subj: 'You (तुम)', hv: 'Did (प्रश्नवाचक भूतकाल)', mv: 'go (V1 — Did के साथ हमेशा V1!)', obj: 'to the market yesterday', noteHi: 'Hindi में "क्या" शुरू में और क्रिया अंत में (SOV) होती है; English में Did + Subject + V1 + Object (SVO) क्रम रखें।' },
        { hi: 'वह दो घंटे से अंग्रेज़ी पढ़ रही है।', en: 'She has been studying English for two hours.', subj: 'She (वह)', hv: 'has been', mv: 'studying (V4 -ing)', obj: 'English for two hours', noteHi: 'अवधि ("दो घंटे से") के लिए for और समय-बिंदु ("सुबह से") के लिए since लगाएँ — Present Perfect Continuous।' },
        { hi: 'मेरा भाई रोज़ एक किताब पढ़ता है।', en: 'My brother reads a book daily.', subj: 'My brother (एकवचन)', hv: '(None in +Present Simple)', mv: 'reads (V5 with -s)', obj: 'a book daily', noteHi: 'He / She / Singular कर्ता के साथ Present Simple में क्रिया में -s/-es जोड़ना न भूलें।' },
        { hi: 'हमें समय का सम्मान करना चाहिए।', en: 'We should respect time.', subj: 'We (हमें)', hv: 'should (चाहिए — कर्तव्य)', mv: 'respect (V1)', obj: 'time', noteHi: '"चाहिए" सलाह/कर्तव्य के लिए should + V1 का प्रयोग होता है।' },
        { hi: 'क्या मैं आपकी मदद कर सकता हूँ?', en: 'May I help you?', subj: 'I (मैं)', hv: 'May / Can', mv: 'help (V1)', obj: 'you', noteHi: 'विनम्र अनुमति माँगने के लिए वाक्य के प्रारंभ में May I + V1... का उपयोग करें।' }
      ];

      let cIdx = 0;
      const card = U.el('section', { class: 'card', id: 'hindi-coach-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'Step-by-Step Hindi → English Sentence Coach (SOV to SVO)',
        hi: 'हिंदी वाक्य से अंग्रेज़ी वाक्य निर्माण कोच (Subject + Helping Verb + Main Verb + Object)'
      }));

      const pickRow = U.el('div', { class: 'az-pill-bar', style: 'margin:10px 0;' });
      const stage = U.el('div');

      function paintCoach() {
        pickRow.querySelectorAll('.az-pill').forEach((b, i) => b.classList.toggle('is-active', i === cIdx));
        const it = COACH_ITEMS[cIdx];
        stage.innerHTML = '';
        stage.appendChild(U.el('div', { class: 'panel panel-definition', style: 'margin-bottom:12px;' }, [
          U.el('div', { style: 'font-size:0.8rem; font-weight:700; color:var(--text-secondary);', text: 'Hindi Sentence (हिंदी वाक्य — SOV क्रम):' }),
          U.el('div', { lang: 'hi', style: 'font-size:1.18rem; font-weight:800; color:var(--primary); margin-top:4px;', text: it.hi })
        ]));

        const blocks = U.el('div', { class: 'grid-4', style: 'gap:8px; margin-bottom:12px;' }, [
          U.el('div', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid #3B82F6;' }, [U.el('div', { style: 'font-size:0.72rem; font-weight:800; color:#3B82F6;', text: '1. SUBJECT (कर्ता)' }), U.el('strong', { text: it.subj })]),
          U.el('div', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid #A855F7;' }, [U.el('div', { style: 'font-size:0.72rem; font-weight:800; color:#A855F7;', text: '2. HELPING VERB' }), U.el('strong', { text: it.hv })]),
          U.el('div', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid #10B981;' }, [U.el('div', { style: 'font-size:0.72rem; font-weight:800; color:#10B981;', text: '3. MAIN VERB (क्रिया)' }), U.el('strong', { text: it.mv })]),
          U.el('div', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid #F59E0B;' }, [U.el('div', { style: 'font-size:0.72rem; font-weight:800; color:#F59E0B;', text: '4. OBJECT / TIME' }), U.el('strong', { text: it.obj })])
        ]);
        stage.appendChild(blocks);

        const tryInp = U.el('input', { type: 'text', id: 'hindi-coach-input', class: 'input-field', placeholder: 'Type your English translation first, or reveal answer...' });
        const fb = U.el('div', { style: 'margin-top:8px;' });
        const btnBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [
          U.el('button', {
            type: 'button',
            id: 'hindi-coach-check-btn',
            class: 'btn btn-sm btn-primary',
            text: '✓ Check Translation',
            onClick: () => {
              const user = U.normalizeAnswer ? U.normalizeAnswer(tryInp.value) : tryInp.value.trim().toLowerCase();
              const target = U.normalizeAnswer ? U.normalizeAnswer(it.en) : it.en.trim().toLowerCase();
              const ok = user && (user === target || target.includes(user) && user.length >= target.length * 0.7);
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel(ok ? 'success' : 'hint', it.en, it.noteHi, ok ? 'check' : 'info', U.createBilingualAudioCell(it.en, it.hi)));
            }
          }),
          U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            text: '👁 Reveal Answer & Audio',
            onClick: () => {
              tryInp.value = it.en;
              fb.innerHTML = '';
              fb.appendChild(U.semanticPanel('rule', it.en, it.noteHi, 'spark', U.createBilingualAudioCell(it.en, it.hi)));
            }
          })
        ]);
        stage.appendChild(tryInp);
        stage.appendChild(btnBar);
        stage.appendChild(fb);
      }

      COACH_ITEMS.forEach((c, idx) => {
        const b = U.el('button', { type: 'button', class: 'az-pill' + (idx === 0 ? ' is-active' : ''), text: 'Sentence ' + (idx + 1) });
        b.addEventListener('click', () => { cIdx = idx; paintCoach(); });
        pickRow.appendChild(b);
      });
      card.appendChild(pickRow);
      card.appendChild(stage);

      // Free Hindi -> English Live Builder Box
      const freeBox = U.el('div', { class: 'subtopic-card', id: 'hindi-coach-free-box', style: 'margin-top:14px; border-left:4px solid var(--secondary);' });
      freeBox.appendChild(U.bilingualHeading('h3', {
        en: 'Free Hindi Pattern → Instant SVO Frame Builder',
        hi: 'अपना नया हिंदी वाक्य-संकेत चुनें व लाइव SVO ढाँचा देखें'
      }));
      const fRow = U.el('div', { class: 'grid-3', style: 'gap:8px; margin:8px 0;' });
      const fSubj = U.el('select', { class: 'select-field' }, [
        ['I', 'मैं (I)'], ['We', 'हम (We)'], ['You', 'तुम/आप (You)'], ['He', 'वह लड़का (He)'], ['She', 'वह लड़की (She)'], ['They', 'वे (They)']
      ].map(([v, t]) => U.el('option', { value: v, text: t })));
      const fCue = U.el('select', { class: 'select-field' }, [
        ['pres_simp', 'ता है / ती है (Habit)'], ['pres_cont', 'रहा है / रही है (Now)'], ['past_simp', 'आ / ई / था (Past)'], ['fut_simp', 'गा / गी / गे (Future)'], ['should', 'चाहिए (Advice)']
      ].map(([v, t]) => U.el('option', { value: v, text: t })));
      const fVerb = U.el('select', { class: 'select-field' }, [
        ['read a book', 'किताब पढ़ना (read)'], ['speak English', 'अंग्रेज़ी बोलना (speak)'], ['help others', 'मदद करना (help)'], ['write a letter', 'पत्र लिखना (write)']
      ].map(([v, t]) => U.el('option', { value: v, text: t })));
      fRow.appendChild(fSubj); fRow.appendChild(fCue); fRow.appendChild(fVerb);
      const fOut = U.el('div', { style: 'padding:10px; border-radius:8px; background:var(--bg-surface-2); font-weight:700;' });
      function paintFreeCoach() {
        const s = fSubj.value;
        const c = fCue.value;
        const [vBase, ...rest] = fVerb.value.split(' ');
        const obj = rest.join(' ');
        const is3 = s === 'He' || s === 'She';
        let enOut = '';
        if (c === 'pres_simp') enOut = s + ' ' + (is3 ? vBase + 's' : vBase) + ' ' + obj + '.';
        else if (c === 'pres_cont') enOut = s + ' ' + (s === 'I' ? 'am' : (is3 ? 'is' : 'are')) + ' ' + vBase + 'ing ' + obj + '.';
        else if (c === 'past_simp') {
          const pastMap = { read: 'read', speak: 'spoke', help: 'helped', write: 'wrote' };
          enOut = s + ' ' + (pastMap[vBase] || vBase + 'ed') + ' ' + obj + '.';
        } else if (c === 'fut_simp') enOut = s + ' will ' + vBase + ' ' + obj + '.';
        else enOut = s + ' should ' + vBase + ' ' + obj + '.';
        fOut.innerHTML = '';
        fOut.appendChild(U.el('div', { style: 'color:var(--primary); font-size:1rem;', text: '→ ' + enOut }));
        fOut.appendChild(U.el('div', { style: 'margin-top:6px;' }, [U.createBilingualAudioCell(enOut, '')]));
      }
      fSubj.addEventListener('change', paintFreeCoach);
      fCue.addEventListener('change', paintFreeCoach);
      fVerb.addEventListener('change', paintFreeCoach);
      paintFreeCoach();
      freeBox.appendChild(fRow);
      freeBox.appendChild(fOut);
      card.appendChild(freeBox);

      paintCoach();
      stageArea.appendChild(card);
    }

    /* ----------------------------------------------------------------------
       TAB 12: Teacher / Parent Printable A4 Test Paper Studio
       ---------------------------------------------------------------------- */
    function renderPaperStudio() {
      stageArea.innerHTML = '';
      const card = U.el('section', { class: 'card', id: 'paper-studio-card' });
      card.appendChild(U.bilingualHeading('h2', {
        en: 'Teacher & Parent Printable A4 Test Paper Studio',
        hi: 'शिक्षक व अभिभावक प्रिंटेबल A4 परीक्षा पेपर स्टूडियो'
      }));
      card.appendChild(U.bilingualPair({
        en: 'Create custom formal school/coaching exam sheets with Student Name, Roll No., Time Limit, Section A–D Marks Division, and Separate Answer Key page.',
        hi: 'स्कूल, कोचिंग या घर के टेस्ट के लिए मनचाहे अध्याय, अंक-विभाजन (Section A–D), नाम/रोल नंबर हेडर और अलग Answer Key सहित प्रिंट करने योग्य A4 पेपर बनाएँ।'
      }, { noExpand: true }));

      const btnGrid = U.el('div', { class: 'grid-2', style: 'margin-top:14px; gap:12px;' }, [
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('strong', { text: '📝 Custom Multi-Section Grammar Paper (Chapters 1–75)' }),
          U.el('p', { style: 'font-size:0.84rem; margin:6px 0;', text: 'Choose stage, school title, marks, and question counts across Sections A–D.' }),
          U.el('button', {
            type: 'button',
            id: 'paper-studio-open-builder-btn',
            class: 'btn btn-sm btn-primary',
            text: '🚀 Launch A4 Question Paper Builder',
            onClick: () => U.openQuestionPaperBuilder && U.openQuestionPaperBuilder()
          })
        ]),
        U.el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
          U.el('strong', { text: '⚡ Quick 20-Q Mixed Tenses + GK Print Sheet' }),
          U.el('p', { style: 'font-size:0.84rem; margin:6px 0;', text: 'Instant 20-question bilingual paper mixing Tenses & GK with Answer Key.' }),
          U.el('button', {
            type: 'button',
            id: 'paper-studio-quick-20-btn',
            class: 'btn btn-sm btn-amber',
            text: '🖨 Generate Instant 20-Q Test Sheet',
            onClick: () => {
              const tb = (global.GrammarData && global.GrammarData.tensesBank && global.GrammarData.tensesBank.sentences) || [];
              const gk = (global.GrammarData && global.GrammarData.gk && global.GrammarData.gk.questions) || [];
              const picks = [];
              U.shuffleArray(tb).slice(0, 10).forEach((s) => {
                picks.push({ promptEn: '[' + s.tenseName + '] Translate/Study: ' + s.hi, promptHi: '', answer: s.en, noteHi: s.tenseName });
              });
              U.shuffleArray(gk).slice(0, 10).forEach((g) => {
                picks.push({ promptEn: '[GK] ' + g.qEn, promptHi: g.qHi, answer: g.aEn + ' (' + g.aHi + ')', noteHi: g.cat });
              });
              U.openPrintableWorksheet && U.openPrintableWorksheet({
                en: 'Mixed Tenses & GK A4 Assessment (20 Questions)',
                hi: 'मिश्रित काल व सामान्य ज्ञान परीक्षा पत्र (20 प्रश्न)'
              }, picks);
            }
          })
        ])
      ]);
      card.appendChild(btnGrid);
      stageArea.appendChild(card);
    }

    function drawTab() {
      if (activeTab === 'reading') renderReading();
      else if (activeTab === 'cloze') renderCloze();
      else if (activeTab === 'checker') renderChecker();
      else if (activeTab === 'oneword') renderOneWord();
      else if (activeTab === 'tone') renderToneAndStress();
      else if (activeTab === 'conversation') renderConversation();
      else if (activeTab === 'hindicoach') renderHindiCoach();
      else if (activeTab === 'paperstudio') renderPaperStudio();
      else if (activeTab === 'writing') renderWriting();
      else if (activeTab === 'transformer') renderTransformer();
      else if (activeTab === 'confusing') renderConfusing();
      else renderMyVocab();
    }

    drawTab();
  }

  global.GrammarLanguageStudio = {
    renderLanguageStudio
  };
})(window);
