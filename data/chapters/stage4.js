/* ==========================================================================
   GrammarSimulator — Stage 4 Chapters (Ch 51–60: Advanced Usage, Writing & Accuracy)
   ========================================================================== */
(function (global) {
  'use strict';

  const stage4 = {};
  const specs = [
    {
      id: 'ch-51-morphology',
      intro: { en: 'Word formation shows how English builds thousands of words from roots using prefixes, suffixes, compounding, conversion, clipping, and blending.', hi: 'शब्द निर्माण सिखाता है कि अंग्रेज़ी में उपसर्ग, प्रत्यय, समास और शब्द-परिवर्तन से नए शब्द कैसे बनते हैं।' },
      topicTitle: { en: 'Derivation, Inflection, Compounding & Conversion', hi: 'व्युत्पत्ति, रूप-परिवर्तन और शब्द निर्माण' },
      subTitle: { en: 'Prefixes (Meaning) vs Suffixes (Word Class)', hi: 'उपसर्ग (अर्थ) बनाम प्रत्यय (शब्द-वर्ग)' },
      what: { en: 'Inflectional suffixes (-s, -ed, -ing, -er) adjust grammar without changing word class. Derivational affixes (un-, dis-, -ness, -tion, -ly) often create new words or shift word class.', hi: 'Inflectional प्रत्यय (-s, -ed, -ing) व्याकरण बदलते हैं पर शब्द-वर्ग नहीं; Derivational उपसर्ग-प्रत्यय (-ness, -tion, un-) नया शब्द या नया वर्ग बनाते हैं।' },
      formula: 'Prefix (meaning) + Root + Suffix (word class)   |   e.g. un- + friend + -ly = unfriendly (Adj)',
      examples: [
        { level: 'Medium', en: '[[mark:un]] + [[mark:happi]] + [[mark:ness]] → unhappiness (Noun)', hi: 'अप्रसन्नता (संज्ञा)' },
        { level: 'Challenging', en: 'smog = smoke + fog (Blending); exam = examination (Clipping)', hi: 'दो शब्दों के मेल (Blending) और संक्षिप्त रूप (Clipping) के उदाहरण।' }
      ],
      mistake: { wrong: '*unpossible / *discareful', right: 'impossible / careless', reason: { en: 'Negative prefixes follow word history/phonology: im- before p/b/m (impossible); -less for lacking a quality (careless).', hi: 'p/b/m से पहले im- (impossible) लगता है और गुण की कमी के लिए -less (careless) आता है।' } },
      diagram: 'morphology-tree',
      sim: 'word-formation',
      enVsHi: { en: 'Just as Hindi uses अ-/अन्-/निः- and -ता/-पन (सुंदर → सुंदरता), English uses un-/in-/dis- and -ness/-ity/-tion.', hi: 'हिंदी के उपसर्ग-प्रत्यय (सुंदरता, असफल) की तरह अंग्रेज़ी में भी व्यवस्थित उपसर्ग-प्रत्यय काम करते हैं।' },
      quiz: [{ id: 'q-51-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which suffix turns the adjective "dark" into a noun?', hi: 'कौन-सा प्रत्यय "dark" (विशेषण) को संज्ञा बनाता है?' }, options: ['-ly', '-ness', '-ful'], answer: '-ness', explanation: { en: 'dark + -ness → darkness (Noun).', hi: 'dark + -ness = darkness (संज्ञा)।' } }],
      test: [{ id: 't-51-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Brunch" (breakfast + lunch) is an example of:', hi: '"Brunch" किस शब्द-निर्माण प्रक्रिया का उदाहरण है?' }, options: ['Compounding', 'Blending', 'Conversion'], answer: 'Blending', explanation: { en: 'Blending merges parts of two words.', hi: 'दो शब्दों के अंशों को मिलाने को Blending कहते हैं।' } }],
      mnemonic: { cue: { en: 'Prefixes flip Meaning (un-, dis-, re-); Suffixes flip Class (-ness, -ly, -ize)!', hi: 'Prefix अर्थ बदलता है; Suffix शब्द-वर्ग बदलता है!' }, helpsRemember: { en: 'Prefix vs suffix roles.', hi: 'उपसर्ग और प्रत्यय का अंतर।' }, example: { en: 'happy → unhappy (still Adj) vs happiness (now Noun).', hi: 'happy → unhappy बनाम happiness।' }, limits: { en: 'Prefixes like en- (enable, enrich) DO change word class.', hi: 'en- (enable) जैसे कुछ उपसर्ग शब्द-वर्ग भी बदलते हैं।' } }
    },
    {
      id: 'ch-52-spelling',
      intro: { en: 'English spelling is irregular in places, yet four core rules govern over 80% of suffix changes (-ed, -ing, -er, -ies) plus common homophones and UK/US differences.', hi: 'अंग्रेज़ी वर्तनी के 4 मुख्य नियम -ed, -ing, -er, -ies की अधिकांश गलतियों को रोक देते हैं।' },
      topicTitle: { en: 'CVC Doubling, Silent-E Drop, Y-to-I & Homophones', hi: 'व्यंजन दोहराना, मूक-e हटाना और समध्वनिक शब्द' },
      subTitle: { en: 'Reliable Orthographic Patterns & UK vs US Spelling', hi: 'वर्तनी पैटर्न और ब्रिटिश बनाम अमेरिकी वर्तनी' },
      what: { en: '1) Drop silent -e before vowel suffixes (make → making), keep it before consonant suffixes (care → careful). 2) CVC stressed syllable doubles final consonant (stop → stopped, begin → beginning; NOT visit → visited because stress is on 1st syllable!). 3) UK vs US: colour/color, centre/center, programme/program.', hi: '1) स्वर प्रत्यय से पहले मूक -e हटाएँ (making)। 2) अंतिम बलाघात वाले CVC शब्द में अंतिम अक्षर दोहराएँ (stopped, beginning; लेकिन visited में नहीं)। 3) ब्रिटिश और अमेरिकी वर्तनी में एक शैली चुनें।' },
      formula: 'CVC stressed + vowel suffix → double final consonant (plan → planned)',
      examples: [
        { level: 'Medium', en: 'stop → [[mark:stopped]] (stressed) vs open → [[mark:opened]] (unstressed end)', hi: 'stop में अंतिम अक्षर दोहराया; open में नहीं।' },
        { level: 'Medium', en: 'Homophones: [[mark:their]] (possessive) / [[mark:there]] (place) / [[mark:they’re]] (they are)', hi: 'एक जैसी ध्वनि पर अलग वर्तनी और अर्थ।' }
      ],
      mistake: { wrong: '*writting / *stoped / *loose (when meaning "fail to keep")', right: 'writing / stopped / lose', reason: { en: 'Double-t in "written" (short vowel), single-t in "writing" (long vowel). "lose" = खोना; "loose" = ढीला।', hi: 'writing में एक t आता है, written में दो। "lose" (खोना) और "loose" (ढीला) अलग हैं।' } },
      diagram: 'morphology-tree',
      sim: 'word-formation',
      enVsHi: { en: 'Indian academic and official English traditionally follows British spelling (colour, centre, travelling), while global tech often uses US spelling (color, center, traveling)—stay consistent within one document!', hi: 'भारत में परंपरागत रूप से ब्रिटिश वर्तनी प्रचलित है, जबकि तकनीक में अमेरिकी वर्तनी भी मिलती है—एक लेख में एक ही शैली रखें।' },
      quiz: [{ id: 'q-52-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the right word: "Don’t ____ your keys!"', hi: 'सही वर्तनी चुनें:' }, options: ['loose', 'lose'], answer: 'lose', explanation: { en: '"lose" (/luːz/) is the verb meaning misplace; "loose" (/luːs/) is the adjective meaning not tight.', hi: '"lose" का अर्थ खोना और "loose" का अर्थ ढीला होता है।' } }],
      test: [{ id: 't-52-1', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Spell the -ing form of "plan":', hi: '"plan" का -ing रूप लिखें:' }, answer: 'planning', explanation: { en: '1-syllable CVC word doubles "n" → planning.', hi: 'CVC पैटर्न के कारण "n" दोहराया जाता है → planning।' } }],
      mnemonic: { cue: { en: 'LOSE lost an "O" (only 1 o)! LOOSE is roomy (2 o’s)!', hi: 'LOSE में एक "o" खो गया (खोना); LOOSE में दो "o" हैं (ढीला)!' }, helpsRemember: { en: 'lose vs loose.', hi: 'lose और loose का अंतर।' }, example: { en: 'loose shirt vs lose a game.', hi: 'ढीली कमीज़ बनाम खेल हारना।' }, limits: { en: 'Do not double w, x, or y at the end of words (played, boxed, showed).', hi: 'अंत में w, x, y कभी दोहराए नहीं जाते।' } }
    },
    {
      id: 'ch-53-countability-np',
      intro: { en: 'Complex noun phrases pack rich information concisely into academic and news English using determiners, partitives, pre-modifiers, and post-modifiers.', hi: 'जटिल संज्ञा वाक्यांश (Complex Noun Phrases) औपचारिक और समाचार लेखन में कम शब्दों में अधिक जानकारी पिरोते हैं।' },
      topicTitle: { en: 'Partitives & Complex Noun Phrase Structure', hi: 'भागवाचक शब्द और जटिल संज्ञा वाक्यांश' },
      subTitle: { en: 'Pre-Modification vs Post-Modification', hi: 'पूर्व-विशेषक बनाम पश्च-विशेषक' },
      what: { en: 'Partitives quantify mass/uncountable nouns (a slice of bread, a flash of lightning, a grain of rice). Complex NPs follow: Determiner + Pre-modifiers + Head Noun + Post-modifiers (PP / Relative Clause).', hi: 'अगणनीय संज्ञाओं को मापने के लिए भागवाचक (a slice of bread, a piece of evidence) आते हैं। संज्ञा के बाद पूर्वसर्ग वाक्यांश या उपवाक्य जुड़ते हैं।' },
      formula: 'Determiner + Adj/Noun Modifier + HEAD + Prepositional Phrase / Relative Clause',
      examples: [
        { level: 'Challenging', en: '[[subj:The recent government report on urban transport]] raised key questions.', hi: 'शहरी परिवहन पर हालिया सरकारी रिपोर्ट ने महत्वपूर्ण प्रश्न उठाए।' }
      ],
      mistake: { wrong: '*a five-rupees note / *a two-hours meeting', right: 'a five-rupee note / a two-hour meeting', reason: { en: 'When a number + noun acts as a hyphenated pre-modifier before another noun, the modifier noun stays singular!', hi: 'जब संख्या + संज्ञा किसी दूसरी संज्ञा के विशेषण का काम करे, तो वह एकवचन ("five-rupee") रहती है!' } },
      diagram: 'noun-mindmap',
      sim: 'noun-classifier',
      enVsHi: { en: 'Keep noun modifiers singular in English ("shoe shop", "ten-year plan", "three-day trip").', hi: 'अंग्रेज़ी में संज्ञा-विशेषक ("ten-year plan") हमेशा एकवचन में रहते हैं।' },
      quiz: [{ id: 'q-53-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct phrase:', hi: 'सही वाक्यांश चुनें:' }, options: ['a three-days workshop', 'a three-day workshop'], answer: 'a three-day workshop', explanation: { en: 'Hyphenated pre-modifier "three-day" stays singular.', hi: 'विशेषक के रूप में "three-day" एकवचन रहता है।' } }],
      test: [{ id: 't-53-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Best partitive for "bread" or "cake":', hi: '"bread" के लिए उपयुक्त माप शब्द:' }, options: ['a loaf/slice of', 'a herd of', 'a drop of'], answer: 'a loaf/slice of', explanation: { en: 'We say a slice/loaf of bread.', hi: 'रोटी/ब्रेड के लिए a slice/loaf of प्रयोग होता है।' } }],
      mnemonic: { cue: { en: 'Hyphenated Noun Modifiers NEVER Wear Plural -s ("a 10-mile walk", not *10-miles).', hi: 'हाइफ़न वाले विशेषक में कभी बहुवचन -s नहीं लगता!' }, helpsRemember: { en: 'Singular noun modifiers.', hi: 'संज्ञा-विशेषक एकवचन नियम।' }, example: { en: 'a five-star hotel; a two-month course.', hi: 'पाँच सितारा होटल; दो महीने का कोर्स।' }, limits: { en: 'Without a following noun, plural -s returns: "The course lasts two months."', hi: 'यदि बाद में संज्ञा न हो, तो बहुवचन लगेगा: "two months"।' } }
    },
    {
      id: 'ch-54-collocations',
      intro: { en: 'Collocations are natural word partnerships that fluent speakers expect (make a mistake, take an exam, heavy rain)—even when another word has a similar dictionary meaning.', hi: 'शब्द-संगति (Collocations) ऐसे स्वाभाविक शब्द जोड़े हैं जो साथ में ही प्रयुक्त होते हैं (जैसे make a mistake, heavy rain)।' },
      topicTitle: { en: 'High-Value Verb & Adjective Collocations', hi: 'प्रमुख क्रिया और विशेषण शब्द-संगतियाँ' },
      subTitle: { en: 'make vs do, take vs give, strong vs heavy', hi: 'make बनाम do और स्वाभाविक जोड़े' },
      what: { en: 'Use "do" for work, tasks, and general activity (do homework, do exercise, do a favour); use "make" for creating, producing, or decisions (make a decision, make progress, make a mistake).', hi: 'कार्य और कर्तव्य के लिए "do" (do homework, do a favour); निर्माण, निर्णय या गलती के लिए "make" (make a decision, make a mistake) प्रयोग करें।' },
      formula: 'do homework / research / business   |   make a mistake / decision / effort / progress',
      examples: [
        { level: 'Medium', en: 'Rain is [[mark:heavy]] (not *strong), while tea/coffee is [[mark:strong]] (not *heavy).', hi: 'बारिश के लिए heavy rain और चाय के लिए strong tea कहते हैं।' }
      ],
      mistake: { wrong: '*I gave my exam yesterday. / *She did a mistake.', right: 'I took my exam yesterday. / She made a mistake.', reason: { en: 'Students TAKE/SIT an exam (teachers GIVE an exam). People MAKE a mistake (not *do).', hi: 'छात्र परीक्षा "take" करते हैं (देते हैं), शिक्षक "give" करते हैं। गलती के साथ "make a mistake" आता है।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi "परीक्षा देना" literally translates to *give an exam, which means the opposite in standard English (teachers give exams; students take them)!', hi: 'हिंदी के "परीक्षा देना" का शाब्दिक अनुवाद *give an exam गलत है—छात्र के लिए "take/appear in an exam" सही है।' },
      quiz: [{ id: 'q-54-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the natural English collocation for a student:', hi: 'छात्र के लिए सही अभिव्यक्ति चुनें:' }, options: ['I will give my test tomorrow.', 'I will take my test tomorrow.'], answer: 'I will take my test tomorrow.', explanation: { en: 'Candidates take/sit a test; examiners give a test.', hi: 'परीक्षार्थी "take a test" कहते हैं।' } }],
      test: [{ id: 't-54-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which verb collocates with "progress"?', hi: '"progress" के साथ कौन-सी क्रिया लगती है?' }, options: ['do progress', 'make progress'], answer: 'make progress', explanation: { en: 'Always "make progress".', hi: 'हमेशा "make progress" प्रयोग होता है।' } }],
      mnemonic: { cue: { en: 'Students TAKE tests; Mistakes are MADE; Homework is DONE.', hi: 'छात्र test TAKE करते हैं; गलती MADE होती है; काम DONE होता है।' }, helpsRemember: { en: 'Three classic Hindi-to-English collocation fixes.', hi: 'तीन प्रमुख शब्द-संगति सुधार।' }, example: { en: 'make a promise, do your duty, take an exam.', hi: 'वादा करना, कर्तव्य निभाना, परीक्षा देना।' }, limits: { en: 'In Indian English "give an exam" is sometimes heard colloquially, but "take an exam" is universally standard.', hi: 'अंतर्राष्ट्रीय मानक अंग्रेज़ी में "take an exam" ही मान्य है।' } }
    },
    {
      id: 'ch-55-idioms',
      intro: { en: 'Idioms are fixed or semi-fixed expressions whose overall meaning cannot be guessed word-for-word from individual words.', hi: 'मुहावरे (Idioms) ऐसी स्थिर अभिव्यक्तियाँ हैं जिनका कुल अर्थ अलग-अलग शब्दों के शाब्दिक अर्थ से भिन्न होता है।' },
      topicTitle: { en: 'Understanding Idioms & Register Limits', hi: 'मुहावरों का व्याकरण और प्रसंग-सीमा' },
      subTitle: { en: 'Fixed Grammar & When Formal Prose Prefers Plain Language', hi: 'निश्चित संरचना और औपचारिक लेखन में विकल्प' },
      what: { en: 'Idioms keep fixed grammar ("once in a blue moon", NOT *in a blue moons). Use idioms appropriately in conversation or narrative, and prefer clear literal phrasing in formal academic or technical reports.', hi: 'मुहावरों की आंतरिक संरचना निश्चित होती है। इन्हें बातचीत या कहानी में उपयोग करें, पर औपचारिक शोध या तकनीकी रिपोर्ट में सरल स्पष्ट भाषा बेहतर रहती है।' },
      formula: 'Idiom (Conversational/Narrative)  ↔  Plain Equivalent (Formal/Academic)',
      examples: [
        { level: 'Medium', en: 'Let us [[mark:call it a day]]. (= stop working for today)', hi: 'चलिए आज के लिए काम समाप्त करते हैं।' },
        { level: 'Medium', en: 'She passed [[mark:with flying colours]]. (= with great success)', hi: 'वह शानदार सफलता के साथ उत्तीर्ण हुई।' }
      ],
      mistake: { wrong: '*Let us call it the days. / Using slang idioms in formal legal or lab reports.', right: 'Let us call it a day. / Use "conclude" in formal reports.', reason: { en: 'Changing articles/plurals inside an idiom breaks it; watch register.', hi: 'मुहावरे के शब्द बदल देने से वह टूट जाता है; औपचारिकता का ध्यान रखें।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Never translate Hindi idioms literally into English (*eat one’s brain); learn natural English equivalents ("bother someone").', hi: 'हिंदी मुहावरों का शाब्दिक अनुवाद न करें, बल्कि सही अंग्रेज़ी समतुल्य सीखें।' },
      quiz: [{ id: 'q-55-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'What does "once in a blue moon" mean?', hi: '"once in a blue moon" का क्या अर्थ है?' }, options: ['Every night', 'Very rarely', 'At midnight'], answer: 'Very rarely', explanation: { en: 'It means something happens very rarely.', hi: 'इसका अर्थ है बहुत ही कम / ईद का चाँद होना।' } }],
      test: [{ id: 't-55-1', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Informal slang idioms are ideal in formal academic research abstracts.', hi: 'सही या गलत: अनौपचारिक मुहावरे औपचारिक शोध सारांश में आदर्श होते हैं।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Academic writing prefers precise, clear non-idiomatic phrasing.', hi: 'शैक्षणिक लेखन में स्पष्ट और औपचारिक शब्दावली उपयुक्त होती है।' } }],
      mnemonic: { cue: { en: 'Idioms are Frozen Packages—don’t swap their articles or plurals!', hi: 'मुहावरे बंद पैकेट हैं—उनके शब्द या आर्टिकल न बदलें!' }, helpsRemember: { en: 'Internal grammar of idioms.', hi: 'मुहावरों की स्थिर बनावट।' }, example: { en: 'under the weather (not *under a weather).', hi: 'तबीयत ठीक न होना।' }, limits: { en: 'The verb tense inside an idiom still inflects normally ("called it a day").', hi: 'मुहावरे की मुख्य क्रिया काल के अनुसार बदलती है।' } }
    },
    {
      id: 'ch-56-hindi-errors',
      intro: { en: 'Every language learner carries patterns from their first language (L1 transfer). Recognising these common Hindi-to-English traps respectfully turns mistakes into strengths.', hi: 'हर शिक्षार्थी में अपनी मातृभाषा के पैटर्न का प्रभाव दिखता है। हिंदी से अंग्रेज़ी में होने वाली सामान्य त्रुटियों को सम्मानपूर्वक समझकर हम उन्हें तुरंत सुधार सकते हैं।' },
      topicTitle: { en: 'Top 10 Hindi-Speaker Grammar Traps & Respectful Fixes', hi: 'हिंदी भाषियों की 10 प्रमुख व्याकरण त्रुटियाँ और सुधार' },
      subTitle: { en: 'Articles, Prepositions, Stative -ing, "Myself", "Only" & Redundancy', hi: 'आर्टिकल, पूर्वसर्ग, अवस्था क्रिया, "Myself" और दोहराव' },
      what: { en: 'Key recurring patterns: (1) *Myself Rohan → I am Rohan. (2) *Cousin brother/sister → cousin. (3) *Revert back / return back / repeat again → revert / return / repeat. (4) *Discuss about → discuss. (5) *I am having two brothers → I have two brothers. (6) *Today morning → this morning. (7) *Passing out of college → graduating.', hi: 'प्रमुख सुधार: 1) *Myself Rohan → I am Rohan। 2) *cousin brother → cousin। 3) *return back / repeat again → return / repeat। 4) *discuss about → discuss। 5) *Today morning → this morning। 6) *I am having two brothers → I have two brothers।' },
      formula: 'return (no "back")  |  repeat (no "again")  |  cousin (no "brother/sister")  |  this morning (not *today morning)',
      examples: [
        { level: 'Medium', en: 'She is my [[mark:cousin]]. (Not *cousin sister)', hi: 'वह मेरी चचेरी/ममेरी बहन है।' },
        { level: 'Medium', en: 'Please [[verb:return]] the book by Friday. (Not *return back)', hi: 'कृपया शुक्रवार तक किताब लौटा दें।' },
        { level: 'Challenging', en: 'I [[verb:met]] him [[mod:this morning]]. (Not *today morning)', hi: 'मैं आज सुबह उनसे मिला।' }
      ],
      mistake: { wrong: '*Yesterday night I didn’t went to sleep early.', right: 'Last night I didn’t go to sleep early.', reason: { en: 'Use "last night" (not *yesterday night), and V1 "go" after "didn’t".', hi: 'कल रात के लिए "last night" कहें और "didn’t" के बाद V1 ("go") लगाएँ।' } },
      diagram: 'svo-order',
      sim: 'active-passive',
      enVsHi: { en: 'Indian English is a respected global variety with creative vocabulary, while international standard grammar avoids redundancies like "return back" and "discuss about".', hi: 'भारतीय अंग्रेज़ी की अपनी पहचान है, लेकिन मानक लेखन और परीक्षाओं में "return back" या "discuss about" जैसी दोहराव त्रुटियों से बचना चाहिए।' },
      quiz: [
        { id: 'q-56-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Please repeat the question again."', hi: 'दोहराव हटाकर सही करें: "Please repeat the question again."' }, answer: 'Please repeat the question.', acceptedVariants: ['Please repeat the question'], explanation: { en: '"repeat" already means "say again", so drop "again".', hi: '"repeat" का अर्थ ही "दोबारा कहना" है, इसलिए "again" हटा दें।' } },
        { id: 'q-56-2', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose standard English: "____, we had a power cut."', hi: 'मानक अंग्रेज़ी रूप चुनें:' }, options: ['Today morning', 'This morning'], answer: 'This morning', explanation: { en: 'English uses "this morning / this afternoon / this evening", not *today morning.', hi: 'अंग्रेज़ी में "this morning" प्रयुक्त होता है।' } }
      ],
      test: [{ id: 't-56-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "My cousin brother lives in Indore."', hi: 'सही करें: "My cousin brother lives in Indore."' }, answer: 'My cousin lives in Indore.', acceptedVariants: ['My cousin lives in Indore'], explanation: { en: '"cousin" already covers male and female cousins.', hi: '"cousin" के साथ brother या sister नहीं जोड़ते।' } }],
      mnemonic: { cue: { en: 'RE- means BACK/AGAIN (return, repeat, reply) → Drop "back/again"!', hi: 'RE- वाले शब्दों (return, repeat, revert) के साथ back/again न लगाएँ!' }, helpsRemember: { en: 'Eliminates redundant adverbs.', hi: 'दोहराव की गलतियाँ रोकता है।' }, example: { en: 'Return the book; repeat the line.', hi: 'किताब लौटाएँ; पंक्ति दोहराएँ।' }, limits: { en: '"reply" can sometimes take "to" (reply to a message), not "back".', hi: '"reply" के साथ "to" लगता है, "back" नहीं।' } }
    },
    {
      id: 'ch-57-editing',
      intro: { en: 'Editing and proofreading turn rough drafts into polished communication by checking structure, verb agreement, tense consistency, articles, punctuation, and clarity.', hi: 'संपादन (Editing) और प्रूफ़रीडिंग लेख को निखारते हैं—इसमें संरचना, क्रिया-सामंजस्य, काल-एकरूपता, आर्टिकल और विराम चिह्न क्रमबद्ध जाँचे जाते हैं।' },
      topicTitle: { en: 'Systematic Four-Pass Proofreading Method', hi: 'प्रूफ़रीडिंग की चार-चरणीय विधि' },
      subTitle: { en: 'Classifying & Prioritising Errors', hi: 'त्रुटियों का वर्गीकरण और प्राथमिकता' },
      what: { en: 'Edit in 4 focused passes instead of hunting blindly: Pass 1 = Sentence boundaries & fragments; Pass 2 = Verbs (tense consistency & S–V agreement); Pass 3 = Nouns, articles & prepositions; Pass 4 = Punctuation, spelling & concision.', hi: '4 चरणों में जाँच करें: 1) वाक्य पूर्णता; 2) क्रिया काल और सामंजस्य; 3) संज्ञा, आर्टिकल और पूर्वसर्ग; 4) विराम चिह्न, वर्तनी और संक्षिप्तता।' },
      formula: 'Pass 1: Clauses  →  Pass 2: Verbs  →  Pass 3: Nouns/Articles  →  Pass 4: Punctuation/Spelling',
      examples: [
        { level: 'Challenging', en: 'Draft: "*Each of the student have submitted there report." → Edited: "Each of the students has submitted their/his or her report."', hi: 'अशुद्ध वाक्य को क्रमबद्ध तरीके से शुद्ध करना।' }
      ],
      mistake: { wrong: 'Proofreading right after writing while your brain reads what you meant rather than what is on the page.', right: 'Read aloud slowly or check one error type per pass.', reason: { en: 'Reading aloud catches missing words and awkward rhythm instantly.', hi: 'धीरे-धीरे ज़ोर से पढ़ने पर छूटे शब्द और गलत प्रवाह तुरंत पकड़ में आ जाते हैं।' } },
      diagram: 'punctuation-flow',
      sim: 'punctuation-lab',
      enVsHi: { en: 'In Hindi-to-English drafts, run a special check on missing "a/an/the" and mixed Past/Present verbs.', hi: 'अंतिम जाँच में आर्टिकल और एकरूप काल पर विशेष ध्यान दें।' },
      quiz: [{ id: 'q-57-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Edit this line: "One of my friend live in Surat."', hi: 'इस पंक्ति का संपादन करें: "One of my friend live in Surat."' }, answer: 'One of my friends lives in Surat.', acceptedVariants: ['One of my friends lives in Surat'], explanation: { en: 'Use plural after "one of" ("friends") + singular verb ("lives").', hi: '"One of" के बाद बहुवचन संज्ञा ("friends") और एकवचन क्रिया ("lives") आती है।' } }],
      test: [{ id: 't-57-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which proofreading habit catches skipped words best?', hi: 'छूटे हुए शब्दों को पकड़ने का सबसे अच्छा तरीका क्या है?' }, options: ['Skimming quickly once', 'Reading aloud slowly'], answer: 'Reading aloud slowly', explanation: { en: 'Reading aloud forces your eye to process every written word.', hi: 'ज़ोर से पढ़ने से हर लिखा हुआ शब्द स्पष्ट जाँचा जाता है।' } }],
      mnemonic: { cue: { en: 'Read Aloud + 4 Passes (Clauses → Verbs → Articles → Marks).', hi: 'ज़ोर से पढ़ें + 4 चरण (वाक्य → क्रिया → आर्टिकल → विराम चिह्न)।' }, helpsRemember: { en: 'Proofreading workflow.', hi: 'व्यवस्थित प्रूफ़रीडिंग क्रम।' }, example: { en: 'Check S–V agreement separately from spelling.', hi: 'वर्तनी और क्रिया-सामंजस्य अलग-अलग चरण में जाँचें।' }, limits: { en: 'Automated spellcheckers miss valid homophones (there/their, form/from).', hi: 'स्पेलचेकर सही वर्तनी वाले गलत शब्द (there/their) नहीं पकड़ पाता।' } }
    },
    {
      id: 'ch-58-practical-writing',
      intro: { en: 'Practical writing applies grammar to real tasks: clear paragraphs, polite emails, formal applications, concise reports, and persuasive arguments.', hi: 'व्यावहारिक लेखन में व्याकरण का उपयोग अनुच्छेद, ईमेल, औपचारिक आवेदन, रिपोर्ट और तर्क लिखने में होता है।' },
      topicTitle: { en: 'Paragraph Unity, Emails, Applications & Reports', hi: 'अनुच्छेद एकता, ईमेल, आवेदन पत्र और रिपोर्ट' },
      subTitle: { en: 'Topic Sentence, Supporting Details & Polite Requests', hi: 'विषय वाक्य, सहायक विवरण और विनम्र ईमेल भाषा' },
      what: { en: 'A strong paragraph starts with a clear Topic Sentence, supports it with specific evidence/examples, and uses linking words (First, In addition, Therefore). Formal emails use clear subject lines, polite modals ("Could you please..."), and concise closings ("Sincerely").', hi: 'अच्छे अनुच्छेद में एक मुख्य वाक्य (Topic Sentence), सहायक बिंदु और जोड़ने वाले शब्द होते हैं। औपचारिक ईमेल में स्पष्ट विषय, विनम्र मॉडल ("Could you please...") और सभ्य समापन रखें।' },
      formula: 'Paragraph = Topic Sentence + Supporting Sentences + Concluding Link',
      examples: [
        { level: 'Medium', en: 'Formal email: "Could you please share the updated schedule by Friday?" (Polite, clear, concise)', hi: 'औपचारिक ईमेल: "क्या आप कृपया शुक्रवार तक अद्यतन समय-सारणी साझा कर सकते हैं?"' }
      ],
      mistake: { wrong: '*Respected Sir/Madam, I am writing this mail to humbly inform your good self...', right: 'Dear Dr. Verma / Dear Sir or Madam, I am writing to request...', reason: { en: 'Modern professional English avoids overly archaic phrases like "your good self" or "do the needful"; keep it polite and direct.', hi: 'आधुनिक व्यावसायिक अंग्रेज़ी में "your good self" जैसे पुराने वाक्यांशों के बजाय सरल और विनम्र भाषा लिखें।' } },
      diagram: 'roadmap-stages',
      sim: 'sentence-builder',
      enVsHi: { en: 'Respect in English emails comes from polite modals (would, could) and clear structure rather than ornate adjectives.', hi: 'अंग्रेज़ी ईमेल में सम्मान विनम्र शब्दों (could/would/please) और स्पष्ट ढाँचे से दिखता है।' },
      quiz: [{ id: 'q-58-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which email request is most appropriate in professional English?', hi: 'व्यावसायिक अंग्रेज़ी में सबसे उपयुक्त अनुरोध चुनें:' }, options: ['Send me the file fast.', 'Could you please send me the file by 4 p.m.?', 'Kindly do the needful for sending file to my good self.'], answer: 'Could you please send me the file by 4 p.m.?', explanation: { en: 'It is polite, specific, and modern.', hi: 'यह विनम्र, स्पष्ट और आधुनिक पेशेवर शैली में है।' } }],
      test: [{ id: 't-58-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'What is the purpose of a Topic Sentence?', hi: 'अनुच्छेद में Topic Sentence का क्या कार्य है?' }, options: ['To introduce the main idea of the paragraph', 'To end the essay', 'To list references'], answer: 'To introduce the main idea of the paragraph', explanation: { en: 'It states the central point that the rest of the paragraph develops.', hi: 'यह अनुच्छेद का मुख्य विचार प्रस्तुत करता है।' } }],
      mnemonic: { cue: { en: 'Emails: Clear Subject + Polite Modal + Specific Ask + Warm Close.', hi: 'ईमेल सूत्र: स्पष्ट विषय + विनम्र मॉडल + सटीक बात + सभ्य समापन।' }, helpsRemember: { en: 'Professional email structure.', hi: 'पेशेवर ईमेल की संरचना।' }, example: { en: 'Subject: Leave Request for 12 May ... Could you please approve...?', hi: 'विषय: 12 मई के अवकाश हेतु अनुरोध...' }, limits: { en: 'Use "Yours sincerely" when naming the recipient (Dear Ms. Rao); "Yours faithfully" when unnamed (Dear Sir/Madam) in UK style.', hi: 'ब्रिटिश शैली में नाम लिखने पर Sincerely और अनाम होने पर Faithfully प्रयुक्त होता है।' } }
    },
    {
      id: 'ch-59-academic-grammar',
      intro: { en: 'Academic and professional grammar emphasizes precision, objectivity, nominalisation, cautious claims (hedging), and smooth cohesion across paragraphs.', hi: 'शैक्षणिक और व्यावसायिक व्याकरण में सटीकता, तटस्थता, संज्ञाकरण (Nominalisation), संतुलित कथन (Hedging) और संबद्धता प्रमुख हैं।' },
      topicTitle: { en: 'Nominalisation, Hedging & Cohesion', hi: 'संज्ञाकरण, संतुलित कथन (Hedging) और संबद्धता' },
      subTitle: { en: 'Cautious Academic Tone & Formal Noun Groups', hi: 'संतुलित शैक्षणिक स्वर और संज्ञा समूह' },
      what: { en: 'Nominalisation turns verbs/adjectives into nouns to condense ideas ("When cities grow rapidly..." → "Rapid urban growth..."). Hedging avoids overclaiming ("may indicate", "tends to suggest", "often") instead of unsupported absolutes ("proves 100%").', hi: 'संज्ञाकरण क्रिया/विशेषण को संज्ञा बनाकर विचार को सघन बनाता है। Hedging बिना पर्याप्त प्रमाण के अतिशयोक्ति ("always proves") के बजाय संतुलित भाषा ("suggests", "may") उपयोग करता है।' },
      formula: 'Overclaim: X always causes Y.   →   Hedged: X may contribute to Y / Evidence suggests X is linked to Y.',
      examples: [
        { level: 'Advanced', en: 'The data [[verb:suggests]] that regular practice [[verb:may improve]] retention.', hi: 'आँकड़े संकेत देते हैं कि नियमित अभ्यास से याद रखने की क्षमता बेहतर हो सकती है।' }
      ],
      mistake: { wrong: 'Writing absolute claims ("This proves everyone agrees") without evidence.', right: 'Use cautious academic phrasing ("These results suggest that many participants...").', reason: { en: 'Academic rigor requires matching certainty to available evidence.', hi: 'शैक्षणिक लेखन में प्रमाण के अनुपात में ही दावा करना चाहिए।' } },
      diagram: 'morphology-tree',
      sim: 'word-formation',
      enVsHi: { en: 'Academic prose uses passive voice selectively ("Samples were analysed") to foreground methods rather than the researcher.', hi: 'शोध लेखन में प्रयोग प्रक्रिया को केंद्र में रखने के लिए कर्मवाच्य (Passive) उपयोगी होता है।' },
      quiz: [{ id: 'q-59-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Which sentence demonstrates appropriate academic hedging?', hi: 'किस वाक्य में संतुलित शैक्षणिक कथन (hedging) है?' }, options: ['This small survey proves all students hate exams.', 'This small survey suggests that many students experience exam stress.'], answer: 'This small survey suggests that many students experience exam stress.', explanation: { en: '"suggests" and "many" accurately reflect limited survey evidence.', hi: '"suggests" और "many" सीमित सर्वेक्षण साक्ष्य के अनुरूप संतुलित दावा करते हैं।' } }],
      test: [{ id: 't-59-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which phrase is an example of nominalisation?', hi: 'संज्ञाकरण (Nominalisation) का उदाहरण चुनें:' }, options: ['We analysed the data carefully.', 'Careful analysis of the data...'], answer: 'Careful analysis of the data...', explanation: { en: 'Verb "analyse" becomes noun "analysis".', hi: 'क्रिया "analyse" यहाँ संज्ञा "analysis" में बदल गई है।' } }],
      mnemonic: { cue: { en: 'Hedge with "may / tend / suggest / appear"; Nominalise Verbs for Formal Summaries.', hi: 'शैक्षणिक संतुलन: may, tend, suggest; संक्षिप्त सारांश के लिए क्रिया को संज्ञा बनाएँ।' }, helpsRemember: { en: 'Academic tone.', hi: 'शैक्षणिक शैली के दो मुख्य स्तंभ।' }, example: { en: 'decide → the decision; suggest → may suggest.', hi: 'decide → decision।' }, limits: { en: 'Excessive nominalisation makes writing heavy and unreadable—balance nouns with strong verbs.', hi: 'अत्यधिक संज्ञाकरण से वाक्य भारी हो सकता है; संतुलन बनाए रखें।' } }
    },
    {
      id: 'ch-60-style-register',
      intro: { en: 'Register is choosing grammar and vocabulary suited to your audience, medium (spoken vs written), and purpose (casual chat vs formal report).', hi: 'रजिस्टर (Register) का अर्थ है अपने पाठक/श्रोता, माध्यम और उद्देश्य के अनुसार उचित व्याकरण और शब्दों का चुनाव करना।' },
      topicTitle: { en: 'Formal vs Informal, Spoken vs Written & Concision', hi: 'औपचारिक बनाम अनौपचारिक, मौखिक-लिखित और संक्षिप्तता' },
      subTitle: { en: 'Eliminating Wordiness & Matching Tone', hi: 'अनावश्यक शब्द हटाना और सही स्वर चुनना' },
      what: { en: 'Informal spoken English uses contractions (don’t), phrasal verbs (find out), and shorter clauses. Formal written English prefers full forms (do not), single-word Latinate verbs (investigate), and explicit connectors.', hi: 'अनौपचारिक बोलचाल में संक्षिप्त रूप (don’t) और फ़्रेज़ल क्रियाएँ आती हैं; औपचारिक लेखन में पूर्ण रूप (do not) और सटीक शब्द आते हैं। अनावश्यक शब्द ("at this point in time" → "now") हटाएँ।' },
      formula: 'Wordy: due to the fact that  →  Concise: because   |   at this point in time → now',
      examples: [
        { level: 'Medium', en: 'Informal: "Sorry, I can’t make it."  |  Formal: "I regret that I will be unable to attend."', hi: 'एक ही बात को अनौपचारिक और औपचारिक शैली में कहने का तरीका।' }
      ],
      mistake: { wrong: 'Mixing slang ("gonna", "stuff") inside a job application.', right: 'Match register consistently throughout a document.', reason: { en: 'Tone clashes distract readers and reduce credibility.', hi: 'एक ही पत्र में अनौपचारिक और औपचारिक भाषा मिलाने से प्रभाव कम होता है।' } },
      diagram: 'roadmap-stages',
      sim: 'sentence-builder',
      enVsHi: { en: 'Neither informal nor formal style is "better" in itself—appropriateness to context is what makes a speaker skilled.', hi: 'औपचारिक या अनौपचारिक में से कोई भी अपने आप में खराब नहीं; प्रसंग के अनुसार सही चुनाव ही कुशलता है।' },
      quiz: [{ id: 'q-60-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which replacement makes "in the event that it rains" more concise?', hi: '"in the event that it rains" का संक्षिप्त और स्पष्ट रूप क्या होगा?' }, options: ['if it rains', 'due to the fact that it rains'], answer: 'if it rains', explanation: { en: 'Replace 5 filler words with 1 clear word: "if".', hi: 'पाँच शब्दों की जगह एक स्पष्ट शब्द "if" पर्याप्त है।' } }],
      test: [{ id: 't-60-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which sentence uses a formal register?', hi: 'किस वाक्य में औपचारिक शैली (Formal register) है?' }, options: ['We gotta check out the new rules.', 'We must review the revised guidelines.'], answer: 'We must review the revised guidelines.', explanation: { en: '"must review the revised guidelines" is formal and precise.', hi: '"must review the revised guidelines" औपचारिक और सटीक है।' } }],
      mnemonic: { cue: { en: 'Audience + Purpose = Register; Cut Deadwood Words!', hi: 'श्रोता + उद्देश्य = शैली; अनावश्यक शब्द काटें!' }, helpsRemember: { en: 'Register alignment and concision.', hi: 'शैली और संक्षिप्तता।' }, example: { en: 'because (not *due to the fact that).', hi: 'because (संक्षिप्त और स्पष्ट)।' }, limits: { en: 'Modern business emails can be polite yet warm—avoid stiff Victorian phrasing.', hi: 'आधुनिक व्यावसायिक ईमेल बहुत रूखे नहीं, बल्कि सहज और सभ्य होते हैं।' } }
    }
  ];

  specs.forEach((cfg) => {
    const slug = cfg.id.replace(/[^a-z0-9]+/g, '-');
    const cleanEx0 = (cfg.examples[0] && cfg.examples[0].en || '').replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1');
    const exHi0 = (cfg.examples[0] && cfg.examples[0].hi) || '';
    const wrongSample = cfg.mistake.wrong.split('/')[0].trim().replace(/^\*/, '');
    const rightSample = cfg.mistake.right.split('/')[0].trim();

    const extraActs = [
      {
        id: 'q-' + slug + '-tf',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + rightSample + '" uses standard academic/workplace English.',
          hi: 'सही या गलत: "' + rightSample + '" मानक और सटीक अंग्रेज़ी प्रयोग है।'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-mcq2',
        type: 'mcq',
        difficulty: 'medium',
        prompt: {
          en: 'Identify the accurate usage according to ' + cfg.topicTitle.en + ':',
          hi: cfg.topicTitle.hi + ' के अनुसार सही प्रयोग चुनें:'
        },
        options: [rightSample, wrongSample],
        answer: rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-tf2',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + wrongSample + '" is completely error-free in formal English.',
          hi: 'सही या गलत: "' + wrongSample + '" औपचारिक अंग्रेज़ी में पूरी तरह शुद्ध है।'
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
          en: 'Match each key element to its principle:',
          hi: 'प्रत्येक मुख्य बिंदु को उसके सिद्धांत से मिलाएँ:'
        },
        pairs: [
          { left: 'Standard Pattern', right: cfg.formula.split('|')[0].trim().slice(0, 62) },
          { left: 'Correct Expression (✓)', right: rightSample.slice(0, 62) },
          { left: 'Avoid Trap (*)', right: wrongSample.slice(0, 62) },
          { left: 'Memory Cue', right: cfg.mnemonic.cue.en.slice(0, 62) }
        ],
        displayAnswer: cfg.formula.split('|')[0].trim() + ' | ' + rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-short',
        type: 'short-explanation',
        difficulty: 'hard',
        keywords: [rightSample.split(' ')[0].toLowerCase(), 'formal', 'register', 'prefix', 'suffix', 'plural', 'singular', 'collocation', 'idiom', 'spelling'],
        prompt: {
          en: 'In one brief sentence, state why "' + rightSample + '" is preferred over "' + wrongSample + '".',
          hi: 'संक्षेप में बताएँ कि "' + wrongSample + '" के बजाय "' + rightSample + '" क्यों बेहतर है।'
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
        type: 'mcq',
        difficulty: 'medium',
        prompt: {
          en: 'Which option avoids the common error in this chapter?',
          hi: 'इनमें से कौन-सा विकल्प इस अध्याय की सामान्य गलती से बचता है?'
        },
        options: [rightSample, wrongSample],
        answer: rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 't-' + slug + '-4',
        type: 'mcq',
        difficulty: 'hard',
        prompt: {
          en: 'Which limit/nuance applies to "' + cfg.mnemonic.cue.en.slice(0, 48) + '..."?',
          hi: 'इस नियम पर कौन-सी प्रमुख सीमा या अपवाद लागू होता है?'
        },
        options: [cfg.mnemonic.limits.en, 'No exceptions or style contexts exist anywhere in English.'],
        answer: cfg.mnemonic.limits.en,
        explanation: cfg.mnemonic.limits
      }
    ];

    stage4[cfg.id] = {
      quickIntro: cfg.intro,
      prereqCheck: { en: 'Builds on Stage 3 clauses and punctuation.', hi: 'यह अध्याय Stage 3 के उपवाक्य और विराम चिह्न पाठों पर आधारित है।' },
      topics: [{
        id: cfg.id + '-t1',
        title: cfg.topicTitle,
        subtopics: [
          {
            id: cfg.id + '-sub1',
            title: cfg.subTitle,
            coverageStatus: 'complete',
            whatItIs: cfg.what,
            whyItMatters: { en: 'Elevates accuracy, natural phrasing, and writing clarity for college and workplace tasks.', hi: 'कॉलेज और कार्यस्थल लेखन में सटीकता, स्वाभाविकता और स्पष्टता बढ़ाता है।' },
            howItWorks: cfg.what,
            formula: cfg.formula,
            examples: cfg.examples,
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          },
          {
            id: cfg.id + '-sub2',
            title: { en: 'Applied Writing Practice, Hindi Contrast & Nuance Limits', hi: 'लेखन में प्रयोग, हिंदी तुलना और अपवाद सीमाएँ' },
            coverageStatus: 'complete',
            whatItIs: {
              en: cfg.enVsHi.en + ' Practical limit: ' + cfg.mnemonic.limits.en,
              hi: cfg.enVsHi.hi + ' व्यावहारिक सावधानी: ' + cfg.mnemonic.limits.hi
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
        { kind: 'contrast', title: { en: 'Hindi-to-English Usage Contrast', hi: 'हिंदी–अंग्रेज़ी प्रयोग तुलना' }, body: cfg.enVsHi },
        { kind: 'caution', title: { en: 'Key Limit or Register Distinction', hi: 'मुख्य सीमा या शैली भेद' }, body: cfg.mnemonic.limits }
      ],
      tables: [{
        title: { en: 'Usage & Style Reference', hi: 'प्रयोग और शैली तालिका' },
        headers: ['Guideline / Fix', 'Example', { en: 'Hindi Note', hi: 'हिंदी टिप्पणी' }],
        rows: cfg.examples.map((e) => [cfg.formula.split('|')[0].trim(), e.en.replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1'), e.hi])
          .concat([['Standard Fix (✓)', cfg.mistake.right, cfg.mistake.reason.hi]])
      }],
      diagrams: [{ builder: cfg.diagram, caption: cfg.topicTitle }],
      examples: cfg.examples,
      exampleAnalysis: [
        { sentence: cfg.examples[0].en, breakdown: { en: 'Examine choice of vocabulary, structure, and register.', hi: 'शब्द चयन, संरचना और शैली के स्तर को देखें।' } },
        { sentence: rightSample, breakdown: cfg.mistake.reason }
      ],
      commonMistakes: [cfg.mistake],
      enVsHi: cfg.enVsHi,
      guidedPractice: [
        { problem: { en: 'Improve: ' + cfg.mistake.wrong, hi: 'इस उदाहरण को सुधारें।' }, steps: { en: 'Apply rule → ' + cfg.mistake.right, hi: 'नियम लागू करें → ' + cfg.mistake.right } },
        { problem: { en: 'Compare with limit: ' + cfg.mnemonic.example.en, hi: 'उदाहरण और सीमा की तुलना करें।' }, steps: cfg.mnemonic.limits }
      ],
      simulation: { type: cfg.sim, title: { en: 'Interactive Usage Lab', hi: 'इंटरैक्टिव प्रयोगशाला' } },
      mindMapDiagram: { builder: cfg.diagram, caption: cfg.topicTitle },
      flashcards: [
        { id: 'fc-' + cfg.id + '-1', front: cfg.subTitle, back: cfg.what },
        { id: 'fc-' + cfg.id + '-2', front: { en: 'Key Mistake & Fix?', hi: 'प्रमुख त्रुटि और सुधार?' }, back: { en: cfg.mistake.wrong + ' → ' + cfg.mistake.right, hi: cfg.mistake.reason.hi } },
        { id: 'fc-' + cfg.id + '-3', front: { en: 'Core Memory Trigger?', hi: 'मुख्य स्मृति सूत्र?' }, back: cfg.mnemonic.cue },
        { id: 'fc-' + cfg.id + '-4', front: { en: 'Important nuance or limit?', hi: 'महत्वपूर्ण अपवाद या सीमा?' }, back: cfg.mnemonic.limits }
      ],
      activities: (cfg.quiz || []).concat(extraActs),
      chapterTest: (cfg.test || []).concat(extraTests),
      summary: [cfg.what, cfg.enVsHi, { en: 'Key fix: ' + cfg.mistake.right, hi: 'मुख्य सुधार: ' + cfg.mnemonic.cue.hi }],
      memoryNotes: [
        cfg.mnemonic,
        { cue: { en: 'Prefer: ' + rightSample, hi: 'प्राथमिकता दें: ' + rightSample }, helpsRemember: cfg.mistake.reason, example: cfg.mnemonic.example, limits: cfg.mnemonic.limits }
      ],
      examSheet: [
        { en: 'Pattern: ' + cfg.formula + ' | Fix: ' + cfg.mistake.right, hi: cfg.mistake.reason.hi },
        { en: 'Nuance: ' + cfg.mnemonic.limits.en, hi: cfg.mnemonic.limits.hi }
      ],
      faqs: [
        { q: { en: 'How do I apply this in real writing?', hi: 'इसे वास्तविक लेखन में कैसे लागू करें?' }, a: cfg.mistake.reason },
        { q: { en: 'Are there context exceptions?', hi: 'क्या इसमें संदर्भ के अनुसार अपवाद हैं?' }, a: cfg.mnemonic.limits }
      ]
    };
  });

  // Deep Multi-Subtopic Expansion for High-Impact Stage 4 Chapter: Common Errors by Hindi Speakers
  Object.assign(stage4, {
    'ch-56-hindi-errors': {
      quickIntro: {
        en: 'When we learn English after growing up with Hindi, our brain naturally transfers Hindi habits (L1 transfer) into English—such as dropping articles, doubling conjunctions, adding -s to uncountable nouns, or translating idioms word-for-word. Recognising these predictable patterns respectfully fixes them permanently.',
        hi: 'हिंदी पृष्ठभूमि से अंग्रेज़ी सीखते समय स्वाभाविक रूप से हिंदी के कुछ पैटर्न अंग्रेज़ी में आ जाते हैं—जैसे आर्टिकल छूट जाना, दोहरे संयोजक (although...but) लगाना, अगणनीय संज्ञाओं में -s जोड़ना या शाब्दिक अनुवाद करना। इन्हें समझकर हम स्थायी सुधार कर सकते हैं।'
      },
      prereqCheck: { en: 'Consolidates Chapters 8 (Nouns), 10 (Articles), 17 (Prepositions), 24 (Agreement), and 30 (Tenses).', hi: 'यह अध्याय संज्ञा, आर्टिकल, पूर्वसर्ग, सामंजस्य और काल की प्रमुख सावधानियों को एक साथ समेटता है।' },
      topics: [
        {
          id: 't56-grammar-transfer',
          title: { en: 'Word Order, Redundancy & Agreement Transfer Errors', hi: 'शब्द क्रम, दोहराव और वचन-सामंजस्य की त्रुटियाँ' },
          subtopics: [
            {
              id: 'sub-56-redundancy',
              title: { en: 'Redundant Words (return back, repeat again, cousin brother) & Conjunction Pairs', hi: 'अनावश्यक दोहराव और दोहरे संयोजक' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Because Hindi pairs वापस आना (return back) or फिर से दोहराना (repeat again), learners often repeat the meaning in English. Drop "back/again" after return, revert, reply, repeat! Similarly, drop "but/so/then" when the first clause already has "although/because/if".', hi: 'हिंदी के "वापस लौटना" या "फिर से दोहराना" के कारण कई लोग return back या repeat again बोल देते हैं—अंग्रेज़ी में केवल return या repeat काफी है! इसी तरह although के साथ but और because के साथ so न लगाएँ।' },
              examples: [
                { level: 'Easy', en: 'Please [[verb:return]] my notebook tomorrow. (NOT *return back)', hi: 'कृपया कल मेरी कॉपी लौटा दें।' },
                { level: 'Medium', en: '[[mark:Although]] it was late, we finished the task. (NOT *Although... but)', hi: 'हालाँकि देर हो चुकी थी, हमने काम पूरा किया।' },
                { level: 'Medium', en: 'She is my [[mark:cousin]]. (NOT *cousin sister)', hi: 'वह मेरी चचेरी/ममेरी बहन है।' }
              ],
              commonError: { wrong: '*Even though he was tired, but he came. / *My cousin brother lives here.', right: 'Even though he was tired, he came. / My cousin lives here.', reason: { en: 'English uses one conjunction per clause pair, and "cousin" already covers both genders.', hi: 'अंग्रेज़ी में एक जोड़े में एक ही संयोजक लगता है, और cousin में brother/sister नहीं जोड़ते।' } },
              quickRecall: { en: 'One Conjunction per Pair; RE-verbs need NO "back/again"!', hi: 'एक जोड़े में एक संयोजक; return/repeat में back/again नहीं!' }
            },
            {
              id: 'sub-56-tense-noun-prep',
              title: { en: 'Stative -ing, Uncountable Nouns, Time Phrases & Introductions', hi: 'अवस्था क्रिया, अगणनीय संज्ञा, समय वाक्यांश और परिचय' },
              coverageStatus: 'complete',
              whatItIs: { en: '1) Use "I am [Name]" or "My name is...", NOT *Myself [Name]. 2) Use "I have two brothers", NOT *I am having two brothers. 3) Keep advice, information, luggage, furniture, scenery uncountable. 4) Say "this morning / last night", NOT *today morning / *yesterday night. 5) Students "take/sit an exam" (not *give an exam). 6) Respectful singular elders take singular verbs ("My father IS coming", not *are).', hi: '1) *Myself की जगह "I am..." कहें। 2) *I am having two brothers की जगह "I have..." कहें। 3) advice, luggage, furniture में -s न लगाएँ। 4) *today morning नहीं "this morning", *yesterday night नहीं "last night"। 5) छात्र परीक्षा "take" करते हैं। 6) आदर के बावजूद एकवचन कर्ता के साथ एकवचन क्रिया ("My father is coming") लगाएँ।' },
              examples: [
                { level: 'Medium', en: 'I [[verb:met]] him [[mod:last night]] and [[mod:this morning]].', hi: 'मैं उनसे कल रात और आज सुबह मिला।' },
                { level: 'Medium', en: 'My [[subj:uncle]] [[verb:is]] arriving tonight. (Singular verb for one person)', hi: 'मेरे चाचाजी आज रात आ रहे हैं।' },
                { level: 'Challenging', en: 'I will [[verb:take]] my final exam next week and [[verb:graduate]] in June. (Not *pass out)', hi: 'मैं अगले सप्ताह अंतिम परीक्षा दूँगा और जून में स्नातक होऊँगा। ("pass out" का अर्थ बेहोश होना होता है!)' }
              ],
              commonError: { wrong: '*She is having a headache since today morning.', right: 'She has had a headache since this morning.', reason: { en: 'Duration up to now takes Present Perfect ("has had"); replace *today morning with "this morning".', hi: 'अब तक जारी स्थिति में "has had" और "this morning" का प्रयोग करें।' } },
              quickRecall: { en: 'This morning / Last night / Take an exam / Graduate (not *pass out)!', hi: 'this morning, last night, take an exam, graduate!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Respectful Diagnostic Principle', hi: 'सम्मानजनक सुधार सिद्धांत' }, body: { en: 'L1 transfer errors are logical—they come from applying Hindi grammar rules to English. Learning the structural contrast fixes them cleanly without stigma.', hi: 'मातृभाषा का प्रभाव स्वाभाविक है; दोनों भाषाओं की संरचना का अंतर समझकर इन त्रुटियों को आसानी से दूर किया जा सकता है।' } },
        { kind: 'rule', title: { en: 'One Conjunction & Singular Stative Check', hi: 'एकल संयोजक और अवस्था क्रिया नियम' }, body: { en: 'Never pair although+but or because+so, drop back/again after return/repeat, and avoid -ing on possession "have" or knowledge "know".', hi: 'although के साथ but न लगाएँ, return/repeat में back/again हटाएँ, और स्वामित्व "have" में -ing न लगाएँ।' } }
      ],
      tables: [
        {
          title: { en: 'Top 10 Hindi-to-English Corrections', hi: '10 प्रमुख त्रुटियाँ और मानक सुधार' },
          headers: ['Common Error (*)', 'Standard English (✓)', { en: 'Why', hi: 'कारण' }],
          rows: [
            ['*Myself Rohan.', 'I am Rohan. / My name is Rohan.', 'Reflexive cannot be subject'],
            ['*Cousin brother / sister', 'Cousin', '"cousin" covers both genders'],
            ['*Return back / Repeat again', 'Return / Repeat', 'Meaning already inside verb'],
            ['*Discuss about the plan', 'Discuss the plan', 'Directly transitive verb'],
            ['*Today morning / Yesterday night', 'This morning / Last night', 'Idiomatic English time collocation'],
            ['*I am having two cars.', 'I have two cars.', 'Possession "have" is stative'],
            ['*Many advices / furnitures', 'A lot of advice / furniture', 'Uncountable nouns'],
            ['*Although he ran, but he missed it.', 'Although he ran, he missed it.', 'Only one conjunction needed'],
            ['*My father are coming.', 'My father is coming.', 'Singular subject takes singular verb'],
            ['*He gave his exam.', 'He took his exam.', 'Students take; teachers give']
          ]
        }
      ],
      diagrams: [{ builder: 'svo-order', caption: { en: 'Core structural contrast: English SVO vs Hindi SOV', hi: 'मूल संरचना अंतर: अंग्रेज़ी SVO बनाम हिंदी SOV' } }],
      examples: [
        { level: 'Easy', en: '[[subj:I]] [[verb:am]] Kavita, and [[subj:this]] [[verb:is]] my [[obj:cousin]].', hi: 'मैं कविता हूँ, और यह मेरा चचेरा भाई है।' },
        { level: 'Medium', en: 'Please [[verb:reply]] to my email when you [[verb:return]] to office.', hi: 'जब आप कार्यालय लौटें, तो कृपया मेरे ईमेल का उत्तर दें।' },
        { level: 'Medium', en: 'We [[verb:discussed]] the syllabus [[mod:this morning]].', hi: 'हमने आज सुबह पाठ्यक्रम पर चर्चा की।' },
        { level: 'Challenging', en: '[[subj:She]] [[verb:has been living]] in Kota [[mod:for three years]] (not *is living).', hi: 'वह तीन साल से कोटा में रह रही है।' }
      ],
      exampleAnalysis: [{ sentence: '*He didn’t came today morning because he was having fever. → He didn’t [[verb:come]] [[mod:this morning]] because he [[verb:had]] a fever.', breakdown: { en: 'Fixes 3 transfer errors: did+V1 (come), this morning, and stative past "had a fever".', hi: 'तीन सुधार: did के बाद come, this morning, और had a fever।' } }],
      commonMistakes: [
        { wrong: '*What is your good name?', right: 'May I know your name? / What is your name?', reason: { en: 'Direct translation of "शुभ नाम" sounds unnatural in international English.', hi: '"शुभ नाम" का शाब्दिक अनुवाद *good name के बजाय "May I know your name?" कहें।' } },
        { wrong: '*I passed out from college in 2024.', right: 'I graduated from college in 2024.', reason: { en: '"pass out" in international English means "faint / lose consciousness"!', hi: 'अंतर्राष्ट्रीय अंग्रेज़ी में "pass out" का अर्थ बेहोश होना होता है; कॉलेज पूरा करने के लिए "graduated" कहें।' } }
      ],
      enVsHi: { en: 'Remember: Indian English has its own rich local expressions, yet knowing international standard forms ensures clarity in global exams, interviews, and academic writing.', hi: 'अंतर्राष्ट्रीय परीक्षाओं, साक्षात्कार और पेशेवर लेखन में स्पष्टता के लिए मानक अंग्रेज़ी रूपों का अभ्यास अत्यंत लाभकारी है।' },
      guidedPractice: [
        { problem: { en: 'Spot & fix 3 errors: "Myself Aman. Yesterday night I discussed about the furnitures with my cousin brother."', hi: 'वाक्य की त्रुटियाँ सुधारें।' }, steps: { en: '1. Myself → I am Aman. 2. Yesterday night → Last night. 3. discussed about → discussed. 4. furnitures → furniture. 5. cousin brother → cousin.', hi: '1. I am Aman. 2. Last night 3. discussed 4. furniture 5. cousin।' } },
        { problem: { en: 'Fix: "He is knowing me since 2021."', hi: 'सुधारें।' }, steps: { en: 'Stative "know" + duration "since 2021" → Present Perfect → "He has known me since 2021."', hi: 'अवस्था क्रिया + since होने पर "has known" आएगा।' } }
      ],
      simulation: { type: 'sv-agreement-lab', title: { en: 'Agreement & Common Trap Tester', hi: 'सामंजस्य और सामान्य त्रुटि परीक्षक' } },
      mindMapDiagram: { builder: 'svo-order', caption: { en: 'English vs Hindi Order', hi: 'अंग्रेज़ी बनाम हिंदी क्रम' } },
      flashcards: [
        { id: 'fc-56-1', front: { en: 'Why is "*I passed out in 2023" risky internationally?', hi: 'कॉलेज के लिए "*passed out" क्यों टालें?' }, back: { en: 'In global English "pass out" means faint; say "I graduated in 2023."', hi: 'अंतर्राष्ट्रीय अंग्रेज़ी में इसका अर्थ बेहोश होना होता है; "graduated" कहें।' } },
        { id: 'fc-56-2', front: { en: 'Fix: "*Today morning" and "*Yesterday night".', hi: '"*Today morning" और "*Yesterday night" का सही रूप क्या है?' }, back: { en: '"This morning" and "Last night".', hi: '"This morning" और "Last night"।' } },
        { id: 'fc-56-3', front: { en: 'Fix: "*I am having two sisters."', hi: '"*I am having two sisters" का सही रूप?' }, back: { en: '"I have two sisters." (stative possession).', hi: '"I have two sisters."' } },
        { id: 'fc-56-4', front: { en: 'Fix: "*Please revert back soon."', hi: '"*Please revert back soon" का सही रूप?' }, back: { en: '"Please reply soon." ("revert" already means turn back).', hi: '"Please reply soon."' } }
      ],
      activities: [
        { id: 'q-56-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Please repeat the question again."', hi: 'दोहराव हटाएँ: "Please repeat the question again."' }, answer: 'Please repeat the question.', acceptedVariants: ['Please repeat the question'], explanation: { en: '"repeat" already means "say again".', hi: '"repeat" में "again" पहले से शामिल है।' } },
        { id: 'q-56-2', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose standard English: "____, we had a power cut."', hi: 'सही समय वाक्यांश चुनें:' }, options: ['Today morning', 'This morning'], answer: 'This morning', explanation: { en: 'English uses "this morning", not *today morning.', hi: 'अंग्रेज़ी में "this morning" सही है।' } },
        { id: 'q-56-3', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose standard English for a college alumnus:', hi: 'कॉलेज उत्तीर्ण होने के लिए सही वाक्य चुनें:' }, options: ['I passed out from Delhi University in 2022.', 'I graduated from Delhi University in 2022.'], answer: 'I graduated from Delhi University in 2022.', explanation: { en: '"graduated" is clear and unambiguous globally.', hi: '"graduated" अंतर्राष्ट्रीय स्तर पर स्पष्ट और मानक है।' } },
        { id: 'q-56-4', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fix verb agreement: "My grandfather ____ arriving by train." (is / are)', hi: 'सही क्रिया भरें:' }, answer: 'is', explanation: { en: 'One person takes singular "is" even when speaking respectfully.', hi: 'एक व्यक्ति के लिए आदर सहित भी एकवचन "is" लगता है।' } },
        { id: 'q-56-5', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "She has been working here for two years" is better than "She is working here since two years."', hi: 'सही या गलत: "has been working ... for two years" सही रूप है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Duration up to now takes Present Perfect Continuous + "for".', hi: 'अवधि के साथ has been + V-ing और "for" आता है।' } },
        { id: 'q-56-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match each L1 trap to its standard fix:', hi: 'गलत रूप को सही मानक रूप से मिलाएँ:' }, pairs: [{ left: '*cousin brother', right: 'cousin' }, { left: '*yesterday night', right: 'last night' }, { left: '*give an exam (student)', right: 'take an exam' }, { left: '*many luggages', right: 'a lot of luggage' }], displayAnswer: 'cousin | last night | take an exam | a lot of luggage', explanation: { en: 'Mastering these pairs elevates clarity immediately.', hi: 'इन सुधारों से अंग्रेज़ी तुरंत सटीक हो जाती है।' } }
      ],
      chapterTest: [
        { id: 't-56-1', type: 'error-correction', difficulty: 'medium', prompt: { en: '1. Fix: "My cousin brother lives in Indore."', hi: '1. सुधारें: "My cousin brother lives in Indore."' }, answer: 'My cousin lives in Indore.', acceptedVariants: ['My cousin lives in Indore'], explanation: { en: 'Drop "brother" after "cousin".', hi: '"cousin" के साथ brother नहीं लगाते।' } },
        { id: 't-56-2', type: 'error-correction', difficulty: 'medium', prompt: { en: '2. Fix: "Although he was late, but he finished the test."', hi: '2. सुधारें: "Although he was late, but he finished the test."' }, answer: 'Although he was late, he finished the test.', acceptedVariants: ['Although he was late, he finished the test', 'He was late, but he finished the test.'], explanation: { en: 'Use either "Although" OR "but", not both.', hi: 'Although और but में से केवल एक रखें।' } },
        { id: 't-56-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. "She ____ a younger sister."', hi: '3. सही रूप चुनें:' }, options: ['is having', 'has', 'are having'], answer: 'has', explanation: { en: 'Family relationships use stative "has".', hi: 'रिश्ता/स्वामित्व बताने के लिए अवस्था क्रिया "has" आती है।' } },
        { id: 't-56-4', type: 'error-correction', difficulty: 'medium', prompt: { en: '4. Fix: "Please return back my book."', hi: '4. सुधारें: "Please return back my book."' }, answer: 'Please return my book.', acceptedVariants: ['Please return my book'], explanation: { en: '"return" already means "give/come back".', hi: '"return" के साथ "back" अनावश्यक है।' } }
      ],
      summary: [
        { en: 'Watch out for redundant pairs (return back, although…but), stative -ing (am having/knowing), and time phrases (this morning, last night).', hi: 'दोहराव, अवस्था क्रिया में -ing और समय वाक्यांशों (this morning/last night) की विशेष सावधानी रखें।' },
        { en: 'Use singular verbs for singular respected elders and keep uncountable nouns singular.', hi: 'एकवचन व्यक्ति के लिए एकवचन क्रिया और अगणनीय संज्ञाओं को एकवचन रखें।' }
      ],
      memoryNotes: [
        { cue: { en: 'RE- means BACK/AGAIN (return, repeat, reply, revert) → Drop "back/again"!', hi: 'RE- वाले शब्दों (return, repeat, revert) के साथ back/again न लगाएँ!' }, helpsRemember: { en: 'Eliminates redundant adverbs.', hi: 'दोहराव त्रुटियाँ रोकता है।' }, example: { en: 'Return the book; repeat the line.', hi: 'किताब लौटाएँ; पंक्ति दोहराएँ।' }, limits: { en: '"reply to" takes "to" before a message ("reply to the email"), not "back".', hi: '"reply" के साथ "to" आ सकता है, "back" नहीं।' } },
        { cue: { en: 'This Morning / Last Night / Take Exam / Graduate!', hi: 'This Morning • Last Night • Take Exam • Graduate!' }, helpsRemember: { en: 'Four classic Hindi-to-English idiom fixes.', hi: 'चार प्रमुख मानक सुधार।' }, example: { en: 'I took my exam this morning.', hi: 'मैंने आज सुबह अपनी परीक्षा दी।' }, limits: { en: 'In Indian English newspapers, some phrases appear locally, but standard forms avoid ambiguity globally.', hi: 'वैश्विक मानक के लिए ये रूप सर्वश्रेष्ठ हैं।' } }
      ],
      examSheet: [{ en: 'Review the Top 10 table above before any editing, proofreading, or competitive grammar test.', hi: 'किसी भी संपादन या व्याकरण परीक्षा से पहले ऊपर दी गई 10 सुधारों की तालिका दोहराएँ।' }],
      faqs: [{ q: { en: 'Is it wrong to have an Indian accent?', hi: 'क्या भारतीय उच्चारण होना गलत है?' }, a: { en: 'Not at all! Accent and grammar are different: clear pronunciation in any accent is great, while accurate grammar ensures everyone understands your exact meaning.', hi: 'बिल्कुल नहीं! किसी भी स्पष्ट उच्चारण का सम्मान है; सटीक व्याकरण सुनिश्चित करता है कि आपकी बात हर जगह सही समझी जाए।' } }]
    }
  });

  global.GrammarData.registerStage(4, stage4);
})(window);
