/* ==========================================================================
   GrammarSimulator Studio v3.2.0 — PDF-Style Zero-to-Master: Stage 3
   11 Chapters (Ch 40–50): Phrases, Clauses, Transformation, Emphasis,
   Parallelism & Punctuation in Depth — Easy Devanagari Hindi + English.
   Single source of truth; throws error on duplicate IDs.
   ========================================================================== */
(function (global) {
  'use strict';
  global.GrammarData = global.GrammarData || {};
  const byId = global.GrammarData.pdfLessonsById = global.GrammarData.pdfLessonsById || {};

  function add(ch) {
    if (byId[ch.id]) throw new Error('Duplicate PDF lesson id: ' + ch.id);
    byId[ch.id] = ch;
  }

  add({
    id: 'ch-40-phrases', chapterId: 40, level: 'Intermediate',
    titleEn: 'Phrases (Word Groups Without Finite Verb)',
    titleHi: 'वाक्यांश — शब्दों के अर्थपूर्ण समूह (जिनमें Subject+Verb जोड़ी नहीं होती)',
    prerequisites: ['Ch 6', 'Ch 20'],
    learningObjectives: [
      'Noun, Verb, Adjective, Adverb और Prepositional Phrase पहचानना।',
      'Phrase और Clause के बीच का असली अंतर एक नज़र में पकड़ना।'
    ],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'What Is a Phrase?', titleHi: 'वाक्यांश क्या है?',
        content: {
          en: 'A phrase is a small team of words that works like one part of speech and has NO finite Subject + Verb pair.',
          hi: 'Phrase (वाक्यांश) ऐसे शब्दों का छोटा समूह है जो मिलकर एक शब्द जैसा काम करता है — पर इसमें "कर्ता + मुख्य क्रिया" (Subject + Finite Verb) की पूरी जोड़ी नहीं होती।',
          examples: [
            { en: 'in the morning (Prepositional Phrase)', hi: 'सुबह में — समय बता रहा है, क्रिया नहीं है।' },
            { en: 'the red brick house (Noun Phrase)', hi: 'लाल ईंटों वाला घर — पूरा एक संज्ञा जैसा काम करता है।' },
            { en: 'very carefully (Adverb Phrase)', hi: 'बहुत सावधानी से — क्रिया का तरीका बताता है।' }
          ],
          takeawayHi: 'Phrase हमेशा वाक्य का टुकड़ा होता है; यह अकेला पूरा वाक्य नहीं बन सकता।'
        } },
      { type: 'cards', num: '2', titleEn: '5 Common Phrase Types', titleHi: '5 प्रमुख वाक्यांश प्रकार',
        content: { items: [
          { num: 'NP', tone: 'emerald', titleEn: 'Noun Phrase', titleHi: 'संज्ञा वाक्यांश', descHi: 'Subject या Object बनता है।', exampleEn: 'A glass of cold water' },
          { num: 'VP', tone: 'sky', titleEn: 'Verb Phrase', titleHi: 'क्रिया वाक्यांश', descHi: 'Helping + Main Verb की टीम।', exampleEn: 'has been working' },
          { num: 'Adj', tone: 'amber', titleEn: 'Adjective Phrase', titleHi: 'विशेषण वाक्यांश', descHi: 'Noun की विशेषता बताता है।', exampleEn: 'full of energy' },
          { num: 'Adv', tone: 'rose', titleEn: 'Adverb Phrase', titleHi: 'क्रियाविशेषण वाक्यांश', descHi: 'कब / कहाँ / कैसे बताए।', exampleEn: 'with great patience' }
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Phrase vs Clause', titleHi: 'सबसे ज़रूरी अंतर',
        content: {
          ruleHi: 'अगर समूह में Subject + Finite Verb हो तो वह Clause है, वरना वह Phrase है।',
          wrong: '"on the wooden table" is a Clause.',
          right: '"on the wooden table" is a Prepositional Phrase.',
          whyHi: 'इसमें कोई Subject या Finite Verb नहीं है; बस Preposition + Noun Phrase है।'
        } },
      { type: 'fillBlank', num: '4', titleEn: 'Quick Practice', titleHi: 'खाली स्थान भरें',
        content: { items: [
          { en: 'She sat ___ the quiet corner. (in / because)', hi: 'Prepositional phrase बनाने के लिए उपयुक्त शब्द लिखें।', answer: 'in' },
          { en: 'Does a phrase contain a Subject + Finite Verb? (yes / no)', hi: 'हाँ या ना लिखें।', answer: 'no' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"under the blue sky" क्या है?', options: ['Phrase', 'Full Sentence'], answer: 0, whyHi: 'इसमें कोई क्रिया नहीं है, इसलिए यह Prepositional Phrase है।' }],
      intermediate: [{ q: '"The boy with curly hair won." में "with curly hair" कौन-सा Phrase है?', options: ['Adjective Phrase', 'Verb Phrase'], answer: 0, whyHi: 'यह "boy" (Noun) की पहचान/विशेषता बता रहा है।' }],
      advanced: [{ q: '"Running in the park daily keeps him fit." में Subject क्या है?', options: ['the park', 'Running in the park daily'], answer: 1, whyHi: 'पूरा Gerund Noun Phrase मिलकर Subject का काम कर रहा है।' }]
    },
    summary: { en: 'A phrase is a team of words acting as one unit without a Subject + finite Verb pair.', hi: 'Phrase शब्दों का ऐसा समूह है जिसमें Subject + मुख्य क्रिया की जोड़ी नहीं होती।', nextHi: 'अगला पाठ: Ch 41 (Clauses: Introduction)!' }
  });

  add({
    id: 'ch-41-clauses-intro', chapterId: 41, level: 'Intermediate',
    titleEn: 'Clauses: Independent vs Dependent',
    titleHi: 'उपवाक्य — आज़ाद (Independent) बनाम आश्रित (Dependent) उपवाक्य',
    prerequisites: ['Ch 40', 'Ch 23'],
    learningObjectives: [
      'हर Clause में Subject + Finite Verb खोजकर पहचानना।',
      'Independent (Main) और Dependent (Subordinate) Clause को अलग करना।'
    ],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'Clause = Mini Sentence', titleHi: 'उपवाक्य = छोटा वाक्य',
        content: {
          en: 'A clause always contains its own Subject + Finite Verb. Some clauses stand alone; others need support.',
          hi: 'Clause (उपवाक्य) के पास हमेशा अपना Subject और Finite Verb होता है। आज़ाद उपवाक्य अकेले पूरा अर्थ देता है, जबकि आश्रित उपवाक्य (because / when / if से शुरू) अधूरा लगता है।',
          examples: [
            { en: 'Independent: I stayed home.', hi: 'मैं घर पर रहा। (पूरा अर्थ ✓)' },
            { en: 'Dependent: because it was raining.', hi: 'क्योंकि बारिश हो रही थी। (अधूरा — आगे क्या हुआ?)' }
          ],
          takeawayHi: 'दोनों को जोड़ने पर पूरा वाक्य बनता है: I stayed home because it was raining.'
        } },
      { type: 'table', num: '2', titleEn: 'Independent vs Dependent', titleHi: 'तुलना तालिका',
        content: { headers: ['Type', 'Starts With', 'Standalone?', 'Example'], rows: [
          ['Independent (Main)', 'Subject', 'Yes ✓', 'We started early.'],
          ['Dependent (Subordinate)', 'because, when, if, that, who', 'No ✗', 'when the train arrived']
        ] } },
      { type: 'errorDetect', num: '3', titleEn: 'Fix the Fragment Error', titleHi: 'अधूरा वाक्य सुधारें',
        content: { items: [
          { wrong: 'Because I was tired. I slept early.', correct: 'Because I was tired, I slept early.', whyHi: 'Dependent Clause को अकेले Full Stop से नहीं काटते; इसे Main Clause से कॉमा लगाकर जोड़ें।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"If you work hard" कौन-सा Clause है?', options: ['Independent', 'Dependent'], answer: 1, whyHi: '"If" से शुरू होने वाला भाग अकेले पूरा अर्थ नहीं देता।' }],
      intermediate: [{ q: 'एक Clause में क्या होना अनिवार्य है?', options: ['Adjective + Noun', 'Subject + Finite Verb'], answer: 1, whyHi: 'Clause की मुख्य पहचान Subject + Finite Verb है।' }],
      advanced: [{ q: '"She smiled although she was nervous." में कितने Clauses हैं?', options: ['1', '2'], answer: 1, whyHi: '1) She smiled (Main) + 2) although she was nervous (Subordinate)।' }]
    },
    summary: { en: 'Every clause has Subject + Verb; independent clauses stand alone, dependent clauses lean on main clauses.', hi: 'हर Clause में Subject+Verb होता है। Independent अकेले पूरा है; Dependent को सहारा चाहिए।', nextHi: 'अगला पाठ: Ch 42 (Noun Clauses)!' }
  });

  add({
    id: 'ch-42-noun-clauses', chapterId: 42, level: 'Intermediate',
    titleEn: 'Noun Clauses',
    titleHi: 'संज्ञा उपवाक्य — जो पूरा वाक्य मिलकर "क्या?" का जवाब दे',
    prerequisites: ['Ch 41'],
    learningObjectives: ['that / what / whether / why से शुरू होने वाले Noun Clause को पहचानना।'],
    sections: [
      { type: 'memoryTrick', num: '1', titleEn: 'The "IT" Replacement Test', titleHi: '"IT" रखकर जाँचने की ट्रिक',
        content: { lines: [
          'अगर पूरे उपवाक्य की जगह "IT" या "something" रखने पर वाक्य सही लगे, तो वह Noun Clause है!',
          'Example: I know [that you are honest]. → I know [IT]. ✓',
          'हिंदी में अक्सर "कि ..." या "जो कुछ ..." जैसा अर्थ आता है।'
        ] } },
      { type: 'table', num: '2', titleEn: 'Roles of Noun Clauses', titleHi: 'Noun Clause के 3 काम',
        content: { headers: ['Role', 'Example', 'हिंदी अर्थ'], rows: [
          ['Subject', 'What you said is true.', 'जो तुमने कहा वह सच है।'],
          ['Object', 'She believes that practice works.', 'वह मानती है कि अभ्यास काम करता है।'],
          ['Complement', 'The truth is that he tried.', 'सच यह है कि उसने कोशिश की।']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Statement Word Order Inside Clause', titleHi: 'प्रश्न जैसा क्रम नहीं लगाएँ',
        content: {
          ruleHi: 'Noun Clause के अंदर Subject हमेशा Helping Verb से पहले आता है।',
          wrong: 'I do not know where does she live.',
          right: 'I do not know where she lives.',
          whyHi: 'यह मुख्य प्रश्न नहीं, बल्कि Noun Clause (Object) है।'
        } }
    ],
    quiz: {
      beginner: [{ q: '"I know ___ you like music." में सही जोड़ने वाला शब्द क्या है?', options: ['that', 'but'], answer: 0, whyHi: '"I know that..." पूरा Noun Clause बनाता है।' }],
      intermediate: [{ q: 'सही वाक्य चुनें:', options: ['Tell me what is your name.', 'Tell me what your name is.'], answer: 1, whyHi: 'Embedded clause में सामान्य Subject + Verb क्रम रहता है।' }],
      advanced: [{ q: '"Whether he comes or not does not matter." में Noun Clause की भूमिका क्या है?', options: ['Subject', 'Object'], answer: 0, whyHi: 'पूरा उपवाक्य "does not matter" क्रिया का Subject है।' }]
    },
    summary: { en: 'Noun clauses answer "what?" and pass the "IT" replacement test while keeping statement word order.', hi: 'Noun Clause "क्या?" का जवाब देता है और इसमें सामान्य Subject+Verb क्रम रहता है।', nextHi: 'अगला पाठ: Ch 43 (Relative Clauses)!' }
  });

  add({
    id: 'ch-43-relative-clauses', chapterId: 43, level: 'Intermediate',
    titleEn: 'Adjective / Relative Clauses',
    titleHi: 'विशेषण / संबंधवाचक उपवाक्य (who · which · that · whose · where)',
    prerequisites: ['Ch 9', 'Ch 41'],
    learningObjectives: ['who, whom, whose, which, that और where का सही चुनाव करना।', 'Defining और Non-defining (कॉमा वाले) Clause का अंतर जानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Relative Pronoun Guide', titleHi: 'कब कौन-सा शब्द लगाएँ?',
        content: { headers: ['Word', 'Use For', 'Example'], rows: [
          ['who / that', 'Person (Subject)', 'The girl who called you is my sister.'],
          ['whom', 'Person (Object, formal)', 'The student whom we praised won.'],
          ['whose', 'Possession (किसका)', 'The boy whose bag was lost cried.'],
          ['which / that', 'Thing / Animal', 'The book which I bought is useful.'],
          ['where', 'Place', 'The school where I studied is big.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Commas Change Meaning!', titleHi: 'कॉमा से अर्थ बदलता है',
        content: {
          ruleHi: 'Non-defining (अतिरिक्त जानकारी) Clause में कॉमा लगता है और "that" नहीं लगता।',
          wrong: 'My mother, that lives in Jaipur, is visiting.',
          right: 'My mother, who lives in Jaipur, is visiting.',
          whyHi: 'दो कॉमा के बीच अतिरिक्त जानकारी में "who/which" आता है, "that" नहीं।'
        } },
      { type: 'arrangeGame', num: '3', titleEn: 'Build the Relative Sentence', titleHi: 'शब्द जोड़कर वाक्य बनाएँ',
        content: { promptHi: 'वह आदमी जिसने मेरी मदद की, दयालु है।', words: ['The', 'man', 'who', 'helped', 'me', 'is', 'kind.'], answer: 'The man who helped me is kind.' } }
    ],
    quiz: {
      beginner: [{ q: '"The pen ___ is on the desk is mine."', options: ['who', 'which'], answer: 1, whyHi: 'pen वस्तु है, इसलिए which/that लगेगा।' }],
      intermediate: [{ q: '"The girl ___ brother is a pilot joined us."', options: ['whose', 'who'], answer: 0, whyHi: 'यहाँ "जिसका भाई" (अधिकार/संबंध) का भाव है।' }],
      advanced: [{ q: 'कॉमा के बीच Non-defining Clause में किस शब्द का प्रयोग नहीं होता?', options: ['which', 'that'], answer: 1, whyHi: 'Non-defining Clause में "that" वर्जित है।' }]
    },
    summary: { en: 'Use who/whose for people, which for things, where for places, and avoid "that" inside commas.', hi: 'व्यक्ति के लिए who/whose, वस्तु के लिए which और स्थान के लिए where लगाएँ। कॉमा के बीच "that" नहीं आता।', nextHi: 'अगला पाठ: Ch 44 (Adverbial Clauses)!' }
  });

  add({
    id: 'ch-44-adverbial-clauses', chapterId: 44, level: 'Intermediate',
    titleEn: 'Adverbial Clauses',
    titleHi: 'क्रियाविशेषण उपवाक्य — समय, कारण, शर्त, विरोध और परिणाम',
    prerequisites: ['Ch 13', 'Ch 41'],
    learningObjectives: ['कब, क्यों, किस शर्त पर और कैसे बताने वाले उपवाक्य पहचानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '6 Main Adverbial Types', titleHi: '6 प्रमुख प्रकार',
        content: { headers: ['Meaning', 'Connectors', 'Example'], rows: [
          ['Time (समय)', 'when, while, before, after, until', 'Call me when you reach home.'],
          ['Reason (कारण)', 'because, since, as', 'I rested because I was tired.'],
          ['Contrast (विरोध)', 'although, though, even though', 'Although it rained, we played.'],
          ['Condition (शर्त)', 'if, unless, provided that', 'Unless you hurry, you will miss it.'],
          ['Purpose (उद्देश्य)', 'so that, in order that', 'Speak loudly so that all can hear.'],
          ['Result (परिणाम)', 'so...that, such...that', 'He was so happy that he jumped.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'No "but" After "although"', titleHi: 'Exam का सबसे मशहूर Trap',
        content: {
          ruleHi: 'Although/Though के साथ "but" नहीं बल्कि "yet" या केवल कॉमा (,) लगाएँ।',
          wrong: 'Although he is rich, but he is humble.',
          right: 'Although he is rich, he is humble.',
          whyHi: 'दोनों शब्द विरोध दिखाते हैं; एक साथ लगाना दोहराव (double connector error) है।'
        } }
    ],
    quiz: {
      beginner: [{ q: '"___ it was cold, we went for a walk."', options: ['Although', 'Because'], answer: 0, whyHi: 'ठंड होने के बावजूद टहलना = विरोध (Although)।' }],
      intermediate: [{ q: 'सही वाक्य चुनें:', options: ['Unless you don\'t try, you fail.', 'Unless you try, you fail.'], answer: 1, whyHi: 'unless में "not" पहले से छिपा होता है।' }],
      advanced: [{ q: '"Call me when you will arrive." में क्या गलती है?', options: ['will हटाएँ → arrive', 'me की जगह I'], answer: 0, whyHi: 'Future Time Clause में "when/before/after" के साथ Present Simple आता है।' }]
    },
    summary: { en: 'Adverbial clauses answer when/why/if/contrast; drop "but" after although and drop "will" in time clauses.', hi: 'Adverbial Clause समय/कारण/शर्त/विरोध बताता है। Although के साथ but नहीं, और when वाले भाग में will नहीं लगता।', nextHi: 'अगला पाठ: Ch 45 (Reduced Clauses)!' }
  });

  add({
    id: 'ch-45-reduced-clauses', chapterId: 45, level: 'Upper-Intermediate',
    titleEn: 'Reduced & Non-finite Clauses',
    titleHi: 'संक्षिप्त उपवाक्य — बिना Subject/Verb दोहराए छोटा व स्मार्ट वाक्य',
    prerequisites: ['Ch 32', 'Ch 43', 'Ch 44'],
    learningObjectives: ['V-ing, V3 और To-infinitive से लंबे वाक्यों को संक्षिप्त करना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'How Clauses Shrink Cleanly', titleHi: 'लंबे से छोटा रूप',
        content: { headers: ['Full Clause', 'Reduced Clause', 'Pattern'], rows: [
          ['The man who is standing there is Ravi.', 'The man standing there is Ravi.', 'Active → V-ing'],
          ['The book which was written in 1990 is rare.', 'The book written in 1990 is rare.', 'Passive → V3'],
          ['After she finished work, she left.', 'Having finished work, she left.', 'Earlier action → Having + V3']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Watch Dangling Participles!', titleHi: 'दोनों का Subject एक होना चाहिए',
        content: {
          ruleHi: 'संक्षिप्त शुरुआत के तुरंत बाद उसी काम को करने वाला सही Subject रखें।',
          wrong: 'Walking down the road, a tree fell on him.',
          right: 'While he was walking down the road, a tree fell on him.',
          whyHi: 'गलत वाक्य में ऐसा लगता है जैसे "पेड़ सड़क पर टहल रहा था"!'
        } }
    ],
    quiz: {
      beginner: [{ q: '"The girl ___ near the window is reading."', options: ['sitting', 'sat'], answer: 0, whyHi: 'खुद बैठने वाली (Active) → V-ing (sitting)।' }],
      intermediate: [{ q: '"The letters ___ yesterday arrived today."', options: ['posting', 'posted'], answer: 1, whyHi: 'चिट्ठी भेजी गई (Passive) → V3 (posted)।' }],
      advanced: [{ q: 'दोनों में से कौन-सा वाक्य स्पष्ट है?', options: ['Opening the door, the cat jumped out.', 'When I opened the door, the cat jumped out.'], answer: 1, whyHi: 'दरवाज़ा मैंने खोला, बिल्ली ने नहीं — Subject स्पष्ट रखें।' }]
    },
    summary: { en: 'Reduce active clauses to V-ing, passive clauses to V3, and keep the main subject clearly matched.', hi: 'Active छोटा होकर V-ing और Passive छोटा होकर V3 बनता है; Subject का मेल हमेशा साफ़ रखें।', nextHi: 'अगला पाठ: Ch 46 (Coordination & Subordination)!' }
  });

  add({
    id: 'ch-46-coordination-subordination', chapterId: 46, level: 'Upper-Intermediate',
    titleEn: 'Coordination & Subordination',
    titleHi: 'समन्वय (बराबरी का जोड़) और अधीनता (मुख्य + आश्रित जोड़)',
    prerequisites: ['Ch 18', 'Ch 23', 'Ch 41'],
    learningObjectives: ['FANBOYS से Compound और Subordinators से Complex वाक्य कुशलतापूर्वक बनाना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'Two Ways to Connect Ideas', titleHi: 'विचार जोड़ने के 2 तरीके',
        content: { items: [
          { num: '=', tone: 'sky', titleEn: 'Coordination (Compound)', titleHi: 'बराबर दर्जे के 2 वाक्य', descHi: 'FANBOYS (for, and, nor, but, or, yet, so) से जोड़ते हैं।', exampleEn: 'I studied hard, and I passed.' },
          { num: '>', tone: 'emerald', titleEn: 'Subordination (Complex)', titleHi: '1 मुख्य + 1 आश्रित वाक्य', descHi: 'because, although, if, when से महत्व स्पष्ट करते हैं।', exampleEn: 'Because I studied hard, I passed.' }
        ] } },
      { type: 'clues', num: '2', titleEn: 'FANBOYS Formula', titleHi: 'याद रखने का कोड',
        content: { endings: ['For (क्योंकि)', 'And (और)', 'Nor (न ही)', 'But (लेकिन)', 'Or (या)', 'Yet (फिर भी)', 'So (इसलिए)'], exceptionHi: 'दो पूरे वाक्यों को अकेले कॉमा (,) से जोड़ना Comma Splice गलती है।' } }
    ],
    quiz: {
      beginner: [{ q: 'FANBOYS में "Y" का अर्थ क्या है?', options: ['Yesterday', 'Yet'], answer: 1, whyHi: 'Yet = फिर भी।' }],
      intermediate: [{ q: 'कौन-सा वाक्य Comma Splice गलती है?', options: ['I ran, I missed the bus.', 'I ran, yet I missed the bus.'], answer: 0, whyHi: 'दो आज़ाद वाक्यों को बिना conjunction/semicolon सिर्फ कॉमा से नहीं जोड़ते।' }],
      advanced: [{ q: 'एक मुख्य विचार को ज़्यादा ज़ोर देने के लिए क्या बेहतर है?', options: ['Subordination', 'Random simple list'], answer: 0, whyHi: 'Subordination से कारण/शर्त/मुख्य बिंदु साफ़ उभरता है।' }]
    },
    summary: { en: 'Coordinate equal ideas with FANBOYS; subordinate supporting ideas with because/although/when/if.', hi: 'बराबर विचारों के लिए FANBOYS और मुख्य-गौण संबंध के लिए Subordinators चुनें।', nextHi: 'अगला पाठ: Ch 47 (Sentence Transformation)!' }
  });

  add({
    id: 'ch-47-sentence-transformation', chapterId: 47, level: 'Upper-Intermediate',
    titleEn: 'Sentence Transformation',
    titleHi: 'वाक्य रूपांतरण — अर्थ वही रहे, ढाँचा बदल जाए (Board & SSC Special)',
    prerequisites: ['Ch 35', 'Ch 36', 'Ch 39', 'Ch 46'],
    learningObjectives: ['too...to → so...that, Simple ↔ Compound ↔ Complex और Affirmative ↔ Negative बदलना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'High-Frequency Exam Conversions', titleHi: 'परीक्षा के 5 सबसे ज़्यादा पूछे जाने वाले बदलाव',
        content: { headers: ['Original', 'Transformed (Same Meaning)'], rows: [
          ['He is too weak to walk.', 'He is so weak that he cannot walk.'],
          ['As soon as I arrived, it rained.', 'No sooner did I arrive than it rained.'],
          ['Only God knows the truth.', 'None but God knows the truth.'],
          ['She is always polite.', 'She is never rude.'],
          ['In spite of rain, they played.', 'Although it rained, they played.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: '"No sooner" Takes "did" + "than"', titleHi: 'जब-तब वाली सबसे आम गलती',
        content: {
          ruleHi: 'No sooner के बाद "than" आता है (when या then नहीं) और पहली क्रिया inversion लेती है।',
          wrong: 'No sooner he saw me when he ran.',
          right: 'No sooner did he see me than he ran.',
          whyHi: 'No sooner...than निश्चित जोड़ी है।'
        } }
    ],
    quiz: {
      beginner: [{ q: '"He is too busy to talk." = ?', options: ['He is so busy that he cannot talk.', 'He is very busy to talk.'], answer: 0, whyHi: 'too...to का सही अर्थ so...that...cannot है।' }],
      intermediate: [{ q: '"No sooner had the bell rung ___ students left."', options: ['when', 'than'], answer: 1, whyHi: 'No sooner के साथ हमेशा than लगता है।' }],
      advanced: [{ q: '"Every mother loves her child." का Negative (बिना अर्थ बदले) क्या होगा?', options: ['No mother hates her child.', 'There is no mother who does not love her child.'], answer: 1, whyHi: 'अर्थ-संरक्षण रूपांतरण में "There is no...who does not..." सटीक है।' }]
    },
    summary: { en: 'Transformation changes grammar structure while protecting 100% of the original meaning.', hi: 'वाक्य रूपांतरण में रूप बदलता है, लेकिन असली अर्थ बिल्कुल नहीं बदलता।', nextHi: 'अगला पाठ: Ch 48 (Ellipsis & Emphasis)!' }
  });

  add({
    id: 'ch-48-ellipsis-emphasis', chapterId: 48, level: 'Upper-Intermediate–Advanced',
    titleEn: 'Ellipsis, Substitution & Emphasis',
    titleHi: 'लोप, प्रतिस्थापन और ज़ोर देना (Clefts · Inversion · Do-Support)',
    prerequisites: ['Ch 47'],
    learningObjectives: ['दोहराव घटाने के लिए Ellipsis व do/one/so और ज़ोर देने के लिए It is... / Never have I... सीखना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '3 Power Tools for Natural Fluency', titleHi: 'प्रभावशाली अंग्रेज़ी के 3 तरीके',
        content: { items: [
          { num: '1', tone: 'emerald', titleEn: 'Ellipsis (छोड़ना)', titleHi: 'स्पष्ट शब्द दोबारा न कहना', descHi: 'समझे हुए शब्द हटाना।', exampleEn: 'I like tea, and she [likes] coffee.' },
          { num: '2', tone: 'sky', titleEn: 'Substitution (बदले में रखना)', titleHi: 'one / ones / do / so का उपयोग', descHi: 'बार-बार वही संज्ञा/क्रिया न बोलें।', exampleEn: 'I need a pen. Do you have one?' },
          { num: '3', tone: 'amber', titleEn: 'Emphasis (ज़ोर देना)', titleHi: 'Cleft व Inversion', descHi: 'खास हिस्से को हाइलाइट करें।', exampleEn: 'It was Riya who solved it.' }
        ] } },
      { type: 'stepAnalysis', num: '2', titleEn: 'Negative Inversion Spotlight', titleHi: 'ज़ोर के लिए Helping Verb आगे लाना',
        content: { sentence: 'Never have I seen such clarity.', steps: [
          { label: 'Normal Order', answer: 'I have never seen such clarity.', noteHi: 'सामान्य वाक्य।' },
          { label: 'Front Negative', answer: 'Never', noteHi: 'ज़ोर देने को सबसे आगे लाया।' },
          { label: 'Invert Aux + Subj', answer: 'have I', noteHi: 'प्रश्न जैसा क्रम बनता है (पर ? नहीं लगता)।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"I wanted a blue shirt, so I bought a red ___."', options: ['one', 'do'], answer: 0, whyHi: 'एकवचन Noun (shirt) के बदले "one" आता है।' }],
      intermediate: [{ q: '"___ was my teacher who inspired me."', options: ['It', 'There'], answer: 0, whyHi: 'Cleft emphasis वाक्य "It is/was ... who/that" से बनते हैं।' }],
      advanced: [{ q: 'सही Inversion वाक्य चुनें:', options: ['Rarely he makes a mistake.', 'Rarely does he make a mistake.'], answer: 1, whyHi: 'Rarely/Seldom/Never आगे आने पर Auxiliary Verb Subject से पहले आता है।' }]
    },
    summary: { en: 'Cut repetition with ellipsis/substitution (one, so, do) and spotlight key points with clefts and inversion.', hi: 'दोहराव घटाने को one/so/do और बात पर ज़ोर देने को It was... व Never have I... सीखें।', nextHi: 'अगला पाठ: Ch 49 (Parallelism & Modifiers)!' }
  });

  add({
    id: 'ch-49-parallelism-modifiers', chapterId: 49, level: 'Upper-Intermediate–Advanced',
    titleEn: 'Parallelism & Modifier Placement',
    titleHi: 'समांतरता (एक जैसा रूप) और विशेषक की सही जगह',
    prerequisites: ['Ch 45', 'Ch 46'],
    learningObjectives: ['सूचियों में व्याकरण का एकसमान रूप रखना और Misplaced/Dangling Modifiers हटाना।'],
    sections: [
      { type: 'goldenRule', num: '1', titleEn: 'Keep List Items in the Same Shape', titleHi: 'सूची के हर शब्द का एक-सा रूप',
        content: {
          ruleHi: 'and / or / both...and से जुड़े शब्दों का व्याकरण रूप (Noun / V-ing / to-V) समान रखें।',
          wrong: 'I like reading, writing, and to swim.',
          right: 'I like reading, writing, and swimming.',
          whyHi: 'तीनों Gerund (V-ing) होने से वाक्य साफ़ और लयबद्ध बनता है।'
        } },
      { type: 'errorDetect', num: '2', titleEn: 'Fix Misplaced Modifiers', titleHi: 'भ्रम पैदा करने वाले विशेषक ठीक करें',
        content: { items: [
          { wrong: 'He almost ate all the apples.', correct: 'He ate almost all the apples.', whyHi: '"almost" जिस शब्द को सीमित करे, ठीक उसी के पहले रखो।' },
          { wrong: 'She saw a dog driving a car.', correct: 'While driving a car, she saw a dog.', whyHi: 'वरना ऐसा लगता है जैसे कुत्ता कार चला रहा था!' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'सही समांतर वाक्य चुनें:', options: ['He is honest, kind, and works hard.', 'He is honest, kind, and hardworking.'], answer: 1, whyHi: 'तीनों Adjective होने से Parallelism सही रहता है।' }],
      intermediate: [{ q: '"Not only ___ smart but also polite."', options: ['is she', 'she is'], answer: 0, whyHi: 'Not only आगे हो या balanced हो — दोनों जोड़े समान संरचना में रहें।' }],
      advanced: [{ q: '"Only" को "₹500" के पहले क्यों रखते हैं?', options: ['ताकि स्पष्ट हो कि कीमत सिर्फ ₹500 है', 'केवल सजावट के लिए'], answer: 0, whyHi: 'Only का स्थान वाक्य का पूरा अर्थ बदल देता है।' }]
    },
    summary: { en: 'Match grammar forms across lists (Parallelism) and place modifiers right beside what they describe.', hi: 'सूची के सभी भाग एक ही रूप में रखें और only/almost जैसे शब्दों को सही शब्द के ठीक पास रखें।', nextHi: 'अगला पाठ: Ch 50 (Punctuation in Depth)!' }
  });

  add({
    id: 'ch-50-punctuation', chapterId: 50, level: 'Intermediate–Advanced',
    titleEn: 'Punctuation & Capitalisation in Depth',
    titleHi: 'विराम चिह्न और बड़े अक्षर — कॉमा, अपॉस्ट्रॉफ़ी, कोटेशन, सेमीकोलन',
    prerequisites: ['Ch 22', 'Ch 41'],
    learningObjectives: [
      'Comma, Apostrophe (it\'s बनाम its), Quotation Marks, Semicolon और Colon का सटीक उपयोग।',
      'वाक्य में Capital Letter कहाँ अनिवार्य है यह जानना।'
    ],
    sections: [
      { type: 'table', num: '1', titleEn: 'Essential Punctuation Marks', titleHi: 'प्रमुख विराम चिह्नों का उपयोग',
        content: { headers: ['Mark', 'Main Job', 'Example'], rows: [
          ['. Full stop', 'सामान्य वाक्य समाप्त', 'I love learning.'],
          [', Comma', 'सूची, ठहराव, Clause अलग करना', 'After lunch, we resumed.'],
          ['\' Apostrophe', 'संक्षिप्त रूप या अधिकार', 'Riya\'s bag · don\'t'],
          ['; Semicolon', 'दो करीबी पूरे वाक्य जोड़ना', 'He studied; he passed.'],
          [': Colon', 'सूची या व्याख्या शुरू करना', 'Bring three things: pen, book, ID.'],
          ['" " Quotes', 'सीधा बोला गया वाक्य', 'She said, "Start now."']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'it\'s vs its (No. 1 Punctuation Mistake)', titleHi: 'सबसे ज़्यादा होने वाली अपॉस्ट्रॉफ़ी गलती',
        content: {
          ruleHi: 'it\'s = it is / it has · its = इसका (अधिकार, बिना अपॉस्ट्रॉफ़ी)!',
          wrong: 'The dog wagged it\'s tail.',
          right: 'The dog wagged its tail.',
          whyHi: 'पूँछ पर कुत्ते का अधिकार है; "it is tail" का कोई अर्थ नहीं।'
        } },
      { type: 'errorDetect', num: '3', titleEn: 'Comma & Capital Check', titleHi: 'बड़े अक्षर व कॉमा सुधारें',
        content: { items: [
          { wrong: 'lets eat grandma!', correct: 'Let\'s eat, Grandma!', whyHi: 'एक कॉमा वाक्य का पूरा अर्थ (और दादी की जान!) बचा लेता है।' },
          { wrong: 'i live in india and speak hindi.', correct: 'I live in India and speak Hindi.', whyHi: 'I, देश, भाषा और वाक्य का पहला अक्षर हमेशा Capital होता है।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'कौन-सा सही है: "___ raining today."', options: ['Its', 'It\'s'], answer: 1, whyHi: 'It\'s = It is।' }],
      intermediate: [{ q: 'सूची शुरू करने से पहले कौन-सा चिह्न लगता है?', options: ['Colon (:)', 'Apostrophe (\')'], answer: 0, whyHi: 'दो बिंदु (:) सूची या स्पष्टीकरण पेश करते हैं।' }],
      advanced: [{ q: 'दो जुड़े आज़ाद वाक्यों के बीच बिना conjunction के क्या लग सकता है?', options: ['Comma (,)', 'Semicolon (;)'], answer: 1, whyHi: 'Semicolon दो आज़ाद वाक्यों को सही तरह जोड़ता है।' }]
    },
    summary: { en: 'Punctuation directs the reader like traffic lights—master commas, apostrophes (it\'s/its), colons, semicolons and capitals.', hi: 'विराम चिह्न पढ़ने की ट्रैफ़िक लाइट हैं। कॉमा, it\'s बनाम its, कोटेशन, सेमीकोलन और Capital Letters को स्पष्ट रखें।', nextHi: 'Stage 3 पूर्ण! अब Stage 4 शुरू: Ch 51 (Word Formation)!' }
  });
})(window);
