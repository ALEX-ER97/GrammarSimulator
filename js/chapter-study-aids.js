/* ==========================================================================
   GrammarSimulator Studio v2.7.0 — 75-Chapter Easy-Learning Aids & Charts
   1. ELI5 ("देसी भाषा में समझें") 1-Click Plain-Language Analogy Toggle
   2. Color-Coded Interactive Formula Builder (Subject + Helper + Verb + Object)
   3. Wrong vs Right Side-by-Side Comparison Matrix + Exam Trap Alert
   4. 2-Minute Chapter Audio Summary (Continuous EN → Hindi Teacher Lecture)
   5. Inline Concept Checklist ("क्या मुझे समझ आ गया?") + Personal Quick Note
   6. Prerequisite → Next Chapter Visual Connection Bar + 3-Line Mini Story
   7. Interactive SVG Visual Chart (Flow / Usage Bars / Decision Tree)
   ========================================================================== */
(function (global) {
  'use strict';

  const STAGE_PREREQS = {
    0: { id: 'ch-01-how-to-use', label: 'Ch 1: How to Use' },
    1: { id: 'ch-07-basic-sentence-building', label: 'Ch 7: Basic SVO Sentences' },
    2: { id: 'ch-15-auxiliaries', label: 'Ch 15: Helping Verbs' },
    3: { id: 'ch-26-present-simple', label: 'Ch 26: Present Simple & Tenses' },
    4: { id: 'ch-41-clauses-intro', label: 'Ch 41: Clauses Intro' },
    5: { id: 'ch-59-academic-grammar', label: 'Ch 59: Academic Grammar' }
  };

  const SPECIFIC_PREREQS = {
    'ch-01-how-to-use': null,
    'ch-02-alphabet': { id: 'ch-01-how-to-use', label: 'Ch 1: Study Guide' },
    'ch-03-vowels-consonants': { id: 'ch-02-alphabet', label: 'Ch 2: Alphabet' },
    'ch-04-sounds-pronunciation': { id: 'ch-03-vowels-consonants', label: 'Ch 3: Vowels & Consonants' },
    'ch-05-words-word-classes': { id: 'ch-04-sounds-pronunciation', label: 'Ch 4: Basic Sounds' },
    'ch-06-what-is-sentence': { id: 'ch-05-words-word-classes', label: 'Ch 5: Word Classes' },
    'ch-07-basic-sentence-building': { id: 'ch-06-what-is-sentence', label: 'Ch 6: What Is a Sentence?' },
    'ch-10-articles': { id: 'ch-03-vowels-consonants', label: 'Ch 3: Vowel vs Consonant Sounds' },
    'ch-24-sv-agreement': { id: 'ch-08-nouns', label: 'Ch 8: Nouns & Number' },
    'ch-26-present-simple': { id: 'ch-24-sv-agreement', label: 'Ch 24: Subject–Verb Agreement' },
    'ch-35-passive-voice': { id: 'ch-26-present-simple', label: 'Ch 26–29: All Tenses' },
    'ch-36-reported-speech': { id: 'ch-28-past-forms', label: 'Ch 28: Past Forms' },
    'ch-37-conditionals': { id: 'ch-29-future-forms', label: 'Ch 29: Future Forms' },
    'ch-43-relative-clauses': { id: 'ch-09-pronouns', label: 'Ch 9: Pronouns' },
    'ch-45-reduced-clauses': { id: 'ch-43-relative-clauses', label: 'Ch 43: Relative Clauses' },
    'ch-64-syntax-depth': { id: 'ch-40-phrases', label: 'Ch 40: Phrases & Clauses' }
  };

  const STAGE_ELI5 = {
    0: {
      en: 'Imagine English is like building with LEGO blocks. First you learn the letters (pieces), then words (shapes), and then snap Subject + Verb + Object together to build clear sentences!',
      hi: 'सोचिए अंग्रेज़ी बिल्कुल लेगो (LEGO) ब्लॉक जोड़ने जैसी है। पहले अक्षर, फिर शब्द और फिर कर्ता + क्रिया + कर्म को सही क्रम में जोड़ते ही साफ़ वाक्य तैयार हो जाता है!'
    },
    1: {
      en: 'Every word in a sentence has one clear job — just like players on a cricket team (batsman, bowler, keeper). Once you know each word\'s job, picking the right word feels super easy!',
      hi: 'वाक्य में हर शब्द का एक तय काम होता है — ठीक क्रिकेट टीम के खिलाड़ियों (बल्लेबाज़, गेंदबाज़, कीपर) की तरह। काम पहचानते ही सही शब्द चुनना बहुत आसान हो जाता है!'
    },
    2: {
      en: 'Think of verbs and tenses like a camera time-stamp. They instantly tell the listener WHEN something happened (Past, Now, Future) and HOW it happened (regular habit, running now, or finished!).',
      hi: 'काल और क्रिया को अपने फ़ोन के टाइम-स्टैम्प की तरह समझिए — ये तुरंत बता देते हैं कि काम कब हुआ (बीता, अभी, या आगे) और उसकी स्थिति क्या है (आदत, चल रहा है, या पूरा हुआ)!'
    },
    3: {
      en: 'Clauses are mini-sentences that hook together like train coaches! Connectors (because, who, although, so) are the iron couplings that hold small ideas into one smooth journey.',
      hi: 'उपवाक्य (Clauses) रेलगाड़ी के डिब्बों जैसे होते हैं! और संयोजक शब्द (because, who, although) वह मज़बूत कड़ी हैं जो छोटे-छोटे विचारों को एक सुंदर वाक्य में जोड़ देती हैं।'
    },
    4: {
      en: 'Now you are polishing your English like a chef plating a dish! Fixing small Indian-English habits, choosing natural word pairs (collocations), and tuning your tone makes your writing shine.',
      hi: 'अब आप अपनी अंग्रेज़ी को शेफ़ की तरह निखार रहे हैं! छोटी-छोटी आम गलतियाँ हटाना, सही शब्द-जोड़ी चुनना और स्थिति के अनुसार सही लहजा रखना आपकी भाषा को शानदार बना देगा।'
    },
    5: {
      en: 'Welcome to the detective level of English! Here you stop memorizing rules blindly and look *under the hood* — why speakers bend rules, how history shaped words, and how real data proves patterns.',
      hi: 'अंग्रेज़ी के जासूस (डिटेक्टिव) स्तर में आपका स्वागत है! यहाँ हम नियम रटने के बजाय झाँककर देखते हैं कि भाषा वास्तव में कैसे काम करती है, कैसे बदली और डेटा इसे कैसे सिद्ध करता है।'
    }
  };

  const SPECIFIC_ELI5 = {
    'ch-08-nouns': {
      en: 'A Noun is simply a NAME tag! Anything you can point at, feel, or talk about (Riya, mango, honesty, team) wears a Noun name tag.',
      hi: 'Noun मतलब सीधा "नाम का टैग"! दुनिया में जिस भी चीज़, व्यक्ति, जगह या भावना का नाम है (रिया, आम, ईमानदारी, टीम), वह संज्ञा है।'
    },
    'ch-09-pronouns': {
      en: 'Pronouns are stunt-doubles for nouns! Instead of saying "Riya went, Riya ate, Riya slept", we use "she" so the sentence sounds smooth and not robotic.',
      hi: 'Pronoun मतलब नाम की जगह आने वाला शब्द! बार-बार "रिया गई, रिया ने खाया, रिया सो गई" कहने की जगह हम "वह (she)" लगाकर वाक्य को मीठा और सरल बनाते हैं।'
    },
    'ch-10-articles': {
      en: 'Don\'t look at the first LETTER — listen with your EARS! If the word starts with an "a/e/i/o/u" SOUND (like honest → "onest"), pick "an"; if it starts with a "y" or consonant sound (university → "yuniversity"), pick "a".',
      hi: 'पहला अक्षर मत देखिए — कान से पहली **आवाज़** सुनिए! अ/आ/इ/उ/ए/ओ की आवाज़ पर "an" (an hour, an MLA) और क/य/ब जैसी आवाज़ पर "a" (a university) लगाइए।'
    },
    'ch-17-prepositions': {
      en: 'Prepositions are GPS pins for time and place! Use AT for exact pinpoint (6 AM, bus stop), ON for flat surfaces & days (table, Monday), and IN for big boxes/months (room, June).',
      hi: 'Preposition को समय व जगह का **GPS पिन** मानिए! बिल्कुल सटीक बिंदु = AT (6 बजे), सतह/दिन = ON (मेज़, सोमवार), और बड़े दायरे/महीने = IN (कमरे, जून)।'
    },
    'ch-24-sv-agreement': {
      en: 'Subject and Verb are best friends wearing matching outfits! One person (He/She/Ravi) loves the "-s" verb (goes/plays). Many people (They/We/Friends) skip the "-s" (go/play).',
      hi: 'Subject और Verb की पक्की दोस्ती है! एक अकेला (He/She/रवि) हमेशा "-s" वाली क्रिया पसंद करता है (goes)। ज़्यादा लोग (They/We) बिना "-s" वाली क्रिया लेते हैं (go)।'
    },
    'ch-26-present-simple': {
      en: 'Present Simple is for things that stay TRUE like your daily routine or sunrise! Remember the magic rule: only He/She/It adds "-s/-es" to the verb.',
      hi: 'Present Simple आपके रोज़ के रूटीन और पक्की सच्चाई के लिए है! जादुई नियम बस इतना है: सिर्फ़ He/She/It के साथ क्रिया में "-s/-es" लगाएँ (He plays)।'
    },
    'ch-35-passive-voice': {
      en: 'Active highlights WHO did it; Passive spotlights WHAT received the action! Just swap the ends and plug in "be + V3" (wrote → was written).',
      hi: 'Active में काम **करने वाला** हीरो होता है; Passive में **जिस पर काम हुआ** वह हीरो बन जाता है! बस आगे-पीछे बदलिए और "be + V3" (was written) लगाइए।'
    },
    'ch-36-reported-speech': {
      en: 'Reported Speech is telling a friend what someone else said earlier — like passing a message! Since the talk happened earlier, shift present verbs one step back into the past.',
      hi: 'Reported Speech मतलब किसी की कही बात अपने दोस्त को बताना — संदेश आगे बढ़ाना! बात पहले हुई थी, इसलिए वर्तमान क्रिया को एक कदम भूतकाल में खिसका दें।'
    },
    'ch-37-conditionals': {
      en: 'Conditionals are "IF → THEN" game rules! Real chance? Use Present + will. Daydreaming? Use Past/were + would. Regretting the past? Use had + V3 → would have + V3.',
      hi: 'Conditionals को "अगर → तो" का खेल समझिए! पक्का संभव हो तो Present + will; सिर्फ़ कल्पना हो तो were + would; और बीता पछतावा हो तो had+V3 → would have+V3!'
    },
    'ch-56-hindi-errors': {
      en: 'Many errors happen only because we translate Hindi words one-by-one! Dropping extra words ("return back" → "return", "cousin brother" → "cousin") instantly makes your English sound fluent.',
      hi: 'ज़्यादातर गलतियाँ सिर्फ़ हिंदी के एक-एक शब्द के सीधे अनुवाद से होती हैं! फालतू शब्द हटा दीजिए ("return back" नहीं "return", "cousin brother" नहीं "cousin") और अंग्रेज़ी चमक उठेगी!'
    }
  };

  const BUILDER_TEMPLATES = {
    0: {
      title: 'SVO Sentence Flipper / वाक्य निर्माण बॉक्स',
      slots: [
        { role: 'Subject', color: '#1D4ED8', bg: '#DBEAFE', opts: [['I', 'मैं'], ['She', 'वह'], ['We', 'हम'], ['Ravi', 'रवि']] },
        { role: 'Verb', color: '#059669', bg: '#D1FAE5', opts: [['read', 'पढ़ता/पढ़ती हूँ'], ['love', 'पसंद करता/करती हूँ'], ['write', 'लिखता/लिखती हूँ'], ['like', 'चाहता/चाहती हूँ']] },
        { role: 'Object', color: '#D97706', bg: '#FEF3C7', opts: [['English stories', 'अंग्रेज़ी कहानियाँ'], ['clear notes', 'साफ़ नोट्स'], ['new words', 'नए शब्द'], ['good books', 'अच्छी किताबें']] }
      ]
    },
    1: {
      title: 'Part-of-Speech Slot Builder / शब्द-भेद निर्माता',
      slots: [
        { role: 'Determiner', color: '#0284C7', bg: '#E0F2FE', opts: [['An', 'एक'], ['The', 'वही'], ['My', 'मेरा'], ['Every', 'हर']] },
        { role: 'Adjective', color: '#DB2777', bg: '#FCE7F3', opts: [['honest', 'ईमानदार'], ['active', 'सक्रिय'], ['easy', 'सरल'], ['old', 'पुराना']] },
        { role: 'Noun', color: '#1E40AF', bg: '#DBEAFE', opts: [['student', 'छात्र'], ['engineer', 'इंजीनियर'], ['idea', 'विचार'], ['author', 'लेखक']] },
        { role: 'Predicate', color: '#059669', bg: '#D1FAE5', opts: [['speaks clearly.', 'साफ़ बोलता है।'], ['helps everyone.', 'सबकी मदद करता है।'], ['learns fast.', 'तेज़ी से सीखता है।']] }
      ]
    },
    2: {
      title: 'Tense & Helper Builder / काल व सहायक क्रिया बॉक्स',
      slots: [
        { role: 'Subject', color: '#1D4ED8', bg: '#DBEAFE', opts: [['He', 'वह'], ['She', 'वह (स्त्री.)'], ['Ravi', 'रवि']] },
        { role: 'Helper', color: '#7C3AED', bg: '#EDE9FE', opts: [['is', 'रहा है (अभी)'], ['was', 'रहा था (कल)'], ['has', 'चुका है (पूरा)'], ['will', 'करेगा (भविष्य)']] },
        { role: 'Verb Form', color: '#059669', bg: '#D1FAE5', opts: [['practising', 'अभ्यास कर'], ['learning', 'सीख'], ['finished', 'पूरा कर'], ['practice', 'अभ्यास']] },
        { role: 'Time Signal', color: '#D97706', bg: '#FEF3C7', opts: [['right now.', 'अभी।'], ['since morning.', 'सुबह से।'], ['yesterday.', 'कल।'], ['every day.', 'रोज़।']] }
      ],
      computeSentence: (picked) => {
        const subj = picked[0][0];
        const aux = picked[1][0];
        const time = picked[3][0];
        if (aux === 'is') return { en: subj + ' is practising English ' + time, hi: picked[0][1] + ' ' + time.replace('.', '') + ' अंग्रेज़ी का अभ्यास कर रहा है।' };
        if (aux === 'was') return { en: subj + ' was practising English yesterday.', hi: picked[0][1] + ' कल अंग्रेज़ी का अभ्यास कर रहा था।' };
        if (aux === 'has') return { en: subj + ' has finished the lesson already.', hi: picked[0][1] + ' पाठ पहले ही पूरा कर चुका है।' };
        return { en: subj + ' will practice English every day.', hi: picked[0][1] + ' रोज़ अंग्रेज़ी का अभ्यास करेगा।' };
      }
    },
    3: {
      title: 'Clause Connector Builder / उपवाक्य जोड़ने वाला बॉक्स',
      slots: [
        { role: 'Main Idea', color: '#1D4ED8', bg: '#DBEAFE', opts: [['She passed', 'वह पास हुई'], ['We stayed home', 'हम घर रुके'], ['He smiled', 'वह मुस्कुराया']] },
        { role: 'Connector', color: '#7C3AED', bg: '#EDE9FE', opts: [['because', 'क्योंकि'], ['although', 'हालाँकि'], ['so', 'इसलिए'], ['when', 'जब']] },
        { role: 'Second Clause', color: '#059669', bg: '#D1FAE5', opts: [['she studied daily.', 'उसने रोज़ पढ़ाई की।'], ['it was raining.', 'बारिश हो रही थी।'], ['the bell rang.', 'घंटी बजी।']] }
      ]
    },
    4: {
      title: 'Tone & Collocation Builder / लहजा व शब्द-जोड़ी बॉक्स',
      slots: [
        { role: 'Opener', color: '#1D4ED8', bg: '#DBEAFE', opts: [['Could you please', 'क्या आप कृपया'], ['I would like to', 'मैं चाहूँगा कि'], ['Let us', 'आइए हम']] },
        { role: 'Collocation', color: '#059669', bg: '#D1FAE5', opts: [['do this task', 'यह काम करें'], ['make a decision', 'निर्णय लें'], ['take a short break', 'थोड़ा विराम लें']] },
        { role: 'Polite End', color: '#D97706', bg: '#FEF3C7', opts: [['today?', 'आज?'], ['right away.', 'तुरंत।'], ['with care.', 'सावधानी से।']] }
      ]
    },
    5: {
      title: 'Linguistic Register & Frame Builder / उच्च स्तर फ्रेम बॉक्स',
      slots: [
        { role: 'Frame', color: '#1D4ED8', bg: '#DBEAFE', opts: [['Corpus data suggests', 'कॉर्पस डेटा बताता है'], ['Syntax shows', 'वाक्यविन्यास दिखाता है'], ['Pragmatics explains', 'प्रयोगविज्ञान समझाता है']] },
        { role: 'Connector', color: '#7C3AED', bg: '#EDE9FE', opts: [['that', 'कि'], ['how', 'कैसे'], ['why', 'क्यों']] },
        { role: 'Finding', color: '#059669', bg: '#D1FAE5', opts: [['context shapes meaning.', 'संदर्भ अर्थ तय करता है।'], ['word order drives clarity.', 'शब्द-क्रम स्पष्टता लाता है।'], ['register shifts politeness.', 'रजिस्टर विनम्रता बदलता है।']] }
      ]
    }
  };

  const DEFAULT_TRAPS = {
    0: [
      ['she go to school.', 'She goes to school.', 'Start with Capital + match "goes" with She.'],
      ['I mango eat.', 'I eat a mango.', 'अंग्रेज़ी में क्रम हमेशा Subject + Verb + Object (SVO) होता है।'],
      ['the book on table.', 'The book is on the table.', 'हर पूर्ण वाक्य में एक Verb (is) ज़रूरी है।']
    ],
    1: [
      ['He is a honest man.', 'He is an honest man.', '"honest" स्वर ध्वनि (ऑ) से शुरू होता है → an लगाएँ।'],
      ['She gave me advices.', 'She gave me good advice.', 'advice अगणनीय संज्ञा है; इसमें -s नहीं जुड़ता।'],
      ['He is senior than me.', 'He is senior to me.', 'senior / junior / prefer के साथ हमेशा "to" लगता है।']
    ],
    2: [
      ['I didn\'t went there.', 'I didn\'t go there.', 'did / didn\'t के बाद हमेशा V1 (go) आता है, V2 नहीं।'],
      ['Living here since 2 years.', 'Living here for 2 years.', 'कुल अवधि (2 years) के लिए "for", निश्चित समय के लिए "since"।'],
      ['He go to office daily.', 'He goes to office daily.', 'He/She/It के साथ Present Simple में -s/-es लगता है।']
    ],
    3: [
      ['Although he tried, but failed.', 'Although he tried, he failed.', 'Although के साथ "but" कभी नहीं लगता; सिर्फ़ comma लगाएँ।'],
      ['Because I was ill, so I slept.', 'Because I was ill, I slept.', 'एक ही वाक्य में because और so दोनों साथ न लगाएँ।'],
      ['Likes reading and to sing.', 'Likes reading and singing.', 'सूची में समांतर (एक जैसा) व्याकरण रूप रखें।']
    ],
    4: [
      ['Let us discuss about it.', 'Let us discuss it.', 'discuss के बाद "about" अनावश्यक (गलत) है।'],
      ['He returned back home.', 'He returned home.', 'return का अर्थ ही "वापस आना" है; back मत लगाएँ।'],
      ['He is my cousin brother.', 'He is my cousin.', 'cousin के बाद brother/sister नहीं जोड़ा जाता।']
    ],
    5: [
      ['Mixing UK "colour" & US "color".', 'Stick to ONE variety.', 'एक ही निबंध/पेपर में एक समान वर्तनी चुनें।'],
      ['Assuming "who" vs "whom" is random.', 'Test Subject vs Object role.', 'he आए तो who, him आए तो whom।'],
      ['Ignoring context in word meaning.', 'Check pragmatics & tone.', 'संदर्भ और बोलने वाले का आशय देखकर अर्थ समझें।']
    ]
  };

  function getChapterTraps(ch) {
    const out = [];
    if (Array.isArray(ch.commonMistakes) && ch.commonMistakes.length) {
      ch.commonMistakes.slice(0, 6).forEach((m) => {
        const wrong = m.wrong || m.incorrect || m.error || '';
        const right = m.right || m.correct || m.fix || '';
        const why = (m.why && (m.why.hi || m.why.en)) || (m.reason && (m.reason.hi || m.reason.en)) || m.explanation || '';
        if (wrong && right) out.push([wrong, right, typeof why === 'string' ? why : '']);
      });
    }
    if (out.length < 3) {
      const fall = DEFAULT_TRAPS[ch.stage] || DEFAULT_TRAPS[1];
      fall.forEach((row) => { if (out.length < 5) out.push(row); });
    }
    return out;
  }

  function buildChapterChartSvg(ch, ns) {
    const stage = Number(ch.stage) || 0;
    const steps = [
      { label: 'Concept', val: 85, col: '#3B82F6', hi: 'मुख्य नियम और पहचान समझें' },
      { label: 'Formula', val: 92, col: '#8B5CF6', hi: (ch.formulaQuick || 'वाक्य सूत्र का अभ्यास करें').slice(0, 48) },
      { label: 'Examples', val: 96, col: '#10B981', hi: 'अधिक हिंदी-अंग्रेज़ी उदाहरण बोलकर सुनें' },
      { label: 'Traps', val: stage >= 2 ? 90 : 72, col: '#F59E0B', hi: 'गलत बनाम सही चार्ट से परीक्षा जाल से बचें' },
      { label: 'Test', val: 88, col: '#EC4899', hi: 'Micro-Check व Chapter Test पूरा करें' }
    ];
    const W = 560, H = 178, barW = 64, gap = 34, startX = 48, baseY = 136, maxH = 92;
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.style.cssText = 'width:100%; max-width:560px; height:auto; display:block; margin:0 auto;';

    // Baseline & grid
    [0, 50, 100].forEach((pct) => {
      const gy = baseY - (pct / 100) * maxH;
      const gl = document.createElementNS(ns, 'line');
      gl.setAttribute('x1', '26'); gl.setAttribute('y1', String(gy));
      gl.setAttribute('x2', String(W - 18)); gl.setAttribute('y2', String(gy));
      gl.setAttribute('stroke', 'var(--border-subtle)'); gl.setAttribute('stroke-dasharray', pct ? '3 3' : '');
      svg.appendChild(gl);
    });

    // Flow arrows + clickable bars
    steps.forEach((st, i) => {
      const x = startX + i * (barW + gap);
      const bh = Math.round((st.val / 100) * maxH);
      const y = baseY - bh;

      const g = document.createElementNS(ns, 'g');
      g.style.cursor = 'pointer';
      g.setAttribute('data-chart-step', st.label);

      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(barW));
      rect.setAttribute('height', String(bh));
      rect.setAttribute('rx', '10');
      rect.setAttribute('fill', st.col);
      rect.setAttribute('opacity', '0.9');
      g.appendChild(rect);

      const valT = document.createElementNS(ns, 'text');
      valT.setAttribute('x', String(x + barW / 2));
      valT.setAttribute('y', String(y - 6));
      valT.setAttribute('text-anchor', 'middle');
      valT.setAttribute('font-size', '11');
      valT.setAttribute('font-weight', '800');
      valT.setAttribute('fill', st.col);
      valT.textContent = st.val + '%';
      g.appendChild(valT);

      const lblT = document.createElementNS(ns, 'text');
      lblT.setAttribute('x', String(x + barW / 2));
      lblT.setAttribute('y', String(baseY + 18));
      lblT.setAttribute('text-anchor', 'middle');
      lblT.setAttribute('font-size', '11');
      lblT.setAttribute('font-weight', '700');
      lblT.setAttribute('fill', 'var(--text-primary)');
      lblT.textContent = (i + 1) + '. ' + st.label;
      g.appendChild(lblT);

      g._meta = st;
      svg.appendChild(g);

      if (i < steps.length - 1) {
        const ax1 = x + barW + 6, ax2 = x + barW + gap - 6, ay = baseY - 22;
        const arr = document.createElementNS(ns, 'line');
        arr.setAttribute('x1', String(ax1)); arr.setAttribute('y1', String(ay));
        arr.setAttribute('x2', String(ax2)); arr.setAttribute('y2', String(ay));
        arr.setAttribute('stroke', 'var(--text-muted)'); arr.setAttribute('stroke-width', '2');
        svg.appendChild(arr);
        const tri = document.createElementNS(ns, 'polygon');
        tri.setAttribute('points', `${ax2},${ay} ${ax2 - 6},${ay - 4} ${ax2 - 6},${ay + 4}`);
        tri.setAttribute('fill', 'var(--text-muted)');
        svg.appendChild(tri);
      }
    });
    return { svg, steps };
  }

  function renderEasyLearningSuite(ch, prev, next, mainCol) {
    const U = global.GrammarUtils;
    if (!U || !ch) return null;

    const wrap = U.el('div', { class: 'ch-easy-suite', id: 'ch-easy-learning-suite' });
    const stage = Number(ch.stage) || 0;
    const prereq = Object.prototype.hasOwnProperty.call(SPECIFIC_PREREQS, ch.id)
      ? SPECIFIC_PREREQS[ch.id]
      : (STAGE_PREREQS[stage] && STAGE_PREREQS[stage].id !== ch.id ? STAGE_PREREQS[stage] : null);

    // 7A. Prerequisite → Next Visual Connection Bar
    const connBar = U.el('div', { class: 'ch-conn-bar no-print', id: 'ch-connection-bar' });
    if (prereq) {
      connBar.appendChild(U.el('a', { href: '#/chapter/' + prereq.id, class: 'ch-conn-pill is-prev', text: '⬅ पहले यह पढ़ें: ' + prereq.label }));
    } else {
      connBar.appendChild(U.el('span', { class: 'ch-conn-pill is-start', text: '🌟 Start Here · Ch ' + ch.number }));
    }
    connBar.appendChild(U.el('span', { class: 'ch-conn-now', text: '📍 Now: Ch ' + ch.number + ' (' + ch.title.en + ')' }));
    if (next) {
      connBar.appendChild(U.el('a', { href: '#/chapter/' + next.id, class: 'ch-conn-pill is-next', text: 'आगे पढ़ें: Ch ' + next.number + ' ➡' }));
    }
    wrap.appendChild(connBar);

    // 1 + 5. Action Bar: ELI5 Toggle Button + 2-Minute Audio Summary Lecture
    const eli5Data = SPECIFIC_ELI5[ch.id] || STAGE_ELI5[stage] || STAGE_ELI5[1];
    const eli5Box = U.el('div', { class: 'ch-eli5-panel', id: 'ch-eli5-panel', hidden: true }, [
      U.el('div', { class: 'ch-eli5-badge', text: '🧒 देसी भाषा में बिल्कुल आसान समझ (Simple Analogy Mode)' }),
      U.el('p', { style: 'margin:6px 0 4px; font-weight:700; font-size:0.95rem;', text: eli5Data.en }),
      U.el('p', { lang: 'hi', style: 'margin:0; font-size:0.92rem; color:var(--text-hindi); line-height:1.6;', text: eli5Data.hi })
    ]);

    let lectureActive = false;
    let lectureTimer = null;
    const stopLecture = () => {
      lectureActive = false;
      if (lectureTimer) { clearTimeout(lectureTimer); lectureTimer = null; }
      if (U.stopAllSpeech) U.stopAllSpeech();
      lecBtn.textContent = '▶ 2-Min Audio Summary';
      lecBtn.className = 'btn btn-sm us-btn-emerald';
    };

    const eli5Btn = U.el('button', {
      type: 'button',
      id: 'ch-eli5-toggle-btn',
      class: 'btn btn-sm btn-outline',
      text: '🧒 ELI5 / आसान भाषा में समझें',
      onClick: () => {
        const opening = eli5Box.hidden;
        eli5Box.hidden = !opening;
        mainCol.classList.toggle('is-eli5-mode', opening);
        eli5Btn.className = 'btn btn-sm ' + (opening ? 'btn-amber' : 'btn-outline');
        eli5Btn.textContent = opening ? '🧒 ELI5 Mode ON ✓' : '🧒 ELI5 / आसान भाषा में समझें';
      }
    });

    const lecBtn = U.el('button', {
      type: 'button',
      id: 'ch-2min-audio-btn',
      class: 'btn btn-sm us-btn-emerald',
      text: '▶ 2-Min Audio Summary',
      onClick: () => {
        if (lectureActive) { stopLecture(); return; }
        lectureActive = true;
        lecBtn.textContent = '⏹ Stop Audio Summary';
        lecBtn.className = 'btn btn-sm btn-danger';
        const firstEx = (ch.examples && ch.examples[0]) || { en: 'Practice daily for fluency.', hi: 'रोज़ अभ्यास करें।' };
        const queue = [
          { en: 'Chapter ' + ch.number + ': ' + ch.title.en + '. ' + ((ch.summaryLine && ch.summaryLine.en) || ''), hi: (ch.summaryLine && ch.summaryLine.hi) || ch.title.hi },
          { en: 'Simple idea: ' + eli5Data.en, hi: eli5Data.hi },
          { en: 'Key formula: ' + (ch.formulaQuick || ch.title.en), hi: 'मुख्य पहचान शब्द: ' + (ch.triggers || '') },
          { en: 'Example: ' + firstEx.en, hi: firstEx.hi || '' }
        ];
        let step = 0;
        const playStep = () => {
          if (!lectureActive || !document.body.contains(lecBtn)) { stopLecture(); return; }
          if (step >= queue.length) { stopLecture(); return; }
          const item = queue[step++];
          U.speakBilingual(item.en, item.hi, 'both', {
            rate: 0.92,
            onEnd: () => {
              if (!lectureActive) return;
              lectureTimer = setTimeout(playStep, 550);
            }
          });
        };
        playStep();
      }
    });

    wrap.appendChild(U.el('div', { class: 'ch-easy-action-bar no-print' }, [eli5Btn, lecBtn]));
    wrap.appendChild(eli5Box);

    // 7B. Interactive Visual Mastery Flow Chart (SVG with click-to-explain)
    const chartCard = U.el('div', { class: 'ch-visual-chart-card', id: 'ch-easy-chart-card' });
    chartCard.appendChild(U.el('strong', { style: 'font-size:0.86rem; color:var(--primary); display:block; margin-bottom:6px;', text: '📊 Chapter Mastery Flow Chart (Click any bar / किसी भी बार पर क्लिक करें)' }));
    const chartInfo = U.el('div', { id: 'ch-easy-chart-info', style: 'font-size:0.8rem; color:var(--text-secondary); margin-top:6px; font-weight:600;', text: 'Tap a colored bar above to see your quick study focus in Hindi.' });
    const built = buildChapterChartSvg(ch, 'http://www.w3.org/2000/svg');
    built.svg.querySelectorAll('g[data-chart-step]').forEach((g) => {
      g.addEventListener('click', () => {
        const m = g._meta;
        if (!m) return;
        chartInfo.textContent = '✨ ' + m.label + ' (' + m.val + '% Priority): ' + m.hi;
      });
    });
    chartCard.appendChild(built.svg);
    chartCard.appendChild(chartInfo);
    wrap.appendChild(chartCard);

    // 2. Color-Coded Interactive Formula Builder
    const tmpl = BUILDER_TEMPLATES[stage] || BUILDER_TEMPLATES[0];
    const picked = tmpl.slots.map((sl) => sl.opts[0]);
    const bCard = U.el('div', { class: 'ch-builder-card no-print', id: 'ch-formula-builder' });
    bCard.appendChild(U.el('strong', { style: 'font-size:0.88rem; color:var(--primary); display:block; margin-bottom:8px;', text: '🧩 ' + tmpl.title }));
    const slotRow = U.el('div', { class: 'ch-builder-slots' });
    const outEn = U.el('div', { id: 'ch-builder-out-en', style: 'font-size:1.05rem; font-weight:800; color:var(--text-primary);' });
    const outHi = U.el('div', { id: 'ch-builder-out-hi', lang: 'hi', style: 'font-size:0.9rem; color:var(--text-hindi); margin-top:2px;' });

    function refreshBuilder() {
      let enStr = '';
      let hiStr = '';
      if (typeof tmpl.computeSentence === 'function') {
        const res = tmpl.computeSentence(picked);
        enStr = res.en;
        hiStr = res.hi;
      } else {
        enStr = picked.map((p) => p[0]).join(' ');
        hiStr = picked.map((p) => p[1]).join(' ');
      }
      outEn.textContent = enStr;
      outHi.textContent = hiStr;
    }

    tmpl.slots.forEach((sl, si) => {
      const box = U.el('div', { class: 'ch-builder-slot', style: 'border-top:3px solid ' + sl.color + '; background:' + sl.bg + ';' });
      box.appendChild(U.el('span', { class: 'ch-slot-role', style: 'color:' + sl.color + ';', text: sl.role }));
      const sel = U.el('select', { class: 'ch-slot-select', 'aria-label': sl.role });
      sl.opts.forEach(([en, hi], oi) => {
        sel.appendChild(U.el('option', { value: String(oi), text: en + ' (' + hi + ')' }));
      });
      sel.addEventListener('change', () => {
        picked[si] = sl.opts[Number(sel.value) || 0];
        refreshBuilder();
      });
      box.appendChild(sel);
      slotRow.appendChild(box);
    });
    bCard.appendChild(slotRow);
    bCard.appendChild(U.el('div', { class: 'ch-builder-output' }, [
      U.el('div', { style: 'flex:1 1 auto; min-width:0;' }, [outEn, outHi]),
      U.el('button', { type: 'button', class: 'btn btn-xs btn-primary', text: '🔊 Listen', onClick: () => U.speakBilingual(outEn.textContent, outHi.textContent, 'both', { rate: 0.92 }) })
    ]));
    refreshBuilder();
    wrap.appendChild(bCard);

    // 3. Side-by-Side "गलत बनाम सही" Matrix + Yellow Exam Trap Alert
    const traps = getChapterTraps(ch);
    const trapCard = U.el('div', { class: 'ch-trap-matrix-card', id: 'ch-wrong-right-matrix' });
    trapCard.appendChild(U.el('strong', { style: 'font-size:0.88rem; color:var(--text-primary); display:block; margin-bottom:8px;', text: '⚖️ गलत बनाम सही (Side-by-Side Error Chart) & Exam Trap' }));
    const mGrid = U.el('div', { class: 'ch-trap-grid' });
    traps.forEach(([bad, good, why]) => {
      mGrid.appendChild(U.el('div', { class: 'ch-trap-row' }, [
        U.el('span', { class: 'ch-trap-bad', text: '❌ ' + bad }),
        U.el('span', { class: 'ch-trap-good', text: '✅ ' + good }),
        why ? U.el('span', { class: 'ch-trap-why', lang: 'hi', text: 'क्यों? ' + why }) : null
      ].filter(Boolean)));
    });
    trapCard.appendChild(mGrid);
    trapCard.appendChild(U.el('div', { class: 'ch-exam-trap-alert' }, [
      U.el('strong', { text: '⚠️ Exam Trap Alert (SSC / Banking / Board): ' }),
      U.el('span', { lang: 'hi', text: 'हमेशा पहचान शब्द (' + (ch.triggers || ch.title.en) + ') जाँचें और केवल शब्द देखकर नहीं बल्कि नियम के अनुसार विकल्प चुनें।' })
    ]));
    wrap.appendChild(trapCard);

    // 7C. 3-Line Highlighted Mini Story
    const firstExObj = (ch.examples && ch.examples[0]) || { en: 'I practice English every day.', hi: 'मैं रोज़ अंग्रेज़ी का अभ्यास करता हूँ।' };
    const storyCard = U.el('div', { class: 'ch-mini-story-card', id: 'ch-mini-story' }, [
      U.el('strong', { style: 'font-size:0.84rem; color:#7C3AED; display:block; margin-bottom:4px;', text: '📖 3-Line Real-Life Mini Story (नियम का जीवंत प्रयोग)' }),
      U.el('div', { style: 'font-size:0.88rem; line-height:1.65;' }, [
        document.createTextNode('1. Yesterday Aarav opened '),
        U.el('mark', { class: 'ch-rule-mark', text: ch.title.en }),
        document.createTextNode(' with a smile.'),
        document.createElement('br'),
        document.createTextNode('2. He said aloud: '),
        U.el('mark', { class: 'ch-rule-mark', text: firstExObj.en }),
        document.createElement('br'),
        U.el('span', { lang: 'hi', style: 'color:var(--text-secondary);', text: '3. (हिंदी अर्थ): "' + (firstExObj.hi || (ch.summaryLine && ch.summaryLine.hi) || 'अभ्यास से आत्मविश्वास बढ़ता है।') + '"' })
      ])
    ]);
    wrap.appendChild(storyCard);

    // 6. Inline "क्या मुझे समझ आ गया?" Concept Checklist + Quick Personal Trick Box
    const checkKey = 'gs_ch_checklist_' + ch.id;
    let savedChecks = {};
    try { savedChecks = JSON.parse(localStorage.getItem(checkKey) || '{}') || {}; } catch (_) {}
    const checkItems = [
      'I understand the core meaning of ' + ch.title.en + ' (मुख्य भाव समझ आया)',
      'I can recall the formula / signal words (सूत्र व पहचान याद हैं)',
      'I can avoid the Wrong ❌ vs Right ✅ trap (गलतियाँ पकड़ सकता हूँ)',
      'I spoke at least 3 examples aloud today (3 उदाहरण बोलकर पढ़े)'
    ];
    const checkCard = U.el('div', { class: 'ch-checklist-card no-print', id: 'ch-concept-checklist' });
    const countLbl = U.el('span', { class: 'badge badge-primary', text: '0 / 4' });
    const syncCount = () => {
      const n = checkItems.filter((_, i) => Boolean(savedChecks[i])).length;
      countLbl.textContent = n + ' / ' + checkItems.length + (n === checkItems.length ? ' ✓' : '');
    };
    checkCard.appendChild(U.el('div', { style: 'display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;' }, [
      U.el('strong', { style: 'font-size:0.86rem;', text: '✅ Self-Check: क्या मुझे यह समझ आ गया?' }),
      countLbl
    ]));
    checkItems.forEach((lbl, idx) => {
      const cb = U.el('input', { type: 'checkbox', checked: savedChecks[idx] ? 'checked' : undefined });
      cb.checked = Boolean(savedChecks[idx]);
      cb.addEventListener('change', () => {
        savedChecks[idx] = cb.checked;
        try { localStorage.setItem(checkKey, JSON.stringify(savedChecks)); } catch (_) {}
        syncCount();
      });
      checkCard.appendChild(U.el('label', { class: 'ch-check-row' }, [cb, U.el('span', { text: lbl })]));
    });
    syncCount();

    // Quick Personal Trick / Note box synced with GrammarProgress
    const existingNote = (global.GrammarProgress && global.GrammarProgress.getNote) ? global.GrammarProgress.getNote(ch.id) : { text: '', color: 'yellow' };
    const quickTa = U.el('textarea', {
      id: 'ch-quick-personal-note',
      class: 'input-field',
      rows: '2',
      placeholder: 'My Own Trick / मेरी अपनी ट्रिक यहाँ लिखें (auto-saved with chapter notes)...',
      style: 'margin-top:8px; font-size:0.84rem;'
    });
    quickTa.value = (existingNote && existingNote.text) || '';
    const saveQuickBtn = U.el('button', {
      type: 'button',
      id: 'ch-quick-note-save-btn',
      class: 'btn btn-xs btn-primary',
      style: 'margin-top:6px;',
      text: '💾 Save My Trick / ट्रिक सहेजें',
      onClick: () => {
        if (global.GrammarProgress && global.GrammarProgress.saveNote) {
          global.GrammarProgress.saveNote(ch.id, quickTa.value, (existingNote && existingNote.color) || 'yellow');
          U.toast('Personal trick saved! / आपकी ट्रिक सहेजी गई!', 'success');
        }
      }
    });
    checkCard.appendChild(quickTa);
    checkCard.appendChild(saveQuickBtn);
    wrap.appendChild(checkCard);

    return wrap;
  }

  global.GrammarChapterEasyAids = {
    renderEasyLearningSuite
  };
})(window);
