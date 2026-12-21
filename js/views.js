/* ==========================================================================
   GrammarSimulator — Top-Level Views (Dashboard, Curriculum, Search, Revision,
   Practice Hub, Flashcards Hub, Progress, Notes, Glossary, Diagnostic, Settings)
   ========================================================================== */
(function (global) {
  'use strict';

  /* Shared Auto-Rotating Scrollable Carousel Controller */
  function attachCarouselController(track, ctrlBar, opts) {
    const count = (opts && opts.count) || 1;
    const intervalMs = (opts && opts.intervalMs) || 5500;
    const dots = Array.from(ctrlBar.querySelectorAll('.carousel-dot, .prog-slide-pill'));
    const prevBtn = ctrlBar.querySelector('[data-car-dir="prev"]');
    const nextBtn = ctrlBar.querySelector('[data-car-dir="next"]');
    const pauseBtn = ctrlBar.querySelector('[data-car-toggle]');
    let currentIdx = 0;
    let paused = false;
    let timerId = null;

    function isReducedMotion() {
      return document.documentElement.getAttribute('data-reduced-motion') === 'true';
    }

    function syncActive(idx) {
      currentIdx = ((idx % count) + count) % count;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === currentIdx));
      if (opts && typeof opts.onSlideChange === 'function') opts.onSlideChange(currentIdx);
    }

    function goTo(idx) {
      const next = ((idx % count) + count) % count;
      const w = track.clientWidth || 1;
      track.scrollTo({ left: next * w, behavior: isReducedMotion() ? 'auto' : 'smooth' });
      syncActive(next);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIdx + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        pauseBtn.textContent = paused ? '▶' : '⏸';
        pauseBtn.setAttribute('aria-label', paused ? 'Resume auto slide' : 'Pause auto slide');
      });
    }

    let scrollTick = null;
    track.addEventListener('scroll', () => {
      if (scrollTick) clearTimeout(scrollTick);
      scrollTick = setTimeout(() => {
        const w = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / w);
        if (idx !== currentIdx) syncActive(idx);
      }, 65);
    }, { passive: true });

    track.addEventListener('mouseenter', () => { paused = true; });
    track.addEventListener('mouseleave', () => {
      if (!pauseBtn || pauseBtn.textContent !== '▶') paused = false;
    });
    track.addEventListener('touchstart', () => { paused = true; }, { passive: true });

    if (opts && opts.autoPlay && count > 1) {
      timerId = setInterval(() => {
        if (!track.isConnected) {
          clearInterval(timerId);
          return;
        }
        if (paused || isReducedMotion() || document.hidden) return;
        goTo(currentIdx + 1);
      }, intervalMs);
    }
    return { goTo };
  }

  /* Shared Multi-Chart SVG Builders (Stacked Bar, Donut, Dual Area Line) */
  function buildStackedBarSvg(series) {
    const buckets = series.buckets || [];
    const maxTotal = Math.max(4, ...buckets.map((b) => b.total || 0));
    const ceilVal = Math.ceil(maxTotal / 4) * 4;
    const W = 320;
    const H = 150;
    const padL = 12;
    const padR = 30;
    const padT = 12;
    const padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const step = plotW / Math.max(1, buckets.length);
    const barW = Math.min(20, Math.max(8, step * 0.56));

    let grid = '';
    for (let g = 0; g <= 4; g++) {
      const y = padT + plotH - (g / 4) * plotH;
      const lbl = Math.round((ceilVal / 4) * g);
      grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border-subtle)" stroke-dasharray="2 3" stroke-width="1"/>';
      grid += '<text x="' + (W - padR + 5) + '" y="' + (y + 3).toFixed(1) + '" font-size="9" fill="var(--text-muted)">' + lbl + '</text>';
    }

    const SEG_COLORS = [
      ['grammar', '#0EA5E9'],
      ['tenses', '#A855F7'],
      ['vocab', '#14B8A6'],
      ['gkGames', '#F97316']
    ];

    let bars = '';
    buckets.forEach((b, idx) => {
      const cx = padL + step * idx + step / 2;
      const x = cx - barW / 2;
      grid += '<line x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="var(--border-subtle)" stroke-dasharray="2 3" stroke-width="0.7" opacity="0.55"/>';
      let curY = padT + plotH;
      if (!b.total) {
        bars += '<rect x="' + x.toFixed(1) + '" y="' + (curY - 3).toFixed(1) + '" width="' + barW.toFixed(1) + '" height="3" rx="1.5" fill="var(--border-strong)" opacity="0.45"><title>' + b.fullLabel + ': 0</title></rect>';
      } else {
        SEG_COLORS.forEach(([key, col]) => {
          const v = Number(b[key]) || 0;
          if (v <= 0) return;
          const segH = Math.max(3, (v / ceilVal) * plotH);
          curY -= segH;
          bars += '<rect x="' + x.toFixed(1) + '" y="' + curY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + segH.toFixed(1) + '" rx="2" fill="' + col + '"><title>' + b.fullLabel + ' · ' + key + ': ' + v + '</title></rect>';
        });
      }
      bars += '<text x="' + cx.toFixed(1) + '" y="' + (H - 7) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">' + b.label + '</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="prog-chart-svg" role="img" aria-label="Activity Stacked Bar Chart">' + grid + bars + '</svg>';
  }

  function buildDonutSvg(series) {
    const cats = series.categories || [];
    const sum = cats.reduce((a, c) => a + (c.val || 0), 0);
    const R = 44;
    const C = 2 * Math.PI * R;
    let arcs = '';
    if (sum === 0) {
      const equalFrac = 1 / Math.max(1, cats.length);
      cats.forEach((c, idx) => {
        const len = equalFrac * C;
        const rot = idx * (360 / cats.length) - 90;
        arcs += '<circle cx="65" cy="65" r="' + R + '" fill="none" stroke="' + c.color + '" stroke-width="24" stroke-dasharray="' + len.toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(' + rot + ' 65 65)" opacity="0.38"/>';
      });
    } else {
      let accAngle = -90;
      cats.forEach((c) => {
        if (!c.val) return;
        const frac = c.val / sum;
        const len = frac * C;
        arcs += '<circle cx="65" cy="65" r="' + R + '" fill="none" stroke="' + c.color + '" stroke-width="24" stroke-dasharray="' + len.toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(' + accAngle.toFixed(2) + ' 65 65)"><title>' + c.labelEn + ': ' + c.val + '</title></circle>';
        accAngle += frac * 360;
      });
    }
    const centerText = sum > 0 ? String(sum) : (series.completionPct + '%');
    const centerSub = sum > 0 ? 'Actions' : 'Course';
    return '<svg viewBox="0 0 130 130" width="118" height="118" aria-label="Category Share Donut Chart">' +
      '<circle cx="65" cy="65" r="' + R + '" fill="none" stroke="var(--bg-surface-3)" stroke-width="24"/>' +
      arcs +
      '<circle cx="65" cy="65" r="29" fill="var(--bg-surface)"/>' +
      '<text x="65" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text-primary)">' + centerText + '</text>' +
      '<text x="65" y="77" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--text-muted)">' + centerSub + '</text>' +
    '</svg>';
  }

  function buildDualLineSvg(series) {
    const buckets = series.buckets || [];
    const maxTotal = Math.max(5, ...buckets.map((b) => b.total || 0));
    const W = 320;
    const H = 150;
    const padL = 20;
    const padR = 16;
    const padT = 16;
    const padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = Math.max(1, buckets.length);

    const ptsGreen = [];
    const ptsBlue = [];
    buckets.forEach((b, i) => {
      const x = n === 1 ? (padL + plotW / 2) : (padL + (i / (n - 1)) * plotW);
      const valRatio = Math.min(1, (b.total || 0) / maxTotal);
      const accRatio = Math.min(1, (b.accuracyPct || 0) / 100);
      ptsGreen.push({ x, y: padT + plotH - valRatio * (plotH * 0.9), label: b.label, val: b.total });
      ptsBlue.push({ x, y: padT + plotH - accRatio * (plotH * 0.85), val: b.accuracyPct });
    });

    function polyStr(pts) {
      return pts.map((pt) => pt.x.toFixed(1) + ',' + pt.y.toFixed(1)).join(' ');
    }
    function areaStr(pts) {
      if (!pts.length) return '';
      const base = (padT + plotH).toFixed(1);
      return 'M ' + pts[0].x.toFixed(1) + ',' + base + ' L ' + pts.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' L ') + ' L ' + pts[pts.length - 1].x.toFixed(1) + ',' + base + ' Z';
    }

    let xLabels = '';
    ptsGreen.forEach((pt) => {
      xLabels += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="3.2" fill="#10B981" stroke="#FFFFFF" stroke-width="1"/>';
      xLabels += '<text x="' + pt.x.toFixed(1) + '" y="' + (H - 7) + '" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-muted)">' + pt.label + '</text>';
    });
    let blueDots = '';
    ptsBlue.forEach((pt) => {
      blueDots += '<circle cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="2.6" fill="#3B82F6"/>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="prog-chart-svg" role="img" aria-label="Dual Activity and Accuracy Area Chart">' +
      '<defs>' +
        '<linearGradient id="gsGreenArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#10B981" stop-opacity="0.34"/><stop offset="100%" stop-color="#10B981" stop-opacity="0.03"/></linearGradient>' +
        '<linearGradient id="gsBlueArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3B82F6" stop-opacity="0.28"/><stop offset="100%" stop-color="#3B82F6" stop-opacity="0.02"/></linearGradient>' +
      '</defs>' +
      '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (W - padR) + '" y2="' + (padT + plotH) + '" stroke="var(--border-subtle)" stroke-width="1"/>' +
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="var(--border-subtle)" stroke-width="1"/>' +
      '<path d="' + areaStr(ptsGreen) + '" fill="url(#gsGreenArea)"/>' +
      '<path d="' + areaStr(ptsBlue) + '" fill="url(#gsBlueArea)"/>' +
      '<polyline points="' + polyStr(ptsGreen) + '" fill="none" stroke="#10B981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="' + polyStr(ptsBlue) + '" fill="none" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round"/>' +
      blueDots + xLabels +
    '</svg>';
  }

  /* 1. Home Dashboard (Studio Bilingual Layout) */
  function renderHome(container) {
    const U = global.GrammarUtils;
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const stats = global.GrammarProgress.getOverallStats();
    const p = global.GrammarProgress.getProgress();
    const currCh = global.GrammarCurriculum.getChapterMeta(p.currentChapterId) || meta.chapters[0];
    const recs = global.GrammarProgress.getRecommendations();

    container.innerHTML = '';

    // ROW 1: Hero Carousel (5 cols) + Multi-Chart Progress Card (4 cols) + Quote Carousel (3 cols)
    const topRow = U.el('section', { class: 'studio-row-top' });

    // 1A. Auto-Changing Scrollable Colorful Hero Carousel
    const hero = U.el('article', { class: 'hero-banner studio-hero' });
    const heroTrack = U.el('div', { class: 'hero-carousel-track', id: 'hero-carousel-track' });

    const heroSlides = [
      {
        bg: 'linear-gradient(135deg, #0B2152 0%, #102A6B 55%, #1D4ED8 100%)',
        art: '<defs><linearGradient id="hs0" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0B2152"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient></defs><rect width="600" height="260" fill="url(#hs0)"/><circle cx="495" cy="68" r="34" fill="#FBBF24" opacity="0.88"/><circle cx="495" cy="68" r="52" fill="#FBBF24" opacity="0.22"/><path d="M0 215 L155 125 L275 182 L410 96 L600 185 L600 260 L0 260 Z" fill="#132F6E" opacity="0.9"/><path d="M35 245 Q240 200 450 228 T590 210" fill="none" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.75"/>',
        titleTag: 'h1',
        title: 'Welcome to GrammarSimulator!',
        hi: 'आओ, अंग्रेज़ी Grammar में महारत हासिल करें — Class 1 से PhD तक!',
        sub: 'Clear English rules paired with natural Devanagari Hindi, visual diagrams, and smart practice.',
        cta1: { href: '#/chapter/' + currCh.id, text: 'Continue Ch ' + currCh.number + ': ' + currCh.title.en + ' →' },
        cta2: { href: '#/chapter/ch-01-how-to-use', text: 'Start from Zero (Ch 1)' },
        cta3: { href: '#/diagnostic', text: 'Placement Check / स्तर जाँचें' }
      },
      {
        bg: 'linear-gradient(135deg, #064E3B 0%, #047857 55%, #0D9488 100%)',
        art: '<rect width="600" height="260" fill="#064E3B" opacity="0.3"/><circle cx="510" cy="60" r="64" fill="#34D399" opacity="0.22"/><circle cx="90" cy="220" r="85" fill="#FBBF24" opacity="0.14"/><path d="M0 190 Q150 130 300 175 T600 140 L600 260 L0 260 Z" fill="#022C22" opacity="0.55"/>',
        titleTag: 'h2',
        title: 'Master All 12 Tenses (7,400+ Sentences)',
        hi: 'पहचान, नियम, अफ़र्मेटिव–नेगेटिव–प्रश्नवाचक अभ्यास और ऑडियो उच्चारण!',
        sub: 'Filter by tense, everyday situations, NCERT, or kitchen & office usage.',
        cta1: { href: '#/tenses', text: 'Open 12 Tenses Hub →' },
        cta2: { href: '#/lab', text: 'Sentence Transformer Lab' }
      },
      {
        bg: 'linear-gradient(135deg, #4C1D95 0%, #6D28D9 52%, #7C3AED 100%)',
        art: '<polygon points="480,25 560,72 560,166 480,213 400,166 400,72" fill="#A78BFA" opacity="0.18"/><circle cx="480" cy="118" r="36" fill="#FDE047" opacity="0.24"/><path d="M0 230 C160 150 320 240 600 155 L600 260 L0 260 Z" fill="#2E1065" opacity="0.6"/>',
        titleTag: 'h2',
        title: 'Vocab Swipe & 87,500+ Words Vault',
        hi: 'Tinder-Style कार्ड स्वाइप, NCERT 1–12, Silent Words व V1–V2–V3 Verbs!',
        sub: 'Swipe cards in 20+ gradient patterns with instant Hindi meaning & audio.',
        cta1: { href: '#/vocab', text: 'Launch Vocab Swipe →' },
        cta2: { href: '#/vocab?tab=verbs', text: 'V1–V2–V3 Verb Forms' }
      },
      {
        bg: 'linear-gradient(135deg, #7C2D12 0%, #C2410C 52%, #EA580C 100%)',
        art: '<circle cx="515" cy="75" r="46" fill="#FBBF24" opacity="0.28"/><path d="M0 210 L130 165 L240 205 L380 125 L500 185 L600 135" fill="none" stroke="#FDE68A" stroke-width="3" opacity="0.55"/><rect x="30" y="210" width="540" height="4" rx="2" fill="#FFFFFF" opacity="0.2"/>',
        titleTag: 'h2',
        title: '21,600+ GK Hub & 22 Interactive Games',
        hi: 'Hangman, Rapid Fire, Pass & Play, Spelling Fixer व Mock Exam Arena!',
        sub: 'Track your best streak, beat your high score, and earn rank XP.',
        cta1: { href: '#/games', text: 'Play Games Arena →' },
        cta2: { href: '#/gk', text: 'Explore GK Hub' }
      },
      {
        bg: 'linear-gradient(135deg, #0F172A 0%, #0369A1 55%, #0284C7 100%)',
        art: '<circle cx="490" cy="180" r="95" fill="#38BDF8" opacity="0.18"/><path d="M0 175 Q180 225 360 155 T600 180" fill="none" stroke="#7DD3FC" stroke-width="2.5" opacity="0.65"/><circle cx="130" cy="60" r="24" fill="#FBBF24" opacity="0.24"/>',
        titleTag: 'h2',
        title: 'Interactive Lab & Bilingual Stories',
        hi: 'Visual Preposition Room, Spot-the-Error, Letters & Sentence Anatomy!',
        sub: 'Tap any word inside reading passages to hear & translate immediately.',
        cta1: { href: '#/studio', text: 'Open Language Studio →' },
        cta2: { href: '#/mock-exam', text: 'Take Mock Exam' }
      }
    ];

    heroSlides.forEach((hs) => {
      const slide = U.el('div', { class: 'hero-slide', style: 'background:' + hs.bg + ';' });
      slide.innerHTML = '<svg class="studio-hero-art" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + hs.art + '</svg>';
      const hc = U.el('div', { class: 'studio-hero-content' });
      hc.appendChild(U.el(hs.titleTag, { text: hs.title }));
      hc.appendChild(U.el('p', { class: 'studio-hero-hi', lang: 'hi', text: hs.hi }));
      hc.appendChild(U.el('p', { class: 'studio-hero-sub', text: hs.sub }));
      const actions = U.el('div', { class: 'hero-actions' });
      actions.appendChild(U.el('a', { href: hs.cta1.href, class: 'btn btn-amber btn-pill', text: hs.cta1.text }));
      if (hs.cta2) actions.appendChild(U.el('a', { href: hs.cta2.href, class: 'btn btn-sm btn-pill studio-hero-sec-btn', text: hs.cta2.text }));
      if (hs.cta3) actions.appendChild(U.el('a', { href: hs.cta3.href, class: 'btn btn-sm btn-pill studio-hero-sec-btn', text: hs.cta3.text }));
      hc.appendChild(actions);
      slide.appendChild(hc);
      heroTrack.appendChild(slide);
    });
    hero.appendChild(heroTrack);

    const heroCtrl = U.el('div', { class: 'carousel-ctrl-bar' }, [
      U.el('div', { class: 'carousel-dots' }, heroSlides.map((_, idx) => U.el('button', {
        type: 'button',
        class: 'carousel-dot' + (idx === 0 ? ' is-active' : ''),
        'aria-label': 'Hero slide ' + (idx + 1)
      }))),
      U.el('div', { class: 'carousel-nav-btns' }, [
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'prev', 'aria-label': 'Previous slide', text: '‹' }),
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-toggle': '1', 'aria-label': 'Pause auto slide', text: '⏸' }),
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'next', 'aria-label': 'Next slide', text: '›' })
      ])
    ]);
    hero.appendChild(heroCtrl);
    attachCarouselController(heroTrack, heroCtrl, { count: heroSlides.length, intervalMs: 5500, autoPlay: true });
    topRow.appendChild(hero);

    // 1B. Progress Multi-Chart Scrollable Card (Overview Ring + Stacked Bar + Donut + Dual Area) with Day/Week/Month/Year + Sort
    const progCard = U.el('article', { class: 'card studio-progress-card', id: 'home-progress-card' });
    const progHead = U.el('div', { class: 'prog-card-head' }, [
      U.el('h2', { class: 'studio-card-title', text: 'Your Progress / आपकी प्रगति' }),
      U.el('a', { href: '#/progress', style: 'font-size:0.74rem; font-weight:700; text-decoration:none;', text: 'Full Report →' })
    ]);
    progCard.appendChild(progHead);

    let progPeriod = 'week';
    let progSort = 'default';
    let progActiveSlide = 0;

    const filterBar = U.el('div', { class: 'prog-filter-bar' });
    const periodTabs = U.el('div', { class: 'prog-period-tabs', role: 'group', 'aria-label': 'Progress timeframe' });
    [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']].forEach(([pid, plabel]) => {
      const pb = U.el('button', {
        type: 'button',
        class: 'prog-period-btn' + (pid === progPeriod ? ' is-active' : ''),
        'data-period': pid,
        text: plabel
      });
      pb.addEventListener('click', () => {
        progPeriod = pid;
        periodTabs.querySelectorAll('.prog-period-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.period === pid));
        renderProgSlides();
      });
      periodTabs.appendChild(pb);
    });
    const sortSel = U.el('select', { class: 'prog-sort-select', 'aria-label': 'Sort progress chart' }, [
      U.el('option', { value: 'default', text: 'Sort: Time' }),
      U.el('option', { value: 'desc', text: 'Sort: High ↓' }),
      U.el('option', { value: 'asc', text: 'Sort: Low ↑' }),
      U.el('option', { value: 'active', text: 'Sort: Active' })
    ]);
    sortSel.addEventListener('change', () => {
      progSort = sortSel.value;
      renderProgSlides();
    });
    filterBar.appendChild(periodTabs);
    filterBar.appendChild(sortSel);
    progCard.appendChild(filterBar);

    const progTrack = U.el('div', { class: 'prog-chart-track', id: 'prog-chart-track' });
    progCard.appendChild(progTrack);

    const progCtrl = U.el('div', { class: 'carousel-ctrl-bar is-surface' }, [
      U.el('div', { class: 'prog-slide-tabs' }, [
        U.el('button', { type: 'button', class: 'prog-slide-pill is-active', text: 'Ring' }),
        U.el('button', { type: 'button', class: 'prog-slide-pill', text: 'Bars' }),
        U.el('button', { type: 'button', class: 'prog-slide-pill', text: 'Donut' }),
        U.el('button', { type: 'button', class: 'prog-slide-pill', text: 'Trend' })
      ]),
      U.el('div', { class: 'carousel-nav-btns' }, [
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'prev', 'aria-label': 'Previous chart', text: '‹' }),
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'next', 'aria-label': 'Next chart', text: '›' })
      ])
    ]);
    progCard.appendChild(progCtrl);

    const ringRadius = 40;
    const circumference = 2 * Math.PI * ringRadius;
    const pctVal = Math.max(0, Math.min(100, Number(stats.pct) || 0));
    const dashOffset = (circumference * (1 - pctVal / 100)).toFixed(1);

    function renderProgSlides() {
      const series = global.GrammarProgress.getAnalyticsSeries
        ? global.GrammarProgress.getAnalyticsSeries(progPeriod, progSort)
        : { buckets: [], totals: { total: 0 }, categories: [], accuracy: stats.accuracy, completionPct: pctVal };
      progTrack.innerHTML = '';

      // Slide 1: Completion Ring Overview
      const s1 = U.el('div', { class: 'prog-chart-slide' });
      const visualRow = U.el('div', { class: 'progress-visual-row' });
      visualRow.innerHTML =
        '<div class="progress-ring-wrap" aria-label="Course completion ' + pctVal + '%">' +
          '<svg viewBox="0 0 100 100" class="progress-ring-svg">' +
            '<circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-surface-3)" stroke-width="10"></circle>' +
            '<circle cx="50" cy="50" r="40" fill="none" stroke="var(--primary-container)" stroke-width="10" stroke-dasharray="' + circumference.toFixed(1) + '" stroke-dashoffset="' + dashOffset + '" stroke-linecap="round"></circle>' +
          '</svg>' +
          '<div class="progress-ring-text">' +
            '<div class="progress-ring-pct">' + pctVal + '%</div>' +
            '<div class="progress-ring-sub">Completed</div>' +
          '</div>' +
        '</div>' +
        '<svg viewBox="0 0 110 70" class="progress-trend-svg" width="110" height="68" aria-hidden="true">' +
          '<rect x="8" y="45" width="14" height="20" rx="3" fill="#0EA5E9" opacity="0.55"></rect>' +
          '<rect x="28" y="36" width="14" height="29" rx="3" fill="#A855F7" opacity="0.72"></rect>' +
          '<rect x="48" y="25" width="14" height="40" rx="3" fill="#14B8A6" opacity="0.85"></rect>' +
          '<rect x="68" y="14" width="14" height="51" rx="3" fill="#F97316"></rect>' +
          '<path d="M14 40 L35 30 L55 20 L76 9" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"></path>' +
        '</svg>';
      s1.appendChild(visualRow);
      const legend = U.el('div', { class: 'progress-legend-list' });
      [
        ['#006D30', 'Chapters / अध्याय', stats.completed + ' / ' + stats.totalChapters],
        ['#4F46E5', 'Accuracy / सटीकता', stats.accuracy + '% (' + stats.totalCorrect + '/' + stats.totalAttempts + ')'],
        ['#FBBF24', 'Period Total & Streak', series.totals.total + ' pts • ' + stats.streak + 'd']
      ].forEach(([dotColor, lbl, val]) => {
        const row = U.el('div', { class: 'progress-legend-row' });
        row.appendChild(U.el('span', { class: 'legend-dot-label' }, [
          U.el('span', { class: 'legend-dot', style: 'background:' + dotColor }),
          document.createTextNode(lbl)
        ]));
        row.appendChild(U.el('strong', { text: val }));
        legend.appendChild(row);
      });
      s1.appendChild(legend);
      progTrack.appendChild(s1);

      // Slide 2: Multi-Color Stacked Column Chart
      const s2 = U.el('div', { class: 'prog-chart-slide' });
      s2.innerHTML = buildStackedBarSvg(series) +
        '<div class="prog-chart-legend">' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#0EA5E9;"></span>Grammar</span>' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#A855F7;"></span>Tenses</span>' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#14B8A6;"></span>Vocab</span>' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#F97316;"></span>GK/Games</span>' +
        '</div>';
      progTrack.appendChild(s2);

      // Slide 3: Category Breakdown Donut Chart
      const s3 = U.el('div', { class: 'prog-chart-slide' });
      const donutRow = U.el('div', { class: 'prog-donut-wrap' });
      donutRow.innerHTML = buildDonutSvg(series);
      const catList = U.el('div', { class: 'progress-legend-list', style: 'flex:1; border-top:none; padding-top:0;' });
      series.categories.forEach((c) => {
        const r = U.el('div', { class: 'progress-legend-row' }, [
          U.el('span', { class: 'legend-dot-label' }, [
            U.el('span', { class: 'legend-dot', style: 'background:' + c.color }),
            document.createTextNode(c.labelEn)
          ]),
          U.el('strong', { text: String(c.val) })
        ]);
        catList.appendChild(r);
      });
      donutRow.appendChild(catList);
      s3.appendChild(donutRow);
      progTrack.appendChild(s3);

      // Slide 4: Dual Smooth Area & Dashed Accuracy Line
      const s4 = U.el('div', { class: 'prog-chart-slide' });
      s4.innerHTML = buildDualLineSvg(series) +
        '<div class="prog-chart-legend">' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#10B981;"></span>Practice Volume</span>' +
          '<span class="prog-chart-chip"><span class="legend-dot" style="background:#3B82F6;"></span>Accuracy Trend %</span>' +
        '</div>';
      progTrack.appendChild(s4);

      if (progActiveSlide > 0) {
        const w = progTrack.clientWidth || 1;
        progTrack.scrollLeft = progActiveSlide * w;
      }
    }

    renderProgSlides();
    attachCarouselController(progTrack, progCtrl, {
      count: 4,
      autoPlay: false,
      onSlideChange: (idx) => { progActiveSlide = idx; }
    });
    topRow.appendChild(progCard);

    // 1C. Auto-Changing Scrollable Multi-Color Quote & Tips Card
    const quoteCard = U.el('article', { class: 'studio-quote-card' });
    const quoteTrack = U.el('div', { class: 'quote-carousel-track', id: 'quote-carousel-track' });

    const QUOTE_SLIDES = [
      { tag: 'Daily Habit', en: '“Small steps every day lead to big results.”', hi: '“छोटे कदम भी बड़ी सफलता देते हैं।”', bg: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)', textCol: '#1E293B', hiCol: '#78350F', pat: '<circle cx="215" cy="28" r="22" fill="#F59E0B" opacity="0.35"/><path d="M0 95 L65 44 L125 76 L195 32 L260 72 L260 95 Z" fill="#D97706" opacity="0.28"/>' },
      { tag: 'Speaking Tip', en: '“Read 5 English sentences aloud every morning.”', hi: '“हर सुबह 5 अंग्रेज़ी वाक्य ज़ोर से बोलकर पढ़ें।”', bg: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)', textCol: '#064E3B', hiCol: '#065F46', pat: '<path d="M0 70 Q70 25 140 65 T260 45 L260 95 L0 95 Z" fill="#059669" opacity="0.25"/><circle cx="48" cy="28" r="14" fill="#10B981" opacity="0.3"/>' },
      { tag: 'Grammar Key', en: '“Every strong sentence starts with Subject + Verb.”', hi: '“हर मज़बूत वाक्य Subject + Verb की नींव पर बनता है।”', bg: 'linear-gradient(135deg, #E0E7FF 0%, #C7D2FE 100%)', textCol: '#1E1B4B', hiCol: '#3730A3', pat: '<rect x="18" y="18" width="44" height="44" rx="10" fill="#4F46E5" opacity="0.16"/><circle cx="210" cy="60" r="28" fill="#6366F1" opacity="0.24"/>' },
      { tag: 'Vocabulary', en: '“Learn 5 new words with Hindi examples daily.”', hi: '“रोज़ हिंदी उदाहरण सहित 5 नए शब्द याद करें।”', bg: 'linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)', textCol: '#500724', hiCol: '#9D174D', pat: '<polygon points="190,15 245,55 190,88 135,55" fill="#EC4899" opacity="0.2"/><circle cx="52" cy="52" r="20" fill="#DB2777" opacity="0.18"/>' },
      { tag: 'Confidence', en: '“Mistakes are proof that you are practicing.”', hi: '“गलतियाँ इस बात का सबूत हैं कि आप अभ्यास कर रहे हैं।”', bg: 'linear-gradient(135deg, #CFFAFE 0%, #A5F3FC 100%)', textCol: '#083344', hiCol: '#155E75', pat: '<path d="M0 55 C60 85 170 20 260 68 L260 95 L0 95 Z" fill="#0891B2" opacity="0.26"/>' },
      { tag: 'Tenses Tip', en: '“Match the Hindi verb ending directly to the Tense.”', hi: '“हिंदी क्रिया के अंत (ता है / रहा है / चुका) से Tense पहचानें।”', bg: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)', textCol: '#2E1065', hiCol: '#5B21B6', pat: '<circle cx="42" cy="30" r="18" fill="#8B5CF6" opacity="0.22"/><circle cx="205" cy="54" r="26" fill="#7C3AED" opacity="0.2"/>' },
      { tag: 'Listening', en: '“Use Shadowing Mode: listen first, then repeat aloud.”', hi: '“Shadowing मोड आज़माएँ: पहले सुनें, फिर पीछे बोलें।”', bg: 'linear-gradient(135deg, #FFEDD5 0%, #FED7AA 100%)', textCol: '#431407', hiCol: '#9A3412', pat: '<path d="M20 75 Q130 22 240 75" fill="none" stroke="#EA580C" stroke-width="5" opacity="0.3"/><circle cx="218" cy="30" r="16" fill="#F97316" opacity="0.26"/>' },
      { tag: 'Exam Focus', en: '“Review your Error Notebook twice a week.”', hi: '“सप्ताह में दो बार अपनी Error Notebook ज़रूर दोहराएँ।”', bg: 'linear-gradient(135deg, #ECFCCB 0%, #D9F99D 100%)', textCol: '#1A2E05', hiCol: '#3F6212', pat: '<rect x="170" y="16" width="66" height="66" rx="16" fill="#65A30D" opacity="0.2"/>' },
      { tag: 'Writing Craft', en: '“Short clear sentences always beat complex ones.”', hi: '“छोटे और स्पष्ट वाक्य हमेशा सबसे प्रभावशाली होते हैं।”', bg: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)', textCol: '#172554', hiCol: '#1E40AF', pat: '<path d="M0 80 L80 40 L160 72 L260 28 L260 95 L0 95 Z" fill="#2563EB" opacity="0.2"/>' },
      { tag: 'Mindset', en: '“Consistency turns beginners into fluent speakers.”', hi: '“निरंतर अभ्यास शुरुआती छात्र को भी धाराप्रवाह वक्ता बनाता है।”', bg: 'linear-gradient(135deg, #FEF9C3 0%, #FEF08A 100%)', textCol: '#422006', hiCol: '#854D0E', pat: '<circle cx="130" cy="48" r="34" fill="#EAB308" opacity="0.22"/><circle cx="220" cy="30" r="14" fill="#CA8A04" opacity="0.28"/>' }
    ];

    QUOTE_SLIDES.forEach((qs) => {
      const slide = U.el('div', { class: 'quote-slide', style: 'background:' + qs.bg + '; color:' + qs.textCol + ';' });
      const topBar = U.el('div', { class: 'quote-slide-head' }, [
        U.el('span', { class: 'quote-badge', text: qs.tag }),
        U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          style: 'background:rgba(255,255,255,0.72); color:#0F172A; border-color:rgba(15,23,42,0.18);',
          text: '🔊',
          'aria-label': 'Listen to motivational quote',
          onClick: () => U.speakBilingual && U.speakBilingual(qs.en, qs.hi, 'both')
        })
      ]);
      const qBody = U.el('div');
      qBody.appendChild(U.el('p', { class: 'studio-quote-en', style: 'color:' + qs.textCol + ';', text: qs.en }));
      qBody.appendChild(U.el('p', { class: 'studio-quote-hi', lang: 'hi', style: 'color:' + qs.hiCol + ';', text: qs.hi }));

      const artDiv = document.createElement('div');
      artDiv.innerHTML = '<svg class="studio-quote-svg" viewBox="0 0 260 88" aria-hidden="true"><rect width="260" height="88" rx="8" fill="rgba(255,255,255,0.45)"/>' + qs.pat + '</svg>';

      slide.appendChild(topBar);
      slide.appendChild(qBody);
      slide.appendChild(artDiv);
      quoteTrack.appendChild(slide);
    });
    quoteCard.appendChild(quoteTrack);

    const quoteCtrl = U.el('div', { class: 'carousel-ctrl-bar is-surface' }, [
      U.el('div', { class: 'carousel-dots' }, QUOTE_SLIDES.map((_, idx) => U.el('button', {
        type: 'button',
        class: 'carousel-dot' + (idx === 0 ? ' is-active' : ''),
        'aria-label': 'Quote slide ' + (idx + 1)
      }))),
      U.el('div', { class: 'carousel-nav-btns' }, [
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'prev', 'aria-label': 'Previous quote', text: '‹' }),
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-toggle': '1', 'aria-label': 'Pause quotes', text: '⏸' }),
        U.el('button', { type: 'button', class: 'carousel-arrow-btn', 'data-car-dir': 'next', 'aria-label': 'Next quote', text: '›' })
      ])
    ]);
    quoteCard.appendChild(quoteCtrl);
    attachCarouselController(quoteTrack, quoteCtrl, { count: QUOTE_SLIDES.length, intervalMs: 6200, autoPlay: true });
    topRow.appendChild(quoteCard);
    container.appendChild(topRow);

    // ROW 1.2: Smart Resume Exact Spot + XP Rank Strip
    const xpProf = global.GrammarProgress && global.GrammarProgress.getXpProfile ? global.GrammarProgress.getXpProfile() : { xp: 0, rank: { icon: '🌱', title: 'Seed Learner', hi: 'अंकुर शिक्षार्थी' }, pctToNext: 0 };
    const lastSpot = global.GrammarProgress && global.GrammarProgress.getLastSpot ? global.GrammarProgress.getLastSpot() : null;
    const learnerName = (global.GrammarSettings && global.GrammarSettings.getSettings().studentName) || '';
    const smartStrip = U.el('section', {
      class: 'card',
      id: 'home-smart-resume-card',
      style: 'margin-bottom:16px; padding:12px 16px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; border-left:5px solid var(--amber-cta);'
    }, [
      U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:10px;' }, [
        U.el('span', { class: 'badge badge-warn', id: 'home-xp-rank-badge', text: xpProf.rank.icon + ' ' + xpProf.rank.title + ' · ' + xpProf.xp + ' XP' }),
        U.el('span', {
          style: 'font-size:0.86rem; font-weight:700;',
          text: (learnerName ? ('Welcome back, ' + learnerName + '! ') : '') + (lastSpot ? ('Last Spot: ' + lastSpot.labelEn) : ('Current Chapter: Ch ' + currCh.number + ' — ' + currCh.title.en))
        })
      ]),
      U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
        U.el('a', {
          href: (lastSpot && lastSpot.hash) ? lastSpot.hash : ('#/chapter/' + currCh.id),
          id: 'home-resume-exact-btn',
          class: 'btn btn-sm btn-primary',
          text: '▶ Resume Exact Spot →'
        }),
        U.el('a', { href: '#/lab', id: 'home-open-lab-btn', class: 'btn btn-sm btn-amber', text: '🔬 Interactive Lab (20 Tools) →' })
      ])
    ]);
    container.appendChild(smartStrip);

    // ROW 1.3: Class/Goal Profile Selector + Daily 3 Micro-Missions + Streak Shield
    if (global.GrammarProgress && global.GrammarProgress.getDailyMissions) {
      const dmInfo = global.GrammarProgress.getDailyMissions();
      const curGoal = (global.GrammarSettings && global.GrammarSettings.getSettings().learningGoal) || 'all';
      const missionCard = U.el('section', { class: 'card', id: 'home-daily-missions-card', style: 'margin-bottom:16px; padding:14px 16px;' });
      const mTop = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;' }, [
        U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' }, [
          U.el('strong', { style: 'font-size:0.96rem;', text: '🎯 Daily 3 Missions & Study Goal' }),
          U.el('span', { class: 'badge badge-primary', id: 'home-streak-shield-badge', text: '🛡️ ' + dmInfo.streakShields + ' Streak Shield(s)' })
        ]),
        U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:4px; align-items:center;' },
          [
            ['all', 'All Levels'],
            ['class1-5', 'Class 1–5'],
            ['class6-8', 'Class 6–8'],
            ['class9-12', 'Class 9–12'],
            ['competitive', 'SSC / Exam'],
            ['spoken', 'Spoken']
          ].map(([gid, glbl]) => {
            const gb = U.el('button', {
              type: 'button',
              class: 'btn btn-xs ' + (curGoal === gid ? 'btn-primary' : 'btn-outline'),
              'data-goal-pill': gid,
              text: glbl
            });
            gb.addEventListener('click', () => {
              if (global.GrammarSettings && global.GrammarSettings.updateSetting) {
                global.GrammarSettings.updateSetting('learningGoal', gid);
                U.toast('Study Goal set: ' + glbl, 'success');
                renderHome(container);
              }
            });
            return gb;
          })
        )
      ]);
      missionCard.appendChild(mTop);

      const mGrid = U.el('div', { class: 'grid-3', style: 'gap:10px;' });
      dmInfo.missions.forEach((m) => {
        const pctM = Math.min(100, Math.round((m.cur / m.target) * 100));
        mGrid.appendChild(U.el('a', {
          href: m.href,
          class: 'subtopic-card',
          style: 'margin:0; text-decoration:none; display:flex; flex-direction:column; gap:6px; border-left:4px solid ' + (m.done ? 'var(--secondary)' : 'var(--primary-container)') + ';'
        }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('strong', { style: 'font-size:0.84rem; color:var(--text-primary);', text: m.icon + ' ' + m.titleEn }),
            U.el('span', { class: 'badge ' + (m.done ? 'badge-success' : ''), text: m.cur + '/' + m.target })
          ]),
          U.el('div', { lang: 'hi', style: 'font-size:0.75rem; color:var(--text-secondary);', text: m.titleHi }),
          U.el('div', { class: 'progress-track', style: 'height:6px;' }, [
            U.el('div', { class: 'progress-fill', style: 'width:' + pctM + '%' })
          ])
        ]));
      });
      missionCard.appendChild(mGrid);

      if (dmInfo.allComplete && !dmInfo.bonusClaimed) {
        missionCard.appendChild(U.el('div', { style: 'margin-top:10px;' }, [
          U.el('button', {
            type: 'button',
            id: 'claim-daily-mission-bonus-btn',
            class: 'btn btn-sm btn-amber',
            text: '🎁 Claim Daily Reward (+50 XP & +1 🛡️ Streak Shield)',
            onClick: () => {
              if (global.GrammarProgress.claimDailyMissionBonus()) {
                U.toast('🎉 +50 XP & +1 Streak Shield earned!', 'success');
                renderHome(container);
              }
            }
          })
        ]));
      } else if (dmInfo.bonusClaimed) {
        missionCard.appendChild(U.el('div', { style: 'margin-top:8px; font-size:0.78rem; font-weight:700; color:var(--secondary);', text: '✅ All 3 Daily Missions Complete — Bonus +50 XP & Shield claimed today!' }));
      }
      container.appendChild(missionCard);
    }

    // ROW 1.4: Exam Countdown Study Planner + Multi-Student Profile Switcher
    const plannerCard = U.el('section', { class: 'card', id: 'home-planner-profile-card', style: 'margin-bottom:16px; padding:12px 16px;' });
    const profStore = (global.GrammarStorage && global.GrammarStorage.getProfiles) ? global.GrammarStorage.getProfiles() : null;
    const examPlan = (p && p.examPlan) || { examName: '', targetDate: '', chaptersPerDay: 2 };
    const planDaysLeft = examPlan.targetDate ? Math.max(1, Math.ceil((new Date(examPlan.targetDate).getTime() - Date.now()) / 86400000)) : 30;
    const remCh = Math.max(0, meta.chapters.length - stats.completed);
    const pacePerDay = Math.max(1, Math.ceil(remCh / planDaysLeft));

    const ppTop = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;' });
    if (profStore) {
      const profRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
      profRow.appendChild(U.el('span', { style: 'font-size:0.82rem; font-weight:800;', text: '👤 Student Profile:' }));
      const pSel = U.el('select', { id: 'home-profile-select', class: 'select-field', style: 'width:auto; min-height:32px; padding:2px 8px; font-size:0.78rem;' });
      profStore.profiles.forEach((pr) => {
        pSel.appendChild(U.el('option', { value: pr.id, text: pr.name + ' (' + (pr.goal || 'all') + ')' }));
      });
      pSel.value = profStore.activeId;
      pSel.addEventListener('change', () => {
        if (global.GrammarStorage.switchProfile(pSel.value)) {
          global.GrammarSettings.applySettings();
          global.GrammarProgress.refreshHeaderBadge();
          renderHome(container);
        }
      });
      const addProfBtn = U.el('button', {
        type: 'button',
        id: 'home-add-profile-btn',
        class: 'btn btn-xs btn-outline',
        text: '+ Add Profile',
        onClick: () => {
          const nm = window.prompt('Enter new Student / Sibling Profile Name:', 'Student ' + (profStore.profiles.length + 1));
          if (nm && nm.trim()) {
            global.GrammarStorage.createProfile(nm.trim(), 'all');
            global.GrammarSettings.applySettings();
            global.GrammarProgress.refreshHeaderBadge();
            renderHome(container);
          }
        }
      });
      profRow.appendChild(pSel);
      profRow.appendChild(addProfBtn);
      ppTop.appendChild(profRow);
    }

    const planRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:6px;' });
    const planText = U.el('span', { class: 'badge badge-primary', id: 'home-study-plan-badge', text: '📅 Study Plan: ' + pacePerDay + ' Ch/day · ' + planDaysLeft + 'd target (' + remCh + ' left)' });
    const planCfgBtn = U.el('button', {
      type: 'button',
      id: 'home-plan-edit-btn',
      class: 'btn btn-xs btn-outline',
      text: '⚙️ Set Exam Date',
      onClick: () => {
        const dt = window.prompt('Enter Target Exam Date (YYYY-MM-DD):', examPlan.targetDate || new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10));
        if (dt && /^\d{4}-\d{2}-\d{2}$/.test(dt.trim())) {
          global.GrammarStorage.update((st) => {
            if (!st.progress.examPlan) st.progress.examPlan = {};
            st.progress.examPlan.targetDate = dt.trim();
          });
          renderHome(container);
        }
      }
    });
    planRow.appendChild(planText);
    planRow.appendChild(planCfgBtn);
    ppTop.appendChild(planRow);
    plannerCard.appendChild(ppTop);
    container.appendChild(plannerCard);

    // ROW 1.5: Interactive "Word, Verb & Tense Sentence of the Day" Spotlight Card
    const vaultData = (global.GrammarData && global.GrammarData.vocabVault) || {};
    const tensesData = (global.GrammarData && global.GrammarData.tensesBank) || {};
    if (vaultData.words && vaultData.words.length && vaultData.verbs && vaultData.verbs.length && tensesData.sentences && tensesData.sentences.length) {
      const spotlightCard = U.el('section', { class: 'card', id: 'daily-spotlight-card', style: 'margin-bottom:20px;' });
      const spHead = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;' });
      spHead.appendChild(U.bilingualHeading('h2', {
        en: 'Word, Verb & Tense Sentence of the Day',
        hi: 'आज का विशेष शब्द, क्रिया रूप और काल वाक्य'
      }));
      const shuffleBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        id: 'daily-spotlight-shuffle',
        text: '↻ New Spotlight / नया बदलें'
      });
      spHead.appendChild(shuffleBtn);
      spotlightCard.appendChild(spHead);

      const spGrid = U.el('div', { class: 'spotlight-grid' });
      const daySeed = Math.floor(Date.now() / 86400000);
      let spotOffset = 0;

      function paintSpotlight() {
        spGrid.innerHTML = '';
        const wIdx = (daySeed + spotOffset * 17) % vaultData.words.length;
        const vIdx = (daySeed + spotOffset * 13) % vaultData.verbs.length;
        const tIdx = (daySeed + spotOffset * 23) % tensesData.sentences.length;
        const wItem = vaultData.words[wIdx];
        const vItem = vaultData.verbs[vIdx];
        const tItem = tensesData.sentences[tIdx];

        const wBox = U.el('div', { class: 'spotlight-item' }, [
          U.el('span', { class: 'badge badge-primary', style: 'align-self:flex-start;', text: 'Word · ' + wItem.category }),
          U.el('strong', { style: 'font-size:1.08rem; color:var(--primary);', text: wItem.word }),
          U.el('div', { lang: 'hi', style: 'font-weight:700;', text: wItem.meaningHi + ' (' + wItem.pronHi + ')' }),
          wItem.exampleEn ? U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: wItem.exampleEn }) : U.el('span'),
          U.createBilingualAudioCell(wItem.word + (wItem.exampleEn ? '. ' + wItem.exampleEn : ''), wItem.meaningHi)
        ]);

        const vBox = U.el('div', { class: 'spotlight-item' }, [
          U.el('span', { class: 'badge badge-success', style: 'align-self:flex-start;', text: 'Verb Forms (V1·V2·V3)' }),
          U.el('strong', { style: 'font-size:1.08rem; color:var(--secondary);', text: vItem.v1 + ' · ' + vItem.v2 + ' · ' + vItem.v3 }),
          U.el('div', { lang: 'hi', style: 'font-weight:700;', text: vItem.meaningHi + ' (' + vItem.pronHi + ')' }),
          U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: vItem.exampleEn }),
          U.createBilingualAudioCell(vItem.v1 + ', ' + vItem.v2 + ', ' + vItem.v3 + '. ' + vItem.exampleEn, vItem.meaningHi + '. ' + vItem.exampleHi)
        ]);

        const tBox = U.el('div', { class: 'spotlight-item' }, [
          U.el('span', { class: 'badge badge-warn', style: 'align-self:flex-start;', text: tItem.tenseName + ' · ' + tItem.category }),
          U.el('strong', { style: 'font-size:0.98rem;', text: tItem.en }),
          U.el('div', { lang: 'hi', style: 'font-weight:700; color:var(--primary);', text: tItem.hi }),
          U.createBilingualAudioCell(tItem.en, tItem.hi)
        ]);

        spGrid.appendChild(wBox);
        spGrid.appendChild(vBox);
        spGrid.appendChild(tBox);

        const studioPairs = (global.GrammarData && global.GrammarData.studio && global.GrammarData.studio.confusingPairs) || [];
        if (studioPairs.length) {
          const cp = studioPairs[(daySeed + spotOffset * 7) % studioPairs.length];
          const oldNote = spotlightCard.querySelector('.spotlight-pair-bar');
          if (oldNote) oldNote.remove();
          const pairBar = U.el('div', {
            class: 'spotlight-pair-bar',
            style: 'margin-top:10px; padding:9px 12px; border-radius:var(--radius-sm); background:var(--bg-surface-2); border:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;'
          }, [
            U.el('div', { style: 'font-size:0.84rem;' }, [
              U.el('span', { class: 'badge badge-primary', style: 'margin-right:6px;', text: 'Confusing Pair' }),
              U.el('strong', { text: cp.wordA + ' vs ' + cp.wordB }),
              document.createTextNode(' — ' + cp.hiNote + ' (' + cp.hintA + ' / ' + cp.hintB + ')')
            ]),
            U.el('a', { href: '#/studio?tab=confusing', class: 'btn btn-xs btn-outline', text: 'Practice ' + studioPairs.length + ' Pairs →' })
          ]);
          spotlightCard.appendChild(pairBar);
        }
      }

      shuffleBtn.addEventListener('click', () => {
        spotOffset += 1;
        paintSpotlight();
      });
      paintSpotlight();
      spotlightCard.appendChild(spGrid);
      container.appendChild(spotlightCard);
    }

    // ROW 2: Left (Quick Access Tiles + Recommended Chapters) | Right (Learning Path Stage Timeline)
    const mainRow = U.el('section', { class: 'studio-row-main' });
    const leftCol = U.el('div', { class: 'studio-left-col' });

    // 2A. Colorful Quick Access Tiles (12 Direct Launchers + Instant Quick-Jump Bar)
    const qaSection = U.el('div');
    const qaHead = U.el('div', { class: 'studio-section-head' });
    qaHead.appendChild(U.el('h2', { text: 'Quick Access / त्वरित उपकरण' }));
    qaHead.appendChild(U.el('a', { href: '#/curriculum', class: 'studio-view-all', text: 'All 75 Chapters →' }));
    qaSection.appendChild(qaHead);

    const tBank = global.GrammarData && global.GrammarData.tensesBank;
    const tCount = (tBank && tBank.sentences.length) || 7404;
    const tCatCount = (tBank && tBank.categories.length) || 35;
    const vVault = (global.GrammarData && global.GrammarData.vocabVault) || {};
    const vCount = vVault.displayTotal || vVault.totalCount || 82250;
    const wCount = vVault.displayWordsCount || (vVault.words && vVault.words.length) || 46826;
    const owCount = ((global.GrammarData && global.GrammarData.examSpeechExtras && global.GrammarData.examSpeechExtras.oneWordSubstitutions) || []).length || 1070;
    const ncertCount = ((global.GrammarData && global.GrammarData.ncertVault && global.GrammarData.ncertVault.entries) || []).length || 20500;
    const antCount = vVault.displayAntonymsCount || (vVault.antonyms && vVault.antonyms.length) || 964;
    const glCount = (meta.glossary && meta.glossary.length) || 142;
    const gkCount = (global.GrammarData && global.GrammarData.gk && global.GrammarData.gk.questions.length) || 21600;
    const studioData = (global.GrammarData && global.GrammarData.studio) || {};
    const qaGrid = U.el('div', { class: 'quick-tiles-grid', id: 'home-quick-access-grid' });
    const quickTiles = [
      { href: '#/vocab?tab=swipe', id: 'qa-tile-swipe', tone: 'tile-rose', icon: 'cards', title: '🃏 Tinder Card Swipe Mode', sub: '25 gradient patterns · ← Review / → Know' },
      { href: '#/vocab?tab=ncert', id: 'qa-tile-ncert', tone: 'tile-blue', icon: 'book', title: '🎓 NCERT Class 1–12 Books', sub: ncertCount.toLocaleString() + '+ Eng, Maths, Physics, Chem, Bio' },
      { href: '#/vocab?tab=oneword', id: 'qa-tile-oneword', tone: 'tile-purple', icon: 'award', title: '🎯 One-Word Substitutions', sub: owCount.toLocaleString() + '+ entries · multi-examples & rules' },
      { href: '#/vocab?tab=antonyms', id: 'qa-tile-antonyms', tone: 'tile-teal', icon: 'repeat', title: '⚖️ Antonyms & Synonyms', sub: antCount.toLocaleString() + '+ opposites · 594+ synonyms + audio' },
      { href: '#/vocab?tab=words&cat=' + encodeURIComponent('Civil Engineering'), id: 'qa-tile-eng', tone: 'tile-indigo', icon: 'puzzle', title: '⚙️ Engineering, IT & Agri', sub: 'Civil, Mech, ECE, CS/AI, Robotics, Farming' },
      { href: '#/tenses', tone: 'tile-amber', icon: 'repeat', title: 'All 12 Tenses & Flags', sub: tCount.toLocaleString() + '+ sentences · ' + tCatCount + ' categories' },
      { href: '#/vocab', tone: 'tile-purple', icon: 'list', title: 'Verbs (V1–V3) & ' + Math.floor(vCount / 1000) + 'k+ Vocab', sub: 'Spices, silent words, audio & word games' },
      { href: '#/vocab?tab=master', tone: 'tile-teal', icon: 'book', title: 'Grammar Master List', sub: 'WH, Pronouns, Modals, Prepositions' },
      { href: '#/studio', id: 'home-studio-link', tone: 'tile-green', icon: 'book', title: 'Language Studio / भाषा लैब', sub: 'Stories, Role-Play Chat & Letters' },
      { href: '#/studio?tab=transformer', tone: 'tile-indigo', icon: 'repeat', title: '12-Tense & Passive Converter', sub: 'Instant sentence transformer + audio' },
      { href: '#/studio?tab=writing', tone: 'tile-blue', icon: 'checkSquare', title: 'Letters, Emails & Essays', sub: 'Guided printable writing builder' },
      { href: '#/studio?tab=checker', id: 'qa-tile-checker', tone: 'tile-red', icon: 'checkSquare', title: '🔍 Grammar & Essay Checker', sub: 'Spot articles, agreement & Indianism slips' },
      { href: '#/vocab?tab=roots', id: 'qa-tile-roots', tone: 'tile-amber', icon: 'list', title: '🌱 Roots & Collocations', sub: 'Root word families & phrasal verb matrix' },
      { href: '#/glossary', id: 'qa-tile-glossary', tone: 'tile-green', icon: 'book', title: '📖 Grammar Glossary (' + glCount + '+)', sub: 'Stage 0–5 terms + 141+ NCERT Full Forms' },
      { href: '#/gk', tone: 'tile-red', icon: 'award', title: 'General Knowledge Hub', sub: gkCount.toLocaleString() + '+ Q&As + GK quiz & scramble' },
      { href: '#/mock-exam', tone: 'tile-amber', icon: 'award', title: 'Mock Exam Arena', sub: '25/50-Q timed exam + review palette' },
      { href: '#/games', tone: 'tile-rose', icon: 'puzzle', title: 'Games & Dictation Lab', sub: '28 grammar, crossword, ladder & PQRS games' },
      { href: '#/games/crossword', id: 'qa-tile-crossword', tone: 'tile-purple', icon: 'puzzle', title: '🧩 Crossword & Word Ladder', sub: 'Interlocking clues & 1-letter step puzzles' },
      { href: '#/studio?tab=hindicoach', id: 'qa-tile-hindicoach', tone: 'tile-teal', icon: 'spark', title: '🇮🇳 Hindi→EN Sentence Coach', sub: 'SOV to SVO blocks & live translation check' },
      { href: '#/studio?tab=paperstudio', id: 'qa-tile-paperstudio', tone: 'tile-amber', icon: 'checkSquare', title: '📝 A4 Test Paper Studio', sub: 'Teacher/parent custom paper & Answer Key' },
      { href: '#/flashcards', tone: 'tile-indigo', icon: 'cards', title: 'SRS Flashcards', sub: stats.dueFlashcards + ' due today / पुनरावृत्ति' },
      { href: '#/revision', tone: 'tile-teal', icon: 'repeat', title: 'Revision & Error Log', sub: p.errorNotebook.length + ' error notes + mistake recovery' },
      { href: '#/notes', tone: 'tile-blue', icon: 'bookmark', title: 'Bookmarks & Notes', sub: (p.bookmarks || []).length + ' saved items & colorful notes' },
      { href: '#/progress', id: 'qa-tile-progress', tone: 'tile-green', icon: 'award', title: '📊 Mastery & Certificate', sub: 'Topic heatmap, high scores & PNG report' }
    ];
    quickTiles.forEach((t) => {
      const attrs = { href: t.href, class: 'quick-tile ' + t.tone };
      if (t.id) attrs.id = t.id;
      const a = U.el('a', attrs);
      const ico = U.el('span', { class: 'quick-tile-icon', 'aria-hidden': 'true' });
      ico.appendChild(U.iconSvg(t.icon));
      const metaBox = U.el('div');
      metaBox.appendChild(U.el('div', { class: 'quick-tile-title', text: t.title }));
      metaBox.appendChild(U.el('div', { class: 'quick-tile-sub', text: t.sub }));
      a.appendChild(ico);
      a.appendChild(metaBox);
      qaGrid.appendChild(a);
    });
    qaSection.appendChild(qaGrid);

    // Quick-Access One-Tap Shortcut Chips
    const chipsBar = U.el('div', { class: 'quick-chips-bar', id: 'home-quick-chips', 'aria-label': 'Instant category shortcuts' });
    [
      ['#/vocab?tab=swipe', '🃏 Card Swipe'],
      ['#/games/crossword', '🧩 Crossword'],
      ['#/games/word-ladder', '🪜 Word Ladder'],
      ['#/studio?tab=hindicoach', '🇮🇳 Hindi Coach'],
      ['#/studio?tab=paperstudio', '📝 A4 Test Paper'],
      ['#/lab', '🔬 Interactive Grammar Lab'],
      ['#/lab?tab=analyzer', '🔍 Sentence Analyzer'],
      ['#/lab?tab=prepositions', '🏠 Visual Prepositions'],
      ['#/lab?tab=wheel', '☸️ Phrasal Wheel'],
      ['#/lab?tab=hindi-tense', '🇮🇳 Hindi→Tense Detector'],
      ['#/lab?tab=poster', '🖼️ Wall Chart PNG'],
      ['#/lab?tab=mnemonics', '🧠 Memory Tricks'],
      ['#/lab?tab=forms', '📄 Real Forms Sim'],
      ['#/lab?tab=stories', '💬 Branching Stories'],
      ['#/games/spot-error', '🎯 Spot-the-Error (A/B/C/D)'],
      ['#/games/pass-play', '👥 2-Player Quiz Battle'],
      ['#/games/speaking-mic', '🎤 Speaking Mic Practice'],
      ['#/vocab?tab=ncert', '🎓 NCERT 1–12'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('Computer Science & AI'), '💻 CS & AI Vocab'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('Robotics & Automation'), '🤖 Robotics Vocab'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('IT & Corporate Sector'), '💼 IT & Corporate'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('Agriculture & Farming'), '🌾 Farming & Agri'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('Silent Letters & Words'), '🔇 7,170 Silent Letters'],
      ['#/vocab?tab=words&cat=' + encodeURIComponent('Spices, Pulses & Grains'), '🌶️ Spices & Daal'],
      ['#/studio?tab=reading', '📖 Stories + Tap Word'],
      ['#/studio?tab=conversation', '💬 Spoken Chat'],
      ['#/studio?tab=confusing', '🎙️ ' + ((studioData.confusingPairs && studioData.confusingPairs.length) || 151) + ' Confusing Pairs'],
      ['#/studio?tab=tone', '🎭 Polite Tone Switch'],
      ['#/studio?tab=stress', '🗣️ Word Stress & Twisters'],
      ['#/studio?tab=myvocab', '📝 My Custom Vocab'],
      ['#/games/para-jumble', '🧩 PQRS Para-Jumble'],
      ['#/games/picture-quiz', '🖼️ Picture-Word Quiz'],
      ['#/games/hangman', '🪢 Hangman & Memory'],
      ['#/games/blitz', '⚡ 60s Rapid Fire'],
      ['#/games/spelling-fixer', '🔤 Spelling Fixer'],
      ['#/games/dictation', '🎧 Spelling Dictation'],
      ['#/games/translation-lab', '✍️ Hindi→English Check'],
      ['#/settings', '⚙️ Theme & Data']
    ].forEach(([href, lbl]) => {
      chipsBar.appendChild(U.el('a', { href: href, class: 'quick-chip-link', text: lbl }));
    });
    qaSection.appendChild(chipsBar);
    leftCol.appendChild(qaSection);

    // 2A-2. Live Interactive Home Dashboard Widgets (4 Study Utilities)
    const widgetsSection = U.el('div', { id: 'home-widgets-section' });
    const wHead = U.el('div', { class: 'studio-section-head' });
    wHead.appendChild(U.el('h2', { text: 'Interactive Study Widgets / त्वरित अध्ययन विजेट' }));
    wHead.appendChild(U.el('a', { href: '#/studio', class: 'studio-view-all', text: 'Open Full Studio →' }));
    widgetsSection.appendChild(wHead);

    const wGrid = U.el('div', { class: 'widgets-grid', id: 'home-widgets-grid' });

    // WIDGET 1: Instant Quick Word, Verb (V1-V3) & Grammar Lookup
    const lookupWidget = U.el('article', { class: 'card widget-card', id: 'widget-quick-lookup' });
    lookupWidget.appendChild(U.el('div', { class: 'widget-head' }, [
      U.el('strong', { text: '⚡ Quick Word & Verb Lookup' }),
      U.el('span', { class: 'badge badge-primary', text: Math.floor(wCount / 1000) + 'k+ Words' })
    ]));
    const lkInp = U.el('input', {
      type: 'search',
      id: 'home-lookup-input',
      class: 'input-field',
      placeholder: 'Word, Roman Hindi (haath/paani), हिंदी, or spelling...'
    });
    const lkList = U.el('div', { class: 'widget-lookup-list', id: 'home-lookup-results' });

    function paintLookup() {
      lkList.innerHTML = '';
      const rawQ = (lkInp.value || '').trim();
      const q = rawQ.toLowerCase();
      const hits = [];
      if (q) {
        if (U.smartDictionaryLookup) {
          const res = U.smartDictionaryLookup(rawQ, 5);
          (res.matches || []).forEach((m) => {
            hits.push({
              title: m.forms ? (m.forms) : (m.word + (m.cat ? ' (' + m.cat + ')' : '')),
              sub: (m.hi || '') + (m.pron ? ' (' + m.pron + (m.roman ? ' · ' + m.roman : '') + ')' : (m.roman ? ' (' + m.roman + ')' : '')),
              speak: m.forms ? m.forms : m.word,
              wordKey: m.word,
              href: '#/vocab?tab=' + (m.forms && m.cat === 'Verb Forms' ? 'verbs' : 'words') + '&q=' + encodeURIComponent(m.word)
            });
          });
        }
        if (!hits.length) {
          if (global.GrammarData && typeof global.GrammarData.ensureFullVocabVault === 'function') {
            global.GrammarData.ensureFullVocabVault();
          }
          (vaultData.verbs || []).some((v) => {
            if ((v.v1 + ' ' + v.v2 + ' ' + v.v3 + ' ' + v.meaningHi + ' ' + (v.roman || '')).toLowerCase().includes(q)) {
              hits.push({
                title: v.v1 + ' · ' + v.v2 + ' · ' + v.v3,
                sub: v.meaningHi + ' (' + v.pronHi + ')',
                speak: v.v1 + ', ' + v.v2 + ', ' + v.v3,
                wordKey: v.v1,
                href: '#/vocab'
              });
            }
            return hits.length >= 2;
          });
          (vaultData.words || []).some((w) => {
            if ((w.word + ' ' + w.meaningHi + ' ' + (w.roman || '')).toLowerCase().includes(q)) {
              hits.push({
                title: w.word + ' (' + w.category + ')',
                sub: w.meaningHi + ' (' + w.pronHi + ')',
                speak: w.word,
                wordKey: w.word,
                href: '#/vocab?tab=words'
              });
            }
            return hits.length >= 4;
          });
        }
      } else {
        (vaultData.verbs || []).slice(0, 2).forEach((v) => {
          hits.push({
            title: v.v1 + ' · ' + v.v2 + ' · ' + v.v3,
            sub: v.meaningHi,
            speak: v.v1 + ', ' + v.v2 + ', ' + v.v3,
            wordKey: v.v1,
            href: '#/vocab'
          });
        });
        (studioData.confusingPairs || []).slice(0, 1).forEach((cp) => {
          hits.push({
            title: cp.wordA + ' vs ' + cp.wordB,
            sub: cp.hiNote,
            speak: cp.wordA + '. ' + cp.wordB,
            wordKey: cp.wordA,
            href: '#/studio?tab=confusing'
          });
        });
      }
      if (!hits.length) {
        lkList.appendChild(U.el('div', { style: 'font-size:0.82rem; color:var(--text-secondary);', text: 'No instant match. Try Global Search (#/search) or Grammar Master List.' }));
        return;
      }
      hits.slice(0, 3).forEach((h) => {
        lkList.appendChild(U.el('div', { class: 'widget-lookup-row' }, [
          U.el('div', { class: 'widget-lookup-text' }, [
            U.el('div', { style: 'font-weight:800; font-size:0.86rem; line-height:1.25;', text: h.title }),
            U.el('div', { lang: 'hi', style: 'font-size:0.79rem; color:var(--text-secondary); margin-top:2px;', text: h.sub })
          ]),
          U.el('div', { class: 'widget-lookup-actions' }, [
            U.el('button', {
              type: 'button',
              class: 'btn btn-xs btn-primary',
              'aria-label': 'Listen ' + h.title,
              text: '🔊 Listen',
              onClick: () => U.speakEnglish(h.speak)
            }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-xs btn-outline',
              text: '🕸️ Web',
              onClick: () => U.openWordWebModal && U.openWordWebModal(h.wordKey || h.speak)
            }),
            U.el('a', { href: h.href, class: 'btn btn-xs btn-outline', text: 'Open →' })
          ])
        ]));
      });
    }
    lkInp.addEventListener('input', U.debounce(paintLookup, 120));
    paintLookup();
    lookupWidget.appendChild(lkInp);
    lookupWidget.appendChild(lkList);
    wGrid.appendChild(lookupWidget);

    // WIDGET 2: Focus Pomodoro & Study Sound Mini-Widget (linked to GrammarEyeCare)
    const timerWidget = U.el('article', { class: 'card widget-card', id: 'widget-focus-timer' });
    const ecState = global.GrammarEyeCare ? global.GrammarEyeCare.getTimerState() : { timerSeconds: 1500, isPlaying: false };
    const ecInitMmSs = String(Math.floor(ecState.timerSeconds / 60)).padStart(2, '0') + ':' + String(ecState.timerSeconds % 60).padStart(2, '0');
    timerWidget.appendChild(U.el('div', { class: 'widget-head' }, [
      U.el('strong', { text: '⏱️ Focus Timer & Study Sound' }),
      U.el('span', { class: 'badge badge-success', id: 'home-timer-status', text: ecState.timerRunning ? '● Focus running' : 'Ready' })
    ]));
    timerWidget.appendChild(U.el('div', { style: 'display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;' }, [
      U.el('span', { class: 'widget-timer-readout', id: 'home-timer-readout', text: ecInitMmSs }),
      U.el('div', { style: 'display:flex; gap:5px; flex-wrap:wrap;' }, [
        U.el('button', { type: 'button', class: 'btn btn-xs btn-primary', id: 'home-timer-25m', text: '25m Focus', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.startFocusTimer(25) }),
        U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', id: 'home-timer-5m', text: '5m Break', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.startFocusTimer(5) }),
        U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', id: 'home-timer-pause', text: '⏸ / Reset', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.resetFocusTimer() })
      ])
    ]));
    timerWidget.appendChild(U.el('div', { style: 'display:flex; gap:6px; flex-wrap:wrap;' }, [
      U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '🎹 Piano', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.toggleAmbientSound('soft-piano') }),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '⛈️ Rain', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.toggleAmbientSound('rain-thunder') }),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: '🚂 Train', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.toggleAmbientSound('night-train') }),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-danger', text: '■ Stop Audio', onClick: () => global.GrammarEyeCare && global.GrammarEyeCare.stopAmbientSound() })
    ]));
    wGrid.appendChild(timerWidget);

    // WIDGET 3: 1-Question Quick Mini-Quiz Widget (GK + Rapid Challenge)
    const quizWidget = U.el('article', { class: 'card widget-card', id: 'widget-mini-quiz' });
    const gkQs = (global.GrammarData && global.GrammarData.gk && global.GrammarData.gk.questions) || [];
    let mqIdx = Math.floor(Date.now() / 60000) % Math.max(1, gkQs.length);
    let mqStreak = 0;

    function paintMiniQuiz() {
      quizWidget.innerHTML = '';
      quizWidget.appendChild(U.el('div', { class: 'widget-head' }, [
        U.el('strong', { text: '🎯 Quick 1-Q Practice' }),
        U.el('span', { class: 'badge badge-warn', text: 'Streak: ' + mqStreak })
      ]));
      if (!gkQs.length) return;
      const q = gkQs[mqIdx % gkQs.length];
      quizWidget.appendChild(U.el('div', { style: 'font-size:0.86rem; font-weight:700;', text: q.question.en }));
      quizWidget.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.8rem; color:var(--text-secondary);', text: q.question.hi }));
      const optWrap = U.el('div', { style: 'display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:6px;' });
      const fb = U.el('div', { style: 'font-size:0.8rem; font-weight:700;' });
      let answered = false;

      (q.options || []).forEach((opt, oIdx) => {
        const b = U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', style: 'justify-content:flex-start; text-align:left; white-space:normal;', text: opt });
        b.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const ok = oIdx === q.answer;
          if (ok) {
            mqStreak += 1;
            b.className = 'btn btn-xs btn-primary';
            fb.style.color = 'var(--success-text)';
            fb.textContent = '✓ Correct! ' + (q.explanation ? q.explanation.hi : '');
          } else {
            mqStreak = 0;
            b.className = 'btn btn-xs btn-danger';
            fb.style.color = 'var(--danger-text)';
            fb.textContent = '✗ Correct: ' + q.options[q.answer];
          }
          if (global.GrammarProgress && global.GrammarProgress.recordDailyActivity) {
            global.GrammarProgress.recordDailyActivity('gk', 1);
          }
        });
        optWrap.appendChild(b);
      });
      quizWidget.appendChild(optWrap);
      quizWidget.appendChild(fb);
      quizWidget.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
        U.el('a', { href: '#/gk', class: 'btn btn-xs btn-outline', text: 'Full GK Hub →' }),
        U.el('button', { type: 'button', id: 'home-mini-quiz-next', class: 'btn btn-xs btn-amber', text: 'Next Question →', onClick: () => { mqIdx = (mqIdx + 17) % gkQs.length; paintMiniQuiz(); } })
      ]));
    }
    paintMiniQuiz();
    wGrid.appendChild(quizWidget);

    // WIDGET 4: Quick 12-Tense & Passive Sentence Widget
    const tenseWidget = U.el('article', { class: 'card widget-card', id: 'widget-mini-tense' });
    tenseWidget.appendChild(U.el('div', { class: 'widget-head' }, [
      U.el('strong', { text: '🔁 Mini Tense & Hindi Converter' }),
      U.el('a', { href: '#/studio?tab=transformer', class: 'btn btn-xs btn-outline', text: 'All 12 →' })
    ]));
    const wtControls = U.el('div', { style: 'display:grid; grid-template-columns:1fr 1fr; gap:6px;' });
    const wtVerbSel = U.el('select', { id: 'home-wt-verb', class: 'select-field', 'aria-label': 'Choose verb' });
    const wtFormSel = U.el('select', { id: 'home-wt-form', class: 'select-field', 'aria-label': 'Choose tense form' });
    const wtVerbs = [
      { v1: 'write', v2: 'wrote', v3: 'written', ving: 'writing', v5: 'writes', obj: 'a letter', objHi: 'एक पत्र', baseHi: 'लिख' },
      { v1: 'read', v2: 'read', v3: 'read', ving: 'reading', v5: 'reads', obj: 'a book', objHi: 'एक किताब', baseHi: 'पढ़' },
      { v1: 'speak', v2: 'spoke', v3: 'spoken', ving: 'speaking', v5: 'speaks', obj: 'English', objHi: 'अंग्रेज़ी', baseHi: 'बोल' },
      { v1: 'cook', v2: 'cooked', v3: 'cooked', ving: 'cooking', v5: 'cooks', obj: 'food', objHi: 'खाना', baseHi: 'पका' }
    ];
    wtVerbs.forEach((vb, i) => wtVerbSel.appendChild(U.el('option', { value: String(i), text: vb.v1 + ' (' + vb.obj + ')' })));
    [
      ['pres_sim', 'Present Simple'],
      ['pres_cont', 'Present Continuous'],
      ['pres_perf', 'Present Perfect'],
      ['past_sim', 'Past Simple'],
      ['fut_sim', 'Future Simple'],
      ['passive', 'Passive Voice']
    ].forEach(([id, lbl]) => wtFormSel.appendChild(U.el('option', { value: id, text: lbl })));
    wtControls.appendChild(wtVerbSel);
    wtControls.appendChild(wtFormSel);
    tenseWidget.appendChild(wtControls);

    const wtResult = U.el('div', { id: 'home-wt-result', style: 'padding:9px 11px; border-radius:var(--radius-sm); background:var(--bg-surface-2); border:1px solid var(--border-subtle);' });
    function paintMiniTense() {
      const vb = wtVerbs[parseInt(wtVerbSel.value, 10) || 0];
      const fm = wtFormSel.value;
      let en = '';
      let hi = '';
      if (fm === 'pres_sim') { en = 'She ' + vb.v5 + ' ' + vb.obj + ' daily.'; hi = 'वह रोज़ ' + vb.objHi + ' ' + vb.baseHi + 'ती है।'; }
      else if (fm === 'pres_cont') { en = 'She is ' + vb.ving + ' ' + vb.obj + ' now.'; hi = 'वह अभी ' + vb.objHi + ' ' + vb.baseHi + ' रही है।'; }
      else if (fm === 'pres_perf') { en = 'She has ' + vb.v3 + ' ' + vb.obj + '.'; hi = 'उसने ' + vb.objHi + ' ' + vb.baseHi + ' लिया है।'; }
      else if (fm === 'past_sim') { en = 'She ' + vb.v2 + ' ' + vb.obj + ' yesterday.'; hi = 'उसने कल ' + vb.objHi + ' ' + vb.baseHi + 'ा।'; }
      else if (fm === 'fut_sim') { en = 'She will ' + vb.v1 + ' ' + vb.obj + ' tomorrow.'; hi = 'वह कल ' + vb.objHi + ' ' + vb.baseHi + 'ेगी।'; }
      else { en = 'The ' + vb.obj.replace(/^a\s+/i, '') + ' is ' + vb.v3 + ' by her.'; hi = 'उसके द्वारा ' + vb.objHi + ' ' + vb.baseHi + 'ा जाता है।'; }
      wtResult.innerHTML = '';
      wtResult.appendChild(U.el('div', { style: 'font-weight:800; color:var(--primary); font-size:0.92rem;', text: en }));
      wtResult.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.84rem; margin-top:2px;', text: hi }));
      const aud = U.createBilingualAudioCell(en, hi);
      aud.style.marginTop = '6px';
      wtResult.appendChild(aud);
    }
    wtVerbSel.addEventListener('change', paintMiniTense);
    wtFormSel.addEventListener('change', paintMiniTense);
    paintMiniTense();
    tenseWidget.appendChild(wtResult);
    wGrid.appendChild(tenseWidget);

    widgetsSection.appendChild(wGrid);
    leftCol.appendChild(widgetsSection);

    // 2B. Recommended Chapters (with colorful circular chapter number badges)
    const recSection = U.el('div');
    const recHead = U.el('div', { class: 'studio-section-head' });
    recHead.appendChild(U.el('h2', { text: 'Recommended Chapters / अनुशंसित अध्याय' }));
    recHead.appendChild(U.el('a', { href: '#/curriculum', class: 'studio-view-all', text: 'Browse All →' }));
    recSection.appendChild(recHead);

    const recGrid = U.el('div', { class: 'rec-chapters-grid' });
    const badgePalette = ['pill-purple', 'pill-amber', 'pill-red', 'pill-blue'];
    const balancedRecs = recs.slice(0, 3);
    const seenRecIds = new Set(balancedRecs.map((x) => x.chapterId));
    const fallbackIds = [
      ['ch-08-nouns', 'Essential foundation: master English & Hindi naming words.'],
      ['ch-26-present-simple', 'High-frequency core tense for daily habits and facts.'],
      ['ch-10-articles', 'Clarifies A, An, The — crucial for Hindi-medium learners.'],
      ['ch-56-hindi-errors', 'Fixes common English mistakes made by Hindi speakers.']
    ];
    for (let fi = 0; fi < fallbackIds.length && balancedRecs.length < 3; fi += 1) {
      const [fid, freason] = fallbackIds[fi];
      if (!seenRecIds.has(fid)) {
        const fMeta = global.GrammarCurriculum.getChapterMeta(fid);
        if (fMeta) {
          seenRecIds.add(fid);
          balancedRecs.push({
            chapterId: fMeta.id,
            title: fMeta.title,
            reason: { en: freason, hi: '' }
          });
        }
      }
    }

    balancedRecs.slice(0, 3).forEach((r, idx) => {
      const cm = global.GrammarCurriculum.getChapterMeta(r.chapterId);
      const chIdx = cm ? (cm.number - 1) : idx;
      const decor = U.getCardDecor ? U.getCardDecor(chIdx) : { palIdx: idx, patIdx: idx, curveIdx: idx, c1: '#2563EB', c2: '#06B6D4', accent: '#0284C7', patternCss: '' };
      const numText = cm ? String(cm.number) : String(idx + 1);
      const card = U.el('article', {
        class: 'rec-ch-card is-colorful-ch',
        'data-palette': String(decor.palIdx),
        'data-pattern': String(decor.patIdx),
        style: '--ch-c1:' + decor.c1 + '; --ch-c2:' + decor.c2 + '; --ch-accent:' + decor.accent + ';'
      });
      card.appendChild(U.el('div', {
        class: 'rec-ch-ribbon is-curve-' + decor.curveIdx,
        style: 'background-image:' + decor.patternCss + ', linear-gradient(135deg, ' + decor.c1 + ' 0%, ' + decor.c2 + ' 100%);'
      }));

      const top = U.el('div', { class: 'rec-ch-top' });
      top.appendChild(U.el('span', {
        class: 'rec-ch-badge',
        style: 'background:linear-gradient(135deg, ' + decor.c1 + ' 0%, ' + decor.c2 + ' 100%); color:#ffffff;',
        text: numText
      }));
      const titles = U.el('div');
      titles.appendChild(U.el('div', { class: 'rec-ch-title', text: r.title.en }));
      titles.appendChild(U.el('div', { class: 'rec-ch-hi', lang: 'hi', text: r.title.hi }));
      top.appendChild(titles);
      card.appendChild(top);

      card.appendChild(U.el('div', { class: 'rec-ch-reason', text: r.reason.en }));
      card.appendChild(U.el('a', {
        href: '#/chapter/' + r.chapterId,
        class: 'btn btn-sm btn-primary btn-pill',
        style: 'align-self:flex-start; background:linear-gradient(135deg, ' + decor.c1 + ' 0%, ' + decor.c2 + ' 100%); border-color:transparent;',
        text: 'Start Chapter →'
      }));
      recGrid.appendChild(card);
    });
    recSection.appendChild(recGrid);
    leftCol.appendChild(recSection);

    // Recent Chapters Strip if available
    if (p.recentChapters.length) {
      const recentCard = U.el('section', { class: 'card' });
      recentCard.appendChild(U.el('h3', { class: 'studio-card-title', style: 'margin-bottom:10px;', text: 'Recent Chapters / हाल के अध्याय' }));
      const recWrap = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' });
      p.recentChapters.forEach((cid) => {
        const cm = global.GrammarCurriculum.getChapterMeta(cid);
        if (cm) {
          recWrap.appendChild(U.el('a', {
            href: '#/chapter/' + cm.id,
            class: 'recent-ch-chip',
            text: 'Ch ' + cm.number + ': ' + cm.title.en
          }));
        }
      });
      recentCard.appendChild(recWrap);
      leftCol.appendChild(recentCard);
    }

    // 2B-3. Daily Goal Tracker & 7-Day Activity Mini SVG Bar Chart
    if (global.GrammarProgress && global.GrammarProgress.getTodayActivity && global.GrammarProgress.getWeekActivity) {
      const todayAct = global.GrammarProgress.getTodayActivity();
      const weekAct = global.GrammarProgress.getWeekActivity();
      const goalCard = U.el('section', { class: 'card daily-goal-card', id: 'daily-goal-card' });
      const gHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' });
      gHead.appendChild(U.bilingualHeading('h2', {
        en: 'Daily Goal Tracker & 7-Day Activity',
        hi: 'दैनिक लक्ष्य व 7-दिन की गतिविधि'
      }));
      const totalToday = todayAct.grammar + todayAct.tenses + todayAct.gk + todayAct.games + todayAct.vocab;
      const gMeta = U.el('div', { style: 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;' }, [
        U.el('span', { class: 'badge badge-primary', text: totalToday + ' actions today' }),
        U.el('button', {
          type: 'button',
          id: 'home-quick-backup-btn',
          class: 'btn btn-xs btn-outline',
          title: 'Save a quick offline .json backup (recommended for Android / Mobile)',
          text: '⬇ Save Backup',
          onClick: () => {
            try {
              const json = global.GrammarStorage.exportJson();
              const stamp = new Date().toISOString().slice(0, 10);
              U.downloadFile('grammarsimulator-backup-' + stamp + '.json', json, 'application/json');
              U.toast('Backup downloaded! / बैकअप फ़ाइल सहेजी गई!');
            } catch (e) {
              U.toast('Could not download backup / बैकअप त्रुटि');
            }
          }
        })
      ]);
      gHead.appendChild(gMeta);
      goalCard.appendChild(gHead);

      const layout = U.el('div', { class: 'daily-goal-layout' });
      const barsCol = U.el('div', { class: 'daily-goal-bars' });
      [
        { label: 'Grammar & Questions / व्याकरण', val: todayAct.grammar + todayAct.vocab, target: 10 },
        { label: 'All 12 Tenses / काल अभ्यास', val: todayAct.tenses, target: 10 },
        { label: 'GK & Games / सामान्य ज्ञान व खेल', val: todayAct.gk + todayAct.games, target: 10 }
      ].forEach((g) => {
        const pct = Math.min(100, Math.round((g.val / g.target) * 100));
        const row = U.el('div', { class: 'goal-row' }, [
          U.el('div', { class: 'goal-row-head' }, [
            U.el('span', { text: g.label }),
            U.el('span', { style: 'color:' + (g.val >= g.target ? 'var(--success-text)' : 'var(--primary)') + ';', text: g.val + ' / ' + g.target })
          ]),
          U.el('div', { class: 'goal-track' }, [
            U.el('div', { class: 'goal-fill' + (g.val >= g.target ? ' is-done' : ''), style: 'width:' + pct + '%' })
          ])
        ]);
        barsCol.appendChild(row);
      });
      layout.appendChild(barsCol);

      const maxWeek = Math.max(5, ...weekAct.map((d) => d.total));
      const chartBox = U.el('div', { class: 'activity-chart-wrap' });
      chartBox.appendChild(U.el('div', { style: 'font-size:0.75rem; font-weight:700; color:var(--text-secondary); margin-bottom:6px;', text: 'Last 7 Days Practice / पिछले 7 दिन' }));
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'activity-bars-svg');
      svg.setAttribute('viewBox', '0 0 210 94');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', '7-day study activity bar chart');
      weekAct.forEach((d, idx) => {
        const x = idx * 30 + 6;
        const barH = d.total > 0 ? Math.max(8, Math.round((d.total / maxWeek) * 56)) : 4;
        const y = 68 - barH;
        const rect = document.createElementNS(svgNS, 'rect');
        rect.setAttribute('x', String(x));
        rect.setAttribute('y', String(y));
        rect.setAttribute('width', '18');
        rect.setAttribute('height', String(barH));
        rect.setAttribute('rx', '4');
        rect.setAttribute('fill', idx === 6 ? 'var(--amber-cta)' : (d.total > 0 ? 'var(--primary-container)' : 'var(--border-strong)'));
        svg.appendChild(rect);

        if (d.total > 0) {
          const valT = document.createElementNS(svgNS, 'text');
          valT.setAttribute('x', String(x + 9));
          valT.setAttribute('y', String(Math.max(10, y - 3)));
          valT.setAttribute('text-anchor', 'middle');
          valT.setAttribute('font-size', '9');
          valT.setAttribute('font-weight', '700');
          valT.setAttribute('fill', 'var(--text-primary)');
          valT.textContent = String(d.total);
          svg.appendChild(valT);
        }

        const lbl = document.createElementNS(svgNS, 'text');
        lbl.setAttribute('x', String(x + 9));
        lbl.setAttribute('y', '84');
        lbl.setAttribute('text-anchor', 'middle');
        lbl.setAttribute('font-size', '9');
        lbl.setAttribute('font-weight', idx === 6 ? '800' : '600');
        lbl.setAttribute('fill', 'var(--text-secondary)');
        lbl.textContent = d.label;
        svg.appendChild(lbl);
      });
      chartBox.appendChild(svg);
      layout.appendChild(chartBox);
      goalCard.appendChild(layout);
      leftCol.appendChild(goalCard);
    }

    // 2B-4. Achievements & Study Milestone Trophies Strip
    // Topic-Wise Accuracy Heatmap & Practice Weakest Topic
    if (global.GrammarProgress && global.GrammarProgress.getTopicAccuracyStats) {
      const topicStats = global.GrammarProgress.getTopicAccuracyStats();
      const heatCard = U.el('section', { class: 'card', id: 'progress-topic-heatmap', style: 'margin-top:16px;' });
      const tested = topicStats.filter((x) => x.pct !== null).sort((a, b) => a.pct - b.pct);
      const weakest = tested[0] || topicStats[1];
      const hTop = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
      hTop.appendChild(U.bilingualHeading('h2', {
        en: 'Topic-Wise Accuracy Heatmap (Grammar Skill Radar)',
        hi: 'विषय-वार सटीकता हीटमैप (मज़बूत बनाम कमज़ोर विषय)'
      }));
      hTop.appendChild(U.el('a', {
        href: '#/practice?chapter=' + weakest.chapterId,
        id: 'practice-weakest-btn',
        class: 'btn btn-sm btn-amber',
        text: '⚡ Practice Weakest: ' + weakest.labelEn + ' →'
      }));
      heatCard.appendChild(hTop);

      const hGrid = U.el('div', { class: 'grid-2', style: 'gap:10px;' });
      topicStats.forEach((tp) => {
        const bgTone = tp.pct === null ? 'var(--bg-surface-2)' : (tp.pct >= 80 ? 'var(--success-bg)' : (tp.pct >= 55 ? 'var(--warn-bg)' : 'var(--error-bg)'));
        const borderTone = tp.pct === null ? 'var(--border-subtle)' : (tp.pct >= 80 ? 'var(--success-border)' : (tp.pct >= 55 ? 'var(--warn-border)' : 'var(--error-border)'));
        const tile = U.el('div', {
          class: 'subtopic-card',
          style: 'margin:0; background:' + bgTone + '; border-left:4px solid ' + borderTone + ';'
        }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('strong', { style: 'font-size:0.88rem;', text: tp.labelEn }),
            U.el('span', { class: 'badge ' + (tp.pct !== null && tp.pct >= 80 ? 'badge-success' : 'badge-primary'), text: tp.pct === null ? 'Not tested' : (tp.pct + '% (' + tp.correct + '/' + tp.attempts + ')') })
          ]),
          U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: tp.labelHi }),
          U.el('div', { style: 'margin-top:6px;' }, [
            U.el('a', { href: '#/practice?chapter=' + tp.chapterId, style: 'font-size:0.76rem; font-weight:700;', text: 'Practice Topic →' })
          ])
        ]);
        hGrid.appendChild(tile);
      });
      heatCard.appendChild(hGrid);
      container.appendChild(heatCard);
    }

    if (global.GrammarProgress && global.GrammarProgress.getAchievements) {
      const badges = global.GrammarProgress.getAchievements();
      const unlockedN = badges.filter((b) => b.unlocked).length;
      const achCard = U.el('section', { class: 'card', id: 'home-trophies-strip' });
      const aHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
      aHead.appendChild(U.bilingualHeading('h3', {
        en: 'Study Trophies (' + unlockedN + ' / ' + badges.length + ' Unlocked)',
        hi: 'उपलब्धि बैज व ट्रॉफ़ियाँ'
      }));
      aHead.appendChild(U.el('a', { href: '#/progress', class: 'studio-view-all', text: 'View All →' }));
      achCard.appendChild(aHead);
      const tGrid = U.el('div', { class: 'trophy-grid' });
      badges.slice(0, 4).forEach((b) => {
        tGrid.appendChild(U.el('div', { class: 'trophy-card' + (b.unlocked ? ' is-unlocked' : '') }, [
          U.el('div', { style: 'font-size:1.25rem;', text: b.icon }),
          U.el('strong', { style: 'font-size:0.8rem;', text: b.titleEn }),
          U.el('span', { style: 'font-size:0.72rem; color:var(--text-secondary);', text: b.unlocked ? '✓ Unlocked' : b.desc })
        ]));
      });
      achCard.appendChild(tGrid);
      leftCol.appendChild(achCard);
    }

    // 2B-2. 30-Day Guided Study Challenge Tracker (#home-challenge-card)
    if (global.GrammarProgress && global.GrammarProgress.getChallengePlan) {
      const plan = global.GrammarProgress.getChallengePlan();
      const chCard = U.el('section', { class: 'card', id: 'home-challenge-card' });

      function paintChallenge() {
        chCard.innerHTML = '';
        const chProg = global.GrammarProgress.getChallengeProgress();
        const curItem = plan[chProg.currentDay - 1] || plan[0];
        const isDoneToday = chProg.completedDays.includes(curItem.day);

        const cHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;' });
        cHead.appendChild(U.bilingualHeading('h3', {
          en: '30-Day Guided Study Challenge (Day ' + curItem.day + ' / 30 · ' + chProg.pct + '%)',
          hi: '30-दिवसीय दैनिक अध्ययन योजना (रोज़ 15 मिनट अभ्यास)'
        }));
        cHead.appendChild(U.el('span', { class: 'badge badge-primary', text: chProg.completedDays.length + ' / 30 Days Done' }));
        chCard.appendChild(cHead);

        const taskBox = U.el('div', { class: 'subtopic-card', style: 'margin:0 0 10px;' }, [
          U.el('div', { style: 'font-weight:700; font-size:0.9rem;', text: 'Today (Day ' + curItem.day + '): Ch ' + curItem.chapterNum + ' — ' + curItem.titleEn }),
          U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary); margin:3px 0 8px;', text: curItem.titleHi + ' · शब्द: ' + curItem.vocabTopic + ' · काल: ' + curItem.tenseFocus }),
          U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' }, [
            U.el('a', { href: '#/chapter/' + curItem.chapterId, class: 'btn btn-xs btn-primary', text: '1. Open Lesson →' }),
            U.el('a', { href: '#/vocab?tab=words&cat=' + encodeURIComponent(curItem.vocabTopic), class: 'btn btn-xs btn-outline', text: '2. Vocab (' + curItem.vocabTopic + ')' }),
            U.el('a', { href: '#/tenses', class: 'btn btn-xs btn-outline', text: '3. ' + curItem.tenseFocus }),
            U.el('button', {
              type: 'button',
              id: 'challenge-complete-btn',
              class: 'btn btn-xs ' + (isDoneToday ? 'btn-outline' : 'btn-amber'),
              text: isDoneToday ? '✓ Day ' + curItem.day + ' Completed' : '✓ Mark Day ' + curItem.day + ' Complete',
              onClick: () => {
                global.GrammarProgress.toggleChallengeDay(curItem.day);
                paintChallenge();
                U.toast('Day ' + curItem.day + ' updated! / दैनिक चुनौती अद्यतन!', 'success');
              }
            })
          ])
        ]);
        chCard.appendChild(taskBox);

        const dotStrip = U.el('div', { id: 'challenge-days-strip', style: 'display:flex; flex-wrap:wrap; gap:4px;' });
        plan.forEach((dItem) => {
          const done = chProg.completedDays.includes(dItem.day);
          const isCur = dItem.day === curItem.day;
          dotStrip.appendChild(U.el('button', {
            type: 'button',
            class: 'az-pill' + (done ? ' is-active' : ''),
            style: 'min-width:28px; padding:2px 5px; font-size:0.72rem;' + (isCur && !done ? 'border:1.5px solid var(--amber-cta); font-weight:800;' : ''),
            title: 'Day ' + dItem.day + ': ' + dItem.titleEn,
            text: String(dItem.day),
            onClick: () => {
              global.GrammarProgress.toggleChallengeDay(dItem.day);
              paintChallenge();
            }
          }));
        });
        chCard.appendChild(dotStrip);
      }
      paintChallenge();
      leftCol.appendChild(chCard);
    }

    mainRow.appendChild(leftCol);

    // 2C. Right Column: Learning Path Stage-by-Stage Timeline
    const pathCard = U.el('aside', { class: 'card studio-path-card' });
    pathCard.appendChild(U.el('h2', { class: 'studio-card-title', style: 'margin-bottom:14px;', text: 'Learning Path / अध्ययन मार्ग' }));
    const pathList = U.el('div', { class: 'learning-path-list' });
    const stageBadges = [
      { bg: '#006D30', color: '#FFFFFF', tag: 'S0' },
      { bg: '#1D4ED8', color: '#FFFFFF', tag: 'S1' },
      { bg: '#9333EA', color: '#FFFFFF', tag: 'S2' },
      { bg: '#4F46E5', color: '#FFFFFF', tag: 'S3' },
      { bg: '#FBBF24', color: '#0B1C30', tag: 'S4' },
      { bg: '#B6191A', color: '#FFFFFF', tag: 'S5' }
    ];

    meta.stages.forEach((st, idx) => {
      const stChs = meta.chapters.filter((c) => c.stage === st.id);
      const done = stChs.filter((c) => p.completedChapters.includes(c.id)).length;
      const pct = stChs.length ? Math.round((done / stChs.length) * 100) : 0;
      const b = stageBadges[idx % stageBadges.length];

      const step = U.el('div', { class: 'path-step' });
      step.appendChild(U.el('span', {
        class: 'path-node-circle',
        style: 'background:' + b.bg + '; color:' + b.color + ';',
        text: b.tag
      }));

      const body = U.el('div', { class: 'path-step-body' });
      const head = U.el('div', { class: 'path-step-head' });
      head.appendChild(U.el('a', {
        href: '#/curriculum?stage=' + st.id,
        style: 'text-decoration:none; color:var(--text-primary);',
        text: 'Stage ' + st.id + ': ' + st.title.en
      }));
      head.appendChild(U.el('span', { style: 'font-size:0.76rem; color:var(--primary);', text: done + '/' + stChs.length }));
      body.appendChild(head);
      body.appendChild(U.el('div', { class: 'path-step-sub', lang: 'hi', text: st.title.hi }));

      const track = U.el('div', { class: 'progress-track' });
      track.appendChild(U.el('div', { class: 'progress-fill', style: 'width:' + pct + '%' }));
      body.appendChild(track);
      step.appendChild(body);
      pathList.appendChild(step);
    });
    pathCard.appendChild(pathList);
    mainRow.appendChild(pathCard);

    container.appendChild(mainRow);
  }

  /* 2. Curriculum Explorer (Upgraded 75-Chapter Interactive Roadmap) */
  function renderCurriculum(container, params) {
    const U = global.GrammarUtils;
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    container.innerHTML = '';

    const VOCAB_LINK_CHS = new Set([5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 34, 51, 52, 54, 55]);
    const TENSE_LINK_CHS = new Set([15, 16, 24, 25, 26, 27, 28, 29, 30, 31, 35, 36, 37, 38]);
    const MASTER_LINK_CHS = new Set([1, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 25, 26, 31, 35, 36, 37, 39, 41, 50, 55, 56]);

    let stageFilter = params.stage || 'all';
    let bandFilter = params.band || 'all';
    let statusFilter = 'all';
    let diffFilter = 'all';
    let sortMode = 'seq';
    let query = '';
    const collapsedStages = new Set();

    const head = U.el('div', { class: 'card', style: 'margin-bottom:16px;' });
    const headTop = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;' });
    headTop.appendChild(U.bilingualHeading('h1', { en: 'Full Curriculum Roadmap (75 Chapters)', hi: 'संपूर्ण पाठ्यक्रम मानचित्र (75 अध्याय)' }));
    const headBtnGroup = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' });
    const printSylBtn = U.el('button', {
      type: 'button',
      id: 'cur-print-syllabus-btn',
      class: 'btn btn-sm btn-outline no-print',
      text: '🖨 Print 75-Chapter Syllabus / पाठ्यक्रम प्रिंट'
    });
    const toggleAllBtn = U.el('button', {
      type: 'button',
      id: 'cur-toggle-stages-btn',
      class: 'btn btn-sm btn-outline no-print',
      text: 'Collapse All Stages ▴'
    });
    const teacherPaperBtn = U.el('button', {
      type: 'button',
      id: 'cur-teacher-paper-btn',
      class: 'btn btn-sm btn-amber no-print',
      text: '🖨 Teacher Paper Builder',
      onClick: () => U.openQuestionPaperBuilder && U.openQuestionPaperBuilder()
    });
    headBtnGroup.appendChild(printSylBtn);
    headBtnGroup.appendChild(teacherPaperBtn);
    headBtnGroup.appendChild(toggleAllBtn);
    headTop.appendChild(headBtnGroup);
    head.appendChild(headTop);

    head.appendChild(U.bilingualPair({
      en: 'Follow the sequential path from Stage 0 (Absolute Beginner) to Stage 5 (Linguistics & Research), track prerequisites visually, jump to Tenses/Vocab practice, or print your complete bilingual syllabus.',
      hi: 'चरण 0 (शून्य स्तर) से चरण 5 (शोध स्तर) तक क्रमवार सीखें—पूर्व-आवश्यक अध्याय लिंक देखें, स्कोर व बुकमार्क सहेजें, और संपूर्ण पाठ्यक्रम प्रिंट करें।'
    }, { noExpand: true }));

    const masteryMount = U.el('div', { id: 'cur-mastery-mount' });
    head.appendChild(masteryMount);
    const stagePillsMount = U.el('div', { id: 'cur-stage-pills', class: 'az-pill-bar', style: 'margin-top:12px;' });
    head.appendChild(stagePillsMount);
    container.appendChild(head);

    const filterBar = U.el('div', { class: 'filter-bar' });
    const stageSel = U.el('select', { class: 'select-field', id: 'cur-stage-filter' });
    stageSel.appendChild(U.el('option', { value: 'all', text: 'All Stages (0–5)' }));
    meta.stages.forEach((s) => stageSel.appendChild(U.el('option', { value: String(s.id), text: 'Stage ' + s.id + ': ' + s.title.en })));
    stageSel.value = stageFilter;

    const bandSel = U.el('select', { class: 'select-field', id: 'cur-band-filter' });
    bandSel.appendChild(U.el('option', { value: 'all', text: 'All Learning Bands (0–8)' }));
    meta.bands.forEach((b) => bandSel.appendChild(U.el('option', { value: String(b.id), text: b.label + ' (' + b.stageLabel + ')' })));
    bandSel.value = bandFilter;

    const statusSel = U.el('select', { class: 'select-field', id: 'cur-status-filter' });
    [['all', 'All Statuses'], ['completed', 'Completed'], ['current', 'Current'], ['upcoming', 'Upcoming / Ready'], ['locked-prereq', 'Prerequisites Suggested']].forEach(([v, t]) => {
      statusSel.appendChild(U.el('option', { value: v, text: t }));
    });

    const diffSel = U.el('select', { class: 'select-field', id: 'cur-diff-filter' });
    [['all', 'All Levels'], ['Beginner', 'Beginner'], ['Elementary', 'Elementary'], ['Pre-intermediate', 'Pre-intermediate'], ['Intermediate', 'Intermediate'], ['Upper-intermediate', 'Upper-intermediate'], ['Advanced', 'Advanced'], ['Expert', 'Expert'], ['Research', 'Research']].forEach(([v, t]) => {
      diffSel.appendChild(U.el('option', { value: v, text: t }));
    });

    const sortSel = U.el('select', { class: 'select-field', id: 'cur-sort-select' });
    [['seq', 'Sequential (Ch 1 → 75)'], ['short', 'Shortest First (~min)'], ['pending', 'Uncompleted First']].forEach(([v, t]) => {
      sortSel.appendChild(U.el('option', { value: v, text: t }));
    });

    const searchInp = U.el('input', { type: 'search', id: 'cur-search-input', class: 'input-field', placeholder: 'Filter chapters / अध्याय खोजें...' });
    const resetBtn = U.el('button', { type: 'button', id: 'cur-reset-filters-btn', class: 'btn btn-sm btn-outline', style: 'align-self:flex-end;', text: '↺ Reset' });

    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-stage-filter', text: 'Stage / चरण' }), stageSel]));
    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-band-filter', text: 'Band / स्तर' }), bandSel]));
    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-status-filter', text: 'Status / स्थिति' }), statusSel]));
    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-diff-filter', text: 'Difficulty / कठिनाई' }), diffSel]));
    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-sort-select', text: 'Sort / क्रम' }), sortSel]));
    filterBar.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'cur-search-input', text: 'Keyword / खोज' }), searchInp]));
    filterBar.appendChild(resetBtn);
    container.appendChild(filterBar);

    const listMount = U.el('div', { id: 'cur-stages-list' });
    container.appendChild(listMount);

    function getFilteredChapters() {
      const qNorm = query.trim().toLowerCase();
      const prog = global.GrammarProgress.getProgress();
      const list = meta.chapters.filter((ch) => {
        if (stageFilter !== 'all' && String(ch.stage) !== stageFilter) return false;
        if (bandFilter !== 'all' && String(ch.band) !== bandFilter) return false;
        if (diffFilter !== 'all' && ch.difficulty !== diffFilter) return false;
        const st = global.GrammarCurriculum.getChapterStatus(ch);
        if (statusFilter !== 'all' && st !== statusFilter) return false;
        if (qNorm) {
          const hay = ('ch ' + ch.number + ' ' + ch.title.en + ' ' + ch.title.hi + ' ' + (ch.summaryLine ? ch.summaryLine.en : '') + ' ' + (ch.keywords || []).join(' ')).toLowerCase();
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });
      if (sortMode === 'short') {
        return list.slice().sort((a, b) => (a.estimatedMinutes || 0) - (b.estimatedMinutes || 0) || a.number - b.number);
      }
      if (sortMode === 'pending') {
        return list.slice().sort((a, b) => {
          const ad = prog.completedChapters.includes(a.id) ? 1 : 0;
          const bd = prog.completedChapters.includes(b.id) ? 1 : 0;
          return ad - bd || a.number - b.number;
        });
      }
      return list;
    }

    function paintMasteryAndPills() {
      const prog = global.GrammarProgress.getProgress();
      const doneSet = new Set(prog.completedChapters || []);
      const doneCount = meta.chapters.filter((c) => doneSet.has(c.id)).length;
      const pct = Math.round((doneCount / meta.chapters.length) * 100);
      const remMins = meta.chapters.reduce((acc, c) => acc + (doneSet.has(c.id) ? 0 : (c.estimatedMinutes || 20)), 0);
      const nextCh = meta.chapters.find((c) => !doneSet.has(c.id)) || meta.chapters[0];
      const avgQuizCount = Object.keys(prog.quizAttempts || {}).length;

      masteryMount.innerHTML = '';
      const strip = U.el('div', { class: 'cur-mastery-strip' }, [
        U.el('div', { class: 'cur-stat-tile' }, [
          U.el('span', { class: 'cur-stat-val', text: doneCount + ' / ' + meta.chapters.length + ' (' + pct + '%)' }),
          U.el('span', { class: 'cur-stat-lbl', text: 'Chapters Mastered / पूर्ण अध्याय' })
        ]),
        U.el('div', { class: 'cur-stat-tile' }, [
          U.el('span', { class: 'cur-stat-val', text: Math.floor(remMins / 60) + 'h ' + (remMins % 60) + 'm' }),
          U.el('span', { class: 'cur-stat-lbl', text: 'Est. Remaining Time / शेष समय' })
        ]),
        U.el('div', { class: 'cur-stat-tile' }, [
          U.el('span', { class: 'cur-stat-val', text: String(avgQuizCount) }),
          U.el('span', { class: 'cur-stat-lbl', text: 'Chapter Quizzes Taken / क्विज़ पूर्ण' })
        ]),
        U.el('div', { class: 'cur-stat-tile' }, [
          U.el('a', { href: '#/chapter/' + nextCh.id, class: 'btn btn-sm btn-primary', style: 'width:100%; justify-content:center;', text: 'Next: Ch ' + nextCh.number + ' →' }),
          U.el('span', { class: 'cur-stat-lbl', style: 'margin-top:4px;', text: nextCh.title.en })
        ])
      ]);
      masteryMount.appendChild(strip);

      stagePillsMount.innerHTML = '';
      const allPill = U.el('button', {
        type: 'button',
        class: 'az-pill' + (stageFilter === 'all' ? ' is-active' : ''),
        text: 'All Stages (75)'
      });
      allPill.addEventListener('click', () => {
        stageFilter = 'all';
        stageSel.value = 'all';
        drawList();
      });
      stagePillsMount.appendChild(allPill);

      meta.stages.forEach((st) => {
        const stChs = meta.chapters.filter((c) => c.stage === st.id);
        const stDone = stChs.filter((c) => doneSet.has(c.id)).length;
        const b = U.el('button', {
          type: 'button',
          class: 'az-pill' + (stageFilter === String(st.id) ? ' is-active' : ''),
          'data-cur-stage-pill': String(st.id),
          text: 'S' + st.id + ' (' + stDone + '/' + stChs.length + ')'
        });
        b.addEventListener('click', () => {
          stageFilter = String(st.id);
          stageSel.value = String(st.id);
          collapsedStages.delete(String(st.id));
          drawList();
        });
        stagePillsMount.appendChild(b);
      });
    }

    function drawList() {
      paintMasteryAndPills();
      listMount.innerHTML = '';
      const filtered = getFilteredChapters();
      const prog = global.GrammarProgress.getProgress();
      const doneSet = new Set(prog.completedChapters || []);

      if (!filtered.length) {
        listMount.appendChild(U.semanticPanel('warning', 'No Matching Chapters', 'कोई अध्याय नहीं मिला', 'info',
          U.bilingualPair({ en: 'Try clearing one of your filters or resetting filters.', hi: 'कृपया फ़िल्टर बदलकर या रीसेट करके पुनः देखें।' })));
        return;
      }

      const grouped = {};
      filtered.forEach((ch) => {
        if (!grouped[ch.stage]) grouped[ch.stage] = [];
        grouped[ch.stage].push(ch);
      });

      Object.keys(grouped).forEach((stId) => {
        const stMeta = meta.stages.find((s) => String(s.id) === stId);
        const allStageChs = meta.chapters.filter((c) => String(c.stage) === stId);
        const stDone = allStageChs.filter((c) => doneSet.has(c.id)).length;
        const stPct = allStageChs.length ? Math.round((stDone / allStageChs.length) * 100) : 0;
        const isCollapsed = collapsedStages.has(stId);

        const sec = U.el('section', { class: 'card cur-stage-sec', 'data-stage-sec': stId, style: 'margin-bottom:16px;' });
        const secHead = U.el('div', { class: 'cur-stage-head-bar' });
        const secTitleWrap = U.el('div', { style: 'flex:1 1 320px; min-width:0;' }, [
          U.bilingualHeading('h2', {
            en: 'Stage ' + stMeta.id + ': ' + stMeta.title.en,
            hi: stMeta.title.hi
          }),
          U.bilingualPair(stMeta.description, { noExpand: true })
        ]);
        const secRight = U.el('div', { style: 'display:flex; flex-direction:column; align-items:flex-end; gap:6px;' }, [
          U.el('div', { style: 'display:flex; gap:8px; align-items:center;' }, [
            U.el('span', { class: 'badge badge-primary', text: stDone + ' / ' + allStageChs.length + ' (' + stPct + '%)' }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-outline no-print',
              text: isCollapsed ? 'Expand (' + grouped[stId].length + ') ▾' : 'Collapse ▴',
              onClick: () => {
                if (collapsedStages.has(stId)) collapsedStages.delete(stId);
                else collapsedStages.add(stId);
                drawList();
              }
            })
          ])
        ]);
        secHead.appendChild(secTitleWrap);
        secHead.appendChild(secRight);
        sec.appendChild(secHead);

        const pTrack = U.el('div', { class: 'progress-track', style: 'margin-top:8px;' });
        pTrack.appendChild(U.el('div', { class: 'progress-fill', style: 'width:' + stPct + '%' }));
        sec.appendChild(pTrack);

        // Visual Stage Chapter Dependency Flow Strip
        const flowStrip = U.el('div', { class: 'cur-stage-flow', 'aria-label': 'Stage ' + stMeta.id + ' chapter sequence' });
        allStageChs.forEach((sc, idx) => {
          const isD = doneSet.has(sc.id);
          const isC = prog.currentChapterId === sc.id;
          const cls = 'cur-flow-node' + (isD ? ' is-completed' : (isC ? ' is-current' : ''));
          flowStrip.appendChild(U.el('a', {
            href: '#/chapter/' + sc.id,
            class: cls,
            title: 'Ch ' + sc.number + ': ' + sc.title.en,
            text: 'Ch ' + sc.number + (isD ? ' ✓' : '')
          }));
          if (idx < allStageChs.length - 1) {
            flowStrip.appendChild(U.el('span', { style: 'font-size:0.7rem; color:var(--text-muted);', text: '→' }));
          }
        });
        sec.appendChild(flowStrip);

        if (!isCollapsed) {
          const grid = U.el('div', { class: 'grid-2', style: 'margin-top:14px;' });
          grouped[stId].forEach((ch) => {
            const status = global.GrammarCurriculum.getChapterStatus(ch);
            const isDone = status === 'completed';
            const decor = U.getCardDecor ? U.getCardDecor(ch.number - 1) : { palIdx: 0, patIdx: 0, curveIdx: 0, c1: '#2563EB', c2: '#06B6D4', accent: '#0284C7', patternCss: '' };
            const card = U.el('article', {
              class: 'subtopic-card cur-ch-card is-colorful-ch',
              'data-palette': String(decor.palIdx),
              'data-pattern': String(decor.patIdx),
              'data-curve': String(decor.curveIdx),
              style: '--ch-c1:' + decor.c1 + '; --ch-c2:' + decor.c2 + '; --ch-accent:' + decor.accent + '; margin-bottom:0;'
            });

            // Vibrant Patterned Gradient Curved Banner at Top of Every Chapter Card
            const banner = U.el('div', {
              class: 'cur-ch-banner is-curve-' + decor.curveIdx,
              style: 'background-image:' + decor.patternCss + ', linear-gradient(135deg, ' + decor.c1 + ' 0%, ' + decor.c2 + ' 100%);'
            });
            const top = U.el('div', { style: 'display:flex; justify-content:space-between; gap:6px; flex-wrap:wrap; align-items:center;' });
            const leftBadges = U.el('div', { style: 'display:flex; gap:5px; flex-wrap:wrap; align-items:center;' });
            leftBadges.appendChild(U.el('span', { class: 'cur-hero-pill', text: 'Ch ' + ch.number + ' • Band ' + ch.band }));
            const statusLabel = isDone ? 'Completed ✓' : status === 'current' ? 'Current' : status === 'locked-prereq' ? 'Prereqs Suggested' : 'Ready';
            leftBadges.appendChild(U.el('span', {
              class: 'cur-hero-pill' + (isDone ? ' is-done' : status === 'current' ? ' is-current' : ''),
              text: statusLabel
            }));

            const qAttempt = (prog.quizAttempts || {})[ch.id];
            if (qAttempt && typeof qAttempt.bestScore === 'number') {
              leftBadges.appendChild(U.el('span', { class: 'cur-hero-pill is-score', text: '🏆 ' + qAttempt.bestScore + '%' }));
            }
            if (prog.notes && prog.notes[ch.id]) {
              leftBadges.appendChild(U.el('span', { class: 'cur-hero-pill', title: 'Personal note saved', text: '📝 Note' }));
            }
            top.appendChild(leftBadges);

            const bmBtn = U.createBookmarkBtn({
              id: 'ch:' + ch.id,
              chapterId: ch.id,
              type: 'chapter',
              route: '#/chapter/' + ch.id,
              titleEn: 'Chapter ' + ch.number + ': ' + ch.title.en,
              titleHi: ch.title.hi
            });
            bmBtn.classList.add('cur-hero-save');
            top.appendChild(bmBtn);
            banner.appendChild(top);

            const heroSub = U.el('div', { class: 'cur-ch-banner-meta' }, [
              U.el('span', { class: 'cur-ch-num-orb', text: (ch.number < 10 ? '0' : '') + ch.number }),
              U.el('span', { class: 'cur-ch-stage-tag', text: 'Stage ' + ch.stage + ' • ' + ch.difficulty + ' • ~' + ch.estimatedMinutes + ' min' })
            ]);
            banner.appendChild(heroSub);
            card.appendChild(banner);

            const cardBody = U.el('div', { class: 'cur-ch-body' });
            cardBody.appendChild(U.bilingualHeading('h3', ch.title));
            if (ch.summaryLine) cardBody.appendChild(U.bilingualPair(ch.summaryLine));

            // Clickable Prerequisite Links
            if (ch.prerequisites && ch.prerequisites.length) {
              const pRow = U.el('div', { class: 'cur-prereq-row' });
              pRow.appendChild(U.el('span', { style: 'font-size:0.72rem; font-weight:700; color:var(--text-secondary);', text: 'Prerequisites:' }));
              ch.prerequisites.forEach((pid) => {
                const pm = global.GrammarCurriculum.getChapterMeta(pid);
                if (!pm) return;
                const pDone = doneSet.has(pid);
                pRow.appendChild(U.el('a', {
                  href: '#/chapter/' + pm.id,
                  class: 'cur-prereq-chip ' + (pDone ? 'is-done' : 'is-pending'),
                  title: pm.title.en,
                  text: (pDone ? '✓ ' : '⏳ ') + 'Ch ' + pm.number + ': ' + pm.title.en
                }));
              });
              cardBody.appendChild(pRow);
            }

            // Topic Cross-Links (Vocab Vault / Tenses Hub / Grammar Master List)
            const hasVocab = VOCAB_LINK_CHS.has(ch.number);
            const hasTenses = TENSE_LINK_CHS.has(ch.number);
            const hasMaster = MASTER_LINK_CHS.has(ch.number);
            if (hasVocab || hasTenses || hasMaster) {
              const cRow = U.el('div', { class: 'cur-cross-row' });
              if (hasTenses) cRow.appendChild(U.el('a', { href: '#/tenses', class: 'cur-cross-link', text: 'Tenses Hub (7,400+) →' }));
              if (hasVocab) cRow.appendChild(U.el('a', { href: '#/vocab', class: 'cur-cross-link', text: 'Vocab Vault (87k+) →' }));
              if (hasMaster) cRow.appendChild(U.el('a', { href: '#/vocab?tab=master', class: 'cur-cross-link', text: 'Grammar Master List →' }));
              cardBody.appendChild(cRow);
            }

            // Action Buttons (Open, Practice Quiz, Quick Mark Complete)
            const actRow = U.el('div', { class: 'cur-card-actions' }, [
              U.el('a', {
                href: '#/chapter/' + ch.id,
                class: 'btn btn-sm btn-primary cur-open-btn',
                style: 'background:linear-gradient(135deg, ' + decor.c1 + ' 0%, ' + decor.c2 + ' 100%); border-color:transparent; color:#ffffff;',
                text: isDone ? 'Review Chapter / दोहराएँ' : 'Open Chapter / पढ़ें'
              }),
              U.el('a', {
                href: '#/practice?chapter=' + ch.id,
                class: 'btn btn-sm btn-outline',
                text: 'Practice Quiz →'
              }),
              U.el('button', {
                type: 'button',
                class: 'btn btn-sm ' + (isDone ? 'btn-outline' : 'btn-amber'),
                text: isDone ? '✓ Done' : 'Mark Complete ✓',
                onClick: () => {
                  global.GrammarProgress.markChapterComplete(ch.id, !isDone);
                  U.toast(!isDone ? 'Chapter ' + ch.number + ' marked complete!' : 'Chapter ' + ch.number + ' unmarked.', !isDone ? 'success' : 'info');
                  drawList();
                }
              })
            ]);
            cardBody.appendChild(actRow);
            card.appendChild(cardBody);
            grid.appendChild(card);
          });
          sec.appendChild(grid);
        }
        listMount.appendChild(sec);
      });
    }

    toggleAllBtn.addEventListener('click', () => {
      const stageIds = meta.stages.map((s) => String(s.id));
      const anyOpen = stageIds.some((id) => !collapsedStages.has(id));
      if (anyOpen) {
        stageIds.forEach((id) => collapsedStages.add(id));
        toggleAllBtn.textContent = 'Expand All Stages ▾';
      } else {
        collapsedStages.clear();
        toggleAllBtn.textContent = 'Collapse All Stages ▴';
      }
      drawList();
    });

    printSylBtn.addEventListener('click', () => {
      const filtered = getFilteredChapters();
      const prog = global.GrammarProgress.getProgress();
      const doneSet = new Set(prog.completedChapters || []);
      if (U.openPrintableWorksheet) {
        U.openPrintableWorksheet({
          en: 'GrammarSimulator Full Curriculum Syllabus & Study Checklist (' + filtered.length + ' Chapters)',
          hi: 'संपूर्ण 75-अध्याय पाठ्यक्रम सूची एवं अध्ययन चेकलिस्ट'
        }, filtered.map((ch) => ({
          promptEn: (doneSet.has(ch.id) ? '[✓] ' : '[ ] ') + 'Stage ' + ch.stage + ' · Chapter ' + ch.number + ': ' + ch.title.en + ' (~' + ch.estimatedMinutes + 'm · ' + ch.difficulty + ')',
          promptHi: ch.title.hi + (ch.summaryLine ? ' — ' + ch.summaryLine.hi : ''),
          answer: 'Stage ' + ch.stage + ' · Band ' + ch.band + ' · Prereqs: ' + (ch.prerequisites && ch.prerequisites.length ? ch.prerequisites.join(', ') : 'None'),
          noteHi: ch.keywords ? ch.keywords.join(', ') : ''
        })));
      }
    });

    resetBtn.addEventListener('click', () => {
      stageFilter = 'all';
      bandFilter = 'all';
      statusFilter = 'all';
      diffFilter = 'all';
      sortMode = 'seq';
      query = '';
      stageSel.value = 'all';
      bandSel.value = 'all';
      statusSel.value = 'all';
      diffSel.value = 'all';
      sortSel.value = 'seq';
      searchInp.value = '';
      collapsedStages.clear();
      toggleAllBtn.textContent = 'Collapse All Stages ▴';
      drawList();
    });

    stageSel.addEventListener('change', () => { stageFilter = stageSel.value; collapsedStages.delete(stageFilter); drawList(); });
    bandSel.addEventListener('change', () => { bandFilter = bandSel.value; drawList(); });
    statusSel.addEventListener('change', () => { statusFilter = statusSel.value; drawList(); });
    diffSel.addEventListener('change', () => { diffFilter = diffSel.value; drawList(); });
    sortSel.addEventListener('change', () => { sortMode = sortSel.value; drawList(); });
    searchInp.addEventListener('input', U.debounce(() => { query = searchInp.value; drawList(); }, 140));
    drawList();
  }

  /* 3. Practice Hub (Chapter Mode, Random Mixed 20 Mode, Exam-Only Timed Mode) */
  async function renderPracticeHub(container, params) {
    const U = global.GrammarUtils;
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const chosenId = params.chapter || global.GrammarProgress.getProgress().currentChapterId || 'ch-08-nouns';
    let practiceMode = params.mode === 'mixed' ? 'mixed' : (params.mode === 'exam' ? 'exam' : (params.mode === 'power' ? 'power' : 'chapter'));
    let stageScope = params.stage || 'all';
    let powerTopic = 'newspaper'; // 'newspaper' | 'oxford' | 'tenses' | 'gk' | 'oneword'
    let powerSize = 15;
    let examInterval = null;
    container.innerHTML = '';

    const topCard = U.el('div', { class: 'card' });
    const headRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;' });
    headRow.appendChild(U.bilingualHeading('h1', { en: 'Practice Zone & Mixed Drills', hi: 'अभ्यास क्षेत्र और मिश्रित प्रश्नोत्तरी' }));
    headRow.appendChild(U.el('a', { href: '#/mock-exam', class: 'btn btn-sm btn-amber', text: '🎯 Full Mock Exam Arena (25/50 Q) →' }));
    topCard.appendChild(headRow);
    topCard.appendChild(U.bilingualPair({
      en: 'Practise a single chapter, take a Random 20-Question Mixed Drill across stages, or test yourself in Exam-Only Timed Mode.',
      hi: 'किसी एक अध्याय का अभ्यास करें, मिश्रित 20-प्रश्न चुनौती हल करें, या समय-सीमा के साथ परीक्षा मोड आज़माएँ।'
    }));

    const modeBar = U.el('div', { class: 'tab-strip', id: 'practice-mode-bar', style: 'margin-top:12px;', role: 'tablist' });
    const filterRow = U.el('div', { class: 'filter-bar', style: 'margin-top:10px;' });
    const bodyCard = U.el('div', { class: 'card', id: 'practice-arena-card', style: 'margin-top:16px;' });
    topCard.appendChild(modeBar);
    topCard.appendChild(filterRow);
    container.appendChild(topCard);
    container.appendChild(bodyCard);

    function clearTimer() {
      if (examInterval) {
        clearInterval(examInterval);
        examInterval = null;
      }
    }

    function paintModeButtons() {
      modeBar.innerHTML = '';
      [
        ['chapter', 'Chapter Practice / अध्याय अभ्यास'],
        ['mixed', 'Random Mixed 20 / मिश्रित 20 प्रश्न'],
        ['power', '⚡ Topic & News Drill (Oxford · News · Tenses · GK)'],
        ['exam', 'Exam-Only Timed Mode / परीक्षा मोड']
      ].forEach(([mId, lbl]) => {
        const b = U.el('button', {
          type: 'button',
          class: 'tab-btn' + (practiceMode === mId ? ' is-active' : ''),
          'data-pmode': mId,
          role: 'tab',
          text: lbl
        });
        b.addEventListener('click', () => {
          practiceMode = mId;
          paintModeButtons();
          drawPracticeBody();
        });
        modeBar.appendChild(b);
      });
    }

    async function drawPracticeBody() {
      clearTimer();
      filterRow.innerHTML = '';
      bodyCard.innerHTML = '';

      if (practiceMode === 'mixed') {
        let mixedCount = 20;
        let mixedDiff = 'all';
        let listenFirst = false;

        const stSel = U.el('select', { class: 'select-field', id: 'practice-stage-select', 'aria-label': 'Filter stage for mixed practice' });
        stSel.appendChild(U.el('option', { value: 'all', text: 'All Stages (0–5 · 75 Chapters)' }));
        meta.stages.forEach((s) => stSel.appendChild(U.el('option', { value: String(s.id), text: 'Stage ' + s.id + ': ' + s.title.en })));
        stSel.value = stageScope;

        const cntSel = U.el('select', { class: 'select-field', id: 'practice-mixed-count', style: 'max-width:130px;' });
        [10, 20, 25, 50].forEach((n) => cntSel.appendChild(U.el('option', { value: String(n), text: n + ' Questions' })));
        cntSel.value = '20';

        const diffSel = U.el('select', { class: 'select-field', id: 'practice-mixed-diff', style: 'max-width:135px;' });
        [['all', 'All Levels'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']].forEach(([v, l]) => diffSel.appendChild(U.el('option', { value: v, text: l })));

        const listenBtn = U.el('button', { type: 'button', id: 'practice-listen-first-btn', class: 'btn btn-sm btn-outline', text: '🔊 Listen Questions: OFF' });
        const printBtn = U.el('button', { type: 'button', id: 'practice-print-sheet-btn', class: 'btn btn-sm btn-outline', text: '🖨 Print Sheet' });
        const reshuffleBtn = U.el('button', { type: 'button', id: 'practice-reshuffle-btn', class: 'btn btn-sm btn-primary', text: '↻ New Random Set' });

        filterRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'practice-stage-select', text: 'Stage Scope / चरण सीमा' }), stSel]));
        filterRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'practice-mixed-count', text: 'Count' }), cntSel]));
        filterRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'practice-mixed-diff', text: 'Level' }), diffSel]));
        filterRow.appendChild(listenBtn);
        filterRow.appendChild(printBtn);
        filterRow.appendChild(reshuffleBtn);

        let lastPickedMixed = [];
        const renderMixed = async () => {
          bodyCard.innerHTML = '';
          const stagesMap = await global.GrammarCurriculum.loadAllStages();
          const pool = [];
          meta.chapters.forEach((cm) => {
            if (stageScope !== 'all' && String(cm.stage) !== stageScope) return;
            const full = stagesMap[String(cm.stage)] && stagesMap[String(cm.stage)][cm.id];
            if (!full) return;
            (full.activities || []).concat(full.chapterTest || []).forEach((q) => {
              if (q && (q.type === 'mcq' || q.type === 'true-false' || q.type === 'fill-blank' || q.type === 'error-correction')) {
                if (mixedDiff !== 'all' && q.difficulty && q.difficulty !== mixedDiff) return;
                pool.push(Object.assign({}, q, { id: 'mix-' + cm.number + '-' + q.id }));
              }
            });
          });
          lastPickedMixed = U.shuffleArray(pool).slice(0, mixedCount);
          bodyCard.appendChild(U.bilingualHeading('h2', {
            en: 'Random Mixed Practice (' + lastPickedMixed.length + ' Questions · ' + (stageScope === 'all' ? 'All Stages' : 'Stage ' + stageScope) + ')',
            hi: 'मिश्रित अभ्यास सत्र (' + lastPickedMixed.length + ' प्रश्न)'
          }));
          if (listenFirst && lastPickedMixed.length && lastPickedMixed[0].prompt) {
            bodyCard.appendChild(U.el('div', { style: 'margin:8px 0;' }, [
              U.createBilingualAudioCell(lastPickedMixed[0].prompt.en || '', lastPickedMixed[0].prompt.hi || '')
            ]));
          }
          if (lastPickedMixed.length) {
            bodyCard.appendChild(global.GrammarActivityEngine.renderActivitySet(lastPickedMixed, 'mixed-practice', false));
          }
        };

        stSel.addEventListener('change', () => { stageScope = stSel.value; renderMixed(); });
        cntSel.addEventListener('change', () => { mixedCount = Number(cntSel.value) || 20; renderMixed(); });
        diffSel.addEventListener('change', () => { mixedDiff = diffSel.value; renderMixed(); });
        listenBtn.addEventListener('click', () => {
          listenFirst = !listenFirst;
          listenBtn.textContent = listenFirst ? '🔊 Listen Questions: ON' : '🔊 Listen Questions: OFF';
          listenBtn.className = 'btn btn-sm ' + (listenFirst ? 'btn-primary' : 'btn-outline');
          renderMixed();
        });
        printBtn.addEventListener('click', () => {
          if (U.openPrintableWorksheet) {
            U.openPrintableWorksheet({
              en: 'Mixed Practice Worksheet (' + lastPickedMixed.length + ' Q)',
              hi: 'मिश्रित अभ्यास वर्कशीट'
            }, lastPickedMixed.map((q) => ({
              promptEn: q.prompt && q.prompt.en,
              promptHi: q.prompt && q.prompt.hi,
              options: q.options || null,
              answer: String(q.answer || ''),
              noteHi: (q.explanation && q.explanation.hi) || ''
            })));
          }
        });
        reshuffleBtn.addEventListener('click', renderMixed);
        await renderMixed();
        return;
      }

      if (practiceMode === 'power') {
        const topicSel = U.el('select', { class: 'select-field', id: 'power-topic-select', 'aria-label': 'Power drill topic' });
        [
          ['newspaper', '📰 10-Yr Newspaper & Editorial (2016–2026)'],
          ['oxford', '📕 Oxford 3000™ Core Vocabulary (A1–B2)'],
          ['tenses', '⏰ All 12 Tenses & Grammar Structures (7.4k+)'],
          ['gk', '🌍 General Knowledge & Current Affairs (21.6k+)'],
          ['oneword', '🎯 One-Word Substitutions (1,070+)'],
          ['ncert', '🎓 NCERT Class 1–12 Books (20.5k+)'],
          ['silent', '🤫 Silent Letters & Pronunciation (7.1k+)'],
          ['antonyms', '⚖️ Antonyms & Opposites (964+)'],
          ['weakspots', '🔁 My Error Notebook Weak-Spots Drill']
        ].forEach(([v, l]) => topicSel.appendChild(U.el('option', { value: v, text: l })));
        topicSel.value = powerTopic;

        const sizeSel = U.el('select', { class: 'select-field', id: 'power-size-select', style: 'max-width:150px;' });
        [10, 15, 20, 30].forEach((n) => sizeSel.appendChild(U.el('option', { value: String(n), text: n + ' Questions' })));
        sizeSel.value = String(powerSize);

        const printPowerBtn = U.el('button', { type: 'button', id: 'power-print-btn', class: 'btn btn-sm btn-outline', text: '🖨 Print Sheet' });
        const reshufflePowerBtn = U.el('button', { type: 'button', id: 'power-reshuffle-btn', class: 'btn btn-sm btn-primary', text: '↻ New Fresh Set' });
        filterRow.appendChild(U.el('div', { class: 'filter-group', style: 'flex:1 1 250px;' }, [U.el('label', { for: 'power-topic-select', text: 'Drill Topic / विषय चुनें' }), topicSel]));
        filterRow.appendChild(U.el('div', { class: 'filter-group' }, [U.el('label', { for: 'power-size-select', text: 'Count / संख्या' }), sizeSel]));
        filterRow.appendChild(printPowerBtn);
        filterRow.appendChild(reshufflePowerBtn);

        let lastPowerActs = [];
        const paintPowerDrill = () => {
          bodyCard.innerHTML = '';
          const gd = global.GrammarData || {};
          if (typeof gd.ensureFullVocabVault === 'function') gd.ensureFullVocabVault();
          const vault = gd.vocabVault || { words: [], silentWords: [], antonyms: [] };
          const ncertList = (gd.ncertVault && gd.ncertVault.entries) || [];
          const tb = gd.tensesBank || { sentences: [], tenses: [] };
          const gk = gd.gk || { questions: [] };
          const ow = (gd.examSpeechExtras && gd.examSpeechExtras.oneWordSubstitutions) || [];
          const acts = [];

          if (powerTopic === 'ncert') {
            const picked = U.shuffleArray(ncertList).slice(0, powerSize);
            picked.forEach((n, idx) => {
              const dist = U.shuffleArray(ncertList.filter((x) => x.word !== n.word && x.meaningHi)).slice(0, 3).map((x) => x.meaningHi);
              acts.push({
                id: 'pwr-ncert-' + idx,
                type: 'mcq',
                prompt: { en: '[' + (n.classLabel || 'NCERT') + ' · ' + (n.subject || '') + '] Choose meaning of "' + n.word + '":', hi: '"' + n.word + '" का सही अर्थ चुनें:' },
                options: U.shuffleArray([n.meaningHi].concat(dist)),
                answer: n.meaningHi,
                explanation: { en: n.exampleEn || n.word, hi: n.meaningHi }
              });
            });
          } else if (powerTopic === 'silent') {
            const sPool = vault.silentWords || [];
            const picked = U.shuffleArray(sPool).slice(0, powerSize);
            picked.forEach((s, idx) => {
              const silentCh = String(s.silent || '').trim() || 'k';
              const opts = U.shuffleArray([silentCh].concat(['k', 'b', 'h', 'w', 'l', 't', 'g', 'p'].filter((x) => x !== silentCh)).slice(0, 3));
              acts.push({
                id: 'pwr-sil-' + idx,
                type: 'mcq',
                prompt: { en: 'Which letter(s) stay SILENT in "' + s.word + '" (' + (s.meaningHi || '') + ')?', hi: '"' + s.word + '" में कौन-सा अक्षर मूक (Silent) रहता है?' },
                options: opts,
                answer: silentCh,
                explanation: { en: (s.pronEn || s.word) + ' — ' + (s.ruleEn || ''), hi: (s.pronHi || '') + ' — ' + (s.ruleHi || '') }
              });
            });
          } else if (powerTopic === 'antonyms') {
            const aPool = vault.antonyms || [];
            const picked = U.shuffleArray(aPool).slice(0, powerSize);
            picked.forEach((a, idx) => {
              const dist = U.shuffleArray(aPool.filter((x) => x.antWord !== a.antWord)).slice(0, 3).map((x) => x.antWord);
              acts.push({
                id: 'pwr-ant-' + idx,
                type: 'mcq',
                prompt: { en: 'Select the OPPOSITE (Antonym) of "' + a.word + '" (' + (a.meaningHi || '') + '):', hi: '"' + a.word + '" का विलोम शब्द चुनें:' },
                options: U.shuffleArray([a.antWord].concat(dist)),
                answer: a.antWord,
                explanation: { en: a.word + ' ↔ ' + a.antWord, hi: (a.meaningHi || '') + ' ↔ ' + (a.antMeaningHi || '') }
              });
            });
          } else if (powerTopic === 'weakspots') {
            const errs = (global.GrammarProgress.getProgress().errorNotebook || []);
            if (!errs.length) {
              bodyCard.appendChild(U.semanticPanel('success', 'Zero Pending Errors! Try Mixed or Tenses Drill.', 'आपकी Error Notebook अभी साफ़ है! कोई नया अभ्यास चुनें।', 'check'));
              return;
            }
            errs.slice(0, powerSize).forEach((e, idx) => {
              acts.push({
                id: 'pwr-wk-' + idx,
                type: 'fill-blank',
                prompt: { en: e.promptEn, hi: e.reasonHi || 'सही उत्तर लिखकर त्रुटि सुधारें' },
                answer: e.correctAnswer,
                explanation: { en: e.reasonEn || ('Correct: ' + e.correctAnswer), hi: e.reasonHi || '' }
              });
            });
          } else if (powerTopic === 'oxford' || powerTopic === 'newspaper') {
            const flag = powerTopic === 'oxford' ? 'Oxford 3000' : 'Newspaper & Editorial';
            const pool = (vault.words || []).filter((w) => w.flags && w.flags.includes(flag) && w.meaningHi);
            const picked = U.shuffleArray(pool).slice(0, powerSize);
            picked.forEach((w, idx) => {
              const dist = U.shuffleArray(pool.filter((x) => x.word !== w.word)).slice(0, 3).map((x) => x.meaningHi);
              acts.push({
                id: 'pwr-' + powerTopic + '-' + idx + '-' + w.word.toLowerCase().slice(0, 12),
                type: 'mcq',
                prompt: {
                  en: 'Select the accurate Hindi meaning for "' + w.word + '" (' + (w.pos || 'Word') + '):',
                  hi: (w.category || flag) + ' शब्द "' + w.word + '" (' + (w.pronHi || '') + ') का सही अर्थ चुनें:'
                },
                options: U.shuffleArray([w.meaningHi].concat(dist)),
                answer: w.meaningHi,
                explanation: { en: w.exampleEn || w.usageEn || w.word, hi: w.exampleHi || w.meaningHi }
              });
            });
          } else if (powerTopic === 'tenses') {
            const picked = U.shuffleArray(tb.sentences || []).slice(0, powerSize);
            picked.forEach((s, idx) => {
              const dist = U.shuffleArray((tb.tenses || []).filter((t) => t.nameEn !== s.tenseName)).slice(0, 3).map((t) => t.nameEn);
              acts.push({
                id: 'pwr-tns-' + idx,
                type: 'mcq',
                prompt: {
                  en: '[' + (s.category || '12 Tenses') + '] Identify the Tense: "' + s.en + '"',
                  hi: 'इस वाक्य का काल पहचानें: "' + s.hi + '"'
                },
                options: U.shuffleArray([s.tenseName].concat(dist)),
                answer: s.tenseName,
                explanation: { en: 'Formula: ' + (s.formula || s.tenseName), hi: 'पहचान: ' + (s.markerHi || s.tenseNameHi || '') }
              });
            });
          } else if (powerTopic === 'gk') {
            const picked = U.shuffleArray(gk.questions || []).slice(0, powerSize);
            picked.forEach((g, idx) => {
              const ans = (g.options && g.options[g.answer]) || '';
              acts.push({
                id: 'pwr-gk-' + idx,
                type: 'mcq',
                prompt: { en: '[' + g.category + '] ' + g.question.en, hi: g.question.hi },
                options: (g.options || []).slice(),
                answer: ans,
                explanation: g.explanation || { en: 'Answer: ' + ans, hi: 'सही उत्तर: ' + ans }
              });
            });
          } else if (powerTopic === 'oneword') {
            const picked = U.shuffleArray(ow).slice(0, powerSize);
            picked.forEach((o, idx) => {
              const dist = U.shuffleArray(ow.filter((x) => x.word !== o.word)).slice(0, 3).map((x) => x.word);
              acts.push({
                id: 'pwr-ow-' + idx,
                type: 'mcq',
                prompt: { en: 'One-Word Substitution for: "' + o.phrase + '"', hi: '"' + o.meaningHi + '" के लिए एक शब्द चुनें:' },
                options: U.shuffleArray([o.word].concat(dist)),
                answer: o.word,
                explanation: { en: o.word + ': ' + o.phrase, hi: o.meaningHi }
              });
            });
          }

          lastPowerActs = acts;
          bodyCard.appendChild(U.bilingualHeading('h2', {
            en: 'Power Drill (' + acts.length + ' Questions · ' + topicSel.options[topicSel.selectedIndex].text + ')',
            hi: 'त्वरित विषय अभ्यास (' + acts.length + ' प्रश्न)'
          }));
          if (acts.length) {
            bodyCard.appendChild(global.GrammarActivityEngine.renderActivitySet(acts, 'power-drill-' + powerTopic, false));
          }
        };

        printPowerBtn.addEventListener('click', () => {
          if (U.openPrintableWorksheet) {
            U.openPrintableWorksheet({
              en: 'Topic Drill Worksheet (' + lastPowerActs.length + ' Q)',
              hi: 'विषय-वार अभ्यास वर्कशीट'
            }, lastPowerActs.map((q) => ({
              promptEn: q.prompt && q.prompt.en,
              promptHi: q.prompt && q.prompt.hi,
              options: q.options || null,
              answer: String(q.answer || ''),
              noteHi: (q.explanation && q.explanation.hi) || ''
            })));
          }
        });
        topicSel.addEventListener('change', () => { powerTopic = topicSel.value; paintPowerDrill(); });
        sizeSel.addEventListener('change', () => { powerSize = Number(sizeSel.value) || 15; paintPowerDrill(); });
        reshufflePowerBtn.addEventListener('click', paintPowerDrill);
        paintPowerDrill();
        return;
      }

      const sel = U.el('select', { class: 'select-field', id: 'practice-ch-select', 'aria-label': 'Select chapter for practice' });
      meta.chapters.forEach((c) => {
        sel.appendChild(U.el('option', { value: c.id, text: 'Chapter ' + c.number + ': ' + c.title.en + ' — ' + c.title.hi }));
      });
      sel.value = chosenId;
      sel.addEventListener('change', () => {
        window.location.hash = '#/practice?chapter=' + encodeURIComponent(sel.value) + (practiceMode === 'exam' ? '&mode=exam' : '');
      });
      filterRow.appendChild(U.el('div', { class: 'filter-group', style: 'flex:1 1 280px;' }, [U.el('label', { for: 'practice-ch-select', text: 'Select Chapter / अध्याय चुनें' }), sel]));

      const ch = await global.GrammarCurriculum.getChapterFull(sel.value);
      if (!ch) return;

      if (practiceMode === 'exam') {
        let secs = Math.max(120, (ch.chapterTest || []).length * 45);
        const timerBadge = U.el('span', { class: 'badge badge-warn', id: 'practice-timer-badge', text: '⏱ Time Left: ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') });
        const headBar = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
        headBar.appendChild(U.bilingualHeading('h2', { en: 'Exam Mode: ' + ch.title.en, hi: 'परीक्षा मोड: ' + ch.title.hi }));
        headBar.appendChild(timerBadge);
        bodyCard.appendChild(headBar);

        examInterval = setInterval(() => {
          if (!document.body.contains(timerBadge)) {
            clearTimer();
            return;
          }
          secs = Math.max(0, secs - 1);
          timerBadge.textContent = '⏱ Time Left: ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
          if (secs === 0) {
            clearTimer();
            timerBadge.className = 'badge badge-secondary';
            timerBadge.textContent = '⏱ Time Up! / समय समाप्त';
          }
        }, 1000);

        bodyCard.appendChild(global.GrammarActivityEngine.renderActivitySet(ch.chapterTest || [], ch.id, true));
      } else {
        bodyCard.appendChild(U.bilingualHeading('h2', { en: 'Practice: ' + ch.title.en, hi: ch.title.hi }));
        const combined = (ch.activities || []).concat(ch.chapterTest || []);
        bodyCard.appendChild(global.GrammarActivityEngine.renderActivitySet(combined, ch.id, false));
      }
    }

    paintModeButtons();
    await drawPracticeBody();
  }

  /* 4. Flashcards Studio (120,000+ Massive Bilingual Decks + 75 Chapters + SRS) */
  async function renderFlashcardsHub(container, params) {
    const U = global.GrammarUtils;
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const gd = global.GrammarData || {};
    if (typeof gd.ensureFullVocabVault === 'function') gd.ensureFullVocabVault();
    const vault = gd.vocabVault || { words: [], verbs: [], idioms: [], phrases: [], synonyms: [], antonyms: [], silentWords: [] };
    const tBank = gd.tensesBank || { sentences: [] };
    const ncertEntries = (gd.ncertVault && gd.ncertVault.entries) || [];
    const owList = (gd.examSpeechExtras && gd.examSpeechExtras.oneWordSubstitutions) || [];
    const gkList = (gd.gk && gd.gk.questions) || [];
    const pData = global.GrammarProgress.getProgress();
    const customList = pData.customVocab || [];

    let chosenId = (params && params.chapter) || pData.currentChapterId || 'ch-08-nouns';
    let batchSize = Number(params && params.size) || 50;
    let searchKw = '';
    container.innerHTML = '';

    const totalAvail = (vault.words ? vault.words.length : 0) + (vault.verbs ? vault.verbs.length : 0) +
      (vault.phrases ? vault.phrases.length : 0) + (vault.idioms ? vault.idioms.length : 0) +
      (vault.synonyms ? vault.synonyms.length : 0) + (vault.antonyms ? vault.antonyms.length : 0) +
      (vault.silentWords ? vault.silentWords.length : 0) + ncertEntries.length + owList.length +
      tBank.sentences.length + gkList.length + customList.length + 300;

    const MASSIVE_DECKS = [
      ['__MIXED__', '🔀 Due SRS + Mixed (' + (global.GrammarProgress.getDueFlashcardsList().length + customList.length) + '+)'],
      ['__ALL_CHAPTERS__', '📚 All 75 Chapters Grammar (~350 Cards)'],
      ['__VOCAB_WORDS__', '🔤 A–Z Vocabulary (' + (vault.words ? vault.words.length.toLocaleString() : '48,500+') + ')'],
      ['__VERBS__', '⚡ V1–V2–V3 Verbs (' + (vault.verbs ? vault.verbs.length.toLocaleString() : '1,355+') + ')'],
      ['__NCERT__', '🎓 NCERT Class 1–12 (' + ncertEntries.length.toLocaleString() + ')'],
      ['__TENSES__', '⏰ 12 Tenses Sentences (' + tBank.sentences.length.toLocaleString() + ')'],
      ['__ONEWORD__', '🎯 One-Word Sub (' + owList.length.toLocaleString() + ')'],
      ['__SILENT__', '🤫 Silent Words (' + ((vault.silentWords && vault.silentWords.length) || 7170).toLocaleString() + ')'],
      ['__SYN_ANT__', '⚖️ Synonyms & Antonyms (' + ((vault.synonyms ? vault.synonyms.length : 0) + (vault.antonyms ? vault.antonyms.length : 0)).toLocaleString() + ')'],
      ['__IDIOMS_PHRASES__', '💎 Idioms & Phrases (' + ((vault.idioms ? vault.idioms.length : 0) + (vault.phrases ? vault.phrases.length : 0)).toLocaleString() + ')'],
      ['__GK__', '🌍 General Knowledge (' + gkList.length.toLocaleString() + ')']
    ];

    const top = U.el('div', { class: 'card' });
    const hRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;' });
    hRow.appendChild(U.bilingualHeading('h1', {
      en: 'Flashcards Studio (' + totalAvail.toLocaleString() + '+ Cards Available)',
      hi: 'विशाल फ़्लैशकार्ड स्टूडियो (' + totalAvail.toLocaleString() + '+ द्विभाषी कार्ड्स)'
    }));
    hRow.appendChild(U.el('a', { href: '#/vocab?tab=swipe', class: 'btn btn-sm btn-amber', text: '🃏 Tinder Swipe Mode →' }));
    top.appendChild(hRow);

    const deckPills = U.el('div', { class: 'az-pill-bar', id: 'fc-deck-pills', style: 'margin-top:10px;' });
    MASSIVE_DECKS.forEach(([did, dlbl]) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'az-pill' + (chosenId === did ? ' is-active' : ''),
        'data-fc-deck': did,
        text: dlbl,
        onClick: () => {
          chosenId = did;
          sel.value = did;
          syncPills();
          paintDeck(true);
        }
      });
      deckPills.appendChild(btn);
    });
    top.appendChild(deckPills);

    const ctrlGrid = U.el('div', { class: 'grid-3', style: 'margin-top:12px; gap:10px; align-items:end;' });
    const sel = U.el('select', { class: 'select-field', id: 'fc-hub-select', 'aria-label': 'Select flashcard deck or chapter' });
    MASSIVE_DECKS.forEach(([did, dlbl]) => sel.appendChild(U.el('option', { value: did, text: dlbl })));
    meta.chapters.forEach((c) => sel.appendChild(U.el('option', { value: c.id, text: 'Chapter ' + c.number + ': ' + c.title.en })));
    sel.value = chosenId;

    const kwIn = U.el('input', {
      type: 'search',
      id: 'fc-search-input',
      class: 'input-field',
      placeholder: 'Filter cards by keyword / श्रेणी शब्द...'
    });
    const batchRow = U.el('div', { style: 'display:flex; gap:6px; align-items:center;' });
    const sizeSel = U.el('select', { class: 'select-field', id: 'fc-batch-size', 'aria-label': 'Cards per batch' });
    [25, 50, 100, 250, 500].forEach((n) => sizeSel.appendChild(U.el('option', { value: String(n), text: n + ' Cards/Batch' })));
    sizeSel.value = String(batchSize);
    const newBatchBtn = U.el('button', {
      type: 'button',
      id: 'fc-new-batch-btn',
      class: 'btn btn-sm btn-primary',
      text: '🔀 New Batch',
      onClick: () => paintDeck(true)
    });
    batchRow.appendChild(sizeSel);
    batchRow.appendChild(newBatchBtn);

    ctrlGrid.appendChild(U.el('div', {}, [U.el('label', { for: 'fc-hub-select', style: 'display:block; font-size:0.76rem; font-weight:700; margin-bottom:4px;', text: 'Deck / Chapter / डेक चुनें' }), sel]));
    ctrlGrid.appendChild(U.el('div', {}, [U.el('label', { for: 'fc-search-input', style: 'display:block; font-size:0.76rem; font-weight:700; margin-bottom:4px;', text: 'Keyword Filter / शब्द फ़िल्टर' }), kwIn]));
    ctrlGrid.appendChild(U.el('div', {}, [U.el('label', { for: 'fc-batch-size', style: 'display:block; font-size:0.76rem; font-weight:700; margin-bottom:4px;', text: 'Batch Size / कार्ड संख्या' }), batchRow]));
    top.appendChild(ctrlGrid);
    container.appendChild(top);

    const deckCard = U.el('div', { class: 'card', id: 'fc-hub-deck-card', style: 'margin-top:16px;' });
    container.appendChild(deckCard);

    function syncPills() {
      deckPills.querySelectorAll('[data-fc-deck]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.fcDeck === chosenId);
      });
    }

    function filterByKw(arr, getBlob) {
      const q = searchKw.trim().toLowerCase();
      if (!q) return arr;
      return arr.filter((x) => String(getBlob(x) || '').toLowerCase().includes(q));
    }

    function sampleArr(arr, limit) {
      if (!arr.length) return [];
      const cap = Math.min(arr.length, limit);
      if (arr.length <= cap) return U.shuffleArray(arr);
      const out = [];
      const used = new Set();
      while (out.length < cap) {
        const r = Math.floor(Math.random() * arr.length);
        if (!used.has(r)) {
          used.add(r);
          out.push(arr[r]);
        }
      }
      return out;
    }

    async function paintDeck(randomize) {
      deckCard.innerHTML = '';
      syncPills();
      let cards = [];
      let titleEn = '';
      let titleHi = '';
      let totalPoolCount = 0;

      if (chosenId === '__MIXED__' || chosenId === '__ALL_CHAPTERS__') {
        const stagesMap = await global.GrammarCurriculum.loadAllStages();
        const dueCards = [];
        const allChCards = [];
        meta.chapters.forEach((cm) => {
          const ch = stagesMap[String(cm.stage)] && stagesMap[String(cm.stage)][cm.id];
          if (!ch || !Array.isArray(ch.flashcards)) return;
          ch.flashcards.forEach((fc) => {
            const item = Object.assign({}, fc, { chapterId: cm.id });
            allChCards.push(item);
            if (global.GrammarProgress.isFlashcardDue(fc.id)) dueCards.push(item);
          });
        });
        if (chosenId === '__ALL_CHAPTERS__') {
          const filtered = filterByKw(allChCards, (c) => (c.front.en + ' ' + c.front.hi + ' ' + c.back.en + ' ' + c.back.hi));
          totalPoolCount = filtered.length;
          cards = randomize ? sampleArr(filtered, batchSize) : filtered.slice(0, batchSize);
          titleEn = 'All 75 Chapters Grammar Deck (' + cards.length + ' of ' + totalPoolCount + ' Cards)';
          titleHi = 'सभी 75 अध्यायों का व्याकरण फ़्लैशकार्ड डेक';
        } else {
          const customCards = customList.map((cv) => ({
            id: cv.id,
            front: { en: cv.word, hi: cv.pronHi || 'My Custom Word' },
            back: { en: cv.exampleEn || cv.word, hi: cv.meaningHi }
          }));
          const vocabExtra = sampleArr(vault.words || [], 20).map((w, i) => ({
            id: 'mix-wd-' + i + '-' + w.word,
            front: { en: w.word, hi: (w.pos || w.category || 'Vocab') + (w.pronHi ? ' · ' + w.pronHi : '') },
            back: { en: w.exampleEn || w.word, hi: w.meaningHi }
          }));
          const combined = dueCards.concat(customCards).concat(U.shuffleArray(allChCards).slice(0, 25)).concat(vocabExtra);
          const filtered = filterByKw(combined, (c) => (c.front.en + ' ' + c.back.hi));
          totalPoolCount = filtered.length;
          cards = filtered.slice(0, batchSize);
          titleEn = 'Mixed SRS + Custom + Vocab Deck (' + cards.length + ' Cards)';
          titleHi = 'मिश्रित देय SRS, व्यक्तिगत और शब्दावली डेक';
        }
      } else if (chosenId === '__VOCAB_WORDS__') {
        const filtered = filterByKw(vault.words || [], (w) => w.word + ' ' + w.meaningHi + ' ' + (w.category || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((w, i) => ({
          id: 'fc-wd-' + w.word + '-' + i,
          front: { en: w.word, hi: (w.pos || 'Word') + ' · ' + (w.category || '') + (w.pronHi ? ' (' + w.pronHi + ')' : '') },
          back: { en: w.exampleEn || (w.word + ' is used in daily English.'), hi: w.meaningHi + (w.roman ? ' [' + w.roman + ']' : '') }
        }));
        titleEn = 'A–Z Vocabulary Flashcards (' + cards.length + ' loaded from ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'शब्दावली फ़्लैशकार्ड्स (' + totalPoolCount.toLocaleString() + ' कुल शब्द)';
      } else if (chosenId === '__VERBS__') {
        const filtered = filterByKw(vault.verbs || [], (v) => v.v1 + ' ' + v.v2 + ' ' + v.v3 + ' ' + v.meaningHi);
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((v, i) => ({
          id: 'fc-vb-' + v.v1 + '-' + i,
          front: { en: v.v1 + ' · ' + v.v2 + ' · ' + v.v3, hi: 'V4: ' + v.v4 + ' | V5: ' + v.v5 + ' (' + (v.type || 'Verb') + ')' },
          back: { en: v.exampleEn || ('We use "' + v.v1 + '" daily.'), hi: v.meaningHi + (v.exampleHi ? ' — ' + v.exampleHi : '') }
        }));
        titleEn = 'V1–V2–V3 Verb Forms Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'क्रिया रूप (V1–V2–V3) फ़्लैशकार्ड्स';
      } else if (chosenId === '__NCERT__') {
        const filtered = filterByKw(ncertEntries, (n) => n.word + ' ' + (n.meaningHi || '') + ' ' + (n.subject || '') + ' ' + (n.classLabel || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((n, i) => ({
          id: 'fc-ncert-' + i + '-' + n.word,
          front: { en: n.word, hi: (n.classLabel || 'NCERT') + ' · ' + (n.subject || '') + (n.chapter ? ' (' + n.chapter + ')' : '') },
          back: { en: n.exampleEn || n.definitionEn || n.word, hi: n.meaningHi || n.definitionHi || '' }
        }));
        titleEn = 'NCERT Class 1–12 Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'NCERT कक्षा 1–12 फ़्लैशकार्ड्स';
      } else if (chosenId === '__TENSES__') {
        const filtered = filterByKw(tBank.sentences || [], (s) => s.en + ' ' + s.hi + ' ' + s.tenseName + ' ' + (s.category || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((s, i) => ({
          id: 'fc-ts-' + i,
          front: { en: 'Translate into English (' + (s.category || 'Daily Use') + ')', hi: s.hi },
          back: { en: s.en, hi: 'Tense: ' + s.tenseName }
        }));
        titleEn = '12 Tenses Bilingual Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'सभी 12 काल अभ्यास फ़्लैशकार्ड्स';
      } else if (chosenId === '__ONEWORD__') {
        const filtered = filterByKw(owList, (o) => o.word + ' ' + (o.phrase || '') + ' ' + (o.meaningHi || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((o, i) => ({
          id: 'fc-ow-' + i + '-' + o.word,
          front: { en: o.phrase || o.meaningEn || '', hi: o.whenToUseHi || 'इस वाक्यांश के लिए एक शब्द बताएँ' },
          back: { en: o.word + (o.examples && o.examples[0] ? ' — Ex: ' + o.examples[0].en : ''), hi: o.meaningHi + (o.pronHi ? ' (' + o.pronHi + ')' : '') }
        }));
        titleEn = 'One-Word Substitution Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'अनेक शब्दों के लिए एक शब्द फ़्लैशकार्ड्स';
      } else if (chosenId === '__SILENT__') {
        const filtered = filterByKw(vault.silentWords || [], (s) => s.word + ' ' + (s.silent || '') + ' ' + (s.meaningHi || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((s, i) => ({
          id: 'fc-sil-' + i + '-' + s.word,
          front: { en: s.word + ' [Silent: "' + (s.silent || '?') + '"]', hi: 'सही उच्चारण व मूक अक्षर नियम याद करें' },
          back: { en: (s.pronEn || s.word) + (s.ruleEn ? ' — ' + s.ruleEn : ''), hi: (s.meaningHi || '') + (s.pronHi ? ' · ' + s.pronHi : '') + (s.ruleHi ? ' (' + s.ruleHi + ')' : '') }
        }));
        titleEn = 'Silent Letters Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'मूक अक्षर (Silent Words) फ़्लैशकार्ड्स';
      } else if (chosenId === '__SYN_ANT__') {
        const syList = (vault.synonyms || []).map((s, i) => ({
          id: 'fc-sy-' + i,
          blob: s.word + ' ' + s.meaningHi + ' ' + (s.synonyms || []).join(' '),
          front: { en: 'Synonyms of: ' + s.word, hi: s.meaningHi || '' },
          back: { en: (s.synonyms || []).join(', '), hi: 'समानार्थी (Synonyms) · ' + (s.meaningHi || '') }
        }));
        const anList = (vault.antonyms || []).map((a, i) => ({
          id: 'fc-an-' + i,
          blob: a.word + ' ' + a.antWord + ' ' + a.meaningHi,
          front: { en: 'Opposite (Antonym) of: ' + a.word, hi: a.meaningHi || '' },
          back: { en: a.antWord, hi: (a.antMeaningHi || '') + (a.antPronHi ? ' (' + a.antPronHi + ')' : '') }
        }));
        const filtered = filterByKw(syList.concat(anList), (x) => x.blob);
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize);
        titleEn = 'Synonyms & Antonyms Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'समानार्थी व विलोम शब्द फ़्लैशकार्ड्स';
      } else if (chosenId === '__IDIOMS_PHRASES__') {
        const idItems = (vault.idioms || []).map((x, i) => ({
          id: 'fc-id-' + i,
          blob: x.en + ' ' + x.meaningHi,
          front: { en: 'Idiom: ' + x.en, hi: 'मुहावरे का अर्थ व प्रयोग सोचें' },
          back: { en: x.exampleEn || x.en, hi: x.meaningHi }
        }));
        const phItems = (vault.phrases || []).map((x, i) => ({
          id: 'fc-ph-' + i,
          blob: x.en + ' ' + x.meaningHi + ' ' + (x.category || ''),
          front: { en: x.en, hi: 'वाक्यांश (' + (x.category || 'Phrase') + ')' },
          back: { en: x.en, hi: x.meaningHi + (x.pronHi ? ' · ' + x.pronHi : '') }
        }));
        const filtered = filterByKw(idItems.concat(phItems), (x) => x.blob);
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize);
        titleEn = 'Idioms & Phrases Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'मुहावरे और दैनिक वाक्यांश फ़्लैशकार्ड्स';
      } else if (chosenId === '__GK__') {
        const filtered = filterByKw(gkList, (g) => g.qEn + ' ' + g.qHi + ' ' + g.aEn + ' ' + (g.cat || ''));
        totalPoolCount = filtered.length;
        cards = sampleArr(filtered, batchSize).map((g, i) => ({
          id: 'fc-gk-' + i,
          front: { en: g.qEn, hi: g.qHi },
          back: { en: g.aEn, hi: g.aHi + (g.cat ? ' [' + g.cat + ']' : '') }
        }));
        titleEn = 'General Knowledge Q&A Flashcards (' + cards.length + ' of ' + totalPoolCount.toLocaleString() + ')';
        titleHi = 'सामान्य ज्ञान (GK) फ़्लैशकार्ड्स';
      } else {
        const ch = await global.GrammarCurriculum.getChapterFull(chosenId);
        if (ch) {
          const filtered = filterByKw(ch.flashcards || [], (c) => (c.front.en + ' ' + c.front.hi + ' ' + c.back.en + ' ' + c.back.hi));
          totalPoolCount = filtered.length;
          cards = filtered;
          titleEn = ch.title.en + ' (' + cards.length + ' Cards)';
          titleHi = ch.title.hi;
        }
      }

      deckCard.appendChild(U.bilingualHeading('h2', { en: titleEn || 'Flashcards Deck', hi: titleHi || '' }));
      deckCard.appendChild(global.GrammarFlashcards.renderFlashcards(cards, chosenId.startsWith('ch-') ? chosenId : '', {}));
    }

    sel.addEventListener('change', () => {
      chosenId = sel.value;
      paintDeck(true);
    });
    sizeSel.addEventListener('change', () => {
      batchSize = Number(sizeSel.value) || 50;
      paintDeck(true);
    });
    kwIn.addEventListener('input', U.debounce(() => {
      searchKw = kwIn.value || '';
      paintDeck(false);
    }, 180));

    await paintDeck(false);
  }

  /* 5. Revision Zone */
  async function renderRevisionZone(container) {
    const U = global.GrammarUtils;
    const p = global.GrammarProgress.getProgress();
    const weak = global.GrammarProgress.getWeakChapters();
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    container.innerHTML = '';

    const head = U.el('div', { class: 'card' });
    head.appendChild(U.bilingualHeading('h1', { en: 'Revision & Error Notebook', hi: 'पुनरावृत्ति और त्रुटि पुस्तिका' }));
    head.appendChild(U.bilingualPair({
      en: 'Review tense comparisons, commonly confused structures, weak topics, due flashcards, and your personal error notebook.',
      hi: 'काल तुलना, भ्रमित करने वाले शब्द, कमज़ोर विषय, देय फ़्लैशकार्ड और अपनी गलतियों की पुस्तिका यहाँ दोहराएँ।'
    }));

    // Quick Revision Mode selector
    const modeRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;' });
    const modeMsg = U.el('div', { class: 'panel panel-tip', style: 'margin-top:12px;' });
    modeMsg.textContent = 'Select a quick revision focus: 5, 10, 15, or 30 minutes.';
    [
      [5, '5 minutes: Review up to 5 due flashcards & top 3 error items.'],
      [10, '10 minutes: Review 1 summary + 5 error items + tense comparison table.'],
      [15, '15 minutes: Revisit 1 weak chapter + redo its practice items.'],
      [30, '30 minutes: Full revision across 2 chapters, flashcards, and exam sheet.']
    ].forEach(([mins, plan]) => {
      modeRow.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-sm btn-outline',
        text: mins + ' Minutes Revision',
        onClick: () => {
          modeMsg.textContent = 'Suggested ' + mins + '-Minute Plan: ' + plan;
        }
      }));
    });
    head.appendChild(modeRow);
    head.appendChild(modeMsg);
    container.appendChild(head);

    // One-Click 10-Card Mixed Revision Deck (Due Flashcards + Errors + Bookmarks)
    const mixedRevCard = U.el('section', { class: 'card', id: 'rev-mixed-card', style: 'margin-top:16px;' });
    const mrHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' });
    mrHead.appendChild(U.bilingualHeading('h2', {
      en: 'One-Click Mixed Revision Session (10 Cards)',
      hi: '1-क्लिक मिश्रित पुनरावृत्ति सत्र (10 कार्ड)'
    }));
    const startMixedBtn = U.el('button', {
      type: 'button',
      id: 'rev-start-mixed-btn',
      class: 'btn btn-sm btn-primary',
      text: '▶ Start 10-Card Mixed Revision Deck'
    });
    mrHead.appendChild(startMixedBtn);
    mixedRevCard.appendChild(mrHead);
    mixedRevCard.appendChild(U.bilingualPair({
      en: 'Combines Due Flashcards, Error Notebook entries, and Starred Bookmarks into a fast interactive recall deck.',
      hi: 'देय फ़्लैशकार्ड, त्रुटि पुस्तिका और बुकमार्क को मिलाकर तुरंत 10 कार्डों का अभ्यास चलाएँ।'
    }, { noExpand: true }));
    const mixedMount = U.el('div', { id: 'rev-mixed-mount', style: 'margin-top:12px;' });
    mixedRevCard.appendChild(mixedMount);
    container.appendChild(mixedRevCard);

    if (global.GrammarPowerLab && global.GrammarPowerLab.renderUnifiedSrs10) {
      const srs10Host = U.el('div', { id: 'rev-unified-srs10-host' });
      global.GrammarPowerLab.renderUnifiedSrs10(srs10Host);
      container.appendChild(srs10Host);
    }

    startMixedBtn.addEventListener('click', async () => {
      mixedMount.innerHTML = '';
      const deck = [];
      const stagesMap = await global.GrammarCurriculum.loadAllStages();
      meta.chapters.forEach((chM) => {
        if (deck.length >= 5) return;
        const fullCh = stagesMap[String(chM.stage)] && stagesMap[String(chM.stage)][chM.id];
        if (fullCh && Array.isArray(fullCh.flashcards)) {
          fullCh.flashcards.forEach((fc) => {
            if (deck.length < 5 && global.GrammarProgress.isFlashcardDue(fc.id)) {
              deck.push({ tag: 'Due SRS', front: fc.front.en, frontHi: fc.front.hi, back: fc.back.en, backHi: fc.back.hi });
            }
          });
        }
      });
      (p.errorNotebook || []).slice(0, 3).forEach((err) => {
        deck.push({ tag: 'Error Fix', front: err.promptEn, frontHi: '', back: err.correctAnswer + (err.reasonEn ? ' — ' + err.reasonEn : ''), backHi: err.reasonHi || '' });
      });
      (p.bookmarks || []).slice(0, 3).forEach((bm) => {
        deck.push({ tag: 'Bookmark', front: bm.titleEn, frontHi: bm.titleHi, back: bm.titleHi || bm.titleEn, backHi: 'Saved bookmark' });
      });
      if (deck.length < 10) {
        meta.chapters.slice(0, 12).forEach((chM) => {
          if (deck.length >= 10) return;
          const fullCh = stagesMap[String(chM.stage)] && stagesMap[String(chM.stage)][chM.id];
          if (fullCh && fullCh.flashcards && fullCh.flashcards[0]) {
            const f0 = fullCh.flashcards[0];
            deck.push({ tag: 'Ch ' + chM.number, front: f0.front.en, frontHi: f0.front.hi, back: f0.back.en, backHi: f0.back.hi });
          }
        });
      }

      const items = deck.slice(0, 10);
      let idx = 0;
      let flipped = false;
      let gotIt = 0;

      function paintDeckCard() {
        mixedMount.innerHTML = '';
        if (idx >= items.length) {
          mixedMount.appendChild(U.semanticPanel('success',
            'Mixed Revision Complete! (' + gotIt + ' / ' + items.length + ' recalled)',
            'मिश्रित पुनरावृत्ति पूर्ण!',
            'check',
            U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '↻ Restart Deck', onClick: () => { idx = 0; gotIt = 0; flipped = false; paintDeckCard(); } })
          ));
          return;
        }
        const cur = items[idx];
        const cardBox = U.el('div', { class: 'subtopic-card' });
        cardBox.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; margin-bottom:8px;' }, [
          U.el('span', { class: 'badge badge-primary', text: 'Card ' + (idx + 1) + ' / ' + items.length + ' · ' + cur.tag }),
          U.el('span', { class: 'badge', text: 'Recalled: ' + gotIt })
        ]));
        cardBox.appendChild(U.bilingualHeading('h3', { en: cur.front, hi: cur.frontHi || '' }));
        if (flipped) {
          const ansBox = U.el('div', { class: 'semantic-box semantic-rule', style: 'margin-top:10px;' });
          ansBox.appendChild(U.bilingualPair({ en: cur.back, hi: cur.backHi || '' }, { noExpand: true }));
          cardBox.appendChild(ansBox);
          cardBox.appendChild(U.el('div', { style: 'display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;' }, [
            U.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: '✓ Got It!', onClick: () => { gotIt += 1; idx += 1; flipped = false; paintDeckCard(); } }),
            U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: '↻ Review Again Later', onClick: () => { idx += 1; flipped = false; paintDeckCard(); } })
          ]));
        } else {
          cardBox.appendChild(U.el('button', {
            type: 'button',
            id: 'rev-flip-btn',
            class: 'btn btn-sm btn-amber',
            style: 'margin-top:10px;',
            text: 'Show Answer / उत्तर देखें',
            onClick: () => { flipped = true; paintDeckCard(); }
          }));
        }
        mixedMount.appendChild(cardBox);
      }
      paintDeckCard();
    });

    // SRS Due Today Flashcards Section
    const dueList = global.GrammarProgress.getDueFlashcardsList();
    const srsCard = U.el('section', { class: 'card', style: 'margin-top:16px;' });
    srsCard.appendChild(U.bilingualHeading('h2', { en: 'Flashcards Due Today (SRS): ' + dueList.length, hi: 'आज दोहराने योग्य फ़्लैशकार्ड' }));
    if (!dueList.length) {
      srsCard.appendChild(U.bilingualPair({
        en: 'No flashcards are overdue right now! Mark cards "Review again" or "Not sure" while studying to schedule them here.',
        hi: 'अभी कोई देय फ़्लैशकार्ड नहीं है। अध्ययन के दौरान किसी कार्ड को "Review again" चिह्नित करने पर वह यहाँ दिखाई देगा।'
      }));
    } else {
      const stagesMap = await global.GrammarCurriculum.loadAllStages();
      const dueCardObjs = [];
      meta.chapters.forEach((chM) => {
        const fullCh = stagesMap[String(chM.stage)] && stagesMap[String(chM.stage)][chM.id];
        if (!fullCh || !Array.isArray(fullCh.flashcards)) return;
        fullCh.flashcards.forEach((fc) => {
          if (global.GrammarProgress.isFlashcardDue(fc.id)) {
            dueCardObjs.push(Object.assign({}, fc, { chapterId: chM.id }));
          }
        });
      });
      if (dueCardObjs.length) {
        srsCard.appendChild(global.GrammarFlashcards.renderFlashcards(dueCardObjs, '', { dueOnly: true }));
      }
    }
    container.appendChild(srsCard);

    // Expanded 4-Tab Quick Reference Cheat-Sheet Library
    const refCard = U.el('section', { class: 'card', id: 'rev-cheatsheet-card', style: 'margin-top:16px;' });
    refCard.appendChild(U.bilingualHeading('h2', { en: 'Expanded Cheat-Sheet Library (4 Grammar Tables)', hi: 'विस्तृत त्वरित संदर्भ तालिकाएँ (4 संदर्भ खंड)' }));
    const csTabs = U.el('div', { class: 'az-pill-bar', style: 'margin:10px 0;' });
    const csMount = U.el('div');
    const CHEAT_SHEETS = {
      tenses: {
        label: '12 Tenses Matrix',
        headers: ['Tense / काल', 'Helper / Rule', 'Hindi Cue / पहचान', 'Example'],
        rows: [
          ['Present Simple', 'V1 / V5 (+s/es), do/does', 'ता है / ती है / ते हैं', 'She reads daily.'],
          ['Present Continuous', 'is / am / are + V-ing', 'रहा है / रही है', 'They are studying.'],
          ['Present Perfect', 'has / have + V3', 'चुका है / लिया है', 'I have finished work.'],
          ['Present Perf. Cont.', 'has/have been + V-ing + since/for', 'से रहा है (समय)', 'He has been reading since 8 AM.'],
          ['Past Simple', 'V2 / did + V1', 'आ / ई / ए / था', 'We visited Jaipur.'],
          ['Future Simple', 'will / shall + V1', 'गा / गी / गे', 'You will succeed.']
        ]
      },
      prepositions: {
        label: 'Confused Prepositions',
        headers: ['Pair / शब्द', 'Difference (EN)', 'अंतर (HI)', 'Example'],
        rows: [
          ['in vs into', 'in = inside at rest; into = motion inward', 'in = भीतर स्थिर; into = बाहर से भीतर गति', 'He jumped into the river.'],
          ['on vs upon', 'on = surface contact; upon = moving onto', 'on = सतह पर; upon = छलाँग/गति से ऊपर', 'Cat sprang upon the table.'],
          ['between vs among', 'between = two/distinct; among = group 3+', 'between = दो के बीच; among = तीन से अधिक', 'Divide sweets among friends.'],
          ['since vs for', 'since = starting time; for = total duration', 'since = निश्चित समय; for = अवधि', 'since Monday / for 5 days.'],
          ['beside vs besides', 'beside = next to; besides = in addition to', 'beside = बगल में; besides = के अतिरिक्त', 'Sit beside me.'],
          ['by vs with', 'by = doer/agent; with = tool/instrument', 'by = कर्ता द्वारा; with = औज़ार/साधन से', 'Cut with a knife by Ravi.']
        ]
      },
      modals: {
        label: 'Modal Verbs Chart',
        headers: ['Modal', 'Primary Use (EN)', 'हिंदी अर्थ व प्रयोग', 'Example'],
        rows: [
          ['can / could', 'Ability / Polite Past Request', 'सकता है / विनम्र अनुरोध', 'Could you pass the pen?'],
          ['may / might', 'Permission / Possibility', 'अनुमति / हल्की संभावना', 'It might rain tonight.'],
          ['should / ought to', 'Advice / Moral Duty', 'चाहिए (सलाह या कर्तव्य)', 'We should respect elders.'],
          ['must', 'Strong Obligation / Certainty', 'अवश्य चाहिए / पक्का निष्कर्ष', 'You must wear a helmet.'],
          ['would rather', 'Preference', 'अधिक पसंद करना', 'I would rather read now.']
        ]
      },
      irregulars: {
        label: 'Top Irregular Verbs',
        headers: ['V1 (Base)', 'V2 (Past)', 'V3 (Participle)', 'Hindi Meaning'],
        rows: [
          ['go', 'went', 'gone', 'जाना'],
          ['write', 'wrote', 'written', 'लिखना'],
          ['speak', 'spoke', 'spoken', 'बोलना'],
          ['know', 'knew', 'known', 'जानना'],
          ['choose', 'chose', 'chosen', 'चुनना'],
          ['bring', 'brought', 'brought', 'लाना'],
          ['catch', 'caught', 'caught', 'पकड़ना']
        ]
      }
    };

    let activeCs = 'tenses';
    function paintCheatSheet() {
      csTabs.querySelectorAll('.az-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.csKey === activeCs));
      const spec = CHEAT_SHEETS[activeCs];
      csMount.innerHTML = '';
      const tblWrap = U.el('div', { class: 'table-wrap' });
      const tbl = U.el('table', { class: 'grammar-table' });
      const thead = U.el('thead', {}, U.el('tr', {}, spec.headers.concat(['Listen']).map((h) => U.el('th', { text: h }))));
      const tbody = U.el('tbody');
      spec.rows.forEach((r) => {
        const tr = U.el('tr');
        r.forEach((cell) => tr.appendChild(U.el('td', { text: cell })));
        tr.appendChild(U.el('td', {}, [U.createBilingualAudioCell(r.join('. '), '')]));
        tbody.appendChild(tr);
      });
      tbl.appendChild(thead);
      tbl.appendChild(tbody);
      tblWrap.appendChild(tbl);
      csMount.appendChild(tblWrap);
    }
    Object.keys(CHEAT_SHEETS).forEach((k) => {
      const b = U.el('button', { type: 'button', class: 'az-pill' + (k === activeCs ? ' is-active' : ''), 'data-cs-key': k, text: CHEAT_SHEETS[k].label });
      b.addEventListener('click', () => { activeCs = k; paintCheatSheet(); });
      csTabs.appendChild(b);
    });
    refCard.appendChild(csTabs);
    refCard.appendChild(csMount);
    paintCheatSheet();
    container.appendChild(refCard);

    // Error Notebook + Search, Filter, Print Mistake Sheet + "Fix My Past Mistakes" Auto Re-Test Mode
    const errCard = U.el('section', { class: 'card', id: 'rev-error-notebook-card', style: 'margin-top:16px;' });
    const errHeadRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;' });
    errHeadRow.appendChild(U.bilingualHeading('h2', { en: 'Error Notebook (' + p.errorNotebook.length + ')', hi: 'मेरी त्रुटि पुस्तिका व सुधार अभ्यास' }));
    const errBtns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
    if (p.errorNotebook.length) {
      errBtns.appendChild(U.el('button', {
        type: 'button',
        id: 'rev-recovery-btn',
        class: 'btn btn-sm btn-amber',
        text: '🔁 Fix My Past Mistakes Quiz (' + p.errorNotebook.length + ')'
      }));
      errBtns.appendChild(U.el('button', {
        type: 'button',
        id: 'rev-print-errors-btn',
        class: 'btn btn-sm btn-outline',
        text: '🖨 Print Mistakes Sheet'
      }));
      errBtns.appendChild(U.el('button', {
        type: 'button',
        id: 'rev-clear-errors-btn',
        class: 'btn btn-sm btn-outline',
        text: '🗑️ Clear All'
      }));
    }
    errHeadRow.appendChild(errBtns);
    errCard.appendChild(errHeadRow);

    const errFilterRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
    const errSearchIn = U.el('input', { type: 'search', id: 'rev-error-search', class: 'input-field', style: 'max-width:260px;', placeholder: 'Search errors / त्रुटि खोजें...' });
    errFilterRow.appendChild(errSearchIn);
    if (p.errorNotebook.length) errCard.appendChild(errFilterRow);

    const recMount = U.el('div', { id: 'rev-recovery-mount', style: 'margin-bottom:10px;' });
    const errListMount = U.el('div', { id: 'rev-error-list-mount' });
    errCard.appendChild(recMount);
    errCard.appendChild(errListMount);

    if (p.errorNotebook.length) {
      const prBtn = errHeadRow.querySelector('#rev-print-errors-btn');
      if (prBtn) {
        prBtn.addEventListener('click', () => {
          U.openPrintableWorksheet && U.openPrintableWorksheet({
            en: 'My Mistake Revision Sheet (' + p.errorNotebook.length + ')',
            hi: 'मेरी त्रुटियों का अभ्यास पत्र'
          }, p.errorNotebook.slice(0, 30).map((e) => ({
            promptEn: e.promptEn,
            promptHi: e.reasonHi || '',
            answer: e.correctAnswer,
            noteHi: e.reasonEn || ''
          })));
        });
      }
      const clrBtn = errHeadRow.querySelector('#rev-clear-errors-btn');
      if (clrBtn) {
        clrBtn.addEventListener('click', () => {
          global.GrammarStorage.update((st) => { st.progress.errorNotebook = []; });
          U.toast('Error Notebook cleared!', 'info');
          renderRevisionZone(container);
        });
      }
    }

    if (p.errorNotebook.length) {
      const rBtn = errHeadRow.querySelector('#rev-recovery-btn');
      rBtn.addEventListener('click', () => {
        const errItems = (global.GrammarProgress.getProgress().errorNotebook || []).slice(0, 10);
        let rIdx = 0;
        let recovered = 0;
        function paintRec() {
          recMount.innerHTML = '';
          if (rIdx >= errItems.length) {
            recMount.appendChild(U.semanticPanel('success', 'Mistake Recovery Complete (' + recovered + ' Mastered!)', 'त्रुटि सुधार सत्र पूर्ण!', 'check', U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: 'Refresh List', onClick: () => renderRevisionZone(container) })));
            return;
          }
          const cur = errItems[rIdx];
          const box = U.el('div', { class: 'subtopic-card', style: 'border-left:4px solid var(--amber-cta);' });
          box.appendChild(U.el('div', { class: 'badge badge-warn', style: 'margin-bottom:6px;', text: 'Mistake ' + (rIdx + 1) + ' / ' + errItems.length }));
          box.appendChild(U.el('p', { style: 'font-weight:700; margin:0 0 6px;', text: cur.promptEn }));
          const inp = U.el('input', { type: 'text', id: 'rev-rec-input', class: 'input-field', placeholder: 'Type the correct answer...' });
          const fb = U.el('div', { style: 'margin-top:6px; font-size:0.84rem;' });
          const act = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;' }, [
            U.el('button', {
              type: 'button',
              id: 'rev-rec-check-btn',
              class: 'btn btn-xs btn-primary',
              text: 'Check & Mark Mastered ✓',
              onClick: () => {
                const ok = U.normalizeAnswer(inp.value) === U.normalizeAnswer(cur.correctAnswer);
                if (ok) {
                  recovered += 1;
                  global.GrammarProgress.removeErrorEntry(cur.id);
                  fb.style.color = 'var(--success-text)';
                  fb.textContent = '✓ Mastered & cleared from Error Notebook! (' + cur.correctAnswer + ')';
                } else {
                  fb.style.color = 'var(--error-text)';
                  fb.textContent = '✗ Correct Answer: ' + cur.correctAnswer + (cur.reasonHi ? ' — ' + cur.reasonHi : '');
                }
              }
            }),
            U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: 'Next →', onClick: () => { rIdx += 1; paintRec(); } })
          ]);
          box.appendChild(inp);
          box.appendChild(act);
          box.appendChild(fb);
          recMount.appendChild(box);
        }
        paintRec();
      });
    }
    function paintErrorList() {
      errListMount.innerHTML = '';
      const q = (errSearchIn.value || '').trim().toLowerCase();
      const filtered = p.errorNotebook.filter((e) => !q || (String(e.promptEn) + ' ' + String(e.correctAnswer) + ' ' + String(e.reasonHi)).toLowerCase().includes(q));
      if (!filtered.length) {
        errListMount.appendChild(U.bilingualPair({ en: 'No recorded errors matching filter! Missed quiz items will automatically appear here.', hi: 'कोई दर्ज त्रुटि नहीं मिली!' }));
        return;
      }
      filtered.slice(0, 25).forEach((entry) => {
        const box = U.el('div', { class: 'panel panel-mistake' });
        box.appendChild(U.el('p', {}, [U.el('strong', { text: entry.promptEn })]));
        box.appendChild(U.el('p', {}, [U.el('strong', { text: 'Your answer: ' }), entry.userAnswer, '  |  ', U.el('strong', { text: 'Correct: ' }), entry.correctAnswer]));
        box.appendChild(U.bilingualPair({ en: entry.reasonEn, hi: entry.reasonHi }));
        const row = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:8px;' });
        row.appendChild(U.createBilingualAudioCell(entry.promptEn + ' Correct: ' + entry.correctAnswer, entry.reasonHi || ''));
        row.appendChild(U.el('a', { href: '#/chapter/' + entry.chapterId, class: 'btn btn-sm btn-outline', text: 'Open Chapter' }));
        row.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm btn-outline',
          text: 'Mark Resolved / हटाएँ',
          onClick: () => {
            global.GrammarProgress.removeErrorEntry(entry.id);
            renderRevisionZone(container);
          }
        }));
        box.appendChild(row);
        errListMount.appendChild(box);
      });
    }
    errSearchIn.addEventListener('input', U.debounce(paintErrorList, 140));
    paintErrorList();
    container.appendChild(errCard);

    // Weak Topics
    const weakCard = U.el('section', { class: 'card', style: 'margin-top:16px;' });
    weakCard.appendChild(U.bilingualHeading('h2', { en: 'Weak Topics Needing Review', hi: 'सुधार के लिए सुझावित विषय' }));
    if (!weak.length) {
      weakCard.appendChild(U.bilingualPair({ en: 'No weak topics flagged yet.', hi: 'अभी कोई कमज़ोर विषय चिह्नित नहीं हुआ है।' }));
    } else {
      weak.forEach((w) => {
        const cm = meta.chapters.find((c) => c.id === w.chapterId);
        if (cm) {
          weakCard.appendChild(U.el('div', { class: 'subtopic-card' }, [
            U.bilingualHeading('h4', cm.title),
            U.el('p', { text: 'Accuracy: ' + w.accuracy + '% (' + w.attempts + ' attempts)' }),
            U.el('a', { href: '#/chapter/' + cm.id, class: 'btn btn-sm btn-primary', text: 'Revise Chapter' })
          ]));
        }
      });
    }
    container.appendChild(weakCard);
  }

  /* 6. Progress Page (Stage Mastery Bars, High-Scores & Printable Bilingual Certificates) */
  function renderProgressPage(container) {
    const U = global.GrammarUtils;
    const stats = global.GrammarProgress.getOverallStats();
    const p = global.GrammarProgress.getProgress();
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const xpInfo = global.GrammarProgress.getXpProfile ? global.GrammarProgress.getXpProfile() : { xp: 0, rank: { icon: '🌱', title: 'Seed Learner', hi: 'अंकुर शिक्षार्थी' }, pctToNext: 0 };
    const studentName = ((global.GrammarSettings && global.GrammarSettings.getSettings().studentName) || '').trim();
    container.innerHTML = '';

    function openCertificateModal(certTitleEn, certTitleHi, detailEn, detailHi) {
      let certStyle = 'royal';
      const certShell = U.el('div');
      const styleRow = U.el('div', { class: 'az-pill-bar no-print', style: 'justify-content:center; margin-bottom:10px;' });
      const body = U.el('div');

      function paintCert() {
        const STYLES = {
          royal: { border: '#1D4ED8', bg: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)', acc: '#1D4ED8', txt: '#0F172A' },
          gold: { border: '#D97706', bg: 'linear-gradient(135deg,#FEF3C7,#FDE68A)', acc: '#B45309', txt: '#422006' },
          emerald: { border: '#059669', bg: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)', acc: '#047857', txt: '#064E3B' }
        };
        const st = STYLES[certStyle];
        body.style.cssText = 'border:4px double ' + st.border + '; border-radius:12px; padding:20px; text-align:center; background:' + st.bg + '; color:' + st.txt + ';';
        body.innerHTML = '';
        body.appendChild(U.el('div', { style: 'font-size:0.8rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:' + st.acc + '; margin-bottom:6px;', text: 'GRAMMARSIMULATOR STUDIO · CERTIFICATE OF ACHIEVEMENT' }));
        if (studentName) {
          body.appendChild(U.el('div', { style: 'font-size:1.15rem; font-weight:900; color:' + st.acc + '; margin-bottom:4px;', text: 'Awarded to: ' + studentName }));
        }
        body.appendChild(U.bilingualHeading('h2', { en: certTitleEn, hi: certTitleHi }));
        body.appendChild(U.bilingualPair({ en: detailEn, hi: detailHi }, { noExpand: true }));
        body.appendChild(U.el('div', { style: 'margin-top:14px; font-size:0.85rem;', text: 'Completed Chapters: ' + stats.completed + ' / ' + stats.totalChapters + ' · Accuracy: ' + stats.accuracy + '% · Rank: ' + xpInfo.rank.icon + ' ' + xpInfo.rank.title + ' (' + xpInfo.xp + ' XP) · Date: ' + new Date().toLocaleDateString() }));
        body.appendChild(U.el('div', { class: 'worksheet-answer-key', style: 'margin-top:14px; font-size:0.82rem; opacity:0.85;', text: 'Verified offline in GrammarSimulator Studio — Bilingual English Grammar (Developer: RAJ KUMAR).' }));
      }
      [['royal', '🔵 Royal Blue'], ['gold', '🟡 Gold Classic'], ['emerald', '🟢 Emerald']].forEach(([sid, slbl]) => {
        const sb = U.el('button', { type: 'button', class: 'az-pill' + (certStyle === sid ? ' is-active' : ''), text: slbl });
        sb.addEventListener('click', () => {
          certStyle = sid;
          styleRow.querySelectorAll('.az-pill').forEach((x) => x.classList.remove('is-active'));
          sb.classList.add('is-active');
          paintCert();
        });
        styleRow.appendChild(sb);
      });
      paintCert();
      certShell.appendChild(styleRow);
      certShell.appendChild(body);

      U.showModal(
        { en: 'Bilingual Achievement Certificate', hi: 'द्विभाषी उपलब्धि प्रमाण-पत्र' },
        certShell,
        [
          {
            label: '🖨 Print / Save Certificate',
            className: 'btn-primary',
            close: false,
            onClick: () => {
              document.body.classList.add('is-printing-worksheet');
              setTimeout(() => {
                window.print();
                document.body.classList.remove('is-printing-worksheet');
              }, 80);
            }
          },
          { label: 'Close / बंद करें', className: 'btn-outline' }
        ]
      );
    }

    const card = U.el('section', { class: 'card' });
    const topBar = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
    topBar.appendChild(U.bilingualHeading('h1', { en: 'Your Learning Progress & Milestones', hi: 'आपकी अध्ययन प्रगति व उपलब्धियाँ' }));
    const progActions = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
      U.el('button', {
        type: 'button',
        id: 'progress-download-png-btn',
        class: 'btn btn-sm btn-primary no-print',
        text: '🖼️ Download Report Card (.png)'
      }),
      U.el('button', {
        type: 'button',
        id: 'progress-share-btn',
        class: 'btn btn-sm btn-outline no-print',
        text: '📤 Share Progress'
      }),
      U.el('button', {
        type: 'button',
        id: 'progress-print-cert-btn',
        class: 'btn btn-sm btn-amber no-print',
        text: '🏅 Print Progress Certificate / प्रमाण-पत्र'
      })
    ]);
    topBar.appendChild(progActions);
    card.appendChild(topBar);

    topBar.querySelector('#progress-share-btn').addEventListener('click', () => {
      const shareMsg = 'GrammarSimulator Studio Progress' + (studentName ? (' (' + studentName + ')') : '') + ': ' +
        stats.completed + '/' + stats.totalChapters + ' Chapters (' + stats.pct + '%), Accuracy ' + stats.accuracy + '%, Streak ' + stats.streak + ' day(s), Rank ' + xpInfo.rank.title + ' (' + xpInfo.xp + ' XP)!';
      if (U.shareContent) U.shareContent('GrammarSimulator Progress', shareMsg);
    });

    topBar.querySelector('#progress-download-png-btn').addEventListener('click', () => {
      try {
        const cvs = document.createElement('canvas');
        cvs.width = 1080;
        cvs.height = 600;
        const ctx = cvs.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 1080, 600);
        grad.addColorStop(0, '#0B2152');
        grad.addColorStop(1, '#1D4ED8');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 600);

        ctx.fillStyle = '#FBBF24';
        ctx.fillRect(0, 0, 1080, 14);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('GrammarSimulator Studio — Official Progress Report Card', 56, 86);
        ctx.font = '24px sans-serif';
        ctx.fillStyle = '#DBEAFE';
        ctx.fillText((studentName ? ('Learner: ' + studentName + ' · ') : '') + 'Rank: ' + xpInfo.rank.title + ' (' + xpInfo.xp + ' XP) · Date: ' + new Date().toLocaleDateString(), 56, 128);

        const boxes = [
          { lbl: 'Chapters Completed', val: stats.completed + ' / ' + stats.totalChapters + ' (' + stats.pct + '%)' },
          { lbl: 'Quiz Accuracy', val: stats.accuracy + '% (' + stats.totalCorrect + '/' + stats.totalAttempts + ')' },
          { lbl: 'Current Band & Streak', val: 'Band ' + stats.currentBand + ' · ' + stats.streak + ' Day(s)' },
          { lbl: 'Learning Streak Days', val: p.studyDays.length + ' Active Days' }
        ];
        boxes.forEach((bx, bi) => {
          const x = 56 + (bi % 2) * 496;
          const y = 175 + Math.floor(bi / 2) * 165;
          ctx.fillStyle = 'rgba(255,255,255,0.13)';
          ctx.fillRect(x, y, 472, 138);
          ctx.strokeStyle = '#93C5FD';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 472, 138);
          ctx.fillStyle = '#FBBF24';
          ctx.font = '22px sans-serif';
          ctx.fillText(bx.lbl, x + 24, y + 46);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 34px sans-serif';
          ctx.fillText(bx.val, x + 24, y + 100);
        });

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '20px sans-serif';
        ctx.fillText('87,553+ Vocab · 7,404+ Tenses · 21,600+ GK · 75 Chapters · Developer: RAJ KUMAR', 56, 548);

        const pngUrl = cvs.toDataURL('image/png');
        U.downloadDataUrl('grammarsimulator-report-card.png', pngUrl, 'image/png');

        const preview = U.el('div', { id: 'png-report-preview', style: 'text-align:center;' }, [
          U.el('img', { src: pngUrl, alt: 'Progress Report Card PNG', style: 'max-width:100%; border-radius:10px; border:1px solid var(--border-subtle);' })
        ]);
        U.showModal({ en: 'Report Card Downloaded (.png)', hi: 'प्रगति रिपोर्ट कार्ड (.png) डाउनलोड हो गया' }, preview, [{ label: 'Close / बंद करें', className: 'btn-primary' }]);
      } catch (e) {
        U.toast('Could not generate PNG card on this device.', 'warn');
      }
    });

    topBar.querySelector('#progress-print-cert-btn').addEventListener('click', () => {
      openCertificateModal(
        'GrammarSimulator Progress Milestone Certificate',
        'GrammarSimulator अध्ययन प्रगति प्रमाण-पत्र',
        'This certifies dedicated bilingual study across GrammarSimulator (Stages 0–5, Tenses, Vocabulary Vault, and General Knowledge).',
        'यह प्रमाणित करता है कि शिक्षार्थी ने GrammarSimulator में नियमित अंग्रेज़ी–हिंदी व्याकरण अभ्यास पूर्ण किया है।'
      );
    });

    const kpiStrip = U.el('div', { class: 'cur-mastery-strip', style: 'margin-bottom:14px;' }, [
      U.el('div', { class: 'cur-stat-tile' }, [
        U.el('span', { class: 'cur-stat-val', text: stats.completed + ' / ' + stats.totalChapters + ' (' + stats.pct + '%)' }),
        U.el('span', { class: 'cur-stat-lbl', text: 'Chapters Mastered / पूर्ण अध्याय' })
      ]),
      U.el('div', { class: 'cur-stat-tile' }, [
        U.el('span', { class: 'cur-stat-val', text: stats.accuracy + '%' }),
        U.el('span', { class: 'cur-stat-lbl', text: 'Overall Accuracy (' + stats.totalCorrect + '/' + stats.totalAttempts + ')' })
      ]),
      U.el('div', { class: 'cur-stat-tile' }, [
        U.el('span', { class: 'cur-stat-val', text: stats.streak + ' day(s)' }),
        U.el('span', { class: 'cur-stat-lbl', text: 'Gentle Streak (' + p.studyDays.length + ' active days)' })
      ]),
      U.el('div', { class: 'cur-stat-tile' }, [
        U.el('span', { class: 'cur-stat-val', text: String(Object.keys(p.highScores || {}).length) }),
        U.el('span', { class: 'cur-stat-lbl', text: 'Games With Saved Records' })
      ])
    ]);
    card.appendChild(kpiStrip);

    // Full Analytics Charts Card (Day | Week | Month | Year + Sort + Stacked Bar / Donut / Dual Trend)
    const chartSection = U.el('div', { id: 'progress-analytics-suite', style: 'margin-bottom:18px; padding:14px; border-radius:12px; border:1px solid var(--border-subtle); background:var(--bg-surface-2);' });
    let pagePeriod = 'week';
    let pageSort = 'default';

    const suiteHead = U.el('div', { class: 'prog-filter-bar', style: 'margin-bottom:12px;' }, [
      U.bilingualHeading('h2', {
        en: 'Visual Activity Analytics (Day · Week · Month · Year)',
        hi: 'दैनिक, साप्ताहिक, मासिक व वार्षिक प्रगति ग्राफ़'
      }),
      U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' })
    ]);
    const controlsWrap = suiteHead.lastChild;
    const pTabs = U.el('div', { class: 'prog-period-tabs', role: 'group', 'aria-label': 'Analytics timeframe' });
    [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']].forEach(([pid, plbl]) => {
      const b = U.el('button', {
        type: 'button',
        class: 'prog-period-btn' + (pid === pagePeriod ? ' is-active' : ''),
        'data-suite-period': pid,
        text: plbl
      });
      b.addEventListener('click', () => {
        pagePeriod = pid;
        pTabs.querySelectorAll('.prog-period-btn').forEach((el) => el.classList.toggle('is-active', el.dataset.suitePeriod === pid));
        renderAnalyticsSuite();
      });
      pTabs.appendChild(b);
    });
    const pSortSel = U.el('select', { class: 'prog-sort-select', 'aria-label': 'Sort analytics data' }, [
      U.el('option', { value: 'default', text: 'Sort: Chronological' }),
      U.el('option', { value: 'desc', text: 'Sort: Highest ↓' }),
      U.el('option', { value: 'asc', text: 'Sort: Lowest ↑' }),
      U.el('option', { value: 'active', text: 'Sort: Active Only' })
    ]);
    pSortSel.addEventListener('change', () => {
      pageSort = pSortSel.value;
      renderAnalyticsSuite();
    });
    controlsWrap.appendChild(pTabs);
    controlsWrap.appendChild(pSortSel);
    chartSection.appendChild(suiteHead);

    const chartGrid = U.el('div', { class: 'grid-3', id: 'progress-charts-grid', style: 'gap:12px;' });
    chartSection.appendChild(chartGrid);

    function renderAnalyticsSuite() {
      const series = global.GrammarProgress.getAnalyticsSeries
        ? global.GrammarProgress.getAnalyticsSeries(pagePeriod, pageSort)
        : { buckets: [], totals: { total: 0 }, categories: [], accuracy: stats.accuracy, completionPct: stats.pct };
      chartGrid.innerHTML = '';

      const box1 = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
      box1.appendChild(U.el('strong', { style: 'display:block; font-size:0.84rem; margin-bottom:6px;', text: '📊 Module Activity Stacked Bars' }));
      box1.innerHTML += buildStackedBarSvg(series) +
        '<div class="prog-chart-legend" style="margin-top:4px;"><span class="prog-chart-chip"><span class="legend-dot" style="background:#0EA5E9;"></span>Grammar</span><span class="prog-chart-chip"><span class="legend-dot" style="background:#A855F7;"></span>Tenses</span><span class="prog-chart-chip"><span class="legend-dot" style="background:#14B8A6;"></span>Vocab</span><span class="prog-chart-chip"><span class="legend-dot" style="background:#F97316;"></span>GK</span></div>';
      chartGrid.appendChild(box1);

      const box2 = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
      box2.appendChild(U.el('strong', { style: 'display:block; font-size:0.84rem; margin-bottom:6px;', text: '🍩 Subject Distribution Donut' }));
      const dWrap = U.el('div', { class: 'prog-donut-wrap' });
      dWrap.innerHTML = buildDonutSvg(series);
      const dList = U.el('div', { class: 'progress-legend-list', style: 'flex:1; border-top:none; padding-top:0;' });
      series.categories.forEach((c) => {
        dList.appendChild(U.el('div', { class: 'progress-legend-row' }, [
          U.el('span', { class: 'legend-dot-label' }, [
            U.el('span', { class: 'legend-dot', style: 'background:' + c.color }),
            document.createTextNode(c.labelEn)
          ]),
          U.el('strong', { text: String(c.val) })
        ]));
      });
      dWrap.appendChild(dList);
      box2.appendChild(dWrap);
      chartGrid.appendChild(box2);

      const box3 = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
      box3.appendChild(U.el('strong', { style: 'display:block; font-size:0.84rem; margin-bottom:6px;', text: '📈 Activity & Accuracy Trend' }));
      box3.innerHTML += buildDualLineSvg(series) +
        '<div class="prog-chart-legend" style="margin-top:4px;"><span class="prog-chart-chip"><span class="legend-dot" style="background:#10B981;"></span>Volume</span><span class="prog-chart-chip"><span class="legend-dot" style="background:#3B82F6;"></span>Accuracy %</span></div>';
      chartGrid.appendChild(box3);
    }

    renderAnalyticsSuite();
    card.appendChild(chartSection);

    // XP Rank Progress Roadmap + 90-Day Activity Calendar Heatmap
    const rankBox = U.el('div', { id: 'progress-rank-roadmap', class: 'subtopic-card', style: 'margin-bottom:16px;' }, [
      U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;' }, [
        U.el('strong', { text: xpInfo.rank.icon + ' Current Rank: ' + xpInfo.rank.title + ' (' + xpInfo.xp + ' XP)' }),
        U.el('span', { class: 'badge badge-primary', text: xpInfo.nextRank ? ('Next: ' + xpInfo.nextRank.icon + ' ' + xpInfo.nextRank.title + ' (' + xpInfo.pctToNext + '%)') : '👑 Max Rank Achieved!' })
      ]),
      U.el('div', { class: 'progress-track' }, [
        U.el('div', { class: 'progress-fill', style: 'width:' + (xpInfo.pctToNext || 0) + '%' })
      ])
    ]);
    card.appendChild(rankBox);

    if (global.GrammarProgress && global.GrammarProgress.get90DayCalendar) {
      const calDays = global.GrammarProgress.get90DayCalendar();
      const calCard = U.el('div', { id: 'progress-90day-heatmap', class: 'subtopic-card', style: 'margin-bottom:16px;' });
      calCard.appendChild(U.bilingualHeading('h2', {
        en: '90-Day Study Activity Calendar (GitHub Heatmap)',
        hi: '90-दिवसीय दैनिक अध्ययन कैलेंडर हीटमैप'
      }));
      const calGrid = U.el('div', { class: 'cal-90-grid' });
      calDays.forEach((d) => {
        calGrid.appendChild(U.el('span', {
          class: 'cal-90-cell' + (d.level > 0 ? (' lvl-' + d.level) : ''),
          title: d.iso + ': ' + d.count + ' action(s)'
        }));
      });
      calCard.appendChild(calGrid);
      card.appendChild(calCard);
    }

    // Stage 0-5 Visual Mastery Bars
    card.appendChild(U.bilingualHeading('h2', { en: 'Stage 0–5 Visual Mastery', hi: 'चरण 0–5 प्रगति पट्टी' }));
    const stageBars = U.el('div', { id: 'progress-stage-bars', style: 'display:flex; flex-direction:column; gap:10px; margin:10px 0 16px;' });
    meta.stages.forEach((st) => {
      const stChs = meta.chapters.filter((c) => c.stage === st.id);
      const done = stChs.filter((c) => p.completedChapters.includes(c.id)).length;
      const pct = stChs.length ? Math.round((done / stChs.length) * 100) : 0;
      const row = U.el('div', { class: 'subtopic-card', style: 'margin-bottom:0;' });
      const rHead = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;' }, [
        U.el('strong', { text: 'Stage ' + st.id + ': ' + st.title.en + ' (' + done + '/' + stChs.length + ' · ' + pct + '%)' }),
        done === stChs.length && stChs.length > 0
          ? U.el('button', {
              type: 'button',
              class: 'btn btn-xs btn-amber',
              text: '🏆 Print Stage ' + st.id + ' Certificate',
              onClick: () => openCertificateModal(
                'Stage ' + st.id + ' Mastery: ' + st.title.en,
                'चरण ' + st.id + ' पूर्णता प्रमाण-पत्र: ' + st.title.hi,
                'Awarded for completing all ' + stChs.length + ' chapters in Stage ' + st.id + '!',
                'चरण ' + st.id + ' के सभी ' + stChs.length + ' अध्याय सफलतापूर्वक पूर्ण करने पर!'
              )
            })
          : U.el('a', { href: '#/curriculum?stage=' + st.id, class: 'btn btn-xs btn-outline', text: 'Continue Stage ' + st.id + ' →' })
      ]);
      const trk = U.el('div', { class: 'progress-track' }, [
        U.el('div', { class: 'progress-fill', style: 'width:' + pct + '%' })
      ]);
      row.appendChild(rHead);
      row.appendChild(trk);
      stageBars.appendChild(row);
    });
    card.appendChild(stageBars);
    container.appendChild(card);

    // Achievement Trophies Grid (8 Milestones)
    // Topic-Wise Accuracy Heatmap & Practice Weakest Topic
    if (global.GrammarProgress && global.GrammarProgress.getTopicAccuracyStats) {
      const topicStats = global.GrammarProgress.getTopicAccuracyStats();
      const heatCard = U.el('section', { class: 'card', id: 'progress-topic-heatmap', style: 'margin-top:16px;' });
      const tested = topicStats.filter((x) => x.pct !== null).sort((a, b) => a.pct - b.pct);
      const weakest = tested[0] || topicStats[1];
      const hTop = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;' });
      hTop.appendChild(U.bilingualHeading('h2', {
        en: 'Topic-Wise Accuracy Heatmap (Grammar Skill Radar)',
        hi: 'विषय-वार सटीकता हीटमैप (मज़बूत बनाम कमज़ोर विषय)'
      }));
      hTop.appendChild(U.el('a', {
        href: '#/practice?chapter=' + weakest.chapterId,
        id: 'practice-weakest-btn',
        class: 'btn btn-sm btn-amber',
        text: '⚡ Practice Weakest: ' + weakest.labelEn + ' →'
      }));
      heatCard.appendChild(hTop);

      const hGrid = U.el('div', { class: 'grid-2', style: 'gap:10px;' });
      topicStats.forEach((tp) => {
        const bgTone = tp.pct === null ? 'var(--bg-surface-2)' : (tp.pct >= 80 ? 'var(--success-bg)' : (tp.pct >= 55 ? 'var(--warn-bg)' : 'var(--error-bg)'));
        const borderTone = tp.pct === null ? 'var(--border-subtle)' : (tp.pct >= 80 ? 'var(--success-border)' : (tp.pct >= 55 ? 'var(--warn-border)' : 'var(--error-border)'));
        const tile = U.el('div', {
          class: 'subtopic-card',
          style: 'margin:0; background:' + bgTone + '; border-left:4px solid ' + borderTone + ';'
        }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:6px;' }, [
            U.el('strong', { style: 'font-size:0.88rem;', text: tp.labelEn }),
            U.el('span', { class: 'badge ' + (tp.pct !== null && tp.pct >= 80 ? 'badge-success' : 'badge-primary'), text: tp.pct === null ? 'Not tested' : (tp.pct + '% (' + tp.correct + '/' + tp.attempts + ')') })
          ]),
          U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-secondary); margin-top:2px;', text: tp.labelHi }),
          U.el('div', { style: 'margin-top:6px;' }, [
            U.el('a', { href: '#/practice?chapter=' + tp.chapterId, style: 'font-size:0.76rem; font-weight:700;', text: 'Practice Topic →' })
          ])
        ]);
        hGrid.appendChild(tile);
      });
      heatCard.appendChild(hGrid);
      container.appendChild(heatCard);

      // Weekly Study Summary Share Card (WhatsApp / Email / Copy) + Streak Rescue 5-Q Challenge
      const weeklyCard = U.el('section', { class: 'card', id: 'progress-weekly-share-card', style: 'margin-top:16px; border-top:4px solid #10B981;' });
      weeklyCard.appendChild(U.bilingualHeading('h2', {
        en: 'Weekly Study Report & Streak Rescue Challenge',
        hi: 'साप्ताहिक प्रगति शेयर (WhatsApp / Email) और स्ट्रीक रेस्क्यू क्विज़'
      }));
      const weakName = weakest ? weakest.labelEn : 'Tenses';
      const studentLbl = (global.GrammarSettings && global.GrammarSettings.getSettings().studentName) || 'Student';
      const weeklyText = [
        '📚 GrammarSimulator Weekly Report — ' + studentLbl,
        '• Chapters Completed: ' + stats.completed + ' / ' + stats.totalChapters + ' (' + stats.pct + '%)',
        '• Quiz Accuracy: ' + stats.accuracy + '%',
        '• XP & Rank: ' + xpInfo.xp + ' XP (' + xpInfo.rank.title + ')',
        '• Current Streak: ' + (p.streakDays || 0) + ' day(s)',
        '• Focus Next: ' + weakName,
        '— Built offline with GrammarSimulator (Dev: RAJ KUMAR)'
      ].join('\n');

      const summaryPre = U.el('pre', {
        id: 'weekly-summary-text',
        style: 'margin:10px 0; padding:12px; border-radius:12px; background:var(--bg-surface-2); border:1px solid var(--border-subtle); white-space:pre-wrap; font-family:inherit; font-size:0.84rem; line-height:1.5;'
      }, [document.createTextNode(weeklyText)]);
      weeklyCard.appendChild(summaryPre);

      const waUrl = 'https://wa.me/?text=' + encodeURIComponent(weeklyText);
      const mailUrl = 'mailto:?subject=' + encodeURIComponent('GrammarSimulator Weekly Study Report') + '&body=' + encodeURIComponent(weeklyText);

      const shareBtns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [
        U.el('button', {
          type: 'button',
          id: 'weekly-copy-btn',
          class: 'btn btn-sm btn-primary',
          text: '📋 Copy Summary',
          onClick: () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(weeklyText).then(() => U.toast('Weekly report copied!', 'success')).catch(() => U.toast('Select text above to copy.', 'info'));
            } else {
              U.toast('Select text above to copy.', 'info');
            }
          }
        }),
        U.el('a', { href: waUrl, target: '_blank', rel: 'noopener', id: 'weekly-wa-btn', class: 'btn btn-sm us-btn-emerald', text: '💬 WhatsApp Share' }),
        U.el('a', { href: mailUrl, id: 'weekly-email-btn', class: 'btn btn-sm btn-outline', text: '✉️ Email Summary' }),
        U.el('button', {
          type: 'button',
          id: 'streak-rescue-btn',
          class: 'btn btn-sm btn-amber',
          text: '🛡️ Streak Rescue (5-Q Quiz)',
          onClick: () => openStreakRescueQuiz()
        })
      ]);
      weeklyCard.appendChild(shareBtns);

      const rescueHost = U.el('div', { id: 'streak-rescue-host', style: 'margin-top:12px;' });
      weeklyCard.appendChild(rescueHost);

      function openStreakRescueQuiz() {
        const RESCUE_QS = [
          { q: 'She ___ to school every day.', opts: ['go', 'goes', 'going', 'gone'], ans: 1, exp: 'Third-person singular (She) takes V5 (goes) in Simple Present.' },
          { q: 'I have been waiting ___ two hours.', opts: ['since', 'for', 'from', 'by'], ans: 1, exp: 'Use "for" with a duration of time (two hours).' },
          { q: 'He is ___ honest officer.', opts: ['a', 'an', 'the', 'no article'], ans: 1, exp: '"honest" starts with a vowel sound (/ɒ/), so use "an".' },
          { q: 'Neither Ravi nor his friends ___ late.', opts: ['was', 'is', 'were', 'has'], ans: 2, exp: 'With neither...nor, the verb agrees with the nearer subject ("friends" → were).' },
          { q: 'The passive form of "Riya wrote a letter" is:', opts: ['A letter is written by Riya.', 'A letter was written by Riya.', 'A letter wrote by Riya.', 'A letter has written by Riya.'], ans: 1, exp: 'Simple Past active (wrote) → passive "was/were + V3 (was written)".' }
        ];
        let qIdx = 0;
        let qScore = 0;
        function drawRescue() {
          rescueHost.innerHTML = '';
          if (qIdx >= RESCUE_QS.length) {
            const passed = qScore >= 4;
            if (passed && global.GrammarStorage) {
              global.GrammarStorage.update((st) => {
                st.progress = st.progress || {};
                st.progress.streakShields = Math.min(5, (Number(st.progress.streakShields) || 0) + 1);
                st.progress.xp = (Number(st.progress.xp) || 0) + 30;
              });
            }
            rescueHost.appendChild(U.el('div', { class: 'us-status-callout ' + (passed ? 'is-tip' : 'is-warn') }, [
              U.el('strong', { text: passed ? ('🎉 Streak Rescued! Score ' + qScore + '/5 — +1 Shield & +30 XP') : ('Score ' + qScore + '/5 — Get 4/5 to earn a Streak Shield!') }),
              U.el('div', { lang: 'hi', style: 'font-size:0.82rem;', text: passed ? 'शाबाश! आपको +1 स्ट्रीक शील्ड व +30 XP मिले।' : 'फिर कोशिश करें — 4/5 सही उत्तर पर स्ट्रीक शील्ड मिलेगी!' }),
              U.el('button', { type: 'button', class: 'btn btn-xs btn-outline', style: 'align-self:flex-start; margin-top:4px;', text: '↺ Retry Quiz', onClick: () => { qIdx = 0; qScore = 0; drawRescue(); } })
            ]));
            return;
          }
          const item = RESCUE_QS[qIdx];
          const box = U.el('div', { class: 'subtopic-card', style: 'margin:0;' });
          box.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.88rem; margin-bottom:8px;', text: '🛡️ Rescue Q' + (qIdx + 1) + '/5: ' + item.q }));
          const optsEl = U.el('div', { class: 'grid-2', style: 'gap:6px;' });
          item.opts.forEach((optTxt, oi) => {
            optsEl.appendChild(U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-outline',
              style: 'justify-content:flex-start;',
              text: optTxt,
              onClick: () => {
                if (oi === item.ans) qScore++;
                U.toast((oi === item.ans ? '✅ Correct! ' : '❌ ' + item.exp), oi === item.ans ? 'success' : 'warn');
                qIdx++;
                drawRescue();
              }
            }));
          });
          box.appendChild(optsEl);
          rescueHost.appendChild(box);
        }
        drawRescue();
      }
      container.appendChild(weeklyCard);
    }

    if (global.GrammarProgress && global.GrammarProgress.getAchievements) {
      const badges = global.GrammarProgress.getAchievements();
      const unlockedN = badges.filter((b) => b.unlocked).length;
      const achSec = U.el('section', { class: 'card', id: 'progress-trophies-section', style: 'margin-top:16px;' });
      achSec.appendChild(U.bilingualHeading('h2', {
        en: 'Study Trophies & Milestone Badges (' + unlockedN + ' / ' + badges.length + ')',
        hi: 'अध्ययन उपलब्धियाँ व ट्रॉफ़ियाँ'
      }));
      const tGrid = U.el('div', { class: 'trophy-grid', style: 'margin-top:10px;' });
      badges.forEach((b) => {
        tGrid.appendChild(U.el('div', { class: 'trophy-card' + (b.unlocked ? ' is-unlocked' : '') }, [
          U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center;' }, [
            U.el('span', { style: 'font-size:1.45rem;', text: b.icon }),
            U.el('span', { class: 'badge ' + (b.unlocked ? 'badge-success' : ''), text: b.unlocked ? 'Unlocked' : 'Locked' })
          ]),
          U.el('strong', { style: 'font-size:0.86rem;', text: b.titleEn }),
          U.el('span', { lang: 'hi', style: 'font-size:0.78rem; color:var(--primary); font-weight:600;', text: b.titleHi }),
          U.el('span', { style: 'font-size:0.74rem; color:var(--text-secondary);', text: b.desc })
        ]));
      });
      achSec.appendChild(tGrid);
      container.appendChild(achSec);
    }

    // Games & Challenges High-Score Hall of Fame
    const hsCard = U.el('section', { class: 'card', id: 'progress-highscores-card', style: 'margin-top:16px;' });
    hsCard.appendChild(U.bilingualHeading('h2', { en: 'Games & Mock Exam High Scores', hi: 'खेल और परीक्षा सर्वश्रेष्ठ स्कोर तालिका' }));
    const hsMap = p.highScores || {};
    const hsKeys = Object.keys(hsMap);
    if (!hsKeys.length) {
      hsCard.appendChild(U.bilingualPair({
        en: 'No high scores saved yet. Play Grammar Games (#/games), GK Games (#/gk), or Mock Exam (#/mock-exam) to record your scores!',
        hi: 'अभी कोई स्कोर सहेजा नहीं गया है। अपने रिकॉर्ड दर्ज करने के लिए खेल या मॉक टेस्ट खेलें।'
      }));
    } else {
      const tblWrap = U.el('div', { class: 'table-wrap' });
      const rowsHtml = hsKeys.map((k) => {
        const rec = hsMap[k];
        return '<tr><td><strong>' + k + '</strong></td><td>🏆 ' + (rec.bestScore || 0) + '</td><td>🔥 ' + (rec.bestStreak || 0) + '</td><td>' + (rec.plays || 0) + '</td><td>' + (rec.lastPlayed || '—') + '</td></tr>';
      }).join('');
      tblWrap.innerHTML = '<table class="grammar-table" id="progress-highscores-table"><thead><tr><th>Game / Mode</th><th>Best Score</th><th>Best Streak</th><th>Plays</th><th>Last Played</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>';
      hsCard.appendChild(tblWrap);
    }
    container.appendChild(hsCard);

    // Chapter Test Scores
    const testCard = U.el('section', { class: 'card', style: 'margin-top:16px;' });
    testCard.appendChild(U.bilingualHeading('h2', { en: 'Chapter Test Scores & Accuracy Breakdown', hi: 'अध्याय परीक्षा स्कोर' }));
    const testIds = Object.keys(p.quizAttempts || {});
    if (!testIds.length) {
      testCard.appendChild(U.bilingualPair({ en: 'Complete any Chapter Test to see your score history here.', hi: 'स्कोर देखने के लिए किसी भी अध्याय की परीक्षा पूरी करें।' }));
    } else {
      const tGrid = U.el('div', { class: 'grid-2' });
      testIds.forEach((cid) => {
        const cm = meta.chapters.find((c) => c.id === cid);
        const rec = p.quizAttempts[cid];
        tGrid.appendChild(U.el('div', { class: 'subtopic-card', style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:0;' }, [
          U.el('div', {}, [
            U.el('strong', { text: cm ? 'Ch ' + cm.number + ': ' + cm.title.en : cid }),
            U.el('div', { style: 'font-size:0.8rem; color:var(--text-secondary);', text: 'Attempts: ' + (rec.attempts || 1) })
          ]),
          U.el('div', { style: 'display:flex; gap:6px; align-items:center;' }, [
            U.el('span', { class: 'badge ' + (rec.lastPassed ? 'badge-success' : 'badge-warn'), text: rec.bestScore + '% · ' + (rec.lastPassed ? 'Passed' : 'In Progress') }),
            U.el('a', { href: '#/chapter/' + cid + '?section=test', class: 'btn btn-xs btn-outline', text: 'Retake →' })
          ])
        ]));
      });
      testCard.appendChild(tGrid);
    }
    container.appendChild(testCard);
  }

  /* 7. Bookmarks & Personal Notes */
  function renderNotesBookmarks(container) {
    const U = global.GrammarUtils;
    const p = global.GrammarProgress.getProgress();
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    container.innerHTML = '';

    let activeType = 'all';
    let filterQuery = '';

    function getBookmarkCategory(bm) {
      const t = String(bm.type || '').toLowerCase();
      const id = String(bm.id || '').toLowerCase();
      const r = String(bm.route || '').toLowerCase();
      if (t === 'gk' || id.startsWith('gk:') || id.startsWith('gk-') || r.includes('#/gk')) return 'gk';
      if (t === 'tense' || t === 'tenses' || id.startsWith('tense:') || id.startsWith('tense-') || id.startsWith('ts-') || r.includes('#/tenses')) return 'tenses';
      if (t === 'vocab' || t === 'verb' || t === 'phrase' || t === 'idiom' || id.startsWith('vocab:') || id.startsWith('vb-') || id.startsWith('wd-') || id.startsWith('sy-') || id.startsWith('ph-') || id.startsWith('id-') || r.includes('#/vocab')) return 'vocab';
      return 'chapter';
    }

    const bmCard = U.el('section', { class: 'card' });
    bmCard.appendChild(U.bilingualHeading('h1', { en: 'Bookmarks & My Notes', hi: 'बुकमार्क और मेरे नोट्स' }));

    const controlsRow = U.el('div', { class: 'notes-filter-bar no-print' });
    const tabBar = U.el('div', { class: 'az-pill-bar', role: 'tablist', 'aria-label': 'Filter saved bookmarks' });
    const tabs = [
      ['all', 'All (' + p.bookmarks.length + ')'],
      ['chapter', 'Chapters'],
      ['tenses', 'Tenses'],
      ['vocab', 'Vocab'],
      ['gk', 'GK']
    ];

    const searchIn = U.el('input', {
      type: 'search',
      id: 'notes-search-input',
      class: 'input-field',
      style: 'max-width:260px;',
      placeholder: 'Search bookmarks or notes...'
    });

    const printBtn = U.el('button', {
      type: 'button',
      id: 'print-bookmarks-btn',
      class: 'btn btn-sm btn-outline',
      text: '🖨 Print Flash-Sheet / प्रिंट करें'
    });

    const cutoutBtn = U.el('button', {
      type: 'button',
      id: 'print-cutout-flashcards-btn',
      class: 'btn btn-sm btn-primary',
      text: '✂️ A4 Cut-Out Flashcards'
    });

    const rightControls = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [searchIn, printBtn, cutoutBtn]);
    controlsRow.appendChild(tabBar);
    controlsRow.appendChild(rightControls);
    bmCard.appendChild(controlsRow);

    const bmListWrap = U.el('div', { id: 'notes-bookmarks-list' });
    bmCard.appendChild(bmListWrap);
    container.appendChild(bmCard);

    const noteCard = U.el('section', { class: 'card', style: 'margin-top:16px;' });
    noteCard.appendChild(U.bilingualHeading('h2', { en: 'My Chapter Notes', hi: 'मेरे अध्याय नोट्स' }));
    const noteListWrap = U.el('div', { id: 'notes-chapters-list' });
    noteCard.appendChild(noteListWrap);
    container.appendChild(noteCard);

    function syncTabs() {
      tabBar.querySelectorAll('.az-pill').forEach((b) => {
        const on = b.dataset.bmTab === activeType;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    tabs.forEach(([id, lbl]) => {
      const btn = U.el('button', {
        type: 'button',
        class: 'az-pill' + (id === activeType ? ' is-active' : ''),
        'data-bm-tab': id,
        role: 'tab',
        text: lbl
      });
      btn.addEventListener('click', () => {
        activeType = id;
        syncTabs();
        drawLists();
      });
      tabBar.appendChild(btn);
    });

    function getFilteredBookmarks() {
      const q = filterQuery.trim().toLowerCase();
      return (global.GrammarProgress.getProgress().bookmarks || []).filter((bm) => {
        if (activeType !== 'all' && getBookmarkCategory(bm) !== activeType) return false;
        if (!q) return true;
        return (String(bm.titleEn || '') + ' ' + String(bm.titleHi || '') + ' ' + String(bm.type || '')).toLowerCase().includes(q);
      });
    }

    function drawLists() {
      bmListWrap.innerHTML = '';
      const filtered = getFilteredBookmarks();
      bmListWrap.appendChild(U.bilingualHeading('h2', {
        en: 'Saved Bookmarks (' + filtered.length + ')',
        hi: 'सहेजे गए बुकमार्क'
      }));

      if (!filtered.length) {
        bmListWrap.appendChild(U.bilingualPair({
          en: 'No matching bookmarks yet. Click "Bookmark" or "☆ Save" in any Chapter, Vocab, Tenses, or GK item.',
          hi: 'अभी कोई मिलता हुआ बुकमार्क नहीं है। किसी भी अध्याय, Vocab, Tenses या GK में ☆ Save दबाएँ।'
        }));
      } else {
        filtered.forEach((bm) => {
          const cat = getBookmarkCategory(bm);
          const row = U.el('div', { class: 'subtopic-card', style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' });
          const left = U.el('div', { style: 'flex:1 1 260px; min-width:0;' }, [
            U.el('span', { class: 'badge', style: 'margin-bottom:4px; text-transform:uppercase;', text: cat }),
            U.bilingualPair({ en: bm.titleEn, hi: bm.titleHi })
          ]);
          row.appendChild(left);
          row.appendChild(U.el('div', { style: 'display:flex; gap:8px;' }, [
            U.el('a', { href: bm.route || ('#/chapter/' + bm.chapterId), class: 'btn btn-sm btn-primary', text: 'Open' }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-sm btn-outline',
              text: 'Remove',
              onClick: () => {
                global.GrammarProgress.toggleBookmark(bm);
                renderNotesBookmarks(container);
              }
            })
          ]));
          bmListWrap.appendChild(row);
        });
      }

      noteListWrap.innerHTML = '';
      const currNotes = global.GrammarProgress.getProgress().notes || {};
      const currColors = global.GrammarProgress.getProgress().noteColors || {};
      const q = filterQuery.trim().toLowerCase();
      const noteKeys = Object.keys(currNotes).filter((cid) => {
        if (!q) return true;
        const cm = meta.chapters.find((c) => c.id === cid);
        const title = cm ? (cm.title.en + ' ' + cm.title.hi) : cid;
        return (title + ' ' + currNotes[cid]).toLowerCase().includes(q);
      });
      if (!noteKeys.length) {
        noteListWrap.appendChild(U.bilingualPair({
          en: 'No personal notes matching filter. Add notes at the bottom of any chapter.',
          hi: 'कोई मिलता हुआ व्यक्तिगत नोट नहीं मिला।'
        }));
      } else {
        noteKeys.forEach((cid, idx) => {
          const cm = meta.chapters.find((c) => c.id === cid);
          const palette = ['indigo', 'teal', 'amber', 'violet', 'emerald', 'rose'];
          const colorKey = currColors[cid] || palette[idx % palette.length];
          const box = U.el('div', { class: 'note-card note-color-' + colorKey });
          box.appendChild(U.el('h4', { text: cm ? 'Chapter ' + cm.number + ': ' + cm.title.en : cid }));
          box.appendChild(U.el('p', { style: 'white-space:pre-wrap;', text: currNotes[cid] }));
          box.appendChild(U.el('a', { href: '#/chapter/' + cid + '?section=complete', class: 'btn btn-sm btn-outline', text: 'Edit Note in Chapter' }));
          noteListWrap.appendChild(box);
        });
      }
    }

    searchIn.addEventListener('input', U.debounce(() => {
      filterQuery = searchIn.value || '';
      drawLists();
    }, 120));

    printBtn.addEventListener('click', () => {
      const items = getFilteredBookmarks();
      if (U.openPrintableWorksheet) {
        U.openPrintableWorksheet({
          en: 'Saved Bookmarks & Revision Flash-Sheet (' + items.length + ')',
          hi: 'सहेजे गए बुकमार्क व रिवीज़न शीट'
        }, items.slice(0, 40).map((bm, i) => ({
          promptEn: (i + 1) + '. [' + getBookmarkCategory(bm).toUpperCase() + '] ' + (bm.titleEn || ''),
          promptHi: bm.titleHi || '',
          answer: (bm.titleEn || '') + (bm.titleHi ? ' — ' + bm.titleHi : '')
        })));
      } else {
        window.print();
      }
    });

    cutoutBtn.addEventListener('click', () => {
      const bms = getFilteredBookmarks();
      const cv = global.GrammarProgress.getProgress().customVocab || [];
      let cardItems = bms.map((bm) => ({ front: bm.titleEn || '', back: bm.titleHi || '', tag: getBookmarkCategory(bm).toUpperCase() }))
        .concat(cv.map((c) => ({ front: c.word, back: c.meaningHi + (c.pronHi ? ' (' + c.pronHi + ')' : ''), tag: 'CUSTOM' })));
      if (!cardItems.length) {
        const words = (global.GrammarData && global.GrammarData.vocabVault && global.GrammarData.vocabVault.words) || [];
        cardItems = words.slice(0, 12).map((w) => ({ front: w.word, back: w.meaningHi + (w.pronHi ? ' (' + w.pronHi + ')' : ''), tag: w.category || 'STARTER' }));
      }
      const body = U.el('div');
      body.appendChild(U.bilingualPair({
        en: 'Cut along dashed borders! Each card shows the English Front & Hindi Meaning Side for pocket revision (' + Math.min(24, cardItems.length) + ' cards).',
        hi: 'डैश लाइन से काटकर जेब में रखने योग्य A4 फ़्लैशकार्ड्स तैयार करें।'
      }, { noExpand: true }));
      const grid = U.el('div', { class: 'cutout-sheet-grid' });
      cardItems.slice(0, 24).forEach((it) => {
        grid.appendChild(U.el('div', { class: 'cutout-card-item' }, [
          U.el('span', { class: 'badge badge-primary', style: 'font-size:0.65rem;', text: it.tag }),
          U.el('strong', { style: 'display:block; font-size:0.95rem; margin:4px 0;', text: it.front }),
          U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: it.back || '—' })
        ]));
      });
      body.appendChild(grid);
      U.showModal({ en: 'Printable A4 Cut-Out Flashcards', hi: 'A4 कट-आउट फ़्लैशकार्ड शीट' }, body, [
        {
          label: '🖨 Print Cut-Out Cards',
          className: 'btn-primary',
          close: false,
          onClick: () => {
            document.body.classList.add('is-printing-worksheet');
            setTimeout(() => { window.print(); document.body.classList.remove('is-printing-worksheet'); }, 80);
          }
        },
        { label: 'Close / बंद करें', className: 'btn-outline' }
      ]);
    });

    drawLists();
  }

  /* 8. Bilingual Grammar Glossary */
  function renderGlossary(container) {
    const U = global.GrammarUtils;
    if (global.GrammarData && typeof global.GrammarData.mergeNcertFullFormsIntoShortForms === 'function') {
      global.GrammarData.mergeNcertFullFormsIntoShortForms();
    }
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const terms = meta.glossary || [];
    container.innerHTML = '';

    const card = U.el('div', { class: 'card' });
    card.appendChild(U.bilingualHeading('h1', {
      en: 'Bilingual Grammar Glossary (' + terms.length + '+ Terms)',
      hi: 'द्विभाषी व्याकरण शब्दावली (' + terms.length + '+ व्याकरण पद व नियम)'
    }));
    card.appendChild(U.bilingualPair({
      en: 'Search grammar terms from Stage 0 Phonics to Stage 5 Linguistics—each with English definition, Devanagari Hindi meaning, and direct chapter link.',
      hi: 'Stage 0 से Stage 5 तक के सभी व्याकरण व भाषाविज्ञान शब्दों का अंग्रेज़ी-हिंदी अर्थ और सीधा अध्याय लिंक खोजें।'
    }, { noExpand: true }));
    const inp = U.el('input', { type: 'search', id: 'glossary-search-input', class: 'input-field', placeholder: 'Filter ' + terms.length + '+ grammar terms (e.g. Gerund, Deixis, Diphthong, क्रिया, समास)...', style: 'margin:12px 0 6px;' });
    const countBar = U.el('div', { id: 'glossary-count-badge', style: 'font-size:0.82rem; font-weight:700; color:var(--text-secondary); margin-bottom:10px;' });
    const list = U.el('div', { id: 'glossary-terms-list' });

    function draw() {
      list.innerHTML = '';
      const q = inp.value.trim().toLowerCase();
      const matched = terms.filter((t) => !q || (t.term + ' ' + t.en + ' ' + t.hi).toLowerCase().includes(q));
      countBar.textContent = 'Showing ' + matched.length + ' of ' + terms.length + ' grammar glossary terms';
      const frag = document.createDocumentFragment();
      matched.forEach((t) => {
        const item = U.el('div', { class: 'subtopic-card' });
        item.appendChild(U.el('h3', { text: t.term }));
        item.appendChild(U.bilingualPair({ en: t.en, hi: t.hi }, { noExpand: true }));
        const act = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:8px;' });
        act.appendChild(U.createBilingualAudioCell(t.term + '. ' + t.en, t.hi));
        if (t.chapterId) {
          act.appendChild(U.el('a', { href: '#/chapter/' + t.chapterId, class: 'btn btn-sm btn-outline', text: 'Go to Chapter →' }));
        }
        item.appendChild(act);
        frag.appendChild(item);
      });
      list.appendChild(frag);
    }

    inp.addEventListener('input', U.debounce(draw, 140));
    card.appendChild(inp);
    card.appendChild(countBar);
    card.appendChild(list);
    container.appendChild(card);

    // Short Forms, Contractions & Abbreviations Reference Table
    const sfCard = U.el('section', { class: 'card', style: 'margin-top:16px;' });
    sfCard.appendChild(U.bilingualHeading('h2', {
      en: 'Short Forms, Contractions & Abbreviations Reference',
      hi: 'संक्षिप्त रूप, संकुचन (Contractions) और पूर्ण रूप तालिका'
    }));
    const sfWrap = U.el('div', { class: 'table-wrap', style: 'margin-top:12px;' });
    const sfTbl = U.el('table', { class: 'grammar-table' });
    sfTbl.innerHTML = '<thead><tr><th>Short Form (संक्षिप्त रूप)</th><th>Full Form (पूर्ण रूप)</th><th>Category (श्रेणी)</th></tr></thead>';
    const sfBody = U.el('tbody');
    (U.SHORT_FORM_LIST || []).forEach((item) => {
      const tr = U.el('tr');
      tr.appendChild(U.el('td', {}, U.el('strong', { text: item.short })));
      tr.appendChild(U.el('td', { text: item.full }));
      tr.appendChild(U.el('td', { text: item.cat }));
      sfBody.appendChild(tr);
    });
    sfTbl.appendChild(sfBody);
    sfWrap.appendChild(sfTbl);
    if (U.attachTableDetailInspector) {
      U.attachTableDetailInspector(sfWrap, sfTbl, { en: 'Short Forms & Contractions' });
    }
    sfCard.appendChild(sfWrap);
    container.appendChild(sfCard);

    draw();
  }

  /* 9. Placement / Diagnostic Check */
  function renderDiagnostic(container) {
    const U = global.GrammarUtils;
    const meta = global.GrammarCurriculum.getCurriculumMeta();
    const items = meta.diagnosticQuestions || [];
    container.innerHTML = '';

    const card = U.el('div', { class: 'card' });
    card.appendChild(U.bilingualHeading('h1', { en: 'Optional Placement Check', hi: 'वैकल्पिक स्तर जाँच परीक्षा' }));
    card.appendChild(U.bilingualPair({
      en: 'Answer these quick questions to get a suggested starting band. Note: You are NEVER locked out of beginner or advanced chapters.',
      hi: 'अपना उपयुक्त स्तर जानने के लिए इन प्रश्नों के उत्तर दें। ध्यान दें: सभी अध्याय हमेशा आपके लिए खुले रहेंगे।'
    }));
    container.appendChild(card);

    const quizCard = U.el('div', { class: 'card', style: 'margin-top:16px;' });
    const chosen = {};
    items.forEach((q, idx) => {
      const box = U.el('div', { class: 'quiz-item' });
      box.appendChild(U.bilingualPair({ en: (idx + 1) + '. ' + q.en, hi: q.hi }));
      const opts = U.el('div', { class: 'option-list' });
      q.options.forEach((opt) => {
        const b = U.el('button', {
          type: 'button',
          class: 'option-btn',
          text: opt,
          onClick: () => {
            chosen[q.id] = opt;
            opts.querySelectorAll('button').forEach((x) => x.classList.remove('is-selected'));
            b.classList.add('is-selected');
          }
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);
      quizCard.appendChild(box);
    });

    const out = U.el('div', { style: 'margin-top:14px;' });
    const submitBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Get Recommended Starting Band / सुझाव प्राप्त करें',
      onClick: () => {
        let score = 0;
        items.forEach((q) => { if (chosen[q.id] === q.answer) score += 1; });
        let recStage = 0;
        let recCh = 'ch-01-how-to-use';
        let label = 'Band 0–1 (Foundations from Zero)';
        if (score >= 7) {
          recStage = 4; recCh = 'ch-51-morphology'; label = 'Band 5–6 (Advanced Usage & Writing)';
        } else if (score >= 5) {
          recStage = 3; recCh = 'ch-40-phrases'; label = 'Band 3–4 (Clauses & Complex Grammar)';
        } else if (score >= 3) {
          recStage = 2; recCh = 'ch-26-present-simple'; label = 'Band 2 (Core Sentence & Verb Systems)';
        } else if (score >= 1) {
          recStage = 1; recCh = 'ch-08-nouns'; label = 'Band 1 (Core Parts of Speech)';
        }
        out.innerHTML = '';
        out.appendChild(U.semanticPanel('success', 'Suggested Level: ' + label, 'सुझाया गया स्तर (स्कोर: ' + score + '/' + items.length + ')', 'check', [
          U.bilingualPair({
            en: 'You answered ' + score + ' out of ' + items.length + ' correctly. Suggested starting point: Stage ' + recStage + '.',
            hi: 'आपने ' + items.length + ' में से ' + score + ' सही उत्तर दिए। सुझाया गया प्रारंभिक चरण: Stage ' + recStage + '।'
          }),
          U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; margin-top:10px;' }, [
            U.el('a', { href: '#/chapter/' + recCh, class: 'btn btn-primary', text: 'Go to Recommended Chapter' }),
            U.el('a', { href: '#/chapter/ch-01-how-to-use', class: 'btn btn-outline', text: 'Start from Chapter 1 Anyway' })
          ])
        ]));
      }
    });
    quizCard.appendChild(submitBtn);
    quizCard.appendChild(out);
    container.appendChild(quizCard);
  }

  /* 10. Global Full-Content Search */
  async function renderSearch(container, params) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const card = U.el('div', { class: 'card' });
    card.appendChild(U.bilingualHeading('h1', { en: 'Global Content Search', hi: 'संपूर्ण सामग्री खोज' }));
    card.appendChild(U.bilingualPair({
      en: 'Search across all 75 chapters, grammar rules, English examples, Hindi explanations, common mistakes, and practice questions.',
      hi: 'सभी 75 अध्यायों, नियमों, अंग्रेज़ी उदाहरणों, हिंदी व्याख्याओं और सामान्य गलतियों में खोजें।'
    }));

    const searchRow = U.el('div', { style: 'display:flex; gap:8px; margin-top:12px;' });
    const inp = U.el('input', { type: 'search', class: 'input-field', value: params.q || '', placeholder: 'Type keyword e.g. noun, tense, संज्ञा, article, passive...' });
    const btn = U.el('button', { type: 'button', class: 'btn btn-primary', text: 'Search / खोजें' });
    searchRow.appendChild(inp);
    searchRow.appendChild(btn);
    card.appendChild(searchRow);
    container.appendChild(card);

    const resultsBox = U.el('div', { style: 'margin-top:16px;' });
    container.appendChild(resultsBox);

    async function runSearch() {
      const q = inp.value.trim().toLowerCase();
      resultsBox.innerHTML = '';
      if (!q) {
        resultsBox.appendChild(U.el('div', { class: 'card' }, U.bilingualPair({
          en: 'Enter any English or Hindi grammar term above to search the full curriculum.',
          hi: 'खोजने के लिए ऊपर कोई भी अंग्रेज़ी या हिंदी व्याकरण शब्द लिखें।'
        })));
        return;
      }

      resultsBox.appendChild(U.el('div', { class: 'card', text: 'Searching all curriculum chapters... / सभी अध्यायों में खोजा जा रहा है...' }));
      const stages = await global.GrammarCurriculum.loadAllStages();
      const meta = global.GrammarCurriculum.getCurriculumMeta();
      const hits = [];

      meta.chapters.forEach((chMeta) => {
        const ch = (stages[String(chMeta.stage)] && stages[String(chMeta.stage)][chMeta.id]) || chMeta;
        const snippets = [];

        const titleHay = (chMeta.title.en + ' ' + chMeta.title.hi).toLowerCase();
        if (titleHay.includes(q)) snippets.push('Title: ' + chMeta.title.en + ' — ' + chMeta.title.hi);

        (ch.rules || []).forEach((r) => {
          const t = (r.title.en + ' ' + r.body.en + ' ' + r.body.hi).toLowerCase();
          if (t.includes(q)) snippets.push('Rule: ' + r.title.en + ' — ' + r.body.en.slice(0, 110));
        });
        (ch.examples || []).forEach((ex) => {
          const t = (ex.en + ' ' + ex.hi).toLowerCase();
          if (t.includes(q)) snippets.push('Example: ' + U.stripTokenMarkup(ex.en) + ' (' + ex.hi + ')');
        });
        (ch.commonMistakes || []).forEach((cm) => {
          const t = (cm.wrong + ' ' + cm.right + ' ' + cm.reason.en + ' ' + cm.reason.hi).toLowerCase();
          if (t.includes(q)) snippets.push('Mistake: ' + cm.wrong + ' → ' + cm.right);
        });
        (ch.topics || []).forEach((tp) => {
          (tp.subtopics || []).forEach((sub) => {
            const t = (sub.title.en + ' ' + sub.title.hi + ' ' + (sub.whatItIs ? sub.whatItIs.en + ' ' + sub.whatItIs.hi : '')).toLowerCase();
            if (t.includes(q)) snippets.push('Lesson: ' + sub.title.en + ' — ' + sub.title.hi);
          });
        });

        if (snippets.length) {
          hits.push({ chMeta, snippets: snippets.slice(0, 3) });
        }
      });

      // Also search Verbs & Vocabulary Vault (zero-concatenation loop, capped snippet labels)
      const vault = (global.GrammarData && global.GrammarData.vocabVault) || {};
      const vocabHits = [];
      let vocabMatchTotal = 0;
      const hasMatch = (fields) => fields.some((f) => String(f || '').toLowerCase().includes(q));

      (vault.verbs || []).forEach((v) => {
        if (hasMatch([v.v1, v.v2, v.v3, v.meaningHi, v.roman])) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'verbs', label: 'Verb: ' + v.v1 + ' / ' + v.v2 + ' / ' + v.v3 + ' — ' + v.meaningHi });
        }
      });
      (vault.words || []).forEach((w) => {
        if (hasMatch([w.word, w.meaningHi, w.roman, w.category])) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'words', label: 'Word (' + w.category + '): ' + w.word + ' — ' + w.meaningHi });
        }
      });
      (vault.phrases || []).forEach((p) => {
        if (hasMatch([p.en, p.meaningHi, p.roman])) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'phrases', label: 'Phrase: ' + p.en + ' — ' + p.meaningHi });
        }
      });
      (vault.idioms || []).forEach((i) => {
        if (hasMatch([i.en, i.meaningHi, i.roman])) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'idioms', label: 'Idiom: ' + i.en + ' — ' + i.meaningHi });
        }
      });
      (vault.synonyms || []).forEach((s) => {
        if (hasMatch([s.word, s.meaningHi].concat(s.synonyms || []).concat(s.antonyms || []))) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'synonyms', label: 'Synonym/Antonym: ' + s.word + ' — ' + (s.synonyms || []).join(', ') });
        }
      });
      const gmData = (global.GrammarData && global.GrammarData.grammarMasterList) || {};
      (gmData.items || []).forEach((m) => {
        if (hasMatch([m.word, m.category, m.meaningHi, m.usageEn])) {
          vocabMatchTotal += 1;
          if (vocabHits.length < 12) vocabHits.push({ tab: 'master', label: 'Grammar Word (' + m.category + '): ' + m.word + ' — ' + m.meaningHi });
        }
      });

      const gkData = (global.GrammarData && global.GrammarData.gk) || {};
      const gkHits = [];
      let gkMatchTotal = 0;
      (gkData.questions || []).forEach((g) => {
        if (hasMatch([g.question.en, g.question.hi, g.category].concat(g.options || []))) {
          gkMatchTotal += 1;
          if (gkHits.length < 8) gkHits.push(g.category + ': ' + g.question.en + ' (' + g.options[g.answer] + ')');
        }
      });

      const tBank = (global.GrammarData && global.GrammarData.tensesBank) || {};
      const tenseHits = [];
      let tenseMatchTotal = 0;
      (tBank.sentences || []).forEach((s) => {
        if (hasMatch([s.en, s.hi, s.tenseName, s.category, s.signalFlag])) {
          tenseMatchTotal += 1;
          if (tenseHits.length < 8) tenseHits.push('[' + s.time + ' • ' + s.tenseName + ' | ' + s.category + '] ' + s.en + ' — ' + s.hi);
        }
      });

      resultsBox.innerHTML = '';
      if (!hits.length && !vocabMatchTotal && !gkMatchTotal && !tenseMatchTotal) {
        resultsBox.appendChild(U.semanticPanel('warning', 'No Results Found', 'कोई परिणाम नहीं मिला', 'info',
          U.bilingualPair({ en: 'No matching content found for "' + inp.value + '".', hi: '"' + inp.value + '" के लिए कोई सामग्री नहीं मिली।' })));
        return;
      }

      if (tenseMatchTotal) {
        const tc = U.el('div', { class: 'card', style: 'margin-bottom:14px; border-left:5px solid var(--amber-cta);' });
        tc.appendChild(U.bilingualHeading('h3', {
          en: '12 Tenses Flagged Sentences (' + tenseMatchTotal + ')',
          hi: 'काल व वाक्य परिणाम'
        }));
        const ul = U.el('ul');
        tenseHits.slice(0, 6).forEach((th) => ul.appendChild(U.el('li', { text: th })));
        tc.appendChild(ul);
        tc.appendChild(U.el('a', {
          href: '#/tenses?q=' + encodeURIComponent(inp.value.trim()),
          class: 'btn btn-sm btn-primary',
          text: 'Open in 12 Tenses Hub →'
        }));
        resultsBox.appendChild(tc);
      }

      if (gkMatchTotal) {
        const gkc = U.el('div', { class: 'card', style: 'margin-bottom:14px; border-left:5px solid var(--tertiary);' });
        gkc.appendChild(U.bilingualHeading('h3', {
          en: 'General Knowledge Matches (' + gkMatchTotal + ')',
          hi: 'सामान्य ज्ञान परिणाम'
        }));
        const ul = U.el('ul');
        gkHits.slice(0, 5).forEach((gh) => ul.appendChild(U.el('li', { text: gh })));
        gkc.appendChild(ul);
        gkc.appendChild(U.el('a', {
          href: '#/gk?q=' + encodeURIComponent(inp.value.trim()),
          class: 'btn btn-sm btn-primary',
          text: 'Open in GK Hub →'
        }));
        resultsBox.appendChild(gkc);
      }

      if (vocabMatchTotal) {
        const vc = U.el('div', { class: 'card', style: 'margin-bottom:14px; border-left:5px solid var(--purple-tile);' });
        vc.appendChild(U.bilingualHeading('h3', {
          en: 'Verbs & A–Z Vocabulary Matches (' + vocabMatchTotal + ')',
          hi: 'क्रिया व शब्द-कोश परिणाम'
        }));
        const ul = U.el('ul');
        vocabHits.slice(0, 6).forEach((vh) => ul.appendChild(U.el('li', { text: vh.label })));
        vc.appendChild(ul);
        vc.appendChild(U.el('a', {
          href: '#/vocab?tab=' + vocabHits[0].tab + '&q=' + encodeURIComponent(inp.value.trim()),
          class: 'btn btn-sm btn-primary',
          text: 'Open in Verbs & Vocabulary Vault →'
        }));
        resultsBox.appendChild(vc);
      }

      resultsBox.appendChild(U.el('p', { style: 'font-weight:700; margin-bottom:10px;', text: 'Found matches in ' + hits.length + ' chapter(s):' }));
      hits.forEach((h) => {
        const c = U.el('div', { class: 'card', style: 'margin-bottom:12px;' });
        c.appendChild(U.bilingualHeading('h3', { en: 'Chapter ' + h.chMeta.number + ': ' + h.chMeta.title.en, hi: h.chMeta.title.hi }));
        const ul = U.el('ul');
        h.snippets.forEach((sn) => ul.appendChild(U.el('li', { text: sn })));
        c.appendChild(ul);
        c.appendChild(U.el('a', { href: '#/chapter/' + h.chMeta.id, class: 'btn btn-sm btn-primary', text: 'Open Chapter / अध्याय खोलें' }));
        resultsBox.appendChild(c);
      });
    }

    btn.addEventListener('click', runSearch);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });
    if (params.q) runSearch();
  }

  /* 11. Settings & Data Management */
  function renderSettings(container) {
    const U = global.GrammarUtils;
    const s = global.GrammarSettings.getSettings();
    const progNow = global.GrammarProgress ? global.GrammarProgress.getProgress() : {};
    container.innerHTML = '';

    function confirmFullReset() {
      const body = U.bilingualPair({
        en: 'This will permanently erase your completed chapters, quiz history, bookmarks, custom words, and settings on this device. Are you sure?',
        hi: 'इससे आपके पूर्ण अध्याय, परीक्षा इतिहास, बुकमार्क, कस्टम शब्द और सेटिंग्स स्थायी रूप से रीसेट हो जाएँगे। क्या आप निश्चित हैं?'
      });
      U.showModal({ en: 'Confirm Complete Reset', hi: 'संपूर्ण रीसेट की पुष्टि करें' }, body, [
        { label: 'Cancel / रद्द करें', className: 'btn-outline' },
        {
          label: 'Yes, Reset Everything / हाँ, सब रीसेट करें',
          className: 'btn-danger',
          onClick: () => {
            if (global.GrammarEyeCare) {
              if (global.GrammarEyeCare.stopAmbientSound) global.GrammarEyeCare.stopAmbientSound();
              if (global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
            }
            global.GrammarStorage.resetAll();
            global.GrammarSettings.applySettings();
            if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('All progress and settings reset to factory default! / सब कुछ रीसेट हो गया!', 'info');
            renderSettings(container);
          }
        }
      ]);
    }

    function performSettingsOnlyReset() {
      if (global.GrammarEyeCare && global.GrammarEyeCare.stopAmbientSound) {
        global.GrammarEyeCare.stopAmbientSound();
      }
      global.GrammarStorage.resetSettingsOnly();
      global.GrammarSettings.applySettings();
      if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
      U.toast('All settings restored to default (progress kept)! / केवल सेटिंग्स डिफ़ॉल्ट हुईं!', 'success');
      renderSettings(container);
    }

    function confirmClearErrorsAndNotes() {
      const body = U.bilingualPair({
        en: 'Clear only your saved Error Notebook, Bookmarks, and Personal Notes? Completed chapters and high scores will stay safe.',
        hi: 'क्या केवल त्रुटि पुस्तिका, बुकमार्क और व्यक्तिगत नोट्स साफ़ करें? पूर्ण अध्याय और हाई-स्कोर सुरक्षित रहेंगे।'
      });
      U.showModal({ en: 'Clear Notes & Errors', hi: 'नोट्स व त्रुटियाँ साफ़ करें' }, body, [
        { label: 'Cancel / रद्द करें', className: 'btn-outline' },
        {
          label: 'Clear Notes & Errors / साफ़ करें',
          className: 'btn-amber',
          onClick: () => {
            global.GrammarStorage.clearErrorsAndNotes();
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('Error log, bookmarks & notes cleared!', 'info');
            renderSettings(container);
          }
        }
      ]);
    }

    const card = U.el('div', { class: 'card' });
    card.appendChild(U.bilingualHeading('h1', { en: 'Settings & Learning Data', hi: 'सेटिंग्स और डेटा प्रबंधन' }));

    // Top Quick Reset & Action Strip
    const topResetBar = U.el('div', {
      id: 'settings-top-reset-bar',
      style: 'display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding:10px 12px; margin-top:10px; border-radius:var(--radius-md); background:var(--bg-surface-2); border:1px solid var(--border-subtle);'
    }, [
      U.el('span', { style: 'font-size:0.84rem; font-weight:700;', text: '⚡ Quick Reset & Controls / त्वरित रीसेट विकल्प:' }),
      U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
        U.el('button', {
          type: 'button',
          id: 'settings-reset-prefs-top-btn',
          class: 'btn btn-sm btn-outline',
          text: '↺ Reset Settings Only / सेटिंग्स रीसेट',
          onClick: performSettingsOnlyReset
        }),
        U.el('button', {
          type: 'button',
          id: 'settings-reset-all-top-btn',
          class: 'btn btn-sm btn-danger',
          text: '⚠️ Reset All / सब कुछ रीसेट करें',
          onClick: confirmFullReset
        })
      ])
    ]);
    card.appendChild(topResetBar);

    const form = U.el('div', { class: 'grid-2', style: 'margin-top:16px;' });

    function makeSelect(label, value, options, onChange) {
      const box = U.el('div');
      box.appendChild(U.el('label', { text: label, style: 'display:block; font-weight:700; margin-bottom:6px;' }));
      const sel = U.el('select', { class: 'select-field' });
      options.forEach(([v, t]) => sel.appendChild(U.el('option', { value: v, text: t })));
      sel.value = String(value);
      sel.addEventListener('change', () => onChange(sel.value));
      box.appendChild(sel);
      return box;
    }

    let themeSelectEl = null;
    const themeSelWrap = makeSelect('Theme / थीम (9 Studio & GUI Themes + Auto)', s.theme, [
      ['system', 'System Preference (Auto)'],
      ['auto-schedule', '🕒 Day → Sepia → Night Schedule (Auto)'],
      ['light', 'Studio Light (Saved Original)'],
      ['sepia', 'Sepia / Warm Paper (आरामदायक)'],
      ['dark', 'Studio Dark (Saved Original)'],
      ['glass', '🔮 Frosted Glassmorphism (GUI Design)'],
      ['frost', '🧊 Bento Frost White (Screen-Time UI)'],
      ['bento', '✨ Bento Recap Pastel (Peach & Sky)'],
      ['motorsport', '🏁 Carbon Race Telemetry (Dark Flag)'],
      ['oled', '🌑 OLED Midnight Pure Black (AMOLED)'],
      ['sage', '🌿 Mint Sage Calm Paper (Botanical)']
    ], (v) => {
      global.GrammarSettings.updateSetting('theme', v);
      syncVisualThemeCards(v);
    });
    themeSelectEl = themeSelWrap.querySelector('select');
    form.appendChild(themeSelWrap);

    form.appendChild(makeSelect('Font Style / फ़ॉन्ट शैली', s.fontStyle || 'sans', [
      ['sans', 'Sans-Serif (Modern Clean)'],
      ['serif', 'Serif Book (किताबी पढ़ने योग्य)']
    ], (v) => global.GrammarSettings.updateSetting('fontStyle', v)));

    form.appendChild(makeSelect('Text Size / अक्षर आकार', s.fontSize, [
      ['small', 'Small'],
      ['normal', 'Normal (Recommended)'],
      ['large', 'Large'],
      ['xlarge', 'Extra Large']
    ], (v) => global.GrammarSettings.updateSetting('fontSize', v)));

    form.appendChild(makeSelect('Reading Width / पढ़ने की चौड़ाई', s.readingWidth, [
      ['compact', 'Compact'],
      ['comfortable', 'Comfortable'],
      ['wide', 'Wide']
    ], (v) => global.GrammarSettings.updateSetting('readingWidth', v)));

    form.appendChild(makeSelect('Double-Tap Zoom Level / डबल-टैप ज़ूम स्तर', String(s.doubleTapZoomScale || 1.65), [
      ['1.4', '1.4× Gentle Zoom'],
      ['1.65', '1.65× Clear Reading (Recommended)'],
      ['2', '2.0× Large Close-Up']
    ], (v) => global.GrammarSettings.updateSetting('doubleTapZoomScale', Number(v))));

    form.appendChild(makeSelect('Chapter Test Pass Threshold / उत्तीर्ण प्रतिशत', String(s.passThreshold), [
      ['60', '60%'],
      ['70', '70% (Default)'],
      ['80', '80%'],
      ['90', '90%']
    ], (v) => global.GrammarSettings.updateSetting('passThreshold', Number(v))));

    form.appendChild(makeSelect('Learning Goal / कक्षा व परीक्षा लक्ष्य', s.learningGoal || 'all', [
      ['all', 'All Levels / सभी स्तर (Class 1–PhD)'],
      ['class1-5', 'Class 1–5 Foundation (शुरुआती छात्र)'],
      ['class6-8', 'Class 6–8 Middle School (माध्यमिक)'],
      ['class9-12', 'Class 9–12 Board Exams (बोर्ड परीक्षा)'],
      ['competitive', 'Competitive Exams (SSC / Banking / NDA)'],
      ['spoken', 'Spoken & Daily Fluency (बोलचाल अंग्रेज़ी)']
    ], (v) => global.GrammarSettings.updateSetting('learningGoal', v)));

    form.appendChild(makeSelect('UI Language Emphasis / भाषा प्राथमिकता', s.uiMode || 'bilingual', [
      ['bilingual', 'Standard Bilingual (English + हिंदी)'],
      ['hi-priority', 'Hindi-Prominent (हिंदी प्रमुख)']
    ], (v) => global.GrammarSettings.updateSetting('uiMode', v)));

    form.appendChild(makeSelect('Default Audio Speed / ऑडियो गति', String(s.speechSpeed || 0.92), [
      ['0.75', '0.75× Slow (धीमी स्पष्ट आवाज़)'],
      ['0.85', '0.85× Calm Study'],
      ['0.92', '0.92× Natural (Default)'],
      ['1', '1.0× Standard'],
      ['1.15', '1.15× Brisk'],
      ['1.25', '1.25× Fast']
    ], (v) => global.GrammarSettings.updateSetting('speechSpeed', Number(v))));

    form.appendChild(makeSelect('Daily Study Target / दैनिक अध्याय लक्ष्य', String(s.dailyTarget || 2), [
      ['1', '1 Chapter / Day (Light)'],
      ['2', '2 Chapters / Day (Default)'],
      ['3', '3 Chapters / Day (Steady)'],
      ['5', '5 Chapters / Day (Intensive)'],
      ['10', '10 Chapters / Day (Sprint)']
    ], (v) => global.GrammarSettings.updateSetting('dailyTarget', Number(v))));

    form.appendChild(makeSelect('Default Question Difficulty / अभ्यास स्तर', s.defaultDifficulty || 'all', [
      ['all', 'All Levels (Recommended)'],
      ['easy', 'Easy / सरल'],
      ['medium', 'Medium / मध्यम'],
      ['hard', 'Hard / कठिन']
    ], (v) => global.GrammarSettings.updateSetting('defaultDifficulty', v)));

    // Student Name for Personalized Certificate & Report Card
    const nameBox = U.el('div');
    nameBox.appendChild(U.el('label', { for: 'settings-student-name-input', text: 'Student Name (For Certificate) / छात्र का नाम', style: 'display:block; font-weight:700; margin-bottom:6px;' }));
    const studentNameIn = U.el('input', {
      type: 'text',
      id: 'settings-student-name-input',
      class: 'input-field',
      value: s.studentName || '',
      placeholder: 'Enter your name for Certificate & PNG Report Card...'
    });
    studentNameIn.addEventListener('input', U.debounce(() => {
      global.GrammarSettings.updateSetting('studentName', studentNameIn.value.trim());
    }, 180));
    nameBox.appendChild(studentNameIn);
    form.appendChild(nameBox);

    // Daily Study Reminder Time (Android Native Alarm / Browser Check)
    const remBox = U.el('div');
    remBox.appendChild(U.el('label', { for: 'settings-reminder-time-input', text: 'Daily Study Reminder / दैनिक अध्ययन समय', style: 'display:block; font-weight:700; margin-bottom:6px;' }));
    const remRow = U.el('div', { style: 'display:flex; gap:6px; align-items:center;' });
    const remIn = U.el('input', {
      type: 'time',
      id: 'settings-reminder-time-input',
      class: 'input-field',
      value: s.reminderTime || '19:00',
      style: 'flex:1 1 auto;'
    });
    const remSetBtn = U.el('button', {
      type: 'button',
      id: 'settings-set-reminder-btn',
      class: 'btn btn-sm btn-primary',
      text: '🔔 Set Reminder',
      onClick: () => {
        const val = remIn.value || '19:00';
        global.GrammarSettings.updateSetting('reminderTime', val);
        const parts = val.split(':');
        const hh = parseInt(parts[0], 10) || 19;
        const mm = parseInt(parts[1], 10) || 0;
        if (global.AndroidBridge && typeof global.AndroidBridge.scheduleReminder === 'function') {
          try { global.AndroidBridge.scheduleReminder(hh, mm); } catch (e) {}
        } else if ('Notification' in window && window.Notification.requestPermission) {
          try { window.Notification.requestPermission().catch(() => {}); } catch (e) {}
        }
        U.toast('Daily study reminder set for ' + val + '!', 'success');
      }
    });
    const remOffBtn = U.el('button', {
      type: 'button',
      id: 'settings-clear-reminder-btn',
      class: 'btn btn-sm btn-outline',
      text: 'Off',
      onClick: () => {
        global.GrammarSettings.updateSetting('reminderTime', '');
        if (global.AndroidBridge && typeof global.AndroidBridge.cancelReminder === 'function') {
          try { global.AndroidBridge.cancelReminder(); } catch (e) {}
        }
        U.toast('Daily study reminder turned off.', 'info');
      }
    });
    remRow.appendChild(remIn);
    remRow.appendChild(remSetBtn);
    remRow.appendChild(remOffBtn);
    remBox.appendChild(remRow);
    form.appendChild(remBox);

    card.appendChild(form);

    // Quick Feature ON / OFF Switch Controls
    function makeSwitchCard(id, titleEn, subHi, isOn, onToggle) {
      const wrap = U.el('div', { class: 'setting-switch-card', id });
      const meta = U.el('div', { class: 'setting-switch-meta' }, [
        U.el('span', { class: 'setting-switch-title', text: titleEn }),
        U.el('span', { class: 'setting-switch-sub', text: subHi })
      ]);
      const grp = U.el('div', { class: 'setting-switch-group', role: 'group', 'aria-label': titleEn });
      const onBtn = U.el('button', {
        type: 'button',
        class: 'setting-switch-btn' + (isOn ? ' is-active' : ''),
        'data-switch-val': 'on',
        'aria-pressed': String(Boolean(isOn)),
        text: 'ON'
      });
      const offBtn = U.el('button', {
        type: 'button',
        class: 'setting-switch-btn' + (!isOn ? ' is-active' : ''),
        'data-switch-val': 'off',
        'aria-pressed': String(!isOn),
        text: 'OFF'
      });
      function setVisual(nextState) {
        onBtn.classList.toggle('is-active', nextState);
        offBtn.classList.toggle('is-active', !nextState);
        onBtn.setAttribute('aria-pressed', String(nextState));
        offBtn.setAttribute('aria-pressed', String(!nextState));
      }
      onBtn.addEventListener('click', () => { setVisual(true); onToggle(true); });
      offBtn.addEventListener('click', () => { setVisual(false); onToggle(false); });
      grp.appendChild(onBtn);
      grp.appendChild(offBtn);
      wrap.appendChild(meta);
      wrap.appendChild(grp);
      return wrap;
    }

    const switchBox = U.el('div', { id: 'settings-switch-controls', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    switchBox.appendChild(U.bilingualHeading('h2', {
      en: 'Quick Feature ON / OFF Switches (All Controls)',
      hi: 'सभी फ़ीचर के त्वरित ON / OFF स्विच बटन'
    }));
    const ecNow = (s && s.eyeCare) || {};
    const switchGrid = U.el('div', { class: 'setting-switch-grid' });
    switchGrid.appendChild(makeSwitchCard('sw-pinch-zoom', 'Double-Tap & Two-Finger Pinch Zoom', 'डबल-टैप व दो उँगली से ज़ूम इन / ज़ूम आउट', s.pinchDoubleTapZoom !== false, (val) => {
      global.GrammarSettings.updateSetting('pinchDoubleTapZoom', val);
      U.toast('Pinch & Double-Tap Zoom ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-topbar', 'Top Ribbon Up/Down Swipe Gesture', 'ऊपरी पट्टी को ऊपर स्वाइप से बंद व शीर्ष से नीचे स्वाइप से खोलें', s.gestureTopBarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureTopBarSwipe', val);
      U.toast('Top Ribbon Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-bottombar', 'Bottom Menu Bar Up/Down Swipe Gesture', 'निचली पट्टी को नीचे स्वाइप से बंद व तल से ऊपर स्वाइप से खोलें', s.gestureBottomBarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureBottomBarSwipe', val);
      U.toast('Bottom Bar Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-sidebar', 'Sidebar Left/Right Swipe Open/Close', 'बाएँ/दाएँ स्वाइप से साइडबार व मेन्यू ड्रॉअर स्मूद खोलें/बंद करें', s.gestureSidebarSwipe !== false, (val) => {
      global.GrammarSettings.updateSetting('gestureSidebarSwipe', val);
      U.toast('Sidebar Swipe Gesture ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-gesture-scroll-hide', 'Auto-Hide Ribbons on Page Scroll', 'पढ़ते समय पेज स्क्रॉल करने पर पट्टियाँ स्वतः छुपें (वैकल्पिक)', Boolean(s.gestureAutoHideOnScroll), (val) => {
      global.GrammarSettings.updateSetting('gestureAutoHideOnScroll', val);
      U.toast('Scroll Auto-Hide Ribbons ' + (val ? 'ON' : 'OFF'), 'info');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-sunlight', 'Sunlight High-Contrast Boost', 'तेज़ धूप में साफ पढ़ने का हाई-कंट्रास्ट मोड', Boolean(s.sunlightBoost), (val) => {
      global.GrammarSettings.updateSetting('sunlightBoost', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-reduced-motion', 'Reduced Motion (Calm UI)', 'कम एनिमेशन व हल्का शांत दृश्य', Boolean(s.reducedMotion), (val) => {
      global.GrammarSettings.updateSetting('reducedMotion', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-timed-games', 'Timed Game Countdown Mode', 'खेल व क्विज़ में 15-सेकंड टाइमर चालू रखें', Boolean(s.timedGames), (val) => {
      global.GrammarSettings.updateSetting('timedGames', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-sfx', 'Quiz & Milestone Sound Effects', 'सही उत्तर और ट्रॉफ़ी पर मधुर घंटी ध्वनि', Boolean(s.soundEffects), (val) => {
      global.GrammarSettings.updateSetting('soundEffects', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-roman-hindi', 'Romanized Hindi Hints', 'हिंदी शब्दों के साथ रोमन उच्चारण (जैसे: Paalan)', s.showRomanHindi !== false, (val) => {
      global.GrammarSettings.updateSetting('showRomanHindi', val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-bottom-nav', 'Mobile Scrollable Bottom Bar', 'मोबाइल में निचला शॉर्टकट बार दिखाएँ', !s.hideMobileBottomNav, (val) => {
      global.GrammarSettings.updateSetting('hideMobileBottomNav', !val);
    }));
    switchGrid.appendChild(makeSwitchCard('sw-voice-ducking', 'Voice Ducking During Speech', 'अंग्रेज़ी/हिंदी बोलते समय बैकग्राउंड ध्वनि धीमी हो', ecNow.voiceDucking !== false, (val) => {
      if (global.GrammarEyeCare && global.GrammarEyeCare.setVoiceDucking) {
        global.GrammarEyeCare.setVoiceDucking(val);
      } else {
        global.GrammarStorage.update((st) => { st.settings.eyeCare.voiceDucking = val; });
      }
    }));
    switchGrid.appendChild(makeSwitchCard('sw-haptic', 'Haptic Vibration Feedback', 'सही उत्तर, स्वाइप व पज़ल पूर्ण पर हल्का कंपन', s.hapticFeedback !== false, (val) => {
      global.GrammarSettings.updateSetting('hapticFeedback', val);
      if (val && U.triggerHaptic) U.triggerHaptic('ok');
    }));
    switchGrid.appendChild(makeSwitchCard('sw-confetti', 'Celebration Confetti Effects', '100% अध्याय या 80%+ मॉक स्कोर पर रंगीन उत्सव', s.confettiEnabled !== false, (val) => {
      global.GrammarSettings.updateSetting('confettiEnabled', val);
      if (val && U.launchCelebrationConfetti) U.launchCelebrationConfetti('Confetti Enabled!', 'उत्सव प्रभाव चालू!');
    }));
    switchBox.appendChild(switchGrid);
    card.appendChild(switchBox);

    // Visual Theme Swatches + Accent Color + Corner Style Customizer
    const customBox = U.el('div', { style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    customBox.appendChild(U.bilingualHeading('h2', {
      en: 'Visual Theme Swatches, Custom Accent & Card Corners',
      hi: 'थीम रंग प्रिव्यू, पसंदीदा एक्सेंट रंग और कोने की शैली'
    }));

    const catalog = (global.GrammarSettings && global.GrammarSettings.THEME_CATALOG) || [];
    const themeGrid = U.el('div', { class: 'settings-theme-grid', id: 'settings-theme-swatch-grid' });
    const allThemeCards = catalog.concat([
      { id: 'auto-schedule', label: '🕒 Auto Day–Night', bg: '#FAF3E6', accent: '#0A84FF' }
    ]);
    function syncVisualThemeCards(activeId) {
      themeGrid.querySelectorAll('[data-theme-card]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.themeCard === activeId);
      });
    }
    allThemeCards.forEach((item) => {
      const tBtn = U.el('button', {
        type: 'button',
        class: 'settings-theme-card' + (s.theme === item.id ? ' is-active' : ''),
        'data-theme-card': item.id
      });
      const pair = U.el('span', { class: 'dp-swatch-pair' });
      pair.appendChild(U.el('span', { class: 'dp-swatch-dot', style: 'background:' + item.bg + ';' }));
      pair.appendChild(U.el('span', { class: 'dp-swatch-dot', style: 'background:' + item.accent + ';' }));
      tBtn.appendChild(pair);
      tBtn.appendChild(U.el('span', { text: item.label }));
      tBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('theme', item.id);
        if (themeSelectEl) themeSelectEl.value = item.id;
        syncVisualThemeCards(item.id);
      });
      themeGrid.appendChild(tBtn);
    });
    customBox.appendChild(themeGrid);

    // Accent Color Picker
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Primary Accent Override / मुख्य बटन व लिंक रंग'
    }));
    const accentRow = U.el('div', { class: 'accent-picker-row', id: 'settings-accent-row' });
    const presets = (global.GrammarSettings && global.GrammarSettings.ACCENT_PRESETS) || {};
    const accentOpts = [{ id: 'theme', label: 'Theme Default', dot: 'linear-gradient(135deg,#1D4ED8,#10B981)' }]
      .concat(Object.keys(presets).map((k) => ({ id: k, label: presets[k].label, dot: presets[k].container })));

    function syncAccentUI(activeKey) {
      accentRow.querySelectorAll('[data-accent-key]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.accentKey === activeKey);
      });
    }
    accentOpts.forEach((opt) => {
      const aBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.accentColor || 'theme') === opt.id ? ' is-active' : ''),
        'data-accent-key': opt.id
      });
      aBtn.appendChild(U.el('span', { class: 'accent-chip-dot', style: 'background:' + opt.dot + ';' }));
      aBtn.appendChild(U.el('span', { text: opt.label }));
      aBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('accentColor', opt.id);
        syncAccentUI(opt.id);
      });
      accentRow.appendChild(aBtn);
    });

    const colorInput = U.el('input', {
      type: 'color',
      value: s.customHex || '#1D4ED8',
      'aria-label': 'Custom accent color picker',
      style: 'width:34px; height:30px; padding:0; border:1px solid var(--border-subtle); border-radius:6px; cursor:pointer; background:transparent;'
    });
    const customChip = U.el('button', {
      type: 'button',
      class: 'accent-chip' + (s.accentColor === 'custom' ? ' is-active' : ''),
      'data-accent-key': 'custom',
      text: 'Custom Hex'
    });
    customChip.addEventListener('click', () => {
      global.GrammarSettings.updateSetting('accentColor', 'custom');
      syncAccentUI('custom');
    });
    colorInput.addEventListener('input', () => {
      global.GrammarSettings.updateSetting('customHex', colorInput.value);
      global.GrammarSettings.updateSetting('accentColor', 'custom');
      syncAccentUI('custom');
    });
    accentRow.appendChild(customChip);
    accentRow.appendChild(colorInput);
    customBox.appendChild(accentRow);

    // Corner Style Picker
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Card Corner Style / कार्ड कोने की गोलाई'
    }));
    const cornerRow = U.el('div', { class: 'corner-picker-row', id: 'settings-corner-row' });
    [['sharp', 'Sharp (तेज़ कोने)'], ['standard', 'Standard (मानक)'], ['pill', 'Pill Bento (गोल बेंटो)']].forEach(([cid, clabel]) => {
      const cBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.cornerStyle || 'standard') === cid ? ' is-active' : ''),
        'data-corner-key': cid,
        text: clabel
      });
      cBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('cornerStyle', cid);
        cornerRow.querySelectorAll('[data-corner-key]').forEach((b) => b.classList.toggle('is-active', b.dataset.cornerKey === cid));
      });
      cornerRow.appendChild(cBtn);
    });
    customBox.appendChild(cornerRow);

    // Study Wallpaper Selector
    customBox.appendChild(U.el('div', {
      style: 'font-weight:700; font-size:0.86rem; margin-top:14px; color:var(--text-primary);',
      text: 'Soft Study Canvas Wallpaper / हल्का पृष्ठभूमि वॉलपेपर'
    }));
    const wpRow = U.el('div', { class: 'corner-picker-row', id: 'settings-wallpaper-row' });
    [
      ['none', 'None (Clean)'],
      ['aurora', '🌌 Aurora Glow'],
      ['mesh-blue', '💎 Sapphire Mesh'],
      ['warm-paper', '📜 Warm Parchment'],
      ['forest', '🌿 Mint Forest'],
      ['sunset', '🌅 Sunset Rose']
    ].forEach(([wid, wlbl]) => {
      const wBtn = U.el('button', {
        type: 'button',
        class: 'accent-chip' + ((s.wallpaperBg || 'none') === wid ? ' is-active' : ''),
        'data-wp-key': wid,
        text: wlbl
      });
      wBtn.addEventListener('click', () => {
        global.GrammarSettings.updateSetting('wallpaperBg', wid);
        wpRow.querySelectorAll('[data-wp-key]').forEach((b) => b.classList.toggle('is-active', b.dataset.wpKey === wid));
      });
      wpRow.appendChild(wBtn);
    });
    customBox.appendChild(wpRow);

    // Multi-Student Profile Manager inside Settings
    if (global.GrammarStorage && global.GrammarStorage.getProfiles) {
      const profWrap = U.el('div', { id: 'settings-profiles-box', style: 'margin-top:16px; padding-top:12px; border-top:1px dashed var(--border-subtle);' });
      profWrap.appendChild(U.el('div', { style: 'font-weight:700; font-size:0.86rem; margin-bottom:8px;', text: '👨‍🎓 Multi-Student Profiles (Separate Progress on One Device)' }));
      const pInfo = global.GrammarStorage.getProfiles();
      const profArr = (pInfo && pInfo.profiles) || [];
      const pRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; align-items:center; gap:8px;' });
      profArr.forEach((pf) => {
        const isCur = pf.id === pInfo.activeId;
        const wrap = U.el('div', { style: 'display:inline-flex; align-items:center; gap:4px;' });
        wrap.appendChild(U.el('button', {
          type: 'button',
          class: 'btn btn-sm ' + (isCur ? 'btn-primary' : 'btn-outline'),
          text: (isCur ? '✓ ' : '') + pf.name,
          onClick: () => {
            if (!isCur) {
              global.GrammarStorage.switchProfile(pf.id);
              if (global.GrammarSettings && global.GrammarSettings.applyAllSettings) global.GrammarSettings.applyAllSettings();
              if (global.GrammarProgress && global.GrammarProgress.refreshHeaderBadge) global.GrammarProgress.refreshHeaderBadge();
              U.toast('Switched profile to ' + pf.name, 'success');
              renderSettings(container);
            }
          }
        }));
        if (profArr.length > 1 && !isCur) {
          wrap.appendChild(U.el('button', {
            type: 'button',
            class: 'btn btn-sm btn-outline',
            title: 'Delete profile',
            text: '✕',
            onClick: () => {
              global.GrammarStorage.deleteProfile(pf.id);
              renderSettings(container);
            }
          }));
        }
        pRow.appendChild(wrap);
      });
      const newProfIn = U.el('input', { type: 'text', id: 'settings-new-profile-input', class: 'input-field', placeholder: 'New student name...', style: 'max-width:170px;' });
      const addProfBtn = U.el('button', {
        type: 'button',
        id: 'settings-add-profile-btn',
        class: 'btn btn-sm btn-primary',
        text: '+ Add Profile',
        onClick: () => {
          const nm = (newProfIn.value || '').trim();
          if (!nm) return;
          global.GrammarStorage.createProfile(nm);
          U.toast('Created & switched to "' + nm + '"', 'success');
          renderSettings(container);
        }
      });
      pRow.appendChild(newProfIn);
      pRow.appendChild(addProfBtn);
      profWrap.appendChild(pRow);
      customBox.appendChild(profWrap);
    }

    card.appendChild(customBox);

    // Voice Selector & Shadowing Practice Box
    const voiceBox = U.el('div', { id: 'settings-voice-box', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    voiceBox.appendChild(U.bilingualHeading('h2', {
      en: 'Voice Picker, Speech Repeat & Shadowing Practice',
      hi: 'वॉइस चयन (EN/HI), दोहराव व बोलकर अभ्यास विराम (Shadowing)'
    }));
    const voiceGrid = U.el('div', { class: 'grid-2', style: 'gap:12px; margin-top:8px;' });
    const enVoiceSel = U.el('select', { id: 'settings-en-voice', class: 'select-field' });
    const hiVoiceSel = U.el('select', { id: 'settings-hi-voice', class: 'select-field' });

    function populateVoices() {
      const av = U.getAvailableVoices ? U.getAvailableVoices() : { enVoices: [], hiVoices: [] };
      const curS = global.GrammarSettings.getSettings();
      enVoiceSel.innerHTML = '';
      enVoiceSel.appendChild(U.el('option', { value: '', text: 'Auto System English Voice' }));
      av.enVoices.forEach((v) => enVoiceSel.appendChild(U.el('option', { value: v.name, text: v.name + ' (' + v.lang + ')' })));
      enVoiceSel.value = curS.enVoice || '';

      hiVoiceSel.innerHTML = '';
      hiVoiceSel.appendChild(U.el('option', { value: '', text: 'Auto System Hindi Voice' }));
      av.hiVoices.forEach((v) => hiVoiceSel.appendChild(U.el('option', { value: v.name, text: v.name + ' (' + v.lang + ')' })));
      hiVoiceSel.value = curS.hiVoice || '';
    }
    populateVoices();
    if ('speechSynthesis' in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener('voiceschanged', populateVoices, { once: true });
    }
    enVoiceSel.addEventListener('change', () => global.GrammarSettings.updateSetting('enVoice', enVoiceSel.value));
    hiVoiceSel.addEventListener('change', () => global.GrammarSettings.updateSetting('hiVoice', hiVoiceSel.value));

    const enWrap = U.el('div', {}, [U.el('label', { style: 'display:block; font-weight:700; font-size:0.84rem; margin-bottom:4px;', text: 'Preferred English Voice (UK / US / IN)' }), enVoiceSel]);
    const hiWrap = U.el('div', {}, [U.el('label', { style: 'display:block; font-weight:700; font-size:0.84rem; margin-bottom:4px;', text: 'Preferred Hindi Voice / हिंदी आवाज़' }), hiVoiceSel]);
    voiceGrid.appendChild(enWrap);
    voiceGrid.appendChild(hiWrap);

    voiceGrid.appendChild(makeSelect('Default Repeat Loop / दोहराव', String(s.speechRepeat || 1), [
      ['1', '1× (Single Read)'],
      ['2', '2× (Repeat Twice)'],
      ['3', '3× (Deep Practice)']
    ], (v) => global.GrammarSettings.updateSetting('speechRepeat', Number(v))));

    voiceGrid.appendChild(makeSelect('Shadowing Gap Pause / बोलने का विराम', String(s.shadowingGap || 0), [
      ['0', 'Off (0s)'],
      ['2000', '2 Seconds Shadowing Pause'],
      ['3000', '3 Seconds Deep Shadowing Pause']
    ], (v) => global.GrammarSettings.updateSetting('shadowingGap', Number(v))));

    voiceBox.appendChild(voiceGrid);
    voiceBox.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-test-voice-btn',
        class: 'btn btn-sm btn-outline',
        text: '🔊 Test Selected Voice & Shadowing',
        onClick: () => U.speakBilingual('Practice makes English easy and clear.', 'अभ्यास से अंग्रेज़ी सरल और स्पष्ट हो जाती है।', 'both')
      }),
      U.el('button', {
        type: 'button',
        id: 'settings-test-sfx-btn',
        class: 'btn btn-sm btn-outline',
        text: '🔔 Test Quiz Chime SFX',
        onClick: () => U.playSfx && U.playSfx('milestone', { force: true })
      })
    ]));
    card.appendChild(voiceBox);

    // Eye-Care & Ambient Quick Settings Card
    const ecPref = (s && s.eyeCare) || {};
    const ecCard = U.el('div', { id: 'settings-eyecare-card', style: 'margin-top:20px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    ecCard.appendChild(U.bilingualHeading('h2', {
      en: 'Eye-Care Warmth, Reading Comfort & Ambient Controls',
      hi: 'नेत्र सुरक्षा, स्क्रीन गर्माहट व अध्ययन ध्वनि सेटिंग्स'
    }));
    const ecGrid = U.el('div', { class: 'grid-2', style: 'gap:12px; margin-top:8px;' });
    ecGrid.appendChild(makeSelect('Eye-Care Warmth Preset / स्क्रीन मोड', ecPref.warmth || 'day', [
      ['day', '☀️ Day Crisp (Default)'],
      ['cozy', '🌤️ Cozy Amber Reading'],
      ['night', '🌙 Night Warm Guard'],
      ['candle', '🕯️ Candlelight Deep Warm']
    ], (v) => {
      const bMap = { day: 100, cozy: 84, night: 60, candle: 70 };
      const patch = { warmth: v, brightness: bMap[v] || 100, mildWarm: v === 'cozy' || v === 'candle' };
      if (global.GrammarEyeCare && global.GrammarEyeCare.saveEC) {
        global.GrammarEyeCare.saveEC(patch);
      } else {
        global.GrammarStorage.update((st) => { Object.assign(st.settings.eyeCare, patch); });
      }
      if (global.GrammarEyeCare && global.GrammarEyeCare.applyOverlay) global.GrammarEyeCare.applyOverlay();
      U.toast('Eye-Care warmth set to ' + v, 'info');
    }));
    ecCard.appendChild(ecGrid);
    ecCard.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-open-eyecare-btn',
        class: 'btn btn-sm btn-outline',
        text: '🕯️ Open Eye-Care & 29 Ambient Sounds Panel',
        onClick: () => {
          const trigger = document.getElementById('eyecare-btn');
          if (trigger) trigger.click();
        }
      })
    ]));
    card.appendChild(ecCard);

    // Export / Import / Reset + One-Line GS1 Progress Code & IndexedDB Mirror Status
    const dataSection = U.el('div', { style: 'margin-top:24px; padding-top:16px; border-top:1px solid var(--border-subtle);' });
    dataSection.appendChild(U.bilingualHeading('h2', { en: 'Backup, Storage Stats & Granular Reset', hi: 'बैकअप, स्टोरेज स्थिति और रीसेट विकल्प' }));

    const idbStatusNow = (global.GrammarStorage && global.GrammarStorage.getIdbStatus) ? global.GrammarStorage.getIdbStatus() : 'synced';
    let savedBytes = 0;
    try { savedBytes = (window.localStorage.getItem('grammarsetu_state_v1') || '').length; } catch (e) {}
    const completedN = (progNow.completedChapters && progNow.completedChapters.length) || 0;
    const bmN = (progNow.bookmarks && progNow.bookmarks.length) || 0;
    const errN = (progNow.errorNotebook && progNow.errorNotebook.length) || 0;
    const custN = (progNow.customVocab && progNow.customVocab.length) || 0;

    dataSection.appendChild(U.el('div', {
      style: 'margin:8px 0; font-size:0.84rem;',
      id: 'settings-idb-badge',
      text: '🛡️ IndexedDB Mirror: ' + idbStatusNow.toUpperCase() + ' · Saved Size: ' + Math.max(1, Math.round(savedBytes / 1024)) + ' KB (' + completedN + ' chapters · ' + bmN + ' bookmarks · ' + errN + ' errors · ' + custN + ' custom words)'
    }));

    const codeWrap = U.el('div', { id: 'settings-code-backup-box', style: 'background:var(--bg-surface-2); border:1px solid var(--border-subtle); border-radius:10px; padding:12px; margin-bottom:12px;' });
    const codeInput = U.el('input', {
      type: 'text',
      id: 'settings-gs1-code-input',
      class: 'input-field',
      placeholder: 'Click "Generate GS1 Code" or paste saved GS1:... code here to restore',
      style: 'margin-bottom:8px; font-family:monospace; font-size:0.8rem;'
    });
    const codeBtns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' }, [
      U.el('button', {
        type: 'button',
        id: 'settings-gen-gs1-btn',
        class: 'btn btn-sm btn-primary',
        text: '📋 Generate & Copy GS1 Code',
        onClick: () => {
          const code = global.GrammarStorage.exportCompactCode();
          codeInput.value = code;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => {});
          }
          U.toast('Compact GS1 Progress Code generated!', 'success');
        }
      }),
      U.el('button', {
        type: 'button',
        id: 'settings-restore-gs1-btn',
        class: 'btn btn-sm btn-outline',
        text: '📥 Restore From GS1 Code',
        onClick: () => {
          const res = global.GrammarStorage.importCompactCode(codeInput.value);
          if (!res.ok) U.toast(res.error, 'error');
          else {
            global.GrammarSettings.applySettings(res.state.settings);
            global.GrammarProgress.refreshHeaderBadge();
            U.toast('Progress restored from GS1 Code! / कोड से प्रगति पुनर्स्थापित हुई!', 'success');
            renderSettings(container);
          }
        }
      })
    ]);
    codeWrap.appendChild(codeInput);
    codeWrap.appendChild(codeBtns);
    dataSection.appendChild(codeWrap);

    const btnRow = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:10px; margin-top:10px;' });

    btnRow.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-primary',
      text: 'Export Progress JSON / डेटा डाउनलोड करें',
      onClick: () => {
        U.downloadFile('grammarsimulator-backup.json', global.GrammarStorage.exportJson(), 'application/json');
        U.toast('Exported progress JSON!', 'success');
      }
    }));

    const fileInput = U.el('input', { type: 'file', accept: '.json,application/json', class: 'sr-only', id: 'import-json-file' });
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const res = global.GrammarStorage.importJson(String(reader.result || ''));
        if (!res.ok) {
          U.toast(res.error, 'error');
        } else {
          global.GrammarSettings.applySettings(res.state.settings);
          global.GrammarProgress.refreshHeaderBadge();
          U.toast('Progress imported successfully! / डेटा सफलतापूर्वक आयात हुआ!', 'success');
          renderSettings(container);
        }
      };
      reader.readAsText(f);
    });

    btnRow.appendChild(fileInput);
    btnRow.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-outline',
      text: 'Import Progress JSON / डेटा आयात करें',
      onClick: () => fileInput.click()
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-reset-prefs-btn',
      class: 'btn btn-outline',
      text: '↺ Reset Only Settings / केवल सेटिंग्स रीसेट करें',
      onClick: performSettingsOnlyReset
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-clear-errors-btn',
      class: 'btn btn-amber',
      text: '🧹 Clear Errors & Bookmarks / त्रुटियाँ व बुकमार्क साफ़ करें',
      onClick: confirmClearErrorsAndNotes
    }));

    btnRow.appendChild(U.el('button', {
      type: 'button',
      id: 'settings-reset-all-btn',
      class: 'btn btn-danger',
      text: '⚠️ Reset All Progress & Settings / सब कुछ रीसेट करें',
      onClick: confirmFullReset
    }));

    dataSection.appendChild(btnRow);
    card.appendChild(dataSection);
    card.appendChild(U.el('div', { style: 'margin-top:16px; padding-top:14px; border-top:1px dashed var(--border-subtle); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;' }, [
      U.el('span', { style: 'font-size:0.86rem; color:var(--text-secondary);', text: 'Looking for Internet App Update or Wi-Fi / Hotspot / Bluetooth APK Sharing?' }),
      U.el('a', { href: '#/update-share', class: 'btn btn-sm btn-primary', text: '🔄 Open App Update & Share Tab →' })
    ]));
    container.appendChild(card);
  }

  function buildAppUpdateAndShareCard(U) {
    const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/ALEX-ER97/GrammarSimulator/main/update.json';
    const RELEASE_DL_URL = 'https://github.com/ALEX-ER97/GrammarSimulator/raw/main/app/GrammarSimulator.apk';
    const FALLBACK_HISTORY = [
      {
        versionCode: 25,
        versionName: '2.7.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'All 75 Chapters Easy-Learning Suite: ELI5 plain-language toggle, interactive color-coded Formula Builder, Wrong vs Right Trap Matrix + Exam Trap alert, Interactive Mastery Flow Chart SVG, 2-Min Audio Summary lecture, 3-line highlighted Mini Story, Self-Check Checklist & inline Personal Trick note.', hi: 'सभी 75 अध्यायों में ELI5 सरल मोड, रंगीन Formula Builder, गलत बनाम सही चार्ट, SVG फ्लो चार्ट, 2-मिनट ऑडियो लेक्चर, 3-लाइन मिनी स्टोरी, चेकलिस्ट और मेरी ट्रिक नोट जोड़ा।' },
          { type: 'add', en: 'Expanded chapter-boost.js from 32 to ALL 75 chapters (Stages 0–5 including Stage 3–5!) + cleaned duplicate sec.appendChild(head) in lesson-renderer.js.', hi: 'शेष सभी 43 अध्यायों को chapter-boost.js में जोड़कर 75/75 पूर्ण किया और lesson-renderer.js की डुप्लीकेट पंक्ति साफ़ की।' }
        ]
      },
      {
        versionCode: 24,
        versionName: '2.6.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/d632164/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Added 6 Mega Lab Tools (#/lab → 20 Tools): SVG Sentence Syntax Tree, WPM Typing Speed Trainer, 30-Day Walk & Listen Podcast, Pocket Exam Cheat-Cards (PNG/Print), Idioms Mini-Stories & Offline .gsdeck Share Code.', hi: '6 नए मेगा लैब टूल्स (Syntax Tree, WPM टाइपिंग टेस्ट, 30-दिन पॉडकास्ट, पॉकेट चीट-कार्ड्स, मुहावरा कहानियाँ व ऑफ़लाइन डेक शेयर) जोड़े।' },
          { type: 'add', en: 'Added Android Home Screen Daily Word Widget, rotating 30-Word Daily Study Notifications & Laptop Shift+? Keyboard Shortcuts Cheat-Sheet Modal.', hi: 'Android होम स्क्रीन Daily Word विजेट, रोज़ नए शब्द वाली नोटिफ़िकेशन व लैपटॉप Shift+? शॉर्टकट शीट जोड़ी।' }
        ]
      },
      {
        versionCode: 23,
        versionName: '2.5.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/10883ee/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed sw.js offline cache (added all 29 missing core data files), Android splash animator leaks & stale counts (87k+ Vocab, 14 Tools, 32 Games, 29 Sounds).', hi: 'sw.js ऑफ़लाइन कैश में छूटी सभी 29 डेटा फ़ाइलें जोड़ीं, Android स्प्लैश लीक व पुराने काउंट ठीक किए।' },
          { type: 'add', en: 'Added SHA-256 verification + Clear Update Cache, Ctrl+K Smart Action Launcher, Unseen Passage Comprehension Lab, Phonics & Letter-Trace Board, Weekly Report Share & Streak Rescue Quiz.', hi: 'SHA-256 सुरक्षा जाँच, कैश सफ़ाई, Ctrl+K स्मार्ट कमांड, अनसीन पैसेज लैब, 44 फ़ोनिक्स व ट्रेसिंग बोर्ड, साप्ताहिक रिपोर्ट शेयर और स्ट्रीक रेस्क्यू क्विज़ जोड़ा।' }
        ]
      },
      {
        versionCode: 22,
        versionName: '2.4.10',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/ea7e0b3/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed splash logo & orbital rings alignment — rings now orbit dead-center around the app icon cleanly above the title text.', hi: 'ओपनिंग स्क्रीन पर लोगो और गोल रिंग्स बिल्कुल केंद्र में सेट किए — अब टेक्स्ट से नहीं टकराते।' },
          { type: 'add', en: 'Added 60fps cosmic aurora animated background, twinkling stars & shimmering animated GrammarSimulator title text.', hi: 'चलता हुआ कॉस्मिक ऑरोरा बैकग्राउंड, चमकते कण और झिलमिलाता टेक्स्ट एनीमेशन जोड़ा।' },
          { type: 'add', en: 'Added pre-download "What\'s Fixed & Added" checklist + Older Versions APK Download Archive (v2.4.0–v2.4.9).', hi: 'डाउनलोड से पहले नए बदलावों की सूची और पुराने सभी वर्ज़न डाउनलोड करने की सुविधा जोड़ी।' }
        ]
      },
      {
        versionCode: 21,
        versionName: '2.4.9',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/6a4839b/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Stopped Eye-Care & Aa popovers from automatically closing the top menu bar when clicked or scrolled.', hi: 'Eye-Care व Aa पॉपओवर दबाने/स्क्रॉल करने पर ऊपरी बार बंद होने की समस्या ठीक की।' },
          { type: 'fix', en: 'Polished bottom bar swipe, drawer drag animation & prevented two quick swipes from false double-tap zoom.', hi: 'बॉटम बार, साइडबार स्वाइप स्मूद किया व दो बार स्क्रॉल करने पर गलती से ज़ूम होने की समस्या हटाई।' }
        ]
      },
      {
        versionCode: 20,
        versionName: '2.4.8',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/95e0a71/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Replaced heavy FFT Convolver with Zero-FFT stereo room & peak limiter for crystal-clear glitch-free Eye-Care sounds.', hi: 'Eye-Care की फटती व रुकती ध्वनियों को Zero-FFT ऑडियो इंजन से बिल्कुल साफ़ किया।' },
          { type: 'fix', en: 'Fixed home Spotlight & grid cards clipping off the right edge on narrow mobile screens.', hi: 'मोबाइल पर होम कार्ड्स के दाईं ओर स्क्रीन से बाहर कटने की समस्या ठीक की।' }
        ]
      },
      {
        versionCode: 19,
        versionName: '2.4.7',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/556607d/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed web Eye-Care/Aa popover clipping & enabled desktop GrammarSimulator marquee across screen sizes.', hi: 'वेब वर्ज़न में Eye-Care/Aa पॉपओवर कटने व शीर्षक स्क्रॉल समस्या ठीक की।' }
        ]
      },
      {
        versionCode: 18,
        versionName: '2.4.6',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/a313c80/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Individual Settings ON/OFF switches for gestures + sticky closed ribbons.', hi: 'Settings में हर स्वाइप जेस्चर का अलग ON/OFF स्विच और स्टिकी रिबन जोड़ा।' }
        ]
      },
      {
        versionCode: 17,
        versionName: '2.4.5',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/17de004/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Smart Roman-Hindi ("haath" -> "Hand") & fuzzy spell-correct Quick Dictionary.', hi: 'रोमन-हिंदी व गलत स्पेलिंग सुधार के साथ Quick Dictionary अपग्रेड।' }
        ]
      },
      {
        versionCode: 16,
        versionName: '2.4.4',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/e7428b0/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: '1-tap OTA update auto-resume after permission + per-version APK caching.', hi: 'इंस्टॉल अनुमति के बाद अपडेट ऑटो-इंस्टॉल व कैश सुधार।' }
        ]
      },
      {
        versionCode: 15,
        versionName: '2.4.3',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/b58e827/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Tinder-style Update/Share GUI cards, single-bundle fast startup & full GrammarSimulator rebrand.', hi: 'रंगीन Update/Share कार्ड्स, तेज़ स्टार्टअप व GrammarSimulator नाम।' }
        ]
      },
      {
        versionCode: 14,
        versionName: '2.4.2',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/49591cc/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Smooth auto-scrolling marquee for mobile GrammarSimulator header title.', hi: 'मोबाइल हेडर में चलता हुआ GrammarSimulator शीर्षक।' }
        ]
      },
      {
        versionCode: 13,
        versionName: '2.4.1',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/658ca03/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Dedicated App Update & Share navigation tab (#/update-share).', hi: 'साइडबार व मोबाइल मेन्यू में अलग App Update & Share टैब।' }
        ]
      },
      {
        versionCode: 12,
        versionName: '2.4.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/192d3a4/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Initial Internet OTA Updater + Offline Bluetooth / Quick Share & Wi-Fi Hotspot APK sharing.', hi: 'इंटरनेट अपडेट और Bluetooth व Wi-Fi/Hotspot ऑफ़लाइन APK शेयरिंग।' }
        ]
      }
    ];

    let ver = { versionCode: 25, versionName: '2.7.0', isNativeApk: false, repo: 'ALEX-ER97/GrammarSimulator' };
    if (global.AndroidBridge && typeof global.AndroidBridge.getAppVersionInfo === 'function') {
      try {
        const parsed = JSON.parse(global.AndroidBridge.getAppVersionInfo());
        if (parsed && parsed.versionCode) ver = parsed;
      } catch (_) {}
    }

    function createStatusCallout(kind, titleEn, bodyHi) {
      const box = U.el('div', { class: 'us-status-callout is-' + kind });
      box.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.88rem; color:var(--text-primary);', text: (kind === 'tip' ? '✅ ' : (kind === 'warn' ? '⚠️ ' : 'ℹ️ ')) + titleEn }));
      if (bodyHi) {
        box.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary); line-height:1.45;', text: bodyHi }));
      }
      return box;
    }

    function buildChangelogBullets(items) {
      const ul = U.el('ul', { class: 'us-ver-bullets' });
      (items || []).forEach((item) => {
        const isFix = item && item.type === 'fix';
        const li = U.el('li', { class: 'us-ver-bullet' }, [
          U.el('span', { class: 'us-chg-tag ' + (isFix ? 'is-fix' : 'is-add'), text: isFix ? '🛠️ Fix' : '✨ New' }),
          U.el('div', { style: 'min-width:0;' }, [
            U.el('span', { style: 'font-weight:600;', text: item.en || '' }),
            item.hi ? U.el('span', { class: 'us-ver-hi', lang: 'hi', text: item.hi }) : null
          ].filter(Boolean))
        ]);
        ul.appendChild(li);
      });
      return ul;
    }

    function triggerApkDownloadOrInstall(targetApkUrl, targetCode, targetName, btnEl, statusEl, expectedSha256) {
      if (global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(targetCode) && typeof global.AndroidBridge.installDownloadedUpdate === 'function' && !expectedSha256) {
        global.AndroidBridge.installDownloadedUpdate(targetCode);
        if (statusEl) statusEl.textContent = '📦 Opening Android Installer for v' + targetName + '...';
        return;
      }
      if (global.AndroidBridge && (typeof global.AndroidBridge.downloadAndInstallUpdateVersionSha === 'function' || typeof global.AndroidBridge.downloadAndInstallUpdateVersion === 'function' || typeof global.AndroidBridge.downloadAndInstallUpdate === 'function')) {
        if (btnEl) {
          btnEl.disabled = true;
          btnEl.textContent = '⏳ Downloading v' + targetName + '...';
        }
        global.__onAppUpdateDownloadProgress = (pct) => {
          if (statusEl) statusEl.textContent = 'Downloading v' + targetName + ': ' + pct + '%';
        };
        global.__onAppUpdatePermissionNeeded = () => {
          if (statusEl) statusEl.textContent = '🔐 Allow "Install unknown apps" — Installer will open automatically when you return!';
        };
        global.__onAppUpdateDownloadDone = (dlOk, dlMsg) => {
          if (btnEl) {
            btnEl.disabled = false;
            const cachedNow = dlOk || Boolean(global.AndroidBridge.isUpdateDownloaded && global.AndroidBridge.isUpdateDownloaded(targetCode));
            btnEl.textContent = cachedNow ? ('📦 Install Downloaded v' + targetName) : ('⬇️ Download & Install v' + targetName);
          }
          if (statusEl) {
            statusEl.textContent = dlOk ? ('✅ v' + targetName + ' verified & ready — opening Android Installer...') : ('❌ Download error: ' + dlMsg);
          }
        };
        if (typeof global.AndroidBridge.downloadAndInstallUpdateVersionSha === 'function') {
          global.AndroidBridge.downloadAndInstallUpdateVersionSha(targetApkUrl, targetCode, expectedSha256 || '');
        } else if (typeof global.AndroidBridge.downloadAndInstallUpdateVersion === 'function') {
          global.AndroidBridge.downloadAndInstallUpdateVersion(targetApkUrl, targetCode);
        } else {
          global.AndroidBridge.downloadAndInstallUpdate(targetApkUrl);
        }
      } else {
        window.open(targetApkUrl, '_blank', 'noopener');
      }
    }

    const shell = U.el('section', {
      class: 'us-shell-wrap',
      id: 'app-update-share-card'
    });

    const cardsGrid = U.el('div', { class: 'us-cards-grid' });

    // =========================================================================
    // CARD 1: Internet OTA App Update (Tinder Ocean-Indigo Card)
    // =========================================================================
    const updCard = U.el('article', { class: 'us-tinder-card us-card-ocean' });
    const updBanner = U.el('div', { class: 'us-tinder-banner us-banner-ocean' });
    updBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    updBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '☁️ GitHub Internet OTA' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '🚀' })
    ]));
    updBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Check & Install App Update' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'इंटरनेट से नया वर्ज़न जांचें और तुरंत अपडेट करें' })
    ]));
    updCard.appendChild(updBanner);

    const updBody = U.el('div', { class: 'us-tinder-body' });
    updBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'v' + ver.versionName + ' Active' }),
      U.el('span', { class: 'us-mini-chip', text: 'Progress Preserved' }),
      U.el('span', { class: 'us-mini-chip', text: 'Direct APK' })
    ]));

    let savedUrl = DEFAULT_UPDATE_URL;
    try { savedUrl = localStorage.getItem('gs_update_manifest_url') || DEFAULT_UPDATE_URL; } catch (_) {}
    const urlIn = U.el('input', {
      type: 'url',
      id: 'app-update-url-input',
      class: 'input-field',
      value: savedUrl,
      placeholder: DEFAULT_UPDATE_URL,
      style: 'font-size:0.78rem;'
    });
    const checkBtn = U.el('button', {
      type: 'button',
      id: 'app-check-update-btn',
      class: 'btn btn-sm us-btn-ocean',
      text: '🔄 Check for App Update'
    });
    const resetUrlBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: '↺ Default Repo URL',
      onClick: () => {
        urlIn.value = DEFAULT_UPDATE_URL;
        try { localStorage.setItem('gs_update_manifest_url', DEFAULT_UPDATE_URL); } catch (_) {}
      }
    });
    const clearCacheBtn = U.el('button', {
      type: 'button',
      id: 'app-clear-update-cache-btn',
      class: 'btn btn-sm btn-outline',
      text: '🧹 Clear Update Cache',
      onClick: () => {
        if (global.AndroidBridge && typeof global.AndroidBridge.clearUpdateCache === 'function') {
          const removed = global.AndroidBridge.clearUpdateCache();
          U.toast('Cleared ' + removed + ' cached update file(s).', 'success');
          renderVersionHistory();
        } else if (typeof caches !== 'undefined') {
          U.toast('Update APK cache is managed inside the Android app.', 'info');
        } else {
          U.toast('No cached APK files to clear.', 'info');
        }
      }
    });
    const statusBox = U.el('div', { id: 'app-update-status-box', style: 'font-size:0.84rem;' });
    const installedEntry = FALLBACK_HISTORY.find((h) => Number(h.versionCode) === Number(ver.versionCode)) || FALLBACK_HISTORY[0];
    const currentPreview = U.el('div', { class: 'us-changelog-box', id: 'app-current-changelog-box' }, [
      U.el('div', { class: 'us-changelog-head' }, [
        U.el('span', { text: '📋 Installed v' + ver.versionName + ' — Fixed & Added' }),
        U.el('span', { lang: 'hi', style: 'font-size:0.74rem; color:var(--text-muted);', text: 'वर्तमान वर्ज़न की विशेषताएँ' })
      ]),
      buildChangelogBullets(installedEntry ? installedEntry.items : [])
    ]);

    let activeHistoryList = FALLBACK_HISTORY.slice();
    let historyFilter = 'all';
    let showAllHistory = false;
    const historyMount = U.el('div', { id: 'app-version-history-list', class: 'us-history-list' });
    const historyToggleBtn = U.el('button', {
      type: 'button',
      id: 'app-history-toggle-btn',
      class: 'btn btn-sm btn-outline',
      style: 'margin-top:12px;',
      onClick: () => {
        showAllHistory = !showAllHistory;
        renderVersionHistory();
      }
    });

    function renderVersionHistory() {
      historyMount.innerHTML = '';
      const filtered = activeHistoryList.filter((item) => {
        const code = Number(item.versionCode) || 0;
        if (historyFilter === 'archive') return code < ver.versionCode;
        if (historyFilter === 'latest') return code >= ver.versionCode;
        return true;
      });
      const visible = showAllHistory ? filtered : filtered.slice(0, 4);
      visible.forEach((entry, idx) => {
        const code = Number(entry.versionCode) || 0;
        const name = String(entry.versionName || code);
        const isInstalled = code === Number(ver.versionCode);
        const isNewer = code > Number(ver.versionCode);
        const dlUrl = String(entry.apkUrl || RELEASE_DL_URL);
        const card = U.el('article', { class: 'us-ver-card t' + (idx % 4), 'data-ver-code': String(code) });

        const stateLabel = isInstalled ? '✅ Installed' : (isNewer ? '🆕 New Update' : '⏪ Older Archive');
        const stateCls = 'us-ver-state' + (isInstalled ? ' is-installed' : (isNewer ? ' is-newer' : ''));
        card.appendChild(U.el('div', { class: 'us-ver-head' }, [
          U.el('span', { class: 'us-ver-badge', text: 'v' + name + ' (Build ' + code + ')' }),
          U.el('span', { class: stateCls, text: stateLabel })
        ]));
        if (entry.date) {
          card.appendChild(U.el('div', { style: 'font-size:0.74rem; color:var(--text-muted); font-weight:700;', text: '📅 Released: ' + entry.date }));
        }
        card.appendChild(buildChangelogBullets(entry.items || []));

        const verProg = U.el('div', { style: 'font-size:0.76rem; font-weight:700; color:var(--primary);' });
        const cached = Boolean(global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(code));
        const dlBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (isNewer ? 'us-btn-emerald' : (isInstalled ? 'btn-outline' : 'us-btn-ocean')),
          text: cached ? ('📦 Install v' + name) : (isInstalled ? ('⬇️ Re-download v' + name) : ('⬇️ Download APK v' + name)),
          onClick: () => triggerApkDownloadOrInstall(dlUrl, code, name, dlBtn, verProg, entry.sha256 || '')
        });
        const openBrowserLink = U.el('a', {
          href: dlUrl,
          target: '_blank',
          rel: 'noopener',
          class: 'btn btn-xs btn-outline',
          text: '🌐 Direct Link'
        });
        card.appendChild(U.el('div', { class: 'us-ver-actions' }, [dlBtn, openBrowserLink]));
        card.appendChild(verProg);
        historyMount.appendChild(card);
      });

      if (filtered.length > 4) {
        historyToggleBtn.hidden = false;
        historyToggleBtn.textContent = showAllHistory
          ? ('▴ Show Fewer Versions (' + filtered.length + ' total)')
          : ('▾ Show All ' + filtered.length + ' Versions / सभी पुराने वर्ज़न देखें');
      } else {
        historyToggleBtn.hidden = true;
      }
    }

    function handleManifestPayload(ok, rawOrErr, isSilent) {
      checkBtn.disabled = false;
      checkBtn.textContent = '🔄 Check for App Update';
      if (!ok) {
        if (isSilent) return;
        statusBox.innerHTML = '';
        statusBox.appendChild(createStatusCallout('warn', 'Could Not Reach Update Server', 'अपडेट सर्वर से संपर्क नहीं हो सका — इंटरनेट जांचें या GitHub Repo में update.json जांचें। (' + String(rawOrErr || '') + ')'));
        return;
      }
      let data = null;
      try {
        data = typeof rawOrErr === 'string' ? JSON.parse(rawOrErr) : rawOrErr;
      } catch (e) {
        if (isSilent) return;
        statusBox.innerHTML = '';
        statusBox.appendChild(createStatusCallout('warn', 'Invalid update.json Format', 'update.json फ़ाइल सही JSON प्रारूप में नहीं है।'));
        return;
      }
      if (Array.isArray(data && data.history) && data.history.length) {
        activeHistoryList = data.history;
        renderVersionHistory();
      }
      statusBox.innerHTML = '';
      const remoteCode = Number(data && data.versionCode) || 0;
      const remoteName = String((data && data.versionName) || remoteCode);
      const apkUrl = String((data && data.apkUrl) || RELEASE_DL_URL);

      const changelogItems = Array.isArray(data && data.changelog) && data.changelog.length
        ? data.changelog
        : ((data && (data.notes || data.notesHi))
            ? [{ type: 'add', en: data.notes || '', hi: data.notesHi || '' }]
            : []);

      if (remoteCode > ver.versionCode) {
        const panel = U.el('div', { class: 'us-status-callout is-tip' });
        panel.appendChild(U.el('div', { style: 'font-weight:900; color:var(--success-text); font-size:0.92rem;', text: '🆕 New Update Available: v' + remoteName + ' (Build ' + remoteCode + ')' }));
        if (changelogItems.length) {
          const chgBox = U.el('div', { class: 'us-changelog-box', id: 'app-remote-changelog-box' }, [
            U.el('div', { class: 'us-changelog-head' }, [
              U.el('span', { text: '🔍 What\'s Fixed & Added in v' + remoteName + ' (Before Download)' }),
              U.el('span', { lang: 'hi', style: 'font-size:0.74rem; color:var(--text-muted);', text: 'डाउनलोड से पहले नए सुधार देखें' })
            ]),
            buildChangelogBullets(changelogItems)
          ]);
          panel.appendChild(chgBox);
        }
        if (data && (data.sizeMb || data.sha256)) {
          const metaStrip = U.el('div', { class: 'us-feature-chips', style: 'margin-top:6px;' });
          if (data.sizeMb) metaStrip.appendChild(U.el('span', { class: 'us-mini-chip', text: '📦 Size: ' + data.sizeMb + ' MB' }));
          if (data.sha256) metaStrip.appendChild(U.el('span', { class: 'us-mini-chip', title: 'SHA-256: ' + data.sha256, text: '🔒 SHA-256: ' + String(data.sha256).slice(0, 12) + '…' }));
          panel.appendChild(metaStrip);
        }
        const progEl = U.el('div', { id: 'app-update-dl-progress', style: 'margin-top:6px; font-weight:700; font-size:0.8rem;' });
        const alreadyCached = Boolean(global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(remoteCode));
        const installBtn = U.el('button', {
          type: 'button',
          id: 'app-install-update-btn',
          class: 'btn btn-sm us-btn-emerald',
          style: 'margin-top:8px;',
          text: alreadyCached ? ('📦 Install Downloaded v' + remoteName) : ('⬇️ Download & Install v' + remoteName),
          onClick: () => triggerApkDownloadOrInstall(apkUrl, remoteCode, remoteName, installBtn, progEl, (data && data.sha256) || '')
        });
        panel.appendChild(installBtn);
        panel.appendChild(progEl);
        statusBox.appendChild(panel);
      } else {
        const upBox = createStatusCallout('tip', 'App is Up to Date! (v' + ver.versionName + ')', 'आपका GrammarSimulator ऐप पहले से नवीनतम वर्ज़न (v' + ver.versionName + ') पर है।');
        if (changelogItems.length) {
          upBox.appendChild(U.el('div', { style: 'margin-top:4px; font-size:0.78rem; font-weight:800; color:var(--text-primary);', text: '✨ Latest Release Notes (v' + remoteName + '):' }));
          upBox.appendChild(buildChangelogBullets(changelogItems));
        }
        statusBox.appendChild(upBox);
      }
    }

    function runUpdateCheck(isSilent) {
      const targetUrl = (urlIn.value || DEFAULT_UPDATE_URL).trim();
      if (!isSilent) {
        try { localStorage.setItem('gs_update_manifest_url', targetUrl); } catch (_) {}
        checkBtn.disabled = true;
        checkBtn.textContent = '⏳ Checking...';
        statusBox.textContent = 'Checking ' + targetUrl + ' ...';
      }
      if (global.AndroidBridge && typeof global.AndroidBridge.checkForAppUpdate === 'function') {
        global.__onAppUpdateCheckResult = (ok, rawOrErr) => handleManifestPayload(ok, rawOrErr, isSilent);
        global.AndroidBridge.checkForAppUpdate(targetUrl);
      } else if (typeof fetch === 'function') {
        fetch(targetUrl, { cache: 'no-store' })
          .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
          .then((txt) => handleManifestPayload(true, txt, isSilent))
          .catch((err) => handleManifestPayload(false, err && err.message ? err.message : 'Network error', isSilent));
      } else {
        handleManifestPayload(false, 'Fetch API unavailable', isSilent);
      }
    }

    checkBtn.addEventListener('click', () => runUpdateCheck(false));
    renderVersionHistory();
    setTimeout(() => runUpdateCheck(true), 120);

    updBody.appendChild(currentPreview);
    updBody.appendChild(urlIn);
    updBody.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [checkBtn, resetUrlBtn, clearCacheBtn]));
    updBody.appendChild(statusBox);
    updCard.appendChild(updBody);
    cardsGrid.appendChild(updCard);

    // =========================================================================
    // CARD 2: Offline Bluetooth & Quick Share (Tinder Emerald Card)
    // =========================================================================
    const btCard = U.el('article', { class: 'us-tinder-card us-card-emerald' });
    const btBanner = U.el('div', { class: 'us-tinder-banner us-banner-emerald' });
    btBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    btBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '📲 Zero-Internet Transfer' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '📤' })
    ]));
    btBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Bluetooth & Quick Share' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'बिना इंटरनेट दोस्तों को सीधा .apk इंस्टॉलर भेजें' })
    ]));
    btCard.appendChild(btBanner);

    const btBody = U.el('div', { class: 'us-tinder-body' });
    btBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'Bluetooth' }),
      U.el('span', { class: 'us-mini-chip', text: 'Nearby / Quick Share' }),
      U.el('span', { class: 'us-mini-chip', text: 'WhatsApp APK' })
    ]));
    btBody.appendChild(U.el('p', { style: 'margin:0; font-size:0.84rem; color:var(--text-secondary); line-height:1.5;', text: 'Share GrammarSimulator.apk directly from your installed app to any nearby Android phone without using mobile data.' }));
    btBody.appendChild(U.el('p', { lang: 'hi', style: 'margin:0; font-size:0.82rem; color:var(--text-muted); line-height:1.5;', text: 'बिना मोबाइल डेटा खर्च किए Bluetooth, Quick Share या Nearby Share से सीधे ऐप साझा करें।' }));

    const shareApkBtn = U.el('button', {
      type: 'button',
      id: 'app-share-apk-btn',
      class: 'btn btn-sm us-btn-emerald',
      style: 'margin-top:auto;',
      text: '📤 Share APK (Bluetooth / Quick Share)',
      onClick: () => {
        if (global.AndroidBridge && typeof global.AndroidBridge.shareApk === 'function') {
          global.AndroidBridge.shareApk();
        } else if (navigator.share) {
          navigator.share({ title: 'GrammarSimulator Offline App', text: 'Download GrammarSimulator APK (Dev: RAJ KUMAR)', url: RELEASE_DL_URL }).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(RELEASE_DL_URL);
          U.toast('APK download link copied!', 'success');
        } else {
          window.open(RELEASE_DL_URL, '_blank', 'noopener');
        }
      }
    });
    btBody.appendChild(shareApkBtn);
    btCard.appendChild(btBody);
    cardsGrid.appendChild(btCard);

    // =========================================================================
    // CARD 3: Local Wi-Fi / Hotspot Server (Tinder Violet-Sunset Card)
    // =========================================================================
    const wifiCard = U.el('article', { class: 'us-tinder-card us-card-sunset' });
    const wifiBanner = U.el('div', { class: 'us-tinder-banner us-banner-sunset' });
    wifiBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    wifiBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '📡 Hotspot / Wi-Fi Server' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '📶' })
    ]));
    wifiBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Wi-Fi & Hotspot Browser Link' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'दूसरे फ़ोन के ब्राउज़र से तेज़ ऑफ़लाइन APK डाउनलोड' })
    ]));
    wifiCard.appendChild(wifiBanner);

    const wifiBody = U.el('div', { class: 'us-tinder-body' });
    wifiBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'No Cable' }),
      U.el('span', { class: 'us-mini-chip', text: 'High-Speed Wi-Fi' }),
      U.el('span', { class: 'us-mini-chip', text: 'Chrome Download' })
    ]));
    wifiBody.appendChild(U.el('p', { style: 'margin:0; font-size:0.84rem; color:var(--text-secondary); line-height:1.5;', text: 'Turn ON your phone Hotspot, start this built-in HTTP server, and let friends download the APK straight from Chrome!' }));
    wifiBody.appendChild(U.el('p', { lang: 'hi', style: 'margin:0; font-size:0.82rem; color:var(--text-muted); line-height:1.5;', text: 'Hotspot चालू करके नीचे बटन दबाएँ — दूसरा छात्र बिना किसी ऐप के अपने Chrome से तुरंत डाउनलोड कर लेगा।' }));

    let wifiRunning = false;
    const wifiOut = U.el('div', { id: 'app-wifi-share-box' });
    const wifiShareBtn = U.el('button', {
      type: 'button',
      id: 'app-wifi-share-btn',
      class: 'btn btn-sm us-btn-sunset',
      style: 'margin-top:auto;',
      text: '📡 Start Wi-Fi / Hotspot Share Link',
      onClick: () => {
        if (!global.AndroidBridge || typeof global.AndroidBridge.startWifiShareServer !== 'function') {
          wifiOut.innerHTML = '';
          wifiOut.appendChild(createStatusCallout('info', 'Android APK Required for Hotspot Server', 'Hotspot लोकल सर्वर केवल Android .apk ऐप के अंदर चलता है। वेब पर शेयर लिंक कॉपी करें: ' + RELEASE_DL_URL));
          return;
        }
        if (wifiRunning) {
          global.AndroidBridge.stopWifiShareServer();
          wifiRunning = false;
          wifiShareBtn.textContent = '📡 Start Wi-Fi / Hotspot Share Link';
          wifiShareBtn.className = 'btn btn-sm us-btn-sunset';
          wifiOut.innerHTML = '';
          return;
        }
        try {
          const res = JSON.parse(global.AndroidBridge.startWifiShareServer());
          if (!res || !res.ok) {
            U.toast('Could not start Hotspot server: ' + (res && res.error ? res.error : 'Unknown'), 'warn');
            return;
          }
          wifiRunning = true;
          wifiShareBtn.textContent = '⏹ Stop Hotspot Share Server';
          wifiShareBtn.className = 'btn btn-sm btn-danger';
          wifiOut.innerHTML = '';
          const linkPanel = U.el('div', { class: 'us-status-callout is-tip', style: 'margin-top:8px;' }, [
            U.el('div', { style: 'font-weight:800;', text: '🟢 Hotspot / Wi-Fi Server Active!' }),
            U.el('div', { lang: 'hi', style: 'font-size:0.8rem;', text: '1. Hotspot ऑन करें (या एक ही Wi-Fi से जुड़ें)। 2. दूसरे फ़ोन के Chrome में खोलें:' }),
            U.el('div', { style: 'font-family:var(--font-mono); font-size:0.98rem; font-weight:900; color:var(--primary); margin:4px 0; user-select:all;', text: res.url }),
            U.el('button', {
              type: 'button',
              class: 'btn btn-xs us-btn-emerald',
              style: 'align-self:flex-start;',
              text: '📋 Copy Hotspot Link',
              onClick: () => {
                if (navigator.clipboard) navigator.clipboard.writeText(res.url);
                U.toast('Copied: ' + res.url, 'success');
              }
            })
          ]);
          wifiOut.appendChild(linkPanel);
        } catch (err) {
          U.toast('Wi-Fi share failed: ' + err.message, 'warn');
        }
      }
    });
    wifiBody.appendChild(wifiShareBtn);
    wifiBody.appendChild(wifiOut);
    wifiCard.appendChild(wifiBody);
    cardsGrid.appendChild(wifiCard);

    shell.appendChild(cardsGrid);

    // Older Versions Archive & Changelog Section
    const historySec = U.el('section', { class: 'us-history-section', id: 'app-version-history-section' });
    const filterBar = U.el('div', { class: 'us-history-filters' });
    [['all', 'All Versions'], ['latest', 'Latest / New'], ['archive', 'Older Archive']].forEach(([fKey, fLbl]) => {
      const fBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (historyFilter === fKey ? 'btn-primary' : 'btn-outline'),
        'data-history-filter': fKey,
        text: fLbl,
        onClick: () => {
          historyFilter = fKey;
          filterBar.querySelectorAll('[data-history-filter]').forEach((b) => {
            b.className = 'btn btn-xs ' + (b.dataset.historyFilter === historyFilter ? 'btn-primary' : 'btn-outline');
          });
          renderVersionHistory();
        }
      });
      filterBar.appendChild(fBtn);
    });
    historySec.appendChild(U.el('div', { class: 'us-history-header' }, [
      U.bilingualHeading('h3', {
        en: 'Version History & Older APK Downloads',
        hi: 'सभी पुराने व नए वर्ज़न — बदलाव देखें व .apk डाउनलोड करें'
      }),
      filterBar
    ]));
    historySec.appendChild(historyMount);
    historySec.appendChild(historyToggleBtn);
    shell.appendChild(historySec);

    return shell;
  }

  function renderAppUpdateShare(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    let ver = { versionCode: 25, versionName: '2.7.0', isNativeApk: false, repo: 'ALEX-ER97/GrammarSimulator' };
    if (global.AndroidBridge && typeof global.AndroidBridge.getAppVersionInfo === 'function') {
      try {
        const parsed = JSON.parse(global.AndroidBridge.getAppVersionInfo());
        if (parsed && parsed.versionCode) ver = parsed;
      } catch (_) {}
    }

    const head = U.el('section', { class: 'us-hero-card', id: 'update-share-hero' });
    const heroArt = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    heroArt.setAttribute('class', 'us-hero-art');
    heroArt.setAttribute('viewBox', '0 0 800 260');
    heroArt.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    heroArt.setAttribute('aria-hidden', 'true');
    heroArt.innerHTML =
      '<defs><pattern id="usDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#FFFFFF" opacity="0.16"/></pattern></defs>' +
      '<rect width="800" height="260" fill="url(#usDots)"/>' +
      '<circle cx="715" cy="52" r="95" fill="#38BDF8" opacity="0.16"/>' +
      '<circle cx="90" cy="220" r="85" fill="#A855F7" opacity="0.18"/>' +
      '<path d="M0 215 Q220 155 440 198 T800 150 L800 260 L0 260 Z" fill="#FFFFFF" opacity="0.06"/>';
    head.appendChild(heroArt);

    const inner = U.el('div', { class: 'us-hero-inner' });
    const topRow = U.el('div', { class: 'us-hero-top' });
    const emblem = U.el('div', { class: 'us-hero-emblem' });
    emblem.innerHTML = '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M24 6c7.5 4.8 11 12.2 11 20l-6 5H19l-6-5c0-7.8 3.5-15.2 11-20z" fill="#FBBF24"/><circle cx="24" cy="19" r="4" fill="#0B2152"/><path d="M19 34l-3 7 8-3 8 3-3-7z" fill="#38BDF8"/></svg>';
    topRow.appendChild(emblem);
    topRow.appendChild(U.bilingualHeading('h1', {
      en: 'App Update & Offline APK Share',
      hi: 'ऐप अपडेट (इंटरनेट) और ऑफ़लाइन APK शेयरिंग (Wi-Fi · Hotspot · Bluetooth)'
    }));
    inner.appendChild(topRow);

    inner.appendChild(U.el('div', { class: 'us-hero-desc' }, [
      U.el('div', { text: 'Keep GrammarSimulator updated over the internet, or share the offline .apk directly with classmates via Bluetooth, Quick Share, or local Hotspot.' }),
      U.el('div', { class: 'us-hero-desc-hi', lang: 'hi', text: 'इंटरनेट से नया GrammarSimulator वर्ज़न तुरंत अपडेट करें या बिना इंटरनेट के Bluetooth, Quick Share व Hotspot से दोस्तों को भेजें।' })
    ]));

    inner.appendChild(U.el('div', { class: 'us-pill-strip' }, [
      U.el('span', { class: 'us-glow-pill is-gold', id: 'app-version-badge', text: '✅ Installed: v' + ver.versionName + ' (Build ' + ver.versionCode + ')' }),
      U.el('span', { class: 'us-glow-pill', text: '🐙 Repo: github.com/' + (ver.repo || 'ALEX-ER97/GrammarSimulator') }),
      U.el('span', { class: 'us-glow-pill is-mint', text: '⚡ Offline Safe · Dev: RAJ KUMAR' })
    ]));
    head.appendChild(inner);
    container.appendChild(head);

    container.appendChild(buildAppUpdateAndShareCard(U));

    const tipsCard = U.el('section', { class: 'card', style: 'margin-top:18px; border-top:4px solid #6366F1;' });
    tipsCard.appendChild(U.bilingualHeading('h3', {
      en: 'How Sharing & Updating Work',
      hi: 'उपयोग करने की सरल 3-चरण गाइड'
    }));
    const stepsGrid = U.el('div', { class: 'us-steps-grid' }, [
      U.el('div', { class: 'us-step-card s1' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#0284C7,#2563EB);', text: '01' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '☁️ Internet OTA Update' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Connect to internet → tap "Check for App Update" → tap "Download & Install". Your saved progress stays 100% safe.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'नया वर्ज़न आते ही 1 क्लिक में डाउनलोड व अपडेट करें।' })
      ]),
      U.el('div', { class: 'us-step-card s2' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#059669,#0D9488);', text: '02' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '📲 Bluetooth / Quick Share' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Tap "Share APK" inside the Android app and pick Bluetooth, Quick Share, Nearby Share, or WhatsApp.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'बिना इंटरनेट सीधे मित्र के फ़ोन में .apk भेजें।' })
      ]),
      U.el('div', { class: 'us-step-card s3' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#7C3AED,#DB2777);', text: '03' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '📡 Wi-Fi / Hotspot Link' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Turn ON Hotspot, tap "Start Wi-Fi Share Link", and open the http:// address on the receiver phone\'s Chrome.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'Hotspot से बिना किसी ऐप के तेज़ डाउनलोड लिंक बनाएँ।' })
      ])
    ]);
    tipsCard.appendChild(stepsGrid);
    container.appendChild(tipsCard);
  }

  function renderAbout(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const hero = U.el('section', { class: 'card', id: 'about-hero-card', style: 'border-top:4px solid var(--primary);' });
    const heroHeader = U.el('div', { style: 'display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:10px;' });
    const appIconWrap = document.createElement('div');
    appIconWrap.id = 'about-app-svg-logo';
    appIconWrap.style.cssText = 'width:68px; height:68px; border-radius:16px; overflow:hidden; flex-shrink:0; box-shadow:var(--shadow-md);';
    appIconWrap.innerHTML =
      '<svg viewBox="0 0 512 512" width="68" height="68" role="img" aria-label="GrammarSimulator App Logo">' +
        '<rect width="512" height="512" rx="116" fill="#0B2152"/>' +
        '<rect x="86" y="102" width="340" height="304" rx="34" fill="#FFFFFF"/>' +
        '<rect x="252" y="102" width="8" height="304" fill="#E2E8F0"/>' +
        '<rect x="116" y="148" width="112" height="22" rx="10" fill="#1D4ED8"/>' +
        '<rect x="116" y="190" width="96" height="16" rx="8" fill="#60A5FA"/>' +
        '<rect x="116" y="222" width="108" height="16" rx="8" fill="#93C5FD"/>' +
        '<rect x="116" y="254" width="84" height="16" rx="8" fill="#10B981"/>' +
        '<rect x="284" y="148" width="112" height="22" rx="10" fill="#7C3AED"/>' +
        '<rect x="284" y="190" width="104" height="16" rx="8" fill="#A78BFA"/>' +
        '<circle cx="340" cy="322" r="56" fill="#FBBF24"/>' +
        '<polygon points="326,298 368,322 326,346" fill="#0B2152"/>' +
        '<circle cx="404" cy="112" r="34" fill="#FBBF24" stroke="#0B2152" stroke-width="8"/>' +
      '</svg>';
    heroHeader.appendChild(appIconWrap);
    heroHeader.appendChild(U.bilingualHeading('h1', {
      en: 'About GrammarSimulator Studio',
      hi: 'GrammarSimulator ऐप के बारे में'
    }));
    hero.appendChild(heroHeader);
    hero.appendChild(U.bilingualPair({
      en: 'GrammarSimulator is a complete 100% offline bilingual (English + Devanagari Hindi) learning studio covering Class 1 to PhD English Grammar, All 12 Tenses, Vocabulary, NCERT Books, General Knowledge, Interactive Simulations, and Practice Games.',
      hi: 'GrammarSimulator एक पूर्ण 100% ऑफ़लाइन द्विभाषी (English + हिंदी) शिक्षण स्टूडियो है, जिसमें कक्षा 1 से PhD स्तर तक व्याकरण, सभी 12 काल, शब्दावली, NCERT पुस्तकें, सामान्य ज्ञान, इंटरैक्टिव सिमुलेशन और अभ्यास खेल शामिल हैं।'
    }, { noExpand: true }));

    const devBanner = U.el('div', {
      id: 'about-developer-card',
      style: 'margin-top:14px; padding:14px 16px; border-radius:var(--radius-md); background:linear-gradient(135deg, var(--primary-soft) 0%, var(--bg-surface-2) 100%); border:1px solid var(--primary-border); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;'
    }, [
      U.el('div', {}, [
        U.el('div', { style: 'font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:var(--primary);', text: 'App Creator & Developer / निर्माता एवं डेवलपर' }),
        U.el('div', { style: 'font-size:1.35rem; font-weight:900; color:var(--text-primary); margin-top:2px;', text: 'RAJ KUMAR' }),
        U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:2px;', text: 'डिज़ाइन व विकास: RAJ KUMAR — सभी छात्रों के लिए सरल, त्वरित और निःशुल्क ऑफ़लाइन अंग्रेज़ी–हिंदी अभ्यास मंच।' })
      ]),
      U.el('span', { class: 'badge badge-primary', style: 'font-size:0.8rem; padding:6px 12px;', text: 'GrammarSimulator • Offline Android & Web' })
    ]);
    hero.appendChild(devBanner);
    container.appendChild(hero);

    const grid = U.el('div', { class: 'grid-2', style: 'margin-top:16px;' });
    const statsList = [
      ['75 Bilingual Chapters', 'Stages 0–5 (Phonics to Academic Syntax), 225+ SVG Infographics, 60-Second Glance Cards & Chapter Tests.'],
      ['87,550+ Vocabulary & Verbs', 'V1–V5 Verb Forms, NCERT Class 1–12 Science/Maths/English, Engineering & Agri Terms, 7,170+ Silent Words, Tinder Card Swipe.'],
      ['7,404+ Tense Sentences', 'All 12 Tenses across 35 daily-life categories with time/type flags and EN+HI audio playback.'],
      ['21,600+ GK & 32 Games', '28 GK categories, Crossword, Word Ladder, Spin Wheel, Hangman, Word Search, PQRS Para-Jumble, Picture Quiz, Dictation & Mock Exam Arena.'],
      ['Eye-Care & Study Audio', '29 Offline Ambient Focus Sounds + Dual Mixer, Auto Voice Ducking, Pomodoro Timer & 9 UI Themes.'],
      ['100% Private & Offline', 'Progress saves locally on your device (localStorage + IndexedDB + GS1 Code + JSON backup). Zero internet needed.']
    ];
    statsList.forEach(([ttl, desc]) => {
      const box = U.el('article', { class: 'card' });
      box.appendChild(U.el('h3', { style: 'margin-bottom:6px; color:var(--primary);', text: ttl }));
      box.appendChild(U.el('p', { style: 'margin:0; font-size:0.88rem; color:var(--text-secondary);', text: desc }));
      grid.appendChild(box);
    });
    container.appendChild(grid);
    container.appendChild(buildAppUpdateAndShareCard(U));

    const navCard = U.el('div', { class: 'card', style: 'margin-top:16px; display:flex; flex-wrap:wrap; gap:10px; align-items:center;' }, [
      U.el('a', { href: '#/home', class: 'btn btn-primary', text: '🏠 Home Dashboard' }),
      U.el('a', { href: '#/curriculum', class: 'btn btn-outline', text: '📚 All 75 Chapters' }),
      U.el('a', { href: '#/vocab', class: 'btn btn-outline', text: '📖 Vocabulary Vault' }),
      U.el('a', { href: '#/settings', class: 'btn btn-outline', text: '⚙️ Settings & Reset' })
    ]);
    container.appendChild(navCard);
  }

  function renderNotFound(container, route) {
    const U = global.GrammarUtils;
    container.innerHTML = '';
    container.appendChild(U.semanticPanel('warning', 'Page Not Found', 'पृष्ठ नहीं मिला', 'warning', [
      U.bilingualPair({
        en: 'The route "#/' + route + '" does not exist.',
        hi: 'यह पृष्ठ उपलब्ध नहीं है।'
      }),
      U.el('a', { href: '#/home', class: 'btn btn-primary', text: 'Return Home / होम पर जाएँ', style: 'margin-top:10px;' })
    ]));
  }

  global.GrammarViews = {
    renderHome,
    renderCurriculum,
    renderPracticeHub,
    renderFlashcardsHub,
    renderRevisionZone,
    renderProgressPage,
    renderNotesBookmarks,
    renderGlossary,
    renderDiagnostic,
    renderSearch,
    renderSettings,
    renderAppUpdateShare,
    renderAbout,
    renderNotFound
  };
})(window);
