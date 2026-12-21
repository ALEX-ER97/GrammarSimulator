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
