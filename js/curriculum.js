/* ==========================================================================
   GrammarSimulator — Curriculum Loader, Validator & Prerequisite Helpers
   ========================================================================== */
(function (global) {
  'use strict';

  const loadedStages = {};
  const stagePromises = {};

  function getCurriculumMeta() {
    return global.GrammarData && global.GrammarData.curriculum;
  }

  const SESSION_BUST = String(Date.now());

  function getStageScriptPath(stageNum) {
    return 'data/chapters/stage' + stageNum + '.js?nocache=' + SESSION_BUST;
  }

  function loadStage(stageNum) {
    const key = String(stageNum);
    if (loadedStages[key]) return Promise.resolve(loadedStages[key]);
    if (global.GrammarData && global.GrammarData.stages && global.GrammarData.stages[key]) {
      loadedStages[key] = global.GrammarData.stages[key];
      return Promise.resolve(loadedStages[key]);
    }
    if (stagePromises[key]) return stagePromises[key];

    stagePromises[key] = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = getStageScriptPath(stageNum);
      script.async = true;
      script.onload = () => {
        const data = (global.GrammarData && global.GrammarData.stages && global.GrammarData.stages[key]) || {};
        loadedStages[key] = data;
        resolve(data);
      };
      script.onerror = () => {
        reject(new Error('Failed to load stage ' + stageNum + ' chapter data.'));
      };
      document.head.appendChild(script);
    });
    return stagePromises[key];
  }

  async function loadAllStages() {
    const meta = getCurriculumMeta();
    const stageIds = meta ? meta.stages.map((s) => s.id) : [0, 1, 2, 3, 4, 5];
    await Promise.all(stageIds.map((id) => loadStage(id)));
    return global.GrammarData.stages;
  }

  async function getChapterFull(chapterId) {
    const meta = getCurriculumMeta();
    if (!meta) return null;
    const chMeta = meta.chapters.find((c) => c.id === chapterId);
    if (!chMeta) return null;
    const stageMap = await loadStage(chMeta.stage);
    const full = stageMap[chapterId] || null;
    if (!full) return null;
    if (!global.GrammarData.chapterBoost && typeof global.GrammarData.buildChapterBoost === 'function') {
      global.GrammarData.chapterBoost = global.GrammarData.buildChapterBoost(meta.chapters);
    }
    const boost = (global.GrammarData.chapterBoost && global.GrammarData.chapterBoost[chapterId]) || null;
    const merged = Object.assign({}, chMeta, full);
    if (boost) {
      merged.triggers = merged.triggers || boost.triggers;
      merged.formulaQuick = merged.formulaQuick || boost.formulaQuick;
      merged.sochPatterns = merged.sochPatterns || boost.sochPatterns;
      merged.dialogue = merged.dialogue || boost.dialogue;
      if (boost.extraTable) {
        const curTables = Array.isArray(merged.tables) ? merged.tables.slice() : [];
        const hasTitle = curTables.some((t) => t && t.title && boost.extraTable.title && t.title.en === boost.extraTable.title.en);
        if (!hasTitle) curTables.push(boost.extraTable);
        merged.tables = curTables;
      }
    }
    return merged;
  }

  function getChapterMeta(chapterId) {
    const meta = getCurriculumMeta();
    if (!meta) return null;
    return meta.chapters.find((c) => c.id === chapterId) || null;
  }

  function getAdjacentChapters(chapterId) {
    const meta = getCurriculumMeta();
    if (!meta) return { prev: null, next: null };
    const idx = meta.chapters.findIndex((c) => c.id === chapterId);
    return {
      prev: idx > 0 ? meta.chapters[idx - 1] : null,
      next: idx >= 0 && idx < meta.chapters.length - 1 ? meta.chapters[idx + 1] : null
    };
  }

  function getChapterStatus(chMeta) {
    const p = global.GrammarProgress.getProgress();
    if (p.completedChapters.includes(chMeta.id)) return 'completed';
    if (p.currentChapterId === chMeta.id) return 'current';
    const prereqs = chMeta.prerequisites || [];
    const missing = prereqs.filter((pid) => !p.completedChapters.includes(pid));
    if (missing.length > 0 && chMeta.stage > 0) return 'locked-prereq';
    return 'upcoming';
  }

  function validateChapter(ch) {
    const warnings = [];
    if (!ch) return ['Chapter object is null'];
    if (!ch.title || !ch.title.en || !ch.title.hi) warnings.push('Missing bilingual title');
    if (!ch.quickIntro || !ch.quickIntro.en || !ch.quickIntro.hi) warnings.push('Missing bilingual quickIntro');
    if (!Array.isArray(ch.topics) || !ch.topics.length) warnings.push('Missing hierarchical topics');
    if (!Array.isArray(ch.flashcards) || !ch.flashcards.length) warnings.push('Missing flashcards');
    if (!Array.isArray(ch.activities) || !ch.activities.length) warnings.push('Missing practice activities');
    if (!Array.isArray(ch.chapterTest) || !ch.chapterTest.length) warnings.push('Missing chapter test');
    if (!Array.isArray(ch.memoryNotes) || !ch.memoryNotes.length) warnings.push('Missing memory notes/mnemonics');
    return warnings;
  }

  global.GrammarCurriculum = {
    getCurriculumMeta,
    loadStage,
    loadAllStages,
    getChapterFull,
    getChapterMeta,
    getAdjacentChapters,
    getChapterStatus,
    validateChapter
  };
})(window);
