/* ==========================================================================
   GrammarSimulator — Reusable 12-Type Bilingual Activity & Assessment Engine
   ========================================================================== */
(function (global) {
  'use strict';

  function renderFeedback(container, isCorrect, q, userAnsText) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const kind = isCorrect ? 'success' : 'mistake';
    const labelEn = isCorrect ? 'Correct!' : 'Needs Correction';
    const labelHi = isCorrect ? 'सही उत्तर!' : 'सुधार आवश्यक है';

    const nodes = [];
    if (!isCorrect && userAnsText) {
      nodes.push(U.el('p', {}, [U.el('strong', { text: 'Your answer: ' }), userAnsText]));
    }
    nodes.push(U.el('p', {}, [U.el('strong', { text: 'Correct answer: ' }), String(q.displayAnswer || q.answer || '')]));

    if (q.explanation) {
      nodes.push(U.bilingualPair(q.explanation));
    }
    if (!isCorrect && q.distractorNote) {
      const dn = U.bilingualPair(q.distractorNote);
      dn.style.marginTop = '8px';
      nodes.push(dn);
    }
    if (q.memoryCue) {
      const cue = U.bilingualPair({
        en: 'Memory cue: ' + q.memoryCue.en,
        hi: 'याद रखने का संकेत: ' + q.memoryCue.hi
      });
      cue.style.marginTop = '8px';
      nodes.push(cue);
    }

    container.appendChild(U.semanticPanel(kind, labelEn, labelHi, isCorrect ? 'check' : 'warning', nodes));
  }

  function renderQuestionItem(q, chapterId, onAttempt) {
    const U = global.GrammarUtils;
    const card = U.el('article', { class: 'quiz-item', 'data-qid': q.id });

    const TYPE_LABELS = {
      'mcq': 'MCQ (Multiple Choice Question)',
      'true-false': 'True / False',
      'fill-blank': 'Fill in the Blank',
      'match': 'Match the Pairs',
      'drag-drop': 'Drag and Drop / Classify',
      'order': 'Sentence Ordering',
      'error-correction': 'Error Correction',
      'identify': 'Identify the Grammar',
      'choose-form': 'Choose the Correct Form',
      'translation': 'Translation Practice',
      'short-explanation': 'Short Explanation'
    };
    const metaRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;' });
    metaRow.appendChild(U.el('span', { class: 'badge badge-primary', text: TYPE_LABELS[q.type || 'mcq'] || (q.type || 'mcq').toUpperCase() }));
    if (q.difficulty) metaRow.appendChild(U.el('span', { class: 'badge', text: 'Difficulty: ' + q.difficulty }));
    card.appendChild(metaRow);

    if (q.prompt) {
      const promptEl = U.bilingualPair(q.prompt, { noExpand: true });
      promptEl.style.marginBottom = '12px';
      card.appendChild(promptEl);
    }

    const workArea = U.el('div');
    const feedbackArea = U.el('div', { style: 'margin-top:12px;' });
    const actionRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;' });

    let getUserResult = () => ({ isCorrect: false, userText: '' });
    let resetControl = () => {};

    const type = q.type || 'mcq';

    if (type === 'mcq' || type === 'true-false' || type === 'choose-form') {
      const options = type === 'true-false'
        ? [{ id: 'true', text: 'True / सही' }, { id: 'false', text: 'False / गलत' }]
        : (q.options || []).map((opt, idx) => (typeof opt === 'string' ? { id: opt, text: opt } : { id: opt.id || String(idx), text: opt.text || opt.en }));

      const isMulti = Boolean(q.multiSelect);
      const selected = new Set();
      const optList = U.el('div', { class: 'option-list', role: isMulti ? 'group' : 'radiogroup' });

      options.forEach((opt) => {
        const btn = U.el('button', {
          type: 'button',
          class: 'option-btn',
          text: opt.text,
          onClick: () => {
            if (!isMulti) {
              selected.clear();
              optList.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('is-selected'));
            }
            if (selected.has(opt.id)) {
              selected.delete(opt.id);
              btn.classList.remove('is-selected');
            } else {
              selected.add(opt.id);
              btn.classList.add('is-selected');
            }
          }
        });
        optList.appendChild(btn);
      });
      workArea.appendChild(optList);

      getUserResult = () => {
        if (selected.size === 0) return { empty: true };
        const chosenArr = Array.from(selected);
        let isCorrect = false;
        if (isMulti && Array.isArray(q.answer)) {
          const normAns = q.answer.map(String).sort().join('|');
          isCorrect = chosenArr.slice().sort().join('|') === normAns;
        } else {
          isCorrect = U.normalizeAnswer(chosenArr[0]) === U.normalizeAnswer(q.answer);
        }
        return { isCorrect, userText: chosenArr.join(', ') };
      };
      resetControl = () => {
        selected.clear();
        optList.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('is-selected', 'is-correct', 'is-wrong'));
      };
    } else if (type === 'fill-blank' || type === 'error-correction' || type === 'translation') {
      const inp = U.el('input', {
        type: 'text',
        class: 'input-field',
        placeholder: type === 'translation'
          ? 'Type your translation / अनुवाद लिखें...'
          : 'Type your answer here / यहाँ उत्तर लिखें...',
        'aria-label': 'Answer input'
      });
      workArea.appendChild(inp);

      getUserResult = () => {
        const val = inp.value.trim();
        if (!val) return { empty: true };
        const accepted = [q.answer].concat(q.acceptedVariants || []).map(U.normalizeAnswer);
        const isCorrect = accepted.includes(U.normalizeAnswer(val));
        return { isCorrect, userText: val };
      };
      resetControl = () => { inp.value = ''; };
    } else if (type === 'order') {
      const tokens = U.shuffleArray(q.tokens || []);
      const placed = [];
      const answerTray = U.el('div', { class: 'chip-tray', 'aria-label': 'Constructed sentence' });
      const bankTray = U.el('div', { class: 'chip-tray', 'aria-label': 'Available words' });

      function redrawOrder() {
        answerTray.innerHTML = '';
        bankTray.innerHTML = '';
        if (!placed.length) {
          answerTray.appendChild(U.el('span', { style: 'color:var(--text-muted); font-size:0.85rem;', text: 'Tap words below in order / नीचे दिए गए शब्दों को सही क्रम में चुनें' }));
        }
        placed.forEach((p, idx) => {
          answerTray.appendChild(U.el('button', {
            type: 'button',
            class: 'token-chip',
            text: p.word,
            title: 'Remove word',
            onClick: () => {
              placed.splice(idx, 1);
              redrawOrder();
            }
          }));
        });
        tokens.forEach((w, idx) => {
          const used = placed.some((p) => p.idx === idx);
          bankTray.appendChild(U.el('button', {
            type: 'button',
            class: 'token-chip' + (used ? ' is-used' : ''),
            disabled: used,
            text: w,
            onClick: () => {
              placed.push({ idx, word: w });
              redrawOrder();
            }
          }));
        });
      }
      redrawOrder();
      workArea.appendChild(answerTray);
      workArea.appendChild(bankTray);

      getUserResult = () => {
        if (!placed.length) return { empty: true };
        const built = placed.map((p) => p.word).join(' ');
        const isCorrect = U.normalizeAnswer(built) === U.normalizeAnswer(q.answer);
        return { isCorrect, userText: built };
      };
      resetControl = () => {
        placed.length = 0;
        redrawOrder();
      };
    } else if (type === 'identify') {
      const words = (q.sentence || '').split(/\s+/);
      const picked = new Set();
      const tray = U.el('div', { class: 'chip-tray' });
      words.forEach((w, idx) => {
        const clean = w.replace(/[.,!?;:]+$/, '');
        const btn = U.el('button', {
          type: 'button',
          class: 'token-chip',
          text: w,
          onClick: () => {
            if (!q.multiSelect) {
              picked.clear();
              tray.querySelectorAll('button').forEach((b) => b.classList.remove('is-selected'));
            }
            const key = idx + ':' + clean;
            if (picked.has(key)) {
              picked.delete(key);
              btn.classList.remove('is-selected');
            } else {
              picked.add(key);
              btn.classList.add('is-selected');
            }
          }
        });
        tray.appendChild(btn);
      });
      workArea.appendChild(tray);

      getUserResult = () => {
        if (!picked.size) return { empty: true };
        const chosenWords = Array.from(picked).map((x) => U.normalizeAnswer(x.split(':')[1]));
        const targets = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(U.normalizeAnswer);
        const isCorrect = chosenWords.slice().sort().join('|') === targets.slice().sort().join('|');
        return { isCorrect, userText: chosenWords.join(', ') };
      };
      resetControl = () => {
        picked.clear();
        tray.querySelectorAll('button').forEach((b) => b.classList.remove('is-selected'));
      };
    } else if (type === 'match') {
      const pairs = q.pairs || [];
      const rightChoices = U.shuffleArray(pairs.map((p) => p.right));
      const selects = [];
      pairs.forEach((pair, idx) => {
        const row = U.el('div', { style: 'display:grid; grid-template-columns: 1fr 1fr; gap:10px; align-items:center; margin-bottom:8px;' });
        row.appendChild(U.el('div', { style: 'font-weight:600;', text: (idx + 1) + '. ' + pair.left }));
        const sel = U.el('select', { class: 'select-field', 'aria-label': 'Match for ' + pair.left });
        sel.appendChild(U.el('option', { value: '', text: '-- Select match / चुनें --' }));
        rightChoices.forEach((rc) => sel.appendChild(U.el('option', { value: rc, text: rc })));
        row.appendChild(sel);
        workArea.appendChild(row);
        selects.push({ expected: pair.right, sel });
      });

      getUserResult = () => {
        if (selects.some((s) => !s.sel.value)) return { empty: true };
        const isCorrect = selects.every((s) => s.sel.value === s.expected);
        return { isCorrect, userText: selects.map((s) => s.sel.value).join(' | ') };
      };
      resetControl = () => {
        selects.forEach((s) => { s.sel.value = ''; });
      };
    } else if (type === 'drag-drop') {
      // Supports BOTH HTML5 drag-drop AND accessible keyboard click-to-assign fallback
      const categories = q.categories || [];
      const items = q.items || [];
      const assignments = {}; // itemText -> catId
      let activeItem = null;

      const bank = U.el('div', { class: 'chip-tray', 'aria-label': 'Items to classify' });
      const zonesWrap = U.el('div', { class: 'grid-2' });

      function redrawDrag() {
        bank.innerHTML = '';
        items.forEach((it) => {
          if (assignments[it.text]) return;
          const chip = U.el('button', {
            type: 'button',
            class: 'token-chip' + (activeItem === it.text ? ' is-selected' : ''),
            draggable: 'true',
            text: it.text,
            onClick: () => {
              activeItem = activeItem === it.text ? null : it.text;
              redrawDrag();
            }
          });
          chip.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', it.text);
            activeItem = it.text;
          });
          bank.appendChild(chip);
        });
        if (!bank.children.length) {
          bank.appendChild(U.el('span', { style: 'color:var(--text-muted); font-size:0.85rem;', text: 'All items placed / सभी शब्द रखे जा चुके हैं' }));
        }

        zonesWrap.innerHTML = '';
        categories.forEach((cat) => {
          const zone = U.el('div', {
            class: 'subtopic-card',
            style: 'margin-bottom:0; cursor:pointer;'
          });
          zone.appendChild(U.el('div', { style: 'font-weight:700; margin-bottom:6px;', text: cat.label }));
          zone.appendChild(U.el('div', { style: 'font-size:0.78rem; color:var(--text-muted); margin-bottom:6px;', text: activeItem ? 'Click to place "' + activeItem + '" here' : 'Drop or click after selecting item' }));
          const list = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
          Object.keys(assignments).forEach((itemText) => {
            if (assignments[itemText] === cat.id) {
              list.appendChild(U.el('button', {
                type: 'button',
                class: 'token-chip',
                text: itemText + ' ×',
                onClick: (e) => {
                  e.stopPropagation();
                  delete assignments[itemText];
                  redrawDrag();
                }
              }));
            }
          });
          zone.appendChild(list);

          zone.addEventListener('dragover', (e) => e.preventDefault());
          zone.addEventListener('drop', (e) => {
            e.preventDefault();
            const dropped = e.dataTransfer.getData('text/plain') || activeItem;
            if (dropped) {
              assignments[dropped] = cat.id;
              activeItem = null;
              redrawDrag();
            }
          });
          zone.addEventListener('click', () => {
            if (activeItem) {
              assignments[activeItem] = cat.id;
              activeItem = null;
              redrawDrag();
            }
          });
          zonesWrap.appendChild(zone);
        });
      }
      redrawDrag();
      workArea.appendChild(U.el('p', { style: 'font-size:0.85rem; color:var(--text-secondary);', text: 'Drag an item OR click an item then click a category box (keyboard-accessible):' }));
      workArea.appendChild(bank);
      workArea.appendChild(zonesWrap);

      getUserResult = () => {
        if (Object.keys(assignments).length < items.length) return { empty: true };
        const isCorrect = items.every((it) => assignments[it.text] === it.category);
        return { isCorrect, userText: items.map((it) => it.text + '→' + assignments[it.text]).join('; ') };
      };
      resetControl = () => {
        Object.keys(assignments).forEach((k) => delete assignments[k]);
        activeItem = null;
        redrawDrag();
      };
    } else if (type === 'short-explanation') {
      const ta = U.el('textarea', { class: 'textarea-field', placeholder: 'Write your explanation in English or Hindi / अपना कारण लिखें...' });
      workArea.appendChild(ta);

      getUserResult = () => {
        const val = ta.value.trim();
        if (!val) return { empty: true };
        const keywords = q.keywords || [];
        const norm = U.normalizeAnswer(val);
        const matched = keywords.length ? keywords.some((kw) => norm.includes(U.normalizeAnswer(kw))) : val.length >= 10;
        return { isCorrect: matched, userText: val };
      };
      resetControl = () => { ta.value = ''; };
    }

    const checkBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Check Answer / उत्तर जाँचें',
      onClick: () => {
        const res = getUserResult();
        if (res.empty) {
          U.toast('Please enter or select an answer first. / कृपया पहले उत्तर चुनें या लिखें।', 'warn');
          return;
        }
        renderFeedback(feedbackArea, res.isCorrect, q, res.userText);
        if (U.playSfx) U.playSfx(res.isCorrect ? 'correct' : 'wrong');
        global.GrammarProgress.recordQuestionResult({
          qId: q.id,
          chapterId,
          topicTag: q.topicTag || '',
          isCorrect: res.isCorrect,
          promptEn: q.prompt ? q.prompt.en : '',
          userAnswer: res.userText,
          correctAnswer: String(q.displayAnswer || q.answer || ''),
          reasonEn: q.explanation ? q.explanation.en : '',
          reasonHi: q.explanation ? q.explanation.hi : ''
        });
        if (onAttempt) onAttempt(q.id, res.isCorrect);
      }
    });

    const retryBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-outline',
      text: 'Retry / पुनः प्रयास',
      onClick: () => {
        resetControl();
        feedbackArea.innerHTML = '';
      }
    });

    actionRow.appendChild(checkBtn);
    actionRow.appendChild(retryBtn);

    card.appendChild(workArea);
    card.appendChild(actionRow);
    card.appendChild(feedbackArea);
    return card;
  }

  function renderActivitySet(questions, chapterId, isTestMode) {
    const U = global.GrammarUtils;
    const wrap = U.el('div');
    const results = {}; // qId -> boolean

    const scoreBar = U.el('div', { class: 'card', style: 'margin-bottom:16px; background:var(--bg-surface-2);' });
    const scoreText = U.el('div', { style: 'font-weight:700;' });
    const retryMissedBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Filter Missed Questions / गलत प्रश्नों का पुनः अभ्यास',
      style: 'display:none; margin-top:8px;',
      onClick: () => {
        listWrap.querySelectorAll('.quiz-item').forEach((item) => {
          const qid = item.dataset.qid;
          item.style.display = results[qid] === false ? '' : 'none';
        });
      }
    });
    const showAllBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Show All Questions / सभी प्रश्न दिखाएँ',
      style: 'display:none; margin-top:8px; margin-left:8px;',
      onClick: () => {
        listWrap.querySelectorAll('.quiz-item').forEach((item) => { item.style.display = ''; });
      }
    });

    function updateScore() {
      const total = questions.length;
      const attempted = Object.keys(results).length;
      const correct = Object.values(results).filter(Boolean).length;
      const pct = total ? Math.round((correct / total) * 100) : 0;
      const threshold = global.GrammarSettings.getSettings().passThreshold || 70;

      if (isTestMode) {
        const passed = attempted === total && pct >= threshold;
        scoreText.textContent = 'Chapter Test Score: ' + correct + ' / ' + total + ' (' + pct + '%) • Attempted: ' + attempted + '/' + total + ' • Pass Threshold: ' + threshold + '% ' + (attempted === total ? (passed ? '— PASSED!' : '— Review & Retry') : '');
        if (attempted === total) {
          global.GrammarProgress.recordChapterTest(chapterId, pct, passed);
        }
      } else {
        scoreText.textContent = 'Practice Accuracy (not an official certification): ' + correct + ' / ' + attempted + ' correct (' + (attempted ? Math.round((correct / attempted) * 100) : 0) + '%)';
      }

      const hasMissed = Object.values(results).some((v) => v === false);
      retryMissedBtn.style.display = hasMissed ? 'inline-flex' : 'none';
      showAllBtn.style.display = hasMissed ? 'inline-flex' : 'none';
    }

    scoreBar.appendChild(scoreText);
    scoreBar.appendChild(retryMissedBtn);
    scoreBar.appendChild(showAllBtn);
    wrap.appendChild(scoreBar);

    const listWrap = U.el('div');
    questions.forEach((q) => {
      listWrap.appendChild(renderQuestionItem(q, chapterId, (qId, isCorrect) => {
        results[qId] = isCorrect;
        updateScore();
      }));
    });
    wrap.appendChild(listWrap);
    updateScore();
    return wrap;
  }

  global.GrammarActivityEngine = {
    renderQuestionItem,
    renderActivitySet
  };
})(window);
