/* ==========================================================================
   GrammarSimulator Studio v3.1.0 — Flexible PDF-Style Zero-to-Master Engine
   Section-based architecture (NOT rigid), 9-theme canonical CSS tokens,
   interactive Step-by-Step analysis, Word-Arrange Builder, Fill-in-Blanks,
   Error Detection, 3-Level Quiz (Beginner / Intermediate / Advanced),
   SM-2 (1d/3d/7d/14d/30d) integration, honest TTS detection & Print/PDF view.
   ========================================================================== */
(function (global) {
  'use strict';

  const SM2_KEY = 'gs_sm2_cards_v1';
  const QUIZ_LOG_KEY = 'gs_pdf_quiz_scores_v1';

  function pushSm2Item(id, frontEn, meaningHi, cat) {
    try {
      const arr = JSON.parse(localStorage.getItem(SM2_KEY) || '[]');
      const list = Array.isArray(arr) ? arr : [];
      if (list.some((x) => x.id === id)) return false;
      list.unshift({
        id,
        frontEn,
        meaningHi: meaningHi || '',
        pronHi: '',
        cat: cat || 'PDF Lesson',
        reps: 0,
        interval: 0,
        ease: 2.5,
        dueAt: Date.now()
      });
      localStorage.setItem(SM2_KEY, JSON.stringify(list.slice(0, 300)));
      return true;
    } catch (_) {
      return false;
    }
  }

  function recordQuizAttempt(chId, level, score, total) {
    try {
      const map = JSON.parse(localStorage.getItem(QUIZ_LOG_KEY) || '{}') || {};
      const key = chId + ':' + level;
      const prev = map[key] || { attempts: 0, best: 0, last: 0, total };
      prev.attempts += 1;
      prev.last = score;
      prev.total = total;
      if (score > prev.best) prev.best = score;
      prev.updatedAt = new Date().toISOString().slice(0, 10);
      map[key] = prev;
      localStorage.setItem(QUIZ_LOG_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getQuizAttempt(chId, level) {
    try {
      const map = JSON.parse(localStorage.getItem(QUIZ_LOG_KEY) || '{}') || {};
      return map[chId + ':' + level] || null;
    } catch (_) {
      return null;
    }
  }

  function getPdfLesson(chId) {
    const reg = (global.GrammarData && global.GrammarData.pdfLessonsById) || {};
    return reg[chId] || null;
  }

  function hasPdfLesson(chId) {
    return Boolean(getPdfLesson(chId));
  }

  function renderAudioInline(U, enText, hiText, speechOk) {
    if (!speechOk) return U.el('span', { class: 'pdf-tts-fallback', text: '🔇 Read text' });
    const btn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline pdf-aud-mini no-print',
      title: 'Listen EN + HI',
      text: '🔊',
      onClick: () => U.speakBilingual(String(enText || ''), String(hiText || ''), 'both', { rate: 0.9 })
    });
    return btn;
  }

  function renderSection(U, sec, lesson, speechOk) {
    const t = sec.type;
    const c = sec.content || {};
    const wrap = U.el('section', { class: 'pdf-sec pdf-sec-' + t });

    if (sec.titleEn || sec.titleHi) {
      const h = U.el('h3', { class: 'pdf-sec-title' });
      if (sec.num) h.appendChild(U.el('span', { class: 'pdf-sec-num', text: sec.num }));
      h.appendChild(U.el('span', { text: sec.titleEn || '' }));
      if (sec.titleHi) {
        h.appendChild(document.createTextNode(' '));
        h.appendChild(U.el('span', { lang: 'hi', class: 'pdf-sec-title-hi', text: '— ' + sec.titleHi }));
      }
      wrap.appendChild(h);
    }

    if (t === 'welcome') {
      if (c.en) wrap.appendChild(U.el('p', { class: 'pdf-lead-en', text: c.en }));
      if (c.hi) wrap.appendChild(U.el('p', { lang: 'hi', class: 'pdf-lead-hi', text: c.hi }));
      if (Array.isArray(c.examples) && c.examples.length) {
        const exTbl = U.el('div', { class: 'table-wrap' });
        const tbl = U.el('table', { class: 'grammar-table pdf-table' });
        tbl.appendChild(U.el('thead', {}, [U.el('tr', {}, [
          U.el('th', { text: 'English Sentence' }),
          U.el('th', { text: 'हिन्दी अर्थ' }),
          U.el('th', { class: 'no-print', text: 'Audio' })
        ])]));
        const tb = U.el('tbody');
        c.examples.forEach((ex) => {
          tb.appendChild(U.el('tr', {}, [
            U.el('td', {}, [U.el('strong', { text: ex.en })]),
            U.el('td', { lang: 'hi', text: ex.hi }),
            U.el('td', { class: 'no-print' }, [renderAudioInline(U, ex.en, ex.hi, speechOk)])
          ]));
        });
        tbl.appendChild(tb);
        exTbl.appendChild(tbl);
        wrap.appendChild(exTbl);
      }
      if (c.takeawayHi) wrap.appendChild(U.el('p', { lang: 'hi', class: 'pdf-takeaway', text: '💡 ' + c.takeawayHi }));
      return wrap;
    }

    if (t === 'cards') {
      const grid = U.el('div', { class: 'pdf-cards-grid' });
      const tones = ['emerald', 'sky', 'rose', 'amber'];
      (c.items || []).forEach((it, idx) => {
        const card = U.el('article', { class: 'pdf-trio-card pdf-tone-' + (it.tone || tones[idx % tones.length]) });
        if (it.num) card.appendChild(U.el('div', { class: 'pdf-trio-num', text: it.num }));
        card.appendChild(U.el('div', { class: 'pdf-trio-title', text: it.titleEn || it.title || '' }));
        if (it.titleHi) card.appendChild(U.el('div', { lang: 'hi', class: 'pdf-trio-hi', text: it.titleHi }));
        if (it.descHi) card.appendChild(U.el('div', { lang: 'hi', class: 'pdf-trio-desc', text: it.descHi }));
        if (it.exampleEn) card.appendChild(U.el('div', { class: 'pdf-trio-ex', text: it.exampleEn }));
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      return wrap;
    }

    if (t === 'formula') {
      if (c.main) {
        wrap.appendChild(U.el('div', { class: 'pdf-formula-banner' }, [
          U.el('code', { text: c.main }),
          c.legendHi ? U.el('div', { lang: 'hi', class: 'pdf-formula-legend', text: c.legendHi }) : null
        ]));
      }
      if (Array.isArray(c.rows) && c.rows.length) {
        const tw = U.el('div', { class: 'table-wrap' });
        const tbl = U.el('table', { class: 'grammar-table pdf-table' });
        const headers = c.headers || ['Tense / Rule', 'Formula / Structure', 'हिंदी उदाहरण'];
        tbl.appendChild(U.el('thead', {}, [U.el('tr', {}, headers.map((h) => U.el('th', { text: h })))]));
        const tb = U.el('tbody');
        c.rows.forEach((r) => {
          tb.appendChild(U.el('tr', {}, r.map((cell, ci) => U.el('td', {
            lang: ci === r.length - 1 ? 'hi' : undefined,
            class: ci === 1 ? 'pdf-code-cell' : undefined,
            text: String(cell)
          }))));
        });
        tbl.appendChild(tb);
        tw.appendChild(tbl);
        wrap.appendChild(tw);
      }
      return wrap;
    }

    if (t === 'clues') {
      const box = U.el('div', { class: 'pdf-clues-box' });
      const chips = U.el('div', { class: 'pdf-clue-chips' });
      (c.endings || []).forEach((cl) => chips.appendChild(U.el('span', { lang: 'hi', class: 'pdf-clue-chip', text: cl })));
      box.appendChild(chips);
      if (c.exceptionHi) {
        box.appendChild(U.el('div', { lang: 'hi', class: 'pdf-clue-exc', text: '⚠️ अपवाद (Exceptions): ' + c.exceptionHi }));
      }
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'table') {
      if (c.introHi) wrap.appendChild(U.el('p', { lang: 'hi', class: 'pdf-body-hi', text: c.introHi }));
      const tw = U.el('div', { class: 'table-wrap' });
      const tbl = U.el('table', { class: 'grammar-table pdf-table' });
      tbl.appendChild(U.el('thead', {}, [U.el('tr', {}, (c.headers || []).map((h) => U.el('th', { text: h })))]));
      const tb = U.el('tbody');
      (c.rows || []).forEach((r) => {
        tb.appendChild(U.el('tr', {}, r.map((cell) => U.el('td', { text: String(cell) }))));
      });
      tbl.appendChild(tb);
      tw.appendChild(tbl);
      wrap.appendChild(tw);
      return wrap;
    }

    if (t === 'memoryTrick') {
      const box = U.el('div', { class: 'pdf-callout pdf-callout-trick' });
      box.appendChild(U.el('div', { class: 'pdf-callout-badge', text: '🧠 ' + (c.label || 'Memory Trick / याद रखने की Trick') }));
      (Array.isArray(c.lines) ? c.lines : [c.textHi || c.text]).filter(Boolean).forEach((ln) => {
        box.appendChild(U.el('p', { lang: 'hi', style: 'margin:4px 0;', text: ln }));
      });
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'goldenRule') {
      const box = U.el('div', { class: 'pdf-callout pdf-callout-golden' });
      box.appendChild(U.el('div', { class: 'pdf-callout-badge', text: '⭐ सबसे ज़रूरी Rule / Golden Rule' }));
      if (c.ruleHi) box.appendChild(U.el('p', { lang: 'hi', style: 'font-weight:800; margin:6px 0;', text: c.ruleHi }));
      const cmp = U.el('div', { class: 'pdf-wr-grid' }, [
        U.el('div', { class: 'pdf-wr-wrong' }, [
          U.el('span', { class: 'pdf-wr-tag', text: '❌ Wrong / गलत' }),
          U.el('div', { text: c.wrong || '' })
        ]),
        U.el('div', { class: 'pdf-wr-right' }, [
          U.el('span', { class: 'pdf-wr-tag', text: '✅ Correct / सही' }),
          U.el('div', { text: c.right || '' })
        ])
      ]);
      box.appendChild(cmp);
      if (c.whyHi) box.appendChild(U.el('p', { lang: 'hi', class: 'pdf-wr-why', text: 'क्यों? ' + c.whyHi }));
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'moods4') {
      const grid = U.el('div', { class: 'pdf-moods-grid' });
      (c.items || []).forEach((m) => {
        const mc = U.el('div', { class: 'pdf-mood-card' });
        mc.appendChild(U.el('div', { class: 'pdf-mood-head', text: m.mood }));
        mc.appendChild(U.el('code', { class: 'pdf-mood-formula', text: m.formula }));
        (m.examples || []).forEach((ex) => {
          mc.appendChild(U.el('div', { class: 'pdf-mood-ex' }, [
            U.el('div', { style: 'display:flex; justify-content:space-between; gap:6px; align-items:center;' }, [
              U.el('strong', { text: ex.en }),
              renderAudioInline(U, ex.en, ex.hi, speechOk)
            ]),
            U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: ex.hi })
          ]));
        });
        grid.appendChild(mc);
      });
      wrap.appendChild(grid);
      return wrap;
    }

    if (t === 'stepAnalysis') {
      if (c.sentence) {
        wrap.appendChild(U.el('div', { class: 'pdf-formula-banner' }, [
          U.el('span', { style: 'font-size:0.78rem; color:var(--text-secondary); display:block;', text: 'Sentence to Analyse / वाक्य:' }),
          U.el('strong', { style: 'font-size:1.12rem;', text: c.sentence })
        ]));
      }
      const grid = U.el('div', { class: 'pdf-steps-grid' });
      (c.steps || []).forEach((st, idx) => {
        let revealed = idx === 0;
        const sc = U.el('button', {
          type: 'button',
          class: 'pdf-step-card' + (revealed ? ' is-open' : '')
        });
        const paint = () => {
          sc.innerHTML = '';
          sc.classList.toggle('is-open', revealed);
          sc.appendChild(U.el('span', { class: 'pdf-step-badge', text: 'Step ' + (idx + 1) }));
          sc.appendChild(U.el('strong', { text: st.label }));
          sc.appendChild(U.el('div', {
            lang: 'hi',
            class: 'pdf-step-ans',
            text: revealed ? (st.answer + (st.noteHi ? ' — ' + st.noteHi : '')) : 'Tap to reveal / उत्तर देखने को टैप करें'
          }));
        };
        sc.addEventListener('click', () => { revealed = !revealed; paint(); });
        paint();
        grid.appendChild(sc);
      });
      wrap.appendChild(grid);
      return wrap;
    }

    if (t === 'arrangeGame') {
      const box = U.el('div', { class: 'pdf-act-box' });
      box.appendChild(U.el('p', { lang: 'hi', style: 'font-weight:700; margin:0 0 8px;', text: '🧩 शब्द जोड़कर सही वाक्य बनाओ: ' + (c.promptHi || '') }));
      const pool = (c.words || []).slice();
      const chosen = [];
      const ansRow = U.el('div', { class: 'pdf-arrange-slot' });
      const bankRow = U.el('div', { class: 'pdf-arrange-bank' });
      const fb = U.el('div', { class: 'pdf-act-fb' });

      const paint = () => {
        ansRow.innerHTML = '';
        if (!chosen.length) ansRow.appendChild(U.el('span', { style: 'font-size:0.82rem; color:var(--text-muted);', text: 'Tap words below in correct order...' }));
        chosen.forEach((wObj, i) => {
          ansRow.appendChild(U.el('button', {
            type: 'button',
            class: 'pdf-word-tile is-chosen',
            text: wObj.text,
            onClick: () => {
              chosen.splice(i, 1);
              pool.push(wObj);
              fb.textContent = '';
              paint();
            }
          }));
        });
        bankRow.innerHTML = '';
        pool.forEach((wObj, i) => {
          bankRow.appendChild(U.el('button', {
            type: 'button',
            class: 'pdf-word-tile',
            text: wObj.text,
            onClick: () => {
              pool.splice(i, 1);
              chosen.push(wObj);
              fb.textContent = '';
              paint();
            }
          }));
        });
      };
      // Deterministic scramble
      const origPool = pool.map((txt, i) => ({ id: i, text: txt }));
      pool.length = 0;
      origPool.forEach((o, i) => pool.splice((i * 2) % (pool.length + 1), 0, o));
      paint();

      const btnRow = U.el('div', { class: 'no-print', style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [
        U.el('button', {
          type: 'button', class: 'btn btn-sm btn-primary', text: '✓ Check Sentence',
          onClick: () => {
            const built = chosen.map((x) => x.text).join(' ').replace(/\s+([?.!,])/g, '$1').trim();
            const target = String(c.answer || '').trim();
            if (built.toLowerCase() === target.toLowerCase()) {
              fb.className = 'pdf-act-fb is-ok';
              fb.textContent = '✅ बिल्कुल सही! ' + target;
            } else {
              fb.className = 'pdf-act-fb is-bad';
              fb.textContent = '❌ फिर से कोशिश करें! Hint: सही वाक्य "' + target.split(' ')[0] + ' ..." से शुरू होता है।';
            }
          }
        }),
        U.el('button', {
          type: 'button', class: 'btn btn-sm btn-outline', text: '↺ Reset',
          onClick: () => {
            chosen.length = 0;
            pool.length = 0;
            origPool.forEach((o, i) => pool.splice((i * 2) % (pool.length + 1), 0, o));
            fb.textContent = '';
            paint();
          }
        })
      ]);
      box.appendChild(ansRow);
      box.appendChild(bankRow);
      box.appendChild(btnRow);
      box.appendChild(fb);
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'fillBlank') {
      const box = U.el('div', { class: 'pdf-act-box' });
      (c.items || []).forEach((it) => {
        const row = U.el('div', { class: 'pdf-fill-row' });
        const inp = U.el('input', { type: 'text', class: 'input-field pdf-fill-input', placeholder: 'type answer...' });
        const fb = U.el('span', { class: 'pdf-fill-fb' });
        row.appendChild(U.el('div', { class: 'pdf-fill-prompt' }, [
          U.el('strong', { text: it.en }),
          it.hi ? U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary);', text: it.hi }) : null
        ]));
        row.appendChild(U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap; align-items:center;' }, [
          inp,
          U.el('button', {
            type: 'button', class: 'btn btn-sm btn-outline no-print', text: 'Check',
            onClick: () => {
              const userVal = inp.value.trim().toLowerCase();
              const ok = String(it.answer || '').toLowerCase().split('|').map((x) => x.trim()).includes(userVal);
              fb.className = 'pdf-fill-fb ' + (ok ? 'is-ok' : 'is-bad');
              fb.textContent = ok ? '✅ सही!' : '❌ सही उत्तर: ' + it.answer.split('|')[0];
            }
          }),
          fb
        ]));
        box.appendChild(row);
      });
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'errorDetect') {
      const box = U.el('div', { class: 'pdf-act-box' });
      (c.items || []).forEach((it) => {
        const card = U.el('div', { class: 'pdf-err-card' });
        const ansBox = U.el('div', { class: 'pdf-err-ans', hidden: true });
        ansBox.appendChild(U.el('div', { style: 'font-weight:800; color:var(--secondary);', text: '✅ ' + it.correct }));
        ansBox.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: 'कारण: ' + it.whyHi }));
        const btn = U.el('button', {
          type: 'button', class: 'btn btn-sm btn-outline no-print', text: 'Show Fix / सुधार देखें',
          onClick: () => {
            ansBox.hidden = !ansBox.hidden;
            btn.textContent = ansBox.hidden ? 'Show Fix / सुधार देखें' : 'Hide Fix ▴';
          }
        });
        card.appendChild(U.el('div', { style: 'font-weight:700; color:var(--error-text);', text: '❌ ' + it.wrong }));
        card.appendChild(btn);
        card.appendChild(ansBox);
        box.appendChild(card);
      });
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'dialogue') {
      const box = U.el('div', { class: 'pdf-dialogue-box' });
      (c.lines || []).forEach((ln) => {
        box.appendChild(U.el('div', { class: 'pdf-dialogue-line' }, [
          U.el('strong', { class: 'pdf-dialogue-spk', text: ln.speaker + ':' }),
          U.el('div', { style: 'flex:1;' }, [
            U.el('div', { text: ln.en }),
            U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary);', text: ln.hi })
          ]),
          renderAudioInline(U, ln.en, ln.hi, speechOk)
        ]));
      });
      wrap.appendChild(box);
      return wrap;
    }

    if (t === 'note') {
      const box = U.el('div', { class: 'pdf-callout pdf-callout-info' });
      if (c.label) box.appendChild(U.el('div', { class: 'pdf-callout-badge', text: 'ℹ️ ' + c.label }));
      if (c.en) box.appendChild(U.el('p', { style: 'margin:4px 0;', text: c.en }));
      if (c.hi) box.appendChild(U.el('p', { lang: 'hi', style: 'margin:4px 0;', text: c.hi }));
      wrap.appendChild(box);
      return wrap;
    }

    return wrap;
  }

  function renderTieredQuiz(U, ch, lesson) {
    const qObj = lesson.quiz || {};
    const levels = ['beginner', 'intermediate', 'advanced'].filter((lv) => Array.isArray(qObj[lv]) && qObj[lv].length);
    if (!levels.length) return null;

    const wrap = U.el('section', { class: 'pdf-sec pdf-sec-quiz', id: 'pdf-quiz-section' });
    wrap.appendChild(U.el('h3', { class: 'pdf-sec-title' }, [
      U.el('span', { class: 'pdf-sec-num', text: 'Q' }),
      U.el('span', { text: 'Test Yourself (3 Difficulty Levels) ' }),
      U.el('span', { lang: 'hi', class: 'pdf-sec-title-hi', text: '— अपना ज्ञान जाँचो' })
    ]));

    let curLv = levels[0];
    const lvBar = U.el('div', { class: 'pdf-quiz-lv-bar no-print' });
    const stage = U.el('div', { class: 'pdf-quiz-stage' });

    const drawQuiz = () => {
      lvBar.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b.dataset.lv === curLv));
      stage.innerHTML = '';
      const qs = qObj[curLv] || [];
      const prev = getQuizAttempt(ch.id, curLv);
      if (prev) {
        stage.appendChild(U.el('div', { class: 'badge badge-success', style: 'margin-bottom:8px;', text: 'Best Score: ' + prev.best + '/' + prev.total + ' (Attempts: ' + prev.attempts + ')' }));
      }
      const picks = {};
      const qEls = [];
      qs.forEach((item, idx) => {
        const card = U.el('div', { class: 'pdf-q-card' });
        card.appendChild(U.el('div', { class: 'pdf-q-text', text: 'Q' + (idx + 1) + '. ' + item.q }));
        const optsWrap = U.el('div', { class: 'pdf-q-opts' });
        item.options.forEach((opt, oi) => {
          const id = 'pdfq-' + curLv + '-' + idx + '-' + oi;
          const lbl = U.el('label', { class: 'pdf-q-opt', for: id });
          const rad = U.el('input', { type: 'radio', name: 'pdfq-' + curLv + '-' + idx, id, value: String(oi) });
          rad.addEventListener('change', () => { picks[idx] = oi; });
          lbl.appendChild(rad);
          lbl.appendChild(U.el('span', { text: opt }));
          optsWrap.appendChild(lbl);
        });
        const expEl = U.el('div', { lang: 'hi', class: 'pdf-q-exp', hidden: true });
        card.appendChild(optsWrap);
        card.appendChild(expEl);
        qEls.push({ item, idx, expEl, card });
        stage.appendChild(card);
      });

      const resultBox = U.el('div', { class: 'pdf-quiz-result', hidden: true });
      const checkBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-primary btn-sm no-print',
        id: 'pdf-quiz-check-btn',
        text: '✓ Check Answers / उत्तर जाँचें',
        onClick: () => {
          let score = 0;
          qEls.forEach(({ item, idx, expEl, card }) => {
            const picked = picks[idx];
            const ok = picked === item.answer;
            if (ok) score += 1;
            card.classList.toggle('is-q-ok', ok);
            card.classList.toggle('is-q-bad', !ok);
            expEl.hidden = false;
            expEl.textContent = (ok ? '✅ सही! ' : '❌ सही उत्तर: "' + item.options[item.answer] + '" — ') + (item.whyHi || '');
          });
          recordQuizAttempt(ch.id, curLv, score, qs.length);
          resultBox.hidden = false;
          resultBox.textContent = 'Score: ' + score + ' / ' + qs.length + ' (' + Math.round((score / qs.length) * 100) + '%) — ' + (score === qs.length ? 'शानदार! आप अगले स्तर के लिए तैयार हैं!' : 'गलत उत्तरों की व्याख्या ऊपर पढ़ें और फिर प्रयास करें।');
        }
      });
      stage.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; align-items:center;' }, [checkBtn, resultBox]));
    };

    const LV_LABELS = { beginner: '🟢 Beginner', intermediate: '🟡 Intermediate', advanced: '🔴 Advanced' };
    levels.forEach((lv) => {
      lvBar.appendChild(U.el('button', {
        type: 'button',
        class: 'az-pill' + (lv === curLv ? ' is-active' : ''),
        'data-lv': lv,
        text: LV_LABELS[lv] || lv,
        onClick: () => { curLv = lv; drawQuiz(); }
      }));
    });
    wrap.appendChild(lvBar);
    wrap.appendChild(stage);
    drawQuiz();
    return wrap;
  }

  function renderPdfLessonPanel(ch, prev, next) {
    const U = global.GrammarUtils;
    const lesson = getPdfLesson(ch.id);
    if (!lesson) return null;

    const speechOk = Boolean(U.isSpeechSupported && U.isSpeechSupported());
    const root = U.el('div', { class: 'pdf-lesson-root', id: 'ch-pdf-lesson-view' });

    // Top Header Banner (Zero-to-Master + Honest TTS badge + Actions)
    const banner = U.el('header', { class: 'pdf-hero-banner' });
    const metaRow = U.el('div', { class: 'pdf-meta-row' });
    metaRow.appendChild(U.el('span', { class: 'badge badge-primary', text: 'PDF-Style Zero-to-Master' }));
    metaRow.appendChild(U.el('span', { class: 'badge badge-secondary', text: lesson.level || ch.difficulty || 'Beginner' }));
    metaRow.appendChild(U.el('span', { class: 'badge', text: speechOk ? '🔊 Audio Ready' : '🔇 Device TTS Unavailable (Text Mode)' }));
    if (Array.isArray(lesson.prerequisites) && lesson.prerequisites.length) {
      metaRow.appendChild(U.el('span', { class: 'badge', text: 'Prereq: ' + lesson.prerequisites.join(', ') }));
    }
    banner.appendChild(metaRow);
    banner.appendChild(U.el('h2', { class: 'pdf-hero-title', text: 'Chapter ' + ch.number + ': ' + (lesson.titleEn || ch.title.en) }));
    if (lesson.titleHi || ch.title.hi) {
      banner.appendChild(U.el('p', { lang: 'hi', class: 'pdf-hero-sub', text: lesson.titleHi || ch.title.hi }));
    }

    if (Array.isArray(lesson.learningObjectives) && lesson.learningObjectives.length) {
      const objUl = U.el('ul', { class: 'pdf-obj-list' });
      lesson.learningObjectives.forEach((o) => objUl.appendChild(U.el('li', { lang: 'hi', text: '✓ ' + o })));
      banner.appendChild(objUl);
    }

    const actionBar = U.el('div', { class: 'pdf-action-bar no-print' }, [
      U.el('button', {
        type: 'button',
        id: 'pdf-print-sheet-btn',
        class: 'btn btn-sm btn-primary',
        text: '🖨 Print / Save PDF Sheet',
        onClick: () => window.print()
      }),
      U.el('button', {
        type: 'button',
        id: 'pdf-add-sm2-btn',
        class: 'btn btn-sm btn-amber',
        text: '🧠 Add to SM-2 Revision (1·3·7·14·30d)',
        onClick: () => {
          const added = pushSm2Item('pdf-ch-' + ch.id, 'Ch ' + ch.number + ': ' + (lesson.titleEn || ch.title.en), (lesson.summary && lesson.summary.hi) || ch.title.hi, 'Chapter Revision');
          if (U.toast) U.toast(added ? 'Added to SM-2 Spaced Revision schedule!' : 'Already scheduled in SM-2 Hub!', added ? 'success' : 'info');
        }
      })
    ]);
    banner.appendChild(actionBar);
    root.appendChild(banner);

    // Flexible Sections
    (lesson.sections || []).forEach((sec) => {
      root.appendChild(renderSection(U, sec, lesson, speechOk));
    });

    // 3-Level Quiz
    const qNode = renderTieredQuiz(U, ch, lesson);
    if (qNode) root.appendChild(qNode);

    // One-Page Revision Summary + Next Lesson Bridge
    if (lesson.summary) {
      const sumBox = U.el('section', { class: 'pdf-sec pdf-summary-box' });
      sumBox.appendChild(U.el('h3', { class: 'pdf-sec-title' }, [
        U.el('span', { class: 'pdf-sec-num', text: '✓' }),
        U.el('span', { text: 'Quick Revision Summary ' }),
        U.el('span', { lang: 'hi', class: 'pdf-sec-title-hi', text: '— आज तुमने क्या सीखा?' })
      ]));
      const sGrid = U.el('div', { class: 'pdf-wr-grid' }, [
        U.el('div', { class: 'pdf-sum-col' }, [
          U.el('strong', { text: 'English — What You Learned' }),
          U.el('p', { text: lesson.summary.en || '' })
        ]),
        U.el('div', { class: 'pdf-sum-col' }, [
          U.el('strong', { lang: 'hi', text: 'हिन्दी — सारांश' }),
          U.el('p', { lang: 'hi', text: lesson.summary.hi || '' })
        ])
      ]);
      sumBox.appendChild(sGrid);
      if (lesson.summary.nextHi || next) {
        const navRow = U.el('div', { class: 'pdf-next-bridge no-print' });
        if (lesson.summary.nextHi) navRow.appendChild(U.el('span', { lang: 'hi', text: '➡️ ' + lesson.summary.nextHi }));
        if (next) navRow.appendChild(U.el('a', { href: '#/chapter/' + next.id, class: 'btn btn-sm btn-primary', text: 'Next: Ch ' + next.number + ' →' }));
        sumBox.appendChild(navRow);
      }
      root.appendChild(sumBox);
    }

    return root;
  }

  global.GrammarPdfLessonMode = {
    getPdfLesson,
    hasPdfLesson,
    renderPdfLessonPanel
  };
})(window);
