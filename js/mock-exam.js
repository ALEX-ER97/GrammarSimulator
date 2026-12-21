/* ==========================================================================
   GrammarSimulator — Full Mock Exam Arena (25 / 50 Questions: Grammar + Tenses + Vocab + GK)
   ========================================================================== */
(function (global) {
  'use strict';

  function hashKey(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return (h >>> 0).toString(36);
  }

  async function buildMockPaper(totalCount, customMix) {
    const U = global.GrammarUtils;
    const D = global.GrammarData || {};
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const stagesMap = await global.GrammarCurriculum.loadAllStages();
    const items = [];

    const perSec = Math.max(5, Math.floor(totalCount / 4));
    const gramNeed = customMix ? Math.max(0, customMix.gram) : perSec;
    const tenseNeed = customMix ? Math.max(0, customMix.tense) : perSec;
    const vocabNeed = customMix ? Math.max(0, customMix.vocab) : perSec;
    const gkNeed = customMix ? Math.max(0, customMix.gk) : (totalCount - perSec * 3);

    // 1. Grammar MCQs from Stage 0-5 chapters
    const gPool = [];
    meta.chapters.forEach((cm) => {
      const ch = stagesMap[String(cm.stage)] && stagesMap[String(cm.stage)][cm.id];
      if (!ch) return;
      (ch.activities || []).concat(ch.chapterTest || []).forEach((q) => {
        if (q && q.type === 'mcq' && Array.isArray(q.options) && q.options.length >= 2) {
          const ansIdx = q.options.indexOf(q.answer);
          if (ansIdx !== -1) {
            gPool.push({
              sec: 'Grammar',
              tag: 'Ch ' + cm.number,
              qEn: q.prompt.en,
              qHi: q.prompt.hi || '',
              options: q.options.slice(),
              answerIdx: ansIdx,
              expEn: (q.explanation && q.explanation.en) || '',
              expHi: (q.explanation && q.explanation.hi) || ''
            });
          }
        }
      });
    });
    U.shuffleArray(gPool).slice(0, gramNeed).forEach((x) => items.push(x));

    // 2. Tenses MCQs from 7,400+ tensesBank
    const tb = D.tensesBank || { tenses: [], sentences: [] };
    if (tb.sentences.length && tb.tenses.length >= 4 && tenseNeed > 0) {
      const sSample = U.shuffleArray(tb.sentences).slice(0, tenseNeed);
      sSample.forEach((s) => {
        const dist = U.shuffleArray(tb.tenses.filter((t) => t.nameEn !== s.tenseName)).slice(0, 3);
        const opts = U.shuffleArray([{ en: s.tenseName, hi: s.tenseNameHi }].concat(dist.map((d) => ({ en: d.nameEn, hi: d.nameHi }))));
        const ansIdx = opts.findIndex((o) => o.en === s.tenseName);
        items.push({
          sec: 'Tenses',
          tag: s.time || 'Tense',
          qEn: 'Identify the Tense: "' + s.en + '"',
          qHi: 'सही काल (Tense) चुनें: "' + s.hi + '"',
          options: opts.map((o) => o.en + ' (' + o.hi + ')'),
          answerIdx: ansIdx,
          expEn: 'Formula: ' + (s.formula || ''),
          expHi: s.markerHi || ''
        });
      });
    }

    // 3. Vocab MCQs from vocabVault.words
    const vWords = ((D.vocabVault && D.vocabVault.words) || []).filter((w) => w.word && w.meaningHi);
    if (vWords.length >= 8 && vocabNeed > 0) {
      U.shuffleArray(vWords).slice(0, vocabNeed).forEach((w) => {
        const dist = U.shuffleArray(vWords.filter((x) => x.word !== w.word)).slice(0, 3);
        const opts = U.shuffleArray([w].concat(dist));
        const ansIdx = opts.findIndex((o) => o.word === w.word);
        items.push({
          sec: 'Vocab',
          tag: w.category || 'Vocab',
          qEn: 'Choose the Hindi meaning of "' + w.word + '" (' + (w.pos || 'word') + '):',
          qHi: 'अंग्रेज़ी शब्द "' + w.word + '" का सही हिंदी अर्थ चुनें:',
          options: opts.map((o) => o.meaningHi + (o.roman ? ' (' + o.roman + ')' : '')),
          answerIdx: ansIdx,
          expEn: w.exampleEn || w.word,
          expHi: w.exampleHi || w.meaningHi
        });
      });
    }

    // 4. General Knowledge MCQs from 21,600+ gk.questions
    const gkQs = (D.gk && D.gk.questions) || [];
    if (gkQs.length && gkNeed > 0) {
      U.shuffleArray(gkQs).slice(0, gkNeed).forEach((gq) => {
        items.push({
          sec: 'GK',
          tag: gq.category || 'GK',
          qEn: gq.question.en,
          qHi: gq.question.hi || '',
          options: gq.options.slice(),
          answerIdx: gq.answer,
          expEn: (gq.explanation && gq.explanation.en) || '',
          expHi: (gq.explanation && gq.explanation.hi) || ''
        });
      });
    }

    const limit = customMix ? Math.max(1, gramNeed + tenseNeed + vocabNeed + gkNeed) : totalCount;
    return U.shuffleArray(items).slice(0, limit);
  }

  async function renderMockExam(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    let sizeChoice = 25;
    let timedMode = true;
    let negativeMarking = false;
    let blueprint = 'standard';
    let timerId = null;

    const setupCard = U.el('section', { class: 'card', id: 'mock-exam-setup' });
    setupCard.appendChild(U.bilingualHeading('h1', {
      en: 'Full Mock Exam Arena (Exam Blueprints + Negative Marking)',
      hi: 'संपूर्ण मॉक परीक्षा केंद्र (बोर्ड / प्रतियोगी ब्लूप्रिंट व नेगेटिव मार्किंग)'
    }));
    setupCard.appendChild(U.bilingualPair({
      en: 'Choose a Standard Mixed test, School Board Blueprint (Class 5–12), or Competitive Exam Blueprint (with optional −0.25 negative marking & section breakdown).',
      hi: 'स्टैंडर्ड, स्कूल बोर्ड (कक्षा 5–12) या SSC/प्रतियोगी परीक्षा पैटर्न चुनें (वैकल्पिक −0.25 नेगेटिव मार्किंग व अनुभाग-वार स्कोर कार्ड सहित)।'
    }, { noExpand: true }));

    const ctrlRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:12px;' });
    const bpSel = U.el('select', { id: 'mock-blueprint-select', class: 'select-field', style: 'max-width:255px;' });
    bpSel.appendChild(U.el('option', { value: 'standard', text: 'Standard Mixed (25Q / 50Q)' }));
    bpSel.appendChild(U.el('option', { value: 'school', text: 'Class 5–8 Foundation Blueprint' }));
    bpSel.appendChild(U.el('option', { value: 'board', text: 'Class 9–12 Board Blueprint (30Q)' }));
    bpSel.appendChild(U.el('option', { value: 'ssc', text: 'SSC / Competitive Blueprint (40Q · -0.25)' }));

    const sizeSel = U.el('select', { id: 'mock-size-select', class: 'select-field', style: 'max-width:205px;' });
    sizeSel.appendChild(U.el('option', { value: '25', text: '25 Questions (15 Min)' }));
    sizeSel.appendChild(U.el('option', { value: '40', text: '40 Questions (25 Min)' }));
    sizeSel.appendChild(U.el('option', { value: '50', text: '50 Questions (30 Min)' }));

    const modeSel = U.el('select', { id: 'mock-timer-select', class: 'select-field', style: 'max-width:190px;' });
    modeSel.appendChild(U.el('option', { value: 'timed', text: 'Timed Mode (Timer ON)' }));
    modeSel.appendChild(U.el('option', { value: 'calm', text: 'Calm Mode (Untimed)' }));

    const negBtn = U.el('button', {
      type: 'button',
      id: 'mock-neg-toggle',
      class: 'btn btn-sm btn-outline',
      text: 'Negative Marking: OFF'
    });
    negBtn.addEventListener('click', () => {
      negativeMarking = !negativeMarking;
      negBtn.textContent = negativeMarking ? 'Negative Marking: −0.25 ON' : 'Negative Marking: OFF';
      negBtn.className = 'btn btn-sm ' + (negativeMarking ? 'btn-amber' : 'btn-outline');
    });

    bpSel.addEventListener('change', () => {
      blueprint = bpSel.value;
      if (blueprint === 'ssc') {
        sizeSel.value = '40';
        negativeMarking = true;
        negBtn.textContent = 'Negative Marking: −0.25 ON';
        negBtn.className = 'btn btn-sm btn-amber';
      } else if (blueprint === 'board') {
        sizeSel.value = '25';
        negativeMarking = false;
        negBtn.textContent = 'Negative Marking: OFF';
        negBtn.className = 'btn btn-sm btn-outline';
      }
    });

    const startBtn = U.el('button', { type: 'button', id: 'mock-start-btn', class: 'btn btn-sm btn-primary', text: '▶ Start Mock Exam / परीक्षा शुरू करें' });
    const paperBuilderBtn = U.el('button', {
      type: 'button',
      id: 'mock-teacher-paper-btn',
      class: 'btn btn-sm btn-outline',
      text: '🖨️ Teacher Paper Builder',
      onClick: () => U.openQuestionPaperBuilder && U.openQuestionPaperBuilder()
    });
    ctrlRow.appendChild(bpSel);
    ctrlRow.appendChild(sizeSel);
    ctrlRow.appendChild(modeSel);
    ctrlRow.appendChild(negBtn);
    ctrlRow.appendChild(startBtn);
    ctrlRow.appendChild(paperBuilderBtn);
    setupCard.appendChild(ctrlRow);

    // Custom Section Mix Inputs
    let useCustomMix = false;
    const mixWrap = U.el('div', { id: 'mock-custom-mix-bar', style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px; padding-top:10px; border-top:1px dashed var(--border-subtle);' });
    const mixToggle = U.el('button', { type: 'button', id: 'mock-mix-toggle', class: 'btn btn-sm btn-outline', text: '🎛 Custom Mix: OFF' });
    const mkMixIn = (id, lbl, def) => {
      const inp = U.el('input', { type: 'number', id, class: 'input-field', value: String(def), min: '0', max: '30', style: 'width:62px; padding:4px 6px;' });
      return U.el('label', { style: 'display:inline-flex; align-items:center; gap:4px; font-size:0.78rem; font-weight:700;' }, [U.el('span', { text: lbl }), inp]);
    };
    const mixGramWrap = mkMixIn('mock-mix-gram', 'Grammar', 7);
    const mixTenseWrap = mkMixIn('mock-mix-tense', 'Tenses', 6);
    const mixVocabWrap = mkMixIn('mock-mix-vocab', 'Vocab', 6);
    const mixGkWrap = mkMixIn('mock-mix-gk', 'GK', 6);
    mixToggle.addEventListener('click', () => {
      useCustomMix = !useCustomMix;
      mixToggle.textContent = useCustomMix ? '🎛 Custom Mix: ON' : '🎛 Custom Mix: OFF';
      mixToggle.className = 'btn btn-sm ' + (useCustomMix ? 'btn-primary' : 'btn-outline');
    });
    mixWrap.appendChild(mixToggle);
    mixWrap.appendChild(mixGramWrap);
    mixWrap.appendChild(mixTenseWrap);
    mixWrap.appendChild(mixVocabWrap);
    mixWrap.appendChild(mixGkWrap);
    setupCard.appendChild(mixWrap);

    // Previous Exam Score History Strip
    const histMount = U.el('div', { id: 'mock-score-history-strip', style: 'margin-top:10px;' });
    function paintHistoryStrip() {
      histMount.innerHTML = '';
      const st = global.GrammarStorage ? global.GrammarStorage.getState() : {};
      const hist = (st.progress && Array.isArray(st.progress.mockExamHistory)) ? st.progress.mockExamHistory : [];
      if (!hist.length) return;
      histMount.appendChild(U.el('div', { style: 'font-size:0.76rem; font-weight:800; color:var(--text-secondary); margin-bottom:4px;', text: '📈 Recent Mock Exam History / पिछले परीक्षा स्कोर:' }));
      const row = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
      hist.slice(0, 8).forEach((h) => {
        row.appendChild(U.el('span', {
          class: 'badge ' + (h.pct >= 75 ? 'badge-success' : h.pct >= 50 ? 'badge-primary' : 'badge-warn'),
          text: (h.blueprint || 'ALL').toUpperCase() + ': ' + h.pct + '% (' + (h.score != null ? h.score : 0) + '/' + (h.total || 25) + ')'
        }));
      });
      histMount.appendChild(row);
    }
    paintHistoryStrip();
    setupCard.appendChild(histMount);
    container.appendChild(setupCard);

    const runnerMount = U.el('div', { id: 'mock-exam-runner', style: 'margin-top:16px;' });
    container.appendChild(runnerMount);

    function stopClock() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    async function launchPaper() {
      stopClock();
      sizeChoice = parseInt(sizeSel.value, 10) || 25;
      timedMode = modeSel.value === 'timed';
      const customMix = useCustomMix ? {
        gram: parseInt(document.getElementById('mock-mix-gram').value, 10) || 0,
        tense: parseInt(document.getElementById('mock-mix-tense').value, 10) || 0,
        vocab: parseInt(document.getElementById('mock-mix-vocab').value, 10) || 0,
        gk: parseInt(document.getElementById('mock-mix-gk').value, 10) || 0
      } : null;
      runnerMount.innerHTML = '<div class="card">Building balanced mock exam paper...</div>';

      const questions = await buildMockPaper(sizeChoice, customMix);
      const userAns = new Array(questions.length).fill(null);
      const flagged = new Set();
      let curIdx = 0;
      let submitted = false;
      let secsLeft = sizeChoice >= 50 ? 1800 : (sizeChoice >= 40 ? 1500 : 900);

      const timerEl = U.el('span', { class: 'badge badge-warn', id: 'mock-timer-badge', text: timedMode ? '⏱ ' + Math.floor(secsLeft / 60) + ':00' : 'Calm / Untimed' });

      if (timedMode) {
        timerId = setInterval(() => {
          if (!document.body.contains(timerEl) || submitted) {
            stopClock();
            return;
          }
          secsLeft = Math.max(0, secsLeft - 1);
          timerEl.textContent = '⏱ ' + Math.floor(secsLeft / 60) + ':' + String(secsLeft % 60).padStart(2, '0');
          if (secsLeft === 0) {
            stopClock();
            submitExam();
          }
        }, 1000);
      }

      function submitExam() {
        submitted = true;
        stopClock();
        paintExamView();
      }

      function paintExamView() {
        runnerMount.innerHTML = '';

        if (submitted) {
          let totalCorrect = 0;
          let totalWrong = 0;
          const bySec = {};
          questions.forEach((q, idx) => {
            if (!bySec[q.sec]) bySec[q.sec] = { total: 0, ok: 0 };
            bySec[q.sec].total += 1;
            if (userAns[idx] === q.answerIdx) {
              totalCorrect += 1;
              bySec[q.sec].ok += 1;
            } else if (userAns[idx] !== null) {
              totalWrong += 1;
            }
          });
          const rawScore = negativeMarking ? Math.max(0, Number((totalCorrect - totalWrong * 0.25).toFixed(2))) : totalCorrect;
          const pct = questions.length ? Math.round((rawScore / questions.length) * 100) : 0;
          if (global.GrammarProgress && global.GrammarProgress.recordHighScore) {
            global.GrammarProgress.recordHighScore('mock-exam', pct, totalCorrect);
          }
          if (global.GrammarProgress && global.GrammarProgress.recordMockExamResult) {
            global.GrammarProgress.recordMockExamResult({ pct, score: totalCorrect, total: questions.length, blueprint });
            paintHistoryStrip();
          }
          if (global.GrammarProgress && global.GrammarProgress.recordQuestionResult) {
            questions.forEach((q, idx) => {
              if (userAns[idx] !== q.answerIdx) {
                global.GrammarProgress.recordQuestionResult({
                  qId: 'mock_' + q.sec + '_' + hashKey(q.qEn),
                  chapterId: 'mock-exam',
                  topicTag: q.sec,
                  isCorrect: false,
                  promptEn: '[' + q.sec + '] ' + q.qEn,
                  userAnswer: userAns[idx] !== null ? q.options[userAns[idx]] : 'Skipped',
                  correctAnswer: q.options[q.answerIdx] || '',
                  reasonEn: q.expEn || '',
                  reasonHi: q.expHi || q.qHi || ''
                });
              }
            });
          }
          if (pct >= 80 && U.launchCelebrationConfetti) {
            U.launchCelebrationConfetti('Mock Exam Distinction! (' + pct + '%)', 'मॉक परीक्षा में शानदार सफलता!');
          }

          const resCard = U.el('section', { class: 'card', id: 'mock-result-card' });
          resCard.appendChild(U.bilingualHeading('h2', {
            en: 'Mock Exam (' + blueprint.toUpperCase() + '): ' + rawScore + ' / ' + questions.length + ' Marks (' + pct + '%)' + (negativeMarking ? ' [−0.25 Penalty Applied]' : ''),
            hi: 'मॉक परीक्षा परिणाम: ' + totalCorrect + ' सही · ' + totalWrong + ' गलत · कुल ' + rawScore + ' / ' + questions.length + ' (' + pct + '%)'
          }));

          const secGrid = U.el('div', { class: 'cur-mastery-strip', style: 'margin:12px 0;' });
          Object.keys(bySec).forEach((s) => {
            const st = bySec[s];
            const sp = Math.round((st.ok / st.total) * 100);
            secGrid.appendChild(U.el('div', { class: 'cur-stat-tile' }, [
              U.el('span', { class: 'cur-stat-val', text: st.ok + ' / ' + st.total + ' (' + sp + '%)' }),
              U.el('span', { class: 'cur-stat-lbl', text: s + ' Section' })
            ]));
          });
          resCard.appendChild(secGrid);

          resCard.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-primary',
            style: 'margin-bottom:14px;',
            text: '↻ Take Another Mock Exam',
            onClick: launchPaper
          }));

          questions.forEach((q, idx) => {
            const isOk = userAns[idx] === q.answerIdx;
            const rev = U.el('div', { class: 'subtopic-card', style: 'border-left:4px solid ' + (isOk ? 'var(--success-text)' : 'var(--error-text)') + ';' });
            rev.appendChild(U.el('div', { class: 'badge ' + (isOk ? 'badge-success' : 'badge-warn'), style: 'margin-bottom:6px;', text: 'Q' + (idx + 1) + ' · ' + q.sec + ' · ' + (isOk ? 'Correct ✓' : 'Incorrect ✗') }));
            rev.appendChild(U.bilingualPair({ en: q.qEn, hi: q.qHi }, { noExpand: true }));
            rev.appendChild(U.el('div', { style: 'font-size:0.86rem; margin-top:4px;', text: 'Your Answer: ' + (userAns[idx] !== null ? q.options[userAns[idx]] : 'Skipped') + '  |  Correct: ' + q.options[q.answerIdx] }));
            if (q.expEn || q.expHi) {
              rev.appendChild(U.bilingualPair({ en: q.expEn, hi: q.expHi }, { noExpand: true }));
            }
            resCard.appendChild(rev);
          });
          runnerMount.appendChild(resCard);
          return;
        }

        const q = questions[curIdx];
        const layout = U.el('div', { class: 'grid-2' });

        // Left: Active Question Card
        const qCard = U.el('section', { class: 'card' });
        const saveQBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: '★ Save',
          onClick: () => {
            if (global.GrammarProgress && global.GrammarProgress.toggleBookmark) {
              const added = global.GrammarProgress.toggleBookmark({
                id: 'mock_' + hashKey(q.qEn),
                chapterId: 'mock-exam',
                titleEn: '[' + q.sec + '] ' + q.qEn,
                titleHi: q.qHi || ('Answer: ' + (q.options[q.answerIdx] || '')),
                type: 'mock-q'
              });
              saveQBtn.textContent = added ? '★ Saved' : '★ Save';
              U.toast(added ? 'Question bookmarked!' : 'Removed bookmark.', 'info');
            }
          }
        });
        const topRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Question ' + (curIdx + 1) + ' of ' + questions.length + ' · ' + q.sec + ' (' + q.tag + ')' }),
          U.el('div', { style: 'display:flex; align-items:center; gap:6px;' }, [saveQBtn, timerEl])
        ]);
        qCard.appendChild(topRow);
        qCard.appendChild(U.bilingualHeading('h3', { en: q.qEn, hi: q.qHi }));

        const optBox = U.el('div', { class: 'option-list', style: 'margin-top:10px;' });
        q.options.forEach((optText, i) => {
          const picked = userAns[curIdx] === i;
          const btn = U.el('button', {
            type: 'button',
            class: 'option-btn' + (picked ? ' is-selected' : ''),
            text: '(' + String.fromCharCode(65 + i) + ') ' + optText,
            onClick: () => {
              userAns[curIdx] = i;
              paintExamView();
            }
          });
          optBox.appendChild(btn);
        });
        qCard.appendChild(optBox);

        const navRow = U.el('div', { style: 'display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-top:14px;' }, [
          U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap;' }, [
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-outline',
              disabled: curIdx === 0,
              text: '← Previous',
              onClick: () => { curIdx -= 1; paintExamView(); }
            }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm ' + (flagged.has(curIdx) ? 'btn-amber' : 'btn-outline'),
              text: flagged.has(curIdx) ? '🚩 Flagged' : 'Flag for Review',
              onClick: () => {
                if (flagged.has(curIdx)) flagged.delete(curIdx);
                else flagged.add(curIdx);
                paintExamView();
              }
            }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-primary',
              disabled: curIdx >= questions.length - 1,
              text: 'Next →',
              onClick: () => { curIdx += 1; paintExamView(); }
            })
          ]),
          U.el('button', {
            type: 'button',
            id: 'mock-submit-btn',
            class: 'btn btn-sm btn-amber',
            text: 'Finish & Submit Exam ✓',
            onClick: submitExam
          })
        ]);
        qCard.appendChild(navRow);

        // Right: Question Number Palette
        const palCard = U.el('aside', { class: 'card' });
        const answeredCount = userAns.filter((x) => x !== null).length;
        palCard.appendChild(U.bilingualHeading('h3', {
          en: 'Question Palette (' + answeredCount + '/' + questions.length + ' Answered)',
          hi: 'प्रश्न पैलेट (' + answeredCount + '/' + questions.length + ' हल)'
        }));
        const palGrid = U.el('div', { id: 'mock-question-palette', style: 'display:flex; flex-wrap:wrap; gap:6px; margin-top:10px;' });
        questions.forEach((_, idx) => {
          const isCur = idx === curIdx;
          const isAns = userAns[idx] !== null;
          const isFlag = flagged.has(idx);
          const pBtn = U.el('button', {
            type: 'button',
            class: 'az-pill' + (isCur ? ' is-active' : ''),
            style: 'min-width:36px; text-align:center;' + (!isCur && isAns ? 'background:var(--success-bg); border-color:var(--success-border);' : '') + (isFlag ? 'box-shadow:0 0 0 2px var(--amber-cta);' : ''),
            text: String(idx + 1) + (isFlag ? '🚩' : ''),
            onClick: () => { curIdx = idx; paintExamView(); }
          });
          palGrid.appendChild(pBtn);
        });
        palCard.appendChild(palGrid);

        layout.appendChild(qCard);
        layout.appendChild(palCard);
        runnerMount.appendChild(layout);
      }

      paintExamView();
    }

    startBtn.addEventListener('click', launchPaper);
    await launchPaper();
  }

  global.GrammarMockExam = {
    renderMockExam
  };
})(window);
