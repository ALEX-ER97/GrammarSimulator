/* ==========================================================================
   GrammarSimulator Studio v3.2.0 — PDF-Style Zero-to-Master: Stage 0 & 1
   15 Chapters (Ch 1–6, Ch 8–13, Ch 17–19) — Zero overlap with pilot pack!
   Covers Alphabet, Sounds, Word Classes, Nouns, Pronouns, Articles,
   Demonstratives, Quantifiers, Adjectives, Adverbs, Prepositions,
   Conjunctions, Interjections & Word Families.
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
    id: 'ch-01-how-to-use', chapterId: 1, level: 'Beginner (Zero Level)',
    titleEn: 'How to Use This Course Effectively',
    titleHi: 'इस पाठ्यक्रम से अंग्रेज़ी तेज़ और पक्की कैसे सीखें?',
    prerequisites: [],
    learningObjectives: ['रोज़ केवल 20 मिनट में पढ़ने-बोलने-दोहराने की सही आदत बनाना।', 'Complete, Fast 5-Min और Easy Zero-to-Master टैब का सही उपयोग जानना।'],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'Start Calmly from Zero', titleHi: 'बिना डरे शून्य से शुरुआत',
        content: { en: 'You do not need to memorize thick books in one week. Small daily steps build lasting fluency.', hi: 'अंग्रेज़ी सीखने का सबसे आसान नियम है: रोज़ 1 छोटा पाठ पढ़ो, 5 वाक्य बोलो, और क्विज़ से तुरंत जाँचो।',
          examples: [{ en: 'Read 10 min → Practice 5 min → Speak 5 min', hi: '10 मिनट पढ़ो → 5 मिनट अभ्यास → 5 मिनट बोलकर दोहराओ' }] } },
      { type: 'cards', num: '2', titleEn: '3 Golden Study Habits', titleHi: 'सफलता की 3 आदतें',
        content: { items: [
          { num: '01', tone: 'emerald', titleEn: 'Understand, Don\'t Cram', titleHi: 'रटें नहीं, समझें', descHi: 'नियम के पीछे का "क्यों" जानें।' },
          { num: '02', tone: 'sky', titleEn: 'Speak Out Loud', titleHi: 'बोलकर अभ्यास करें', descHi: 'हर उदाहरण को कम-से-कम 2 बार आवाज़ से पढ़ें।' },
          { num: '03', tone: 'amber', titleEn: 'Spaced Revision', titleHi: '1·3·7·14·30 दिन दोहराव', descHi: 'SM-2 Hub में कठिन नियम जोड़कर रखें।' }
        ] } },
      { type: 'memoryTrick', num: '3', titleEn: 'Daily Mantra', titleHi: 'याद रखने का मंत्र',
        content: { lines: ['• 1 दिन में 1 अध्याय > 1 दिन में 10 अधूरे अध्याय!', '• गलती होना सीखने की निशानी है, डरने की नहीं।'] } }
    ],
    quiz: {
      beginner: [{ q: 'रोज़ अंग्रेज़ी सुधारने का सबसे अच्छा तरीका क्या है?', options: ['महीने में एक बार 6 घंटे पढ़ना', 'रोज़ 20 मिनट पढ़ना व बोलना', 'सिर्फ़ नियम देखना'], answer: 1, whyHi: 'नियमित छोटे अभ्यास से मस्तिष्क भाषा जल्दी पकड़ता है।' }],
      intermediate: [{ q: 'भूलने से बचने के लिए कौन-सा अंतराल सबसे प्रभावी है?', options: ['1·3·7·14·30 दिन (SM-2)', 'सिर्फ़ परीक्षा की रात'], answer: 0, whyHi: 'Spaced Repetition से शब्द लंबी याददाश्त में जाते हैं।' }],
      advanced: [{ q: 'सक्रिय सीखने (Active Recall) का सही उदाहरण क्या है?', options: ['पन्ने को चुपचाप घूरना', 'खुद से सवाल पूछकर उत्तर लिखना/बोलना'], answer: 1, whyHi: 'खुद उत्तर याद करने की कोशिश से याददाश्त दोगुनी मज़बूत होती है।' }]
    },
    summary: { en: 'Consistency beats intensity: learn one concept, practise actively, and revise on the SM-2 schedule.', hi: 'नियमितता ही असली कुंजी है — रोज़ थोड़ा पढ़ें, बोलें और SM-2 से दोहराएँ।', nextHi: 'अगला पाठ: Ch 2 (English Alphabet)!' }
  });

  add({
    id: 'ch-02-alphabet', chapterId: 2, level: 'Beginner (Zero Level)',
    titleEn: 'Letters and the English Alphabet',
    titleHi: '26 अक्षर — Capital (बड़े) और Small (छोटे) अक्षरों का सही उपयोग',
    prerequisites: ['Ch 1'],
    learningObjectives: ['26 English अक्षरों को सही क्रम व उच्चारण में पहचानना।', 'कब Capital Letter लगाना है यह स्पष्ट समझना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '26 Letters Split', titleHi: '26 अक्षरों का बँटवारा',
        content: { items: [
          { num: '5', tone: 'emerald', titleEn: 'Vowels (स्वर)', titleHi: 'A, E, I, O, U', descHi: 'इनसे शब्द को स्वर ध्वनि मिलती है।' },
          { num: '21', tone: 'sky', titleEn: 'Consonants (व्यंजन)', titleHi: 'B, C, D ... Z', descHi: 'बाकी सभी 21 अक्षर व्यंजन हैं।' },
          { num: '2', tone: 'amber', titleEn: 'Letter Cases', titleHi: 'Capital & Small', descHi: 'A–Z (बड़े) और a–z (छोटे) अक्षर।' }
        ] } },
      { type: 'table', num: '2', titleEn: 'When to Use Capital Letters', titleHi: 'कब बड़ा अक्षर (Capital) लगाएँ?',
        content: { headers: ['नियम', 'Example', 'हिंदी नोट'], rows: [
          ['वाक्य का पहला अक्षर', 'She is reading.', 'हर वाक्य Capital से शुरू होता है।'],
          ['अंग्रेज़ी का "I" (मैं)', 'Yesterday I went home.', '"I" अकेले हमेशा बड़ा लिखा जाता है।'],
          ['व्यक्ति/शहर/देश का नाम', 'Rahul, India, Jaipur', 'Proper Noun हमेशा Capital।'],
          ['दिन और महीने', 'Monday, January', 'वार और महीनों के नाम बड़े अक्षर से।']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Small "i" Mistake', titleHi: '"I" को कभी छोटा न लिखें',
        content: { ruleHi: 'जब "I" का अर्थ "मैं" हो तो वाक्य के बीच में भी बड़ा "I" लिखें।', wrong: 'Today i am happy.', right: 'Today I am happy.', whyHi: 'अंग्रेज़ी में प्रथम पुरुष सर्वनाम "I" सदा Capital होता है।' } }
    ],
    quiz: {
      beginner: [{ q: 'English Alphabet में कुल कितने अक्षर होते हैं?', options: ['24', '26', '28'], answer: 1, whyHi: '5 स्वर + 21 व्यंजन = 26 अक्षर।' }],
      intermediate: [{ q: 'शुद्ध वाक्य चुनें:', options: ['ram and i went to delhi.', 'Ram and I went to Delhi.', 'Ram and i went to Delhi.'], answer: 1, whyHi: 'नाम (Ram, Delhi) और "I" हमेशा Capital होते हैं।' }],
      advanced: [{ q: 'कौन-सा शब्द किसी दिन/महीने के नियम से Capital होना चाहिए?', options: ['winter', 'tuesday', 'morning'], answer: 1, whyHi: 'दिन का नाम (Tuesday) Capital होता है, जबकि मौसम (winter) सामान्यतः नहीं।' }]
    },
    summary: { en: 'English has 26 letters (5 vowels, 21 consonants). Always capitalize sentence starts, "I", proper names, days, and months.', hi: '26 अक्षरों में से 5 स्वर व 21 व्यंजन हैं। वाक्य की शुरुआत, "I", नाम, दिन और महीने सदा बड़े अक्षर में लिखें।', nextHi: 'अगला पाठ: Ch 3 (Vowels & Consonants — अक्षर नहीं ध्वनि नियम)!' }
  });

  add({
    id: 'ch-03-vowels-consonants', chapterId: 3, level: 'Beginner (Zero Level)',
    titleEn: 'Vowels & Consonants (Letters vs Sounds)',
    titleHi: 'स्वर और व्यंजन — अक्षर नहीं, "ध्वनि" (Sound) असली चाबी है!',
    prerequisites: ['Ch 2'],
    learningObjectives: ['A, E, I, O, U अक्षरों और स्वर ध्वनियों (a/an नियम के आधार) में अंतर समझना।', 'Y को कब semi-vowel कहते हैं, यह जानना।'],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'Letter ≠ Sound!', titleHi: 'अक्षर और आवाज़ का फर्क',
        content: { en: 'English has only 5 vowel letters (a, e, i, o, u), yet around 20 vowel sounds!', hi: 'अंग्रेज़ी में स्वर अक्षर सिर्फ़ 5 हैं, लेकिन आवाज़ें कई होती हैं। इसीलिए "an hour" और "a university" बनता है!',
          examples: [{ en: 'an hour (ह शांत → "आउर" स्वर आवाज़)', hi: 'h व्यंजन अक्षर है, पर आवाज़ स्वर है → an' }, { en: 'a university ("यूनिवर्सिटी" → "य" आवाज़)', hi: 'u स्वर अक्षर है, पर आवाज़ व्यंजन (य) है → a' }] } },
      { type: 'table', num: '2', titleEn: 'Short vs Long Vowel Sounds', titleHi: 'छोटी बनाम लंबी स्वर ध्वनि',
        content: { headers: ['Vowel', 'Short Sound', 'Long Sound'], rows: [
          ['A', 'cat (कैट)', 'cake (केक)'],
          ['E', 'pen (पेन)', 'see (सी)'],
          ['I', 'sit (सिट)', 'kite (काइट)'],
          ['O', 'hot (हॉट)', 'home (होम)'],
          ['U', 'cup (कप)', 'cute (क्यूट)']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Check the Sound, Not the Spelling', titleHi: 'हमेशा पहली "आवाज़" सुनो',
        content: { ruleHi: 'a या an चुनते समय अक्षर नहीं, बोलने पर निकलने वाली पहली हिंदी ध्वनि (अ–अः → an, क–ह → a) देखें।', wrong: 'He is a honest man.', right: 'He is an honest man.', whyHi: '"honest" की शुरुआत "ऑ" स्वर ध्वनि से होती है।' } }
    ],
    quiz: {
      beginner: [{ q: 'इनमें से Vowel अक्षर कौन-सा समूह है?', options: ['A, E, I, O, U', 'B, C, D, F, G'], answer: 0, whyHi: 'A, E, I, O, U अंग्रेज़ी के 5 स्वर अक्षर हैं।' }],
      intermediate: [{ q: '"___ umbrella" में क्या लगेगा?', options: ['a', 'an'], answer: 1, whyHi: 'umbrella ("अम्ब्रेला") स्वर ध्वनि "अ" से शुरू होता है।' }],
      advanced: [{ q: 'किस शब्द में "Y" स्वर ध्वनि (/aɪ/ या /i/) देता है?', options: ['yes', 'happy', 'yellow'], answer: 1, whyHi: 'happy के अंत में "y" ई-स्वर ध्वनि देता है।' }]
    },
    summary: { en: 'Always distinguish letters from sounds — English vowel sounds guide spelling, pronunciation, and choosing a vs an.', hi: 'अक्षर (5 vowels) और ध्वनि (sound) को अलग पहचानें — यही a/an और सही उच्चारण की नींव है।', nextHi: 'अगला पाठ: Ch 4 (Basic Sounds & Silent Letters)!' }
  });

  add({
    id: 'ch-04-sounds-pronunciation', chapterId: 4, level: 'Beginner (Zero Level)',
    titleEn: 'Basic Sounds & Silent Letters Awareness',
    titleHi: 'सही अंग्रेज़ी उच्चारण, Silent Letters और हिंदी तुलना',
    prerequisites: ['Ch 3'],
    learningObjectives: ['v/w, s/sh, j/z जैसे हिंदी भाषियों के लिए कठिन अंतर पहचानना।', 'K (knife), B (comb), W (write), H (hour) जैसे मूक अक्षर सही बोलना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'English Sounds Compared with Hindi', titleHi: 'अंग्रेज़ी बनाम हिंदी उच्चारण अंतर',
        content: { headers: ['Sound Pair', 'Example 1', 'Example 2', 'बोलने की ट्रिक'], rows: [
          ['v vs w', 'very (निचला होंठ दाँत से)', 'west (दोनों होंठ गोल)', 'v में हल्का कंपन, w में गोल होंठ "उव"'],
          ['s vs sh', 'see (सी)', 'she (शी)', 'sh बोलते समय हवा जीभ के बीच से'],
          ['j vs z', 'jam (ज)', 'zoo (ज़ू)', 'z में हल्की भिनभिनाहट (ज़) ध्वनि']
        ] } },
      { type: 'table', num: '2', titleEn: 'Common Silent Letters', titleHi: 'चुप रहने वाले अक्षर (Silent Letters)',
        content: { headers: ['Silent Letter', 'Words', 'सही हिंदी उच्चारण'], rows: [
          ['Silent K', 'knife, know, knee', 'नाइफ़, नो, नी'],
          ['Silent B', 'comb, thumb, climb', 'कोम, थम, क्लाइम्ब'],
          ['Silent W', 'write, wrong, answer', 'राइट, रॉन्ग, आन्सर'],
          ['Silent H', 'hour, honest, ghost', 'आउर, ऑनेस्ट, घोस्ट'],
          ['Silent L', 'walk, talk, half', 'वॉक, टॉक, हाफ़']
        ] } },
      { type: 'note', num: '3', titleEn: 'Interactive Phonics Lab', titleHi: 'और अभ्यास के लिए',
        content: { label: '44 Phonics Board', en: 'Open #/lab?tab=phonics to tap and hear all 44 English phonics sounds & trace letters.', hi: 'सभी 44 अंग्रेज़ी ध्वनियाँ सुनने के लिए #/lab?tab=phonics खोलें (डिवाइस TTS उपलब्धता पर निर्भर)।' } }
    ],
    quiz: {
      beginner: [{ q: '"knife" में कौन-सा अक्षर चुप (silent) है?', options: ['n', 'k', 'f'], answer: 1, whyHi: '"kn" की शुरुआत में K हमेशा चुप रहता है → नाइफ़।' }],
      intermediate: [{ q: '"west" और "vest" में होंठ गोल किसमें होते हैं?', options: ['west', 'vest'], answer: 0, whyHi: '"W" ध्वनि के लिए होंठ गोल होते हैं।' }],
      advanced: [{ q: '"subtle" और "debt" दोनों में कौन-सा अक्षर silent है?', options: ['t', 'b', 'e'], answer: 1, whyHi: 'दोनों में "b" नहीं बोला जाता (सटल / डेट)।' }]
    },
    summary: { en: 'Mastering tricky sound pairs (v/w, s/sh, j/z) and silent letters makes your English instantly clearer.', hi: 'सही ध्वनि अंतर (v/w, s/sh, j/z) और silent letters जानने से उच्चारण एकदम साफ़ व आत्मविश्वासी बनता है।', nextHi: 'अगला पाठ: Ch 5 (Words & Word Classes)!' }
  });

  add({
    id: 'ch-05-words-word-classes', chapterId: 5, level: 'Beginner (Zero Level)',
    titleEn: 'Words, Word Classes & Word Families',
    titleHi: 'शब्द-भेद (8 Parts of Speech) और एक शब्द से पूरा परिवार',
    prerequisites: ['Ch 4'],
    learningObjectives: ['8 Parts of Speech का 1-लाइन में काम समझना।', 'Word Family (Act → Action → Active → Activity → Actively) सीखना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'The 8 Parts of Speech', titleHi: 'सभी 8 शब्द-भेद एक नज़र में',
        content: { headers: ['Word Class', 'क्या काम करता है?', 'Examples'], rows: [
          ['Noun (संज्ञा)', 'नाम (व्यक्ति, जगह, चीज़, भाव)', 'Rahul, school, honesty'],
          ['Pronoun (सर्वनाम)', 'Noun की जगह आने वाला शब्द', 'he, she, they, it'],
          ['Verb (क्रिया)', 'काम या अवस्था', 'eat, go, play, is'],
          ['Adjective (विशेषण)', 'Noun की विशेषता', 'good, tall, bright'],
          ['Adverb (क्रियाविशेषण)', 'Verb/Adj को गहरा बनाए', 'quickly, very, always'],
          ['Preposition', 'स्थान/समय का संबंध', 'in, on, under, at'],
          ['Conjunction', 'शब्द/वाक्य जोड़ता है', 'and, but, because'],
          ['Interjection', 'अचानक भावना', 'Oh! Wow! Hurrah!']
        ] } },
      { type: 'table', num: '2', titleEn: 'Word Family Power', titleHi: '1 शब्द सीखो → 5 शब्द पाओ!',
        content: { headers: ['Verb', 'Noun', 'Adjective', 'Adverb'], rows: [
          ['Act (कार्य करना)', 'Action / Activity', 'Active (सक्रिय)', 'Actively'],
          ['Create (बनाना)', 'Creation', 'Creative (रचनात्मक)', 'Creatively'],
          ['Educate (शिक्षित करना)', 'Education', 'Educational', 'Educationally'],
          ['Help (मदद करना)', 'Helper / Help', 'Helpful (मददगार)', 'Helpfully']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Rahul" कौन-सा Part of Speech है?', options: ['Verb', 'Noun', 'Adverb'], answer: 1, whyHi: 'किसी व्यक्ति का नाम Noun (संज्ञा) है।' }],
      intermediate: [{ q: '"Actively" किस शब्द-वर्ग में आता है?', options: ['Adjective', 'Adverb', 'Noun'], answer: 1, whyHi: '-ly अंत सामान्यतः Adverb बताता है।' }],
      advanced: [{ q: '"fast" शब्द "He runs fast." में क्या है?', options: ['Adjective', 'Adverb', 'Preposition'], answer: 1, whyHi: 'यहाँ fast क्रिया (runs) की विशेषता बता रहा है → Adverb!' }]
    },
    summary: { en: 'Every word has a job inside a sentence. Learning word families multiplies your vocabulary 4× faster.', hi: 'वाक्य में हर शब्द का एक काम है — Word Family (Act→Action→Active→Actively) से शब्द-भंडार तेज़ी से बढ़ता है।', nextHi: 'अगला पाठ: Ch 6 (What Is a Sentence?)!' }
  });

  add({
    id: 'ch-06-what-is-sentence', chapterId: 6, level: 'Beginner (Zero Level)',
    titleEn: 'What Is a Sentence?',
    titleHi: 'पूर्ण वाक्य (Sentence) बनाम अधूरे शब्द-समूह (Fragment)',
    prerequisites: ['Ch 5'],
    learningObjectives: ['पूर्ण वाक्य के लिए 3 ज़रूरी शर्तें (Subject + Verb + Complete Sense) पहचानना।', 'Capital से शुरू व Period/Question Mark/?/! से अंत नियम।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '3 Rules of a Real Sentence', titleHi: 'पूर्ण वाक्य की 3 शर्तें',
        content: { items: [
          { num: '01', tone: 'emerald', titleEn: 'Subject + Verb', titleHi: 'कर्ता और क्रिया', descHi: 'कोई काम करने वाला और काम।' },
          { num: '02', tone: 'sky', titleEn: 'Complete Meaning', titleHi: 'पूरा स्पष्ट अर्थ', descHi: 'बात अधूरी न लगे।' },
          { num: '03', tone: 'amber', titleEn: 'Capital + End Mark', titleHi: 'बड़ा अक्षर + चिह्न (. ? !)', descHi: 'अंत में पूर्णविराम/प्रश्नचिह्न।' }
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Fragment vs Complete Sentence', titleHi: 'अधूरा समूह वाक्य नहीं है',
        content: { ruleHi: 'केवल "In the morning" या "Because I was late" पूर्ण वाक्य नहीं हैं।', wrong: 'In the park every day.', right: 'I walk in the park every day.', whyHi: 'पहले समूह में न Subject है न Verb।' } },
      { type: 'arrangeGame', num: '3', titleEn: 'Make a Complete Sentence', titleHi: 'सही वाक्य जोड़ो',
        content: { promptHi: 'मेरी माँ बहुत अच्छा खाना पकाती हैं।', words: ['My', 'mother', 'cooks', 'well.'], answer: 'My mother cooks well.' } }
    ],
    quiz: {
      beginner: [{ q: 'इनमें से पूर्ण वाक्य कौन-सा है?', options: ['On the table.', 'The book is on the table.'], answer: 1, whyHi: 'इसमें Subject (book) और Verb (is) दोनों हैं।' }],
      intermediate: [{ q: '"Because it rained." को क्या कहते हैं?', options: ['Complete sentence', 'Fragment (अधूरा)'], answer: 1, whyHi: 'मुख्य परिणाम वाला हिस्सा छूटा है।' }],
      advanced: [{ q: '"Stop!" एक पूर्ण वाक्य क्यों है?', options: ['क्योंकि इसमें Subject "You" छिपा (understood) है', 'गलती से'], answer: 0, whyHi: 'Imperative वाक्यों में Subject "You" अंतर्निहित होता है।' }]
    },
    summary: { en: 'A complete sentence expresses one full thought with a Subject, a Verb, a capital start, and proper ending punctuation.', hi: 'संपूर्ण वाक्य में Subject, Verb और पूरा अर्थ होता है — शुरुआत Capital और अंत (. / ? / !) से करें।', nextHi: 'अगला पाठ: Ch 7 (Basic SVO Building — पहले से PDF Style में तैयार!)।' }
  });

  add({
    id: 'ch-08-nouns', chapterId: 8, level: 'Beginner',
    titleEn: 'Nouns (Types · Singular/Plural · Countability)',
    titleHi: 'संज्ञा — व्यक्ति, वस्तु, स्थान और भाव के नाम + एकवचन/बहुवचन नियम',
    prerequisites: ['Ch 7'],
    learningObjectives: ['Proper, Common, Collective, Abstract, Material Nouns पहचानना।', 'Countable बनाम Uncountable संज्ञाओं की आम गलतियों से बचना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '5 Main Types of Nouns', titleHi: 'संज्ञा के 5 मुख्य प्रकार',
        content: { headers: ['Type', 'अर्थ', 'Examples'], rows: [
          ['Proper Noun', 'खास नाम (Capital)', 'India, Rahul, Ganga'],
          ['Common Noun', 'जाति/सामान्य नाम', 'boy, city, river, book'],
          ['Collective Noun', 'समूह नाम', 'team, family, class, crowd'],
          ['Material Noun', 'पदार्थ / द्रव्य', 'gold, water, wood, milk'],
          ['Abstract Noun', 'भाव / गुण', 'honesty, courage, love']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Uncountable Nouns Never Take "s"', titleHi: 'इन शब्दों में कभी "s" न लगाएँ!',
        content: { ruleHi: 'advice, information, furniture, luggage, news, knowledge सामान्यतः Uncountable हैं।', wrong: 'He gave me many advices.', right: 'He gave me some advice / pieces of advice.', whyHi: 'ये गिने नहीं जा सकते, इसलिए plural "-s" गलत है।' } },
      { type: 'fillBlank', num: '3', titleEn: 'Irregular Plurals Check', titleHi: 'सही बहुवचन भरो',
        content: { items: [
          { en: 'One child → two ___', hi: 'अनियमित बहुवचन', answer: 'children' },
          { en: 'One tooth → many ___', hi: 'अनियमित बहुवचन', answer: 'teeth' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"honesty" कौन-सा Noun है?', options: ['Common', 'Abstract', 'Proper'], answer: 1, whyHi: 'ईमानदारी एक गुण/भाव है → Abstract Noun।' }],
      intermediate: [{ q: 'कौन-सा वाक्य शुद्ध है?', options: ['I bought two furnitures.', 'I bought some furniture.'], answer: 1, whyHi: 'furniture Uncountable संज्ञा है।' }],
      advanced: [{ q: '"The jury ___ divided in their opinions."', options: ['is', 'are'], answer: 1, whyHi: 'जब समूह के सदस्य अलग-अलग राय रखें तब Plural verb ("are") लगती है।' }]
    },
    summary: { en: 'Know the 5 noun types, learn irregular plurals, and keep uncountable nouns (advice, news, information) singular.', hi: '5 प्रकार के Nouns पहचानें और advice/information/furniture में कभी "s" न लगाएँ।', nextHi: 'अगला पाठ: Ch 9 (Pronouns & Confusing Words)!' }
  });

  add({
    id: 'ch-09-pronouns', chapterId: 9, level: 'Beginner',
    titleEn: 'Pronouns, WH-Family & Confusing Words',
    titleHi: 'सर्वनाम (I/Me/My/Mine), WH-शब्द और Their/There/Your जैसे अंतर',
    prerequisites: ['Ch 8'],
    learningObjectives: ['Subject, Object, Possessive और Reflexive सर्वनामों का सही उपयोग।', 'WH-Family और Their/There, Your/You\'re में कभी गलती न करना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Pronoun Case Master Table', titleHi: 'सर्वनाम के चारों रूप',
        content: { headers: ['Subject', 'Object', 'Possessive Adj', 'Possessive Pron', 'Reflexive'], rows: [
          ['I', 'me', 'my + N', 'mine', 'myself'],
          ['We', 'us', 'our + N', 'ours', 'ourselves'],
          ['You', 'you', 'your + N', 'yours', 'yourself'],
          ['He', 'him', 'his + N', 'his', 'himself'],
          ['She', 'her', 'her + N', 'hers', 'herself'],
          ['They', 'them', 'their + N', 'theirs', 'themselves']
        ] } },
      { type: 'table', num: '2', titleEn: 'WH-Family Vocabulary', titleHi: 'प्रश्न पूछने वाले सभी 9 WH शब्द',
        content: { headers: ['WH Word', 'हिंदी अर्थ', 'Use / Example'], rows: [
          ['What / Which', 'क्या / कौन-सा', 'What is your name? · Which pen?'],
          ['Who / Whom / Whose', 'कौन / किसे / किसका', 'Who called? · Whose bag?'],
          ['Where / When / Why / How', 'कहाँ / कब / क्यों / कैसे', 'Where do you live? · How are you?']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Confusing Pairs: Their vs There · Your vs You\'re', titleHi: 'बोलने में एक जैसे पर अर्थ अलग!',
        content: { ruleHi: 'Their = उनका · There = वहाँ · Your = तुम्हारा · You\'re = You are.', wrong: 'There bags are here. / Your late.', right: 'Their bags are here. / You\'re late.', whyHi: 'अर्थ देखकर सही वर्तनी चुनें।' } }
    ],
    quiz: {
      beginner: [{ q: 'This pen is ___.', options: ['my', 'mine'], answer: 1, whyHi: 'अंत में अकेले अधिकार दिखाने के लिए "mine" लगता है।' }],
      intermediate: [{ q: '___ bag is on the desk?', options: ['Who', 'Whose', 'Whom'], answer: 1, whyHi: '"किसका" पूछने हेतु "Whose" लगता है।' }],
      advanced: [{ q: 'Between you and ___, this plan works.', options: ['I', 'me'], answer: 1, whyHi: 'Preposition (between) के बाद Object Pronoun ("me") आता है।' }]
    },
    summary: { en: 'Use Subject pronouns before verbs, Object pronouns after verbs/prepositions, and watch confusing pairs (their/there, your/you\'re).', hi: 'Verb से पहले Subject (I/he/she), बाद में Object (me/him/her) और WH-शब्द + Their/There अंतर हमेशा याद रखें।', nextHi: 'अगला पाठ: Ch 10 (Articles: a, an, the)!' }
  });

  add({
    id: 'ch-10-articles', chapterId: 10, level: 'Beginner',
    titleEn: 'Articles (a · an · the · Zero Article)',
    titleHi: 'a, an, the का सही नियम — ध्वनि (Sound) से पहचानो!',
    prerequisites: ['Ch 3', 'Ch 8'],
    learningObjectives: ['a बनाम an में पहली "आवाज़" से सही चुनाव।', 'निश्चित वस्तु/अद्वितीय नाम के लिए "the" और सामान्य बहुवचन/भाव के लिए Ø।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '3 Articles + Zero', titleHi: 'Articles के 3 प्रकार',
        content: { items: [
          { num: 'A', tone: 'emerald', titleEn: 'a + Consonant Sound', titleHi: 'व्यंजन ध्वनि', descHi: 'a boy, a university, a European' },
          { num: 'AN', tone: 'sky', titleEn: 'an + Vowel Sound', titleHi: 'स्वर ध्वनि', descHi: 'an apple, an hour, an MBA' },
          { num: 'THE', tone: 'amber', titleEn: 'Specific / Unique', titleHi: 'खास / एकमात्र', descHi: 'the sun, the Ganga, the book I bought' },
          { num: 'Ø', tone: 'rose', titleEn: 'Zero Article', titleHi: 'कोई Article नहीं', descHi: 'Gold is costly. / I love music.' }
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Sound Trap: University vs Hour', titleHi: 'अक्षर से धोखा न खाएँ',
        content: { ruleHi: '"University" (य — व्यंजन ध्वनि) = a · "Hour" (आ — स्वर ध्वनि) = an.', wrong: 'He waited for a hour in an university.', right: 'He waited for an hour in a university.', whyHi: 'Article का फ़ैसला हमेशा उच्चारण ध्वनि करती है।' } },
      { type: 'fillBlank', num: '3', titleEn: 'Fill a / an / the', titleHi: 'सही आर्टिकल भरो',
        content: { items: [
          { en: 'She is ___ honest officer.', hi: '"ऑनेस्ट" स्वर ध्वनि', answer: 'an' },
          { en: '___ earth moves around the sun.', hi: 'अद्वितीय ग्रह', answer: 'the' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'He bought ___ orange.', options: ['a', 'an', 'the'], answer: 1, whyHi: '"orange" स्वर ध्वनि "ऑ" से शुरू है।' }],
      intermediate: [{ q: 'She is ___ MLA from Jaipur.', options: ['a', 'an'], answer: 1, whyHi: 'M = /em/ ("ए" स्वर ध्वनि) → "an MLA"।' }],
      advanced: [{ q: '___ Honesty is the best policy.', options: ['A', 'The', 'No Article (Ø)'], answer: 2, whyHi: 'सामान्य भाववाचक संज्ञा से पहले Article नहीं लगता।' }]
    },
    summary: { en: 'Pick a/an strictly by first SOUND, use "the" for specific/unique nouns, and omit articles for general plurals or abstract nouns.', hi: 'a/an हमेशा ध्वनि से चुनें, खास/एकमात्र चीज़ के लिए the, और सामान्य भाव/बहुवचन में Ø।', nextHi: 'अगला पाठ: Ch 11 (Determiners, Demonstratives & Quantifiers)!' }
  });

  add({
    id: 'ch-11-determiners', chapterId: 11, level: 'Beginner–Intermediate',
    titleEn: 'Determiners, Demonstratives & Quantifiers',
    titleHi: 'This/That/These/Those + Some/Any/Much/Many/Few/Little',
    prerequisites: ['Ch 8', 'Ch 10'],
    learningObjectives: ['Demonstratives (यह/वह/ये/वे) सही दूरी और संख्या के अनुसार लगाना।', 'Many/Few (गिनने योग्य) बनाम Much/Little (मात्रा) का सटीक अंतर।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Demonstratives (Distance × Number)', titleHi: 'This · That · These · Those',
        content: { headers: ['दूरी', 'एकवचन (Singular)', 'बहुवचन (Plural)'], rows: [
          ['पास (Near)', 'This (यह) — This book', 'These (ये) — These books'],
          ['दूर (Far)', 'That (वह) — That tree', 'Those (वे) — Those trees']
        ] } },
      { type: 'table', num: '2', titleEn: 'Quantifiers Matrix', titleHi: 'Countable बनाम Uncountable मात्रा शब्द',
        content: { headers: ['Usage', 'Countable Plural', 'Uncountable'], rows: [
          ['बहुत (Many/Much)', 'many books, many friends', 'much water, much time'],
          ['थोड़ा (नगण्य/नकारात्मक)', 'few doubts (लगभग नहीं)', 'little hope (लगभग नहीं)'],
          ['थोड़ा-सा (सकारात्मक)', 'a few doubts (कुछ हैं)', 'a little hope (कुछ उम्मीद है)']
        ] } },
      { type: 'goldenRule', num: '3', titleEn: 'Some vs Any', titleHi: 'Some (+) बनाम Any (− / ?)',
        content: { ruleHi: 'सकारात्मक में "some", और नकारात्मक/प्रश्न में सामान्यतः "any" लगाएँ।', wrong: 'I do not have some money.', right: 'I do not have any money.', whyHi: 'Negative वाक्य में "any" स्वाभाविक होता है।' } }
    ],
    quiz: {
      beginner: [{ q: '___ books on that shelf are mine. (दूर व बहुवचन)', options: ['These', 'Those', 'That'], answer: 1, whyHi: 'दूर + बहुवचन = "Those"।' }],
      intermediate: [{ q: 'How ___ water do you drink daily?', options: ['many', 'much'], answer: 1, whyHi: 'water Uncountable है → "much"।' }],
      advanced: [{ q: '"___ knowledge is a dangerous thing." (थोड़ा-सा ज्ञान)', options: ['Little', 'A little'], answer: 1, whyHi: 'कुछ मात्रा के सकारात्मक अर्थ हेतु "A little" लगता है।' }]
    },
    summary: { en: 'Use this/these for near items and that/those for far; pick many/few for countable plurals and much/little for uncountables.', hi: 'पास=this/these, दूर=that/those; गिनने में many/few, मात्रा में much/little और कुछ सकारात्मक के लिए a few/a little।', nextHi: 'अगला पाठ: Ch 12 (Adjectives — विशेषण)!' }
  });

  add({
    id: 'ch-12-adjectives', chapterId: 12, level: 'Beginner',
    titleEn: 'Adjectives (Describing Words & Order)',
    titleHi: 'विशेषण — रंग, आकार, गुण व तुलना से वाक्य सुंदर बनाएँ',
    prerequisites: ['Ch 8'],
    learningObjectives: ['Noun की विशेषता बताने वाले शब्द पहचानना।', 'OSASCOMP विशेषण क्रम और Then बनाम Than का अंतर जानना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'What Adjectives Describe', titleHi: 'Adjective क्या बताते हैं?',
        content: { items: [
          { num: '01', tone: 'emerald', titleEn: 'Quality', titleHi: 'गुण / स्वभाव', descHi: 'honest, smart, brave, calm' },
          { num: '02', tone: 'sky', titleEn: 'Size & Age', titleHi: 'आकार व उम्र', descHi: 'tall, tiny, ancient, young' },
          { num: '03', tone: 'amber', titleEn: 'Color & Number', titleHi: 'रंग व संख्या', descHi: 'blue sky, three apples' }
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Confusing Pair: Than vs Then', titleHi: 'Than (तुलना) बनाम Then (तब/फिर)',
        content: { ruleHi: 'तुलना करते समय "than" लिखें, समय दिखाते समय "then" लिखें।', wrong: 'She is taller then me.', right: 'She is taller than me.', whyHi: 'Comparative degree के बाद हमेशा "than" लगता है।' } }
    ],
    quiz: {
      beginner: [{ q: '"a bright student" में Adjective कौन है?', options: ['a', 'bright', 'student'], answer: 1, whyHi: '"bright" छात्र की विशेषता बता रहा है।' }],
      intermediate: [{ q: 'Gold is costlier ___ silver.', options: ['then', 'than'], answer: 1, whyHi: 'तुलना में हमेशा "than" आता है।' }],
      advanced: [{ q: 'शुद्ध क्रम चुनें:', options: ['a red big car', 'a big red car'], answer: 1, whyHi: 'Size (big) हमेशा Color (red) से पहले आता है।' }]
    },
    summary: { en: 'Adjectives modify nouns. Follow natural order (size before color) and always use "than" for comparisons.', hi: 'Adjective संज्ञा की विशेषता बताते हैं। Size को Color से पहले रखें और तुलना के लिए "than" लिखें।', nextHi: 'अगला पाठ: Ch 13 (Adverbs — क्रियाविशेषण)!' }
  });

  add({
    id: 'ch-13-adverbs', chapterId: 13, level: 'Beginner–Intermediate',
    titleEn: 'Adverbs (How · When · Where · How Often)',
    titleHi: 'क्रियाविशेषण — काम कैसे, कब, कहाँ और कितनी बार हुआ',
    prerequisites: ['Ch 12'],
    learningObjectives: ['Manner (-ly), Time, Place व Frequency Adverbs पहचानना।', 'Good (Adjective) बनाम Well (Adverb) में सही चुनाव।'],
    sections: [
      { type: 'table', num: '1', titleEn: '4 Types of Adverbs', titleHi: 'Adverbs के 4 मुख्य प्रकार',
        content: { headers: ['Type', 'Question', 'Examples'], rows: [
          ['Manner (ढंग)', 'How?', 'slowly, neatly, bravely, well'],
          ['Time (समय)', 'When?', 'today, yesterday, soon, now'],
          ['Place (स्थान)', 'Where?', 'here, there, outside, upstairs'],
          ['Frequency (कितनी बार)', 'How often?', 'always, usually, often, never']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Good vs Well', titleHi: 'Good (विशेषण) बनाम Well (क्रियाविशेषण)',
        content: { ruleHi: 'Noun की विशेषता = good · Verb कैसे की = well।', wrong: 'She speaks English very good.', right: 'She speaks English very well.', whyHi: 'यहाँ बोलने के तरीके (Verb) का वर्णन हो रहा है।' } }
    ],
    quiz: {
      beginner: [{ q: '"He writes neatly." में Adverb कौन है?', options: ['He', 'writes', 'neatly'], answer: 2, whyHi: '"neatly" लिखने का ढंग बताता है।' }],
      intermediate: [{ q: 'The team played really ___.', options: ['good', 'well'], answer: 1, whyHi: 'Verb "played" हेतु Adverb "well" लगेगा।' }],
      advanced: [{ q: 'Frequency adverb (always/never) सामान्यतः कहाँ आता है?', options: ['Main Verb से पहले', 'वाक्य के सबसे अंत में हमेशा'], answer: 0, whyHi: 'She always studies. (be verb के बाद: She is always calm.)' }]
    },
    summary: { en: 'Adverbs tell how, when, where, or how often an action occurs. Use "well" (not "good") to describe actions.', hi: 'Adverb काम का ढंग/समय/जगह/आवृत्ति बताते हैं — काम अच्छा करने के लिए "well" बोलें।', nextHi: 'अगला पाठ: Ch 14 (Verbs — पहले से PDF Style में तैयार!)।' }
  });

  add({
    id: 'ch-17-prepositions', chapterId: 17, level: 'Beginner–Intermediate',
    titleEn: 'Prepositions (IN · ON · AT · Time & Place)',
    titleHi: 'पूर्वसर्ग — in, on, at, between, among, into का पक्का अंतर',
    prerequisites: ['Ch 8'],
    learningObjectives: ['समय व स्थान का IN → ON → AT पिरामिड नियम सीखना।', 'Between (2) बनाम Among (3+) और In बनाम Into का सही उपयोग।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'IN · ON · AT Triangle', titleHi: 'बड़ा → मध्यम → सटीक नियम',
        content: { items: [
          { num: 'IN', tone: 'emerald', titleEn: 'Big / Enclosed', titleHi: 'महीना, साल, बड़ा शहर, अंदर', descHi: 'in 2026, in May, in India, in the box' },
          { num: 'ON', tone: 'sky', titleEn: 'Surface / Day', titleHi: 'दिन, तारीख़, सतह पर', descHi: 'on Monday, on 15 Aug, on the table' },
          { num: 'AT', tone: 'amber', titleEn: 'Exact Point', titleHi: 'सटीक समय या बिंदु', descHi: 'at 7 AM, at night, at the door' }
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'In vs Into · Between vs Among', titleHi: 'गति और संख्या की पहचान',
        content: { ruleHi: 'अंदर स्थिर = in · बाहर से अंदर गति = into · दो के बीच = between · तीन+ के बीच = among।', wrong: 'He jumped in the pool.', right: 'He jumped into the pool.', whyHi: 'कूदने में बाहर से अंदर की गति है।' } }
    ],
    quiz: {
      beginner: [{ q: 'The meeting is ___ Monday.', options: ['in', 'on', 'at'], answer: 1, whyHi: 'दिन/तारीख़ के साथ "on" लगता है।' }],
      intermediate: [{ q: 'Share these sweets ___ three friends.', options: ['between', 'among'], answer: 1, whyHi: 'दो से अधिक लोगों हेतु "among"।' }],
      advanced: [{ q: 'I am good ___ Mathematics.', options: ['in', 'at', 'on'], answer: 1, whyHi: 'किसी विषय में निपुण = "good at"।' }]
    },
    summary: { en: 'Use the IN (broad) → ON (days/surfaces) → AT (exact point) rule for clear time and place prepositions.', hi: 'IN (साल/महीना/अंदर), ON (दिन/तारीख़/सतह), AT (सटीक समय/स्थान) याद रखें।', nextHi: 'अगला पाठ: Ch 18 (Conjunctions & Connectors)!' }
  });

  add({
    id: 'ch-18-conjunctions', chapterId: 18, level: 'Beginner–Intermediate',
    titleEn: 'Conjunctions & Connectors (FANBOYS)',
    titleHi: 'वाक्य जोड़ने वाले शब्द — and, but, because, although, so',
    prerequisites: ['Ch 7'],
    learningObjectives: ['FANBOYS संयोजकों का सही अर्थ व विराम चिह्न जानना।', 'Although के साथ कभी "but" न लगाने का नियम।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Key Everyday Connectors', titleHi: 'ज़रूरी संयोजक शब्द',
        content: { headers: ['Connector', 'हिंदी अर्थ', 'Example'], rows: [
          ['and / but / or', 'और / लेकिन / या', 'I read and write. · Tired, but happy.'],
          ['because / so', 'क्योंकि / इसलिए', 'She passed because she worked hard.'],
          ['although / though', 'यद्यपि / हालाँकि', 'Although it rained, we played.']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Although + Yet (NEVER But!)', titleHi: 'Although के साथ कभी "but" न लगाएँ',
        content: { ruleHi: 'अंग्रेज़ी में "Although ... but ..." गलत जोड़ी है; सिर्फ़ कॉमा या "yet" लगाएँ।', wrong: 'Although he was tired, but he studied.', right: 'Although he was tired, he studied.', whyHi: 'एक ही वाक्य में दो विपरीत संयोजक (although + but) साथ नहीं लगते।' } }
    ],
    quiz: {
      beginner: [{ q: 'I stayed home ___ it was raining.', options: ['because', 'but'], answer: 0, whyHi: 'कारण बताने हेतु "because" लगता है।' }],
      intermediate: [{ q: 'Although he tried hard, ___ he failed.', options: ['but', 'yet / (nothing)'], answer: 1, whyHi: 'Although के साथ "but" नहीं लगता।' }],
      advanced: [{ q: '"Not only ... ___ also ..." सही जोड़ी पूरी करें।', options: ['and', 'but'], answer: 1, whyHi: 'सही Correlative जोड़ी: Not only ... but also ...' }]
    },
    summary: { en: 'Use connectors to join ideas smoothly, and never pair "although" with "but" in the same sentence.', hi: 'कारण=because, परिणाम=so, विरोध=but/although। Although के साथ कभी but न लगाएँ।', nextHi: 'अगला पाठ: Ch 19 (Interjections & Discourse Markers)!' }
  });

  add({
    id: 'ch-19-interjections', chapterId: 19, level: 'Beginner',
    titleEn: 'Interjections & Spoken Discourse Markers',
    titleHi: 'भावनाएँ व स्वाभाविक बोलचाल संकेत — Wow!, Well, Actually, Oh!',
    prerequisites: ['Ch 18'],
    learningObjectives: ['अचानक भावना व्यक्त करने वाले शब्दों पर विस्मयादिबोधक (!) लगाना।', 'Well, Actually, By the way, You see से स्वाभाविक अंग्रेज़ी बोलना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'Feelings & Spoken Glue', titleHi: 'भावना व बातचीत संकेत',
        content: { items: [
          { num: '!', tone: 'emerald', titleEn: 'Joy / Praise', titleHi: 'खुशी व सराहना', descHi: 'Hurrah! · Wow! · Well done!' },
          { num: '!', tone: 'rose', titleEn: 'Surprise / Oops', titleHi: 'आश्चर्य / गलती', descHi: 'Oh! · Oops! · Alas!' },
          { num: '…', tone: 'sky', titleEn: 'Discourse Markers', titleHi: 'बोलचाल जोड़ने वाले', descHi: 'Well, · Actually, · By the way,' }
        ] } },
      { type: 'dialogue', num: '2', titleEn: 'Natural Spoken English', titleHi: 'स्वाभाविक बातचीत का नमूना',
        content: { lines: [
          { speaker: 'Aarav', en: 'Hey! Guess what? I scored 95% in the mock test!', hi: 'अरे वाह! जानते हो? मॉक टेस्ट में मेरे 95% आए!' },
          { speaker: 'Meera', en: 'Wow! Congratulations! Well, your daily practice paid off.', hi: 'वाह! बधाई हो! तुम्हारा रोज़ का अभ्यास रंग लाया।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'गलती हो जाने पर हल्की प्रतिक्रिया क्या होगी?', options: ['Hurrah!', 'Oops!', 'Alas!'], answer: 1, whyHi: 'छोटी गलती पर "Oops!" बोलते हैं।' }],
      intermediate: [{ q: '"___, I prefer tea over coffee." (विनम्रता से सही बात बताना)', options: ['Actually', 'Oops'], answer: 0, whyHi: 'विचार स्पष्ट करने हेतु "Actually," का उपयोग होता है।' }],
      advanced: [{ q: 'Discourse markers बोलचाल में क्या काम करते हैं?', options: ['बात का प्रवाह व लहज़ा स्पष्ट करते हैं', 'Verb का काल बदलते हैं'], answer: 0, whyHi: 'ये वाक्य के व्याकरणिक काल को नहीं, बल्कि संवाद प्रवाह को दिशा देते हैं।' }]
    },
    summary: { en: 'Interjections add emotion and discourse markers (Well, Actually, By the way) make spoken English sound natural.', hi: 'Interjections भावना और Discourse Markers बोलचाल में स्वाभाविक लय लाते हैं।', nextHi: '🎉 Stage 0–1 पूर्ण! अगला: Stage 2 (Ch 20 Sentence Elements)!' }
  });
})(window);
