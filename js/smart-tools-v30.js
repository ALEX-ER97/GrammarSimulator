/* ==========================================================================
   GrammarSimulator Studio — v3.0.0 Smart Retention & Speaking Tools
   1. SM-2 Spaced Repetition Hub (#/lab?tab=sm2)
   2. Role-Play Debate & Vocabulary Upgrade Coach (#/lab?tab=debate)
   3. Visual Grammar Mind-Map — All 75 Chapters (#/lab?tab=mindmap)
   ========================================================================== */
(function (global) {
  'use strict';

  const SM2_KEY = 'gs_sm2_cards_v1';

  /* ------------------------------------------------------------------------
     1. SM-2 Spaced Repetition Hub
     ------------------------------------------------------------------------ */
  function loadSm2() {
    try {
      const raw = JSON.parse(localStorage.getItem(SM2_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }
  function saveSm2(arr) {
    try { localStorage.setItem(SM2_KEY, JSON.stringify((arr || []).slice(0, 300))); } catch (_) {}
  }
  function seedSm2FromProgress(arr) {
    const existing = new Set(arr.map((x) => x.id));
    const now = Date.now();
    try {
      const st = global.GrammarStorage && global.GrammarStorage.getState ? global.GrammarStorage.getState() : null;
      const bms = (st && st.progress && Array.isArray(st.progress.bookmarks)) ? st.progress.bookmarks : [];
      bms.slice(0, 40).forEach((b) => {
        const id = String(b.id || ('bm-' + (b.titleEn || '')));
        if (!id || existing.has(id)) return;
        existing.add(id);
        arr.push({
          id,
          frontEn: String(b.titleEn || '').replace(/^(Word|Verb|Phrase|Idiom|Antonym|One-Word):\s*/i, ''),
          meaningHi: String(b.titleHi || ''),
          pronHi: '',
          cat: 'Bookmarked',
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueAt: now
        });
      });
    } catch (_) {}
    if (!arr.length) {
      [
        ['Ubiquitous', 'सर्वव्यापी / हर जगह मिलने वाला', 'यूबिक्विटस', 'IELTS/SSC Core'],
        ['Pragmatic', 'व्यावहारिक / यथार्थवादी', 'प्रैग्मैटिक', 'IELTS/SSC Core'],
        ['Resilience', 'कठिन समय से उबरने की शक्ति', 'रेज़िलिएंस', 'Wellness'],
        ['Authenticate', 'सत्यापित / प्रमाणित करना', 'ऑथेंटिकेट', 'AI & Cyber'],
        ['Mitigate', 'प्रभाव कम करना', 'मिटिगेट', 'Sustainability'],
        ['Eloquent', 'प्रभावशाली वक्ता', 'एलोक्वेंट', 'Exam Core']
      ].forEach(([en, hi, pr, cat], i) => {
        arr.push({ id: 'seed-sm2-' + i, frontEn: en, meaningHi: hi, pronHi: pr, cat, reps: 0, interval: 0, ease: 2.5, dueAt: now });
      });
    }
    return arr;
  }

  function applySm2Rating(card, grade) {
    // grade: 1 (Again: 1d), 2 (Hard: 3d), 3 (Good: 7d+), 4 (Easy: 30d+)
    let interval = card.interval || 0;
    let reps = card.reps || 0;
    let ease = typeof card.ease === 'number' ? card.ease : 2.5;
    if (grade === 1) {
      reps = 0;
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else if (grade === 2) {
      reps = Math.max(1, reps);
      interval = Math.max(3, Math.round(interval * 1.2) || 3);
      ease = Math.max(1.3, ease - 0.1);
    } else if (grade === 3) {
      reps += 1;
      interval = reps === 1 ? 7 : Math.max(7, Math.round(interval * ease));
    } else {
      reps += 1;
      ease = Math.min(3.2, ease + 0.15);
      interval = Math.max(30, Math.round(interval * ease * 1.3) || 30);
    }
    card.reps = reps;
    card.interval = interval;
    card.ease = Number(ease.toFixed(2));
    card.dueAt = Date.now() + interval * 86400000;
    return card;
  }

  function renderSm2HubTool(host) {
    const U = global.GrammarUtils;
    host.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'v30-sm2-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: '🧠 SM-2 Spaced Repetition Hub (1d · 3d · 7d · 30d)',
      hi: 'वैज्ञानिक स्मरण अंतराल (SM-2) — कठिन शब्द व बुकमार्क्स का ऑटो रिवीज़न'
    }));

    let items = seedSm2FromProgress(loadSm2());
    saveSm2(items);
    let flipped = false;

    const kpiRow = U.el('div', { style: 'display:grid; grid-template-columns:repeat(auto-fit,minmax(120px,1fr)); gap:8px; margin:12px 0;' });
    const stage = U.el('div', { id: 'sm2-stage-box' });

    function refresh() {
      const now = Date.now();
      const due = items.filter((x) => (x.dueAt || 0) <= now);
      const d3 = items.filter((x) => x.dueAt > now && x.interval <= 3);
      const d7 = items.filter((x) => x.dueAt > now && x.interval > 3 && x.interval <= 14);
      const d30 = items.filter((x) => x.dueAt > now && x.interval > 14);

      kpiRow.innerHTML = '';
      [
        ['Due Today', due.length, '#ef4444'],
        ['3-Day Bucket', d3.length, '#f59e0b'],
        ['7-Day Bucket', d7.length, '#3b82f6'],
        ['30-Day Mastered', d30.length, '#10b981']
      ].forEach(([lbl, val, col]) => {
        kpiRow.appendChild(U.el('div', {
          style: 'padding:10px; border-radius:12px; border:1.5px solid ' + col + '55; background:' + col + '14; text-align:center;'
        }, [
          U.el('div', { style: 'font-size:1.35rem; font-weight:900; color:' + col + ';', text: String(val) }),
          U.el('div', { style: 'font-size:0.75rem; font-weight:700; color:var(--text-secondary);', text: lbl })
        ]));
      });

      stage.innerHTML = '';
      if (!due.length) {
        stage.appendChild(U.semanticPanel('success', 'All caught up for today! 🎉', 'आज के सभी SM-2 कार्ड पूरे हो गए!', 'checkSquare', [
          U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
            U.el('button', {
              type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Review Next Card Early',
              onClick: () => {
                if (!items.length) return;
                items.sort((a, b) => (a.dueAt || 0) - (b.dueAt || 0));
                items[0].dueAt = Date.now() - 1000;
                saveSm2(items);
                flipped = false;
                refresh();
              }
            }),
            U.el('a', { href: '#/vocab?tab=swipe', class: 'btn btn-sm btn-outline', text: 'Add More via Swipe →' })
          ])
        ]));
        return;
      }

      const cur = due[0];
      const box = U.el('div', {
        id: 'sm2-active-card',
        style: 'padding:18px; border-radius:16px; border:2px solid var(--primary-border); background:var(--bg-surface); text-align:center; margin-top:8px;'
      });
      box.appendChild(U.el('span', { class: 'badge badge-primary', text: cur.cat || 'SM-2 Review' }));
      box.appendChild(U.el('div', { style: 'font-size:1.5rem; font-weight:900; margin:12px 0 6px; color:var(--primary);', text: cur.frontEn }));
      if (cur.pronHi) box.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.9rem; color:var(--text-secondary);', text: 'उच्चारण: ' + cur.pronHi }));

      if (flipped) {
        box.appendChild(U.el('div', {
          lang: 'hi',
          style: 'font-size:1.15rem; font-weight:800; margin:10px 0; padding:10px; border-radius:10px; background:rgba(16,185,129,0.12); color:var(--text-primary);',
          text: cur.meaningHi || 'Review meaning in dictionary'
        }));
        box.appendChild(U.el('div', { style: 'font-size:0.75rem; color:var(--text-secondary); margin-bottom:8px;', text: 'Ease: ' + (cur.ease || 2.5) + ' · Last Interval: ' + (cur.interval || 0) + 'd · Reps: ' + (cur.reps || 0) }));
      } else {
        box.appendChild(U.el('button', {
          type: 'button',
          id: 'sm2-reveal-btn',
          class: 'btn btn-primary',
          style: 'margin:10px 0;',
          text: '👁 Show Hindi Meaning / उत्तर देखें',
          onClick: () => { flipped = true; refresh(); }
        }));
      }

      const audRow = U.el('div', { style: 'display:flex; justify-content:center; gap:8px; margin-bottom:10px; flex-wrap:wrap;' });
      audRow.appendChild(U.createBilingualAudioCell(cur.frontEn, cur.meaningHi || ''));
      box.appendChild(audRow);

      if (flipped) {
        const rateRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:center; gap:8px;' });
        [
          [1, 'Again (1d)', '#ef4444'],
          [2, 'Hard (3d)', '#f59e0b'],
          [3, 'Good (7d)', '#2563eb'],
          [4, 'Easy (30d)', '#10b981']
        ].forEach(([g, lbl, col]) => {
          const rb = U.el('button', {
            type: 'button',
            class: 'btn btn-sm',
            'data-sm2-grade': String(g),
            style: 'background:' + col + '; color:#fff; border:none; font-weight:800;',
            text: lbl,
            onClick: () => {
              applySm2Rating(cur, g);
              saveSm2(items);
              flipped = false;
              refresh();
            }
          });
          rateRow.appendChild(rb);
        });
        box.appendChild(rateRow);
      }
      stage.appendChild(box);
    }

    const syncBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: '🔄 Sync Bookmarks & Quiz Errors',
      onClick: () => {
        items = seedSm2FromProgress(loadSm2());
        saveSm2(items);
        if (U.toast) U.toast('Synced ' + items.length + ' cards into SM-2 Hub!', 'success');
        refresh();
      }
    });
    card.appendChild(syncBtn);
    card.appendChild(kpiRow);
    card.appendChild(stage);
    host.appendChild(card);
    refresh();
  }

  /* ------------------------------------------------------------------------
     2. Role-Play Debate & Vocabulary Upgrade Coach
     ------------------------------------------------------------------------ */
  const DEBATE_SCENARIOS = [
    {
      id: 'interview', title: '💼 Job Interview — Strength Question',
      promptEn: 'Tell me about your greatest strength and how it helps our team.',
      promptHi: 'अपनी सबसे बड़ी ताक़त बताएँ और यह हमारी टीम की मदद कैसे करेगी?',
      sample: 'I am very good at solving problems quickly and I always make sure that my team gets help when work is very big.'
    },
    {
      id: 'ai-edu', title: '🤖 Debate — AI in Education',
      promptEn: 'Do you think AI tools help students learn faster or reduce thinking?',
      promptHi: 'क्या AI टूल्स छात्रों को तेज़ सिखाते हैं या सोचने की क्षमता घटाते हैं?',
      sample: 'I think AI is very useful if students use it to understand rules, but we should not return back to copying answers blindly.'
    },
    {
      id: 'climate', title: '🌱 Group Discussion — Green Energy',
      promptEn: 'What simple steps can towns take to reduce pollution?',
      promptHi: 'शहर प्रदूषण घटाने के लिए कौन-से सरल कदम उठा सकते हैं?',
      sample: 'Cities should discuss about solar power and plant more better trees near roads so air becomes very clean.'
    },
    {
      id: 'salary', title: '📈 Career — Polite Growth Discussion',
      promptEn: 'How would you request a role upgrade politely?',
      promptHi: 'आप विनम्रतापूर्वक पद या वेतन वृद्धि कैसे माँगेंगे?',
      sample: 'I want to talk about my progress because I did very good work and finished every task fast.'
    }
  ];

  const VOCAB_UPGRADES = [
    [/\bvery good\b/gi, 'exceptional / commendable', 'उत्कृष्ट / सराहनीय'],
    [/\bvery big\b/gi, 'substantial / significant', 'काफ़ी बड़ा / महत्वपूर्ण'],
    [/\bvery clean\b/gi, 'spotless / hygienic', 'बेदाग़ / स्वच्छ'],
    [/\bvery useful\b/gi, 'invaluable / highly beneficial', 'अत्यंत उपयोगी'],
    [/\bmake sure\b/gi, 'ensure', 'सुनिश्चित करना'],
    [/\bi think\b/gi, 'I contend / I firmly believe', 'मेरा मानना है'],
    [/\bfast\b/gi, 'swiftly / efficiently', 'तेज़ी व दक्षता से'],
    [/\bget help\b/gi, 'receive support', 'सहयोग प्राप्त करना'],
    [/\btalk about\b/gi, 'discuss', 'चर्चा करना']
  ];

  const INDIAN_TRAPS = [
    [/\breturn back\b/gi, 'Remove "back" → use just "return".', '"return" में वापस का भाव पहले से है।'],
    [/\bdiscuss about\b/gi, 'Remove "about" → use just "discuss".', '"discuss" के बाद "about" नहीं लगता।'],
    [/\bmore better\b/gi, 'Use "much better" (avoid double comparative).', '"more better" गलत है — "much better" लिखें।'],
    [/\brevert back\b/gi, 'Use just "reply" or "revert".', '"revert" के साथ "back" न लगाएँ।'],
    [/\bcousin brother\b/gi, 'Use just "cousin".', 'अंग्रेज़ी में केवल "cousin" कहें।']
  ];

  function renderDebateCoachTool(host) {
    const U = global.GrammarUtils;
    host.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'v30-debate-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: '🗣️ Role-Play Debate & Vocabulary Upgrade Coach',
      hi: 'इंटरव्यू व डिबेट अभ्यास — लाइव व्याकरण सुधार व B2/C1 शब्दावली अपग्रेड'
    }));

    let cur = DEBATE_SCENARIOS[0];
    const pillRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0;' });
    const promptBox = U.el('div', { style: 'padding:12px; border-radius:12px; background:rgba(37,99,235,0.08); border-left:4px solid var(--primary); margin-bottom:10px;' });
    const ta = U.el('textarea', {
      id: 'debate-response-input',
      class: 'input-field',
      rows: 4,
      style: 'width:100%; resize:vertical;',
      placeholder: 'Type your English answer here (or load sample below)...'
    });
    ta.value = cur.sample;
    const outBox = U.el('div', { id: 'debate-feedback-box', style: 'margin-top:12px;' });

    function paintScenario() {
      promptBox.innerHTML = '';
      promptBox.appendChild(U.el('strong', { text: cur.promptEn }));
      promptBox.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.86rem; color:var(--text-secondary); margin-top:4px;', text: cur.promptHi }));
      promptBox.appendChild(U.el('div', { style: 'margin-top:6px;' }, [U.createBilingualAudioCell(cur.promptEn, cur.promptHi)]));
      pillRow.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b.dataset.sc === cur.id));
    }

    DEBATE_SCENARIOS.forEach((sc) => {
      const b = U.el('button', { type: 'button', class: 'az-pill', 'data-sc': sc.id, text: sc.title });
      b.addEventListener('click', () => {
        cur = sc;
        ta.value = sc.sample;
        paintScenario();
        analyze();
      });
      pillRow.appendChild(b);
    });

    function analyze() {
      const txt = String(ta.value || '').trim();
      outBox.innerHTML = '';
      if (!txt) {
        outBox.appendChild(U.el('p', { text: 'Type an answer first, then click Analyze!' }));
        return;
      }
      const words = txt.split(/\s+/).filter(Boolean).length;
      const trapsFound = [];
      INDIAN_TRAPS.forEach(([re, fix, hi]) => {
        if (re.test(txt)) trapsFound.push({ fix, hi });
      });
      const upgrades = [];
      let upgradedTxt = txt;
      VOCAB_UPGRADES.forEach(([re, better, hi]) => {
        if (re.test(txt)) {
          upgrades.push({ from: re.source.replace(/\\b/g, ''), better, hi });
          upgradedTxt = upgradedTxt.replace(re, better.split(' / ')[0]);
        }
      });
      const score = Math.max(40, Math.min(100, 68 + Math.min(20, words) - trapsFound.length * 10 + (upgrades.length ? 8 : 12)));
      const head = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:10px;' }, [
        U.el('span', { class: 'badge badge-primary', text: 'Score: ' + score + ' / 100' }),
        U.el('span', { class: 'badge badge-success', text: 'Words: ' + words }),
        U.el('span', { class: 'badge ' + (trapsFound.length ? 'badge-warn' : 'badge-success'), text: trapsFound.length + ' Grammar Traps' })
      ]);
      outBox.appendChild(head);

      if (trapsFound.length) {
        outBox.appendChild(U.semanticPanel('warning', 'Grammar & Indian-English Fixes', 'व्याकरण सुधार सुझाव', 'info',
          trapsFound.map((t) => U.el('div', { style: 'margin-bottom:4px; font-size:0.86rem;', text: '• ' + t.fix + ' — ' + t.hi }))
        ));
      }
      if (upgrades.length) {
        outBox.appendChild(U.semanticPanel('tip', 'B2 / C1 Vocabulary Upgrades', 'बेहतर प्रभावशाली शब्द विकल्प', 'spark',
          upgrades.map((u) => U.el('div', { style: 'margin-bottom:4px; font-size:0.86rem;', text: '• "' + u.from + '" → "' + u.better + '" (' + u.hi + ')' }))
        ));
      }
      const pol = U.el('div', { style: 'padding:12px; border-radius:12px; background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.35); margin-top:8px;' });
      pol.appendChild(U.el('strong', { text: '✨ Polished Answer Preview:' }));
      pol.appendChild(U.el('p', { style: 'margin:6px 0;', text: upgradedTxt }));
      pol.appendChild(U.createBilingualAudioCell(upgradedTxt, ''));
      outBox.appendChild(pol);
    }

    card.appendChild(pillRow);
    card.appendChild(promptBox);
    card.appendChild(ta);
    const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [
      U.el('button', { type: 'button', id: 'debate-analyze-btn', class: 'btn btn-primary btn-sm', text: '✨ Analyze & Upgrade Vocab', onClick: analyze }),
      U.el('button', { type: 'button', class: 'btn btn-outline btn-sm', text: 'Clear', onClick: () => { ta.value = ''; outBox.innerHTML = ''; } })
    ]);
    card.appendChild(btnRow);
    card.appendChild(outBox);
    host.appendChild(card);
    paintScenario();
    analyze();
  }

  /* ------------------------------------------------------------------------
     3. Visual Grammar Mind-Map (All 75 Chapters Interactive SVG Network)
     ------------------------------------------------------------------------ */
  function renderMindMapTool(host) {
    const U = global.GrammarUtils;
    host.innerHTML = '';
    const card = U.el('section', { class: 'card', id: 'v30-mindmap-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: '🗺️ Visual Grammar Mind-Map (All 75 Chapters Network)',
      hi: 'सभी 75 अध्यायों का इंटरैक्टिव SVG नेटवर्क — क्लिक करके किसी भी अध्याय पर जाएँ'
    }));

    const chapters = (global.GrammarCurriculum && typeof global.GrammarCurriculum.getCurriculumMeta === 'function')
      ? (global.GrammarCurriculum.getCurriculumMeta().chapters || [])
      : ((global.GrammarData && global.GrammarData.curriculum && global.GrammarData.curriculum.chapters) || []);
    const st = global.GrammarStorage && global.GrammarStorage.getState ? global.GrammarStorage.getState() : null;
    const doneSet = new Set(((st && st.progress && st.progress.completedChapters) || []));

    const STAGE_COLORS = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2'];
    let stageFilter = 'ALL';

    const fRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0;' });
    const svgWrap = U.el('div', { id: 'mindmap-svg-wrap', style: 'width:100%; overflow-x:auto; border-radius:14px; border:1px solid var(--border-subtle); background:var(--bg-page); padding:6px;' });
    const infoBox = U.el('div', { id: 'mindmap-node-info', style: 'margin-top:10px; padding:10px 12px; border-radius:12px; border:1px solid var(--border-subtle); background:var(--bg-surface-2);' }, [
      U.el('span', { text: 'Tap any chapter node in the map above to inspect its Stage, status & open it directly.' })
    ]);

    function draw() {
      fRow.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b.dataset.st === String(stageFilter)));
      const list = stageFilter === 'ALL' ? chapters : chapters.filter((c) => Number(c.stage) === Number(stageFilter));
      const NS = 'http://www.w3.org/2000/svg';
      const W = 780;
      const cols = stageFilter === 'ALL' ? 6 : 1;
      const rowsPerCol = stageFilter === 'ALL' ? 14 : Math.ceil(list.length / 4);
      const H = stageFilter === 'ALL' ? 540 : Math.max(240, rowsPerCol * 56 + 70);

      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('style', 'width:100%; min-width:320px; height:auto; display:block;');

      // Group nodes by stage
      const coords = [];
      if (stageFilter === 'ALL') {
        for (let s = 0; s < 6; s++) {
          const sx = 68 + s * 128;
          const stageCh = list.filter((c) => Number(c.stage) === s);
          const col = STAGE_COLORS[s % STAGE_COLORS.length];

          // Stage header pill
          const hdr = document.createElementNS(NS, 'rect');
          hdr.setAttribute('x', sx - 50); hdr.setAttribute('y', 10);
          hdr.setAttribute('width', 100); hdr.setAttribute('height', 24); hdr.setAttribute('rx', 12);
          hdr.setAttribute('fill', col);
          svg.appendChild(hdr);
          const ht = document.createElementNS(NS, 'text');
          ht.setAttribute('x', sx); ht.setAttribute('y', 26);
          ht.setAttribute('text-anchor', 'middle'); ht.setAttribute('fill', '#fff');
          ht.setAttribute('font-size', '11'); ht.setAttribute('font-weight', '700');
          ht.textContent = 'Stage ' + s + ' (' + stageCh.length + ')';
          svg.appendChild(ht);

          // Horizontal link to next stage hub
          if (s < 5) {
            const hl = document.createElementNS(NS, 'line');
            hl.setAttribute('x1', sx + 50); hl.setAttribute('y1', 22);
            hl.setAttribute('x2', sx + 78); hl.setAttribute('y2', 22);
            hl.setAttribute('stroke', '#94a3b8'); hl.setAttribute('stroke-width', '2');
            svg.appendChild(hl);
          }

          stageCh.forEach((ch, idx) => {
            const ny = 60 + idx * 34;
            coords.push({ ch, x: sx, y: ny, col });
            if (idx > 0) {
              const vl = document.createElementNS(NS, 'line');
              vl.setAttribute('x1', sx); vl.setAttribute('y1', ny - 20);
              vl.setAttribute('x2', sx); vl.setAttribute('y2', ny - 13);
              vl.setAttribute('stroke', col + '88'); vl.setAttribute('stroke-width', '2');
              svg.appendChild(vl);
            }
          });
        }
      } else {
        const col = STAGE_COLORS[Number(stageFilter) % STAGE_COLORS.length];
        list.forEach((ch, idx) => {
          const c = idx % 4;
          const r = Math.floor(idx / 4);
          coords.push({ ch, x: 105 + c * 190, y: 55 + r * 54, col });
        });
      }

      coords.forEach(({ ch, x, y, col }) => {
        const isDone = doneSet.has(ch.id);
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('data-mm-ch', ch.id);
        g.style.cursor = 'pointer';

        const rect = document.createElementNS(NS, 'rect');
        const rw = stageFilter === 'ALL' ? 112 : 168;
        rect.setAttribute('x', x - rw / 2); rect.setAttribute('y', y - 13);
        rect.setAttribute('width', rw); rect.setAttribute('height', 26); rect.setAttribute('rx', 8);
        rect.setAttribute('fill', isDone ? col : col + '1e');
        rect.setAttribute('stroke', col); rect.setAttribute('stroke-width', isDone ? '2' : '1.2');
        g.appendChild(rect);

        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', x); t.setAttribute('y', y + 4);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('fill', isDone ? '#ffffff' : 'currentColor');
        t.setAttribute('font-size', stageFilter === 'ALL' ? '9.5' : '10.5');
        t.setAttribute('font-weight', '700');
        const chEn = (ch.title && typeof ch.title === 'object') ? (ch.title.en || '') : String(ch.titleEn || ch.title || '');
        const chHi = (ch.title && typeof ch.title === 'object') ? (ch.title.hi || '') : String(ch.titleHi || '');
        const rawLabel = 'Ch ' + ch.number + ' ' + chEn.replace(/^Chapter \d+:\s*/i, '');
        t.textContent = rawLabel.length > (stageFilter === 'ALL' ? 17 : 26) ? rawLabel.slice(0, stageFilter === 'ALL' ? 16 : 25) + '…' : rawLabel;
        g.appendChild(t);

        g.addEventListener('click', () => {
          infoBox.innerHTML = '';
          infoBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;' }, [
            U.el('div', {}, [
              U.el('strong', { text: 'Ch ' + ch.number + ': ' + chEn + (isDone ? ' ✓ Completed' : '') }),
              U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: chHi + ' · Stage ' + ch.stage })
            ]),
            U.el('a', { href: '#/chapter/' + ch.id, class: 'btn btn-sm btn-primary', text: 'Open Chapter →' })
          ]));
        });
        svg.appendChild(g);
      });

      svgWrap.innerHTML = '';
      svgWrap.appendChild(svg);
    }

    ['ALL', '0', '1', '2', '3', '4', '5'].forEach((val) => {
      const b = U.el('button', {
        type: 'button',
        class: 'az-pill' + (val === 'ALL' ? ' is-active' : ''),
        'data-st': val,
        text: val === 'ALL' ? 'All 75 Chapters' : 'Stage ' + val
      });
      b.addEventListener('click', () => { stageFilter = val; draw(); });
      fRow.appendChild(b);
    });

    card.appendChild(fRow);
    card.appendChild(svgWrap);
    card.appendChild(infoBox);
    host.appendChild(card);
    draw();
  }

  global.GrammarSmartToolsV30 = {
    renderSm2HubTool,
    renderDebateCoachTool,
    renderMindMapTool
  };
})(window);
