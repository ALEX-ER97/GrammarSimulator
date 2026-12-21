/* ==========================================================================
   GrammarSimulator — Stage-Aware Enrichment Boost Across All 75 Chapters
   Provides Soch-to-English Patterns, 3-Line Dialogues, Extra Visual Tables,
   Extra Graded Examples, Quick Formulas & Signal Words for Fast Learning
   ========================================================================== */
(function (global) {
  'use strict';

  const STAGE_DIALOGUES = {
    0: [
      { speaker: 'Aarav', en: 'I read an easy English sentence every morning.', hi: 'मैं हर सुबह एक सरल अंग्रेज़ी वाक्य पढ़ता हूँ।' },
      { speaker: 'Meera', en: 'Great! Notice how Subject comes first, then Verb.', hi: 'बढ़िया! ध्यान दें कि पहले कर्ता (Subject), फिर क्रिया (Verb) आती है।' },
      { speaker: 'Aarav', en: 'Yes! Subject + Verb + Object makes English clear.', hi: 'हाँ! Subject + Verb + Object से अंग्रेज़ी साफ़ बनती है।' }
    ],
    1: [
      { speaker: 'Riya', en: 'Do we say "an honest man" or "a honest man"?', hi: 'क्या हम "an honest man" कहें या "a honest man"?' },
      { speaker: 'Teacher', en: 'Always check the sound! "Honest" starts with vowel sound /ɒ/, so use "an".', hi: 'हमेशा ध्वनि देखें! "Honest" स्वर ध्वनि से शुरू होता है, इसलिए "an" लगाएँ।' },
      { speaker: 'Riya', en: 'Got it! Choosing the right Part of Speech avoids errors.', hi: 'समझ गई! सही शब्द-भेद चुनने से गलतियाँ नहीं होतीं।' }
    ],
    2: [
      { speaker: 'Kabir', en: 'She has been studying since 6 AM.', hi: 'वह सुबह 6 बजे से पढ़ रही है।' },
      { speaker: 'Neha', en: 'Why did you use "since" instead of "for"?', hi: 'तुमने "for" की जगह "since" क्यों लगाया?' },
      { speaker: 'Kabir', en: 'Because 6 AM is a fixed starting point, not total duration.', hi: 'क्योंकि सुबह 6 बजे निश्चित शुरुआती समय है, कुल अवधि नहीं।' }
    ],
    3: [
      { speaker: 'Ananya', en: 'The student who practises daily improves fast.', hi: 'जो छात्र रोज़ अभ्यास करता है वह तेज़ी से सुधरता है।' },
      { speaker: 'Mentor', en: 'Nice relative clause! Notice how "who practises daily" describes "the student".', hi: 'बहुत सुंदर उपवाक्य! देखें कैसे "who practises daily" छात्र का वर्णन करता है।' },
      { speaker: 'Ananya', en: 'Connecting clauses cleanly makes writing natural.', hi: 'उपवाक्यों को सही जोड़ने से लेखन स्वाभाविक बनता है।' }
    ],
    4: [
      { speaker: 'Dev', en: 'Earlier I used to say "discuss about the topic".', hi: 'पहले मैं "discuss about the topic" कहा करता था।' },
      { speaker: 'Coach', en: 'Remember: "discuss" is transitive—never add "about" after it.', hi: 'याद रखें: "discuss" के साथ "about" नहीं लगता।' },
      { speaker: 'Dev', en: 'Right! "Let us discuss the grammar topic" is clean English.', hi: 'सही! "Let us discuss the grammar topic" शुद्ध अंग्रेज़ी है।' }
    ],
    5: [
      { speaker: 'Scholar', en: 'In "The old men and women left", is "old" ambiguous?', hi: 'क्या "The old men and women left" वाक्य संरचना में दो अर्थ रखता है?' },
      { speaker: 'Prof', en: 'Yes! Structural syntax explains whether "old" modifies "men" only or both.', hi: 'हाँ! वाक्य-संरचना बताती है कि "old" केवल "men" पर लागू है या दोनों पर।' },
      { speaker: 'Scholar', en: 'Tree diagrams and corpus tests clarify meaning instantly.', hi: 'ट्री आरेख और कॉर्पस जाँच तुरंत अर्थ स्पष्ट कर देते हैं।' }
    ]
  };

  const SPECIFIC = {
    'ch-09-pronouns': {
      triggers: 'I/me, he/him, she/her, who/whom, myself, each other',
      formulaQuick: 'Subject (before verb) → Object (after verb/prep) → Possessive (+ noun / standalone)',
      sochPatterns: [
        { hiCue: 'मेरा / मेरी (संज्ञा के साथ)', enStruct: 'my + noun', exEn: 'This is my notebook.', exHi: 'यह मेरी कॉपी है।' },
        { hiCue: 'मेरा (अकेला अधिकार)', enStruct: 'mine (no noun after)', exEn: 'This notebook is mine.', exHi: 'यह कॉपी मेरी है।' },
        { hiCue: 'खुद / स्वयं करना', enStruct: 'myself / herself (Reflexive)', exEn: 'She solved it herself.', exHi: 'उसने खुद यह हल किया।' }
      ],
      extraTable: {
        title: { en: 'Pronoun Case Quick Chart (Subject · Object · Possessive)', hi: 'सर्वनाम रूप तालिका (कर्ता · कर्म · अधिकार)' },
        headers: ['Subject', 'Object', 'Possessive Adj', 'Possessive Pron', 'Reflexive'],
        rows: [
          ['I (मैं)', 'me (मुझे)', 'my + N (मेरा)', 'mine', 'myself'],
          ['We (हम)', 'us (हमें)', 'our + N', 'ours', 'ourselves'],
          ['He (वह पु.)', 'him (उसे)', 'his + N', 'his', 'himself'],
          ['She (वह स्त्री.)', 'her (उसे)', 'her + N', 'hers', 'herself'],
          ['They (वे)', 'them (उन्हें)', 'their + N', 'theirs', 'themselves']
        ]
      }
    },
    'ch-10-articles': {
      triggers: 'Vowel sound (an hour/MBA), Consonant sound (a university), Specific (the)',
      formulaQuick: 'Sound test: a + /consonant sound/ | an + /vowel sound/ | the + specific/unique',
      sochPatterns: [
        { hiCue: 'कोई एक (अ अनिश्चित, स्वर ध्वनि)', enStruct: 'an + vowel-sound singular', exEn: 'He is an honest officer.', exHi: 'वह एक ईमानदार अधिकारी हैं।' },
        { hiCue: 'कोई एक (व्यंजन ध्वनि)', enStruct: 'a + consonant-sound singular', exEn: 'She goes to a university.', exHi: 'वह एक विश्वविद्यालय जाती है।' },
        { hiCue: 'वही खास / पहले से ज्ञात / एकमात्र', enStruct: 'the + specific / unique noun', exEn: 'The Ganga is a sacred river.', exHi: 'गंगा एक पवित्र नदी है।' }
      ],
      extraTable: {
        title: { en: 'Sound Rule Trap Comparisons (a vs an vs Zero Article)', hi: 'ध्वनि नियम तुलना (गलती से बचें)' },
        headers: ['Word', 'First Letter vs First Sound', 'Correct Article', 'Hindi Cue'],
        rows: [
          ['honest / hour', 'h (silent) → /ɒ/, /aʊ/', 'an honest boy / an hour', 'अ/आ की आवाज़ → an'],
          ['university / European', 'u / e → /juː/ (य)', 'a university / a European', '"य" व्यंजन ध्वनि → a'],
          ['MLA / MBA / X-ray', 'M / X → /em/, /eks/ (ए)', 'an MLA / an X-ray', '"ए" स्वर ध्वनि → an'],
          ['gold / honesty / plural', 'Uncountable / General Plural', 'Ø (No article)', 'सामान्य भाव/द्रव्य में article नहीं']
        ]
      }
    },
    'ch-11-determiners': {
      triggers: 'this/that, some/any, much/many, few/a few, little/a little, each/every',
      formulaQuick: 'Countable Plural → many / few / a few | Uncountable → much / little / a little',
      sochPatterns: [
        { hiCue: 'कुछ (सकारात्मक गिनने योग्य / मात्रा)', enStruct: 'some + plural / uncountable', exEn: 'I have some good books.', exHi: 'मेरे पास कुछ अच्छी किताबें हैं।' },
        { hiCue: 'कोई / बिल्कुल (नकारात्मक व प्रश्न)', enStruct: 'any (negative / question)', exEn: 'Do you have any doubt?', exHi: 'क्या आपको कोई संदेह है?' },
        { hiCue: 'थोड़ा-सा (पर्याप्त सकारात्मक)', enStruct: 'a few / a little (positive)', exEn: 'A little practice helps a lot.', exHi: 'थोड़ा-सा अभ्यास बहुत मदद करता है।' }
      ],
      extraTable: {
        title: { en: 'Few vs A Few vs The Few & Little Comparison', hi: 'Few / Little का स्पष्ट अंतर' },
        headers: ['Determiner', 'Noun Type', 'Meaning', 'Hindi Example'],
        rows: [
          ['few / little', 'Countable / Uncountable', 'Almost none (negative)', 'न के बराबर (नकारात्मक)'],
          ['a few / a little', 'Countable / Uncountable', 'Some, enough (positive)', 'कुछ / थोड़ा-सा (सकारात्मक)'],
          ['the few / the little', 'Countable / Uncountable', 'Not many, but all there is', 'जितना थोड़ा उपलब्ध है वह सारा']
        ]
      }
    },
    'ch-12-adjectives': {
      triggers: '-er/-est, more/most, OSASCOMP order, good-better-best',
      formulaQuick: 'Opinion → Size → Age → Shape → Colour → Origin → Material + Noun',
      sochPatterns: [
        { hiCue: 'किसी संज्ञा का गुण/रंग/संख्या', enStruct: 'Adjective + Noun', exEn: 'She bought a small red bag.', exHi: 'उसने एक छोटा लाल बैग खरीदा।' },
        { hiCue: 'दो में तुलना (से अधिक)', enStruct: 'Comparative (-er / more) + than', exEn: 'Gold is heavier than silver.', exHi: 'सोना चाँदी से अधिक भारी है।' }
      ],
      extraTable: {
        title: { en: 'Adjective Types & Degrees Quick Reference', hi: 'विशेषण प्रकार व तुलना रूप' },
        headers: ['Type / Degree', 'Pattern', 'Example', 'Hindi'],
        rows: [
          ['Descriptive', 'Adjective + Noun', 'a brave soldier', 'एक बहादुर सैनिक'],
          ['Comparative', 'adj-er / more + adj + than', 'taller / more careful than', 'से लंबा / अधिक सावधान'],
          ['Superlative', 'the + adj-est / most + adj', 'the tallest / most useful', 'सबसे लंबा / सबसे उपयोगी']
        ]
      }
    },
    'ch-13-adverbs': {
      triggers: '-ly, always, never, often, very, too, enough, hard vs hardly',
      formulaQuick: 'Verb + Manner Adverb | Subj + Frequency (always/never) + Main Verb',
      sochPatterns: [
        { hiCue: 'कैसे (ढंग: धीरे से, जल्दी से)', enStruct: 'Verb + Adverb (-ly / well / fast)', exEn: 'He speaks English clearly.', exHi: 'वह स्पष्ट रूप से अंग्रेज़ी बोलता है।' },
        { hiCue: 'कितनी बार (हमेशा, अक्सर, कभी नहीं)', enStruct: 'Subject + always/often + Verb', exEn: 'We always revise notes.', exHi: 'हम हमेशा नोट्स दोहराते हैं।' }
      ],
      extraTable: {
        title: { en: 'Tricky Adverb Pairs (Meaning Change)', hi: 'भ्रमित करने वाले Adverb जोड़े' },
        headers: ['Pair', 'Correct Meaning A', 'Correct Meaning B'],
        rows: [
          ['hard vs hardly', 'hard = मेहनत से (He works hard.)', 'hardly = मुश्किल से / न के बराबर'],
          ['late vs lately', 'late = देरी से (came late)', 'lately = हाल ही में (recently)'],
          ['good vs well', 'good = अच्छा (Adjective)', 'well = अच्छी तरह (Adverb: plays well)']
        ]
      }
    },
    'ch-14-verbs-intro': {
      triggers: 'V1 (Base), V2 (Past), V3 (Past Participle), V4 (-ing), V5 (s/es)',
      formulaQuick: 'Action Verbs (run, write) vs Stative Verbs (know, love, own — no -ing)',
      sochPatterns: [
        { hiCue: 'जिस क्रिया के साथ कर्म हो (क्या/किसे)', enStruct: 'Transitive Verb + Direct Object', exEn: 'She wrote a neat essay.', exHi: 'उसने एक साफ़ निबंध लिखा।' },
        { hiCue: 'अवस्था/भावना क्रिया (जानना, चाहना)', enStruct: 'Stative Verb (usually no -ing)', exEn: 'I know the answer now.', exHi: 'मुझे अब उत्तर पता है।' }
      ],
      extraTable: {
        title: { en: '5 Verb Forms Every Student Must Know', hi: 'हर छात्र के लिए क्रिया के 5 रूप' },
        headers: ['Form', 'Name', 'Example (Write)', 'Example (Go)', 'Primary Tense Use'],
        rows: [
          ['V1', 'Base Form', 'write', 'go', 'Present Simple / Future (will go)'],
          ['V2', 'Past Simple', 'wrote', 'went', 'Past Simple affirmative'],
          ['V3', 'Past Participle', 'written', 'gone', 'Perfect & Passive Voice'],
          ['V4', '-ing Form', 'writing', 'going', 'Continuous tenses & Gerunds'],
          ['V5', 's/es Form', 'writes', 'goes', 'He / She / It in Present Simple']
        ]
      }
    },
    'ch-15-auxiliaries': {
      triggers: 'am/is/are/was/were, do/does/did, have/has/had',
      formulaQuick: 'BE (+ V-ing / V3) | HAVE (+ V3) | DO (+ V1 in ? and -)',
      sochPatterns: [
        { hiCue: 'क्या वह ... करता है? (सहायक क्रिया आगे)', enStruct: 'Does/Do/Did + Subj + V1?', exEn: 'Did you finish the work?', exHi: 'क्या तुमने काम पूरा कर लिया?' },
        { hiCue: 'है / हूँ / थे (अवस्था या निरंतर)', enStruct: 'is/am/are/was/were', exEn: 'They are preparing for exams.', exHi: 'वे परीक्षाओं की तैयारी कर रहे हैं।' }
      ],
      extraTable: {
        title: { en: 'The Three Primary Auxiliaries (Be · Have · Do)', hi: 'तीन मुख्य सहायक क्रियाएँ' },
        headers: ['Family', 'Present', 'Past', 'Following Verb Form'],
        rows: [
          ['BE', 'am / is / are', 'was / were', 'V-ing (Active Continuous) or V3 (Passive)'],
          ['HAVE', 'have / has', 'had', 'V3 (All Perfect Tenses)'],
          ['DO', 'do / does', 'did', 'Always V1 Base (Negatives & Questions)']
        ]
      }
    },
    'ch-16-modals': {
      triggers: 'can, could, may, might, must, should, ought to, would, used to',
      formulaQuick: 'Subject + Modal + V1 (Never add -s, -ed, -ing, or "to" after pure modals!)',
      sochPatterns: [
        { hiCue: 'सकता है (क्षमता)', enStruct: 'can + V1', exEn: 'She can speak four languages.', exHi: 'वह चार भाषाएँ बोल सकती है।' },
        { hiCue: 'चाहिए (सलाह / कर्तव्य)', enStruct: 'should + V1', exEn: 'You should sleep on time.', exHi: 'आपको समय पर सोना चाहिए।' },
        { hiCue: 'अवश्य / ज़रूर (कड़ा नियम)', enStruct: 'must + V1', exEn: 'Drivers must wear seatbelts.', exHi: 'चालकों को सीटबेल्ट अवश्य पहननी चाहिए।' }
      ],
      extraTable: {
        title: { en: 'Modal Meaning Ladder (Ability → Permission → Duty)', hi: 'मॉडल्स अर्थ सीढ़ी' },
        headers: ['Modal', 'Core Meaning', 'Polite / Past', 'Example'],
        rows: [
          ['can', 'Ability / Informal permission', 'could (Past / Polite)', 'Could you pass the pen?'],
          ['may', 'Formal permission / 50% possibility', 'might (Weak possibility)', 'May I come in, Sir?'],
          ['should', 'Good advice / Duty', 'should have + V3', 'We should respect elders.'],
          ['must', 'Strong obligation / Logical certainty', 'had to (Past compulsion)', 'You must carry an ID card.']
        ]
      }
    },
    'ch-17-prepositions': {
      triggers: 'in/on/at, since/for, between/among, beside/besides, into/onto',
      formulaQuick: 'AT (Point/Clock) | ON (Surface/Day-Date) | IN (Enclosed/Month-Year-Season)',
      sochPatterns: [
        { hiCue: 'घड़ी का समय (5 बजे)', enStruct: 'at + clock time', exEn: 'The train leaves at 6:30 PM.', exHi: 'ट्रेन शाम 6:30 बजे छूटती है।' },
        { hiCue: 'दिन या तारीख़ (सोमवार / 15 अगस्त)', enStruct: 'on + day / date', exEn: 'The test is on Monday.', exHi: 'परीक्षा सोमवार को है।' },
        { hiCue: 'महीना / साल / मौसम (मई / 2026)', enStruct: 'in + month / year / inside', exEn: 'Schools reopen in July.', exHi: 'स्कूल जुलाई में फिर खुलते हैं।' }
      ],
      extraTable: {
        title: { en: 'IN · ON · AT Time & Place Pyramid', hi: 'IN · ON · AT समय और स्थान पिरामिड' },
        headers: ['Preposition', 'Time Use', 'Place Use', 'Example'],
        rows: [
          ['AT', 'Exact clock time (at 7 AM, at noon)', 'Specific point/address (at the gate)', 'Meet me at the station at 9 AM.'],
          ['ON', 'Days & dates (on Friday, on 2 Oct)', 'Flat surface (on the table, on page 5)', 'Keep the book on the desk on Monday.'],
          ['IN', 'Months, years, seasons (in June, in 2026)', 'Inside enclosed area/city (in India)', 'She lives in Delhi in winter.']
        ]
      }
    },
    'ch-18-conjunctions': {
      triggers: 'FANBOYS (for,and,nor,but,or,yet,so) | although..yet | neither..nor',
      formulaQuick: 'Although/Though ❌ never with "but" | Neither + nor | Either + or | Not only + but also',
      sochPatterns: [
        { hiCue: 'हालांकि ... फिर भी (विरोधाभास)', enStruct: 'Although clause, main clause (NO "but"!)', exEn: 'Although he was tired, he finished the lesson.', exHi: 'हालांकि वह थका था, फिर भी उसने पाठ पूरा किया।' },
        { hiCue: 'न तो ... न ही', enStruct: 'Neither A nor B', exEn: 'Neither Aman nor his friends were late.', exHi: 'न अमन और न ही उसके मित्र देर से आए।' }
      ],
      extraTable: {
        title: { en: 'Correlative Conjunction Pairs (Exam Must-Know)', hi: 'संबद्ध संयोजक जोड़े (परीक्षा विशेष)' },
        headers: ['Correct Pair', 'Wrong Trap', 'Hindi Meaning'],
        rows: [
          ['Although / Though ... (yet / comma)', 'Although ... but ❌', 'हालांकि ... फिर भी'],
          ['Both ... and', 'Both ... as well as ❌', 'दोनों ... और'],
          ['Neither ... nor', 'Neither ... or ❌', 'न तो ... न ही'],
          ['Hardly / Scarcely ... when', 'Hardly ... than ❌', 'मुश्किल से ... कि']
        ]
      }
    },
    'ch-19-interjections': {
      triggers: 'Wow!, Alas!, Hurrah!, Ouch!, Bravo!, Oops!, Phew!',
      formulaQuick: 'Interjection + (!) / (,) + Complete Sentence (Independent of grammar structure)',
      sochPatterns: [
        { hiCue: 'आश्चर्य / खुशी / दुख प्रकट करना', enStruct: 'Interjection! + Sentence', exEn: 'Hurrah! Our school team won the trophy.', exHi: 'वाह! हमारी स्कूल टीम ने ट्रॉफी जीत ली।' }
      ],
      extraTable: {
        title: { en: 'Common Interjections by Emotion', hi: 'भावना के अनुसार विस्मयादिबोधक शब्द' },
        headers: ['Interjection', 'Emotion', 'Hindi Expression', 'Example'],
        rows: [
          ['Wow! / Bravo!', 'Admiration / Praise', 'वाह! / शाबाश!', 'Bravo! Well played!'],
          ['Alas!', 'Sorrow / Grief', 'हाय! / अफ़सोस!', 'Alas! We missed the last bus.'],
          ['Ouch!', 'Sudden pain', 'आह! (चोट)', 'Ouch! That needle is sharp.'],
          ['Oops! / Phew!', 'Small mistake / Relief', 'अरे! / चलो जान बची!', 'Phew! The exam ended cleanly.']
        ]
      }
    },
    'ch-24-sv-agreement': {
      triggers: 'each/every + singular | one of + plural noun + singular verb | neither..nor (nearest)',
      formulaQuick: 'Singular Subject + V5/is/was/has | Plural Subject + V1/are/were/have',
      sochPatterns: [
        { hiCue: 'लड़कों में से एक (एकवचन क्रिया)', enStruct: 'One of + plural noun + SINGULAR verb', exEn: 'One of the boys is absent today.', exHi: 'लड़कों में से एक आज अनुपस्थित है।' },
        { hiCue: 'न तो A न B (पास वाले कर्ता अनुसार)', enStruct: 'Neither A nor B + verb matching B', exEn: 'Neither Riya nor her friends are here.', exHi: 'न रिया और न उसके दोस्त यहाँ हैं।' }
      ],
      extraTable: {
        title: { en: 'Top 4 Subject–Verb Agreement Traps', hi: 'कर्ता–क्रिया सामंजस्य के 4 प्रमुख नियम' },
        headers: ['Subject Structure', 'Verb Number', 'Example'],
        rows: [
          ['One of / Each of + Plural Noun', 'Singular (is / has / V5)', 'One of my cousins lives in Pune.'],
          ['Either A or B / Neither A nor B', 'Matches nearer subject B', 'Either Riya or her brothers have keys.'],
          ['A along with / as well as B', 'Matches first subject A', 'The teacher, along with students, is here.'],
          ['The number of / A number of', 'The number → Singular | A number → Plural', 'A number of books are useful.']
        ]
      }
    },
    'ch-20-sentence-elements': {
      triggers: 'Subject, Predicate, Direct Object, Indirect Object, Complement, Adverbial',
      formulaQuick: 'Subject (Who/What) + Verb (Action/State) + Object/Complement + Adverbial',
      sochPatterns: [
        { hiCue: 'कर्ता को छोड़कर वाक्य का शेष भाग', enStruct: 'Predicate (Verb + Object/Mod)', exEn: 'The clever student answered quickly.', exHi: 'होशियार छात्र ने जल्दी उत्तर दिया।' }
      ],
      extraTable: {
        title: { en: '5 Core Clause Elements (SVOCA)', hi: 'वाक्य के 5 मुख्य तत्व' },
        headers: ['Element', 'Question Test', 'Example'],
        rows: [
          ['Subject (S)', 'Who / What does it?', 'Riya gave Aman a book.'],
          ['Direct Object (O)', 'What?', 'Riya gave Aman a book.'],
          ['Complement (C)', 'Renames/describes S or O', 'He became a doctor.']
        ]
      }
    },
    'ch-21-sentence-patterns': {
      triggers: 'SV, SVO, SVC, SVOO, SVOC patterns',
      formulaQuick: 'Action verb → SVO | Linking verb (is/seem/become) → SVC',
      sochPatterns: [
        { hiCue: 'किसी को कोई चीज़ देना (दो कर्म)', enStruct: 'S + V + Indirect Obj + Direct Obj (SVOO)', exEn: 'Teacher gave us clear notes.', exHi: 'शिक्षक ने हमें स्पष्ट नोट्स दिए।' }
      ],
      extraTable: {
        title: { en: '5 Basic English Sentence Patterns', hi: 'अंग्रेज़ी के 5 आधारभूत वाक्य पैटर्न' },
        headers: ['Pattern', 'Structure', 'Example'],
        rows: [
          ['SV', 'Subject + Intransitive Verb', 'Birds fly.'],
          ['SVO', 'Subject + Verb + Object', 'Riya reads books.'],
          ['SVC', 'Subject + Linking Verb + Complement', 'Aman is happy.'],
          ['SVOO', 'Subject + Verb + Person + Thing', 'She sent me a message.']
        ]
      }
    },
    'ch-22-sentence-purpose': {
      triggers: 'Declarative (.), Interrogative (?), Imperative (. / !), Exclamatory (!)',
      formulaQuick: 'Statement: S+V | Yes/No Q: Aux+S+V | Command: V1 base | Exclamation: How/What...!',
      sochPatterns: [
        { hiCue: 'आदेश या विनती (बिना कर्ता बोले)', enStruct: 'Please / V1 Base Form', exEn: 'Open your grammar book on page 10.', exHi: 'अपनी व्याकरण की किताब पृष्ठ 10 पर खोलें।' }
      ],
      extraTable: {
        title: { en: '4 Sentence Purposes at a Glance', hi: 'उद्देश्य के आधार पर 4 वाक्य प्रकार' },
        headers: ['Type', 'End Mark', 'Hindi Role', 'Example'],
        rows: [
          ['Declarative', '.', 'कथन / जानकारी', 'Knowledge brings confidence.'],
          ['Interrogative', '?', 'प्रश्न पूछना', 'Are you practising today?'],
          ['Imperative', '.', 'आदेश / सलाह / निवेदन', 'Please revise your flashcards.'],
          ['Exclamatory', '!', 'तीव्र भावना / आश्चर्य', 'What a clear diagram!']
        ]
      }
    },
    'ch-23-sentence-structure': {
      triggers: 'Simple (1 IC), Compound (IC + FANBOYS + IC), Complex (IC + DC)',
      formulaQuick: 'Simple: 1 Clause | Compound: Coordinating (and/but/so) | Complex: Subordinating (because/when/if)',
      sochPatterns: [
        { hiCue: 'दो स्वतंत्र वाक्य जोड़ना (और / लेकिन)', enStruct: 'Clause 1, + but/and/so + Clause 2', exEn: 'It rained, so we studied indoors.', exHi: 'बारिश हुई, इसलिए हमने अंदर पढ़ाई की।' }
      ],
      extraTable: {
        title: { en: 'Simple vs Compound vs Complex Comparison', hi: 'सरल, संयुक्त और मिश्रित वाक्य तुलना' },
        headers: ['Structure', 'Clause Count', 'Connector Example', 'Sentence'],
        rows: [
          ['Simple', '1 Independent Clause', 'None', 'She reads daily.'],
          ['Compound', '2+ Independent Clauses', 'and, but, or, so', 'She studied hard, and she topped.'],
          ['Complex', '1 Main + 1+ Dependent', 'because, if, although, who', 'She succeeded because she practised.']
        ]
      }
    },
    'ch-25-tense-big-picture': {
      triggers: 'Time (Past/Present/Future) × Aspect (Simple/Continuous/Perfect/Perfect Cont)',
      formulaQuick: '3 Times × 4 Aspects = 12 English Tenses',
      sochPatterns: [
        { hiCue: 'नियमित (Simple) बनाम चल रहा (Continuous) बनाम पूरा (Perfect)', enStruct: 'V1 | be+V-ing | have+V3 | have been+V-ing', exEn: 'She writes / is writing / has written / has been writing.', exHi: 'लिखती है / लिख रही है / लिख चुकी है / 2 घंटे से लिख रही है।' }
      ],
      extraTable: {
        title: { en: 'The 4 Aspects Matrix', hi: '4 पक्ष (Aspects) त्वरित मैट्रिक्स' },
        headers: ['Aspect', 'Core Meaning', 'Verb Clue'],
        rows: [
          ['Simple', 'Habit / Fact / Finished point', 'V1 / V5 / V2 / will+V1'],
          ['Continuous', 'Action in progress', 'be + V-ing'],
          ['Perfect', 'Completed before reference time', 'have/has/had + V3'],
          ['Perfect Continuous', 'Started earlier & still going', 'have/has/had been + V-ing']
        ]
      }
    },
    'ch-26-present-simple': {
      triggers: 'always, daily, usually, often, never, every day, general truth',
      formulaQuick: 'I/We/You/They + V1 (don’t) | He/She/It/Name + V5 s/es (doesn’t)',
      sochPatterns: [
        { hiCue: 'ता है / ती है / ते हैं (आदत या सत्य)', enStruct: 'Subj + V1 / V5', exEn: 'The sun rises in the east.', exHi: 'सूर्य पूर्व में उगता है।' },
        { hiCue: 'नहीं करता है / क्या करता है?', enStruct: 'doesn’t + V1 / Does + Subj + V1?', exEn: 'Does he drink coffee daily?', exHi: 'क्या वह रोज़ कॉफ़ी पीता है?' }
      ]
    },
    'ch-27-present-other-forms': {
      triggers: 'now, right now (Continuous) | just, already, yet (Perfect) | since, for (Perf Cont)',
      formulaQuick: 'am/is/are+V-ing | has/have+V3 | has/have been+V-ing + since/for',
      sochPatterns: [
        { hiCue: 'रहा है / रही है (अभी जारी)', enStruct: 'am/is/are + V-ing', exEn: 'She is revising notes right now.', exHi: 'वह अभी नोट्स दोहरा रही है।' },
        { hiCue: 'सुबह से / दो घंटे से पढ़ रहा है', enStruct: 'has/have been + V-ing + since/for', exEn: 'He has been studying since 7 AM.', exHi: 'वह सुबह 7 बजे से पढ़ रहा है।' }
      ],
      extraTable: {
        title: { en: 'Since (Point) vs For (Duration) Rule', hi: 'Since बनाम For त्वरित नियम' },
        headers: ['Word', 'Use With', 'Examples'],
        rows: [
          ['Since', 'Starting point in time', 'since Monday, since 2022, since 6 AM'],
          ['For', 'Total duration / length of time', 'for 2 hours, for 5 days, for ten years']
        ]
      }
    },
    'ch-28-past-forms': {
      triggers: 'yesterday, ago, last week, in 2020, when/while, before + Past Perfect',
      formulaQuick: 'Past Simple: V2 (did+V1) | Past Cont: was/were+V-ing | Past Perf: had+V3',
      sochPatterns: [
        { hiCue: 'किया / गया / देखा (बीता कार्य)', enStruct: 'Subj + V2 (Negative: didn’t + V1)', exEn: 'We visited Jaipur last winter.', exHi: 'हम पिछली सर्दी में जयपुर गए थे।' },
        { hiCue: 'कर चुका था (दो घटनाओं में पहले)', enStruct: 'had + V3 before Past Simple (V2)', exEn: 'The train had left before we reached.', exHi: 'हमारे पहुँचने से पहले ट्रेन जा चुकी थी।' }
      ]
    },
    'ch-29-future-forms': {
      triggers: 'tomorrow, soon, next week, by Friday (will have V3)',
      formulaQuick: 'will + V1 | am/is/are + going to + V1 | will be + V-ing | will have + V3',
      sochPatterns: [
        { hiCue: 'गा / गे / गी (सामान्य भविष्य)', enStruct: 'Subj + will + V1', exEn: 'I will call you tomorrow.', exHi: 'मैं तुम्हें कल फ़ोन करूँगा।' },
        { hiCue: 'पक्का इरादा / योजना बना चुके', enStruct: 'be going to + V1', exEn: 'She is going to start a course next week.', exHi: 'वह अगले सप्ताह एक कोर्स शुरू करने वाली है।' }
      ]
    },
    'ch-30-tense-contrast': {
      triggers: 'Present Perfect (unplaced past) vs Past Simple (yesterday/ago/year)',
      formulaQuick: 'Specific past time ("yesterday/in 2021") → ALWAYS Past Simple V2 (never has/have V3)',
      sochPatterns: [
        { hiCue: 'कल / पिछले साल देखा (निश्चित भूतकाल)', enStruct: 'Past Simple (V2) — never Present Perfect!', exEn: 'I saw him yesterday. (NOT have seen yesterday)', exHi: 'मैंने उसे कल देखा था।' }
      ],
      extraTable: {
        title: { en: 'Present Perfect vs Past Simple Contrast', hi: 'Present Perfect बनाम Past Simple' },
        headers: ['Case', 'Correct Tense', 'Wrong Example'],
        rows: [
          ['Time mentioned (yesterday, last week)', 'Past Simple (I finished it yesterday.)', 'I have finished it yesterday. ❌'],
          ['Time NOT mentioned / result now', 'Present Perfect (I have finished it.)', 'Unfinished feel when result matters now']
        ]
      }
    },
    'ch-31-negatives-questions': {
      triggers: 'don’t/doesn’t/didn’t + V1 | Auxiliary inversion | Question Tags',
      formulaQuick: 'Positive Statement → Negative Tag | Negative Statement → Positive Tag',
      sochPatterns: [
        { hiCue: 'है ना? / नहीं क्या? (Question Tag)', enStruct: 'Comma + Aux + Pron? (opposite polarity)', exEn: 'You study daily, don’t you?', exHi: 'आप रोज़ पढ़ते हैं, है ना?' }
      ],
      extraTable: {
        title: { en: 'Special Question Tag Rules', hi: 'Question Tags के विशेष नियम' },
        headers: ['Statement', 'Tag', 'Reason'],
        rows: [
          ['I am ready,', 'aren’t I?', 'Never say amn’t I!'],
          ['Let us practice,', 'shall we?', 'Let’s takes "shall we?"'],
          ['He hardly ever fails,', 'does he?', 'Hardly/never is negative → Positive tag']
        ]
      }
    },
    'ch-32-non-finite': {
      triggers: 'Finite (changes with I/he/past) vs Non-Finite (to+V1, V-ing, V3 — stays fixed)',
      formulaQuick: 'She WANTS [Finite] to LEARN [Non-Finite] English.',
      sochPatterns: [
        { hiCue: 'पढ़ने के लिए / चाहता है', enStruct: 'Finite Main Verb + Non-Finite (to+V1 / V-ing)', exEn: 'They wanted to win the match.', exHi: 'वे मैच जीतना चाहते थे।' }
      ],
      extraTable: {
        title: { en: 'Finite vs Non-Finite Quick Check', hi: 'सीमित बनाम असीमित क्रिया अंतर' },
        headers: ['Feature', 'Finite Verb', 'Non-Finite Verb'],
        rows: [
          ['Changes with He/They?', 'Yes (reads vs read)', 'No (to read stays "to read")'],
          ['Changes with Past/Present?', 'Yes (read vs will read)', 'No (reading / broken stays same)']
        ]
      }
    },
    'ch-33-gerunds-infinitives': {
      triggers: 'enjoy/avoid/mind + V-ing | want/decide/hope + to+V1',
      formulaQuick: 'Preposition + ALWAYS V-ing (interested IN learning, good AT speaking)',
      sochPatterns: [
        { hiCue: 'सीखने में रुचि / करने से बचना', enStruct: 'Preposition / avoid / enjoy + V-ing', exEn: 'Avoid making careless spelling mistakes.', exHi: 'लापरवाह वर्तनी की गलतियाँ करने से बचें।' }
      ],
      extraTable: {
        title: { en: 'Verb + V-ing vs Verb + to+V1 List', hi: 'Gerund बनाम Infinitive क्रिया सूची' },
        headers: ['Always V-ing (Gerund)', 'Always to + V1 (Infinitive)', 'Stop/Remember Meaning Shift'],
        rows: [
          ['enjoy, avoid, finish, mind, suggest', 'want, decide, hope, plan, agree', 'stop smoking (quit) vs stop to rest (pause to do)'],
          ['Prepositions (in, on, at, for, without)', 'refuse, promise, learn, manage', 'remember locking (past memory) vs remember to lock (duty)']
        ]
      }
    },
    'ch-34-phrasal-verbs': {
      triggers: 'Verb + Particle (look after, give up, put off, turn down, carry on)',
      formulaQuick: 'Phrasal Meaning ≠ Literal Word Meaning (look ≠ watch in "look after" = care for)',
      sochPatterns: [
        { hiCue: 'देखभाल करना / हार मान लेना / टालना', enStruct: 'look after / give up / put off', exEn: 'Never give up when topics seem tough.', exHi: 'विषय कठिन लगें तब भी हार मत मानो।' }
      ],
      extraTable: {
        title: { en: 'High-Frequency Exam Phrasal Verbs', hi: 'परीक्षा के प्रमुख Phrasal Verbs' },
        headers: ['Phrasal Verb', 'Meaning (EN)', 'Meaning (HI)'],
        rows: [
          ['look after / look into', 'take care of / investigate', 'देखभाल करना / जाँच करना'],
          ['put off / call off', 'postpone / cancel', 'टालना / रद्द करना'],
          ['give up / carry on', 'quit / continue', 'हार मानना / जारी रखना']
        ]
      }
    },
    'ch-35-passive-voice': {
      triggers: 'be + V3, by + agent (optional), is/was/has been/will be + V3',
      formulaQuick: 'Active Object → Passive Subject + helping verb (be form) + V3 + (by Agent)',
      sochPatterns: [
        { hiCue: 'कार्य किस पर हुआ (कर्म प्रमुख)', enStruct: 'Object + is/am/are/was/were + V3', exEn: 'English is spoken worldwide.', exHi: 'अंग्रेज़ी दुनिया भर में बोली जाती है।' }
      ]
    },
    'ch-36-reported-speech': {
      triggers: 'said that, told me, asked if/whether, backshift (now→then, today→that day)',
      formulaQuick: 'Reporting Verb Past (said/told) → Shift Tense 1 Step Back + Shift Pronouns/Time',
      sochPatterns: [
        { hiCue: 'उसने कहा कि वह ... था', enStruct: 'He said that he + Past verb', exEn: 'He said that he was busy then.', exHi: 'उसने कहा कि वह तब व्यस्त था।' }
      ]
    },
    'ch-37-conditionals': {
      triggers: 'Zero (facts), 1st (If V1 → will), 2nd (If V2/were → would), 3rd (If had V3 → would have V3)',
      formulaQuick: '1st: If+Pres → will+V1 | 2nd: If+Past → would+V1 | 3rd: If+had+V3 → would have+V3',
      sochPatterns: [
        { hiCue: 'अगर ... होगा तो ... होगा (संभव)', enStruct: 'If + Present Simple, will + V1', exEn: 'If you study, you will succeed.', exHi: 'अगर तुम पढ़ोगे, तो सफल होगे।' },
        { hiCue: 'काश मैं होता (कल्पना)', enStruct: 'If I were..., I would + V1', exEn: 'If I were rich, I would build schools.', exHi: 'अगर मैं अमीर होता, तो स्कूल बनवाता।' }
      ]
    },
    'ch-38-mood-modality': {
      triggers: 'Indicative (fact), Imperative (command), Subjunctive (I wish I were / recommend that he be)',
      formulaQuick: 'Imaginary wish: I wish I WERE (not was) | Formal suggest/insist + that + Subj + V1 bare',
      sochPatterns: [
        { hiCue: 'काश मैं ... होता (काल्पनिक इच्छा)', enStruct: 'If only / I wish + Subject + were', exEn: 'I wish I were more confident in interviews.', exHi: 'काश मैं साक्षात्कार में और अधिक आत्मविश्वासी होता।' }
      ],
      extraTable: {
        title: { en: '3 Grammatical Moods Quick Table', hi: '3 क्रिया भाव (Moods) तुलना' },
        headers: ['Mood', 'Function', 'Example'],
        rows: [
          ['Indicative', 'States facts or asks real questions', 'Water boils at 100°C.'],
          ['Imperative', 'Gives orders or advice', 'Check your spelling twice.'],
          ['Subjunctive', 'Unreal wishes / formal demands', 'It is vital that he attend on time.']
        ]
      }
    },
    'ch-39-comparison': {
      triggers: 'as...as, -er than, more...than, the -est, the most, prefer...to, senior/junior TO',
      formulaQuick: 'Equal: as + adj + as | Latin adj (senior/junior/prefer) + ALWAYS "to" (never "than"!)',
      sochPatterns: [
        { hiCue: 'उतना ही ... जितना', enStruct: 'as + positive degree + as', exEn: 'She is as tall as her sister.', exHi: 'वह अपनी बहन जितनी ही लंबी है।' },
        { hiCue: 'वरिष्ठ / प्राथमिकता देना (to)', enStruct: 'senior / junior / prefer + to', exEn: 'I prefer tea to coffee.', exHi: 'मैं कॉफ़ी से ज़्यादा चाय पसंद करता हूँ।' }
      ],
      extraTable: {
        title: { en: 'Degree Traps (Errors to Avoid)', hi: 'तुलना स्तर की आम गलतियाँ' },
        headers: ['Incorrect ❌', 'Correct ✓', 'Rule'],
        rows: [
          ['more better ❌ / most fastest ❌', 'much better ✓ / fastest ✓', 'Never use double comparative/superlative'],
          ['senior than me ❌', 'senior to me ✓', 'senior, junior, superior, inferior take "to"'],
          ['prefer tea than coffee ❌', 'prefer tea to coffee ✓', '"Prefer A to B" is fixed']
        ]
      }
    },
    'ch-56-hindi-errors': {
      triggers: 'cousin brother ❌, return back ❌, discuss about ❌, I am having ❌, one of my friend ❌',
      formulaQuick: 'Check: Redundant words (return back), Wrong Preposition (discuss about), Stative -ing',
      sochPatterns: [
        { hiCue: 'मेरा चचेरा भाई (केवल cousin)', enStruct: 'cousin (NO brother/sister)', exEn: 'He is my cousin.', exHi: 'वह मेरा चचेरा भाई है।' },
        { hiCue: 'वापस लौटना (केवल return)', enStruct: 'return (NO back)', exEn: 'When will you return home?', exHi: 'तुम घर वापस कब आओगे?' }
      ]
    },
    'ch-01-how-to-use': {
      triggers: 'Listen → Speak → Read → Write, Daily 15-min habit, EN + हिंदी bridge',
      formulaQuick: 'Rule → 3 Examples → Micro-Check → 5-Min Revision',
      sochPatterns: [
        { hiCue: 'अंग्रेज़ी को रटना नहीं, समझकर बोलना', enStruct: 'Understand Pattern → Speak Aloud', exEn: 'I practice English for fifteen minutes daily.', exHi: 'मैं रोज़ 15 मिनट अंग्रेज़ी का अभ्यास करता हूँ।' }
      ],
      extraTable: {
        title: { en: '4-Step Daily Study Loop', hi: 'दैनिक अध्ययन के 4 आसान चरण' },
        headers: ['Step', 'Action', 'Time', 'Goal'],
        rows: [
          ['1. Glance', 'Read 60-Second Card & ELI5', '1 min', 'Clear big picture'],
          ['2. Pattern', 'Tap Formula Builder & Charts', '4 min', 'See structure live'],
          ['3. Speak', 'Play Audio & repeat aloud', '5 min', 'Build fluency'],
          ['4. Check', 'Complete Micro-Check & Quiz', '5 min', 'Lock memory']
        ]
      }
    },
    'ch-02-alphabet': {
      triggers: '26 letters, Capital (A–Z) vs Small (a–z), Names vs Sounds',
      formulaQuick: 'Sentence Start + Proper Names + "I" → ALWAYS Capital Letter',
      sochPatterns: [
        { hiCue: 'वाक्य का पहला अक्षर और नाम', enStruct: 'Capital Letter (A–Z)', exEn: 'Riya and I live in Jaipur.', exHi: 'रिया और मैं जयपुर में रहते हैं।' }
      ],
      extraTable: {
        title: { en: 'Capital Letter Quick Guide', hi: 'बड़े अक्षरों (Capital) का नियम' },
        headers: ['Use Case', 'Example ✓', 'Wrong ❌'],
        rows: [
          ['First word of sentence', 'She reads books.', 'she reads books.'],
          ['Pronoun "I"', 'Ravi and I are friends.', 'Ravi and i are friends.'],
          ['Days, Months & Cities', 'Monday, June, Delhi', 'monday, june, delhi']
        ]
      }
    },
    'ch-03-vowels-consonants': {
      triggers: 'Vowels: a, e, i, o, u (5 letters → ~20 sounds) | Consonants: 21 letters',
      formulaQuick: 'Every English syllable needs at least ONE vowel sound (a/e/i/o/u/y)',
      sochPatterns: [
        { hiCue: 'स्वर अक्षर व "y" की विशेष भूमिका', enStruct: 'a, e, i, o, u (+ y in sky/happy)', exEn: 'The sky is blue and sunny.', exHi: 'आसमान नीला और धूप वाला है।' }
      ],
      extraTable: {
        title: { en: 'Short vs Long Vowel Sounds', hi: 'लघु और दीर्घ स्वर ध्वनियाँ' },
        headers: ['Letter', 'Short Sound', 'Long Sound', 'Hindi Contrast'],
        rows: [
          ['a', 'cat (कैट)', 'cake (केक)', 'ऐ बनाम ए'],
          ['e', 'bed (बेड)', 'see (सी)', 'ए बनाम ई'],
          ['i', 'sit (सिट)', 'kite (काइट)', 'इ बनाम आइ'],
          ['o', 'hot (हॉट)', 'boat (बोट)', 'ऑ बनाम ओ'],
          ['u', 'cup (कप)', 'cute (क्यूट)', 'अ बनाम यू']
        ]
      }
    },
    'ch-04-sounds-pronunciation': {
      triggers: 'sh/ch/th/ph digraphs, silent letters (k/w/b/h), ship vs sheep',
      formulaQuick: 'Listen to SOUND, not just spelling! (knight → /naɪt/, phone → /fəʊn/)',
      sochPatterns: [
        { hiCue: 'मूक अक्षर (silent letter) न बोलें', enStruct: 'know → no, honest → onest', exEn: 'I know the honest truth.', exHi: 'मैं ईमानदार सच जानता हूँ।' }
      ],
      extraTable: {
        title: { en: 'Common Minimal Pairs for Indian Learners', hi: 'समान ध्वनि वाले शब्द जोड़े' },
        headers: ['Pair', 'Meaning 1', 'Meaning 2', 'Tip'],
        rows: [
          ['ship / sheep', 'जहाज़ (छोटा इ)', 'भेड़ (लंबा ई)', 'Stretch "ee"'],
          ['live / leave', 'रहना (छोटा इ)', 'छोड़ना (लंबा ई)', 'Hold vowel longer'],
          ['vet / vest / west', 'पशु चिकित्सक', 'बनियान / पश्चिम', 'Upper teeth touch lip for V']
        ]
      }
    },
    'ch-05-words-word-classes': {
      triggers: '8 Parts of Speech: Noun, Pronoun, Verb, Adj, Adv, Prep, Conj, Interj',
      formulaQuick: 'Same word can change class by job! ("fast" train = Adj | run "fast" = Adv)',
      sochPatterns: [
        { hiCue: 'शब्द का काम देखकर श्रेणी पहचानें', enStruct: 'Function in sentence = Word Class', exEn: 'Water (N) the plants with clean water (N).', exHi: 'पौधों को साफ़ पानी से सींचें।' }
      ],
      extraTable: {
        title: { en: '8 Word Classes in 1 Glance', hi: 'शब्द-वर्ग एक नज़र में' },
        headers: ['Class', 'Job (क्या काम?)', 'Example'],
        rows: [
          ['Noun / Pronoun', 'Name or stand-in for name', 'Riya / she, book / it'],
          ['Verb', 'Action or state', 'write, run, is, seem'],
          ['Adjective / Adverb', 'Describe noun / verb', 'smart boy / runs fast'],
          ['Prep / Conj / Interj', 'Link / join / express emotion', 'in, on / and, but / Wow!']
        ]
      }
    },
    'ch-06-what-is-sentence': {
      triggers: 'Subject + Finite Verb + Complete Sense + Capital start + End mark (. ? !)',
      formulaQuick: 'Sentence = Subject + Verb + Complete Thought (Fragment ≠ Sentence)',
      sochPatterns: [
        { hiCue: 'अधूरा विचार वाक्य नहीं होता', enStruct: 'Add Subject + Verb for complete sense', exEn: 'In the morning ❌ → I walk in the morning ✓', exHi: 'केवल "सुबह में" वाक्य नहीं है; कर्ता व क्रिया जोड़ें।' }
      ],
      extraTable: {
        title: { en: 'Fragment vs Complete Sentence', hi: 'अधूरा अंश बनाम पूर्ण वाक्य' },
        headers: ['Fragment ❌', 'Complete Sentence ✓', 'What Was Missing?'],
        rows: [
          ['Running fast.', 'The boy is running fast.', 'Subject + helping verb'],
          ['Because I was tired.', 'I slept early because I was tired.', 'Main clause'],
          ['Books on the table.', 'The books are on the table.', 'Verb (are)']
        ]
      }
    },
    'ch-07-basic-sentence-building': {
      triggers: 'SV (Birds fly), SVO (She reads books), Hindi SOV → English SVO',
      formulaQuick: 'Hindi (S + O + V) → English ALWAYS (S + V + O)',
      sochPatterns: [
        { hiCue: 'मैं (S) आम (O) खाता हूँ (V)', enStruct: 'I (S) eat (V) mangoes (O)', exEn: 'She writes clear notes daily.', exHi: 'वह रोज़ साफ़ नोट्स लिखती है।' }
      ],
      extraTable: {
        title: { en: 'Hindi SOV → English SVO Flip Chart', hi: 'हिंदी से अंग्रेज़ी शब्द-क्रम बदलाव' },
        headers: ['Hindi Order (S-O-V)', 'English Order (S-V-O)', 'Key Tip'],
        rows: [
          ['राम किताब पढ़ता है।', 'Ram reads a book.', 'Move verb right after subject'],
          ['हम क्रिकेट खेल रहे हैं।', 'We are playing cricket.', 'Helper + Verb stay together'],
          ['उसने दरवाज़ा बंद किया।', 'He closed the door.', 'Object goes after verb']
        ]
      }
    },
    'ch-08-nouns': {
      triggers: 'Proper, Common, Collective, Abstract, Material, Countable vs Uncountable',
      formulaQuick: 'Uncountable (advice, luggage, information, news) → ALWAYS Singular verb, NO "s", NO "a/an"',
      sochPatterns: [
        { hiCue: 'सलाह / जानकारी / सामान (अगणनीय)', enStruct: 'a piece of advice / information (NO advices)', exEn: 'She gave me good advice.', exHi: 'उसने मुझे अच्छी सलाह दी।' }
      ],
      extraTable: {
        title: { en: 'Top Exam Noun Traps', hi: 'संज्ञा की सबसे आम परीक्षा गलतियाँ' },
        headers: ['Wrong ❌', 'Correct ✓', 'Why?'],
        rows: [
          ['informations / advices / luggages', 'information / advice / luggage', 'Uncountable nouns take no -s'],
          ['The news are good.', 'The news is good.', 'Looks plural, acts singular'],
          ['sceneries / furnitures', 'scenery / furniture', 'Use "pieces of furniture"']
        ]
      }
    },
    'ch-40-phrases': {
      triggers: 'NP (the tall boy), VP (has been working), PP (in the park), AdjP, AdvP — NO Subject+Verb',
      formulaQuick: 'Phrase = Group of words with Head word, NO own finite Subject+Verb',
      sochPatterns: [
        { hiCue: 'शब्द समूह जिसमें कर्ता+क्रिया न हो', enStruct: 'Phrase acts as one single unit', exEn: 'The girl in the blue dress smiled.', exHi: 'नीली ड्रेस वाली लड़की मुस्कुराई।' }
      ],
      extraTable: {
        title: { en: '5 Phrase Types at a Glance', hi: '5 प्रकार के वाक्यांश' },
        headers: ['Phrase', 'Head Word', 'Example'],
        rows: [
          ['Noun Phrase (NP)', 'Noun', 'a very honest student'],
          ['Verb Phrase (VP)', 'Main Verb', 'will have finished'],
          ['Prepositional (PP)', 'Preposition', 'under the banyan tree'],
          ['Adjective / Adverb', 'Adj / Adv', 'extremely proud / quite fast']
        ]
      }
    },
    'ch-41-clauses-intro': {
      triggers: 'Independent (stands alone) vs Dependent (starts with because/when/who/if/that)',
      formulaQuick: 'Clause = MUST have its own Subject + Finite Verb',
      sochPatterns: [
        { hiCue: 'अधूरा कारण/समय उपवाक्य अकेला नहीं लिखें', enStruct: 'Dependent + Main Clause', exEn: 'When the bell rang, students stood up.', exHi: 'जब घंटी बजी, छात्र खड़े हो गए।' }
      ],
      extraTable: {
        title: { en: 'Phrase vs Clause Contrast', hi: 'वाक्यांश बनाम उपवाक्य' },
        headers: ['Feature', 'Phrase', 'Clause'],
        rows: [
          ['Has Subject + Finite Verb?', 'NO', 'YES'],
          ['Can stand alone?', 'Never', 'Independent Clause: YES'],
          ['Example', 'after the exam', 'after the exam ended']
        ]
      }
    },
    'ch-42-noun-clauses': {
      triggers: 'that, what, whether, if, who, why, how — answers "WHAT?"',
      formulaQuick: 'Ask "WHAT?" to the verb → the clause answering it is a Noun Clause',
      sochPatterns: [
        { hiCue: 'मुझे पता है कि वह ईमानदार है', enStruct: 'I know that + S + V', exEn: 'What you said is completely true.', exHi: 'तुमने जो कहा वह बिल्कुल सच है।' }
      ],
      extraTable: {
        title: { en: 'Noun Clause Jobs in a Sentence', hi: 'वाक्य में संज्ञा उपवाक्य की भूमिका' },
        headers: ['Role', 'Example', 'Question Test'],
        rows: [
          ['Subject', 'That she won surprised everyone.', 'What surprised everyone?'],
          ['Object', 'He explained how the circuit works.', 'Explained what?'],
          ['Complement', 'The truth is that practice pays.', 'Truth is what?']
        ]
      }
    },
    'ch-43-relative-clauses': {
      triggers: 'who (person), whom (object), whose (possession), which (thing), that',
      formulaQuick: 'Defining (NO comma, essential info) | Non-defining (COMMA, extra info, NO "that")',
      sochPatterns: [
        { hiCue: 'वह लड़का जिसने प्रथम स्थान पाया', enStruct: 'The boy who won first prize', exEn: 'This is the book that helped me most.', exHi: 'यह वही किताब है जिसने मेरी सबसे ज़्यादा मदद की।' }
      ],
      extraTable: {
        title: { en: 'Relative Pronoun Picker', hi: 'सही संबंधवाचक सर्वनाम चुनें' },
        headers: ['Refers To', 'Subject', 'Object', 'Possession'],
        rows: [
          ['Person', 'who / that', 'whom / who', 'whose'],
          ['Thing / Animal', 'which / that', 'which / that', 'whose / of which']
        ]
      }
    },
    'ch-44-adverbial-clauses': {
      triggers: 'Time (when/while), Reason (because/since), Contrast (although), Condition (if/unless)',
      formulaQuick: 'Adverbial clause first → put COMMA | Never pair "Although" with "but"!',
      sochPatterns: [
        { hiCue: 'हालाँकि ... फिर भी (but नहीं, comma/yet लगाएँ)', enStruct: 'Although + S + V, S + V', exEn: 'Although it rained, the match continued.', exHi: 'हालाँकि बारिश हुई, मैच जारी रहा।' }
      ],
      extraTable: {
        title: { en: 'Adverbial Connector Map', hi: 'क्रियाविशेषण संयोजक तालिका' },
        headers: ['Meaning', 'Connectors', 'Trap to Avoid'],
        rows: [
          ['Time', 'when, while, before, until', 'No "will" after time words'],
          ['Contrast', 'although, though, even though', 'NEVER write "although ... but"'],
          ['Reason', 'because, since, as', 'Avoid "because ... so"']
        ]
      }
    },
    'ch-45-reduced-clauses': {
      triggers: 'V-ing (active), V3 (passive), having + V3 (earlier action)',
      formulaQuick: 'Drop "who/which + be": "The boy [who is] reading" → "The boy reading"',
      sochPatterns: [
        { hiCue: 'अपना काम पूरा करके वह घर गया', enStruct: 'Having + V3, S + V2', exEn: 'Having finished his work, he went home.', exHi: 'अपना काम समाप्त करके वह घर चला गया।' }
      ],
      extraTable: {
        title: { en: 'Full Clause → Reduced Clause', hi: 'पूर्ण से संक्षिप्त उपवाक्य' },
        headers: ['Full Clause', 'Reduced Form', 'Voice'],
        rows: [
          ['Students who study daily', 'Students studying daily', 'Active (V-ing)'],
          ['Notes which were written clearly', 'Notes written clearly', 'Passive (V3)'],
          ['After she had won the medal', 'Having won the medal', 'Perfect active']
        ]
      }
    },
    'ch-46-coordination-subordination': {
      triggers: 'FANBOYS (for, and, nor, but, or, yet, so) vs Subordinators (because, although, if)',
      formulaQuick: 'Equal ideas → Coordinating (FANBOYS) | Unequal/dependent → Subordinating',
      sochPatterns: [
        { hiCue: 'तेज़ हवा चली इसलिए हमने खिड़कियाँ बंद कीं', enStruct: 'Clause 1, so Clause 2', exEn: 'She practiced daily, yet she stayed humble.', exHi: 'उसने रोज़ अभ्यास किया, फिर भी वह विनम्र रही।' }
      ],
      extraTable: {
        title: { en: 'FANBOYS Memory Chart', hi: 'FANBOYS संयोजक ट्रिक' },
        headers: ['Letter', 'Word', 'Meaning (हिंदी)', 'Example'],
        rows: [
          ['F / A', 'For / And', 'क्योंकि / और', 'Tired, for he walked far.'],
          ['N / B', 'Nor / But', 'न ही / लेकिन', 'Small, but very strong.'],
          ['O / Y / S', 'Or / Yet / So', 'या / फिर भी / इसलिए', 'Study hard, so you pass.']
        ]
      }
    },
    'ch-47-sentence-transformation': {
      triggers: 'too...to ↔ so...that, Simple ↔ Compound ↔ Complex, Active ↔ Passive, Degree',
      formulaQuick: 'Change FORM/STRUCTURE, NEVER change the original MEANING!',
      sochPatterns: [
        { hiCue: 'इतना ... कि नहीं कर सकता', enStruct: 'too + adj + to + V1 ↔ so + adj + that + can/could not', exEn: 'He is too weak to run. ↔ He is so weak that he cannot run.', exHi: 'वह इतना कमज़ोर है कि दौड़ नहीं सकता।' }
      ],
      extraTable: {
        title: { en: 'High-Frequency Exam Transformations', hi: 'परीक्षा के प्रमुख वाक्य रूपांतरण' },
        headers: ['Pattern A', 'Equivalent Pattern B'],
        rows: [
          ['too tired to walk', 'so tired that he cannot walk'],
          ['In spite of rain (Simple)', 'Although it rained (Complex)'],
          ['Hardly had I left when...', 'As soon as I left, ...']
        ]
      }
    },
    'ch-48-ellipsis-emphasis': {
      triggers: 'So do I / Neither do I, Clefts (It was Riya who...), Inversion (Never have I...)',
      formulaQuick: 'Negative adverb FIRST (Never / Seldom / Not only) → Aux + Subject + Verb!',
      sochPatterns: [
        { hiCue: 'ऐसा मैंने कभी नहीं देखा (ज़ोर देने के लिए)', enStruct: 'Never have I + V3', exEn: 'It was her courage that inspired us.', exHi: 'यह उसका साहस ही था जिसने हमें प्रेरित किया।' }
      ],
      extraTable: {
        title: { en: 'Emphasis & Inversion Formulas', hi: 'बल और व्युत्क्रमण सूत्र' },
        headers: ['Device', 'Formula', 'Example'],
        rows: [
          ['It-Cleft', 'It is/was + Focus + who/that...', 'It was Ravi who called.'],
          ['Do-support', 'do/does/did + V1', 'I DO appreciate your help.'],
          ['Inversion', 'Never/Hardly + Aux + Subj + V', 'Seldom does she complain.']
        ]
      }
    },
    'ch-49-parallelism-modifiers': {
      triggers: 'Both A and B, Either A or B, Not only A but also B, Dangling modifier check',
      formulaQuick: 'Match GRAMMAR FORM on both sides (reading, writing, AND speaking — NOT "to speak"!)',
      sochPatterns: [
        { hiCue: 'सूची में सभी क्रियाओं का रूप एक जैसा रखें', enStruct: 'V-ing, V-ing, and V-ing', exEn: 'Walking home, I saw a rainbow.', exHi: 'घर चलते समय मैंने इंद्रधनुष देखा।' }
      ],
      extraTable: {
        title: { en: 'Faulty vs Clean Parallelism', hi: 'गलत बनाम सही समांतरता' },
        headers: ['Incorrect ❌', 'Correct ✓', 'Reason'],
        rows: [
          ['likes reading, singing and to dance', 'likes reading, singing and dancing', 'Keep all gerunds'],
          ['Walking fast, the gate opened.', 'Walking fast, he opened the gate.', 'Gate cannot walk!']
        ]
      }
    },
    'ch-50-punctuation': {
      triggers: 'Oxford comma, Apostrophe (it\'s vs its), Semicolon (;), Colon (:), Quotation marks',
      formulaQuick: "it's = it is (contraction) | its = belonging to it (possessive, NO apostrophe!)",
      sochPatterns: [
        { hiCue: 'दो जुड़े हुए पूर्ण वाक्यों के बीच अर्धविराम (;)', enStruct: 'Independent Clause ; Independent Clause', exEn: 'Work hard; success will follow.', exHi: 'कड़ी मेहनत करो; सफलता अवश्य मिलेगी।' }
      ],
      extraTable: {
        title: { en: 'Apostrophe & Comma Trap Fixes', hi: 'विराम चिह्न आम गलतियाँ' },
        headers: ['Wrong ❌', 'Correct ✓', 'Rule'],
        rows: [
          ["The dog wagged it's tail.", 'The dog wagged its tail.', 'Possessive "its" takes no apostrophe'],
          ['Bring pen notebook and scale.', 'Bring a pen, notebook, and scale.', 'Use commas between list items'],
          ['She asked, where are you.', 'She asked, "Where are you?"', 'Direct speech takes quotes & capital']
        ]
      }
    },
    'ch-51-morphology': {
      triggers: 'Prefix (un-, re-, dis-, pre-), Root (spect, port, dict, bio), Suffix (-tion, -ment, -ful)',
      formulaQuick: 'Prefix changes MEANING | Suffix changes WORD CLASS (happy → happiness → happily)',
      sochPatterns: [
        { hiCue: 'एक मूल शब्द से कई नए शब्द बनाना', enStruct: 'Prefix + Root + Suffix', exEn: 'un + comfort + able = uncomfortable', exHi: 'मूल शब्द से संज्ञा, विशेषण व क्रिया-विशेषण बनता है।' }
      ],
      extraTable: {
        title: { en: 'Common Suffix Class Changers', hi: 'प्रत्यय से शब्द-वर्ग बदलाव' },
        headers: ['Suffix', 'Turns Into', 'Examples'],
        rows: [
          ['-tion / -ment / -ness', 'Noun', 'education, development, kindness'],
          ['-ful / -ous / -able', 'Adjective', 'helpful, curious, reliable'],
          ['-ly', 'Adverb', 'quickly, honestly, clearly']
        ]
      }
    },
    'ch-52-spelling': {
      triggers: 'i before e except after c, silent letters, double consonants (run → running)',
      formulaQuick: 'CVC 1-syllable word + vowel suffix → Double last letter (stop → stopped)',
      sochPatterns: [
        { hiCue: 'अंतिम "y" से पहले व्यंजन हो तो "ies"', enStruct: 'study → studies / studied (play → played)', exEn: 'She received the prize with belief.', exHi: 'उसने विश्वास के साथ पुरस्कार प्राप्त किया।' }
      ],
      extraTable: {
        title: { en: 'Top 6 Misspelled Exam Words', hi: 'परीक्षा में सबसे ज़्यादा गलत लिखी जाने वाली वर्तनियाँ' },
        headers: ['Correct Spelling ✓', 'Common Wrong ❌', 'Memory Cue'],
        rows: [
          ['believe / receive', 'beleive / recieve', 'i before e except after c'],
          ['separate', 'seperate', 'There is "a rat" in separate'],
          ['necessary', 'neccessary', '1 Collar, 2 Sleeves (1 c, 2 s)'],
          ['accommodation', 'acomodation', '2 c, 2 m']
        ]
      }
    },
    'ch-53-countability-np': {
      triggers: 'a piece of, a loaf of, Head Noun agreement (The quality of these apples IS good)',
      formulaQuick: 'In "NP1 + of + NP2", verb agrees with HEAD NOUN (NP1), NOT the closer noun!',
      sochPatterns: [
        { hiCue: 'एक सलाह / दो रोटी / थोड़ा सामान', enStruct: 'a piece of advice / two loaves of bread', exEn: 'The color of these flowers is bright.', exHi: 'इन फूलों का रंग चमकीला है (verb matches "color").' }
      ],
      extraTable: {
        title: { en: 'Complex Noun Phrase Head Test', hi: 'जटिल संज्ञा वाक्यांश में मुख्य शब्द' },
        headers: ['Sentence', 'Head Noun', 'Verb'],
        rows: [
          ['The bouquet of roses is fresh.', 'bouquet (singular)', 'is'],
          ['The list of items was long.', 'list (singular)', 'was'],
          ['Several boxes of juice are here.', 'boxes (plural)', 'are']
        ]
      }
    },
    'ch-54-collocations': {
      triggers: 'make a mistake, do homework, take a photo, heavy rain (NOT strong rain)',
      formulaQuick: 'MAKE = create/produce | DO = perform task/duty | HEAVY = rain/traffic',
      sochPatterns: [
        { hiCue: 'गलती करना / होमवर्क करना (सही जोड़ी)', enStruct: 'make a mistake / do homework', exEn: 'We got stuck in heavy traffic.', exHi: 'हम भारी ट्रैफिक में फँस गए।' }
      ],
      extraTable: {
        title: { en: 'Make vs Do vs Take Quick Matrix', hi: 'Make, Do व Take के सही संयोजन' },
        headers: ['Verb', 'Natural Collocations ✓', 'Avoid ❌'],
        rows: [
          ['MAKE', 'mistake, decision, promise, effort', 'do a mistake'],
          ['DO', 'homework, exercise, business, favour', 'make homework'],
          ['TAKE', 'photo, break, risk, responsibility', 'give a photo']
        ]
      }
    },
    'ch-55-idioms': {
      triggers: 'piece of cake, break the ice, once in a blue moon, burn the midnight oil',
      formulaQuick: 'Idiom meaning ≠ word-by-word translation! Learn phrase + situation together.',
      sochPatterns: [
        { hiCue: 'मुहावरों का सीधा शब्दशः अनुवाद न करें', enStruct: 'Whole Fixed Expression = One Meaning', exEn: 'With daily study, grammar is a piece of cake.', exHi: 'रोज़ अभ्यास से व्याकरण बहुत आसान हो जाता है।' }
      ],
      extraTable: {
        title: { en: 'Fixed Idioms — Never Change Words', hi: 'स्थिर मुहावरे (शब्द न बदलें)' },
        headers: ['Idiom', 'Meaning (EN)', 'Hindi Equivalent'],
        rows: [
          ['A blessing in disguise', 'Good hidden inside bad', 'मुसीबत में छिपा वरदान'],
          ['Call it a day', 'Stop working for today', 'आज का काम बंद करना'],
          ['On cloud nine', 'Extremely happy', 'सातवें आसमान पर']
        ]
      }
    },
    'ch-57-editing': {
      triggers: '5-Pass Proofread: Subject-Verb → Tense → Articles → Prepositions → Punctuation',
      formulaQuick: 'Read slowly in 2 passes: (1) Meaning & Flow (2) Grammar Checklist',
      sochPatterns: [
        { hiCue: 'अपनी कॉपी/ईमेल भेजने से पहले 5 सेकंड की जाँच', enStruct: 'Check: S-V, Tense, a/an/the, Prep, Caps', exEn: 'She didn\'t go (NOT didn\'t went).', exHi: 'संपादन करते समय हर वाक्य में सहायक क्रिया + रूप जाँचें।' }
      ],
      extraTable: {
        title: { en: '5-Point Proofreading Checklist', hi: 'प्रूफ़रीडिंग के 5 नियम' },
        headers: ['Pass', 'What to Scan', 'Quick Catch'],
        rows: [
          ['1', 'Subject–Verb', 'He go → He goes'],
          ['2', 'Tense Shift', 'Past story jumping to present'],
          ['3', 'Articles & Plural', 'an university → a university'],
          ['4', 'Prepositions', 'married with → married to'],
          ['5', 'Spelling / Caps', 'recieve → receive, i → I']
        ]
      }
    },
    'ch-58-practical-writing': {
      triggers: 'Formal Email, Leave Application, Notice, Yours faithfully (no name) vs Yours sincerely (name)',
      formulaQuick: 'Subject Line → Salutation → Purpose (Para 1) → Details (Para 2) → Action/Close',
      sochPatterns: [
        { hiCue: 'नाम मालूम हो तो sincerely, न मालूम हो तो faithfully', enStruct: 'Dear Mr. Rao → Yours sincerely', exEn: 'Please find the attached leave application.', exHi: 'कृपया संलग्न अवकाश प्रार्थना-पत्र देखें।' }
      ],
      extraTable: {
        title: { en: 'Email / Letter Closing Rule', hi: 'पत्र समाप्ति नियम' },
        headers: ['Salutation', 'Sign-Off', 'Tone'],
        rows: [
          ['Dear Sir / Madam', 'Yours faithfully', 'Formal (unknown name)'],
          ['Dear Dr. Verma', 'Yours sincerely', 'Formal (known name)'],
          ['Hi Ananya', 'Best wishes / Take care', 'Friendly / informal']
        ]
      }
    },
    'ch-59-academic-grammar': {
      triggers: 'Nominalisation, Hedging (may/appears to), Objective tone, Passive in methods',
      formulaQuick: 'Academic Style = Avoid "I think / gonna / very big" → Use "Evidence suggests / significant"',
      sochPatterns: [
        { hiCue: 'शोध/निबंध में विनम्र व निष्पक्ष भाषा', enStruct: 'It appears that / Research indicates', exEn: 'The results suggest a steady improvement.', exHi: 'परिणाम निरंतर सुधार का संकेत देते हैं।' }
      ],
      extraTable: {
        title: { en: 'Informal vs Academic Upgrade', hi: 'सामान्य से शैक्षणिक अंग्रेज़ी' },
        headers: ['Informal ❌', 'Academic ✓'],
        rows: [
          ['a lot of people think', 'numerous scholars argue'],
          ['showed a big rise', 'demonstrated a significant increase'],
          ['can\'t find out', 'could not determine']
        ]
      }
    },
    'ch-60-style-register': {
      triggers: 'Formal (Board/Interview) · Neutral (Email) · Informal (Friends) · Frozen (Legal)',
      formulaQuick: 'Match TONE to Audience: Friend ("Give me a hand") vs Boss ("Could you assist me?")',
      sochPatterns: [
        { hiCue: 'सामने वाले व्यक्ति के अनुसार भाषा का स्तर बदलें', enStruct: 'Casual → Polite → Formal', exEn: 'Would you mind repeating that? (Polite)', exHi: 'क्या आप इसे कृपया दोहरा सकते हैं?' }
      ],
      extraTable: {
        title: { en: 'Tone Switcher Ladder', hi: 'औपचारिकता के 3 स्तर' },
        headers: ['Casual (Friend)', 'Neutral (Colleague)', 'Formal (Boss/Interview)'],
        rows: [
          ['Send me the file.', 'Please share the file.', 'Could you please forward the report?'],
          ['Sorry I\'m late.', 'Apologies for the delay.', 'I sincerely apologize for being delayed.']
        ]
      }
    },
    'ch-61-descriptive-prescriptive': {
      triggers: 'Descriptive (how people actually speak) vs Prescriptive (strict textbook rules)',
      formulaQuick: 'Exams follow Standard/Prescriptive | Real-world linguistics studies Descriptive usage',
      sochPatterns: [
        { hiCue: 'भाषा बदलती है — बोलचाल बनाम परीक्षा नियम', enStruct: 'Standard Exam Form vs Everyday Speech', exEn: 'Whom did you call? (Formal) vs Who did you call? (Natural)', exHi: 'परीक्षा में मानक रूप और विश्लेषण में दोनों देखें।' }
      ],
      extraTable: {
        title: { en: 'Descriptive vs Prescriptive', hi: 'वर्णनात्मक बनाम निर्देशात्मक तुलना' },
        headers: ['Aspect', 'Descriptive', 'Prescriptive'],
        rows: [
          ['Goal', 'Record actual usage', 'Enforce standard rules'],
          ['Question', 'What do speakers say?', 'What should speakers say?']
        ]
      }
    },
    'ch-62-traditional-modern': {
      triggers: 'Traditional (8 Latin-based parts) vs Modern (Determiner separated, Phrase heads, CamGEL)',
      formulaQuick: 'Traditional focuses on labels; Modern focuses on distribution, form & function tests',
      sochPatterns: [
        { hiCue: 'आधुनिक व्याकरण में "the/my" को Determiner कहते हैं', enStruct: 'Determiner ≠ Adjective in Modern Syntax', exEn: 'A red car: "a" is Determiner, "red" is Adjective.', exHi: '"a/the/my" संज्ञा की निश्चितता बताते हैं, गुण नहीं।' }
      ]
    },
    'ch-63-morphology-depth': {
      triggers: 'Morpheme (free/bound), Allomorphs (-s → /s/, /z/, /ɪz/), Derivational vs Inflectional',
      formulaQuick: 'Inflectional keeps class (walk→walked) | Derivational often changes class (teach→teacher)',
      sochPatterns: [
        { hiCue: 'अर्थ की सबसे छोटी इकाई = Morpheme', enStruct: 'cats = cat (free) + -s (bound plural)', exEn: 'Unbelievable = un + believe + able (3 morphemes).', exHi: 'हर शब्द को सार्थक टुकड़ों में तोड़कर समझें।' }
      ]
    },
    'ch-64-syntax-depth': {
      triggers: 'Constituency tests (substitution, movement, clefting), X-Bar / Tree Diagrams, Recursion',
      formulaQuick: 'If a group moves/replaces as ONE unit, it is a Constituent (NP/VP/PP).',
      sochPatterns: [
        { hiCue: 'वाक्य की गहरी परत (ट्री स्ट्रक्चर) से द्विअर्थकता हटाएँ', enStruct: 'S → NP + VP | Test with #/lab?tab=syntax-tree', exEn: 'She saw the man with a telescope (2 tree structures).', exHi: 'एक ही वाक्य के दो अलग संरचनात्मक अर्थ हो सकते हैं।' }
      ]
    },
    'ch-65-category-diagnostics': {
      triggers: 'Morphological frames (plurals, -ing) + Syntactic slots (Det + __ + V)',
      formulaQuick: 'Test word class by slot & endings, never guess by dictionary meaning alone!',
      sochPatterns: [
        { hiCue: '"very ___" फ्रेम से विशेषण/क्रियाविशेषण पहचानें', enStruct: 'Det + [Adj] + [N] + [Aux] + [V]', exEn: 'Can fit "very"? → Likely Adj/Adv.', exHi: 'रिक्त स्थान परीक्षण से शब्द-वर्ग की पक्की पहचान करें।' }
      ]
    },
    'ch-66-semantics': {
      triggers: 'Denotation vs Connotation, Polysemy, Homonymy, Entailment, Presupposition',
      formulaQuick: 'Denotation = dictionary fact | Connotation = emotional feeling (slim vs skinny)',
      sochPatterns: [
        { hiCue: 'शाब्दिक अर्थ बनाम भावात्मक अर्थ', enStruct: 'Home (warm feeling) vs House (building)', exEn: '"Bank" = river side OR money office (homonym).', exHi: 'संदर्भ से शब्द का सही अर्थ तय होता है।' }
      ]
    },
    'ch-67-pragmatics': {
      triggers: 'Speech Acts, Grice Maxims, Implicature, Politeness, Deixis (here/now/you)',
      formulaQuick: 'Meaning in context = Sentence Meaning + Speaker Intent + Situation',
      sochPatterns: [
        { hiCue: 'कहे गए शब्दों के पीछे छिपा असली आशय', enStruct: '"It is cold here" → Please close the window', exEn: 'Polite indirect requests soften commands.', exHi: 'शिष्ट अंग्रेज़ी में सीधा आदेश देने की बजाय अनुरोध करें।' }
      ]
    },
    'ch-68-discourse-grammar': {
      triggers: 'Cohesion (pronouns, connectors), Coherence (logical flow), Theme–Rheme (Given → New)',
      formulaQuick: 'Put GIVEN information first (Theme) → NEW information at the end (Rheme)!',
      sochPatterns: [
        { hiCue: 'पैराग्राफ़ के वाक्यों को कड़ी की तरह जोड़ें', enStruct: 'This idea / However / Therefore', exEn: 'Solar power cuts bills. This saving helps rural schools.', exHi: 'पिछले वाक्य के विचार से अगला वाक्य जोड़ें।' }
      ]
    },
    'ch-69-phonetics-phonology': {
      triggers: 'IPA symbols, Place & Manner, Voiced vs Voiceless, Stress-timed rhythm, Intonation',
      formulaQuick: 'Falling intonation (↘) = WH-questions/facts | Rising (↗) = Yes/No questions',
      sochPatterns: [
        { hiCue: 'उच्चारण में सही सिलेबल पर ज़ोर (REcord vs reCORD)', enStruct: 'Noun: stress 1st | Verb: stress 2nd', exEn: 'PREsent (gift) vs preSENT (show).', exHi: 'ज़ोर बदलने से संज्ञा क्रिया बन जाती है।' }
      ]
    },
    'ch-70-world-englishes': {
      triggers: 'British vs American vs Indian English (colour/color, flat/apartment, lift/elevator)',
      formulaQuick: 'Pick ONE spelling variety (UK OR US) and stay consistent in an essay!',
      sochPatterns: [
        { hiCue: 'ब्रिटिश व अमेरिकी वर्तनी में एकरूपता रखें', enStruct: 'UK: colour, centre | US: color, center', exEn: 'UK "lift" = US "elevator".', exHi: 'एक ही लेख में UK व US वर्तनी को आपस में न मिलाएँ।' }
      ]
    },
    'ch-71-historical-english': {
      triggers: 'Old English (450–1100) → Middle (1100–1500) → Early Modern (Shakespeare) → Present',
      formulaQuick: 'English lost heavy case endings and shifted to strict SVO word order.',
      sochPatterns: [
        { hiCue: 'पुरानी अंग्रेज़ी (thou/thee/hath) कैसे आधुनिक बनी', enStruct: 'Old Inflections → Modern Fixed Word Order', exEn: 'thou knowest → you know.', exHi: 'समय के साथ व्याकरण सरल और शब्द-क्रम पर आधारित हुआ।' }
      ]
    },
    'ch-72-corpus-linguistics': {
      triggers: 'Concordance (KWIC), Frequency, Collocation strength (MI score), Register data',
      formulaQuick: 'Real usage data > intuition! Check frequency across spoken vs academic corpora.',
      sochPatterns: [
        { hiCue: 'बड़े टेक्स्ट डेटा (Corpus) से असली पैटर्न खोजें', enStruct: 'Evidence-based Grammar Verification', exEn: 'Compare "different from" vs "different than" frequencies.', exHi: 'सही प्रयोग आँकड़ों और संदर्भ से सिद्ध होता है।' }
      ]
    },
    'ch-73-grammar-frameworks': {
      triggers: 'Generative (Chomsky), Functional (Halliday SFL), Cognitive, Dependency Grammar',
      formulaQuick: 'Generative = mental rules/trees | Functional = how grammar creates social meaning',
      sochPatterns: [
        { hiCue: 'एक ही वाक्य को अलग-अलग सिद्धांतों से देखें', enStruct: 'Form (Chomsky) vs Function (Halliday)', exEn: 'Theme/Rheme explains message packaging.', exHi: 'हर व्याकरण मॉडल भाषा के अलग पहलू को स्पष्ट करता है।' }
      ]
    },
    'ch-74-research-methods': {
      triggers: 'Research Question, Sampling, Ethical Consent, Qualitative vs Quantitative, Triangulation',
      formulaQuick: 'Clear Question → Valid Data → Ethical Design → Replicable Analysis',
      sochPatterns: [
        { hiCue: 'व्याकरण शोध में निष्पक्ष प्रमाण व स्पष्ट विधि', enStruct: 'Hypothesis → Test → Evidence → Conclusion', exEn: 'Combine corpus counts with learner error interviews.', exHi: 'आँकड़े और साक्षात्कार दोनों से संतुलित निष्कर्ष मिलता है।' }
      ]
    },
    'ch-75-analysis-projects': {
      triggers: 'Capstone Error Audit, Discourse Mapping, Mini-Corpus Project, Presentation Rubric',
      formulaQuick: 'Pick Real Text → Tag Clauses/Tenses/Errors → Visualize Chart → Present Solutions',
      sochPatterns: [
        { hiCue: 'सीखे हुए सभी 74 अध्यायों को एक प्रोजेक्ट में जोड़ें', enStruct: 'Audit → Explain Rule → Rewrite Cleanly', exEn: 'Analyze a newspaper editorial for passive voice & connectors.', exHi: 'अख़बार के लेख से वास्तविक व्याकरण विश्लेषण पूरा करें।' }
      ]
    }
  };

  function buildBoost(metaChapters) {
    const map = {};
    (metaChapters || []).forEach((cm) => {
      const sp = SPECIFIC[cm.id] || {};
      const trigList = Array.isArray(cm.keywords) && cm.keywords.length ? cm.keywords.join(', ') : 'Core sentence signals';
      map[cm.id] = {
        triggers: sp.triggers || trigList,
        formulaQuick: sp.formulaQuick || ('Focus: ' + (cm.summaryLine && cm.summaryLine.en ? cm.summaryLine.en : cm.title.en)),
        sochPatterns: sp.sochPatterns || [
          {
            hiCue: 'हिंदी वाक्य की पहचान व संदर्भ',
            enStruct: 'Apply Ch ' + cm.number + ' (' + cm.title.en + ') Rule',
            exEn: 'Use clear structure matching ' + (cm.keywords && cm.keywords[0] ? cm.keywords[0] : cm.title.en) + '.',
            exHi: (cm.summaryLine && cm.summaryLine.hi) || 'सही नियम और शब्द क्रम का प्रयोग करें।'
          }
        ],
        dialogue: sp.dialogue || STAGE_DIALOGUES[cm.stage] || STAGE_DIALOGUES[1],
        extraTable: sp.extraTable || null
      };
    });
    return map;
  }

  global.GrammarData = global.GrammarData || {};
  global.GrammarData.buildChapterBoost = buildBoost;
  if (global.GrammarData.curriculum && global.GrammarData.curriculum.chapters) {
    global.GrammarData.chapterBoost = buildBoost(global.GrammarData.curriculum.chapters);
  }
})(window);
