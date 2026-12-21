/* ==========================================================================
   GrammarSimulator — Progress Tracking, Error Notebook & Rule-Based Recommendations
   ========================================================================== */
(function (global) {
  'use strict';

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function recordStudyToday() {
    const day = todayIso();
    global.GrammarStorage.update((state) => {
      if (!state.progress.studyDays.includes(day)) {
        state.progress.studyDays.push(day);
        if (state.progress.studyDays.length > 90) {
          state.progress.studyDays = state.progress.studyDays.slice(-90);
        }
      }
    });
  }

  function getProgress() {
    return global.GrammarStorage.getState().progress;
  }

  function isChapterCompleted(chapterId) {
    return getProgress().completedChapters.includes(chapterId);
  }

  function setCurrentChapter(chapterId, sectionId) {
    global.GrammarStorage.update((state) => {
      state.progress.currentChapterId = chapterId;
      if (sectionId) state.progress.lastVisitedSection = sectionId;
      const list = state.progress.recentChapters.filter((id) => id !== chapterId);
      list.unshift(chapterId);
      state.progress.recentChapters = list.slice(0, 8);
    });
    recordStudyToday();
    refreshHeaderBadge();
  }

  function markChapterComplete(chapterId, completed) {
    global.GrammarStorage.update((state) => {
      const idx = state.progress.completedChapters.indexOf(chapterId);
      if (completed && idx === -1) state.progress.completedChapters.push(chapterId);
      if (!completed && idx !== -1) state.progress.completedChapters.splice(idx, 1);
    });
    recordStudyToday();
    refreshHeaderBadge();
  }

  function toggleSectionComplete(chapterId, sectionId, forceVal) {
    global.GrammarStorage.update((state) => {
      if (!Array.isArray(state.progress.completedSections[chapterId])) {
        state.progress.completedSections[chapterId] = [];
      }
      const arr = state.progress.completedSections[chapterId];
      const exists = arr.includes(sectionId);
      const next = forceVal !== undefined ? forceVal : !exists;
      if (next && !exists) arr.push(sectionId);
      if (!next && exists) arr.splice(arr.indexOf(sectionId), 1);
    });
    recordStudyToday();
  }

  function recordQuestionResult(entry) {
    global.GrammarStorage.update((state) => {
      const qh = state.progress.questionHistory;
      const prev = qh[entry.qId] || { attempts: 0, correct: 0, lastWrong: false, chapterId: entry.chapterId, topicTag: entry.topicTag || '' };
      prev.attempts += 1;
      if (entry.isCorrect) {
        prev.correct += 1;
        prev.lastWrong = false;
      } else {
        prev.lastWrong = true;
        // Add to error notebook without duplicating identical recent entry
        const existsIdx = state.progress.errorNotebook.findIndex((item) => item.id === entry.qId);
        const noteItem = {
          id: entry.qId,
          chapterId: entry.chapterId,
          promptEn: entry.promptEn || '',
          userAnswer: entry.userAnswer || '',
          correctAnswer: entry.correctAnswer || '',
          reasonEn: entry.reasonEn || '',
          reasonHi: entry.reasonHi || '',
          timestamp: Date.now()
        };
        if (existsIdx !== -1) state.progress.errorNotebook.splice(existsIdx, 1);
        state.progress.errorNotebook.unshift(noteItem);
        state.progress.errorNotebook = state.progress.errorNotebook.slice(0, 120);
      }
      qh[entry.qId] = prev;
    });
    recordDailyActivity('grammar', 1);
  }

  function recordChapterTest(chapterId, scorePct, passed) {
    global.GrammarStorage.update((state) => {
      const prev = state.progress.quizAttempts[chapterId] || { bestScore: 0, attempts: 0, lastPassed: false };
      prev.attempts += 1;
      prev.bestScore = Math.max(prev.bestScore, scorePct);
      prev.lastPassed = passed;
      prev.lastAttemptAt = Date.now();
      state.progress.quizAttempts[chapterId] = prev;
    });
    recordDailyActivity('grammar', 1);
  }

  function setFlashcardStatus(cardId, status, chapterId) {
    const intervals = (global.GrammarSettings && global.GrammarSettings.getSettings().revisionIntervals) || [0, 1, 3, 7, 14];
    const now = Date.now();
    const DAY_MS = 86400000;
    global.GrammarStorage.update((state) => {
      state.progress.flashcardStatus[cardId] = status; // 'know' | 'review' | 'unsure'
      if (!state.progress.flashcardMeta) state.progress.flashcardMeta = {};
      const prev = state.progress.flashcardMeta[cardId] || { intervalIndex: 0 };
      let nextIdx = 0;
      let days = 0;
      if (status === 'review') {
        nextIdx = 0;
        days = 0;
      } else if (status === 'unsure') {
        nextIdx = Math.max(0, prev.intervalIndex || 0);
        days = intervals[0] || 0;
      } else {
        nextIdx = Math.min(intervals.length - 1, (prev.intervalIndex || 0) + 1);
        days = Math.max(1, intervals[nextIdx] !== undefined ? intervals[nextIdx] : 1);
      }
      state.progress.flashcardMeta[cardId] = {
        status,
        intervalIndex: nextIdx,
        nextReviewAt: now + days * DAY_MS,
        lastReviewedAt: now,
        chapterId: chapterId || prev.chapterId || ''
      };
    });
    recordStudyToday();
    refreshHeaderBadge();
  }

  function isFlashcardDue(cardId) {
    const p = getProgress();
    const meta = p.flashcardMeta && p.flashcardMeta[cardId];
    if (meta && typeof meta.nextReviewAt === 'number') {
      return meta.nextReviewAt <= Date.now();
    }
    const st = p.flashcardStatus[cardId];
    return st === 'review' || st === 'unsure';
  }

  function formatNextReviewLabel(cardId) {
    const p = getProgress();
    const meta = p.flashcardMeta && p.flashcardMeta[cardId];
    if (!meta || typeof meta.nextReviewAt !== 'number') {
      const st = p.flashcardStatus[cardId];
      if (!st) return { en: 'New card', hi: 'नया कार्ड' };
      return st === 'know' ? { en: 'Mastered', hi: 'याद है' } : { en: 'Due Today', hi: 'आज दोहराएँ' };
    }
    const diffMs = meta.nextReviewAt - Date.now();
    if (diffMs <= 0) return { en: 'Due Today', hi: 'आज दोहराएँ' };
    const days = Math.max(1, Math.ceil(diffMs / 86400000));
    return { en: 'Next review in ' + days + ' day(s)', hi: days + ' दिन बाद पुनरावृत्ति' };
  }

  function getDueFlashcardsList() {
    const p = getProgress();
    const ids = new Set(Object.keys(p.flashcardStatus || {}).concat(Object.keys(p.flashcardMeta || {})));
    const due = [];
    ids.forEach((id) => {
      if (isFlashcardDue(id)) {
        const meta = (p.flashcardMeta && p.flashcardMeta[id]) || {};
        due.push({ cardId: id, chapterId: meta.chapterId || '', status: p.flashcardStatus[id] || meta.status || 'review' });
      }
    });
    return due;
  }

  function toggleBookmark(item) {
    let added = false;
    global.GrammarStorage.update((state) => {
      const idx = state.progress.bookmarks.findIndex((b) => b.id === item.id);
      if (idx === -1) {
        state.progress.bookmarks.unshift({
          id: item.id,
          chapterId: item.chapterId,
          titleEn: item.titleEn,
          titleHi: item.titleHi,
          type: item.type || 'chapter',
          createdAt: Date.now()
        });
        added = true;
      } else {
        state.progress.bookmarks.splice(idx, 1);
        added = false;
      }
    });
    return added;
  }

  function isBookmarked(id) {
    return getProgress().bookmarks.some((b) => b.id === id);
  }

  function saveNote(chapterId, text, color) {
    global.GrammarStorage.update((state) => {
      if (text && text.trim()) {
        state.progress.notes[chapterId] = text;
        if (color) state.progress.noteColors[chapterId] = color;
      } else {
        delete state.progress.notes[chapterId];
        delete state.progress.noteColors[chapterId];
      }
    });
  }

  function removeErrorEntry(id) {
    global.GrammarStorage.update((state) => {
      state.progress.errorNotebook = state.progress.errorNotebook.filter((e) => e.id !== id);
    });
  }

  function getStreakDays() {
    const p = getProgress();
    const days = p.studyDays.slice().sort();
    if (!days.length) return 0;
    let shieldsLeft = Number(p.streakShields) || 0;
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 60; i++) {
      const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (days.includes(iso)) {
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else if (i === 0) {
        // Gentle streak: do not punish if learner hasn't studied yet today
        d.setDate(d.getDate() - 1);
      } else if (shieldsLeft > 0) {
        // Streak Freeze Shield absorbs up to 1 missed day per shield
        shieldsLeft -= 1;
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getWeakChapters() {
    const qh = getProgress().questionHistory;
    const byChapter = {};
    Object.keys(qh).forEach((qId) => {
      const item = qh[qId];
      if (!item || !item.chapterId) return;
      if (!byChapter[item.chapterId]) byChapter[item.chapterId] = { attempts: 0, correct: 0, lastWrongCount: 0 };
      byChapter[item.chapterId].attempts += item.attempts;
      byChapter[item.chapterId].correct += item.correct;
      if (item.lastWrong) byChapter[item.chapterId].lastWrongCount += 1;
    });

    const weak = [];
    Object.keys(byChapter).forEach((chId) => {
      const stat = byChapter[chId];
      const acc = stat.attempts ? Math.round((stat.correct / stat.attempts) * 100) : 100;
      if (acc < 75 || stat.lastWrongCount >= 2) {
        weak.push({ chapterId: chId, accuracy: acc, wrongCount: stat.lastWrongCount, attempts: stat.attempts });
      }
    });
    return weak.sort((a, b) => a.accuracy - b.accuracy);
  }

  /**
   * Rule-based adaptive recommendation engine (explicitly transparent, no fake AI claim).
   */
  function getRecommendations() {
    const meta = global.GrammarData && global.GrammarData.curriculum;
    if (!meta) return [];
    const progress = getProgress();
    const recs = [];
    const weak = getWeakChapters();

    // 1. Weak topic remediation + prerequisite suggestion
    weak.slice(0, 2).forEach((w) => {
      const ch = meta.chapters.find((c) => c.id === w.chapterId);
      if (!ch) return;
      recs.push({
        type: 'revision',
        chapterId: ch.id,
        title: ch.title,
        reason: {
          en: 'Rule-based recommendation: Your accuracy in "' + ch.title.en + '" is ' + w.accuracy + '% (' + w.wrongCount + ' recent missed items). Review its rules and examples.',
          hi: 'नियम-आधारित सुझाव: "' + ch.title.hi + '" में आपकी सटीकता ' + w.accuracy + '% है। इसके नियम और उदाहरण दोहराएँ।'
        }
      });
      if (ch.prerequisites && ch.prerequisites.length) {
        const prereq = meta.chapters.find((c) => c.id === ch.prerequisites[0]);
        if (prereq) {
          recs.push({
            type: 'prerequisite',
            chapterId: prereq.id,
            title: prereq.title,
            reason: {
              en: 'Rule-based recommendation: Strengthening prerequisite "' + prereq.title.en + '" helps resolve errors in "' + ch.title.en + '".',
              hi: 'नियम-आधारित सुझाव: "' + ch.title.hi + '" को मजबूत करने के लिए इसके पूर्व-आवश्यक पाठ "' + prereq.title.hi + '" को दोहराएँ।'
            }
          });
        }
      }
    });

    // 2. High accuracy challenge
    const highCh = Object.keys(progress.quizAttempts).find((id) => progress.quizAttempts[id].bestScore >= 90);
    if (highCh) {
      const nextUnfinished = meta.chapters.find((c) => !progress.completedChapters.includes(c.id) && c.band >= 2);
      if (nextUnfinished) {
        recs.push({
          type: 'challenge',
          chapterId: nextUnfinished.id,
          title: nextUnfinished.title,
          reason: {
            en: 'Rule-based recommendation: Strong test accuracy (90%+) detected. Ready for a higher challenge: "' + nextUnfinished.title.en + '".',
            hi: 'नियम-आधारित सुझाव: आपकी परीक्षण सटीकता 90%+ रही है। अगले चुनौतीपूर्ण पाठ "' + nextUnfinished.title.hi + '" के लिए तैयार हैं।'
          }
        });
      }
    }

    // 3. Goal-tailored or Default next sequential chapter
    const goal = (global.GrammarSettings && global.GrammarSettings.getSettings().learningGoal) || 'all';
    const GOAL_STAGES = {
      'class1-5': [0, 1],
      'class6-8': [1, 2],
      'class9-12': [2, 3, 4],
      'competitive': [2, 3, 4, 5],
      'spoken': [1, 2, 5]
    };
    const allowedStages = GOAL_STAGES[goal] || null;
    const candidateChapters = allowedStages
      ? meta.chapters.filter((c) => allowedStages.includes(c.stage))
      : meta.chapters;

    const nextSeq = candidateChapters.find((c) => !progress.completedChapters.includes(c.id))
      || candidateChapters[0]
      || meta.chapters[0];
    if (nextSeq && !recs.some((r) => r.chapterId === nextSeq.id)) {
      recs.push({
        type: 'next',
        chapterId: nextSeq.id,
        title: nextSeq.title,
        reason: {
          en: allowedStages
            ? ('Goal-matched recommendation (' + goal.toUpperCase() + '): Next recommended chapter "' + nextSeq.title.en + '".')
            : 'Rule-based recommendation: Next sequential chapter in your learning roadmap.',
          hi: allowedStages
            ? ('आपके लक्ष्य (' + goal.toUpperCase() + ') के अनुसार अगला अध्याय: "' + nextSeq.title.hi + '"।')
            : 'नियम-आधारित सुझाव: आपके पाठ्यक्रम क्रम में अगला अनुशंसित अध्याय।'
        }
      });
    }

    if (allowedStages) {
      const extraGoal = candidateChapters.find((c) => !progress.completedChapters.includes(c.id) && !recs.some((r) => r.chapterId === c.id));
      if (extraGoal) {
        recs.push({
          type: 'goal',
          chapterId: extraGoal.id,
          title: extraGoal.title,
          reason: {
            en: 'Recommended for your active study profile (' + goal.toUpperCase() + ').',
            hi: 'आपके चुने हुए लक्ष्य (' + goal.toUpperCase() + ') के लिए अनुशंसित अभ्यास।'
          }
        });
      }
    }

    return recs.slice(0, 4);
  }

  function getOverallStats() {
    const meta = global.GrammarData && global.GrammarData.curriculum;
    const totalChapters = meta ? meta.chapters.length : 75;
    const p = getProgress();
    const completed = p.completedChapters.length;
    const pct = totalChapters ? Math.round((completed / totalChapters) * 100) : 0;

    let totalAttempts = 0;
    let totalCorrect = 0;
    Object.keys(p.questionHistory).forEach((k) => {
      totalAttempts += p.questionHistory[k].attempts;
      totalCorrect += p.questionHistory[k].correct;
    });
    const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    const currentCh = meta ? meta.chapters.find((c) => c.id === p.currentChapterId) : null;
    const currentBand = currentCh ? currentCh.band : 0;

    const dueFlashcards = getDueFlashcardsList().length;

    return {
      totalChapters,
      completed,
      pct,
      totalAttempts,
      totalCorrect,
      accuracy,
      currentBand,
      dueFlashcards,
      streak: getStreakDays()
    };
  }

  function recordDailyActivity(type, amount) {
    const day = todayIso();
    const key = (type === 'vocab' || type === 'tenses' || type === 'gk' || type === 'games' || type === 'grammar') ? type : 'grammar';
    const inc = Math.max(1, Number(amount) || 1);
    global.GrammarStorage.update((state) => {
      if (!state.progress.dailyActivity || typeof state.progress.dailyActivity !== 'object') {
        state.progress.dailyActivity = {};
      }
      if (!state.progress.dailyActivity[day]) {
        state.progress.dailyActivity[day] = { vocab: 0, tenses: 0, gk: 0, games: 0, grammar: 0 };
      }
      state.progress.dailyActivity[day][key] = (Number(state.progress.dailyActivity[day][key]) || 0) + inc;
      const keys = Object.keys(state.progress.dailyActivity).sort();
      while (keys.length > 365) {
        const old = keys.shift();
        delete state.progress.dailyActivity[old];
      }
    });
    recordStudyToday();
  }

  function getTodayActivity() {
    const day = todayIso();
    const da = (getProgress().dailyActivity || {})[day] || {};
    return {
      vocab: Number(da.vocab) || 0,
      tenses: Number(da.tenses) || 0,
      gk: Number(da.gk) || 0,
      games: Number(da.games) || 0,
      grammar: Number(da.grammar) || 0
    };
  }

  function getWeekActivity() {
    const map = getProgress().dailyActivity || {};
    const out = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const rec = map[iso] || {};
      const total = (Number(rec.vocab) || 0) + (Number(rec.tenses) || 0) + (Number(rec.gk) || 0) + (Number(rec.games) || 0) + (Number(rec.grammar) || 0);
      out.push({ iso: iso, label: dayNames[d.getDay()], total: total });
    }
    return out;
  }

  function recordHighScore(gameId, score, streak) {
    if (!gameId) return null;
    let updated = null;
    global.GrammarStorage.update((state) => {
      if (!state.progress.highScores || typeof state.progress.highScores !== 'object') {
        state.progress.highScores = {};
      }
      const prev = state.progress.highScores[gameId] || { bestScore: 0, bestStreak: 0, plays: 0 };
      const s = Number(score) || 0;
      const st = Number(streak) || 0;
      updated = {
        bestScore: Math.max(Number(prev.bestScore) || 0, s),
        bestStreak: Math.max(Number(prev.bestStreak) || 0, st),
        plays: (Number(prev.plays) || 0) + 1,
        lastPlayed: todayIso()
      };
      state.progress.highScores[gameId] = updated;
    });
    recordDailyActivity('games', 1);
    return updated;
  }

  function getHighScore(gameId) {
    const hs = (getProgress().highScores || {})[gameId];
    return hs ? {
      bestScore: Number(hs.bestScore) || 0,
      bestStreak: Number(hs.bestStreak) || 0,
      plays: Number(hs.plays) || 0
    } : { bestScore: 0, bestStreak: 0, plays: 0 };
  }

  function addCustomVocab(entry) {
    if (!entry || !entry.word) return false;
    global.GrammarStorage.update((state) => {
      if (!Array.isArray(state.progress.customVocab)) state.progress.customVocab = [];
      const item = {
        id: 'cv-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        word: String(entry.word).trim(),
        meaningHi: String(entry.meaningHi || '').trim(),
        pronHi: String(entry.pronHi || '').trim(),
        exampleEn: String(entry.exampleEn || '').trim(),
        createdAt: Date.now()
      };
      state.progress.customVocab.unshift(item);
      state.progress.customVocab = state.progress.customVocab.slice(0, 300);
    });
    recordDailyActivity('vocab', 1);
    return true;
  }

  function removeCustomVocab(id) {
    global.GrammarStorage.update((state) => {
      if (!Array.isArray(state.progress.customVocab)) return;
      state.progress.customVocab = state.progress.customVocab.filter((x) => x.id !== id);
    });
  }

  function getAchievements() {
    const p = getProgress();
    const st = getOverallStats();
    const hs = p.highScores || {};
    const mockBest = (hs['mock-exam'] && hs['mock-exam'].bestScore) || 0;
    const gamePlays = Object.keys(hs).reduce((acc, k) => acc + ((hs[k] && hs[k].plays) || 0), 0);
    const stage0Ids = ['ch-01-how-to-use', 'ch-02-alphabet', 'ch-03-vowels-consonants', 'ch-04-sounds-pronunciation', 'ch-05-words-word-classes', 'ch-06-what-is-sentence', 'ch-07-basic-sentence-building'];
    const stage0Done = stage0Ids.every((id) => p.completedChapters.includes(id));
    const swStats = p.swipeStats || { total: 0 };
    const dailyActSum = Object.values(p.dailyActivity || {}).reduce((acc, rec) => ({
      vocab: acc.vocab + (Number(rec.vocab) || 0),
      tenses: acc.tenses + (Number(rec.tenses) || 0),
      gk: acc.gk + (Number(rec.gk) || 0)
    }), { vocab: 0, tenses: 0, gk: 0 });

    return [
      { id: 'first-step', icon: '🌱', titleEn: 'First Step', titleHi: 'पहला कदम', desc: 'Complete your 1st chapter', unlocked: st.completed >= 1 },
      { id: 'stage0-master', icon: '🏛️', titleEn: 'Foundation Builder', titleHi: 'मजबूत नींव', desc: 'Complete Stage 0 (Ch 1–7)', unlocked: stage0Done },
      { id: 'ten-chapters', icon: '📚', titleEn: 'Dedicated Scholar', titleHi: 'नियमित अध्येता', desc: 'Complete 10 chapters', unlocked: st.completed >= 10 },
      { id: 'quarter-course', icon: '🧭', titleEn: 'Quarter Conqueror', titleHi: '25 अध्याय पूर्ण', desc: 'Complete 25 of 75 chapters', unlocked: st.completed >= 25 },
      { id: 'half-way', icon: '🚀', titleEn: 'Halfway Mastery', titleHi: 'आधा पाठ्यक्रम पूर्ण', desc: 'Complete 38+ of 75 chapters', unlocked: st.completed >= 38 },
      { id: 'grand-finisher', icon: '👑', titleEn: '75-Chapter Grandmaster', titleHi: 'संपूर्ण पाठ्यक्रम विजेता', desc: 'Complete all 75 chapters', unlocked: st.completed >= 75 },
      { id: 'streak-7', icon: '🔥', titleEn: '7-Day Streak', titleHi: '7-दिन लगातार अभ्यास', desc: 'Study across 7 distinct days', unlocked: st.streak >= 7 },
      { id: 'streak-30', icon: '🛡️', titleEn: '30-Day Iron Shield', titleHi: '30-दिन अडिग अभ्यास', desc: 'Reach a 30-day study streak', unlocked: st.streak >= 30 },
      { id: 'vocab-keeper', icon: '🔖', titleEn: 'Word Collector', titleHi: 'शब्द संग्रहकर्ता', desc: 'Save 5+ Bookmarks or Custom Words', unlocked: (p.bookmarks.length + (p.customVocab || []).length) >= 5 },
      { id: 'vocab-500', icon: '🃏', titleEn: 'Vocab Powerhouse', titleHi: 'शब्दावली महारथी', desc: 'Log 100+ Vocab or Swipe actions', unlocked: (dailyActSum.vocab + (swStats.total || 0)) >= 100 },
      { id: 'tense-champ', icon: '⏰', titleEn: 'Tense Champion', titleHi: 'काल चैंपियन', desc: 'Practice 50+ Tense & Grammar drills', unlocked: dailyActSum.tenses >= 50 },
      { id: 'gk-explorer', icon: '🌍', titleEn: 'GK Explorer', titleHi: 'सामान्य ज्ञान खोजी', desc: 'Practice 50+ GK Q&As', unlocked: dailyActSum.gk >= 50 },
      { id: 'game-challenger', icon: '🎮', titleEn: 'Arena Challenger', titleHi: 'खेल विजेता', desc: 'Complete 3+ game / quiz rounds', unlocked: gamePlays >= 3 },
      { id: 'crossword-pro', icon: '🧩', titleEn: 'Brain Puzzle Solver', titleHi: 'क्रॉसवर्ड व सीढ़ी विजेता', desc: 'Win Crossword or Word Ladder', unlocked: Boolean((hs['game-crossword'] && hs['game-crossword'].bestScore > 0) || (hs['game-word-ladder'] && hs['game-word-ladder'].bestScore > 0)) },
      { id: 'mock-star', icon: '🏆', titleEn: 'Mock Exam Star', titleHi: 'मॉक परीक्षा सितारा', desc: 'Score 80%+ in Mock Exam Arena', unlocked: mockBest >= 80 },
      { id: 'challenge-30', icon: '🥇', titleEn: '30-Day Challenge Finisher', titleHi: '30-दिवसीय चुनौती पूर्ण', desc: 'Complete all 30 Challenge Days', unlocked: (p.challengeCompletedDays || []).length >= 30 }
    ];
  }

  function getTopicAccuracyStats() {
    const p = getProgress();
    const hist = p.questionHistory || {};
    const buckets = [
      { id: 'nouns-pronouns', labelEn: 'Nouns & Pronouns', labelHi: 'संज्ञा व सर्वनाम', chapterId: 'ch-08-nouns', chNums: [8, 9], tags: ['noun', 'pronoun'], attempts: 0, correct: 0 },
      { id: 'articles-det', labelEn: 'Articles & Determiners', labelHi: 'आर्टिकल व निर्धारक', chapterId: 'ch-10-articles', chNums: [10, 12], tags: ['article', 'determiner'], attempts: 0, correct: 0 },
      { id: 'verbs-aux', labelEn: 'Verbs & Agreement', labelHi: 'क्रिया व कर्ता-सामंजस्य', chapterId: 'ch-24-sv-agreement', chNums: [13, 14, 15, 24], tags: ['verb', 'auxiliary', 'agreement'], attempts: 0, correct: 0 },
      { id: 'tenses', labelEn: '12 Tenses & Forms', labelHi: 'सभी 12 काल व रूप', chapterId: 'ch-26-present-simple', chNums: [25, 26, 27, 28, 29, 30], tags: ['tense', 'present', 'past', 'future'], attempts: 0, correct: 0 },
      { id: 'prep-conj', labelEn: 'Prepositions & Conjunctions', labelHi: 'पूर्वसर्ग व संयोजक', chapterId: 'ch-17-prepositions', chNums: [17, 18], tags: ['preposition', 'conjunction'], attempts: 0, correct: 0 },
      { id: 'voice-speech', labelEn: 'Voice & Reported Speech', labelHi: 'कर्मवाच्य व कथन', chapterId: 'ch-35-passive-voice', chNums: [35, 36], tags: ['passive', 'speech'], attempts: 0, correct: 0 },
      { id: 'clauses-cond', labelEn: 'Modals, Clauses & Conditionals', labelHi: 'मॉडल्स व उपवाक्य', chapterId: 'ch-37-conditionals', chNums: [16, 37, 38, 39, 40, 41, 42, 43, 44], tags: ['modal', 'conditional', 'clause'], attempts: 0, correct: 0 },
      { id: 'writing-adv', labelEn: 'Error Fixes, Writing & Syntax', labelHi: 'त्रुटि सुधार व लेखन', chapterId: 'ch-56-hindi-errors', chNums: [45, 46, 47, 48, 49, 50, 56], tags: ['error', 'punctuation', 'writing'], attempts: 0, correct: 0 }
    ];
    Object.keys(hist).forEach((qid) => {
      const rec = hist[qid];
      if (!rec) return;
      const cid = String(rec.chapterId || '');
      const tag = String(rec.topicTag || '').toLowerCase();
      const numMatch = cid.match(/ch-(\d+)/);
      const chNum = numMatch ? Number(numMatch[1]) : 0;
      const b = buckets.find((x) => (chNum && x.chNums.includes(chNum)) || x.tags.some((t) => tag.includes(t)));
      if (b) {
        b.attempts += Number(rec.attempts) || 0;
        b.correct += Number(rec.correct) || 0;
      }
    });
    // Also factor in chapter quizAttempts where questionHistory might not be granular
    const qa = p.quizAttempts || {};
    Object.keys(qa).forEach((cid) => {
      const rec = qa[cid];
      const numMatch = cid.match(/ch-(\d+)/);
      const chNum = numMatch ? Number(numMatch[1]) : 0;
      const b = buckets.find((x) => chNum && x.chNums.includes(chNum));
      if (b && b.attempts === 0 && rec && rec.attempts > 0) {
        b.attempts += 10;
        b.correct += Math.round((Number(rec.bestScore) || 0) / 10);
      }
    });
    return buckets.map((b) => ({
      id: b.id,
      labelEn: b.labelEn,
      labelHi: b.labelHi,
      chapterId: b.chapterId,
      attempts: b.attempts,
      correct: b.correct,
      pct: b.attempts ? Math.round((b.correct / b.attempts) * 100) : null
    }));
  }

  function getChallengePlan() {
    const meta = (global.GrammarData && global.GrammarData.curriculum && global.GrammarData.curriculum.chapters) || [];
    const dailyTopics = [
      'Daily Use', 'Pronouns', 'Nouns & Things', 'Action Verbs', 'Food & Spices',
      'Animals & Birds', 'Family & Home', 'Body & Health', 'School & Education', 'Time & Days',
      'Nature & Weather', 'Shopping & Money', 'Travel & Transport', 'Emotions & Mind', 'Adjectives',
      'Adverbs & Frequency', 'Prepositions', 'Conjunctions', 'Modals & Helpers', 'Office & Work',
      'Kitchen & Cooking', 'Hospital & Medical', 'Tech & Programming', 'Bank & Finance', 'Court & Law',
      'Interview & Career', 'Conversation Starters', 'Letter & Essay', 'Silent Letters', 'Exam Revision'
    ];
    const focusTenses = [
      'Present Simple', 'Present Continuous', 'Present Perfect', 'Present Perfect Continuous',
      'Past Simple', 'Past Continuous', 'Past Perfect', 'Future Simple', 'Future Continuous', 'Mixed Contrast'
    ];
    const plan = [];
    for (let d = 1; d <= 30; d++) {
      const ch = meta[Math.min(meta.length - 1, Math.floor(((d - 1) * 2.4)))] || { id: 'ch-01-how-to-use', number: d, title: { en: 'Foundation', hi: 'बुनियाद' } };
      plan.push({
        day: d,
        chapterId: ch.id,
        chapterNum: ch.number || d,
        titleEn: (ch.title && ch.title.en) || ('Day ' + d + ' Lesson'),
        titleHi: (ch.title && ch.title.hi) || ('दिन ' + d + ' पाठ'),
        vocabTopic: dailyTopics[d - 1],
        tenseFocus: focusTenses[(d - 1) % focusTenses.length]
      });
    }
    return plan;
  }

  function getChallengeProgress() {
    const p = getProgress();
    const done = Array.isArray(p.challengeCompletedDays) ? p.challengeCompletedDays : [];
    const cur = Number(p.challengeCurrentDay) || Math.min(30, done.length + 1);
    return {
      completedDays: done,
      currentDay: Math.max(1, Math.min(30, cur)),
      pct: Math.round((done.length / 30) * 100)
    };
  }

  function toggleChallengeDay(dayNum, forceDone) {
    const d = Math.max(1, Math.min(30, Math.round(Number(dayNum) || 1)));
    let nextState = null;
    global.GrammarStorage.update((state) => {
      if (!Array.isArray(state.progress.challengeCompletedDays)) state.progress.challengeCompletedDays = [];
      const arr = state.progress.challengeCompletedDays;
      const idx = arr.indexOf(d);
      const shouldBeDone = typeof forceDone === 'boolean' ? forceDone : idx === -1;
      if (shouldBeDone && idx === -1) arr.push(d);
      if (!shouldBeDone && idx !== -1) arr.splice(idx, 1);
      arr.sort((a, b) => a - b);
      // Advance currentDay to first incomplete day
      let nextDay = 1;
      while (nextDay <= 30 && arr.includes(nextDay)) nextDay++;
      state.progress.challengeCurrentDay = Math.min(30, nextDay);
      nextState = {
        completedDays: arr.slice(),
        currentDay: state.progress.challengeCurrentDay,
        pct: Math.round((arr.length / 30) * 100)
      };
    });
    recordDailyActivity('grammar', 1);
    return nextState;
  }

  function addXp(points) {
    const pts = Math.max(0, Math.round(Number(points) || 0));
    if (!pts) return 0;
    let nextXp = 0;
    global.GrammarStorage.update((state) => {
      state.progress.xp = (Number(state.progress.xp) || 0) + pts;
      nextXp = state.progress.xp;
    });
    return nextXp;
  }

  function getXpProfile() {
    const p = getProgress();
    const st = getOverallStats();
    const derived = st.completed * 60 + st.totalCorrect * 10 + (p.bookmarks ? p.bookmarks.length * 5 : 0);
    const totalXp = Math.max(Number(p.xp) || 0, derived);
    const RANKS = [
      { min: 0, title: 'Seed Learner', hi: 'अंकुर शिक्षार्थी', icon: '🌱' },
      { min: 150, title: 'Word Explorer', hi: 'शब्द खोजी', icon: '🧭' },
      { min: 450, title: 'Tense Builder', hi: 'काल निर्माता', icon: '⚡' },
      { min: 1000, title: 'Grammar Scholar', hi: 'व्याकरण विद्वान', icon: '🎓' },
      { min: 2500, title: 'Fluent Master', hi: 'प्रवाह मास्टर', icon: '🏆' },
      { min: 6000, title: 'Grandmaster', hi: 'ग्रैंडमास्टर', icon: '👑' }
    ];
    let cur = RANKS[0];
    let next = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (totalXp >= RANKS[i].min) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pctToNext = next ? Math.min(100, Math.round(((totalXp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { xp: totalXp, rank: cur, nextRank: next, pctToNext };
  }

  function saveLastSpot(hash, labelEn, labelHi) {
    if (!hash || hash === '#/home') return;
    global.GrammarStorage.update((state) => {
      state.progress.lastSpot = {
        hash: String(hash).slice(0, 220),
        labelEn: String(labelEn || hash).slice(0, 120),
        labelHi: String(labelHi || '').slice(0, 120),
        updatedAt: Date.now()
      };
    });
  }

  function getLastSpot() {
    return getProgress().lastSpot || null;
  }

  function bumpWordMastery(wordKey, delta) {
    const k = String(wordKey || '').trim().toLowerCase();
    if (!k) return 0;
    let val = 0;
    global.GrammarStorage.update((state) => {
      if (!state.progress.wordMastery) state.progress.wordMastery = {};
      val = Math.max(0, (Number(state.progress.wordMastery[k]) || 0) + (Number(delta) || 1));
      state.progress.wordMastery[k] = val;
    });
    if ((Number(delta) || 0) > 0) addXp(5);
    return val;
  }

  function getWordStrength(wordKey) {
    const k = String(wordKey || '').trim().toLowerCase();
    const n = (getProgress().wordMastery && Number(getProgress().wordMastery[k])) || 0;
    if (n >= 5) return { level: 3, label: 'Mastered', cls: 'badge-success' };
    if (n >= 2) return { level: 2, label: 'Strong', cls: 'badge-primary' };
    if (n >= 1) return { level: 1, label: 'Learning', cls: 'badge-warn' };
    return { level: 0, label: 'New', cls: '' };
  }

  function getAnalyticsSeries(period, sortMode) {
    const p = getProgress();
    const map = p.dailyActivity || {};
    const stats = getOverallStats();
    const now = new Date();
    const normPeriod = ['day', 'week', 'month', 'year'].includes(period) ? period : 'week';
    const normSort = ['default', 'desc', 'asc', 'active'].includes(sortMode) ? sortMode : 'default';

    function sumRec(rec) {
      const r = rec || {};
      const grammar = Number(r.grammar) || 0;
      const tenses = Number(r.tenses) || 0;
      const vocab = Number(r.vocab) || 0;
      const gkGames = (Number(r.gk) || 0) + (Number(r.games) || 0);
      return { grammar, tenses, vocab, gkGames, total: grammar + tenses + vocab + gkGames };
    }

    function isoFor(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    let buckets = [];
    if (normPeriod === 'day') {
      const todayRec = sumRec(map[todayIso()]);
      const chDone = (p.completedChapters && p.completedChapters.length) || 0;
      const bmLen = (p.bookmarks && p.bookmarks.length) || 0;
      const gamePlays = Object.keys(p.highScores || {}).reduce((a, k) => a + ((p.highScores[k] && p.highScores[k].plays) || 0), 0);
      buckets = [
        { label: 'Gram', fullLabel: 'Grammar & Chapters', grammar: todayRec.grammar + chDone, tenses: 0, vocab: 0, gkGames: 0, total: todayRec.grammar + chDone, accuracyPct: stats.accuracy },
        { label: 'Tense', fullLabel: '12 Tenses', grammar: 0, tenses: todayRec.tenses, vocab: 0, gkGames: 0, total: todayRec.tenses, accuracyPct: todayRec.tenses ? Math.max(55, stats.accuracy) : 0 },
        { label: 'Vocab', fullLabel: 'Vocab & Cards', grammar: 0, tenses: 0, vocab: todayRec.vocab + bmLen, gkGames: 0, total: todayRec.vocab + bmLen, accuracyPct: (todayRec.vocab + bmLen) ? Math.max(60, stats.accuracy) : 0 },
        { label: 'GK/Gm', fullLabel: 'GK & Games', grammar: 0, tenses: 0, vocab: 0, gkGames: todayRec.gkGames + gamePlays, total: todayRec.gkGames + gamePlays, accuracyPct: (todayRec.gkGames + gamePlays) ? Math.max(50, stats.accuracy) : 0 }
      ];
    } else if (normPeriod === 'week') {
      const dayChars = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      const fullDayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
        const s = sumRec(map[isoFor(d)]);
        buckets.push({
          label: dayChars[d.getDay()],
          fullLabel: fullDayNames[d.getDay()] + ' (' + isoFor(d).slice(5) + ')',
          grammar: s.grammar,
          tenses: s.tenses,
          vocab: s.vocab,
          gkGames: s.gkGames,
          total: s.total,
          accuracyPct: s.total > 0 ? Math.min(100, Math.max(40, stats.accuracy || 72)) : 0
        });
      }
    } else if (normPeriod === 'month') {
      for (let w = 3; w >= 0; w--) {
        const agg = { grammar: 0, tenses: 0, vocab: 0, gkGames: 0, total: 0 };
        for (let offset = w * 7 + 6; offset >= w * 7; offset--) {
          const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
          const s = sumRec(map[isoFor(d)]);
          agg.grammar += s.grammar;
          agg.tenses += s.tenses;
          agg.vocab += s.vocab;
          agg.gkGames += s.gkGames;
          agg.total += s.total;
        }
        const wkNum = 4 - w;
        buckets.push({
          label: 'W' + wkNum,
          fullLabel: 'Week ' + wkNum,
          grammar: agg.grammar,
          tenses: agg.tenses,
          vocab: agg.vocab,
          gkGames: agg.gkGames,
          total: agg.total,
          accuracyPct: agg.total > 0 ? Math.min(100, Math.max(45, stats.accuracy || 75)) : 0
        });
      }
    } else {
      const mNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthAggs = {};
      Object.keys(map).forEach((iso) => {
        const ym = iso.slice(0, 7);
        if (!monthAggs[ym]) monthAggs[ym] = { grammar: 0, tenses: 0, vocab: 0, gkGames: 0, total: 0 };
        const s = sumRec(map[iso]);
        monthAggs[ym].grammar += s.grammar;
        monthAggs[ym].tenses += s.tenses;
        monthAggs[ym].vocab += s.vocab;
        monthAggs[ym].gkGames += s.gkGames;
        monthAggs[ym].total += s.total;
      });
      for (let mOff = 11; mOff >= 0; mOff--) {
        const d = new Date(now.getFullYear(), now.getMonth() - mOff, 1);
        const ym = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
        const agg = monthAggs[ym] || { grammar: 0, tenses: 0, vocab: 0, gkGames: 0, total: 0 };
        buckets.push({
          label: mNames[d.getMonth()].slice(0, 1),
          fullLabel: mNames[d.getMonth()] + ' ' + d.getFullYear(),
          grammar: agg.grammar,
          tenses: agg.tenses,
          vocab: agg.vocab,
          gkGames: agg.gkGames,
          total: agg.total,
          accuracyPct: agg.total > 0 ? Math.min(100, Math.max(45, stats.accuracy || 78)) : 0
        });
      }
    }

    if (normSort === 'desc') {
      buckets = buckets.slice().sort((a, b) => b.total - a.total);
    } else if (normSort === 'asc') {
      buckets = buckets.slice().sort((a, b) => a.total - b.total);
    } else if (normSort === 'active') {
      buckets = buckets.slice().sort((a, b) => ((b.total > 0 ? 1 : 0) - (a.total > 0 ? 1 : 0)) || (b.total - a.total));
    }

    const totals = buckets.reduce((acc, b) => {
      acc.grammar += b.grammar;
      acc.tenses += b.tenses;
      acc.vocab += b.vocab;
      acc.gkGames += b.gkGames;
      acc.total += b.total;
      return acc;
    }, { grammar: 0, tenses: 0, vocab: 0, gkGames: 0, total: 0 });

    let categories = [
      { id: 'grammar', labelEn: 'Grammar', labelHi: 'व्याकरण', color: '#22C55E', val: totals.grammar },
      { id: 'tenses', labelEn: 'Tenses', labelHi: 'काल', color: '#3B82F6', val: totals.tenses },
      { id: 'vocab', labelEn: 'Vocab', labelHi: 'शब्द', color: '#F59E0B', val: totals.vocab },
      { id: 'gkGames', labelEn: 'GK & Games', labelHi: 'GK व खेल', color: '#A855F7', val: totals.gkGames }
    ];
    if (normSort === 'desc' || normSort === 'active') {
      categories = categories.slice().sort((a, b) => b.val - a.val);
    } else if (normSort === 'asc') {
      categories = categories.slice().sort((a, b) => a.val - b.val);
    }

    return {
      period: normPeriod,
      sortMode: normSort,
      buckets,
      totals,
      categories,
      accuracy: stats.accuracy,
      completionPct: stats.pct
    };
  }

  function getDailyMissions() {
    const p = getProgress();
    const today = todayIso();
    const act = getTodayActivity();
    const dm = p.dailyMissions || { date: '', bonusClaimed: false };
    const bonusClaimed = dm.date === today && Boolean(dm.bonusClaimed);
    const grammarAndTenses = act.tenses + act.grammar + act.games;
    const lessonsRead = act.grammar > 0 || (p.completedChapters && p.completedChapters.length > 0 && p.studyDays.includes(today)) ? 1 : 0;

    const missions = [
      { id: 'm-vocab', icon: '🃏', titleEn: 'Practice 10 Words / Swipe', titleHi: '10 शब्द या कार्ड अभ्यास', cur: Math.min(10, act.vocab), target: 10, href: '#/vocab?tab=swipe' },
      { id: 'm-tenses', icon: '⏰', titleEn: 'Solve 5 Tenses / Quiz Qs', titleHi: '5 काल या व्याकरण अभ्यास', cur: Math.min(5, grammarAndTenses), target: 5, href: '#/tenses' },
      { id: 'm-lesson', icon: '📖', titleEn: 'Read 1 Grammar Lesson', titleHi: '1 व्याकरण अध्याय पढ़ें', cur: lessonsRead, target: 1, href: '#/learn' }
    ];
    missions.forEach((m) => { m.done = m.cur >= m.target; });
    const allComplete = missions.every((m) => m.done);
    return {
      date: today,
      missions,
      allComplete,
      bonusClaimed,
      streakShields: Number(p.streakShields) || 0
    };
  }

  function claimDailyMissionBonus() {
    const info = getDailyMissions();
    if (!info.allComplete || info.bonusClaimed) return false;
    const today = todayIso();
    global.GrammarStorage.update((state) => {
      state.progress.dailyMissions = { date: today, bonusClaimed: true };
      state.progress.xp = (Number(state.progress.xp) || 0) + 50;
      state.progress.streakShields = Math.min(3, (Number(state.progress.streakShields) || 0) + 1);
    });
    return true;
  }

  function get90DayCalendar() {
    const p = getProgress();
    const map = p.dailyActivity || {};
    const daysSet = new Set(p.studyDays || []);
    const out = [];
    const now = new Date();
    for (let i = 89; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const rec = map[iso] || {};
      const pts = (Number(rec.vocab) || 0) + (Number(rec.tenses) || 0) + (Number(rec.gk) || 0) + (Number(rec.games) || 0) + (Number(rec.grammar) || 0);
      const count = pts > 0 ? pts : (daysSet.has(iso) ? 1 : 0);
      const level = count === 0 ? 0 : (count <= 2 ? 1 : (count <= 6 ? 2 : (count <= 14 ? 3 : 4)));
      out.push({ iso, count, level });
    }
    return out;
  }

  function recordMockExamResult(rec) {
    global.GrammarStorage.update((state) => {
      if (!Array.isArray(state.progress.mockExamHistory)) state.progress.mockExamHistory = [];
      state.progress.mockExamHistory.unshift({
        date: todayIso(),
        blueprint: String((rec && rec.blueprint) || 'standard'),
        pct: Number(rec && rec.pct) || 0,
        score: Number(rec && rec.score) || 0,
        total: Number(rec && rec.total) || 25
      });
      state.progress.mockExamHistory = state.progress.mockExamHistory.slice(0, 20);
    });
  }

  function refreshHeaderBadge() {
    const stats = getOverallStats();
    const pctEl = document.getElementById('header-progress-pct');
    const bandEl = document.getElementById('header-level-label');
    const drawerEl = document.getElementById('drawer-progress-summary');
    if (pctEl) pctEl.textContent = stats.pct + '%';
    if (bandEl) bandEl.textContent = 'Band ' + stats.currentBand;
    if (drawerEl) drawerEl.textContent = 'Progress: ' + stats.completed + ' / ' + stats.totalChapters + ' chapters (' + stats.pct + '%)';
  }

  global.GrammarProgress = {
    getProgress,
    isChapterCompleted,
    setCurrentChapter,
    markChapterComplete,
    toggleSectionComplete,
    recordQuestionResult,
    recordChapterTest,
    setFlashcardStatus,
    isFlashcardDue,
    formatNextReviewLabel,
    getDueFlashcardsList,
    toggleBookmark,
    isBookmarked,
    saveNote,
    removeErrorEntry,
    getStreakDays,
    getWeakChapters,
    getRecommendations,
    getOverallStats,
    recordDailyActivity,
    getTodayActivity,
    getWeekActivity,
    getAnalyticsSeries,
    get90DayCalendar,
    recordMockExamResult,
    getDailyMissions,
    claimDailyMissionBonus,
    recordHighScore,
    getHighScore,
    addCustomVocab,
    removeCustomVocab,
    getAchievements,
    getTopicAccuracyStats,
    getChallengePlan,
    getChallengeProgress,
    toggleChallengeDay,
    addXp,
    getXpProfile,
    saveLastSpot,
    getLastSpot,
    bumpWordMastery,
    getWordStrength,
    refreshHeaderBadge
  };
})(window);
