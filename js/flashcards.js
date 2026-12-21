/* ==========================================================================
   GrammarSimulator — Interactive Bilingual Flashcards Component (SRS Enabled)
   ========================================================================== */
(function (global) {
  'use strict';

  function renderFlashcards(cards, chapterId, opts) {
    const U = global.GrammarUtils;
    const options = opts || {};
    if (!cards || !cards.length) {
      return U.el('p', { text: 'No flashcards available for this chapter.' });
    }

    let dueOnly = Boolean(options.dueOnly);
    let deck = dueOnly ? cards.filter((c) => global.GrammarProgress.isFlashcardDue(c.id) || !global.GrammarProgress.getProgress().flashcardStatus[c.id]) : cards.slice();
    if (!deck.length) deck = cards.slice();
    let idx = 0;
    let flipped = false;

    const stage = U.el('div', { class: 'flashcard-stage' });
    const headerRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;' });
    const countLabel = U.el('span', { class: 'badge badge-primary' });
    const statusBadge = U.el('span', { class: 'badge' });
    const srsBadge = U.el('span', { class: 'badge badge-secondary' });

    const btnGroupTop = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px;' });
    const dueFilterBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm ' + (dueOnly ? 'btn-primary' : 'btn-outline'),
      text: dueOnly ? 'Due Today Only ✓' : 'Filter: Due Today / आज देय',
      onClick: () => {
        dueOnly = !dueOnly;
        const filtered = dueOnly
          ? cards.filter((c) => global.GrammarProgress.isFlashcardDue(c.id) || !global.GrammarProgress.getProgress().flashcardStatus[c.id])
          : cards.slice();
        if (dueOnly && !filtered.length) {
          dueOnly = false;
          U.toast('All cards in this deck are scheduled for later! Showing all cards.', 'info');
          deck = cards.slice();
        } else {
          deck = filtered;
        }
        dueFilterBtn.className = 'btn btn-sm ' + (dueOnly ? 'btn-primary' : 'btn-outline');
        dueFilterBtn.textContent = dueOnly ? 'Due Today Only ✓' : 'Filter: Due Today / आज देय';
        idx = 0;
        flipped = false;
        draw();
      }
    });

    const shuffleBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Shuffle / क्रम बदलें',
      onClick: () => {
        deck = U.shuffleArray(deck);
        idx = 0;
        flipped = false;
        draw();
      }
    });

    btnGroupTop.appendChild(dueFilterBtn);
    btnGroupTop.appendChild(shuffleBtn);
    headerRow.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:6px; align-items:center;' }, [countLabel, statusBadge, srsBadge]));
    headerRow.appendChild(btnGroupTop);

    const cardBtn = U.el('div', {
      class: 'flashcard-card',
      tabindex: '0',
      role: 'button',
      'aria-label': 'Flashcard. Press Enter or Space to flip.'
    });

    const controls = U.el('div', { class: 'flashcard-controls' });
    const navGroup = U.el('div', { style: 'display:flex; gap:8px;' });
    const markGroup = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px;' });

    const prevBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Previous / पिछला',
      onClick: () => {
        idx = (idx - 1 + deck.length) % deck.length;
        flipped = false;
        draw();
      }
    });
    const flipBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-primary',
      text: 'Flip / पलटें',
      onClick: () => {
        flipped = !flipped;
        draw();
      }
    });
    const nextBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Next / अगला',
      onClick: () => {
        idx = (idx + 1) % deck.length;
        flipped = false;
        draw();
      }
    });

    navGroup.appendChild(prevBtn);
    navGroup.appendChild(flipBtn);
    navGroup.appendChild(nextBtn);

    const statuses = [
      { key: 'know', label: 'Know it / याद है', cls: 'btn-secondary' },
      { key: 'unsure', label: 'Not sure / संदेह', cls: 'btn-outline' },
      { key: 'review', label: 'Review again / दोहराएँ', cls: 'btn-outline' }
    ];
    statuses.forEach((st) => {
      markGroup.appendChild(U.el('button', {
        type: 'button',
        class: 'btn btn-sm ' + st.cls,
        text: st.label,
        onClick: () => {
          const card = deck[idx];
          global.GrammarProgress.setFlashcardStatus(card.id, st.key, chapterId || card.chapterId || '');
          const srsInfo = global.GrammarProgress.formatNextReviewLabel(card.id);
          draw();
          U.toast('Marked "' + st.label + '" • ' + srsInfo.en, 'success');
        }
      }));
    });

    controls.appendChild(navGroup);
    controls.appendChild(markGroup);

    cardBtn.addEventListener('click', (e) => {
      if (e.target && e.target.closest('button')) return;
      flipped = !flipped;
      draw();
    });
    cardBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipped = !flipped;
        draw();
      } else if (e.key === 'ArrowRight') {
        idx = (idx + 1) % deck.length;
        flipped = false;
        draw();
      } else if (e.key === 'ArrowLeft') {
        idx = (idx - 1 + deck.length) % deck.length;
        flipped = false;
        draw();
      }
    });

    // Touch swipe left (Next) / right (Previous) on flashcard
    let touchStartX = 0;
    cardBtn.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    cardBtn.addEventListener('touchend', (e) => {
      if (!touchStartX || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = 0;
      if (Math.abs(dx) > 55) {
        idx = dx < 0 ? ((idx + 1) % deck.length) : ((idx - 1 + deck.length) % deck.length);
        flipped = false;
        draw();
      }
    }, { passive: true });

    function draw() {
      const card = deck[idx];
      const saved = global.GrammarProgress.getProgress().flashcardStatus[card.id] || 'unreviewed';
      const srsInfo = global.GrammarProgress.formatNextReviewLabel(card.id);
      const decor = U.getCardDecor ? U.getCardDecor(idx) : { c1: '#1D4ED8', c2: '#06B6D4', patternCss: '' };
      countLabel.textContent = 'Card ' + (idx + 1) + ' / ' + deck.length;
      statusBadge.textContent = 'Status: ' + saved;
      srsBadge.textContent = srsInfo.en + ' (' + srsInfo.hi + ')';

      cardBtn.style.borderColor = decor.c1;
      cardBtn.style.borderTopWidth = '5px';
      cardBtn.style.backgroundImage = decor.patternCss
        ? ('radial-gradient(circle at 100% 0%, ' + decor.c1 + '1a 0%, transparent 55%), radial-gradient(circle at 0% 100%, ' + decor.c2 + '14 0%, transparent 50%)')
        : '';

      cardBtn.innerHTML = '';
      const topCardRow = U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;' });
      topCardRow.appendChild(U.el('div', {
        style: 'font-size:0.76rem; font-weight:800; text-transform:uppercase; color:' + decor.c1 + ';',
        text: flipped ? 'BACK — Answer & Example / उत्तर और उदाहरण' : 'FRONT — Term or Question / शब्द या प्रश्न (Tap to flip)'
      }));
      const content = flipped ? card.back : card.front;
      const cardActRow = U.el('div', { style: 'display:flex; gap:6px; align-items:center;' });
      if (U.createBilingualAudioCell) {
        const audioBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-xs btn-outline',
          text: '🔊 Listen EN+HI',
          onClick: (ev) => {
            ev.stopPropagation();
            U.speakBilingual(content.en || '', content.hi || '', 'both');
          }
        });
        cardActRow.appendChild(audioBtn);
      }
      if (U.createBookmarkBtn) {
        const bmBtn = U.createBookmarkBtn({
          id: 'fc:' + card.id,
          chapterId: chapterId || card.chapterId || '',
          titleEn: (card.front && card.front.en) || '',
          titleHi: (card.back && card.back.en) || '',
          type: 'flashcard',
          route: '#/flashcards'
        });
        bmBtn.addEventListener('click', (ev) => ev.stopPropagation());
        cardActRow.appendChild(bmBtn);
      }
      topCardRow.appendChild(cardActRow);
      cardBtn.appendChild(topCardRow);

      const body = U.bilingualPair(content);
      body.style.fontSize = '1.08rem';
      cardBtn.appendChild(body);
    }

    stage.appendChild(headerRow);
    stage.appendChild(cardBtn);
    stage.appendChild(controls);
    draw();
    return stage;
  }

  global.GrammarFlashcards = {
    renderFlashcards
  };
})(window);
