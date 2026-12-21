/* ==========================================================================
   GrammarSimulator — Utilities, Safe DOM Builders, Bilingual Helpers & SVG Icons
   ========================================================================== */
(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M8 7h8M8 11h6"/>',
    checkSquare: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
    puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h7z"/>',
    cards: '<rect x="6" y="5" width="14" height="16" rx="2"/><path d="M4 9v10a2 2 0 0 0 2 2h10"/>',
    repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    chart: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6"/><rect x="11" y="8" width="3" height="10"/><rect x="16" y="5" width="3" height="13"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1A1.6 1.6 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.2a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.6 1.6 0 0 0-1.4 1z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    warning: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 9v5M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    spark: '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
    stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
    arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/>'
  };

  function iconSvg(name, size) {
    const px = size || 18;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(px));
    svg.setAttribute('height', String(px));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.info;
    return svg;
  }

  function hydrateIcons(root) {
    const scope = root || document;
    scope.querySelectorAll('.icon-slot[data-icon]').forEach((slot) => {
      if (slot.firstChild) slot.innerHTML = '';
      slot.appendChild(iconSvg(slot.dataset.icon));
    });
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const val = attrs[k];
        if (val === null || val === undefined || val === false) return;
        if (k === 'class') node.className = val;
        else if (k === 'text') node.textContent = val;
        else if (k === 'dataset' && typeof val === 'object') {
          Object.keys(val).forEach((dk) => { node.dataset[dk] = val[dk]; });
        } else if (k.startsWith('on') && typeof val === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(k, val === true ? '' : String(val));
        }
      });
    }
    if (children !== undefined && children !== null) {
      const list = Array.isArray(children) ? children : [children];
      list.forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  const SHORT_FORM_LIST = [
    // Contractions
    { short: "don't", full: 'do not', cat: 'Contraction' },
    { short: "doesn't", full: 'does not', cat: 'Contraction' },
    { short: "didn't", full: 'did not', cat: 'Contraction' },
    { short: "isn't", full: 'is not', cat: 'Contraction' },
    { short: "aren't", full: 'are not', cat: 'Contraction' },
    { short: "wasn't", full: 'was not', cat: 'Contraction' },
    { short: "weren't", full: 'were not', cat: 'Contraction' },
    { short: "haven't", full: 'have not', cat: 'Contraction' },
    { short: "hasn't", full: 'has not', cat: 'Contraction' },
    { short: "hadn't", full: 'had not', cat: 'Contraction' },
    { short: "can't", full: 'cannot', cat: 'Contraction' },
    { short: "couldn't", full: 'could not', cat: 'Contraction' },
    { short: "won't", full: 'will not', cat: 'Contraction' },
    { short: "wouldn't", full: 'would not', cat: 'Contraction' },
    { short: "shouldn't", full: 'should not', cat: 'Contraction' },
    { short: "mustn't", full: 'must not', cat: 'Contraction' },
    { short: "it's", full: 'it is', cat: 'Contraction' },
    { short: "that's", full: 'that is', cat: 'Contraction' },
    { short: "there's", full: 'there is', cat: 'Contraction' },
    { short: "they're", full: 'they are', cat: 'Contraction' },
    { short: "we're", full: 'we are', cat: 'Contraction' },
    { short: "you're", full: 'you are', cat: 'Contraction' },
    { short: "I'm", full: 'I am', cat: 'Contraction', caseSensitive: true },
    { short: "let's", full: 'let us', cat: 'Contraction' },
    // Grammar & Linguistics Abbreviations
    { short: 'SVOO', full: 'Subject + Verb + Indirect Object + Direct Object', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'SVOC', full: 'Subject + Verb + Object + Complement', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'SVO', full: 'Subject + Verb + Object', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'SOV', full: 'Subject + Object + Verb', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'SVC', full: 'Subject + Verb + Complement', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'SVA', full: 'Subject + Verb + Adverbial', cat: 'Grammar Pattern', caseSensitive: true },
    { short: 'V1', full: 'Base Verb', cat: 'Verb Form', caseSensitive: true },
    { short: 'V2', full: 'Past Form', cat: 'Verb Form', caseSensitive: true },
    { short: 'V3', full: 'Past Participle', cat: 'Verb Form', caseSensitive: true },
    { short: 'V-ing', full: 'Present Participle / Gerund', cat: 'Verb Form', caseSensitive: true },
    { short: 'FANBOYS', full: 'For, And, Nor, But, Or, Yet, So', cat: 'Mnemonic', caseSensitive: true },
    { short: 'OSASCOMP', full: 'Opinion, Size, Age, Shape, Colour, Origin, Material, Purpose', cat: 'Mnemonic', caseSensitive: true },
    { short: 'KWIC', full: 'Key Word in Context', cat: 'Linguistics', caseSensitive: true },
    { short: 'CVC', full: 'Consonant–Vowel–Consonant', cat: 'Spelling', caseSensitive: true },
    { short: 'L1', full: 'First Language', cat: 'Linguistics', caseSensitive: true },
    { short: 'NP', full: 'Noun Phrase', cat: 'Syntax', caseSensitive: true },
    { short: 'PP', full: 'Prepositional Phrase', cat: 'Syntax', caseSensitive: true },
    { short: 'VP', full: 'Verb Phrase', cat: 'Syntax', caseSensitive: true },
    { short: 'UK', full: 'United Kingdom / British', cat: 'Variety', caseSensitive: true },
    { short: 'US', full: 'United States / American', cat: 'Variety', caseSensitive: true },
    { short: 'Adj', full: 'Adjective', cat: 'Word Class', caseSensitive: true },
    { short: 'Adv', full: 'Adverb', cat: 'Word Class', caseSensitive: true },
    { short: 'Prep', full: 'Preposition', cat: 'Word Class', caseSensitive: true },
    { short: 'Conj', full: 'Conjunction', cat: 'Word Class', caseSensitive: true },
    { short: 'Interj', full: 'Interjection', cat: 'Word Class', caseSensitive: true },
    { short: 'a.m.', full: 'ante meridiem / morning', cat: 'Time' },
    { short: 'p.m.', full: 'post meridiem / afternoon-evening', cat: 'Time' },
    { short: 'e.g.', full: 'for example', cat: 'Abbreviation' },
    { short: 'etc.', full: 'and so on', cat: 'Abbreviation' }
  ];

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Appends (Full Form) right beside any short form / contraction if not already present nearby.
   */
  function expandShortFormsText(raw) {
    let text = String(raw || '');
    if (!text) return text;
    // Normalize curly apostrophe temporarily for matching while keeping text readable
    SHORT_FORM_LIST.forEach((entry) => {
      const patternBase = escapeRegex(entry.short).replace(/'/g, "['’]");
      const flags = entry.caseSensitive ? 'g' : 'gi';
      // Match whole token boundaries (allow dot at end of e.g./a.m.)
      const endsDot = entry.short.endsWith('.');
      const re = new RegExp('(^|[^A-Za-z0-9_])(' + patternBase + ')' + (endsDot ? '(?=$|[^A-Za-z0-9_])' : '\\b'), flags);
      text = text.replace(re, (fullMatch, prefix, matchedToken, offset, wholeStr) => {
        const afterIdx = offset + fullMatch.length;
        const afterSlice = wholeStr.slice(afterIdx, afterIdx + 40);
        // Skip if already followed by parenthesis, equals, arrow, or its full text
        if (/^\s*(\(|\[|=|→|means|stands for)/i.test(afterSlice)) {
          return fullMatch;
        }
        const beforeSlice = wholeStr.slice(Math.max(0, offset - 35), offset + prefix.length);
        if (beforeSlice.toLowerCase().includes(entry.full.toLowerCase()) || afterSlice.toLowerCase().includes(entry.full.toLowerCase())) {
          return fullMatch;
        }
        return prefix + matchedToken + ' (' + entry.full + ')';
      });
    });
    return text;
  }

  /**
   * Strict Bilingual Pair: English first, Devanagari Hindi directly underneath.
   * Never silently replaces missing Hindi with English — warns explicitly if missing.
   */
  function bilingualPair(pair, opts) {
    const options = opts || {};
    const rawEn = pair && pair.en ? String(pair.en) : '[Missing English content]';
    const enText = options.noExpand ? rawEn : (options.highlightFn ? rawEn : expandShortFormsText(rawEn));
    const hiText = pair && pair.hi ? String(pair.hi) : '[हिंदी अनुवाद उपलब्ध नहीं है — Content check required]';
    const wrap = el('div', { class: 'bilingual-pair' + (options.className ? ' ' + options.className : '') });

    const enNode = el(options.enTag || 'div', { class: 'en-line', lang: 'en' });
    if (options.highlightFn) {
      options.highlightFn(enNode, enText, !options.noExpand);
    } else {
      enNode.textContent = enText;
    }

    const hiNode = el(options.hiTag || 'div', { class: 'hi-line', lang: 'hi', text: hiText });
    wrap.appendChild(enNode);
    wrap.appendChild(hiNode);
    return wrap;
  }

  function bilingualHeading(tag, pair, className) {
    const h = el(tag, { class: className || '' });
    h.appendChild(el('span', { lang: 'en', text: expandShortFormsText((pair && pair.en) || '') }));
    if (pair && pair.hi) {
      h.appendChild(document.createTextNode(' '));
      h.appendChild(el('span', { lang: 'hi', class: 'hi-text', style: 'font-weight:600; font-size:0.86em; color:var(--text-secondary);', text: '— ' + pair.hi }));
    }
    return h;
  }

  function semanticPanel(kind, labelEn, labelHi, iconName, contentNodes) {
    const panel = el('div', { class: 'panel panel-' + kind });
    const label = el('div', { class: 'panel-label' });
    label.appendChild(iconSvg(iconName || 'info', 15));
    label.appendChild(el('span', { text: labelEn + ' / ' }));
    label.appendChild(el('span', { lang: 'hi', text: labelHi }));
    panel.appendChild(label);
    const list = Array.isArray(contentNodes) ? contentNodes : [contentNodes];
    list.forEach((n) => { if (n) panel.appendChild(n); });
    return panel;
  }

  /**
   * Highlight annotated tokens safely without raw HTML injection.
   * Format in strings: [[subj:Riya]] [[verb:reads]] [[obj:a book]] [[mod:daily]] [[mark:key]]
   */
  function renderTokenizedText(container, rawText, shouldExpand) {
    const text = String(rawText || '');
    const regex = /\[\[(subj|verb|obj|mod|mark):([^\]]+)\]\]/g;
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        const seg = text.slice(lastIndex, match.index);
        container.appendChild(document.createTextNode(shouldExpand ? expandShortFormsText(seg) : seg));
      }
      const inner = shouldExpand ? expandShortFormsText(match[2]) : match[2];
      container.appendChild(el('span', { class: 'tok-' + match[1], text: inner }));
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      const tail = text.slice(lastIndex);
      container.appendChild(document.createTextNode(shouldExpand ? expandShortFormsText(tail) : tail));
    }
  }

  function stripTokenMarkup(rawText) {
    return String(rawText || '').replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1');
  }

  const GRAMMAR_GLOSSARY_MAP = {
    noun: { hiTitle: 'संज्ञा (Noun)', defEn: 'Word naming a person, place, thing, or idea.', defHi: 'व्यक्ति, स्थान, वस्तु या भाव का नाम।', ex: 'Riya, school, honesty' },
    pronoun: { hiTitle: 'सर्वनाम (Pronoun)', defEn: 'Word used instead of a noun.', defHi: 'संज्ञा के स्थान पर आने वाला शब्द।', ex: 'he, she, they, it' },
    verb: { hiTitle: 'क्रिया (Verb)', defEn: 'Word showing action, state, or occurrence.', defHi: 'कार्य, अवस्था या घटना बताने वाला शब्द।', ex: 'read, is, become' },
    auxiliary: { hiTitle: 'सहायक क्रिया (Auxiliary)', defEn: 'Helping verb showing tense, voice, or question.', defHi: 'काल, वाच्य या प्रश्न बनाने वाली सहायक क्रिया।', ex: 'is, have, do, did' },
    modal: { hiTitle: 'भाववाचक सहायक क्रिया (Modal)', defEn: 'Helper showing ability, permission, duty, or possibility.', defHi: 'क्षमता, अनुमति, कर्तव्य या संभावना दिखाती है।', ex: 'can, must, should' },
    adjective: { hiTitle: 'विशेषण (Adjective)', defEn: 'Word describing or modifying a noun.', defHi: 'संज्ञा या सर्वनाम की विशेषता बताता है।', ex: 'tall, honest, three' },
    adverb: { hiTitle: 'क्रिया-विशेषण (Adverb)', defEn: 'Word modifying a verb, adjective, or clause.', defHi: 'क्रिया या विशेषण का समय, स्थान या ढंग बताता है।', ex: 'quickly, always, here' },
    preposition: { hiTitle: 'पूर्वसर्ग / संबंधसूचक (Preposition)', defEn: 'Word showing relation of place, time, or direction.', defHi: 'स्थान, समय या दिशा का संबंध जोड़ता है।', ex: 'in, on, at, under' },
    conjunction: { hiTitle: 'समुच्चयबोधक (Conjunction)', defEn: 'Joining word connecting words, phrases, or clauses.', defHi: 'शब्दों या वाक्यों को जोड़ने वाला शब्द।', ex: 'and, but, because' },
    article: { hiTitle: 'आर्टिकल / उपपद (Article)', defEn: 'a, an, or the placed before noun phrases.', defHi: 'संज्ञा से पहले निश्चित या सामान्य संदर्भ दिखाता है।', ex: 'a book, an apple, the sun' },
    determiner: { hiTitle: 'निर्धारक (Determiner)', defEn: 'Word introducing a noun to clarify reference or quantity.', defHi: 'संज्ञा के आगे आकर संकेत या मात्रा तय करता है।', ex: 'this, my, some, every' },
    subject: { hiTitle: 'कर्ता (Subject)', defEn: 'Who or what the sentence is about (performs action).', defHi: 'वाक्य में कार्य करने वाला या मुख्य विषय।', ex: 'Riya reads daily.' },
    object: { hiTitle: 'कर्म (Object)', defEn: 'Noun/pronoun receiving the action of a transitive verb.', defHi: 'जिस पर क्रिया का सीधा प्रभाव पड़े।', ex: 'He wrote a letter.' },
    predicate: { hiTitle: 'विधेय (Predicate)', defEn: 'Verb and everything said about the subject.', defHi: 'कर्ता के अलावा वाक्य का शेष क्रिया भाग।', ex: '...reads books every day.' },
    clause: { hiTitle: 'उपवाक्य (Clause)', defEn: 'Word group containing a subject and a finite verb.', defHi: 'जिसमें अपना कर्ता और मुख्य क्रिया हो।', ex: 'when she arrived' },
    phrase: { hiTitle: 'वाक्यांश (Phrase)', defEn: 'Word group acting as one unit without a subject+finite verb.', defHi: 'बिना कर्ता-क्रिया वाला सार्थक शब्द समूह।', ex: 'in the morning' },
    gerund: { hiTitle: 'क्रियावाचक संज्ञा (Gerund)', defEn: 'Verb+ing functioning as a noun.', defHi: 'V-ing रूप जो वाक्य में संज्ञा की तरह काम करे।', ex: 'Swimming is healthy.' },
    infinitive: { hiTitle: 'सामान्य क्रिया रूप (Infinitive)', defEn: 'to + V1 form acting as noun, adjective, or adverb.', defHi: 'to + मूल क्रिया (V1) रूप।', ex: 'I like to learn.' },
    participle: { hiTitle: 'कृदंत (Participle)', defEn: 'V-ing or V3 verb form used as adjective or in tenses.', defHi: 'विशेषण या काल में प्रयुक्त क्रिया रूप।', ex: 'a broken chair' },
    finite: { hiTitle: 'सीमित क्रिया (Finite Verb)', defEn: 'Verb changing with tense, person, and number.', defHi: 'जो कर्ता और काल के अनुसार बदल जाए।', ex: 'She goes / They went.' },
    'non-finite': { hiTitle: 'असीमित क्रिया (Non-Finite)', defEn: 'Verb form (to+V1, V-ing, V3) unchanged by subject/tense.', defHi: 'जो कर्ता व काल से न बदले।', ex: 'wants to study' },
    transitive: { hiTitle: 'सकर्मक क्रिया (Transitive)', defEn: 'Verb requiring a direct object.', defHi: 'जिस क्रिया को कर्म (Object) की आवश्यकता हो।', ex: 'She kicked the ball.' },
    intransitive: { hiTitle: 'अकर्मक क्रिया (Intransitive)', defEn: 'Verb complete without a direct object.', defHi: 'जो क्रिया बिना कर्म के पूर्ण अर्थ दे।', ex: 'The baby slept.' },
    passive: { hiTitle: 'कर्मवाच्य (Passive Voice)', defEn: 'Subject receives the action (be + V3).', defHi: 'जब कर्म को मुख्य बनाकर (be + V3) वाक्य बने।', ex: 'The letter was written.' },
    conditional: { hiTitle: 'शर्त सूचक वाक्य (Conditional)', defEn: 'If/unless clause showing condition and result.', defHi: 'शर्त और परिणाम बताने वाला वाक्य।', ex: 'If it rains, we stay inside.' },
    subjunctive: { hiTitle: 'इच्छार्थक / कल्पित रूप (Subjunctive)', defEn: 'Hypothetical or formal demand form.', defHi: 'कल्पना या औपचारिक सुझाव दर्शाने वाला रूप।', ex: 'If I were a bird...' },
    antecedent: { hiTitle: 'पूर्ववर्ती संज्ञा (Antecedent)', defEn: 'Noun to which a pronoun refers back.', defHi: 'वह संज्ञा जिसके लिए सर्वनाम प्रयोग हुआ हो।', ex: 'Aman said he was ready.' },
    modifier: { hiTitle: 'विशेषक (Modifier)', defEn: 'Word/phrase adding detail or limit to another word.', defHi: 'अन्य शब्द के अर्थ को सीमित या स्पष्ट करने वाला।', ex: 'very bright light' },
    syntax: { hiTitle: 'वाक्य-विन्यास (Syntax)', defEn: 'Rules governing word order and sentence structure.', defHi: 'वाक्य में शब्दों के क्रम और बनावट के नियम।', ex: 'English SVO vs Hindi SOV' },
    morphology: { hiTitle: 'शब्द-रूप विज्ञान (Morphology)', defEn: 'Study of word roots, prefixes, and suffixes.', defHi: 'मूल शब्द, उपसर्ग व प्रत्यय की संरचना।', ex: 'un + break + able' },
    phoneme: { hiTitle: 'स्वनिम (Phoneme)', defEn: 'Smallest sound unit distinguishing words.', defHi: 'अर्थ बदलने वाली सबसे छोटी ध्वनि इकाई।', ex: '/p/ in pin vs /b/ in bin' },
    morpheme: { hiTitle: 'रूपिम (Morpheme)', defEn: 'Smallest meaningful unit in a word.', defHi: 'शब्द का सबसे छोटा अर्थपूर्ण हिस्सा।', ex: 'book + -s' },
    semantics: { hiTitle: 'अर्थ-विज्ञान (Semantics)', defEn: 'Study of literal meaning of words and sentences.', defHi: 'शब्दों और वाक्यों के शाब्दिक अर्थ का अध्ययन।', ex: 'Synonymy, entailment' },
    pragmatics: { hiTitle: 'प्रयोग-विज्ञान (Pragmatics)', defEn: 'How context shapes intended speaker meaning.', defHi: 'संदर्भ और स्थिति के अनुसार वास्तविक आशय।', ex: 'Polite requests' },
    collocation: { hiTitle: 'सह-प्रयोग (Collocation)', defEn: 'Words that naturally go together in English.', defHi: 'स्वाभाविक रूप से साथ प्रयुक्त होने वाले शब्द।', ex: 'make a mistake, take notes' },
    aspect: { hiTitle: 'पक्ष (Aspect)', defEn: 'Shows action completion or ongoing continuity.', defHi: 'कार्य की पूर्णता या निरंतरता दर्शाता है।', ex: 'Simple / Continuous / Perfect' },
    inversion: { hiTitle: 'व्युत्क्रम (Inversion)', defEn: 'Placing auxiliary verb before the subject.', defHi: 'सहायक क्रिया को कर्ता से पहले रखना।', ex: 'Are you ready?' },
    corpus: { hiTitle: 'भाषा-संग्रह (Corpus)', defEn: 'Large real-world database of authentic texts.', defHi: 'असली बोलचाल व लेखन का विशाल डिजिटल संग्रह।', ex: 'KWIC concordance lines' }
  };

  const ROLE_PRONOUNS = new Set(['i', 'we', 'you', 'he', 'she', 'it', 'they']);
  const ROLE_VERBS = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might', 'must']);
  const ROLE_MARKS = new Set(['a', 'an', 'the', 'in', 'on', 'at', 'by', 'for', 'from', 'to', 'of', 'with', 'without', 'since', 'until', 'if', 'unless', 'because', 'although', 'and', 'but', 'or']);

  function getMatchingGlossaryTerms(textBlob) {
    const low = String(textBlob || '').toLowerCase();
    const hits = [];
    Object.keys(GRAMMAR_GLOSSARY_MAP).forEach((k) => {
      if (hits.length >= 6) return;
      const rx = new RegExp('\\b' + k.replace('-', '[-\\s]?') + '\\b', 'i');
      if (rx.test(low)) {
        hits.push(Object.assign({ key: k }, GRAMMAR_GLOSSARY_MAP[k]));
      }
    });
    return hits;
  }

  function lookupWordOrTerm(wordStr) {
    const clean = String(wordStr || '').replace(/[^a-zA-Z'-]/g, '').toLowerCase();
    if (!clean) return null;
    if (GRAMMAR_GLOSSARY_MAP[clean]) {
      const g = GRAMMAR_GLOSSARY_MAP[clean];
      return { word: clean, hi: g.hiTitle + ' — ' + g.defHi, pronHi: '', pos: 'Grammar Term', extra: g.defEn + ' (e.g. ' + g.ex + ')' };
    }
    const D = global.GrammarData || {};
    if (typeof D.ensureFullVocabVault === 'function') D.ensureFullVocabVault();
    const vault = D.vocabVault || {};
    if (Array.isArray(vault.verbs)) {
      const vHit = vault.verbs.find((v) =>
        (v.v1 && v.v1.toLowerCase() === clean) ||
        (v.v2 && v.v2.toLowerCase() === clean) ||
        (v.v3 && v.v3.toLowerCase() === clean) ||
        (v.v4 && v.v4.toLowerCase() === clean) ||
        (v.v5 && v.v5.toLowerCase() === clean)
      );
      if (vHit) {
        return {
          word: vHit.v1 + ' (' + vHit.v2 + ' / ' + vHit.v3 + ')',
          hi: vHit.meaningHi || '',
          pronHi: vHit.pronHi || '',
          pos: 'Verb (' + (vHit.type || 'Action') + ')',
          extra: vHit.exampleEn || ''
        };
      }
    }
    if (Array.isArray(vault.words)) {
      const tryKeys = [clean];
      if (clean.endsWith('s') && clean.length > 3) tryKeys.push(clean.slice(0, -1));
      if (clean.endsWith('es') && clean.length > 4) tryKeys.push(clean.slice(0, -2));
      if (clean.endsWith('ing') && clean.length > 5) {
        tryKeys.push(clean.slice(0, -3));
        tryKeys.push(clean.slice(0, -3) + 'e');
      }
      if (clean.endsWith('ed') && clean.length > 4) {
        tryKeys.push(clean.slice(0, -2));
        tryKeys.push(clean.slice(0, -1));
      }
      for (let ti = 0; ti < tryKeys.length; ti++) {
        const wHit = vault.words.find((w) => w.word && w.word.toLowerCase() === tryKeys[ti]);
        if (wHit) {
          return { word: wHit.word, hi: wHit.meaningHi || '', pronHi: wHit.pronHi || '', pos: wHit.pos || wHit.category || 'Word', extra: wHit.exampleEn || '' };
        }
      }
    }
    const master = D.grammarMasterList || {};
    if (Array.isArray(master.items)) {
      const mHit = master.items.find((m) => m.word && m.word.toLowerCase() === clean);
      if (mHit) {
        return { word: mHit.word, hi: mHit.meaningHi || '', pronHi: '', pos: mHit.category || 'Grammar Word', extra: mHit.usageEn || '' };
      }
    }
    return { word: clean, hi: 'शब्दकोश में प्रयुक्त अंग्रेज़ी शब्द (उच्चारण सुनने के लिए 🔊 दबाएँ)', pronHi: '', pos: 'Vocabulary', extra: '' };
  }

  function renderInteractiveSentence(container, rawText, shouldExpand, onWordTap) {
    const text = String(rawText || '');
    const regex = /\[\[(subj|verb|obj|mod|mark):([^\]]+)\]\]/g;
    let lastIndex = 0;
    let match;

    function appendInteractiveSegment(segText, forcedRole) {
      const resolved = shouldExpand ? expandShortFormsText(segText) : segText;
      const parts = resolved.split(/([A-Za-z]+(?:['’][A-Za-z]+)?)/);
      parts.forEach((tok) => {
        if (!tok) return;
        if (/^[A-Za-z]/.test(tok)) {
          const low = tok.toLowerCase().replace(/’/g, "'");
          let roleClass = forcedRole ? ('tok-' + forcedRole) : '';
          if (!roleClass) {
            if (ROLE_PRONOUNS.has(low)) roleClass = 'tok-subj';
            else if (ROLE_VERBS.has(low)) roleClass = 'tok-verb';
            else if (ROLE_MARKS.has(low)) roleClass = 'tok-mark';
          }
          const span = el('span', {
            class: ('tap-vocab-word ' + roleClass).trim(),
            tabindex: '0',
            role: 'button',
            title: 'Tap for Hindi meaning / हिंदी अर्थ देखने के लिए टैप करें',
            text: tok
          });
          const trigger = () => { if (typeof onWordTap === 'function') onWordTap(tok, span); };
          span.addEventListener('click', trigger);
          span.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
          container.appendChild(span);
        } else {
          container.appendChild(document.createTextNode(tok));
        }
      });
    }

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        appendInteractiveSegment(text.slice(lastIndex, match.index), null);
      }
      appendInteractiveSegment(match[2], match[1]);
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      appendInteractiveSegment(text.slice(lastIndex), null);
    }
  }

  const CELL_DETAIL_BANK = {
    'i': {
      en: '"I" is a First-Person Singular Subject Pronoun. Use it ONLY when the speaker performs the action (before the verb). Always capitalise "I".',
      hi: '"I" (मैं) प्रथम पुरुष एकवचन कर्ता सर्वनाम है। इसका प्रयोग केवल तभी करें जब बोलने वाला कार्य कर रहा हो (क्रिया से पहले)। "I" हमेशा बड़े अक्षर में लिखा जाता है।',
      exEn: 'I revise English grammar every morning.',
      exHi: 'मैं हर सुबह अंग्रेज़ी व्याकरण दोहराता हूँ।'
    },
    'me': {
      en: '"me" is the Object Pronoun form of "I". Use it AFTER an action verb or preposition (to me, for me, with me, between you and me).',
      hi: '"me" (मुझे / मुझको) "I" का कर्म (Object) रूप है। इसका प्रयोग मुख्य क्रिया या Preposition (for me, with me, to me) के बाद होता है।',
      exEn: 'The teacher gave me a helpful book.',
      exHi: 'शिक्षक ने मुझे एक उपयोगी किताब दी।'
    },
    'my': {
      en: '"my" is a Possessive Determiner (Adjective). It MUST be followed by a noun (my pen, my family, my dream).',
      hi: '"my" (मेरा / मेरी / मेरे) अधिकार बताने वाला निर्धारक शब्द है। इसके बाद कोई संज्ञा (Noun) आना आवश्यक है (जैसे: my pen, my book)।',
      exEn: 'My notebook is on the desk.',
      exHi: 'मेरी कॉपी मेज़ पर है।'
    },
    'mine': {
      en: '"mine" is a Possessive Pronoun. It stands ALONE without any noun after it (replaces "my + noun"). Never write "mine book".',
      hi: '"mine" (मेरा / मेरी) स्वतंत्र अधिकारवाचक सर्वनाम है। इसके बाद कभी संज्ञा नहीं आती—यह अकेले खड़ा होता है। कभी "mine book" न लिखें।',
      exEn: 'This blue pen is mine, not yours.',
      exHi: 'यह नीला पेन मेरा है, तुम्हारा नहीं।'
    },
    'myself': {
      en: '"myself" is a Reflexive / Emphatic Pronoun used when Subject and Object are the same person ("I"), or for emphasis ("I cooked it myself"). Never use it in place of "I" ("Myself Aman" is incorrect ❌).',
      hi: '"myself" (स्वयं / खुद) निजवाचक सर्वनाम है—जब कर्ता और कर्म एक ही व्यक्ति हों या ज़ोर देना हो। अपना नाम बताते समय "Myself Rahul" ❌ कहना गलत है; "I am Rahul" कहें।',
      exEn: 'I taught myself how to pronounce silent letters.',
      exHi: 'मैंने खुद ही मूक अक्षरों का उच्चारण सीखा।'
    },
    'we': {
      en: '"we" is the First-Person Plural Subject Pronoun used for "you and I" or a group doing an action before the verb.',
      hi: '"we" (हम) बहुवचन कर्ता सर्वनाम है। जब एक से अधिक लोग मिलकर कार्य करें तब क्रिया से पहले प्रयोग होता है।',
      exEn: 'We practise speaking English together.',
      exHi: 'हम साथ में अंग्रेज़ी बोलने का अभ्यास करते हैं।'
    },
    'us': {
      en: '"us" is the Object Pronoun of "we". Place it after a verb or preposition (tell us, join us, between us).',
      hi: '"us" (हमें / हमको) "we" का कर्म (Object) रूप है। क्रिया या Preposition के बाद उपयोग करें।',
      exEn: 'Our mentor encourages us daily.',
      exHi: 'हमारे मार्गदर्शक हमें रोज़ प्रोत्साहित करते हैं।'
    },
    'our': {
      en: '"our" is a Possessive Determiner showing shared ownership—always followed directly by a noun.',
      hi: '"our" (हमारा / हमारी / हमारे) सामूहिक अधिकार बताता है और इसके तुरंत बाद संज्ञा (Noun) आती है।',
      exEn: 'Our school library opens at 8 AM.',
      exHi: 'हमारा स्कूल पुस्तकालय सुबह 8 बजे खुलता है।'
    },
    'ours': {
      en: '"ours" is a standalone Possessive Pronoun (never add an apostrophe ❌ like "our\'s").',
      hi: '"ours" (हमारा) बिना संज्ञा के अकेले प्रयोग होता है। इसमें कभी अपॉस्ट्रॉफ़ी (our\'s ❌) नहीं लगाते।',
      exEn: 'That classroom on the left is ours.',
      exHi: 'बाईं ओर वाला वह कमरा हमारा है।'
    },
    'ourselves': {
      en: '"ourselves" is the plural reflexive pronoun referring back to "we".',
      hi: '"ourselves" (हम स्वयं / हम खुद) "we" का निजवाचक रूप है।',
      exEn: 'We organised the science fair ourselves.',
      exHi: 'हमने विज्ञान मेला खुद आयोजित किया।'
    },
    'you': {
      en: '"you" serves as BOTH Subject and Object (singular & plural) and ALWAYS takes a plural verb (you are / you were / you do).',
      hi: '"you" (तुम / आप) कर्ता और कर्म दोनों रूपों में समान रहता है और इसके साथ हमेशा बहुवचन क्रिया (are / were / have) लगती है।',
      exEn: 'You explain grammar rules clearly, and everyone trusts you.',
      exHi: 'आप व्याकरण के नियम स्पष्ट समझाते हैं, और हर कोई आप पर भरोसा करता है।'
    },
    'your': {
      en: '"your" is a Possessive Determiner placed before a noun (your bag, your turn). Note: "your" ≠ "you\'re" (you are).',
      hi: '"your" (तुम्हारा / आपका) संज्ञा से पहले आता है। ध्यान रखें: "your" और "you\'re (you are)" अलग-अलग हैं।',
      exEn: 'Check your spelling carefully.',
      exHi: 'अपनी वर्तनी ध्यान से जाँचें।'
    },
    'yours': {
      en: '"yours" is a standalone Possessive Pronoun (no noun after it; no apostrophe "your\'s" ❌). Also used in letters ("Yours sincerely").',
      hi: '"yours" (तुम्हारा / आपका) बिना संज्ञा के अकेले आता है। पत्र के अंत में भी "Yours sincerely" लिखा जाता है।',
      exEn: 'Is this umbrella yours?',
      exHi: 'क्या यह छाता तुम्हारा है?'
    },
    'yourself': {
      en: '"yourself" (singular) / "yourselves" (plural) refers back to the listener ("you") for reflexive action or emphasis.',
      hi: '"yourself" (एक व्यक्ति: तुम खुद) और "yourselves" (एक से अधिक: तुम सब खुद) सुनने वाले के लिए प्रयोग होता है।',
      exEn: 'Believe in yourself and keep practising.',
      exHi: 'खुद पर विश्वास रखें और अभ्यास जारी रखें।'
    },
    'he': {
      en: '"he" is the Third-Person Singular Masculine Subject Pronoun. With Present Simple, verbs take -s/-es (he reads, he goes).',
      hi: '"he" (वह — पुरुष) एकवचन कर्ता सर्वनाम है। सामान्य वर्तमान काल में इसके साथ क्रिया में s/es (goes, reads) लगता है।',
      exEn: 'He writes neat answers in exams.',
      exHi: 'वह परीक्षा में साफ़ उत्तर लिखता है।'
    },
    'him': {
      en: '"him" is the Masculine Object Pronoun used after verbs or prepositions (call him, trust him, for him).',
      hi: '"him" (उसे / उसको — पुरुष) कर्म कारक है, जो क्रिया या Preposition के बाद आता है।',
      exEn: 'Everybody praised him for honesty.',
      exHi: 'ईमानदारी के लिए सबने उसकी प्रशंसा की।'
    },
    'his': {
      en: '"his" works BOTH as Possessive Determiner ("his pen") AND Possessive Pronoun ("This pen is his").',
      hi: '"his" (उसका / उसकी — पुरुष) संज्ञा के साथ ("his book") और अकेले ("This book is his") दोनों रूपों में एक जैसा रहता है।',
      exEn: 'His handwriting is clear, and this prize is his.',
      exHi: 'उसकी लिखावट साफ़ है, और यह पुरस्कार उसका है।'
    },
    'himself': {
      en: '"himself" is the Masculine Singular Reflexive Pronoun ("he" as both doer & receiver). Never say "hisself" ❌.',
      hi: '"himself" (वह स्वयं — पुरुष) का निजवाचक रूप है। कभी "hisself" ❌ न लिखें।',
      exEn: 'Aman repaired the bicycle himself.',
      exHi: 'अमन ने साइकिल खुद ठीक की।'
    },
    'she': {
      en: '"she" is the Third-Person Singular Feminine Subject Pronoun.',
      hi: '"she" (वह — महिला/लड़की) एकवचन स्त्रीलिंग कर्ता सर्वनाम है।',
      exEn: 'She speaks English and Hindi fluently.',
      exHi: 'वह धाराप्रवाह अंग्रेज़ी और हिंदी बोलती है।'
    },
    'her': {
      en: '"her" serves BOTH as Feminine Object Pronoun ("help her") AND Possessive Determiner before a noun ("her bag").',
      hi: '"her" (उसे / उसकी) दो काम करता है: क्रिया के बाद कर्म ("help her") और संज्ञा से पहले अधिकार ("her bag")।',
      exEn: 'Her teacher congratulated her.',
      exHi: 'उसकी शिक्षिका ने उसे बधाई दी।'
    },
    'hers': {
      en: '"hers" is the standalone Feminine Possessive Pronoun (never followed by a noun; no apostrophe ❌).',
      hi: '"hers" (उसकी — महिला) बिना संज्ञा के अकेले अधिकार बताने के लिए प्रयोग होता है।',
      exEn: 'The front desk is hers.',
      exHi: 'आगे वाली मेज़ उसकी है।'
    },
    'herself': {
      en: '"herself" is the Feminine Singular Reflexive / Emphatic Pronoun referring back to "she".',
      hi: '"herself" (वह स्वयं — महिला) "she" के साथ निजवाचक या ज़ोर देने हेतु प्रयोग होता है।',
      exEn: 'Riya prepared the presentation herself.',
      exHi: 'रिया ने प्रस्तुति खुद तैयार की।'
    },
    'it': {
      en: '"it" refers to a thing, idea, animal, weather, or time (both Subject and Object). Takes singular verbs (it is, it has).',
      hi: '"it" (यह / वह) निर्जीव वस्तु, पशु, समय, मौसम या विचार के लिए कर्ता व कर्म दोनों में एकवचन क्रिया के साथ प्रयुक्त होता है।',
      exEn: 'It is raining lightly outside.',
      exHi: 'बाहर हल्की बारिश हो रही है।'
    },
    'its': {
      en: '"its" (WITHOUT apostrophe!) shows ownership for things/animals ("its colour"). Note: "it\'s" = "it is / it has" ❌ do not confuse them!',
      hi: '"its" (बिना अपॉस्ट्रॉफ़ी के) वस्तु/पशु का अधिकार बताता है ("its tail")। ध्यान दें: "it\'s" का अर्थ "it is / it has" होता है।',
      exEn: 'The dog wagged its tail happily.',
      exHi: 'कुत्ते ने खुशी से अपनी पूँछ हिलाई।'
    },
    'they': {
      en: '"they" is the Third-Person Plural Subject Pronoun (for people or things). Always takes plural verbs (they are / they were / they go).',
      hi: '"they" (वे) बहुवचन कर्ता सर्वनाम है (व्यक्तियों या वस्तुओं के लिए)। हमेशा बहुवचन क्रिया लेता है।',
      exEn: 'They completed all 75 grammar chapters.',
      exHi: 'उन्होंने सभी 75 व्याकरण अध्याय पूरे कर लिए।'
    },
    'them': {
      en: '"them" is the Plural Object Pronoun placed after verbs or prepositions (ask them, among them).',
      hi: '"them" (उन्हें / उनको) "they" का कर्म रूप है, जो क्रिया या Preposition के बाद आता है।',
      exEn: 'Give them extra time to read.',
      exHi: 'उन्हें पढ़ने के लिए अतिरिक्त समय दें।'
    },
    'their': {
      en: '"their" is a Plural Possessive Determiner (+ noun). Do not confuse with "there" (place) or "they\'re" (they are).',
      hi: '"their" (उनका / उनकी) संज्ञा से पहले आता है। इसे "there" (वहाँ) या "they\'re" (they are) से भ्रमित न करें।',
      exEn: 'Students brought their notebooks.',
      exHi: 'छात्र अपनी कॉपियाँ लेकर आए।'
    },
    'theirs': {
      en: '"theirs" is the standalone Plural Possessive Pronoun (never followed by a noun).',
      hi: '"theirs" (उनका) बिना संज्ञा के अकेले आता है।',
      exEn: 'The victory was truly theirs.',
      exHi: 'जीत वास्तव में उन्हीं की थी।'
    },
    'themselves': {
      en: '"themselves" is the Plural Reflexive Pronoun for "they". Never say "themself" or "theirself" ❌.',
      hi: '"themselves" (वे स्वयं / खुद) बहुवचन निजवाचक रूप है। कभी "themself" ❌ न लिखें।',
      exEn: 'The players warmed up themselves before the match.',
      exHi: 'खिलाड़ियों ने मैच से पहले खुद अभ्यास किया।'
    },
    'v1': {
      en: 'V1 (Base Form) is the dictionary root of a verb (go, write, eat). Used in Present Simple (I/we/you/they), after do/does/did, modals, and "to + V1".',
      hi: 'V1 (मूल क्रिया रूप) शब्दकोश का मुख्य रूप है। इसका प्रयोग Present Simple, do/does/did के साथ, मॉडल्स (can/will) के बाद और to + V1 में होता है।',
      exEn: 'Did she write the essay? / They go daily.',
      exHi: 'क्या उसने निबंध लिखा? / वे रोज़ जाते हैं।'
    },
    'v2': {
      en: 'V2 (Simple Past Form) is used ONLY in Affirmative Past Simple sentences (wrote, went, played). Never use V2 after "did" or "didn\'t"!',
      hi: 'V2 (सामान्य भूतकाल रूप) केवल सकारात्मक Past Simple वाक्यों में आता है। कभी "did" या "didn\'t" के साथ V2 न लगाएँ (V1 लगाएँ)।',
      exEn: 'She wrote a neat letter yesterday.',
      exHi: 'उसने कल एक साफ़ पत्र लिखा था।'
    },
    'v3': {
      en: 'V3 (Past Participle) is used in ALL Perfect tenses (have/has/had + V3), ALL Passive Voice sentences (be + V3), and as adjectives ("a broken chair").',
      hi: 'V3 (पूर्ण कृदंत) सभी Perfect कालों (has/have/had + V3), Passive Voice (is/was + V3) और विशेषण ("टूटी हुई कुर्सी") में प्रयोग होता है।',
      exEn: 'The book was written in clear language.',
      exHi: 'किताब सरल भाषा में लिखी गई थी।'
    },
    'v4': {
      en: 'V4 (Present Participle / -ing form) is used in Continuous tenses (be + V-ing) and as a Gerund noun ("Reading helps").',
      hi: 'V4 (-ing रूप) सभी निरंतर (Continuous) कालों और Gerund (क्रियावाचक संज्ञा) में प्रयुक्त होता है।',
      exEn: 'She is learning English actively.',
      exHi: 'वह सक्रिय रूप से अंग्रेज़ी सीख रही है।'
    },
    'v5': {
      en: 'V5 (s/es form: goes, writes, studies) is used ONLY with Third-Person Singular subjects (he, she, it, singular noun) in Affirmative Present Simple.',
      hi: 'V5 (s/es रूप) केवल Present Simple के सकारात्मक वाक्यों में एकवचन कर्ता (he, she, it, एक नाम) के साथ लगता है।',
      exEn: 'He reads newspapers every morning.',
      exHi: 'वह हर सुबह अख़बार पढ़ता है।'
    },
    'at': {
      en: '"at" marks exact clock time (at 7 AM, at noon) and specific point locations (at the gate, at home, at the bus stop).',
      hi: '"at" ठीक घड़ी के समय (at 7 AM) और किसी निश्चित बिंदु या पते (at the door) के लिए उपयोग होता है।',
      exEn: 'The class starts at 9:00 AM at Room 4.',
      exHi: 'कक्षा सुबह 9:00 बजे कमरा संख्या 4 में शुरू होती है।'
    },
    'on': {
      en: '"on" marks days/dates (on Monday, on 15 August) and flat surfaces (on the table, on page 5, on the wall).',
      hi: '"on" दिन व तारीख़ (on Sunday, on 2 Oct) और किसी सतह के ऊपर टिकी चीज़ (on the desk) के लिए लगता है।',
      exEn: 'Keep the diary on the table on Friday.',
      exHi: 'शुक्रवार को डायरी मेज़ पर रखें।'
    },
    'in': {
      en: '"in" marks longer time spans (months, years, seasons: in May, in 2026) and enclosed spaces/cities/countries (in the room, in India).',
      hi: '"in" बड़े समय (महीना, साल, ऋतु) और किसी घेरे या शहर/देश के भीतर (in Delhi, in a box) के लिए प्रयुक्त होता है।',
      exEn: 'She moved to Jaipur in July.',
      exHi: 'वह जुलाई में जयपुर आ गईं।'
    },
    'since': {
      en: '"since" points to the exact STARTING point of an action continuing up to now (since 6 AM, since Monday, since 2020).',
      hi: '"since" कार्य शुरू होने के निश्चित शुरुआती बिंदु (सुबह 6 बजे से, सोमवार से, 2020 से) को दर्शाता है।',
      exEn: 'He has been waiting here since 8 AM.',
      exHi: 'वह सुबह 8 बजे से यहाँ इंतज़ार कर रहा है।'
    },
    'for': {
      en: '"for" measures total DURATION / length of time (for two hours, for three days, for many years), or shows purpose ("for students").',
      hi: '"for" समय की कुल अवधि (दो घंटे से, तीन दिन से) या उद्देश्य ("छात्रों के लिए") बताता है।',
      exEn: 'We practised together for two hours.',
      exHi: 'हमने दो घंटे तक साथ अभ्यास किया।'
    }
  };

  function explainTableCell(headerText, cellText, rowCells, headers, tableTitle) {
    const cleanCell = stripTokenMarkup(String(cellText || '').trim());
    const cleanHeader = stripTokenMarkup(String(headerText || '').trim());
    const baseTokens = cleanCell
      .replace(/\([^)]*\)/g, ' ')
      .split(/[/,|·•]+|\s+/)
      .map((t) => t.replace(/[^a-zA-Z0-9'-]/g, '').toLowerCase())
      .filter(Boolean);

    let curated = null;
    for (let i = 0; i < baseTokens.length; i++) {
      if (CELL_DETAIL_BANK[baseTokens[i]]) {
        curated = CELL_DETAIL_BANK[baseTokens[i]];
        break;
      }
    }

    let lookupHit = null;
    if (!curated && baseTokens.length) {
      lookupHit = lookupWordOrTerm(baseTokens[0]);
    }

    const rowContext = (rowCells || []).map((rc, idx) => {
      const h = (headers && headers[idx]) ? stripTokenMarkup(headers[idx]) : ('Col ' + (idx + 1));
      const v = stripTokenMarkup(String(rc || ''));
      return h + ': ' + v;
    }).join('  |  ');

    if (curated) {
      return {
        title: cleanHeader ? (cleanHeader + ' → ' + cleanCell) : cleanCell,
        en: curated.en,
        hi: curated.hi,
        exEn: curated.exEn,
        exHi: curated.exHi,
        rowContext
      };
    }

    const titleCtx = tableTitle ? (' in "' + stripTokenMarkup(tableTitle) + '"') : '';
    const extraInfoEn = (lookupHit && lookupHit.extra) ? (' Usage note: ' + lookupHit.extra) : '';
    const extraInfoHi = (lookupHit && lookupHit.hi && !lookupHit.hi.includes('शब्दकोश में प्रयुक्त')) ? (' अर्थ/संदर्भ: ' + lookupHit.hi + '.') : '';

    return {
      title: cleanHeader ? (cleanHeader + ' → ' + cleanCell) : cleanCell,
      en: 'Under column "' + (cleanHeader || 'Detail') + '"' + titleCtx + ', "' + cleanCell + '" highlights this exact grammar form or rule.' + extraInfoEn,
      hi: '"' + (cleanHeader || 'तालिका') + '" स्तंभ में "' + cleanCell + '" इस नियम या रूप को दर्शाता है।' + extraInfoHi + ' पूरी पंक्ति से इसकी तुलना करके तुरंत अंतर समझें।',
      exEn: '',
      exHi: '',
      rowContext
    };
  }

  function attachTableDetailInspector(wrapEl, tableEl, titleObj) {
    if (!wrapEl || !tableEl) return;
    tableEl.classList.add('is-interactive');

    const headers = Array.from(tableEl.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    const tableTitleEn = titleObj && titleObj.en ? titleObj.en : (typeof titleObj === 'string' ? titleObj : '');

    const hint = el('div', { class: 'table-click-hint no-print', text: '👆 Click any cell or row to view detailed English + हिंदी explanation / विस्तृत व्याख्या देखने के लिए किसी भी खाने पर क्लिक करें' });
    wrapEl.insertBefore(hint, tableEl);

    const drawer = el('div', { class: 'table-detail-drawer no-print', hidden: true });
    wrapEl.appendChild(drawer);

    function showCellDetail(td, tr) {
      const tds = Array.from(tr.children);
      const colIdx = tds.indexOf(td);
      const rowTexts = tds.map((cell) => cell.textContent.trim());
      const headerTxt = headers[colIdx] || ('Column ' + (colIdx + 1));
      const info = explainTableCell(headerTxt, td.textContent, rowTexts, headers, tableTitleEn);

      tableEl.querySelectorAll('td.is-cell-selected').forEach((x) => x.classList.remove('is-cell-selected'));
      tableEl.querySelectorAll('tr.is-row-selected').forEach((x) => x.classList.remove('is-row-selected'));
      td.classList.add('is-cell-selected');
      tr.classList.add('is-row-selected');

      drawer.innerHTML = '';
      drawer.hidden = false;

      const topBar = el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;' }, [
        el('div', { style: 'display:flex; align-items:center; gap:6px; flex-wrap:wrap;' }, [
          el('span', { class: 'badge badge-primary', text: headerTxt }),
          el('strong', { style: 'font-size:1rem; color:var(--primary);', text: td.textContent.trim() })
        ]),
        el('div', { style: 'display:flex; gap:6px; align-items:center; flex-wrap:wrap;' }, [
          createBilingualAudioCell(info.exEn || (info.title + '. ' + info.en), info.hi),
          el('button', {
            type: 'button',
            class: 'btn btn-xs btn-outline',
            text: '✕ Close',
            onClick: () => {
              drawer.hidden = true;
              td.classList.remove('is-cell-selected');
              tr.classList.remove('is-row-selected');
            }
          })
        ])
      ]);
      drawer.appendChild(topBar);
      drawer.appendChild(el('div', { style: 'font-size:0.9rem; line-height:1.45; margin-bottom:4px;', text: info.en }));
      drawer.appendChild(el('div', { lang: 'hi', style: 'font-size:0.9rem; font-weight:600; color:var(--primary); line-height:1.45;', text: info.hi }));
      if (info.exEn) {
        drawer.appendChild(el('div', { style: 'margin-top:7px; padding:7px 10px; border-radius:8px; background:var(--bg-surface-2); font-size:0.86rem;' }, [
          el('div', { style: 'font-weight:700;', text: 'Example: ' + info.exEn }),
          el('div', { lang: 'hi', style: 'color:var(--text-secondary);', text: info.exHi })
        ]));
      }
      if (info.rowContext) {
        drawer.appendChild(el('div', { style: 'margin-top:6px; font-size:0.76rem; color:var(--text-muted);', text: 'Full Row: ' + info.rowContext }));
      }
    }

    tableEl.querySelectorAll('tbody tr').forEach((tr) => {
      Array.from(tr.children).forEach((td) => {
        td.setAttribute('tabindex', '0');
        td.setAttribute('role', 'button');
        td.setAttribute('title', 'Click for English + Hindi explanation');
        td.addEventListener('click', () => showCellDetail(td, tr));
        td.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showCellDetail(td, tr);
          }
        });
      });
    });
  }

  function normalizeAnswer(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[“”"']/g, "'")
      .replace(/[.,!?;:()\[\]]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function toast(message, kind) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const item = el('div', {
      class: 'toast',
      role: 'status',
      text: message
    });
    if (kind === 'success') item.style.borderLeftColor = 'var(--success-border)';
    if (kind === 'warn') item.style.borderLeftColor = 'var(--warn-border)';
    if (kind === 'error') item.style.borderLeftColor = 'var(--error-border)';
    region.appendChild(item);
    setTimeout(() => {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 3400);
  }

  function showModal(titlePair, bodyNode, actions) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = '';
    root.hidden = false;

    const dialog = el('div', {
      class: 'modal-dialog',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'modal-title'
    });

    const header = el('div', { style: 'display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:12px;' });
    const title = bilingualHeading('h2', titlePair, '');
    title.id = 'modal-title';
    title.style.fontSize = '1.2rem';
    title.style.margin = '0';

    const closeBtn = el('button', {
      type: 'button',
      class: 'icon-btn',
      'aria-label': 'Close dialog',
      onClick: closeModal
    }, iconSvg('close', 18));

    header.appendChild(title);
    header.appendChild(closeBtn);
    dialog.appendChild(header);
    dialog.appendChild(bodyNode);

    if (actions && actions.length) {
      const footer = el('div', { style: 'display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; margin-top:16px;' });
      actions.forEach((act) => {
        footer.appendChild(el('button', {
          type: 'button',
          class: 'btn ' + (act.className || 'btn-outline'),
          text: act.label,
          onClick: () => {
            if (act.onClick) act.onClick();
            if (act.close !== false) closeModal();
          }
        }));
      });
      dialog.appendChild(footer);
    }

    root.appendChild(dialog);
    closeBtn.focus();

    function onKey(e) {
      if (e.key === 'Escape') closeModal();
    }
    root._escHandler = onKey;
    document.addEventListener('keydown', onKey);
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (root._escHandler) {
      document.removeEventListener('keydown', root._escHandler);
      root._escHandler = null;
    }
    root.hidden = true;
    root.innerHTML = '';
  }

  // Optional browser TTS audio player (Play / Pause / Resume / Stop / Speed) with feature detection
  let activeAudioResetFn = null;
  let seqToken = 0;

  let shadowTimerId = null;

  function notifyVoiceDuck(active) {
    try {
      if (global.GrammarEyeCare && typeof global.GrammarEyeCare.setVoiceDucking === 'function') {
        global.GrammarEyeCare.setVoiceDucking(Boolean(active));
      }
    } catch (e) {}
  }

  let sfxCtx = null;
  function playSfx(kind, opts) {
    try {
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      if (!(opts && opts.force) && !s.soundEffects) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!sfxCtx) sfxCtx = new Ctx();
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      const t0 = sfxCtx.currentTime;
      if (kind === 'correct') {
        [523.25, 659.25].forEach((freq, i) => {
          const osc = sfxCtx.createOscillator(), g = sfxCtx.createGain();
          osc.type = 'sine'; osc.frequency.value = freq;
          const st = t0 + i * 0.065;
          g.gain.setValueAtTime(0.001, st);
          g.gain.linearRampToValueAtTime(0.11, st + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0008, st + 0.28);
          osc.connect(g); g.connect(sfxCtx.destination);
          osc.start(st); osc.stop(st + 0.3);
        });
      } else if (kind === 'wrong') {
        const osc = sfxCtx.createOscillator(), g = sfxCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210, t0);
        osc.frequency.exponentialRampToValueAtTime(140, t0 + 0.16);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(0.09, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.2);
        osc.connect(g); g.connect(sfxCtx.destination);
        osc.start(t0); osc.stop(t0 + 0.22);
      } else if (kind === 'milestone') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = sfxCtx.createOscillator(), g = sfxCtx.createGain();
          osc.type = 'sine'; osc.frequency.value = freq;
          const st = t0 + i * 0.08;
          g.gain.setValueAtTime(0.001, st);
          g.gain.linearRampToValueAtTime(0.11, st + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0008, st + 0.45);
          osc.connect(g); g.connect(sfxCtx.destination);
          osc.start(st); osc.stop(st + 0.48);
        });
      }
    } catch (e) {}
  }

  function triggerHaptic(kind) {
    try {
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      if (s.hapticFeedback === false || !navigator.vibrate) return;
      if (kind === 'success') navigator.vibrate([18, 25, 22]);
      else if (kind === 'wrong') navigator.vibrate([40, 25, 35]);
      else navigator.vibrate(14);
    } catch (e) {}
  }

  function launchCelebrationConfetti(titleEn, titleHi) {
    try {
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      if (s.confettiEnabled === false || s.reducedMotion) {
        if (titleEn) toast('🎉 ' + titleEn + (titleHi ? ' — ' + titleHi : ''), 'success');
        return;
      }
      playSfx('milestone', { force: Boolean(s.soundEffects) });
      triggerHaptic('success');
      if (titleEn) toast('🏆 ' + titleEn + (titleHi ? ' · ' + titleHi : ''), 'success');
      const wrap = document.createElement('div');
      wrap.className = 'confetti-burst-layer';
      wrap.setAttribute('aria-hidden', 'true');
      const cols = ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#06B6D4'];
      for (let i = 0; i < 26; i++) {
        const dot = document.createElement('span');
        dot.className = 'confetti-bit';
        dot.style.left = Math.round(Math.random() * 96 + 2) + '%';
        dot.style.background = cols[i % cols.length];
        dot.style.animationDelay = (Math.random() * 0.25).toFixed(2) + 's';
        dot.style.setProperty('--drift', Math.round((Math.random() - 0.5) * 140) + 'px');
        wrap.appendChild(dot);
      }
      document.body.appendChild(wrap);
      setTimeout(() => { try { wrap.remove(); } catch (e) {} }, 1700);
    } catch (e) {}
  }

  const ROMAN_HINDI_QUICK = {
    haath: 'hand', hath: 'hand', hatheli: 'palm', ungli: 'finger', aanguli: 'finger',
    pani: 'water', paani: 'water', jal: 'water', doodh: 'milk', dudh: 'milk',
    kitab: 'book', kitaab: 'book', pustak: 'book', kalam: 'pen', kagaz: 'paper',
    ghar: 'house', makaan: 'house', kamra: 'room', darwaza: 'door', khidki: 'window',
    dost: 'friend', mitr: 'friend', saathi: 'companion', parivar: 'family',
    maata: 'mother', maa: 'mother', pita: 'father', baap: 'father', bhai: 'brother', behan: 'sister', bahan: 'sister',
    bachcha: 'child', baccha: 'child', ladka: 'boy', ladki: 'girl', aadmi: 'man', aurat: 'woman',
    sar: 'head', sir: 'head', aankh: 'eye', ankh: 'eye', kaan: 'ear', naak: 'nose',
    munh: 'mouth', muh: 'mouth', daant: 'tooth', pair: 'foot', paer: 'foot', dil: 'heart', baal: 'hair',
    khana: 'eat', bhojan: 'food', pina: 'drink', peena: 'drink', jana: 'go', jaana: 'go',
    aana: 'come', ana: 'come', likhna: 'write', padhna: 'read', parhna: 'read',
    bolna: 'speak', sunna: 'listen', dekhna: 'see', chalna: 'walk', daudna: 'run', bhagna: 'run',
    sona: 'sleep', jagna: 'wake', hasna: 'laugh', rona: 'cry', khelna: 'play',
    pyar: 'love', prem: 'love', sneh: 'affection', khush: 'happy', udas: 'sad', udaas: 'sad',
    achha: 'good', accha: 'good', bura: 'bad', bada: 'big', chhota: 'small', chota: 'small',
    naya: 'new', purana: 'old', tez: 'fast', dheema: 'slow', garam: 'hot', thanda: 'cold',
    safed: 'white', kala: 'black', kaala: 'black', laal: 'red', lal: 'red', neela: 'blue', nila: 'blue', hara: 'green', peela: 'yellow',
    suraj: 'sun', surya: 'sun', chand: 'moon', chaand: 'moon', tara: 'star', taara: 'star',
    aasman: 'sky', aasmaan: 'sky', zamin: 'earth', zameen: 'earth', dharti: 'earth', hawa: 'wind', aag: 'fire', agni: 'fire',
    ped: 'tree', per: 'tree', phool: 'flower', ful: 'flower', patta: 'leaf', fal: 'fruit', phal: 'fruit', sabzi: 'vegetable',
    roti: 'bread', chawal: 'rice', namak: 'salt', chini: 'sugar', shahad: 'honey',
    subah: 'morning', dopahar: 'afternoon', shaam: 'evening', sham: 'evening', raat: 'night', rat: 'night',
    aaj: 'today', kal: 'tomorrow', samay: 'time', waqt: 'time', paisa: 'money', dhan: 'wealth',
    kaam: 'work', kam: 'work', khel: 'play', vidyalay: 'school', shikshak: 'teacher', adhyapak: 'teacher',
    chhatra: 'student', vidyarthi: 'student', kursi: 'chair', mez: 'table', rasta: 'road', sadak: 'road',
    shahar: 'city', gaon: 'village', desh: 'country', bharat: 'india', bhasha: 'language', shabd: 'word',
    vyakaran: 'grammar', abhyas: 'practice', safalta: 'success', mehanat: 'effort', mehnat: 'effort',
    vishwas: 'confidence', aatmvishwas: 'confidence', imandar: 'honest', imaandar: 'honest', bahadur: 'brave', shant: 'calm'
  };

  const DEV_CONSONANTS = {
    'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n',
    'च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n',
    'ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n',
    'त':'t','थ':'th','द':'d','ध':'dh','न':'n',
    'प':'p','फ':'ph','ब':'b','भ':'bh','म':'m',
    'य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h',
    'क़':'k','ख़':'kh','ग़':'g','ज़':'z','ड़':'d','ढ़':'dh','फ़':'f','य़':'y'
  };
  const DEV_VOWELS = {
    'अ':'a','आ':'aa','इ':'i','ई':'ee','उ':'u','ऊ':'oo','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o'
  };
  const DEV_MATRAS = {
    'ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o','ं':'n','ँ':'n','ः':'h'
  };

  function devToRomanPhonetic(str) {
    const s = String(str || '');
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (DEV_VOWELS[ch]) {
        out += DEV_VOWELS[ch];
      } else if (DEV_CONSONANTS[ch]) {
        out += DEV_CONSONANTS[ch];
        const nxt = s[i + 1];
        if (nxt === '्' || nxt === '़') {
          if (nxt === '्') i++;
        } else if (nxt && DEV_MATRAS[nxt]) {
          // matra handled in next iter
        } else if (nxt && (DEV_CONSONANTS[nxt] || DEV_VOWELS[nxt])) {
          out += 'a';
        }
      } else if (DEV_MATRAS[ch]) {
        out += DEV_MATRAS[ch];
      } else if (ch === '्' || ch === '़') {
        // skip
      } else if (/[a-zA-Z0-9]/.test(ch)) {
        out += ch.toLowerCase();
      } else {
        out += ' ';
      }
    }
    return out;
  }

  function normalizePhonetic(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/([a-z])\1+/g, '$1')
      .replace(/ph/g, 'f')
      .replace(/ee|ea|ei/g, 'i')
      .replace(/oo|ou/g, 'u')
      .replace(/ae|ai/g, 'e')
      .replace(/au/g, 'o')
      .replace(/w/g, 'v')
      .replace(/q/g, 'k')
      .replace(/z/g, 'j');
  }

  function damerauDist(a, b, maxD) {
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > maxD) return maxD + 1;
    if (a === b) return 0;
    const prev2 = new Array(lb + 1);
    const prev = new Array(lb + 1);
    const curr = new Array(lb + 1);
    for (let j = 0; j <= lb; j++) prev[j] = j;
    for (let i = 1; i <= la; i++) {
      curr[0] = i;
      let rowMin = curr[0];
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= lb; j++) {
        const cb = b.charCodeAt(j - 1);
        const cost = ca === cb ? 0 : 1;
        let v = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === cb) {
          v = Math.min(v, prev2[j - 2] + 1);
        }
        curr[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > maxD) return maxD + 1;
      for (let j = 0; j <= lb; j++) {
        prev2[j] = prev[j];
        prev[j] = curr[j];
      }
    }
    return prev[lb];
  }

  let _smartDictCache = null;
  let _smartDictCount = 0;

  function getSmartDictIndex() {
    const gd = global.GrammarData || {};
    if (typeof gd.ensureFullVocabVault === 'function') gd.ensureFullVocabVault();
    const V = gd.vocabVault || {};
    const totalNow = (V.words ? V.words.length : 0) + (V.verbs ? V.verbs.length : 0);
    if (_smartDictCache && _smartDictCount === totalNow) return _smartDictCache;

    const map = new Map();
    function addRec(word, hi, pron, roman, forms, cat) {
      const cleanW = String(word || '').replace(/\s*\(.*?\)/g, '').trim();
      if (!cleanW) return;
      const key = cleanW.toLowerCase();
      if (map.has(key)) {
        const ex = map.get(key);
        if (!ex.hi && hi) ex.hi = String(hi);
        if (!ex.roman && roman) ex.roman = String(roman);
        if (!ex.forms && forms) ex.forms = forms;
        return;
      }
      const hiStr = String(hi || '');
      const romStr = String(roman || '');
      const enLow = key;
      const enPhon = normalizePhonetic(key);
      const romParts = [];
      romStr.toLowerCase().split(/[\/,;|()\s]+/).forEach((tok) => {
        if (tok.length >= 2) {
          const p = normalizePhonetic(tok);
          if (p.length >= 2 && !romParts.includes(p)) romParts.push(p);
        }
      });
      if (/[\u0900-\u097F]/.test(hiStr)) {
        devToRomanPhonetic(hiStr).split(/\s+/).forEach((tok) => {
          const p = normalizePhonetic(tok);
          if (p.length >= 2 && !romParts.includes(p)) romParts.push(p);
        });
      }
      map.set(key, {
        word: cleanW,
        hi: hiStr,
        hiLow: hiStr.toLowerCase(),
        pron: String(pron || ''),
        roman: romStr,
        romLow: romStr.toLowerCase(),
        forms: forms || '',
        cat: String(cat || ''),
        enLow,
        enPhon,
        romParts
      });
    }

    (V.verbs || []).forEach((v) => {
      addRec(v.v1, v.meaningHi, v.pronHi, v.roman, [v.v1, v.v2, v.v3, v.v4, v.v5].filter(Boolean).join(' · '), 'Verb Forms');
    });
    (V.words || []).forEach((w) => {
      addRec(w.word, w.meaningHi, w.pronHi, w.roman, '', w.category || 'Vocab');
    });
    (V.synonyms || []).forEach((s) => {
      addRec(s.word, s.meaningHi, '', '', (s.synonyms || []).slice(0, 3).join(', '), 'Synonyms');
    });
    (V.antonyms || []).forEach((a) => {
      addRec(a.word, a.meaningHi, '', '', 'Opp: ' + (a.antWord || ''), 'Antonyms');
    });
    Object.keys(GRAMMAR_GLOSSARY_MAP).forEach((k) => {
      const g = GRAMMAR_GLOSSARY_MAP[k];
      addRec(k, g.hiTitle || g.defHi, '', '', '', 'Grammar Term');
    });

    _smartDictCache = Array.from(map.values());
    _smartDictCount = totalNow;
    return _smartDictCache;
  }

  function smartDictionaryLookup(rawQuery, limit) {
    const qRaw = String(rawQuery || '').trim();
    const maxHits = limit || 8;
    if (!qRaw) return { query: '', best: null, matches: [], matchKind: 'none', targetEnglishHint: '' };

    const qLow = qRaw.toLowerCase();
    const qAscii = qLow.replace(/[^a-z'-]/g, '');
    const isDevanagari = /[\u0900-\u097F]/.test(qRaw);
    const qPhon = isDevanagari ? normalizePhonetic(devToRomanPhonetic(qRaw)) : normalizePhonetic(qAscii);
    const hintEn = (!isDevanagari && (ROMAN_HINDI_QUICK[qAscii] || ROMAN_HINDI_QUICK[qPhon])) || '';

    const idx = getSmartDictIndex();
    const scored = [];
    const maxEdit = qAscii.length >= 7 ? 3 : (qAscii.length >= 4 ? 2 : 1);

    for (let i = 0; i < idx.length; i++) {
      const r = idx[i];
      let score = 0;
      let kind = '';

      if (hintEn && r.enLow === hintEn) {
        score = 112;
        kind = 'roman-hindi';
      } else if (!isDevanagari && r.enLow === qAscii) {
        score = 110;
        kind = 'exact';
      } else if (isDevanagari && r.hiLow && (r.hiLow === qLow || r.hiLow.split(/[/,\s]+/).includes(qLow))) {
        score = 108;
        kind = 'hindi-exact';
      } else if (!isDevanagari && qPhon && r.romParts.includes(qPhon)) {
        score = 102;
        kind = 'roman-hindi';
      } else if (!isDevanagari && r.enPhon && qPhon && r.enPhon === qPhon) {
        score = 96;
        kind = 'spelling-phonetic';
      } else if (isDevanagari && r.hiLow.includes(qLow)) {
        score = 88;
        kind = 'hindi-match';
      } else if (!isDevanagari && qAscii.length >= 2 && r.enLow.startsWith(qAscii)) {
        score = 86 - Math.min(8, r.enLow.length - qAscii.length);
        kind = 'prefix';
      } else if (!isDevanagari && qAscii.length >= 3 && Math.abs(r.enLow.length - qAscii.length) <= maxEdit) {
        const dRaw = damerauDist(r.enLow, qAscii, maxEdit);
        const sameStart = qAscii[0] === r.enLow[0] ? 5 : 0;
        const derivedPenalty = /er$|est$|ing$|ed$/.test(r.enLow) && !/er$|est$|ing$|ed$/.test(qAscii) ? 3 : 0;
        if (qPhon.length >= 4 && Math.abs(r.enPhon.length - qPhon.length) <= 1 && damerauDist(r.enPhon, qPhon, 1) <= 1) {
          score = 90 + sameStart - derivedPenalty;
          kind = 'spelling-fuzzy';
        } else if (dRaw <= maxEdit) {
          score = 89 - dRaw * 11 + sameStart - derivedPenalty;
          kind = 'spelling-fuzzy';
        } else if (qPhon.length >= 3 && Math.abs(r.enPhon.length - qPhon.length) <= 2) {
          const dPhon = damerauDist(r.enPhon, qPhon, 2);
          if (dPhon <= 2) {
            score = 78 - dPhon * 10 + sameStart - derivedPenalty;
            kind = 'spelling-fuzzy';
          }
        }
      } else if (!isDevanagari && qPhon.length >= 3 && r.romParts.some((rp) => rp.startsWith(qPhon) || (Math.abs(rp.length - qPhon.length) <= 1 && damerauDist(rp, qPhon, 1) <= 1))) {
        score = 76;
        kind = 'roman-hindi';
      } else if (isDevanagari && qPhon.length >= 3 && r.romParts.some((rp) => damerauDist(rp, qPhon, 1) <= 1)) {
        score = 76;
        kind = 'hindi-fuzzy';
      } else if (!isDevanagari && qAscii.length >= 4 && r.enLow.includes(qAscii)) {
        score = 64;
        kind = 'substring';
      }

      if (score > 0) {
        scored.push({ rec: r, score, kind });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.rec.enLow.length - b.rec.enLow.length);
    const top = scored.slice(0, maxHits);
    return {
      query: qRaw,
      best: top.length ? top[0].rec : null,
      matchKind: top.length ? top[0].kind : 'none',
      targetEnglishHint: hintEn,
      matches: top.map((item) => Object.assign({ score: item.score, kind: item.kind }, item.rec))
    };
  }

  function findWordAssociationWeb(rawWord) {
    const raw = String(rawWord || '').trim();
    if (!raw) return null;
    const clean = raw.toLowerCase().replace(/[^a-z'-]/g, '');
    const gd = global.GrammarData || {};
    if (typeof gd.ensureFullVocabVault === 'function') gd.ensureFullVocabVault();
    const V = gd.vocabVault || {};

    let targetClean = clean;
    let smartInfo = null;
    const hasExactEn = clean && (
      (V.words || []).some((w) => w.word && w.word.toLowerCase() === clean) ||
      (V.verbs || []).some((v) => [v.v1, v.v2, v.v3, v.v4, v.v5].some((f) => f && f.toLowerCase() === clean)) ||
      Boolean(GRAMMAR_GLOSSARY_MAP[clean])
    );

    if (!hasExactEn) {
      smartInfo = smartDictionaryLookup(raw, 8);
      if (smartInfo && smartInfo.best) {
        targetClean = smartInfo.best.enLow;
      }
    }
    if (!targetClean) return null;

    const wd = (V.words || []).find((w) => w.word && w.word.toLowerCase() === targetClean) || null;
    const vb = (V.verbs || []).find((v) => [v.v1, v.v2, v.v3, v.v4, v.v5].some((f) => f && f.toLowerCase() === targetClean)) || null;
    const sy = (V.synonyms || []).find((s) => s.word && s.word.toLowerCase() === targetClean) || null;
    const an = (V.antonyms || []).find((a) => (a.word && a.word.toLowerCase() === targetClean) || (a.antWord && a.antWord.toLowerCase() === targetClean)) || null;
    const si = (V.silentWords || []).find((x) => x.word && x.word.toLowerCase() === targetClean) || null;
    const idm = (V.idioms || []).find((x) => x.en && x.en.toLowerCase().includes(targetClean)) || null;
    const ncert = (gd.ncertVault && gd.ncertVault.entries || []).find((n) => n.word && n.word.toLowerCase() === targetClean) || null;
    const gl = GRAMMAR_GLOSSARY_MAP[targetClean] || null;
    return { clean: targetClean, origQuery: raw, smartInfo, wd, vb, sy, an, si, idm, ncert, gl };
  }

  function openWordWebModal(initialWord) {
    const body = el('div', { id: 'word-web-modal-body' });
    const row = el('div', { style: 'display:flex; gap:8px; margin-bottom:8px;' });
    const inp = el('input', {
      type: 'search',
      id: 'quick-lookup-input',
      class: 'input-field',
      value: initialWord || '',
      placeholder: 'Search English, Roman Hindi (haath/paani), हिंदी (हाथ), or typo (gramer)...'
    });
    const goBtn = el('button', { type: 'button', id: 'quick-lookup-go-btn', class: 'btn btn-sm btn-primary', text: '🔍 Search' });
    row.appendChild(inp);
    row.appendChild(goBtn);
    body.appendChild(row);

    const sampleRow = el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px; align-items:center; margin-bottom:12px;' }, [
      el('span', { style: 'font-size:0.72rem; font-weight:700; color:var(--text-muted);', text: 'Try:' })
    ]);
    ['haath', 'paani', 'abudant', 'gramer', 'writting', 'हाथ', 'write'].forEach((sample) => {
      sampleRow.appendChild(el('button', {
        type: 'button',
        class: 'btn btn-xs btn-outline',
        text: sample,
        onClick: () => {
          inp.value = sample;
          renderLookup(sample);
        }
      }));
    });
    body.appendChild(sampleRow);

    const out = el('div', { id: 'word-web-result' });
    body.appendChild(out);

    function renderLookup(qStr) {
      const q = String(qStr || '').trim();
      out.innerHTML = '';
      if (!q) {
        out.appendChild(bilingualPair({
          en: 'Enter any English word, wrong spelling (e.g. "abudant", "gramer"), Roman Hindi (e.g. "haath", "paani", "kitaab"), or Devanagari Hindi ("हाथ") to view its complete Word Association Web.',
          hi: 'कोई भी अंग्रेज़ी शब्द, गलत स्पेलिंग, रोमन हिंदी शब्द (जैसे haath, paani) या हिंदी शब्द लिखें — तुरंत सही शब्द व पूरा शब्द-संबंध जाल खुलेगा।'
        }, { noExpand: true }));
        return;
      }
      const web = findWordAssociationWeb(q);
      const smartRes = (web && web.smartInfo) || smartDictionaryLookup(q, 8);
      if (web && (web.wd || web.vb || web.sy || web.an || web.si || web.ncert || web.gl)) {
        if (web.smartInfo && web.smartInfo.matchKind && web.smartInfo.matchKind !== 'exact') {
          const kindLabel = web.smartInfo.matchKind.includes('roman')
            ? 'Roman Hindi → English Match'
            : (web.smartInfo.matchKind.includes('hindi') ? 'Hindi → English Match' : 'Smart Spelling Correction');
          const primaryTitle = (web.wd && web.wd.word) || (web.vb && web.vb.v1) || web.clean;
          out.appendChild(el('div', {
            id: 'word-web-smart-banner',
            style: 'margin-bottom:10px; padding:8px 12px; border-radius:12px; background:linear-gradient(135deg, rgba(14,165,233,0.14), rgba(16,185,129,0.14)); border:1px solid var(--primary-border); font-size:0.82rem; font-weight:700; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; align-items:center;'
          }, [
            el('span', { text: '✨ ' + kindLabel + ': "' + q + '" → ' + primaryTitle }),
            el('span', { class: 'badge badge-success', text: 'Auto-Matched' })
          ]));
        }

        const primaryMeaning = (web.wd && web.wd.meaningHi) || (web.vb && web.vb.meaningHi) || (web.an && web.an.meaningHi) || (web.ncert && web.ncert.meaningHi) || (web.gl && web.gl.hiTitle) || '';
        const pron = (web.wd && web.wd.pronHi) || (web.vb && web.vb.pronHi) || (web.si && web.si.pronHi) || '';
        const romHint = (web.wd && web.wd.roman) || (web.vb && web.vb.roman) || '';
        const ex = (web.wd && web.wd.exampleEn) || (web.vb && web.vb.exampleEn) || (web.gl && web.gl.ex) || '';

        const hub = el('div', { class: 'word-web-hub' }, [
          el('div', { style: 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
            el('div', {}, [
              el('strong', { style: 'font-size:1.3rem; color:var(--primary);', text: (web.wd && web.wd.word) || (web.vb && web.vb.v1) || web.clean }),
              pron ? el('span', { style: 'margin-left:8px; font-size:0.86rem; color:var(--text-secondary);', text: '(' + pron + (romHint ? ' · ' + romHint : '') + ')' }) : null
            ]),
            createBilingualAudioCell(web.clean + (ex ? '. ' + ex : ''), primaryMeaning)
          ]),
          primaryMeaning ? el('div', { lang: 'hi', style: 'font-size:1.05rem; font-weight:700; margin-top:4px;', text: primaryMeaning }) : null
        ]);
        out.appendChild(hub);

        const nodes = el('div', { class: 'grid-2', style: 'gap:8px; margin-top:10px;' });
        if (web.vb) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-success', text: 'Verb Forms (V1–V5)' }),
            el('div', { style: 'font-weight:700; margin-top:4px;', text: [web.vb.v1, web.vb.v2, web.vb.v3, web.vb.v4, web.vb.v5].filter(Boolean).join(' · ') })
          ]));
        }
        if (web.sy) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-primary', text: 'Synonyms / समानार्थी' }),
            el('div', { style: 'font-weight:700; margin-top:4px;', text: (web.sy.synonyms || []).join(', ') })
          ]));
        }
        if (web.an) {
          const opp = web.an.word.toLowerCase() === web.clean ? (web.an.antWord + ' (' + (web.an.antMeaningHi || '') + ')') : (web.an.word + ' (' + (web.an.meaningHi || '') + ')');
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-warn', text: 'Antonym / विलोम' }),
            el('div', { style: 'font-weight:700; margin-top:4px;', text: opp })
          ]));
        }
        if (web.si) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-tip', text: 'Silent Letter Rule' }),
            el('div', { style: 'font-weight:700; margin-top:4px;', text: 'Silent "' + web.si.silent + '" · ' + (web.si.ruleHi || web.si.ruleEn || '') })
          ]));
        }
        if (web.gl) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-primary', text: 'Grammar Term' }),
            el('div', { style: 'font-size:0.84rem; margin-top:4px;', text: web.gl.defEn + ' — ' + web.gl.defHi })
          ]));
        }
        if (web.ncert) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-primary', text: 'NCERT · ' + (web.ncert.subject || 'Book') }),
            el('div', { style: 'font-size:0.84rem; font-weight:600; margin-top:4px;', text: (web.ncert.meaningHi || '') + (web.ncert.exampleEn ? ' — ' + web.ncert.exampleEn : '') })
          ]));
        }
        if (ex) {
          nodes.appendChild(el('div', { class: 'subtopic-card', style: 'margin:0;' }, [
            el('span', { class: 'badge badge-secondary', text: 'Usage Example' }),
            el('div', { style: 'font-size:0.84rem; font-weight:600; margin-top:4px;', text: ex })
          ]));
        }
        out.appendChild(nodes);

        const alts = (smartRes && smartRes.matches ? smartRes.matches : []).filter((m) => m.enLow !== web.clean).slice(0, 6);
        if (alts.length) {
          const altBox = el('div', { style: 'margin-top:10px; padding-top:8px; border-top:1px dashed var(--border-subtle); display:flex; flex-wrap:wrap; gap:6px; align-items:center;' }, [
            el('span', { style: 'font-size:0.75rem; font-weight:800; color:var(--text-muted);', text: 'Close Matches / अन्य विकल्प:' })
          ]);
          alts.forEach((m) => {
            altBox.appendChild(el('button', {
              type: 'button',
              class: 'btn btn-xs btn-outline',
              text: m.word + (m.hi ? ' (' + m.hi.split('/')[0].trim() + ')' : ''),
              onClick: () => {
                inp.value = m.word;
                renderLookup(m.word);
              }
            }));
          });
          out.appendChild(altBox);
        }
      } else if (smartRes && smartRes.matches && smartRes.matches.length) {
        smartRes.matches.forEach((h) => {
          const card = el('div', { class: 'subtopic-card', style: 'margin:0 0 8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;' }, [
            el('div', {}, [
              el('strong', { text: h.word + (h.forms ? ' (' + h.forms + ')' : '') }),
              el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary);', text: h.hi + (h.roman ? ' · ' + h.roman : '') })
            ]),
            el('div', { style: 'display:flex; gap:6px; align-items:center;' }, [
              createBilingualAudioCell(h.word, h.hi),
              el('button', { type: 'button', class: 'btn btn-xs btn-outline', text: 'Web →', onClick: () => { inp.value = h.word; renderLookup(h.word); } })
            ])
          ]);
          out.appendChild(card);
        });
      } else {
        out.appendChild(semanticPanel('hint', 'No close match found for "' + q + '"', 'कोई मिलता-जुलता शब्द नहीं मिला। कृपया दूसरे अक्षर आज़माएँ।', 'info'));
      }
    }

    goBtn.addEventListener('click', () => renderLookup(inp.value));
    inp.addEventListener('input', debounce(() => renderLookup(inp.value), 160));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') renderLookup(inp.value); });
    renderLookup(initialWord || 'abundant');

    showModal({ en: 'Quick Dictionary & Word Association Web', hi: 'स्मार्ट द्विभाषी शब्दकोश व शब्द-संबंध जाल' }, body, [
      { label: 'Close / बंद करें', className: 'btn-primary' }
    ]);
  }

  let nativeWaitMap = {};
  let nativeUtterCounter = 0;

  global.__onNativeTtsEvent = function (ev, uid) {
    const fn = nativeWaitMap[uid];
    if (fn) {
      delete nativeWaitMap[uid];
      try { fn(ev); } catch (e) {}
    }
  };

  function isNativeAndroidTts() {
    return Boolean(global.AndroidBridge && (typeof global.AndroidBridge.speakWithId === 'function' || typeof global.AndroidBridge.speak === 'function'));
  }

  function isSpeechSupported() {
    return isNativeAndroidTts() || Boolean('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined');
  }

  function dispatchNativeSpeak(cleanTxt, langTag, rate, myToken, onFinish) {
    const uid = 'gs_' + (++nativeUtterCounter) + '_' + Date.now();
    let settled = false;
    const safetyTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      delete nativeWaitMap[uid];
      if (myToken === seqToken && onFinish) onFinish('timeout');
    }, Math.max(4500, Math.min(20000, cleanTxt.length * 145 + 2500)));

    nativeWaitMap[uid] = function (ev) {
      if (settled) return;
      settled = true;
      clearTimeout(safetyTimer);
      if (myToken === seqToken && onFinish) onFinish(ev || 'done');
    };

    try {
      if (typeof global.AndroidBridge.speakWithId === 'function') {
        global.AndroidBridge.speakWithId(cleanTxt, langTag, rate, uid);
      } else {
        global.AndroidBridge.speak(cleanTxt, langTag, rate);
      }
    } catch (e) {
      clearTimeout(safetyTimer);
      delete nativeWaitMap[uid];
      if (myToken === seqToken && onFinish) onFinish('error');
    }
  }

  function clearNativeQueue() {
    Object.keys(nativeWaitMap).forEach((k) => delete nativeWaitMap[k]);
  }

  function stopAllSpeech() {
    seqToken += 1;
    notifyVoiceDuck(false);
    clearNativeQueue();
    if (shadowTimerId) {
      clearTimeout(shadowTimerId);
      shadowTimerId = null;
    }
    if (activeAudioResetFn) {
      const fn = activeAudioResetFn;
      activeAudioResetFn = null;
      try { fn(); } catch (e) {}
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (global.AndroidBridge && typeof global.AndroidBridge.stopSpeak === 'function') {
      try { global.AndroidBridge.stopSpeak(); } catch (e) {}
    }
    hideMiniAudioDock();
  }

  let miniDockBound = false;
  function syncMiniDockSettingsUI() {
    const spBtn = document.getElementById('mini-audio-speed');
    const rpBtn = document.getElementById('mini-audio-repeat');
    const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
    const spd = Number(s.speechSpeed) || 0.92;
    const rpt = Number(s.speechRepeat) || 1;
    if (spBtn) spBtn.textContent = (spd <= 0.78 ? '0.75×' : (spd >= 1.15 ? '1.25×' : '1×'));
    if (rpBtn) rpBtn.textContent = '↻' + rpt;
  }

  function ensureMiniDockBound() {
    if (miniDockBound) return;
    const stopBtn = document.getElementById('mini-audio-stop');
    const pauseBtn = document.getElementById('mini-audio-pause');
    const speedBtn = document.getElementById('mini-audio-speed');
    const repeatBtn = document.getElementById('mini-audio-repeat');
    if (stopBtn) {
      stopBtn.addEventListener('click', () => stopAllSpeech());
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        if (!('speechSynthesis' in window)) return;
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          pauseBtn.textContent = '▶';
        } else {
          window.speechSynthesis.pause();
          pauseBtn.textContent = '▶';
        }
      });
    }
    if (speedBtn) {
      speedBtn.addEventListener('click', () => {
        const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
        const cur = Number(s.speechSpeed) || 0.92;
        const next = cur <= 0.8 ? 0.92 : (cur < 1.15 ? 1.25 : 0.75);
        if (global.GrammarSettings && global.GrammarSettings.updateSetting) {
          global.GrammarSettings.updateSetting('speechSpeed', next);
        }
        syncMiniDockSettingsUI();
        toast('Audio Speed: ' + next + '×', 'info');
      });
    }
    if (repeatBtn) {
      repeatBtn.addEventListener('click', () => {
        const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
        const cur = Number(s.speechRepeat) || 1;
        const next = cur >= 3 ? 1 : 3;
        if (global.GrammarSettings && global.GrammarSettings.updateSetting) {
          global.GrammarSettings.updateSetting('speechRepeat', next);
        }
        syncMiniDockSettingsUI();
        toast('Audio Repeat: ' + next + '×', 'info');
      });
    }
    miniDockBound = true;
  }

  function showMiniAudioDock(label) {
    ensureMiniDockBound();
    syncMiniDockSettingsUI();
    const dock = document.getElementById('mini-audio-dock');
    const lbl = document.getElementById('mini-audio-label');
    const pauseBtn = document.getElementById('mini-audio-pause');
    if (!dock) return;
    if (lbl) lbl.textContent = stripTokenMarkup(label || 'Playing Audio...').slice(0, 42);
    if (pauseBtn) {
      pauseBtn.textContent = '⏸';
      pauseBtn.hidden = isNativeAndroidTts();
    }
    dock.hidden = false;
  }

  function hideMiniAudioDock() {
    const dock = document.getElementById('mini-audio-dock');
    if (dock) dock.hidden = true;
  }

  function getAvailableVoices() {
    if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') {
      return { enVoices: [], hiVoices: [] };
    }
    const all = window.speechSynthesis.getVoices() || [];
    return {
      enVoices: all.filter((v) => String(v.lang || '').toLowerCase().startsWith('en')),
      hiVoices: all.filter((v) => String(v.lang || '').toLowerCase().startsWith('hi'))
    };
  }

  function findPreferredVoice(langCode) {
    try {
      if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') return null;
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      const prefName = String(langCode || '').toLowerCase().startsWith('hi') ? s.hiVoice : s.enVoice;
      const voices = window.speechSynthesis.getVoices() || [];
      if (prefName) {
        const hit = voices.find((v) => v.name === prefName);
        if (hit) return hit;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function speakText(text, lang, opts) {
    const options = opts || {};
    const hasNativeTTS = isNativeAndroidTts();
    const hasWebTTS = Boolean('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined');
    if (!hasWebTTS && !hasNativeTTS) {
      toast('Speech output is not available on this device. Read the text/phonetic cue instead.', 'warn');
      return null;
    }
    try {
      stopAllSpeech();
      const myToken = ++seqToken;
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      const totalRepeats = Math.max(1, Math.min(3, Number(options.repeat || s.speechRepeat || 1)));
      const gapMs = Math.max(0, Number(options.shadowingGap !== undefined ? options.shadowingGap : (s.shadowingGap || 0)));
      const cleanTxt = stripTokenMarkup(text);
      const targetLang = lang || 'en-GB';
      const chosenVoice = findPreferredVoice(targetLang);

      if (hasNativeTTS) {
        const rate = options.rate || Number(s.speechSpeed) || 0.92;
        if (options.resetFn) activeAudioResetFn = options.resetFn;
        if (options.onStart) options.onStart();
        showMiniAudioDock(totalRepeats > 1 ? ('[' + totalRepeats + 'x] ' + cleanTxt) : cleanTxt);
        notifyVoiceDuck(true);

        function speakNativeRound(rIdx) {
          if (myToken !== seqToken) return;
          dispatchNativeSpeak(cleanTxt, targetLang, rate, myToken, () => {
            if (myToken !== seqToken) return;
            if (rIdx < totalRepeats) {
              shadowTimerId = setTimeout(() => speakNativeRound(rIdx + 1), Math.max(400, gapMs));
            } else {
              notifyVoiceDuck(false);
              hideMiniAudioDock();
              if (options.onEnd) options.onEnd();
            }
          });
        }
        speakNativeRound(1);
        return { native: true };
      }

      if (options.resetFn) activeAudioResetFn = options.resetFn;
      showMiniAudioDock(totalRepeats > 1 ? ('[' + totalRepeats + 'x] ' + text) : text);
      notifyVoiceDuck(true);

      let firstUtter = null;
      function speakRound(roundIdx) {
        if (myToken !== seqToken) return;
        const utter = new SpeechSynthesisUtterance(cleanTxt);
        utter.lang = targetLang;
        if (chosenVoice) utter.voice = chosenVoice;
        utter.rate = options.rate || Number(s.speechSpeed) || 0.92;
        if (roundIdx === 1 && options.onStart) utter.onstart = options.onStart;
        utter.onend = () => {
          if (myToken !== seqToken) return;
          if (roundIdx < totalRepeats) {
            shadowTimerId = setTimeout(() => speakRound(roundIdx + 1), Math.max(400, gapMs));
          } else {
            notifyVoiceDuck(false);
            hideMiniAudioDock();
            if (options.onEnd) options.onEnd();
          }
        };
        utter.onerror = () => {
          if (myToken === seqToken) {
            notifyVoiceDuck(false);
            hideMiniAudioDock();
            if (options.onError) options.onError();
          }
        };
        if (!firstUtter) firstUtter = utter;
        window.speechSynthesis.speak(utter);
      }

      speakRound(1);
      return firstUtter;
    } catch (err) {
      toast('Speech playback could not start.', 'warn');
      return null;
    }
  }

  function speakEnglish(text, opts) {
    return speakText(text, 'en-GB', opts);
  }

  function speakBilingual(enText, hiText, mode, opts) {
    const options = opts || {};
    const hasNativeTTS = isNativeAndroidTts();
    const hasWebTTS = Boolean('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined');
    if (!hasWebTTS && !hasNativeTTS) {
      toast('Speech output is not available on this device.', 'warn');
      return;
    }
    const cleanEn = stripTokenMarkup(enText || '');
    const cleanHi = stripTokenMarkup(hiText || '');
    const targetMode = mode || 'both';
    const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
    const rate = options.rate || Number(s.speechSpeed) || 0.9;

    if (targetMode === 'en') {
      speakText(cleanEn, 'en-GB', options);
      return;
    }
    if (targetMode === 'hi') {
      speakText(cleanHi, 'hi-IN', options);
      return;
    }
    if (hasNativeTTS) {
      stopAllSpeech();
      const myToken = ++seqToken;
      if (options.resetFn) activeAudioResetFn = options.resetFn;
      if (options.onStart) options.onStart();
      showMiniAudioDock(cleanEn || cleanHi);
      notifyVoiceDuck(true);

      dispatchNativeSpeak(cleanEn || cleanHi, cleanEn ? 'en-IN' : 'hi-IN', rate, myToken, () => {
        if (myToken !== seqToken) return;
        if (!cleanEn || !cleanHi) {
          notifyVoiceDuck(false);
          hideMiniAudioDock();
          if (options.onEnd) options.onEnd();
          return;
        }
        dispatchNativeSpeak(cleanHi, 'hi-IN', rate, myToken, () => {
          if (myToken !== seqToken) return;
          notifyVoiceDuck(false);
          hideMiniAudioDock();
          if (options.onEnd) options.onEnd();
        });
      });
      return;
    }

    stopAllSpeech();
    const myToken = ++seqToken;
    if (options.resetFn) activeAudioResetFn = options.resetFn;
    if (options.onStart) options.onStart();
    showMiniAudioDock(cleanEn || cleanHi);
    notifyVoiceDuck(true);

    try {
      const uEn = new SpeechSynthesisUtterance(cleanEn);
      uEn.lang = 'en-GB';
      uEn.rate = rate;
      uEn.onend = () => {
        if (myToken !== seqToken) return;
        if (!cleanHi) {
          notifyVoiceDuck(false);
          hideMiniAudioDock();
          if (options.onEnd) options.onEnd();
          return;
        }
        const uHi = new SpeechSynthesisUtterance(cleanHi);
        uHi.lang = 'hi-IN';
        uHi.rate = rate;
        uHi.onend = () => {
          if (myToken === seqToken) {
            notifyVoiceDuck(false);
            hideMiniAudioDock();
            if (options.onEnd) options.onEnd();
          }
        };
        uHi.onerror = () => {
          if (myToken === seqToken) {
            notifyVoiceDuck(false);
            hideMiniAudioDock();
            if (options.onEnd) options.onEnd();
          }
        };
        window.speechSynthesis.speak(uHi);
      };
      uEn.onerror = () => {
        if (myToken === seqToken) {
          notifyVoiceDuck(false);
          hideMiniAudioDock();
          if (options.onError) options.onError();
        }
      };
      window.speechSynthesis.speak(uEn);
    } catch (e) {
      if (options.onError) options.onError();
    }
  }

  /**
   * Compact EN + HI + Both + Stop audio control group for vocabulary/verbs rows
   */
  function createBilingualAudioCell(enText, hiText) {
    const supported = isSpeechSupported();
    const wrap = el('div', { class: 'audio-mini-group no-print', role: 'group', 'aria-label': 'English and Hindi listening controls' });

    const setPlaying = (btn, active) => {
      wrap.querySelectorAll('.audio-mini-btn').forEach((b) => b.classList.remove('is-playing'));
      stopBtn.disabled = !active;
      if (active && btn) btn.classList.add('is-playing');
    };

    const makeBtn = (label, title, mode) => {
      const b = el('button', {
        type: 'button',
        class: 'audio-mini-btn' + (mode === 'both' ? ' is-primary' : ''),
        disabled: !supported,
        title: title,
        text: label
      });
      b.addEventListener('click', () => {
        setPlaying(b, true);
        speakBilingual(enText, hiText, mode, {
          resetFn: () => setPlaying(null, false),
          onEnd: () => setPlaying(null, false),
          onError: () => setPlaying(null, false)
        });
      });
      return b;
    };

    const stopBtn = el('button', {
      type: 'button',
      class: 'audio-mini-btn is-stop',
      disabled: true,
      title: 'Stop audio / ऑडियो रोकें',
      'aria-label': 'Stop audio'
    }, [iconSvg('stop', 12), el('span', { text: 'Stop' })]);

    stopBtn.addEventListener('click', () => {
      stopAllSpeech();
      setPlaying(null, false);
    });

    wrap.appendChild(makeBtn('EN', 'Listen in English', 'en'));
    wrap.appendChild(makeBtn('HI', 'हिंदी में सुनें (Listen in Hindi)', 'hi'));
    wrap.appendChild(makeBtn('EN+HI', 'Listen English & Hindi Both / दोनों सुनें', 'both'));
    wrap.appendChild(stopBtn);
    return wrap;
  }

  function createAudioBar(text, customLabel) {
    const supported = isSpeechSupported();
    const wrap = el('div', { class: 'audio-bar no-print', role: 'group', 'aria-label': 'Listening audio controls' });
    let rate = 0.92;
    let repeatCount = 1;
    let state = 'stopped'; // 'stopped' | 'playing' | 'paused'

    const statusBadge = el('span', { class: 'badge', text: supported ? (customLabel || 'Audio Ready') : 'Audio Not Available' });
    const playBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-primary',
      disabled: !supported,
      'aria-label': 'Play English audio',
      title: supported ? 'Play audio' : 'Speech unavailable'
    }, [iconSvg('play', 13), el('span', { text: 'Play' })]);

    const pauseBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      disabled: true,
      'aria-label': 'Pause or resume audio',
      title: 'Pause / Resume'
    }, [iconSvg('pause', 13), el('span', { text: 'Pause' })]);

    const stopBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      disabled: true,
      'aria-label': 'Stop audio',
      title: 'Stop'
    }, [iconSvg('stop', 13), el('span', { text: 'Stop' })]);

    const speedBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      disabled: !supported,
      'aria-label': 'Toggle playback speed',
      title: 'Switch between Normal and Slow speed',
      text: '1.0x'
    });

    const repeatBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      disabled: !supported,
      'aria-label': 'Toggle repeat and shadowing gap',
      title: 'Repeat 1x / 2x / 3x with Shadowing Gap / दोहराव व बोलने का विराम',
      text: '🔁 1x'
    });

    function syncUI(nextState) {
      state = nextState;
      if (state === 'playing') {
        playBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.querySelector('span:last-child').textContent = 'Pause';
        stopBtn.disabled = false;
        statusBadge.textContent = repeatCount > 1 ? ('Playing ' + repeatCount + 'x...') : 'Playing...';
        statusBadge.className = 'badge badge-success';
      } else if (state === 'paused') {
        playBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.querySelector('span:last-child').textContent = 'Resume';
        stopBtn.disabled = false;
        statusBadge.textContent = 'Paused';
        statusBadge.className = 'badge badge-warn';
      } else {
        playBtn.disabled = !supported;
        pauseBtn.disabled = true;
        pauseBtn.querySelector('span:last-child').textContent = 'Pause';
        stopBtn.disabled = true;
        statusBadge.textContent = supported ? (customLabel || 'Ready') : 'Audio Not Available';
        statusBadge.className = 'badge';
      }
    }

    playBtn.addEventListener('click', () => {
      syncUI('playing');
      const s = (global.GrammarStorage && global.GrammarStorage.getState().settings) || {};
      speakEnglish(text, {
        rate,
        repeat: repeatCount > 1 ? repeatCount : (s.speechRepeat || 1),
        shadowingGap: repeatCount > 1 ? Math.max(1800, s.shadowingGap || 2000) : (s.shadowingGap || 0),
        onEnd: () => syncUI('stopped'),
        onError: () => syncUI('stopped'),
        resetFn: () => syncUI('stopped')
      });
    });

    pauseBtn.addEventListener('click', () => {
      if (!supported) return;
      if (state === 'playing') {
        window.speechSynthesis.pause();
        syncUI('paused');
      } else if (state === 'paused') {
        window.speechSynthesis.resume();
        syncUI('playing');
      }
    });

    stopBtn.addEventListener('click', () => {
      if (!supported) return;
      stopAllSpeech();
      syncUI('stopped');
    });

    speedBtn.addEventListener('click', () => {
      rate = rate < 0.85 ? 0.92 : 0.72;
      speedBtn.textContent = rate < 0.85 ? '0.75x Slow' : '1.0x';
      if (state === 'playing') {
        playBtn.click();
      }
    });

    repeatBtn.addEventListener('click', () => {
      repeatCount = repeatCount === 1 ? 2 : (repeatCount === 2 ? 3 : 1);
      repeatBtn.textContent = repeatCount === 1 ? '🔁 1x' : ('🔁 ' + repeatCount + 'x+Gap');
      if (state === 'playing') {
        playBtn.click();
      }
    });

    wrap.appendChild(playBtn);
    wrap.appendChild(pauseBtn);
    wrap.appendChild(stopBtn);
    wrap.appendChild(speedBtn);
    wrap.appendChild(repeatBtn);
    wrap.appendChild(statusBadge);
    return wrap;
  }

  function createSpeakButton(text) {
    return createAudioBar(text);
  }

  function createCompactSpeakBtn(enText, hiText) {
    const supported = isSpeechSupported();
    const wrap = el('div', { class: 'no-print', style: 'display:inline-flex; align-items:center; gap:4px; flex-shrink:0;' });
    const playBtn = el('button', {
      type: 'button',
      class: 'btn btn-xs btn-primary',
      style: 'min-height:26px; padding:2px 9px; font-size:0.72rem; border-radius:999px;',
      disabled: !supported,
      text: '🔊 Listen'
    });
    let playing = false;
    function sync(on) {
      playing = on;
      playBtn.textContent = on ? '■ Stop' : '🔊 Listen';
      playBtn.classList.toggle('btn-danger', on);
      playBtn.classList.toggle('btn-primary', !on);
    }
    playBtn.addEventListener('click', () => {
      if (playing) {
        stopAllSpeech();
        sync(false);
        return;
      }
      sync(true);
      if (hiText) {
        speakBilingual(enText, hiText, 'both', {
          resetFn: () => sync(false),
          onEnd: () => sync(false),
          onError: () => sync(false)
        });
      } else {
        speakEnglish(enText, {
          resetFn: () => sync(false),
          onEnd: () => sync(false),
          onError: () => sync(false)
        });
      }
    });
    wrap.appendChild(playBtn);
    return wrap;
  }

  /**
   * Read-Along Sequential Audio Player with live element highlighting (.is-speaking-active)
   */
  function createReadAlongBar(items, customLabel) {
    const supported = isSpeechSupported();
    const wrap = el('div', { class: 'audio-bar no-print', role: 'group', 'aria-label': 'Read lesson aloud controls' });
    let rate = 0.92;
    let state = 'stopped';
    let currentIdx = 0;

    const statusBadge = el('span', { class: 'badge badge-primary', text: supported ? (customLabel || 'Read Full Lesson') : 'Audio Not Available' });
    const playBtn = el('button', {
      type: 'button', class: 'btn btn-sm btn-primary', disabled: !supported || !items.length
    }, [iconSvg('play', 13), el('span', { text: 'Read Aloud / सुनें' })]);
    const pauseBtn = el('button', {
      type: 'button', class: 'btn btn-sm btn-outline', disabled: true
    }, [iconSvg('pause', 13), el('span', { text: 'Pause' })]);
    const stopBtn = el('button', {
      type: 'button', class: 'btn btn-sm btn-outline', disabled: true
    }, [iconSvg('stop', 13), el('span', { text: 'Stop' })]);
    const speedBtn = el('button', {
      type: 'button', class: 'btn btn-sm btn-outline', disabled: !supported, text: '1.0x'
    });

    function clearHighlights() {
      items.forEach((it) => {
        if (it && it.element) it.element.classList.remove('is-speaking-active');
      });
    }

    function sync(nextState) {
      state = nextState;
      if (state === 'playing') {
        playBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.querySelector('span:last-child').textContent = 'Pause';
        stopBtn.disabled = false;
        statusBadge.textContent = 'Reading ' + (currentIdx + 1) + '/' + items.length;
        statusBadge.className = 'badge badge-success';
      } else if (state === 'paused') {
        playBtn.disabled = true;
        pauseBtn.disabled = false;
        pauseBtn.querySelector('span:last-child').textContent = 'Resume';
        stopBtn.disabled = false;
        statusBadge.textContent = 'Paused';
        statusBadge.className = 'badge badge-warn';
      } else {
        clearHighlights();
        playBtn.disabled = !supported || !items.length;
        pauseBtn.disabled = true;
        pauseBtn.querySelector('span:last-child').textContent = 'Pause';
        stopBtn.disabled = true;
        statusBadge.textContent = supported ? (customLabel || 'Read Full Lesson') : 'Audio Not Available';
        statusBadge.className = 'badge badge-primary';
      }
    }

    function playAt(index) {
      if (state === 'stopped') return;
      if (index >= items.length) {
        sync('stopped');
        return;
      }
      currentIdx = index;
      clearHighlights();
      const current = items[index];
      if (current && current.element) current.element.classList.add('is-speaking-active');
      sync('playing');
      try {
        speakText(stripTokenMarkup(current.text), 'en-GB', {
          rate: rate,
          resetFn: () => sync('stopped'),
          onEnd: () => {
            if (state === 'playing') playAt(index + 1);
          },
          onError: () => sync('stopped')
        });
      } catch (e) {
        sync('stopped');
      }
    }

    playBtn.addEventListener('click', () => {
      if (!supported || !items.length) return;
      if (activeAudioResetFn) { activeAudioResetFn(); activeAudioResetFn = null; }
      activeAudioResetFn = () => sync('stopped');
      state = 'playing';
      playAt(0);
    });

    pauseBtn.addEventListener('click', () => {
      if (!supported) return;
      if (state === 'playing') {
        window.speechSynthesis.pause();
        sync('paused');
      } else if (state === 'paused') {
        window.speechSynthesis.resume();
        sync('playing');
      }
    });

    stopBtn.addEventListener('click', () => {
      if (!supported) return;
      state = 'stopped';
      window.speechSynthesis.cancel();
      sync('stopped');
    });

    speedBtn.addEventListener('click', () => {
      rate = rate < 0.85 ? 0.92 : 0.72;
      speedBtn.textContent = rate < 0.85 ? '0.75x Slow' : '1.0x';
      if (state === 'playing') playAt(currentIdx);
    });

    wrap.appendChild(playBtn);
    wrap.appendChild(pauseBtn);
    wrap.appendChild(stopBtn);
    wrap.appendChild(speedBtn);
    wrap.appendChild(statusBadge);
    return wrap;
  }

  /**
   * Optional Permission-Based Speaking Practice (falls back cleanly if microphone/API unavailable)
   */
  function createPronunciationPractice(targetText) {
    const cleanTarget = stripTokenMarkup(targetText);
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const supported = typeof Rec === 'function';

    const box = el('div', { class: 'panel panel-tip no-print', style: 'margin-top:10px;' });
    box.appendChild(el('div', { class: 'panel-label', text: 'Pronunciation Practice (Optional) / उच्चारण अभ्यास (वैकल्पिक)' }));
    box.appendChild(bilingualPair({
      en: 'Target sentence: "' + cleanTarget + '"',
      hi: 'लक्ष्य वाक्य सुनें और स्वयं बोलकर अभ्यास करें (माइक वैकल्पिक है)।'
    }, { noExpand: true }));

    const row = el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; align-items:center;' });
    row.appendChild(createAudioBar(cleanTarget, 'Model Audio'));

    const resultBox = el('div', { style: 'margin-top:8px; font-size:0.9rem;' });

    const micBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-secondary',
      disabled: !supported,
      text: supported ? 'Speak & Check (Optional Mic)' : 'Mic Recognition Not Available',
      onClick: () => {
        if (!supported) return;
        try {
          const rec = new Rec();
          rec.lang = 'en-IN';
          rec.interimResults = false;
          rec.maxAlternatives = 1;
          micBtn.disabled = true;
          micBtn.textContent = 'Listening... Speak now';
          rec.onresult = (ev) => {
            const said = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
            const match = normalizeAnswer(said) === normalizeAnswer(cleanTarget);
            resultBox.innerHTML = '';
            resultBox.appendChild(el('span', {
              class: 'badge ' + (match ? 'badge-success' : 'badge-warn'),
              text: 'Heard: "' + said + '" — ' + (match ? 'Great match!' : 'Compare with model audio and try again.')
            }));
          };
          rec.onerror = () => {
            resultBox.textContent = 'Microphone permission denied or unavailable; use Model Audio + Self-Check below.';
          };
          rec.onend = () => {
            micBtn.disabled = false;
            micBtn.textContent = 'Speak & Check (Optional Mic)';
          };
          rec.start();
        } catch (err) {
          micBtn.disabled = false;
          micBtn.textContent = 'Speak & Check (Optional Mic)';
          resultBox.textContent = 'Speech recognition could not start in this browser.';
        }
      }
    });

    const selfCheckBtn = el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: 'Self-Check: Practised Clearly ✓',
      onClick: () => {
        resultBox.innerHTML = '';
        resultBox.appendChild(el('span', { class: 'badge badge-success', text: 'Self-checked! Keep practising aloud daily.' }));
      }
    });

    row.appendChild(micBtn);
    row.appendChild(selfCheckBtn);
    box.appendChild(row);
    box.appendChild(resultBox);
    return box;
  }

  // Lightweight Debounce Helper for snappy zero-jank search filtering
  function debounce(fn, delay) {
    let timer = 0;
    return function debounced() {
      const ctx = this;
      const args = arguments;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        fn.apply(ctx, args);
      }, delay || 150);
    };
  }

  // Lightweight Native IntersectionObserver Reveal (no GSAP/Lenis overhead)
  let revealIO = null;
  function getRevealObserver() {
    if (revealIO || typeof IntersectionObserver === 'undefined') return revealIO;
    revealIO = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('scroll-reveal-pending');
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '80px 0px', threshold: 0.02 });
    return revealIO;
  }

  function resetScrollReveal() {
    if (revealIO) {
      revealIO.disconnect();
      revealIO = null;
    }
  }

  function applyRevealToSubtree(root) {
    const scope = root || document;
    const reduced = document.documentElement.dataset.reducedMotion === 'true' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const targets = scope.querySelectorAll('.chapter-section, .cards-grid > .card, .stage-band-card, .rec-chapters-grid > .rec-card');
    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((node) => {
        node.classList.remove('scroll-reveal-pending');
        node.classList.add('is-revealed');
      });
      return;
    }

    const obs = getRevealObserver();
    targets.forEach((node, idx) => {
      if (node.dataset.revealBound === '1') return;
      node.dataset.revealBound = '1';
      if (idx < 3) {
        node.classList.add('is-revealed');
      } else {
        node.classList.add('scroll-reveal-pending', 'scroll-reveal-ready');
        obs.observe(node);
      }
    });
  }

  function initScrollReveal(container) {
    const root = container || document.getElementById('view-container') || document;
    applyRevealToSubtree(root);
    if (root && root !== document && !root._revealMutObs && typeof MutationObserver !== 'undefined') {
      let pendingFrame = 0;
      const mo = new MutationObserver(() => {
        if (pendingFrame) return;
        pendingFrame = window.requestAnimationFrame(() => {
          pendingFrame = 0;
          applyRevealToSubtree(root);
        });
      });
      mo.observe(root, { childList: true, subtree: false });
      root._revealMutObs = mo;
    }
  }

  // Shared Bookmark Star Button for Vocab & Tenses Items
  function createBookmarkBtn(bmObj) {
    const P = global.GrammarProgress;
    const isSavedNow = () => P && P.isBookmarked && P.isBookmarked(bmObj.id);
    const btn = el('button', {
      type: 'button',
      class: 'bookmark-mini-btn no-print' + (isSavedNow() ? ' is-saved' : ''),
      'aria-pressed': String(Boolean(isSavedNow())),
      title: 'Save to Bookmarks / बुकमार्क में सहेजें',
      text: isSavedNow() ? '★ Saved' : '☆ Save'
    });
    btn.addEventListener('click', () => {
      if (!P || !P.toggleBookmark) return;
      const nowSaved = P.toggleBookmark(bmObj);
      btn.classList.toggle('is-saved', nowSaved);
      btn.setAttribute('aria-pressed', String(nowSaved));
      btn.textContent = nowSaved ? '★ Saved' : '☆ Save';
      toast(nowSaved ? 'Saved to Bookmarks / बुकमार्क में सहेजा गया' : 'Removed from Bookmarks', 'info');
    });
    return btn;
  }

  // Shared Direct Page-Jump Form Control
  function createPageJumpControl(currentPage, totalPages, onGo) {
    const form = el('form', { class: 'page-jump-wrap', 'aria-label': 'Jump to page number' });
    const inp = el('input', {
      type: 'number',
      min: '1',
      max: String(totalPages),
      value: String(currentPage),
      class: 'page-jump-input',
      'aria-label': 'Page number'
    });
    const btn = el('button', { type: 'submit', class: 'btn btn-sm btn-outline', text: 'Go' });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const target = Math.max(1, Math.min(totalPages, parseInt(inp.value, 10) || 1));
      onGo(target);
    });
    form.appendChild(el('span', { style: 'font-size:0.78rem; color:var(--text-secondary);', text: 'Go to:' }));
    form.appendChild(inp);
    form.appendChild(btn);
    return form;
  }

  /**
   * Shared 20-Q / Flash-Sheet Printable Worksheet Modal with Separate Answer Key
   */
  function openPrintableWorksheet(titleObj, items) {
    const safeItems = Array.isArray(items) ? items : [];
    const body = el('div');
    body.appendChild(bilingualPair({
      en: ((titleObj && titleObj.en) || 'Practice Worksheet') + ' (' + safeItems.length + ' items). Answer Key is printed separately below.',
      hi: ((titleObj && titleObj.hi) || 'प्रिंट करने योग्य अभ्यास शीट') + ' — उत्तर कुंजी नीचे अलग से दी गई है।'
    }, { noExpand: true }));

    const qList = el('ol', { style: 'margin-top:12px;' });
    const aList = el('ol', { style: 'margin-top:8px;' });

    safeItems.forEach((it) => {
      const li = el('li', { style: 'margin-bottom:11px;' });
      if (it.promptEn || it.promptHi) {
        li.appendChild(bilingualPair({ en: it.promptEn || '', hi: it.promptHi || '' }, { noExpand: true }));
      }
      if (it.options && it.options.length) {
        li.appendChild(el('div', {
          style: 'font-size:0.88rem; margin-top:4px;',
          text: 'Options: ' + it.options.map((o, idx) => '(' + String.fromCharCode(65 + idx) + ') ' + o).join('   ')
        }));
      } else {
        li.appendChild(el('div', { style: 'height:18px; border-bottom:1px dashed var(--border-strong); margin-top:4px; max-width:420px;' }));
      }
      qList.appendChild(li);

      const ali = el('li', { style: 'margin-bottom:6px;' });
      ali.appendChild(el('strong', { text: it.answer || '—' }));
      if (it.noteHi) {
        ali.appendChild(el('span', { lang: 'hi', style: 'font-size:0.86rem; color:var(--text-secondary);', text: ' — ' + it.noteHi }));
      }
      aList.appendChild(ali);
    });

    body.appendChild(qList);
    const keyWrap = el('div', { class: 'worksheet-answer-key' });
    keyWrap.appendChild(bilingualHeading('h3', {
      en: 'Answer Key (Separate Page when Printed)',
      hi: 'उत्तर कुंजी (प्रिंट में अलग पृष्ठ)'
    }));
    keyWrap.appendChild(aList);
    body.appendChild(keyWrap);

    showModal(
      { en: (titleObj && titleObj.en) || 'Printable Worksheet (' + safeItems.length + ')', hi: (titleObj && titleObj.hi) || 'प्रिंट करने योग्य अभ्यास शीट' },
      body,
      [
        {
          label: 'Print Worksheet / प्रिंट करें',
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

  function runWhenIdle(fn) {
    if (typeof fn !== 'function') return;
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => { try { fn(); } catch (e) {} }, { timeout: 600 });
    } else {
      window.setTimeout(() => { try { fn(); } catch (e) {} }, 40);
    }
  }

  /**
   * Teacher / Parent Multi-Section Printable Question Paper Builder + Separate Answer Key
   */
  async function openQuestionPaperBuilder() {
    const D = global.GrammarData || {};
    const meta = global.GrammarCurriculum ? global.GrammarCurriculum.getCurriculumMeta() : { stages: [], chapters: [] };
    const stagesMap = global.GrammarCurriculum ? await global.GrammarCurriculum.loadAllStages() : {};

    const body = el('div', { id: 'teacher-paper-builder' });
    body.appendChild(bilingualPair({
      en: 'Design a custom formal bilingual Question Paper with Sections A–D, student header, marks breakdown, and separate Answer Key page.',
      hi: 'स्कूल या घर के अभ्यास के लिए कस्टम प्रश्न-पत्र बनाएँ (अनुभाग A–D, नाम/रोल नंबर हेडर, अंक व अलग उत्तर कुंजी सहित)।'
    }, { noExpand: true }));

    const formGrid = el('div', { class: 'grid-2 no-print', style: 'margin-top:12px; gap:10px;' });
    const titleIn = el('input', { type: 'text', id: 'tpb-title', class: 'input-field', value: 'English Grammar Assessment Paper' });
    const schoolIn = el('input', { type: 'text', id: 'tpb-school', class: 'input-field', value: 'GrammarSimulator Model Test' });
    const stageSel = el('select', { id: 'tpb-stage', class: 'select-field' });
    stageSel.appendChild(el('option', { value: 'all', text: 'All Stages (Chapters 1–75)' }));
    (meta.stages || []).forEach((st) => {
      stageSel.appendChild(el('option', { value: String(st.id), text: 'Stage ' + st.id + ': ' + st.title.en }));
    });
    const timeSel = el('select', { id: 'tpb-time', class: 'select-field' });
    ['30 Minutes', '45 Minutes', '60 Minutes'].forEach((tm) => timeSel.appendChild(el('option', { value: tm, text: tm })));
    const secACount = el('input', { type: 'number', id: 'tpb-seca', class: 'input-field', min: 2, max: 15, value: 5 });
    const secBCount = el('input', { type: 'number', id: 'tpb-secb', class: 'input-field', min: 2, max: 15, value: 5 });

    function wrapFld(lbl, ctrl) {
      const box = el('div');
      box.appendChild(el('label', { style: 'display:block; font-size:0.78rem; font-weight:700; margin-bottom:4px;', text: lbl }));
      box.appendChild(ctrl);
      return box;
    }
    formGrid.appendChild(wrapFld('Paper Title / शीर्षक', titleIn));
    formGrid.appendChild(wrapFld('School / Tutor Name', schoolIn));
    formGrid.appendChild(wrapFld('Syllabus Stage / स्तर', stageSel));
    formGrid.appendChild(wrapFld('Duration / समय', timeSel));
    formGrid.appendChild(wrapFld('Section A (MCQ Count)', secACount));
    formGrid.appendChild(wrapFld('Section B (Fill/Tense Count)', secBCount));
    body.appendChild(formGrid);

    const previewHost = el('div', { id: 'tpb-preview-host', style: 'margin-top:16px;' });
    body.appendChild(previewHost);

    function renderPaperPreview() {
      previewHost.innerHTML = '';
      const stVal = stageSel.value;
      const nA = Math.max(2, Math.min(15, Number(secACount.value) || 5));
      const nB = Math.max(2, Math.min(15, Number(secBCount.value) || 5));
      const nC = 4;
      const nD = 4;

      const mcqs = [];
      const blanks = [];
      (meta.chapters || []).forEach((cm) => {
        if (stVal !== 'all' && String(cm.stage) !== stVal) return;
        const ch = stagesMap[String(cm.stage)] && stagesMap[String(cm.stage)][cm.id];
        if (!ch) return;
        (ch.activities || []).concat(ch.chapterTest || []).forEach((q) => {
          if (!q || !q.prompt) return;
          if (q.type === 'mcq' && q.options && q.options.length) mcqs.push(q);
          else if ((q.type === 'fill-blank' || q.type === 'error-correction') && q.answer) blanks.push(q);
        });
      });

      const pickA = shuffleArray(mcqs).slice(0, nA);
      const pickB = shuffleArray(blanks).slice(0, nB);
      const tensesPool = shuffleArray((D.tensesBank && D.tensesBank.sentences) || []).slice(0, nC);
      const vocabPool = shuffleArray((D.vocabVault && D.vocabVault.words) || []).slice(0, nD);

      const totalMarks = pickA.length + pickB.length + tensesPool.length * 2 + vocabPool.length;
      const headerBox = el('div', { style: 'border:2px solid var(--border-strong); border-radius:10px; padding:12px; margin-bottom:14px;' });
      headerBox.appendChild(el('h3', { style: 'margin:0 0 4px; text-align:center;', text: schoolIn.value || 'GrammarSimulator Model Test' }));
      headerBox.appendChild(el('div', { style: 'text-align:center; font-weight:700; margin-bottom:8px;', text: titleIn.value || 'English Grammar Assessment Paper' }));
      headerBox.appendChild(el('div', {
        style: 'display:flex; justify-content:space-between; flex-wrap:wrap; font-size:0.84rem; border-top:1px dashed var(--border-subtle); padding-top:6px;',
        text: 'Student Name: ______________________   Roll No: _______   Time: ' + timeSel.value + '   Max Marks: ' + totalMarks
      }));
      previewHost.appendChild(headerBox);

      const ansSheet = [];

      function addSection(title, qArr, markEach, buildFn) {
        if (!qArr.length) return;
        const sec = el('div', { style: 'margin-bottom:14px;' });
        sec.appendChild(el('h4', { style: 'margin:0 0 6px; color:var(--primary);', text: title + ' (' + (qArr.length * markEach) + ' Marks)' }));
        const ol = el('ol', { style: 'margin:0; padding-left:20px;' });
        qArr.forEach((item, idx) => {
          const out = buildFn(item, idx);
          const li = el('li', { style: 'margin-bottom:8px;' });
          li.appendChild(bilingualPair({ en: out.qEn, hi: out.qHi || '' }, { noExpand: true }));
          if (out.extra) li.appendChild(el('div', { style: 'font-size:0.85rem; margin-top:3px;', text: out.extra }));
          ol.appendChild(li);
          ansSheet.push({ sec: title.split(' ')[1] || title, num: idx + 1, ans: out.ans });
        });
        sec.appendChild(ol);
        previewHost.appendChild(sec);
      }

      addSection('Section A — Multiple Choice Questions (1 Mark each)', pickA, 1, (q) => ({
        qEn: q.prompt.en,
        qHi: q.prompt.hi,
        extra: (q.options || []).map((o, i) => '(' + String.fromCharCode(65 + i) + ') ' + o).join('   '),
        ans: q.answer
      }));

      addSection('Section B — Fill in the Blanks & Grammar Correction (1 Mark each)', pickB, 1, (q) => ({
        qEn: q.prompt.en,
        qHi: q.prompt.hi,
        extra: 'Answer: ____________________________________',
        ans: Array.isArray(q.answer) ? q.answer.join(' / ') : String(q.answer || '')
      }));

      addSection('Section C — Tense Identification & Translation (2 Marks each)', tensesPool, 2, (t) => ({
        qEn: 'Identify tense & translate into Hindi/English: "' + t.en + '"',
        qHi: 'काल पहचानें और अनुवाद लिखें: "' + t.hi + '"',
        extra: 'Answer: ____________________________________',
        ans: t.tenseName + ' (' + t.tenseNameHi + ') — ' + t.hi
      }));

      addSection('Section D — Vocabulary Meanings (1 Mark each)', vocabPool, 1, (v) => ({
        qEn: 'Write Hindi meaning & one sentence for: "' + v.word + '"',
        qHi: 'शब्द "' + v.word + '" का अर्थ लिखें:',
        extra: 'Meaning: ____________________________________',
        ans: v.meaningHi + ' (' + (v.exampleEn || '') + ')'
      }));

      const keyWrap = el('div', { class: 'worksheet-answer-key' });
      keyWrap.appendChild(bilingualHeading('h3', { en: 'Teacher Answer Key (Separate Page)', hi: 'शिक्षक उत्तर कुंजी (प्रिंट में अलग पृष्ठ)' }));
      const keyList = el('ul', { style: 'columns:2; gap:18px; font-size:0.86rem;' });
      ansSheet.forEach((a) => {
        keyList.appendChild(el('li', { text: a.sec + ' Q' + a.num + ': ' + a.ans }));
      });
      keyWrap.appendChild(keyList);
      previewHost.appendChild(keyWrap);
    }

    const genBtn = el('button', { type: 'button', id: 'tpb-regenerate-btn', class: 'btn btn-sm btn-outline no-print', style: 'margin-top:10px;', text: '🔄 Regenerate Questions / नए प्रश्न बनाएँ' });
    genBtn.addEventListener('click', renderPaperPreview);
    formGrid.parentNode.insertBefore(genBtn, previewHost);
    renderPaperPreview();

    showModal(
      { en: 'Teacher / Parent Test Paper Builder', hi: 'शिक्षक व अभिभावक प्रश्न-पत्र निर्माता' },
      body,
      [
        {
          label: '🖨️ Print Test Paper + Key',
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

  // 52 Vibrant 2-Tone Color Palettes + 52 Distinct Geometric Patterns (shared by 75 Chapter Cards & Tinder Cards)
  const CARD_PALETTES = [
    ['#FF8A00', '#FF2E00', '#EA580C'], // 0: Sunset Flame
    ['#B800FF', '#7B00F7', '#9333EA'], // 1: Electric Purple
    ['#7D94E8', '#3F379C', '#4F46E5'], // 2: Periwinkle Indigo
    ['#26D07C', '#0A8F6A', '#059669'], // 3: Emerald Mint
    ['#2563EB', '#06B6D4', '#0284C7'], // 4: Royal Cobalt Aqua
    ['#EC4899', '#E11D48', '#E11D48'], // 5: Magenta Ruby Rose
    ['#F59E0B', '#D97706', '#D97706'], // 6: Golden Mango Amber
    ['#6366F1', '#A855F7', '#7C3AED'], // 7: Deep Violet Iris
    ['#14B8A6', '#0369A1', '#0D9488'], // 8: Turquoise Reef
    ['#EF4444', '#B91C1C', '#DC2626'], // 9: Crimson Velvet
    ['#65A30D', '#059669', '#16A34A'], // 10: Lime Botanical
    ['#FB7185', '#F97316', '#F43F5E'], // 11: Coral Peach
    ['#0EA5E9', '#1D4ED8', '#0284C7'], // 12: Arctic Sapphire
    ['#9333EA', '#DB2777', '#A855F7'], // 13: Royal Plum Berry
    ['#FBBF24', '#EA580C', '#D97706'], // 14: Marigold Bronze
    ['#0F766E', '#06B6D4', '#0891B2'], // 15: Deep Teal Aurora
    ['#D946EF', '#4F46E5', '#9333EA'], // 16: Neon Orchid
    ['#1E3A8A', '#0891B2', '#1D4ED8'], // 17: Midnight Ocean
    ['#F43F5E', '#F59E0B', '#E11D48'], // 18: Strawberry Gold
    ['#15803D', '#0D9488', '#16A34A'], // 19: Forest Jade
    ['#4F46E5', '#EC4899', '#7C3AED'], // 20: Cosmic Lavender
    ['#EA580C', '#BE123C', '#E11D48'], // 21: Tangerine Scarlet
    ['#06B6D4', '#7C3AED', '#2563EB'], // 22: Cyan Twilight
    ['#9F1239', '#A855F7', '#BE185D'], // 23: Royal Mulberry
    ['#059669', '#0284C7', '#10B981'], // 24: Lagoon Mist
    ['#0284C7', '#4F46E5', '#2563EB'], // 25: Cerulean Dusk
    ['#DB2777', '#F97316', '#E11D48'], // 26: Flamingo Citrus
    ['#0D9488', '#65A30D', '#059669'], // 27: Peacock Leaf
    ['#00C6FF', '#0072FF', '#0284C7'], // 28: Hyper Azure
    ['#F857A6', '#FF5858', '#E11D48'], // 29: Neon Flamingo
    ['#11998E', '#38EF7D', '#059669'], // 30: Spring Aurora
    ['#FC466B', '#3F5EFB', '#6366F1'], // 31: Synthwave Dusk
    ['#F7971E', '#FFD200', '#D97706'], // 32: Honey Solar
    ['#8E2DE2', '#4A00E0', '#7C3AED'], // 33: Royal Amethyst
    ['#134E5E', '#71B280', '#0F766E'], // 34: Alpine Pine
    ['#FF512F', '#DD2476', '#E11D48'], // 35: Bloody Mary
    ['#36D1DC', '#5B86E5', '#2563EB'], // 36: Glacial Sky
    ['#C33764', '#1D2671', '#9333EA'], // 37: Twilight Plum
    ['#56AB2F', '#A8E063', '#16A34A'], // 38: Fresh Kiwi
    ['#614385', '#516395', '#4F46E5'], // 39: Velvet Slate
    ['#EB3349', '#F45C43', '#DC2626'], // 40: Cherry Ember
    ['#1A2980', '#26D0CE', '#0891B2'], // 41: Deep Reef
    ['#AA076B', '#61045F', '#9333EA'], // 42: Imperial Aubergine
    ['#FF8008', '#FFC837', '#EA580C'], // 43: Citrus Sunrise
    ['#2193B0', '#6DD5ED', '#0284C7'], // 44: Crystal Lagoon
    ['#CC2B5E', '#753A88', '#BE185D'], // 45: Berry Orchid
    ['#4568DC', '#B06AB3', '#7C3AED'], // 46: Lilac Horizon
    ['#0F2027', '#2C5364', '#0D9488'], // 47: Obsidian Teal
    ['#E65C00', '#F9D423', '#D97706'], // 48: Saffron Gold
    ['#348F50', '#56B4D3', '#059669'], // 49: Emerald Sea
    ['#DA22FF', '#9733EE', '#A855F7'], // 50: Ultra Violet
    ['#FF416C', '#FF4B2B', '#E11D48']  // 51: Ruby Coral
  ];

  const CARD_PATTERNS = [
    'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.22) 2px, transparent 2.5px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.18) 3px, transparent 3.5px)',
    'repeating-linear-gradient(45deg, rgba(255,255,255,0.12) 0 10px, transparent 10px 22px)',
    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.13) 0 8px, transparent 8px 20px)',
    'linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)',
    'radial-gradient(rgba(255,255,255,0.24) 2px, transparent 2.5px)',
    'repeating-radial-gradient(circle at 85% 20%, rgba(255,255,255,0.14) 0 12px, transparent 12px 26px)',
    'repeating-radial-gradient(circle at 15% 80%, rgba(255,255,255,0.14) 0 14px, transparent 14px 28px)',
    'linear-gradient(30deg, rgba(255,255,255,0.12) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.12) 87.5%), linear-gradient(150deg, rgba(255,255,255,0.12) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.12) 87.5%)',
    'repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0 2px, transparent 2px 16px)',
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 2px, transparent 2px 18px)',
    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0 6px, transparent 7px)',
    'conic-gradient(from 45deg at 50% 50%, rgba(255,255,255,0.14) 0 90deg, transparent 90deg 180deg, rgba(255,255,255,0.10) 180deg 270deg, transparent 270deg)',
    'repeating-linear-gradient(60deg, rgba(255,255,255,0.11) 0 12px, transparent 12px 24px)',
    'repeating-linear-gradient(-60deg, rgba(255,255,255,0.11) 0 12px, transparent 12px 24px)',
    'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.22) 25%, transparent 26%), radial-gradient(circle at 100% 100%, rgba(255,255,255,0.18) 22%, transparent 23%)',
    'linear-gradient(135deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%)',
    'radial-gradient(ellipse 60% 40% at 20% 20%, rgba(255,255,255,0.24), transparent), radial-gradient(ellipse 50% 50% at 85% 75%, rgba(255,255,255,0.18), transparent)',
    'repeating-linear-gradient(120deg, rgba(255,255,255,0.12) 0 6px, transparent 6px 18px)',
    'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.22) 3px, transparent 4px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.16) 3px, transparent 4px)',
    'repeating-radial-gradient(circle at 50% 0%, rgba(255,255,255,0.14) 0 10px, transparent 10px 22px)',
    'linear-gradient(45deg, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(-45deg, rgba(255,255,255,0.14) 1px, transparent 1px)',
    'repeating-linear-gradient(15deg, rgba(255,255,255,0.13) 0 8px, transparent 8px 20px)',
    'radial-gradient(circle at 80% 15%, rgba(255,255,255,0.26) 0 18%, transparent 19%), radial-gradient(circle at 18% 85%, rgba(255,255,255,0.16) 0 14%, transparent 15%)',
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.10) 0 12px, transparent 12px 24px), repeating-linear-gradient(0deg, rgba(255,255,255,0.10) 0 12px, transparent 12px 24px)',
    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.22) 1.5px, transparent 2px)',
    'linear-gradient(60deg, rgba(255,255,255,0.12) 25%, transparent 25.5%, transparent 75%, rgba(255,255,255,0.12) 75%, rgba(255,255,255,0.12)), linear-gradient(60deg, rgba(255,255,255,0.12) 25%, transparent 25.5%, transparent 75%, rgba(255,255,255,0.12) 75%, rgba(255,255,255,0.12))',
    'repeating-linear-gradient(75deg, rgba(255,255,255,0.12) 0 5px, transparent 5px 15px), radial-gradient(circle at 80% 25%, rgba(255,255,255,0.2) 4px, transparent 5px)',
    'radial-gradient(circle at 10% 50%, rgba(255,255,255,0.2) 0 10%, transparent 11%), radial-gradient(circle at 90% 50%, rgba(255,255,255,0.2) 0 10%, transparent 11%), linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
    // 24 New Artistic & Geometric Design Patterns (28..51)
    'conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,0.16) 0 30deg, transparent 30deg 90deg, rgba(255,255,255,0.14) 90deg 120deg, transparent 120deg 180deg, rgba(255,255,255,0.16) 180deg 210deg, transparent 210deg 270deg, rgba(255,255,255,0.14) 270deg 300deg, transparent 300deg)',
    'repeating-linear-gradient(135deg, rgba(255,255,255,0.15) 0 4px, transparent 4px 12px), repeating-linear-gradient(45deg, rgba(255,255,255,0.10) 0 4px, transparent 4px 12px)',
    'radial-gradient(circle at 50% 100%, rgba(255,255,255,0.22) 10px, transparent 11px), radial-gradient(circle at 0% 0%, rgba(255,255,255,0.16) 8px, transparent 9px)',
    'linear-gradient(135deg, rgba(255,255,255,0.18) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,0.18) 25%, transparent 25%), linear-gradient(45deg, rgba(255,255,255,0.12) 25%, transparent 25%)',
    'repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0 3px, transparent 3px 11px)',
    'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.24) 4px, transparent 5px), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.18) 2px, transparent 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 14px)',
    'conic-gradient(from 90deg at 2px 2px, transparent 25%, rgba(255,255,255,0.16) 0)',
    'repeating-linear-gradient(-30deg, rgba(255,255,255,0.14) 0 6px, rgba(255,255,255,0.04) 6px 12px, transparent 12px 24px)',
    'radial-gradient(circle at 0% 50%, rgba(255,255,255,0.19) 12%, transparent 13%), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.15) 10%, transparent 11%)',
    'linear-gradient(0deg, rgba(255,255,255,0.14) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.08) 2px, transparent 2px)',
    'repeating-radial-gradient(ellipse at 0% 100%, rgba(255,255,255,0.15) 0 9px, transparent 9px 20px)',
    'linear-gradient(35deg, rgba(255,255,255,0.16) 16%, transparent 17%), linear-gradient(145deg, rgba(255,255,255,0.12) 16%, transparent 17%)',
    'radial-gradient(circle at 60% 40%, rgba(255,255,255,0.22) 1px, transparent 2px), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.22) 2.5px, transparent 3px), radial-gradient(circle at 90% 20%, rgba(255,255,255,0.18) 3px, transparent 3.5px)',
    'repeating-linear-gradient(105deg, rgba(255,255,255,0.14) 0 3px, transparent 3px 14px)',
    'conic-gradient(from 180deg at 50% 50%, rgba(255,255,255,0.16) 0 45deg, transparent 45deg 135deg, rgba(255,255,255,0.10) 135deg 225deg, transparent 225deg)',
    'radial-gradient(ellipse 75% 35% at 50% 25%, rgba(255,255,255,0.24), transparent), repeating-linear-gradient(45deg, rgba(255,255,255,0.08) 0 8px, transparent 8px 16px)',
    'repeating-linear-gradient(25deg, rgba(255,255,255,0.13) 0 4px, transparent 4px 10px, rgba(255,255,255,0.08) 10px 14px, transparent 14px 24px)',
    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 3px, transparent 3.5px), linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)',
    'repeating-radial-gradient(circle at 100% 100%, rgba(255,255,255,0.16) 0 8px, transparent 8px 18px)',
    'linear-gradient(120deg, rgba(255,255,255,0.16) 20%, transparent 21%), linear-gradient(240deg, rgba(255,255,255,0.12) 20%, transparent 21%)',
    'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.22) 6%, transparent 7%), radial-gradient(circle at 85% 85%, rgba(255,255,255,0.22) 6%, transparent 7%), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.14) 8%, transparent 9%)',
    'repeating-linear-gradient(-75deg, rgba(255,255,255,0.15) 0 7px, transparent 7px 19px)',
    'linear-gradient(90deg, rgba(255,255,255,0.12) 50%, transparent 50%), linear-gradient(0deg, rgba(255,255,255,0.08) 50%, transparent 50%)',
    'repeating-radial-gradient(circle at 25% 50%, rgba(255,255,255,0.14) 0 6px, transparent 6px 16px), radial-gradient(circle at 85% 20%, rgba(255,255,255,0.22) 14%, transparent 15%)'
  ];

  function getCardDecor(index) {
    const idxSafe = Math.abs(Number(index) || 0);
    const palIdx = idxSafe % CARD_PALETTES.length;
    const patIdx = (idxSafe * 7 + 3) % CARD_PATTERNS.length;
    const curveIdx = idxSafe % 12;
    const [c1, c2, accent] = CARD_PALETTES[palIdx];
    return {
      palIdx,
      patIdx,
      curveIdx,
      c1,
      c2,
      accent,
      patternCss: CARD_PATTERNS[patIdx]
    };
  }

  function downloadDataUrl(filename, dataUrl, mimeType) {
    if (global.AndroidBridge && typeof global.AndroidBridge.saveBase64File === 'function') {
      try {
        const parts = String(dataUrl || '').split(',');
        const b64 = parts.length > 1 ? parts[1] : parts[0];
        const mime = mimeType || ((parts[0] && parts[0].match(/data:([^;]+)/)) ? parts[0].match(/data:([^;]+)/)[1] : 'application/octet-stream');
        global.AndroidBridge.saveBase64File(filename, mime, b64);
        toast('Saved to Downloads: ' + filename, 'success');
        return true;
      } catch (e) {}
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  }

  function downloadFile(filename, content, mimeType) {
    const mType = mimeType || 'text/plain;charset=utf-8';
    if (global.AndroidBridge && typeof global.AndroidBridge.saveBase64File === 'function') {
      try {
        const utf8 = unescape(encodeURIComponent(String(content || '')));
        const b64 = window.btoa(utf8);
        global.AndroidBridge.saveBase64File(filename, mType, b64);
        toast('Saved to Downloads: ' + filename, 'success');
        return true;
      } catch (e) {}
    }
    const blob = new Blob([String(content || '')], { type: mType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return true;
  }

  global.GrammarUtils = {
    el,
    iconSvg,
    hydrateIcons,
    bilingualPair,
    bilingualHeading,
    semanticPanel,
    renderTokenizedText,
    stripTokenMarkup,
    expandShortFormsText,
    SHORT_FORM_LIST,
    GRAMMAR_GLOSSARY_MAP,
    getMatchingGlossaryTerms,
    lookupWordOrTerm,
    renderInteractiveSentence,
    explainTableCell,
    attachTableDetailInspector,
    normalizeAnswer,
    shuffleArray,
    CARD_PALETTES,
    CARD_PATTERNS,
    getCardDecor,
    toast,
    showModal,
    closeModal,
    speakEnglish,
    speakText,
    speakBilingual,
    stopAllSpeech,
    playSfx,
    triggerHaptic,
    launchCelebrationConfetti,
    openWordWebModal,
    findWordAssociationWeb,
    smartDictionaryLookup,
    getAvailableVoices,
    createAudioBar,
    createSpeakButton,
    createCompactSpeakBtn,
    createBilingualAudioCell,
    createReadAlongBar,
    createPronunciationPractice,
    createBookmarkBtn,
    createPageJumpControl,
    openPrintableWorksheet,
    openQuestionPaperBuilder,
    downloadFile,
    downloadDataUrl,
    shareContent: function (title, text, base64PngDataUrl) {
      if (base64PngDataUrl && global.AndroidBridge && typeof global.AndroidBridge.sharePngBase64 === 'function') {
        try {
          const parts = String(base64PngDataUrl).split(',');
          const b64 = parts.length > 1 ? parts[1] : parts[0];
          global.AndroidBridge.sharePngBase64(title || 'GrammarSimulator', text || '', b64);
          return true;
        } catch (e) {}
      }
      if (global.AndroidBridge && typeof global.AndroidBridge.shareText === 'function') {
        try {
          global.AndroidBridge.shareText(title || 'GrammarSimulator', text || '');
          return true;
        } catch (e) {}
      }
      if (navigator.share) {
        navigator.share({ title: title || 'GrammarSimulator', text: text || '' }).catch(() => {});
        return true;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text || '').then(() => toast('Copied summary to share!', 'success')).catch(() => {});
      } else {
        toast('Use Download button to save and share.', 'info');
      }
      return false;
    },
    isSpeechSupported,
    runWhenIdle,
    debounce,
    initScrollReveal,
    resetScrollReveal
  };
})(window);
