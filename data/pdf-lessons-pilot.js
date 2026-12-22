/* ==========================================================================
   GrammarSimulator Studio v3.1.0 — Single-Source PDF-Style Pilot Pack (10 Ch)
   1 Beginner Foundation Chapter: Ch 7 (Basic Sentence Building: SV & SVO)
   9 Core Verb & Tense Chapters: Ch 14, 15, 16, 24, 25, 26, 27, 28, 29
   Inspired by Tense समझाना.pdf — Easy Devanagari Hindi + English,
   flexible section-based schema, ZERO duplicate data.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};
  const byId = {};

  function add(ch) {
    byId[ch.id] = ch;
  }

  /* ------------------------------------------------------------------------
     Ch 7 — Basic Sentence Building (SV & SVO) [BEGINNER FOUNDATION PILOT]
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-07-basic-sentence-building',
    chapterId: 7,
    level: 'Beginner (Zero Level)',
    titleEn: 'Basic Sentence Building (S + V + O)',
    titleHi: 'बिल्कुल शून्य से सही अंग्रेज़ी वाक्य बनाना सीखें',
    prerequisites: ['Ch 5', 'Ch 6'],
    learningObjectives: [
      'Subject (कर्ता), Verb (क्रिया) और Object (कर्म) की सीधी पहचान करना।',
      'हिंदी (S+O+V) से अंग्रेज़ी (S+V+O) क्रम तुरंत बदलना।',
      'खुद से सरल SV और SVO वाक्य बनाना।'
    ],
    sections: [
      {
        type: 'welcome', num: '1', titleEn: 'How English Order Works', titleHi: 'अंग्रेज़ी वाक्य का असली क्रम',
        content: {
          en: 'Hindi puts the verb at the end (S + O + V), while English puts the verb right after the subject (S + V + O).',
          hi: 'आज हम बिल्कुल Zero Level से वाक्य बनाना सीखेंगे! हिंदी में क्रिया (Verb) अंत में आती है, जबकि अंग्रेज़ी में Subject के तुरंत बाद आती है।',
          examples: [
            { en: 'I eat food.', hi: 'मैं खाना खाता हूँ। (I=मैं · eat=खाता हूँ · food=खाना)' },
            { en: 'Riya reads a book.', hi: 'रिया किताब पढ़ती है।' },
            { en: 'Birds fly.', hi: 'पक्षी उड़ते हैं। (यहाँ Object की ज़रूरत नहीं — सिर्फ़ S + V)' }
          ],
          takeawayHi: 'सीधा नियम: पहले "कौन" (Subject) → फिर "क्या करता है" (Verb) → आखिर में "किस पर/क्या" (Object)!'
        }
      },
      {
        type: 'cards', num: '2', titleEn: '3 Building Blocks', titleHi: 'वाक्य के 3 मुख्य हिस्से',
        content: {
          items: [
            { num: '01', tone: 'emerald', titleEn: 'Subject (S)', titleHi: 'कर्ता — काम करने वाला', descHi: 'I, We, You, They, He, She, It, Rahul या कोई नाम।', exampleEn: 'Aarav plays.' },
            { num: '02', tone: 'sky', titleEn: 'Verb (V)', titleHi: 'क्रिया — काम या अवस्था', descHi: 'eat, go, play, read, write, is, am, are।', exampleEn: 'Aarav plays.' },
            { num: '03', tone: 'rose', titleEn: 'Object (O)', titleHi: 'कर्म — जिस पर काम हो', descHi: 'food, cricket, a book, English, music।', exampleEn: 'Aarav plays cricket.' }
          ]
        }
      },
      {
        type: 'table', num: '3', titleEn: 'Hindi (S+O+V) → English (S+V+O)', titleHi: 'सीधा अनुवाद तालिका',
        content: {
          headers: ['हिंदी वाक्य (S+O+V)', 'Subject (S)', 'Verb (V)', 'Object (O)', 'English (S+V+O)'],
          rows: [
            ['मैं पानी पीता हूँ।', 'I', 'drink', 'water', 'I drink water.'],
            ['वह आम खाती है।', 'She', 'eats', 'a mango', 'She eats a mango.'],
            ['हम क्रिकेट खेलते हैं।', 'We', 'play', 'cricket', 'We play cricket.'],
            ['वे अंग्रेज़ी सीखते हैं।', 'They', 'learn', 'English', 'They learn English.'],
            ['बच्चा सोता है।', 'The baby', 'sleeps', '— (none)', 'The baby sleeps.']
          ]
        }
      },
      {
        type: 'stepAnalysis', num: '4', titleEn: 'Step-by-Step Sentence Check', titleHi: 'खुद पहचानना सीखो',
        content: {
          sentence: 'Rahul writes a neat letter.',
          steps: [
            { label: 'Subject पहचानो (कौन?)', answer: 'Rahul', noteHi: 'जो काम कर रहा है।' },
            { label: 'Verb पहचानो (क्या करता है?)', answer: 'writes', noteHi: 'मुख्य काम लिखना है।' },
            { label: 'Object पहचानो (क्या लिखता है?)', answer: 'a neat letter', noteHi: 'जिस पर लिखने का काम हो रहा है।' },
            { label: 'Pattern पक्का करो', answer: 'S + V + O', noteHi: 'एकदम शुद्ध अंग्रेज़ी क्रम!' }
          ]
        }
      },
      {
        type: 'goldenRule', num: '5', titleEn: 'Golden Rule: Do Not Copy Hindi Order', titleHi: 'हिंदी क्रम सीधे कॉपी न करें',
        content: {
          ruleHi: 'अंग्रेज़ी में कभी भी Object को Verb से पहले न रखें।',
          wrong: 'I food eat.',
          right: 'I eat food.',
          whyHi: 'क्योंकि अंग्रेज़ी का मूल सूत्र S + V + O है — Verb हमेशा Subject के ठीक बाद आती है।'
        }
      },
      {
        type: 'arrangeGame', num: '6', titleEn: 'Word-Arrange Practice', titleHi: 'शब्द जोड़कर वाक्य बनाओ',
        content: {
          promptHi: 'हम रोज़ अंग्रेज़ी पढ़ते हैं।',
          words: ['We', 'study', 'English', 'daily.'],
          answer: 'We study English daily.'
        }
      }
    ],
    quiz: {
      beginner: [
        { q: '"I eat food." में Subject कौन है?', options: ['I', 'eat', 'food'], answer: 0, whyHi: '"I" काम करने वाला (कर्ता/Subject) है।' },
        { q: 'सही अंग्रेज़ी क्रम चुनें: "वह क्रिकेट खेलता है।"', options: ['He cricket plays.', 'He plays cricket.', 'Plays he cricket.'], answer: 1, whyHi: 'सही क्रम S + V + O = He + plays + cricket।' },
        { q: '"Birds fly." कौन-सा पैटर्न है?', options: ['S + V', 'S + O', 'O + V'], answer: 0, whyHi: 'यहाँ Birds (S) और fly (V) हैं।' }
      ],
      intermediate: [
        { q: '"Meera drinks warm milk." में Object क्या है?', options: ['Meera', 'drinks', 'warm milk'], answer: 2, whyHi: '"क्या पीती है?" का उत्तर "warm milk" ही Object है।' },
        { q: 'किस वाक्य में Object की आवश्यकता नहीं है?', options: ['She buys a pen.', 'The baby sleeps.', 'He reads a story.'], answer: 1, whyHi: '"sleep" अकर्मक क्रिया (intransitive verb) है।' }
      ],
      advanced: [
        { q: '"We painted the gate blue." का सही क्रम क्या है?', options: ['S+V+O', 'S+V+O+C', 'S+V+C'], answer: 1, whyHi: '"blue" यहाँ Object (gate) का Complement (C) है।' }
      ]
    },
    summary: {
      en: 'English builds clear sentences using Subject + Verb (+ Object). Once you spot Who (S) and Action (V), arranging words becomes automatic.',
      hi: 'अंग्रेज़ी वाक्य का आसान सूत्र S + V + O है। सबसे पहले कर्ता, फिर क्रिया और फिर कर्म रखें — हिंदी के S + O + V से बिल्कुल उल्टा क्रम याद रखें।',
      nextHi: 'अगला मुख्य कदम: Ch 14 (Verbs & Forms V1–V4)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 14 — Verbs: Introduction (V1, V2, V3, V4)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-14-verbs-intro',
    chapterId: 14,
    level: 'Beginner',
    titleEn: 'Verbs & Verb Forms (V1 · V2 · V3 · V4)',
    titleHi: 'Tense से पहले Verb (क्रिया) और उसके 4 रूप समझो',
    prerequisites: ['Ch 7'],
    learningObjectives: [
      'Action और State Verb दोनों को पहचानना।',
      'V1, V2, V3 और V4 (-ing) का सही उपयोग जानना।',
      'Regular (-ed) बनाम Irregular क्रियाओं का अंतर समझना।'
    ],
    sections: [
      {
        type: 'welcome', num: '1', titleEn: 'What Is a Verb?', titleHi: 'क्रिया (Verb) क्या होती है?',
        content: {
          en: 'A verb tells us about an action, activity, or state in a sentence.',
          hi: 'सबसे आसान परिभाषा: Verb = काम या अवस्था बताने वाला शब्द! बिना Main Verb के कोई अंग्रेज़ी वाक्य पूरा नहीं होता।',
          examples: [
            { en: 'Eat / Go / Play / Study', hi: 'खाना / जाना / खेलना / पढ़ाई करना (शारीरिक काम)' },
            { en: 'Know / Like / Believe', hi: 'जानना / पसंद करना / विश्वास करना (मानसिक अवस्था)' }
          ]
        }
      },
      {
        type: 'cards', num: '2', titleEn: '4 Essential Verb Forms', titleHi: 'Verb के 4 मुख्य Forms',
        content: {
          items: [
            { num: 'V1', tone: 'emerald', titleEn: 'Base Form', titleHi: 'पहला (सामान्य) रूप', descHi: 'Simple Present, Future व Modal के साथ।', exampleEn: 'Go · Eat · Write' },
            { num: 'V2', tone: 'sky', titleEn: 'Past Form', titleHi: 'दूसरा (भूतकाल) रूप', descHi: 'केवल Simple Past Positive में।', exampleEn: 'Went · Ate · Wrote' },
            { num: 'V3', tone: 'amber', titleEn: 'Past Participle', titleHi: 'तीसरा (पूर्ण) रूप', descHi: 'Perfect Tense और Passive Voice में।', exampleEn: 'Gone · Eaten · Written' },
            { num: 'V4', tone: 'rose', titleEn: '-ing Form', titleHi: 'चौथा (जारी) रूप', descHi: 'Continuous Tenses में जारी काम हेतु।', exampleEn: 'Going · Eating · Writing' }
          ]
        }
      },
      {
        type: 'table', num: '3', titleEn: 'Core Verbs Reference Table', titleHi: 'ज़रूरी क्रियाएँ (V1–V4)',
        content: {
          headers: ['V1 (सामान्य)', 'V2 (Past)', 'V3 (Perfect)', 'V4 (-ing)', 'हिंदी अर्थ'],
          rows: [
            ['Go', 'Went', 'Gone', 'Going', 'जाना (Irregular)'],
            ['Eat', 'Ate', 'Eaten', 'Eating', 'खाना (Irregular)'],
            ['Write', 'Wrote', 'Written', 'Writing', 'लिखना (Irregular)'],
            ['Play', 'Played', 'Played', 'Playing', 'खेलना (Regular)'],
            ['Come', 'Came', 'Come', 'Coming', 'आना (Irregular)'],
            ['Do', 'Did', 'Done', 'Doing', 'करना (Irregular)'],
            ['See', 'Saw', 'Seen', 'Seeing', 'देखना (Irregular)'],
            ['Read', 'Read (रेड)', 'Read (रेड)', 'Reading', 'पढ़ना (AAA Same)']
          ]
        }
      },
      {
        type: 'memoryTrick', num: '4', titleEn: 'Quick Trick', titleHi: 'याद रखने की देसी ट्रिक',
        content: {
          lines: [
            '• V1 = आज का सामान्य रूप (I go)',
            '• V2 = कल का बीता काम (I went)',
            '• V3 = हो चुका काम / Passive (I have gone)',
            '• V4 = अभी चल रहा काम (I am going)'
          ]
        }
      },
      {
        type: 'goldenRule', num: '5', titleEn: 'Never Mix V2 After "to" or Modals', titleHi: 'to / did / will / can के बाद केवल V1',
        content: {
          ruleHi: 'to, did, does, will और can के बाद हमेशा V1 (मूल रूप) ही आती है।',
          wrong: 'She wants to went home.',
          right: 'She wants to go home.',
          whyHi: 'एक वाक्य में काल का भार सिर्फ़ पहली क्रिया या सहायक क्रिया उठाती है।'
        }
      },
      {
        type: 'fillBlank', num: '6', titleEn: 'Quick Verb Form Drill', titleHi: 'सही रूप भरो',
        content: {
          items: [
            { en: 'She has ___ (write) a clean essay.', hi: 'Perfect Tense में V3 भरें।', answer: 'written' },
            { en: 'Yesterday they ___ (go) to school.', hi: 'Simple Past में V2 भरें।', answer: 'went' },
            { en: 'He is ___ (read) right now.', hi: 'Continuous में V4 (-ing) भरें।', answer: 'reading' }
          ]
        }
      }
    ],
    quiz: {
      beginner: [
        { q: '"Eat" की V2 (Past Form) क्या है?', options: ['Eaten', 'Ate', 'Eating'], answer: 1, whyHi: 'Eat → Ate (V2) → Eaten (V3)।' },
        { q: 'Perfect Tense में Verb का कौन-सा रूप लगता है?', options: ['V1', 'V2', 'V3'], answer: 2, whyHi: 'has/have/had के साथ हमेशा V3 आती है।' }
      ],
      intermediate: [
        { q: 'किस वाक्य में "Know" Main Verb है?', options: ['I know English.', 'She is playing.', 'We can run.'], answer: 0, whyHi: '"know" मानसिक अवस्था (state verb) बताती है।' },
        { q: 'इनमें से Regular Verb (-ed) कौन-सी है?', options: ['Come', 'Play', 'See'], answer: 1, whyHi: 'Play → Played → Played नियमित (-ed) रूप है।' }
      ],
      advanced: [
        { q: 'निम्न में से किस क्रिया के V1, V2, V3 तीनों समान लिखे जाते हैं?', options: ['Read', 'Write', 'Speak'], answer: 0, whyHi: 'Read (रीड) → Read (रेड) → Read (रेड)।' }
      ]
    },
    summary: {
      en: 'Every verb carries an action or state and changes across V1 (base), V2 (past), V3 (perfect/passive), and V4 (-ing continuous).',
      hi: 'Verb काम या अवस्था बताती है। V1 सामान्य, V2 भूतकाल, V3 पूर्ण/Passive, और V4 (-ing) जारी काम दिखाता है।',
      nextHi: 'अगला पाठ: Ch 15 (Helping Verbs & Main Verb vs Helping Verb)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 15 — Helping Verbs & Auxiliary Verbs (Master Chart + Dual-Use!)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-15-auxiliaries',
    chapterId: 15,
    level: 'Beginner',
    titleEn: 'Helping Verbs vs Main Verbs',
    titleHi: 'किस Subject के साथ कौन-सी Helping Verb लगती है?',
    prerequisites: ['Ch 14'],
    learningObjectives: [
      'Is/Am/Are, Was/Were, Has/Have/Had, Do/Does/Did और Will को सही Subject के साथ जोड़ना।',
      'एक ही शब्द (IS, HAVE, DO) को Main Verb बनाम Helping Verb के रूप में पहचानना।'
    ],
    sections: [
      {
        type: 'welcome', num: '1', titleEn: 'What Is a Helping Verb?', titleHi: 'Helping Verb (सहायक क्रिया) का काम',
        content: {
          en: 'A Helping Verb supports the Main Verb to build tenses, negative sentences, and questions.',
          hi: 'Helping Verb मुख्य क्रिया (Main Verb) की मदद करती है ताकि वाक्य का समय (Tense), Negative या Question सही बने।',
          examples: [
            { en: 'I am eating food.', hi: 'Am = Helping Verb · eating = Main Verb' },
            { en: 'He is playing cricket.', hi: 'Is = Helping Verb · playing = Main Verb' },
            { en: 'They have finished.', hi: 'Have = Helping Verb · finished = Main Verb' }
          ]
        }
      },
      {
        type: 'cards', num: '2', titleEn: 'IS · AM · ARE (Present)', titleHi: 'सबसे पहले यह 3 याद करो',
        content: {
          items: [
            { num: 'AM', tone: 'emerald', titleEn: 'Only with I', titleHi: 'केवल "I" (मैं) के साथ', descHi: 'I am happy. / I am studying.', exampleEn: 'I am a student.' },
            { num: 'IS', tone: 'sky', titleEn: 'Singular Subjects', titleHi: 'He / She / It / एक नाम', descHi: 'He is happy. / Rahul is reading.', exampleEn: 'She is smart.' },
            { num: 'ARE', tone: 'rose', titleEn: 'Plural & You', titleHi: 'We / You / They', descHi: 'We are learning. / You are kind.', exampleEn: 'They are playing.' }
          ]
        }
      },
      {
        type: 'table', num: '3', titleEn: 'All Helping Verbs Master Chart', titleHi: 'सभी सहायक क्रियाओं का Master Chart',
        content: {
          headers: ['Helping Verb', 'किस Subject के साथ?', 'मुख्य उपयोग / Example'],
          rows: [
            ['Am', 'I', 'Present: I am reading.'],
            ['Is', 'He, She, It, Name', 'Present: He is playing.'],
            ['Are', 'We, You, They', 'Present: They are studying.'],
            ['Was', 'I, He, She, It, Name', 'Past: I was sleeping.'],
            ['Were', 'We, You, They', 'Past: We were working.'],
            ['Has', 'He, She, It, Name', 'Perfect: She has eaten.'],
            ['Have', 'I, We, You, They', 'Perfect: I have played.'],
            ['Had', 'सभी Subjects', 'Past Perfect: He had gone.'],
            ['Do', 'I, We, You, They', 'Simple Present (?/−): Do you play?'],
            ['Does', 'He, She, It, Name', 'Simple Present (?/−): Does he read?'],
            ['Did', 'सभी Subjects', 'Simple Past (?/−): Did you go?'],
            ['Will', 'सभी Subjects', 'Future: I/They will study.']
          ]
        }
      },
      {
        type: 'table', num: '4', titleEn: 'Dual-Use Trap: Same Word, Two Jobs!', titleHi: 'एक ही शब्द कभी Main, कभी Helping Verb',
        content: {
          introHi: 'केवल शब्द देखकर नहीं, वाक्य में उसके काम को देखकर पहचानो:',
          headers: ['Word', 'As Main / Linking Verb (अकेला)', 'As Helping Verb (दूसरी Verb के साथ)'],
          rows: [
            ['IS', 'He is a student. (पहचान बताता है)', 'He is playing. (playing की मदद)'],
            ['HAVE', 'I have a laptop. (पास होना)', 'I have purchased a laptop. (purchased की मदद)'],
            ['DO', 'I do my homework. (काम करना)', 'Do you study English? (सवाल बनाने में मदद)']
          ]
        }
      },
      {
        type: 'stepAnalysis', num: '5', titleEn: 'Spot Helping vs Main Verb', titleHi: '4 चरण में वाक्य जाँचो',
        content: {
          sentence: 'I will have been studying English.',
          steps: [
            { label: 'Subject पहचानो', answer: 'I', noteHi: 'काम करने वाला कर्ता।' },
            { label: 'सभी Helping Verbs गिनो', answer: 'will + have + been (3!)', noteHi: 'एक वाक्य में 1 से ज़्यादा हो सकती हैं।' },
            { label: 'Main Verb पहचानो', answer: 'studying', noteHi: 'मुख्य काम पढ़ाई करना है।' },
            { label: 'Object पहचानो', answer: 'English', noteHi: 'क्या पढ़ रहा हूँ?' }
          ]
        }
      },
      {
        type: 'goldenRule', num: '6', titleEn: 'Golden Rule: Does / Did + V1', titleHi: 'Does और Did के साथ केवल V1',
        content: {
          ruleHi: 'Simple Present व Simple Past के Positive में Do/Does/Did छिपे रहते हैं, लेकिन Negative/Question में आते ही Main Verb हमेशा V1 रहती है।',
          wrong: 'He does not plays. / I did not went.',
          right: 'He does not play. / I did not go.',
          whyHi: 'क्योंकि समय/एकवचन का काम पहले ही Does/Did कर चुके हैं।'
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'I ___ a student.', options: ['is', 'am', 'are'], answer: 1, whyHi: '"I" के साथ केवल "am" लगता है।' },
        { q: 'She ___ eaten food.', options: ['have', 'has', 'are'], answer: 1, whyHi: 'She एकवचन है → "has" + V3।' },
        { q: 'We ___ not play cricket.', options: ['does', 'do', 'has'], answer: 1, whyHi: 'We बहुवचन है → "do" लगता है।' }
      ],
      intermediate: [
        { q: '"She has a red pen." में "has" क्या है?', options: ['Main Verb', 'Helping Verb'], answer: 0, whyHi: 'यहाँ कोई दूसरी क्रिया नहीं है; has "पास होना" बता रही है।' },
        { q: '"I have finished work." में "have" क्या है?', options: ['Main Verb', 'Helping Verb'], answer: 1, whyHi: 'यहाँ have, finished (V3) की मदद कर रही है।' }
      ],
      advanced: [
        { q: '"I will have been studying." में कुल कितनी Helping Verbs हैं?', options: ['1', '2', '3'], answer: 2, whyHi: 'will, have और been तीनों Helping Verbs हैं।' }
      ]
    },
    summary: {
      en: 'A Main Verb shows the core action or state. A Helping Verb (be, have, do, will, modals) supports it for tense, questions, and negatives.',
      hi: 'हर वाक्य में Main Verb ज़रूरी है, Helping Verb नहीं। I→am, He/She/It→is/has/does, We/You/They→are/have/do और Had/Did/Will सभी के साथ लगते हैं।',
      nextHi: 'अगला पाठ: Ch 16 (Modal Verbs: Can, Could, May, Must, Should)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 16 — Modal Verbs
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-16-modals',
    chapterId: 16,
    level: 'Beginner–Intermediate',
    titleEn: 'Modal Helping Verbs (Can · Should · Must · May)',
    titleHi: 'क्षमता, सलाह, अनुमति और अनिवार्यता बताने वाली क्रियाएँ',
    prerequisites: ['Ch 15'],
    learningObjectives: [
      'Can, Could, May, Might, Should, Must, Would का सही भाव पहचानना।',
      'याद रखना कि Modal के बाद हमेशा V1 आती है (कोई s/es/-ing/-ed नहीं)।'
    ],
    sections: [
      {
        type: 'cards', num: '1', titleEn: '4 Core Modal Feelings', titleHi: 'Modals के 4 मुख्य भाव',
        content: {
          items: [
            { num: '01', tone: 'emerald', titleEn: 'Ability (Can / Could)', titleHi: 'क्षमता / सकना', descHi: 'I can swim. / I could run fast.', exampleEn: 'She can speak English.' },
            { num: '02', tone: 'sky', titleEn: 'Permission (May / Can)', titleHi: 'अनुमति लेना-देना', descHi: 'May I come in? (ज़्यादा विनम्र)', exampleEn: 'May I sit here?' },
            { num: '03', tone: 'amber', titleEn: 'Advice (Should)', titleHi: 'सलाह / चाहिए', descHi: 'You should revise daily.', exampleEn: 'We should eat healthy.' },
            { num: '04', tone: 'rose', titleEn: 'Strong Duty (Must)', titleHi: 'ज़रूरी / अवश्य चाहिए', descHi: 'You must wear a helmet.', exampleEn: 'Students must be on time.' }
          ]
        }
      },
      {
        type: 'formula', num: '2', titleEn: 'Modal Formula', titleHi: 'एक ही सबसे आसान सूत्र',
        content: {
          main: 'Subject + Modal + V1 + Object',
          legendHi: 'सभी Subjects (I, He, She, They...) के साथ Modal बिल्कुल नहीं बदलता और इसके बाद हमेशा V1 आती है!'
        }
      },
      {
        type: 'goldenRule', num: '3', titleEn: 'Never Add "to" or "s/ed" After Modals', titleHi: 'Modal के बाद "to" या "s" कभी न लगाएँ',
        content: {
          ruleHi: 'can, could, may, might, must, should, will, would के तुरंत बाद बिना "to" के शुद्ध V1 रखें।',
          wrong: 'He can to speaks English.',
          right: 'He can speak English.',
          whyHi: 'Modals पहले से सहायक क्रिया हैं और इनके बाद bare infinitive (सिर्फ़ V1) ही लगती है।'
        }
      },
      {
        type: 'dialogue', num: '4', titleEn: 'Real-Life Polite Talk', titleHi: 'रोज़मर्रा की विनम्र बातचीत',
        content: {
          lines: [
            { speaker: 'Student', en: 'May I ask a question, sir?', hi: 'सर, क्या मैं एक प्रश्न पूछ सकता हूँ?' },
            { speaker: 'Teacher', en: 'Of course! You should always ask when in doubt.', hi: 'बिल्कुल! संदेह होने पर तुम्हें हमेशा पूछना चाहिए।' },
            { speaker: 'Student', en: 'Could you repeat that rule slowly?', hi: 'क्या आप वह नियम धीरे-धीरे दोहरा सकते हैं?' }
          ]
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'I ___ swim well. (क्षमता)', options: ['can', 'must', 'might'], answer: 0, whyHi: 'वर्तमान क्षमता बताने के लिए "can" लगता है।' },
        { q: 'You ___ wear a seatbelt. (अनिवार्य नियम)', options: ['may', 'must', 'could'], answer: 1, whyHi: 'सख़्त ज़रूरत/नियम के लिए "must" लगता है।' }
      ],
      intermediate: [
        { q: 'कौन-सा वाक्य शुद्ध है?', options: ['She can sings.', 'She can to sing.', 'She can sing.'], answer: 2, whyHi: 'Modal के बाद केवल शुद्ध V1 ("sing") आती है।' }
      ],
      advanced: [
        { q: 'सबसे विनम्र अनुरोध (request) कौन-सा है?', options: ['Give me water.', 'Could I have a glass of water?', 'I must drink water.'], answer: 1, whyHi: '"Could I...?" औपचारिक व विनम्र अनुरोध दिखाता है।' }
      ]
    },
    summary: {
      en: 'Modal verbs stay unchanged for every subject and are always followed by the base verb (V1) without "to".',
      hi: 'Modals सभी Subjects के साथ समान रहते हैं और इनके बाद हमेशा V1 (बिना "to", बिना "s/es") लगती है।',
      nextHi: 'अगला मुख्य कदम: Ch 24 (Subject–Verb Agreement)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 24 — Subject–Verb Agreement
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-24-sv-agreement',
    chapterId: 24,
    level: 'Intermediate',
    titleEn: 'Subject–Verb Agreement',
    titleHi: 'एकवचन-बहुवचन के अनुसार सही क्रिया कैसे चुनें?',
    prerequisites: ['Ch 8', 'Ch 15'],
    learningObjectives: [
      'Singular Subject + Singular Verb और Plural Subject + Plural Verb का सही मेल।',
      'Everyone, Each, Neither, One of the... जैसे Exam Traps हल करना।'
    ],
    sections: [
      {
        type: 'cards', num: '1', titleEn: 'The S-Rule Balance', titleHi: 'सीधा तराज़ू नियम',
        content: {
          items: [
            { num: '1', tone: 'emerald', titleEn: 'Singular Subject', titleHi: 'एकवचन कर्ता', descHi: 'He / She / It / Rahul → is, was, has, goes (Verb में -s/-es)', exampleEn: 'The boy plays.' },
            { num: '2+', tone: 'sky', titleEn: 'Plural Subject', titleHi: 'बहुवचन कर्ता', descHi: 'We / They / Boys → are, were, have, go (बिना -s)', exampleEn: 'The boys play.' }
          ]
        }
      },
      {
        type: 'errorDetect', num: '2', titleEn: 'Common Exam Traps', titleHi: 'परीक्षा के सबसे बड़े जाल',
        content: {
          items: [
            { wrong: 'Everyone are happy today.', correct: 'Everyone is happy today.', whyHi: 'Everyone, Each, Somebody हमेशा Singular माने जाते हैं!' },
            { wrong: 'One of my friends live in Pune.', correct: 'One of my friends lives in Pune.', whyHi: 'असली Subject "One" है (friends नहीं), इसलिए Singular verb आएगी।' },
            { wrong: 'Neither Ravi nor his friends is here.', correct: 'Neither Ravi nor his friends are here.', whyHi: 'neither...nor में क्रिया नज़दीकी Subject (friends) से मेल खाती है।' }
          ]
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'The dog ___ loudly.', options: ['bark', 'barks'], answer: 1, whyHi: 'एकवचन Subject (dog) → Verb में "s" (barks)।' }
      ],
      intermediate: [
        { q: 'Each of the students ___ a book.', options: ['has', 'have'], answer: 0, whyHi: '"Each" हमेशा Singular होता है → "has"। ' }
      ],
      advanced: [
        { q: 'The quality of these mangoes ___ good.', options: ['is', 'are'], answer: 0, whyHi: 'असली Subject "The quality" (Singular) है, mangoes नहीं!' }
      ]
    },
    summary: {
      en: 'Always match the verb to the TRUE subject — ignore words inside prepositional phrases like "of my friends".',
      hi: 'क्रिया हमेशा असली Subject (Singular/Plural) के अनुसार चुनें; Each/Everyone/One of हमेशा Singular क्रिया लेते हैं।',
      nextHi: 'अगला पाठ: Ch 25 (Tense का पूरा नक्शा — 3 काल व 12 रूप)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 25 — Tense, Time & Aspect: The Big Picture (with Linguistics Note!)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-25-tense-big-picture',
    chapterId: 25,
    level: 'Beginner–Intermediate',
    titleEn: 'Tense Big Picture (3 × 4 = 12 Forms)',
    titleHi: 'सभी 12 Tenses का पूरा नक्शा और Master Formula Chart',
    prerequisites: ['Ch 14', 'Ch 15'],
    learningObjectives: [
      '3 मुख्य समय (Present, Past, Future) × 4 पक्ष (Indefinite, Continuous, Perfect, Perfect Continuous) = 12 रूप समझना।',
      'एक ही क्रिया (Study) को चारों रूपों में तुलना करके देखना।'
    ],
    sections: [
      {
        type: 'welcome', num: '1', titleEn: 'What Is Tense?', titleHi: 'Tense (काल) क्या होता है?',
        content: {
          en: 'Tense tells us when an action happens and how it unfolds in time.',
          hi: 'Tense हमें बताता है कि कोई काम कब होता है, हुआ था या होगा! नीचे एक ही काम (खाना खाना) के 3 समय देखो:',
          examples: [
            { en: 'I eat food.', hi: 'मैं खाना खाता हूँ। (Present — वर्तमान)' },
            { en: 'I ate food.', hi: 'मैंने खाना खाया। (Past — भूतकाल)' },
            { en: 'I will eat food.', hi: 'मैं खाना खाऊँगा। (Future — भविष्य)' }
          ]
        }
      },
      {
        type: 'cards', num: '2', titleEn: '3 Main Time Frames', titleHi: 'समय के 3 मुख्य भाग',
        content: {
          items: [
            { num: '01', tone: 'emerald', titleEn: 'Present Tense', titleHi: 'वर्तमान काल', descHi: 'अभी या रोज़ होने वाला काम।', exampleEn: 'I study.' },
            { num: '02', tone: 'sky', titleEn: 'Past Tense', titleHi: 'भूतकाल', descHi: 'बीते समय में हुआ काम।', exampleEn: 'I studied.' },
            { num: '03', tone: 'rose', titleEn: 'Future Tense', titleHi: 'भविष्य काल', descHi: 'आने वाले समय में होने वाला काम।', exampleEn: 'I will study.' }
          ]
        }
      },
      {
        type: 'cards', num: '3', titleEn: '4 Forms of Every Time', titleHi: 'हर समय के 4 रूप (Study से समझो)',
        content: {
          items: [
            { num: '1', tone: 'emerald', titleEn: 'Indefinite / Simple', titleHi: 'सामान्य काम / आदत', descHi: 'I study.', exampleEn: 'सामान्य रूप से पढ़ता हूँ।' },
            { num: '2', tone: 'sky', titleEn: 'Continuous', titleHi: 'काम जारी है', descHi: 'I am studying.', exampleEn: 'अभी पढ़ रहा हूँ।' },
            { num: '3', tone: 'amber', titleEn: 'Perfect', titleHi: 'काम पूरा हो चुका है', descHi: 'I have studied.', exampleEn: 'पढ़ चुका हूँ।' },
            { num: '4', tone: 'rose', titleEn: 'Perfect Continuous', titleHi: 'कितने समय से जारी है', descHi: 'I have been studying for 2 hours.', exampleEn: '2 घंटे से पढ़ रहा हूँ।' }
          ]
        }
      },
      {
        type: 'formula', num: '4', titleEn: '12 Tenses Master Formula Chart', titleHi: 'सभी 12 काल का Master Chart (Active Positive)',
        content: {
          headers: ['Tense', 'Positive Structure', 'हिंदी अर्थ का नमूना'],
          rows: [
            ['Present Indefinite', 'S + V1(s/es) + O', 'मैं पढ़ता हूँ।'],
            ['Present Continuous', 'S + is/am/are + V4 + O', 'मैं पढ़ रहा हूँ।'],
            ['Present Perfect', 'S + has/have + V3 + O', 'मैं पढ़ चुका हूँ।'],
            ['Present Perfect Cont.', 'S + has/have been + V4 + since/for', 'मैं 2 घंटे से पढ़ रहा हूँ।'],
            ['Past Indefinite', 'S + V2 + O', 'मैंने पढ़ा।'],
            ['Past Continuous', 'S + was/were + V4 + O', 'मैं पढ़ रहा था।'],
            ['Past Perfect', 'S + had + V3 + O', 'मैं पढ़ चुका था।'],
            ['Past Perfect Cont.', 'S + had been + V4 + since/for', 'मैं सुबह से पढ़ रहा था।'],
            ['Future Indefinite', 'S + will + V1 + O', 'मैं पढूँगा।'],
            ['Future Continuous', 'S + will be + V4 + O', 'मैं पढ़ रहा हूँगा।'],
            ['Future Perfect', 'S + will have + V3 + O', 'मैं पढ़ चुका हूँगा।'],
            ['Future Perfect Cont.', 'S + will have been + V4 + since/for', 'मैं 2 घंटे से पढ़ रहा हूँगा।']
          ]
        }
      },
      {
        type: 'note', num: '5', titleEn: 'School Grammar vs Modern Linguistics', titleHi: 'महत्वपूर्ण शैक्षिक टिप्पणी',
        content: {
          label: 'Both Perspectives Explained',
          en: 'The 3 × 4 = 12 Tenses grid is the traditional school-grammar framework that makes learning super fast. In advanced linguistics (Ch 63–65), English strictly has two morphological tenses (Present & Past), while Continuous/Perfect are called "Aspects" and Future time uses modals like "will".',
          hi: '12 Tenses वाला चार्ट पारंपरिक स्कूल-व्याकरण फ़्रेमवर्क है जिससे सीखना बहुत आसान होता है। उच्च भाषाविज्ञान में Present व Past को ही मुख्य Tense, Continuous/Perfect को Aspect (पक्ष), और will को भविष्य-समय अभिव्यक्ति माना जाता है — दोनों सही दृष्टिकोण जानकर रखें!'
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'स्कूल-व्याकरण के अनुसार कुल कितने Tense रूप होते हैं?', options: ['6', '9', '12'], answer: 2, whyHi: '3 मुख्य समय × 4 रूप = 12 Tense रूप।' }
      ],
      intermediate: [
        { q: 'किस रूप में "since / for" का प्रयोग होता है?', options: ['Simple', 'Perfect', 'Perfect Continuous'], answer: 2, whyHi: 'कोई काम कितने समय से जारी है — यह Perfect Continuous बताता है।' }
      ],
      advanced: [
        { q: 'आधुनिक भाषाविज्ञान में "Continuous / Perfect" को क्या कहा जाता है?', options: ['Aspect (पक्ष)', 'Pronoun', 'Case'], answer: 0, whyHi: 'Linguistics में Continuous व Perfect को Aspect कहा जाता है।' }
      ]
    },
    summary: {
      en: 'Learn the 12-tense school grid first (Time × Aspect), then master each mood (+, −, ?, WH) one chapter at a time.',
      hi: 'पहले 3 समय × 4 रूप = 12 वाला Master Chart समझें, फिर एक-एक करके हर Tense के Positive, Negative व Question का अभ्यास करें।',
      nextHi: 'अगला पाठ: Ch 26 (Present Simple / Indefinite Tense — Zero से पूरा अभ्यास)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 26 — Present Simple / Indefinite Tense (Direct PDF Flagship Chapter!)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-26-present-simple',
    chapterId: 26,
    level: 'Beginner',
    titleEn: 'Present Simple / Indefinite Tense',
    titleHi: 'सामान्य वर्तमान काल — ता है / ती है / ते हैं और Do/Does का पूरा नियम',
    prerequisites: ['Ch 14', 'Ch 15', 'Ch 24', 'Ch 25'],
    learningObjectives: [
      'आदत, दिनचर्या व सामान्य सच्चाई वाले वाक्य बनाना।',
      'He/She/It/Name के साथ S/ES/IES सही लगाना।',
      'Negative व Question में Do/Does का बिना गलती प्रयोग करना।'
    ],
    sections: [
      {
        type: 'clues', num: '1', titleEn: 'Hindi Clue Endings', titleHi: 'हिंदी में पहचान कैसे करें?',
        content: {
          endings: ['ता हूँ', 'ती हूँ', 'ते हैं', 'ता है', 'ती है', 'ते हो'],
          exceptionHi: 'हिंदी अंत केवल संकेत (clue) हैं, पक्का नियम नहीं! जैसे "मुझे पता है" में "ता है" नहीं है फिर भी अंग्रेज़ी में "I know" (Present Simple) बनता है।'
        }
      },
      {
        type: 'table', num: '2', titleEn: '8-Subject Table (S / ES Rule)', titleHi: 'सभी 8 Subjects पर पूरा अभ्यास',
        content: {
          headers: ['Subject', 'Verb (eat)', 'Positive Sentence', 'Negative Sentence'],
          rows: [
            ['I', 'eat', 'I eat food.', 'I do not eat food.'],
            ['We', 'eat', 'We eat food.', 'We do not eat food.'],
            ['You', 'eat', 'You eat food.', 'You do not eat food.'],
            ['They', 'eat', 'They eat food.', 'They do not eat food.'],
            ['He', 'eats', 'He eats food.', 'He does not eat food.'],
            ['She', 'eats', 'She eats food.', 'She does not eat food.'],
            ['It', 'eats', 'It eats food.', 'It does not eat food.'],
            ['Rahul', 'eats', 'Rahul eats food.', 'Rahul does not eat food.']
          ]
        }
      },
      {
        type: 'memoryTrick', num: '3', titleEn: 'S / ES / IES Spelling Rules', titleHi: 'कब S, कब ES, कब IES लगाएँ?',
        content: {
          lines: [
            '1. सामान्य Verb → सिर्फ़ S: Play → Plays, Read → Reads',
            '2. अंत में s, sh, ch, x, o हो → ES: Go → Goes, Watch → Watches, Wash → Washes',
            '3. Consonant + y हो → y हटाकर IES: Study → Studies, Try → Tries',
            '4. Vowel + y हो → सिर्फ़ S: Play → Plays'
          ]
        }
      },
      {
        type: 'goldenRule', num: '4', titleEn: 'Most Important Rule: Does + V1', titleHi: 'Does के साथ Verb में S/ES नहीं लगाते!',
        content: {
          ruleHi: 'He, She, It या नाम के Negative और Question में Does आते ही मुख्य क्रिया से S/ES हट जाता है।',
          wrong: 'He does not eats food.',
          right: 'He does not eat food.',
          whyHi: 'क्योंकि "Does" में पहले से ही "S/ES" वाला व्याकरणिक काम शामिल है!'
        }
      },
      {
        type: 'moods4', num: '5', titleEn: '4 Sentence Moods', titleHi: 'चारों तरह के वाक्य (+ · − · ? · WH)',
        content: {
          items: [
            { mood: 'Positive (+)', formula: 'S + V1(s/es) + O', examples: [{ en: 'She sings a song.', hi: 'वह गाना गाती है।' }] },
            { mood: 'Negative (−)', formula: 'S + do/does + not + V1 + O', examples: [{ en: 'She does not sing a song.', hi: 'वह गाना नहीं गाती है।' }] },
            { mood: 'Question (?)', formula: 'Do/Does + S + V1 + O?', examples: [{ en: 'Does she sing a song?', hi: 'क्या वह गाना गाती है?' }] },
            { mood: 'WH-Question', formula: 'WH + do/does + S + V1 + O?', examples: [{ en: 'Why does he go to school?', hi: 'वह स्कूल क्यों जाता है?' }] }
          ]
        }
      },
      {
        type: 'arrangeGame', num: '6', titleEn: 'Build the Question', titleHi: 'सही सवाल बनाओ',
        content: {
          promptHi: 'क्या राहुल अंग्रेज़ी पढ़ता है?',
          words: ['Does', 'Rahul', 'study', 'English?'],
          answer: 'Does Rahul study English?'
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'वह खाना खाता है।', options: ['He eat food.', 'He eats food.', 'He eating food.'], answer: 1, whyHi: 'He के साथ Positive में Verb में "s" लगता है।' },
        { q: 'I ___ English.', options: ['studies', 'study', 'studying'], answer: 1, whyHi: 'I के साथ केवल V1 ("study") आती है।' },
        { q: 'वह स्कूल नहीं जाता है।', options: ['He does not go to school.', 'He do not goes.', 'He does not goes.'], answer: 0, whyHi: 'Does के साथ V1 ("go") ही लगती है।' }
      ],
      intermediate: [
        { q: 'क्या तुम क्रिकेट खेलते हो?', options: ['Does you play cricket?', 'Do you play cricket?', 'You do plays cricket?'], answer: 1, whyHi: 'You के साथ "Do" लगता है।' },
        { q: '"Study" का He/She/It रूप क्या है?', options: ['Studys', 'Studies', 'Studyes'], answer: 1, whyHi: 'Consonant (d) + y → y हटाकर "ies"।' }
      ],
      advanced: [
        { q: 'Water ___ at 100°C. (Scientific truth)', options: ['boil', 'boils', 'is boiling'], answer: 1, whyHi: 'वैज्ञानिक सत्य हमेशा Present Simple में लिखे जाते हैं।' }
      ]
    },
    summary: {
      en: 'Present Simple expresses habits, routines, and universal facts. Remember: add -s/-es/-ies for He/She/It/Name in positives, but drop it whenever "does" appears!',
      hi: 'आदत, दिनचर्या व सच्चाई = Present Simple। He/She/It/Name में s/es/ies लगाएँ, पर Negative/Question में Does आते ही केवल V1 रखें।',
      nextHi: 'अगला पाठ: Ch 27 (Present Continuous, Perfect व Perfect Continuous + Since/For)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 27 — Present Continuous, Perfect & Perfect Continuous (+ since/for)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-27-present-other-forms',
    chapterId: 27,
    level: 'Beginner–Intermediate',
    titleEn: 'Present Continuous · Perfect · Perfect Continuous',
    titleHi: 'रहा है, चुका है और समय से जारी काम (Since बनाम For)',
    prerequisites: ['Ch 15', 'Ch 26'],
    learningObjectives: [
      'अभी चल रहे काम (Continuous) और पूरे हो चुके काम (Perfect) में अंतर समझना।',
      'Since (निश्चित शुरुआत) बनाम For (कुल अवधि) का बिल्कुल सही उपयोग।'
    ],
    sections: [
      {
        type: 'cards', num: '1', titleEn: 'Compare All 3 Present Forms', titleHi: 'तीनों का सीधा अंतर',
        content: {
          items: [
            { num: '02', tone: 'emerald', titleEn: 'Present Continuous', titleHi: 'रहा है / रही है (अभी जारी)', descHi: 'S + is/am/are + V-ing + O', exampleEn: 'I am studying now.' },
            { num: '03', tone: 'sky', titleEn: 'Present Perfect', titleHi: 'चुका है / लिया है (पूर्ण)', descHi: 'S + has/have + V3 + O', exampleEn: 'I have studied.' },
            { num: '04', tone: 'rose', titleEn: 'Present Perfect Cont.', titleHi: 'समय से रहा है', descHi: 'S + has/have been + V-ing + since/for', exampleEn: 'I have been studying for 2 hours.' }
          ]
        }
      },
      {
        type: 'table', num: '2', titleEn: 'Since vs For Master Chart', titleHi: 'Since और For की पक्की पहचान',
        content: {
          headers: ['Word', 'कब लगाएँ?', 'Examples'],
          rows: [
            ['Since', 'निश्चित शुरुआती समय (Point of Time)', 'since 6 AM, since Monday, since 2020, since childhood'],
            ['For', 'कुल समय अवधि (Duration)', 'for 2 hours, for 5 days, for 3 months, for a long time']
          ]
        }
      },
      {
        type: 'goldenRule', num: '3', titleEn: 'Stative Verbs Usually Skip -ing', titleHi: 'Know / Like / Understand में -ing न लगाएँ',
        content: {
          ruleHi: 'जानना, पसंद करना, विश्वास रखना जैसी मानसिक अवस्था क्रियाएँ सामान्यतः Present Continuous में नहीं लिखी जातीं।',
          wrong: 'I am knowing him for two years.',
          right: 'I have known him for two years.',
          whyHi: 'अवस्था बताने वाली क्रियाओं में Present Perfect (have + V3) शुद्ध होता है।'
        }
      },
      {
        type: 'fillBlank', num: '4', titleEn: 'Since or For Drill', titleHi: 'सही शब्द भरो',
        content: {
          items: [
            { en: 'She has been reading ___ 7 AM.', hi: 'निश्चित समय (Point of time)', answer: 'since' },
            { en: 'We have lived here ___ five years.', hi: 'कुल अवधि (Duration)', answer: 'for' }
          ]
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'मैं अभी खाना खा रहा हूँ।', options: ['I eat food.', 'I am eating food.', 'I have eaten food.'], answer: 1, whyHi: 'अभी जारी काम → am + V-ing।' },
        { q: 'वह काम पूरा कर चुका है।', options: ['He has completed the work.', 'He completing work.', 'He did completes.'], answer: 0, whyHi: 'चुका है → has + V3।' }
      ],
      intermediate: [
        { q: 'It has been raining ___ morning.', options: ['since', 'for'], answer: 0, whyHi: 'Morning निश्चित शुरुआती बिंदु है → "since"। ' }
      ],
      advanced: [
        { q: 'कौन-सा वाक्य शुद्ध है?', options: ['I am knowing the answer.', 'I know the answer.'], answer: 1, whyHi: '"know" stative verb है; Present Simple प्रयोग करें।' }
      ]
    },
    summary: {
      en: 'Use Continuous for actions happening right now, Perfect for completed actions with present link, and Perfect Continuous with since (start) / for (duration).',
      hi: 'रहा है = is/am/are + V4 · चुका है = has/have + V3 · समय से जारी = has/have been + V4 + since (शुरुआत) / for (अवधि)।',
      nextHi: 'अगला पाठ: Ch 28 (Past Forms — चारों भूतकाल और Did + V1)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 28 — Past Forms (Simple, Continuous, Perfect, Perfect Continuous)
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-28-past-forms',
    chapterId: 28,
    level: 'Beginner–Intermediate',
    titleEn: 'All 4 Past Tense Forms',
    titleHi: 'भूतकाल के चारों रूप — V2, Was/Were, Had और Did + V1 का नियम',
    prerequisites: ['Ch 14', 'Ch 15', 'Ch 27'],
    learningObjectives: [
      'Simple Past में V2 और Negative/Question में Did + V1 का सही अंतर।',
      'Past Continuous, Past Perfect व Past Perfect Continuous में सही चुनाव।'
    ],
    sections: [
      {
        type: 'formula', num: '1', titleEn: 'All 4 Past Formulas', titleHi: 'चारों भूतकाल एक नज़र में',
        content: {
          headers: ['Past Tense', 'Formula (Positive)', 'Example'],
          rows: [
            ['Simple Past', 'S + V2 + O', 'I went home. (मैं घर गया।)'],
            ['Past Continuous', 'S + was/were + V4 + O', 'I was sleeping. (मैं सो रहा था।)'],
            ['Past Perfect', 'S + had + V3 + O', 'I had eaten before 8 PM. (मैं खा चुका था।)'],
            ['Past Perfect Cont.', 'S + had been + V4 + since/for', 'She had been studying for 2 hrs.']
          ]
        }
      },
      {
        type: 'goldenRule', num: '2', titleEn: 'Golden Rule: Did + V1 Only!', titleHi: 'Did के साथ हमेशा V1 आती है (V2 नहीं!)',
        content: {
          ruleHi: 'Simple Past के Positive में V2 लगती है, लेकिन Negative व Question में "Did" आते ही क्रिया वापस V1 बन जाती है।',
          wrong: 'I did not went to school.',
          right: 'I did not go to school.',
          whyHi: 'क्योंकि "Did" खुद "Do" का Past (V2) रूप है — दो बार Past नहीं लगाते!'
        }
      },
      {
        type: 'errorDetect', num: '3', titleEn: 'Past Tense Error Fix', titleHi: 'गलती पहचानो और सुधारो',
        content: {
          items: [
            { wrong: 'Did you saw the movie?', correct: 'Did you see the movie?', whyHi: 'Did के बाद V2 (saw) नहीं, V1 (see) लगती है।' },
            { wrong: 'The train left before I reached.', correct: 'The train had left before I reached.', whyHi: 'भूतकाल में दो घटनाएँ हों तो पहले पूरी हुई घटना में "had + V3" लगता है।' }
          ]
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'कल मैं स्कूल गया।', options: ['I go to school yesterday.', 'I went to school yesterday.', 'I gone to school.'], answer: 1, whyHi: 'Simple Past Positive → V2 ("went")।' },
        { q: 'वह सो रहा था।', options: ['He was sleeping.', 'He were sleeping.', 'He is sleeping.'], answer: 0, whyHi: 'He के साथ "was" + V-ing।' }
      ],
      intermediate: [
        { q: 'Did he ___ the letter?', options: ['wrote', 'written', 'write'], answer: 2, whyHi: 'Did के साथ हमेशा V1 ("write") आती है।' }
      ],
      advanced: [
        { q: 'When I arrived, they ___ already ___.', options: ['had / left', 'has / left', 'did / left'], answer: 0, whyHi: 'पहले पूरी हुई भूतकाल घटना → Past Perfect (had + V3)।' }
      ]
    },
    summary: {
      en: 'Simple Past uses V2 in positives and did + V1 in negatives/questions. Use Past Perfect (had + V3) for the earlier of two past events.',
      hi: 'Positive में V2, पर Negative/Question में Did + V1 याद रखें। दो बीते कामों में पहले हुए काम के लिए had + V3 लगता है।',
      nextHi: 'अगला पाठ: Ch 29 (Future Forms — Will बनाम Going to)!'
    }
  });

  /* ------------------------------------------------------------------------
     Ch 29 — Future Meaning and Future Forms
     ------------------------------------------------------------------------ */
  add({
    id: 'ch-29-future-forms',
    chapterId: 29,
    level: 'Beginner–Intermediate',
    titleEn: 'Future Forms (Will · Going To · All 4 Structures)',
    titleHi: 'भविष्य काल के चारों रूप और Will बनाम Going to का अंतर',
    prerequisites: ['Ch 16', 'Ch 25'],
    learningObjectives: [
      'Future Indefinite, Continuous, Perfect व Perfect Continuous बनाना।',
      'अचानक निर्णय (will) बनाम पहले से तय योजना (going to) पहचानना।'
    ],
    sections: [
      {
        type: 'formula', num: '1', titleEn: 'All 4 Future Formulas', titleHi: 'चारों भविष्य काल सूत्र',
        content: {
          headers: ['Future Form', 'Formula', 'Example'],
          rows: [
            ['Future Indefinite', 'S + will + V1 + O', 'I will study tomorrow.'],
            ['Future Continuous', 'S + will be + V4 + O', 'She will be reading at 8 PM.'],
            ['Future Perfect', 'S + will have + V3 + O', 'We will have finished by Friday.'],
            ['Future Perfect Cont.', 'S + will have been + V4 + for/since', 'They will have been working for 3 hrs.']
          ]
        }
      },
      {
        type: 'cards', num: '2', titleEn: 'Will vs Going To', titleHi: 'बोलचाल में असली अंतर',
        content: {
          items: [
            { num: 'WILL', tone: 'sky', titleEn: 'Instant Decision / Promise', titleHi: 'उसी पल निर्णय या वादा', descHi: 'The phone is ringing — I will answer it!', exampleEn: 'I will help you.' },
            { num: 'PLAN', tone: 'emerald', titleEn: 'Going To (Planned)', titleHi: 'पहले से तय योजना / पक्का संकेत', descHi: 'Look at dark clouds — it is going to rain!', exampleEn: 'I am going to start revision tonight.' }
          ]
        }
      },
      {
        type: 'goldenRule', num: '3', titleEn: 'No "Will" Inside If / When Clauses', titleHi: 'If / When वाले हिस्से में "will" न लगाएँ',
        content: {
          ruleHi: 'भविष्य की शर्त वाले वाक्य में If/When वाले आधे हिस्से में Present Simple लिखते हैं, will दूसरे हिस्से में आता है।',
          wrong: 'If it will rain, I will stay home.',
          right: 'If it rains, I will stay home.',
          whyHi: 'अंग्रेज़ी में समय/शर्त उपवाक्य (time/condition clause) भविष्य अर्थ के लिए Present Simple प्रयोग करता है।'
        }
      }
    ],
    quiz: {
      beginner: [
        { q: 'मैं कल पढूँगा।', options: ['I will study tomorrow.', 'I will studying tomorrow.', 'I will studied.'], answer: 0, whyHi: 'will के बाद हमेशा V1 आती है।' }
      ],
      intermediate: [
        { q: 'काले बादल देखकर क्या कहेंगे?', options: ['It will going to rain.', 'It is going to rain.'], answer: 1, whyHi: 'वर्तमान स्पष्ट संकेत → "is going to + V1"।' }
      ],
      advanced: [
        { q: 'If she ___ hard, she will succeed.', options: ['will work', 'works', 'worked'], answer: 1, whyHi: 'If-clause में Present Simple ("works") लगता है।' }
      ]
    },
    summary: {
      en: 'Use will + V1 for instant decisions/promises, going to for planned intentions or visible signs, and Present Simple inside if/when time clauses.',
      hi: 'तुरंत फ़ैसला/वादा = will + V1 · तय योजना/संकेत = going to + V1 · शर्त (If/When) हिस्से में will नहीं, Present Simple!',
      nextHi: '🎉 Pilot के 10/10 अध्याय पूरे! अब #/tenses (7,404+ वाक्य) और #/lab?tab=sm2 में अभ्यास करें!'
    }
  });

  global.GrammarData.pdfLessonsById = byId;
  global.GrammarData.pdfPilotIds = Object.keys(byId);
})(window);
