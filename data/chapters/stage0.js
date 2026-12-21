/* ==========================================================================
   GrammarSimulator — Stage 0 Chapters (Chapters 1–7: Start from Zero)
   ========================================================================== */
(function (global) {
  'use strict';

  const stage0 = {
    'ch-01-how-to-use': {
      quickIntro: {
        en: 'Welcome to GrammarSimulator! Every lesson shows English first and clear Devanagari Hindi directly below it so you can build true understanding from zero.',
        hi: 'GrammarSimulator में आपका स्वागत है! हर पाठ में पहले अंग्रेज़ी और ठीक उसके नीचे सरल हिंदी दी गई है ताकि आप शून्य से आत्मविश्वास के साथ सीख सकें।'
      },
      prereqCheck: {
        en: 'No prior English grammar knowledge is needed for Chapter 1. You only need curiosity and 15 minutes a day.',
        hi: 'अध्याय 1 के लिए किसी पूर्व व्याकरण ज्ञान की आवश्यकता नहीं है। बस प्रतिदिन 15 मिनट अभ्यास करें।'
      },
      topics: [
        {
          id: 't1-symbols',
          title: { en: 'Understanding Course Symbols & Formula Notation', hi: 'पाठ्यक्रम के प्रतीकों और सूत्रों को समझना' },
          overview: {
            en: 'Grammar lessons use small symbols as shortcuts. Let us learn every symbol before using it.',
            hi: 'व्याकरण के पाठों में छोटे प्रतीक उपयोग होते हैं। किसी भी नियम से पहले इन प्रतीकों का अर्थ जान लें।'
          },
          subtopics: [
            {
              id: 'sub-symbols-meaning',
              title: { en: 'What +, −, ?, V1, V2, V3, S, V, O Mean', hi: '+, −, ?, V1, V2, V3, S, V, O का अर्थ' },
              coverageStatus: 'complete',
              whatItIs: {
                en: '(+) means a positive statement, (−) means a negative sentence with not, (?) means a question, S = Subject, V = Verb, O = Object, and * marks an ungrammatical sentence.',
                hi: '(+) सकारात्मक वाक्य, (−) नकारात्मक वाक्य, (?) प्रश्नवाचक वाक्य, S = कर्ता, V = क्रिया, O = कर्म, और * गलत वाक्य को दर्शाता है।'
              },
              whyItMatters: {
                en: 'Knowing these symbols lets you read any grammar formula across all 75 chapters without confusion.',
                hi: 'इन प्रतीकों को जानने से आप सभी 75 अध्यायों के सूत्र आसानी से समझ पाएँगे।'
              },
              howItWorks: {
                en: 'When you see S + V + O, read it left to right: first the doer (Subject), then the action (Verb), then the receiver (Object).',
                hi: 'जब आप S + V + O देखें, तो बाएँ से दाएँ पढ़ें: पहले कर्ता, फिर क्रिया, फिर कर्म।'
              },
              formula: '(+) Positive  |  (−) Negative  |  (?) Question  |  * Incorrect example',
              examples: [
                { level: 'Easy', en: '(+) [[subj:Riya]] [[verb:reads]] [[obj:a book]].', hi: '(+) रिया एक किताब पढ़ती है।', note: { en: 'S = Riya, V = reads, O = a book.', hi: 'यहाँ Riya कर्ता, reads क्रिया और a book कर्म है।' } },
                { level: 'Easy', en: '(−) [[subj:Riya]] [[verb:does not read]] [[obj:a book]].', hi: '(−) रिया किताब नहीं पढ़ती है।', note: { en: 'Minus (−) marks a negative sentence.', hi: '(−) चिह्न नकारात्मक वाक्य दिखाता है।' } },
                { level: 'Easy', en: '(?) [[verb:Does]] [[subj:Riya]] [[verb:read]] [[obj:a book]]?', hi: '(?) क्या रिया एक किताब पढ़ती है?', note: { en: 'Question mark (?) marks an interrogative sentence.', hi: '(?) चिह्न प्रश्नवाचक वाक्य दिखाता है।' } }
              ],
              commonError: {
                wrong: '*Riya read book.',
                right: 'Riya reads a book.',
                reason: { en: 'The asterisk (*) warns you NOT to copy the wrong pattern; we show why in later chapters.', hi: 'तारा चिह्न (*) बताता है कि यह वाक्य अशुद्ध है और इसे नहीं अपनाना है।' }
              },
              quickRecall: { en: 'S = Doer, V = Action/State, O = Receiver, * = Incorrect.', hi: 'S = कर्ता, V = क्रिया, O = कर्म, * = अशुद्ध।' }
            }
          ]
        }
      ],
      rules: [
        { title: { en: 'Bilingual Reading Habit', hi: 'द्विभाषी पढ़ने की आदत' }, body: { en: 'Read the English line aloud first, then check the Hindi line underneath to confirm meaning.', hi: 'पहले अंग्रेज़ी वाक्य ज़ोर से पढ़ें, फिर नीचे दिए हिंदी अर्थ से अपनी समझ पक्की करें।' } },
        { title: { en: 'Daily Small Steps', hi: 'दैनिक छोटे कदम' }, body: { en: 'Fifteen focused minutes daily with flashcards beats cramming once a month.', hi: 'महीने में एक बार रटने से बेहतर है रोज़ 15 मिनट अभ्यास करना।' } }
      ],
      symbolGuide: { en: 'Throughout this course: V1 = base verb (go), V2 = past form (went), V3 = past participle (gone), V-ing = -ing form (going).', hi: 'पूरे पाठ्यक्रम में: V1 = मूल क्रिया (go), V2 = भूत रूप (went), V3 = तीसरा रूप (gone), V-ing = -ing रूप (going)।' },
      tables: [
        {
          title: { en: 'Course Symbols Reference', hi: 'पाठ्यक्रम प्रतीक तालिका' },
          headers: ['Symbol', { en: 'Meaning', hi: 'अर्थ' }, 'Example'],
          rows: [
            ['S / V / O', { en: 'Subject / Verb / Object', hi: 'कर्ता / क्रिया / कर्म' }, 'Aman (S) drinks (V) milk (O).'],
            ['(+) / (−) / (?)', { en: 'Positive / Negative / Question', hi: 'सकारात्मक / नकारात्मक / प्रश्न' }, 'He plays. / He does not play. / Does he play?'],
            ['V1 / V2 / V3', { en: 'Base / Past / Past Participle', hi: 'मूल / भूत / कृदंत रूप' }, 'write / wrote / written'],
            ['*', { en: 'Ungrammatical sentence (do not use)', hi: 'अशुद्ध वाक्य (प्रयोग न करें)' }, '*She go home.']
          ]
        }
      ],
      diagrams: [
        { builder: 'roadmap-stages', caption: { en: 'Your 6-stage journey from zero to advanced English', hi: 'शून्य से उच्च स्तर तक आपका 6-चरणीय मार्ग' } },
        { builder: 'pos-tree', caption: { en: 'Overview of the 8 Parts of Speech you will master', hi: '8 प्रमुख शब्द-भेदों का संक्षिप्त मानचित्र' } }
      ],
      examples: [
        { level: 'Easy', en: '[[subj:I]] [[verb:am]] a learner.', hi: 'मैं एक शिक्षार्थी हूँ।', explanation: { en: 'Simple statement about yourself.', hi: 'अपने बारे में एक सरल वाक्य।' } },
        { level: 'Easy', en: '[[subj:We]] [[verb:learn]] [[obj:English]] [[mod:every day]].', hi: 'हम हर दिन अंग्रेज़ी सीखते हैं।', explanation: { en: 'Shows daily routine.', hi: 'दैनिक अभ्यास दिखाता है।' } }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Riya]] [[verb:reads]] [[obj:books]].', breakdown: { en: 'Riya = Subject (doer), reads = Verb (action), books = Object (thing read).', hi: 'Riya = कर्ता, reads = क्रिया, books = कर्म।' } }],
      commonMistakes: [{ wrong: 'Skipping Hindi or skipping exercises.', right: 'Read both English and Hindi, then test yourself.', reason: { en: 'Active recall locks grammar into memory.', hi: 'पढ़ने के बाद स्वयं प्रश्न हल करने से नियम स्थायी रूप से याद रहते हैं।' } }],
      enVsHi: { en: 'English places the verb before the object (I eat rice). Hindi places the verb at the end (मैं चावल खाता हूँ).', hi: 'अंग्रेज़ी में क्रिया कर्म से पहले आती है, जबकि हिंदी में क्रिया वाक्य के अंत में आती है।' },
      guidedPractice: [{ problem: { en: 'Identify S, V, O in: "Kabir plays cricket."', hi: '"Kabir plays cricket." में S, V, O पहचानें।' }, steps: { en: '1. Who plays? Kabir (S). 2. What action? plays (V). 3. Plays what? cricket (O).', hi: '1. कौन खेलता है? Kabir (S) 2. क्रिया? plays (V) 3. क्या खेलता है? cricket (O)।' } }],
      simulation: { type: 'sentence-builder', title: { en: 'Try Your First Sentence Builder', hi: 'अपना पहला वाक्य निर्माता आज़माएँ' }, instructions: { en: 'Pick Subject, Verb, and Object to see how English order works.', hi: 'अंग्रेज़ी वाक्य क्रम देखने के लिए कर्ता, क्रिया और कर्म चुनें।' } },
      mindMapDiagram: { builder: 'svo-order', caption: { en: 'English SVO vs Hindi SOV', hi: 'अंग्रेज़ी SVO बनाम हिंदी SOV' } },
      flashcards: [
        { id: 'fc-01-1', front: { en: 'What does S + V + O mean?', hi: 'S + V + O का क्या अर्थ है?' }, back: { en: 'Subject + Verb + Object (e.g., Riya reads a book).', hi: 'कर्ता + क्रिया + कर्म (जैसे: रिया एक किताब पढ़ती है)।' } },
        { id: 'fc-01-2', front: { en: 'What does an asterisk (*) before a sentence mean?', hi: 'वाक्य के पहले * चिह्न का क्या अर्थ होता है?' }, back: { en: 'It marks an incorrect / ungrammatical sentence.', hi: 'यह बताता है कि वाक्य व्याकरण की दृष्टि से गलत है।' } }
      ],
      activities: [
        { id: 'q-01-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'In "Aman writes a letter", which word is the Verb (V)?', hi: '"Aman writes a letter" में क्रिया (Verb) कौन-सा शब्द है?' }, options: ['Aman', 'writes', 'letter'], answer: 'writes', explanation: { en: '"writes" expresses the action.', hi: '"writes" कार्य को बताता है, इसलिए यह क्रिया है।' } },
        { id: 'q-01-2', type: 'true-false', difficulty: 'easy', prompt: { en: 'An asterisk (*) marks a sentence that you should copy as correct.', hi: 'वाक्य के आगे लगा * चिह्न सही वाक्य दिखाता है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: '* marks an ungrammatical sentence to avoid.', hi: '* गलत वाक्य को दर्शाता है जिससे आपको बचना है।' } }
      ],
      chapterTest: [
        { id: 't-01-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'What does V2 stand for in this course?', hi: 'इस पाठ्यक्रम में V2 का क्या अर्थ है?' }, options: ['Base verb', 'Past simple form', 'Future form'], answer: 'Past simple form', explanation: { en: 'V1 = base, V2 = past form (e.g., went), V3 = past participle.', hi: 'V1 मूल रूप है और V2 भूतकाल का रूप (जैसे went) है।' } },
        { id: 't-01-2', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which order is standard in English statements?', hi: 'अंग्रेज़ी कथन वाक्यों का मानक क्रम क्या है?' }, options: ['Subject + Object + Verb', 'Subject + Verb + Object', 'Verb + Subject + Object'], answer: 'Subject + Verb + Object', explanation: { en: 'English follows SVO order.', hi: 'अंग्रेज़ी में Subject + Verb + Object (SVO) क्रम होता है।' } }
      ],
      summary: [
        { en: 'Read English first, then confirm meaning with the Hindi underneath.', hi: 'पहले अंग्रेज़ी पढ़ें, फिर नीचे दी गई हिंदी से अर्थ पक्का करें।' },
        { en: 'Symbols (+, −, ?, S, V, O, V1–V3, *) stay consistent in all chapters.', hi: 'सभी अध्यायों में +, −, ?, S, V, O, V1–V3 और * का एक ही अर्थ रहता है।' }
      ],
      memoryNotes: [{ cue: { en: 'SVO = "Someone Verbs Object"', hi: 'SVO = पहले कर्ता, बीच में काम, अंत में वस्तु' }, helpsRemember: { en: 'Basic English sentence order.', hi: 'अंग्रेज़ी वाक्य का बुनियादी क्रम।' }, example: { en: 'Meera (S) drinks (V) water (O).', hi: 'मीरा पानी पीती है।' }, limits: { en: 'Questions and passive sentences change this order.', hi: 'प्रश्न और Passive वाक्यों में यह क्रम बदलता है।' } }],
      examSheet: [{ en: 'Always check S-V-O order and never copy examples marked with *.', hi: 'हमेशा S-V-O क्रम जाँचें और * चिह्न वाले गलत उदाहरण न दोहराएँ।' }],
      faqs: [{ q: { en: 'Can I jump to later chapters?', hi: 'क्या मैं आगे के अध्यायों पर जा सकता हूँ?' }, a: { en: 'Yes! Nothing is locked, though following prerequisites makes learning smoother.', hi: 'हाँ! कोई भी अध्याय बंद नहीं है, पर क्रम से पढ़ना आसान रहता है।' } }]
    },

    'ch-02-alphabet': {
      quickIntro: {
        en: 'English uses 26 letters in two forms: UPPERCASE (capital) and lowercase (small). Recognising both forms quickly is the first step to reading and writing.',
        hi: 'अंग्रेज़ी में 26 अक्षर होते हैं और हर अक्षर के दो रूप होते हैं: बड़े अक्षर (Capital) और छोटे अक्षर (Small)। दोनों को पहचानना पढ़ने-लिखने की पहली सीढ़ी है।'
      },
      topics: [{
        id: 't2-alpha',
        title: { en: 'Uppercase, Lowercase & Alphabetical Order', hi: 'बड़े-छोटे अक्षर और वर्णमाला क्रम' },
        subtopics: [{
          id: 'sub-26-letters',
          title: { en: 'The 26 Letters (A–Z and a–z)', hi: '26 अक्षर (A–Z और a–z)' },
          coverageStatus: 'complete',
          whatItIs: { en: 'English has 26 letters: A B C D E F G H I J K L M N O P Q R S T U V W X Y Z.', hi: 'अंग्रेज़ी वर्णमाला में A से Z तक कुल 26 अक्षर होते हैं।' },
          whyItMatters: { en: 'Capital letters start sentences and proper names; small letters make up most of a text; alphabetical order helps use dictionaries.', hi: 'बड़े अक्षर वाक्य और नाम शुरू करते हैं; शब्दकोश देखने के लिए वर्णमाला क्रम ज़रूरी है।' },
          howItWorks: { en: 'Every letter has a name (e.g., "A" is named /eɪ/) and one or more speech sounds.', hi: 'हर अक्षर का एक नाम होता है और बोलने में उसकी एक या अधिक ध्वनियाँ होती हैं।' },
          formula: 'Capital: A–Z  |  Small: a–z  |  Total = 26 letters',
          examples: [
            { level: 'Easy', en: '[[mark:A]]man lives in [[mark:D]]elhi.', hi: 'अमन दिल्ली में रहता है।', note: { en: 'First letter of sentence and city name use capital letters.', hi: 'वाक्य की शुरुआत और शहर के नाम में बड़ा अक्षर लगा है।' } },
            { level: 'Easy', en: 'Alphabetical order: apple, ball, cat, dog.', hi: 'वर्णमाला क्रम: apple (a), ball (b), cat (c), dog (d)।' }
          ],
          commonError: {
            wrong: 'my name is rohan.',
            right: 'My name is Rohan.',
            reason: { en: 'Both the first word of a sentence ("My") and a person’s name ("Rohan") need capital letters.', hi: 'वाक्य के पहले शब्द ("My") और व्यक्ति के नाम ("Rohan") दोनों में बड़ा अक्षर ज़रूरी है।' }
          },
          quickRecall: { en: '26 letters; start sentences, "I", and proper names with capitals.', hi: '26 अक्षर; वाक्य की शुरुआत, "I" और खास नाम बड़े अक्षर से लिखें।' }
        }]
      }],
      rules: [
        { title: { en: 'Always Capitalize "I"', hi: '"I" (मैं) हमेशा बड़ा लिखें' }, body: { en: 'When the word "I" means "me/myself", always write it as a capital letter even in the middle of a sentence.', hi: 'जब "I" का अर्थ "मैं" हो, तो वाक्य के बीच में भी इसे हमेशा बड़ा (Capital) लिखें।' } }
      ],
      tables: [{
        title: { en: 'Confusing Lowercase Pairs', hi: 'भ्रमित करने वाले छोटे अक्षर' },
        headers: ['Pair', { en: 'Visual Tip', hi: 'पहचान का तरीका' }, 'Example Words'],
        rows: [
          ['b vs d', { en: 'b faces right (belly after stick); d faces left', hi: 'b दाईं ओर मुड़ा होता है; d बाईं ओर' }, 'bat / dog'],
          ['p vs q', { en: 'p stem goes down on left; q stem goes down on right', hi: 'p की डंडी बाएँ; q की डंडी दाएँ' }, 'pen / queen']
        ]
      }],
      diagrams: [{ builder: 'svo-order', caption: { en: 'Capital letters mark the start of sentences', hi: 'वाक्य की शुरुआत बड़े अक्षर से होती है' } }],
      examples: [
        { level: 'Easy', en: '[[mark:I]] like [[mark:E]]nglish.', hi: 'मुझे अंग्रेज़ी पसंद है।' },
        { level: 'Medium', en: 'Today is [[mark:M]]onday.', hi: 'आज सोमवार है।' }
      ],
      exampleAnalysis: [{ sentence: '[[mark:R]]iya and [[mark:I]] visited [[mark:A]]gra.', breakdown: { en: 'Riya (person), I (pronoun I), Agra (city) all start with capitals.', hi: 'Riya, I और Agra तीनों बड़े अक्षरों से शुरू होते हैं।' } }],
      commonMistakes: [{ wrong: 'she and i went to jaipur.', right: 'She and I went to Jaipur.', reason: { en: 'Sentence start, "I", and city names require capital letters.', hi: 'वाक्य की शुरुआत, "I" और शहर का नाम बड़े अक्षर से लिखे जाते हैं।' } }],
      enVsHi: { en: 'Devanagari script does not have uppercase vs lowercase letters, whereas English distinguishes A/a strictly.', hi: 'हिंदी (देवनागरी) में बड़े-छोटे अक्षरों का भेद नहीं होता, जबकि अंग्रेज़ी में Capital और Small अक्षर अलग होते हैं।' },
      guidedPractice: [{ problem: { en: 'Sort in A–Z order: mango, apple, zebra, banana.', hi: 'वर्णमाला क्रम में लगाएँ: mango, apple, zebra, banana।' }, steps: { en: 'Check first letters: a (apple) → b (banana) → m (mango) → z (zebra).', hi: 'पहला अक्षर देखें: a → b → m → z।' } }],
      simulation: { type: 'phonics-soundboard', title: { en: 'Interactive A–Z Phonics Soundboard', hi: 'इंटरैक्टिव A–Z ध्वनि बोर्ड' }, instructions: { en: 'Filter vowels or consonants and click any letter to inspect its sound and listen.', hi: 'स्वर या व्यंजन चुनें और किसी भी अक्षर पर क्लिक करके उसकी ध्वनि सुनें।' } },
      flashcards: [
        { id: 'fc-02-1', front: { en: 'How many letters are in the English alphabet?', hi: 'अंग्रेज़ी वर्णमाला में कितने अक्षर हैं?' }, back: { en: '26 letters (A to Z).', hi: '26 अक्षर (A से Z तक)।' } },
        { id: 'fc-02-2', front: { en: 'When is the pronoun "I" capitalized?', hi: 'सर्वनाम "I" कब बड़ा लिखा जाता है?' }, back: { en: 'Always, everywhere in a sentence.', hi: 'वाक्य में हर जगह, हमेशा बड़ा लिखा जाता है।' } }
      ],
      activities: [
        { id: 'q-02-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which word comes first in alphabetical order?', hi: 'वर्णमाला क्रम में सबसे पहले कौन-सा शब्द आएगा?' }, options: ['cat', 'ant', 'dog'], answer: 'ant', explanation: { en: '"a" comes before "c" and "d".', hi: '"a" वर्णमाला में "c" और "d" से पहले आता है।' } },
        { id: 'q-02-2', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix capitals: "i live in patna."', hi: 'बड़े अक्षर सही करें: "i live in patna."' }, answer: 'I live in Patna.', acceptedVariants: ['I live in Patna'], explanation: { en: '"I" and city name "Patna" must be capitalized.', hi: '"I" और शहर "Patna" बड़े अक्षर से शुरू होंगे।' } }
      ],
      chapterTest: [
        { id: 't-02-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the correctly capitalized sentence:', hi: 'सही बड़े अक्षरों वाला वाक्य चुनें:' }, options: ['tina and i are friends.', 'Tina and I are friends.', 'Tina and i are friends.'], answer: 'Tina and I are friends.', explanation: { en: 'Names ("Tina") and "I" always take capital letters.', hi: 'नाम ("Tina") और "I" हमेशा बड़े अक्षर से लिखे जाते हैं।' } }
      ],
      summary: [{ en: 'English has 26 letters in uppercase and lowercase; Devanagari does not have case distinction.', hi: 'अंग्रेज़ी में 26 अक्षरों के बड़े और छोटे रूप होते हैं, जबकि हिंदी में ऐसा नहीं है।' }],
      memoryNotes: [{ cue: { en: 'MINTS for Capitals: Months, I, Names, Titles, Start of sentence.', hi: 'MINTS नियम: महीने, I, नाम, शीर्षक, वाक्य की शुरुआत।' }, helpsRemember: { en: 'Main places to use capital letters.', hi: 'कहाँ-कहाँ बड़ा अक्षर लगाना है।' }, example: { en: 'In May, I met Dr. Verma.', hi: 'मई में मैं डॉ. वर्मा से मिला।' }, limits: { en: 'Seasons (summer, winter) are NOT capitalized.', hi: 'मौसम के नाम (summer, winter) बड़े अक्षर से नहीं लिखे जाते।' } }],
      examSheet: [{ en: 'Check first word, "I", days, months, people, and places for capital letters.', hi: 'वाक्य की शुरुआत, I, दिन, महीने, व्यक्ति और स्थान के नाम बड़े अक्षर में रखें।' }],
      faqs: [{ q: { en: 'Are days like Monday capitalized?', hi: 'क्या Monday जैसे दिन बड़े अक्षर से शुरू होते हैं?' }, a: { en: 'Yes, days of the week and months always start with capital letters.', hi: 'हाँ, सप्ताह के दिन और महीनों के नाम हमेशा बड़े अक्षर से शुरू होते हैं।' } }]
    },

    'ch-03-vowels-consonants': {
      quickIntro: {
        en: 'Five letters (a, e, i, o, u) are called vowel letters, and the remaining 21 are consonant letters. Crucially, spoken vowel SOUNDS matter more for grammar than spelling alone.',
        hi: 'पाँच अक्षर (a, e, i, o, u) स्वर अक्षर कहलाते हैं और बाकी 21 व्यंजन अक्षर हैं। व्याकरण में लिखे अक्षर से अधिक बोलने की ध्वनि (sound) महत्वपूर्ण होती है।'
      },
      topics: [{
        id: 't3-vc',
        title: { en: 'Vowel Letters vs Vowel Sounds', hi: 'स्वर अक्षर बनाम स्वर ध्वनियाँ' },
        subtopics: [{
          id: 'sub-vc-diff',
          title: { en: 'Why Letter ≠ Sound in English', hi: 'अंग्रेज़ी में अक्षर और ध्वनि अलग क्यों हैं' },
          coverageStatus: 'complete',
          whatItIs: { en: 'Vowel letters are a, e, i, o, u (sometimes y acts as a vowel sound, as in "sky"). Consonant letters are the other 21 letters.', hi: 'a, e, i, o, u स्वर अक्षर हैं (कभी-कभी y भी स्वर ध्वनि देता है जैसे "sky")। शेष 21 व्यंजन अक्षर हैं।' },
          whyItMatters: { en: 'Choosing "a" vs "an" depends on the first SOUND of a word, not just the first letter!', hi: '"a" या "an" का चुनाव पहले अक्षर से नहीं, बल्कि पहली ध्वनि से होता है!' },
          howItWorks: { en: 'Compare "an hour" (h is silent, vowel sound /aʊ/) with "a university" (u starts with consonant sound /j/, like "you").', hi: '"an hour" में h मूक है और स्वर ध्वनि आती है, जबकि "a university" में व्यंजन ध्वनि "य" से शुरुआत होती है।' },
          examples: [
            { level: 'Easy', en: '[[mark:an]] apple, [[mark:an]] orange', hi: 'एक सेब, एक संतरा' },
            { level: 'Medium', en: '[[mark:an]] hour (silent h)', hi: 'एक घंटा (मूक h के कारण स्वर ध्वनि)' },
            { level: 'Medium', en: '[[mark:a]] university (y-sound /j/)', hi: 'एक विश्वविद्यालय (व्यंजन ध्वनि "य")' }
          ],
          commonError: { wrong: '*an university / *a honest boy', right: 'a university / an honest boy', reason: { en: 'Follow the spoken sound, not the printed first letter.', hi: 'लिखे हुए पहले अक्षर की नहीं, बल्कि उच्चारण की पहली ध्वनि की जाँच करें।' } },
          quickRecall: { en: '5 vowel letters (a,e,i,o,u), ~20 vowel sounds; sound decides a/an.', hi: '5 स्वर अक्षर हैं, पर उच्चारण ध्वनि से ही a/an तय होता है।' }
        }]
      }],
      rules: [{ title: { en: 'Sound Over Spelling Rule', hi: 'वर्तनी नहीं, ध्वनि प्रमुख' }, body: { en: 'English has 26 letters but over 40 distinct sounds. Always say the word aloud to check vowel vs consonant sound.', hi: 'अंग्रेज़ी में 26 अक्षर हैं लेकिन 40 से अधिक ध्वनियाँ हैं। इसलिए शब्द को बोलकर जाँचें।' } }],
      tables: [{
        title: { en: 'Letter vs Sound Examples', hi: 'अक्षर बनाम ध्वनि उदाहरण' },
        headers: ['Word', 'First Letter', 'First Sound', 'Article'],
        rows: [
          ['umbrella', 'u (vowel letter)', '/ʌ/ (vowel sound — अ)', 'an umbrella'],
          ['unit', 'u (vowel letter)', '/j/ (consonant sound — य)', 'a unit'],
          ['honest', 'h (consonant letter)', '/ɒ/ (vowel sound — ऑ)', 'an honest person']
        ]
      }],
      diagrams: [{ builder: 'article-tree', caption: { en: 'How vowel vs consonant sounds guide a/an choice', hi: 'स्वर और व्यंजन ध्वनियाँ कैसे a/an तय करती हैं' } }],
      examples: [
        { level: 'Easy', en: 'She ate [[mark:an]] egg.', hi: 'उसने एक अंडा खाया।' },
        { level: 'Medium', en: 'He is [[mark:an]] M.A. student.', hi: 'वह एम.ए. का छात्र है। ("M" की ध्वनि "एम" स्वर से शुरू होती है।)' }
      ],
      exampleAnalysis: [{ sentence: 'an M.P. vs a member', breakdown: { en: 'Letter M is pronounced "em" (starts with vowel sound /e/), while "member" starts with /m/.', hi: 'M का उच्चारण "एम" स्वर से होता है, इसलिए an M.P.; जबकि member में "म" व्यंजन है।' } }],
      commonMistakes: [{ wrong: '*a M.L.A.', right: 'an M.L.A.', reason: { en: '"M" sounds like "em", starting with a vowel sound.', hi: '"M" बोलने में "एम" (स्वर ध्वनि) से शुरू होता है।' } }],
      enVsHi: { en: 'In Hindi, every letter (अ–अः, क–ह) maps closely to one sound. In English, one letter can represent several sounds.', hi: 'हिंदी में अक्षर और ध्वनि लगभग एक समान रहते हैं, पर अंग्रेज़ी में एक अक्षर अलग-अलग ध्वनियाँ दे सकता है।' },
      guidedPractice: [{ problem: { en: 'Choose a or an for "useful book".', hi: '"useful book" के लिए a या an चुनें।' }, steps: { en: 'Say "useful" → starts with "yoo" (/j/ consonant sound) → "a useful book".', hi: '"useful" का उच्चारण "यूज़फुल" ("य" व्यंजन ध्वनि) है → "a useful book"।'} }],
      simulation: { type: 'phonics-soundboard', title: { en: 'Interactive Vowel & Consonant Soundboard', hi: 'स्वर और व्यंजन ध्वनि बोर्ड' } },
      flashcards: [
        { id: 'fc-03-1', front: { en: 'Name the 5 vowel letters.', hi: '5 स्वर अक्षर कौन-से हैं?' }, back: { en: 'a, e, i, o, u (and y sometimes represents a vowel sound).', hi: 'a, e, i, o, u (कभी-कभी y भी स्वर ध्वनि देता है)।' } },
        { id: 'fc-03-2', front: { en: 'Why do we say "an hour"?', hi: '"an hour" क्यों कहते हैं?' }, back: { en: 'Because "h" is silent and the word starts with a vowel sound.', hi: 'क्योंकि "h" मूक है और शब्द स्वर ध्वनि से शुरू होता है।' } }
      ],
      activities: [
        { id: 'q-03-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the correct form: "____ honest answer"', hi: 'सही विकल्प चुनें: "____ honest answer"' }, options: ['a', 'an'], answer: 'an', explanation: { en: 'Silent "h" leaves a vowel sound at the start.', hi: '"h" मूक होने से स्वर ध्वनि पहले आती है।' } },
        { id: 'q-03-2', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct form: "____ European city"', hi: 'सही विकल्प चुनें: "____ European city"' }, options: ['a', 'an'], answer: 'a', explanation: { en: '"European" starts with consonant sound /j/ ("yoo").', hi: '"European" "य" व्यंजन ध्वनि से शुरू होता है।' } }
      ],
      chapterTest: [
        { id: 't-03-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which word starts with a CONSONANT sound?', hi: 'किस शब्द की शुरुआत व्यंजन ध्वनि से होती है?' }, options: ['hour', 'umbrella', 'uniform'], answer: 'uniform', explanation: { en: '"uniform" begins with /j/ ("yoo"), a consonant sound.', hi: '"uniform" की पहली ध्वनि "य" (व्यंजन) है।' } }
      ],
      summary: [{ en: 'Letters are written shapes; vowels and consonants in grammar depend on speech sounds.', hi: 'अक्षर लिखित चिह्न हैं, पर व्याकरण में स्वर-व्यंजन की पहचान उच्चारण ध्वनि से होती है।' }],
      memoryNotes: [{ cue: { en: 'Speak before you stick a/an!', hi: 'बोलकर देखो, फिर a/an लगाओ!' }, helpsRemember: { en: 'Avoids traps like *an university or *a hour.', hi: '*an university या *a hour जैसी गलतियों से बचाता है।' }, example: { en: 'an MBA, a B.A.', hi: 'an MBA ("एम"), a B.A. ("बी")' }, limits: { en: 'Applies only to singular countable nouns.', hi: 'केवल एकवचन गणनीय संज्ञाओं पर लागू होता है।' } }],
      examSheet: [{ en: 'Test a/an by Hindi vowel sound (अ, आ, इ, ई, उ, ऊ, ए, ऐ, ओ, औ) at the start of pronunciation.', hi: 'उच्चारण के आरंभ में हिंदी स्वर ध्वनि आए तो "an", व्यंजन ध्वनि आए तो "a" लगाएँ।' }],
      faqs: [{ q: { en: 'Is "y" a vowel or consonant?', hi: 'क्या "y" स्वर है या व्यंजन?' }, a: { en: 'In "yes" it is a consonant sound (/j/); in "happy" or "sky" it represents a vowel sound.', hi: '"yes" में यह व्यंजन ध्वनि है, जबकि "happy" या "sky" में स्वर ध्वनि देता है।' } }]
    },

    'ch-04-sounds-pronunciation': {
      quickIntro: {
        en: 'Understanding syllables, stress, and silent letters helps you spell plurals, past tenses, and articles accurately.',
        hi: 'शब्दांश (syllables), बलाघात (stress) और मूक अक्षरों को समझने से वर्तनी, बहुवचन और उच्चारण सही रहते हैं।'
      },
      topics: [{
        id: 't4-syllables',
        title: { en: 'Syllables, Word Stress & Silent Letters', hi: 'शब्दांश, बलाघात और मूक अक्षर' },
        subtopics: [{
          id: 'sub-syl',
          title: { en: 'Counting Syllables & Spotting Silent Letters', hi: 'शब्दांश गिनना और मूक अक्षर पहचानना' },
          coverageStatus: 'complete',
          whatItIs: { en: 'A syllable is one beat of sound in a word (e.g., "book" = 1, "wa-ter" = 2, "beau-ti-ful" = 3). Silent letters are written but not pronounced.', hi: 'शब्दांश शब्द में ध्वनि की एक धड़कन है (book = 1, wa-ter = 2)। मूक अक्षर लिखे जाते हैं पर बोले नहीं जाते।' },
          whyItMatters: { en: 'Syllable count determines comparative adjectives (tall → taller vs beautiful → more beautiful) and doubling rules (stop → stopped).', hi: 'शब्दांशों की गिनती से तुलनात्मक रूप (taller बनाम more beautiful) और अक्षर दोहराने के नियम तय होते हैं।' },
          howItWorks: { en: 'Clap once per vowel sound unit. Check common silent letters: k in knee, b in comb, w in write, t in listen.', hi: 'हर स्वर ध्वनि पर एक ताली गिनें। मूक अक्षर जैसे knee (k), write (w), listen (t) याद रखें।' },
          examples: [
            { level: 'Easy', en: '[[mark:k]]now, [[mark:k]]nife (silent k)', hi: 'know (नो), knife (नाइफ़) — k मूक है।' },
            { level: 'Medium', en: 'PREsent (noun: gift) vs preSENT (verb: to give)', hi: 'बलाघात बदलने से शब्द-वर्ग और अर्थ बदल सकते हैं।' }
          ],
          commonError: { wrong: 'Pronouncing *k-now or *lis-ten with hard /t/', right: 'know (/nəʊ/), listen (/ˈlɪsən/)', reason: { en: 'Some consonant clusters dropped pronunciation historically while spelling stayed.', hi: 'ऐतिहासिक रूप से कुछ अक्षरों का उच्चारण बंद हो गया, पर वर्तनी वही रही।' } },
          quickRecall: { en: '1 syllable → -er/-est; 3+ syllables → more/most.', hi: '1 शब्दांश → -er/-est; 3+ शब्दांश → more/most।' }
        }]
      }],
      rules: [{ title: { en: 'One Vowel Sound = One Syllable', hi: 'एक स्वर ध्वनि = एक शब्दांश' }, body: { en: 'Count spoken vowel sounds, not written vowel letters ("cake" has 2 vowel letters a,e but only 1 syllable!).', hi: 'लिखित स्वर अक्षर नहीं, बल्कि बोली गई स्वर ध्वनियाँ गिनें ("cake" में 1 ही शब्दांश है)।' } }],
      tables: [{
        title: { en: 'Common Silent Letters', hi: 'प्रमुख मूक अक्षर' },
        headers: ['Silent Letter', 'Examples', { en: 'Pronunciation Tip', hi: 'उच्चारण संकेत' }],
        rows: [
          ['k (before n)', 'know, knife, knee', { en: 'Start directly with /n/', hi: 'सीधे "न" से बोलें' }],
          ['w (before r)', 'write, wrong, wrist', { en: 'Start directly with /r/', hi: 'सीधे "र" से बोलें' }],
          ['b (after m)', 'comb, climb, thumb', { en: 'Stop at /m/', hi: '"म" पर रुकें' }]
        ]
      }],
      diagrams: [{ builder: 'morphology-tree', caption: { en: 'Breaking words into parts helps both pronunciation and grammar', hi: 'शब्दों के भाग समझने से उच्चारण और व्याकरण दोनों आसान होते हैं' } }],
      examples: [
        { level: 'Easy', en: 'I [[mark:write]] neatly.', hi: 'मैं साफ़ लिखता हूँ। ("write" में w मूक है।)' },
        { level: 'Medium', en: '[[mark:Listen]] carefully.', hi: 'ध्यान से सुनें। ("listen" में t मूक है।)' }
      ],
      exampleAnalysis: [{ sentence: 'beau-ti-ful (3 syllables)', breakdown: { en: 'Because it has 3 syllables, we say "more beautiful", not *beautifuller.', hi: '3 शब्दांश होने के कारण "more beautiful" कहा जाता है।' } }],
      commonMistakes: [{ wrong: 'Saying "wed-nes-day" as 3 parts', right: 'Wednesday (/ˈwenzdeɪ/ — 2 syllables)', reason: { en: 'The first "d" and second "e" are silent in natural speech.', hi: 'स्वाभाविक उच्चारण में पहला "d" मूक रहता है।' } }],
      enVsHi: { en: 'Hindi spelling is mostly phonetic (what you write is what you read); English spelling reflects history and is not strictly phonetic.', hi: 'हिंदी की वर्तनी ध्वन्यात्मक (जैसा लिखें वैसा पढ़ें) है, जबकि अंग्रेज़ी में कई मूक अक्षर होते हैं।' },
      guidedPractice: [{ problem: { en: 'Count syllables in "computer".', hi: '"computer" में कितने शब्दांश हैं?' }, steps: { en: 'com - pu - ter → 3 vowel beats → 3 syllables.', hi: 'com - pu - ter → 3 स्वर ध्वनियाँ → 3 शब्दांश।' } }],
      simulation: { type: 'sound-explorer', title: { en: 'Silent Letters & Vowel Length Lab', hi: 'मूक अक्षर प्रयोगशाला' } },
      flashcards: [
        { id: 'fc-04-1', front: { en: 'Which letter is silent in "knife" and "know"?', hi: '"knife" और "know" में कौन-सा अक्षर मूक है?' }, back: { en: 'The letter "k" before "n".', hi: '"n" से पहले आने वाला "k"।' } }
      ],
      activities: [
        { id: 'q-04-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which letter is silent in "write"?', hi: '"write" शब्द में कौन-सा अक्षर मूक (silent) है?' }, options: ['w', 'r', 't'], answer: 'w', explanation: { en: 'In "wr-" at the start of a word, "w" is silent.', hi: 'शब्द की शुरुआत में "wr" होने पर "w" मूक रहता है।' } }
      ],
      chapterTest: [
        { id: 't-04-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'How many syllables does "teacher" have?', hi: '"teacher" में कितने शब्दांश हैं?' }, options: ['1', '2', '3'], answer: '2', explanation: { en: 'tea-cher has 2 beats.', hi: 'tea-cher में 2 शब्दांश हैं।' } }
      ],
      summary: [{ en: 'Syllables guide grammar endings; silent letters must be learnt by word patterns.', hi: 'शब्दांश व्याकरण के प्रत्यय तय करते हैं और मूक अक्षरों को पैटर्न से पहचाना जाता है।' }],
      memoryNotes: [{ cue: { en: 'KN = N, WR = R, MB = M (at word end).', hi: 'KN = न, WR = र, अंत में MB = म।' }, helpsRemember: { en: 'Common silent letter pairs.', hi: 'सामान्य मूक अक्षर जोड़े।' }, example: { en: 'knee, wrong, climb', hi: 'knee, wrong, climb' }, limits: { en: 'Inside compound words like "number", b is pronounced!', hi: '"number" जैसे शब्दों के बीच में b बोला जाता है।' } }],
      examSheet: [{ en: 'Check silent letters in k-n, w-r, -mb, and -stle (castle, whistle).', hi: 'kn, wr, -mb और -stle में मूक अक्षर ध्यान रखें।' }],
      faqs: [{ q: { en: 'Do I need a British accent to speak correctly?', hi: 'क्या सही बोलने के लिए ब्रिटिश उच्चारण ज़रूरी है?' }, a: { en: 'No. Clear, intelligible pronunciation in Indian, British, or American English is equally valid.', hi: 'नहीं। स्पष्ट और समझने योग्य भारतीय, ब्रिटिश या अमेरिकी उच्चारण सभी मान्य हैं।' } }]
    },

    'ch-05-words-word-classes': {
      quickIntro: {
        en: 'Words combine letters to carry meaning. In English, the same word can belong to different word classes depending on how it works in a sentence.',
        hi: 'अक्षरों के अर्थपूर्ण समूह को शब्द कहते हैं। अंग्रेज़ी में एक ही शब्द वाक्य में अपने कार्य के अनुसार अलग-अलग शब्द-वर्ग में आ सकता है।'
      },
      topics: [{
        id: 't5-words',
        title: { en: 'Word Families & Context-Based Word Class', hi: 'शब्द परिवार और संदर्भ-आधारित शब्द वर्ग' },
        subtopics: [{
          id: 'sub-word-role',
          title: { en: 'How One Word Changes Role (Noun vs Verb)', hi: 'एक ही शब्द की बदलती भूमिका (संज्ञा बनाम क्रिया)' },
          coverageStatus: 'complete',
          whatItIs: { en: 'A word class (part of speech) is a category based on meaning, form, and position in a sentence.', hi: 'शब्द-वर्ग (Part of speech) वाक्य में शब्द के अर्थ, रूप और स्थान पर आधारित श्रेणी है।' },
          whyItMatters: { en: 'You cannot guess a word’s grammar just by looking at it in isolation — you must check its job in the sentence.', hi: 'केवल शब्द को अकेले देखकर उसका वर्ग तय न करें; वाक्य में उसका कार्य देखें।' },
          howItWorks: { en: 'Compare "Drink water" (water = noun) with "Water the plants" (water = verb).', hi: '"Drink water" में water संज्ञा है, पर "Water the plants" में water क्रिया (पानी देना) है।' },
          examples: [
            { level: 'Easy', en: 'I need some [[obj:water]]. (Noun)', hi: 'मुझे थोड़ा पानी चाहिए। (संज्ञा)' },
            { level: 'Medium', en: 'Please [[verb:water]] the plants. (Verb)', hi: 'कृपया पौधों को पानी दें। (क्रिया)' },
            { level: 'Medium', en: 'That is a [[mod:fast]] train. (Adjective) vs She ran [[mod:fast]]. (Adverb)', hi: 'तेज़ रेल (विशेषण) बनाम वह तेज़ दौड़ी (क्रियाविशेषण)।' }
          ],
          commonError: { wrong: 'Thinking "water" is always a noun.', right: 'Check whether it names a thing or expresses an action.', reason: { en: 'English frequently converts nouns into verbs without changing spelling.', hi: 'अंग्रेज़ी में कई संज्ञाएँ बिना रूप बदले क्रिया बन जाती हैं।' } },
          quickRecall: { en: 'Job in the sentence decides the word class.', hi: 'वाक्य में काम ही शब्द का वर्ग तय करता है।' }
        }]
      }],
      rules: [{ title: { en: 'Context Rule', hi: 'संदर्भ नियम' }, body: { en: 'Always examine what comes before and after a word to identify its class.', hi: 'शब्द वर्ग पहचानने के लिए उसके आगे-पीछे के शब्दों को ज़रूर देखें।' } }],
      tables: [{
        title: { en: 'Word Family Example: CARE', hi: 'शब्द परिवार उदाहरण: CARE' },
        headers: ['Word', 'Word Class', { en: 'Hindi Meaning', hi: 'हिंदी अर्थ' }],
        rows: [
          ['care', 'Noun / Verb', { en: 'देखभाल / ध्यान रखना', hi: 'संज्ञा / क्रिया' }],
          ['careful', 'Adjective', { en: 'सावधान', hi: 'विशेषण' }],
          ['carefully', 'Adverb', { en: 'सावधानी से', hi: 'क्रियाविशेषण' }]
        ]
      }],
      diagrams: [{ builder: 'pos-tree', caption: { en: 'Overview of the 8 major word classes', hi: '8 प्रमुख शब्द-भेदों का मानचित्र' } }],
      examples: [
        { level: 'Easy', en: 'Give me a [[obj:book]]. (Noun)', hi: 'मुझे एक किताब दो।' },
        { level: 'Medium', en: 'Let us [[verb:book]] a ticket. (Verb)', hi: 'आइए एक टिकट बुक करें।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Light]] travels fast vs [[verb:Light]] the lamp.', breakdown: { en: 'First "Light" is a noun (subject); second "Light" is an imperative verb.', hi: 'पहला "Light" संज्ञा है और दूसरा आज्ञार्थक क्रिया है।' } }],
      commonMistakes: [{ wrong: 'Using adjective "careful" instead of adverb "carefully" for a verb: *Drive careful.', right: 'Drive carefully.', reason: { en: 'An action verb ("drive") is modified by an adverb ("carefully").', hi: 'क्रिया की विशेषता बताने के लिए क्रियाविशेषण ("carefully") चाहिए।' } }],
      enVsHi: { en: 'Hindi often uses postpositions or suffixes to mark roles; English relies heavily on word order and position.', hi: 'हिंदी में परसर्ग (ने, को, से) भूमिका बताते हैं, जबकि अंग्रेज़ी में शब्द का स्थान वर्ग बताता है।' },
      guidedPractice: [{ problem: { en: 'Identify the class of "play" in: (a) Children play outside. (b) We watched a play.', hi: 'दोनों वाक्यों में "play" का वर्ग बताएँ।' }, steps: { en: '(a) Follows subject "Children" → Verb. (b) Follows article "a" → Noun (नाटक).', hi: '(a) कर्ता के बाद आया है → क्रिया। (b) "a" के बाद आया है → संज्ञा।' } }],
      simulation: { type: 'pos-highlighter', title: { en: 'Interactive Word Class Inspector', hi: 'शब्द-भेद निरीक्षक' } },
      flashcards: [
        { id: 'fc-05-1', front: { en: 'What decides a word’s part of speech?', hi: 'किसी शब्द का शब्द-भेद किससे तय होता है?' }, back: { en: 'Its grammatical role and position in the sentence.', hi: 'वाक्य में उसके कार्य और स्थान से।' } }
      ],
      activities: [
        { id: 'q-05-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'In "Please water the garden", "water" is a:', hi: '"Please water the garden" में "water" क्या है?' }, options: ['Noun', 'Verb', 'Adjective'], answer: 'Verb', explanation: { en: 'It commands an action ("give water to").', hi: 'यहाँ यह पानी देने का कार्य बता रहा है, इसलिए क्रिया है।' } }
      ],
      chapterTest: [
        { id: 't-05-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "He works hard", "hard" is an:', hi: '"He works hard" में "hard" क्या है?' }, options: ['Noun', 'Adjective', 'Adverb'], answer: 'Adverb', explanation: { en: 'It modifies the verb "works".', hi: 'यह क्रिया "works" की विशेषता बताता है।' } }
      ],
      summary: [{ en: 'Words group into classes, and context can shift a word from noun to verb or adjective to adverb.', hi: 'संदर्भ के अनुसार एक ही शब्द अलग-अलग शब्द-वर्ग में प्रयुक्त हो सकता है।' }],
      memoryNotes: [{ cue: { en: 'After a/an/the → usually Noun; after Subject → usually Verb.', hi: 'a/an/the के बाद सामान्यतः संज्ञा; कर्ता के बाद सामान्यतः क्रिया।' }, helpsRemember: { en: 'Quickly distinguish noun vs verb uses.', hi: 'संज्ञा और क्रिया के प्रयोग में अंतर पहचानना।' }, example: { en: 'a call (N) vs I call (V)', hi: 'a call (संज्ञा) बनाम I call (क्रिया)' }, limits: { en: 'Adjectives can sit between "the" and the noun (a big call).', hi: '"a" और संज्ञा के बीच विशेषण आ सकता है।' } }],
      examSheet: [{ en: 'Practice identifying the same word used as Noun, Verb, and Adjective (e.g., light, water, fast, book).', hi: 'light, water, fast, book जैसे शब्दों का संज्ञा, क्रिया और विशेषण के रूप में अभ्यास करें।' }],
      faqs: [{ q: { en: 'Do I have to memorize all 8 word classes today?', hi: 'क्या सभी 8 शब्द-भेद एक ही दिन याद करने होंगे?' }, a: { en: 'No! Stage 1 teaches each one in its own dedicated chapter.', hi: 'नहीं! Stage 1 में हर शब्द-भेद पर पूरा अलग अध्याय है।' } }]
    },

    'ch-06-what-is-sentence': {
      quickIntro: {
        en: 'A sentence is a group of words that expresses a complete thought, starts with a capital letter, ends with a terminal mark (. ? !), and normally contains a Subject and a Verb.',
        hi: 'वाक्य शब्दों का वह समूह है जो एक पूरा अर्थ व्यक्त करे, बड़े अक्षर से शुरू हो, विराम चिह्न (. ? !) पर समाप्त हो और जिसमें सामान्यतः कर्ता और क्रिया हो।'
      },
      topics: [{
        id: 't6-sentence',
        title: { en: 'Sentence vs Fragment', hi: 'पूर्ण वाक्य बनाम अधूरा वाक्यांश' },
        subtopics: [{
          id: 'sub-complete-thought',
          title: { en: 'Four Checks for a Complete Sentence', hi: 'पूर्ण वाक्य की चार जाँच' },
          coverageStatus: 'complete',
          whatItIs: { en: 'A sentence needs (1) a Subject, (2) a finite Verb, (3) a complete thought, and (4) proper start/end punctuation.', hi: 'पूर्ण वाक्य में (1) कर्ता, (2) मुख्य क्रिया, (3) पूरा विचार और (4) सही शुरुआत व अंत का विराम चिह्न होता है।' },
          whyItMatters: { en: 'Writing incomplete fragments ("In the morning.", "Because I was late.") weakens school and professional writing.', hi: 'अधूरे वाक्यांश लिखने से लेखन में गंभीर त्रुटि मानी जाती है।' },
          howItWorks: { en: 'Ask: Who or what? + What happens/is? If either is missing, it is a fragment, not a sentence.', hi: 'पूछें: कौन/क्या? + क्या हो रहा है? यदि दोनों में से एक गायब है, तो वह अधूरा वाक्यांश है।' },
          examples: [
            { level: 'Easy', en: '[[subj:Birds]] [[verb:fly]]. (Complete sentence)', hi: 'पक्षी उड़ते हैं। (पूर्ण वाक्य)' },
            { level: 'Easy', en: '*On the big green tree. (Fragment — no verb!)', hi: '*बड़े हरे पेड़ पर। (अधूरा वाक्यांश — क्रिया नहीं है!)' }
          ],
          commonError: { wrong: '*She happy today.', right: 'She is happy today.', reason: { en: 'Unlike Hindi ("वह खुश है" where है can be omitted in rare idioms), English statements CANNOT drop the linking verb "is/am/are".', hi: 'अंग्रेज़ी वाक्य में "is/am/are" क्रिया को छोड़ा नहीं जा सकता (*She happy गलत है)।' } },
          quickRecall: { en: 'No finite verb = No sentence!', hi: 'बिना क्रिया के अंग्रेज़ी वाक्य अधूरा है!' }
        }]
      }],
      rules: [{ title: { en: 'Every English Sentence Needs a Verb', hi: 'हर अंग्रेज़ी वाक्य में क्रिया आवश्यक है' }, body: { en: 'Even when describing a state or identity ("I am a student"), you MUST include a verb like am/is/are.', hi: 'अवस्था या परिचय बताते समय भी "am/is/are" जैसी क्रिया लगाना अनिवार्य है।' } }],
      tables: [{
        title: { en: 'Fragment vs Complete Sentence', hi: 'अधूरा वाक्यांश बनाम पूर्ण वाक्य' },
        headers: ['Fragment (अधूरा)', 'What Is Missing?', 'Complete Sentence (पूर्ण)'],
        rows: [
          ['In the classroom.', 'Subject + Verb', 'The students sit in the classroom.'],
          ['Rohan very tired.', 'Verb (is/was)', 'Rohan is very tired.'],
          ['Because it rained.', 'Main clause (complete thought)', 'We stayed home because it rained.']
        ]
      }],
      diagrams: [{ builder: 'svo-order', caption: { en: 'Every statement needs at least Subject + Verb', hi: 'हर कथन में कम से कम कर्ता + क्रिया होनी चाहिए' } }],
      examples: [
        { level: 'Easy', en: '[[subj:The sun]] [[verb:shines]].', hi: 'सूरज चमकता है।' },
        { level: 'Medium', en: '[[subj:My father]] [[verb:is]] a doctor.', hi: 'मेरे पिता डॉक्टर हैं।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:The train]] [[verb:arrived]] [[mod:on time]].', breakdown: { en: 'Subject = The train; Verb = arrived; Modifier = on time.', hi: 'The train कर्ता है और arrived क्रिया है।' } }],
      commonMistakes: [{ wrong: '*My sister a teacher.', right: 'My sister is a teacher.', reason: { en: 'Missing linking verb "is".', hi: 'सहायक/लिंकिंग क्रिया "is" छूट गई है।' } }],
      enVsHi: { en: 'English requires an explicit verb in every sentence ("It is cold"), whereas some Hindi expressions sound short without thinking of "is" as a verb.', hi: 'अंग्रेज़ी में "It is cold" में "is" अनिवार्य है; इसे छोड़ा नहीं जा सकता।' },
      guidedPractice: [{ problem: { en: 'Turn "Under the bed." into a complete sentence.', hi: '"Under the bed." को पूर्ण वाक्य बनाएँ।' }, steps: { en: 'Add Subject + Verb: "The cat slept under the bed."', hi: 'कर्ता और क्रिया जोड़ें: "The cat slept under the bed."' } }],
      simulation: { type: 'sentence-builder', title: { en: 'Build Valid Complete Sentences', hi: 'पूर्ण वाक्य बनाएँ' } },
      flashcards: [
        { id: 'fc-06-1', front: { en: 'Can an English statement exist without a verb?', hi: 'क्या अंग्रेज़ी का कथन वाक्य बिना क्रिया के बन सकता है?' }, back: { en: 'No. Every standard sentence needs a finite verb.', hi: 'नहीं। हर मानक वाक्य में एक सीमित क्रिया आवश्यक है।' } }
      ],
      activities: [
        { id: 'q-06-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which of these is a complete sentence?', hi: 'इनमें से कौन-सा एक पूर्ण वाक्य है?' }, options: ['Running in the park.', 'The dog barked.', 'My brother very tall.'], answer: 'The dog barked.', explanation: { en: 'It has Subject ("The dog"), Verb ("barked"), and a complete thought.', hi: 'इसमें कर्ता ("The dog") और क्रिया ("barked") दोनों हैं।' } }
      ],
      chapterTest: [
        { id: 't-06-1', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix this fragment: "Riya very kind."', hi: 'इस अधूरे वाक्य को सही करें: "Riya very kind."' }, answer: 'Riya is very kind.', acceptedVariants: ['Riya is very kind'], explanation: { en: 'Add the linking verb "is".', hi: 'यहाँ क्रिया "is" जोड़नी होगी।' } }
      ],
      summary: [{ en: 'A sentence has a Subject, a finite Verb, a complete thought, capital start, and end punctuation.', hi: 'पूर्ण वाक्य में कर्ता, क्रिया, पूरा अर्थ, बड़ा अक्षर और विराम चिह्न होते हैं।' }],
      memoryNotes: [{ cue: { en: 'CAPS + S + V + End Mark = Complete Sentence.', hi: 'बड़ा अक्षर + कर्ता + क्रिया + विराम चिह्न = पूर्ण वाक्य।' }, helpsRemember: { en: 'Checklist before ending any sentence.', hi: 'वाक्य पूरा करने से पहले 4 बातें जाँचने के लिए।' }, example: { en: 'The baby smiled.', hi: 'बच्चा मुस्कुराया।' }, limits: { en: 'Commands like "Stop!" have an understood subject ("you").', hi: '"Stop!" जैसे आज्ञा वाक्यों में कर्ता "you" छिपा रहता है।' } }],
      examSheet: [{ en: 'Spot fragments missing "am/is/are/was/were" or beginning with "Because..." without a main clause.', hi: 'is/are की कमी या बिना मुख्य उपवाक्य वाले "Because..." वाक्यांशों को पहचानें।' }],
      faqs: [{ q: { en: 'Is "Wait!" a sentence?', hi: 'क्या "Wait!" एक वाक्य है?' }, a: { en: 'Yes! Imperative sentences have an implied subject "you": "(You) Wait!"', hi: 'हाँ! आज्ञा वाक्यों में कर्ता "you" अंतर्निहित होता है।' } }]
    },

    'ch-07-basic-sentence-building': {
      quickIntro: {
        en: 'Once you know what a sentence is, you can build thousands of everyday sentences using two foundational blueprints: Subject + Verb (SV) and Subject + Verb + Object (SVO).',
        hi: 'वाक्य की पहचान के बाद आप दो बुनियादी ढाँचों से हज़ारों वाक्य बना सकते हैं: Subject + Verb (SV) और Subject + Verb + Object (SVO)।'
      },
      topics: [{
        id: 't7-sv-svo',
        title: { en: 'SV and SVO Sentence Patterns', hi: 'SV और SVO वाक्य पैटर्न' },
        subtopics: [{
          id: 'sub-svo-hindi',
          title: { en: 'Moving from Hindi SOV to English SVO', hi: 'हिंदी SOV क्रम से अंग्रेज़ी SVO क्रम में बदलना' },
          coverageStatus: 'complete',
          whatItIs: { en: 'In SV, the action needs no object ("Birds fly"). In SVO, the verb transfers action to an object ("Riya reads a book").', hi: 'SV में कर्म नहीं होता ("पक्षी उड़ते हैं")। SVO में क्रिया का प्रभाव कर्म पर पड़ता है ("रिया किताब पढ़ती है")।' },
          whyItMatters: { en: 'Hindi speakers often place the verb at the end when translating literally; mastering SVO fixes this immediately.', hi: 'हिंदी भाषी अनुवाद करते समय कभी-कभी क्रिया को अंत में रख देते हैं; SVO अभ्यास से यह गलती समाप्त होती है।' },
          howItWorks: { en: 'Step 1: Name the doer (Subject). Step 2: Put the action immediately next (Verb). Step 3: Put the receiver after the verb (Object).', hi: 'चरण 1: कर्ता लिखें। चरण 2: तुरंत क्रिया रखें। चरण 3: क्रिया के बाद कर्म लिखें।' },
          formula: 'English: [Subject] + [Verb] + [Object]   |   Hindi: [कर्ता] + [कर्म] + [क्रिया]',
          examples: [
            { level: 'Easy', en: '[[subj:Boys]] [[verb:play]]. (SV)', hi: 'लड़के खेलते हैं।' },
            { level: 'Easy', en: '[[subj:Boys]] [[verb:play]] [[obj:football]]. (SVO)', hi: 'लड़के फ़ुटबॉल खेलते हैं।' },
            { level: 'Medium', en: '[[subj:My mother]] [[verb:cooks]] [[obj:delicious food]]. (SVO)', hi: 'मेरी माँ स्वादिष्ट खाना बनाती हैं।' }
          ],
          commonError: { wrong: '*My mother delicious food cooks.', right: 'My mother cooks delicious food.', reason: { en: 'Do not follow Hindi SOV order inside English statements; place the verb "cooks" right after the subject.', hi: 'अंग्रेज़ी में हिंदी का क्रम न लगाएँ; कर्ता के ठीक बाद क्रिया "cooks" रखें।' } },
          quickRecall: { en: 'Who? → Does what? → To whom/what?', hi: 'कौन? → क्या करता है? → किसको/क्या?' }
        }]
      }],
      rules: [{ title: { en: 'Verb Right After Subject', hi: 'कर्ता के ठीक बाद क्रिया' }, body: { en: 'In positive English statements, keep the main verb close to its subject before naming the object.', hi: 'सकारात्मक अंग्रेज़ी वाक्यों में कर्ता के तुरंत बाद क्रिया आती है, फिर कर्म।' } }],
      tables: [{
        title: { en: 'Building SVO Step by Step', hi: 'SVO निर्माण चरण' },
        headers: ['Subject (कौन)', 'Verb (क्रिया)', 'Object (क्या/किसे)', 'Hindi Meaning'],
        rows: [
          ['I', 'drink', 'milk', 'मैं दूध पीता हूँ।'],
          ['She', 'writes', 'stories', 'वह कहानियाँ लिखती है।'],
          ['We', 'help', 'our friends', 'हम अपने दोस्तों की मदद करते हैं।']
        ]
      }],
      diagrams: [{ builder: 'svo-order', caption: { en: 'Visual contrast: English SVO vs Hindi SOV', hi: 'दृश्य तुलना: अंग्रेज़ी SVO बनाम हिंदी SOV' } }],
      examples: [
        { level: 'Easy', en: '[[subj:Dogs]] [[verb:bark]]. (SV)', hi: 'कुत्ते भौंकते हैं।' },
        { level: 'Medium', en: '[[subj:The teacher]] [[verb:explains]] [[obj:the rule]]. (SVO)', hi: 'शिक्षक नियम समझाते हैं।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Aman]] [[verb:opened]] [[obj:the door]].', breakdown: { en: 'Aman (S) + opened (V) + the door (O).', hi: 'Aman कर्ता, opened क्रिया और the door कर्म है।' } }],
      commonMistakes: [{ wrong: '*I English learn.', right: 'I learn English.', reason: { en: 'English places "learn" before "English".', hi: 'अंग्रेज़ी में क्रिया "learn" कर्म "English" से पहले आती है।' } }],
      enVsHi: { en: 'Hindi relies on postpositions (ने, को) so word order is flexible; English has few case endings so SVO order carries grammatical meaning.', hi: 'हिंदी में कारक चिह्न शब्द क्रम में लचीलापन देते हैं, पर अंग्रेज़ी में अर्थ शब्द-क्रम (SVO) पर निर्भर करता है।' },
      guidedPractice: [{ problem: { en: 'Translate "राधा गाना गाती है।" into SVO.', hi: '"राधा गाना गाती है।" को SVO में बदलें।' }, steps: { en: '1. Subject: Radha. 2. Verb: sings. 3. Object: a song → "Radha sings a song."', hi: '1. कर्ता: Radha 2. क्रिया: sings 3. कर्म: a song → "Radha sings a song."' } }],
      simulation: { type: 'sov-svo-sandbox', title: { en: 'Hindi SOV → English SVO Translator Sandbox', hi: 'हिंदी SOV → अंग्रेज़ी SVO अनुवाद प्रयोगशाला' }, instructions: { en: 'Watch how a Hindi sentence reorders its Verb right after the Subject in English.', hi: 'देखें कि हिंदी वाक्य में अंत की क्रिया अंग्रेज़ी में कर्ता के ठीक बाद कैसे आती है।' } },
      flashcards: [
        { id: 'fc-07-1', front: { en: 'In "She bought apples", what is the Object?', hi: '"She bought apples" में कर्म (Object) क्या है?' }, back: { en: '"apples" — it receives the action of buying.', hi: '"apples" — खरीदने का कार्य इस पर हुआ।' } }
      ],
      activities: [
        { id: 'q-07-1', type: 'order', difficulty: 'easy', prompt: { en: 'Arrange into SVO order:', hi: 'SVO क्रम में लगाएँ:' }, tokens: ['tea', 'drinks', 'Meera'], answer: 'Meera drinks tea', explanation: { en: 'Subject (Meera) + Verb (drinks) + Object (tea).', hi: 'कर्ता (Meera) + क्रिया (drinks) + कर्म (tea)।' } },
        { id: 'q-07-2', type: 'translation', difficulty: 'easy', prompt: { en: 'Translate to English: "वे किताबें पढ़ते हैं।"', hi: 'अंग्रेज़ी में अनुवाद करें: "वे किताबें पढ़ते हैं।"' }, answer: 'They read books.', acceptedVariants: ['They read books'], explanation: { en: 'They (S) + read (V) + books (O).', hi: 'They (वे) + read (पढ़ते हैं) + books (किताबें)।' } }
      ],
      chapterTest: [
        { id: 't-07-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the natural English SVO sentence:', hi: 'स्वाभाविक अंग्रेज़ी SVO वाक्य चुनें:' }, options: ['Ravi a mango eats.', 'Ravi eats a mango.', 'Eats a mango Ravi.'], answer: 'Ravi eats a mango.', explanation: { en: 'Subject + Verb + Object.', hi: 'कर्ता + क्रिया + कर्म।' } }
      ],
      summary: [{ en: 'Master SV and SVO order first; every complex English clause builds on this core.', hi: 'पहले SV और SVO क्रम पक्का करें; हर बड़ा वाक्य इसी बुनियाद पर बनता है।' }],
      memoryNotes: [{ cue: { en: 'Doer → Action → Target (1-2-3).', hi: 'कर्ता → काम → वस्तु (1-2-3)।' }, helpsRemember: { en: 'Prevents putting the verb at the end.', hi: 'क्रिया को अंत में रखने की आदत से बचाता है।' }, example: { en: 'Kabir (1) kicks (2) the ball (3).', hi: 'कबीर गेंद को लात मारता है।' }, limits: { en: 'Passive voice moves the target to position 1.', hi: 'Passive voice में वस्तु पहले स्थान पर आती है।' } }],
      examSheet: [{ en: 'When translating from Hindi, move the final Hindi verb to position 2 right after the English subject.', hi: 'हिंदी से अनुवाद करते समय अंत की क्रिया को अंग्रेज़ी कर्ता के ठीक बाद लाएँ।' }],
      faqs: [{ q: { en: 'Do all verbs need an object?', hi: 'क्या हर क्रिया को कर्म (object) चाहिए?' }, a: { en: 'No. Intransitive verbs like sleep, laugh, and arrive make complete SV sentences without an object.', hi: 'नहीं। अकर्मक क्रियाएँ (sleep, laugh, arrive) बिना कर्म के भी पूर्ण वाक्य बनाती हैं।' } }]
    }
  };

  // Comprehensive Stage 0 Content Depth Expansion (Subtopics, Rules, Flashcards, 6+ Activities, 4+ Tests per Chapter)
  const stage0Extras = {
    'ch-01-how-to-use': {
      subtopic: {
        id: 'sub-01-routine',
        title: { en: '15-Minute Daily Study Loop & Bilingual Strategy', hi: '15-मिनट की दैनिक अध्ययन दिनचर्या और द्विभाषी रणनीति' },
        coverageStatus: 'complete',
        whatItIs: { en: 'Every GrammarSimulator chapter follows 3 active steps: (1) Read Concepts + Listen with Audio, (2) Check Hindi Contrast & Common Mistakes, (3) Solve Interactive Activities + SRS Flashcards.', hi: 'हर अध्याय को 3 चरणों में सीखें: (1) नियम पढ़ें व ऑडियो सुनें, (2) हिंदी से अंतर व सामान्य त्रुटियाँ समझें, (3) अभ्यास प्रश्न व फ़्लैशकार्ड हल करें।' },
        formula: 'Read (5m) + Listen & Repeat (4m) + Practice & Flashcards (6m) = Strong Foundation',
        examples: [
          { level: 'Easy', en: 'Step 1: Listen to "[[subj:She]] [[verb:reads]] [[obj:daily]]." Step 2: Check Hindi below.', hi: 'चरण 1: वाक्य सुनें। चरण 2: नीचे हिंदी अर्थ मिलाएँ।' }
        ],
        quickRecall: { en: 'Never skip the Practice Quiz & Flashcards—active recall locks rules in memory!', hi: 'अभ्यास प्रश्न और फ़्लैशकार्ड कभी न छोड़ें—यही नियम पक्का करते हैं!' }
      },
      rules: [
        { title: { en: 'Use EN+HI Audio & Bookmarks', hi: 'EN+HI ऑडियो व बुकमार्क का उपयोग' }, body: { en: 'Play EN+HI audio to build ear-training alongside reading, and star tough items with ☆ Save to review in #/notes.', hi: 'पढ़ने के साथ EN+HI ऑडियो सुनें और कठिन बिंदुओं को ☆ Save से बुकमार्क करें।' } }
      ],
      flashcards: [
        { id: 'fc-01-3', front: { en: 'What do (+) and (−) indicate in formulas?', hi: 'सूत्रों में (+) और (−) क्या दर्शाते हैं?' }, back: { en: '(+) = Positive statement; (−) = Negative sentence with not.', hi: '(+) सकारात्मक वाक्य और (−) नकारात्मक वाक्य।' } },
        { id: 'fc-01-4', front: { en: 'What is V3 called?', hi: 'V3 को क्या कहा जाता है?' }, back: { en: 'Past Participle (e.g., gone, written, eaten).', hi: 'Past Participle (तीसरा रूप, जैसे gone, written)।' } }
      ],
      activities: [
        { id: 'q-01-3', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'In "Riya eats an apple", which word is the Object (O)?', hi: '"Riya eats an apple" में कर्म (Object) शब्द लिखें:' }, answer: 'apple', acceptedVariants: ['an apple'], explanation: { en: '"an apple" receives the action "eats".', hi: 'खाने का कार्य "an apple" पर हो रहा है।' } },
        { id: 'q-01-4', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which symbol begins a Question example?', hi: 'प्रश्नवाचक उदाहरण के आगे कौन-सा चिह्न होता है?' }, options: ['(+)', '(−)', '(?)'], answer: '(?)', explanation: { en: '(?) stands for an interrogative question.', hi: '(?) चिह्न प्रश्नवाचक वाक्य दिखाता है।' } },
        { id: 'q-01-5', type: 'match', difficulty: 'easy', prompt: { en: 'Match each GrammarSimulator symbol to its meaning:', hi: 'प्रत्येक प्रतीक को उसके अर्थ से मिलाएँ:' }, pairs: [{ left: 'S', right: 'Subject (कर्ता)' }, { left: 'V', right: 'Verb (क्रिया)' }, { left: 'O', right: 'Object (कर्म)' }, { left: '*', right: 'Incorrect example' }], displayAnswer: 'S→Subject; V→Verb; O→Object; *→Incorrect', explanation: { en: 'These symbols apply across all 75 chapters.', hi: 'ये प्रतीक सभी 75 अध्यायों में समान रहते हैं।' } },
        { id: 'q-01-6', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix the ungrammatical sentence: "*Riya read book."', hi: 'वाक्य शुद्ध करें: "*Riya read book."' }, answer: 'Riya reads a book.', acceptedVariants: ['Riya reads a book'], explanation: { en: 'Singular "Riya" takes "reads", and singular countable "book" needs "a".', hi: 'एकवचन कर्ता के साथ "reads" और एकवचन संज्ञा से पहले "a" आता है।' } }
      ],
      chapterTest: [
        { id: 't-01-3', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Reading English aloud and checking Hindi below builds faster comprehension.', hi: 'सही या गलत: अंग्रेज़ी ज़ोर से पढ़कर नीचे हिंदी देखने से समझ तेज़ होती है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Bilingual verification pairs sound, structure, and exact meaning.', hi: 'द्विभाषी पद्धति ध्वनि, संरचना और अर्थ को एक साथ जोड़ती है।' } },
        { id: 't-01-4', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Write the missing symbol: "He is happy" is a (____) statement.', hi: 'सही चिह्न लिखें: "He is happy" एक (____) वाक्य है।' }, answer: '+', acceptedVariants: ['(+)', 'positive'], explanation: { en: 'Positive statements are marked (+).', hi: 'सकारात्मक कथन (+) से दिखाए जाते हैं।' } }
      ]
    },
    'ch-02-alphabet': {
      subtopic: {
        id: 'sub-02-caps',
        title: { en: 'MINTS Capitalisation Triggers & Alphabetical Sorting', hi: 'बड़े अक्षरों (Capital Letters) के MINTS नियम और शब्दकोश क्रम' },
        coverageStatus: 'complete',
        whatItIs: { en: 'Always capitalise: Months (March), "I" alone, Names of people/places (Aarav, Jaipur), Titles (Dr., Mr.), and Start of every sentence (MINTS). Alphabetical sorting compares the 1st differing letter from left to right.', hi: 'हमेशा बड़ा अक्षर लिखें: महीनों के नाम, अकेला "I", व्यक्ति/स्थान के नाम, उपाधि और वाक्य का पहला अक्षर (MINTS)।' },
        formula: 'MINTS: Months · I · Names · Titles · Start of Sentence',
        examples: [
          { level: 'Easy', en: '[[mark:On]] [[mark:Monday]], [[mark:I]] met [[mark:Rohan]] in [[mark:Jaipur]].', hi: 'सोमवार को मैं जयपुर में रोहन से मिला।' }
        ],
        quickRecall: { en: 'M-I-N-T-S locks in 95% of everyday capitalisation rules!', hi: 'M-I-N-T-S से रोज़मर्रा के बड़े अक्षर के लगभग सभी नियम याद रहते हैं!' }
      },
      rules: [
        { title: { en: 'Always Capitalise Standalone "I"', hi: 'अकेले "I" को हमेशा बड़ा लिखें' }, body: { en: 'Even in the middle of a sentence ("Ravi and I play"), the pronoun "I" is ALWAYS uppercase.', hi: 'वाक्य के बीच में भी सर्वनाम "I" (मैं) हमेशा बड़े अक्षर में लिखा जाता है।' } }
      ],
      flashcards: [
        { id: 'fc-02-3', front: { en: 'What does MINTS stand for?', hi: 'MINTS का क्या अर्थ है?' }, back: { en: 'Months, I, Names, Titles, Start of sentences.', hi: 'महीने, "I", नाम, उपाधि और वाक्य की शुरुआत।' } },
        { id: 'fc-02-4', front: { en: 'Which comes first in a dictionary: "bat" or "ball"?', hi: 'शब्दकोश में पहले क्या आएगा: "bat" या "ball"?' }, back: { en: '"ball" (both start with b-a, and "l" comes before "t").', hi: '"ball" (क्योंकि "l", "t" से पहले आता है)।' } }
      ],
      activities: [
        { id: 'q-02-3', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Fill in the missing capital pronoun: "Aman and ____ are friends."', hi: 'सही बड़े अक्षर का सर्वनाम भरें:' }, answer: 'I', explanation: { en: 'Standalone "I" is always capital.', hi: 'अकेला "I" हमेशा Capital रहता है।' } },
        { id: 'q-02-4', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Days of the week like "sunday" stay lowercase in English.', hi: 'सही या गलत: सप्ताह के दिनों के नाम छोटे अक्षर से शुरू होते हैं।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Days and months always start with a capital letter (Sunday, January).', hi: 'दिन और महीने हमेशा बड़े अक्षर से शुरू होते हैं।' } },
        { id: 'q-02-5', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix capitalisation: "i live in delhi."', hi: 'बड़े अक्षर सुधारें: "i live in delhi."' }, answer: 'I live in Delhi.', acceptedVariants: ['I live in Delhi'], explanation: { en: 'Capitalise "I" and proper city name "Delhi".', hi: '"I" और शहर का नाम "Delhi" बड़े अक्षर से लिखें।' } },
        { id: 'q-02-6', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which list is in correct alphabetical order?', hi: 'कौन-सी सूची सही वर्णमाला क्रम में है?' }, options: ['ant, apple, axe', 'axe, ant, apple', 'apple, ant, axe'], answer: 'ant, apple, axe', explanation: { en: 'Compare 2nd letter: n < p < x.', hi: 'दूसरे अक्षर से तुलना: n, p से पहले और p, x से पहले आता है।' } }
      ],
      chapterTest: [
        { id: 't-02-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'How many total letters are in the English alphabet?', hi: 'अंग्रेज़ी वर्णमाला में कुल कितने अक्षर हैं?' }, options: ['24', '26', '28'], answer: '26', explanation: { en: '26 letters (5 vowel letters + 21 consonant letters).', hi: 'कुल 26 अक्षर हैं।' } },
        { id: 't-02-4', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix: "my birthday is in may."', hi: 'सुधारें: "my birthday is in may."' }, answer: 'My birthday is in May.', acceptedVariants: ['My birthday is in May'], explanation: { en: 'Capitalise sentence start "My" and month "May".', hi: 'वाक्य की शुरुआत "My" और महीना "May" बड़े अक्षर से लिखें।' } },
        { id: 't-02-5', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which word comes FIRST alphabetically?', hi: 'शब्दकोश में सबसे पहले कौन-सा शब्द आएगा?' }, options: ['cat', 'cap', 'car'], answer: 'cap', explanation: { en: 'c-a-p comes before c-a-r and c-a-t (p < r < t).', hi: 'p, r और t से पहले आता है, इसलिए "cap" पहले आएगा।' } }
      ]
    },
    'ch-03-vowels-consonants': {
      subtopic: {
        id: 'sub-03-sound-vs-letter',
        title: { en: 'Why Sound Decides "a" vs "an" (Hour vs University)', hi: '"a" और "an" अक्षर से नहीं, पहली ध्वनि से तय होते हैं' },
        coverageStatus: 'complete',
        whatItIs: { en: 'English has 5 vowel letters (a, e, i, o, u), yet ~20 vowel sounds! Say the word aloud: if it starts with a vowel SOUND (like "hour" /aʊ/ or "MBA" /em/), use "an". If it starts with a consonant SOUND (like "university" /juː/ or "one-way" /w/), use "a".', hi: 'अंग्रेज़ी में 5 स्वर अक्षर हैं, पर लगभग 20 स्वर ध्वनियाँ हैं। बोलकर पहली ध्वनि जाँचें: यदि अ-आ-इ-ई-उ-ऊ-ए-ओ जैसी स्वर ध्वनि निकले ("hour", "MBA") तो "an", और व्यंजन ध्वनि ("university" /य/, "one" /व/) निकले तो "a" लगाएँ।' },
        formula: 'Vowel SOUND → an (an hour, an honest boy)  |  Consonant SOUND → a (a unit, a European)',
        examples: [
          { level: 'Easy', en: '[[mark:an]] honest person (silent h → vowel sound /ɒ/)', hi: 'एक ईमानदार व्यक्ति (h मूक है, ध्वनि स्वर की है)' },
          { level: 'Medium', en: '[[mark:a]] university campus (/j/ consonant sound at start)', hi: 'एक विश्वविद्यालय परिसर (य की व्यंजन ध्वनि)' }
        ],
        quickRecall: { en: 'Listen to the FIRST SOUND, never trust the written first letter alone!', hi: 'हमेशा पहली ध्वनि सुनें, केवल लिखा अक्षर न देखें!' }
      },
      rules: [
        { title: { en: 'Hindi Sound Check Trick', hi: 'हिंदी ध्वनि जाँच युक्ति' }, body: { en: 'Speak the English word in Devanagari sound: अ–अः ध्वनि = an (एन ऑवर), क–ह ध्वनि = a (अ यूनिवर्सिटी)!', hi: 'अंग्रेज़ी शब्द के उच्चारण की पहली हिंदी ध्वनि देखें: अ–अः हो तो "an", क–ह हो तो "a"।' } }
      ],
      flashcards: [
        { id: 'fc-03-3', front: { en: 'Do we say "a university" or "an university"? Why?', hi: '"a university" सही है या "an university"?' }, back: { en: '"a university" — starts with consonant /j/ ("yoo") sound!', hi: '"a university" — क्योंकि यह व्यंजन ध्वनि (/य/) से शुरू होता है!' } },
        { id: 'fc-03-4', front: { en: 'Do we say "a hour" or "an hour"?', hi: '"a hour" या "an hour"?' }, back: { en: '"an hour" — "h" is silent, starting with vowel sound /aʊ/.', hi: '"an hour" — क्योंकि "h" मूक है और उच्चारण स्वर से शुरू होता है।' } }
      ],
      activities: [
        { id: 'q-03-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the right article before "honest girl":', hi: '"honest girl" से पहले सही आर्टिकल चुनें:' }, options: ['a', 'an'], answer: 'an', explanation: { en: 'Silent "h" produces a vowel sound → an honest girl.', hi: '"honest" में h मूक है, स्वर ध्वनि से "an" आएगा।' } },
        { id: 'q-03-4', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fill a/an: "He bought ____ uniform today."', hi: 'a या an भरें: "He bought ____ uniform today."' }, answer: 'a', explanation: { en: '"uniform" begins with /j/ consonant sound → a uniform.', hi: '"uniform" की पहली ध्वनि व्यंजन (/य/) है, इसलिए "a" आएगा।' } },
        { id: 'q-03-5', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: The letter "y" can sometimes act as a vowel sound (as in "gym" or "happy").', hi: 'सही या गलत: "y" कभी-कभी स्वर ध्वनि का कार्य करता है (जैसे gym, happy)।' }, answer: 'true', displayAnswer: 'True', explanation: { en: '"y" represents /ɪ/ in gym and /i/ in happy.', hi: 'हाँ, "gym" और "happy" में y स्वर ध्वनि देता है।' } },
        { id: 'q-03-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match each noun to the correct sound-based article:', hi: 'ध्वनि के आधार पर सही आर्टिकल मिलाएँ:' }, pairs: [{ left: 'hour', right: 'an (vowel sound)' }, { left: 'umbrella', right: 'an (vowel sound)' }, { left: 'university', right: 'a (/y/ consonant)' }, { left: 'one-rupee coin', right: 'a (/w/ consonant)' }], displayAnswer: 'an hour | an umbrella | a university | a one-rupee coin', explanation: { en: 'Article choice always follows pronunciation.', hi: 'आर्टिकल का चुनाव हमेशा उच्चारण पर निर्भर करता है।' } }
      ],
      chapterTest: [
        { id: 't-03-3', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which abbreviation takes "an"?', hi: 'इनमें से किस संक्षिप्त रूप के साथ "an" लगेगा?' }, options: ['MLA', 'VIP', 'DVD'], answer: 'MLA', explanation: { en: 'M sounds like /em/ (vowel sound) → an MLA.', hi: 'MLA का उच्चारण "एम" (स्वर ध्वनि) से शुरू होता है, इसलिए an MLA।' } },
        { id: 't-03-4', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'How many consonant letters are in the English alphabet?', hi: 'अंग्रेज़ी वर्णमाला में कितने व्यंजन अक्षर हैं?' }, answer: '21', explanation: { en: '26 total − 5 vowel letters = 21 consonant letters.', hi: '26 कुल अक्षर − 5 स्वर = 21 व्यंजन अक्षर।' } },
        { id: 't-03-5', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct phrase:', hi: 'सही वाक्यांश चुनें:' }, options: ['a one-way road', 'an one-way road'], answer: 'a one-way road', explanation: { en: '"one" starts with consonant /w/ sound, so use "a".', hi: '"one" की पहली ध्वनि /व/ व्यंजन है, इसलिए "a" सही है।' } }
      ]
    },
    'ch-04-sounds-pronunciation': {
      subtopic: {
        id: 'sub-04-syllables',
        title: { en: 'Silent Letters, Digraphs & Word Stress Patterns', hi: 'मूक अक्षर (Silent Letters), संयुक्त अक्षर और शब्द बलाघात' },
        coverageStatus: 'complete',
        whatItIs: { en: 'Many English spellings reflect older history, leaving silent letters: silent k (know, knife), silent b (comb, climb), silent l (walk, talk, half). Two-letter digraphs make single sounds: sh (/ʃ/), ch (/tʃ/), th (/θ/ or /ð/), ph (/f/).', hi: 'अंग्रेज़ी वर्तनी में कई अक्षर लिखे जाते हैं पर बोले नहीं जाते: जैसे know/knife में k, comb/climb में b, और walk/talk में l मूक रहता है। दो अक्षर मिलकर एक नई ध्वनि (sh, ch, th, ph) बनाते हैं।' },
        formula: 'kn → /n/ (know)  |  -mb → /m/ (comb)  |  ph → /f/ (phone)  |  gh silent (night, high)',
        examples: [
          { level: 'Easy', en: '[[mark:kn]]ow = /noʊ/ (silent k)  |  li[[mark:st]]en = /ˈlɪs.ən/ (silent t)', hi: 'know में k और listen में t मूक रहता है।' }
        ],
        quickRecall: { en: 'Check syllables by counting vowel-sound beats ("ba-na-na" = 3 syllables)!', hi: 'शब्द में स्वर-ध्वनि की धड़कन गिनकर शब्दांश (syllables) गिनें!' }
      },
      rules: [
        { title: { en: 'Hindi-Friendly Sound Contrast: /v/ vs /w/ & /s/ vs /ʃ/', hi: 'उच्चारण स्पष्टता: /v/ बनाम /w/ और s बनाम sh' }, body: { en: 'Keep /v/ (upper teeth touch lower lip: very, van) distinct from /w/ (rounded lips: water, wait), and /s/ (sip) distinct from /ʃ/ (ship).', hi: 'v (दाँत निचले होंठ पर: very) और w (गोल होंठ: water) तथा स (sip) और श (ship) का अंतर साफ़ बोलें।' } }
      ],
      flashcards: [
        { id: 'fc-04-3', front: { en: 'Which letter is silent in "knee" and "knife"?', hi: '"knee" और "knife" में कौन-सा अक्षर मूक है?' }, back: { en: 'Initial "k" is silent before "n".', hi: 'प्रारंभिक "k" मूक रहता है।' } },
        { id: 'fc-04-4', front: { en: 'What sound does "ph" represent in "photo" and "phone"?', hi: '"photo" और "phone" में "ph" की क्या ध्वनि है?' }, back: { en: '/f/ (फ़ ध्वनि)।', hi: '/f/ (फ़ की ध्वनि)।' } },
        { id: 'fc-04-5', front: { en: 'What is a syllable?', hi: 'शब्दांश (Syllable) क्या है?' }, back: { en: 'A single sound beat built around one vowel sound (e.g. wa-ter = 2 syllables).', hi: 'एक स्वर ध्वनि पर आधारित शब्द की एक उच्चारण इकाई।' } }
      ],
      activities: [
        { id: 'q-04-3', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Which letter is silent in "listen" and "castle"?', hi: '"listen" और "castle" में कौन-सा अक्षर नहीं बोला जाता?' }, answer: 't', explanation: { en: 'The "t" in -sten / -stle is silent.', hi: 'दोनों शब्दों में "t" मूक (silent) है।' } },
        { id: 'q-04-4', type: 'mcq', difficulty: 'easy', prompt: { en: 'How many syllables are in the word "computer"?', hi: '"computer" शब्द में कितने शब्दांश (syllables) हैं?' }, options: ['2', '3', '4'], answer: '3', explanation: { en: 'com-pu-ter = 3 syllables.', hi: 'com-pu-ter = 3 शब्दांश।' } },
        { id: 'q-04-5', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: In "comb" and "thumb", the final "b" is silent.', hi: 'सही या गलत: "comb" और "thumb" में अंतिम "b" मूक होता है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Final -mb has a silent "b".', hi: 'अंत में -mb आने पर b का उच्चारण नहीं होता।' } },
        { id: 'q-04-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match each word to its silent letter:', hi: 'प्रत्येक शब्द को उसके मूक अक्षर से मिलाएँ:' }, pairs: [{ left: 'write', right: 'silent w' }, { left: 'honest', right: 'silent h' }, { left: 'island', right: 'silent s' }, { left: 'walk', right: 'silent l' }], displayAnswer: 'write→w | honest→h | island→s | walk→l', explanation: { en: 'English retains silent historical letters in spelling.', hi: 'अंग्रेज़ी वर्तनी में कई ऐतिहासिक अक्षर लिखे रहते हैं पर बोले नहीं जाते।' } },
        { id: 'q-04-7', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which digraph starts the word "chair"?', hi: '"chair" शब्द किस संयुक्त अक्षर (digraph) से शुरू होता है?' }, options: ['sh', 'ch', 'th'], answer: 'ch', explanation: { en: 'c + h makes /tʃ/ sound.', hi: 'ch मिलकर "च" ध्वनि बनाता है।' } }
      ],
      chapterTest: [
        { id: 't-04-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which pair differs in initial consonant sound?', hi: 'इनमें से कौन-सी जोड़ी पहली ध्वनि में भिन्न है?' }, options: ['sip / ship', 'sea / see', 'knight / night'], answer: 'sip / ship', explanation: { en: '/s/ in sip vs /ʃ/ in ship; sea/see and knight/night are homophones.', hi: 'sip (/स/) और ship (/श/) अलग ध्वनियाँ हैं।' } },
        { id: 't-04-4', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Type the silent letter in "Wednesday":', hi: '"Wednesday" में पहला मूक अक्षर लिखें:' }, answer: 'd', explanation: { en: 'Usually pronounced /ˈwenz.deɪ/ with silent first "d".', hi: 'उच्चारण "वेन्ज़डे" होता है—पहला "d" मूक रहता है।' } },
        { id: 't-04-5', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Upper teeth touch the lower lip when pronouncing /v/ (very, van).', hi: 'सही या गलत: /v/ बोलते समय ऊपरी दाँत निचले होंठ को छूते हैं।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Yes—that keeps /v/ cleanly distinct from rounded /w/.', hi: 'हाँ—इसी से v और w का अंतर स्पष्ट होता है।' } }
      ]
    },
    'ch-05-words-word-classes': {
      subtopic: {
        id: 'sub-05-multiclass',
        title: { en: 'How Context Changes Word Class (Book, Water, Fast)', hi: 'संदर्भ के अनुसार एक ही शब्द के अलग वर्ग' },
        coverageStatus: 'complete',
        whatItIs: { en: 'Never memorise a word class blindly! Look at its job in the sentence: "Read a book" (Noun), "Book a ticket" (Verb); "Drink water" (Noun), "Water the plants" (Verb); "A fast train" (Adjective), "He runs fast" (Adverb).', hi: 'किसी शब्द का वर्ग हमेशा उसके वाक्य में कार्य से तय होता है: "Read a book" में book संज्ञा है, पर "Book a ticket" में क्रिया (बुक करना) है!' },
        formula: 'Names person/thing → Noun  |  Shows action → Verb  |  Describes noun → Adjective',
        examples: [
          { level: 'Medium', en: 'Please [[verb:water]] the plants (Verb) using clean [[obj:water]] (Noun).', hi: 'कृपया साफ़ पानी (संज्ञा) से पौधों को पानी दें (क्रिया)।' }
        ],
        quickRecall: { en: 'Same spelling can play Noun, Verb, or Adjective—check what job it does in the sentence!', hi: 'एक ही वर्तनी वाक्य में भूमिका के अनुसार संज्ञा, क्रिया या विशेषण बन सकती है!' }
      },
      rules: [
        { title: { en: 'Learn Word Families Together', hi: 'शब्द-परिवार एक साथ सीखें' }, body: { en: 'Study related forms together: create (Verb), creation (Noun), creative (Adj), creatively (Adv). This multiplies your vocabulary four times faster!', hi: 'शब्द-परिवार एक साथ सीखें (जैसे create, creation, creative, creatively)—इससे शब्दावली चार गुना तेज़ी से बढ़ती है!' } }
      ],
      flashcards: [
        { id: 'fc-05-3', front: { en: 'In "She plays the piano", what word class is "plays"?', hi: '"She plays the piano" में "plays" कौन-सा शब्द-वर्ग है?' }, back: { en: 'Verb (expresses action).', hi: 'Verb (क्रिया)।' } },
        { id: 'fc-05-4', front: { en: 'In "They live in a red house", what word class is "red"?', hi: '"red house" में "red" क्या है?' }, back: { en: 'Adjective (describes the noun "house").', hi: 'Adjective (विशेषण)।' } },
        { id: 'fc-05-5', front: { en: 'Give a word that can be both Noun and Verb:', hi: 'एक ऐसा शब्द बताएँ जो संज्ञा और क्रिया दोनों हो सके:' }, back: { en: 'book / water / walk / help (e.g., read a book vs book a seat).', hi: 'book / water (जैसे read a book और book a seat)।' } }
      ],
      activities: [
        { id: 'q-05-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'What word class is "water" in "Please water the garden daily"?', hi: '"Please water the garden daily" में "water" क्या है?' }, options: ['Noun', 'Verb', 'Adjective'], answer: 'Verb', explanation: { en: 'Here "water" means the action "give water to".', hi: 'यहाँ इसका अर्थ पानी देना (क्रिया) है।' } },
        { id: 'q-05-4', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: In English, a word like "fast" can only ever be an adjective.', hi: 'सही या गलत: अंग्रेज़ी में "fast" शब्द केवल विशेषण ही हो सकता है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: '"fast" can be an adjective ("a fast car") or an adverb ("drives fast").', hi: '"fast" विशेषण और क्रियाविशेषण दोनों रूपों में आता है।' } },
        { id: 'q-05-5', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Form the Noun from "happy": "Money cannot buy ____."', hi: '"happy" से संज्ञा रूप लिखें:' }, answer: 'happiness', explanation: { en: 'happy + -ness = happiness (Noun).', hi: 'happy से बना संज्ञा रूप happiness है।' } },
        { id: 'q-05-6', type: 'match', difficulty: 'easy', prompt: { en: 'Match each highlighted word to its Part of Speech:', hi: 'प्रत्येक शब्द को उसके शब्द-भेद से मिलाएँ:' }, pairs: [{ left: 'teacher', right: 'Noun' }, { left: 'teaches', right: 'Verb' }, { left: 'kind', right: 'Adjective' }, { left: 'clearly', right: 'Adverb' }], displayAnswer: 'teacher→Noun | teaches→Verb | kind→Adj | clearly→Adv', explanation: { en: 'Naming, action, describing nouns, modifying verbs.', hi: 'नाम, कार्य, संज्ञा की विशेषता और क्रिया की विशेषता।' } },
        { id: 'q-05-7', type: 'mcq', difficulty: 'easy', prompt: { en: 'In "Please book two tickets", what word class is "book"?', hi: '"Please book two tickets" में "book" किस शब्द-वर्ग में है?' }, options: ['Noun', 'Verb'], answer: 'Verb', explanation: { en: '"book" denotes the action of reserving tickets.', hi: 'यहाँ "book" का अर्थ आरक्षण करना (क्रिया) है।' } }
      ],
      chapterTest: [
        { id: 't-05-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which word in "Happy children laughed loudly" is an Adverb?', hi: '"Happy children laughed loudly" में क्रियाविशेषण कौन-सा है?' }, options: ['Happy', 'children', 'loudly'], answer: 'loudly', explanation: { en: '"loudly" tells HOW they laughed.', hi: '"loudly" बताता है कि वे कैसे हँसे।' } },
        { id: 't-05-4', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Write the Verb in "Birds build nests":', hi: '"Birds build nests" में क्रिया शब्द लिखें:' }, answer: 'build', explanation: { en: '"build" states the action.', hi: '"build" क्रिया है।' } },
        { id: 't-05-5', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which is an Adjective in the family create / creation / creative?', hi: 'create / creation / creative परिवार में विशेषण कौन-सा है?' }, options: ['create', 'creation', 'creative'], answer: 'creative', explanation: { en: '-ive forms the adjective "creative".', hi: '"creative" विशेषण है।' } }
      ]
    },
    'ch-06-what-is-sentence': {
      subtopic: {
        id: 'sub-06-fragments',
        title: { en: 'Fixing Missing-Verb Fragments (Hindi Zero-Copula Trap)', hi: 'बिना क्रिया के अधूरे वाक्य सुधारना (is/am/are की भूमिका)' },
        coverageStatus: 'complete',
        whatItIs: { en: 'In Hindi or casual notes, learners sometimes skip "is/am/are": *He happy, *My brother tall. In English, EVERY sentence MUST contain a verb—even if it is a linking verb (am, is, are, was, were)!', hi: 'कई बार विद्यार्थी अंग्रेज़ी में is/am/are भूल जाते हैं (*He very tall)। लेकिन हिंदी के "वह बहुत लंबा है" में जो काम "है" करता है, अंग्रेज़ी में वही काम "is/am/are" (क्रिया) करती है—इसके बिना वाक्य अधूरा रहता है।' },
        formula: 'Subject + Linking Verb (am/is/are/was/were) + Description',
        examples: [
          { level: 'Easy', en: 'Wrong: *Tea hot.  →  Right: [[subj:The tea]] [[verb:is]] hot.', hi: 'चाय गरम है। ("is" क्रिया अनिवार्य है!)' }
        ],
        quickRecall: { en: 'No Verb = No Sentence! Never leave a sentence without an action or linking verb.', hi: 'बिना क्रिया के कोई वाक्य नहीं बनता!' }
      },
      rules: [
        { title: { en: 'Never End with Nothing — Use ".", "?", or "!"', hi: 'वाक्य के अंत में विराम चिह्न अवश्य लगाएँ' }, body: { en: 'Statements end with a period (.), questions with (?), and strong exclamations with (!).', hi: 'साधारण वाक्य पूर्ण विराम (.), प्रश्न (?) और विस्मय (!) पर समाप्त होते हैं।' } }
      ],
      flashcards: [
        { id: 'fc-06-3', front: { en: 'Why is "My sister very smart." not a grammatical English sentence?', hi: '"My sister very smart." सही वाक्य क्यों नहीं है?' }, back: { en: 'It lacks a finite verb—add "is": "My sister is very smart."', hi: 'इसमें क्रिया ("is") गायब है।' } },
        { id: 'fc-06-4', front: { en: 'Why is "Because I was late." incomplete by itself?', hi: '"Because I was late." अकेले अधूरा क्यों है?' }, back: { en: 'It needs a main clause: "I missed the bus because I was late."', hi: 'क्योंकि यह कारण बताता है पर मुख्य परिणाम (मैं बस चूक गया) अधूरा है।' } },
        { id: 'fc-06-5', front: { en: 'Which three punctuation marks can end an English sentence?', hi: 'वाक्य के अंत में कौन-से तीन विराम चिह्न आते हैं?' }, back: { en: 'Period (.), Question mark (?), or Exclamation mark (!).', hi: 'पूर्ण विराम (.), प्रश्नवाचक (?) और विस्मयादिबोधक (!) चिह्न।' } }
      ],
      activities: [
        { id: 'q-06-2', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: "Open the door!" is a valid sentence even though "you" is hidden.', hi: 'सही या गलत: "Open the door!" एक पूर्ण वाक्य है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Imperatives have an understood subject "(You)".', hi: 'आज्ञार्थक वाक्यों में कर्ता "you" छिपा रहता है।' } },
        { id: 'q-06-3', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Supply the missing linking verb: "The sky ____ blue today."', hi: 'अधूरे वाक्य को पूरा करें: "The sky ____ blue today."' }, answer: 'is', explanation: { en: 'Singular subject "The sky" needs linking verb "is".', hi: 'एकवचन कर्ता के साथ "is" आएगा।' } },
        { id: 'q-06-4', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix fragment & punctuation: "my brother works in pune"', hi: 'बड़े अक्षर व विराम चिह्न सुधारें: "my brother works in pune"' }, answer: 'My brother works in Pune.', acceptedVariants: ['My brother works in Pune'], explanation: { en: 'Capitalise "My" and "Pune", and end with a period.', hi: 'My और Pune बड़ा लिखें तथा अंत में पूर्ण विराम लगाएँ।' } },
        { id: 'q-06-5', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which of these is a fragment (incomplete sentence)?', hi: 'इनमें से कौन-सा अधूरा वाक्य (fragment) है?' }, options: ['We laughed.', 'Waiting at the station.', 'Come here!'], answer: 'Waiting at the station.', explanation: { en: '"Waiting at the station." lacks a subject + finite verb.', hi: 'इसमें कर्ता और सीमित क्रिया नहीं है।' } },
        { id: 'q-06-6', type: 'translation', difficulty: 'easy', prompt: { en: 'Translate into a complete sentence: "मैं खुश हूँ।"', hi: 'पूर्ण अंग्रेज़ी वाक्य लिखें: "मैं खुश हूँ।"' }, answer: 'I am happy.', acceptedVariants: ['I am happy'], explanation: { en: 'Include Subject "I" + linking verb "am" + "happy".', hi: 'I + am + happy।' } }
      ],
      chapterTest: [
        { id: 't-06-2', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which ending mark fits: "Where do you live____"', hi: '"Where do you live____" के अंत में कौन-सा चिह्न आएगा?' }, options: ['.', '?', '!'], answer: '?', explanation: { en: 'It asks a question, so use "?".', hi: 'यह प्रश्न है, इसलिए प्रश्नवाचक चिह्न (?) लगेगा।' } },
        { id: 't-06-3', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Every English sentence must contain at least one verb.', hi: 'सही या गलत: हर अंग्रेज़ी वाक्य में कम से कम एक क्रिया होनी चाहिए।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Every complete clause requires a finite verb.', hi: 'हाँ, क्रिया के बिना वाक्य पूर्ण नहीं होता।' } },
        { id: 't-06-4', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix missing verb: "They happy today."', hi: 'क्रिया जोड़कर सही करें: "They happy today."' }, answer: 'They are happy today.', acceptedVariants: ['They are happy today'], explanation: { en: 'Add plural linking verb "are".', hi: 'बहुवचन "They" के साथ "are" जोड़ें।' } }
      ]
    },
    'ch-07-basic-sentence-building': {
      subtopic: {
        id: 'sub-07-place-time',
        title: { en: 'Adding Place and Time (S + V + O + Place + Time)', hi: 'वाक्य में स्थान और समय जोड़ना (SVOPT क्रम)' },
        coverageStatus: 'complete',
        whatItIs: { en: 'After Subject + Verb + Object, English usually places WHERE (Place) before WHEN (Time): "I read books [at home] [every evening]." Notice Place comes BEFORE Time!', hi: 'Subject + Verb + Object के बाद अंग्रेज़ी में पहले स्थान (Place) और अंत में समय (Time) आता है: "I read books at home every evening."।' },
        formula: 'Subject + Verb + Object + Place + Time   (e.g., We play cricket in the park on Sundays.)',
        examples: [
          { level: 'Medium', en: '[[subj:She]] [[verb:buys]] [[obj:vegetables]] [[mod:at the market]] [[mod:every morning]].', hi: 'वह हर सुबह बाज़ार में सब्ज़ियाँ खरीदती है।' }
        ],
        quickRecall: { en: 'Keep Verb + Object together first, then add Place → Time at the end!', hi: 'पहले क्रिया + कर्म साथ रखें, फिर स्थान → समय जोड़ें!' }
      },
      rules: [
        { title: { en: 'Do Not Split Verb and Direct Object', hi: 'क्रिया और कर्म के बीच समय/स्थान न रखें' }, body: { en: 'Avoid *I drink daily milk. Keep "drink milk" together and place "daily" at the end (or after subject: I daily drink milk / I drink milk every day).', hi: '*I drink daily milk के बजाय "drink milk" साथ रखें और "every day" अंत में लिखें।' } }
      ],
      flashcards: [
        { id: 'fc-07-2', front: { en: 'Compare Hindi word order with English word order:', hi: 'हिंदी और अंग्रेज़ी शब्द क्रम की तुलना करें:' }, back: { en: 'Hindi = SOV (Subject + Object + Verb); English = SVO (Subject + Verb + Object).', hi: 'हिंदी में कर्ता + कर्म + क्रिया (SOV); अंग्रेज़ी में कर्ता + क्रिया + कर्म (SVO)।' } },
        { id: 'fc-07-3', front: { en: 'When adding both Place and Time at the end of a sentence, which goes first?', hi: 'अंत में स्थान (Place) और समय (Time) में पहले क्या आता है?' }, back: { en: 'Place comes BEFORE Time ("at school every day", not *every day at school).', hi: 'पहले स्थान (Place) और उसके बाद समय (Time) आता है।' } },
        { id: 'fc-07-4', front: { en: 'What does SV stand for?', hi: 'SV का क्या अर्थ है?' }, back: { en: 'Subject + Verb without an object (e.g., Birds fly.).', hi: 'बिना कर्म के कर्ता + क्रिया वाक्य (जैसे Birds fly.)।' } }
      ],
      activities: [
        { id: 'q-07-3', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which sentence keeps Verb + Object together and puts Place before Time?', hi: 'सही SVO + Place + Time क्रम वाला वाक्य चुनें:' }, options: ['Rohan plays cricket in the park every evening.', 'Rohan plays every evening in the park cricket.'], answer: 'Rohan plays cricket in the park every evening.', explanation: { en: 'Subject + Verb + Object + Place + Time.', hi: 'कर्ता + क्रिया + कर्म + स्थान + समय का सही क्रम।' } },
        { id: 'q-07-4', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Complete the SVO sentence: "Cats ____ milk." (drink / drinks)', hi: 'सही क्रिया भरें: "Cats ____ milk."' }, answer: 'drink', explanation: { en: 'Plural subject "Cats" takes base verb "drink".', hi: 'बहुवचन "Cats" के साथ "drink" लगेगा।' } },
        { id: 'q-07-5', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: In "Birds fly.", there is a Subject and a Verb, so it is a complete SV sentence.', hi: 'सही या गलत: "Birds fly." एक पूर्ण SV वाक्य है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: '"fly" needs no object (intransitive SV pattern).', hi: '"fly" अकर्मक क्रिया है, इसलिए SV वाक्य पूर्ण है।' } },
        { id: 'q-07-6', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix word order: "My brother mangoes loves."', hi: 'शब्द क्रम सही करें: "My brother mangoes loves."' }, answer: 'My brother loves mangoes.', acceptedVariants: ['My brother loves mangoes'], explanation: { en: 'Put Verb "loves" before Object "mangoes".', hi: 'क्रिया "loves" को कर्म "mangoes" से पहले रखें।' } }
      ],
      chapterTest: [
        { id: 't-07-2', type: 'order', difficulty: 'easy', prompt: { en: 'Build an English sentence: "अमन स्कूल में अंग्रेज़ी सीखता है।"', hi: 'सही क्रम में लगाएँ:' }, tokens: ['at school', 'English', 'learns', 'Aman'], answer: 'Aman learns English at school', explanation: { en: 'Aman (S) + learns (V) + English (O) + at school (Place).', hi: 'Aman + learns + English + at school।' } },
        { id: 't-07-3', type: 'translation', difficulty: 'easy', prompt: { en: 'Translate into English SVO: "हम रोज़ पानी पीते हैं।"', hi: 'अंग्रेज़ी में अनुवाद करें: "हम रोज़ पानी पीते हैं।"' }, answer: 'We drink water every day.', acceptedVariants: ['We drink water every day', 'We drink water daily', 'We drink water daily.'], explanation: { en: 'We (S) + drink (V) + water (O) + every day (Time).', hi: 'We + drink + water + every day।' } },
        { id: 't-07-4', type: 'mcq', difficulty: 'easy', prompt: { en: 'Identify the pattern of "The baby slept."', hi: '"The baby slept." किस पैटर्न में है?' }, options: ['SV (Subject + Verb)', 'SVO (Subject + Verb + Object)'], answer: 'SV (Subject + Verb)', explanation: { en: 'No object follows "slept".', hi: 'इसमें कर्म नहीं है, केवल कर्ता और क्रिया (SV) हैं।' } }
      ]
    }
  };

  Object.keys(stage0Extras).forEach((cid) => {
    const ch = stage0[cid];
    const ex = stage0Extras[cid];
    if (!ch || !ex) return;
    if (ch.topics && ch.topics[0] && Array.isArray(ch.topics[0].subtopics) && ex.subtopic) {
      ch.topics[0].subtopics.push(ex.subtopic);
    }
    if (ex.rules) ch.rules = (ch.rules || []).concat(ex.rules);
    if (ex.flashcards) ch.flashcards = (ch.flashcards || []).concat(ex.flashcards);
    if (ex.activities) ch.activities = (ch.activities || []).concat(ex.activities);
    if (ex.chapterTest) ch.chapterTest = (ch.chapterTest || []).concat(ex.chapterTest);
  });

  global.GrammarData.registerStage(0, stage0);
})(window);
