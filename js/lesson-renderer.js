/* ==========================================================================
   GrammarSimulator — Complete 25-Section Bilingual Chapter & Subtopic Renderer
   ========================================================================== */
(function (global) {
  'use strict';

  const SECTION_TONES = {
    intro: 'indigo',
    prereq: 'teal',
    core: 'indigo',
    rules: 'teal',
    forms: 'emerald',
    visual: 'sky',
    examples: 'sky',
    analysis: 'violet',
    mistakes: 'crimson',
    contrast: 'amber',
    guided: 'emerald',
    simulation: 'teal',
    mindmap: 'violet',
    roadmap: 'indigo',
    flashcards: 'amber',
    practice: 'emerald',
    test: 'crimson',
    summary: 'teal',
    memory: 'violet',
    exam: 'gold',
    faq: 'sky',
    challenge: 'rose',
    complete: 'emerald'
  };

  let activeChapterForHL = '';

  function applySectionHighlightStyle(sec, color) {
    if (!color || color === 'none') {
      sec.style.background = '';
      sec.style.boxShadow = '';
      delete sec.dataset.hl;
    } else if (color === 'yellow') {
      sec.style.background = 'linear-gradient(135deg, rgba(250, 204, 21, 0.14), rgba(254, 240, 138, 0.06))';
      sec.style.boxShadow = 'inset 4px 0 0 #eab308';
      sec.dataset.hl = 'yellow';
    } else if (color === 'green') {
      sec.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(167, 243, 208, 0.06))';
      sec.style.boxShadow = 'inset 4px 0 0 #10b981';
      sec.dataset.hl = 'green';
    } else if (color === 'pink') {
      sec.style.background = 'linear-gradient(135deg, rgba(244, 63, 94, 0.14), rgba(254, 205, 211, 0.06))';
      sec.style.boxShadow = 'inset 4px 0 0 #f43f5e';
      sec.dataset.hl = 'pink';
    }
  }

  function makeSection(id, num, titleEn, titleHi, contentNodes, tone) {
    const U = global.GrammarUtils;
    const sec = U.el('section', {
      class: 'chapter-section',
      id: 'sec-' + id,
      'data-tone': tone || SECTION_TONES[id] || 'indigo'
    });
    const head = U.el('div', { class: 'section-heading', style: 'display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;' });
    const h2 = U.el('h2', { style: 'margin:0; font-size:1.3rem;' });
    h2.appendChild(U.el('span', { class: 'section-num', text: String(num) }));
    h2.appendChild(U.el('span', { lang: 'en', text: titleEn }));
    if (titleHi) {
      h2.appendChild(document.createTextNode(' '));
      h2.appendChild(U.el('span', { lang: 'hi', class: 'hi-text', style: 'font-size:0.86em; color:var(--text-secondary);', text: '— ' + titleHi }));
    }
    head.appendChild(h2);

    const hlKey = activeChapterForHL ? (activeChapterForHL + ':' + id) : '';
    const stNow = global.GrammarStorage ? global.GrammarStorage.getState() : {};
    const hlMap = (stNow.progress && stNow.progress.chapterHighlights) || {};
    const savedColor = (hlKey && hlMap[hlKey]) || 'none';
    if (savedColor !== 'none') applySectionHighlightStyle(sec, savedColor);

    const HL_CYCLE = ['none', 'yellow', 'green', 'pink'];
    const HL_LBL = { none: '🖍 Highlight', yellow: '🟡 Yellow', green: '🟢 Green', pink: '🩷 Pink' };
    const hlBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline no-print',
      style: 'font-size:0.74rem; padding:3px 9px;',
      text: HL_LBL[savedColor] || '🖍 Highlight',
      title: 'Cycle Highlighter Color (Yellow / Green / Pink)',
      onClick: () => {
        const cur = sec.dataset.hl || 'none';
        const nextC = HL_CYCLE[(HL_CYCLE.indexOf(cur) + 1) % HL_CYCLE.length];
        applySectionHighlightStyle(sec, nextC);
        hlBtn.textContent = HL_LBL[nextC];
        if (activeChapterForHL && global.GrammarStorage && global.GrammarStorage.update) {
          global.GrammarStorage.update((st) => {
            if (!st.progress.chapterHighlights) st.progress.chapterHighlights = {};
            const k = activeChapterForHL + ':' + id;
            if (nextC === 'none') delete st.progress.chapterHighlights[k];
            else st.progress.chapterHighlights[k] = nextC;
          });
        }
        try { localStorage.setItem('gs_ch_last_sec_' + activeChapterForHL, id); } catch (_) {}
      }
    });
    head.appendChild(hlBtn);
    sec.appendChild(head);

    const list = Array.isArray(contentNodes) ? contentNodes : [contentNodes];
    list.forEach((n) => { if (n) sec.appendChild(n); });
    return sec;
  }

  function renderResponsiveTable(tableSpec) {
    const U = global.GrammarUtils;
    const wrap = U.el('div', { class: 'table-wrap' });
    const table = U.el('table', { class: 'grammar-table' });
    const thead = U.el('thead');
    const headTr = U.el('tr');
    (tableSpec.headers || []).forEach((h) => {
      const th = U.el('th');
      if (typeof h === 'string') th.textContent = h;
      else th.appendChild(U.bilingualPair(h));
      headTr.appendChild(th);
    });
    thead.appendChild(headTr);
    table.appendChild(thead);

    const tbody = U.el('tbody');
    (tableSpec.rows || []).forEach((row) => {
      const tr = U.el('tr');
      row.forEach((cell) => {
        const td = U.el('td');
        if (typeof cell === 'string') td.textContent = U.expandShortFormsText(cell);
        else if (cell && cell.en) td.appendChild(U.bilingualPair(cell));
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (U.attachTableDetailInspector) {
      U.attachTableDetailInspector(wrap, table, tableSpec.title);
    }
    return wrap;
  }

  function extractChapterKeyPoints(ch) {
    const pts = [];
    const seen = new Set();
    function pushPt(tag, tone, en, hi) {
      const cleanEn = String(en || '').trim();
      if (!cleanEn || seen.has(cleanEn.toLowerCase())) return;
      seen.add(cleanEn.toLowerCase());
      pts.push({ tag: tag, tone: tone, en: cleanEn, hi: String(hi || '').trim() });
    }

    (ch.rules || []).slice(0, 2).forEach((r) => {
      pushPt('Rule / नियम', 'indigo', (r.title && r.title.en ? r.title.en + ': ' : '') + (r.body ? r.body.en : ''), r.body ? r.body.hi : '');
    });

    (ch.topics || []).forEach((t) => {
      (t.subtopics || []).forEach((s) => {
        if (pts.length >= 4) return;
        if (s.formula) {
          pushPt('Formula / सूत्र', 'teal', (s.title ? s.title.en + ' → ' : '') + s.formula, s.title && s.title.hi ? s.title.hi : '');
        } else if (s.whatItIs && s.whatItIs.en) {
          pushPt('Concept / अवधारणा', 'teal', (s.title ? s.title.en + ': ' : '') + s.whatItIs.en, s.whatItIs.hi || '');
        }
      });
    });

    if (ch.enVsHi && ch.enVsHi.en) {
      pushPt('EN vs HI', 'violet', ch.enVsHi.en, ch.enVsHi.hi || '');
    }
    if (ch.commonMistakes && ch.commonMistakes[0]) {
      const cm = ch.commonMistakes[0];
      pushPt('Avoid Mistake', 'crimson', 'Wrong: ' + cm.wrong + ' → Correct: ' + cm.right, (cm.reason && cm.reason.hi) || '');
    }
    if (ch.memoryNotes && ch.memoryNotes[0] && ch.memoryNotes[0].cue) {
      pushPt('Memory Trick', 'amber', ch.memoryNotes[0].cue.en, ch.memoryNotes[0].cue.hi || '');
    }
    if (ch.examSheet && ch.examSheet[0] && pts.length < 8) {
      pushPt('Exam Point', 'emerald', ch.examSheet[0].en, ch.examSheet[0].hi || '');
    }
    if (pts.length < 6 && Array.isArray(ch.summary)) {
      ch.summary.slice(0, 2).forEach((s) => pushPt('Summary / सार', 'indigo', s.en, s.hi || ''));
    }
    return pts.slice(0, 8);
  }

  function showTapLookupBanner(popupEl, rawWord) {
    const U = global.GrammarUtils;
    if (!popupEl || !U.lookupWordOrTerm) return;
    const hit = U.lookupWordOrTerm(rawWord);
    if (!hit) return;
    popupEl.innerHTML = '';
    popupEl.hidden = false;
    const left = U.el('div', {}, [
      U.el('strong', { style: 'color:var(--primary); font-size:0.95rem;', text: hit.word }),
      hit.pos ? U.el('span', { class: 'badge badge-primary', style: 'margin-left:8px;', text: hit.pos }) : null,
      U.el('div', { lang: 'hi', style: 'font-weight:700; margin-top:3px;', text: hit.hi + (hit.pronHi ? ' (' + hit.pronHi + ')' : '') }),
      hit.extra ? U.el('div', { style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: hit.extra }) : null
    ]);
    const right = U.el('div', { style: 'display:flex; gap:6px; align-items:center;' }, [
      U.createSpeakButton(hit.word),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '✕', onClick: () => { popupEl.hidden = true; } })
    ]);
    popupEl.appendChild(left);
    popupEl.appendChild(right);
  }

  function renderSubtopic(sub, topicIndex, subIndex, chapterId, onWordTap) {
    const U = global.GrammarUtils;
    const card = U.el('article', { class: 'subtopic-card', id: 'sub-' + sub.id });

    const head = U.el('div', { class: 'subtopic-header' });
    head.appendChild(U.bilingualHeading('h4', {
      en: (topicIndex + 1) + '.' + (subIndex + 1) + ' ' + sub.title.en,
      hi: sub.title.hi
    }));
    head.appendChild(U.el('span', {
      class: 'badge ' + (sub.coverageStatus === 'complete' ? 'badge-success' : 'badge-warn'),
      text: (sub.coverageStatus || 'complete').toUpperCase()
    }));
    card.appendChild(head);

    const readItems = [];
    if (sub.whatItIs) {
      const defP = U.semanticPanel('definition', 'What It Is', 'यह क्या है', 'book', U.bilingualPair(sub.whatItIs));
      card.appendChild(defP);
      readItems.push({ text: sub.whatItIs.en, element: defP });
    }
    if (sub.whyItMatters) {
      const whyP = U.semanticPanel('tip', 'Why It Matters & When Used', 'यह क्यों महत्वपूर्ण है और कब उपयोग होता है', 'info', [
        U.bilingualPair(sub.whyItMatters),
        sub.whereUsed ? U.bilingualPair(sub.whereUsed) : null
      ]);
      card.appendChild(whyP);
      readItems.push({ text: sub.whyItMatters.en, element: whyP });
    }
    if (sub.howItWorks) {
      const ruleP = U.semanticPanel('rule', 'How It Works & Rules', 'यह कैसे काम करता है और नियम', 'spark', [
        U.bilingualPair(sub.howItWorks),
        sub.formula ? U.el('div', { class: 'formula-box', text: U.expandShortFormsText(sub.formula) }) : null,
        sub.formationRules ? U.bilingualPair(sub.formationRules) : null
      ]);
      card.appendChild(ruleP);
      readItems.push({ text: sub.howItWorks.en, element: ruleP });
    }
    if (sub.contrast || sub.exceptions) {
      card.appendChild(U.semanticPanel('warning', 'Contrast & Exceptions', 'अंतर और अपवाद', 'warning', [
        sub.contrast ? U.bilingualPair(sub.contrast) : null,
        sub.exceptions ? U.bilingualPair(sub.exceptions) : null
      ]));
    }
    if (Array.isArray(sub.examples) && sub.examples.length) {
      const exList = U.el('div', { style: 'margin-top:10px;' });
      exList.appendChild(U.el('h5', { text: 'Examples / उदाहरण (' + sub.examples.length + ')' }));
      sub.examples.forEach((ex, i) => {
        const exPanel = U.el('div', { class: 'panel panel-example' });
        const topRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;' });
        topRow.appendChild(U.el('span', { class: 'badge', text: 'Example ' + (i + 1) + (ex.level ? ' • ' + ex.level : '') }));
        const actWrap = U.el('div', { style: 'display:inline-flex; flex-wrap:wrap; align-items:center; gap:6px;' }, [
          U.createBilingualAudioCell(ex.en, ex.hi || ''),
          U.createBookmarkBtn({
            id: 'ex:' + chapterId + ':' + sub.id + ':' + i,
            chapterId: chapterId,
            titleEn: U.stripTokenMarkup(ex.en),
            titleHi: ex.hi || '',
            type: 'chapter',
            route: '#/chapter/' + chapterId + '?section=rules'
          })
        ]);
        topRow.appendChild(actWrap);
        exPanel.appendChild(topRow);
        exPanel.appendChild(U.bilingualPair({ en: ex.en, hi: ex.hi }, {
          highlightFn: (node, txt, exp) => (U.renderInteractiveSentence ? U.renderInteractiveSentence(node, txt, exp, onWordTap) : U.renderTokenizedText(node, txt, exp))
        }));
        if (ex.note) {
          const noteEl = U.bilingualPair(ex.note);
          noteEl.style.marginTop = '6px';
          noteEl.style.fontSize = '0.9em';
          exPanel.appendChild(noteEl);
        }
        exList.appendChild(exPanel);
        readItems.push({ text: ex.en, element: exPanel });
      });
      card.appendChild(exList);
    }

    if (readItems.length) {
      const readBarWrap = U.el('div', { style: 'margin-bottom:12px;' });
      readBarWrap.appendChild(U.createReadAlongBar(readItems, 'Read Subtopic Aloud'));
      card.insertBefore(readBarWrap, head.nextSibling);
    }

    if (sub.formula || (sub.quickRecall && sub.quickRecall.en)) {
      const stripParts = [];
      if (sub.formula) stripParts.push('📐 Formula: ' + U.expandShortFormsText(sub.formula));
      if (sub.quickRecall && sub.quickRecall.en) stripParts.push('⚡ Key Point: ' + sub.quickRecall.en);
      card.insertBefore(U.el('div', { class: 'subtopic-key-strip', text: stripParts.join('   |   ') }), head.nextSibling);
    }

    if (sub.commonError) {
      card.appendChild(U.semanticPanel('mistake', 'Common Error & Fix', 'सामान्य गलती और सुधार', 'warning', [
        U.el('p', {}, [U.el('strong', { text: 'Incorrect: ' }), U.el('span', { style: 'text-decoration:line-through;', text: sub.commonError.wrong })]),
        U.el('p', {}, [U.el('strong', { text: 'Correct: ' }), U.el('span', { text: sub.commonError.right })]),
        U.bilingualPair(sub.commonError.reason)
      ]));
    }

    if (sub.quickCheck && sub.quickCheck.length) {
      const det = U.el('details', { class: 'accordion-item' });
      det.appendChild(U.el('summary', {}, [
        U.el('span', { text: 'Independent Check (' + sub.quickCheck.length + ' questions) / स्व-जाँच' }),
        U.el('span', { class: 'badge badge-primary', text: 'Open' })
      ]));
      const body = U.el('div', { class: 'accordion-body' });
      sub.quickCheck.forEach((q) => {
        body.appendChild(global.GrammarActivityEngine.renderQuestionItem(q, chapterId));
      });
      det.appendChild(body);
      card.appendChild(det);
    }

    // Instant 1-Click Micro-Check right inside every subtopic
    if ((sub.quickCheck && sub.quickCheck.length) || sub.commonError) {
      const mcBox = U.el('div', { class: 'micro-check-box no-print' });
      const mcq = sub.quickCheck && sub.quickCheck.find((q) => q && q.options && q.options.length >= 2);
      const qPrompt = mcq
        ? mcq.prompt.en
        : ('Quick Micro-Check: Which sentence is grammatically correct?');
      const opts = mcq
        ? mcq.options.slice(0, 2).concat(mcq.options.includes(mcq.answer) && mcq.options.slice(0, 2).includes(mcq.answer) ? [] : [mcq.answer]).slice(0, 2)
        : [sub.commonError.right, sub.commonError.wrong];
      const correctAns = mcq ? mcq.answer : sub.commonError.right;
      const reasonHi = mcq
        ? ((mcq.explanation && (mcq.explanation.hi || mcq.explanation.en)) || 'सही नियम लागू किया गया।')
        : ((sub.commonError.reason && (sub.commonError.reason.hi || sub.commonError.reason.en)) || 'सही संरचना का चयन करें।');

      mcBox.appendChild(U.el('div', { style: 'font-size:0.82rem; font-weight:700; margin-bottom:6px; color:var(--primary);', text: '⚡ Micro-Check / तुरंत जाँचें: ' + qPrompt }));
      const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
      const fbLine = U.el('div', { style: 'font-size:0.8rem; margin-top:6px; font-weight:600;', hidden: true });
      U.shuffleArray(opts).forEach((optText) => {
        const b = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: optText });
        b.addEventListener('click', () => {
          const ok = optText === correctAns;
          fbLine.hidden = false;
          fbLine.style.color = ok ? 'var(--success-text)' : 'var(--error-text)';
          fbLine.textContent = (ok ? '✓ Correct! ' : '✗ Correct: "' + correctAns + '" — ') + reasonHi;
        });
        btnRow.appendChild(b);
      });
      mcBox.appendChild(btnRow);
      mcBox.appendChild(fbLine);
      card.appendChild(mcBox);
    }

    if (sub.quickRecall) {
      card.appendChild(U.semanticPanel('tip', 'Quick Recall Cue', 'त्वरित पुनरावृत्ति संकेत', 'spark',
        U.bilingualPair(sub.quickRecall)));
    }

    return card;
  }

  async function renderChapterPage(container, chapterId, targetSection) {
    const U = global.GrammarUtils;
    container.innerHTML = '';
    container.appendChild(U.el('div', { class: 'card' }, [
      U.el('h2', { text: 'Loading chapter... / अध्याय लोड हो रहा है...' })
    ]));

    const ch = await global.GrammarCurriculum.getChapterFull(chapterId);
    if (!ch) {
      container.innerHTML = '';
      container.appendChild(U.semanticPanel('mistake', 'Chapter Not Found', 'अध्याय नहीं मिला', 'warning', [
        U.bilingualPair({ en: 'Could not find chapter "' + chapterId + '".', hi: 'यह अध्याय उपलब्ध नहीं है।' }),
        U.el('a', { href: '#/curriculum', class: 'btn btn-primary', text: 'Browse Curriculum / पाठ्यक्रम देखें', style: 'margin-top:10px;' })
      ]));
      return;
    }

    activeChapterForHL = ch.id;
    global.GrammarProgress.setCurrentChapter(ch.id, targetSection || '');
    const { prev, next } = global.GrammarCurriculum.getAdjacentChapters(ch.id);
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const bandObj = meta.bands.find((b) => b.id === ch.band) || { label: 'Band ' + ch.band };
    const isCompleted = global.GrammarProgress.isChapterCompleted(ch.id);
    const isBookmarked = global.GrammarProgress.isBookmarked('ch:' + ch.id);

    container.innerHTML = '';

    // Breadcrumbs
    const crumbs = U.el('nav', { class: 'breadcrumbs', 'aria-label': 'Breadcrumb' });
    crumbs.appendChild(U.el('a', { href: '#/home', text: 'Home' }));
    crumbs.appendChild(U.el('span', { text: '›' }));
    crumbs.appendChild(U.el('a', { href: '#/curriculum', text: 'Stage ' + ch.stage }));
    crumbs.appendChild(U.el('span', { text: '›' }));
    crumbs.appendChild(U.el('span', { text: 'Chapter ' + ch.number + ': ' + ch.title.en }));
    container.appendChild(crumbs);

    // 25-Section Index Definition
    const tocItems = [
      { id: 'header', num: 1, en: 'Chapter Overview', hi: 'अध्याय परिचय' },
      { id: 'intro', num: 3, en: 'Quick Introduction', hi: 'त्वरित भूमिका' },
      { id: 'prereq', num: 4, en: 'Prerequisite Check', hi: 'पूर्व-ज्ञान जाँच' },
      { id: 'core', num: 5, en: 'Core Lessons (Topics)', hi: 'मुख्य पाठ (क्रमवार)' },
      { id: 'rules', num: 6, en: 'Definitions & Rules', hi: 'परिभाषाएँ और नियम' },
      { id: 'forms', num: 7, en: 'Forms & Structures', hi: 'रूप और संरचना' },
      { id: 'visual', num: 8, en: 'Visual Diagrams', hi: 'दृश्य आरेख (SVG)' },
      { id: 'examples', num: 9, en: 'Bilingual Examples', hi: 'द्विभाषी उदाहरण' },
      { id: 'analysis', num: 10, en: 'Example Analysis', hi: 'उदाहरण विश्लेषण' },
      { id: 'mistakes', num: 11, en: 'Common Mistakes', hi: 'सामान्य गलतियाँ' },
      { id: 'contrast', num: 12, en: 'English vs Hindi', hi: 'अंग्रेज़ी बनाम हिंदी' },
      { id: 'guided', num: 13, en: 'Guided Practice', hi: 'मार्गदर्शित अभ्यास' },
      { id: 'simulation', num: 14, en: 'Interactive Simulation', hi: 'इंटरैक्टिव प्रयोग' },
      { id: 'mindmap', num: 15, en: 'Mind Map', hi: 'माइंड मैप' },
      { id: 'roadmap', num: 16, en: 'Learning Roadmap', hi: 'अध्ययन रोडमैप' },
      { id: 'flashcards', num: 17, en: 'Flashcards', hi: 'फ़्लैशकार्ड' },
      { id: 'practice', num: 18, en: 'Practice Zone', hi: 'अभ्यास क्षेत्र' },
      { id: 'test', num: 19, en: 'Chapter Test', hi: 'अध्याय परीक्षा' },
      { id: 'summary', num: 20, en: 'Chapter Summary', hi: 'सारांश' },
      { id: 'memory', num: 21, en: 'Remember Faster / Tricks', hi: 'जल्दी याद करें' },
      { id: 'exam', num: 22, en: 'Exam Cheat Sheet', hi: 'परीक्षा चीट शीट' },
      { id: 'faq', num: 23, en: 'FAQ (Frequently Asked Questions)', hi: 'सामान्य प्रश्न' },
      { id: 'challenge', num: 24, en: 'Further Challenge', hi: 'अगली चुनौती' },
      { id: 'complete', num: 25, en: 'Complete & Notes', hi: 'पूर्ण करें और नोट्स' }
    ];

    const shell = U.el('div', { class: 'chapter-shell' });

    // Sticky Sidebar: Section 2 (Chapter Index / Contents)
    const sidebar = U.el('aside', { class: 'chapter-sidebar', id: 'sec-toc', 'aria-label': 'Chapter table of contents' });
    sidebar.appendChild(U.bilingualHeading('h3', { en: '2. Chapter Index', hi: 'अध्याय सूची' }));
    const tocList = U.el('ul', { class: 'chapter-toc-list' });
    tocItems.forEach((t) => {
      const a = U.el('a', {
        href: '#/chapter/' + ch.id + '?section=' + t.id,
        class: 'toc-link' + (targetSection === t.id ? ' is-active' : ''),
        onClick: (e) => {
          e.preventDefault();
          const elTarget = document.getElementById('sec-' + t.id);
          if (elTarget) elTarget.scrollIntoView({ behavior: 'smooth' });
          tocList.querySelectorAll('.toc-link').forEach((l) => l.classList.remove('is-active'));
          a.classList.add('is-active');
          try { localStorage.setItem('gs_ch_last_sec_' + ch.id, t.id); } catch (_) {}
        }
      }, [
        U.el('span', { text: t.num + '. ' + t.en }),
        U.el('span', { lang: 'hi', style: 'font-size:0.74rem; color:var(--text-muted);', text: t.hi })
      ]);
      tocList.appendChild(U.el('li', {}, a));
    });
    sidebar.appendChild(tocList);

    const printBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline btn-block no-print',
      style: 'margin-top:12px;',
      onClick: () => window.print()
    }, [U.iconSvg('printer', 15), U.el('span', { text: 'Print Chapter / प्रिंट करें' })]);
    sidebar.appendChild(printBtn);

    const worksheetBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-secondary btn-block no-print',
      style: 'margin-top:8px;',
      onClick: () => openWorksheetModal(ch)
    }, [U.iconSvg('printer', 15), U.el('span', { text: 'Print Worksheet + Key / प्रश्नावली' })]);
    sidebar.appendChild(worksheetBtn);

    const mainCol = U.el('div', { class: 'chapter-main' });

    // 1. Chapter Header
    const headerSec = U.el('section', { class: 'chapter-section', id: 'sec-header' });
    const badgeRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
    badgeRow.appendChild(U.el('span', { class: 'badge badge-primary', text: 'Chapter ' + ch.number }));
    badgeRow.appendChild(U.el('span', { class: 'badge badge-secondary', text: 'Stage ' + ch.stage }));
    badgeRow.appendChild(U.el('span', { class: 'badge', text: bandObj.label }));
    badgeRow.appendChild(U.el('span', { class: 'badge', text: 'Difficulty: ' + ch.difficulty }));
    badgeRow.appendChild(U.el('span', { class: 'badge', text: '~' + ch.estimatedMinutes + ' minutes' }));
    if (isCompleted) badgeRow.appendChild(U.el('span', { class: 'badge badge-success', text: 'Completed / पूर्ण' }));
    headerSec.appendChild(badgeRow);

    headerSec.appendChild(U.bilingualHeading('h1', { en: ch.title.en, hi: ch.title.hi }));

    const headerActions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:12px 0;' });
    const bmBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (isBookmarked ? 'btn-primary' : 'btn-outline'),
      onClick: () => {
        const added = global.GrammarProgress.toggleBookmark({
          id: 'ch:' + ch.id,
          chapterId: ch.id,
          titleEn: 'Chapter ' + ch.number + ': ' + ch.title.en,
          titleHi: ch.title.hi,
          type: 'chapter'
        });
        bmBtn.className = 'btn btn-sm ' + (added ? 'btn-primary' : 'btn-outline');
        bmBtn.querySelector('span:last-child').textContent = added ? 'Bookmarked / सहेजा गया' : 'Bookmark / बुकमार्क करें';
        U.toast(added ? 'Chapter bookmarked!' : 'Bookmark removed.', 'info');
      }
    }, [U.iconSvg('bookmark', 15), U.el('span', { text: isBookmarked ? 'Bookmarked / सहेजा गया' : 'Bookmark / बुकमार्क करें' })]);
    headerActions.appendChild(bmBtn);
    const accBtn = U.el('button', {
      type: 'button',
      id: 'toggle-accordions-btn',
      class: 'btn btn-sm btn-outline no-print',
      text: 'Expand All Accordions / सभी खोलें',
      onClick: () => {
        const dets = Array.from(mainCol.querySelectorAll('details'));
        if (!dets.length) return;
        const anyClosed = dets.some((d) => !d.open);
        dets.forEach((d) => { d.open = anyClosed; });
        accBtn.textContent = anyClosed ? 'Collapse All Accordions / सभी समेटें' : 'Expand All Accordions / सभी खोलें';
      }
    });
    headerActions.appendChild(accBtn);
    headerSec.appendChild(headerActions);
    headerSec.appendChild(U.el('div', {
      class: 'no-print',
      style: 'font-size:0.74rem; color:var(--text-muted); margin-bottom:8px;',
      text: '⌨️ Laptop Shortcuts: N Next Chapter · P Previous Chapter · S Speak Intro · B Bookmark'
    }));

    // Auto-Save Scroll Bookmark Indicator
    try {
      const savedSecId = localStorage.getItem('gs_ch_last_sec_' + ch.id);
      if (savedSecId && savedSecId !== 'header') {
        const resumeBar = U.el('div', { class: 'no-print', style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:10px;' }, [
          U.el('button', {
            type: 'button',
            id: 'ch-resume-scroll-btn',
            class: 'btn btn-sm btn-primary',
            text: '🔖 Resume Saved Section (#' + savedSecId + ') ↓',
            onClick: () => {
              const target = document.getElementById('sec-' + savedSecId);
              if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
          })
        ]);
        headerSec.appendChild(resumeBar);
      }
    } catch (_) {}

    if (ch.learningOutcomes && ch.learningOutcomes.length) {
      const outBox = U.el('div', { class: 'panel panel-definition' });
      outBox.appendChild(U.el('div', { class: 'panel-label', text: 'Learning Outcomes / सीखने के उद्देश्य' }));
      const ul = U.el('ul');
      ch.learningOutcomes.forEach((lo) => ul.appendChild(U.el('li', {}, U.bilingualPair(lo))));
      outBox.appendChild(ul);
      headerSec.appendChild(outBox);
    }

    // 60-Second At-a-Glance Summary Card (#ch-60s-glance-card)
    const firstSub = (ch.topics && ch.topics[0] && ch.topics[0].subtopics && ch.topics[0].subtopics[0]) || {};
    const firstEx = (ch.examples && ch.examples[0]) || { en: 'Practice daily for fluency.', hi: 'प्रवाह के लिए रोज़ अभ्यास करें।' };
    const glanceFormula = ch.formulaQuick || firstSub.formula || (ch.summaryLine && ch.summaryLine.en) || ch.title.en;
    const glanceSignals = ch.triggers || (Array.isArray(ch.keywords) ? ch.keywords.join(', ') : ch.title.en);
    const glanceCard = U.el('div', { class: 'ch-60s-card', id: 'ch-60s-glance-card' });
    glanceCard.appendChild(U.bilingualHeading('h3', {
      en: '⚡ 60-Second Quick Glance (Fast Understanding Card)',
      hi: '60-सेकंड में पूरा अध्याय समझें (सार + सूत्र + संकेत + उदाहरण)'
    }));
    const gGrid = U.el('div', { class: 'ch-60s-grid' }, [
      U.el('div', { class: 'ch-60s-tile' }, [
        U.el('strong', { style: 'font-size:0.78rem; color:var(--primary);', text: '1. Meaning / यह क्या है' }),
        U.bilingualPair(ch.summaryLine || ch.quickIntro, { noExpand: true })
      ]),
      U.el('div', { class: 'ch-60s-tile' }, [
        U.el('strong', { style: 'font-size:0.78rem; color:var(--primary);', text: '2. Main Formula / मुख्य सूत्र' }),
        U.el('div', { style: 'font-family:var(--font-mono); font-size:0.86rem; font-weight:700; margin-top:4px;', text: U.expandShortFormsText(glanceFormula) })
      ]),
      U.el('div', { class: 'ch-60s-tile' }, [
        U.el('strong', { style: 'font-size:0.78rem; color:var(--primary);', text: '3. Signal Words / पहचान के शब्द' }),
        U.el('div', { style: 'font-size:0.85rem; margin-top:4px; font-weight:600;', text: glanceSignals })
      ]),
      U.el('div', { class: 'ch-60s-tile' }, [
        U.el('strong', { style: 'font-size:0.78rem; color:var(--primary);', text: '4. Key Example / मुख्य उदाहरण' }),
        U.bilingualPair({ en: firstEx.en, hi: firstEx.hi }, { noExpand: true }),
        U.el('div', { style: 'margin-top:4px;' }, [U.createBilingualAudioCell(firstEx.en, firstEx.hi || '')])
      ])
    ]);
    glanceCard.appendChild(gGrid);
    headerSec.appendChild(glanceCard);

    if (global.GrammarChapterEasyAids && typeof global.GrammarChapterEasyAids.renderEasyLearningSuite === 'function') {
      const easySuite = global.GrammarChapterEasyAids.renderEasyLearningSuite(ch, prev, next, mainCol);
      if (easySuite) headerSec.appendChild(easySuite);
    }

    mainCol.appendChild(headerSec);

    // 3 Focus Modes Switcher Bar (#ch-focus-mode-bar) + Flexible PDF-Style Zero-to-Master Tab
    const hasPdfMode = Boolean(global.GrammarPdfLessonMode && typeof global.GrammarPdfLessonMode.hasPdfLesson === 'function' && global.GrammarPdfLessonMode.hasPdfLesson(ch.id));
    const pdfHost = hasPdfMode ? U.el('div', { id: 'ch-pdf-lesson-host', hidden: true }) : null;
    if (hasPdfMode && pdfHost) {
      const renderedPdf = global.GrammarPdfLessonMode.renderPdfLessonPanel(ch, prev, next);
      if (renderedPdf) pdfHost.appendChild(renderedPdf);
    }

    const focusBar = U.el('div', { class: 'ch-focus-bar no-print', id: 'ch-focus-mode-bar' });
    focusBar.appendChild(U.el('span', { style: 'font-size:0.8rem; font-weight:800; color:var(--text-secondary);', text: 'Study Track / पढ़ने का तरीका:' }));
    const FAST_SET = new Set(['sec-header', 'sec-intro', 'sec-rules', 'sec-forms', 'sec-visual', 'sec-examples', 'sec-mistakes', 'sec-contrast', 'sec-exam', 'sec-complete']);
    const PRACTICE_SET = new Set(['sec-header', 'sec-simulation', 'sec-flashcards', 'sec-practice', 'sec-test', 'sec-complete']);
    let syncJumpDrawer = null;
    function applyFocusMode(mode) {
      focusBar.querySelectorAll('.ch-focus-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.focusMode === mode));
      if (pdfHost) pdfHost.hidden = (mode !== 'pdf');
      mainCol.querySelectorAll('.chapter-section').forEach((sec) => {
        if (mode === 'pdf') sec.hidden = (sec.id !== 'sec-header');
        else if (mode === 'full') sec.hidden = false;
        else if (mode === 'fast') sec.hidden = !FAST_SET.has(sec.id);
        else if (mode === 'practice') sec.hidden = !PRACTICE_SET.has(sec.id);
      });
      if (typeof syncJumpDrawer === 'function') syncJumpDrawer();
    }
    const trackList = [
      ['full', '📖 Complete (All 25)'],
      ['fast', '⚡ Fast 5-Min Track'],
      ['practice', '🎯 Practice & Test Only']
    ];
    if (hasPdfMode) trackList.unshift(['pdf', '📚 Easy Zero-to-Master (PDF Style)']);
    trackList.forEach(([fid, flbl]) => {
      const fBtn = U.el('button', {
        type: 'button',
        class: 'ch-focus-btn' + (fid === 'full' ? ' is-active' : ''),
        'data-focus-mode': fid,
        text: flbl,
        onClick: () => applyFocusMode(fid)
      });
      focusBar.appendChild(fBtn);
    });
    mainCol.appendChild(focusBar);
    if (pdfHost) mainCol.appendChild(pdfHost);

    // Auto-select requested focus mode from hash query (?mode=pdf | fast | practice)
    try {
      const reqMode = global.GrammarRouter && global.GrammarRouter.parseHash ? global.GrammarRouter.parseHash().params.mode : '';
      if (reqMode && (reqMode === 'pdf' && hasPdfMode || ['fast', 'practice', 'full'].includes(reqMode))) {
        setTimeout(() => applyFocusMode(reqMode), 0);
      }
    } catch (_) {}

    // 3. Quick Introduction & Chapter Key Points
    const keyPoints = extractChapterKeyPoints(ch);
    const kpBox = U.el('div', { class: 'key-points-box', id: 'ch-key-points-box' });
    const kpHead = U.el('div', { class: 'key-points-head' }, [
      U.bilingualHeading('h3', {
        en: 'Key Points to Remember (' + keyPoints.length + ')',
        hi: 'अध्याय के मुख्य स्मरणीय बिंदु'
      }),
      keyPoints.length ? U.createAudioBar(keyPoints.map((kp, i) => 'Point ' + (i + 1) + ': ' + kp.en).join(' '), 'Listen Key Points') : null
    ]);
    kpBox.appendChild(kpHead);
    const kpGrid = U.el('div', { class: 'key-points-grid' });
    keyPoints.forEach((kp, idx) => {
      const tone = kp.tone || 'indigo';
      const kpCard = U.el('div', { class: 'key-point-card', 'data-kp-tone': tone }, [
        U.el('div', { class: 'kp-card-top' }, [
          U.el('div', { class: 'kp-label-group' }, [
            U.el('span', { class: 'kp-num-circle', text: String(idx + 1) }),
            U.el('span', { class: 'kp-tag-pill', text: kp.tag })
          ]),
          U.createCompactSpeakBtn ? U.createCompactSpeakBtn(kp.en, kp.hi) : U.createSpeakButton(kp.en)
        ]),
        U.bilingualPair({ en: kp.en, hi: kp.hi }, { noExpand: true })
      ]);
      kpGrid.appendChild(kpCard);
    });
    kpBox.appendChild(kpGrid);

    // Key Grammar Terms Glossary Strip (#ch-glossary-strip)
    const termsMatches = U.getMatchingGlossaryTerms ? U.getMatchingGlossaryTerms(ch.title.en + ' ' + ch.quickIntro.en + ' ' + ((ch.keywords || []).join(' '))) : [];
    const glossaryWrap = U.el('div', { id: 'ch-glossary-wrap', style: 'margin-top:10px;' });
    if (termsMatches.length) {
      glossaryWrap.appendChild(U.el('div', { style: 'font-size:0.82rem; font-weight:700; color:var(--primary);', text: '📘 Tap Grammar Terms for Instant Hindi Meaning / व्याकरण शब्दों पर टैप करें:' }));
      const strip = U.el('div', { class: 'glossary-terms-strip', id: 'ch-glossary-strip' });
      const gPopup = U.el('div', { class: 'ch-word-popup', id: 'ch-glossary-popup', hidden: true });
      termsMatches.forEach((tm) => {
        const pill = U.el('button', {
          type: 'button',
          class: 'glossary-term-pill',
          text: tm.key + ' · ' + tm.hiTitle,
          onClick: () => showTapLookupBanner(gPopup, tm.key)
        });
        strip.appendChild(pill);
      });
      glossaryWrap.appendChild(strip);
      glossaryWrap.appendChild(gPopup);
    }

    mainCol.appendChild(makeSection('intro', 3, 'Quick Introduction & Key Points', 'त्वरित भूमिका व मुख्य बिंदु', [
      U.bilingualPair(ch.quickIntro),
      U.el('div', { style: 'margin-top:10px; display:flex; flex-wrap:wrap; align-items:center; gap:8px;' }, [
        U.createAudioBar(ch.quickIntro.en, 'Listen Intro'),
        U.createBilingualAudioCell(ch.quickIntro.en, ch.quickIntro.hi || '')
      ]),
      glossaryWrap,
      kpBox
    ]));

    // 4. Prerequisite Check
    const prereqNodes = [];
    if (ch.prereqCheck) prereqNodes.push(U.bilingualPair(ch.prereqCheck));
    if (ch.prerequisites && ch.prerequisites.length) {
      const linkWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' });
      ch.prerequisites.forEach((pid) => {
        const pm = global.GrammarCurriculum.getChapterMeta(pid);
        if (pm) {
          linkWrap.appendChild(U.el('a', {
            href: '#/chapter/' + pm.id,
            class: 'btn btn-sm btn-outline',
            text: 'Prerequisite: Chapter ' + pm.number + ' — ' + pm.title.en
          }));
        }
      });
      prereqNodes.push(linkWrap);
    } else {
      prereqNodes.push(U.bilingualPair({ en: 'No prior grammar chapter is required — starts cleanly from the basics.', hi: 'इस अध्याय के लिए किसी पूर्व अध्याय की आवश्यकता नहीं है।' }));
    }
    mainCol.appendChild(makeSection('prereq', 4, 'Prerequisite Check', 'पूर्व-ज्ञान जाँच', prereqNodes));

    // 5. Core Explanation (Hierarchical Chapter -> Topic -> Subtopic -> Micro-topic)
    const coreWordPopup = U.el('div', { class: 'ch-word-popup', id: 'ch-core-word-popup', hidden: true });
    const coreNodes = [coreWordPopup];
    (ch.topics || []).forEach((topic, tIdx) => {
      const tWrap = U.el('div', { style: 'margin-bottom:20px;' });
      tWrap.appendChild(U.bilingualHeading('h3', {
        en: 'Topic ' + (tIdx + 1) + ': ' + topic.title.en,
        hi: topic.title.hi
      }));
      if (topic.overview) {
        const ov = U.bilingualPair(topic.overview);
        ov.style.marginBottom = '12px';
        tWrap.appendChild(ov);
      }
      (topic.subtopics || []).forEach((sub, sIdx) => {
        tWrap.appendChild(renderSubtopic(sub, tIdx, sIdx, ch.id, (tok) => showTapLookupBanner(coreWordPopup, tok)));
      });
      coreNodes.push(tWrap);
    });
    mainCol.appendChild(makeSection('core', 5, 'Core Explanation (Topics & Subtopics)', 'मुख्य पाठ (क्रमवार विषय)', coreNodes));

    // 6. Definitions and Rules
    const ruleNodes = (ch.rules || []).map((r) =>
      U.semanticPanel(r.kind || 'rule', r.title.en, r.title.hi, 'book', U.bilingualPair(r.body))
    );
    mainCol.appendChild(makeSection('rules', 6, 'Definitions & Key Rules', 'परिभाषाएँ और प्रमुख नियम', ruleNodes));

    // 7. Forms and Structures
    const formNodes = [];
    if (ch.symbolGuide) formNodes.push(U.semanticPanel('tip', 'Symbol Guide', 'प्रतीक मार्गदर्शिका', 'info', U.bilingualPair(ch.symbolGuide)));
    (ch.tables || []).forEach((tbl) => {
      if (tbl.title) formNodes.push(U.bilingualHeading('h4', tbl.title));
      formNodes.push(renderResponsiveTable(tbl));
    });
    mainCol.appendChild(makeSection('forms', 7, 'Forms, Formulas & Tables', 'रूप, सूत्र और तालिकाएँ', formNodes));

    // 8. Visual Explanation & Multiple Chapter-Specific SVG Infographics
    const diagSpecs = (ch.diagrams || []).map((d) => Object.assign({}, d, { chapter: ch }));
    const existingBuilders = new Set(diagSpecs.map((d) => d.builder));
    [
      {
        builder: 'chapter-concept-infographic',
        caption: {
          en: 'Chapter ' + ch.number + ' Visual Overview & Core Subtopic Pillars',
          hi: 'अध्याय ' + ch.number + ' का दृश्य परिचय व मुख्य उप-विषय स्तंभ'
        }
      },
      {
        builder: 'chapter-rules-contrast-infographic',
        caption: {
          en: 'Chapter ' + ch.number + ' Key Rules, Error Fix & English–Hindi Contrast',
          hi: 'अध्याय ' + ch.number + ' के प्रमुख नियम, त्रुटि सुधार व हिंदी तुलना'
        }
      },
      {
        builder: 'chapter-examples-infographic',
        caption: {
          en: 'Chapter ' + ch.number + ' Examples, Memory Trick & Exam Takeaway',
          hi: 'अध्याय ' + ch.number + ' के उदाहरण, स्मृति युक्ति व परीक्षा बिंदु'
        }
      }
    ].forEach((autoSpec) => {
      if (!existingBuilders.has(autoSpec.builder)) {
        diagSpecs.push(Object.assign({}, autoSpec, { chapter: ch }));
      }
    });
    const diagNodes = diagSpecs.map((d) => global.GrammarDiagrams.renderDiagram(d));
    mainCol.appendChild(makeSection('visual', 8, 'Visual Explanation & Infographics (' + diagNodes.length + ')', 'दृश्य व्याख्या व इन्फ़ोग्राफ़िक्स (SVG)', diagNodes));

    // 9. Examples (with Tap-to-Translate Words + Color Grammar Roles Legend)
    const exWordPopup = U.el('div', { class: 'ch-word-popup', id: 'ch-examples-word-popup', hidden: true });
    const exReadItems = [];
    const exNodes = (ch.examples || []).map((ex, i) => {
      const p = U.el('div', { class: 'panel ' + (ex.polarity === 'negative' ? 'panel-mistake' : 'panel-example') });
      const top = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;' });
      top.appendChild(U.el('span', { class: 'badge', text: (ex.polarity === 'negative' ? 'Contrast / Incorrect: ' : 'Example ') + (i + 1) + (ex.level ? ' (' + ex.level + ')' : '') }));
      top.appendChild(U.el('div', { style: 'display:inline-flex; flex-wrap:wrap; align-items:center; gap:6px;' }, [
        U.createBilingualAudioCell(ex.en, ex.hi || ''),
        U.createBookmarkBtn({
          id: 'ex:' + ch.id + ':main:' + i,
          chapterId: ch.id,
          titleEn: U.stripTokenMarkup(ex.en),
          titleHi: ex.hi || '',
          type: 'chapter',
          route: '#/chapter/' + ch.id + '?section=examples'
        })
      ]));
      p.appendChild(top);
      p.appendChild(U.bilingualPair({ en: ex.en, hi: ex.hi }, {
        highlightFn: (node, txt, exp) => (U.renderInteractiveSentence ? U.renderInteractiveSentence(node, txt, exp, (tok) => showTapLookupBanner(exWordPopup, tok)) : U.renderTokenizedText(node, txt, exp))
      }));
      if (ex.explanation) {
        const note = U.bilingualPair(ex.explanation);
        note.style.marginTop = '8px';
        p.appendChild(note);
      }
      if (ex.polarity !== 'negative') exReadItems.push({ text: ex.en, element: p });
      return p;
    });
    const exSectionContent = [
      U.el('div', { class: 'role-legend-strip no-print' }, [
        U.el('span', { class: 'tok-subj', text: 'Subject / कर्ता' }),
        U.el('span', { class: 'tok-verb', text: 'Verb / क्रिया' }),
        U.el('span', { class: 'tok-mark', text: 'Connector / Preposition' }),
        U.el('span', { style: 'color:var(--text-secondary);', text: '💡 Tap any English word below for instant Hindi meaning!' })
      ]),
      exWordPopup
    ];
    if (exReadItems.length) {
      exSectionContent.push(U.el('div', { style: 'margin-bottom:12px;' }, [U.createReadAlongBar(exReadItems, 'Read Examples Aloud')]));
    }
    exNodes.forEach((n) => exSectionContent.push(n));
    if (ch.examples && ch.examples.length) {
      exSectionContent.push(U.createPronunciationPractice(ch.examples[0].en));
    }
    mainCol.appendChild(makeSection('examples', 9, 'Graded Examples', 'क्रमिक उदाहरण', exSectionContent));

    // 10. Example Analysis
    const analysisNodes = (ch.exampleAnalysis || []).map((ea) => {
      const card = U.el('div', { class: 'subtopic-card' });
      const line = U.el('p', { style: 'font-size:1.05rem; font-weight:700;' });
      U.renderTokenizedText(line, ea.sentence, true);
      card.appendChild(line);
      card.appendChild(U.bilingualPair(ea.breakdown));
      return card;
    });
    mainCol.appendChild(makeSection('analysis', 10, 'Example Analysis', 'उदाहरण विश्लेषण', analysisNodes));

    // 11. Common Mistakes
    const mistakeNodes = (ch.commonMistakes || []).map((cm) =>
      U.semanticPanel('mistake', 'Common Mistake', 'सामान्य गलती', 'warning', [
        U.el('p', {}, [U.el('strong', { text: 'Wrong: ' }), U.el('span', { style: 'text-decoration:line-through;', text: cm.wrong })]),
        U.el('p', {}, [U.el('strong', { text: 'Correct: ' }), U.el('span', { text: cm.right })]),
        U.bilingualPair(cm.reason),
        cm.tip ? U.bilingualPair({ en: 'Tip: ' + cm.tip.en, hi: 'सुझाव: ' + cm.tip.hi }) : null
      ])
    );
    mainCol.appendChild(makeSection('mistakes', 11, 'Common Mistakes & Corrections', 'सामान्य गलतियाँ और सुधार', mistakeNodes));

    // 12. English vs Hindi Comparison + Soch-to-English Pattern Box + 3-Line Daily Dialogue
    const contrastNodes = [
      U.semanticPanel('definition', 'Language Contrast', 'दोनों भाषाओं की तुलना', 'info',
        U.bilingualPair(ch.enVsHi || { en: 'Compare sentence order and word choices carefully.', hi: 'वाक्य क्रम और शब्द प्रयोग की सावधानी से तुलना करें।' }))
    ];
    if (Array.isArray(ch.sochPatterns) && ch.sochPatterns.length) {
      const spPanel = U.el('div', { class: 'subtopic-card', id: 'ch-soch-pattern-box', style: 'margin-top:12px;' });
      spPanel.appendChild(U.bilingualHeading('h4', { en: 'Hindi-to-English Thinking Patterns (हिंदी सोच → अंग्रेज़ी ढाँचा)', hi: 'हिंदी पहचान से तुरंत अंग्रेज़ी वाक्य बनाएँ' }));
      spPanel.appendChild(renderResponsiveTable({
        headers: ['Hindi Signal / पहचान', 'English Formula / ढाँचा', 'Example (EN + HI)'],
        rows: ch.sochPatterns.map((sp) => [
          sp.hiCue,
          sp.enStruct,
          { en: sp.exEn, hi: sp.exHi }
        ])
      }));
      contrastNodes.push(spPanel);
    }
    if (Array.isArray(ch.dialogue) && ch.dialogue.length) {
      const dBox = U.el('div', { class: 'subtopic-card', id: 'ch-dialogue-box', style: 'margin-top:12px; border-left:4px solid var(--secondary);' });
      const dHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;' }, [
        U.bilingualHeading('h4', { en: '3-Line Real-Life Mini Dialogue', hi: 'दैनिक बोलचाल संवाद (अंग्रेज़ी + हिंदी)' }),
        U.createBilingualAudioCell(ch.dialogue.map((dl) => dl.en).join('. '), ch.dialogue.map((dl) => dl.hi || '').join('। '))
      ]);
      dBox.appendChild(dHead);
      ch.dialogue.forEach((dl) => {
        const line = U.el('div', { style: 'padding:8px 10px; margin-bottom:6px; background:var(--bg-surface-2); border-radius:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
          U.el('div', { style: 'flex:1 1 220px;' }, [
            U.el('strong', { style: 'color:var(--primary);', text: dl.speaker + ': ' }),
            U.el('span', { style: 'font-weight:600;', text: dl.en }),
            U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:2px;', text: dl.hi })
          ]),
          U.createBilingualAudioCell(dl.en, dl.hi || '')
        ]);
        dBox.appendChild(line);
      });
      contrastNodes.push(dBox);
    }
    mainCol.appendChild(makeSection('contrast', 12, 'English vs Hindi Comparison', 'अंग्रेज़ी बनाम हिंदी तुलना', contrastNodes));

    // 13. Guided Practice
    const guidedNodes = (ch.guidedPractice || []).map((gp, idx) =>
      U.semanticPanel('success', 'Worked Example ' + (idx + 1), 'हल किया गया उदाहरण ' + (idx + 1), 'check', [
        U.bilingualPair(gp.problem),
        U.bilingualPair(gp.steps)
      ])
    );
    mainCol.appendChild(makeSection('guided', 13, 'Guided Step-by-Step Practice', 'मार्गदर्शित अभ्यास', guidedNodes));

    // 14. Interactive Simulation
    mainCol.appendChild(makeSection('simulation', 14, 'Interactive Simulation', 'इंटरैक्टिव प्रयोग', [
      global.GrammarSimulations.renderSimulation(ch.simulation)
    ]));

    // 15. Mind Map
    const mindNodes = [];
    if (ch.mindMapDiagram) mindNodes.push(global.GrammarDiagrams.renderDiagram(ch.mindMapDiagram));
    if (ch.mindMapSummary) mindNodes.push(U.bilingualPair(ch.mindMapSummary));
    mainCol.appendChild(makeSection('mindmap', 15, 'Concept Mind Map', 'अवधारणा माइंड मैप', mindNodes));

    // 16. Learning Roadmap
    const roadNodes = [
      U.bilingualPair({
        en: 'Previous: ' + (prev ? 'Chapter ' + prev.number + ' — ' + prev.title.en : 'Course Start') + '  →  Current: Chapter ' + ch.number + ' — ' + ch.title.en + '  →  Next: ' + (next ? 'Chapter ' + next.number + ' — ' + next.title.en : 'Course Completion'),
        hi: 'पिछला: ' + (prev ? prev.title.hi : 'शुरुआत') + '  →  वर्तमान: ' + ch.title.hi + '  →  अगला: ' + (next ? next.title.hi : 'समापन')
      }),
      global.GrammarDiagrams.renderDiagram({ builder: 'roadmap-stages', caption: { en: 'Full 6-stage learning progression', hi: '6-चरणीय पूर्ण अध्ययन मार्ग' } })
    ];
    mainCol.appendChild(makeSection('roadmap', 16, 'Learning Roadmap', 'अध्ययन रोडमैप', roadNodes));

    // 17. Flashcards
    mainCol.appendChild(makeSection('flashcards', 17, 'Chapter Flashcards', 'फ़्लैशकार्ड', [
      global.GrammarFlashcards.renderFlashcards(ch.flashcards || [], ch.id)
    ]));

    // 18. Practice Zone
    mainCol.appendChild(makeSection('practice', 18, 'Practice Zone', 'अभ्यास क्षेत्र', [
      global.GrammarActivityEngine.renderActivitySet(ch.activities || [], ch.id, false)
    ]));

    // 19. Chapter Test
    mainCol.appendChild(makeSection('test', 19, 'Chapter Test', 'अध्याय परीक्षा', [
      U.bilingualPair({
        en: 'Answer all questions below and check each item. Practice/test scores track your personal mastery and are not an official certification.',
        hi: 'नीचे दिए गए सभी प्रश्नों के उत्तर दें और जाँचें। यह स्कोर आपकी व्यक्तिगत प्रगति के लिए है, कोई आधिकारिक प्रमाणपत्र नहीं।'
      }),
      global.GrammarActivityEngine.renderActivitySet(ch.chapterTest || [], ch.id, true)
    ]));

    // 20. Chapter Summary
    const sumUl = U.el('ul');
    (ch.summary || []).forEach((s) => sumUl.appendChild(U.el('li', {}, U.bilingualPair(s))));
    const summaryAudioText = (ch.summary || []).map((s) => s.en).join(' ');
    mainCol.appendChild(makeSection('summary', 20, 'Chapter Summary', 'अध्याय सारांश', [
      sumUl,
      summaryAudioText ? U.el('div', { style: 'margin-top:10px;' }, [U.createAudioBar(summaryAudioText, 'Listen Summary')]) : null
    ]));

    // 21. Memory / Revision Sheet ("Remember Faster / जल्दी याद करें")
    const memNodes = [];
    (ch.memoryNotes || []).forEach((m) => {
      memNodes.push(U.semanticPanel('tip', 'Memory Trick / Mnemonic', 'जल्दी याद रखने की युक्ति', 'spark', [
        U.bilingualPair(m.cue),
        U.bilingualPair({ en: 'Helps remember: ' + m.helpsRemember.en, hi: 'क्या याद रखने में मदद: ' + m.helpsRemember.hi }),
        m.example ? U.bilingualPair({ en: 'Applied example: ' + m.example.en, hi: 'उदाहरण: ' + m.example.hi }) : null,
        m.limits ? U.bilingualPair({ en: 'Limits / Exceptions: ' + m.limits.en, hi: 'सीमाएँ / अपवाद: ' + m.limits.hi }) : null
      ]));
    });
    const intervals = global.GrammarSettings.getSettings().revisionIntervals || [0, 1, 3, 7, 14];
    memNodes.push(U.semanticPanel('rule', 'Remember Faster: Suggested Spaced Revision', 'जल्दी याद करें: पुनरावृत्ति अनुसूची', 'repeat', [
      U.bilingualPair({
        en: 'Recommended review days after learning: Day ' + intervals.join(', Day ') + ' (customizable in Settings; adjust to your own pace).',
        hi: 'सुझाए गए पुनरावृत्ति अंतराल: दिन ' + intervals.join(', दिन ') + ' (आप इसे Settings में बदल सकते हैं)।'
      })
    ]));
    mainCol.appendChild(makeSection('memory', 21, 'Remember Faster & Memory Tricks', 'जल्दी याद करें और स्मृति युक्तियाँ', memNodes));

    // 22. Exam Cheat Sheet
    const examNodes = [
      U.semanticPanel('exam', 'Exam Preparation Note', 'परीक्षा तैयारी नोट', 'info',
        U.bilingualPair({
          en: 'Exam formats vary across schools, boards, universities, and countries. Focus on accurate usage rather than rote shortcuts.',
          hi: 'परीक्षा का प्रारूप स्कूल, बोर्ड और विश्वविद्यालय के अनुसार अलग हो सकता है। रटने के बजाय सही प्रयोग समझें।'
        }))
    ];
    (ch.examSheet || []).forEach((es) => {
      examNodes.push(U.semanticPanel('exam', 'Exam Point', 'परीक्षा बिंदु', 'spark', U.bilingualPair(es)));
    });
    mainCol.appendChild(makeSection('exam', 22, 'Exam Cheat Sheet', 'परीक्षा चीट शीट', examNodes));

    // 23. Frequently Asked Questions
    const faqNodes = (ch.faqs || []).map((fq) => {
      const det = U.el('details', { class: 'accordion-item' });
      det.appendChild(U.el('summary', {}, [
        U.bilingualPair(fq.q),
        U.el('span', { class: 'badge badge-primary', text: 'Answer' })
      ]));
      det.appendChild(U.el('div', { class: 'accordion-body' }, U.bilingualPair(fq.a)));
      return det;
    });
    mainCol.appendChild(makeSection('faq', 23, 'Frequently Asked Questions', 'अक्सर पूछे जाने वाले प्रश्न', faqNodes));

    // 24. Further Challenge
    mainCol.appendChild(makeSection('challenge', 24, 'Further Challenge', 'अगली चुनौती', [
      U.semanticPanel('rose', 'Advanced / Optional Challenge', 'उच्च स्तरीय चुनौती', 'spark',
        U.bilingualPair(ch.furtherChallenge || { en: 'Write 5 original English sentences using this chapter’s rules and translate them into natural Hindi.', hi: 'इस अध्याय के नियमों का उपयोग करके 5 नए अंग्रेज़ी वाक्य लिखें और उनका हिंदी अनुवाद करें।' }))
    ]));

    // 25. Mark Complete / Personal Notes / Previous-Next
    const progressData = global.GrammarProgress.getProgress();
    const savedNote = progressData.notes[ch.id] || '';
    let noteColor = (progressData.noteColors && progressData.noteColors[ch.id]) || 'indigo';

    const noteCardWrap = U.el('div', { class: 'note-card note-color-' + noteColor });
    const noteTa = U.el('textarea', {
      class: 'textarea-field',
      placeholder: 'Write your personal study notes for this chapter / इस अध्याय के अपने नोट्स लिखें...',
      'aria-label': 'Personal chapter notes'
    });
    noteTa.value = savedNote;

    const colorOptions = [
      { key: 'indigo', label: 'Indigo', dot: '#3b5bdb' },
      { key: 'teal', label: 'Teal', dot: '#0ca678' },
      { key: 'amber', label: 'Amber', dot: '#d97706' },
      { key: 'violet', label: 'Violet', dot: '#7048e8' },
      { key: 'emerald', label: 'Emerald', dot: '#2f9e44' },
      { key: 'rose', label: 'Rose', dot: '#c2255c' }
    ];
    const picker = U.el('div', { class: 'note-color-picker', role: 'group', 'aria-label': 'Choose note colour theme' });
    colorOptions.forEach((opt) => {
      const chip = U.el('button', {
        type: 'button',
        class: 'color-chip' + (noteColor === opt.key ? ' is-selected' : ''),
        onClick: () => {
          noteColor = opt.key;
          noteCardWrap.className = 'note-card note-color-' + noteColor;
          picker.querySelectorAll('.color-chip').forEach((c) => c.classList.remove('is-selected'));
          chip.classList.add('is-selected');
        }
      }, [
        U.el('span', { class: 'color-dot', style: 'background:' + opt.dot + ';' }),
        U.el('span', { text: opt.label })
      ]);
      picker.appendChild(chip);
    });

    const saveNoteBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Save Personal Note / नोट सहेजें',
      onClick: () => {
        global.GrammarProgress.saveNote(ch.id, noteTa.value, noteColor);
        U.toast('Personal note saved locally! / नोट सहेजा गया!', 'success');
      }
    });
    const exportHtmlBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-secondary',
      text: 'Download Notes (.html) / नोट्स डाउनलोड',
      onClick: () => downloadChapterNotesHtml(ch, noteTa.value, noteColor)
    });
    noteCardWrap.appendChild(U.el('label', { text: 'My Notes for This Chapter / इस अध्याय के मेरे नोट्स:', style: 'display:block; font-weight:700; margin-bottom:4px;' }));
    noteCardWrap.appendChild(picker);
    noteCardWrap.appendChild(noteTa);
    noteCardWrap.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [saveNoteBtn, exportHtmlBtn]));

    const completeBtn = U.el('button', {
      type: 'button',
      class: 'btn ' + (isCompleted ? 'btn-secondary' : 'btn-primary'),
      text: isCompleted ? 'Completed ✓ (Click to Unmark)' : 'Mark Chapter Complete / अध्याय पूर्ण चिह्नित करें',
      onClick: () => {
        const nowDone = !global.GrammarProgress.isChapterCompleted(ch.id);
        global.GrammarProgress.markChapterComplete(ch.id, nowDone);
        completeBtn.className = 'btn ' + (nowDone ? 'btn-secondary' : 'btn-primary');
        completeBtn.textContent = nowDone ? 'Completed ✓ (Click to Unmark)' : 'Mark Chapter Complete / अध्याय पूर्ण चिह्नित करें';
        U.toast(nowDone ? 'Chapter marked complete!' : 'Chapter marked incomplete.', 'success');
      }
    });

    const bottomNav = U.el('div', { class: 'chapter-bottom-nav', style: 'display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; margin-top:16px;' });
    if (prev) {
      bottomNav.appendChild(U.el('a', { href: '#/chapter/' + prev.id, class: 'btn btn-outline' }, [
        U.iconSvg('arrowLeft', 16),
        U.el('span', { text: 'Previous: Chapter ' + prev.number })
      ]));
    } else {
      bottomNav.appendChild(U.el('span'));
    }
    if (next) {
      bottomNav.appendChild(U.el('a', { href: '#/chapter/' + next.id, class: 'btn btn-primary' }, [
        U.el('span', { text: 'Next: Chapter ' + next.number + ' — ' + next.title.en }),
        U.iconSvg('arrowRight', 16)
      ]));
    }

    mainCol.appendChild(makeSection('complete', 25, 'Complete & Personal Notes', 'पूर्ण करें और व्यक्तिगत नोट्स', [
      U.el('div', { style: 'margin-bottom:12px;' }, [completeBtn]),
      noteCardWrap,
      bottomNav
    ]));

    shell.appendChild(sidebar);
    shell.appendChild(mainCol);
    container.appendChild(shell);

    // Floating Mobile / Focus-Mode Section Jump Drawer
    const secEls = Array.from(mainCol.querySelectorAll('.chapter-section[id]'));
    if (secEls.length) {
      const tocBySecId = {};
      tocItems.forEach((t) => { tocBySecId['sec-' + t.id] = t; });

      const countPill = U.el('span', { class: 'sj-count', text: '1/' + secEls.length });
      const jumpBtn = U.el('button', {
        type: 'button',
        id: 'floating-section-jump',
        class: 'floating-section-jump no-print',
        'aria-expanded': 'false',
        'aria-controls': 'section-jump-sheet',
        'aria-label': 'Open chapter sections index'
      }, [
        U.iconSvg('list', 14),
        U.el('span', { class: 'sj-label', text: 'Sections' }),
        countPill
      ]);

      const jumpSheet = U.el('div', {
        id: 'section-jump-sheet',
        class: 'section-jump-sheet no-print',
        role: 'dialog',
        'aria-label': 'Jump to chapter section',
        hidden: true
      });

      function closeJumpSheet() {
        jumpSheet.hidden = true;
        jumpBtn.setAttribute('aria-expanded', 'false');
      }

      const sheetHead = U.el('div', { class: 'section-jump-head' }, [
        U.el('span', { text: 'Chapter Sections / अध्याय भाग' }),
        U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          'aria-label': 'Close sections drawer',
          text: '✕',
          onClick: closeJumpSheet
        })
      ]);
      jumpSheet.appendChild(sheetHead);

      const quickStrip = U.el('div', { class: 'section-jump-quick' });
      const quickMap = [];
      [
        ['sec-header', 'Top'],
        ['sec-rules', 'Rules'],
        ['sec-examples', 'Examples'],
        ['sec-mistakes', 'Mistakes'],
        ['sec-practice', 'Quiz'],
        ['sec-test', 'Test']
      ].forEach(([secId, qLabel]) => {
        const targetSecEl = mainCol.querySelector('#' + secId);
        if (!targetSecEl) return;
        const qBtn = U.el('button', {
          type: 'button',
          class: 'section-jump-qchip',
          text: qLabel,
          onClick: () => {
            closeJumpSheet();
            targetSecEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
        quickStrip.appendChild(qBtn);
        quickMap.push({ btn: qBtn, secEl: targetSecEl });
      });
      if (quickMap.length) jumpSheet.appendChild(quickStrip);

      const linkList = U.el('div', { class: 'section-jump-list' });
      const linkEntries = secEls.map((secEl, idx) => {
        const meta = tocBySecId[secEl.id];
        const numEl = secEl.querySelector('.section-num');
        const numText = meta ? String(meta.num) : (numEl ? numEl.textContent.trim() : String(idx + 1));
        let titleEn = meta ? meta.en : '';
        let titleHi = meta ? meta.hi : '';
        if (!titleEn) {
          const hEl = secEl.querySelector('h2, h1');
          const raw = hEl ? hEl.textContent.trim().replace(/\s+/g, ' ') : ('Section ' + (idx + 1));
          const cleanRaw = (numEl && raw.startsWith(numText)) ? raw.slice(numText.length).trim() : raw;
          const parts = cleanRaw.split('—');
          titleEn = (parts[0] || cleanRaw).trim();
          titleHi = (parts[1] || '').trim();
        }
        const item = U.el('button', {
          type: 'button',
          class: 'section-jump-link' + (idx === 0 ? ' is-active' : ''),
          'data-sec-id': secEl.id,
          onClick: () => {
            closeJumpSheet();
            secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, [
          U.el('span', { class: 'section-jump-num', text: numText }),
          U.el('span', { class: 'section-jump-texts' }, [
            U.el('span', { class: 'section-jump-en', text: titleEn }),
            titleHi ? U.el('span', { lang: 'hi', class: 'section-jump-hi', text: titleHi }) : null
          ])
        ]);
        linkList.appendChild(item);
        return { secEl: secEl, item: item };
      });
      jumpSheet.appendChild(linkList);

      let activeSecId = secEls[0].id;
      function updateActiveSectionFromScroll() {
        if (!document.contains(jumpBtn)) return false;
        const visible = linkEntries.filter((e) => !e.secEl.hidden);
        if (!visible.length) return true;
        const threshold = 110;
        let currentIdx = 0;
        for (let i = 0; i < visible.length; i += 1) {
          const top = visible[i].secEl.getBoundingClientRect().top;
          if (top <= threshold) currentIdx = i;
          else break;
        }
        activeSecId = visible[currentIdx].secEl.id;
        countPill.textContent = (currentIdx + 1) + '/' + visible.length;
        visible.forEach((e, i) => e.item.classList.toggle('is-active', i === currentIdx));
        const activeTargetShort = activeSecId.replace(/^sec-/, '');
        tocList.querySelectorAll('.toc-link').forEach((lnk) => {
          const href = lnk.getAttribute('href') || '';
          lnk.classList.toggle('is-active', href.endsWith('section=' + activeTargetShort));
        });
        return true;
      }

      syncJumpDrawer = function () {
        linkEntries.forEach((e) => { e.item.hidden = e.secEl.hidden; });
        quickMap.forEach((q) => { q.btn.hidden = q.secEl.hidden; });
        updateActiveSectionFromScroll();
      };

      let scrollTicking = false;
      function onWinScroll() {
        if (!document.contains(jumpBtn)) {
          window.removeEventListener('scroll', onWinScroll);
          return;
        }
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          scrollTicking = false;
          updateActiveSectionFromScroll();
        });
      }
      window.addEventListener('scroll', onWinScroll, { passive: true });
      updateActiveSectionFromScroll();

      function onDocOutsideClick(ev) {
        if (!document.contains(jumpSheet)) {
          document.removeEventListener('click', onDocOutsideClick);
          return;
        }
        if (jumpSheet.hidden) return;
        if (ev.target && (jumpSheet.contains(ev.target) || jumpBtn.contains(ev.target))) return;
        closeJumpSheet();
      }
      function onDocKeydown(ev) {
        if (!document.contains(jumpSheet)) {
          document.removeEventListener('keydown', onDocKeydown);
          return;
        }
        if (ev.key === 'Escape' && !jumpSheet.hidden) {
          closeJumpSheet();
          jumpBtn.focus();
        }
      }
      document.addEventListener('click', onDocOutsideClick);
      document.addEventListener('keydown', onDocKeydown);

      jumpBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const willOpen = jumpSheet.hidden;
        jumpSheet.hidden = !willOpen;
        jumpBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) {
          const curLink = linkList.querySelector('.section-jump-link.is-active:not([hidden])');
          if (curLink && curLink.scrollIntoView) {
            requestAnimationFrame(() => curLink.scrollIntoView({ block: 'nearest' }));
          }
        }
      });
      container.appendChild(jumpBtn);
      container.appendChild(jumpSheet);
    }

    if (targetSection) {
      const targetEl = document.getElementById('sec-' + targetSection);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'auto' }), 50);
      }
    }

    // Laptop Keyboard Shortcuts: N (Next), P (Previous), S (Speak Intro), B (Bookmark)
    function onChapterKeyShortcut(ev) {
      if (!document.contains(mainCol)) {
        document.removeEventListener('keydown', onChapterKeyShortcut);
        return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (ev.target && ev.target.isContentEditable)) return;
      const key = (ev.key || '').toLowerCase();
      if (key === 'n' && next) {
        window.location.hash = '#/chapter/' + next.id;
      } else if (key === 'p' && prev) {
        window.location.hash = '#/chapter/' + prev.id;
      } else if (key === 's' && ch.quickIntro && ch.quickIntro.en) {
        U.speakEnglish(ch.quickIntro.en);
      } else if (key === 'b' && bmBtn) {
        bmBtn.click();
      }
    }
    document.addEventListener('keydown', onChapterKeyShortcut);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openWorksheetModal(ch) {
    const U = global.GrammarUtils;
    const allQs = (ch.activities || []).concat(ch.chapterTest || []);
    const body = U.el('div');
    body.appendChild(U.bilingualPair({
      en: 'Printable Practice Worksheet — Chapter ' + ch.number + ': ' + ch.title.en + ' (' + allQs.length + ' questions). Answers appear on the separate Answer Key below.',
      hi: 'प्रिंट करने योग्य अभ्यास प्रश्नावली — अध्याय ' + ch.number + ': ' + ch.title.hi + '। उत्तर कुंजी नीचे अलग भाग में दी गई है।'
    }, { noExpand: true }));

    const qList = U.el('ol', { style: 'margin-top:12px;' });
    allQs.forEach((q) => {
      const li = U.el('li', { style: 'margin-bottom:12px;' });
      if (q.prompt) li.appendChild(U.bilingualPair(q.prompt, { noExpand: true }));
      if (q.options && q.options.length) {
        li.appendChild(U.el('div', { style: 'font-size:0.9rem; margin-top:4px;', text: 'Options: ' + q.options.map((o, idx) => '(' + String.fromCharCode(65 + idx) + ') ' + (typeof o === 'string' ? o : o.text)).join('   ') }));
      } else if (q.tokens && q.tokens.length) {
        li.appendChild(U.el('div', { style: 'font-size:0.9rem; margin-top:4px;', text: 'Words: ' + q.tokens.join(' / ') }));
      } else {
        li.appendChild(U.el('div', { style: 'margin-top:6px; border-bottom:1px solid var(--border-strong); height:22px;' }));
      }
      qList.appendChild(li);
    });
    body.appendChild(qList);

    const keyWrap = U.el('div', { class: 'worksheet-answer-key' });
    keyWrap.appendChild(U.bilingualHeading('h3', { en: 'Answer Key & Explanations', hi: 'उत्तर कुंजी और व्याख्या' }));
    const aList = U.el('ol');
    allQs.forEach((q) => {
      const li = U.el('li', { style: 'margin-bottom:8px;' });
      li.appendChild(U.el('strong', { text: String(q.displayAnswer || q.answer || '') }));
      if (q.explanation) {
        li.appendChild(U.bilingualPair(q.explanation));
      }
      aList.appendChild(li);
    });
    keyWrap.appendChild(aList);
    body.appendChild(keyWrap);

    U.showModal({ en: 'Practice Worksheet + Answer Key', hi: 'अभ्यास प्रश्नावली और उत्तर कुंजी' }, body, [
      {
        label: 'Print Worksheet / प्रिंट करें',
        className: 'btn-primary',
        close: false,
        onClick: () => {
          document.body.classList.add('is-printing-worksheet');
          window.print();
          setTimeout(() => document.body.classList.remove('is-printing-worksheet'), 400);
        }
      },
      { label: 'Close / बंद करें', className: 'btn-outline' }
    ]);
  }

  function downloadChapterNotesHtml(ch, personalNote, noteColor) {
    const U = global.GrammarUtils;
    const summaryHtml = (ch.summary || []).map((s) => '<li><strong>' + escapeHtml(s.en) + '</strong><br><span lang="hi">' + escapeHtml(s.hi) + '</span></li>').join('');
    const tricksHtml = (ch.memoryNotes || []).map((m) => '<div class="box"><strong>' + escapeHtml(m.cue.en) + '</strong><br><span lang="hi">' + escapeHtml(m.cue.hi) + '</span></div>').join('');
    const examHtml = (ch.examSheet || []).map((e) => '<li>' + escapeHtml(e.en) + '<br><span lang="hi">' + escapeHtml(e.hi) + '</span></li>').join('');
    const doc = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>GrammarSimulator Notes - Chapter ' + ch.number + '</title>'
      + '<style>body{font-family:Segoe UI,Noto Sans Devanagari,sans-serif;max-width:820px;margin:24px auto;padding:0 16px;line-height:1.65;color:#182235;}'
      + 'h1,h2{color:#273c75;} .box{background:#f3f0ff;border-left:5px solid #7048e8;padding:10px 14px;margin:10px 0;border-radius:6px;}'
      + '.note{background:#eef3fc;border-left:6px solid #3b5bdb;padding:12px 16px;border-radius:8px;white-space:pre-wrap;}</style></head><body>'
      + '<h1>Chapter ' + ch.number + ': ' + escapeHtml(ch.title.en) + ' — ' + escapeHtml(ch.title.hi) + '</h1>'
      + '<h2>Chapter Summary / अध्याय सारांश</h2><ul>' + summaryHtml + '</ul>'
      + '<h2>Remember Faster / स्मृति युक्तियाँ</h2>' + tricksHtml
      + '<h2>Exam Cheat Sheet / परीक्षा चीट शीट</h2><ul>' + examHtml + '</ul>'
      + '<h2>My Personal Notes (' + escapeHtml(noteColor) + ') / मेरे व्यक्तिगत नोट्स</h2>'
      + '<div class="note">' + escapeHtml(personalNote || 'No personal notes written yet.') + '</div>'
      + '</body></html>';

    U.downloadFile('grammarsimulator-ch-' + ch.number + '-notes.html', doc, 'text/html;charset=utf-8');
    U.toast('Downloaded offline chapter notes HTML!', 'success');
  }

  global.GrammarLessonRenderer = {
    renderChapterPage,
    openWorksheetModal,
    downloadChapterNotesHtml
  };
})(window);
