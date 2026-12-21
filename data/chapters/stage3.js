/* ==========================================================================
   GrammarSimulator — Stage 3 Chapters (Ch 40–50: Phrases, Clauses & Complex Grammar)
   ========================================================================== */
(function (global) {
  'use strict';

  const stage3 = {};
  const specs = [
    {
      id: 'ch-40-phrases',
      intro: { en: 'A phrase is a grammatical unit of one or more words built around a head word, WITHOUT a subject + finite verb pair.', hi: 'वाक्यांश (Phrase) एक शीर्ष शब्द के चारों ओर बना शब्द-समूह है जिसमें अपना कर्ता और सीमित क्रिया नहीं होती।' },
      topicTitle: { en: 'Phrase Types, Heads & Modifiers', hi: 'वाक्यांश के प्रकार, शीर्ष शब्द और विशेषक' },
      subTitle: { en: 'Noun, Verb, Adjective, Adverb, Prepositional, Infinitive & Participial Phrases', hi: 'संज्ञा, क्रिया, विशेषण, क्रियाविशेषण, पूर्वसर्ग और कृदंत वाक्यांश' },
      what: { en: 'Every phrase takes its name from its head word: "the old wooden box" = Noun Phrase (head: box); "has been working" = Verb Phrase; "on the top shelf" = Prepositional Phrase.', hi: 'हर वाक्यांश का नाम उसके मुख्य शब्द (Head) से तय होता है: "the old wooden box" = संज्ञा वाक्यांश (मुख्य शब्द: box); "on the top shelf" = पूर्वसर्ग वाक्यांश।' },
      formula: 'Phrase = [Pre-modifiers] + HEAD + [Post-modifiers]   (No finite Subject + Verb)',
      examples: [
        { level: 'Medium', en: '[[subj:The boy in the blue shirt]] won the race. (Noun Phrase with post-modifying PP)', hi: 'नीली कमीज़ वाला लड़का दौड़ जीत गया।' },
        { level: 'Challenging', en: '[[mod:Walking along the river]], we saw a heron. (Participial Phrase)', hi: 'नदी के किनारे टहलते हुए हमने एक बगुला देखा।' }
      ],
      mistake: { wrong: 'Confusing "on the table" (phrase) with a clause.', right: 'A phrase lacks Subject + Finite Verb; a clause has both.', reason: { en: '"on the table" has no verb, so it is a prepositional phrase.', hi: '"on the table" में कोई क्रिया नहीं है, इसलिए यह वाक्यांश है, उपवाक्य नहीं।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi often places modifiers BEFORE the noun (नीली कमीज़ वाला लड़का), while English puts long prepositional/relative modifiers AFTER the head noun ("the boy in the blue shirt").', hi: 'हिंदी में लंबी विशेषता संज्ञा से पहले आती है, जबकि अंग्रेज़ी में पूर्वसर्ग वाक्यांश ("in the blue shirt") मुख्य संज्ञा के बाद आता है।' },
      quiz: [{ id: 'q-40-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'What is the head word of "all those fresh red apples on the table"?', hi: '"all those fresh red apples on the table" वाक्यांश का मुख्य शब्द (Head) क्या है?' }, options: ['fresh', 'apples', 'table'], answer: 'apples', explanation: { en: 'The whole phrase refers to "apples", making it a Noun Phrase.', hi: 'पूरा वाक्यांश "apples" के बारे में है, इसलिए यह संज्ञा वाक्यांश है।' } }],
      test: [{ id: 't-40-1', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: A phrase contains both a subject and a finite verb.', hi: 'सही या गलत: वाक्यांश में अपना कर्ता और सीमित क्रिया दोनों होते हैं।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'A clause has a subject and finite verb; a phrase does not.', hi: 'कर्ता और सीमित क्रिया उपवाक्य (Clause) में होते हैं, वाक्यांश में नहीं।' } }],
      mnemonic: { cue: { en: 'Phrase = No Finite Pair; Clause = Has S + Finite V.', hi: 'Phrase = बिना कर्ता-क्रिया जोड़ी; Clause = कर्ता + सीमित क्रिया।' }, helpsRemember: { en: 'Separates phrases from clauses instantly.', hi: 'वाक्यांश और उपवाक्य में अंतर।' }, example: { en: 'in the morning (Phrase) vs when morning came (Clause).', hi: 'सुबह में (वाक्यांश) बनाम जब सुबह हुई (उपवाक्य)।' }, limits: { en: 'Non-finite clauses (e.g., "to win the prize") behave like reduced clauses.', hi: 'असीमित उपवाक्य (to win...) संक्षिप्त उपवाक्य कहलाते हैं।' } }
    },
    {
      id: 'ch-41-clauses-intro',
      intro: { en: 'A clause contains a subject and a predicate. Independent clauses stand alone as full sentences; dependent clauses rely on a main clause.', hi: 'उपवाक्य (Clause) में अपना कर्ता और विधेय होता है। स्वतंत्र उपवाक्य अकेले पूरा वाक्य बन सकता है, पर आश्रित उपवाक्य मुख्य उपवाक्य पर निर्भर रहता है।' },
      topicTitle: { en: 'Independent vs Dependent & Finite vs Non-finite Clauses', hi: 'स्वतंत्र बनाम आश्रित और सीमित बनाम असीमित उपवाक्य' },
      subTitle: { en: 'Clause Boundaries & Subordination Signals', hi: 'उपवाक्य की सीमाएँ और आश्रित संकेत' },
      what: { en: 'Count finite verbs (verbs marked for tense/agreement) to count main/subordinate finite clauses. Dependent clauses function as Nouns, Adjectives (Relative), or Adverbs.', hi: 'जितनी सीमित क्रियाएँ, सामान्यतः उतने ही सीमित उपवाक्य। आश्रित उपवाक्य संज्ञा, विशेषण या क्रियाविशेषण का काम करते हैं।' },
      formula: 'Independent Clause (Stands Alone)  +  Dependent Clause (Subordinator + S + V)',
      examples: [
        { level: 'Medium', en: '[[subj:She]] [[verb:smiled]] [[mod:when the results arrived]].', hi: 'जब परिणाम आए तो वह मुस्कुराई।' },
        { level: 'Challenging', en: '[[subj:What you decide]] [[verb:matters]] to everyone.', hi: 'आप जो निर्णय लेते हैं वह सबके लिए मायने रखता है।' }
      ],
      mistake: { wrong: '*Although she worked very hard. (Written alone as a sentence)', right: 'Although she worked very hard, she took time to rest.', reason: { en: 'A dependent clause alone is a fragment in formal writing.', hi: 'केवल आश्रित उपवाक्य को अलग पूर्ण वाक्य के रूप में न छोड़ें।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Every finite English clause needs an explicit subject ("It is raining", not *Is raining), unlike Hindi where subjects can drop in context.', hi: 'अंग्रेज़ी के हर सीमित उपवाक्य में स्पष्ट कर्ता (जैसे It/There) आवश्यक होता है।' },
      quiz: [{ id: 'q-41-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which part of "Stay here until I return" is the dependent clause?', hi: '"Stay here until I return" में आश्रित उपवाक्य कौन-सा है?' }, options: ['Stay here', 'until I return'], answer: 'until I return', explanation: { en: '"until I return" starts with subordinator "until" and cannot stand alone.', hi: '"until I return" संयोजक "until" से शुरू होने वाला आश्रित उपवाक्य है।' } }],
      test: [{ id: 't-41-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'How many finite clauses are in "When I called, she was studying"?', hi: '"When I called, she was studying" में कितने सीमित उपवाक्य हैं?' }, options: ['1', '2', '3'], answer: '2', explanation: { en: '"When I called" (dependent) + "she was studying" (independent).', hi: 'दो उपवाक्य: When I called और she was studying।' } }],
      mnemonic: { cue: { en: 'Subordinator (because/when/if/that/which) turns an independent clause into a dependent one!', hi: 'because/when/if/that जोड़ते ही स्वतंत्र उपवाक्य आश्रित बन जाता है!' }, helpsRemember: { en: 'Spotting dependent clauses.', hi: 'आश्रित उपवाक्य पहचानना।' }, example: { en: 'It rained (Ind) → Because it rained (Dep).', hi: 'बारिश हुई → क्योंकि बारिश हुई।' }, limits: { en: 'FANBOYS (and, but, so) link clauses WITHOUT making them dependent.', hi: 'FANBOYS उपवाक्यों को आश्रित नहीं बनाते।' } }
    },
    {
      id: 'ch-42-noun-clauses',
      intro: { en: 'A noun clause is a dependent clause that does the job of a noun—serving as subject, object, complement, or object of a preposition.', hi: 'संज्ञा उपवाक्य (Noun Clause) वह आश्रित उपवाक्य है जो वाक्य में संज्ञा की तरह कर्ता, कर्म या पूरक का कार्य करता है।' },
      topicTitle: { en: 'That-Clauses, Wh-Clauses & Embedded Questions', hi: 'That-उपवाक्य, Wh-उपवाक्य और अंतर्निहित प्रश्न' },
      subTitle: { en: 'Word Order Inside Embedded Questions', hi: 'अंतर्निहित प्रश्नों में शब्द-क्रम' },
      what: { en: 'Noun clauses begin with that, whether/if, or wh-words (what, who, where, why, how). Inside an embedded wh-clause, ALWAYS use statement order (S + V), NEVER question inversion!', hi: 'संज्ञा उपवाक्य that, whether/if या wh-शब्द से शुरू होते हैं। अंतर्निहित प्रश्न में हमेशा सामान्य क्रम (S + V) रखें।' },
      formula: 'I know + [that she is honest]  |  Tell me + [where he lives] (NOT *where does he live)',
      examples: [
        { level: 'Medium', en: '[[subj:What he explained]] [[verb:was]] completely clear. (Subject)', hi: 'उन्होंने जो समझाया वह बिल्कुल स्पष्ट था।' },
        { level: 'Challenging', en: 'Nobody knows [[obj:whether the train will arrive on time]]. (Object)', hi: 'कोई नहीं जानता कि ट्रेन समय पर आएगी या नहीं।' }
      ],
      mistake: { wrong: '*I don’t know why did he leave early.', right: 'I don’t know why he left early.', reason: { en: 'Embedded questions use S + V order without do/did inversion.', hi: 'वाक्य के अंदर आने वाले प्रश्न में did हटाकर सामान्य क्रम ("why he left") लिखें।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Replace the whole noun clause with "it" or "something" to test it: "I know [what you mean]" → "I know IT".', hi: 'पूरे उपवाक्य की जगह "it/something" रखकर देखें; यदि वाक्य सही लगे तो वह संज्ञा उपवाक्य है!' },
      quiz: [{ id: 'q-42-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct embedded clause:', hi: 'सही संज्ञा उपवाक्य चुनें:' }, options: ['Please tell me where is the library.', 'Please tell me where the library is.'], answer: 'Please tell me where the library is.', explanation: { en: 'Noun clause keeps S + V ("the library is").', hi: 'संज्ञा उपवाक्य में कर्ता ("the library") क्रिया से पहले रहता है।' } }],
      test: [{ id: 't-42-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "That she won surprised us", the noun clause acts as:', hi: '"That she won" की भूमिका क्या है?' }, options: ['Subject', 'Direct Object', 'Adverbial'], answer: 'Subject', explanation: { en: 'It is the subject of the verb "surprised".', hi: 'यह क्रिया "surprised" का कर्ता है।' } }],
      mnemonic: { cue: { en: 'The "IT" Test: If the clause can be replaced by "it", it is a Noun Clause!', hi: '"IT" परीक्षण: यदि पूरे उपवाक्य की जगह "it" आ सके, तो वह Noun Clause है!' }, helpsRemember: { en: 'Identifies noun clauses effortlessly.', hi: 'संज्ञा उपवाक्य की त्वरित पहचान।' }, example: { en: 'I believe [that she is right] → I believe IT.', hi: 'मुझे विश्वास है → I believe IT।' }, limits: { en: '"that" can often be omitted in object position ("I know she is right"), NEVER in subject position (*She won surprised us).', hi: 'कर्ता स्थान पर शुरू होने वाले "That" को नहीं हटा सकते।' } }
    },
    {
      id: 'ch-43-relative-clauses',
      intro: { en: 'Adjective (Relative) clauses describe a preceding noun using who, whom, whose, which, that, where, or when.', hi: 'विशेषण/संबंधवाचक उपवाक्य (Relative Clauses) who, which, that आदि के माध्यम से अपने से पहले आई संज्ञा की विशेषता बताते हैं।' },
      topicTitle: { en: 'Defining vs Non-Defining Relative Clauses', hi: 'परिभाषित बनाम अपरिभाषित संबंधवाचक उपवाक्य' },
      subTitle: { en: 'Commas, "that" vs "which", Omission & Preposition Placement', hi: 'अल्प विराम, that बनाम which और सर्वनाम लोप' },
      what: { en: 'Defining clauses identify WHICH noun (no commas; "that" allowed; object pronoun can be dropped: "the book (that) I read"). Non-defining clauses add extra info about an already clear noun (commas REQUIRED; NEVER use "that"!; cannot drop pronoun).', hi: 'Defining उपवाक्य आवश्यक पहचान बताता है (कॉमा नहीं, that चलता है)। Non-defining अतिरिक्त जानकारी देता है (दोनों तरफ कॉमा अनिवार्य, "that" वर्जित!)।' },
      formula: 'Defining: The girl who won is my friend.   |   Non-defining: My sister, who lives in Pune, is a doctor.',
      examples: [
        { level: 'Medium', en: 'The laptop [[mod:that I bought yesterday]] works fast. (Defining)', hi: 'जो लैपटॉप मैंने कल खरीदा वह तेज़ चलता है।' },
        { level: 'Challenging', en: 'Jaipur, [[mod:which is called the Pink City]], attracts many tourists. (Non-defining)', hi: 'जयपुर, जिसे गुलाबी शहर कहा जाता है, कई पर्यटकों को आकर्षित करता है।' }
      ],
      mistake: { wrong: '*The boy who he helped me is kind. / *My mother, that is a teacher, loves books.', right: 'The boy who helped me is kind. / My mother, who is a teacher, loves books.', reason: { en: 'Do NOT repeat "he" after "who". Never use "that" inside a comma-separated non-defining clause.', hi: '"who" के बाद दोबारा "he" न लगाएँ। कॉमा वाले अपरिभाषित उपवाक्य में "that" नहीं, "who/which" आता है।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi puts relative clauses with जो... वह before or after; English places the relative clause IMMEDIATELY after the noun it describes.', hi: 'अंग्रेज़ी में संबंधवाचक उपवाक्य ठीक उस संज्ञा के बाद रखा जाता है जिसकी वह विशेषता बताता है।' },
      quiz: [{ id: 'q-43-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct non-defining relative clause:', hi: 'सही अपरिभाषित उपवाक्य चुनें:' }, options: ['Delhi, that is India’s capital, is historic.', 'Delhi, which is India’s capital, is historic.'], answer: 'Delhi, which is India’s capital, is historic.', explanation: { en: 'After a comma in non-defining clauses, use "which" (for things/places), never "that".', hi: 'कॉमा के साथ अपरिभाषित उपवाक्य में "which" आता है, "that" नहीं।' } }],
      test: [{ id: 't-43-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Remove the extra pronoun: "The man who he called is my uncle."', hi: 'अतिरिक्त सर्वनाम हटाकर सही करें: "The man who he called is my uncle."' }, answer: 'The man who called is my uncle.', acceptedVariants: ['The man who called is my uncle'], explanation: { en: '"who" already serves as the subject of "called", so drop "he".', hi: '"who" स्वयं कर्ता है, इसलिए "he" अनावश्यक है।' } }],
      mnemonic: { cue: { en: 'Commas = Extra Info = NO "that" & NO Dropping!', hi: 'कॉमा = अतिरिक्त जानकारी = "that" मना है!' }, helpsRemember: { en: 'Defining vs non-defining rules.', hi: 'Defining और Non-defining का मुख्य अंतर।' }, example: { en: 'The car that stopped... vs My car, which is red,...', hi: 'वह कार जो रुकी... बनाम मेरी कार, जो लाल है,...' }, limits: { en: 'In "This is the house in which I grew up", a preposition directly before a relative pronoun forbids "that" (*in that).', hi: 'Preposition के तुरंत बाद "that" नहीं आता ("in which" सही है, *in that नहीं)।' } }
    },
    {
      id: 'ch-44-adverbial-clauses',
      intro: { en: 'Adverbial clauses act like adverbs, explaining when, why, for what purpose, with what result, under what condition, or despite what contrast an action happens.', hi: 'क्रियाविशेषण उपवाक्य (Adverbial Clauses) समय, कारण, उद्देश्य, परिणाम, शर्त या विरोध की जानकारी देते हैं।' },
      topicTitle: { en: 'Nine Semantic Types of Adverbial Clauses', hi: 'क्रियाविशेषण उपवाक्यों के नौ प्रकार' },
      subTitle: { en: 'Time, Reason, Purpose, Result, Condition, Concession & Punctuation', hi: 'समय, कारण, उद्देश्य, परिणाम, शर्त और विरोध उपवाक्य' },
      what: { en: 'Comma rule: When an adverbial clause comes FIRST, place a comma after it ("When it rained, we stayed in"). When it comes SECOND, usually omit the comma ("We stayed in when it rained").', hi: 'जब आश्रित उपवाक्य वाक्य के आरंभ में आए तो उसके बाद कॉमा लगाएँ; जब वह अंत में आए तो सामान्यतः कॉमा नहीं लगता।' },
      formula: 'Fronted: Subordinator + S + V, Main Clause.   |   End: Main Clause + subordinator + S + V.',
      examples: [
        { level: 'Medium', en: 'She spoke softly [[mod:so that the baby would not wake up]]. (Purpose)', hi: 'उसने धीरे बात की ताकि बच्चा जाग न जाए।' },
        { level: 'Challenging', en: '[[mod:Even though the exam was tough]], she scored well. (Concession)', hi: 'हालाँकि परीक्षा कठिन थी, फिर भी उसने अच्छे अंक पाए।' }
      ],
      mistake: { wrong: '*Despite it rained, we played.', right: 'Although it rained, we played. / Despite the rain, we played.', reason: { en: '"Despite" and "in spite of" are prepositions (followed by a noun/V-ing), NOT conjunctions before S + V.', hi: '"despite" और "in spite of" पूर्वसर्ग हैं (इनके बाद संज्ञा या V-ing आता है); पूरे उपवाक्य के लिए "although" लगाएँ।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Distinguish "so…that" (result: "so tired that he slept") from "so that" (purpose: "studied hard so that he could pass").', hi: '"so…that" परिणाम बताता है, जबकि "so that" उद्देश्य (ताकि) बताता है।' },
      quiz: [{ id: 'q-44-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"____ the heavy traffic, we arrived on time."', hi: 'सही विकल्प चुनें:' }, options: ['Although', 'Despite', 'Because'], answer: 'Despite', explanation: { en: '"the heavy traffic" is a noun phrase (no verb), so preposition "Despite" fits.', hi: '"the heavy traffic" संज्ञा वाक्यांश है, इसलिए पूर्वसर्ग "Despite" सही है।' } }],
      test: [{ id: 't-44-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which subordinator shows PURPOSE?', hi: 'कौन-सा संयोजक उद्देश्य (Purpose) दिखाता है?' }, options: ['in order that / so that', 'until', 'whereas'], answer: 'in order that / so that', explanation: { en: '"so that" introduces purpose.', hi: '"so that" उद्देश्य दिखाता है।' } }],
      mnemonic: { cue: { en: 'Although + Clause (S+V)  |  Despite + Noun/V-ing (NO "of" after Despite!).', hi: 'Although + उपवाक्य (S+V)  |  Despite + संज्ञा/V-ing (Despite के बाद "of" नहीं!)।' }, helpsRemember: { en: 'Concession structures.', hi: 'विरोध दिखाने वाले वाक्यों की मुख्य सावधानी।' }, example: { en: 'Despite being tired (✓) vs Although he was tired (✓).', hi: 'थके होने के बावजूद बनाम यद्यपि वह थका था।' }, limits: { en: '"Despite the fact that + clause" is grammatical, though wordy.', hi: '"Despite the fact that..." व्याकरणतः सही पर लंबा रूप है।' } }
    },
    {
      id: 'ch-45-reduced-clauses',
      intro: { en: 'Reduced and non-finite clauses condense relative and adverbial clauses using participles (-ing / V3) or infinitives, making prose concise—provided the implied subject matches!', hi: 'संक्षिप्त उपवाक्य कृदंत (-ing / V3) या इन्फिनिटिव से वाक्य को छोटा और प्रभावशाली बनाते हैं—बशर्ते दोनों भागों का कर्ता एक ही हो!' },
      topicTitle: { en: 'Participle, Infinitive & Verbless Clauses', hi: 'कृदंत, इन्फिनिटिव और क्रिया-रहित संक्षिप्त उपवाक्य' },
      subTitle: { en: 'Avoiding Dangling Modifiers', hi: 'लटकते विशेषक (Dangling Modifiers) से बचाव' },
      what: { en: 'Active reduction uses V-ing ("The girl sitting near the door..."); passive reduction uses V3 ("Written in 1990, the book..."). In an introductory participle clause, the subject of the MAIN clause MUST be the doer of the participle!', hi: 'सक्रिय रूप के लिए V-ing और कर्मवाच्य के लिए V3 से संक्षिप्त उपवाक्य बनता है। आरंभिक कृदंत का कर्ता मुख्य उपवाक्य के कर्ता से मेल खाना अनिवार्य है!' },
      formula: 'Participle Phrase, [Same Subject] + Main Verb...',
      examples: [
        { level: 'Medium', en: '[[mod:Opening the door]], [[subj:Riya]] found a parcel.', hi: 'दरवाज़ा खोलते ही रिया को एक पार्सल मिला। (दरवाज़ा रिया ने ही खोला — सही!)' },
        { level: 'Challenging', en: '*[[mod:Walking in the park]], [[subj:a tree]] fell down. (Dangling modifier — trees don’t walk!)', hi: '*पार्क में टहलते हुए एक पेड़ गिर गया। (गलत — पेड़ टहल नहीं रहा था!)' }
      ],
      mistake: { wrong: '*Entering the room, the light was off.', right: 'Entering the room, I noticed the light was off.', reason: { en: 'The light did not enter the room; make "I" (the doer) the subject of the main clause.', hi: '"Entering" करने वाला कर्ता ("I") मुख्य उपवाक्य का कर्ता होना चाहिए।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi uses कर-कृदंत (दरवाज़ा खोलकर उसने देखा) very similarly; just verify in English that the noun right after the comma is the real doer.', hi: 'हिंदी के "खोलकर/चलते हुए" की तरह अंग्रेज़ी में कॉमा के ठीक बाद असली कर्ता होना ज़रूरी है।' },
      quiz: [{ id: 'q-45-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which sentence has NO dangling modifier?', hi: 'इनमें से कौन-सा वाक्य त्रुटि-रहित है?' }, options: ['Driving down the road, a deer appeared.', 'Driving down the road, we saw a deer.'], answer: 'Driving down the road, we saw a deer.', explanation: { en: '"we" were driving, so "we" must follow the comma.', hi: 'गाड़ी "we" चला रहे थे, इसलिए कॉमा के बाद "we" होना चाहिए।' } }],
      test: [{ id: 't-45-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Reduce "The letter which was sent yesterday arrived":', hi: 'संक्षिप्त रूप चुनें:' }, options: ['The letter sending yesterday arrived.', 'The letter sent yesterday arrived.'], answer: 'The letter sent yesterday arrived.', explanation: { en: 'Passive meaning ("was sent") reduces to V3 ("sent").', hi: 'Passive अर्थ होने पर V3 ("sent") रहता है।' } }],
      mnemonic: { cue: { en: 'Comma-Next Rule: Who did the -ing action? Put THEM right after the comma!', hi: 'कॉमा के ठीक बाद वही कर्ता रखो जिसने -ing वाला काम किया!' }, helpsRemember: { en: 'Fixes dangling modifiers.', hi: 'Dangling modifier से बचाव।' }, example: { en: 'Having finished homework, Aman went out.', hi: 'गृहकार्य पूरा करके अमन बाहर गया।' }, limits: { en: 'Fixed sentence-adverb expressions like "Generally speaking,..." are accepted exceptions.', hi: '"Generally speaking" जैसी सामान्य अभिव्यक्तियाँ अपवाद हैं।' } }
    },
    {
      id: 'ch-46-coordination-subordination',
      intro: { en: 'Coordination gives ideas equal weight (and, but, or, so); subordination highlights one main idea while placing background cause, time, or contrast in a dependent clause.', hi: 'समन्वय (Coordination) दो विचारों को बराबर महत्व देता है, जबकि अधीनता (Subordination) मुख्य विचार को उभारकर कारण/समय/विरोध को आश्रित बनाती है।' },
      topicTitle: { en: 'Combining Clauses Effectively', hi: 'उपवाक्यों को प्रभावी ढंग से जोड़ना' },
      subTitle: { en: 'Avoiding Run-Ons, Comma Splices & Choppy Prose', hi: 'रन-ऑन वाक्य और कॉमा-स्प्लाइस से बचाव' },
      what: { en: 'Never join two independent clauses with nothing (run-on) or only a comma (comma splice). Fix with: (1) period, (2) comma + FANBOYS, (3) semicolon, or (4) subordinating conjunction.', hi: 'दो स्वतंत्र वाक्यों को बिना चिह्न या केवल कॉमा से न जोड़ें। इसके 4 सही उपाय हैं: पूर्ण विराम, कॉमा + FANBOYS, अर्ध विराम (;), या आश्रित संयोजक।' },
      formula: 'Ind. Clause ; however, Ind. Clause   |   Ind. Clause, and Ind. Clause',
      examples: [
        { level: 'Medium', en: 'The test was hard; [[mark:however,]] everyone tried their best.', hi: 'परीक्षा कठिन थी; फिर भी, सभी ने अपना सर्वश्रेष्ठ प्रयास किया।' }
      ],
      mistake: { wrong: '*The bus was late, however, we reached on time.', right: 'The bus was late; however, we reached on time.', reason: { en: '"however" is a conjunctive adverb, NOT a FANBOYS conjunction, so it needs a semicolon (;) or period before it.', hi: '"however" संयोजक नहीं बल्कि जोड़ने वाला क्रियाविशेषण है; इसके पहले (;) या (.) आता है।' } },
      diagram: 'punctuation-flow',
      sim: 'punctuation-lab',
      enVsHi: { en: 'Varying coordination and subordination prevents monotonous short sentences in English essays.', hi: 'समन्वय और अधीनता के मिश्रण से लेखन प्रवाहमय बनता है।' },
      quiz: [{ id: 'q-46-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which punctuation before "therefore" correctly links two independent clauses?', hi: '"therefore" से दो स्वतंत्र उपवाक्य जोड़ने के लिए कौन-सा रूप सही है?' }, options: ['It rained, therefore, the match stopped.', 'It rained; therefore, the match stopped.'], answer: 'It rained; therefore, the match stopped.', explanation: { en: 'Conjunctive adverbs like "therefore" and "however" require a semicolon or period between two full clauses.', hi: 'therefore/however के पहले अर्ध विराम (;) या पूर्ण विराम (.) लगता है।' } }],
      test: [{ id: 't-46-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "She sang, he played the guitar." is a comma splice.', hi: 'सही या गलत: "She sang, he played the guitar." एक कॉमा-स्प्लाइस त्रुटि है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Two independent clauses cannot be joined by a comma alone.', hi: 'दो स्वतंत्र उपवाक्यों को केवल अल्प विराम से नहीं जोड़ा जा सकता।' } }],
      mnemonic: { cue: { en: 'THAMO words (Therefore, However, Also, Meanwhile, Otherwise) need a ; or . before them!', hi: 'Therefore, However से दो पूर्ण वाक्य जोड़ते समय पहले अर्ध विराम (;) लगाएँ!' }, helpsRemember: { en: 'Correct punctuation with linking adverbs.', hi: 'जोड़ने वाले क्रियाविशेषणों का विराम चिह्न।' }, example: { en: 'I studied; therefore, I passed.', hi: 'मैंने पढ़ा; इसलिए, मैं उत्तीर्ण हुआ।' }, limits: { en: 'When "however" interrupts one single clause ("This, however, is true"), use two commas.', hi: 'जब "however" एक ही उपवाक्य के बीच आए, तो दोनों ओर कॉमा लगता है।' } }
    },
    {
      id: 'ch-47-sentence-transformation',
      intro: { en: 'Sentence transformation rewrites a sentence into another grammatical structure (simple/compound/complex, active/passive, direct/indirect, affirmative/negative) while preserving its core meaning.', hi: 'वाक्य रूपांतरण में मूल अर्थ को बनाए रखते हुए वाक्य की संरचना (सरल/संयुक्त/मिश्र, वाच्य, कथन, तुलना) बदली जाती है।' },
      topicTitle: { en: 'Meaning-Preserving Rewrites', hi: 'अर्थ सुरक्षित रखते हुए वाक्य परिवर्तन' },
      subTitle: { en: 'Too…to ↔ So…that, No sooner…than & Clause Conversion', hi: 'too…to ↔ so…that और सरल-संयुक्त-मिश्र रूपांतरण' },
      what: { en: 'Key school & exam transformations: "too + adj + to V1" ↔ "so + adj + that + S + cannot/could not + V1"; "As soon as..." ↔ "No sooner did + S + V1 + than...".', hi: 'प्रमुख रूपांतरण: "too…to" को "so…that…cannot/could not" में बदलना; "As soon as" को "No sooner did…than" में बदलना।' },
      formula: 'too weak to walk  ↔  so weak that he cannot walk   |   No sooner did + S + V1 + than...',
      examples: [
        { level: 'Medium', en: 'He is [[mark:too]] tired [[mark:to]] continue. ↔ He is [[mark:so]] tired [[mark:that]] he cannot continue.', hi: 'वह इतना थका है कि आगे जारी नहीं रख सकता।' },
        { level: 'Challenging', en: '[[mark:No sooner did]] the bell ring [[mark:than]] the students stood up.', hi: 'जैसे ही घंटी बजी, छात्र खड़े हो गए।' }
      ],
      mistake: { wrong: '*No sooner did he reached home when it rained.', right: 'No sooner did he reach home than it rained.', reason: { en: 'After "did", use base V1 ("reach"), and pair "No sooner" strictly with "than" (never "when").', hi: '"did" के बाद V1 ("reach") आता है और "No sooner" के साथ हमेशा "than" (when नहीं) लगता है।' } },
      diagram: 'passive-transform',
      sim: 'active-passive',
      enVsHi: { en: 'Notice that "No sooner... than" triggers auxiliary inversion ("did he reach") just like a question.', hi: '"No sooner" और "Hardly" से वाक्य शुरू होने पर सहायक क्रिया कर्ता से पहले आती है।' },
      quiz: [{ id: 'q-47-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Transform without changing meaning: "The box is too heavy to lift."', hi: 'बिना अर्थ बदले सही रूपांतरण चुनें:' }, options: ['The box is so heavy that nobody can lift it.', 'The box is very heavy to lift.', 'The box is so heavy that it lifted.'], answer: 'The box is so heavy that nobody can lift it.', explanation: { en: 'too…to corresponds to so…that…cannot.', hi: 'too…to का सही अर्थ so…that…cannot होता है।' } }],
      test: [{ id: 't-47-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Complete: "Hardly had I stepped out ____ it started raining."', hi: 'सही जोड़ा पूरा करें:' }, options: ['than', 'when', 'that'], answer: 'when', explanation: { en: '"Hardly/Scarcely" pairs with "when"; "No sooner" pairs with "than".', hi: '"Hardly/Scarcely" के साथ "when" और "No sooner" के साथ "than" आता है।' } }],
      mnemonic: { cue: { en: 'No soonER → THAN (both comparative!); Hardly/Scarcely → WHEN!', hi: 'No soonER के साथ THAN; Hardly/Scarcely के साथ WHEN!' }, helpsRemember: { en: 'Correlative inversion pairs.', hi: 'दोनों जोड़ों में भ्रम से बचाव।' }, example: { en: 'No sooner did he arrive than... vs Hardly had he arrived when...', hi: 'No sooner...than बनाम Hardly...when।' }, limits: { en: 'Check tense match between main and subordinate clause.', hi: 'दोनों भागों के काल का मिलान अवश्य जाँचें।' } }
    },
    {
      id: 'ch-48-ellipsis-emphasis',
      intro: { en: 'Advanced speakers avoid clumsy repetition with ellipsis and substitution (one/ones, do so), and highlight key information using cleft sentences, fronting, and inversion.', hi: 'उन्नत अंग्रेज़ी में दोहराव से बचने के लिए शब्द-लोप (Ellipsis), प्रतिस्थापन (one/do so) और बल देने के लिए Cleft व व्युत्क्रम (Inversion) प्रयुक्त होते हैं।' },
      topicTitle: { en: 'Ellipsis, Substitution, Clefts & Negative Inversion', hi: 'लोप, प्रतिस्थापन, Cleft वाक्य और नकारात्मक व्युत्क्रम' },
      subTitle: { en: 'It-Clefts, Wh-Clefts & Never/Seldom Inversion', hi: 'It-Cleft, Wh-Cleft और बलपूर्वक व्युत्क्रम' },
      what: { en: 'Substitution replaces a noun with "one/ones" ("I need a blue pen, not a red one") or a verb phrase with "do so". Negative/restrictive adverbials fronted for emphasis ("Never have I seen...", "Only then did she realize...") invert auxiliary + subject.', hi: 'संज्ञा दोहराने से बचने के लिए "one/ones" और क्रिया वाक्यांश के लिए "do so" आता है। "Never/Seldom/Not only" से वाक्य शुरू करने पर सहायक क्रिया कर्ता से पहले आती है।' },
      formula: 'It is/was [Focused Part] that...   |   Never/Rarely/Not only + Aux + Subject + Verb',
      examples: [
        { level: 'Medium', en: 'It was [[mark:Riya]] who solved the puzzle. (It-cleft emphasizing Riya)', hi: 'यह रिया ही थी जिसने पहेली हल की।' },
        { level: 'Challenging', en: '[[mark:Not only did]] she win the medal, but she also broke the record.', hi: 'न केवल उसने पदक जीता, बल्कि उसने रिकॉर्ड भी तोड़ा।' }
      ],
      mistake: { wrong: '*Never I have seen such kindness.', right: 'Never have I seen such kindness.', reason: { en: 'Fronting negative adverb "Never" triggers auxiliary inversion ("have I").', hi: 'वाक्य की शुरुआत में "Never" रखने पर सहायक क्रिया "have" कर्ता "I" से पहले आती है।' } },
      diagram: 'aux-inversion',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi often uses ही (रिया ने ही) for emphasis; English frequently uses It-clefts ("It was Riya who...") or spoken stress.', hi: 'हिंदी के "ही" जैसा बल देने के लिए अंग्रेज़ी में It-cleft ("It was Riya who...") उपयोगी है।' },
      quiz: [{ id: 'q-48-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Choose the formal inverted sentence:', hi: 'सही व्युत्क्रम वाक्य चुनें:' }, options: ['Seldom we have seen such dedication.', 'Seldom have we seen such dedication.'], answer: 'Seldom have we seen such dedication.', explanation: { en: 'Negative/restrictive "Seldom" at the start requires "have we".', hi: 'शुरू में "Seldom" आने पर "have we" क्रम होता है।' } }],
      test: [{ id: 't-48-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Avoid repeating "coat": "My old coat is torn; I will buy a new ____."', hi: 'सही प्रतिस्थापन शब्द चुनें:' }, options: ['one', 'ones', 'it'], answer: 'one', explanation: { en: '"one" substitutes for a singular countable noun ("coat").', hi: 'एकवचन गणनीय संज्ञा के लिए "one" आता है।' } }],
      mnemonic: { cue: { en: 'Fronted Negative = Question Order Without "?" ("Never have I...", "Seldom does she...").', hi: 'शुरू में नकारात्मक शब्द = प्रश्न जैसा क्रम पर अंत में पूर्ण विराम!' }, helpsRemember: { en: 'Negative inversion.', hi: 'नकारात्मक व्युत्क्रम नियम।' }, example: { en: 'Only after testing did we launch.', hi: 'परीक्षण के बाद ही हमने इसे शुरू किया।' }, limits: { en: 'Reserve negative inversion for formal or dramatic emphasis.', hi: 'यह शैली औपचारिक या प्रभावशाली लेखन में ही उपयुक्त है।' } }
    },
    {
      id: 'ch-49-parallelism-modifiers',
      intro: { en: 'Parallelism matches the grammatical form of coordinated items; clear modifier placement prevents unintended ambiguity.', hi: 'समांतरता (Parallelism) जुड़े हुए शब्दों के व्याकरणिक रूप को एक समान रखती है, और विशेषक का सही स्थान अस्पष्टता रोकता है।' },
      topicTitle: { en: 'Parallel Structure & Modifier Scope', hi: 'समांतर संरचना और विशेषक का स्थान' },
      subTitle: { en: 'Balanced Lists & Fixing Misplaced Modifiers', hi: 'संतुलित सूची और गलत स्थान वाले विशेषक का सुधार' },
      what: { en: 'Items joined by and/or/but or "not only…but also" should share the same grammatical form (all nouns, all gerunds, or all infinitives). Place limiting adverbs (only, almost, nearly) right before the word they modify.', hi: 'and/or/not only…but also से जुड़े पदों का रूप एक जैसा रखें (सभी संज्ञा, सभी V-ing या सभी V1)। "only" जैसे शब्द ठीक उसी शब्द से पहले रखें जिस पर ज़ोर हो।' },
      formula: 'Parallel: likes reading, writing, and swimming (✓)   |   Faulty: likes reading, writing, and to swim (X)',
      examples: [
        { level: 'Medium', en: 'She is skilled in [[mark:planning]], [[mark:organising]], and [[mark:leading]] teams.', hi: 'वह योजना बनाने, व्यवस्थित करने और टीम का नेतृत्व करने में कुशल है।' },
        { level: 'Challenging', en: 'He [[mark:only]] lent me ₹500 (didn’t give it) vs He lent me [[mark:only]] ₹500 (not ₹1000).', hi: '"only" का स्थान बदलने से वाक्य का अर्थ बदल जाता है।' }
      ],
      mistake: { wrong: '*I like to read, writing, and listening to music.', right: 'I like reading, writing, and listening to music.', reason: { en: 'All three items in the list should match as gerunds (or all infinitives).', hi: 'सूची के तीनों भागों का व्याकरणिक रूप समान (-ing) होना चाहिए।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi also values parallel endings (पढ़ना, लिखना और सुनना), which maps cleanly to English parallelism.', hi: 'हिंदी के "पढ़ना, लिखना और सुनना" की तरह अंग्रेज़ी में भी एकरूपता ज़रूरी है।' },
      quiz: [{ id: 'q-49-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the parallel sentence:', hi: 'सही समांतर वाक्य चुनें:' }, options: ['The job requires patience, accuracy, and being punctual.', 'The job requires patience, accuracy, and punctuality.'], answer: 'The job requires patience, accuracy, and punctuality.', explanation: { en: 'All three objects are nouns (patience, accuracy, punctuality).', hi: 'तीनों शब्द संज्ञा (nouns) हैं, इसलिए संरचना संतुलित है।' } }],
      test: [{ id: 't-49-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Fix misplaced modifier: "She served sandwiches to the guests on paper plates."', hi: 'स्पष्ट अर्थ वाला सही वाक्य चुनें:' }, options: ['She served sandwiches on paper plates to the guests.', 'She served sandwiches to the guests on paper plates.'], answer: 'She served sandwiches on paper plates to the guests.', explanation: { en: 'The sandwiches (not the guests!) were on paper plates.', hi: 'पेपर प्लेट पर सैंडविच थे, मेहमान नहीं!' } }],
      mnemonic: { cue: { en: 'Same Shape on Both Sides of AND / OR / BUT ONLY!', hi: 'AND / OR / BUT के दोनों ओर एक ही व्याकरणिक रूप रखें!' }, helpsRemember: { en: 'Parallelism in lists and pairs.', hi: 'सूचियों में समांतरता।' }, example: { en: 'easy to read and easy to remember.', hi: 'पढ़ने में आसान और याद रखने में आसान।' }, limits: { en: 'With "to V1 and V1", repeating "to" before the second verb is optional ("to read and (to) write").', hi: 'दो इन्फिनिटिव में दूसरे से पहले "to" दोहराना वैकल्पिक है।' } }
    },
    {
      id: 'ch-50-punctuation',
      intro: { en: 'Punctuation marks clarify sentence boundaries, pauses, possession, quotations, and compound modifiers, preventing misreading.', hi: 'विराम चिह्न वाक्य की सीमा, विराम, स्वामित्व, उद्धरण और स्पष्टता सुनिश्चित करते हैं।' },
      topicTitle: { en: 'Complete Punctuation & Capitalisation Guide', hi: 'विराम चिह्न और बड़े अक्षरों की संपूर्ण मार्गदर्शिका' },
      subTitle: { en: 'Comma, Semicolon, Colon, Apostrophe, Quotes, Hyphen & Dash', hi: 'अल्प विराम, अर्ध विराम, अपूर्ण विराम, अपॉस्ट्रॉफी और हाइफ़न' },
      what: { en: 'Period (.) ends statements; Comma (,) separates introductory elements, items, and non-defining clauses; Semicolon (;) joins closely related independent clauses; Colon (:) introduces an explanation or list AFTER a complete clause; Hyphen (-) joins compound modifiers before a noun ("a well-known author").', hi: 'पूर्ण विराम (.) कथन समाप्त करता है; अल्प विराम (,) खंड अलग करता है; अर्ध विराम (;) दो स्वतंत्र उपवाक्य जोड़ता है; अपूर्ण विराम (:) पूर्ण वाक्य के बाद सूची या व्याख्या लाता है; हाइफ़न (-) संयुक्त विशेषण जोड़ता है।' },
      formula: 'Complete Clause: item 1, item 2, and item 3.   |   well-known author (before noun) vs author is well known (after verb)',
      examples: [
        { level: 'Medium', en: 'Bring three items: a notebook, a pen, and a ruler.', hi: 'तीन चीज़ें लाएँ: एक कॉपी, एक कलम और एक स्केल।' },
        { level: 'Challenging', en: 'It is a [[mark:five-year-old]] tree. (Hyphenated before noun)', hi: 'यह पाँच साल पुराना पेड़ है।' }
      ],
      mistake: { wrong: '*Its a nice day; because the sun is out.', right: 'It’s a nice day because the sun is out.', reason: { en: '"It’s" = It is (needs apostrophe); never put a semicolon before a dependent "because" clause.', hi: '"It is" के लिए "It’s" लिखें; "because" वाले आश्रित उपवाक्य से पहले अर्ध विराम (;) नहीं लगता।' } },
      diagram: 'punctuation-flow',
      sim: 'punctuation-lab',
      enVsHi: { en: 'British English puts commas/periods outside quotes unless part of the quote; American English usually puts them inside ("like this,"). Both are valid—stay consistent!', hi: 'ब्रिटिश और अमेरिकी शैली में उद्धरण चिह्नों के भीतर/बाहर विराम का थोड़ा अंतर है; किसी एक शैली में एकरूपता रखें।' },
      quiz: [{ id: 'q-50-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which sentence uses the colon (:) correctly?', hi: 'किस वाक्य में कोलन (:) का सही प्रयोग है?' }, options: ['She likes: apples, mangoes, and pears.', 'She likes three fruits: apples, mangoes, and pears.'], answer: 'She likes three fruits: apples, mangoes, and pears.', explanation: { en: 'A colon should follow a complete independent clause, not interrupt verb + object.', hi: 'कोलन (:) एक पूर्ण स्वतंत्र उपवाक्य के बाद आना चाहिए।' } }],
      test: [{ id: 't-50-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the right contraction: "____ raining outside."', hi: 'सही संक्षिप्त रूप चुनें:' }, options: ['Its', "It's"], answer: "It's", explanation: { en: "It's = It is.", hi: "It's का अर्थ It is होता है।" } }],
      mnemonic: { cue: { en: 'Colon Needs a Complete Clause on its Left!', hi: 'कोलन (:) के बाईं ओर हमेशा एक पूरा वाक्य होना चाहिए!' }, helpsRemember: { en: 'Prevents putting ":" right after "is" or "include".', hi: 'गलत जगह कोलन लगाने से बचाता है।' }, example: { en: 'Remember two rules: clarity and brevity.', hi: 'दो नियम याद रखें: स्पष्टता और संक्षिप्तता।' }, limits: { en: 'Headings or time (10:30) follow formatting conventions rather than the clause rule.', hi: 'समय (10:30) और शीर्षक इस नियम के अपवाद हैं।' } }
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
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + cfg.mistake.right + '" follows the correct grammar principle of ' + cfg.topicTitle.en + '.',
          hi: 'सही या गलत: "' + cfg.mistake.right + '" इस विषय के व्याकरण नियम के अनुरूप है।'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-err',
        type: 'error-correction',
        difficulty: 'medium',
        prompt: {
          en: 'Correct the common mistake: "' + cfg.mistake.wrong.replace(/^\*/, '') + '"',
          hi: 'सामान्य त्रुटि सुधारें: "' + cfg.mistake.wrong.replace(/^\*/, '') + '"'
        },
        answer: cfg.mistake.right,
        acceptedVariants: [cfg.mistake.right.replace(/\.$/, '')],
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-tf2',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + cfg.mistake.wrong.replace(/^\*/, '') + '" is standard formal English.',
          hi: 'सही या गलत: "' + cfg.mistake.wrong.replace(/^\*/, '') + '" मानक अंग्रेज़ी में पूरी तरह शुद्ध है।'
        },
        answer: 'false',
        displayAnswer: 'False',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-match',
        type: 'match',
        difficulty: 'medium',
        prompt: {
          en: 'Match each key concept with its rule or example:',
          hi: 'प्रत्येक मुख्य बिंदु को उसके सही नियम/उदाहरण से मिलाएँ:'
        },
        pairs: [
          { left: 'Core Formula', right: cfg.formula.split('|')[0].trim().slice(0, 64) },
          { left: 'Standard Form (✓)', right: cfg.mistake.right.slice(0, 64) },
          { left: 'Avoid Pattern (*)', right: cfg.mistake.wrong.slice(0, 64) },
          { left: 'Quick Cue', right: cfg.mnemonic.cue.en.slice(0, 64) }
        ],
        displayAnswer: cfg.formula.split('|')[0].trim() + ' | Fix: ' + cfg.mistake.right,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-short',
        type: 'short-explanation',
        difficulty: 'hard',
        keywords: [cfg.mistake.right.split(' ')[0].toLowerCase(), 'clause', 'phrase', 'comma', 'verb', 'subject'],
        prompt: {
          en: 'Explain briefly why "' + cfg.mistake.right + '" is preferred over "' + cfg.mistake.wrong + '".',
          hi: 'संक्षेप में बताएँ कि "' + cfg.mistake.right + '" क्यों सही है।'
        },
        displayAnswer: cfg.mistake.reason.en,
        explanation: cfg.mistake.reason
      }
    ];

    const extraTests = [
      {
        id: 't-' + slug + '-2',
        type: 'true-false',
        difficulty: 'easy',
        prompt: {
          en: 'True or False: "' + cfg.mnemonic.cue.en + '"',
          hi: 'सही या गलत: "' + cfg.mnemonic.cue.hi + '"'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mnemonic.helpsRemember
      },
      {
        id: 't-' + slug + '-3',
        type: 'error-correction',
        difficulty: 'medium',
        prompt: {
          en: 'Rewrite accurately: "' + cfg.mistake.wrong.replace(/^\*/, '') + '"',
          hi: 'सही रूप में पुनः लिखें: "' + cfg.mistake.wrong.replace(/^\*/, '') + '"'
        },
        answer: cfg.mistake.right,
        acceptedVariants: [cfg.mistake.right.replace(/\.$/, '')],
        explanation: cfg.mistake.reason
      },
      {
        id: 't-' + slug + '-4',
        type: 'mcq',
        difficulty: 'medium',
        prompt: {
          en: 'Which pattern demonstrates this chapter’s rule accurately?',
          hi: 'इनमें से कौन-सा विकल्प इस अध्याय के नियम का सही पालन करता है?'
        },
        options: [cfg.mistake.right, cfg.mistake.wrong.replace(/^\*/, '')],
        answer: cfg.mistake.right,
        explanation: cfg.mistake.reason
      }
    ];

    stage3[cfg.id] = {
      quickIntro: cfg.intro,
      prereqCheck: { en: 'Builds on Stage 2 sentence structure and verb systems.', hi: 'यह अध्याय Stage 2 की वाक्य और क्रिया प्रणालियों पर आधारित है।' },
      topics: [{
        id: cfg.id + '-t1',
        title: cfg.topicTitle,
        subtopics: [
          {
            id: cfg.id + '-sub1',
            title: cfg.subTitle,
            coverageStatus: 'complete',
            whatItIs: cfg.what,
            whyItMatters: { en: 'Crucial for clear, mature, error-free complex sentences.', hi: 'स्पष्ट, परिपक्व और त्रुटि-रहित जटिल वाक्य लिखने के लिए आवश्यक।' },
            howItWorks: cfg.what,
            formula: cfg.formula,
            examples: cfg.examples,
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          },
          {
            id: cfg.id + '-sub2',
            title: { en: 'Hindi-English Contrast, Boundary Traps & Exam Application', hi: 'हिंदी–अंग्रेज़ी तुलना, सीमा त्रुटियाँ और परीक्षा उपयोग' },
            coverageStatus: 'complete',
            whatItIs: {
              en: cfg.enVsHi.en + ' Caution: ' + cfg.mnemonic.limits.en,
              hi: cfg.enVsHi.hi + ' सावधानी: ' + cfg.mnemonic.limits.hi
            },
            formula: cfg.formula,
            examples: [
              { level: 'Medium', en: cleanEx0, hi: exHi0 },
              { level: 'Challenging', en: cfg.mnemonic.example.en, hi: cfg.mnemonic.example.hi }
            ],
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          }
        ]
      }],
      rules: [
        { kind: 'rule', title: cfg.topicTitle, body: cfg.what },
        { kind: 'contrast', title: { en: 'Hindi Transfer & Scope Rule', hi: 'हिंदी तुलना एवं अपवाद नियम' }, body: cfg.enVsHi },
        { kind: 'caution', title: { en: 'Boundary Limit to Remember', hi: 'ध्यान रखने योग्य अपवाद सीमा' }, body: cfg.mnemonic.limits }
      ],
      tables: [{
        title: { en: 'Clause & Structure Reference', hi: 'संरचना संदर्भ तालिका' },
        headers: ['Pattern / Rule', 'Example', { en: 'Hindi Meaning', hi: 'हिंदी अर्थ' }],
        rows: cfg.examples.map((e) => [cfg.formula.split('|')[0].trim(), e.en.replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1'), e.hi])
          .concat([['Correct Fix (✓)', cfg.mistake.right, cfg.mistake.reason.hi]])
      }],
      diagrams: [{ builder: cfg.diagram, caption: cfg.topicTitle }],
      examples: cfg.examples,
      exampleAnalysis: [
        { sentence: cfg.examples[0].en, breakdown: { en: 'Observe clause boundaries and punctuation choices.', hi: 'उपवाक्य की सीमाओं और विराम चिह्नों पर ध्यान दें।' } },
        { sentence: cfg.mistake.right, breakdown: cfg.mistake.reason }
      ],
      commonMistakes: [cfg.mistake],
      enVsHi: cfg.enVsHi,
      guidedPractice: [
        { problem: { en: 'Examine: ' + cleanEx0, hi: 'इस उदाहरण का चरणबद्ध विश्लेषण करें।' }, steps: { en: 'Apply the formula: ' + cfg.formula, hi: 'सूत्र के आधार पर प्रत्येक भाग जाँचें।' } },
        { problem: { en: 'Fix this sentence: ' + cfg.mistake.wrong, hi: 'इस सामान्य त्रुटि को सुधारें।' }, steps: { en: 'Solution → ' + cfg.mistake.right + ' (' + cfg.mistake.reason.en + ')', hi: 'सुधार → ' + cfg.mistake.right + ' (' + cfg.mistake.reason.hi + ')' } }
      ],
      simulation: { type: cfg.sim, title: { en: 'Interactive Clause & Punctuation Lab', hi: 'इंटरैक्टिव उपवाक्य एवं विराम प्रयोग' } },
      mindMapDiagram: { builder: cfg.diagram, caption: cfg.topicTitle },
      flashcards: [
        { id: 'fc-' + cfg.id + '-1', front: cfg.subTitle, back: cfg.what },
        { id: 'fc-' + cfg.id + '-2', front: { en: 'Common error & fix?', hi: 'सामान्य त्रुटि और सुधार?' }, back: { en: cfg.mistake.wrong + ' → ' + cfg.mistake.right, hi: cfg.mistake.reason.hi } },
        { id: 'fc-' + cfg.id + '-3', front: { en: 'Memory cue for ' + cfg.topicTitle.en + '?', hi: cfg.topicTitle.hi + ' का स्मृति सूत्र?' }, back: cfg.mnemonic.cue },
        { id: 'fc-' + cfg.id + '-4', front: { en: 'Important exception or limit?', hi: 'महत्वपूर्ण अपवाद या सीमा?' }, back: cfg.mnemonic.limits }
      ],
      activities: (cfg.quiz || []).concat(extraActs),
      chapterTest: (cfg.test || []).concat(extraTests),
      summary: [cfg.what, cfg.enVsHi, { en: 'Core rule: ' + cfg.mistake.right, hi: 'मुख्य सूत्र: ' + cfg.mnemonic.cue.hi }],
      memoryNotes: [
        cfg.mnemonic,
        { cue: { en: 'Always verify: ' + cfg.mistake.right, hi: 'हमेशा जाँचें: ' + cfg.mistake.right }, helpsRemember: cfg.mistake.reason, example: cfg.mnemonic.example, limits: cfg.mnemonic.limits }
      ],
      examSheet: [
        { en: 'Formula: ' + cfg.formula + ' | Fix: ' + cfg.mistake.right, hi: cfg.mistake.reason.hi },
        { en: 'Limit/Watch-out: ' + cfg.mnemonic.limits.en, hi: cfg.mnemonic.limits.hi }
      ],
      faqs: [
        { q: { en: 'What causes most errors in this topic?', hi: 'इस विषय में अधिकतर त्रुटियाँ क्यों होती हैं?' }, a: cfg.mistake.reason },
        { q: { en: 'What is the most important exception to remember?', hi: 'इसमें सबसे ज़रूरी अपवाद क्या याद रखना चाहिए?' }, a: cfg.mnemonic.limits }
      ]
    };
  });

  // Deep Multi-Subtopic Expansion for High-Impact Stage 3 Chapter: Clauses
  Object.assign(stage3, {
    'ch-41-clauses-intro': {
      quickIntro: {
        en: 'Clauses are the building blocks of multi-idea sentences. Knowing how to distinguish independent clauses, dependent clauses (Noun, Adjective/Relative, Adverbial), and finite vs non-finite clauses unlocks complex grammar and eliminates fragments and comma splices.',
        hi: 'उपवाक्य (Clauses) बड़े वाक्यों की मुख्य इकाइयाँ हैं। स्वतंत्र उपवाक्य, आश्रित उपवाक्य (संज्ञा, विशेषण, क्रियाविशेषण) और सीमित-असीमित उपवाक्यों की पहचान से जटिल अंग्रेज़ी लिखना आसान हो जाता है।'
      },
      prereqCheck: { en: 'Requires Chapter 23 (Sentence Types by Structure) and Chapter 40 (Phrases).', hi: 'अध्याय 23 और अध्याय 40 (वाक्यांश) की समझ इस अध्याय की नींव है।' },
      topics: [
        {
          id: 't41-ind-dep',
          title: { en: 'Independent vs Dependent & Finite vs Non-Finite Clauses', hi: 'स्वतंत्र बनाम आश्रित और सीमित बनाम असीमित उपवाक्य' },
          subtopics: [
            {
              id: 'sub-41-types',
              title: { en: 'Three Roles of Dependent Clauses: Noun, Relative & Adverbial', hi: 'आश्रित उपवाक्यों की तीन भूमिकाएँ: संज्ञा, विशेषण और क्रियाविशेषण' },
              coverageStatus: 'complete',
              whatItIs: { en: 'A clause has a Subject + Predicate. An Independent Clause stands alone as a sentence ("We stayed inside"). A Dependent Clause begins with a subordinator or relative word and serves one of three jobs: (1) Noun Clause (acts as subject/object: "What she said"), (2) Adjective/Relative Clause (modifies a noun: "the book that I bought"), or (3) Adverbial Clause (tells time/reason/condition: "because it rained").', hi: 'उपवाक्य में कर्ता और विधेय होता है। स्वतंत्र उपवाक्य अकेला पूरा वाक्य बनता है; आश्रित उपवाक्य संज्ञा, विशेषण (Relative) या क्रियाविशेषण (Adverbial) का कार्य करता है।' },
              examples: [
                { level: 'Easy', en: '[[subj:I]] [[verb:called]] [[obj:Aman]] [[mod:when the class ended]]. (Ind + Adverbial)', hi: 'जब कक्षा समाप्त हुई, मैंने अमन को फ़ोन किया।' },
                { level: 'Medium', en: '[[subj:What you suggested]] [[verb:helped]] everyone. (Noun Clause as Subject)', hi: 'आपने जो सुझाव दिया उसने सबकी मदद की।' },
                { level: 'Challenging', en: 'The student [[mod:who won the prize]] thanked the mentor. (Relative Clause)', hi: 'जिस छात्र ने पुरस्कार जीता उसने मार्गदर्शक को धन्यवाद दिया।' }
              ],
              commonError: { wrong: '*Because the train arrived very late.', right: 'Because the train arrived very late, we missed the bus.', reason: { en: 'A dependent clause alone is a fragment; connect it to an independent clause.', hi: 'केवल आश्रित उपवाक्य को अलग पूर्ण वाक्य के रूप में न छोड़ें।' } },
              quickRecall: { en: 'Replace with "it" → Noun; Modifies Noun → Relative; Tells When/Why/If → Adverbial!', hi: 'it से बदले तो Noun; संज्ञा बताए तो Relative; कब/क्यों/यदि बताए तो Adverbial!' }
            },
            {
              id: 'sub-41-boundaries',
              title: { en: 'Finite vs Non-Finite Clauses & Clause Boundaries', hi: 'सीमित बनाम असीमित उपवाक्य और उपवाक्य सीमा' },
              coverageStatus: 'complete',
              whatItIs: { en: 'A finite clause has a verb marked for tense/agreement ("She reads daily"). A non-finite clause uses an infinitive or participle without tense ("To win the match, they trained hard", "Walking home, I saw a rainbow").', hi: 'सीमित उपवाक्य में काल/वचन दिखाने वाली क्रिया होती है; असीमित उपवाक्य में to + V1, V-ing या V3 बिना काल के आता है।' },
              examples: [
                { level: 'Medium', en: '[[mod:To understand clauses]], study the verb first. (Non-finite infinitive clause)', hi: 'उपवाक्य समझने के लिए, पहले क्रिया को देखें।' }
              ],
              quickRecall: { en: 'Tense-marked verb = Finite; to+V1 / V-ing / V3 alone = Non-Finite.', hi: 'काल वाली क्रिया = Finite; अकेला to+V1/V-ing/V3 = Non-Finite।' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'rule', title: { en: 'One Clause Test', hi: 'उपवाक्य पहचान नियम' }, body: { en: 'Find each finite verb, identify its subject, and mark where the clause begins (at coordinators/subordinators) and ends.', hi: 'प्रत्येक सीमित क्रिया और उसका कर्ता पहचानकर उपवाक्य की सीमा तय करें।' } },
        { kind: 'contrast', title: { en: 'Dependent Clause Substitution Rules', hi: 'आश्रित उपवाक्य परीक्षण नियम' }, body: { en: 'Replace with "it" for a Noun Clause, verify noun modification for Relative Clauses, and test when/why/if for Adverbial Clauses.', hi: '"it" से बदले तो Noun Clause; संज्ञा की विशेषता बताए तो Relative Clause; कब/क्यों/शर्त बताए तो Adverbial Clause।' } }
      ],
      tables: [
        {
          title: { en: 'Comparing the 3 Dependent Clause Roles', hi: 'तीनों आश्रित उपवाक्यों की तुलना' },
          headers: ['Dependent Type', 'Signals', 'Test', 'Example'],
          rows: [
            ['Noun Clause', 'that, what, whether, why', 'Replace with "it"', 'I know that she is honest.'],
            ['Relative Clause', 'who, which, that, whose', 'Follows a noun', 'The girl who sang won.'],
            ['Adverbial Clause', 'when, because, although, if', 'Answers when/why/if', 'Call me when you arrive.']
          ]
        }
      ],
      diagrams: [{ builder: 'clause-tree', caption: { en: 'Sentence, Clause, and Phrase Hierarchy', hi: 'वाक्य, उपवाक्य और वाक्यांश पदानुक्रम' } }],
      examples: [
        { level: 'Easy', en: 'We left early [[mod:because it got dark]].', hi: 'हम जल्दी निकल गए क्योंकि अंधेरा हो गया था।' },
        { level: 'Medium', en: 'I remember [[obj:where I kept the keys]]. (Noun Clause)', hi: 'मुझे याद है कि मैंने चाबियाँ कहाँ रखी थीं।' },
        { level: 'Medium', en: 'The film [[mod:which we watched]] was inspiring. (Relative Clause)', hi: 'जो फ़िल्म हमने देखी वह प्रेरणादायक थी।' },
        { level: 'Challenging', en: '[[mod:Having completed the test]], Riya reviewed her answers. (Non-finite Clause)', hi: 'परीक्षा पूरी करने के बाद रिया ने अपने उत्तर जाँचे।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Although he was tired]], [[subj:Kabir]] [[verb:helped]] [[obj:the friend]] [[mod:who called him]].', breakdown: { en: '1) "Although he was tired" = Adverbial dependent; 2) "Kabir helped the friend" = Independent; 3) "who called him" = Relative dependent.', hi: 'यहाँ तीन उपवाक्य हैं: एक विरोध आश्रित, एक स्वतंत्र और एक संबंधवाचक आश्रित।' } }],
      commonMistakes: [
        { wrong: '*Even though it rained heavily. We played.', right: 'Even though it rained heavily, we played.', reason: { en: 'Do not separate a dependent clause from its main clause with a full stop.', hi: 'आश्रित उपवाक्य को पूर्ण विराम से अलग करके अधूरा न छोड़ें।' } },
        { wrong: '*I know where does she work.', right: 'I know where she works.', reason: { en: 'Inside a dependent noun clause, keep S + V order.', hi: 'संज्ञा उपवाक्य में सामान्य S + V क्रम रखें।' } }
      ],
      enVsHi: { en: 'Every finite English clause needs an explicit subject ("It is cold", not *Is cold), unlike Hindi where subjects can sometimes be understood from verb endings.', hi: 'अंग्रेज़ी के हर सीमित उपवाक्य में स्पष्ट कर्ता (जैसे It/There) आवश्यक होता है।' },
      guidedPractice: [
        { problem: { en: 'Identify the dependent clause type in: "Tell me whether you agree."', hi: '"whether you agree" का प्रकार पहचानें।' }, steps: { en: 'Replace with "it" → "Tell me it / something." Acts as object of "Tell" → Noun Clause.', hi: 'यह "Tell" का कर्म बन रहा है, इसलिए यह संज्ञा उपवाक्य (Noun Clause) है।' } },
        { problem: { en: 'Split into clauses: "The bus that arrived late was crowded."', hi: 'उपवाक्यों को अलग करें।' }, steps: { en: 'Independent: "The bus ... was crowded." Dependent Relative: "that arrived late" (modifies "bus").', hi: 'स्वतंत्र: The bus was crowded; आश्रित विशेषण: that arrived late।' } }
      ],
      simulation: { type: 'clause-analyser', title: { en: 'Interactive Clause Analyser', hi: 'उपवाक्य विश्लेषक' } },
      mindMapDiagram: { builder: 'clause-tree', caption: { en: 'Clause Hierarchy', hi: 'उपवाक्य मानचित्र' } },
      flashcards: [
        { id: 'fc-41-1', front: { en: 'What makes a Clause different from a Phrase?', hi: 'उपवाक्य और वाक्यांश में क्या अंतर है?' }, back: { en: 'A clause contains a Subject + Predicate (Verb); a phrase does not.', hi: 'उपवाक्य में कर्ता और क्रिया होते हैं; वाक्यांश में नहीं।' } },
        { id: 'fc-41-2', front: { en: 'How do you spot a Noun Clause quickly?', hi: 'संज्ञा उपवाक्य को जल्दी कैसे पहचानें?' }, back: { en: 'Test replacing the whole clause with "it" or "something".', hi: 'पूरे उपवाक्य की जगह "it" रखकर देखें।' } },
        { id: 'fc-41-3', front: { en: 'What does a Relative Clause always follow or describe?', hi: 'संबंधवाचक उपवाक्य किसका वर्णन करता है?' }, back: { en: 'A noun or pronoun ("the pen that broke").', hi: 'अपने से पहले आई संज्ञा या सर्वनाम का।' } },
        { id: 'fc-41-4', front: { en: 'Is "After eating lunch" a clause or a phrase?', hi: '"After eating lunch" उपवाक्य है या वाक्यांश?' }, back: { en: 'A phrase (preposition + gerund phrase — no finite subject+verb).', hi: 'यह वाक्यांश है क्योंकि इसमें सीमित कर्ता+क्रिया नहीं है।' } }
      ],
      activities: [
        { id: 'q-41-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which part of "Stay here until I return" is the dependent clause?', hi: 'आश्रित उपवाक्य चुनें:' }, options: ['Stay here', 'until I return'], answer: 'until I return', explanation: { en: '"until I return" starts with subordinator "until".', hi: '"until I return" आश्रित उपवाक्य है।' } },
        { id: 'q-41-2', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "What she wrote amazed us", "What she wrote" is a:', hi: '"What she wrote" किस प्रकार का उपवाक्य है?' }, options: ['Noun Clause', 'Relative Clause', 'Adverbial Clause'], answer: 'Noun Clause', explanation: { en: 'It serves as the subject of "amazed" (replaceable by "It").', hi: 'यह क्रिया का कर्ता बना है, इसलिए संज्ञा उपवाक्य है।' } },
        { id: 'q-41-3', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Every dependent clause can stand alone as a formal sentence.', hi: 'सही या गलत: हर आश्रित उपवाक्य अकेला पूर्ण वाक्य बन सकता है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Dependent clauses require an independent clause.', hi: 'आश्रित उपवाक्य को स्वतंत्र उपवाक्य का सहारा चाहिए।' } },
        { id: 'q-41-4', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Insert a subordinator: "We stayed indoors ____ it was raining."', hi: 'सही संयोजक भरें:' }, answer: 'because', acceptedVariants: ['as', 'since', 'while'], explanation: { en: '"because / as / since" introduces the reason adverbial clause.', hi: 'कारण बताने के लिए because/as/since आता है।' } },
        { id: 'q-41-5', type: 'match', difficulty: 'medium', prompt: { en: 'Match each underlined clause type:', hi: 'प्रत्येक उपवाक्य को उसके प्रकार से मिलाएँ:' }, pairs: [{ left: 'because he was ill', right: 'Adverbial Clause' }, { left: 'who won the medal', right: 'Relative Clause' }, { left: 'that she passed', right: 'Noun Clause' }, { left: 'The train arrived.', right: 'Independent Clause' }], displayAnswer: 'because→Adverbial; who→Relative; that she passed→Noun; The train arrived→Independent', explanation: { en: 'Distinguish by function and independence.', hi: 'कार्य और स्वतंत्रता के आधार पर पहचानें।' } },
        { id: 'q-41-6', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix fragment: "Although he tried. He could not open it."', hi: 'वाक्य जोड़कर सही करें: "Although he tried. He could not open it."' }, answer: 'Although he tried, he could not open it.', acceptedVariants: ['Although he tried, he could not open it'], explanation: { en: 'Join the dependent clause to the main clause with a comma.', hi: 'आश्रित उपवाक्य को कॉमा से मुख्य उपवाक्य के साथ जोड़ें।' } }
      ],
      chapterTest: [
        { id: 't-41-1', type: 'mcq', difficulty: 'medium', prompt: { en: '1. How many finite clauses are in "When I called, she was studying"?', hi: '1. इसमें कितने सीमित उपवाक्य हैं?' }, options: ['1', '2', '3'], answer: '2', explanation: { en: '"When I called" + "she was studying".', hi: 'दोनों भागों में कर्ता और सीमित क्रिया है।' } },
        { id: 't-41-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "The house where I grew up is near a lake." Here "where I grew up" is:', hi: '2. "where I grew up" क्या है?' }, options: ['Relative Clause (modifies house)', 'Noun Clause'], answer: 'Relative Clause (modifies house)', explanation: { en: 'It defines the noun "house".', hi: 'यह संज्ञा "house" की विशेषता बताता है।' } },
        { id: 't-41-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. Which is a non-finite clause?', hi: '3. इनमें से असीमित (non-finite) उपवाक्य कौन-सा है?' }, options: ['Walking down the street,', 'When he walked down the street,'], answer: 'Walking down the street,', explanation: { en: 'Has participle "Walking" without tense or explicit subject.', hi: '"Walking" बिना काल के कृदंत रूप में है।' } },
        { id: 't-41-4', type: 'true-false', difficulty: 'easy', prompt: { en: '4. True or False: An independent clause can stand alone as a complete simple sentence.', hi: '4. सही या गलत: स्वतंत्र उपवाक्य अकेला एक सरल वाक्य बन सकता है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'By definition, independent clauses express a complete thought.', hi: 'स्वतंत्र उपवाक्य अपने आप में पूर्ण विचार व्यक्त करता है।' } }
      ],
      summary: [
        { en: 'Independent clauses stand alone; dependent clauses act as Noun, Relative, or Adverbial units.', hi: 'स्वतंत्र उपवाक्य अकेले खड़े रह सकते हैं; आश्रित उपवाक्य संज्ञा, विशेषण या क्रियाविशेषण का काम करते हैं।' },
        { en: 'Finite clauses carry tense; non-finite clauses use infinitives or participles.', hi: 'सीमित उपवाक्य में काल होता है, असीमित में नहीं।' }
      ],
      memoryNotes: [
        { cue: { en: 'Subordinator (because/when/if/that/which) turns an independent clause into a dependent one!', hi: 'because/when/if/that जोड़ते ही स्वतंत्र उपवाक्य आश्रित बन जाता है!' }, helpsRemember: { en: 'Spotting dependent clauses.', hi: 'आश्रित उपवाक्य की पहचान।' }, example: { en: 'It rained (Ind) → Because it rained (Dep).', hi: 'बारिश हुई → क्योंकि बारिश हुई।' }, limits: { en: 'FANBOYS (and, but, so) link clauses WITHOUT making them dependent.', hi: 'FANBOYS उपवाक्यों को आश्रित नहीं बनाते।' } },
        { cue: { en: '3 Tests: IT = Noun | Describes Noun = Relative | When/Why/If = Adverbial!', hi: 'IT = संज्ञा | संज्ञा बताए = विशेषण | कब/क्यों/यदि = क्रियाविशेषण!' }, helpsRemember: { en: 'Classifies any dependent clause.', hi: 'तीनों आश्रित उपवाक्यों का वर्गीकरण।' }, example: { en: 'What he said (IT) / boy who won / when she left.', hi: 'तीनों प्रकार के उदाहरण।' }, limits: { en: 'Same word ("where", "that") can introduce different clause types—check function!', hi: 'एक ही शब्द ("that/where") संदर्भ के अनुसार अलग उपवाक्य बना सकता है।' } }
      ],
      examSheet: [{ en: 'Avoid comma splices (joining 2 independent clauses with only a comma) and fragments (leaving a dependent clause alone).', hi: 'कॉमा-स्प्लाइस और अकेले आश्रित उपवाक्य (fragment) से बचें।' }],
      faqs: [{ q: { en: 'Can one sentence have three or more clauses?', hi: 'क्या एक वाक्य में तीन या अधिक उपवाक्य हो सकते हैं?' }, a: { en: 'Yes! Compound-complex sentences routinely combine two independent clauses and one or more dependent clauses.', hi: 'हाँ! संयुक्त-मिश्र (Compound-complex) वाक्यों में कई उपवाक्य हो सकते हैं।' } }]
    }
  });

  global.GrammarData.registerStage(3, stage3);
})(window);
