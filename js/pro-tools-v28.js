/* ==========================================================================
   GrammarSimulator Studio v2.8.0 — Pro Tools Pack
   1. Self-Voice Recorder & Side-by-Side Comparison Lab (MediaRecorder)
   2. Smart Exam Countdown & Auto Daily Study Timetable
   3. Guided Essay / Formal Letter / Notice / Resume Builder + Word Count
   4. Daily Mini-League & Friend Challenge Score Card (PNG + GSCHAL1 Code)
   5. Anki / CSV Export for Bookmarks, Words & Verbs
   ========================================================================== */
(function (global) {
  'use strict';

  /* =========================================================================
     1. SELF-VOICE RECORDER & SIDE-BY-SIDE COMPARISON LAB (MediaRecorder)
     ========================================================================= */
  function renderVoiceRecorderTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const SAMPLES = [
      ['Could you please repeat that sentence slowly?', 'क्या आप कृपया वह वाक्य धीरे-धीरे दोहरा सकते हैं?'],
      ['She has been preparing for the exam since morning.', 'वह सुबह से परीक्षा की तैयारी कर रही है।'],
      ['My biggest strength is staying calm under pressure.', 'मेरी सबसे बड़ी ताकत दबाव में शांत रहना है।'],
      ['Honesty and consistent practice lead to lasting success.', 'ईमानदारी और निरंतर अभ्यास स्थायी सफलता दिलाते हैं।'],
      ['The train arrives at platform number four precisely at six.', 'ट्रेन ठीक छह बजे प्लेटफॉर्म नंबर चार पर आती है।']
    ];

    let idx = 0;
    let mediaRecorder = null;
    let chunks = [];
    let recordedUrl = '';
    let activeStream = null;
    let isRec = false;

    const card = U.el('section', { class: 'card', id: 'v28-recorder-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Self-Voice Recorder & Pronunciation Comparison Lab',
      hi: 'अपनी आवाज़ रिकॉर्ड करें और ऐप की Model Audio से तुलना करें'
    }));

    const pickSel = U.el('select', { class: 'select-field', id: 'rec-sentence-select', style: 'max-width:520px; margin-top:8px;' });
    SAMPLES.forEach(([en], i) => pickSel.appendChild(U.el('option', { value: String(i), text: (i + 1) + '. ' + en })));

    const enBox = U.el('div', { id: 'rec-model-en', style: 'font-size:1.08rem; font-weight:800; color:var(--text-primary);' });
    const hiBox = U.el('div', { id: 'rec-model-hi', lang: 'hi', style: 'font-size:0.9rem; color:var(--text-hindi); margin-top:3px;' });
    const statusEl = U.el('div', { id: 'rec-status', style: 'font-size:0.84rem; font-weight:700; color:var(--primary); margin:8px 0;' }, [document.createTextNode('Ready — Step 1: Listen to Model Audio, Step 2: Record your voice.')]);
    const audioEl = U.el('audio', { id: 'rec-playback-audio', controls: 'controls', style: 'width:100%; max-width:440px; margin-top:6px;', hidden: true });
    const dlLink = U.el('a', { id: 'rec-download-link', class: 'btn btn-xs btn-outline', download: 'my-pronunciation.webm', text: '⬇️ Download Clip', hidden: true });

    function refreshPrompt() {
      enBox.textContent = '🇬🇧 ' + SAMPLES[idx][0];
      hiBox.textContent = '🇮🇳 ' + SAMPLES[idx][1];
    }
    pickSel.addEventListener('change', () => { idx = Number(pickSel.value) || 0; refreshPrompt(); });

    const recBtn = U.el('button', { type: 'button', id: 'rec-toggle-btn', class: 'btn btn-sm btn-danger', text: '🎙️ Record My Voice' });
    const playMineBtn = U.el('button', { type: 'button', id: 'rec-play-mine-btn', class: 'btn btn-sm btn-outline', text: '▶️ Play My Voice', disabled: true });
    const compareBtn = U.el('button', { type: 'button', id: 'rec-compare-btn', class: 'btn btn-sm us-btn-emerald', text: '🔁 Compare (Model → Mine)', disabled: true });

    function cleanupStream() {
      if (activeStream) {
        activeStream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
        activeStream = null;
      }
    }

    recBtn.addEventListener('click', () => {
      if (isRec && mediaRecorder) {
        try { mediaRecorder.stop(); } catch (_) {}
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        statusEl.style.color = 'var(--error-text)';
        statusEl.textContent = '⚠️ Voice recording (MediaRecorder) is unavailable in this browser/WebView. Use Chrome/Edge or Android Mic Practice tab.';
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        activeStream = stream;
        chunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        mediaRecorder.onstop = () => {
          cleanupStream();
          isRec = false;
          recBtn.textContent = '🎙️ Record Again';
          const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
          if (recordedUrl) try { URL.revokeObjectURL(recordedUrl); } catch (_) {}
          recordedUrl = URL.createObjectURL(blob);
          audioEl.src = recordedUrl;
          audioEl.hidden = false;
          dlLink.href = recordedUrl;
          dlLink.hidden = false;
          playMineBtn.disabled = false;
          compareBtn.disabled = false;
          statusEl.style.color = 'var(--success-text)';
          statusEl.textContent = '✅ Recording saved! Tap "Compare (Model → Mine)" to hear the difference.';
        };
        mediaRecorder.start();
        isRec = true;
        recBtn.textContent = '⏹ Stop Recording';
        statusEl.style.color = '#DC2626';
        statusEl.textContent = '● Recording... Speak the sentence aloud clearly!';
      }).catch((err) => {
        statusEl.style.color = 'var(--error-text)';
        statusEl.textContent = '⚠️ Microphone permission denied or unavailable: ' + (err && err.message ? err.message : 'Check permissions');
      });
    });

    playMineBtn.addEventListener('click', () => {
      if (!recordedUrl) return;
      audioEl.currentTime = 0;
      audioEl.play().catch(() => {});
    });

    compareBtn.addEventListener('click', () => {
      if (!recordedUrl) return;
      statusEl.textContent = '🔊 Step 1/2: Playing Model Audio...';
      U.speakEnglish(SAMPLES[idx][0], {
        rate: 0.9,
        onEnd: () => {
          statusEl.textContent = '🎙️ Step 2/2: Playing YOUR Recording...';
          audioEl.currentTime = 0;
          audioEl.play().catch(() => {});
        }
      });
    });

    card.appendChild(pickSel);
    card.appendChild(U.el('div', { class: 'subtopic-card', style: 'margin:10px 0;' }, [enBox, hiBox]));
    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [
      U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '🔊 1. Play Model Audio', onClick: () => U.speakEnglish(SAMPLES[idx][0], { rate: 0.9 }) }),
      recBtn,
      playMineBtn,
      compareBtn,
      dlLink
    ]));
    card.appendChild(statusEl);
    card.appendChild(audioEl);
    container.appendChild(card);
    refreshPrompt();
  }

  /* =========================================================================
     2. SMART EXAM COUNTDOWN & AUTO DAILY STUDY TIMETABLE
     ========================================================================= */
  const TT_KEY = 'gs_exam_timetable_v1';

  function renderExamTimetableTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    let state = {
      examName: 'Class 12 / SSC Exam',
      examDate: '',
      goal: 'all',
      doneDays: {}
    };
    try {
      const raw = JSON.parse(localStorage.getItem(TT_KEY) || 'null');
      if (raw && raw.examName) state = Object.assign(state, raw);
    } catch (_) {}
    if (!state.examDate) {
      const d = new Date(Date.now() + 30 * 86400000);
      state.examDate = d.toISOString().slice(0, 10);
    }
    const save = () => { try { localStorage.setItem(TT_KEY, JSON.stringify(state)); } catch (_) {} };

    const card = U.el('section', { class: 'card', id: 'v28-timetable-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Smart Exam Countdown & Auto Daily Study Timetable',
      hi: 'परीक्षा काउंटडाउन व ऑटो दैनिक अध्ययन टाइमटेबल'
    }));

    const nameIn = U.el('input', { type: 'text', id: 'tt-exam-name', class: 'input-field', value: state.examName, placeholder: 'Exam name...' });
    const dateIn = U.el('input', { type: 'date', id: 'tt-exam-date', class: 'input-field', value: state.examDate });
    const countdownBadge = U.el('span', { class: 'badge badge-primary', id: 'tt-countdown-badge', style: 'font-size:0.88rem; padding:6px 12px;' });
    const listHost = U.el('div', { id: 'tt-days-list', class: 'grid-2', style: 'gap:10px; margin-top:12px;' });

    function drawPlan() {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const target = new Date(state.examDate + 'T00:00:00');
      const daysLeft = Math.max(1, Math.ceil((target - now) / 86400000));
      countdownBadge.textContent = '⏳ ' + daysLeft + ' Day(s) Left for ' + state.examName;

      const meta = (global.GrammarCurriculum && global.GrammarCurriculum.getCurriculumMeta) ? global.GrammarCurriculum.getCurriculumMeta() : { chapters: [] };
      const allChs = meta.chapters || [];
      const showDays = Math.min(14, daysLeft);
      const chPerDay = Math.max(1, Math.ceil(allChs.length / Math.max(1, daysLeft)));

      listHost.innerHTML = '';
      let chCursor = 0;
      for (let d = 1; d <= showDays; d++) {
        const dt = new Date(now.getTime() + (d - 1) * 86400000);
        const iso = dt.toISOString().slice(0, 10);
        const isDone = Boolean(state.doneDays[iso]);
        const slice = allChs.slice(chCursor, chCursor + chPerDay);
        chCursor = (chCursor + chPerDay) % Math.max(1, allChs.length);
        const chLabel = slice.length ? slice.map((c) => 'Ch ' + c.number).join(' + ') : ('Revision Set ' + d);

        const cb = U.el('input', { type: 'checkbox' });
        cb.checked = isDone;
        cb.addEventListener('change', () => {
          state.doneDays[iso] = cb.checked;
          save();
          drawPlan();
        });

        const tile = U.el('div', {
          class: 'subtopic-card',
          style: 'margin:0; border-top:4px solid ' + (isDone ? '#10B981' : (d === 1 ? '#F59E0B' : '#3B82F6')) + '; opacity:' + (isDone ? '0.82' : '1') + ';'
        }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('label', { style: 'display:flex; align-items:center; gap:6px; font-weight:800; font-size:0.86rem; cursor:pointer;' }, [
              cb,
              U.el('span', { text: (d === 1 ? '📌 Today · ' : ('Day ' + d + ' · ')) + iso })
            ]),
            U.el('span', { class: 'badge ' + (isDone ? 'badge-success' : ''), text: isDone ? 'Done ✓' : 'Planned' })
          ]),
          U.el('div', { style: 'font-size:0.82rem; margin-top:6px; line-height:1.5;' }, [
            U.el('div', { text: '📚 Chapters: ' + chLabel }),
            U.el('div', { text: '📖 Vocab: 15 Oxford Words + 5 Silent Words' }),
            U.el('div', { text: '🔁 Tenses: 10 Sentences · 🧠 1 Unseen Passage' })
          ])
        ]);
        listHost.appendChild(tile);
      }
    }

    const genBtn = U.el('button', {
      type: 'button',
      id: 'tt-generate-btn',
      class: 'btn btn-sm btn-primary',
      text: '📅 Update Timetable',
      onClick: () => {
        state.examName = (nameIn.value || 'Target Exam').trim();
        state.examDate = dateIn.value || state.examDate;
        save();
        drawPlan();
        U.toast('Timetable updated!', 'success');
      }
    });
    const reschedBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-amber',
      text: '↻ Shift Missed Days (+1d)',
      onClick: () => {
        const d = new Date(state.examDate + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        state.examDate = d.toISOString().slice(0, 10);
        dateIn.value = state.examDate;
        save();
        drawPlan();
        U.toast('Schedule shifted forward by 1 day.', 'info');
      }
    });

    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px;' }, [nameIn, dateIn, genBtn, reschedBtn, countdownBadge]));
    card.appendChild(listHost);
    container.appendChild(card);
    drawPlan();
  }

  /* =========================================================================
     3. GUIDED ESSAY / FORMAL LETTER / NOTICE / RESUME BUILDER
     ========================================================================= */
  const WRITER_TEMPLATES = {
    essay: {
      label: 'Essay / निबंध',
      guide: 'Structure: (1) Introduction + Hook → (2) 2–3 Body Points with Examples → (3) Conclusion.',
      sample: 'Title: The Value of Daily Reading\n\nIntroduction:\nReading for just fifteen minutes every day is one of the strongest habits a student can build.\n\nBody:\nFirstly, daily reading strengthens vocabulary and grammar naturally inside real context. Secondly, it sharpens concentration, imagination, and clear writing skills for exams and interviews.\n\nConclusion:\nIn short, consistent reading transforms ordinary effort into lifelong confidence.'
    },
    letter: {
      label: 'Formal Letter / औपचारिक पत्र',
      guide: 'Remember: Unknown name → "Yours faithfully" | Known name → "Yours sincerely".',
      sample: 'Sender Address:\nJaipur, Rajasthan\nDate: 22 December 2026\n\nTo,\nThe Principal,\nModel Public School\n\nSubject: Request for Two Days Leave\n\nRespected Sir/Madam,\nI respectfully submit that I need two days leave due to a family function on 24 and 25 December 2026. I will complete all missed classwork promptly.\n\nYours faithfully,\nAarav Sharma\nClass 10-A'
    },
    notice: {
      label: 'Notice / सूचना',
      guide: 'Include: Organization Name · NOTICE · Date · Title · WHO/WHEN/WHERE · Signatory.',
      sample: 'GRAMMARSIMULATOR STUDY CLUB\nNOTICE\n22 December 2026\n\nEnglish Debate Competition\nAll students from Classes 8–12 are informed that an Inter-Class Debate Competition will be held on 28 December 2026 at 10:00 AM in the Auditorium. Interested students may submit their names by 25 December.\n\nRiya Verma\nSecretary, Literary Club'
    },
    resume: {
      label: 'Resume / Bio-Data',
      guide: 'Keep action verbs strong: Developed, Managed, Collaborated, Improved, Achieved.',
      sample: 'Name: RAJ KUMAR\nContact: example@email.com | India\n\nCareer Objective:\nDedicated educator and developer building accessible offline bilingual learning tools.\n\nKey Skills:\n• English & Hindi Communication\n• Problem Solving & Curriculum Design\n• Technical Documentation\n\nEducation:\n• Bachelor Degree — First Division\n\nDeclaration:\nI hereby declare that the details above are true to the best of my knowledge.'
    }
  };

  function renderEssayWriterTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    let cur = 'essay';
    const card = U.el('section', { class: 'card', id: 'v28-writer-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Guided Essay, Formal Letter, Notice & Resume Builder',
      hi: 'निबंध, पत्र, नोटिस व रिज़्यूमे बिल्डर (वर्ड काउंट व रीडिंग लेवल)'
    }));

    const tabBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin:10px 0;' });
    const guideEl = U.el('div', { class: 'panel panel-definition', id: 'writer-guide-box', style: 'margin-bottom:8px; font-size:0.84rem;' });
    const ta = U.el('textarea', { id: 'writer-textarea', class: 'input-field', rows: '11', style: 'width:100%; font-size:0.9rem; line-height:1.6;' });
    const statsBar = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin:8px 0;' });
    const wcBadge = U.el('span', { class: 'badge badge-primary', id: 'writer-wc', text: 'Words: 0' });
    const ccBadge = U.el('span', { class: 'badge', id: 'writer-cc', text: 'Chars: 0' });
    const rtBadge = U.el('span', { class: 'badge', id: 'writer-rt', text: 'Read: 0 min' });
    const lvlBadge = U.el('span', { class: 'badge badge-success', id: 'writer-lvl', text: 'Level: A2' });
    statsBar.appendChild(wcBadge); statsBar.appendChild(ccBadge); statsBar.appendChild(rtBadge); statsBar.appendChild(lvlBadge);

    function updateStats() {
      const txt = ta.value || '';
      const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
      const chars = txt.length;
      const mins = Math.max(1, Math.ceil(words / 180));
      const avgLen = words ? (txt.replace(/\s+/g, '').length / words) : 0;
      const lvl = avgLen >= 5.6 ? 'C1 Advanced' : (avgLen >= 5.0 ? 'B2 Upper-Int' : (avgLen >= 4.4 ? 'B1 Intermediate' : 'A2 Clear'));
      wcBadge.textContent = 'Words: ' + words;
      ccBadge.textContent = 'Chars: ' + chars;
      rtBadge.textContent = 'Read: ~' + mins + ' min';
      lvlBadge.textContent = 'Level: ' + lvl;
    }

    function selectTmpl(key) {
      cur = key;
      const tm = WRITER_TEMPLATES[key];
      guideEl.textContent = '💡 ' + tm.guide;
      ta.value = tm.sample;
      Array.from(tabBar.children).forEach((b) => b.className = 'btn btn-xs ' + (b.dataset.wkey === key ? 'btn-primary' : 'btn-outline'));
      updateStats();
    }

    Object.keys(WRITER_TEMPLATES).forEach((k) => {
      tabBar.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (k === cur ? 'btn-primary' : 'btn-outline'),
        'data-wkey': k,
        text: WRITER_TEMPLATES[k].label,
        onClick: () => selectTmpl(k)
      }));
    });
    ta.addEventListener('input', updateStats);

    const actions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;' }, [
      U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '🖨️ Print / Save PDF', onClick: () => window.print() }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        text: '⬇️ Download .txt',
        onClick: () => {
          const blob = new Blob([ta.value || ''], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'GrammarSimulator-' + cur + '.txt'; a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-sm us-btn-emerald',
        text: '💬 WhatsApp Share',
        onClick: () => window.open('https://wa.me/?text=' + encodeURIComponent(ta.value || ''), '_blank', 'noopener')
      }),
      U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '🔊 Listen EN', onClick: () => U.speakEnglish(ta.value, { rate: 0.92 }) })
    ]);

    card.appendChild(tabBar);
    card.appendChild(U.el('div', { style: 'margin-bottom:8px;' }, [
      U.el('a', { href: '#/lab?tab=writing-blueprints', class: 'btn btn-xs btn-amber', text: '📐 Open 18 Visual Layout Blueprints (Letter · CV · Notice · Speech · Article...) →' })
    ]));
    card.appendChild(guideEl);
    card.appendChild(statsBar);
    card.appendChild(ta);
    card.appendChild(actions);
    container.appendChild(card);
    selectTmpl('essay');
    try {
      const pending = localStorage.getItem('gs_wb_pending_draft');
      if (pending) {
        localStorage.removeItem('gs_wb_pending_draft');
        ta.value = pending;
        guideEl.textContent = '💡 Loaded Blueprint Sample! Edit freely, check Word Count, Print or Share.';
        updateStats();
      }
    } catch (_) {}
  }

  /* =========================================================================
     4. DAILY MINI-LEAGUE & FRIEND CHALLENGE SCORE CARD (PNG + GSCHAL1 Code)
     ========================================================================= */
  function renderChallengeCardTool(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const stats = (global.GrammarProgress && global.GrammarProgress.getOverallStats) ? global.GrammarProgress.getOverallStats() : { completed: 0, totalChapters: 75, pct: 0, accuracy: 0 };
    const xp = (global.GrammarProgress && global.GrammarProgress.getXpProfile) ? global.GrammarProgress.getXpProfile() : { xp: 0, rank: { title: 'Seed', icon: '🌱' } };
    const s = (global.GrammarSettings && global.GrammarSettings.getSettings) ? global.GrammarSettings.getSettings() : {};
    const prog = (global.GrammarStorage && global.GrammarStorage.getState().progress) || {};
    let bestWpm = 0;
    try { bestWpm = Number(localStorage.getItem('gs_best_wpm') || 0); } catch (_) {}

    const card = U.el('section', { class: 'card', id: 'v28-challenge-card' });
    card.appendChild(U.bilingualHeading('h2', {
      en: 'Daily Mini-League & Friend Challenge Score Card (PNG)',
      hi: 'दोस्त चैलेंज स्कोर कार्ड (PNG डाउनलोड + GSCHAL1 कोड मुकाबला)'
    }));

    const cv = document.createElement('canvas');
    cv.id = 'challenge-score-canvas';
    cv.width = 960; cv.height = 520;
    cv.style.cssText = 'width:100%; max-width:680px; height:auto; border-radius:16px; display:block; margin:10px auto; box-shadow:var(--shadow-md);';

    function drawCard() {
      const ctx = cv.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 960, 520);
      g.addColorStop(0, '#0B2152'); g.addColorStop(0.55, '#1D4ED8'); g.addColorStop(1, '#6D28D9');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 520);

      // Decorative circles
      ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.beginPath(); ctx.arc(850, 90, 140, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(251,191,36,0.16)'; ctx.beginPath(); ctx.arc(110, 440, 150, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#FDE047';
      ctx.font = 'bold 20px system-ui, sans-serif';
      ctx.fillText('GRAMMARSIMULATOR • CHALLENGE CARD', 48, 56);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 46px system-ui, sans-serif';
      ctx.fillText(s.studentName || 'Grammar Champion', 48, 120);

      ctx.fillStyle = '#BAE6FD';
      ctx.font = '24px system-ui, sans-serif';
      ctx.fillText('Rank: ' + xp.rank.title + '  •  ' + xp.xp + ' XP', 48, 162);

      const tiles = [
        ['🔥 Streak', (prog.streakDays || 0) + ' Days', '#F59E0B'],
        ['🎯 Accuracy', stats.accuracy + '%', '#10B981'],
        ['⌨️ Best WPM', bestWpm + ' WPM', '#38BDF8'],
        ['📚 Chapters', stats.completed + '/' + stats.totalChapters, '#C084FC']
      ];
      tiles.forEach(([lbl, val, col], i) => {
        const tx = 48 + i * 222;
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(tx, 215, 200, 145);
        ctx.fillStyle = col;
        ctx.fillRect(tx, 215, 200, 8);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 20px system-ui, sans-serif';
        ctx.fillText(lbl, tx + 18, 262);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 38px system-ui, sans-serif';
        ctx.fillText(val, tx + 18, 326);
      });

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '20px system-ui, sans-serif';
      ctx.fillText('Can you beat my score in GrammarSimulator? • Dev: RAJ KUMAR', 48, 456);
    }
    drawCard();

    const myPayload = {
      name: s.studentName || 'Student',
      xp: xp.xp,
      acc: stats.accuracy,
      streak: prog.streakDays || 0,
      wpm: bestWpm
    };
    const chalCode = 'GSCHAL1:' + btoa(unescape(encodeURIComponent(JSON.stringify(myPayload))));
    const codeOut = U.el('input', { type: 'text', readonly: 'readonly', class: 'input-field', value: chalCode, id: 'chal-code-out', style: 'font-size:0.76rem; flex:1 1 220px;' });
    const cmpIn = U.el('input', { type: 'text', class: 'input-field', id: 'chal-code-in', placeholder: 'Paste friend GSCHAL1:... code to compare!', style: 'font-size:0.78rem; flex:1 1 220px;' });
    const cmpRes = U.el('div', { id: 'chal-compare-result', style: 'margin-top:8px;' });

    card.appendChild(cv);
    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:12px;' }, [
      U.el('button', {
        type: 'button',
        id: 'chal-download-png-btn',
        class: 'btn btn-sm btn-primary',
        text: '🖼️ Download Challenge PNG',
        onClick: () => {
          const url = cv.toDataURL('image/png');
          if (U.downloadDataUrl) U.downloadDataUrl(url, 'GrammarSimulator-Challenge-Card.png');
          else {
            const a = document.createElement('a'); a.href = url; a.download = 'GrammarSimulator-Challenge-Card.png'; a.click();
          }
        }
      }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-sm us-btn-emerald',
        text: '📤 Share Challenge PNG',
        onClick: () => {
          const url = cv.toDataURL('image/png');
          if (U.shareContent) U.shareContent('GrammarSimulator Challenge', 'Beat my score: ' + xp.xp + ' XP, ' + bestWpm + ' WPM!', url);
        }
      }),
      U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        text: '📋 Copy GSCHAL1 Code',
        onClick: () => {
          if (navigator.clipboard) navigator.clipboard.writeText(chalCode).catch(() => {});
          U.toast('Challenge code copied!', 'success');
        }
      })
    ]));
    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px;' }, [codeOut]));
    card.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
      cmpIn,
      U.el('button', {
        type: 'button',
        id: 'chal-compare-btn',
        class: 'btn btn-sm btn-amber',
        text: '⚔️ Compare Scores',
        onClick: () => {
          try {
            const raw = (cmpIn.value || '').trim().replace(/^GSCHAL1:/, '');
            const friend = JSON.parse(decodeURIComponent(escape(atob(raw))));
            cmpRes.innerHTML = '';
            const win = xp.xp >= (friend.xp || 0);
            cmpRes.appendChild(U.el('div', { class: 'us-status-callout ' + (win ? 'is-tip' : 'is-info') }, [
              U.el('strong', { text: (win ? '🏆 You Lead! ' : '🔥 Catch Up! ') + 'You: ' + xp.xp + ' XP vs ' + (friend.name || 'Friend') + ': ' + (friend.xp || 0) + ' XP' }),
              U.el('div', { style: 'font-size:0.8rem;', text: 'Accuracy: ' + stats.accuracy + '% vs ' + (friend.acc || 0) + '% · WPM: ' + bestWpm + ' vs ' + (friend.wpm || 0) })
            ]));
          } catch (_) {
            U.toast('Invalid GSCHAL1 code.', 'warn');
          }
        }
      })
    ]));
    card.appendChild(cmpRes);
    container.appendChild(card);
  }

  /* =========================================================================
     5. ANKI / CSV FLASHCARD EXPORT (Bookmarks, Words & Verbs)
     ========================================================================= */
  function csvCell(v) {
    return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  }

  function exportBookmarksCsv() {
    const U = global.GrammarUtils;
    const st = (global.GrammarStorage && global.GrammarStorage.getState) ? global.GrammarStorage.getState() : {};
    const bms = (st.progress && Array.isArray(st.progress.bookmarks)) ? st.progress.bookmarks : [];
    const notesObj = (st.progress && st.progress.notes) || {};

    const rows = [['Front (English)', 'Back (Hindi / Meaning)', 'Type', 'Tags']];
    bms.forEach((b) => {
      rows.push([b.en || b.title || b.id || '', b.hi || b.subtitle || '', b.type || 'bookmark', 'GrammarSimulator']);
    });
    Object.keys(notesObj).forEach((chId) => {
      const n = notesObj[chId];
      if (n && n.text) rows.push(['Note: ' + chId, n.text, 'chapter-note', 'GrammarSimulator-Notes']);
    });
    if (rows.length === 1) {
      // Include starter top-5 review verbs so CSV is always useful
      [
        ['Go / Went / Gone', 'जाना (Irregular Verb)', 'verb', 'GrammarSimulator-Starter'],
        ['Write / Wrote / Written', 'लिखना (Irregular Verb)', 'verb', 'GrammarSimulator-Starter'],
        ['Speak / Spoke / Spoken', 'बोलना (Irregular Verb)', 'verb', 'GrammarSimulator-Starter'],
        ['Resilient', 'लचीला / संघर्षशील', 'vocab', 'GrammarSimulator-Starter'],
        ['Concise', 'संक्षिप्त व स्पष्ट', 'vocab', 'GrammarSimulator-Starter']
      ].forEach((r) => rows.push(r));
    }

    const csv = '\uFEFF' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GrammarSimulator-Flashcards.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (U && U.toast) U.toast('Exported ' + (rows.length - 1) + ' card(s) to Flashcards CSV!', 'success');
    return rows.length - 1;
  }

  /* =========================================================================
     6. LIVE ANDROID HOME SCREEN WIDGET SYNC
     ========================================================================= */
  const WIDGET_WORDS = [
    ['Resilient', 'लचीला / संघर्षशील'], ['Diligent', 'मेहनती'], ['Concise', 'संक्षिप्त'],
    ['Abundant', 'प्रचुर'], ['Candid', 'स्पष्टवादी'], ['Pragmatic', 'व्यावहारिक'],
    ['Versatile', 'बहुमुखी'], ['Integrity', 'निष्ठा / ईमानदारी'], ['Empathy', 'सहानुभूति'],
    ['Precision', 'सटीकता'], ['Courage', 'साहस'], ['Clarity', 'स्पष्टता']
  ];

  function syncAndroidWidget() {
    if (!global.AndroidBridge || typeof global.AndroidBridge.syncWidgetData !== 'function') return false;
    try {
      const st = (global.GrammarStorage && global.GrammarStorage.getState) ? global.GrammarStorage.getState() : {};
      const streak = Number((st.progress && st.progress.streakDays) || 0);
      const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
      const pair = WIDGET_WORDS[Math.abs(dayOfYear) % WIDGET_WORDS.length];
      global.AndroidBridge.syncWidgetData(pair[0], pair[1], streak);
      return true;
    } catch (_) {
      return false;
    }
  }

  global.GrammarProToolsV28 = {
    renderVoiceRecorderTool,
    renderExamTimetableTool,
    renderEssayWriterTool,
    renderChallengeCardTool,
    exportBookmarksCsv,
    syncAndroidWidget
  };
})(window);
