/* ==========================================================================
   GrammarSimulator — Stage 5 Chapters (Ch 61–75: Advanced Linguistics & Research)
   Rigorous, transparent introductory & analytical treatments at UG/PG/PhD level
   ========================================================================== */
(function (global) {
  'use strict';

  const stage5 = {};
  const specs = [
    {
      id: 'ch-61-descriptive-prescriptive',
      intro: { en: 'Linguistics separates DESCRIPTIVE grammar (observing how speakers systematically use language) from PRESCRIPTIVE grammar (style conventions taught for formal writing).', hi: 'भाषाविज्ञान वर्णनात्मक व्याकरण (लोग वास्तव में भाषा कैसे बोलते-लिखते हैं) और निर्देशात्मक व्याकरण (औपचारिक लेखन के मानक नियम) के बीच स्पष्ट अंतर करता है।' },
      topicTitle: { en: 'Descriptive Observation vs Prescriptive Style Conventions', hi: 'वर्णनात्मक अवलोकन बनाम निर्देशात्मक शैली नियम' },
      subTitle: { en: 'Split Infinitives, Final Prepositions & Singular "They"', hi: 'विभक्त इन्फिनिटिव, अंत में पूर्वसर्ग और एकवचन "They"' },
      what: { en: 'Famous "rules" like "never split an infinitive" (*to boldly go*) or "never end a sentence with a preposition" ("Who did you speak to?") came from 18th-century Latin analogies, NOT natural English syntax! Modern linguists treat them as optional formal style choices, not grammatical errors.', hi: '"वाक्य के अंत में preposition न आए" या "to और क्रिया को अलग न करें" जैसे नियम लैटिन के प्रभाव से बने शैलीगत मत हैं, अंग्रेज़ी की वास्तविक संरचना के विरुद्ध नहीं।' },
      formula: 'Descriptive: What native/fluent speakers systematically produce  |  Prescriptive: Formal style guide preference',
      examples: [
        { level: 'Advanced', en: 'Natural: "What are you looking [[mark:at]]?"  |  Ultra-formal: "[[mark:At]] what are you looking?"', hi: 'स्वाभाविक अंग्रेज़ी में अंत में "at" पूरी तरह व्याकरणसम्मत है।' },
        { level: 'Advanced', en: 'Someone left [[mark:their]] umbrella. (Singular "they" — centuries-old standard usage)', hi: 'किसी ने अपना छाता छोड़ दिया। (अज्ञात व्यक्ति के लिए एकवचन "they" सदियों से प्रचलित है।)' }
      ],
      mistake: { wrong: 'Claiming natural constructions like "to carefully check" are ungrammatical.', right: 'Distinguish grammaticality (syntax) from register preference (formal vs casual).', reason: { en: 'Grammaticality and formal style preference are two different dimensions.', hi: 'व्याकरणिक शुद्धता और औपचारिक शैली की पसंद दो अलग स्तर हैं।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi grammar too has formal मानक लिखित रूप vs स्वाभाविक बोलचाल; linguists study both systematically without stigma.', hi: 'हिंदी में भी मानक लिखित रूप और स्वाभाविक बोलचाल दोनों का अध्ययन भाषाविज्ञान में समान सम्मान से होता है।' },
      quiz: [{ id: 'q-61-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'How does modern linguistics classify "Where are you from?"', hi: 'आधुनिक भाषाविज्ञान "Where are you from?" को कैसे देखता है?' }, options: ['Ungrammatical error', 'Fully grammatical standard English', 'Only slang'], answer: 'Fully grammatical standard English', explanation: { en: 'Preposition stranding in wh-questions is standard English syntax.', hi: 'Wh-प्रश्नों में अंत में पूर्वसर्ग आना अंग्रेज़ी वाक्यविन्यास का मानक हिस्सा है।' } }],
      test: [{ id: 't-61-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: Descriptive grammar invents rules to forbid everyday speech.', hi: 'सही या गलत: वर्णनात्मक व्याकरण बोलचाल पर रोक लगाने के लिए नियम गढ़ता है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Descriptive grammar documents how language actually works.', hi: 'वर्णनात्मक व्याकरण भाषा के वास्तविक प्रयोग का वैज्ञानिक विवरण देता है।' } }],
      mnemonic: { cue: { en: 'Descriptive = Scientist (observes); Prescriptive = Editor (styles).', hi: 'Descriptive = वैज्ञानिक (अवलोकन); Prescriptive = संपादक (शैली)।' }, helpsRemember: { en: 'Core distinction of Ch 61.', hi: 'वर्णनात्मक और निर्देशात्मक में भेद।' }, example: { en: 'Singular "they" is descriptively normal and now accepted by major style guides.', hi: 'एकवचन "they" वर्णनात्मक रूप से सामान्य है।' }, limits: { en: 'In formal exams or legal briefs, still respect stated style conventions.', hi: 'औपचारिक परीक्षाओं में संबंधित शैली दिशानिर्देशों का सम्मान करें।' } }
    },
    {
      id: 'ch-62-traditional-modern',
      intro: { en: 'Traditional school grammar borrows categories from Greek/Latin, whereas modern linguistics uses distributional diagnostics and separates word class from grammatical function.', hi: 'पारंपरिक व्याकरण लैटिन की श्रेणियों पर आधारित है, जबकि आधुनिक व्याकरण शब्द-वर्ग (Category) और वाक्य-कार्य (Function) को अलग रखकर विश्लेषण करता है।' },
      topicTitle: { en: 'Category vs Function Across Grammatical Traditions', hi: 'श्रेणी (Category) बनाम कार्य (Function)' },
      subTitle: { en: 'Why "Determiner" Split Off from "Adjective"', hi: 'आधुनिक व्याकरण में "Determiner" अलग वर्ग क्यों है' },
      what: { en: 'Traditional grammar called "the", "this", and "my" adjectives. Modern grammar separates Determiners from Adjectives because determiners cannot stack freely (*the my book), cannot take -er/-est (*the-est), and sit before adjectives ("the tall boy").', hi: 'पारंपरिक व्याकरण में the, this, my को विशेषण कहते थे, पर आधुनिक व्याकरण में इन्हें Determiner माना जाता है क्योंकि ये क्रम और तुलना में विशेषणों से भिन्न व्यवहार करते हैं।' },
      formula: 'Category (Noun / NP / PP)  ≠  Function (Subject / Object / Adjunct)',
      examples: [
        { level: 'Advanced', en: '"[[subj:Tomorrow]] is Monday." — Category: Noun; Function: Subject (not always an adverb!).', hi: '"Tomorrow" यहाँ संज्ञा की श्रेणी में कर्ता का कार्य कर रहा है।' }
      ],
      mistake: { wrong: 'Calling every time word ("today", "yesterday") an adverb regardless of position.', right: 'Check both category and function in the clause.', reason: { en: 'In "Yesterday was cold", "Yesterday" functions as Subject Noun Phrase.', hi: '"Yesterday was cold" में Yesterday कर्ता के रूप में संज्ञा वाक्यांश है।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Understanding both terminologies lets you read classic reference books AND contemporary linguistics papers.', hi: 'दोनों शब्दावलियों को समझने से पारंपरिक पुस्तकें और आधुनिक शोध पत्र दोनों पढ़े जा सकते हैं।' },
      quiz: [{ id: 'q-62-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Why do modern grammars separate Determiners from Adjectives?', hi: 'आधुनिक व्याकरण Determiners को Adjectives से अलग क्यों रखता है?' }, options: ['Determiners never occur with nouns', 'Determiners have distinct distribution (no *the-est, cannot co-occur like *a the book)', 'Adjectives cannot modify nouns'], answer: 'Determiners have distinct distribution (no *the-est, cannot co-occur like *a the book)', explanation: { en: 'Distributional tests prove determiners behave differently from adjectives.', hi: 'वितरण परीक्षण दिखाते हैं कि determiners और adjectives के नियम अलग हैं।' } }],
      test: [{ id: 't-62-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "Writing essays takes practice", "Writing essays" is:', hi: '"Writing essays" क्या है?' }, options: ['Category: Non-finite clause; Function: Subject', 'Category: Preposition; Function: Object'], answer: 'Category: Non-finite clause; Function: Subject', explanation: { en: 'Distinguish form (non-finite clause) from role (Subject).', hi: 'रूप (असीमित उपवाक्य) और कार्य (कर्ता) अलग हैं।' } }],
      mnemonic: { cue: { en: 'Form = What it IS (NP, PP, Adj); Function = What it DOES (Subject, Object, Modifier).', hi: 'Form = यह क्या है; Function = यह वाक्य में क्या काम करता है।' }, helpsRemember: { en: 'Modern syntactic analysis.', hi: 'आधुनिक विश्लेषण का आधार।' }, example: { en: 'NP "last week" functioning as Adjunct.', hi: 'संज्ञा वाक्यांश "last week" समय विशेषक के रूप में।' }, limits: { en: 'Different textbooks use slightly different labels (e.g., Huddleston & Pullum vs Quirk et al.).', hi: 'विभिन्न मानक व्याकरण ग्रंथों में नामकरण थोड़ा भिन्न हो सकता है।' } }
    },
    {
      id: 'ch-63-morphology-depth',
      intro: { en: 'Morphology studies internal word structure: free vs bound morphemes, allomorphs (conditioned sound/form variants), productivity, and hierarchical bracketing.', hi: 'गहन रूपविज्ञान शब्दों की आंतरिक संरचना—मुक्त व बद्ध रूपिम, संरोप (Allomorphs) और पदानुक्रम—का अध्ययन करता है।' },
      topicTitle: { en: 'Morphemes, Allomorphs & Morphological Trees', hi: 'रूपिम, संरोप और पदानुक्रमित शब्द संरचना' },
      subTitle: { en: 'Phonological Conditioning of Plural -s and Past -ed', hi: 'बहुवचन -s और भूतकाल -ed के ध्वनि-आधारित रूप' },
      what: { en: 'An allomorph is a variant realization of one morpheme. For example, the plural morpheme {-s} surfaces as /s/ in "cats", /z/ in "dogs", and /ɪz/ in "buses" depending on the preceding sound! Similarly, past {-ed} surfaces as /t/, /d/, or /ɪd/.', hi: 'एक ही रूपिम के संदर्भ के अनुसार अलग उच्चारण रूप संरोप (Allomorphs) कहलाते हैं। जैसे बहुवचन -s का उच्चारण cats में /s/, dogs में /z/ और buses में /ɪz/ होता है।' },
      formula: 'Plural {PL} → /s/ (voiceless) | /z/ (voiced) | /ɪz/ (sibilants)   ||   Past {PT} → /t/ | /d/ | /ɪd/',
      examples: [
        { level: 'Advanced', en: '[un-[lock-able]] (cannot be locked) vs [[un-lock]-able] (able to be unlocked) — structural ambiguity!', hi: 'एक ही शब्द के दो अलग रूपिम-वृक्ष दो अलग अर्थ दे सकते हैं।' }
      ],
      mistake: { wrong: 'Pronouncing "worked" as two syllables *work-ed instead of /wɜːrkt/.', right: 'Only add the /ɪd/ syllable after /t/ or /d/ (wanted, needed).', reason: { en: 'After voiceless /k/, -ed surfaces as /t/ with no extra syllable.', hi: 'केवल /t/ या /d/ ध्वनि के बाद ही -ed अलग शब्दांश (/ɪd/) बनता है।' } },
      diagram: 'morphology-tree',
      sim: 'word-formation',
      enVsHi: { en: 'English morphological trees explain subtle ambiguities like "unlockable" depending on which affix attaches first.', hi: 'रूपिम वृक्ष यह भी समझाते हैं कि उपसर्ग पहले जुड़ा या प्रत्यय, जिससे अर्थ बदल जाता है।' },
      quiz: [{ id: 'q-63-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'How is the plural morpheme pronounced in "watches"?', hi: '"watches" में बहुवचन प्रत्यय का उच्चारण क्या है?' }, options: ['/s/', '/z/', '/ɪz/'], answer: '/ɪz/', explanation: { en: 'After sibilant /tʃ/, plural takes /ɪz/ (adds a syllable).', hi: 'सिसकारी ध्वनि (/tʃ/) के बाद /ɪz/ लगता है।' } }],
      test: [{ id: 't-63-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'In "unhappiness", how many morphemes are there?', hi: '"unhappiness" में कितने रूपिम हैं?' }, options: ['2', '3', '4'], answer: '3', explanation: { en: 'un- (bound) + happy (free) + -ness (bound) = 3 morphemes.', hi: 'un- + happy + -ness = कुल 3 रूपिम।' } }],
      mnemonic: { cue: { en: 'Allomorphs = One Morpheme Wearing Different Coats (/s/, /z/, /ɪz/).', hi: 'संरोप = एक ही रूपिम के अलग-अलग ध्वनि रूप।' }, helpsRemember: { en: 'Morpheme vs allomorph.', hi: 'रूपिम और संरोप में अंतर।' }, example: { en: 'in- + possible → impossible (assimilation).', hi: 'in- + possible → impossible।' }, limits: { en: 'Irregulars like "children" or "went" involve suppletion or irregular allomorphy.', hi: 'children या went अनियमित रूप हैं।' } }
    },
    {
      id: 'ch-64-syntax-depth',
      intro: { en: 'Syntax investigates how words group into hierarchical constituents (not merely flat beads on a string) using tests like substitution, movement, and coordination.', hi: 'गहन वाक्यविन्यास प्रतिस्थापन, स्थानांतरण और समन्वय परीक्षणों द्वारा वाक्यों की पदानुक्रमित घटक संरचना का विश्लेषण करता है।' },
      topicTitle: { en: 'Constituency Tests, Recursion & Structural Ambiguity', hi: 'घटक परीक्षण, पुनरावृत्ति और संरचनात्मक अनेकार्थता' },
      subTitle: { en: 'Proving Phrase Structure Trees', hi: 'वाक्य वृक्ष और घटक प्रमाणित करना' },
      what: { en: 'Three classic constituency tests: (1) Substitution by a pro-form (they/it/do so), (2) Movement/Clefting ("It was [the old book] that I read"), (3) Coordination. Structural ambiguity occurs when one string has two valid trees: "I saw the man with binoculars."', hi: 'घटक जाँचने के 3 परीक्षण: प्रतिस्थापन, स्थानांतरण और समन्वय। जब एक ही वाक्य के दो अलग वृक्ष बन सकें ("with binoculars"), तो संरचनात्मक अनेकार्थता उत्पन्न होती है।' },
      formula: 'Recursion: NP → Det N PP, where PP → P NP (allows infinite nesting: "the key on the desk in the room...")',
      examples: [
        { level: 'Advanced', en: '"I saw the man with binoculars." → Tree A: [saw [the man with binoculars]] vs Tree B: [[saw the man] [with binoculars]].', hi: 'दो अलग घटक समूहों से दो अलग अर्थ निकलते हैं।' }
      ],
      mistake: { wrong: 'Assuming every adjacent pair of words forms a constituent.', right: 'Test with substitution or cleft movement before drawing a phrase node.', reason: { en: 'In "She looked up the number", "up the number" fails movement (*Up the number she looked) because "up" belongs to the phrasal verb.', hi: 'परीक्षण बताता है कि "up" क्रिया से जुड़ा है, संज्ञा वाक्यांश से नहीं।' } },
      diagram: 'syntax-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Both constituent structure (phrase trees) and dependency grammar (head→dependent links) offer complementary insights into English syntax.', hi: 'घटक संरचना और निर्भरता व्याकरण दोनों वाक्यविन्यास को समझने के पूरक दृष्टिकोण हैं।' },
      quiz: [{ id: 'q-64-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which test confirms "[the tall student]" is a constituent in "The tall student laughed"?', hi: 'कौन-सा परीक्षण सिद्ध करता है कि "[the tall student]" एक घटक है?' }, options: ['Replacing it with "He/She"', 'Deleting "tall student" leaving "The laughed"'], answer: 'Replacing it with "He/She"', explanation: { en: 'Pronoun substitution replaces full NP constituents.', hi: 'सर्वनाम प्रतिस्थापन पूरे संज्ञा घटक की जगह लेता है।' } }],
      test: [{ id: 't-64-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'What causes ambiguity in "old men and women"?', hi: '"old men and women" में अस्पष्टता का क्या कारण है?' }, options: ['Scope of adjective "old" ([old [men and women]] vs [[old men] and women])', 'Spelling error'], answer: 'Scope of adjective "old" ([old [men and women]] vs [[old men] and women])', explanation: { en: 'Two different hierarchical bracketings yield two interpretations.', hi: 'दो अलग पदानुक्रमित समूह बनने से दो अर्थ निकलते हैं।' } }],
      mnemonic: { cue: { en: 'SMC Tests: Substitution, Movement, Coordination!', hi: 'घटक परीक्षण सूत्र: Substitution, Movement, Coordination!' }, helpsRemember: { en: 'Constituency diagnostics.', hi: 'वाक्य घटक सिद्ध करने के तीन परीक्षण।' }, example: { en: 'It was [under the bed] that the cat hid.', hi: 'Cleft स्थानांतरण से PP घटक सिद्ध होता है।' }, limits: { en: 'Not every constituent passes every single test; linguists combine multiple tests.', hi: 'अकेले एक के बजाय कई परीक्षण मिलाकर निष्कर्ष निकाला जाता है।' } }
    },
    {
      id: 'ch-65-category-diagnostics',
      intro: { en: 'Rather than relying on vague meaning definitions ("a noun is a thing"), linguists use morphological and syntactic distribution tests to classify borderline words.', hi: 'केवल अर्थ-आधारित परिभाषाओं के बजाय भाषाविज्ञान रूपगत और वाक्य-वितरण परीक्षणों से शब्द श्रेणियाँ तय करता है।' },
      topicTitle: { en: 'Distributional & Morphological Diagnostics', hi: 'वितरण और रूपगत श्रेणी परीक्षण' },
      subTitle: { en: 'Lexical vs Functional Categories & Borderline Cases', hi: 'शाब्दिक बनाम कार्यात्मक श्रेणियाँ और सीमांत शब्द' },
      what: { en: 'Test an adjective vs noun modifier: can it take "very" (*very stone wall = noun modifier; very tall wall = adjective) and predicative position ("The wall is tall" ✓ vs *"The wall is stone" in the same gradable sense)?', hi: '"very" और तुलना (-er) लगाकर विशेषण बनाम संज्ञा-विशेषक की जाँच करें: "very tall" सही है, पर "*very stone wall" गलत है क्योंकि stone संज्ञा है।' },
      formula: 'Adj Diagnostics: very + X, seem + X, X-er   |   Verb Diagnostics: tense -ed, modal + X',
      examples: [
        { level: 'Advanced', en: '"The [[mark:asleep]] child" (X) vs "The child is [[mark:asleep]]" (✓) — "asleep" is a predicative-only adjective!', hi: 'कुछ विशेषण (asleep, afraid) केवल क्रिया के बाद ही आते हैं, संज्ञा से पहले नहीं।' }
      ],
      mistake: { wrong: 'Assuming all adjectives appear both before nouns and after "be".', right: 'Recognize attributive-only ("main", "utter") and predicative-only ("asleep", "afraid") adjectives.', reason: { en: 'Distributional sub-classes exist inside major categories.', hi: 'प्रमुख वर्गों के भीतर भी वितरण उप-वर्ग होते हैं।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Word classes show prototype vs peripheral members—categories are sharper structurally than semantically.', hi: 'व्याकरणिक वर्ग संरचनात्मक परीक्षणों से अधिक सटीक पहचाने जाते हैं।' },
      quiz: [{ id: 'q-65-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which diagnostic shows "brick" in "a brick house" behaves as a noun modifier, not a gradable adjective?', hi: 'कौन-सा परीक्षण बताता है कि "a brick house" में "brick" विशेषण नहीं है?' }, options: ['*a very brick house / *a bricker house fails', 'It sits before "house"'], answer: '*a very brick house / *a bricker house fails', explanation: { en: 'It rejects degree modification ("very") and comparative inflection.', hi: 'यह "very" और "-er" नहीं लेता।' } }],
      test: [{ id: 't-65-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which adjective normally only appears predicatively (after "be/seem")?', hi: 'इनमें से कौन-सा विशेषण सामान्यतः संज्ञा से पहले नहीं आता?' }, options: ['happy', 'afraid', 'tall'], answer: 'afraid', explanation: { en: 'We say "The child is afraid", not *an afraid child.', hi: '"an afraid child" के बजाय "frightened child" कहते हैं।' } }],
      mnemonic: { cue: { en: 'Test with VERY and SEEM for Adjectives; Plural/Det for Nouns!', hi: 'विशेषण की जाँच VERY और SEEM से करें!' }, helpsRemember: { en: 'Category diagnostics.', hi: 'शब्द श्रेणी परीक्षण।' }, example: { en: 'seems very clear (Adj) vs *seems very wood (Noun).', hi: 'seems very clear बनाम *seems very wood।' }, limits: { en: 'Non-gradable adjectives (unique, dead) also reject "very" in strict literal sense.', hi: 'गैर-श्रेणीबद्ध विशेषण (dead, atomic) भी "very" नहीं लेते।' } }
    },
    {
      id: 'ch-66-semantics',
      intro: { en: 'Semantics studies linguistic meaning: sense relations (synonymy, antonymy, hyponymy), semantic/theta roles (Agent, Theme, Experiencer), scope ambiguity, entailment, and presupposition.', hi: 'अर्थविज्ञान (Semantics) शब्दार्थ, वाक्य-अर्थ, कारक भूमिकाओं, परिधि अनेकार्थता (Scope), निगमन (Entailment) और पूर्वधारणा (Presupposition) का अध्ययन करता है।' },
      topicTitle: { en: 'Semantic Roles, Entailment & Presupposition', hi: 'अर्थ भूमिकाएँ, निगमन और पूर्वधारणा' },
      subTitle: { en: 'What Survives Negation (Presupposition) vs What Doesn’t (Entailment)', hi: 'नकारात्मक करने पर पूर्वधारणा क्यों बनी रहती है' },
      what: { en: 'Entailment: If A is true, B MUST be true ("Riya bought a rose" entails "Riya bought a flower"). Presupposition: Background assumption that stays true even when the sentence is negated ("Riya stopped smoking" AND "Riya did not stop smoking" BOTH presuppose she used to smoke!).', hi: 'निगमन (Entailment) में पहला वाक्य सत्य होने पर दूसरा अवश्य सत्य होता है। पूर्वधारणा (Presupposition) वह पृष्ठभूमि मान है जो वाक्य को नकारात्मक करने पर भी बना रहता है।' },
      formula: 'Entailment: A ⊨ B (negating A cancels B)   |   Presupposition: A ≫ B AND ¬A ≫ B',
      examples: [
        { level: 'Advanced', en: '"Every student read a book." (Scope ambiguity: one same book for all vs possibly different books)', hi: 'परिमाणवाचक शब्दों के क्रम से दो अलग अर्थ (Scope ambiguity) निकल सकते हैं।' }
      ],
      mistake: { wrong: 'Confusing grammatical Subject with Semantic Agent.', right: 'In "The window broke" or "Aarav felt cold", the grammatical subject is Theme or Experiencer, NOT Agent!', reason: { en: 'Grammatical roles (Subject) and semantic theta-roles (Agent/Patient/Experiencer) are independent layers.', hi: 'व्याकरणिक कर्ता और अर्थ भूमिका (Agent/Experiencer) अलग-अलग स्तर हैं।' } },
      diagram: 'semantics-logic',
      sim: 'sentence-builder',
      enVsHi: { en: 'Semantic role mapping explains why "The key opened the door" (Instrument subject) cannot easily coexist with an Agent in *The key opened the door by Aman.', hi: 'अर्थ भूमिकाएँ बताती हैं कि Instrument (चाबी) कर्ता बनने पर "by Aman" क्यों नहीं आता।' },
      quiz: [{ id: 'q-66-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'What does "Meera has not sold her old car" presuppose?', hi: '"Meera has not sold her old car" में क्या पूर्वधारणा (Presupposition) है?' }, options: ['Meera owns an old car.', 'Meera wants to buy a bicycle.'], answer: 'Meera owns an old car.', explanation: { en: 'Possessive "her old car" presupposes she has an old car even under negation.', hi: 'नकारात्मक होने पर भी यह मान बना रहता है कि मीरा के पास एक पुरानी कार है।' } }],
      test: [{ id: 't-66-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'In "Riya felt happy", what is Riya’s semantic role?', hi: '"Riya felt happy" में Riya की अर्थ भूमिका क्या है?' }, options: ['Agent', 'Experiencer', 'Instrument'], answer: 'Experiencer', explanation: { en: 'Riya experiences an internal emotion rather than performing a deliberate physical action.', hi: 'रिया एक भावना का अनुभव कर रही है, इसलिए वह Experiencer है।' } }],
      mnemonic: { cue: { en: 'Negation Test: Survives "not" = Presupposition; Dies under "not" = Entailment!', hi: '"not" लगाने पर भी बचा रहे = Presupposition; बदल जाए = Entailment!' }, helpsRemember: { en: 'Presupposition vs entailment.', hi: 'दोनों अर्थ-संबंधों का परीक्षण।' }, example: { en: '"She didn’t pass again" still presupposes she tried before!', hi: 'असफल होने पर भी "again" पहले के प्रयास की पूर्वधारणा रखता है।' }, limits: { en: 'Metaliguistic negation ("He didn’t manage to pass—he failed completely") can challenge presuppositions.', hi: 'विशेष संदर्भों में पूर्वधारणा को अस्वीकार भी किया जा सकता है।' } }
    },
    {
      id: 'ch-67-pragmatics',
      intro: { en: 'Pragmatics studies how context, speaker intention, shared knowledge, and politeness shape real meaning beyond literal dictionary semantics.', hi: 'प्रयोगविज्ञान (Pragmatics) यह देखता है कि संदर्भ, वक्ता का आशय और विनम्रता शाब्दिक अर्थ से आगे वास्तविक संदेश कैसे तय करते हैं।' },
      topicTitle: { en: 'Deixis, Speech Acts, Gricean Implicature & Politeness', hi: 'संदर्भ-निर्देश, वाक्-कार्य, निहितार्थ और विनम्रता' },
      subTitle: { en: 'Literal Form vs Indirect Illocutionary Force', hi: 'शाब्दिक रूप बनाम परोक्ष आशय' },
      what: { en: '"Can you open the window?" is literally a yes/no question about ability, yet pragmatically an indirect request! Deixis (I, you, here, now, this) depends on who is speaking, where, and when.', hi: '"Can you open the window?" शाब्दिक रूप से प्रश्न है, पर व्यावहारिक रूप से एक विनम्र अनुरोध (Speech Act) है। Deixis शब्द (I, here, now) वक्ता के संदर्भ से अर्थ पाते हैं।' },
      formula: 'Sentence Meaning (Semantics) + Context + Cooperative Principle → Speaker Meaning (Pragmatics)',
      examples: [
        { level: 'Advanced', en: 'A: "Did you finish all the maths problems?" B: "I finished the first three." → Implicature: B did NOT finish all of them.', hi: 'संदर्भ में वक्ता जितना बताता है, उससे निहितार्थ (Implicature) निकलता है कि बाकी पूरे नहीं हुए।' }
      ],
      mistake: { wrong: 'Interpreting "Do you know the time?" with only "Yes" and walking away.', right: 'Recognize indirect speech acts in social communication.', reason: { en: 'Indirect questions frequently perform polite requests.', hi: 'सामाजिक संवाद में कई प्रश्न वास्तव में अनुरोध होते हैं।' } },
      diagram: 'clause-tree',
      sim: 'reported-speech',
      enVsHi: { en: 'Politeness strategies differ culturally: English relies heavily on modal indirectness ("Would you mind...?"), while Hindi also uses verb honorifics (कीजिए, बताइए).', hi: 'अंग्रेज़ी विनम्रता में मॉडल प्रश्न (Would you...) प्रमुख हैं, जबकि हिंदी में आदरसूचक क्रिया रूप (बताइए) प्रमुख हैं।' },
      quiz: [{ id: 'q-67-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which group consists purely of deictic expressions?', hi: 'इनमें से कौन-सा समूह पूरी तरह संदर्भ-निर्देश (Deixis) शब्दों का है?' }, options: ['table, chair, lamp', 'I, here, tomorrow', 'honesty, courage, joy'], answer: 'I, here, tomorrow', explanation: { en: 'Their referent shifts depending on speaker, location, and time of utterance.', hi: 'इनका अर्थ बोलने वाले व्यक्ति, स्थान और समय के अनुसार बदलता है।' } }],
      test: [{ id: 't-67-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Could you pass the salt?" is an example of:', hi: '"Could you pass the salt?" किसका उदाहरण है?' }, options: ['An indirect speech act (request)', 'A literal test of arm strength'], answer: 'An indirect speech act (request)', explanation: { en: 'Interrogative form performing a polite request.', hi: 'प्रश्न रूप में किया गया विनम्र अनुरोध।' } }],
      mnemonic: { cue: { en: 'Semantics = Dictionary + Syntax; Pragmatics = Speaker + Situation!', hi: 'Semantics = शब्द व संरचना अर्थ; Pragmatics = वक्ता + परिस्थिति अर्थ!' }, helpsRemember: { en: 'Semantics vs pragmatics boundary.', hi: 'अर्थविज्ञान और प्रयोगविज्ञान में अंतर।' }, example: { en: '"It’s cold in here" = literally temperature; pragmatically "Please close the window."', hi: '"यहाँ ठंड है" का व्यावहारिक आशय खिड़की बंद करने का अनुरोध हो सकता है।' }, limits: { en: 'Conversational implicatures are cancellable ("I finished three—in fact, I finished all ten!").', hi: 'वार्तालाप निहितार्थ को वक्ता आगे स्पष्ट करके रद्द भी कर सकता है।' } }
    },
    {
      id: 'ch-68-discourse-grammar',
      intro: { en: 'Discourse grammar looks beyond single sentences to examine how texts achieve cohesion (grammatical links) and coherence (logical flow) via reference, given/new information structure, and cleft/passive choices.', hi: 'प्रवचन व्याकरण (Discourse Grammar) एक वाक्य से आगे बढ़कर पूरे पाठ में संबद्धता, सूचना-क्रम (ज्ञात से नवीन) और संदर्भ-कड़ी को समझता है।' },
      topicTitle: { en: 'Cohesion, Information Structure & Theme–Rheme', hi: 'संबद्धता, सूचना क्रम और Theme–Rheme' },
      subTitle: { en: 'End-Focus Principle & Why Passive Aids Flow', hi: 'अंतिम-केंद्र सिद्धांत और प्रवाह के लिए Passive का उपयोग' },
      what: { en: 'English prose typically moves from GIVEN information (Theme, early in clause) to NEW information (Rheme, end-focus). Passives and fronting are key tools to keep the topic continuous across sentences.', hi: 'अंग्रेज़ी गद्य सामान्यतः ज्ञात सूचना (शुरू में) से नवीन सूचना (अंत में) की ओर बढ़ता है। वाक्यों की कड़ी जोड़ने के लिए Passive और Fronting का उपयोग होता है।' },
      formula: 'Sentence 1: [A] → [B (new)]   |   Sentence 2: [B (now given)] → [C (new)]',
      examples: [
        { level: 'Advanced', en: '"The team built a prototype. [[subj:This prototype]] [[verb:was later tested]] in harsh weather." (Passive keeps "prototype" as given Theme!)', hi: 'Passive के प्रयोग से दोनों वाक्यों का विषय निरंतर जुड़ा रहता है।' }
      ],
      mistake: { wrong: 'Changing grammatical subject randomly in every sentence of a paragraph.', right: 'Use pronouns, substitution, and passive/active choices to maintain topic continuity.', reason: { en: 'Given-before-new flow dramatically improves readability.', hi: 'ज्ञात-से-नवीन क्रम रखने से अनुच्छेद पढ़ना सहज हो जाता है।' } },
      diagram: 'discourse-flow',
      sim: 'active-passive',
      enVsHi: { en: 'Notice that choosing Passive over Active is often a DISCOURSE decision, not a random transformation.', hi: 'Active या Passive चुनना केवल व्याकरण अभ्यास नहीं, बल्कि अनुच्छेद के प्रवाह का निर्णय है।' },
      quiz: [{ id: 'q-68-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Why is the passive helpful in "Newton formulated three laws. These laws were published in 1687."?', hi: 'दूसरे वाक्य में Passive ("These laws were published...") क्यों उपयोगी है?' }, options: ['It puts the given topic ("These laws") at the start for smooth cohesion.', 'Because active voice is forbidden in history.'], answer: 'It puts the given topic ("These laws") at the start for smooth cohesion.', explanation: { en: 'Placing given info first maintains Theme continuity.', hi: 'ज्ञात विषय को आरंभ में रखने से पाठ की संबद्धता बनी रहती है।' } }],
      test: [{ id: 't-68-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "Riya lost her notebook, so she bought another one", "one" is:', hi: '"another one" में "one" किसका उदाहरण है?' }, options: ['Cohesive substitution', 'Deixis'], answer: 'Cohesive substitution', explanation: { en: '"one" substitutes cohesively for "notebook".', hi: '"one" संज्ञा "notebook" का संबद्ध प्रतिस्थापन है।' } }],
      mnemonic: { cue: { en: 'Given First, New Last (End-Focus)!', hi: 'ज्ञात जानकारी पहले, नई जानकारी अंत में!' }, helpsRemember: { en: 'Information packaging in discourse.', hi: 'प्रवचन में सूचना व्यवस्था।' }, example: { en: 'Topic → Comment.', hi: 'विषय → टिप्पणी।' }, limits: { en: 'Cleft sentences deliberately override end-focus to highlight a contrasted element early.', hi: 'Cleft वाक्य विशेष बल के लिए नई बात को शुरू में भी ला सकते हैं।' } }
    },
    {
      id: 'ch-69-phonetics-phonology',
      intro: { en: 'Sound structure directly interacts with English grammar: stress shifts turn nouns into verbs (REcord vs reCORD), weak forms mark function words, and intonation distinguishes questions from statements.', hi: 'ध्वनि संरचना सीधे व्याकरण से जुड़ी है: बलाघात बदलने से संज्ञा क्रिया बनती है (REcord/reCORD), और स्वर-लहर प्रश्न या भावना बताती है।' },
      topicTitle: { en: 'Stress-Based Category Shifts, Weak Forms & Intonation', hi: 'बलाघात से शब्द-वर्ग परिवर्तन, दुर्बल रूप और सुर-लहर' },
      subTitle: { en: 'Phonological Conditioning & Grammatical Prosody', hi: 'ध्वनि और व्याकरण का संबंध' },
      what: { en: 'Many two-syllable Latinate pairs carry first-syllable stress as Nouns/Adjectives (PREsent, PROject, REcord) and second-syllable stress as Verbs (preSENT, proJECT, reCORD). Rising intonation on a statement ("You are coming?") turns it into an echo/confirmation question.', hi: 'कई दो-शब्दांश वाले शब्दों में पहले भाग पर बल देने से वे संज्ञा (REcord) और दूसरे पर बल देने से क्रिया (reCORD) बनते हैं।' },
      formula: 'Noun: TROchee (1st syllable stressed: PREsent)  |  Verb: iAMB (2nd syllable stressed: preSENT)',
      examples: [
        { level: 'Advanced', en: 'We must [[verb:reCORD]] the [[obj:REcord]] accurately.', hi: 'हमें रिकॉर्ड को सटीकता से दर्ज करना होगा।' }
      ],
      mistake: { wrong: 'Stressing every function word ("and", "of", "to") heavily in connected speech.', right: 'Use natural weak forms (/ənd/, /əv/, /tə/) for unstressed grammatical words.', reason: { en: 'English is stress-timed, so weak forms give rhythm and highlight content words.', hi: 'अंग्रेज़ी में सामग्री शब्दों पर बल और सहायक शब्दों पर हल्का उच्चारण स्वाभाविक लय देता है।' } },
      diagram: 'morphology-tree',
      sim: 'sound-explorer',
      enVsHi: { en: 'Hindi is largely syllable-timed (each syllable takes similar time), whereas English reduces unstressed vowels toward schwa (/ə/).', hi: 'हिंदी में हर शब्दांश लगभग समान समय लेता है, जबकि अंग्रेज़ी में बिना बलाघात वाले स्वर हल्के (/ə/) हो जाते हैं।' },
      quiz: [{ id: 'q-69-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'In "They will proJECT the sales", which syllable is stressed in "project"?', hi: '"They will proJECT the sales" (क्रिया) में बल किस भाग पर होगा?' }, options: ['First (PRO-ject)', 'Second (pro-JECT)'], answer: 'Second (pro-JECT)', explanation: { en: 'Verbs in these 2-syllable pairs stress the second syllable.', hi: 'क्रिया रूप में दूसरे शब्दांश पर बलाघात होता है।' } }],
      test: [{ id: 't-69-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: Intonation can signal whether a tag question ("isn’t it?") is a real question or seeks agreement.', hi: 'सही या गलत: सुर-लहर (Intonation) से तय होता है कि Question Tag वास्तविक प्रश्न है या सहमति चाहता है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Rising pitch = genuine question; falling pitch = expecting confirmation.', hi: 'ऊपर उठता स्वर वास्तविक प्रश्न और नीचे गिरता स्वर सहमति की अपेक्षा दिखाता है।' } }],
      mnemonic: { cue: { en: 'Noun = 1st Beat (OBject); Verb = 2nd Beat (obJECT).', hi: 'संज्ञा = पहला भाग; क्रिया = दूसरा भाग!' }, helpsRemember: { en: '2-syllable noun/verb stress pairs.', hi: 'संज्ञा-क्रिया बलाघात जोड़े।' }, example: { en: 'CONduct (N) vs conDUCT (V).', hi: 'आचरण (संज्ञा) बनाम संचालन करना (क्रिया)।' }, limits: { en: 'Not all N/V pairs shift stress ("answer", "visit" keep 1st-syllable stress in both).', hi: 'answer और visit दोनों रूपों में पहले भाग पर ही बल रखते हैं।' } }
    },
    {
      id: 'ch-70-world-englishes',
      intro: { en: 'English is a pluricentric global language with recognized national varieties—British, American, Indian, Australian, Nigerian, Singaporean—each with systematic grammatical and lexical patterns.', hi: 'अंग्रेज़ी एक बहु-केंद्रित वैश्विक भाषा है—ब्रिटिश, अमेरिकी, भारतीय आदि विविधताओं में अपने व्यवस्थित नियम और शब्दावली हैं, और कोई भी उच्चारण स्वाभाविक रूप से हीन नहीं है।' },
      topicTitle: { en: 'British, American & Indian English Grammatical Variation', hi: 'ब्रिटिश, अमेरिकी और भारतीय अंग्रेज़ी की विविधताएँ' },
      subTitle: { en: 'Standardisation, Register & Respectful Dialect Awareness', hi: 'मानकीकरण और विविधताओं का सम्मानजनक अध्ययन' },
      what: { en: 'Examples of systematic variation: UK "Have you got...?" / "in hospital" vs US "Do you have...?" / "in the hospital"; UK collective plural ("The government are...") vs US singular ("The government is..."); Indian English innovations ("prepone", invariant "isn’t it?" in casual speech, vs international standard expectations in formal writing).', hi: 'ब्रिटिश ("in hospital", "have got") और अमेरिकी ("in the hospital", "gotten") में छोटे-छोटे व्याकरणिक अंतर हैं। भारतीय अंग्रेज़ी के कई शब्द ("prepone") व्यावहारिक हैं, पर अंतर्राष्ट्रीय औपचारिक लेखन में मानक विकल्प चुनना उपयोगी रहता है।' },
      formula: 'Variety Awareness: Know local natural speech  +  Know international formal standards',
      examples: [
        { level: 'Advanced', en: 'US: "She has [[mark:gotten]] better."  |  UK/India: "She has [[mark:got]] better."', hi: 'दोनों ही अपने-अपने मानक क्षेत्रों में पूरी तरह शुद्ध हैं।' }
      ],
      mistake: { wrong: 'Treating American or Indian accents/varieties as "broken" British English.', right: 'Recognise systematic World Englishes while adapting to audience and register.', reason: { en: 'Linguistically, every variety is rule-governed; communicative clarity and audience fit matter most.', hi: 'भाषावैज्ञानिक दृष्टि से हर बोली नियमबद्ध है; प्रसंग और श्रोता के अनुरूप स्पष्टता मुख्य है।' } },
      diagram: 'roadmap-stages',
      sim: 'sentence-builder',
      enVsHi: { en: 'For global exams or international journals, pick either British or American conventions consistently and avoid informal regionalisms unless stylistically intended.', hi: 'अंतर्राष्ट्रीय परीक्षाओं में ब्रिटिश या अमेरिकी मानक में से किसी एक का सुसंगत पालन करें।' },
      quiz: [{ id: 'q-70-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which past participle of "get" (meaning "become/obtain") is standard in American English?', hi: 'अमेरिकी अंग्रेज़ी में "get" का कौन-सा कृदंत रूप मानक है?' }, options: ['gotten', 'gotted'], answer: 'gotten', explanation: { en: 'American English retains "gotten" (except in "have got" = possess).', hi: 'अमेरिकी अंग्रेज़ी में "gotten" सामान्य मानक है।' } }],
      test: [{ id: 't-70-1', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Linguists consider British English the only grammatically valid variety.', hi: 'सही या गलत: भाषावैज्ञानिक केवल ब्रिटिश अंग्रेज़ी को ही सही मानते हैं।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'World Englishes research recognises multiple rule-governed standard varieties.', hi: 'विश्व अंग्रेज़ी अध्ययन कई मानक विविधताओं को मान्यता देता है।' } }],
      mnemonic: { cue: { en: 'Different ≠ Wrong! Match Variety to Audience & Stay Consistent.', hi: 'अलग होना ≠ गलत होना! श्रोता के अनुसार एकरूप शैली अपनाएँ।' }, helpsRemember: { en: 'World Englishes perspective.', hi: 'विश्व अंग्रेज़ी दृष्टिकोण।' }, example: { en: 'at the weekend (UK) vs on the weekend (US).', hi: 'दोनों ही शुद्ध हैं।' }, limits: { en: 'Formal international writing avoids unedited L1 transfer errors.', hi: 'औपचारिक अंतर्राष्ट्रीय लेखन में मानक व्याकरण का पालन आवश्यक है।' } }
    },
    {
      id: 'ch-71-historical-english',
      intro: { en: 'Many apparent "irregularities" in Modern English (sing/sang/sung, mouse/mice, silent k in knight, do-support) make complete sense when traced through Old, Middle, and Early Modern English.', hi: 'आधुनिक अंग्रेज़ी के कई अनियमित रूप (mouse/mice, sing/sang/sung, मूक k) प्राचीन, मध्य और प्रारंभिक आधुनिक अंग्रेज़ी के ऐतिहासिक विकास से स्पष्ट समझ आते हैं।' },
      topicTitle: { en: 'From Inflected Old English to Analytic Present-Day English', hi: 'विभक्ति-प्रधान प्राचीन अंग्रेज़ी से शब्द-क्रम आधारित आधुनिक अंग्रेज़ी' },
      subTitle: { en: 'Loss of Case Endings, Rise of Fixed SVO & Great Vowel Shift', hi: 'कारक प्रत्ययों का लोप, निश्चित SVO और उच्चारण परिवर्तन' },
      what: { en: 'Old English (c. 450–1100) had rich noun cases, grammatical gender, and flexible word order. After contact with Old Norse and Norman French, Middle English (c. 1100–1500) lost most case endings, making rigid SVO word order and prepositions essential! Early Modern English (Shakespeare’s era) fixed do-support and shifted long vowel sounds.', hi: 'प्राचीन अंग्रेज़ी में कारक प्रत्यय और लिंग थे। मध्य अंग्रेज़ी में प्रत्यय घटने से निश्चित SVO क्रम और पूर्वसर्ग अनिवार्य हो गए। प्रारंभिक आधुनिक अंग्रेज़ी में do-support स्थिर हुआ।' },
      formula: 'Old English (Rich Inflections, Free Order)  →  Modern English (Minimal Inflections, Strict SVO)',
      examples: [
        { level: 'Advanced', en: 'Early Modern: "Know you not?" (no "do")  →  Modern: "Do you not know?"', hi: 'शेक्सपियर के युग से आधुनिक अंग्रेज़ी तक do-support का विकास।' }
      ],
      mistake: { wrong: 'Thinking English grammar never changes over time.', right: 'Understand language change as normal historical evolution (e.g., loss of thou/thee in standard English).', reason: { en: 'Living languages evolve continuously across centuries.', hi: 'जीवित भाषाएँ सदियों में निरंतर विकसित होती रहती हैं।' } },
      diagram: 'history-timeline',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi retains more inflectional endings and postpositions (like Old English once had), while Modern English became largely analytic.', hi: 'हिंदी में आज भी विभक्ति/परसर्ग व्यवस्था मजबूत है, जबकि अंग्रेज़ी समय के साथ शब्द-क्रम पर आधारित हो गई।' },
      quiz: [{ id: 'q-71-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'What happened as Old English lost most of its noun case endings?', hi: 'प्राचीन अंग्रेज़ी के कारक प्रत्यय समाप्त होने पर क्या हुआ?' }, options: ['Word order (SVO) and prepositions became much stricter.', 'English stopped using verbs.'], answer: 'Word order (SVO) and prepositions became much stricter.', explanation: { en: 'Without case endings to mark subject vs object, fixed SVO order took over that job.', hi: 'कारक प्रत्यय हटने पर कर्ता-कर्म पहचानने के लिए निश्चित SVO क्रम आवश्यक हो गया।' } }],
      test: [{ id: 't-71-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "Mouse → mice" is a surviving trace of Old English vowel mutation (umlaut).', hi: 'सही या गलत: "mouse → mice" प्राचीन अंग्रेज़ी के स्वर परिवर्तन का अवशेष है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Old plural vowel mutation survives in foot/feet, tooth/teeth, mouse/mice.', hi: 'foot/feet और mouse/mice ऐतिहासिक स्वर परिवर्तन के अवशेष हैं।' } }],
      mnemonic: { cue: { en: 'Cases Fell → Word Order Froze (SVO)!', hi: 'कारक प्रत्यय घटे → शब्द-क्रम (SVO) पक्का हुआ!' }, helpsRemember: { en: 'Main historical shift in English syntax.', hi: 'अंग्रेज़ी वाक्यविन्यास का मुख्य ऐतिहासिक बदलाव।' }, example: { en: 'thou/thee/ye → unified "you".', hi: 'thou/thee से एकल "you" का विकास।' }, limits: { en: 'Pronouns (I/me, he/him, she/her) still preserve older case distinctions!', hi: 'सर्वनामों (I/me, he/him) में आज भी पुराना कारक भेद बचा है।' } }
    },
    {
      id: 'ch-72-corpus-linguistics',
      intro: { en: 'Corpus linguistics tests grammar claims against large collections of authentic spoken and written texts using concordance lines, frequency counts, and register comparison.', hi: 'कॉर्पस भाषाविज्ञान वास्तविक पाठों के विशाल संग्रह (Corpus) में आवृत्ति, प्रसंग और रजिस्टर तुलना द्वारा व्याकरणिक दावों का साक्ष्य-आधारित परीक्षण करता है।' },
      topicTitle: { en: 'Concordance Lines, Frequency & Limitations of Corpus Evidence', hi: 'कॉनकॉर्डेंस, आवृत्ति और कॉर्पस साक्ष्य की सीमाएँ' },
      subTitle: { en: 'Introductory Research Orientation (Using Illustrative Sample Data)', hi: 'शोध परिचय: नमूना कॉर्पस विश्लेषण' },
      what: { en: 'A KWIC (Key Word in Context) concordance aligns a target word in the center so researchers can inspect its left/right patterns. Remember: high frequency shows what is common, NOT automatically every possible grammatical sentence, and rare valid sentences may not appear in a small corpus!', hi: 'KWIC कॉनकॉर्डेंस किसी शब्द के दाएँ-बाएँ आने वाले पैटर्न दिखाता है। ध्यान दें: कॉर्पस में किसी वाक्य का न मिलना यह सिद्ध नहीं करता कि वह व्याकरण की दृष्टि से असंभव है।' },
      formula: 'Illustrative KWIC:  ...they were [interested in] learning...  |  ...keen [on] joining...  (Preposition + V-ing)',
      examples: [
        { level: 'Research', en: 'Sample KWIC observation (illustrative): "less + plural countable" (e.g., "less people") appears frequently in informal speech, whereas edited academic prose overwhelmingly selects "fewer people".', hi: 'नमूना कॉर्पस अवलोकन दर्शाता है कि औपचारिक लेखन में "fewer" और बोलचाल में कभी-कभी "less" मिलता है।' }
      ],
      mistake: { wrong: 'Claiming a corpus proves a construction is "impossible" just because zero hits appeared in one sample.', right: 'State corpus findings accurately with sample scope, register, and limitations.', reason: { en: 'Absence of evidence in a finite corpus is not proof of ungrammaticality.', hi: 'सीमित कॉर्पस में किसी उदाहरण का न मिलना उसकी व्याकरणिक असंभवता का प्रमाण नहीं है।' } },
      diagram: 'roadmap-stages',
      sim: 'kwic-corpus',
      enVsHi: { en: 'Note: This offline chapter illustrates corpus methods with transparent sample patterns rather than claiming live external corpus statistics.', hi: 'नोट: यह ऑफ़लाइन पाठ बिना किसी काल्पनिक आँकड़े का दावा किए उदाहरणों द्वारा कॉर्पस पद्धति समझाता है।' },
      quiz: [{ id: 'q-72-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'What does a KWIC concordance display?', hi: 'KWIC कॉनकॉर्डेंस क्या दिखाता है?' }, options: ['Only dictionary definitions', 'A target word aligned in the middle with its surrounding left and right context lines'], answer: 'A target word aligned in the middle with its surrounding left and right context lines', explanation: { en: 'KWIC = Key Word in Context.', hi: 'KWIC शब्द को उसके वास्तविक संदर्भ के साथ पंक्तिबद्ध दिखाता है।' } }],
      test: [{ id: 't-72-1', type: 'true-false', difficulty: 'hard', prompt: { en: 'True or False: If a sentence never occurs in a 1-million-word corpus, it must be ungrammatical.', hi: 'सही या गलत: यदि कोई वाक्य 10 लाख शब्दों के कॉर्पस में न मिले, तो वह निश्चित ही व्याकरणतः गलत है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Finite corpora cannot contain every possible grammatical sentence.', hi: 'सीमित संग्रह में हर संभव सही वाक्य मिलना आवश्यक नहीं है।' } }],
      mnemonic: { cue: { en: 'Corpus Shows What IS Common by Register — Not Everything Possible!', hi: 'कॉर्पस प्रचलन और रजिस्टर दिखाता है—यह हर संभव वाक्य की सीमा तय नहीं करता!' }, helpsRemember: { en: 'Scope and limits of corpus evidence.', hi: 'कॉर्पस साक्ष्य की सीमा।' }, example: { en: 'Compare spoken vs academic sub-corpora.', hi: 'मौखिक बनाम शैक्षणिक उप-संग्रह की तुलना।' }, limits: { en: 'Always pair corpus evidence with grammatical analysis and clear corpus metadata.', hi: 'हमेशा कॉर्पस के स्रोत और आकार का उल्लेख करें।' } }
    },
    {
      id: 'ch-73-grammar-frameworks',
      intro: { en: 'No single theory explains all of human language alone. Here we introduce six major frameworks—Traditional, Structural, Generative, Functional, Cognitive, and Usage-Based—fairly and transparently.', hi: 'भाषा को समझने के कई सैद्धांतिक दृष्टिकोण हैं: पारंपरिक, संरचनात्मक, जनरेटिव, कार्यात्मक, संज्ञानात्मक और प्रयोग-आधारित।' },
      topicTitle: { en: 'Comparing Six Linguistic Frameworks', hi: 'छह प्रमुख व्याकरण सिद्धांतों की तुलना' },
      subTitle: { en: 'Syntax-Centred vs Meaning/Function/Usage Perspectives', hi: 'वाक्य-केंद्रित बनाम अर्थ और प्रयोग-केंद्रित सिद्धांत' },
      what: { en: 'Generative grammar models abstract hierarchical rules and innate constraints; Functional grammar (e.g., Hallidayan SFL) focuses on how grammar serves social meaning (Ideational, Interpersonal, Textual); Cognitive & Usage-based construction grammars see language as learned form–meaning pairings ("constructions") shaped by experience and frequency.', hi: 'जनरेटिव सिद्धांत अमूर्त पदानुक्रमित नियमों पर केंद्रित है; कार्यात्मक व्याकरण सामाजिक व संवाद कार्यों को देखता है; संज्ञानात्मक व प्रयोग-आधारित व्याकरण भाषा को अनुभव से सीखे गए रूप-अर्थ जोड़ों के रूप में समझते हैं।' },
      formula: 'Form-focused (Generative / Structural)  ↔  Meaning & Communication-focused (Functional / Cognitive / Usage-based)',
      examples: [
        { level: 'Research', en: 'Analysing "She sneezed the napkin off the table": Usage/Construction grammar explains how the caused-motion construction lends "sneeze" a transitive causal meaning!', hi: 'निर्माण व्याकरण (Construction Grammar) बताता है कि अकर्मक क्रिया भी विशेष संरचना में कारणवाचक अर्थ कैसे पा लेती है।' }
      ],
      mistake: { wrong: 'Presenting one linguistic framework as the only valid truth.', right: 'Compare what questions each framework is best equipped to answer.', reason: { en: 'Frameworks highlight complementary aspects of structure, cognition, and discourse.', hi: 'विभिन्न सिद्धांत संरचना, संज्ञान और संवाद के अलग-अलग पहलुओं को उजागर करते हैं।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'This chapter serves as an introductory orientation; postgraduate seminars explore each framework’s formalisms in dedicated monographs.', hi: 'यह अध्याय सैद्धांतिक परिचय है; आगे की पढ़ाई में प्रत्येक ढाँचे के मूल ग्रंथ पढ़े जाते हैं।' },
      quiz: [{ id: 'q-73-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which perspective treats grammar as learned pairings of form and meaning ("constructions") shaped by usage frequency?', hi: 'कौन-सा सिद्धांत व्याकरण को प्रयोग और आवृत्ति से सीखे गए रूप-अर्थ जोड़ों (constructions) के रूप में देखता है?' }, options: ['Usage-based / Construction Grammar', 'Purely Prescriptive Spelling'], answer: 'Usage-based / Construction Grammar', explanation: { en: 'Construction and usage-based grammars emphasize form–meaning pairings across idioms and abstract patterns.', hi: 'प्रयोग-आधारित और निर्माण व्याकरण रूप-अर्थ जोड़ों पर बल देते हैं।' } }],
      test: [{ id: 't-73-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which framework focuses primarily on how clauses express Ideational, Interpersonal, and Textual functions?', hi: 'कौन-सा सिद्धांत मुख्यतः संवाद कार्यों (Ideational, Interpersonal, Textual) पर केंद्रित है?' }, options: ['Systemic Functional Grammar', 'Phonetic Transcription'], answer: 'Systemic Functional Grammar', explanation: { en: 'Functional grammar analyses language as a resource for making meaning in context.', hi: 'कार्यात्मक व्याकरण संदर्भ में अर्थ निर्माण के कार्यों का विश्लेषण करता है।' } }],
      mnemonic: { cue: { en: 'Generative = Mental Rules; Functional = Social Purpose; Usage-Based = Experience & Frequency.', hi: 'Generative = मानसिक नियम; Functional = संवाद उद्देश्य; Usage-Based = अनुभव व आवृत्ति।' }, helpsRemember: { en: 'Core focus of major frameworks.', hi: 'प्रमुख सिद्धांतों का केंद्रीय विचार।' }, example: { en: 'Pick the lens that fits your research question.', hi: 'अपने शोध प्रश्न के अनुरूप दृष्टिकोण चुनें।' }, limits: { en: 'Introductory overview—always consult primary literature before formal citation.', hi: 'यह परिचयात्मक सारांश है; शोध में मूल पुस्तकों का संदर्भ लें।' } }
    },
    {
      id: 'ch-74-research-methods',
      intro: { en: 'Research in English grammar moves from a focused, answerable research question to transparent data collection, consistent annotation, balanced analysis, and honest reporting of limitations.', hi: 'व्याकरण शोध में एक स्पष्ट शोध प्रश्न से शुरू करके डेटा संग्रह, एनोटेशन, संतुलित विश्लेषण और सीमाओं के ईमानदार उल्लेख तक क्रमबद्ध प्रक्रिया अपनाई जाती है।' },
      topicTitle: { en: 'Designing a Small-Scale Grammar Study', hi: 'लघु व्याकरण शोध की रूपरेखा' },
      subTitle: { en: 'Research Questions, Annotation Reliability & Ethics', hi: 'शोध प्रश्न, एनोटेशन विश्वसनीयता और नैतिकता' },
      what: { en: 'A good research question is specific and testable (e.g., "How frequently do first-year undergraduate essays use passive voice in Methods vs Discussion sections?"). Document inclusion criteria, anonymise learner texts ethically, and state sample limits clearly.', hi: 'अच्छा शोध प्रश्न सटीक और परीक्षण योग्य होता है। डेटा चयन के नियम लिखें, शिक्षार्थियों के लेखों को नैतिक रूप से गुमनाम रखें और अपने नमूने की सीमाएँ स्पष्ट बताएँ।' },
      formula: 'Focused Question → Transparent Data & Criteria → Consistent Annotation → Evidence + Limitations',
      examples: [
        { level: 'Research', en: 'Too broad: "How is English grammar used?"  →  Researchable: "What prepositional patterns follow \'discuss\' in 50 student essays vs 50 journal abstracts?"', hi: 'अस्पष्ट बड़े प्रश्न को मापने योग्य सटीक प्रश्न में बदलना।' }
      ],
      mistake: { wrong: 'Cherry-picking only examples that support a hunch, or inventing statistics.', right: 'Report all counter-examples and never fabricate citations or numbers.', reason: { en: 'Academic integrity depends on reproducible criteria and honest limitations.', hi: 'शोध की विश्वसनीयता पारदर्शी डेटा और ईमानदार विश्लेषण पर टिकती है।' } },
      diagram: 'roadmap-stages',
      sim: 'clause-analyser',
      enVsHi: { en: 'Suggested reading areas for deeper methodology: corpus annotation guidelines, inter-rater agreement (e.g., Cohen’s kappa), and qualitative discourse coding.', hi: 'गहन अध्ययन हेतु सुझाए गए विषय: कॉर्पस एनोटेशन, अंतर-मूल्यांकन सहमति और गुणात्मक प्रवचन कोडिंग।' },
      quiz: [{ id: 'q-74-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which research question is well-scoped for a mini-study?', hi: 'लघु शोध के लिए कौन-सा प्रश्न सबसे उपयुक्त और सटीक है?' }, options: ['Why do people speak English?', 'How do article omission patterns differ across 40 beginner vs 40 intermediate student paragraphs?'], answer: 'How do article omission patterns differ across 40 beginner vs 40 intermediate student paragraphs?', explanation: { en: 'It defines a specific grammatical feature, population, and sample size.', hi: 'इसमें विशिष्ट व्याकरण बिंदु, स्तर और नमूना आकार स्पष्ट हैं।' } }],
      test: [{ id: 't-74-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: Learner writing samples used in grammar research should be anonymised with informed consent where applicable.', hi: 'सही या गलत: शोध में उपयोग किए जाने वाले शिक्षार्थियों के लेखों को गुमनाम रखना और अनुमति लेना नैतिक रूप से आवश्यक है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Ethical research protects contributor privacy and consent.', hi: 'नैतिक शोध में गोपनीयता और सहमति का पालन अनिवार्य है।' } }],
      mnemonic: { cue: { en: 'FINER-E: Focused, Clear Criteria, Reproducible Coding, Honest Limits, Ethical Data.', hi: 'सटीक प्रश्न + स्पष्ट नियम + पारदर्शी कोडिंग + ईमानदार सीमाएँ + नैतिक डेटा।' }, helpsRemember: { en: 'Core grammar research habits.', hi: 'शोध पद्धति के 5 सिद्धांत।' }, example: { en: 'State both what your data shows and what it cannot prove.', hi: 'यह भी लिखें कि आपका डेटा क्या सिद्ध नहीं करता।' }, limits: { en: 'Small classroom samples cannot generalise to all speakers worldwide.', hi: 'छोटे नमूने के आधार पर पूरे विश्व के बारे में सामान्य दावा न करें।' } }
    },
    {
      id: 'ch-75-analysis-projects',
      intro: { en: 'In this capstone chapter, bring together syntax, morphology, semantics, pragmatics, and discourse to analyse authentic passages and compare competing grammatical explanations.', hi: 'इस समापन अध्याय में वाक्यविन्यास, रूपविज्ञान, अर्थविज्ञान, प्रयोगविज्ञान और प्रवचन के सभी उपकरणों को मिलाकर वास्तविक गद्यांशों का विश्लेषण करें।' },
      topicTitle: { en: 'Multi-Layer Passage Analysis & Mini Research Report', hi: 'बहु-स्तरीय गद्यांश विश्लेषण और लघु शोध रिपोर्ट' },
      subTitle: { en: 'Worked Analytical Walkthrough & Competing Interpretations', hi: 'संपूर्ण विश्लेषणात्मक अभ्यास और वैकल्पिक व्याख्याएँ' },
      what: { en: 'A complete grammatical analysis examines: (1) Clause & phrase structure, (2) Tense, aspect, voice & modality, (3) Information flow & cohesion, (4) Register & pragmatic force, and (5) Any borderline or competing analyses.', hi: 'संपूर्ण विश्लेषण में 5 स्तर जाँचे जाते हैं: उपवाक्य संरचना, काल-पक्ष-वाच्य, सूचना प्रवाह, शैली-रजिस्टर और वैकल्पिक व्याकरणिक व्याख्याएँ।' },
      formula: 'Text → [1. Clauses/Phrases] → [2. Verb System] → [3. Cohesion/Theme] → [4. Pragmatics/Register] → [5. Competing Views]',
      examples: [
        { level: 'Research', en: 'Passage: "Although early models predicted steady growth, recent data suggests caution." → Concessive dependent clause + present reporting verb + hedged nominalised object ("caution").', hi: 'विरोधवाचक आश्रित उपवाक्य + संतुलित शैक्षणिक कथन (hedging) का एकीकृत विश्लेषण।' }
      ],
      mistake: { wrong: 'Listing word classes one by one without explaining how they interact in the passage.', right: 'Synthesise structure, meaning, and discourse purpose in a coherent analytical narrative.', reason: { en: 'Advanced analysis connects form to communicative function.', hi: 'उच्च विश्लेषण में रूप और संवाद-उद्देश्य को आपस में जोड़ा जाता है।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Congratulations on reaching Chapter 75! Treat this capstone template as a launchpad for deeper university linguistics or teaching practice.', hi: 'अध्याय 75 तक पहुँचने पर बधाई! इस विश्लेषणात्मक ढाँचे को आगे के उच्च अध्ययन और शिक्षण में उपयोग करें।' },
      quiz: [{ id: 'q-75-1', type: 'short-explanation', difficulty: 'hard', keywords: ['clause', 'concession', 'passive', 'hedge', 'register', 'although'], prompt: { en: 'Analyse the grammar and tone of: "Although errors were detected, the system was refined before release."', hi: 'इस वाक्य के व्याकरण और शैली का संक्षिप्त विश्लेषण लिखें:' }, displayAnswer: 'Fronted concessive adverbial clause ("Although...") + two past simple passives ("were detected", "was refined") foregrounding process/system in formal technical register.', explanation: { en: 'Combines subordination, passive voice for technical focus, and clear temporal relation ("before release").', hi: 'इसमें विरोध उपवाक्य, तकनीकी केंद्रित कर्मवाच्य (Passive) और स्पष्ट समय संबंध का समन्वय है।' } }],
      test: [{ id: 't-75-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which analytical practice shows research maturity?', hi: 'शोध परिपक्वता किस बात से दिखती है?' }, options: ['Ignoring ambiguous examples', 'Explaining why two grammatical analyses are possible and stating criteria for preferring one'], answer: 'Explaining why two grammatical analyses are possible and stating criteria for preferring one', explanation: { en: 'Transparent comparison of competing analyses is core to academic linguistics.', hi: 'वैकल्पिक व्याख्याओं की पारदर्शी तुलना ही उच्च शोध का आधार है।' } }],
      mnemonic: { cue: { en: '5-Layer Scan: Structure → Verbs → Cohesion → Pragmatics → Alternatives.', hi: '5-स्तरीय विश्लेषण: संरचना → क्रिया → संबद्धता → संदर्भ → विकल्प।' }, helpsRemember: { en: 'Capstone analysis workflow.', hi: 'संपूर्ण गद्यांश विश्लेषण क्रम।' }, example: { en: 'Apply all 5 layers to a 100-word editorial or abstract.', hi: 'किसी संपादकीय या सारांश पर सभी 5 स्तर लागू करें।' }, limits: { en: 'This course gives a structured foundation; specialized PhD work engages full primary corpora and peer-reviewed theory.', hi: 'यह अध्याय एक मजबूत आधार प्रदान करता है; पूर्ण पीएचडी शोध हेतु मूल ग्रंथ और बड़े कॉर्पस का अध्ययन आवश्यक है।' } }
    }
  ];

  specs.forEach((cfg) => {
    const slug = cfg.id.replace(/[^a-z0-9]+/g, '-');
    const cleanEx0 = (cfg.examples[0] && cfg.examples[0].en || '').replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1');
    const exHi0 = (cfg.examples[0] && cfg.examples[0].hi) || '';

    const extraActs = [
      {
        id: 'q-' + slug + '-tf',
        type: 'true-false',
        difficulty: 'hard',
        prompt: {
          en: 'True or False: "' + cfg.mnemonic.cue.en + '" captures the central distinction of ' + cfg.topicTitle.en + '.',
          hi: 'सही या गलत: "' + cfg.mnemonic.cue.hi + '" इस विषय के मुख्य सिद्धांत को दर्शाता है।'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mnemonic.helpsRemember
      },
      {
        id: 'q-' + slug + '-mcq2',
        type: 'mcq',
        difficulty: 'hard',
        prompt: {
          en: 'Which methodological stance matches modern linguistic analysis here?',
          hi: 'इस संदर्भ में आधुनिक भाषावैज्ञानिक दृष्टिकोण कौन-सा है?'
        },
        options: [cfg.mistake.right, cfg.mistake.wrong],
        answer: cfg.mistake.right,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-tf2',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: In linguistics, "' + cfg.mistake.wrong + '" is considered accurate analytical practice.',
          hi: 'सही या गलत: भाषाविज्ञान में "' + cfg.mistake.wrong + '" सटीक विश्लेषणात्मक पद्धति मानी जाती है।'
        },
        answer: 'false',
        displayAnswer: 'False',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-match',
        type: 'match',
        difficulty: 'hard',
        prompt: {
          en: 'Match each analytical concept to its summary or example:',
          hi: 'प्रत्येक भाषावैज्ञानिक अवधारणा को उसके सारांश या उदाहरण से मिलाएँ:'
        },
        pairs: [
          { left: 'Core Formula', right: cfg.formula.split('|')[0].trim().slice(0, 62) },
          { left: 'Recommended Practice', right: cfg.mistake.right.slice(0, 62) },
          { left: 'Analytical Pitfall', right: cfg.mistake.wrong.slice(0, 62) },
          { left: 'Methodological Limit', right: cfg.mnemonic.limits.en.slice(0, 62) }
        ],
        displayAnswer: cfg.formula.split('|')[0].trim() + ' | ' + cfg.mistake.right,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-short',
        type: 'short-explanation',
        difficulty: 'hard',
        keywords: ['analysis', 'context', 'structure', 'form', 'function', 'meaning', 'grammar', 'evidence'],
        prompt: {
          en: 'Summarise the methodological caveat or distinction behind: ' + cfg.topicTitle.en,
          hi: cfg.topicTitle.hi + ' से जुड़ी मुख्य विश्लेषणात्मक सावधानी संक्षेप में लिखें।'
        },
        displayAnswer: cfg.mistake.reason.en + ' Limit: ' + cfg.mnemonic.limits.en,
        explanation: cfg.mnemonic.limits
      }
    ];

    const extraTests = [
      {
        id: 't-' + slug + '-2',
        type: 'mcq',
        difficulty: 'hard',
        prompt: {
          en: 'Which best reflects the nuance/limitation noted for ' + cfg.topicTitle.en + '?',
          hi: 'इस विषय की महत्वपूर्ण सीमा या सूक्ष्म अंतर कौन-सा विकल्प बताता है?'
        },
        options: [cfg.mnemonic.limits.en, 'One simplistic rule solves every natural-language case without exception.'],
        answer: cfg.mnemonic.limits.en,
        explanation: cfg.mnemonic.limits
      },
      {
        id: 't-' + slug + '-3',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + cfg.mistake.right + '"',
          hi: 'सही या गलत: "' + cfg.mistake.right + '" — क्या यह विश्लेषणात्मक सिद्धांत सही है?'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mistake.reason
      },
      {
        id: 't-' + slug + '-4',
        type: 'mcq',
        difficulty: 'hard',
        prompt: {
          en: 'Which cross-linguistic or theoretical takeaway is highlighted in this chapter?',
          hi: 'इस अध्याय में कौन-सा प्रमुख सैद्धांतिक या तुलनात्मक निष्कर्ष बताया गया है?'
        },
        options: [cfg.enVsHi.en, 'Hindi and English grammatical structures work identically in every feature.'],
        answer: cfg.enVsHi.en,
        explanation: cfg.enVsHi
      }
    ];

    stage5[cfg.id] = {
      quickIntro: cfg.intro,
      prereqCheck: { en: 'Builds on Stage 3–4 syntax, morphology, and academic grammar.', hi: 'यह अध्याय Stage 3–4 के वाक्यविन्यास और शैक्षणिक व्याकरण पर आधारित है।' },
      topics: [{
        id: cfg.id + '-t1',
        title: cfg.topicTitle,
        subtopics: [
          {
            id: cfg.id + '-sub1',
            title: cfg.subTitle,
            coverageStatus: 'complete',
            whatItIs: cfg.what,
            whyItMatters: { en: 'Provides rigorous analytical vocabulary for university linguistics and research.', hi: 'विश्वविद्यालय स्तरीय भाषाविज्ञान और शोध के लिए सटीक विश्लेषणात्मक आधार देता है।' },
            howItWorks: cfg.what,
            formula: cfg.formula,
            examples: cfg.examples,
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          },
          {
            id: cfg.id + '-sub2',
            title: { en: 'Analytical Diagnostics, Hindi-English Typology & Scope Limits', hi: 'विश्लेषणात्मक परीक्षण, भाषा-तुलना और सैद्धांतिक सीमाएँ' },
            coverageStatus: 'complete',
            whatItIs: {
              en: cfg.enVsHi.en + ' Analytical scope: ' + cfg.mnemonic.limits.en,
              hi: cfg.enVsHi.hi + ' विश्लेषणात्मक सीमा: ' + cfg.mnemonic.limits.hi
            },
            formula: cfg.formula,
            examples: [
              { level: 'Advanced', en: cleanEx0, hi: exHi0 },
              { level: 'Advanced', en: cfg.mnemonic.example.en, hi: cfg.mnemonic.example.hi }
            ],
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          }
        ]
      }],
      rules: [
        { kind: 'definition', title: cfg.topicTitle, body: cfg.what },
        { kind: 'contrast', title: { en: 'Cross-Linguistic Perspective (English & Hindi)', hi: 'तुलनात्मक दृष्टिकोण (अंग्रेज़ी व हिंदी)' }, body: cfg.enVsHi },
        { kind: 'caution', title: { en: 'Methodological Scope & Nuance', hi: 'सैद्धांतिक सीमा एवं सावधानी' }, body: cfg.mnemonic.limits }
      ],
      tables: [{
        title: { en: 'Analytical Framework Reference', hi: 'विश्लेषणात्मक संदर्भ तालिका' },
        headers: ['Concept / Test', 'Example / Evidence', { en: 'Hindi Summary', hi: 'हिंदी सारांश' }],
        rows: cfg.examples.map((e) => [cfg.formula.split('|')[0].trim(), e.en.replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1'), e.hi])
          .concat([['Analytical Principle', cfg.mistake.right, cfg.mistake.reason.hi]])
      }],
      diagrams: [{ builder: cfg.diagram, caption: cfg.topicTitle }],
      examples: cfg.examples,
      exampleAnalysis: [
        { sentence: cfg.examples[0].en, breakdown: { en: 'Note the distinction between form, meaning, and communicative context.', hi: 'रूप, अर्थ और संवाद संदर्भ के बीच के संबंध को देखें।' } },
        { sentence: cfg.mistake.right, breakdown: cfg.mistake.reason }
      ],
      commonMistakes: [cfg.mistake],
      enVsHi: cfg.enVsHi,
      guidedPractice: [
        { problem: { en: 'Evaluate: ' + cfg.mistake.wrong, hi: 'इस दावे/प्रयोग का मूल्यांकन करें।' }, steps: { en: 'Linguistic resolution → ' + cfg.mistake.right, hi: 'भाषावैज्ञानिक समाधान → ' + cfg.mistake.right } },
        { problem: { en: 'Apply test on: ' + cfg.mnemonic.example.en, hi: 'इस उदाहरण पर सिद्धांत लागू करें।' }, steps: cfg.mnemonic.limits }
      ],
      simulation: { type: cfg.sim, title: { en: 'Analytical Grammar Explorer', hi: 'विश्लेषणात्मक व्याकरण प्रयोग' } },
      mindMapDiagram: { builder: cfg.diagram, caption: cfg.topicTitle },
      flashcards: [
        { id: 'fc-' + cfg.id + '-1', front: cfg.subTitle, back: cfg.what },
        { id: 'fc-' + cfg.id + '-2', front: { en: 'Key Analytical Caution?', hi: 'प्रमुख विश्लेषणात्मक सावधानी?' }, back: { en: cfg.mistake.right, hi: cfg.mistake.reason.hi } },
        { id: 'fc-' + cfg.id + '-3', front: { en: 'Memory Framework for ' + cfg.topicTitle.en + '?', hi: cfg.topicTitle.hi + ' का स्मृति सूत्र?' }, back: cfg.mnemonic.cue },
        { id: 'fc-' + cfg.id + '-4', front: { en: 'Theoretical scope/caveat?', hi: 'प्रमुख सैद्धांतिक सीमा?' }, back: cfg.mnemonic.limits }
      ],
      activities: (cfg.quiz || []).concat(extraActs),
      chapterTest: (cfg.test || []).concat(extraTests),
      summary: [cfg.what, cfg.enVsHi, { en: 'Analytical principle: ' + cfg.mistake.right, hi: 'विश्लेषणात्मक सूत्र: ' + cfg.mnemonic.cue.hi }],
      memoryNotes: [
        cfg.mnemonic,
        { cue: { en: 'Principle: ' + cfg.mistake.right, hi: 'मुख्य सिद्धांत: ' + cfg.mistake.right }, helpsRemember: cfg.mistake.reason, example: cfg.mnemonic.example, limits: cfg.mnemonic.limits }
      ],
      examSheet: [
        { en: 'Core Formula: ' + cfg.formula + ' | Key Principle: ' + cfg.mistake.right, hi: cfg.mistake.reason.hi },
        { en: 'Scope Limit: ' + cfg.mnemonic.limits.en, hi: cfg.mnemonic.limits.hi }
      ],
      faqs: [
        { q: { en: 'Is this chapter a complete substitute for a university linguistics degree?', hi: 'क्या यह अध्याय विश्वविद्यालय की पूरी डिग्री का विकल्प है?' }, a: { en: 'No—it provides a clear, rigorous introductory orientation and suggested reading concepts; full degrees involve extended primary literature and supervised research.', hi: 'नहीं—यह एक स्पष्ट और सुदृढ़ परिचयात्मक मार्गदर्शक है; पूर्ण डिग्री के लिए मूल शोध-ग्रंथों और मार्गदर्शन में गहन अध्ययन आवश्यक होता है।' } },
        { q: { en: 'What analytical pitfall should learners avoid here?', hi: 'इस विषय में कौन-सी प्रमुख विश्लेषणात्मक भूल से बचना चाहिए?' }, a: cfg.mistake.reason }
      ],
      furtherChallenge: { en: 'Suggested Reading & Project: Select a 150-word published English text and annotate its clauses, verb forms, cohesive ties, and any competing grammatical analyses.', hi: 'परियोजना सुझाव: किसी प्रकाशित अंग्रेज़ी लेख से 150 शब्दों का अनुच्छेद चुनें और उसके उपवाक्य, क्रिया रूप, संबद्धता तथा वैकल्पिक व्याख्याओं पर लघु टिप्पणी लिखें।' }
    };
  });

  global.GrammarData.registerStage(5, stage5);
})(window);
