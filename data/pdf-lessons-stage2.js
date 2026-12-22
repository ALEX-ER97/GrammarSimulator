/* ==========================================================================
   GrammarSimulator Studio v3.2.0 — PDF-Style Zero-to-Master: Stage 2 (Rest)
   14 Chapters (Ch 20–23, Ch 30–39) — Zero overlap with pilot pack!
   Includes Question Tags, Short Answers, Causative Verbs (make/have/get/let),
   Tense Contrast, Passive Voice, Reported Speech, Conditionals & Degrees.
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
    id: 'ch-20-sentence-elements', chapterId: 20, level: 'Intermediate',
    titleEn: 'Subject · Predicate · Object · Complement',
    titleHi: 'वाक्य के 4 असली अंगों की सटीक पहचान',
    prerequisites: ['Ch 7'],
    learningObjectives: ['Subject बनाम Predicate को तुरंत अलग करना।', 'Direct Object, Indirect Object और Complement का अंतर जानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '4 Core Elements', titleHi: 'चार मुख्य अंग',
        content: { headers: ['Element', 'पहचान प्रश्न', 'Example ("Riya gave me a book.")'], rows: [
          ['Subject', 'कौन? / किसने?', 'Riya'],
          ['Predicate', 'Subject को छोड़ बाकी पूरा हिस्सा', 'gave me a book'],
          ['Indirect Object', 'किसे?', 'me'],
          ['Direct Object', 'क्या?', 'a book']
        ] } },
      { type: 'stepAnalysis', num: '2', titleEn: 'Analyse This Sentence', titleHi: '4 चरण जाँच',
        content: { sentence: 'The teacher made the lesson simple.', steps: [
          { label: 'Subject', answer: 'The teacher', noteHi: 'कर्ता।' },
          { label: 'Verb', answer: 'made', noteHi: 'मुख्य क्रिया।' },
          { label: 'Object', answer: 'the lesson', noteHi: 'क्या बनाया?' },
          { label: 'Object Complement', answer: 'simple', noteHi: 'Object की स्थिति बताता है।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Aarav is a doctor." में "a doctor" क्या है?', options: ['Object', 'Subject Complement'], answer: 1, whyHi: '"is" के बाद जो Subject की पहचान बताए वह Complement है।' }],
      intermediate: [{ q: '"She sent him an email." में Indirect Object कौन है?', options: ['him', 'an email'], answer: 0, whyHi: 'किसे भेजा? → him (Indirect Object)।' }],
      advanced: [{ q: 'Predicate हमेशा किससे शुरू होता है?', options: ['Noun', 'Verb (finite)'], answer: 1, whyHi: 'Predicate में क्रिया अनिवार्य होती है।' }]
    },
    summary: { en: 'Split sentences into Subject + Predicate, then separate Objects (receivers) from Complements (descriptions).', hi: 'पहले Subject और Predicate अलग करें, फिर Object (किसे/क्या) व Complement (पहचान/गुण) समझें।', nextHi: 'अगला पाठ: Ch 21 (Sentence Patterns)!' }
  });

  add({
    id: 'ch-21-sentence-patterns', chapterId: 21, level: 'Intermediate',
    titleEn: '5 Basic Sentence Patterns',
    titleHi: 'SV · SVO · SVC · SVOO · SVOC — हर वाक्य के 5 ढाँचे',
    prerequisites: ['Ch 20'],
    learningObjectives: ['अंग्रेज़ी के 5 आधारभूत वाक्य पैटर्न तुरंत पहचानना और बनाना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'The 5 Universal Patterns', titleHi: '5 मुख्य वाक्य पैटर्न',
        content: { headers: ['Pattern', 'Example', 'हिंदी अर्थ'], rows: [
          ['SV', 'Birds fly.', 'पक्षी उड़ते हैं।'],
          ['SVO', 'I learn English.', 'मैं अंग्रेज़ी सीखता हूँ।'],
          ['SVC', 'She is kind.', 'वह दयालु है।'],
          ['SVOO', 'He gave me a pen.', 'उसने मुझे एक पेन दिया।'],
          ['SVOC', 'We elected him leader.', 'हमने उसे नेता चुना।']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Sky is blue." कौन-सा पैटर्न है?', options: ['SVO', 'SVC'], answer: 1, whyHi: 'blue = sky का गुण (Complement)।' }],
      intermediate: [{ q: '"Mom cooked us pasta." कौन-सा पैटर्न है?', options: ['SVOO', 'SVOC'], answer: 0, whyHi: 'us (IO) + pasta (DO) = SVOO।' }],
      advanced: [{ q: '"They named the baby Asha." कौन-सा पैटर्न है?', options: ['SVOO', 'SVOC'], answer: 1, whyHi: 'Asha, baby का नाम/Complement है।' }]
    },
    summary: { en: 'Almost all everyday English statements fit inside 5 patterns: SV, SVO, SVC, SVOO, or SVOC.', hi: 'दैनिक अंग्रेज़ी के लगभग सभी वाक्य इन 5 साँचों (SV/SVO/SVC/SVOO/SVOC) में बनते हैं।', nextHi: 'अगला पाठ: Ch 22 (Sentence Types by Purpose)!' }
  });

  add({
    id: 'ch-22-sentence-purpose', chapterId: 22, level: 'Beginner–Intermediate',
    titleEn: 'Sentence Types by Purpose',
    titleHi: 'उद्देश्य के अनुसार 4 वाक्य प्रकार (Statement · Question · Order · Feeling)',
    prerequisites: ['Ch 6'],
    learningObjectives: ['Declarative, Interrogative, Imperative और Exclamatory वाक्य पहचानना और सही चिह्न लगाना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '4 Sentence Purposes', titleHi: '4 प्रकार',
        content: { items: [
          { num: '.', tone: 'emerald', titleEn: 'Declarative', titleHi: 'सामान्य कथन', descHi: 'I study daily.' },
          { num: '?', tone: 'sky', titleEn: 'Interrogative', titleHi: 'प्रश्न वाक्य', descHi: 'Do you study daily?' },
          { num: '!', tone: 'amber', titleEn: 'Imperative', titleHi: 'आज्ञा / अनुरोध', descHi: 'Please open your book.' },
          { num: '!', tone: 'rose', titleEn: 'Exclamatory', titleHi: 'आश्चर्य / खुशी', descHi: 'What a clear rule!' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Close the door." कौन-सा वाक्य प्रकार है?', options: ['Declarative', 'Imperative'], answer: 1, whyHi: 'आदेश/अनुरोध = Imperative।' }],
      intermediate: [{ q: '"How fast she runs!" के अंत में क्या लगेगा?', options: ['.', '?', '!'], answer: 2, whyHi: 'यह विस्मयादिबोधक वाक्य है।' }],
      advanced: [{ q: 'Imperative वाक्य में छिपा Subject कौन होता है?', options: ['I', 'You', 'They'], answer: 1, whyHi: 'आज्ञा हमेशा सुनने वाले (You) को दी जाती है।' }]
    },
    summary: { en: 'Match punctuation to sentence purpose: statements end with (.), questions with (?), and exclamations with (!).', hi: 'कथन=., प्रश्न=?, आज्ञा/अनुरोध=., भावना=!' , nextHi: 'अगला पाठ: Ch 23 (Sentence Types by Structure)!' }
  });

  add({
    id: 'ch-23-sentence-structure', chapterId: 23, level: 'Intermediate',
    titleEn: 'Sentence Types by Structure',
    titleHi: 'Simple · Compound · Complex वाक्यों की पहचान',
    prerequisites: ['Ch 18', 'Ch 22'],
    learningObjectives: ['1 स्वतंत्र उपवाक्य (Simple), FANBOYS से जुड़े (Compound) और because/who/if वाले (Complex) वाक्यों का अंतर।'],
    sections: [
      { type: 'table', num: '1', titleEn: '3 Structure Types', titleHi: 'सरल, संयुक्त व मिश्रित वाक्य',
        content: { headers: ['Type', 'पहचान सूत्र', 'Example'], rows: [
          ['Simple', '1 main clause', 'She reads books daily.'],
          ['Compound', '2 main clauses + FANBOYS', 'She reads daily, and she writes notes.'],
          ['Complex', '1 main + 1 subordinate clause', 'She reads because she loves learning.']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"I tried hard, but I missed the bus." कैसा वाक्य है?', options: ['Simple', 'Compound'], answer: 1, whyHi: '"but" (FANBOYS) ने दो स्वतंत्र वाक्य जोड़े हैं।' }],
      intermediate: [{ q: '"When the bell rang, we left." कैसा वाक्य है?', options: ['Compound', 'Complex'], answer: 1, whyHi: '"When the bell rang" अधीन उपवाक्य है।' }],
      advanced: [{ q: 'अच्छे निबंध में किस शैली का उपयोग बेहतर होता है?', options: ['केवल Simple', 'Simple + Compound + Complex का संतुलित मिश्रण'], answer: 1, whyHi: 'विविध वाक्य संरचना लेखन को प्रभावी बनाती है।' }]
    },
    summary: { en: 'Mix Simple, Compound (FANBOYS), and Complex (subordinators) sentences to make writing clear and rhythmic.', hi: 'Simple (1), Compound (FANBOYS से 2), और Complex (मुख्य + अधीन) का संतुलित मिश्रण करें।', nextHi: 'अगला मुख्य: Ch 30 (Tense Contrast — सभी 12 कालों की तुलना)!' }
  });

  add({
    id: 'ch-30-tense-contrast', chapterId: 30, level: 'Intermediate',
    titleEn: 'Tense & Aspect Contrast (All Confusing Pairs)',
    titleHi: 'सभी उलझाने वाले Tenses की सीधी तुलना (कभी गलती नहीं होगी!)',
    prerequisites: ['Ch 26', 'Ch 27', 'Ch 28', 'Ch 29'],
    learningObjectives: ['Simple Present बनाम Continuous, Simple Past बनाम Present Perfect, व Past Simple बनाम Past Perfect में सही चुनाव।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Top 4 Tense Pairs Contrasted', titleHi: 'परीक्षा की 4 सबसे बड़ी तुलनाएँ',
        content: { headers: ['Pair', 'Choice A', 'Choice B', 'चाबी (Key Clue)'], rows: [
          ['Habit vs Now', 'I read daily. (Present Simple)', 'I am reading now. (Continuous)', 'daily vs now/right now'],
          ['Past vs Present Link', 'I lost my key yesterday. (V2)', 'I have lost my key! (have+V3)', 'निश्चित समय = V2'],
          ['Two Past Events', 'Before I reached (V2)', 'the train had left (had+V3)', 'पहले हुआ = had+V3'],
          ['Duration in Present', 'She reads (habit)', 'She has been reading for 2h', 'since/for = Perfect Cont.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Never Mix "Yesterday" with "Have + V3"', titleHi: 'yesterday / ago / last week के साथ केवल V2',
        content: { ruleHi: 'निश्चित बीता समय (yesterday, last year, in 2020) दिखते ही Simple Past (V2) लगाएँ।', wrong: 'I have met him yesterday.', right: 'I met him yesterday.', whyHi: 'Present Perfect में निश्चित भूत समय नहीं लिखा जाता।' } }
    ],
    quiz: {
      beginner: [{ q: 'Look! The baby ___ now.', options: ['sleeps', 'is sleeping'], answer: 1, whyHi: '"Look! / now" अभी जारी काम दिखाता है।' }],
      intermediate: [{ q: 'We ___ that movie last Sunday.', options: ['saw', 'have seen'], answer: 0, whyHi: '"last Sunday" निश्चित भूत समय → V2 ("saw")।' }],
      advanced: [{ q: 'By 2030, engineers ___ faster trains.', options: ['build', 'will have built'], answer: 1, whyHi: '"By + future time" → Future Perfect (will have + V3)।' }]
    },
    summary: { en: 'Use time clues honestly: "daily" → Simple, "now" → Continuous, "yesterday" → Past Simple, "since/for" → Perfect Continuous.', hi: 'समय-संकेत से काल चुनें: daily=Simple, now=Cont., yesterday=V2, पहले बीता=had+V3, since/for=Perf. Cont.।', nextHi: 'अगला पाठ: Ch 31 (Negatives, Questions, Question Tags & Short Answers)!' }
  });

  add({
    id: 'ch-31-negatives-questions', chapterId: 31, level: 'Intermediate',
    titleEn: 'Negatives, Questions, Question Tags & Short Answers',
    titleHi: 'Question Tags (Isn\'t it?, Don\'t you?) और Short Answers',
    prerequisites: ['Ch 15', 'Ch 26'],
    learningObjectives: ['Positive→Negative/Question रूपांतरण।', 'Question Tags और प्राकृतिक Short Answers (Yes, I do / No, I don\'t) सीखना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'Question Tag Flip Rule', titleHi: 'उल्टा Tag नियम',
        content: { items: [
          { num: '+→−', tone: 'emerald', titleEn: 'Positive → Negative Tag', titleHi: 'सकारात्मक वाक्य', descHi: 'You study daily, don\'t you?' },
          { num: '−→+', tone: 'sky', titleEn: 'Negative → Positive Tag', titleHi: 'नकारात्मक वाक्य', descHi: 'She isn\'t tired, is she?' }
        ] } },
      { type: 'table', num: '2', titleEn: 'Short Answers (Natural Spoken English)', titleHi: 'बोलचाल में संक्षिप्त उत्तर',
        content: { headers: ['Question', 'Natural Short Yes', 'Natural Short No'], rows: [
          ['Do you like tea?', 'Yes, I do.', 'No, I don\'t.'],
          ['Is he coming?', 'Yes, he is.', 'No, he isn\'t.'],
          ['Have they finished?', 'Yes, they have.', 'No, they haven\'t.'],
          ['Can she drive?', 'Yes, she can.', 'No, she can\'t.']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Question Tag for "I am"', titleHi: '"I am" का Question Tag = "aren\'t I?"',
        content: { ruleHi: 'सकारात्मक "I am" का Tag "amn\'t I?" नहीं बल्कि "aren\'t I?" होता है!', wrong: 'I am right, amn\'t I?', right: 'I am right, aren\'t I?', whyHi: 'मानक अंग्रेज़ी में यही स्वीकृत संक्षिप्त रूप है।' } }
    ],
    quiz: {
      beginner: [{ q: 'Do you speak Hindi? का सही संक्षिप्त उत्तर:', options: ['Yes, I speak.', 'Yes, I do.'], answer: 1, whyHi: 'सहायक क्रिया (do) दोहराते हैं।' }],
      intermediate: [{ q: 'He plays cricket, ___?', options: ['doesn\'t he', 'don\'t he', 'isn\'t he'], answer: 0, whyHi: 'plays (V5) → सहायक क्रिया "does" → Tag "doesn\'t he?"।' }],
      advanced: [{ q: 'Let us go now, ___?', options: ['will we', 'shall we'], answer: 1, whyHi: '"Let us / Let\'s" का मानक Tag "shall we?" है।' }]
    },
    summary: { en: 'Flip polarity for question tags (+→−, −→+) and echo the helping verb in short answers.', hi: 'Positive वाक्य में Negative Tag, Negative में Positive Tag; और "I am" का Tag "aren\'t I?" याद रखें।', nextHi: 'अगला पाठ: Ch 32 (Non-finite Verb Forms)!' }
  });

  add({
    id: 'ch-32-non-finite', chapterId: 32, level: 'Intermediate',
    titleEn: 'Non-finite Verb Forms (Causative Verbs Included)',
    titleHi: 'Non-finite Verbs + Causative Verbs (Make · Have · Get · Let)',
    prerequisites: ['Ch 14', 'Ch 16'],
    learningObjectives: ['Finite (काल से बदलने वाली) और Non-finite (अपरिवर्तनीय) क्रिया में अंतर।', 'दूसरों से काम करवाने वाले Causative Verbs (make, have, get, let) सीखना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Causative Verbs (Get Things Done!)', titleHi: 'दूसरों से काम करवाने के 4 जादुई शब्द',
        content: { headers: ['Verb', 'Pattern', 'Example', 'हिंदी भाव'], rows: [
          ['Make', 'make + person + V1', 'She made me laugh.', 'मुझे हँसाया (ज़ोर/कारण)'],
          ['Let', 'let + person + V1', 'Let him speak.', 'उसे बोलने दो (अनुमति)'],
          ['Have', 'have + person + V1', 'I had him fix it.', 'उससे ठीक करवाया'],
          ['Get', 'get + person + TO V1 / thing + V3', 'Get your bike repaired.', 'बाइक ठीक करवा लो']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'No "to" after make / let', titleHi: 'make और let के बाद "to" नहीं लगता',
        content: { ruleHi: 'Active voice में make व let के बाद सीधा V1 आता है।', wrong: 'He made me to wait.', right: 'He made me wait.', whyHi: 'make + object + bare infinitive (बिना to के V1)।' } }
    ],
    quiz: {
      beginner: [{ q: '___ me help you.', options: ['Let', 'To let'], answer: 0, whyHi: 'अनुमति/प्रस्ताव हेतु सीधा "Let"।' }],
      intermediate: [{ q: 'The joke made everyone ___.', options: ['to laugh', 'laugh'], answer: 1, whyHi: 'Active "make" के बाद बिना "to" की V1।' }],
      advanced: [{ q: 'I need to get my watch ___.', options: ['repair', 'repaired'], answer: 1, whyHi: 'get + thing + V3 (passive causative)!' }]
    },
    summary: { en: 'Causative verbs express causing or allowing an action: make/let/have + person + V1, and get + thing + V3.', hi: 'make/let + V1 (बिना to), और वस्तु का काम किसी से करवाने हेतु get + thing + V3 लगाएँ।', nextHi: 'अगला पाठ: Ch 33 (Gerunds & Infinitives)!' }
  });

  add({
    id: 'ch-33-gerunds-infinitives', chapterId: 33, level: 'Intermediate',
    titleEn: 'Gerunds (V-ing) vs Infinitives (to + V1)',
    titleHi: 'कब V-ing (Gerund) लगाएँ और कब to + V1 (Infinitive)?',
    prerequisites: ['Ch 32'],
    learningObjectives: ['enjoy/avoid/finish/mind के बाद V-ing और want/decide/hope/plan के बाद to + V1।', 'Preposition के तुरंत बाद सदा Gerund (V-ing) का नियम।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '2 Golden Buckets', titleHi: '2 आसान ग्रुप',
        content: { items: [
          { num: 'ING', tone: 'emerald', titleEn: 'Gerund (V-ing)', titleHi: 'enjoy, avoid, finish, keep, mind', descHi: 'I enjoy reading. / Keep practising.' },
          { num: 'TO', tone: 'sky', titleEn: 'Infinitive (to + V1)', titleHi: 'want, decide, plan, hope, learn', descHi: 'I want to learn. / She decided to go.' }
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Preposition + V-ing Always!', titleHi: 'Preposition के बाद हमेशा V-ing',
        content: { ruleHi: 'good at, interested in, look forward to, used to के बाद V-ing आती है।', wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', whyHi: 'यहाँ "to" Preposition है, इसलिए बाद में Gerund ("meeting") लगता है।' } }
    ],
    quiz: {
      beginner: [{ q: 'I enjoy ___ music.', options: ['listen', 'listening', 'to listening'], answer: 1, whyHi: '"enjoy" के बाद Gerund (-ing) आता है।' }],
      intermediate: [{ q: 'They decided ___ early.', options: ['leave', 'to leave', 'leaving'], answer: 1, whyHi: '"decide" के बाद "to + V1" लगता है।' }],
      advanced: [{ q: 'He is used to ___ early.', options: ['wake up', 'waking up'], answer: 1, whyHi: '"be used to" में "to" preposition है → V-ing।' }]
    },
    summary: { en: 'Use V-ing after prepositions and verbs like enjoy/avoid/mind; use to + V1 after want/decide/hope/promise.', hi: 'Preposition व enjoy/avoid/mind के बाद V-ing, और want/decide/plan के बाद to + V1।', nextHi: 'अगला पाठ: Ch 34 (Phrasal Verbs)!' }
  });

  add({
    id: 'ch-34-phrasal-verbs', chapterId: 34, level: 'Intermediate',
    titleEn: 'Phrasal & Prepositional Verbs',
    titleHi: '1 क्रिया + अलग Preposition = बिल्कुल नया अर्थ!',
    prerequisites: ['Ch 17', 'Ch 33'],
    learningObjectives: ['Give up, Look after, Call off, Put off, Find out जैसे रोज़ के फ़्रेज़ल वर्ब्स।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Top 8 Everyday Phrasal Verbs', titleHi: 'सबसे ज़रूरी 8 Phrasal Verbs',
        content: { headers: ['Phrasal Verb', 'अर्थ (Meaning)', 'Example'], rows: [
          ['give up', 'हार मान लेना / छोड़ना', 'Never give up learning.'],
          ['look after', 'देखभाल करना', 'She looks after her plants.'],
          ['call off', 'रद्द करना', 'They called off the match.'],
          ['put off', 'टालना / स्थगित करना', 'Do not put off revision.'],
          ['find out', 'पता लगाना', 'Find out the real rule.'],
          ['run out of', 'खत्म हो जाना', 'We ran out of ink.'],
          ['turn down', 'अस्वीकार करना / आवाज़ कम करना', 'Please turn down the volume.'],
          ['bring up', 'पालन-पोषण / विषय उठाना', 'Good habits bring up confidence.']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"give up" का सही अर्थ क्या है?', options: ['देना', 'हार मान लेना / छोड़ना'], answer: 1, whyHi: 'Preposition "up" लगते ही अर्थ बदल जाता है।' }],
      intermediate: [{ q: 'The meeting was ___ due to rain.', options: ['called off', 'looked after'], answer: 0, whyHi: 'रद्द करना = call off।' }],
      advanced: [{ q: 'Separable phrasal verb में Pronoun ("it") कहाँ रखते हैं?', options: ['बीच में: turn it off', 'अंत में: turn off it'], answer: 0, whyHi: 'Pronoun हमेशा क्रिया और particle के बीच में आता है।' }]
    },
    summary: { en: 'Small particles (up, off, after, out) transform verb meanings completely. Learn them in real sentences.', hi: 'एक ही क्रिया के साथ up/off/out जुड़ने पर नया अर्थ बनता है — पूरे वाक्य में याद करें।', nextHi: 'अगला पाठ: Ch 35 (Passive Voice)!' }
  });

  add({
    id: 'ch-35-passive-voice', chapterId: 35, level: 'Intermediate',
    titleEn: 'Passive Voice (Active ↔ Passive Formula)',
    titleHi: 'कर्मवाच्य — जब काम करने वाले से ज़्यादा "काम" महत्वपूर्ण हो',
    prerequisites: ['Ch 14', 'Ch 26', 'Ch 28'],
    learningObjectives: ['Object को Subject बनाना और "be form + V3" लगाना।', 'Passive बनाते समय Tense कभी न बदलना।'],
    sections: [
      { type: 'formula', num: '1', titleEn: 'Universal Passive Formula', titleHi: 'हर Tense का एक ही महा-सूत्र',
        content: { main: 'New Subject (Object) + be-form + V3 + (by + Agent)', legendHi: 'Active का Object आगे आता है, Main Verb हमेशा V3 बनती है!' } },
      { type: 'table', num: '2', titleEn: 'Active → Passive Chart', titleHi: 'मुख्य Tenses में बदलाव',
        content: { headers: ['Tense', 'Active', 'Passive (हमेशा V3!)'], rows: [
          ['Present Simple', 'Riya writes a letter.', 'A letter is written by Riya.'],
          ['Present Cont.', 'Riya is writing a letter.', 'A letter is being written by Riya.'],
          ['Present Perfect', 'Riya has written a letter.', 'A letter has been written by Riya.'],
          ['Past Simple', 'Riya wrote a letter.', 'A letter was written by Riya.'],
          ['Future Simple', 'Riya will write a letter.', 'A letter will be written by Riya.'],
          ['Modal', 'Riya can write it.', 'It can be written by Riya.']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'V3 Is Mandatory in Passive!', titleHi: 'Passive में हमेशा V3 लगती है',
        content: { ruleHi: 'Passive बनाते समय मुख्य क्रिया का केवल तीसरा रूप (V3) ही प्रयोग होता है।', wrong: 'The cake was eat by him.', right: 'The cake was eaten by him.', whyHi: 'was + V3 ("eaten") = शुद्ध Passive Voice।' } }
    ],
    quiz: {
      beginner: [{ q: '"He reads a book." का Passive:', options: ['A book is read by him.', 'A book was read by him.'], answer: 0, whyHi: 'Tense वही (Present Simple → is + V3) रहता है।' }],
      intermediate: [{ q: '"They are building a bridge." का Passive:', options: ['A bridge is built.', 'A bridge is being built.'], answer: 1, whyHi: 'Continuous Passive में "being + V3" जुड़ता है।' }],
      advanced: [{ q: 'क्या "He sleeps." का Passive बनता है?', options: ['हाँ', 'नहीं (sleep अकर्मक है)'], answer: 1, whyHi: 'Intransitive verbs में Object न होने से Passive नहीं बनता।' }]
    },
    summary: { en: 'Passive shifts focus to the receiver of the action using [be + V3] while preserving the original tense.', hi: 'Passive में Object आगे आता है, Tense वही रहता है, और क्रिया हमेशा V3 रहती है।', nextHi: 'अगला पाठ: Ch 36 (Reported / Indirect Speech)!' }
  });

  add({
    id: 'ch-36-reported-speech', chapterId: 36, level: 'Intermediate',
    titleEn: 'Reported Speech (Direct ↔ Indirect)',
    titleHi: 'परोक्ष कथन — किसी की बात अपने शब्दों में कैसे कहें',
    prerequisites: ['Ch 28', 'Ch 35'],
    learningObjectives: ['Reporting verb Past होने पर Tense एक कदम पीछे (Backshift) ले जाना।', 'Pronoun और Time words (today→that day, tomorrow→the next day) बदलना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Tense Backshift Chart (said that...)', titleHi: 'Past Reporting पर काल बदलाव',
        content: { headers: ['Direct Speech', 'Indirect Speech'], rows: [
          ['"I am happy."', 'He said that he was happy.'],
          ['"I play cricket."', 'He said that he played cricket.'],
          ['"I have finished."', 'He said that he had finished.'],
          ['"I will come tomorrow."', 'He said that he would come the next day.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Universal Truth Never Changes Tense!', titleHi: 'सार्वभौमिक सत्य का Tense नहीं बदलता',
        content: { ruleHi: 'यदि कहा गया कथन वैज्ञानिक/सदा सत्य हो, तो Present Simple वही रहता है।', wrong: 'He said that the earth moved round the sun.', right: 'He said that the earth moves round the sun.', whyHi: 'पृथ्वी हमेशा घूमती है, केवल पहले नहीं।' } }
    ],
    quiz: {
      beginner: [{ q: 'Direct "today" Indirect में क्या बनता है?', options: ['yesterday', 'that day'], answer: 1, whyHi: 'today → that day · tomorrow → the next day।' }],
      intermediate: [{ q: 'She said, "I can swim." →', options: ['She said that she could swim.', 'She said that she can swam.'], answer: 0, whyHi: 'can → could (V1 वही रहती है)।' }],
      advanced: [{ q: 'He asked, "Where do you live?" →', options: ['He asked where did I live.', 'He asked where I lived.'], answer: 1, whyHi: 'Indirect question सामान्य Statement क्रम (S + V) में बनता है।' }]
    },
    summary: { en: 'With past reporting verbs, shift tenses one step back, adjust pronouns/time words, and keep statement word order in questions.', hi: 'said होने पर काल एक कदम पीछे ले जाएँ, सार्वभौमिक सत्य न बदलें, और Indirect सवाल में S+V क्रम रखें।', nextHi: 'अगला पाठ: Ch 37 (Conditionals 0, 1, 2, 3)!' }
  });

  add({
    id: 'ch-37-conditionals', chapterId: 37, level: 'Intermediate',
    titleEn: 'Conditionals (Types 0 · 1 · 2 · 3)',
    titleHi: 'शर्त सूचक वाक्य — "अगर ऐसा हो, तो वैसा होगा"',
    prerequisites: ['Ch 26', 'Ch 28', 'Ch 29'],
    learningObjectives: ['चारों Conditional सूत्र आसानी से पहचानना और परीक्षा में हल करना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'All 4 Conditional Formulas', titleHi: 'चारों शर्त वाक्य एक नज़र में',
        content: { headers: ['Type', 'If-Clause', 'Result Clause', 'Example'], rows: [
          ['Type 0 (Fact)', 'If + Present', 'Present Simple', 'If you heat ice, it melts.'],
          ['Type 1 (Likely)', 'If + Present', 'will + V1', 'If it rains, I will stay home.'],
          ['Type 2 (Imaginary)', 'If + Past (V2/were)', 'would + V1', 'If I were rich, I would travel.'],
          ['Type 3 (Past Regret)', 'If + had + V3', 'would have + V3', 'If I had studied, I would have passed.']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'If it rains, we ___ home.', options: ['will stay', 'would have stayed'], answer: 0, whyHi: 'Type 1: If + Present → will + V1।' }],
      intermediate: [{ q: 'If I ___ a bird, I would fly.', options: ['am', 'were'], answer: 1, whyHi: 'काल्पनिक स्थिति में सभी Subjects संग "were"।' }],
      advanced: [{ q: 'If she had left early, she ___ the train.', options: ['would catch', 'would have caught'], answer: 1, whyHi: 'Type 3: If + had + V3 → would have + V3।' }]
    },
    summary: { en: 'Match both halves of a conditional accurately: 0 (fact), 1 (possible), 2 (unreal now), 3 (unreal past).', hi: 'If हिस्से का काल देखकर परिणाम तय करें — 0 सत्य, 1 संभावित, 2 काल्पनिक, 3 बीता पछतावा।', nextHi: 'अगला पाठ: Ch 38 (Mood & Modality)!' }
  });

  add({
    id: 'ch-38-mood-modality', chapterId: 38, level: 'Intermediate–Upper',
    titleEn: 'Mood & Modality (Tone · Wishes · Certainty)',
    titleHi: 'तथ्य, आदेश, इच्छा और संभावना के सूक्ष्म लहज़े',
    prerequisites: ['Ch 16', 'Ch 37'],
    learningObjectives: ['Indicative, Imperative व Subjunctive भाव पहचानना।', 'must be (पक्का अनुमान) बनाम might be (हल्की संभावना) का सही प्रयोग।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '3 Grammatical Moods', titleHi: '3 मुख्य भाव',
        content: { items: [
          { num: '01', tone: 'emerald', titleEn: 'Indicative', titleHi: 'तथ्य या सवाल', descHi: 'She works hard.' },
          { num: '02', tone: 'sky', titleEn: 'Imperative', titleHi: 'आदेश या सलाह', descHi: 'Stay focused!' },
          { num: '03', tone: 'amber', titleEn: 'Subjunctive', titleHi: 'इच्छा / कल्पना', descHi: 'I wish he were here.' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'सबसे पक्का अनुमान (certainty) कौन-सा है?', options: ['might be', 'must be'], answer: 1, whyHi: '"must be" लगभग 95% पक्का तर्क बताता है।' }],
      intermediate: [{ q: '"I wish I ___ taller."', options: ['was', 'were'], answer: 1, whyHi: 'अवास्तविक इच्छा (Subjunctive) → "were"।' }],
      advanced: [{ q: '"It is vital that he ___ on time."', options: ['is', 'be'], answer: 1, whyHi: 'Formal mandative subjunctive में bare base form ("be") लगती है।' }]
    },
    summary: { en: 'Mood shapes how real or urgent a message feels — from facts (Indicative) to commands (Imperative) and wishes (Subjunctive).', hi: 'Mood तय करता है कि वाक्य तथ्य है, आदेश है या इच्छा/अनुमान।', nextHi: 'अगला पाठ: Ch 39 (Degrees of Comparison)!' }
  });

  add({
    id: 'ch-39-comparison', chapterId: 39, level: 'Intermediate',
    titleEn: 'Degrees of Comparison (Positive · Comparative · Superlative)',
    titleHi: 'तुलना की 3 अवस्थाएँ — tall · taller · tallest और double comparative से बचाव',
    prerequisites: ['Ch 12'],
    learningObjectives: ['as...as (Positive), -er/more + than (Comparative), the + -est/most (Superlative)।', 'more better / most tallest जैसी गलतियाँ रोकना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '3 Degrees Chart', titleHi: 'तुलना की तीनों अवस्थाएँ',
        content: { headers: ['Positive', 'Comparative (2 में)', 'Superlative (3+ में)'], rows: [
          ['tall', 'taller than', 'the tallest'],
          ['good', 'better than', 'the best'],
          ['bad', 'worse than', 'the worst'],
          ['useful', 'more useful than', 'the most useful']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Never Double Comparative!', titleHi: '"more better" कभी न बोलें',
        content: { ruleHi: 'एक ही शब्द में -er और more या -est और most कभी साथ न लगाएँ।', wrong: 'This method is more better.', right: 'This method is much better.', whyHi: '"better" पहले से Comparative है।' } }
    ],
    quiz: {
      beginner: [{ q: 'Mount Everest is ___ peak.', options: ['higher', 'the highest'], answer: 1, whyHi: 'सभी में सबसे ऊँचा → "the + Superlative"।' }],
      intermediate: [{ q: 'Tea is ___ than cold water right now.', options: ['more better', 'better'], answer: 1, whyHi: 'Double comparative गलत है।' }],
      advanced: [{ q: 'Between the two plans, this one is ___.', options: ['better', 'best'], answer: 0, whyHi: 'दो में तुलना के लिए हमेशा Comparative ("better")।' }]
    },
    summary: { en: 'Use Positive (as...as) for equality, Comparative (-er/more + than) for two, and "the" + Superlative (-est/most) for three or more.', hi: 'बराबरी=as...as, दो में=Comparative+than, सबमें=the+Superlative; कभी "more better" न बोलें।', nextHi: '🎉 Stage 2 पूर्ण! अगला: Stage 3 (Ch 40 Phrases & Clauses)!' }
  });
})(window);
