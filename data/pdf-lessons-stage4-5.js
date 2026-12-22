/* ==========================================================================
   GrammarSimulator Studio v3.2.0 — PDF-Style Zero-to-Master: Stage 4 & Stage 5
   25 Chapters (Ch 51–60 Practical Mastery + Ch 61–75 Friendly Linguistics)
   Easy Devanagari Hindi + English analogies, crisp tables & 3-level quizzes.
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

  /* ========================= STAGE 4 (Ch 51–60) ========================= */

  add({
    id: 'ch-51-morphology', chapterId: 51, level: 'Upper-Intermediate',
    titleEn: 'Word Formation: Prefixes, Suffixes & Roots',
    titleHi: 'शब्द निर्माण — एक रूट से 10 नए अंग्रेज़ी शब्द बनाना सीखें',
    prerequisites: ['Ch 5'],
    learningObjectives: ['Prefix (उपसर्ग) से अर्थ बदलना और Suffix (प्रत्यय) से शब्द-वर्ग (Noun/Adj/Adv) पहचानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Prefix + Root + Suffix', titleHi: 'शब्द के 3 हिस्से',
        content: { headers: ['Part', 'Role', 'Examples'], rows: [
          ['Prefix (आगे)', 'अर्थ उलटा या नया करता है', 'un-happy · dis-agree · re-write · pre-view'],
          ['Root (जड़)', 'असली मुख्य अर्थ', 'act · care · port · bio · graph'],
          ['Suffix (पीछे)', 'Part of Speech बदलता है', '-tion (Noun) · -ful (Adj) · -ly (Adv) · -ize (Verb)']
        ] } },
      { type: 'memoryTrick', num: '2', titleEn: '1 Root = Whole Word Family', titleHi: 'ACT से 5 शब्द एक साथ',
        content: { lines: [
          'act (Verb: काम करना) → action (Noun: कार्य) → active (Adj: सक्रिय) → actively (Adv: सक्रियता से) → actor (Noun: अभिनेता)।',
          'नया शब्द पढ़ते समय पहले Prefix और Suffix अलग कर दो — 70% अर्थ खुद समझ आ जाएगा!'
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"un-" जोड़ने पर happy का अर्थ क्या होता है?', options: ['ज़्यादा खुश', 'दुखी / नाखुश'], answer: 1, whyHi: 'un- एक नकारात्मक Prefix है।' }],
      intermediate: [{ q: '"-ment" और "-tion" अंत वाले शब्द सामान्यतः क्या होते हैं?', options: ['Nouns', 'Verbs'], answer: 0, whyHi: 'development, education दोनों संज्ञा (Noun) हैं।' }],
      advanced: [{ q: '"Rewrite" में "re-" का अर्थ क्या है?', options: ['फिर से (again)', 'पहले (before)'], answer: 0, whyHi: 're- हमेशा दोहराने का भाव देता है।' }]
    },
    summary: { en: 'Prefixes flip meaning, roots hold the core idea, and suffixes decide the part of speech.', hi: 'Prefix अर्थ बदलता है, Root मूल अर्थ रखता है और Suffix शब्द का वर्ग (Noun/Adj/Adv) तय करता है।', nextHi: 'अगला पाठ: Ch 52 (Spelling Rules)!' }
  });

  add({
    id: 'ch-52-spelling', chapterId: 52, level: 'Intermediate',
    titleEn: 'Spelling & Orthographic Patterns',
    titleHi: 'वर्तनी के सुनहरे नियम — बिना रटे सही Spelling लिखें',
    prerequisites: ['Ch 3', 'Ch 51'],
    learningObjectives: ['Silent-e drop, y→ies/ied, doubling rule और i before e नियमों का अभ्यास।'],
    sections: [
      { type: 'table', num: '1', titleEn: '4 Golden Spelling Rules', titleHi: '4 सबसे उपयोगी वर्तनी नियम',
        content: { headers: ['Rule', 'Example', 'हिंदी ट्रिक'], rows: [
          ['Drop silent -e + ing', 'make → making · write → writing', 'ing से पहले अंतिम e हटाओ'],
          ['Consonant + y → ies/ied', 'baby → babies · try → tried', 'y से पहले व्यंजन हो तो i बनाओ'],
          ['Vowel + y → just +s/+ed', 'play → plays · enjoy → enjoyed', 'y से पहले स्वर हो तो कुछ मत बदलो'],
          ['CVC doubling (1 syllable)', 'run → running · stop → stopped', 'अंतिम व्यंजन डबल करो']
        ] } },
      { type: 'errorDetect', num: '2', titleEn: 'Top Spelling Traps', titleHi: 'सबसे ज़्यादा गलत लिखे जाने वाले शब्द',
        content: { items: [
          { wrong: 'I am writeing a letter.', correct: 'I am writing a letter.', whyHi: 'silent -e हटाकर ing लगता है।' },
          { wrong: 'He recieved the parcel.', correct: 'He received the parcel.', whyHi: 'c के बाद "ei" आता है (i before e except after c)।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'सही स्पेलिंग चुनें:', options: ['runing', 'running'], answer: 1, whyHi: 'run (CVC) में अंतिम n डबल होता है।' }],
      intermediate: [{ q: '"study + ed" का सही रूप क्या है?', options: ['studyed', 'studied'], answer: 1, whyHi: 'व्यंजन (d) के बाद y बदलकर i बनता है।' }],
      advanced: [{ q: 'कौन-सा शब्द सही लिखा है?', options: ['beleive', 'believe'], answer: 1, whyHi: 'c के बिना i पहले और e बाद में (believe)।' }]
    },
    summary: { en: 'Drop silent e before -ing, swap consonant+y to i, double short CVC endings, and check "ei" after c.', hi: 'ये 4 नियम याद रखकर हज़ारों अंग्रेज़ी शब्दों की स्पेलिंग बिना रटे सही लिख सकते हैं।', nextHi: 'अगला पाठ: Ch 53 (Countability & Complex Noun Phrases)!' }
  });

  add({
    id: 'ch-53-countability-np', chapterId: 53, level: 'Upper-Intermediate',
    titleEn: 'Countability & Complex Noun Phrases',
    titleHi: 'गणनीय/अगणनीय संज्ञाएँ और लंबे Noun Phrases (information · advice · furniture)',
    prerequisites: ['Ch 8', 'Ch 11'],
    learningObjectives: ['Uncountable nouns को गिनने के सही तरीके (a piece of...) और लंबे Noun Phrase का Head Noun पहचानना।'],
    sections: [
      { type: 'goldenRule', num: '1', titleEn: 'No Plural "-s" on Uncountable Nouns', titleHi: 'इन शब्दों में कभी "s" मत लगाएँ',
        content: {
          ruleHi: 'advice, information, furniture, luggage, news, scenery — ये अनगिनत हैं। गिनने के लिए "a piece of / some" लगाएँ।',
          wrong: 'He gave me many good advices.',
          right: 'He gave me many pieces of good advice.',
          whyHi: 'advice का plural "advices" नहीं होता।'
        } },
      { type: 'stepAnalysis', num: '2', titleEn: 'Find the Real Head Noun', titleHi: 'Verb किसके हिसाब से लगेगी?',
        content: { sentence: 'The quality of these apples is great.', steps: [
          { label: 'Full Subject NP', answer: 'The quality of these apples', noteHi: 'पूरा लंबा Subject।' },
          { label: 'Head Noun', answer: 'quality', noteHi: 'मुख्य शब्द एकवचन (Singular) है।' },
          { label: 'Correct Verb', answer: 'is', noteHi: 'apples देखकर are नहीं लगाना!' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'सही वाक्य चुनें:', options: ['I bought new furnitures.', 'I bought new furniture.'], answer: 1, whyHi: 'furniture uncountable है।' }],
      intermediate: [{ q: '"The news ___ very encouraging."', options: ['is', 'are'], answer: 0, whyHi: 'news देखने में plural है पर एकवचन है।' }],
      advanced: [{ q: '"A box of twelve chocolates ___ on the table."', options: ['is', 'are'], answer: 0, whyHi: 'Head Noun "box" एकवचन है, इसलिए "is" लगेगा।' }]
    },
    summary: { en: 'Count uncountable nouns with "a piece of..." and always match the verb to the Head Noun, not the nearest word.', hi: 'Uncountable शब्दों के आगे "s" न लगाएँ और Verb हमेशा मुख्य (Head) Noun के अनुसार लगाएँ।', nextHi: 'अगला पाठ: Ch 54 (Collocations)!' }
  });

  add({
    id: 'ch-54-collocations', chapterId: 54, level: 'Upper-Intermediate',
    titleEn: 'Collocations & Natural Word Pairs',
    titleHi: 'शब्द-संगति — कौन-सा शब्द किसके साथ प्राकृतिक लगता है (make vs do)',
    prerequisites: ['Ch 14', 'Ch 34'],
    learningObjectives: ['make/do, heavy/strong, take/have के प्राकृतिक अंग्रेज़ी जोड़े बोलना और लिखना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'High-Value Daily Collocations', titleHi: 'रोज़मर्रा की सही जोड़ियाँ',
        content: { headers: ['❌ Unnatural', '✅ Natural Collocation', 'हिंदी अर्थ'], rows: [
          ['do a mistake', 'make a mistake', 'गलती करना'],
          ['make homework', 'do homework', 'होमवर्क करना'],
          ['strong rain', 'heavy rain', 'तेज़ बारिश'],
          ['say the truth', 'tell the truth', 'सच बोलना'],
          ['make a photo', 'take a photo', 'फ़ोटो खींचना'],
          ['give an exam (student)', 'take an exam', 'परीक्षा देना']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Please ___ a decision quickly."', options: ['do', 'make'], answer: 1, whyHi: 'निर्णय लेने के लिए "make a decision" स्वाभाविक है।' }],
      intermediate: [{ q: 'तेज़ बारिश को अंग्रेज़ी में क्या कहते हैं?', options: ['strong rain', 'heavy rain'], answer: 1, whyHi: 'rain/traffic के साथ heavy आता है।' }],
      advanced: [{ q: 'छात्र परीक्षा देता है — अंग्रेज़ी में सही जोड़ी क्या है?', options: ['take an exam', 'give an exam'], answer: 0, whyHi: 'शिक्षक give करता है, छात्र take करता है।' }]
    },
    summary: { en: 'Collocations are natural word partnerships (make a mistake, heavy rain, tell the truth) that make English sound fluent.', hi: 'शब्दों की सही जोड़ी (Collocation) जानने से अंग्रेज़ी अनुवाद जैसी नहीं, प्राकृतिक लगती है।', nextHi: 'अगला पाठ: Ch 55 (Idioms)!' }
  });

  add({
    id: 'ch-55-idioms', chapterId: 55, level: 'Upper-Intermediate',
    titleEn: 'Idioms & Fixed Expressions',
    titleHi: 'मुहावरे और स्थिर अभिव्यक्तियाँ — शब्दों के पार छिपा असली अर्थ',
    prerequisites: ['Ch 34', 'Ch 54'],
    learningObjectives: ['रोज़मर्रा व प्रतियोगी परीक्षाओं के प्रमुख अंग्रेज़ी मुहावरों को संदर्भ में प्रयोग करना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '8 Must-Know Idioms', titleHi: '8 ज़रूरी मुहावरे',
        content: { headers: ['Idiom', 'Real Meaning (EN)', 'हिंदी अर्थ / भाव'], rows: [
          ['Piece of cake', 'Very easy task', 'बहुत आसान काम'],
          ['Break the ice', 'Start a friendly talk', 'बातचीत शुरू करना / झिझक तोड़ना'],
          ['Once in a blue moon', 'Very rarely', 'ईद का चाँद (कभी-कभार)'],
          ['Hit the books', 'Study seriously', 'मन लगाकर पढ़ना'],
          ['Under the weather', 'Slightly unwell', 'तबीयत ठीक न होना'],
          ['Cost an arm and a leg', 'Very expensive', 'बहुत महँगा पड़ना'],
          ['Spill the beans', 'Reveal a secret', 'राज़ खोल देना'],
          ['Blessing in disguise', 'Good hidden in bad', 'छुपा हुआ वरदान']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"This test was a piece of cake." का क्या मतलब है?', options: ['केक मिला', 'परीक्षा बहुत आसान थी'], answer: 1, whyHi: 'मुहावरे का सीधा शाब्दिक अर्थ नहीं लेते।' }],
      intermediate: [{ q: '"Once in a blue moon" का सही हिंदी अर्थ?', options: ['हर रोज़', 'बहुत कभी-कभार'], answer: 1, whyHi: 'अत्यंत दुर्लभ घटना।' }],
      advanced: [{ q: 'राज़ खोल देने के लिए कौन-सा मुहावरा है?', options: ['Spill the beans', 'Break a leg'], answer: 0, whyHi: 'Break a leg = शुभकामनाएँ; Spill the beans = राज़ खोलना।' }]
    },
    summary: { en: 'Never translate idioms word-for-word; learn their figurative meaning and situation.', hi: 'मुहावरों का शब्द-दर-शब्द अनुवाद न करें, उनका छिपा भाव और परिस्थिति याद रखें।', nextHi: 'अगला पाठ: Ch 56 (Common Errors by Hindi Speakers)!' }
  });

  add({
    id: 'ch-56-hindi-errors', chapterId: 56, level: 'All Levels',
    titleEn: 'Top Errors by Hindi Speakers (Hinglish Fixes)',
    titleHi: 'हिंदी भाषियों की 8 सबसे आम अंग्रेज़ी गलतियाँ और उनका पक्का इलाज',
    prerequisites: ['Ch 17', 'Ch 24', 'Ch 26'],
    learningObjectives: ['सीधे हिंदी से अनुवाद करने पर होने वाली आम गलतियों को तुरंत सुधारना।'],
    sections: [
      { type: 'errorDetect', num: '1', titleEn: 'Fix Classic Indian-English Mistakes', titleHi: 'गलत बनाम सही — खुद जाँचें',
        content: { items: [
          { wrong: 'Myself Raj from Delhi.', correct: 'My name is Raj. I am from Delhi.', whyHi: 'Myself से परिचय नहीं देते; My name is / I am सही है।' },
          { wrong: 'Please return back my book.', correct: 'Please return my book.', whyHi: 'return में "back" पहले से शामिल है।' },
          { wrong: 'I am having two brothers.', correct: 'I have two brothers.', whyHi: 'रिश्ता/स्वामित्व बताने वाले have को Continuous में नहीं लगाते।' },
          { wrong: 'He didn\'t told me.', correct: 'He didn\'t tell me.', whyHi: 'didn\'t के बाद हमेशा V1 आता है।' },
          { wrong: 'She is more taller than me.', correct: 'She is taller than me.', whyHi: 'डबल comparative (more taller) गलत है।' },
          { wrong: 'We discussed about the plan.', correct: 'We discussed the plan.', whyHi: 'discuss के साथ about नहीं लगता।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'परिचय देने का सही तरीका क्या है?', options: ['Myself Riya.', 'I am Riya. / My name is Riya.'], answer: 1, whyHi: 'Myself एक reflexive pronoun है, Subject नहीं।' }],
      intermediate: [{ q: 'सही वाक्य चुनें:', options: ['Repeat again please.', 'Please repeat.'], answer: 1, whyHi: 'repeat में "again" छिपा है।' }],
      advanced: [{ q: 'कौन-सा वाक्य व्याकरण की दृष्टि से पूरी तरह सही है?', options: ['He entered into the room.', 'He entered the room.'], answer: 1, whyHi: 'कमरे में शारीरिक प्रवेश के लिए enter के बाद into नहीं लगता।' }]
    },
    summary: { en: 'Drop redundant pairs (return back, repeat again), avoid "Myself" introductions, and use V1 after did/didn\'t.', hi: 'return back, repeat again, Myself और discuss about जैसी सीधी अनुवाद गलतियाँ छोड़कर तुरंत स्मार्ट बोलें।', nextHi: 'अगला पाठ: Ch 57 (Editing & Proofreading)!' }
  });

  add({
    id: 'ch-57-editing', chapterId: 57, level: 'Upper-Intermediate',
    titleEn: 'Editing & Proofreading Checklist',
    titleHi: 'संपादन और प्रूफ़रीडिंग — अपना उत्तर या निबंध भेजने से पहले 5-मिनट जाँच',
    prerequisites: ['Ch 50', 'Ch 56'],
    learningObjectives: ['CUPS (Capitalisation, Usage, Punctuation, Spelling) चेकलिस्ट से लेख की हर गलती पकड़ना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'The C-U-P-S Editing Formula', titleHi: '4-चरणीय प्रूफ़रीडिंग जाँच',
        content: { items: [
          { num: 'C', tone: 'sky', titleEn: 'Capitalisation', titleHi: 'बड़े अक्षर', descHi: 'पहला अक्षर, नाम, देश, I।' },
          { num: 'U', tone: 'emerald', titleEn: 'Usage & Grammar', titleHi: 'व्याकरण व काल', descHi: 'Tense, Subject-Verb, Article, Preposition।' },
          { num: 'P', tone: 'amber', titleEn: 'Punctuation', titleHi: 'विराम चिह्न', descHi: 'Full stop, Comma, Question mark, Apostrophe।' },
          { num: 'S', tone: 'rose', titleEn: 'Spelling', titleHi: 'वर्तनी जाँच', descHi: 'there/their, your/you\'re, silent letters।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'CUPS में "U" का अर्थ क्या है?', options: ['Underline', 'Usage (Grammar)'], answer: 1, whyHi: 'Usage = व्याकरण और शब्द-प्रयोग की जाँच।' }],
      intermediate: [{ q: 'एक पैराग्राफ़ में कितने मुख्य विचार होना अच्छा है?', options: ['एक स्पष्ट मुख्य विचार', 'सब कुछ उलझाकर'], answer: 0, whyHi: 'एक पैराग्राफ़ = एक मुख्य विषय।' }],
      advanced: [{ q: 'लंबे लेख को प्रूफ़रीड करते समय क्या सबसे असरदार है?', options: ['ज़ोर से पढ़कर देखना (Read aloud)', 'आँख बंद करके छोड़ना'], answer: 0, whyHi: 'बोलकर पढ़ने से छूटे शब्द और अटपटे वाक्य तुरंत पकड़ में आते हैं।' }]
    },
    summary: { en: 'Always run a quick C-U-P-S pass (Capitals, Usage, Punctuation, Spelling) before submitting any writing.', hi: 'कोई भी ईमेल, पत्र या उत्तर जमा करने से पहले C-U-P-S जाँच जरूर करें।', nextHi: 'अगला पाठ: Ch 58 (Practical Writing)!' }
  });

  add({
    id: 'ch-58-practical-writing', chapterId: 58, level: 'Intermediate–Advanced',
    titleEn: 'Practical English Writing (Email · Letter · Notice · Resume)',
    titleHi: 'व्यावहारिक लेखन — ईमेल, आवेदन पत्र, नोटिस और रिज़्यूमे का साफ़ ढाँचा',
    prerequisites: ['Ch 50', 'Ch 57'],
    learningObjectives: ['Formal Email और Application में सही अभिवादन (Yours faithfully बनाम sincerely) चुनना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '5 Real-Life Formats at a Glance', titleHi: '5 ज़रूरी फ़ॉर्मेट',
        content: { headers: ['Format', 'Opening', 'Closing Tip'], rows: [
          ['Formal Email', 'Dear Sir/Madam, / Dear Mr. Rao,', 'Subject clear रखें; छोटा व सभ्य लिखें'],
          ['Leave Application', 'To The Principal / Manager', 'तारीख़ और कारण एक लाइन में स्पष्ट'],
          ['Notice', 'NOTICE (Box + Date + Heading)', 'Who · What · When · Where जरूर दें'],
          ['Resume / CV', 'Name · Contact · Objective · Skills', 'Action verbs (Led, Built, Managed) लगाएँ'],
          ['Paragraph', 'Topic → Evidence → Conclusion', 'सरल व जुड़े हुए वाक्य (however, therefore)']
        ] } },
      { type: 'goldenRule', num: '2', titleEn: 'Yours faithfully vs Yours sincerely', titleHi: 'सबसे मशहूर पत्र नियम',
        content: {
          ruleHi: 'नाम नहीं पता (Dear Sir/Madam) → Yours faithfully · नाम पता है (Dear Mr. Sharma) → Yours sincerely।',
          wrong: 'Dear Sir/Madam, ... Yours sincerely',
          right: 'Dear Sir/Madam, ... Yours faithfully',
          whyHi: 'अज्ञात प्राप्तकर्ता के लिए faithfully और नामित व्यक्ति के लिए sincerely मानक नियम है।'
        } }
    ],
    quiz: {
      beginner: [{ q: '"Dear Mr. Verma," से शुरू पत्र का समापन कैसे करें?', options: ['Yours faithfully', 'Yours sincerely'], answer: 1, whyHi: 'जब नाम लिखा हो तो sincerely लगता है।' }],
      intermediate: [{ q: 'औपचारिक ईमेल में सबसे पहले पाठक क्या देखता है?', options: ['Subject Line', 'Footer'], answer: 0, whyHi: 'स्पष्ट Subject ईमेल का उद्देश्य तुरंत बताता है।' }],
      advanced: [{ q: 'Notice में "W" जानकारी कौन-सी ज़रूरी है?', options: ['What, When, Where', 'Only jokes'], answer: 0, whyHi: 'क्या, कब और कहाँ — नोटिस के तीन स्तंभ हैं।' }]
    },
    summary: { en: 'Match greeting to closing (Sir/Madam → faithfully; Name → sincerely) and keep messages clear and structured.', hi: 'पत्र और ईमेल में छोटा, स्पष्ट व विनम्र ढाँचा रखें और Sir/Madam के साथ faithfully लगाएँ।', nextHi: 'अगला पाठ: Ch 59 (Academic & Professional Grammar)!' }
  });

  add({
    id: 'ch-59-academic-grammar', chapterId: 59, level: 'Advanced',
    titleEn: 'Academic & Professional Grammar',
    titleHi: 'शैक्षणिक व ऑफिस अंग्रेज़ी — सभ्य, निष्पक्ष और प्रभावशाली भाषा',
    prerequisites: ['Ch 35', 'Ch 46', 'Ch 58'],
    learningObjectives: ['Hedging (may/suggests), Formal Connectors (however/therefore) और Nominalisation समझना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Upgrade Everyday → Academic English', titleHi: 'सामान्य से पेशेवर रूप',
        content: { headers: ['Casual', 'Academic / Formal', 'हिंदी भाव'], rows: [
          ['a lot of', 'numerous / significant', 'काफ़ी अधिक'],
          ['but', 'however / nevertheless', 'फिर भी / तथापि'],
          ['so', 'therefore / consequently', 'इसलिए / फलस्वरूप'],
          ['shows 100%', 'suggests / indicates (hedging)', 'संकेत देता है'],
          ['get better', 'improve / enhance', 'सुधार करना']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'औपचारिक लेखन में "but" की जगह क्या अच्छा है?', options: ['however', 'gonna'], answer: 0, whyHi: 'however मानक औपचारिक संयोजक है।' }],
      intermediate: [{ q: 'Academic writing में "hedging" (may, appears to) क्यों प्रयोग होती है?', options: ['अति-दावे से बचकर सटीक रहने के लिए', 'वाक्य लंबा करने के लिए'], answer: 0, whyHi: 'शोध व रिपोर्ट में संतुलित दावा करना सही माना जाता है।' }],
      advanced: [{ q: 'रिपोर्ट में contractions (don\'t, can\'t) का क्या नियम है?', options: ['अक्सर पूरा रूप (do not, cannot) लिखते हैं', 'हमेशा emoji लगाते हैं'], answer: 0, whyHi: 'पूर्ण रूप औपचारिक स्पष्टता बढ़ाते हैं।' }]
    },
    summary: { en: 'Formal writing avoids slang/contractions, uses precise verbs, connectors (however/therefore), and balanced hedging.', hi: 'ऑफ़िस और शैक्षणिक लेखन में पूरा रूप (do not), सटीक शब्द व संतुलित तर्क (indicates/however) प्रयोग करें।', nextHi: 'अगला पाठ: Ch 60 (Style & Register)!' }
  });

  add({
    id: 'ch-60-style-register', chapterId: 60, level: 'Advanced',
    titleEn: 'Style, Register & Tone Choices',
    titleHi: 'शैली व टोन — दोस्त, शिक्षक और बॉस से अलग-अलग ढंग से बात करना',
    prerequisites: ['Ch 58', 'Ch 59'],
    learningObjectives: ['Casual, Neutral और Formal register के बीच स्थिति के अनुसार भाषा चुनना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'One Request in 3 Registers', titleHi: 'एक ही बात — 3 अलग स्तर',
        content: { items: [
          { num: '1', tone: 'emerald', titleEn: 'Casual (दोस्त)', titleHi: 'बोलचाल', descHi: '"Hey, send me the notes!"' },
          { num: '2', tone: 'sky', titleEn: 'Neutral (सहकर्मी)', titleHi: 'सामान्य सभ्य', descHi: '"Could you share the notes today?"' },
          { num: '3', tone: 'amber', titleEn: 'Formal (बॉस/प्रिंसिपल)', titleHi: 'औपचारिक', descHi: '"I would appreciate it if you could share the notes."' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'बॉस से छुट्टी माँगते समय कौन-सा Register चुनेंगे?', options: ['Casual', 'Formal'], answer: 1, whyHi: 'कार्यस्थल पर औपचारिक और सभ्य भाषा उपयुक्त है।' }],
      intermediate: [{ q: '"Hey buddy, what\'s up?" किस Register का उदाहरण है?', options: ['Casual', 'Academic'], answer: 0, whyHi: 'यह दोस्तों के बीच अनौपचारिक बोलचाल है।' }],
      advanced: [{ q: 'Register का चुनाव किस पर निर्भर करता है?', options: ['श्रोता, उद्देश्य और संदर्भ', 'केवल शब्द की लंबाई'], answer: 0, whyHi: 'Audience + Purpose + Context से टोन तय होता है।' }]
    },
    summary: { en: 'Great English is not always fancy—it matches the right register (casual, neutral, or formal) to the audience.', hi: 'अच्छी अंग्रेज़ी का अर्थ कठिन शब्द नहीं, बल्कि सही श्रोता व माहौल के अनुसार सही टोन चुनना है।', nextHi: 'Stage 4 पूर्ण! अब Stage 5 (Linguistics — आसान भाषा में): Ch 61!' }
  });

  /* ========================= STAGE 5 (Ch 61–75) ========================= */

  add({
    id: 'ch-61-descriptive-prescriptive', chapterId: 61, level: 'Advanced (Linguistics)',
    titleEn: 'Descriptive vs Prescriptive Grammar',
    titleHi: 'वर्णनात्मक बनाम निर्देशात्मक — लोग असल में कैसे बोलते हैं बनाम किताब क्या कहती है',
    prerequisites: ['Ch 60'],
    learningObjectives: ['School rules (Prescriptive) और Real usage study (Descriptive) का अंतर स्पष्ट करना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Two Lenses on Grammar', titleHi: 'व्याकरण देखने के 2 चश्मे',
        content: { headers: ['Approach', 'Question It Asks', 'Example'], rows: [
          ['Prescriptive (निर्देशात्मक)', '"सही नियम क्या होना चाहिए?"', 'Don\'t end a sentence with a preposition.'],
          ['Descriptive (वर्णनात्मक)', '"लोग असल में कैसे बोलते हैं?"', 'Who are you talking to? (सभी बोलते हैं!)']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'भाषाविद् (Linguists) किस दृष्टिकोण को अपनाते हैं?', options: ['Descriptive', 'सिर्फ डांटने वाला'], answer: 0, whyHi: 'भाषाविद् असली भाषा प्रयोग का निष्पक्ष अध्ययन करते हैं।' }],
      intermediate: [{ q: 'परीक्षा व औपचारिक लेखन के लिए क्या ज़रूरी है?', options: ['Prescriptive / Standard norms', 'कोई भी गलत रूप'], answer: 0, whyHi: 'मानक नियम परीक्षा व प्रोफ़ेशनल लेखन में अपेक्षित होते हैं।' }],
      advanced: [{ q: 'कहावत "Grammar evolves with speakers" किस विचार से जुड़ी है?', options: ['Descriptive view', 'Rigid view'], answer: 0, whyHi: 'जीवित भाषा समय के साथ बदलती है।' }]
    },
    summary: { en: 'Prescriptive grammar guides formal standards; descriptive grammar records how people really speak.', hi: 'Prescriptive बताता है कि मानक नियम क्या हैं; Descriptive दिखाता है कि समाज वास्तव में कैसे बोलता है।', nextHi: 'अगला पाठ: Ch 62 (Traditional vs Modern Grammar)!' }
  });

  add({
    id: 'ch-62-traditional-modern', chapterId: 62, level: 'Advanced (Linguistics)',
    titleEn: 'Traditional vs Modern Grammar',
    titleHi: 'पारंपरिक बनाम आधुनिक व्याकरण (12 Tenses स्कूल मॉडल बनाम Tense+Aspect)',
    prerequisites: ['Ch 25', 'Ch 61'],
    learningObjectives: ['Traditional Latin-based rules और Modern Cambridge/Huddleston विश्लेषण की तुलना समझना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'How Views Differ', titleHi: 'स्कूल और आधुनिक दृष्टि की तुलना',
        content: { headers: ['Topic', 'Traditional School Model', 'Modern Linguistics'], rows: [
          ['Tenses', '12 Tenses (Present/Past/Future × 4)', '2 Grammatical Tenses (Past/Non-past) + Aspect + Modals'],
          ['Word Classes', '8 Parts of Speech', 'Determiners, Auxiliaries आदि अलग वर्ग'],
          ['Future "will"', 'Future Tense', 'Modal Auxiliary expressing future time']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'स्कूल और प्रतियोगी परीक्षाओं में कौन-सा ढाँचा प्रचलित है?', options: ['12 Tense Forms', 'सिर्फ 2 रूप'], answer: 0, whyHi: '12 Tense मॉडल सीखने के लिए सबसे सरल है।' }],
      intermediate: [{ q: 'आधुनिक भाषाविज्ञान "will" को क्या मानता है?', options: ['Modal Auxiliary', 'Noun'], answer: 0, whyHi: 'will के रूप can/may जैसे होते हैं (no -s/-ing)।' }],
      advanced: [{ q: 'Traditional grammar पर किस प्राचीन भाषा का बड़ा असर था?', options: ['Latin', 'Binary code'], answer: 0, whyHi: 'शुरुआती अंग्रेज़ी व्याकरण लैटिन मॉडल पर आधारित था।' }]
    },
    summary: { en: 'Use the 12-tense framework for clear study, and understand modern Tense+Aspect analysis for advanced reading.', hi: 'सीखने के लिए 12-Tense मॉडल बेहतरीन है; गहन पढ़ाई के लिए आधुनिक Tense + Aspect दृष्टि जान लें।', nextHi: 'अगला पाठ: Ch 63 (Morphology in Depth)!' }
  });

  add({
    id: 'ch-63-morphology-depth', chapterId: 63, level: 'Advanced (Linguistics)',
    titleEn: 'Morphology in Depth (Morphemes)',
    titleHi: 'गहन रूपविज्ञान — भाषा के सबसे छोटे अर्थपूर्ण टुकड़े (Free & Bound Morphemes)',
    prerequisites: ['Ch 51'],
    learningObjectives: ['Morpheme, Free vs Bound, Inflectional बनाम Derivational affixes पहचानना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'Morpheme Building Blocks', titleHi: 'शब्द के परमाणु टुकड़े',
        content: { items: [
          { num: 'F', tone: 'emerald', titleEn: 'Free Morpheme', titleHi: 'अकेले खड़ा हो सके', descHi: 'book · run · happy' },
          { num: 'B', tone: 'sky', titleEn: 'Bound Morpheme', titleHi: 'दूसरे से जुड़ना ज़रूरी', descHi: 'un- · -s · -ed · -ness' },
          { num: 'D', tone: 'amber', titleEn: 'Derivational', titleHi: 'नया शब्द/वर्ग बनाए', descHi: 'teach → teacher' },
          { num: 'I', tone: 'rose', titleEn: 'Inflectional', titleHi: 'केवल Tense/Plural बदले', descHi: 'walk → walked · cat → cats' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"unhappiness" में कितने morphemes हैं?', options: ['1', '3 (un + happy + ness)'], answer: 1, whyHi: 'तीनों टुकड़ों का अपना अलग काम/अर्थ है।' }],
      intermediate: [{ q: '"cat → cats" कौन-सा प्रत्यय है?', options: ['Inflectional', 'Derivational'], answer: 0, whyHi: 'शब्द-वर्ग (Noun) नहीं बदला, बस बहुवचन बना।' }],
      advanced: [{ q: 'क्या "re-" एक Free Morpheme है?', options: ['हाँ', 'नहीं (Bound)'], answer: 1, whyHi: 're- अकेले शब्द के रूप में प्रयोग नहीं होता।' }]
    },
    summary: { en: 'A morpheme is the smallest unit of meaning; inflection adjusts grammar while derivation builds new words.', hi: 'Morpheme अर्थ की सबसे छोटी इकाई है — Inflection व्याकरण बदलता है और Derivation नया शब्द बनाता है।', nextHi: 'अगला पाठ: Ch 64 (Syntax in Depth)!' }
  });

  add({
    id: 'ch-64-syntax-depth', chapterId: 64, level: 'Advanced (Linguistics)',
    titleEn: 'Syntax in Depth (Trees & Constituents)',
    titleHi: 'गहन वाक्यविन्यास — वाक्य एक सीधी लाइन नहीं, पेड़ (Tree) की तरह शाखाओं में बँटता है',
    prerequisites: ['Ch 40', 'Ch 41'],
    learningObjectives: ['Sentence = NP + VP, Constituency tests और Structural Ambiguity समझना।'],
    sections: [
      { type: 'formula', num: '1', titleEn: 'Phrase Structure Rule', titleHi: 'वाक्य पेड़ का मूल सूत्र',
        content: { main: 'S → NP + VP   |   VP → V + (NP) + (PP)', legendHi: 'S = Sentence · NP = Noun Phrase · VP = Verb Phrase · PP = Prepositional Phrase' } },
      { type: 'note', num: '2', titleEn: 'Try Live Tree Visualizer!', titleHi: 'लाइव SVG ट्री देखें',
        content: { en: 'Open Interactive Lab → Tool 15 (Syntax Tree Visualizer) to draw real SVG trees for any sentence.', hi: 'आप #/lab?tab=syntax-tree में किसी भी वाक्य का रंगीन ट्री डायग्राम तुरंत बना सकते हैं।' } }
    ],
    quiz: {
      beginner: [{ q: 'S → NP + ___ में खाली जगह क्या है?', options: ['VP', 'Adj'], answer: 0, whyHi: 'हर मूल वाक्य Noun Phrase + Verb Phrase से बनता है।' }],
      intermediate: [{ q: '"I saw the man with a telescope." में दो अर्थ क्यों निकलते हैं?', options: ['Structural Ambiguity', 'Spelling error'], answer: 0, whyHi: 'PP "with a telescope" Verb से भी जुड़ सकता है या Noun से भी।' }],
      advanced: [{ q: 'Constituent पहचानने का आसान परीक्षण कौन-सा है?', options: ['Pronoun Substitution Test', 'Count vowels'], answer: 0, whyHi: 'अगर पूरा टुकड़ा he/they/there से बदल सके तो वह एक Constituent है।' }]
    },
    summary: { en: 'Sentences are hierarchical trees (NP + VP), not flat beads on a string. Try #/lab?tab=syntax-tree!', hi: 'वाक्य शाखाओं वाला पेड़ (Tree) होता है। हर समूह को Pronoun से बदलकर उसकी सीमा पहचानें।', nextHi: 'अगला पाठ: Ch 65 (Category Diagnostics)!' }
  });

  add({
    id: 'ch-65-category-diagnostics', chapterId: 65, level: 'Advanced (Linguistics)',
    titleEn: 'Word Classes & Category Diagnostics',
    titleHi: 'शब्द-वर्ग जाँच परीक्षण — सिर्फ़ अर्थ नहीं, असली व्यवहार से वर्ग पहचानें',
    prerequisites: ['Ch 5', 'Ch 63'],
    learningObjectives: ['Morphological और Syntactic टेस्ट से Noun/Verb/Adj/Adv को वैज्ञानिक ढंग से परखना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Scientific Diagnostic Tests', titleHi: '4 आसान जाँच परीक्षण',
        content: { headers: ['Class', 'Morphology Clue', 'Frame Test'], rows: [
          ['Noun', '-s plural / -\'s possessive', 'The ___ arrived.'],
          ['Verb', '-ed / -ing / -s', 'They can ___ it.'],
          ['Adjective', '-er / -est / very ___', 'A very ___ book.'],
          ['Adverb', 'often -ly / movable', 'She spoke ___.']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"fast" किस वाक्य में Adverb है?', options: ['A fast car.', 'He runs fast.'], answer: 1, whyHi: 'runs (Verb) का ढंग बताने के कारण यहाँ fast Adverb है।' }],
      intermediate: [{ q: 'क्या "very" किसी Noun के ठीक पहले लगता है ("a very book")?', options: ['हाँ', 'नहीं'], answer: 1, whyHi: '"very" Adjective/Adverb का विशेष परीक्षण है।' }],
      advanced: [{ q: 'एक ही शब्द "book" का वर्ग "I will book a ticket" में क्या है?', options: ['Noun', 'Verb'], answer: 1, whyHi: 'Position (will ___ a ticket) और अर्थ से यह Verb सिद्ध होता है।' }]
    },
    summary: { en: 'Test word classes by position and endings—never by dictionary label alone.', hi: 'शब्द की असली श्रेणी उसका वाक्य में स्थान (Frame Test) और प्रत्यय (Endings) तय करते हैं।', nextHi: 'अगला पाठ: Ch 66 (Semantics)!' }
  });

  add({
    id: 'ch-66-semantics', chapterId: 66, level: 'Advanced (Linguistics)',
    titleEn: 'Semantics (Study of Meaning)',
    titleHi: 'अर्थविज्ञान — शब्दों के रिश्ते (समानार्थी · विलोम · बहुअर्थ · संदर्भ)',
    prerequisites: ['Ch 55'],
    learningObjectives: ['Synonymy, Antonymy, Polysemy, Homonymy और Denotation बनाम Connotation समझना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'Key Semantic Concepts', titleHi: 'अर्थ के 4 प्रमुख पहलू',
        content: { headers: ['Term', 'Simple Hindi Meaning', 'Example'], rows: [
          ['Denotation', 'सीधा शब्दकोशीय अर्थ', 'home = रहने की जगह'],
          ['Connotation', 'जुड़ी भावना/महसूस होना', 'home = अपनापन, सुरक्षा'],
          ['Polysemy', 'एक शब्द के जुड़े कई अर्थ', 'head (सिर / प्रमुख व्यक्ति)'],
          ['Homonymy', 'अलग अर्थ, एक जैसी स्पेलिंग/आवाज़', 'bat (बल्ला / चमगादड़)']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"bat" (क्रिकेट बैट बनाम चमगादड़) किसका उदाहरण है?', options: ['Homonymy', 'Antonymy'], answer: 0, whyHi: 'दोनों के अर्थ में कोई रिश्ता नहीं है।' }],
      intermediate: [{ q: '"childish" और "youthful" में अंतर क्या है?', options: ['Connotation (नकारात्मक बनाम सकारात्मक)', 'कोई अंतर नहीं'], answer: 0, whyHi: 'childish नकारात्मक भाव देता है जबकि youthful सकारात्मक।' }],
      advanced: [{ q: 'शब्दकोश का तटस्थ अर्थ क्या कहलाता है?', options: ['Denotation', 'Pragmatics'], answer: 0, whyHi: 'Denotation = सीधा मूल अर्थ।' }]
    },
    summary: { en: 'Semantics maps literal meaning (denotation), emotional shades (connotation), and word relationships.', hi: 'Semantics शब्दों के सीधे अर्थ (Denotation), जुड़े भाव (Connotation) व आपसी रिश्तों को समझाता है।', nextHi: 'अगला पाठ: Ch 67 (Pragmatics)!' }
  });

  add({
    id: 'ch-67-pragmatics', chapterId: 67, level: 'Advanced (Linguistics)',
    titleEn: 'Pragmatics (Meaning in Real Context)',
    titleHi: 'प्रयोगविज्ञान — शब्द जो कहें उससे ज़्यादा समझना ("क्या पंखा तेज़ है?" = धीमा करो!)',
    prerequisites: ['Ch 66'],
    learningObjectives: ['Speech Acts, Implicature और Politeness Strategies पहचानना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: 'Literal vs Intended Meaning', titleHi: 'कहा क्या — मतलब क्या था',
        content: { items: [
          { num: '1', tone: 'sky', titleEn: 'Speech Act', titleHi: 'बोलना ही काम है', descHi: '"I promise to help." → वादा किया!' },
          { num: '2', tone: 'amber', titleEn: 'Implicature', titleHi: 'अप्रत्यक्ष इशारा', descHi: '"It\'s cold in here." → कृपया खिड़की बंद कर दो।' },
          { num: '3', tone: 'emerald', titleEn: 'Politeness', titleHi: 'शिष्टता रणनीति', descHi: '"Would you mind...?" > "Do this!"' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"Can you pass the salt?" असल में क्या है?', options: ['ताकत की परीक्षा', 'विनम्र अनुरोध (Request)'], answer: 1, whyHi: 'Pragmatic संदर्भ में यह Polite Request है।' }],
      intermediate: [{ q: 'संदर्भ से छिपा हुआ अर्थ निकालना क्या कहलाता है?', options: ['Implicature', 'Spelling'], answer: 0, whyHi: 'Gricean Implicature = जो कहा गया उससे परे छिपा आशय।' }],
      advanced: [{ q: '"I hereby declare you graduated." कौन-सा Speech Act है?', options: ['Performative', 'Question'], answer: 0, whyHi: 'बोलने के साथ ही वास्तविक स्थिति बदल जाती है।' }]
    },
    summary: { en: 'Pragmatics explains how context, tone, and politeness shape what speakers really mean.', hi: 'Pragmatics बताता है कि परिस्थिति, टोन और शिष्टता के साथ असली मतलब कैसे बदलता है।', nextHi: 'अगला पाठ: Ch 68 (Discourse Grammar)!' }
  });

  add({
    id: 'ch-68-discourse-grammar', chapterId: 68, level: 'Advanced (Linguistics)',
    titleEn: 'Discourse & Text Grammar (Cohesion)',
    titleHi: 'पाठ व्याकरण — अलग-अलग वाक्यों को एक बहते लेख की तरह जोड़ना',
    prerequisites: ['Ch 46', 'Ch 59'],
    learningObjectives: ['Reference chains (he/this/it), Discourse Markers (however/moreover) और Theme-Rheme प्रवाह सीखना।'],
    sections: [
      { type: 'table', num: '1', titleEn: '4 Tools That Glue a Paragraph', titleHi: 'पैराग्राफ़ जोड़ने के 4 गोंद',
        content: { headers: ['Device', 'Example', 'Effect'], rows: [
          ['Reference', 'Riya opened a shop. It grew fast.', 'नाम दोहराना नहीं पड़ता'],
          ['Connectors', 'First, Next, However, Finally', 'दिशा व तर्क स्पष्ट रहता है'],
          ['Lexical Chain', 'doctor → clinic → medicine', 'विषय पर पकड़ बनी रहती है'],
          ['Given → New Flow', 'Old info पहले, नई बात बाद में', 'पढ़ने में बहाव आता है']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'नए वाक्य को विपरीत विचार से जोड़ने को क्या लगाएँ?', options: ['However', 'And then'], answer: 0, whyHi: 'However स्पष्ट विरोध संकेत देता है।' }],
      intermediate: [{ q: 'दो वाक्यों का आपसी व्याकरण जुड़ाव क्या कहलाता है?', options: ['Cohesion', 'Punctuation'], answer: 0, whyHi: 'Cohesion शब्दों व सर्वनामों के जुड़ाव को कहते हैं।' }],
      advanced: [{ q: 'Coherence का मुख्य अर्थ क्या है?', options: ['विचारों की तार्किक संगति', 'सिर्फ़ फ़ॉन्ट का रंग'], answer: 0, whyHi: 'Cohesion बाहरी जोड़ है; Coherence विचारों की भीतरी एकता है।' }]
    },
    summary: { en: 'Use reference pronouns, discourse markers, and Given→New ordering to make paragraphs flow effortlessly.', hi: 'Cohesion और Discourse Markers वाक्यों को मोतियों की माला की तरह जोड़ते हैं।', nextHi: 'अगला पाठ: Ch 69 (Phonetics & Phonology)!' }
  });

  add({
    id: 'ch-69-phonetics-phonology', chapterId: 69, level: 'Advanced (Linguistics)',
    titleEn: 'Phonetics & Phonology for Grammar',
    titleHi: 'ध्वनिविज्ञान और व्याकरण — -ed और -s की 3 असली आवाज़ें (t / d / ɪd)',
    prerequisites: ['Ch 4'],
    learningObjectives: ['Final -ed (/t/, /d/, /ɪd/) और -s (/s/, /z/, /ɪz/) के सही उच्चारण नियम जानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'The 3 Sounds of "-ed"', titleHi: '-ed की 3 अलग आवाज़ें',
        content: { headers: ['Sound', 'After Which End?', 'Examples'], rows: [
          ['/t/', 'Voiceless (k, p, s, sh, ch, f)', 'worked · stopped · washed'],
          ['/d/', 'Voiced sounds & vowels', 'played · called · cleaned'],
          ['/ɪd/', 'After t or d only', 'wanted · needed · decided']
        ] } },
      { type: 'note', num: '2', titleEn: 'Practice All 44 Sounds', titleHi: '44 ध्वनियों का बोर्ड खोलें',
        content: { en: 'Use #/lab?tab=phonics to tap and listen to all 44 English phoneme tiles.', hi: 'सभी 44 अंग्रेज़ी ध्वनियों को सुनने के लिए Interactive Lab → Phonics Board खोलें।' } }
    ],
    quiz: {
      beginner: [{ q: '"wanted" में अंतिम -ed की आवाज़ क्या है?', options: ['/t/', '/ɪd/'], answer: 1, whyHi: 't/d के बाद एक अतिरिक्त syllable /ɪd/ बोला जाता है।' }],
      intermediate: [{ q: '"worked" के अंत में क्या सुनाई देता है?', options: ['/t/', '/ɪd/'], answer: 0, whyHi: 'k voiceless है इसलिए /t/।' }],
      advanced: [{ q: '"REcord" (Noun) बनाम "reCORD" (Verb) में क्या बदला?', options: ['Word Stress (ज़ोर)', 'Spelling'], answer: 0, whyHi: 'अंग्रेज़ी में Stress से Noun और Verb अलग पहचाने जाते हैं।' }]
    },
    summary: { en: 'Pronounce -ed as /t/, /d/, or /ɪd/ depending on the final sound, and note how stress shifts Nouns vs Verbs.', hi: '-ed हमेशा "एड" नहीं होता — अंतिम ध्वनि के अनुसार /t/, /d/ या /ɪd/ बोला जाता है।', nextHi: 'अगला पाठ: Ch 70 (World Englishes)!' }
  });

  add({
    id: 'ch-70-world-englishes', chapterId: 70, level: 'Advanced (Linguistics)',
    titleEn: 'World Englishes (UK · US · Indian)',
    titleHi: 'विश्व अंग्रेज़ी — British, American और Indian English में अंतर समझें',
    prerequisites: ['Ch 61'],
    learningObjectives: ['Spelling (colour/color), Vocabulary (lift/elevator) और Indian English विशेषताएँ पहचानना।'],
    sections: [
      { type: 'table', num: '1', titleEn: 'UK vs US vs Indian English', titleHi: '3 प्रमुख किस्मों की तुलना',
        content: { headers: ['British (UK)', 'American (US)', 'Indian Usage'], rows: [
          ['colour / centre', 'color / center', 'colour / centre (UK-based)'],
          ['lift / flat', 'elevator / apartment', 'lift / flat'],
          ['petrol / lorry', 'gas / truck', 'petrol / truck'],
          ['schedule (/ʃ/)', 'schedule (/sk/)', 'दोनों समझे जाते हैं']
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"color" और "center" किस वर्तनी शैली के हैं?', options: ['American English', 'British English'], answer: 0, whyHi: 'US spelling में "u" हटाकर और "-er" लगाकर लिखते हैं।' }],
      intermediate: [{ q: 'लिफ़्ट को अमेरिकी अंग्रेज़ी में क्या कहते हैं?', options: ['elevator', 'lorry'], answer: 0, whyHi: 'elevator = lift।' }],
      advanced: [{ q: 'विश्व में अंग्रेज़ी के बारे में सबसे संतुलित नियम क्या है?', options: ['एक ही दस्तावेज़ में एक ही शैली (US या UK) बनाए रखें', 'हर वाक्य में बदलते रहें'], answer: 0, whyHi: 'Consistency (एकरूपता) पेशेवर मानक है।' }]
    },
    summary: { en: 'No single variety owns English—be consistent within one standard (US or UK) per document.', hi: 'एक लेख में शुरू से अंत तक एक ही वर्तनी शैली (UK या US) का पालन करें।', nextHi: 'अगला पाठ: Ch 71 (History of English)!' }
  });

  add({
    id: 'ch-71-historical-english', chapterId: 71, level: 'Advanced (Linguistics)',
    titleEn: 'History of English Grammar',
    titleHi: 'अंग्रेज़ी का इतिहास — Old, Middle, Early Modern से आज की Global English तक',
    prerequisites: ['Ch 62', 'Ch 70'],
    learningObjectives: ['क्यों अंग्रेज़ी की स्पेलिंग अलग और बहुवचन अपवाद (foot/feet, child/children) मौजूद हैं।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '4 Eras of English', titleHi: 'अंग्रेज़ी के 4 युग',
        content: { items: [
          { num: '1', tone: 'rose', titleEn: 'Old English (450–1100)', titleHi: 'जर्मनिक जड़ें', descHi: 'man→men, foot→feet जैसे अनियमित रूप यहीं से आए।' },
          { num: '2', tone: 'amber', titleEn: 'Middle English (1100–1500)', titleHi: 'फ़्रेंच का असर', descHi: 'court, judge, beauty जैसे शब्द जुड़े।' },
          { num: '3', tone: 'sky', titleEn: 'Early Modern (1500–1750)', titleHi: 'Shakespeare काल', descHi: 'printing press से स्पेलिंग स्थिर हुई; thou → you।' },
          { num: '4', tone: 'emerald', titleEn: 'Modern Global (1750–Now)', titleHi: 'दुनिया की भाषा', descHi: 'हिंदी (guru, jungle, bungalow) सहित अनेक भाषाओं से शब्द आए!' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: '"guru", "bungalow" और "jungle" किस भाषा से अंग्रेज़ी में गए?', options: ['Hindi / Indian languages', 'Japanese'], answer: 0, whyHi: 'अंग्रेज़ी एक मिलनसार भाषा है जिसने दुनिया से शब्द अपनाए।' }],
      intermediate: [{ q: '"foot → feet" जैसा बदलाव किस युग की निशानी है?', options: ['Old English', '2020s'], answer: 0, whyHi: 'पुरानी स्वर-परिवर्तन (Umlaut) प्रणाली से बने रूप।' }],
      advanced: [{ q: 'स्पेलिंग और उच्चारण में अंतर क्यों बढ़ा?', options: ['Great Vowel Shift के दौरान उच्चारण बदला पर स्पेलिंग पुरानी रह गई', 'लोग लिखना भूल गए'], answer: 0, whyHi: 'प्रिंटिंग प्रेस ने पुरानी स्पेलिंग पक्की कर दी जबकि बोलचाल बदल गई।' }]
    },
    summary: { en: 'Irregular plurals and silent letters are living fossils from Old, Middle, and Early Modern English.', hi: 'अनियमित बहुवचन और silent letters अंग्रेज़ी के हज़ार साल पुराने इतिहास के जीते-जागते निशान हैं।', nextHi: 'अगला पाठ: Ch 72 (Corpus Linguistics)!' }
  });

  add({
    id: 'ch-72-corpus-linguistics', chapterId: 72, level: 'Advanced (Linguistics)',
    titleEn: 'Corpus Linguistics & Real Evidence',
    titleHi: 'कॉर्पस भाषाविज्ञान — करोड़ों असली वाक्यों के डेटा से व्याकरण की सच्चाई जानना',
    prerequisites: ['Ch 54', 'Ch 61'],
    learningObjectives: ['Frequency, Collocation strength और Real-data evidence का महत्व समझना।'],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'What Is a Corpus?', titleHi: 'कॉर्पस क्या होता है?',
        content: {
          en: 'A corpus is a huge searchable digital collection of real newspapers, books, speeches, and conversations.',
          hi: 'Corpus यानी अख़बारों, किताबों, भाषणों और बातचीत के लाखों-करोड़ों असली वाक्यों का डिजिटल डेटाबेस — जिसकी मदद से हम अनुमान नहीं, असली आँकड़े देखकर नियम व शब्द सीखते हैं।',
          examples: [{ en: 'Oxford 3000 & News 10-Year Vocab', hi: 'यह ऐप खुद इसी कॉर्पस सिद्धांत से सबसे उपयोगी शब्द चुनता है!' }],
          takeawayHi: 'जो शब्द बार-बार असली जीवन में आते हैं, उन्हें पहले सीखना सबसे स्मार्ट तरीका है।'
        } }
    ],
    quiz: {
      beginner: [{ q: 'Corpus का सरल अर्थ क्या है?', options: ['असली वाक्यों का बड़ा डिजिटल संग्रह', 'एक छोटा निबंध'], answer: 0, whyHi: 'लाखों वाक्यों के साक्ष्य से भाषा का व्यवहार परखा जाता है।' }],
      intermediate: [{ q: 'Oxford 3000 सूची किस आधार पर चुनी गई है?', options: ['Frequency व Utility (प्रयोग की आवृत्ति)', 'केवल लंबाई'], answer: 0, whyHi: 'सबसे ज़्यादा बार आने वाले शब्द पहले सीखना लाभदायक है।' }],
      advanced: [{ q: 'डेटा से यह देखना कि "heavy" किन शब्दों के साथ बार-बार आता है, क्या कहलाता है?', options: ['Collocation analysis', 'Pronunciation drill'], answer: 0, whyHi: 'कॉर्पस से शब्द-संगति के सटीक आँकड़े मिलते हैं।' }]
    },
    summary: { en: 'Corpus linguistics studies millions of real texts to reveal which words, collocations, and structures matter most.', hi: 'कॉर्पस भाषाविज्ञान असली आँकड़ों के आधार पर बताता है कि कौन-से शब्द व संरचनाएँ सबसे उपयोगी हैं।', nextHi: 'अगला पाठ: Ch 73 (Grammar Frameworks)!' }
  });

  add({
    id: 'ch-73-grammar-frameworks', chapterId: 73, level: 'Advanced (Linguistics)',
    titleEn: 'Grammar Frameworks Overview',
    titleHi: 'व्याकरण के सिद्धांत — एक ही वाक्य को देखने के अलग वैज्ञानिक मॉडल',
    prerequisites: ['Ch 62', 'Ch 64'],
    learningObjectives: ['Generative Grammar (Chomsky), Functional Grammar (Halliday) और Cognitive Grammar का परिचय।'],
    sections: [
      { type: 'table', num: '1', titleEn: '3 Major Modern Frameworks', titleHi: '3 प्रसिद्ध भाषा सिद्धांत',
        content: { headers: ['Framework', 'Core Idea (Simple Hindi)', 'Key Thinker'], rows: [
          ['Generative (Syntax Trees)', 'दिमाग में नियमों का ढाँचा वाक्यों के पेड़ बनाता है', 'Noam Chomsky'],
          ['Systemic Functional (SFL)', 'भाषा सामाजिक उद्देश्य और अर्थ पूरा करने का औज़ार है', 'M. A. K. Halliday'],
          ['Cognitive / Usage-Based', 'रोज़ के अनुभव और पैटर्न दोहराने से भाषा बनती है', 'Goldberg / Tomasello']
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'Noam Chomsky किस सिद्धांत से जुड़े हैं?', options: ['Generative Grammar', 'Dictionary printing'], answer: 0, whyHi: 'उन्होंने वाक्य संरचना के गहन नियमों का सिद्धांत दिया।' }],
      intermediate: [{ q: 'Halliday का दृष्टिकोण किस पर ज़्यादा ध्यान देता है?', options: ['सामाजिक संदर्भ और भाषा का काम (Function)', 'सिर्फ अक्षरों की गिनती'], answer: 0, whyHi: 'SFL = Systemic Functional Linguistics।' }],
      advanced: [{ q: 'छात्र के लिए इन तीनों से क्या सबक है?', options: ['ढाँचा + प्रयोग + दोहराव — तीनों मिलकर भाषा पक्की करते हैं', 'केवल एक रटना'], answer: 0, whyHi: 'अभ्यास में संतुलित तरीका सबसे सफल है।' }]
    },
    summary: { en: 'Different frameworks zoom in on structure (Generative), function (Halliday), or real usage patterns (Cognitive).', hi: 'कोई ढाँचा नियम देखता है, कोई उपयोग और कोई मानसिक पैटर्न — तीनों मिलकर पूरा चित्र देते हैं।', nextHi: 'अगला पाठ: Ch 74 (Research Methods)!' }
  });

  add({
    id: 'ch-74-research-methods', chapterId: 74, level: 'Advanced (Linguistics)',
    titleEn: 'Research Methods in Grammar',
    titleHi: 'व्याकरण में शोध कैसे करें — सवाल, डेटा, तुलना और निष्कर्ष के 4 चरण',
    prerequisites: ['Ch 72', 'Ch 73'],
    learningObjectives: ['एक छोटा भाषा-अध्ययन (Mini Research Project) योजनाबद्ध ढंग से तैयार करना।'],
    sections: [
      { type: 'cards', num: '1', titleEn: '4 Steps of a Clean Grammar Study', titleHi: 'शोध के 4 सरल कदम',
        content: { items: [
          { num: '1', tone: 'sky', titleEn: 'Research Question', titleHi: 'साफ़ सवाल तय करें', descHi: 'जैसे: "क्या छात्र for और since में ज़्यादा उलझते हैं?"' },
          { num: '2', tone: 'emerald', titleEn: 'Collect Real Data', titleHi: 'उदाहरण जुटाएँ', descHi: 'कॉर्पस, सर्वे या 30 छात्र उत्तर।' },
          { num: '3', tone: 'amber', titleEn: 'Analyse Patterns', titleHi: 'गलतियों का प्रतिशत निकालें', descHi: 'कब और क्यों गलती हुई?' },
          { num: '4', tone: 'rose', titleEn: 'Report Honestly', titleHi: 'निष्कर्ष व सीमा लिखें', descHi: 'तथ्य साझा करें, अति-दावा नहीं।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'किसी भी शोध का पहला कदम क्या होता है?', options: ['स्पष्ट Research Question बनाना', 'तुरंत निष्कर्ष लिख देना'], answer: 0, whyHi: 'बिना सही प्रश्न के सही डेटा नहीं मिलता।' }],
      intermediate: [{ q: 'केवल 2 लोगों के जवाब से पूरा देश मान लेना क्या है?', options: ['Over-generalisation त्रुटि', 'पक्का विज्ञान'], answer: 0, whyHi: 'छोटा सैंपल निष्पक्ष निष्कर्ष के लिए कम होता है।' }],
      advanced: [{ q: 'निष्कर्ष लिखते समय शोधकर्ता को क्या बताना चाहिए?', options: ['अध्ययन की सीमाएँ (Limitations)', 'केवल अपनी पसंद'], answer: 0, whyHi: 'ईमानदारी से सीमाएँ बताना अच्छे शोध की पहचान है।' }]
    },
    summary: { en: 'Ask a sharp question, gather unbiased data, count patterns accurately, and state limitations honestly.', hi: 'साफ़ प्रश्न पूछो, निष्पक्ष डेटा जुटाओ, पैटर्न परखो और अपनी सीमाएँ ईमानदारी से बताओ।', nextHi: 'अंतिम पाठ: Ch 75 (Capstone Analysis Projects)!' }
  });

  add({
    id: 'ch-75-analysis-projects', chapterId: 75, level: 'Capstone (PhD / Mastery)',
    titleEn: 'Capstone: Full Grammatical Analysis Projects',
    titleHi: 'महा-समापन — 1 से 75 तक सीखे सभी नियमों का असली विश्लेषण अभ्यास!',
    prerequisites: ['Ch 1–74'],
    learningObjectives: ['किसी भी वास्तविक अंग्रेज़ी पैराग्राफ़ का 5-परतीय विश्लेषण (Words · Syntax · Tense · Meaning · Tone) करना।'],
    sections: [
      { type: 'welcome', num: '1', titleEn: 'Congratulations — All 75 Chapters!', titleHi: 'बधाई हो — आपने शून्य से शिखर (75/75) पूरा कर लिया!',
        content: {
          en: 'A true master can take any real sentence—from a newspaper, story, or email—and explain its words, structure, tense, tone, and possible upgrades.',
          hi: 'अब आप किसी भी असली अख़बार की लाइन, कहानी या ईमेल को उठाकर उसके शब्द-वर्ग, वाक्य-ढाँचा, काल, अर्थ, रजिस्टर और बेहतर रूप का पूरा विश्लेषण कर सकते हैं।',
          examples: [
            { en: 'Project 1: Analyse 1 newspaper editorial paragraph', hi: 'Tenses + Clauses + Collocations + Academic Tone पहचानें।' },
            { en: 'Project 2: Edit a 100-word student essay', hi: 'CUPS नियम व Ch 56 गलतियाँ सुधारें।' },
            { en: 'Project 3: Build a Syntax Tree (#/lab?tab=syntax-tree)', hi: 'NP + VP संरचना लाइव देखें!' }
          ],
          takeawayHi: 'हर दिन 10 मिनट अभ्यास + Smart Revision = अँग्रेज़ी पर अजेय पकड़!'
        } },
      { type: 'stepAnalysis', num: '2', titleEn: 'Live 5-Layer Capstone Breakdown', titleHi: 'एक वाक्य — 5 परतों की जाँच',
        content: { sentence: 'Although practice takes patience, consistent learners quietly become fluent.', steps: [
          { label: 'Structure', answer: 'Complex Sentence (2 clauses)', noteHi: 'Although उपवाक्य + मुख्य उपवाक्य।' },
          { label: 'Tense & Aspect', answer: 'Present Simple (takes / become)', noteHi: 'सार्वभौमिक सत्य बताने के लिए।' },
          { label: 'Key Modifier', answer: 'quietly (Adverb)', noteHi: 'become की गति/तरीका बताता है।' },
          { label: 'Punctuation', answer: 'Comma after dependent clause', noteHi: 'Although वाला भाग पहले है इसलिए कॉमा अनिवार्य।' },
          { label: 'Register & Tone', answer: 'Encouraging, Neutral–Formal', noteHi: 'स्पष्ट, प्रेरणादायक और परिष्कृत।' }
        ] } }
    ],
    quiz: {
      beginner: [{ q: 'अंग्रेज़ी में असली महारत किससे आती है?', options: ['रोज़ छोटा अभ्यास + पुनरावृत्ति (SM-2)', 'साल में एक बार रटना'], answer: 0, whyHi: 'नियमित छोटा अभ्यास लंबी याददाश्त बनाता है।' }],
      intermediate: [{ q: 'किसी वाक्य की 5-परत जाँच में क्या शामिल होता है?', options: ['Words, Structure, Tense, Punctuation, Tone', 'सिर्फ शब्दों की लंबाई'], answer: 0, whyHi: 'पूरा विश्लेषण रूप, अर्थ और उपयोग तीनों को जोड़ता है।' }],
      advanced: [{ q: '"Although practice takes patience, ..." में कॉमा क्यों लगा है?', options: ['Dependent Clause वाक्य के आरंभ में है', 'अच्छा दिखने के लिए'], answer: 0, whyHi: 'शुरुआती आश्रित उपवाक्य के बाद कॉमा मानक नियम है।' }]
    },
    summary: { en: 'You have completed all 75 bilingual chapters from Zero to Linguistics! Keep revising with SM-2, Mock Exams, and Daily Speaking.', hi: 'बधाई! सभी 75 अध्याय (शून्य से भाषाविज्ञान तक) पूर्ण हुए। अब SM-2, Mock Exam और रोज़ के बोलने से अपनी पकड़ अजेय रखें!', nextHi: 'अब Home → Progress पर जाकर अपना Certificate डाउनलोड करें! 🏆' }
  });
})(window);
