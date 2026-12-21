/* ==========================================================================
   GrammarSimulator Studio v2.6.0 — Mega Tools Pack (6 New Interactive Modules)
   1. Interactive Sentence Syntax Tree Visualizer (SVG + PNG Export)
   2. Grammar Typing Speed & Accuracy Trainer (WPM / CPM / Live Highlight)
   3. Spoken English "Walk & Listen" Podcast Mode (30 Days Auto-Play EN→HI)
   4. Pocket Revision Cheat-Cards & Exam Traps Deck (PNG / Print A4)
   5. Bilingual Idioms & Phrasal Verbs Mini-Story Reader (6 Stories × 5 Idioms)
   6. Offline Quiz / Word Deck Share (GSDECK1 Code + .gsdeck.json + Import)
   ========================================================================== */
(function (global) {
  'use strict';

  /* =========================================================================
     1. INTERACTIVE SENTENCE SYNTAX TREE VISUALIZER (SVG + Click + PNG Export)
     ========================================================================= */
  const DET_SET = new Set(['a','an','the','this','that','these','those','my','your','his','her','its','our','their','some','any','every','each','many','much','few','several','no','all']);
  const PRON_SET = new Set(['i','you','he','she','it','we','they','me','him','her','us','them','someone','everyone','anyone','nobody','who','which']);
  const AUX_SET = new Set(['is','am','are','was','were','be','been','being','do','does','did','have','has','had','will','would','shall','should','can','could','may','might','must']);
  const PREP_SET = new Set(['in','on','at','under','over','into','to','from','with','by','for','of','about','across','through','between','behind','near','before','after','during','without','around','beside']);
  const CONJ_SET = new Set(['and','but','or','because','although','though','while','when','if','unless','until','since','so','yet']);
  const ADV_SET = new Set(['very','always','never','often','usually','quickly','slowly','carefully','silently','loudly','well','today','yesterday','tomorrow','now','soon','here','there','really','already','just','only','too','also','quietly','happily','politely']);
  const ADJ_SET = new Set(['big','small','tall','short','good','bad','new','old','smart','bright','happy','sad','fast','slow','blue','red','green','black','white','yellow','warm','cold','hot','clean','quiet','kind','honest','brave','young','beautiful','interesting','important','easy','hard','great','heavy','light','sweet','fresh','angry','busy','careful','clever','empty','full','huge','tiny','strong','weak','rich','poor','polite','calm']);

  const POS_INFO = {
    S:    { color: '#0B2152', bg: '#E0E7FF', en: 'Sentence (Clause)', hi: 'पूर्ण वाक्य (Subject + Predicate)' },
    NP:   { color: '#1D4ED8', bg: '#DBEAFE', en: 'Noun Phrase', hi: 'संज्ञा वाक्यांश (कर्ता या कर्म समूह)' },
    VP:   { color: '#059669', bg: '#D1FAE5', en: 'Verb Phrase', hi: 'क्रिया वाक्यांश (मुख्य कार्य व उसका विस्तार)' },
    PP:   { color: '#7C3AED', bg: '#EDE9FE', en: 'Prepositional Phrase', hi: 'पूर्वसर्ग वाक्यांश (स्थान/समय/साधन)' },
    CP:   { color: '#B45309', bg: '#FEF3C7', en: 'Conjunction / Link', hi: 'संयोजक पदबंध' },
    Det:  { color: '#0284C7', bg: '#E0F2FE', en: 'Determiner / Article', hi: 'निर्धारक / आर्टिकल (a, an, the, my)' },
    Pron: { color: '#2563EB', bg: '#DBEAFE', en: 'Pronoun', hi: 'सर्वनाम (संज्ञा के स्थान पर)' },
    Adj:  { color: '#DB2777', bg: '#FCE7F3', en: 'Adjective', hi: 'विशेषण (संज्ञा की विशेषता)' },
    N:    { color: '#1E40AF', bg: '#DBEAFE', en: 'Noun', hi: 'संज्ञा (नाम / वस्तु / स्थान)' },
    Aux:  { color: '#0D9488', bg: '#CCFBF1', en: 'Auxiliary / Modal', hi: 'सहायक क्रिया / मॉडल' },
    Adv:  { color: '#D97706', bg: '#FEF3C7', en: 'Adverb', hi: 'क्रिया-विशेषण (कैसे/कब/कहाँ)' },
    V:    { color: '#047857', bg: '#D1FAE5', en: 'Main Verb', hi: 'मुख्य क्रिया' },
    Prep: { color: '#6D28D9', bg: '#EDE9FE', en: 'Preposition', hi: 'पूर्वसर्ग (in, on, at, with)' },
    Conj: { color: '#B45309', bg: '#FEF3C7', en: 'Conjunction', hi: 'समुच्चयबोधक संयोजक' }
  };

  function tagWordPOS(word, idx, prevTag) {
    const low = word.toLowerCase().replace(/[^a-z']/g, '');
    if (PRON_SET.has(low)) return 'Pron';
    if (DET_SET.has(low)) return 'Det';
    if (AUX_SET.has(low)) return 'Aux';
    if (PREP_SET.has(low)) return 'Prep';
    if (CONJ_SET.has(low)) return 'Conj';
    if (ADV_SET.has(low) || (low.endsWith('ly') && low.length > 4)) return 'Adv';
    if (ADJ_SET.has(low) || /(?:ful|ous|ive|able|ible|al|ic)$/.test(low)) return 'Adj';
    if (prevTag === 'Aux' || prevTag === 'to' || (low.endsWith('ed') && low.length > 3) || (low.endsWith('ing') && low.length > 4)) return 'V';
    if (prevTag === 'Det' || prevTag === 'Adj' || prevTag === 'Prep') return 'N';
    if (idx > 0 && prevTag === 'Pron') return 'V';
    if (/(?:tion|ment|ness|ity|ship|er|or)$/.test(low)) return 'N';
    if (idx === 1 && word[0] === word[0].toLowerCase()) return 'V';
    return 'N';
  }

  function parseSentenceTree(raw) {
    const clean = String(raw || '').trim().replace(/[.!?]+$/g, '');
    const words = clean.split(/\s+/).filter(Boolean).slice(0, 14);
    if (!words.length) return { label: 'S', children: [] };

    const tagged = [];
    for (let i = 0; i < words.length; i++) {
      const prev = i > 0 ? tagged[i - 1].tag : '';
      tagged.push({ word: words[i], tag: tagWordPOS(words[i], i, prev) });
    }

    // Find split between Subject NP and Predicate VP
    let vIdx = tagged.findIndex((t) => t.tag === 'Aux' || t.tag === 'V');
    if (vIdx <= 0) {
      vIdx = Math.min(tagged.length - 1, tagged.findIndex((t, i) => i > 0 && t.tag === 'Adv'));
    }
    if (vIdx < 0) vIdx = Math.max(1, Math.floor(tagged.length / 2));

    function groupNP(slice) {
      const kids = [];
      let i = 0;
      while (i < slice.length) {
        if (slice[i].tag === 'Prep' && i + 1 < slice.length) {
          const ppKids = [{ label: 'Prep', word: slice[i].word }];
          const rest = [];
          i++;
          while (i < slice.length && slice[i].tag !== 'Prep' && slice[i].tag !== 'Conj') {
            rest.push({ label: slice[i].tag, word: slice[i].word });
            i++;
          }
          if (rest.length) ppKids.push({ label: 'NP', children: rest });
          kids.push({ label: 'PP', children: ppKids });
        } else {
          kids.push({ label: slice[i].tag, word: slice[i].word });
          i++;
        }
      }
      return kids;
    }

    const subjSlice = tagged.slice(0, vIdx);
    const predSlice = tagged.slice(vIdx);

    const subjNode = subjSlice.length
      ? { label: 'NP', children: subjSlice.map((t) => ({ label: t.tag, word: t.word })) }
      : null;

    const vpKids = [];
    let j = 0;
    while (j < predSlice.length) {
      const tok = predSlice[j];
      if (tok.tag === 'Prep') {
        const ppSlice = [tok];
        j++;
        while (j < predSlice.length && predSlice[j].tag !== 'Prep' && predSlice[j].tag !== 'Conj') {
          ppSlice.push(predSlice[j]);
          j++;
        }
        const ppChildren = [{ label: 'Prep', word: ppSlice[0].word }];
        if (ppSlice.length > 1) {
          ppChildren.push({ label: 'NP', children: ppSlice.slice(1).map((t) => ({ label: t.tag, word: t.word })) });
        }
        vpKids.push({ label: 'PP', children: ppChildren });
      } else if (tok.tag === 'Det' || tok.tag === 'Adj' || tok.tag === 'N' || tok.tag === 'Pron') {
        const npSlice = [tok];
        j++;
        while (j < predSlice.length && ['Det','Adj','N','Pron'].includes(predSlice[j].tag)) {
          npSlice.push(predSlice[j]);
          j++;
        }
        vpKids.push({ label: 'NP', children: groupNP(npSlice) });
      } else if (tok.tag === 'Conj') {
        vpKids.push({ label: 'Conj', word: tok.word });
        j++;
      } else {
        vpKids.push({ label: tok.tag, word: tok.word });
        j++;
      }
    }

    const rootKids = [];
    if (subjNode) rootKids.push(subjNode);
    if (vpKids.length) rootKids.push({ label: 'VP', children: vpKids });
    return { label: 'S', children: rootKids };
  }

  function renderSyntaxTreeTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-syntax-tree-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Interactive Sentence Syntax Tree Visualizer (SVG)',
      hi: 'इंटरैक्टिव वाक्य संरचना ट्री डायग्राम (S → NP + VP + PP)'
    }));

    const samples = [
      'The smart student quickly wrote a clear answer in the notebook.',
      'My young sister plays cricket in the big park.',
      'Riya has finished her homework carefully.',
      'She will read an interesting book on the quiet train.'
    ];

    const inp = U.el('input', {
      type: 'text',
      id: 'syntax-tree-input',
      class: 'input-field',
      value: samples[0],
      placeholder: 'Enter an English sentence (up to 14 words)...',
      style: 'flex:1 1 240px;'
    });
    const detail = U.el('div', { id: 'syntax-tree-detail', class: 'panel panel-definition', style: 'margin-top:10px;' }, [
      document.createTextNode('Click any phrase/word box in the SVG tree to inspect its grammatical role (EN + हिंदी).')
    ]);
    const svgWrap = U.el('div', {
      id: 'syntax-tree-svg-wrap',
      class: 'table-wrap',
      style: 'margin-top:12px; padding:12px; border-radius:14px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); text-align:center;'
    });

    let lastSvgStr = '';

    function drawTree() {
      const root = parseSentenceTree(inp.value);
      // Compute leaf positions
      const leaves = [];
      function collectLeaves(node) {
        if (!node.children || !node.children.length) { leaves.push(node); return; }
        node.children.forEach(collectLeaves);
      }
      collectLeaves(root);

      const leafStep = 86;
      const padX = 48;
      const W = Math.max(460, leaves.length * leafStep + padX * 2);
      const levelY = 66;
      let maxDepth = 0;

      function assignPos(node, depth) {
        if (depth > maxDepth) maxDepth = depth;
        node._depth = depth;
        if (!node.children || !node.children.length) {
          const li = leaves.indexOf(node);
          node._x = padX + li * leafStep + leafStep / 2;
          node._y = 36 + depth * levelY;
        } else {
          node.children.forEach((c) => assignPos(c, depth + 1));
          const first = node.children[0];
          const last = node.children[node.children.length - 1];
          node._x = (first._x + last._x) / 2;
          node._y = 36 + depth * levelY;
        }
      }
      assignPos(root, 0);
      const H = Math.max(240, 36 + maxDepth * levelY + 76);

      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('width', String(W));
      svg.setAttribute('height', String(H));
      svg.style.maxWidth = '100%';
      svg.style.height = 'auto';
      svg.style.background = '#FFFFFF';
      svg.style.borderRadius = '12px';

      function drawEdges(node) {
        (node.children || []).forEach((ch) => {
          const line = document.createElementNS(ns, 'line');
          line.setAttribute('x1', String(node._x));
          line.setAttribute('y1', String(node._y + 15));
          line.setAttribute('x2', String(ch._x));
          line.setAttribute('y2', String(ch._y - 15));
          line.setAttribute('stroke', '#94A3B8');
          line.setAttribute('stroke-width', '2');
          svg.appendChild(line);
          drawEdges(ch);
        });
      }
      drawEdges(root);

      function drawNodes(node) {
        const info = POS_INFO[node.label] || POS_INFO.N;
        const g = document.createElementNS(ns, 'g');
        g.style.cursor = 'pointer';
        const bw = Math.max(46, Math.min(82, node.label.length * 10 + 26));
        const rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(node._x - bw / 2));
        rect.setAttribute('y', String(node._y - 14));
        rect.setAttribute('width', String(bw));
        rect.setAttribute('height', '28');
        rect.setAttribute('rx', '14');
        rect.setAttribute('fill', info.bg);
        rect.setAttribute('stroke', info.color);
        rect.setAttribute('stroke-width', '2');
        g.appendChild(rect);

        const txt = document.createElementNS(ns, 'text');
        txt.setAttribute('x', String(node._x));
        txt.setAttribute('y', String(node._y + 4));
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('font-size', '12');
        txt.setAttribute('font-weight', '800');
        txt.setAttribute('font-family', 'system-ui, sans-serif');
        txt.setAttribute('fill', info.color);
        txt.textContent = node.label;
        g.appendChild(txt);

        if (node.word) {
          const wt = document.createElementNS(ns, 'text');
          wt.setAttribute('x', String(node._x));
          wt.setAttribute('y', String(H - 18));
          wt.setAttribute('text-anchor', 'middle');
          wt.setAttribute('font-size', '13');
          wt.setAttribute('font-weight', '700');
          wt.setAttribute('font-family', 'system-ui, sans-serif');
          wt.setAttribute('fill', '#0F172A');
          wt.textContent = node.word;
          svg.appendChild(wt);

          const dash = document.createElementNS(ns, 'line');
          dash.setAttribute('x1', String(node._x));
          dash.setAttribute('y1', String(node._y + 14));
          dash.setAttribute('x2', String(node._x));
          dash.setAttribute('y2', String(H - 34));
          dash.setAttribute('stroke', info.color);
          dash.setAttribute('stroke-dasharray', '3 3');
          dash.setAttribute('stroke-width', '1.4');
          dash.setAttribute('opacity', '0.55');
          svg.insertBefore(dash, svg.firstChild);
        }

        g.addEventListener('click', () => {
          detail.innerHTML = '';
          detail.appendChild(U.el('strong', { style: 'color:' + info.color + ';', text: node.label + ' — ' + info.en + (node.word ? (' ("' + node.word + '")') : '') }));
          detail.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:3px; color:var(--text-secondary);', text: info.hi }));
          if (node.word) U.speakEnglish(node.word, { rate: 0.9 });
        });
        svg.appendChild(g);
        (node.children || []).forEach(drawNodes);
      }
      drawNodes(root);

      svgWrap.innerHTML = '';
      svgWrap.appendChild(svg);
      lastSvgStr = new XMLSerializer().serializeToString(svg);
    }

    const row = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center;' }, [
      inp,
      U.el('button', { type: 'button', id: 'syntax-tree-draw-btn', class: 'btn btn-sm btn-primary', text: '🌳 Build Tree', onClick: drawTree }),
      U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '🔊 Speak', onClick: () => U.speakEnglish(inp.value, { rate: 0.92 }) }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-amber',
        text: '⬇️ Export SVG',
        onClick: () => {
          if (!lastSvgStr) return;
          const blob = new Blob([lastSvgStr], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'GrammarSimulator-Syntax-Tree.svg'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      })
    ]);
    card.appendChild(row);

    const chips = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;' });
    samples.forEach((s, i) => {
      chips.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: 'Sample ' + (i + 1),
        onClick: () => { inp.value = s; drawTree(); }
      }));
    });
    card.appendChild(chips);
    card.appendChild(svgWrap);
    card.appendChild(detail);
    container.appendChild(card);
    drawTree();
  }

  /* =========================================================================
     2. GRAMMAR TYPING SPEED & ACCURACY TRAINER (WPM / CPM / Live Highlight)
     ========================================================================= */
  const TYPING_SETS = {
    grammar: [
      'Consistent daily reading improves both grammar accuracy and natural speaking fluency.',
      'She has been preparing for the national scholarship examination since early morning.',
      'Neither the teacher nor the students were late for the morning science assembly.',
      'Although the weather was stormy, the rescue team reached the village safely.',
      'An honest citizen always respects public property and helps neighbors in need.'
    ],
    oxford: [
      'achieve acquire adapt adequate advantage afford analyze appreciate approach appropriate',
      'benefit calculate challenge clarify collaborate communicate compare conclude confident',
      'decision demonstrate develop discover effective efficient encourage environment essential',
      'focus flexible generous guide habit honest improve independent inspire knowledge'
    ],
    verbs: [
      'go went gone write wrote written speak spoke spoken break broke broken choose chose chosen',
      'drive drove driven eat ate eaten give gave given know knew known take took taken',
      'begin began begun drink drank drunk ring rang rung sing sang sung swim swam swum',
      'buy bought bought bring brought brought catch caught caught teach taught taught think thought thought'
    ]
  };

  function renderTypingTrainerTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-typing-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Grammar Typing Speed & Accuracy Trainer (WPM Test)',
      hi: 'अंग्रेज़ी व्याकरण टाइपिंग स्पीड व सटीकता टेस्ट (SSC / CPCT / Banking)'
    }));

    let mode = 'grammar';
    let durationSec = 60;
    let remaining = 60;
    let startedAt = 0;
    let timerId = null;
    let targetText = TYPING_SETS.grammar[0];
    let bestWpm = 0;
    try { bestWpm = Number(localStorage.getItem('gs_best_wpm') || 0); } catch (_) {}

    const statsBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:10px 0;' });
    const wpmChip = U.el('span', { class: 'badge badge-primary', id: 'typing-wpm', text: 'WPM: 0' });
    const accChip = U.el('span', { class: 'badge badge-success', id: 'typing-acc', text: 'Accuracy: 100%' });
    const timeChip = U.el('span', { class: 'badge', id: 'typing-timer', text: '⏱️ 01:00' });
    const bestChip = U.el('span', { class: 'badge', id: 'typing-best', text: '🏆 Best: ' + bestWpm + ' WPM' });
    statsBar.appendChild(wpmChip);
    statsBar.appendChild(accChip);
    statsBar.appendChild(timeChip);
    statsBar.appendChild(bestChip);

    const modeBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-bottom:10px;' });
    const displayBox = U.el('div', {
      id: 'typing-display-text',
      style: 'padding:14px; border-radius:14px; background:var(--bg-surface-2); border:1.5px solid var(--border-strong); font-family:var(--font-mono, monospace); font-size:1.05rem; line-height:1.7; letter-spacing:0.01em; margin-bottom:10px; user-select:none;'
    });
    const inputEl = U.el('textarea', {
      id: 'typing-input',
      class: 'input-field',
      rows: '3',
      placeholder: 'Start typing here to begin the countdown automatically...',
      style: 'width:100%; font-family:var(--font-mono, monospace); font-size:0.98rem;'
    });
    const resultMsg = U.el('div', { id: 'typing-result-msg', style: 'margin-top:8px; font-weight:700; font-size:0.86rem;' });

    function stopTimer() {
      if (timerId) { clearInterval(timerId); timerId = null; }
    }
    function pickNextText() {
      const list = TYPING_SETS[mode];
      targetText = list[Math.floor(Math.random() * list.length)];
    }
    function renderHighlighted(val) {
      displayBox.innerHTML = '';
      for (let i = 0; i < targetText.length; i++) {
        const ch = targetText[i];
        const sp = document.createElement('span');
        sp.textContent = ch;
        if (i < val.length) {
          if (val[i] === ch) {
            sp.style.color = '#059669';
            sp.style.fontWeight = '700';
          } else {
            sp.style.color = '#FFFFFF';
            sp.style.background = '#DC2626';
            sp.style.borderRadius = '2px';
          }
        } else if (i === val.length) {
          sp.style.background = 'rgba(59,130,246,0.22)';
          sp.style.borderBottom = '2px solid var(--primary)';
        }
        displayBox.appendChild(sp);
      }
    }
    function updateMetrics(finished) {
      const val = inputEl.value || '';
      let correct = 0;
      for (let i = 0; i < val.length; i++) {
        if (val[i] === targetText[i]) correct++;
      }
      const acc = val.length ? Math.round((correct / val.length) * 100) : 100;
      const mins = startedAt ? Math.max(0.016, (Date.now() - startedAt) / 60000) : 0.016;
      const wpm = startedAt ? Math.round((correct / 5) / mins) : 0;
      wpmChip.textContent = 'WPM: ' + wpm;
      accChip.textContent = 'Accuracy: ' + acc + '%';
      if (finished) {
        if (wpm > bestWpm) {
          bestWpm = wpm;
          try { localStorage.setItem('gs_best_wpm', String(bestWpm)); } catch (_) {}
          bestChip.textContent = '🏆 Best: ' + bestWpm + ' WPM';
        }
        resultMsg.style.color = 'var(--success-text)';
        resultMsg.textContent = '✅ Done! Final Speed: ' + wpm + ' WPM · Accuracy: ' + acc + '% · Characters: ' + correct + '/' + val.length;
      }
    }
    function resetTest(keepText) {
      stopTimer();
      startedAt = 0;
      remaining = durationSec;
      timeChip.textContent = '⏱️ ' + String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');
      if (!keepText) pickNextText();
      inputEl.disabled = false;
      inputEl.value = '';
      resultMsg.textContent = '';
      wpmChip.textContent = 'WPM: 0';
      accChip.textContent = 'Accuracy: 100%';
      renderHighlighted('');
    }

    inputEl.addEventListener('input', () => {
      if (!startedAt && inputEl.value.length > 0) {
        startedAt = Date.now();
        timerId = setInterval(() => {
          if (!document.body.contains(inputEl)) { stopTimer(); return; }
          remaining = Math.max(0, remaining - 1);
          timeChip.textContent = '⏱️ ' + String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');
          updateMetrics(false);
          if (remaining === 0) {
            stopTimer();
            inputEl.disabled = true;
            updateMetrics(true);
          }
        }, 1000);
      }
      renderHighlighted(inputEl.value);
      updateMetrics(false);
      if (inputEl.value.length >= targetText.length) {
        stopTimer();
        inputEl.disabled = true;
        updateMetrics(true);
      }
    });

    [['grammar', 'Grammar Sentences'], ['oxford', 'Oxford 3000'], ['verbs', 'V1–V3 Verbs']].forEach(([k, lbl]) => {
      modeBar.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (mode === k ? 'btn-primary' : 'btn-outline'),
        text: lbl,
        onClick: (ev) => {
          mode = k;
          Array.from(modeBar.querySelectorAll('[data-tmode]')).forEach((b) => b.className = 'btn btn-xs ' + (b.dataset.tmode === k ? 'btn-primary' : 'btn-outline'));
          resetTest(false);
        }
      })).setAttribute('data-tmode', k);
    });
    [[60, '1 Min'], [180, '3 Min'], [300, '5 Min']].forEach(([sec, lbl]) => {
      const db = U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (durationSec === sec ? 'btn-amber' : 'btn-outline'),
        'data-tsec': String(sec),
        text: lbl,
        onClick: () => {
          durationSec = sec;
          Array.from(modeBar.querySelectorAll('[data-tsec]')).forEach((b) => b.className = 'btn btn-xs ' + (Number(b.dataset.tsec) === sec ? 'btn-amber' : 'btn-outline'));
          resetTest(true);
        }
      });
      modeBar.appendChild(db);
    });
    modeBar.appendChild(U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '↻ New Text', onClick: () => resetTest(false) }));

    card.appendChild(modeBar);
    card.appendChild(statsBar);
    card.appendChild(displayBox);
    card.appendChild(inputEl);
    card.appendChild(resultMsg);
    container.appendChild(card);
    resetTest(false);
  }

  /* =========================================================================
     3. SPOKEN ENGLISH "WALK & LISTEN" PODCAST MODE (30 Daily Audio Lessons)
     ========================================================================= */
  const PODCAST_30 = [
    ['Day 1: Polite Greetings', 'Good morning! How are you doing today?', 'सुप्रभात! आज आप कैसे हैं?', 'I am doing great, thank you for asking!'],
    ['Day 2: Self Introduction', 'My name is Raj and I love learning new skills.', 'मेरा नाम राज है और मुझे नए कौशल सीखना पसंद है।', 'It is a pleasure to meet everyone here.'],
    ['Day 3: Morning Routine', 'I wake up early and go for a brisk walk.', 'मैं जल्दी उठता हूँ और तेज़ टहलने जाता हूँ।', 'Then I read English for fifteen minutes.'],
    ['Day 4: Asking for Help', 'Could you please help me for a minute?', 'क्या आप कृपया एक मिनट मेरी मदद कर सकते हैं?', 'Thank you so much for your kind support.'],
    ['Day 5: Giving Directions', 'Go straight and turn left at the traffic signal.', 'सीधे जाएँ और ट्रैफिक सिग्नल से बाएँ मुड़ें।', 'The railway station is right beside the bank.'],
    ['Day 6: Shopping & Price', 'How much does this cotton shirt cost?', 'इस सूती शर्ट की कीमत कितनी है?', 'Could you offer a reasonable discount please?'],
    ['Day 7: Ordering Food', 'I would like to order a bowl of fresh soup.', 'मैं ताज़े सूप का एक कटोरा ऑर्डर करना चाहूँगा।', 'Please keep the spice level mild.'],
    ['Day 8: Making Phone Calls', 'Hello, may I speak with the manager please?', 'नमस्ते, क्या मैं मैनेजर से बात कर सकता हूँ?', 'I am calling regarding my recent application.'],
    ['Day 9: Agreeing Politely', 'That is a really thoughtful point. I agree with you.', 'यह वाकई एक अच्छा विचार है। मैं आपसे सहमत हूँ।', 'Let us implement this idea from Monday.'],
    ['Day 10: Disagreeing Gently', 'I see your point, but I look at it differently.', 'मैं आपकी बात समझता हूँ, पर मेरा दृष्टिकोण अलग है।', 'Perhaps we can test both options carefully.'],
    ['Day 11: Time Management', 'I prefer completing important tasks before noon.', 'मैं दोपहर से पहले ज़रूरी काम पूरे करना पसंद करता हूँ।', 'Short breaks keep my mind sharp.'],
    ['Day 12: Doctor Visit', 'I have had a mild fever since yesterday evening.', 'मुझे कल शाम से हल्का बुखार है।', 'How many times a day should I take this medicine?'],
    ['Day 13: Bank Conversation', 'I would like to update my contact number.', 'मैं अपना मोबाइल नंबर अपडेट करवाना चाहता हूँ।', 'Here is my identity proof for verification.'],
    ['Day 14: Airport & Travel', 'Could you show me the way to boarding gate four?', 'क्या आप मुझे बोर्डिंग गेट चार का रास्ता बता सकते हैं?', 'My flight is scheduled to depart at six PM.'],
    ['Day 15: Hotel Check-in', 'I have a room reservation under the name Sharma.', 'मेरा कमरा शर्मा नाम से बुक है।', 'Is breakfast included in the room package?'],
    ['Day 16: Job Interview Intro', 'I bring strong problem-solving skills and teamwork.', 'मैं मजबूत समस्या-समाधान और टीमवर्क कौशल लाता हूँ।', 'I am excited to contribute to your organization.'],
    ['Day 17: Talking About Strengths', 'My biggest strength is staying calm under pressure.', 'मेरी सबसे बड़ी ताकत दबाव में शांत रहना है।', 'I always break big projects into small milestones.'],
    ['Day 18: Office Email Phrases', 'Please find the updated report attached below.', 'कृपया नीचे संलग्न अपडेट की गई रिपोर्ट देखें।', 'Let me know if you need any further clarification.'],
    ['Day 19: Team Meetings', 'Let us quickly review our goals for this week.', 'आइए इस सप्ताह के अपने लक्ष्यों की संक्षिप्त समीक्षा करें।', 'Please share your progress update in two minutes.'],
    ['Day 20: Weather Small Talk', 'The evening breeze feels wonderfully cool today.', 'आज शाम की हवा बहुत सुहावनी व ठंडी लग रही है।', 'It looks like it might drizzle tonight.'],
    ['Day 21: Complimenting Someone', 'You explained that difficult topic so clearly!', 'आपने वह कठिन विषय बहुत स्पष्ट रूप से समझाया!', 'Your confidence really inspires the whole class.'],
    ['Day 22: Apologizing Sincerely', 'I apologize for the delay in my reply.', 'मेरे उत्तर में देरी के लिए मैं क्षमा चाहता हूँ।', 'Thank you for your patience and understanding.'],
    ['Day 23: Expressing Gratitude', 'I truly appreciate the time you spared for me.', 'आपने मेरे लिए जो समय निकाला, मैं उसकी सच में सराहना करता हूँ।', 'Your guidance made a huge difference.'],
    ['Day 24: Talking About Hobbies', 'In my free time, I enjoy sketching and listening to podcasts.', 'खाली समय में मुझे चित्र बनाना और पॉडकास्ट सुनना पसंद है।', 'It helps me relax and stay creative.'],
    ['Day 25: Handling Mistakes', 'Mistakes are proof that we are actively trying.', 'गलतियाँ इस बात का प्रमाण हैं कि हम प्रयास कर रहे हैं।', 'Every error teaches us a valuable lesson.'],
    ['Day 26: Debate Transitions', 'On the other hand, we must consider the long-term impact.', 'दूसरी ओर, हमें दीर्घकालिक प्रभाव पर भी विचार करना चाहिए।', 'Let us examine clear evidence before deciding.'],
    ['Day 27: Making Suggestions', 'Why do we not start with a simple prototype first?', 'क्यों न हम पहले एक सरल प्रोटोटाइप से शुरुआत करें?', 'That way we can gather feedback early.'],
    ['Day 28: Asking Smart Questions', 'Could you give a real-life example of this rule?', 'क्या आप इस नियम का कोई व्यावहारिक उदाहरण दे सकते हैं?', 'Examples help me remember ideas much faster.'],
    ['Day 29: Future Goals', 'Over the next year, I plan to master fluent English.', 'अगले एक वर्ष में मेरी योजना धाराप्रवाह अंग्रेज़ी सीखने की है।', 'I will practice speaking for fifteen minutes daily.'],
    ['Day 30: Confidence Finale', 'I speak calmly, clearly, and confidently every day.', 'मैं हर दिन शांत, स्पष्ट और आत्मविश्वास के साथ बोलता हूँ।', 'Small consistent steps lead to remarkable results!']
  ];

  function renderPodcastModeTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-podcast-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Spoken English "Walk & Listen" Podcast (30 Days)',
      hi: 'वॉक एंड लिसन पॉडकास्ट मोड (EN → 1s विराम → हिंदी → उदाहरण ऑटो-प्ले)'
    }));

    let idx = 0;
    let playing = false;
    let speed = 0.95;
    let timerId = null;

    const statusBadge = U.el('span', { class: 'badge badge-primary', id: 'pod-status', text: 'Ready · Day 1 / 30' });
    const playBtn = U.el('button', { type: 'button', id: 'pod-play-btn', class: 'btn btn-sm us-btn-emerald', text: '▶ Start Auto-Play' });
    const speedBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Speed: 0.95×',
      onClick: () => {
        speed = speed === 0.95 ? 1.15 : (speed === 1.15 ? 0.8 : 0.95);
        speedBtn.textContent = 'Speed: ' + speed + '×';
      }
    });

    const scriptBox = U.el('div', { id: 'pod-script-box', style: 'padding:14px; border-radius:14px; background:var(--bg-surface-2); border:2px solid var(--primary-border); margin:10px 0;' });
    const listWrap = U.el('div', { id: 'pod-playlist', style: 'display:grid; grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)); gap:6px; max-height:260px; overflow-y:auto; margin-top:10px;' });

    function clearPodTimer() { if (timerId) { clearTimeout(timerId); timerId = null; } }
    function stopPodcast() {
      playing = false;
      clearPodTimer();
      if (U.stopAllSpeech) U.stopAllSpeech();
      playBtn.textContent = '▶ Start Auto-Play';
      playBtn.className = 'btn btn-sm us-btn-emerald';
      statusBadge.textContent = 'Paused · Day ' + (idx + 1) + ' / 30';
    }

    function paintActive() {
      const [title, en, hi, ex] = PODCAST_30[idx];
      scriptBox.innerHTML = '';
      scriptBox.appendChild(U.el('div', { style: 'font-size:0.78rem; font-weight:800; color:var(--primary); text-transform:uppercase;', text: title }));
      scriptBox.appendChild(U.el('div', { style: 'font-size:1.1rem; font-weight:800; margin:4px 0;', text: '🇬🇧 ' + en }));
      scriptBox.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.96rem; color:var(--text-hindi); margin-bottom:4px;', text: '🇮🇳 ' + hi }));
      scriptBox.appendChild(U.el('div', { style: 'font-size:0.86rem; color:var(--text-secondary);', text: '💬 Example: ' + ex }));
      Array.from(listWrap.children).forEach((b, bi) => {
        b.className = 'btn btn-xs ' + (bi === idx ? 'btn-primary' : 'btn-outline');
        b.style.justifyContent = 'flex-start';
      });
      if (listWrap.children[idx] && listWrap.children[idx].scrollIntoView) {
        try { listWrap.children[idx].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (_) {}
      }
    }

    function playCurrentStep() {
      if (!playing || !document.body.contains(scriptBox)) { stopPodcast(); return; }
      paintActive();
      const [, en, hi, ex] = PODCAST_30[idx];
      statusBadge.textContent = '🔊 Playing Day ' + (idx + 1) + ' / 30';
      if (U.speakBilingual) {
        U.speakBilingual(en, hi, 'both', {
          rate: speed,
          onEnd: () => {
            if (!playing) return;
            timerId = setTimeout(() => {
              if (!playing) return;
              U.speakEnglish(ex, {
                rate: speed,
                onEnd: () => {
                  if (!playing) return;
                  idx = (idx + 1) % PODCAST_30.length;
                  timerId = setTimeout(playCurrentStep, 1000);
                }
              });
            }, 600);
          }
        });
      } else {
        U.speakEnglish(en, { rate: speed });
        timerId = setTimeout(() => {
          if (!playing) return;
          idx = (idx + 1) % PODCAST_30.length;
          playCurrentStep();
        }, 4200);
      }
    }

    playBtn.addEventListener('click', () => {
      if (playing) { stopPodcast(); return; }
      playing = true;
      playBtn.textContent = '⏹ Stop Podcast';
      playBtn.className = 'btn btn-sm btn-danger';
      playCurrentStep();
    });

    PODCAST_30.forEach(([title], bi) => {
      listWrap.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (bi === 0 ? 'btn-primary' : 'btn-outline'),
        style: 'justify-content:flex-start; text-align:left;',
        text: title,
        onClick: () => {
          idx = bi;
          paintActive();
          if (playing) { clearPodTimer(); if (U.stopAllSpeech) U.stopAllSpeech(); playCurrentStep(); }
        }
      }));
    });

    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px;' }, [
      playBtn,
      U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '⏮ Prev', onClick: () => { idx = (idx + 29) % 30; paintActive(); } }),
      U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '⏭ Next', onClick: () => { idx = (idx + 1) % 30; paintActive(); } }),
      speedBtn,
      statusBadge
    ]));
    card.appendChild(scriptBox);
    card.appendChild(listWrap);
    container.appendChild(card);
    paintActive();
  }

  /* =========================================================================
     4. POCKET REVISION CHEAT-CARDS & EXAM TRAPS DECK (PNG / Print A4)
     ========================================================================= */
  const CHEAT_CARDS = [
    {
      title: 'Conditional Types (0, 1, 2, 3)',
      hi: 'शर्तवाचक वाक्य सूत्र — बोर्ड व SSC',
      color: '#1D4ED8',
      rows: [
        ['Type 0 (Truth)', 'If + Present Simple, Present Simple', 'If you heat ice, it melts.'],
        ['Type 1 (Likely)', 'If + Present Simple, will + V1', 'If it rains, we will stay home.'],
        ['Type 2 (Imaginary)', 'If + Past Simple (were), would + V1', 'If I were a bird, I would fly.'],
        ['Type 3 (Past Regret)', 'If + had + V3, would have + V3', 'If he had studied, he would have passed.']
      ]
    },
    {
      title: 'Causative Verbs (Make / Have / Get / Let)',
      hi: 'प्रेरणार्थक क्रियाएँ — कोई काम किसी से करवाना',
      color: '#059669',
      rows: [
        ['MAKE + person + V1', 'Force / cause someone to act', 'The teacher made us rewrite the essay.'],
        ['HAVE + person + V1', 'Assign / authorize someone', 'I had the mechanic check my brakes.'],
        ['GET + person + to + V1', 'Persuade / arrange', 'She got her brother to help her.'],
        ['HAVE/GET + thing + V3', 'Passive service done for you', 'We got our house painted yesterday.'],
        ['LET + person + V1', 'Allow / permit', 'Let him finish his answer calmly.']
      ]
    },
    {
      title: 'Top Preposition Traps (SSC / Banking)',
      hi: 'परीक्षा में सबसे अधिक पूछे जाने वाले Prepositions',
      color: '#7C3AED',
      rows: [
        ['good AT / bad AT', 'NOT "good in"', 'She is good at mathematics.'],
        ['married TO / junior TO', 'NOT "married with"', 'Senior / junior / prefer take "to".'],
        ['prevent FROM + V-ing', 'Stops action', 'Rain prevented us from playing.'],
        ['discuss / order / enter', 'No extra prep!', 'NOT "discuss about" or "order for".'],
        ['angry WITH person / AT thing', 'Person vs issue', 'He was angry with me at the delay.']
      ]
    },
    {
      title: 'Active–Passive & Narration Quick Chart',
      hi: 'वाच्य व कथन परिवर्तन संक्षिप्त तालिका',
      color: '#D97706',
      rows: [
        ['Simple Present', 'V1/V5 → is/am/are + V3', 'Narration: goes → went'],
        ['Simple Past', 'V2 → was/were + V3', 'Narration: went → had gone'],
        ['Present Continuous', 'is/am/are + V-ing → + being + V3', 'Narration: is going → was going'],
        ['Present Perfect', 'has/have + V3 → + been + V3', 'Narration: has gone → had gone'],
        ['Modals (can/will/must)', 'modal + V1 → modal + be + V3', 'will → would, can → could']
      ]
    }
  ];

  function downloadCheatCardPng(c) {
    const cv = document.createElement('canvas');
    cv.width = 960; cv.height = 560;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, 960, 560);
    ctx.fillStyle = c.color; ctx.fillRect(0, 0, 960, 96);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText(c.title, 36, 48);
    ctx.font = '18px system-ui, sans-serif';
    ctx.fillText(c.hi + '  •  GrammarSimulator (Dev: RAJ KUMAR)', 36, 78);

    let y = 148;
    c.rows.forEach((r, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#EEF2FF';
      ctx.fillRect(30, y - 30, 900, 74);
      ctx.fillStyle = c.color;
      ctx.font = 'bold 21px system-ui, sans-serif';
      ctx.fillText(r[0], 46, y);
      ctx.fillStyle = '#0F172A';
      ctx.font = '19px system-ui, sans-serif';
      ctx.fillText(r[1], 340, y);
      ctx.fillStyle = '#475569';
      ctx.font = 'italic 17px system-ui, sans-serif';
      ctx.fillText('Ex: ' + r[2], 46, y + 28);
      y += 84;
    });
    const a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = 'GrammarSimulator-' + c.title.replace(/[^a-z0-9]+/gi, '-') + '.png';
    a.click();
  }

  function renderPocketCheatCardsTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-cheatcards-card' });
    const top = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;' });
    top.appendChild(U.bilingualHeading('h2', {
      en: 'Pocket Revision Cheat-Cards & Exam Traps Deck',
      hi: 'पॉकेट रिवीज़न कार्ड्स — बोर्ड, SSC, Banking व NDA (PNG / Print A4)'
    }));
    top.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-primary no-print', text: '🖨️ Print All A4', onClick: () => window.print() }));
    card.appendChild(top);

    const grid = U.el('div', { class: 'grid-2', style: 'gap:12px;' });
    CHEAT_CARDS.forEach((cc) => {
      const box = U.el('article', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid ' + cc.color + ';' });
      box.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;' }, [
        U.el('div', {}, [
          U.el('strong', { style: 'color:' + cc.color + '; font-size:0.96rem;', text: cc.title }),
          U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary);', text: cc.hi })
        ]),
        U.el('button', { type: 'button', class: 'btn btn-xs btn-outline no-print', text: '🖼️ PNG', onClick: () => downloadCheatCardPng(cc) })
      ]));
      cc.rows.forEach(([k, v, ex]) => {
        box.appendChild(U.el('div', { style: 'padding:6px 8px; border-radius:8px; background:var(--bg-surface); border:1px solid var(--border-subtle); margin-top:5px; font-size:0.8rem;' }, [
          U.el('strong', { text: k }),
          document.createTextNode(' — ' + v),
          U.el('div', { style: 'color:var(--text-muted); font-style:italic;', text: 'Ex: ' + ex })
        ]));
      });
      grid.appendChild(box);
    });
    card.appendChild(grid);
    container.appendChild(card);
  }

  /* =========================================================================
     5. BILINGUAL IDIOMS & PHRASAL VERBS MINI-STORY READER (6 Stories × 5 Idioms)
     ========================================================================= */
  const IDIOM_STORIES = [
    {
      title: 'The Last-Minute Exam Hero',
      hi: 'आख़िरी पल का परीक्षा हीरो',
      text: 'Aarav used to put off studying until Friday night. When exams were around the corner, he decided to burn the midnight oil. His sister cheered him up and said, "This grammar test will be a piece of cake if you stay calm!" On Monday morning, Aarav passed with flying colours!',
      idioms: [
        { phrase: 'put off', en: 'Postpone / delay', hi: 'टाल देना', origin: '16th-century English phrasal verb.' },
        { phrase: 'around the corner', en: 'Coming very soon', hi: 'बहुत पास / जल्द आने वाला', origin: 'From seeing someone just past a street bend.' },
        { phrase: 'burn the midnight oil', en: 'Work or study late at night', hi: 'देर रात तक मेहनत करना', origin: 'From studying by oil lamps before electricity.' },
        { phrase: 'piece of cake', en: 'Very easy task', hi: 'बहुत आसान काम', origin: 'From 19th-century cakewalk prize contests.' },
        { phrase: 'with flying colours', en: 'With great success', hi: 'शानदार सफलता के साथ', origin: 'Ships returning victorious raised flags (colours).' }
      ],
      quiz: [
        { q: 'What does "burn the midnight oil" mean?', opts: ['Sleep early', 'Study late into the night', 'Cook dinner', 'Switch off lights'], ans: 1 },
        { q: 'If a test is "a piece of cake", it is:', opts: ['Very easy', 'Very expensive', 'Sweet tasting', 'Cancelled'], ans: 0 },
        { q: 'Which phrase means "to postpone"?', opts: ['put off', 'cheer up', 'pass with', 'stay calm'], ans: 0 }
      ]
    },
    {
      title: 'The Rainy Market Adventure',
      hi: 'बरसाती बाज़ार का रोमांच',
      text: 'Meera ran into her old teacher while shopping. Suddenly it began to rain cats and dogs! They looked for shelter, and the teacher said, "Let us call it a day and drink hot tea." In the shop, they broke the ice with funny school memories, and every dark cloud showed a silver lining.',
      idioms: [
        { phrase: 'ran into', en: 'Met unexpectedly', hi: 'अचानक मिलना', origin: 'Physical collision extended to chance meetings.' },
        { phrase: 'rain cats and dogs', en: 'Rain very heavily', hi: 'मूसलाधार बारिश होना', origin: 'Popularized by Jonathan Swift in the 1700s.' },
        { phrase: 'call it a day', en: 'Stop working for the day', hi: 'आज का काम यहीं बंद करना', origin: 'Originated from "call it half a day" (1830s).' },
        { phrase: 'broke the ice', en: 'Ended awkward silence', hi: 'चुप्पी तोड़कर बातचीत शुरू करना', origin: 'Icebreaker ships clearing frozen paths.' },
        { phrase: 'silver lining', en: 'Hopeful side in a bad situation', hi: 'मुसीबत में आशा की किरण', origin: 'Coined by poet John Milton in 1634.' }
      ],
      quiz: [
        { q: '"Rain cats and dogs" means:', opts: ['Animals falling', 'Very heavy rain', 'Light drizzle', 'Sunny sky'], ans: 1 },
        { q: 'What does "break the ice" mean?', opts: ['Start friendly conversation', 'Freeze water', 'Leave early', 'Buy sweets'], ans: 0 },
        { q: '"Ran into a friend" means:', opts: ['Avoided', 'Met by chance', 'Argued with', 'Called on phone'], ans: 1 }
      ]
    },
    {
      title: 'The Brave Startup Pitch',
      hi: 'साहसी स्टार्टअप प्रस्तुति',
      text: 'Before presenting her app, Neha felt nervous, so her mentor said, "Break a leg!" She took a deep breath and hit the nail on the head with clear data. When a judge asked a tough question, she kept her cool and decided to think outside the box. Once in a blue moon, every idea clicks together perfectly!',
      idioms: [
        { phrase: 'break a leg', en: 'Good luck!', hi: 'शुभकामनाएँ!', origin: 'Theater superstition wishing performers success.' },
        { phrase: 'hit the nail on the head', en: 'Be exactly right', hi: 'बिल्कुल सटीक बात कहना', origin: 'Carpentry metaphor for accurate hammering.' },
        { phrase: 'kept her cool', en: 'Stayed calm', hi: 'शांत व संतुलित रहना', origin: 'Cool-headedness vs hot temper.' },
        { phrase: 'think outside the box', en: 'Think creatively', hi: 'हटकर नया सोचना', origin: 'From the classic 9-dot puzzle.' },
        { phrase: 'once in a blue moon', en: 'Very rarely', hi: 'कभी-कभार / ईद का चाँद', origin: 'A rare second full moon in one month.' }
      ],
      quiz: [
        { q: 'What does "break a leg" mean?', opts: ['Get injured', 'Good luck', 'Stop running', 'Jump high'], ans: 1 },
        { q: '"Once in a blue moon" means:', opts: ['Every day', 'Very rarely', 'At midnight', 'Twice a week'], ans: 1 },
        { q: '"Hit the nail on the head" means:', opts: ['Miss the point', 'Be completely accurate', 'Repair a chair', 'Speak loudly'], ans: 1 }
      ]
    }
  ];

  function renderIdiomsStoriesTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-idiom-stories-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Bilingual Idioms & Phrasal Verbs Mini-Stories',
      hi: 'रोचक मुहावरा कहानियाँ — क्लिक करें और अर्थ, उद्गम व ऑडियो देखें'
    }));

    let cur = 0;
    const pickBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0;' });
    const stage = U.el('div', { id: 'idiom-story-stage' });
    const infoBox = U.el('div', { id: 'idiom-story-detail', class: 'panel panel-example', style: 'margin-top:10px;' }, [
      document.createTextNode('Tap any highlighted idiom pill below the story to see Hindi meaning, origin & hear audio!')
    ]);

    function drawStory() {
      const st = IDIOM_STORIES[cur];
      pickBar.innerHTML = '';
      IDIOM_STORIES.forEach((s, i) => {
        pickBar.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (i === cur ? 'btn-primary' : 'btn-outline'),
          text: (i + 1) + '. ' + s.title,
          onClick: () => { cur = i; drawStory(); }
        }));
      });

      stage.innerHTML = '';
      stage.appendChild(U.el('h3', { style: 'margin:0 0 4px;', text: st.title + ' — ' + st.hi }));
      stage.appendChild(U.el('p', {
        style: 'padding:12px 14px; border-radius:12px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); line-height:1.7; font-size:0.95rem;',
        text: st.text
      }));

      const pillRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;' });
      st.idioms.forEach((idObj) => {
        pillRow.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-amber idiom-story-pill',
          text: '✨ ' + idObj.phrase,
          onClick: () => {
            infoBox.innerHTML = '';
            infoBox.appendChild(U.el('strong', { style: 'color:var(--primary);', text: idObj.phrase + ' — ' + idObj.en }));
            infoBox.appendChild(U.el('div', { lang: 'hi', style: 'margin-top:2px; font-weight:700;', text: 'हिंदी अर्थ: ' + idObj.hi }));
            infoBox.appendChild(U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:2px;', text: '📜 Origin: ' + idObj.origin }));
            U.speakEnglish(idObj.phrase, { rate: 0.9 });
          }
        }));
      });
      stage.appendChild(pillRow);
      stage.appendChild(infoBox);

      // 3-Question Mini Quiz
      const qGrid = U.el('div', { class: 'grid-3', style: 'gap:8px; margin-top:12px;' });
      st.quiz.forEach((q, qi) => {
        const qb = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
        qb.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.82rem; margin-bottom:6px;', text: 'Q' + (qi + 1) + ': ' + q.q }));
        const fb = U.el('div', { style: 'font-size:0.75rem; font-weight:700; margin-top:4px;' });
        q.opts.forEach((o, oi) => {
          qb.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            style: 'width:100%; justify-content:flex-start; margin-top:3px;',
            text: o,
            onClick: () => {
              fb.style.color = oi === q.ans ? 'var(--success-text)' : 'var(--error-text)';
              fb.textContent = oi === q.ans ? '✅ Correct!' : ('❌ Answer: ' + q.opts[q.ans]);
            }
          }));
        });
        qb.appendChild(fb);
        qGrid.appendChild(qb);
      });
      stage.appendChild(qGrid);
    }

    card.appendChild(pickBar);
    card.appendChild(stage);
    container.appendChild(card);
    drawStory();
  }

  /* =========================================================================
     6. OFFLINE QUIZ / WORD DECK SHARE (.gsdeck.json + GSDECK1 Copy-Paste Code)
     ========================================================================= */
  function encodeDeckCode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return 'GSDECK1:' + btoa(bin);
  }
  function decodeDeckCode(code) {
    const raw = String(code || '').trim().replace(/^GSDECK1:/, '');
    const bin = atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function renderDeckShareTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('section', { class: 'card', id: 'v26-deck-share-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Offline Word / Quiz Deck Share (.gsdeck + Copy Code)',
      hi: 'ऑफ़लाइन शब्द/क्विज़ डेक शेयरिंग (शिक्षक व दोस्तों के लिए बिना इंटरनेट)'
    }));

    const titleIn = U.el('input', { type: 'text', id: 'deck-title-in', class: 'input-field', value: 'Class 10 Quick Revision', placeholder: 'Deck title...' });
    const linesIn = U.el('textarea', {
      id: 'deck-lines-in',
      class: 'input-field',
      rows: '4',
      placeholder: 'One pair per line: Word = Hindi Meaning'
    });
    linesIn.value = 'Resilient = लचीला / संघर्षशील\nConcise = संक्षिप्त\nDiligent = मेहनती\nAbundant = प्रचुर';
    const outCode = U.el('textarea', {
      id: 'deck-code-out',
      class: 'input-field',
      rows: '3',
      readonly: 'readonly',
      placeholder: 'Generated GSDECK1:... code appears here'
    });
    const importIn = U.el('textarea', {
      id: 'deck-code-import',
      class: 'input-field',
      rows: '3',
      placeholder: 'Paste a received GSDECK1:... code here to import & practice...'
    });
    const playHost = U.el('div', { id: 'deck-play-host', style: 'margin-top:12px;' });
    const qrHost = U.el('div', { id: 'deck-qr-host', style: 'margin-top:8px; display:flex; align-items:center; gap:10px; flex-wrap:wrap;' });

    function buildDeckObject() {
      const items = (linesIn.value || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
        const parts = l.split('=');
        return { w: (parts[0] || '').trim(), h: (parts.slice(1).join('=') || '').trim() };
      }).filter((x) => x.w && x.h);
      return { title: (titleIn.value || 'Custom Deck').trim(), items };
    }

    function renderImportedDeck(deck) {
      playHost.innerHTML = '';
      if (!deck || !Array.isArray(deck.items) || !deck.items.length) {
        U.toast('No valid pairs found in deck.', 'warn');
        return;
      }
      const box = U.el('div', { class: 'subtopic-card', style: 'margin:0; border-top:4px solid #10B981;' });
      box.appendChild(U.el('strong', { text: '📦 Active Deck: ' + (deck.title || 'Custom Deck') + ' (' + deck.items.length + ' words)' }));
      const grid = U.el('div', { class: 'grid-2', style: 'gap:6px; margin-top:8px;' });
      deck.items.forEach((it) => {
        grid.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          style: 'justify-content:space-between;',
          text: it.w + '  —  ' + it.h,
          onClick: () => U.speakEnglish(it.w, { rate: 0.9 })
        }));
      });
      box.appendChild(grid);
      playHost.appendChild(box);
    }

    const genBtn = U.el('button', {
      type: 'button',
      id: 'deck-generate-btn',
      class: 'btn btn-sm btn-primary',
      text: '🔗 Generate Share Code',
      onClick: () => {
        const deck = buildDeckObject();
        if (!deck.items.length) { U.toast('Add at least one Word = Meaning line.', 'warn'); return; }
        const code = encodeDeckCode(deck);
        outCode.value = code;
        qrHost.innerHTML = '';
        if (global.GrammarQR && typeof global.GrammarQR.createSvgElement === 'function') {
          const qrEl = global.GrammarQR.createSvgElement(code, 160);
          if (qrEl) {
            qrHost.appendChild(qrEl);
            qrHost.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-secondary); max-width:220px;', text: '📱 Scan this offline SVG QR code with any phone camera to share this deck instantly!' }));
          } else {
            qrHost.appendChild(U.el('span', { style: 'font-size:0.76rem; color:var(--text-muted);', text: 'Deck exceeds QR capacity (~455 bytes). Use Copy Code or .gsdeck.json instead!' }));
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        renderImportedDeck(deck);
        U.toast('Generated GSDECK1 share code!', 'success');
      }
    });
    const dlBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: '⬇️ Save .gsdeck.json',
      onClick: () => {
        const deck = buildDeckObject();
        const blob = new Blob([JSON.stringify(deck, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = (deck.title || 'deck').replace(/[^a-z0-9]+/gi, '-') + '.gsdeck.json'; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    });
    const impBtn = U.el('button', {
      type: 'button',
      id: 'deck-import-btn',
      class: 'btn btn-sm us-btn-emerald',
      text: '📥 Import & Open Deck',
      onClick: () => {
        try {
          const deck = decodeDeckCode(importIn.value);
          renderImportedDeck(deck);
          U.toast('Imported "' + (deck.title || 'Deck') + '" successfully!', 'success');
        } catch (e) {
          U.toast('Invalid GSDECK1 code format.', 'warn');
        }
      }
    });

    const cols = U.el('div', { class: 'grid-2', style: 'gap:12px; margin-top:10px;' }, [
      U.el('div', { class: 'subtopic-card', style: 'margin:0; display:flex; flex-direction:column; gap:8px;' }, [
        U.el('strong', { text: '1. Create & Export Deck' }),
        titleIn, linesIn,
        U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' }, [genBtn, dlBtn]),
        outCode,
        qrHost
      ]),
      U.el('div', { class: 'subtopic-card', style: 'margin:0; display:flex; flex-direction:column; gap:8px;' }, [
        U.el('strong', { text: '2. Import Shared Code' }),
        importIn,
        U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' }, [impBtn]),
        U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary);', text: 'WhatsApp / SMS या Bluetooth से मिला GSDECK1:... कोड यहाँ पेस्ट करें — बिना इंटरनेट तुरंत अभ्यास शुरू करें!' })
      ])
    ]);
    card.appendChild(cols);
    card.appendChild(playHost);
    container.appendChild(card);
  }

  global.GrammarMegaToolsV26 = {
    renderSyntaxTreeTool,
    renderTypingTrainerTool,
    renderPodcastModeTool,
    renderPocketCheatCardsTool,
    renderIdiomsStoriesTool,
    renderDeckShareTool
  };
})(window);
