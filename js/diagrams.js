/* ==========================================================================
   GrammarSimulator — Accessible Responsive Inline SVG Diagrams & Interactive Viewer
   Features: Multi-line <tspan> layout (no text overflow), 20+ grammar diagrams,
   Zoom In / Zoom Out / Fit to Screen / Reset / Fullscreen Modal Viewer
   ========================================================================== */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function makeSvg(viewBox, titleText, descText) {
    const svg = svgEl('svg', {
      viewBox,
      role: 'img',
      preserveAspectRatio: 'xMidYMid meet'
    });
    const uid = 'diag-' + Math.random().toString(36).slice(2, 8);
    const titleEl = svgEl('title', { id: uid + '-t' }, titleText);
    const descEl = svgEl('desc', { id: uid + '-d' }, descText);
    svg.setAttribute('aria-labelledby', uid + '-t ' + uid + '-d');
    svg.appendChild(titleEl);
    svg.appendChild(descEl);

    const defs = svgEl('defs');
    const marker = svgEl('marker', {
      id: uid + '-arr',
      viewBox: '0 0 10 10',
      refX: '8',
      refY: '5',
      markerWidth: '7',
      markerHeight: '7',
      orient: 'auto-start-reverse'
    });
    marker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--svg-stroke)' }));
    defs.appendChild(marker);
    svg.appendChild(defs);
    svg._arrowId = uid + '-arr';
    return svg;
  }

  function wrapLines(text, maxChars) {
    if (!text) return [];
    const rawLines = String(text).split('\n');
    const out = [];
    rawLines.forEach((line) => {
      if (line.length <= maxChars) {
        out.push(line);
        return;
      }
      const words = line.split(' ');
      let cur = '';
      words.forEach((w) => {
        if ((cur + ' ' + w).trim().length <= maxChars) {
          cur = (cur + ' ' + w).trim();
        } else {
          if (cur) out.push(cur);
          cur = w;
        }
      });
      if (cur) out.push(cur);
    });
    return out;
  }

  function appendMultilineText(svg, x, startY, lines, lineHeight, attrs) {
    const t = svgEl('text', Object.assign({ x, y: startY, 'text-anchor': 'middle' }, attrs || {}));
    lines.forEach((ln, idx) => {
      const sp = svgEl('tspan', { x, dy: idx === 0 ? 0 : lineHeight }, ln);
      t.appendChild(sp);
    });
    svg.appendChild(t);
  }

  /**
   * Renders a padded rounded box with multi-line title & subtitle using <tspan>
   * so text NEVER spills past the box border.
   */
  function boxNode(svg, x, y, w, h, fillVar, title, sub, strokeVar) {
    const g = svgEl('g');
    g.appendChild(svgEl('rect', {
      x, y, width: w, height: h, rx: 10,
      fill: fillVar || 'var(--svg-node-fill)',
      stroke: strokeVar || 'var(--svg-stroke)',
      'stroke-width': 2
    }));

    const maxCharsTitle = Math.max(12, Math.floor((w - 16) / 7.8));
    const maxCharsSub = Math.max(14, Math.floor((w - 16) / 6.5));
    const tLines = wrapLines(title, maxCharsTitle);
    const sLines = wrapLines(sub, maxCharsSub);

    const totalLines = tLines.length + sLines.length;
    const tHeight = 16;
    const sHeight = 14;
    const blockH = tLines.length * tHeight + sLines.length * sHeight + (sLines.length && tLines.length ? 4 : 0);
    let curY = y + Math.max(18, (h - blockH) / 2 + 12);

    if (tLines.length) {
      appendMultilineText(g, x + w / 2, curY, tLines, tHeight, {
        fill: 'var(--svg-text)',
        'font-size': totalLines > 3 ? '12.5' : '13.5',
        'font-weight': '700'
      });
      curY += tLines.length * tHeight + 4;
    }
    if (sLines.length) {
      appendMultilineText(g, x + w / 2, curY, sLines, sHeight, {
        fill: 'var(--svg-muted)',
        'font-size': '11.2',
        'font-weight': '600'
      });
    }
    svg.appendChild(g);
  }

  function cleanTokenMarkup(text) {
    return String(text || '').replace(/\[\[(?:[a-zA-Z_-]+:)?([^\]]+)\]\]/g, '$1').replace(/\s+/g, ' ').trim();
  }

  function clipText(text, maxChars) {
    const clean = cleanTokenMarkup(text);
    if (clean.length <= maxChars) return clean;
    return clean.slice(0, Math.max(8, maxChars - 1)).trim() + '…';
  }

  function getSampleChapterFallback() {
    return {
      number: 1,
      stage: 0,
      band: 1,
      title: { en: 'Core Grammar Structure', hi: 'मूल व्याकरण संरचना' },
      quickIntro: { en: 'Understand core patterns, sentence rules, and Hindi contrast clearly.', hi: 'वाक्य संरचना, मुख्य नियम और हिंदी अंतर को स्पष्ट रूप से समझें।' },
      topics: [{
        subtopics: [
          { title: { en: 'Definition & Usage', hi: 'परिभाषा व प्रयोग' }, formula: 'Subject + Verb + Object', whatItIs: { en: 'Shows clear structure', hi: 'स्पष्ट संरचना दिखाता है' } },
          { title: { en: 'Forms & Agreement', hi: 'रूप व अन्विति' }, formula: 'Singular Subject → Singular Verb', whatItIs: { en: 'Matches number and person', hi: 'वचन व पुरुष का मेल' } }
        ]
      }],
      rules: [
        { title: { en: 'Rule 1: Core Pattern', hi: 'नियम 1: मुख्य रूप' }, body: { en: 'Keep word order and verb form consistent across the clause.', hi: 'उपवाक्य में शब्द-क्रम और क्रिया रूप को संतुलित रखें।' } },
        { title: { en: 'Rule 2: Context Check', hi: 'नियम 2: संदर्भ जाँच' }, body: { en: 'Match time markers and determiners carefully.', hi: 'समय सूचक और निर्धारकों का सही मिलान करें।' } }
      ],
      commonMistakes: [{ wrong: '*Incorrect literal translation', right: 'Natural English grammar pattern', reason: { en: 'Follow English syntax rather than word-for-word translation.', hi: 'शब्दशः अनुवाद के बजाय अंग्रेज़ी वाक्य-विन्यास अपनाएँ।' } }],
      enVsHi: { en: 'English relies on fixed word order; Hindi marks relations with postpositions.', hi: 'अंग्रेज़ी शब्द-क्रम पर आधारित है, जबकि हिंदी में परसर्ग (ने, को, में) प्रमुख होते हैं।' },
      examples: [
        { level: 'Easy', en: 'She writes a clear note every day.', hi: 'वह रोज़ एक स्पष्ट नोट लिखती है।' },
        { level: 'Medium', en: 'Careful practice builds strong fluency.', hi: 'सावधानीपूर्वक अभ्यास से अच्छी पकड़ बनती है।' }
      ],
      memoryNotes: [{ cue: { en: 'Check Subject + Verb match first!', hi: 'पहले कर्ता और क्रिया का मेल जाँचें!' } }],
      examSheet: [{ en: 'Spot common distractors by testing tense and number.', hi: 'काल व वचन की जाँच करके परीक्षा के भ्रामक विकल्प पहचानें।' }]
    };
  }

  function arrow(svg, x1, y1, x2, y2) {
    svg.appendChild(svgEl('line', {
      x1, y1, x2, y2,
      stroke: 'var(--svg-stroke)',
      'stroke-width': 2,
      'marker-end': 'url(#' + svg._arrowId + ')'
    }));
  }

  const BUILDERS = {
    'svo-order': function () {
      const svg = makeSvg('0 0 760 250',
        'English SVO vs Hindi SOV Word Order',
        'Compares English Subject Verb Object order with Hindi Subject Object Verb order.');
      boxNode(svg, 25, 24, 200, 68, 'var(--svg-node-alt)', 'Subject (कर्ता)', 'Riya / रिया', 'var(--primary)');
      arrow(svg, 225, 58, 272, 58);
      boxNode(svg, 280, 24, 200, 68, 'var(--svg-node-teal)', 'Verb (क्रिया)', 'reads / पढ़ती है', 'var(--secondary)');
      arrow(svg, 480, 58, 527, 58);
      boxNode(svg, 535, 24, 200, 68, 'var(--svg-node-violet)', 'Object (कर्म)', 'a book / एक किताब', 'var(--tip-border)');
      svg.appendChild(svgEl('text', { x: 380, y: 122, 'text-anchor': 'middle', fill: 'var(--svg-text)', 'font-size': '13.5', 'font-weight': '700' },
        'English Pattern: Subject + Verb + Object  (Riya reads a book.)'));
      svg.appendChild(svgEl('text', { x: 380, y: 148, 'text-anchor': 'middle', fill: 'var(--svg-muted)', 'font-size': '13', 'font-weight': '600' },
        'Hindi Pattern (हिंदी क्रम): Subject + Object + Verb  (रिया एक किताब पढ़ती है।)'));
      boxNode(svg, 25, 170, 710, 58, 'var(--svg-node-amber)', 'Key Insight: In English, the main verb usually comes BEFORE the object.', 'अंग्रेज़ी में मुख्य क्रिया सामान्यतः कर्म से पहले आती है।', 'var(--warn-border)');
      return svg;
    },

    'noun-mindmap': function () {
      const svg = makeSvg('0 0 800 390',
        'Noun Classification Mind Map',
        'Tree showing Noun branching into Proper, Common, Concrete, Abstract, Collective, Material, Countable, and Uncountable nouns.');
      boxNode(svg, 290, 16, 220, 56, 'var(--svg-node-alt)', 'NOUN (संज्ञा)', 'Naming Word / नाम शब्द', 'var(--primary)');

      const cols = [
        { x: 20, title: 'Proper\nव्यक्तिवाचक', sub: 'Riya, Delhi, Monday', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 215, title: 'Common\nजातिवाचक', sub: 'girl, city, book', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 410, title: 'Collective\nसमूहवाचक', sub: 'team, flock, class', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' },
        { x: 605, title: 'Material\nद्रव्यवाचक', sub: 'gold, water, wood', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' }
      ];
      cols.forEach((c) => {
        arrow(svg, 400, 72, c.x + 87, 118);
        boxNode(svg, c.x, 122, 175, 82, c.fill, c.title, c.sub, c.stroke);
      });

      boxNode(svg, 30, 240, 355, 76, 'var(--svg-node-teal)', 'Concrete vs Abstract (मूर्त बनाम भाववाचक)', 'apple (touchable) vs honesty (idea)', 'var(--secondary)');
      boxNode(svg, 415, 240, 355, 76, 'var(--svg-node-alt)', 'Countable vs Uncountable (गणनीय बनाम अगणनीय)', 'two pens vs some water / advice', 'var(--primary)');
      arrow(svg, 300, 204, 208, 236);
      arrow(svg, 500, 204, 592, 236);

      boxNode(svg, 60, 332, 680, 44, 'var(--svg-node-fill)', 'Context shifts category: "paper" (material/uncountable) vs "a paper" (newspaper/countable).', null);
      return svg;
    },

    'pos-tree': function () {
      const svg = makeSvg('0 0 800 340',
        'Eight Parts of Speech Overview',
        'Shows Open Lexical classes and Closed Functional classes.');
      boxNode(svg, 260, 14, 280, 52, 'var(--svg-node-alt)', 'Word Classes / शब्द-भेद', 'Lexical & Functional', 'var(--primary)');
      arrow(svg, 330, 66, 200, 102);
      arrow(svg, 470, 66, 600, 102);
      boxNode(svg, 25, 106, 360, 50, 'var(--svg-node-teal)', 'Open / Lexical Classes (खुले वर्ग)', 'Noun, Verb, Adjective, Adverb', 'var(--secondary)');
      boxNode(svg, 415, 106, 360, 50, 'var(--svg-node-violet)', 'Closed / Functional Classes (बंद वर्ग)', 'Pronoun, Determiner, Preposition, Conjunction', 'var(--tip-border)');

      const items = [
        ['Noun (संज्ञा)', 'names person/thing', 'var(--svg-node-alt)'],
        ['Verb (क्रिया)', 'action or state', 'var(--svg-node-teal)'],
        ['Adjective (विशेषण)', 'describes noun', 'var(--svg-node-violet)'],
        ['Adverb (क्रियाविशेषण)', 'modifies verb/adj', 'var(--svg-node-amber)'],
        ['Pronoun (सर्वनाम)', 'replaces noun', 'var(--svg-node-fill)'],
        ['Preposition (पूर्वसर्ग)', 'shows relation', 'var(--svg-node-teal)'],
        ['Conjunction (संयोजक)', 'joins clauses/words', 'var(--svg-node-alt)'],
        ['Interjection (विस्मय)', 'expresses emotion', 'var(--svg-node-amber)']
      ];
      items.forEach((it, i) => {
        const row = i < 4 ? 0 : 1;
        const col = i % 4;
        const x = 25 + col * 190;
        const y = 178 + row * 74;
        boxNode(svg, x, y, 178, 60, it[2], it[0], it[1]);
      });
      return svg;
    },

    'article-tree': function () {
      const svg = makeSvg('0 0 800 360',
        'Article Decision Tree (a, an, the, zero article)',
        'Flowchart guiding choice between the, a/an by sound, and zero article.');
      boxNode(svg, 200, 14, 400, 58, 'var(--svg-node-alt)', 'Is the noun specific for listener & speaker?', 'क्या संज्ञा श्रोता और वक्ता दोनों के लिए निश्चित है?', 'var(--primary)');
      arrow(svg, 300, 72, 155, 114);
      arrow(svg, 500, 72, 575, 114);

      boxNode(svg, 30, 118, 250, 68, 'var(--svg-node-teal)', 'YES → Use "the"', 'The book on the table\nनिश्चित वस्तु के लिए "the"', 'var(--secondary)');
      boxNode(svg, 410, 118, 355, 68, 'var(--svg-node-fill)', 'NO (General / First mention)', 'Is it singular countable?\nक्या यह एकवचन गणनीय है?');

      arrow(svg, 500, 186, 395, 228);
      arrow(svg, 660, 186, 680, 228);

      boxNode(svg, 210, 232, 330, 100, 'var(--svg-node-violet)', 'YES → Check First SOUND', 'Vowel sound → "an" (an hour)\nConsonant sound → "a" (a university)', 'var(--tip-border)');
      boxNode(svg, 560, 232, 220, 100, 'var(--svg-node-amber)', 'NO (Plural / Uncountable)', 'Zero article (Ø):\nWater is essential.', 'var(--warn-border)');
      return svg;
    },

    'tense-present-simple': function () {
      const svg = makeSvg('0 0 780 260',
        'Present Simple Tense Timeline',
        'Timeline showing habits, routines, and permanent facts extending across past, present, and future.');
      svg.appendChild(svgEl('line', { x1: 60, y1: 118, x2: 720, y2: 118, stroke: 'var(--svg-stroke)', 'stroke-width': 3 }));
      svg.appendChild(svgEl('line', { x1: 390, y1: 52, x2: 390, y2: 170, stroke: 'var(--secondary)', 'stroke-width': 3, 'stroke-dasharray': '5 4' }));
      svg.appendChild(svgEl('text', { x: 100, y: 152, fill: 'var(--svg-muted)', 'font-size': '13', 'font-weight': '700' }, 'PAST (भूतकाल)'));
      svg.appendChild(svgEl('text', { x: 390, y: 40, 'text-anchor': 'middle', fill: 'var(--secondary)', 'font-size': '14', 'font-weight': '800' }, 'NOW (अभी)'));
      svg.appendChild(svgEl('text', { x: 680, y: 152, 'text-anchor': 'end', fill: 'var(--svg-muted)', 'font-size': '13', 'font-weight': '700' }, 'FUTURE (भविष्य)'));

      [140, 223, 306, 390, 474, 557, 640].forEach((cx) => {
        svg.appendChild(svgEl('circle', { cx, cy: 118, r: 9, fill: 'var(--primary)', stroke: 'var(--bg-surface)', 'stroke-width': 2 }));
      });
      boxNode(svg, 60, 178, 660, 62, 'var(--svg-node-alt)', 'Repeated habits, routines & general truths: "She walks to school every day."', 'नियमित आदत, दिनचर्या और सामान्य सत्य: वह रोज़ पैदल स्कूल जाती है।', 'var(--primary)');
      return svg;
    },

    'tense-aspects-grid': function () {
      const svg = makeSvg('0 0 780 280',
        'Tense and Aspect Matrix',
        'Illustrates the 4 aspects: Simple, Continuous, Perfect, and Perfect Continuous.');
      const cards = [
        { x: 20, y: 18, title: 'Simple (सामान्य)', sub: 'Fact / Habit / Whole event\n"She writes daily."', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 400, y: 18, title: 'Continuous (प्रगतिशील)', sub: 'In progress at reference time\n"She is writing now."', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 20, y: 150, title: 'Perfect (पूर्ण)', sub: 'Completed with present/later link\n"She has written three pages."', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' },
        { x: 400, y: 150, title: 'Perfect Continuous (पूर्ण निरंतर)', sub: 'Duration up to reference point\n"She has been writing for an hour."', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' }
      ];
      cards.forEach((c) => boxNode(svg, c.x, c.y, 360, 110, c.fill, c.title, c.sub, c.stroke));
      return svg;
    },

    'aux-inversion': function () {
      const svg = makeSvg('0 0 780 240',
        'Question Formation with Auxiliary Inversion and Do-Support',
        'Shows auxiliary movement before the subject and do/does/did support.');
      boxNode(svg, 25, 22, 330, 74, 'var(--svg-node-fill)', 'Statement: She [is] reading.', 'Auxiliary already present → Invert');
      arrow(svg, 355, 59, 415, 59);
      boxNode(svg, 425, 22, 330, 74, 'var(--svg-node-teal)', 'Question: [Is] she reading?', 'क्या वह पढ़ रही है?', 'var(--secondary)');

      boxNode(svg, 25, 130, 330, 82, 'var(--svg-node-fill)', 'Statement: She reads books.', 'No auxiliary → Insert do/does/did');
      arrow(svg, 355, 171, 415, 171);
      boxNode(svg, 425, 130, 330, 82, 'var(--svg-node-alt)', 'Question: [Does] she [read] books?', 'Main verb returns to Base Form (V1)!', 'var(--primary)');
      return svg;
    },

    'passive-transform': function () {
      const svg = makeSvg('0 0 780 250',
        'Active to Passive Voice Transformation',
        'Shows object becoming subject, verb becoming be + V3, and optional by-agent.');
      boxNode(svg, 25, 22, 210, 62, 'var(--svg-node-alt)', 'Subject: The chef', 'कर्ता', 'var(--primary)');
      boxNode(svg, 285, 22, 210, 62, 'var(--svg-node-teal)', 'Verb: cooked', 'सकर्मक क्रिया', 'var(--secondary)');
      boxNode(svg, 545, 22, 210, 62, 'var(--svg-node-violet)', 'Object: the meal', 'कर्म', 'var(--tip-border)');

      boxNode(svg, 25, 154, 210, 70, 'var(--svg-node-violet)', 'New Subject: The meal', 'कर्म बना कर्ता', 'var(--tip-border)');
      boxNode(svg, 285, 154, 210, 70, 'var(--svg-node-teal)', 'be + V3 (Past Participle): was cooked', 'सहायक + तीसरा रूप', 'var(--secondary)');
      boxNode(svg, 545, 154, 210, 70, 'var(--svg-node-amber)', 'Optional: by the chef', 'एजेंट (वैकल्पिक)', 'var(--warn-border)');

      arrow(svg, 650, 84, 130, 150);
      arrow(svg, 390, 84, 390, 150);
      arrow(svg, 130, 84, 650, 150);
      return svg;
    },

    'conditional-tree': function () {
      const svg = makeSvg('0 0 800 320',
        'Conditional Sentences Decision Map',
        'Compares Zero, First, Second, and Third conditionals by reality and time reference.');
      boxNode(svg, 240, 14, 320, 54, 'var(--svg-node-alt)', 'Condition + Result (शर्त + परिणाम)', 'If-clause + Main clause', 'var(--primary)');
      const rows = [
        { x: 20, title: 'Zero\n(Always True)', sub: 'If + V1 (Base) → V1 (Base)\nIf you heat ice, it melts.', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 212, title: 'First\n(Real Future)', sub: 'If + V1 → will + V1 (Base)\nIf it rains, we will stay.', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 404, title: 'Second\n(Unreal Now)', sub: 'If + V2 (Past) → would + V1\nIf I had wings, I would fly.', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' },
        { x: 596, title: 'Third\n(Unreal Past)', sub: 'If + had V3 → would have V3\n(V3 = Past Participle)', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' }
      ];
      rows.forEach((r) => {
        arrow(svg, 400, 68, r.x + 90, 114);
        boxNode(svg, r.x, 118, 184, 178, r.fill, r.title, r.sub, r.stroke);
      });
      return svg;
    },

    'clause-tree': function () {
      const svg = makeSvg('0 0 780 280',
        'Sentence, Clause, and Phrase Hierarchy',
        'Shows independent and dependent clauses containing phrases.');
      boxNode(svg, 220, 14, 340, 54, 'var(--svg-node-alt)', 'Complex Sentence (मिश्र वाक्य)', 'I stayed home because it rained.', 'var(--primary)');
      arrow(svg, 310, 68, 195, 110);
      arrow(svg, 470, 68, 585, 110);
      boxNode(svg, 25, 114, 340, 68, 'var(--svg-node-teal)', 'Independent Clause (स्वतंत्र उपवाक्य)', 'I stayed home (stands alone)', 'var(--secondary)');
      boxNode(svg, 415, 114, 340, 68, 'var(--svg-node-violet)', 'Dependent Clause (आश्रित उपवाक्य)', 'because it rained (needs main clause)', 'var(--tip-border)');
      boxNode(svg, 45, 206, 690, 56, 'var(--svg-node-amber)', 'Phrases (वाक्यांश): "at home", "very heavy rain" — no finite Subject + Verb pair', 'Phrase lacks finite predicate; Clause has Subject + Finite Verb.', 'var(--warn-border)');
      return svg;
    },

    'morphology-tree': function () {
      const svg = makeSvg('0 0 780 270',
        'Word Formation & Morphology Tree',
        'Breaks "unhappiness" into prefix un-, root happy, and suffix -ness.');
      boxNode(svg, 240, 16, 300, 54, 'var(--svg-node-alt)', 'Word: unhappiness (Noun)', 'अप्रसन्नता (संज्ञा)', 'var(--primary)');
      arrow(svg, 330, 70, 195, 114);
      arrow(svg, 450, 70, 585, 114);
      boxNode(svg, 35, 118, 320, 62, 'var(--svg-node-teal)', 'Stem: unhappy (Adjective)', 'Prefix un- + Root happy', 'var(--secondary)');
      boxNode(svg, 425, 118, 320, 62, 'var(--svg-node-amber)', 'Suffix: -ness (Derivational)', 'Turns Adjective → Noun', 'var(--warn-border)');
      boxNode(svg, 35, 202, 710, 52, 'var(--svg-node-violet)', '3 Morphemes (रूपिम): [un-] (negation) + [happy] (free root) + [-ness] (noun suffix)', 'कुल 3 रूपिम (3 morphemes)', 'var(--tip-border)');
      return svg;
    },

    'punctuation-flow': function () {
      const svg = makeSvg('0 0 800 280',
        'End and Mid-Sentence Punctuation Guide',
        'Compares full stop, comma, semicolon, and colon usage.');
      boxNode(svg, 20, 22, 178, 108, 'var(--svg-node-alt)', 'Full Stop (.)', 'Ends a statement\nपूर्ण विराम', 'var(--primary)');
      boxNode(svg, 214, 22, 178, 108, 'var(--svg-node-teal)', 'Comma (,)', 'Separates items\nअल्प विराम', 'var(--secondary)');
      boxNode(svg, 408, 22, 178, 108, 'var(--svg-node-violet)', 'Semicolon (;)', 'Links 2 full clauses\nअर्ध विराम', 'var(--tip-border)');
      boxNode(svg, 602, 22, 178, 108, 'var(--svg-node-amber)', 'Colon (:)', 'Introduces list/detail\nअपूर्ण विराम', 'var(--warn-border)');
      boxNode(svg, 20, 156, 760, 98, 'var(--svg-node-fill)', 'Avoid Comma Splice: "I tried, I succeeded." (X)\nFix: "I tried; I succeeded." OR "I tried, and I succeeded." (✓)', 'दो स्वतंत्र वाक्यों को केवल अल्प विराम (,) से न जोड़ें।');
      return svg;
    },

    /* Fixed 2-row spacious layout so ZERO text overlaps or clips! */
    'roadmap-stages': function () {
      const svg = makeSvg('0 0 780 280',
        'Six-Stage Grammar Roadmap',
        'Progression from Stage 0 Foundations through Stage 5 Linguistics and Research.');
      const row1 = [
        { x: 20, t: 'Stage 0', s: 'Foundations\nChapters 1–7', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 275, t: 'Stage 1', s: 'Parts of Speech\nChapters 8–19', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 530, t: 'Stage 2', s: 'Verbs & Tenses\nChapters 20–39', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' }
      ];
      const row2 = [
        { x: 20, t: 'Stage 3', s: 'Phrases & Clauses\nChapters 40–50', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' },
        { x: 275, t: 'Stage 4', s: 'Writing & Style\nChapters 51–60', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 530, t: 'Stage 5', s: 'Linguistics & Research\nChapters 61–75', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' }
      ];

      row1.forEach((b, idx) => {
        boxNode(svg, b.x, 22, 225, 92, b.fill, b.t, b.s, b.stroke);
        if (idx < 2) arrow(svg, b.x + 225, 68, row1[idx + 1].x - 4, 68);
      });
      // Connector from Stage 2 down to Stage 3
      svg.appendChild(svgEl('path', {
        d: 'M 642 114 L 642 138 L 132 138 L 132 158',
        fill: 'none',
        stroke: 'var(--svg-stroke)',
        'stroke-width': 2,
        'marker-end': 'url(#' + svg._arrowId + ')'
      }));
      row2.forEach((b, idx) => {
        boxNode(svg, b.x, 162, 225, 92, b.fill, b.t, b.s, b.stroke);
        if (idx < 2) arrow(svg, b.x + 225, 208, row2[idx + 1].x - 4, 208);
      });
      return svg;
    },

    /* NEW DIAGRAMS */
    'pronoun-map': function () {
      const svg = makeSvg('0 0 780 280',
        'Pronoun Cases Chart',
        'Compares Subject, Object, Possessive Adjective, Possessive Pronoun, and Reflexive forms.');
      const cols = [
        { x: 20, t: 'Subject (कर्ता)', s: 'I, we, you\nhe, she, it, they', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' },
        { x: 208, t: 'Object (कर्म)', s: 'me, us, you\nhim, her, it, them', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 396, t: 'Possessive', s: 'my / mine\nher / hers, its', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' },
        { x: 584, t: 'Reflexive (निज)', s: 'myself, yourself\nhimself, themselves', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' }
      ];
      cols.forEach((c) => boxNode(svg, c.x, 22, 174, 126, c.fill, c.t, c.s, c.stroke));
      boxNode(svg, 20, 174, 738, 78, 'var(--svg-node-fill)', 'Rule: Use Object pronouns after verbs and prepositions ("Between you and me").\nPossessive pronouns (hers, yours, its, theirs) NEVER take an apostrophe!', 'निजवाचक "myself" को अकेले कर्ता न बनाएँ (*Myself Aman → I am Aman)।');
      return svg;
    },

    'adjective-order': function () {
      const svg = makeSvg('0 0 800 240',
        'OSASCOMP Adjective Order Train',
        'Shows standard order of multiple adjectives before a noun: Opinion, Size, Age, Shape, Colour, Origin, Material, Purpose.');
      const cars = [
        ['O', 'Opinion\nlovely', 'var(--svg-node-alt)'],
        ['S', 'Size\nsmall', 'var(--svg-node-teal)'],
        ['A', 'Age\nold', 'var(--svg-node-violet)'],
        ['S', 'Shape\nround', 'var(--svg-node-amber)'],
        ['C', 'Colour\nbrown', 'var(--svg-node-alt)'],
        ['O', 'Origin\nIndian', 'var(--svg-node-teal)'],
        ['M', 'Material\nwooden', 'var(--svg-node-violet)'],
        ['P', 'Purpose\ntea table', 'var(--svg-node-amber)']
      ];
      cars.forEach((c, i) => {
        const x = 16 + i * 96;
        boxNode(svg, x, 24, 88, 96, c[2], c[0], c[1]);
      });
      boxNode(svg, 16, 148, 768, 68, 'var(--svg-node-fill)', 'Example: "a lovely small old round brown Indian wooden table"', 'आमतौर पर एक संज्ञा से पहले 2–3 विशेषण ही स्वाभाविक लगते हैं।');
      return svg;
    },

    'preposition-space': function () {
      const svg = makeSvg('0 0 780 280',
        'AT, ON, IN Spatial and Time Pyramid',
        'Shows IN for large spaces/months, ON for surfaces/days, and AT for exact points.');
      boxNode(svg, 245, 18, 290, 68, 'var(--svg-node-amber)', 'AT — Exact Point / बिंदु', 'at 6 p.m.  |  at the bus stop', 'var(--warn-border)');
      arrow(svg, 390, 86, 390, 108);
      boxNode(svg, 145, 112, 490, 68, 'var(--svg-node-teal)', 'ON — Surface, Day or Date / सतह, दिन, तारीख़', 'on Monday  |  on 15 August  |  on the table', 'var(--secondary)');
      arrow(svg, 390, 180, 390, 202);
      boxNode(svg, 45, 206, 690, 62, 'var(--svg-node-alt)', 'IN — Enclosed Space, City, Month, Year / बड़ा क्षेत्र, महीना, वर्ष', 'in the room  |  in Delhi  |  in July  |  in 2026', 'var(--primary)');
      return svg;
    },

    'modal-scale': function () {
      const svg = makeSvg('0 0 780 260',
        'Modal Verbs Certainty and Politeness Ladder',
        'Illustrates modals from strong certainty/obligation (must) to possibility (may/might) and polite requests (could/would).');
      boxNode(svg, 25, 20, 225, 118, 'var(--svg-node-amber)', 'High Certainty / Duty', 'must (ज़रूर / अनिवार्य)\nhave to / should', 'var(--warn-border)');
      arrow(svg, 250, 79, 278, 79);
      boxNode(svg, 282, 20, 225, 118, 'var(--svg-node-teal)', 'Ability / Permission', 'can / could / may\nयोग्यता व अनुमति', 'var(--secondary)');
      arrow(svg, 507, 79, 535, 79);
      boxNode(svg, 539, 20, 216, 118, 'var(--svg-node-violet)', 'Possibility / Polite', 'might (कम संभावना)\nwould / could please', 'var(--tip-border)');
      boxNode(svg, 25, 166, 730, 70, 'var(--svg-node-alt)', 'Syntax Rule: Modal + Bare V1 (Base Verb) — "She must go", NEVER *musts or *must to go.', '"must not" = मना है  |  "do not have to" = ज़रूरी नहीं है।', 'var(--primary)');
      return svg;
    },

    'comparison-scale': function () {
      const svg = makeSvg('0 0 780 260',
        'Degrees of Comparison Visual Scale',
        'Visual bar comparison of Positive (tall), Comparative (taller), and Superlative (tallest).');
      boxNode(svg, 40, 110, 200, 68, 'var(--svg-node-fill)', 'Positive: tall', 'as tall as Aman');
      boxNode(svg, 285, 68, 210, 110, 'var(--svg-node-teal)', 'Comparative: taller', 'taller than Aman\n(2 items)', 'var(--secondary)');
      boxNode(svg, 540, 24, 200, 154, 'var(--svg-node-alt)', 'Superlative: tallest', 'the tallest in class\n(3+ items)', 'var(--primary)');
      boxNode(svg, 40, 196, 700, 48, 'var(--svg-node-amber)', 'Never mix more + -er (*more taller) or most + -est (*most tallest)!', null, 'var(--warn-border)');
      return svg;
    },

    'reported-shift': function () {
      const svg = makeSvg('0 0 780 260',
        'Direct to Reported Speech Transformation',
        'Shows pronoun, tense backshift, and time/place expression adjustments.');
      boxNode(svg, 25, 22, 320, 128, 'var(--svg-node-fill)', 'Direct Speech (प्रत्यक्ष)', 'Meera said,\n"I am working here today."');
      arrow(svg, 345, 86, 425, 86);
      boxNode(svg, 435, 22, 320, 128, 'var(--svg-node-teal)', 'Reported Speech (परोक्ष)', 'Meera said that\nshe was working there that day.', 'var(--secondary)');
      boxNode(svg, 25, 174, 730, 66, 'var(--svg-node-violet)', 'Shifts: I → she  |  am → was  |  here → there  |  today → that day', 'अपवाद: यदि बात सार्वभौमिक सत्य हो या reporting verb वर्तमान में हो, तो काल नहीं बदलता।', 'var(--tip-border)');
      return svg;
    },

    'syntax-tree': function () {
      const svg = makeSvg('0 0 780 310',
        'Constituency Syntax Tree',
        'Hierarchical phrase structure tree splitting S into NP and VP, and VP into V and NP.');
      boxNode(svg, 310, 14, 160, 48, 'var(--svg-node-alt)', 'S (Sentence)', 'वाक्य', 'var(--primary)');
      arrow(svg, 355, 62, 195, 102);
      arrow(svg, 425, 62, 560, 102);
      boxNode(svg, 75, 106, 240, 52, 'var(--svg-node-teal)', 'NP (Noun Phrase)', 'The bright student', 'var(--secondary)');
      boxNode(svg, 415, 106, 290, 52, 'var(--svg-node-violet)', 'VP (Verb Phrase)', 'read a book', 'var(--tip-border)');

      arrow(svg, 155, 158, 95, 200);
      arrow(svg, 235, 158, 255, 200);
      boxNode(svg, 25, 204, 140, 64, 'var(--svg-node-fill)', 'Determiner', '"The"');
      boxNode(svg, 180, 204, 155, 64, 'var(--svg-node-fill)', 'Adj + Noun', '"bright student"');

      arrow(svg, 500, 158, 435, 200);
      arrow(svg, 605, 158, 635, 200);
      boxNode(svg, 365, 204, 140, 64, 'var(--svg-node-amber)', 'Verb (V)', '"read"', 'var(--warn-border)');
      boxNode(svg, 525, 204, 225, 64, 'var(--svg-node-teal)', 'Object NP (Noun Phrase)', '"a book"', 'var(--secondary)');
      return svg;
    },

    'semantics-logic': function () {
      const svg = makeSvg('0 0 780 270',
        'Semantics: Entailment vs Presupposition',
        'Shows how negation cancels entailment but preserves presupposition.');
      boxNode(svg, 25, 18, 355, 104, 'var(--svg-node-teal)', 'Entailment (निगमन)', 'A: "Riya bought a rose."\n⊨ B: "Riya bought a flower."\nNegating A cancels B!', 'var(--secondary)');
      boxNode(svg, 400, 18, 355, 104, 'var(--svg-node-violet)', 'Presupposition (पूर्वधारणा)', 'A: "Riya stopped smoking."\n¬A: "Riya did NOT stop smoking."\nBOTH assume she smoked before!', 'var(--tip-border)');
      boxNode(svg, 25, 148, 730, 92, 'var(--svg-node-amber)', 'Negation Test (नकारात्मक परीक्षण): Put "not" in the sentence.\nSurvives "not" → Presupposition  |  Fails under "not" → Entailment', 'नकारात्मक बनाने पर जो पृष्ठभूमि सत्य बनी रहे, वही पूर्वधारणा है।', 'var(--warn-border)');
      return svg;
    },

    'discourse-flow': function () {
      const svg = makeSvg('0 0 780 260',
        'Discourse Theme to Rheme Information Flow',
        'Illustrates Given information (Theme) moving to New information (Rheme) across connected sentences.');
      boxNode(svg, 25, 24, 340, 80, 'var(--svg-node-alt)', 'Sentence 1: Theme → Rheme', '[The team] (Given) → [built a prototype] (New).', 'var(--primary)');
      arrow(svg, 365, 64, 415, 64);
      boxNode(svg, 420, 24, 335, 80, 'var(--svg-node-teal)', 'Sentence 2: New becomes Given', '[This prototype] (Given) → [was tested] (New).', 'var(--secondary)');
      boxNode(svg, 25, 134, 730, 98, 'var(--svg-node-violet)', 'Cohesion Principle: Using Passive ("was tested") keeps the shared topic\nat the start of Sentence 2 so readers follow smoothly.', 'ज्ञात सूचना शुरू में और नई सूचना अंत में रखने से पाठ का प्रवाह सहज बनता है।', 'var(--tip-border)');
      return svg;
    },

    'history-timeline': function () {
      const svg = makeSvg('0 0 780 270',
        'Historical Development of English Grammar',
        'Timeline from Old English to Middle English, Early Modern English, and Present-Day English.');
      const eras = [
        { x: 20, t: 'Old English\n(c. 450–1100)', s: 'Rich noun cases,\ngender & free order', fill: 'var(--svg-node-amber)', stroke: 'var(--warn-border)' },
        { x: 208, t: 'Middle English\n(c. 1100–1500)', s: 'Case endings lost;\nSVO order fixed', fill: 'var(--svg-node-teal)', stroke: 'var(--secondary)' },
        { x: 396, t: 'Early Modern\n(c. 1500–1700)', s: 'Do-support rises;\nGreat Vowel Shift', fill: 'var(--svg-node-violet)', stroke: 'var(--tip-border)' },
        { x: 584, t: 'Present-Day\n(1700–Now)', s: 'Global varieties &\nanalytic syntax', fill: 'var(--svg-node-alt)', stroke: 'var(--primary)' }
      ];
      eras.forEach((e, i) => {
        boxNode(svg, e.x, 28, 174, 126, e.fill, e.t, e.s, e.stroke);
        if (i < 3) arrow(svg, e.x + 174, 91, eras[i + 1].x - 4, 91);
      });
      boxNode(svg, 20, 180, 738, 66, 'var(--svg-node-fill)', 'Surviving Old Traces: mouse → mice (vowel mutation), I/me & he/him (case), sing/sang/sung.', 'समय के साथ कारक प्रत्यय घटने से शब्द-क्रम (Subject + Verb + Object) अनिवार्य हो गया।');
      return svg;
    },

    /* Dynamic Chapter-Specific Infographic 1: Architecture & Core Concepts */
    'chapter-concept-infographic': function (spec) {
      const ch = (spec && spec.chapter) || getSampleChapterFallback();
      const chNum = ch.number || 1;
      const svg = makeSvg('0 0 800 370',
        'Chapter ' + chNum + ' Concept Infographic: ' + (ch.title ? ch.title.en : ''),
        'Visual concept map and core pillars specific to Chapter ' + chNum + '.');

      const titleEn = 'Ch ' + chNum + ': ' + clipText(ch.title && ch.title.en, 44);
      const titleHi = clipText(ch.title && ch.title.hi, 52) + '  |  Stage ' + (ch.stage !== undefined ? ch.stage : 0) + ' · Band ' + (ch.band !== undefined ? ch.band : 0);
      boxNode(svg, 20, 14, 760, 62, 'var(--svg-node-alt)', titleEn, titleHi, 'var(--primary)');

      const introText = clipText((ch.quickIntro && ch.quickIntro.en) || '', 92);
      const introHi = clipText((ch.quickIntro && ch.quickIntro.hi) || '', 92);
      boxNode(svg, 20, 88, 760, 62, 'var(--svg-node-fill)', introText, introHi, 'var(--border-strong)');

      const subs = [];
      (ch.topics || []).forEach((t) => {
        (t.subtopics || []).forEach((s) => subs.push(s));
      });
      const rules = ch.rules || [];
      const cards = [];
      for (let i = 0; i < 4; i += 1) {
        if (subs[i]) {
          const s = subs[i];
          const detail = s.formula || (s.whatItIs && s.whatItIs.en) || (s.howItWorks && s.howItWorks.en) || '';
          cards.push({
            title: clipText((i + 1) + '. ' + (s.title ? s.title.en : ''), 28),
            sub: clipText((s.title && s.title.hi ? s.title.hi + ' — ' : '') + detail, 46)
          });
        } else if (rules[i % Math.max(1, rules.length)]) {
          const r = rules[i % rules.length];
          cards.push({
            title: clipText((i + 1) + '. ' + (r.title ? r.title.en : 'Rule'), 28),
            sub: clipText(r.body ? r.body.en : '', 46)
          });
        } else {
          cards.push({
            title: (i + 1) + '. Key Focus Area',
            sub: clipText(ch.title ? ch.title.en : 'Practice core usage', 44)
          });
        }
      }

      const fills = ['var(--svg-node-teal)', 'var(--svg-node-alt)', 'var(--svg-node-violet)', 'var(--svg-node-amber)'];
      const strokes = ['var(--secondary)', 'var(--primary)', 'var(--tip-border)', 'var(--warn-border)'];
      const positions = [
        [20, 166], [410, 166],
        [20, 266], [410, 266]
      ];
      cards.forEach((c, idx) => {
        const [x, y] = positions[idx];
        boxNode(svg, x, y, 370, 86, fills[idx], c.title, c.sub, strokes[idx]);
      });
      return svg;
    },

    /* Dynamic Chapter-Specific Infographic 2: Key Rules, Mistake Fix & EN-vs-HI Contrast */
    'chapter-rules-contrast-infographic': function (spec) {
      const ch = (spec && spec.chapter) || getSampleChapterFallback();
      const chNum = ch.number || 1;
      const svg = makeSvg('0 0 800 360',
        'Chapter ' + chNum + ' Rules, Common Mistake & Hindi Contrast Infographic',
        'Shows key grammar rules, wrong-vs-right correction, and English vs Hindi contrast for Chapter ' + chNum + '.');

      const r1 = (ch.rules && ch.rules[0]) || { title: { en: 'Primary Rule' }, body: { en: 'Apply the chapter pattern accurately.' } };
      const r2 = (ch.rules && ch.rules[1]) || (ch.rules && ch.rules[0]) || { title: { en: 'Accuracy Rule' }, body: { en: 'Check agreement and context.' } };

      boxNode(svg, 20, 16, 370, 108, 'var(--svg-node-teal)',
        clipText('Rule 1: ' + (r1.title ? r1.title.en : ''), 34),
        clipText(r1.body ? r1.body.en : '', 72),
        'var(--secondary)');

      boxNode(svg, 410, 16, 370, 108, 'var(--svg-node-alt)',
        clipText('Rule 2: ' + (r2.title ? r2.title.en : ''), 34),
        clipText(r2.body ? r2.body.en : '', 72),
        'var(--primary)');

      const cm = (ch.commonMistakes && ch.commonMistakes[0]) || {
        wrong: '*Literal word order error',
        right: 'Follow standard English rule',
        reason: { en: 'Avoid common Hindi-to-English interference.' }
      };
      boxNode(svg, 20, 140, 760, 96, 'var(--svg-node-amber)',
        clipText('✗ Avoid: ' + cm.wrong + '   |   ✓ Correct: ' + cm.right, 68),
        clipText(cm.reason && (cm.reason.hi || cm.reason.en), 88),
        'var(--warn-border)');

      const evh = ch.enVsHi || { en: 'Compare English and Hindi grammar patterns.', hi: 'अंग्रेज़ी और हिंदी संरचना की तुलना करें।' };
      boxNode(svg, 20, 252, 760, 92, 'var(--svg-node-violet)',
        clipText('English vs Hindi: ' + (evh.en || ''), 76),
        clipText(evh.hi || '', 84),
        'var(--tip-border)');
      return svg;
    },

    /* Dynamic Chapter-Specific Infographic 3: Examples, Memory Trick & Exam Takeaway */
    'chapter-examples-infographic': function (spec) {
      const ch = (spec && spec.chapter) || getSampleChapterFallback();
      const chNum = ch.number || 1;
      const svg = makeSvg('0 0 800 350',
        'Chapter ' + chNum + ' Examples, Memory Trick & Exam Point',
        'Visual breakdown of graded bilingual examples, memory cue, and exam cheat point for Chapter ' + chNum + '.');

      const exList = (ch.examples || []).filter((e) => e.polarity !== 'negative');
      const ex1 = exList[0] || (ch.examples && ch.examples[0]) || { en: 'Clear example sentence.', hi: 'स्पष्ट उदाहरण वाक्य।' };
      const ex2 = exList[1] || exList[0] || { en: 'Applied practice sentence.', hi: 'व्यावहारिक अभ्यास वाक्य।' };

      boxNode(svg, 20, 16, 760, 82, 'var(--svg-node-teal)',
        clipText('Example 1: ' + ex1.en, 72),
        clipText(ex1.hi || '', 78),
        'var(--secondary)');

      boxNode(svg, 20, 112, 760, 82, 'var(--svg-node-alt)',
        clipText('Example 2: ' + ex2.en, 72),
        clipText(ex2.hi || '', 78),
        'var(--primary)');

      const mem = (ch.memoryNotes && ch.memoryNotes[0] && ch.memoryNotes[0].cue) || { en: 'Practice daily with spaced repetition.', hi: 'नियमित पुनरावृत्ति से याद रखें।' };
      const exm = (ch.examSheet && ch.examSheet[0]) || { en: 'Check agreement, tense & word order in exams.', hi: 'परीक्षा में काल व कर्ता-क्रिया अन्विति जाँचें।' };

      boxNode(svg, 20, 212, 370, 118, 'var(--svg-node-violet)',
        '💡 Memory Trick (स्मृति युक्ति)',
        clipText((mem.en || '') + (mem.hi ? ' | ' + mem.hi : ''), 74),
        'var(--tip-border)');

      boxNode(svg, 410, 212, 370, 118, 'var(--svg-node-amber)',
        '🏅 Exam Cheat Point (परीक्षा बिंदु)',
        clipText((exm.en || '') + (exm.hi ? ' | ' + exm.hi : ''), 74),
        'var(--warn-border)');
      return svg;
    }
  };

  function openFullscreenModal(builderFn, caption) {
    const U = global.GrammarUtils;
    let zoom = 100;
    const body = U.el('div');

    const toolbar = U.el('div', { class: 'diagram-toolbar', style: 'margin-bottom:10px;' });
    const zoomLabel = U.el('span', { class: 'badge badge-primary', text: '100%' });
    const stage = U.el('div', { class: 'diagram-viewport', style: 'max-height:68vh;' });
    const inner = U.el('div', { class: 'diagram-canvas-inner' });
    inner.appendChild(builderFn());
    stage.appendChild(inner);

    function applyZoom() {
      inner.style.width = zoom + '%';
      zoomLabel.textContent = zoom + '%';
    }

    toolbar.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Zoom Out (−)', onClick: () => { zoom = Math.max(60, zoom - 20); applyZoom(); } }));
    toolbar.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-outline', text: 'Zoom In (+)', onClick: () => { zoom = Math.min(260, zoom + 20); applyZoom(); } }));
    toolbar.appendChild(U.el('button', { type: 'button', class: 'btn btn-sm btn-secondary', text: 'Fit to Screen', onClick: () => { zoom = 100; applyZoom(); stage.scrollTo(0, 0); } }));
    toolbar.appendChild(zoomLabel);

    body.appendChild(toolbar);
    body.appendChild(stage);
    if (caption) {
      const cap = U.bilingualPair(caption);
      cap.style.marginTop = '10px';
      body.appendChild(cap);
    }

    U.showModal({ en: 'Diagram Fullscreen View', hi: 'आरेख बड़ा दृश्य' }, body, [
      { label: 'Close / बंद करें', className: 'btn-primary' }
    ]);
  }

  function renderDiagram(diagramSpec) {
    const U = global.GrammarUtils;
    const box = U.el('figure', { class: 'diagram-box' });

    const builderKey = diagramSpec && diagramSpec.builder ? diagramSpec.builder : 'roadmap-stages';
    const builder = BUILDERS[builderKey] || BUILDERS['roadmap-stages'];

    let zoom = 100;
    const toolbar = U.el('div', { class: 'diagram-toolbar no-print', role: 'toolbar', 'aria-label': 'Diagram zoom controls' });
    const zoomReadout = U.el('span', { class: 'badge badge-primary', text: '100%' });

    const viewport = U.el('div', { class: 'diagram-viewport' });
    const canvasInner = U.el('div', { class: 'diagram-canvas-inner' });
    canvasInner.appendChild(builder(diagramSpec));
    viewport.appendChild(canvasInner);

    function setZoom(next) {
      zoom = Math.max(60, Math.min(240, next));
      canvasInner.style.width = zoom + '%';
      zoomReadout.textContent = zoom + '%';
    }

    toolbar.appendChild(U.el('span', { class: 'badge', text: 'Visual Controls' }));
    toolbar.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      'aria-label': 'Zoom out diagram',
      text: 'Zoom −',
      onClick: () => setZoom(zoom - 20)
    }));
    toolbar.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      'aria-label': 'Zoom in diagram',
      text: 'Zoom +',
      onClick: () => setZoom(zoom + 20)
    }));
    toolbar.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-secondary',
      'aria-label': 'Fit diagram to screen',
      text: 'Fit to Screen',
      onClick: () => {
        setZoom(100);
        viewport.scrollTo(0, 0);
      }
    }));
    toolbar.appendChild(zoomReadout);
    toolbar.appendChild(U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-primary',
      'aria-label': 'Expand diagram fullscreen',
      text: 'Expand / बड़ा देखें',
      onClick: () => openFullscreenModal(builder, diagramSpec && diagramSpec.caption)
    }));

    box.appendChild(toolbar);
    box.appendChild(viewport);

    if (diagramSpec && diagramSpec.caption) {
      const cap = U.el('figcaption', { style: 'margin-top:10px;' });
      cap.appendChild(U.bilingualPair(diagramSpec.caption));
      box.appendChild(cap);
    }
    return box;
  }

  global.GrammarDiagrams = {
    renderDiagram,
    BUILDERS
  };
})(window);
