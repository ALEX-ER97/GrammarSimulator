/* ==========================================================================
   GrammarSimulator — Hash Router (Back/Forward, Direct Reload & Section Scroll)
   ========================================================================== */
(function (global) {
  'use strict';

  function parseHash() {
    const raw = (window.location.hash || '#/home').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const segments = pathPart.split('/').filter(Boolean);
    const params = {};
    if (queryPart) {
      queryPart.split('&').forEach((kv) => {
        const [k, v] = kv.split('=');
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }
    return {
      route: segments[0] || 'home',
      arg: segments[1] || '',
      subArg: segments[2] || '',
      params
    };
  }

  async function renderCurrentRoute() {
    const parsed = parseHash();
    const container = document.getElementById('view-container');
    if (!container) return;

    const views = global.GrammarViews;
    const renderer = global.GrammarLessonRenderer;
    if (global.GrammarUtils) {
      if (global.GrammarUtils.stopAllSpeech) global.GrammarUtils.stopAllSpeech();
      if (global.GrammarUtils.resetScrollReveal) global.GrammarUtils.resetScrollReveal();
    }

    try {
      if (['vocab', 'search', 'games', 'studio', 'mock-exam', 'glossary', 'tenses', 'practice', 'revision', 'progress', 'lab'].includes(parsed.route)) {
        if (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function') {
          global.GrammarData.ensureFullVocabVault();
        }
      }
      switch (parsed.route) {
        case 'home':
          global.GrammarNav.setActiveRoute('home');
          views.renderHome(container);
          break;
        case 'curriculum':
          global.GrammarNav.setActiveRoute('curriculum');
          views.renderCurriculum(container, parsed.params);
          break;
        case 'learn': {
          global.GrammarNav.setActiveRoute('chapter');
          const currId = global.GrammarProgress.getProgress().currentChapterId || 'ch-01-how-to-use';
          await renderer.renderChapterPage(container, currId, parsed.params.section);
          break;
        }
        case 'chapter': {
          global.GrammarNav.setActiveRoute('chapter');
          const chId = parsed.arg || global.GrammarProgress.getProgress().currentChapterId || 'ch-01-how-to-use';
          await renderer.renderChapterPage(container, chId, parsed.params.section || parsed.subArg);
          break;
        }
        case 'practice':
          global.GrammarNav.setActiveRoute('practice');
          await views.renderPracticeHub(container, parsed.params);
          break;
        case 'mock-exam':
          global.GrammarNav.setActiveRoute('mock-exam');
          if (global.GrammarMockExam && global.GrammarMockExam.renderMockExam) {
            await global.GrammarMockExam.renderMockExam(container, parsed.params);
          }
          break;
        case 'studio':
          global.GrammarNav.setActiveRoute('studio');
          if (global.GrammarLanguageStudio && global.GrammarLanguageStudio.renderLanguageStudio) {
            await global.GrammarLanguageStudio.renderLanguageStudio(container, parsed.params);
          }
          break;
        case 'games':
          global.GrammarNav.setActiveRoute('games');
          global.GrammarGames.renderGamesHub(container, parsed.arg);
          break;
        case 'flashcards':
          global.GrammarNav.setActiveRoute('flashcards');
          await views.renderFlashcardsHub(container, parsed.params);
          break;
        case 'revision':
          global.GrammarNav.setActiveRoute('revision');
          await views.renderRevisionZone(container, parsed.params);
          break;
        case 'progress':
          global.GrammarNav.setActiveRoute('progress');
          views.renderProgressPage(container);
          break;
        case 'notes':
          global.GrammarNav.setActiveRoute('notes');
          views.renderNotesBookmarks(container);
          break;
        case 'glossary':
          global.GrammarNav.setActiveRoute('glossary');
          views.renderGlossary(container, parsed.params);
          break;
        case 'vocab':
          global.GrammarNav.setActiveRoute('vocab');
          global.GrammarVocabVault.renderVocabVault(container, parsed.params);
          break;
        case 'tenses':
          global.GrammarNav.setActiveRoute('tenses');
          global.GrammarTensesHub.renderTensesHub(container, parsed.params);
          break;
        case 'gk':
          global.GrammarNav.setActiveRoute('gk');
          global.GrammarGKHub.renderGKHub(container, parsed.params);
          break;
        case 'diagnostic':
          global.GrammarNav.setActiveRoute('curriculum');
          views.renderDiagnostic(container);
          break;
        case 'search':
          global.GrammarNav.setActiveRoute('search');
          await views.renderSearch(container, parsed.params);
          break;
        case 'settings':
          global.GrammarNav.setActiveRoute('settings');
          views.renderSettings(container);
          break;
        case 'update-share':
          global.GrammarNav.setActiveRoute('update-share');
          views.renderAppUpdateShare(container);
          break;
        case 'about':
          global.GrammarNav.setActiveRoute('about');
          views.renderAbout(container);
          break;
        case 'lab':
          global.GrammarNav.setActiveRoute('lab');
          if (global.GrammarPowerLab && global.GrammarPowerLab.renderPowerLab) {
            global.GrammarPowerLab.renderPowerLab(container, parsed.params);
          }
          break;
        default:
          global.GrammarNav.setActiveRoute('home');
          views.renderNotFound(container, parsed.route);
      }

      if (parsed.route === 'games' && parsed.arg) {
        const arenaEl = document.getElementById('game-arena');
        if (arenaEl) {
          const hdr = document.getElementById('app-header') || document.querySelector('.app-header');
          const off = (hdr && hdr.getBoundingClientRect().height && !document.body.classList.contains('is-top-ribbon-hidden'))
            ? Math.round(hdr.getBoundingClientRect().height + 10)
            : 14;
          const targetY = Math.max(0, Math.round(arenaEl.getBoundingClientRect().top + window.scrollY - off));
          try {
            window.scrollTo({ top: targetY, behavior: 'instant' });
          } catch (_) {
            window.scrollTo(0, targetY);
          }
          arenaEl.classList.remove('is-arena-pulse');
          void arenaEl.offsetWidth;
          arenaEl.classList.add('is-arena-pulse');
        }
      } else if (!parsed.params.section) {
        try {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } catch (_) {
          window.scrollTo(0, 0);
        }
      }
      if (global.GrammarUtils && global.GrammarUtils.initScrollReveal) {
        global.GrammarUtils.initScrollReveal(container);
      }
      global.GrammarProgress.refreshHeaderBadge();
      if (parsed.route && parsed.route !== 'home' && global.GrammarProgress && global.GrammarProgress.saveLastSpot) {
        const h1 = container.querySelector('h1');
        const lbl = (h1 && h1.textContent) ? h1.textContent.trim().slice(0, 65) : (parsed.route.toUpperCase());
        global.GrammarProgress.saveLastSpot(window.location.hash || ('#/' + parsed.route), lbl, '');
      }
    } catch (err) {
      try {
        global.__gsErrorLog = Array.isArray(global.__gsErrorLog) ? global.__gsErrorLog : [];
        global.__gsErrorLog.unshift({ source: 'router:' + parsed.route, msg: String((err && err.message) || err || 'Unknown error').slice(0, 220), at: new Date().toISOString() });
        if (global.__gsErrorLog.length > 30) global.__gsErrorLog.length = 30;
      } catch (_) {}
      container.innerHTML = '';
      const U = global.GrammarUtils;
      container.appendChild(U.semanticPanel('mistake', 'Navigation Error', 'नेविगेशन त्रुटि', 'warning', [
        U.bilingualPair({
          en: 'Could not load this view: ' + (err && err.message ? err.message : 'Unknown error'),
          hi: 'यह पृष्ठ लोड नहीं हो सका। कृपया होम या पाठ्यक्रम पर वापस जाएँ।'
        }),
        U.el('div', { style: 'margin-top:12px;' }, [
          U.el('a', { href: '#/home', class: 'btn btn-primary', text: 'Return Home / होम पर जाएँ' })
        ])
      ]));
    }
  }

  function init() {
    window.addEventListener('hashchange', renderCurrentRoute);
    if (!window.location.hash) {
      window.location.replace('#/home');
    } else {
      renderCurrentRoute();
    }
  }

  global.GrammarRouter = {
    init,
    parseHash,
    renderCurrentRoute
  };
})(window);
