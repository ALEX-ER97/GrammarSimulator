/* ==========================================================================
   GrammarSimulator — Stage 1 Chapters (Ch 8–19: Core Grammar & Parts of Speech)
   Includes Flagship Deep Sample Chapter: Ch 8 — Nouns
   ========================================================================== */
(function (global) {
  'use strict';

  const stage1 = {
    'ch-08-nouns': {
      quickIntro: {
        en: 'Almost every sentence you read or speak depends on nouns—they name people, places, animals, objects, substances, groups, and ideas. Mastering nouns unlocks articles, plurals, pronouns, and subject–verb agreement.',
        hi: 'लगभग हर वाक्य जो आप पढ़ते या बोलते हैं, संज्ञा (Noun) पर निर्भर करता है—यह व्यक्तियों, स्थानों, पशुओं, वस्तुओं, पदार्थों, समूहों और विचारों के नाम बताती है। संज्ञा पर पकड़ बनने से आर्टिकल, बहुवचन, सर्वनाम और क्रिया-सामंजस्य आसान हो जाते हैं।'
      },
      prereqCheck: {
        en: 'Before studying Nouns, make sure you know what a word and a basic Subject + Verb + Object sentence are (Chapters 5–7).',
        hi: 'संज्ञा पढ़ने से पहले सुनिश्चित करें कि आप शब्द और सरल Subject + Verb + Object वाक्य (अध्याय 5–7) समझते हैं।'
      },
      topics: [
        {
          id: 't8-meaning-kinds',
          title: { en: 'Meaning & Core Kinds of Nouns', hi: 'संज्ञा का अर्थ और प्रमुख भेद' },
          overview: {
            en: 'A noun is a naming word. We classify nouns from different angles: specific vs general, physical vs abstract, group/material, and countable vs uncountable.',
            hi: 'संज्ञा एक नाम बताने वाला शब्द है। हम संज्ञा को कई दृष्टियों से समझते हैं: विशेष बनाम सामान्य, मूर्त बनाम भाववाचक, समूह/द्रव्य और गणनीय बनाम अगणनीय।'
          },
          subtopics: [
            {
              id: 'sub-noun-def-common-proper',
              title: { en: 'Definition, Common Nouns & Proper Nouns', hi: 'परिभाषा, जातिवाचक (Common) और व्यक्तिवाचक (Proper) संज्ञा' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'A noun is the name of a person, place, animal, thing, or idea. A Common Noun names any general member of a class (girl, city, river), while a Proper Noun names one specific entity and ALWAYS starts with a capital letter (Riya, Delhi, Ganga).',
                hi: 'किसी व्यक्ति, स्थान, पशु, वस्तु या विचार के नाम को Noun (संज्ञा) कहते हैं। Common Noun सामान्य वर्ग का नाम है (लड़की, शहर, नदी), जबकि Proper Noun किसी एक विशेष नाम को बताता है और हमेशा बड़े अक्षर से शुरू होता है (रिया, दिल्ली, गंगा)।'
              },
              whyItMatters: {
                en: 'Proper nouns control capitalization and usually do not take "a/an" or plural "-s" in ordinary reference.',
                hi: 'Proper Noun से बड़े अक्षर का नियम और आर्टिकल (a/an न लगाना) तय होता है।'
              },
              howItWorks: {
                en: 'Ask: "Is this a general category word or a specific given name?" "teacher" = common; "Mrs. Sharma" = proper.',
                hi: 'पूछें: क्या यह सामान्य श्रेणी है या किसी का खास नाम? "teacher" जातिवाचक है; "Mrs. Sharma" व्यक्तिवाचक है।'
              },
              formula: 'Common Noun: lowercase (city, book)  |  Proper Noun: Capitalized (Jaipur, Monday, India)',
              contrast: {
                en: 'Months (January) and days (Monday) are Proper Nouns in English; seasons (summer, winter) are normally common nouns and lowercase.',
                hi: 'महीने और दिन के नाम बड़े अक्षर से शुरू होते हैं, पर मौसम के नाम (summer, winter) छोटे अक्षर से लिखे जाते हैं।'
              },
              examples: [
                { level: 'Easy', en: '[[subj:Riya]] reads a [[obj:book]].', hi: 'रिया एक किताब पढ़ती है।', note: { en: '"Riya" = proper noun; "book" = common noun.', hi: 'Riya व्यक्तिवाचक और book जातिवाचक संज्ञा है।' } },
                { level: 'Easy', en: '[[subj:Jaipur]] is a clean [[obj:city]].', hi: 'जयपुर एक स्वच्छ शहर है।' },
                { level: 'Medium', en: '[[subj:The Ganga]] flows across northern [[obj:India]].', hi: 'गंगा उत्तरी भारत में बहती है।' },
                { level: 'Medium', en: 'Our school reopens on [[mark:Monday]] in [[mark:July]].', hi: 'हमारा स्कूल जुलाई में सोमवार को फिर खुलेगा।' },
                { level: 'Challenging', en: 'He visited [[mark:Oxford Street]] last [[mod:winter]].', hi: 'वह पिछली सर्दियों में ऑक्सफ़ोर्ड स्ट्रीट गया था।' }
              ],
              commonError: {
                wrong: '*i met a ramesh in delhi on sunday.',
                right: 'I met Ramesh in Delhi on Sunday.',
                reason: { en: 'Proper nouns (Ramesh, Delhi, Sunday) need capitals and do not take "a" in normal reference.', hi: 'विशेष नामों में बड़ा अक्षर लगता है और सामान्य संदर्भ में व्यक्ति के नाम से पहले "a" नहीं लगता।' }
              },
              quickCheck: [
                {
                  id: 'qc-n-1', type: 'mcq', difficulty: 'easy',
                  prompt: { en: 'Which word in "Kabir bought a bicycle in Pune" is a Common Noun?', hi: '"Kabir bought a bicycle in Pune" में Common Noun कौन-सा है?' },
                  options: ['Kabir', 'bicycle', 'Pune'], answer: 'bicycle',
                  explanation: { en: '"bicycle" names any general bicycle; Kabir and Pune are proper nouns.', hi: '"bicycle" एक सामान्य वस्तु का नाम है, जबकि Kabir और Pune खास नाम हैं।' }
                }
              ],
              quickRecall: { en: 'General class = Common (lowercase); Particular name = Proper (Capital).', hi: 'सामान्य वर्ग = Common; विशेष नाम = Proper (बड़ा अक्षर)।' }
            },
            {
              id: 'sub-noun-concrete-abstract',
              title: { en: 'Concrete Nouns vs Abstract Nouns', hi: 'मूर्त (Concrete) बनाम भाववाचक (Abstract) संज्ञा' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'A Concrete Noun names something you can perceive with your five senses (apple, bell, smoke, song). An Abstract Noun names an idea, quality, state, or feeling you cannot physically touch (honesty, courage, childhood, freedom).',
                hi: 'Concrete Noun उन चीज़ों के नाम हैं जिन्हें हम इंद्रियों से देख, छू या सुन सकते हैं (सेब, घंटी, धुआँ)। Abstract Noun गुण, भाव, अवस्था या विचार का नाम है जिसे छुआ नहीं जा सकता (ईमानदारी, साहस, बचपन, आज़ादी)।'
              },
              whyItMatters: {
                en: 'Abstract nouns are very often uncountable and take singular verbs ("Knowledge is power"). Many are built with suffixes like -ness, -tion, -ity, -ment.',
                hi: 'भाववाचक संज्ञाएँ प्रायः अगणनीय होती हैं और एकवचन क्रिया लेती हैं। इन्हें अक्सर -ness, -tion, -ity, -ment जोड़कर बनाया जाता है।'
              },
              howItWorks: {
                en: 'Form abstract nouns from adjectives/verbs: kind → kindness, brave → bravery, decide → decision, child → childhood.',
                hi: 'विशेषण या क्रिया से भाववाचक संज्ञा बनाएँ: kind → kindness, decide → decision, child → childhood।'
              },
              examples: [
                { level: 'Easy', en: '[[subj:Honesty]] is a great [[obj:virtue]].', hi: 'ईमानदारी एक महान गुण है।' },
                { level: 'Easy', en: 'Put the [[obj:mango]] on the [[obj:table]]. (Concrete)', hi: 'आम को मेज़ पर रखो।' },
                { level: 'Medium', en: '[[subj:Childhood]] brings joyful [[obj:memories]].', hi: 'बचपन सुखद यादें लाता है।' },
                { level: 'Medium', en: 'Her [[subj:kindness]] touched everyone.', hi: 'उसकी दयालुता ने सबका दिल छू लिया।' },
                { level: 'Challenging', en: '[[subj:Freedom of expression]] requires [[obj:responsibility]].', hi: 'अभिव्यक्ति की स्वतंत्रता के साथ जिम्मेदारी भी आती है।' }
              ],
              commonError: {
                wrong: '*Honesties are important in friendship.',
                right: 'Honesty is important in friendship.',
                reason: { en: 'Most abstract qualities like "honesty", "bravery", and "wisdom" are uncountable and singular.', hi: 'ईमानदारी और साहस जैसे गुण अगणनीय हैं और एकवचन में रहते हैं।' }
              },
              quickRecall: { en: 'Touch/see/hear = Concrete; Feel/think as quality/idea = Abstract.', hi: 'इंद्रियों से महसूस = मूर्त; गुण/विचार = भाववाचक।' }
            },
            {
              id: 'sub-noun-collective-material',
              title: { en: 'Collective Nouns & Material Nouns', hi: 'समूहवाचक (Collective) और द्रव्यवाचक (Material) संज्ञा' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'A Collective Noun names a group of people, animals, or things treated as a unit (team, family, herd, bunch, jury). A Material Noun names a raw substance or material from which things are made (gold, water, cotton, wood, iron).',
                hi: 'Collective Noun लोगों, पशुओं या वस्तुओं के समूह को एक नाम देता है (team, family, herd, bunch)। Material Noun कच्चे पदार्थ या धातु का नाम बताता है जिससे चीज़ें बनती हैं (सोना, पानी, कपास, लकड़ी)।'
              },
              whyItMatters: {
                en: 'Material nouns do not normally take "a/an" or plural "-s" (*a gold, *woods when meaning material). Collective nouns have special singular/plural verb tendencies across varieties.',
                hi: 'द्रव्यवाचक संज्ञाओं के साथ सामान्यतः a/an या -s नहीं लगता। समूहवाचक संज्ञा में एकवचन/बहुवचन क्रिया का ध्यान रखना पड़ता है।'
              },
              contrast: {
                en: 'Regional note: In American and Indian formal grammar, collective nouns usually take a singular verb ("The team is ready"). British English also allows a plural verb when focusing on individual members acting separately ("The team are arguing").',
                hi: 'औपचारिक और अमेरिकी/भारतीय प्रयोग में "The team is ready" (एकवचन) सामान्य है; ब्रिटिश अंग्रेज़ी में अलग-अलग सदस्यों पर ज़ोर देने पर "The team are arguing" भी मिलता है।'
              },
              examples: [
                { level: 'Easy', en: 'A [[subj:flock]] of birds flew over the lake.', hi: 'पक्षियों का एक झुंड झील के ऊपर से उड़ा।' },
                { level: 'Easy', en: 'This ring is made of [[obj:gold]].', hi: 'यह अंगूठी सोने की बनी है।' },
                { level: 'Medium', en: 'The [[subj:committee]] has announced its decision.', hi: 'समिति ने अपना निर्णय घोषित कर दिया है।' },
                { level: 'Medium', en: '[[subj:Cotton]] grows well in black soil.', hi: 'काली मिट्टी में कपास अच्छी उगती है।' },
                { level: 'Challenging', en: 'A [[subj:bunch]] of keys is lying on the desk.', hi: 'चाबियों का एक गुच्छा मेज़ पर पड़ा है।' }
              ],
              commonError: {
                wrong: '*The furnitures in this room are made of woods.',
                right: 'The furniture in this room is made of wood.',
                reason: { en: '"furniture" (uncountable category) and "wood" (material) stay singular here.', hi: 'यहाँ "furniture" और पदार्थ "wood" दोनों एकवचन रूप में रहेंगे।' }
              },
              quickRecall: { en: 'Group = Collective (team/flock); Substance = Material (gold/milk/wood).', hi: 'समूह = Collective; पदार्थ = Material।' }
            }
          ]
        },
        {
          id: 't8-countability-plurals',
          title: { en: 'Countable vs Uncountable & Plural Formation', hi: 'गणनीय बनाम अगणनीय और बहुवचन निर्माण' },
          subtopics: [
            {
              id: 'sub-noun-countable-uncountable',
              title: { en: 'Countable vs Uncountable Nouns (and Context Shifts)', hi: 'गणनीय बनाम अगणनीय संज्ञाएँ (और अर्थ परिवर्तन)' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'Countable nouns name individual items we can count (one pen, two pens) and take a/an or numbers. Uncountable (mass) nouns name substances, concepts, or collections treated as a mass (water, advice, luggage, information, news) and cannot directly take a/an or plural -s.',
                hi: 'Countable संज्ञाओं को गिना जा सकता है (one pen, two pens) और इनसे पहले a/an लगता है। Uncountable संज्ञाओं को सीधे 1, 2, 3 में नहीं गिना जाता (water, advice, luggage, information, news) और इनमें -s नहीं लगता।'
              },
              whyItMatters: {
                en: 'This is the #1 noun trouble spot for Hindi speakers because words like सलाह (advice), सामान (luggage), जानकारी (information), and फर्नीचर (furniture) are strictly uncountable in English!',
                hi: 'हिंदी भाषियों के लिए यह सबसे महत्वपूर्ण बिंदु है क्योंकि advice, luggage, information, furniture अंग्रेज़ी में अगणनीय (uncountable) हैं!'
              },
              howItWorks: {
                en: 'To count an uncountable noun, use a partitive/measure phrase: "a piece of advice", "two bottles of water", "three items of luggage".',
                hi: 'अगणनीय संज्ञा को गिनने के लिए माप शब्द जोड़ें: "a piece of advice", "two bottles of water", "items of luggage"। '
              },
              formula: 'Countable: a/an + N (sg)  |  many/few + N (pl)     ||     Uncountable: much/little/some + N (no -s)',
              exceptions: {
                en: 'Many nouns shift between uncountable (material/concept) and countable (unit/type): "glass" (material) vs "a glass" (tumbler); "paper" (material) vs "a paper" (newspaper/essay); "hair" (on head) vs "two grey hairs".',
                hi: 'कई संज्ञाएँ संदर्भ बदलने पर दोनों हो सकती हैं: glass (काँच — अगणनीय) बनाम a glass (गिलास — गणनीय); paper (कागज़) बनाम a paper (अख़बार)।'
              },
              examples: [
                { level: 'Easy', en: 'I bought [[obj:three notebooks]]. (Countable)', hi: 'मैंने तीन कॉपियाँ खरीदीं।' },
                { level: 'Easy', en: 'She gave me [[obj:useful advice]]. (Uncountable)', hi: 'उसने मुझे उपयोगी सलाह दी।' },
                { level: 'Medium', en: 'He shared [[obj:two pieces of information]].', hi: 'उसने जानकारी के दो बिंदु साझा किए।' },
                { level: 'Medium', en: 'The [[subj:news]] [[verb:is]] encouraging.', hi: 'समाचार उत्साहजनक है। ("news" दिखने में plural है, पर है एकवचन!)' },
                { level: 'Challenging', en: 'Would you like [[obj:a coffee]]? (= a cup of coffee, countable in café use)', hi: 'क्या आप एक कप कॉफ़ी लेना चाहेंगे?' }
              ],
              commonError: {
                wrong: '*He gave me many advices and bought new furnitures.',
                right: 'He gave me a lot of advice and bought new furniture.',
                reason: { en: 'Both "advice" and "furniture" are uncountable in standard English.', hi: 'मानक अंग्रेज़ी में "advice" और "furniture" दोनों अगणनीय हैं; इनके साथ many या -s नहीं लगता।' }
              },
              quickRecall: { en: 'AIL-NF trap words (Advice, Information, Luggage, News, Furniture) = NO -s, NO a/an!', hi: 'Advice, Information, Luggage, News, Furniture में न -s लगाएँ, न a/an!' }
            },
            {
              id: 'sub-noun-plurals',
              title: { en: 'Singular & Plural Forms (Regular, Irregular & Zero Plurals)', hi: 'एकवचन और बहुवचन रूप (नियमित, अनियमित और अपरिवर्तित)' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'Most countable nouns form plurals by adding -s or -es, while some change spelling or remain unchanged.',
                hi: 'अधिकांश गणनीय संज्ञाएँ -s या -es जोड़कर बहुवचन बनती हैं, जबकि कुछ में वर्तनी बदलती है या रूप वही रहता है।'
              },
              formationRules: {
                en: '1) General: +s (book→books). 2) Ending in s, sh, ch, x, z: +es (box→boxes, watch→watches). 3) Consonant + y: y→ies (city→cities), Vowel + y: +s (boy→boys). 4) Many -f/-fe: -ves (knife→knives, leaf→leaves; exceptions: roof→roofs). 5) Irregular vowel/stem change: man→men, child→children, tooth→teeth, mouse→mice. 6) Zero plural: sheep→sheep, deer→deer, aircraft→aircraft.',
                hi: '1) सामान्य: +s। 2) s, sh, ch, x, z के अंत में: +es (boxes)। 3) व्यंजन+y: y→ies (cities); स्वर+y: +s (boys)। 4) -f/-fe: -ves (knives; अपवाद: roofs)। 5) अनियमित: man→men, child→children, tooth→teeth। 6) अपरिवर्तित: sheep, deer, aircraft।'
              },
              examples: [
                { level: 'Easy', en: 'One [[subj:box]] → two [[subj:boxes]]; one [[subj:toy]] → two [[subj:toys]].', hi: 'एक डिब्बा → दो डिब्बे; एक खिलौना → दो खिलौने।' },
                { level: 'Medium', en: 'Three [[subj:children]] fed five [[obj:sheep]] in the meadow.', hi: 'तीन बच्चों ने मैदान में पाँच भेड़ों को चारा खिलाया।' },
                { level: 'Medium', en: 'Keep the [[obj:knives]] on the top [[obj:shelves]].', hi: 'चाकुओं को ऊपरी शेल्फ़ पर रखें।' },
                { level: 'Challenging', en: 'The [[subj:criteria]] for selection are transparent. (criterion → criteria)', hi: 'चयन के मानदंड पारदर्शी हैं। (criterion एकवचन, criteria बहुवचन)' }
              ],
              commonError: {
                wrong: '*I saw three sheeps and four childs.',
                right: 'I saw three sheep and four children.',
                reason: { en: '"sheep" has the same singular and plural form; "child" has the irregular plural "children".', hi: '"sheep" का बहुवचन "sheep" ही रहता है और "child" का बहुवचन "children" होता है।' }
              },
              quickRecall: { en: 'Consonant+y → ies; Vowel+y → ys; sheep/deer never add -s.', hi: 'व्यंजन+y → ies; स्वर+y → ys; sheep/deer में -s नहीं लगता।' }
            }
          ]
        },
        {
          id: 't8-possessive-functions',
          title: { en: 'Possessive Nouns & Noun Functions in a Sentence', hi: 'संबंध कारक संज्ञा और वाक्य में संज्ञा के कार्य' },
          subtopics: [
            {
              id: 'sub-noun-possessive',
              title: { en: 'Possessive Nouns (\'s, s\', and "of" Phrases)', hi: 'संबंध कारक (\'s, s\' और "of" का प्रयोग)' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'Possessive nouns show ownership, relationship, or association. Add ’s to singular nouns (Riya’s book, children’s park) and only ’ after regular plurals ending in -s (students’ hostel).',
                hi: 'संबंध कारक स्वामित्व या संबंध दिखाता है। एकवचन संज्ञा में ’s जोड़ें (Riya’s book), और -s से समाप्त नियमित बहुवचन में केवल ’ लगाएँ (students’ hostel)।'
              },
              howItWorks: {
                en: 'For living beings, time, and organisations, ’s is natural ("India’s economy", "today’s news"). For inanimate objects, "of" is usually preferred ("the leg of the table", rather than ?the table’s leg).',
                hi: 'जीवित व्यक्तियों, समय और संस्थाओं के लिए ’s स्वाभाविक है; निर्जीव वस्तुओं के लिए सामान्यतः "of" ("the leg of the table") अधिक स्वाभाविक माना जाता है।'
              },
              examples: [
                { level: 'Easy', en: '[[mark:Aarav’s]] bicycle is blue.', hi: 'आरव की साइकिल नीली है।' },
                { level: 'Medium', en: 'The [[mark:girls’]] hostel is near the library.', hi: 'लड़कियों का छात्रावास पुस्तकालय के पास है।' },
                { level: 'Medium', en: 'The [[mark:children’s]] library opens at nine.', hi: 'बच्चों का पुस्तकालय नौ बजे खुलता है। ("children" s से खत्म नहीं होता, इसलिए ’s लगा।)' },
                { level: 'Challenging', en: 'The [[mark:roof of the house]] needs repair.', hi: 'घर की छत को मरम्मत की ज़रूरत है।' }
              ],
              commonError: {
                wrong: '*The boys’s bags are heavy.',
                right: 'The boys’ bags are heavy.',
                reason: { en: 'When a plural noun already ends in -s ("boys"), add only the apostrophe (’).', hi: 'जब बहुवचन संज्ञा पहले से -s पर समाप्त हो (boys), तो केवल ’ लगाएँ।' }
              },
              quickRecall: { en: 'Singular → ’s; Plural ending in s → s’; Irregular plural (men/children) → ’s.', hi: 'एकवचन → ’s; बहुवचन (-s अंत) → s’; अनियमित बहुवचन → ’s।' }
            },
            {
              id: 'sub-noun-functions',
              title: { en: 'Seven Roles Nouns Play in Sentences', hi: 'वाक्य में संज्ञा की सात भूमिकाएँ' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'A noun can function as: (1) Subject, (2) Direct Object, (3) Indirect Object, (4) Subject Complement, (5) Object of a Preposition, (6) Appositive, or (7) Noun Modifier.',
                hi: 'संज्ञा वाक्य में 7 भूमिकाएँ निभा सकती है: कर्ता, प्रत्यक्ष कर्म, अप्रत्यक्ष कर्म, कर्ता पूरक, पूर्वसर्ग का कर्म, समानाधिकरण (Appositive) और संज्ञा-विशेषक।'
              },
              examples: [
                { level: 'Easy', en: '[[subj:Meera]] (Subject) kicked [[obj:the ball]] (Direct Object).', hi: 'मीरा ने गेंद को लात मारी।' },
                { level: 'Medium', en: 'Rohan gave [[obj:Priya]] (Indirect Object) [[obj:a pen]] (Direct Object).', hi: 'रोहन ने प्रिया को एक कलम दी।' },
                { level: 'Medium', en: 'My aunt is [[mod:a scientist]] (Subject Complement).', hi: 'मेरी बुआ एक वैज्ञानिक हैं।' },
                { level: 'Challenging', en: '[[subj:Tagore]], [[mod:a great poet]], wrote Gitanjali. (Appositive)', hi: 'महान कवि टैगोर ने गीतांजलि लिखी।' },
                { level: 'Challenging', en: 'Place the [[mod:coffee]] cup on the [[obj:shelf]] (Object of preposition "on").', hi: 'कॉफ़ी का कप शेल्फ़ पर रख दें।' }
              ],
              quickRecall: { en: 'Nouns are not only subjects—they also work as objects, complements, and noun modifiers!', hi: 'संज्ञा केवल कर्ता ही नहीं, कर्म, पूरक और अन्य संज्ञा के विशेषक के रूप में भी काम करती है।' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Core Definition of a Noun', hi: 'संज्ञा की मूल परिभाषा' }, body: { en: 'A noun names a person, place, animal, thing, substance, group, or abstract idea.', hi: 'संज्ञा किसी व्यक्ति, स्थान, पशु, वस्तु, पदार्थ, समूह या भाव/विचार के नाम को कहते हैं।' } },
        { kind: 'rule', title: { en: 'Countability Controls Grammar', hi: 'गणनीयता से व्याकरण तय होता है' }, body: { en: 'Singular countable nouns normally need a determiner (a/an/the/my); uncountable nouns never take "a/an" or plural "-s".', hi: 'एकवचन गणनीय संज्ञा के साथ सामान्यतः a/an/the/my लगता है; अगणनीय संज्ञा में न a/an लगता है, न बहुवचन -s।' } }
      ],
      symbolGuide: { en: 'C = Countable, U = Uncountable, Sg = Singular, Pl = Plural, ’s = Singular/Irregular Possessive, s’ = Regular Plural Possessive.', hi: 'C = गणनीय, U = अगणनीय, Sg = एकवचन, Pl = बहुवचन।' },
      tables: [
        {
          title: { en: 'Noun Types at a Glance', hi: 'संज्ञा के प्रकार एक नज़र में' },
          headers: ['Kind', { en: 'Meaning', hi: 'अर्थ' }, 'Examples', 'Grammar Tip'],
          rows: [
            ['Proper', { en: 'Specific name', hi: 'विशेष नाम' }, 'Riya, Patna, Monday', 'Always Capitalized'],
            ['Common', { en: 'General class', hi: 'सामान्य जाति' }, 'girl, city, day', 'Can be countable/uncountable'],
            ['Concrete', { en: 'Perceived by senses', hi: 'मूर्त वस्तु' }, 'apple, bell, river', 'Physical existence'],
            ['Abstract', { en: 'Idea / quality / state', hi: 'भाव / गुण / अवस्था' }, 'honesty, joy, youth', 'Usually uncountable'],
            ['Collective', { en: 'Group as a unit', hi: 'समूह' }, 'team, flock, jury', 'Singular verb (usually)'],
            ['Material', { en: 'Substance / raw matter', hi: 'पदार्थ / धातु' }, 'gold, milk, wood', 'Uncountable in mass sense']
          ]
        },
        {
          title: { en: 'Plural Spelling Rules', hi: 'बहुवचन वर्तनी नियम' },
          headers: ['Rule', 'Singular → Plural', { en: 'Exception / Note', hi: 'अपवाद / टिप्पणी' }],
          rows: [
            ['Add -s', 'pen → pens, boy → boys', 'Vowel + y keeps y and adds -s'],
            ['Add -es (s/sh/ch/x/z)', 'bus → buses, watch → watches', 'stomach → stomachs (ch sounds /k/)'],
            ['Consonant + y → -ies', 'city → cities, baby → babies', 'Proper names: the Kennedys'],
            ['-f / -fe → -ves', 'knife → knives, leaf → leaves', 'roof → roofs, chief → chiefs'],
            ['Irregular / Zero', 'child → children, sheep → sheep', 'Also: foot→feet, mouse→mice, deer→deer']
          ]
        }
      ],
      diagrams: [
        { builder: 'noun-mindmap', caption: { en: 'Noun classification mind map showing cross-cutting categories', hi: 'संज्ञा के विभिन्न वर्गों का माइंड मैप' } },
        { builder: 'svo-order', caption: { en: 'Nouns working as Subject and Object inside a sentence', hi: 'वाक्य में कर्ता और कर्म के रूप में संज्ञा की भूमिका' } }
      ],
      examples: [
        { level: 'Easy', en: '[[subj:Riya]] reads [[obj:a book]].', hi: 'रिया एक किताब पढ़ती है।', explanation: { en: 'Riya = proper noun (subject); book = common countable noun (object).', hi: 'Riya व्यक्तिवाचक संज्ञा है और book जातिवाचक गणनीय संज्ञा है।' } },
        { level: 'Easy', en: '[[subj:Water]] is essential for [[obj:life]].', hi: 'जीवन के लिए पानी आवश्यक है।', explanation: { en: 'Both water (material) and life (abstract) are uncountable here.', hi: 'यहाँ water (द्रव्य) और life (भाव) दोनों अगणनीय रूप में हैं।' } },
        { level: 'Medium', en: 'A [[subj:herd]] of elephants crossed [[obj:the river]].', hi: 'हाथियों का एक झुंड नदी पार कर गया।', explanation: { en: '"herd" is collective; "elephants" is plural countable; "river" is common countable.', hi: 'herd समूहवाचक, elephants बहुवचन और river जातिवाचक संज्ञा है।' } },
        { level: 'Medium', en: '[[subj:The women’s team]] won [[obj:the trophy]].', hi: 'महिलाओं की टीम ने ट्रॉफ़ी जीती।', explanation: { en: 'Irregular plural "women" takes ’s for possessive.', hi: 'अनियमित बहुवचन "women" के साथ ’s लगता है।' } },
        { level: 'Challenging', en: '*She gave me [[mark:an advice]]. (Incorrect contrast)', hi: '*उसने मुझे एक सलाह दी। (गलत अंग्रेज़ी रूप)', polarity: 'negative', explanation: { en: 'Do not put "an" before uncountable "advice". Say "some advice" or "a piece of advice".', hi: 'अगणनीय "advice" से पहले "an" न लगाएँ; "a piece of advice" कहें।' } },
        { level: 'Challenging', en: 'She gave me [[obj:a helpful piece of advice]].', hi: 'उसने मुझे एक उपयोगी सलाह दी।', explanation: { en: 'Partitive "piece of" makes the idea countable cleanly.', hi: '"piece of" लगाकर सलाह को गिना जा सकता है।' } }
      ],
      exampleAnalysis: [
        { sentence: '[[subj:Aarav’s teacher]] gave [[obj:the class]] [[obj:useful feedback]] [[mod:after assembly]].', breakdown: { en: 'Aarav’s = possessive noun modifier; teacher = subject; the class = indirect object; feedback = uncountable direct object; assembly = object of preposition "after".', hi: 'Aarav’s संबंध कारक, teacher कर्ता, the class अप्रत्यक्ष कर्म, feedback अगणनीय प्रत्यक्ष कर्म और assembly पूर्वसर्ग का कर्म है।' } }
      ],
      commonMistakes: [
        { wrong: '*I have many informations and luggages.', right: 'I have a lot of information and luggage.', reason: { en: 'Information, luggage, furniture, advice, scenery, and equipment are uncountable in English.', hi: 'information, luggage, furniture, advice, scenery और equipment अंग्रेज़ी में अगणनीय हैं; इनमें -s न जोड़ें।' }, tip: { en: 'Use "pieces of" or "items of" when counting them.', hi: 'गिनने के लिए "pieces of" या "items of" प्रयोग करें।' } },
        { wrong: '*Two deers ran past our car.', right: 'Two deer ran past our car.', reason: { en: '"deer" and "sheep" have zero plural (same singular and plural form).', hi: '"deer" और "sheep" का बहुवचन रूप नहीं बदलता।' } },
        { wrong: '*This is my brothers’s room (for two brothers).', right: 'This is my brothers’ room.', reason: { en: 'Regular plurals ending in -s take only ’ (apostrophe), not ’s.', hi: 'यदि बहुवचन पहले से -s पर समाप्त हो, तो केवल (’) लगाएँ।' } }
      ],
      enVsHi: {
        en: 'Hindi assigns grammatical gender (masculine/feminine) to every noun, including tables and books (किताब स्त्रीलिंग है). English inanimate nouns do NOT have grammatical gender — "book", "table", and "chair" all take "it". Also, several Hindi countable words (सलाह, समाचार, बाल) behave as uncountable/singular in English.',
        hi: 'हिंदी में हर निर्जीव वस्तु का भी लिंग (पुल्लिंग/स्त्रीलिंग) होता है, पर अंग्रेज़ी में निर्जीव संज्ञाएँ लिंग-रहित (neuter — "it") होती हैं। साथ ही हिंदी में गिने जाने वाले कई शब्द (सलाह, जानकारी, सामान) अंग्रेज़ी में अगणनीय होते हैं।'
      },
      guidedPractice: [
        { problem: { en: 'Classify every noun in: "Courage helped Meera carry the heavy luggage to the train."', hi: 'इस वाक्य की हर संज्ञा को वर्गीकृत करें।' }, steps: { en: '1. Courage → Abstract, Uncountable. 2. Meera → Proper, Concrete. 3. luggage → Common, Uncountable. 4. train → Common, Concrete, Countable.', hi: '1. Courage (भाववाचक/अगणनीय) 2. Meera (व्यक्तिवाचक) 3. luggage (जातिवाचक/अगणनीय) 4. train (जातिवाचक/गणनीय)।' } },
        { problem: { en: 'Make possessive: "the toys belonging to the children".', hi: 'संबंध कारक बनाएँ: बच्चों के खिलौने।' }, steps: { en: '1. Plural is "children" (does not end in -s). 2. Add ’s → "the children’s toys".', hi: '1. बहुवचन "children" -s पर समाप्त नहीं होता। 2. इसलिए ’s जोड़ें → "the children’s toys"। ' } }
      ],
      simulation: {
        type: 'noun-classifier',
        title: { en: 'Interactive Noun Classifier Lab', hi: 'इंटरैक्टिव संज्ञा वर्गीकरण प्रयोग' },
        instructions: { en: 'Click any noun below to inspect its category, countability, and common Hindi-speaker pitfalls.', hi: 'श्रेणी, गणनीयता और सामान्य सावधानियाँ देखने के लिए किसी भी संज्ञा पर क्लिक करें।' }
      },
      mindMapDiagram: { builder: 'noun-mindmap', caption: { en: 'Complete Noun Classification Map', hi: 'संज्ञा वर्गीकरण का संपूर्ण मानचित्र' } },
      flashcards: [
        { id: 'fc-08-1', front: { en: 'Define Proper Noun vs Common Noun.', hi: 'व्यक्तिवाचक (Proper) और जातिवाचक (Common) संज्ञा में अंतर बताएँ।' }, back: { en: 'Common = general class (city); Proper = specific capitalized name (Bhopal).', hi: 'Common सामान्य वर्ग (city) है; Proper विशेष नाम (Bhopal) है जो बड़े अक्षर से शुरू होता है।' } },
        { id: 'fc-08-2', front: { en: 'Is "advice" countable or uncountable?', hi: 'क्या "advice" गणनीय है या अगणनीय?' }, back: { en: 'Uncountable! Say "a piece of advice", never *an advice or *advices.', hi: 'अगणनीय! "a piece of advice" कहें; *an advice या *advices गलत है।' } },
        { id: 'fc-08-3', front: { en: 'What is the plural of "child", "tooth", and "sheep"?', hi: '"child", "tooth" और "sheep" के बहुवचन क्या हैं?' }, back: { en: 'children, teeth, sheep (zero plural).', hi: 'children, teeth, और sheep (अपरिवर्तित)।' } },
        { id: 'fc-08-4', front: { en: 'How do you write the possessive of "students"?', hi: '"students" का संबंध कारक कैसे लिखते हैं?' }, back: { en: 'students’ (apostrophe after -s), e.g., students’ union.', hi: 'students’ (-s के बाद केवल अपॉस्ट्रॉफी), जैसे students’ union।' } },
        { id: 'fc-08-5', front: { en: 'Is "news" singular or plural in verb agreement?', hi: '"news" के साथ एकवचन क्रिया लगती है या बहुवचन?' }, back: { en: 'Singular: "The news is good."', hi: 'एकवचन: "The news is good."' } }
      ],
      activities: [
        {
          id: 'q-08-1', type: 'mcq', difficulty: 'easy', topicTag: 'nouns-kinds',
          prompt: { en: 'Which word is an Abstract Noun?', hi: 'इनमें से कौन-सा शब्द भाववाचक संज्ञा (Abstract Noun) है?' },
          options: ['silver', 'bravery', 'mountain'], answer: 'bravery',
          explanation: { en: '"bravery" is a quality you cannot touch or see physically.', hi: '"bravery" (बहादुरी) एक गुण है जिसे छुआ नहीं जा सकता।' },
          distractorNote: { en: '"silver" is a material noun; "mountain" is a concrete common noun.', hi: '"silver" द्रव्यवाचक और "mountain" मूर्त जातिवाचक संज्ञा है।' }
        },
        {
          id: 'q-08-2', type: 'fill-blank', difficulty: 'easy', topicTag: 'nouns-plurals',
          prompt: { en: 'Type the plural form of "city": There are many big ____ in India.', hi: '"city" का बहुवचन लिखें:' },
          answer: 'cities',
          explanation: { en: 'Consonant (t) + y changes y to -ies → cities.', hi: 'व्यंजन + y होने पर y हटाकर -ies जोड़ते हैं → cities।' }
        },
        {
          id: 'q-08-3', type: 'true-false', difficulty: 'medium', topicTag: 'nouns-uncountable',
          prompt: { en: 'True or False: "She gave me two good advices" is grammatically standard.', hi: 'सही या गलत: "She gave me two good advices" मानक अंग्रेज़ी में सही है।' },
          answer: 'false', displayAnswer: 'False',
          explanation: { en: '"advice" is uncountable; write "two good pieces of advice".', hi: '"advice" अगणनीय है; "two good pieces of advice" लिखें।' }
        },
        {
          id: 'q-08-4', type: 'match', difficulty: 'medium', topicTag: 'nouns-kinds',
          prompt: { en: 'Match each noun to its category:', hi: 'प्रत्येक संज्ञा को उसकी सही श्रेणी से मिलाएँ:' },
          pairs: [
            { left: 'Delhi', right: 'Proper Noun' },
            { left: 'team', right: 'Collective Noun' },
            { left: 'honesty', right: 'Abstract Noun' },
            { left: 'gold', right: 'Material Noun' }
          ],
          displayAnswer: 'Delhi→Proper; team→Collective; honesty→Abstract; gold→Material',
          explanation: { en: 'Specific place = Proper, group = Collective, quality = Abstract, substance = Material.', hi: 'विशेष स्थान=Proper, समूह=Collective, गुण=Abstract, पदार्थ=Material।' }
        },
        {
          id: 'q-08-5', type: 'identify', difficulty: 'medium', topicTag: 'nouns-identify',
          prompt: { en: 'Tap the TWO nouns in this sentence: "The honest boy returned the wallet."', hi: 'इस वाक्य में दो संज्ञाओं (nouns) को चुनें:' },
          sentence: 'The honest boy returned the wallet.',
          multiSelect: true,
          answer: ['boy', 'wallet'], displayAnswer: 'boy, wallet',
          explanation: { en: '"boy" (person) and "wallet" (thing) are nouns. "honest" is an adjective; "returned" is a verb.', hi: '"boy" और "wallet" संज्ञाएँ हैं; "honest" विशेषण और "returned" क्रिया है।' }
        },
        {
          id: 'q-08-6', type: 'drag-drop', difficulty: 'medium', topicTag: 'nouns-countability',
          prompt: { en: 'Classify each noun as Countable or Uncountable:', hi: 'प्रत्येक संज्ञा को गणनीय या अगणनीय में रखें:' },
          categories: [{ id: 'c', label: 'Countable (गणनीय)' }, { id: 'u', label: 'Uncountable (अगणनीय)' }],
          items: [
            { text: 'apple', category: 'c' },
            { text: 'luggage', category: 'u' },
            { text: 'information', category: 'u' },
            { text: 'chair', category: 'c' }
          ],
          displayAnswer: 'apple, chair → Countable; luggage, information → Uncountable',
          explanation: { en: 'apple and chair can be pluralized; luggage and information cannot.', hi: 'apple और chair गिने जा सकते हैं; luggage और information अगणनीय हैं।' }
        },
        {
          id: 'q-08-7', type: 'error-correction', difficulty: 'medium', topicTag: 'nouns-possessive',
          prompt: { en: 'Correct the sentence: "The childrens park is clean."', hi: 'वाक्य सही करें: "The childrens park is clean."' },
          answer: "The children's park is clean.",
          acceptedVariants: ["The children's park is clean", "The children’s park is clean.", "The children’s park is clean"],
          explanation: { en: 'Irregular plural "children" takes ’s to show possession.', hi: 'अनियमित बहुवचन "children" में संबंध कारक के लिए ’s लगता है।' }
        }
      ],
      chapterTest: [
        { id: 't-08-1', type: 'mcq', difficulty: 'easy', prompt: { en: '1. Which sentence uses a uncountable noun correctly?', hi: '1. किस वाक्य में अगणनीय संज्ञा का सही प्रयोग हुआ है?' }, options: ['I need an information.', 'I need some information.', 'I need many informations.'], answer: 'I need some information.', explanation: { en: '"information" is uncountable and takes "some", not "an" or "-s".', hi: '"information" अगणनीय है, इसलिए "some information" सही है।' } },
        { id: 't-08-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. Choose the correct plural of "knife":', hi: '2. "knife" का सही बहुवचन चुनें:' }, options: ['knifes', 'knives', 'knife'], answer: 'knives', explanation: { en: 'Words ending in -fe often change to -ves.', hi: '-fe से समाप्त होने वाले कई शब्द -ves में बदलते हैं।' } },
        { id: 't-08-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. Identify the function of "a doctor" in "My sister is a doctor."', hi: '3. "My sister is a doctor." में "a doctor" की भूमिका क्या है?' }, options: ['Direct Object', 'Subject Complement', 'Object of Preposition'], answer: 'Subject Complement', explanation: { en: 'After the linking verb "is", "a doctor" renames the subject "My sister".', hi: 'लिंकिंग क्रिया "is" के बाद यह कर्ता का परिचय पूरा करता है (Subject Complement)।' } },
        { id: 't-08-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. Choose the correct possessive for multiple girls:', hi: '4. कई लड़कियों का छात्रावास बताने के लिए सही रूप चुनें:' }, options: ['the girl’s hostel', 'the girls’ hostel', 'the girls’s hostel'], answer: 'the girls’ hostel', explanation: { en: 'Plural noun ending in -s takes only an apostrophe after s.', hi: 'बहुवचन "girls" के अंत में केवल (’) लगता है।' } },
        { id: 't-08-5', type: 'fill-blank', difficulty: 'medium', prompt: { en: '5. Complete with the correct verb: "The latest news ____ very encouraging." (is / are)', hi: '5. सही क्रिया भरें: "The latest news ____ very encouraging."' }, answer: 'is', explanation: { en: '"news" is uncountable and always takes a singular verb ("is").', hi: '"news" हमेशा एकवचन क्रिया ("is") लेता है।' } }
      ],
      summary: [
        { en: 'Nouns name people, places, animals, things, groups, materials, and abstract ideas.', hi: 'संज्ञा व्यक्ति, स्थान, पशु, वस्तु, समूह, पदार्थ और भाव के नाम बताती है।' },
        { en: 'Countability governs articles (a/an), quantifiers (many/much), and plurals (-s/-es).', hi: 'गणनीयता से आर्टिकल, परिमाण शब्द और बहुवचन के नियम तय होते हैं।' },
        { en: 'English inanimate nouns do not have masculine/feminine gender like Hindi nouns.', hi: 'अंग्रेज़ी की निर्जीव संज्ञाओं में हिंदी की तरह पुल्लिंग/स्त्रीलिंग भेद नहीं होता।' }
      ],
      memoryNotes: [
        {
          cue: { en: 'AIL-NF List: Advice, Information, Luggage, News, Furniture = Always Uncountable!', hi: 'AIL-NF सूत्र: Advice, Information, Luggage, News, Furniture — कभी -s नहीं, कभी a/an नहीं!' },
          helpsRemember: { en: 'Prevents the 5 most frequent noun plural errors among learners.', hi: 'सबसे अधिक होने वाली 5 संज्ञा त्रुटियों से बचाता है।' },
          example: { en: 'Some advice, a piece of information, the news is good.', hi: 'Some advice, a piece of information, the news is good.' },
          limits: { en: 'Use "a piece of..." or "an item of..." whenever you need to count them.', hi: 'गिनती दिखानी हो तो "a piece of" या "an item of" जोड़ें।' }
        },
        {
          cue: { en: 'Possessive Rule: Singular + ’s; Plural ending in s + ’ only.', hi: 'एकवचन के अंत में ’s; और पहले से s वाले बहुवचन के अंत में केवल ’।' },
          helpsRemember: { en: 'Correct apostrophe placement.', hi: 'अपोस्ट्रोफी (’) का सही स्थान।' },
          example: { en: 'boy’s bag vs boys’ bags vs children’s park.', hi: 'एक लड़के का बैग बनाम कई लड़कों के बैग बनाम बच्चों का पार्क।' },
          limits: { en: 'Never put ’s on pronouns like *her’s or *it’s (possessive is hers / its).', hi: 'सर्वनामों (hers, its, yours) में ’s न लगाएँ।' }
        }
      ],
      examSheet: [
        { en: 'Uncountable nouns taking singular verbs: news, advice, information, furniture, luggage, scenery, poetry, machinery.', hi: 'एकवचन क्रिया लेने वाली अगणनीय संज्ञाएँ: news, advice, information, furniture, luggage, scenery।' },
        { en: 'Nouns always plural in form & verb: scissors, trousers, spectacles, thanks, congratulations (use "a pair of scissors is").', hi: 'हमेशा बहुवचन दिखने वाले जोड़े: scissors, trousers, spectacles ("a pair of..." के साथ एकवचन क्रिया)।' },
        { en: 'Zero plurals: sheep, deer, aircraft, series, species (singular & plural share the same spelling).', hi: 'अपरिवर्तित बहुवचन: sheep, deer, aircraft, series, species।' }
      ],
      faqs: [
        { q: { en: 'Why is "hair" uncountable in "She has black hair" but countable in "I found a white hair"?', hi: '"hair" कभी अगणनीय और कभी गणनीय क्यों होता है?' }, a: { en: 'When referring to all hair as a mass on the head, it is uncountable. When pointing to individual strands, it can be countable.', hi: 'सिर के पूरे बालों के समूह के रूप में यह अगणनीय है, लेकिन एक-दो अलग बाल गिनने पर गणनीय हो जाता है।' } },
        { q: { en: 'Can a noun modify another noun?', hi: 'क्या एक संज्ञा दूसरी संज्ञा की विशेषता बता सकती है?' }, a: { en: 'Yes! In "school bus" or "cricket match", the first noun acts as a modifier (noun adjunct) and usually stays singular ("shoe shop", not *shoes shop).', hi: 'हाँ! "school bus" या "shoe shop" में पहली संज्ञा विशेषक का काम करती है और सामान्यतः एकवचन रहती है।' } }
      ],
      furtherChallenge: { en: 'Write a 6-sentence paragraph about your city using at least 1 proper noun, 1 abstract noun, 1 collective noun, 1 uncountable noun, and 1 possessive noun.', hi: 'अपने शहर पर 6 वाक्यों का एक अनुच्छेद लिखें जिसमें कम से कम 1 व्यक्तिवाचक, 1 भाववाचक, 1 समूहवाचक, 1 अगणनीय और 1 संबंध कारक संज्ञा हो।' }
    }
  };

  // Concise high-precision builder for Stage 1 Chapters 9-19 so every chapter is rich, topic-specific, and complete
  const extraStage1 = [
    {
      id: 'ch-09-pronouns',
      intro: { en: 'Pronouns replace nouns so we do not repeat the same name in every sentence. Choosing the right pronoun depends on role (subject vs object), number, and clear reference.', hi: 'सर्वनाम संज्ञा के स्थान पर आते हैं ताकि एक ही नाम बार-बार न दोहराना पड़े। सही सर्वनाम चुनने के लिए कर्ता-कर्म भूमिका, वचन और स्पष्ट संदर्भ देखना ज़रूरी है।' },
      topicTitle: { en: 'Personal, Possessive, Reflexive, Relative & Indefinite Pronouns', hi: 'पुरुषवाचक, संबंधवाचक, निजवाचक और अनिश्चयवाचक सर्वनाम' },
      subTitle: { en: 'Subject vs Object vs Possessive Forms & Antecedent Clarity', hi: 'कर्ता बनाम कर्म रूप और पूर्ववर्ती संज्ञा की स्पष्टता' },
      what: { en: 'Subject pronouns (I, we, you, he, she, it, they) perform the action; Object pronouns (me, us, you, him, her, it, them) receive the action or follow a preposition.', hi: 'Subject pronouns कार्य करते हैं (I, he, she, they); Object pronouns कार्य ग्रहण करते हैं या preposition के बाद आते हैं (me, him, her, them)।' },
      formula: 'Subject: I / he / she / we / they   |   Object: me / him / her / us / them   |   Possessive Pronoun: mine / hers / theirs',
      examples: [
        { level: 'Easy', en: '[[subj:She]] helped [[obj:me]] with homework.', hi: 'उसने गृहकार्य में मेरी मदद की।' },
        { level: 'Medium', en: 'Between you and [[obj:me]], the plan is ready.', hi: 'तुम्हारे और मेरे बीच, योजना तैयार है। ("between" preposition है, इसलिए "me" आएगा, "I" नहीं!)' },
        { level: 'Medium', en: 'Rohan hurt [[obj:himself]] while cycling.', hi: 'साइकिल चलाते समय रोहन को स्वयं चोट लग गई। (Reflexive)' }
      ],
      mistake: { wrong: '*Between you and I, this is easy. / *Myself is Aman.', right: 'Between you and me, this is easy. / I am Aman.', reason: { en: 'After prepositions ("between"), use object pronoun "me". Do not use reflexive "myself" as a standalone subject.', hi: 'Preposition के बाद कर्म रूप ("me") लगता है। परिचय देने में *Myself Aman न कहें; "I am Aman" कहें।' } },
      diagram: 'pronoun-map',
      sim: 'pronoun-explorer',
      enVsHi: { en: 'Hindi has honorific levels (तू, तुम, आप) while English uses "you" for everyone. Hindi uses अपना for all subjects; English matches each subject (my, his, her, their).', hi: 'हिंदी में तू/तुम/आप के लिए अलग रूप हैं, जबकि अंग्रेज़ी में सबके लिए "you" आता है। हिंदी का "अपना" अंग्रेज़ी में कर्ता के अनुसार my/his/her/their बदलता है।' },
      quiz: [
        { id: 'q-09-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the right pronoun: "Please give the book to ____."', hi: 'सही सर्वनाम चुनें:' }, options: ['I', 'me', 'myself'], answer: 'me', explanation: { en: 'After preposition "to", use object pronoun "me".', hi: 'Preposition "to" के बाद कर्म रूप "me" आता है।' } },
        { id: 'q-09-2', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Myself is Priya."', hi: 'सुधारें: "Myself is Priya."' }, answer: 'I am Priya.', acceptedVariants: ['I am Priya', 'My name is Priya.', 'My name is Priya'], explanation: { en: 'Use subject pronoun "I" with "am", never "myself".', hi: 'परिचय के लिए "I am Priya" या "My name is Priya" कहें।' } }
      ],
      test: [
        { id: 't-09-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which possessive pronoun has NO apostrophe?', hi: 'किस संबंधवाचक सर्वनाम में अपॉस्ट्रॉफी नहीं लगती?' }, options: ["it's", 'its', "who's"], answer: 'its', explanation: { en: '"its" shows possession; "it’s" is a contraction of "it is".', hi: '"its" स्वामित्व दिखाता है; "it’s" का अर्थ "it is" होता है।' } }
      ],
      mnemonic: { cue: { en: 'No Apostrophe in Possessive Pronouns: ours, yours, hers, its, theirs.', hi: 'संबंधवाचक सर्वनाम (ours, yours, hers, its, theirs) में कभी (’) नहीं लगता।' }, helpsRemember: { en: 'Avoids *her’s or *it’s for possession.', hi: '*her’s या *your’s जैसी गलती से बचाता है।' }, example: { en: 'The bag is hers; the dog wagged its tail.', hi: 'बैग उसका है; कुत्ते ने अपनी पूँछ हिलाई।' }, limits: { en: 'Indefinite pronouns like "one’s" or "everyone’s" DO take ’s.', hi: '"one’s" और "everyone’s" जैसे अनिश्चयवाचक सर्वनाम में ’s लगता है।' } }
    },
    {
      id: 'ch-10-articles',
      intro: { en: 'Articles (a, an, the) and the zero article show whether a noun is general/new or specific/known. Hindi has no exact equivalents for a/an/the, making this chapter essential.', hi: 'आर्टिकल (a, an, the) बताते हैं कि संज्ञा सामान्य/नई है या निश्चित/ज्ञात। हिंदी में इनके सीधे शब्द नहीं हैं, इसलिए यह अध्याय अत्यंत महत्वपूर्ण है।' },
      topicTitle: { en: 'Indefinite (a/an), Definite (the) & Zero Article', hi: 'अनिश्चित (a/an), निश्चित (the) और शून्य आर्टिकल' },
      subTitle: { en: 'Sound-Based a/an, First vs Later Mention & Specific "the"', hi: 'ध्वनि आधारित a/an, पहला बनाम दूसरा उल्लेख और निश्चित "the"' },
      what: { en: 'Use "a" before consonant sounds, "an" before vowel sounds (both only for singular countable nouns). Use "the" when both speaker and listener know the specific noun. Use zero article (Ø) for general plurals and general uncountables.', hi: 'व्यंजन ध्वनि से पहले "a", स्वर ध्वनि से पहले "an" (केवल एकवचन गणनीय संज्ञा)। निश्चित/ज्ञात होने पर "the"। सामान्य बहुवचन या सामान्य अगणनीय संज्ञा से पहले शून्य आर्टिकल।' },
      formula: 'a + consonant sound (a university)  |  an + vowel sound (an hour)  |  the + specific/unique  |  Ø + general plural/uncountable',
      examples: [
        { level: 'Easy', en: 'I saw [[mark:a]] dog. [[mark:The]] dog was friendly.', hi: 'मैंने एक कुत्ता देखा। वह कुत्ता मित्रवत था। (पहली बार a, दूसरी बार the)' },
        { level: 'Medium', en: 'He waited for [[mark:an]] hour at [[mark:the]] station.', hi: 'उसने स्टेशन पर एक घंटे इंतज़ार किया।' },
        { level: 'Challenging', en: '[[mark:Ø]] Gold is costly, but [[mark:the]] gold in this ring is pure.', hi: 'सोना महँगा है (सामान्य), लेकिन इस अंगूठी का सोना शुद्ध है (विशेष)।' }
      ],
      mistake: { wrong: '*He is a best player in the team. / *The honesty is the best policy.', right: 'He is the best player in the team. / Honesty is the best policy.', reason: { en: 'Superlatives ("best") take "the"; general abstract nouns ("Honesty") take zero article.', hi: 'Superlative (best) के साथ "the" आता है; सामान्य भाववाचक संज्ञा से पहले "the" नहीं लगता।' } },
      diagram: 'article-tree',
      sim: 'article-tool',
      enVsHi: { en: 'Hindi uses एक (one) only when emphasizing number, whereas English requires "a/an" before singular countable nouns even when "one" is not translated into Hindi ("He is a doctor" = वह डॉक्टर है).', hi: 'हिंदी में "वह डॉक्टर है" में "एक" नहीं बोलते, पर अंग्रेज़ी में "He is a doctor" में "a" लगाना अनिवार्य है।' },
      quiz: [
        { id: 'q-10-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the right article: "She bought ____ umbrella."', hi: 'सही आर्टिकल चुनें:' }, options: ['a', 'an', 'the'], answer: 'an', explanation: { en: '"umbrella" begins with vowel sound /ʌ/.', hi: '"umbrella" की पहली ध्वनि स्वर (/ʌ/) है।' } },
        { id: 'q-10-2', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose correctly: "____ Mount Everest is the highest peak."', hi: 'सही विकल्प चुनें:' }, options: ['The', 'A', 'No article (Ø)'], answer: 'No article (Ø)', explanation: { en: 'Single mountain peaks (Mount Everest) take zero article; mountain ranges (the Himalayas) take "the".', hi: 'एकल पर्वत चोटी से पहले आर्टिकल नहीं लगता; पर्वत श्रृंखला (the Himalayas) में "the" लगता है।' } }
      ],
      test: [
        { id: 't-10-1', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fill in a/an/the: "He is ____ European tourist."', hi: 'खाली स्थान भरें: "He is ____ European tourist."' }, answer: 'a', explanation: { en: '"European" begins with /j/ consonant sound.', hi: '"European" व्यंजन ध्वनि "य" से शुरू होता है।' } }
      ],
      mnemonic: { cue: { en: 'New = a/an; Known = the; Plural/General = Zero!', hi: 'नया एकवचन = a/an; जाना-पहचाना = the; सामान्य बहुवचन = कुछ नहीं!' }, helpsRemember: { en: 'Quick 3-step article decision.', hi: 'आर्टिकल चुनने के 3 आसान नियम।' }, example: { en: 'I bought a pen. The pen writes smoothly.', hi: 'मैंने एक पेन खरीदा। वह पेन अच्छा लिखता है।' }, limits: { en: 'Unique entities (the sun), rivers (the Ganga), and superlatives always take "the".', hi: 'सूर्य, नदियाँ और superlative हमेशा "the" लेते हैं।' } }
    },
    {
      id: 'ch-11-determiners',
      intro: { en: 'Determiners introduce nouns and specify quantity, ownership, or proximity: this/that, some/any, much/many, few/a few, little/a little, each/every.', hi: 'निर्धारक संज्ञा से पहले आकर उसकी मात्रा, निकटता या स्वामित्व बताते हैं।' },
      topicTitle: { en: 'Quantifiers & Key Distinctions', hi: 'परिमाणवाचक शब्द और मुख्य अंतर' },
      subTitle: { en: 'some vs any, few vs a few, little vs a little, each vs every', hi: 'some बनाम any, few बनाम a few, little बनाम a little' },
      what: { en: 'Use "few / a few" with plural countable nouns; use "little / a little" with uncountable nouns. Without "a", few/little means "hardly any (negative sense)"; with "a", a few/a little means "some (positive sense)".', hi: 'गणनीय बहुवचन के साथ few/a few; अगणनीय के साथ little/a little। बिना "a" के अर्थ "लगभग नहीं" होता है, और "a" के साथ "थोड़ा/कुछ" (सकारात्मक) होता है।' },
      formula: 'few/a few + Countable Plural   |   little/a little + Uncountable   |   some (+) vs any (− / ?)',
      examples: [
        { level: 'Easy', en: 'I have [[mark:a few]] good friends. (= some)', hi: 'मेरे कुछ अच्छे मित्र हैं।' },
        { level: 'Medium', en: 'There is [[mark:little]] hope left. (= almost none)', hi: 'अब न के बराबर उम्मीद बची है।' },
        { level: 'Medium', en: 'Would you like [[mark:some]] tea? (Polite offer uses "some")', hi: 'क्या आप थोड़ी चाय लेंगे? (विनम्र प्रस्ताव में "some" आता है।)' }
      ],
      mistake: { wrong: '*I have a little friends in Mumbai.', right: 'I have a few friends in Mumbai.', reason: { en: '"friends" is countable plural, so use "a few", not "a little".', hi: '"friends" गणनीय बहुवचन है, इसलिए "a few" का प्रयोग होगा।' } },
      diagram: 'article-tree',
      sim: 'article-tool',
      enVsHi: { en: 'Hindi "कुछ/थोड़ा" covers both countable and uncountable nouns, whereas English splits them strictly into few/many (countable) vs little/much (uncountable).', hi: 'हिंदी में "कुछ/थोड़ा" दोनों में चलता है, पर अंग्रेज़ी में गणनीय (few/many) और अगणनीय (little/much) अलग हैं।' },
      quiz: [
        { id: 'q-11-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose correctly: "We have ____ time left, so hurry!"', hi: 'सही विकल्प चुनें:' }, options: ['little', 'few', 'many'], answer: 'little', explanation: { en: '"time" is uncountable and the sense is almost none → "little".', hi: '"time" अगणनीय है और अर्थ "न के बराबर" है।' } }
      ],
      test: [
        { id: 't-11-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which is positive ("some, enough to be helpful")?', hi: 'किसका अर्थ सकारात्मक ("थोड़ा-बहुत") है?' }, options: ['few', 'a few', 'little'], answer: 'a few', explanation: { en: '"a few" means a small positive number.', hi: '"a few" सकारात्मक संख्या दर्शाता है।' } }
      ],
      mnemonic: { cue: { en: '"a" adds hope! (a few / a little = positive; few / little = nearly zero).', hi: '"a" लगाने से उम्मीद बढ़ती है! (a few/a little = कुछ; बिना a के = न के बराबर)।' }, helpsRemember: { en: 'Distinguishes few vs a few and little vs a little.', hi: 'few और a few का सूक्ष्म अंतर।' }, example: { en: 'He has a little money (can buy tea) vs little money (cannot buy tea).', hi: 'उसके पास थोड़े पैसे हैं बनाम न के बराबर पैसे हैं।' }, limits: { en: 'In informal speech, "a lot of" works with both countable and uncountable nouns.', hi: 'अनौपचारिक अंग्रेज़ी में "a lot of" दोनों के साथ चलता है।' } }
    },
    {
      id: 'ch-12-adjectives',
      intro: { en: 'Adjectives describe or modify nouns and pronouns, giving details about quality, size, age, colour, origin, and number.', hi: 'विशेषण (Adjectives) संज्ञा या सर्वनाम की विशेषता, आकार, रंग, संख्या या गुण बताते हैं।' },
      topicTitle: { en: 'Position, Order & Participial Adjectives', hi: 'विशेषण का स्थान, क्रम और -ing/-ed विशेषण' },
      subTitle: { en: 'Attributive vs Predicative, OSASCOMP Order & -ing vs -ed', hi: 'संज्ञा से पहले/बाद स्थान, क्रम नियम और -ing बनाम -ed' },
      what: { en: 'Adjectives usually stand before a noun (a tall building) or after a linking verb (The building is tall). Multiple adjectives generally follow OSASCOMP order: Opinion–Size–Age–Shape–Colour–Origin–Material–Purpose.', hi: 'विशेषण संज्ञा से पहले या लिंकिंग क्रिया (is/seem) के बाद आते हैं। एक से अधिक विशेषण होने पर सामान्य क्रम OSASCOMP रहता है।' },
      formula: 'Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose + Noun',
      examples: [
        { level: 'Easy', en: 'She bought a [[mod:beautiful small red]] bag.', hi: 'उसने एक सुंदर छोटा लाल बैग खरीदा।' },
        { level: 'Medium', en: 'The film was [[mod:boring]], so I felt [[mod:bored]].', hi: 'फ़िल्म उबाऊ (boring) थी, इसलिए मैं ऊब गया (bored)।' }
      ],
      mistake: { wrong: '*I am very boring in this lecture.', right: 'I am very bored in this lecture.', reason: { en: '-ed describes how a person feels (bored); -ing describes what causes the feeling (boring).', hi: '-ed व्यक्ति की भावना बताता है; -ing उस चीज़ का गुण बताता है जो भावना पैदा करती है।' } },
      diagram: 'adjective-order',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi adjectives sometimes change endings for gender/number (अच्छा लड़का / अच्छी लड़की), whereas English adjectives NEVER take plural -s (*talls boys is wrong).', hi: 'हिंदी में विशेषण लिंग/वचन के अनुसार बदलते हैं (अच्छा/अच्छी/अच्छे), पर अंग्रेज़ी विशेषण कभी बहुवचन नहीं बनते (*talls boys गलत है)।' },
      quiz: [
        { id: 'q-12-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the natural adjective order:', hi: 'विशेषणों का सही क्रम चुनें:' }, options: ['a wooden round old table', 'an old round wooden table', 'a round wooden old table'], answer: 'an old round wooden table', explanation: { en: 'Age (old) → Shape (round) → Material (wooden).', hi: 'क्रम: आयु (old) → आकार (round) → सामग्री (wooden)।' } }
      ],
      test: [
        { id: 't-12-1', type: 'mcq', difficulty: 'easy', prompt: { en: '"The news is ____." (exciting / excited)', hi: 'सही विशेषण चुनें: "The news is ____."' }, options: ['exciting', 'excited'], answer: 'exciting', explanation: { en: 'The news causes excitement, so use -ing ("exciting").', hi: 'समाचार उत्साह पैदा करता है, इसलिए "exciting" आएगा।' } }
      ],
      mnemonic: { cue: { en: 'OSASCOMP for adjective order; -ED = Experienced feeling, -ING = Inspiring thing.', hi: '-ED = महसूस करने वाला व्यक्ति; -ING = कारण बनने वाली वस्तु।' }, helpsRemember: { en: 'Adjective order and -ing/-ed pairs.', hi: 'विशेषण क्रम और -ing/-ed का अंतर।' }, example: { en: 'an interesting book makes an interested reader.', hi: 'रोचक किताब पाठक को रुचिपूर्ण बनाती है।' }, limits: { en: 'Rarely stack more than 3 adjectives before one noun in natural prose.', hi: 'स्वाभाविक लेखन में एक संज्ञा से पहले 3 से अधिक विशेषण एक साथ कम ही रखे जाते हैं।' } }
    },
    {
      id: 'ch-13-adverbs',
      intro: { en: 'Adverbs modify verbs, adjectives, other adverbs, or whole sentences, answering how, when, where, how often, or to what degree.', hi: 'क्रियाविशेषण (Adverbs) क्रिया, विशेषण, दूसरे क्रियाविशेषण या पूरे वाक्य की विशेषता बताते हैं—कैसे, कब, कहाँ, कितनी बार और कितना।' },
      topicTitle: { en: 'Kinds, Mid-Position & Adjective vs Adverb', hi: 'क्रियाविशेषण के भेद, स्थान और विशेषण से अंतर' },
      subTitle: { en: 'Good vs Well, Hard vs Hardly & Frequency Placement', hi: 'good बनाम well, hard बनाम hardly और स्थान नियम' },
      what: { en: 'Many adverbs of manner end in -ly (quickly, carefully), while some adverbs share the same form as adjectives (fast, hard, late). Note that "hardly" means "almost not", NOT "with hard effort"!', hi: 'कई रीतिवाचक क्रियाविशेषण -ly से बनते हैं (quickly), पर fast, hard, late बिना -ly के रहते हैं। ध्यान रहे: "hardly" का अर्थ "लगभग नहीं" होता है, "कठिन परिश्रम से" नहीं!' },
      formula: 'Subject + [Frequency Adverb] + Main Verb   |   Subject + be/Auxiliary + [Frequency Adverb] + Main Verb',
      examples: [
        { level: 'Easy', en: 'She speaks English [[mod:fluently]].', hi: 'वह धाराप्रवाह अंग्रेज़ी बोलती है।' },
        { level: 'Medium', en: 'He works [[mod:hard]]. (with effort) vs He [[mod:hardly]] works. (almost never)', hi: 'वह मेहनत से काम करता है बनाम वह न के बराबर काम करता है।' }
      ],
      mistake: { wrong: '*She sings very good.', right: 'She sings very well.', reason: { en: '"good" is an adjective; use adverb "well" to modify the action verb "sings".', hi: '"good" विशेषण है; क्रिया "sings" की विशेषता बताने के लिए क्रियाविशेषण "well" चाहिए।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Standard English avoids putting a manner adverb between a transitive verb and its direct object (*She speaks fluently English → She speaks English fluently).', hi: 'अंग्रेज़ी में क्रिया और उसके कर्म के बीच रीति क्रियाविशेषण सामान्यतः नहीं रखते ("speaks English fluently" सही है)।' },
      quiz: [
        { id: 'q-13-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the right word: "You played very ____ today."', hi: 'सही शब्द चुनें:' }, options: ['good', 'well'], answer: 'well', explanation: { en: 'Modifies the verb "played", so adverb "well" is needed.', hi: 'क्रिया "played" के लिए क्रियाविशेषण "well" आवश्यक है।' } }
      ],
      test: [
        { id: 't-13-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which sentence has natural adverb placement?', hi: 'किस वाक्य में क्रियाविशेषण का स्थान सही है?' }, options: ['She always is late.', 'She is always late.', 'Always she late is.'], answer: 'She is always late.', explanation: { en: 'Frequency adverbs come AFTER the verb "be" ("is always").', hi: '"be" क्रिया (is/am/are) के बाद आवृत्ति शब्द ("always") आता है।' } }
      ],
      mnemonic: { cue: { en: 'Before Main Verbs, After BE (am/is/are/was/were)!', hi: 'मुख्य क्रिया से पहले, BE (is/am/are) के बाद!' }, helpsRemember: { en: 'Mid-sentence placement of always/often/never.', hi: 'always, often, never का वाक्य में सही स्थान।' }, example: { en: 'I often read; I am often early.', hi: 'मैं अक्सर पढ़ता हूँ; मैं अक्सर जल्दी आता हूँ।' }, limits: { en: 'End-focus adverbs like "today" or "here" usually sit at the end or start.', hi: 'today, here जैसे शब्द प्रायः अंत या शुरुआत में आते हैं।' } }
    },
    {
      id: 'ch-14-verbs-intro',
      intro: { en: 'The verb is the engine of every English sentence. It expresses an action, event, or state of being and carries tense and agreement.', hi: 'क्रिया (Verb) हर अंग्रेज़ी वाक्य का मुख्य इंजन है। यह किसी कार्य, घटना या अवस्था को बताती है।' },
      topicTitle: { en: 'Action vs State, Transitive vs Intransitive & Linking Verbs', hi: 'कार्य बनाम अवस्था, सकर्मक/अकर्मक और लिंकिंग क्रियाएँ' },
      subTitle: { en: 'V1, V2, V3 Forms & Verb Types', hi: 'क्रिया के रूप (V1, V2, V3) और प्रमुख भेद' },
      what: { en: 'Transitive verbs take an object (open the door); Intransitive verbs do not (sleep, arrive); Linking verbs (be, seem, become) connect the subject to a complement.', hi: 'सकर्मक (Transitive) क्रियाएँ कर्म लेती हैं; अकर्मक (Intransitive) बिना कर्म के आती हैं; लिंकिंग क्रियाएँ कर्ता को पूरक से जोड़ती हैं।' },
      formula: 'Regular: V1 + -ed (walk → walked → walked)  |  Irregular: go → went → gone',
      examples: [
        { level: 'Easy', en: 'The baby [[verb:slept]]. (Intransitive)', hi: 'बच्चा सो गया।' },
        { level: 'Medium', en: 'The soup [[verb:tastes]] delicious. (Linking verb + Adjective)', hi: 'सूप स्वादिष्ट लगता है।' }
      ],
      mistake: { wrong: '*She goed to market yesterday.', right: 'She went to market yesterday.', reason: { en: '"go" is an irregular verb; its past form is "went", not *goed.', hi: '"go" अनियमित क्रिया है; इसका भूतकाल रूप "went" होता है।' } },
      diagram: 'svo-order',
      sim: 'sentence-builder',
      enVsHi: { en: 'Hindi verbs end in -ना in dictionary form (खाना, जाना); English base verbs (eat, go) work directly with I/you/we/they.', hi: 'हिंदी क्रिया के मूल रूप में "-ना" (खाना, जाना) होता है; अंग्रेज़ी में मूल रूप (V1) सीधे I/you/we/they के साथ लगता है।' },
      quiz: [
        { id: 'q-14-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'In "The flower smells sweet", "smells" is a:', hi: '"The flower smells sweet" में "smells" क्या है?' }, options: ['Transitive verb', 'Linking verb', 'Modal verb'], answer: 'Linking verb', explanation: { en: 'It links "flower" to the adjective "sweet" (not an action done to an object).', hi: 'यह कर्ता "flower" को विशेषण "sweet" से जोड़ती है।' } }
      ],
      test: [
        { id: 't-14-1', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Write the past participle (V3) of "write":', hi: '"write" का तीसरा रूप (V3) लिखें:' }, answer: 'written', explanation: { en: 'write (V1) → wrote (V2) → written (V3).', hi: 'write → wrote → written।' } }
      ],
      mnemonic: { cue: { en: 'Linking verbs act like an "=" sign: Subject = Complement.', hi: 'लिंकिंग क्रिया "=" चिह्न की तरह होती है: कर्ता = विशेषता।' }, helpsRemember: { en: 'Why linking verbs take adjectives ("looks happy"), not adverbs.', hi: 'लिंकिंग क्रिया के बाद विशेषण क्यों आता है।' }, example: { en: 'He seems calm (He = calm).', hi: 'वह शांत दिखता है।' }, limits: { en: 'Verbs like "smell/taste/look" can be action verbs when used deliberately ("She smelled the rose").', hi: '"She smelled the rose" में smell कार्य क्रिया है।' } }
    },
    {
      id: 'ch-15-auxiliaries',
      intro: { en: 'Primary auxiliary verbs (be, do, have) are the structural backbone of English tense, aspect, passive voice, negatives, and questions.', hi: 'सहायक क्रियाएँ (be, do, have) काल, पक्ष, वाच्य, नकारात्मक वाक्य और प्रश्न बनाने की रीढ़ हैं।' },
      topicTitle: { en: 'Primary Auxiliaries: be, do, have', hi: 'मुख्य सहायक क्रियाएँ: be, do, have' },
      subTitle: { en: 'Aspect, Passive, Do-Support & Contractions', hi: 'काल-पक्ष, कर्मवाच्य और Do-Support नियम' },
      what: { en: '1) BE (am/is/are/was/were) builds continuous tenses (+ V-ing) and passives (+ V3). 2) HAVE (have/has/had) builds perfect tenses (+ V3). 3) DO (do/does/did) builds questions, negatives, and emphasis (+ V1) when no other auxiliary is present.', hi: '1) BE से Continuous (V-ing) और Passive (V3) बनते हैं। 2) HAVE से Perfect (V3) बनता है। 3) DO से सरल कालों में प्रश्न, नकारात्मक और बल (+ V1) बनते हैं।' },
      formula: 'be + V-ing / V3   |   have + V3   |   do/does/did + V1 (base form)',
      examples: [
        { level: 'Easy', en: 'She [[verb:is reading]] a novel.', hi: 'वह एक उपन्यास पढ़ रही है।' },
        { level: 'Medium', en: '[[verb:Did]] you [[verb:finish]] your work?', hi: 'क्या तुमने अपना काम पूरा किया?' }
      ],
      mistake: { wrong: '*Did she went home? / *He doesn’t knows.', right: 'Did she go home? / He doesn’t know.', reason: { en: 'After do/does/did, the main verb MUST return to its base form V1.', hi: 'do/does/did के बाद मुख्य क्रिया हमेशा अपने मूल रूप (V1) में लौट आती है।' } },
      diagram: 'aux-inversion',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi forms negatives simply by inserting नहीं without a dummy verb; English requires inserting "do/does/did" in simple present and simple past.', hi: 'हिंदी में केवल "नहीं" जोड़कर नकारात्मक बनता है, जबकि अंग्रेज़ी में सामान्य वर्तमान और सामान्य भूत में "do/does/did" लाना पड़ता है।' },
      quiz: [
        { id: 'q-15-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which auxiliary builds Perfect tenses with V3?', hi: 'V3 के साथ Perfect काल कौन-सी सहायक क्रिया बनाती है?' }, options: ['be', 'do', 'have'], answer: 'have', explanation: { en: 'have/has/had + V3 forms perfect tenses.', hi: 'have/has/had + V3 से Perfect काल बनता है।' } }
      ],
      test: [
        { id: 't-15-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Correct: "Does he speaks Hindi?"', hi: 'सही करें: "Does he speaks Hindi?"' }, answer: 'Does he speak Hindi?', acceptedVariants: ['Does he speak Hindi'], explanation: { en: '"Does" already carries third-person -s, so use base "speak".', hi: '"Does" के साथ मुख्य क्रिया "speak" (V1) रहेगी।' } }
      ],
      mnemonic: { cue: { en: 'BE = -ing or V3; HAVE = V3; DO = V1 ONLY!', hi: 'BE → V-ing/V3; HAVE → V3; DO → केवल V1!' }, helpsRemember: { en: 'Exact verb form after each primary auxiliary.', hi: 'सहायक क्रिया के बाद सही क्रिया रूप।' }, example: { en: 'is going / has gone / did go', hi: 'is going / has gone / did go' }, limits: { en: '"be", "do", and "have" can also serve as main verbs ("I have a pen", "She did her homework").', hi: 'ये तीनों शब्द मुख्य क्रिया के रूप में भी आ सकते हैं।' } }
    },
    {
      id: 'ch-16-modals',
      intro: { en: 'Modal verbs (can, could, may, might, must, shall, should, will, would, ought to) express ability, permission, possibility, obligation, advice, and deduction.', hi: 'मॉडल क्रियाएँ योग्यता, अनुमति, संभावना, कर्तव्य, सलाह और अनुमान व्यक्त करती हैं।' },
      topicTitle: { en: 'Core Modals & Semi-Modals', hi: 'मुख्य मॉडल और सेमी-मॉडल क्रियाएँ' },
      subTitle: { en: 'Grammar Rules of Modals & Meaning Nuances', hi: 'मॉडल के नियम और अर्थ के सूक्ष्म भेद' },
      what: { en: 'Pure modals never take -s (*he cans), never take "to" after them (*must to go), and are followed by the bare infinitive V1.', hi: 'शुद्ध मॉडल क्रियाओं में न -s लगता है, न इनके बाद "to" आता है; इनके तुरंत बाद मूल क्रिया V1 आती है।' },
      formula: 'Subject + Modal + V1 (base)   |   Negative: Modal + not + V1   |   Question: Modal + Subject + V1?',
      examples: [
        { level: 'Easy', en: 'She [[verb:can swim]] well.', hi: 'वह अच्छी तरह तैर सकती है।' },
        { level: 'Medium', en: '[[verb:Could]] you pass the salt, please? (Polite request)', hi: 'क्या आप कृपया नमक दे सकते हैं?' },
        { level: 'Challenging', en: 'The lights are off; they [[verb:must be]] out. (Logical deduction)', hi: 'बत्तियाँ बंद हैं; वे ज़रूर बाहर होंगे।' }
      ],
      mistake: { wrong: '*You must to wear a helmet. / *She cans drive.', right: 'You must wear a helmet. / She can drive.', reason: { en: 'Modals take bare V1 (no "to") and never add -s.', hi: 'मॉडल के बाद "to" और -s नहीं लगते।' } },
      diagram: 'modal-scale',
      sim: 'sentence-builder',
      enVsHi: { en: '"must not" means prohibition (मना है), whereas "do not have to" means no obligation (ज़रूरी नहीं है)—a major distinction!', hi: '"must not" का अर्थ है मनाही, जबकि "don’t have to" का अर्थ है अनिवार्यता न होना (न करना चाहें तो ठीक)।' },
      quiz: [
        { id: 'q-16-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Entry is free. You ____ pay."', hi: '"प्रवेश निःशुल्क है। आपको पैसे ____।"' }, options: ['must not', "don't have to", 'should to'], answer: "don't have to", explanation: { en: 'No obligation → "don’t have to". "must not" would forbid paying.', hi: 'जब कोई काम अनिवार्य न हो, तो "don’t have to" कहते हैं।' } }
      ],
      test: [
        { id: 't-16-1', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix: "He shoulds study daily."', hi: 'सुधारें: "He shoulds study daily."' }, answer: 'He should study daily.', acceptedVariants: ['He should study daily'], explanation: { en: 'Never add -s to a modal verb.', hi: 'मॉडल क्रिया में -s नहीं जुड़ता।' } }
      ],
      mnemonic: { cue: { en: 'Modals are "No-S, No-To, Bare-V1" helpers.', hi: 'मॉडल = न -s, न to, केवल V1।' }, helpsRemember: { en: 'Core syntax of pure modal auxiliaries.', hi: 'मॉडल क्रियाओं की वाक्य संरचना।' }, example: { en: 'She must go (not *musts, not *must to go).', hi: 'उसे जाना ही होगा।' }, limits: { en: '"ought to" and "have to" do include "to".', hi: '"ought to" और "have to" में "to" शामिल रहता है।' } }
    },
    {
      id: 'ch-17-prepositions',
      intro: { en: 'Prepositions show relationships of place, time, direction, means, and association between a noun phrase and the rest of the clause.', hi: 'पूर्वसर्ग (Prepositions) संज्ञा वाक्यांश का वाक्य के अन्य भागों से स्थान, समय, दिशा या साधन का संबंध बताते हैं।' },
      topicTitle: { en: 'Place, Time, Direction & Dependent Prepositions', hi: 'स्थान, समय, दिशा और निश्चित पूर्वसर्ग' },
      subTitle: { en: 'at/on/in, since/for, between/among & Hindi-Speaker Traps', hi: 'at/on/in, since/for और हिंदी-अंग्रेज़ी के अंतर' },
      what: { en: 'For time & place: "at" = exact point (at 6 pm, at the gate); "on" = day/date/surface (on Monday, on the table); "in" = larger period/enclosed space (in July, in Delhi).', hi: 'समय और स्थान के लिए: "at" सटीक बिंदु; "on" दिन/तारीख/सतह; "in" लंबी अवधि या बंद/बड़े स्थान के लिए।' },
      formula: 'Preposition + Noun / Pronoun (Object form) / V-ing (Gerund)',
      examples: [
        { level: 'Easy', en: 'The meeting starts [[mark:at]] 10 a.m. [[mark:on]] Monday.', hi: 'बैठक सोमवार को सुबह 10 बजे शुरू होती है।' },
        { level: 'Medium', en: 'Please discuss the plan. (NO "about" after discuss!)', hi: 'कृपया योजना पर चर्चा करें। ("discuss" के बाद "about" नहीं लगाते।)' }
      ],
      mistake: { wrong: '*Let us discuss about the problem. / *I entered into the room.', right: 'Let us discuss the problem. / I entered the room.', reason: { en: '"discuss" and "enter" (physical space) are directly transitive and normally take no preposition.', hi: '"discuss" और "enter" (कमरे में प्रवेश) के साथ सामान्यतः about/into नहीं लगता।' } },
      diagram: 'preposition-space',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi places postpositions AFTER the noun (मेज़ पर), while English places prepositions BEFORE the noun (on the table). Also, a verb + preposition must take V-ing ("interested in learning", not *to learn).', hi: 'हिंदी में "पर, में, से" संज्ञा के बाद आते हैं, जबकि अंग्रेज़ी में prepositions संज्ञा से पहले आते हैं। Preposition के बाद क्रिया आए तो V-ing रूप लगता है।' },
      quiz: [
        { id: 'q-17-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose correctly: "Her birthday is ____ 14 August."', hi: 'सही पूर्वसर्ग चुनें:' }, options: ['at', 'on', 'in'], answer: 'on', explanation: { en: 'Specific dates take "on".', hi: 'निश्चित तारीख़ और दिन के साथ "on" आता है।' } },
        { id: 'q-17-2', type: 'mcq', difficulty: 'medium', prompt: { en: '"She is good ____ mathematics."', hi: 'सही पूर्वसर्ग चुनें:' }, options: ['in', 'at', 'on'], answer: 'at', explanation: { en: 'The fixed collocation is "good at" a subject or skill.', hi: 'किसी विषय या कौशल में निपुणता के लिए "good at" प्रयोग होता है।' } }
      ],
      test: [
        { id: 't-17-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Remove unnecessary word: "We discussed about the exam."', hi: 'अतिरिक्त शब्द हटाकर सही करें: "We discussed about the exam."' }, answer: 'We discussed the exam.', acceptedVariants: ['We discussed the exam'], explanation: { en: 'Discuss means "talk about", so "about" is redundant.', hi: '"discuss" के अर्थ में ही "के बारे में" शामिल है।' } }
      ],
      mnemonic: { cue: { en: 'AT = Point, ON = Surface/Day, IN = Inside/Month-Year (Pyramid!).', hi: 'AT = बिंदु, ON = दिन/तारीख/सतह, IN = बड़ा दायरा/महीना/साल।' }, helpsRemember: { en: 'Core spatial & temporal choice of at/on/in.', hi: 'at, on, in का सही चुनाव।' }, example: { en: 'at 5 pm, on Friday, in 2026.', hi: 'शाम 5 बजे, शुक्रवार को, 2026 में।' }, limits: { en: 'Idiomatic phrases like "at night", "in the morning" must be learned as chunks.', hi: '"at night" और "in the morning" जैसे निश्चित प्रयोग अलग से याद रखें।' } }
    },
    {
      id: 'ch-18-conjunctions',
      intro: { en: 'Conjunctions join words, phrases, or clauses and express logical relationships like addition, contrast, cause, and condition.', hi: 'समुच्चयबोधक (Conjunctions) शब्दों, वाक्यांशों या उपवाक्यों को जोड़ते हैं और कारण, विरोध, परिणाम या शर्त दिखाते हैं।' },
      topicTitle: { en: 'Coordinating, Subordinating & Correlative Conjunctions', hi: 'समानपदी, आश्रित और सहसंबंधी संयोजक' },
      subTitle: { en: 'FANBOYS, Subordinators & Avoiding Double Conjunctions', hi: 'FANBOYS, आश्रित संयोजक और दोहरे संयोजक से बचाव' },
      what: { en: 'Coordinating conjunctions (For, And, Nor, But, Or, Yet, So) join equal parts. Subordinating conjunctions (because, although, if, when, unless) join a dependent clause to a main clause.', hi: 'FANBOYS समान स्तर के भाग जोड़ते हैं; आश्रित संयोजक (because, although, if) आश्रित उपवाक्य को मुख्य उपवाक्य से जोड़ते हैं।' },
      formula: 'Although + Clause 1, Clause 2  (NEVER use "but" after "although"!)',
      examples: [
        { level: 'Easy', en: 'I wanted to go out, [[mark:but]] it started raining.', hi: 'मैं बाहर जाना चाहता था, लेकिन बारिश शुरू हो गई।' },
        { level: 'Medium', en: '[[mark:Although]] he was tired, he finished the project.', hi: 'हालाँकि वह थका था, फिर भी उसने प्रोजेक्ट पूरा किया।' }
      ],
      mistake: { wrong: '*Although he was ill, but he came. / *Because he was late, so he ran.', right: 'Although he was ill, he came. / Because he was late, he ran.', reason: { en: 'Unlike Hindi ("हालाँकि... लेकिन" or "चूँकि... इसलिए"), English uses ONLY ONE conjunction per two clauses!', hi: 'हिंदी में "हालाँकि... फिर भी" और "क्योंकि... इसलिए" जोड़े में आते हैं, पर अंग्रेज़ी में एक साथ दो संयोजक नहीं लगते!' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Hindi pairs जब... तब, अगर... तो, हालाँकि... फिर भी. In English, drop the second connector (no "then" after "if" in formal clauses, no "but" after "although", no "so" after "because").', hi: 'हिंदी में संयोजक जोड़े में आते हैं; अंग्रेज़ी में केवल एक संयोजक (although OR but; because OR so) रखें।' },
      quiz: [
        { id: 'q-18-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Because she worked hard, so she won."', hi: 'सही करें: "Because she worked hard, so she won."' }, answer: 'Because she worked hard, she won.', acceptedVariants: ['Because she worked hard, she won', 'She worked hard, so she won.', 'She worked hard, so she won'], explanation: { en: 'Use either "because" OR "so", never both together.', hi: '"because" और "so" में से केवल एक प्रयोग करें।' } }
      ],
      test: [
        { id: 't-18-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which is NOT in FANBOYS?', hi: 'FANBOYS में कौन शामिल नहीं है?' }, options: ['And', 'But', 'Because'], answer: 'Because', explanation: { en: '"Because" is a subordinating conjunction, not a coordinating FANBOYS word.', hi: '"Because" आश्रित (subordinating) संयोजक है।' } }
      ],
      mnemonic: { cue: { en: 'FANBOYS = For, And, Nor, But, Or, Yet, So. One Bridge Per Gap!', hi: 'दो उपवाक्यों के बीच केवल एक पुल (एक ही संयोजक)!' }, helpsRemember: { en: 'Coordinating conjunctions and avoiding *although...but.', hi: 'दोहरे संयोजक की गलती से बचाव।' }, example: { en: 'Although it rained, we played.', hi: 'बारिश होने पर भी हम खेले।' }, limits: { en: 'Correlative pairs (either…or, neither…nor, not only…but also) intentionally come in fixed pairs.', hi: 'either…or, neither…nor जैसे सहसंबंधी शब्द निश्चित जोड़ों में आते हैं।' } }
    },
    {
      id: 'ch-19-interjections',
      intro: { en: 'Interjections and discourse markers express sudden emotion (Oh!, Alas!, Bravo!) or manage conversation flow (Well, Actually, By the way).', hi: 'विस्मयादिबोधक (Interjections) अचानक भावनाएँ दिखाते हैं और संवाद संकेत (Well, Actually) बातचीत के प्रवाह को संभालते हैं।' },
      topicTitle: { en: 'Emotive Interjections & Spoken Discourse Markers', hi: 'भावनात्मक विस्मयादिबोधक और संवाद संकेत' },
      subTitle: { en: 'Register, Tone & Punctuation (! vs ,)', hi: 'शैली, लहज़ा और विराम चिह्न (! बनाम ,)' },
      what: { en: 'Strong interjections take an exclamation mark (Hurray! We won!). Mild interjections or discourse markers are set off by a comma (Well, let us check).', hi: 'तीव्र भाव पर विस्मयादिबोधक चिह्न (!) लगता है; हल्के भाव या संवाद संकेत के बाद अल्प विराम (,) लगता है।' },
      formula: 'Strong emotion: Interjection! + Sentence  |  Mild/Discourse marker: Marker, + Sentence',
      examples: [
        { level: 'Easy', en: '[[mark:Ouch!]] That pan is hot.', hi: 'आह! वह तवा गरम है।' },
        { level: 'Medium', en: '[[mark:Well,]] I think we need more data.', hi: 'खैर, मुझे लगता है हमें और जानकारी चाहिए।' }
      ],
      mistake: { wrong: 'Using casual interjections ("Hey guys!", "Oops!") inside formal academic essays.', right: 'Use formal transitions ("However,", "Notably,") in academic writing.', reason: { en: 'Interjections suit speech and informal stories, not formal reports.', hi: 'औपचारिक निबंध या रिपोर्ट में अनौपचारिक विस्मयादिबोधक शब्दों से बचें।' } },
      diagram: 'punctuation-flow',
      sim: 'punctuation-lab',
      enVsHi: { en: 'Hindi uses अरे!, वाह!, शाबाश!; English uses Oh!, Wow!, Bravo!, Well—avoid translating Hindi interjections word-for-word into English.', hi: 'दोनों भाषाओं के भाव-शब्द संस्कृति और संदर्भ के अनुसार अलग होते हैं।' },
      quiz: [
        { id: 'q-19-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Which punctuation best follows a mild marker like "Well" at the start of a calm reply?', hi: 'शांत उत्तर में "Well" के बाद कौन-सा चिह्न उपयुक्त है?' }, options: ['Comma (,)', 'Question mark (?)', 'Semicolon (;)'], answer: 'Comma (,)', explanation: { en: 'Mild discourse markers use a comma: "Well, let us begin."', hi: 'हल्के संवाद संकेत के बाद अल्प विराम (,) लगता है।' } }
      ],
      test: [
        { id: 't-19-1', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: Interjections are grammatically independent from the rest of the sentence.', hi: 'सही या गलत: विस्मयादिबोधक शब्द व्याकरण की दृष्टि से शेष वाक्य से स्वतंत्र होते हैं।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Yes, they express emotion or discourse stance without changing subject/verb structure.', hi: 'हाँ, ये कर्ता-क्रिया संरचना से स्वतंत्र रहते हैं।' } }
      ],
      mnemonic: { cue: { en: 'Strong Shock → !   |   Calm Pause → ,', hi: 'तीव्र भाव → !   |   शांत विराम → ,' }, helpsRemember: { en: 'Punctuation after interjections.', hi: 'विस्मयादिबोधक के बाद सही विराम चिह्न।' }, example: { en: 'Wow! Look at that. vs Oh, I see.', hi: 'वाह! वह देखो बनाम ओह, मैं समझ गया।' }, limits: { en: 'Do not overuse exclamation marks in formal writing.', hi: 'औपचारिक लेखन में (!) का बहुत अधिक प्रयोग न करें।' } }
    }
  ];

  extraStage1.forEach((cfg) => {
    const slug = cfg.id.replace(/[^a-z0-9]+/g, '-');
    const cleanEx0 = (cfg.examples[0] && cfg.examples[0].en || '').replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1');
    const exHi0 = (cfg.examples[0] && cfg.examples[0].hi) || '';
    const rightSample = cfg.mistake.right.split('/')[0].trim();
    const wrongSample = cfg.mistake.wrong.split('/')[0].trim().replace(/^\*/, '');

    const extraActs = [
      {
        id: 'q-' + slug + '-tf',
        type: 'true-false',
        difficulty: 'easy',
        prompt: {
          en: 'True or False: "' + rightSample + '" follows standard English grammar.',
          hi: 'सही या गलत: "' + rightSample + '" मानक अंग्रेज़ी व्याकरण के अनुसार सही है।'
        },
        answer: 'true',
        displayAnswer: 'True',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-tf2',
        type: 'true-false',
        difficulty: 'medium',
        prompt: {
          en: 'True or False: "' + wrongSample + '" is completely correct in formal writing.',
          hi: 'सही या गलत: "' + wrongSample + '" औपचारिक लेखन में पूरी तरह शुद्ध है।'
        },
        answer: 'false',
        displayAnswer: 'False',
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-mcq-ext',
        type: 'mcq',
        difficulty: 'medium',
        prompt: {
          en: 'Choose the grammatically sound sentence:',
          hi: 'व्याकरण की दृष्टि से सही वाक्य चुनें:'
        },
        options: [rightSample, wrongSample],
        answer: rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-match',
        type: 'match',
        difficulty: 'medium',
        prompt: {
          en: 'Match each concept to its accurate note or example:',
          hi: 'प्रत्येक मुख्य बिंदु को उसके सही नियम/उदाहरण से मिलाएँ:'
        },
        pairs: [
          { left: 'Core Rule Formula', right: cfg.formula.split('|')[0].trim().slice(0, 60) },
          { left: 'Correct Form (✓)', right: rightSample.slice(0, 60) },
          { left: 'Avoid Trap (*)', right: wrongSample.slice(0, 60) },
          { left: 'Memory Cue', right: cfg.mnemonic.cue.en.slice(0, 60) }
        ],
        displayAnswer: cfg.formula.split('|')[0].trim() + ' | ' + rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-short',
        type: 'short-explanation',
        difficulty: 'medium',
        keywords: [rightSample.split(' ')[0].toLowerCase(), 'verb', 'noun', 'adjective', 'adverb', 'modal', 'pronoun', 'article', 'preposition', 'conjunction'],
        prompt: {
          en: 'Briefly state why "' + rightSample + '" is correct instead of "' + wrongSample + '".',
          hi: 'संक्षेप में बताएँ कि "' + wrongSample + '" की जगह "' + rightSample + '" क्यों सही है।'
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
          en: 'Which option avoids the common Hindi-to-English trap?',
          hi: 'इनमें से कौन-सा विकल्प सामान्य त्रुटि से बचता है?'
        },
        options: [rightSample, wrongSample],
        answer: rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 't-' + slug + '-4',
        type: 'mcq',
        difficulty: 'medium',
        prompt: {
          en: 'Which exception or limit applies to ' + cfg.topicTitle.en + '?',
          hi: cfg.topicTitle.hi + ' पर कौन-सी प्रमुख सीमा लागू होती है?'
        },
        options: [cfg.mnemonic.limits.en, 'English never has exceptions or formal/informal differences.'],
        answer: cfg.mnemonic.limits.en,
        explanation: cfg.mnemonic.limits
      }
    ];

    stage1[cfg.id] = {
      quickIntro: cfg.intro,
      prereqCheck: { en: 'Builds on earlier Stage 0–1 concepts (nouns, basic SVO sentences).', hi: 'यह अध्याय Stage 0–1 के बुनियादी पाठों पर आधारित है।' },
      topics: [{
        id: cfg.id + '-t1',
        title: cfg.topicTitle,
        subtopics: [
          {
            id: cfg.id + '-sub1',
            title: cfg.subTitle,
            coverageStatus: 'complete',
            whatItIs: cfg.what,
            whyItMatters: { en: 'Essential for accurate everyday communication and error-free sentences.', hi: 'सटीक दैनिक संवाद और त्रुटि-रहित वाक्य बनाने के लिए अत्यंत आवश्यक।' },
            howItWorks: cfg.what,
            formula: cfg.formula,
            examples: cfg.examples,
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          },
          {
            id: cfg.id + '-sub2',
            title: { en: 'Hindi-English Contrast, Traps & Real-Life Exceptions', hi: 'हिंदी–अंग्रेज़ी तुलना, सामान्य त्रुटियाँ और अपवाद' },
            coverageStatus: 'complete',
            whatItIs: {
              en: cfg.enVsHi.en + ' Important limit: ' + cfg.mnemonic.limits.en,
              hi: cfg.enVsHi.hi + ' मुख्य अपवाद: ' + cfg.mnemonic.limits.hi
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
        { kind: 'contrast', title: { en: 'Hindi–English Contrast & Exception Rule', hi: 'हिंदी–अंग्रेज़ी अंतर व अपवाद नियम' }, body: cfg.enVsHi }
      ],
      tables: [{
        title: { en: 'Key Reference Pattern', hi: 'मुख्य संदर्भ तालिका' },
        headers: ['Pattern / Rule', 'Example', { en: 'Hindi Meaning', hi: 'हिंदी अर्थ' }],
        rows: cfg.examples.map((e) => [cfg.formula.split('|')[0].trim(), e.en.replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1'), e.hi])
          .concat([['Correct Fix (✓)', rightSample, cfg.mistake.reason.hi]])
      }],
      diagrams: [{ builder: cfg.diagram, caption: cfg.topicTitle }],
      examples: cfg.examples,
      exampleAnalysis: [
        { sentence: cfg.examples[0].en, breakdown: { en: 'Notice how word order and form follow the chapter rule.', hi: 'ध्यान दें कि शब्द क्रम और रूप नियम के अनुसार हैं।' } },
        { sentence: rightSample, breakdown: cfg.mistake.reason }
      ],
      commonMistakes: [cfg.mistake],
      enVsHi: cfg.enVsHi,
      guidedPractice: [
        { problem: { en: 'Analyze: ' + cleanEx0, hi: 'इस उदाहरण का विश्लेषण करें।' }, steps: { en: 'Check the target form and compare with the formula: ' + cfg.formula, hi: 'सूत्र से तुलना करें और रूप की पुष्टि करें।' } },
        { problem: { en: 'Correct: ' + wrongSample, hi: 'इस सामान्य त्रुटि को सुधारें।' }, steps: { en: 'Fixed sentence → ' + rightSample, hi: 'सही वाक्य → ' + rightSample } }
      ],
      simulation: { type: cfg.sim, title: { en: 'Interactive Practice Lab', hi: 'इंटरैक्टिव अभ्यास प्रयोग' } },
      mindMapDiagram: { builder: cfg.diagram, caption: cfg.topicTitle },
      flashcards: [
        { id: 'fc-' + cfg.id + '-1', front: cfg.subTitle, back: cfg.what },
        { id: 'fc-' + cfg.id + '-2', front: { en: 'Common mistake to avoid?', hi: 'किस सामान्य गलती से बचें?' }, back: { en: cfg.mistake.wrong + ' → ' + cfg.mistake.right, hi: cfg.mistake.reason.hi } },
        { id: 'fc-' + cfg.id + '-3', front: { en: 'Quick memory cue?', hi: 'त्वरित स्मृति सूत्र?' }, back: cfg.mnemonic.cue },
        { id: 'fc-' + cfg.id + '-4', front: { en: 'Important exception or limit?', hi: 'प्रमुख अपवाद या सीमा?' }, back: cfg.mnemonic.limits }
      ],
      activities: (cfg.quiz || []).concat(extraActs).slice(0, 8),
      chapterTest: (cfg.test || []).concat(extraTests).slice(0, 5),
      summary: [cfg.what, cfg.enVsHi],
      memoryNotes: [cfg.mnemonic],
      examSheet: [{ en: 'Formula: ' + cfg.formula + ' | Key fix: ' + cfg.mistake.right, hi: cfg.mistake.reason.hi }],
      faqs: [
        { q: { en: 'What is the most common mistake here?', hi: 'यहाँ सबसे आम गलती क्या होती है?' }, a: cfg.mistake.reason },
        { q: { en: 'Are there key exceptions to watch for?', hi: 'यहाँ कौन-से अपवाद ध्यान में रखें?' }, a: cfg.mnemonic.limits }
      ]
    };
  });

  // Deep Multi-Subtopic Expansions for High-Impact Stage 1 Chapters: Pronouns, Articles, Prepositions
  Object.assign(stage1, {
    'ch-09-pronouns': {
      quickIntro: {
        en: 'Pronouns replace nouns so our speech and writing stay smooth without clumsy repetition. Mastering subject vs object cases, possessives, reflexives, relatives, and indefinite pronouns removes dozens of everyday mistakes.',
        hi: 'सर्वनाम (Pronouns) संज्ञा की जगह आकर वाक्य को दोहराव से बचाते हैं। कर्ता-कर्म रूप, संबंधवाचक, निजवाचक और अनिश्चयवाचक सर्वनामों पर पकड़ बनाने से रोज़मर्रा की कई गलतियाँ दूर होती हैं।'
      },
      prereqCheck: { en: 'Requires Chapter 8 (Nouns) so you know what noun phrase each pronoun replaces.', hi: 'इस अध्याय से पहले अध्याय 8 (संज्ञा) की समझ उपयोगी है।' },
      topics: [
        {
          id: 't9-personal-poss',
          title: { en: 'Personal, Subject/Object & Possessive Pronouns', hi: 'पुरुषवाचक, कर्ता/कर्म और संबंधवाचक सर्वनाम' },
          subtopics: [
            {
              id: 'sub-9-cases',
              title: { en: 'Subject vs Object Cases & Compound Pronouns', hi: 'कर्ता बनाम कर्म रूप और संयुक्त सर्वनाम' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Subject pronouns (I, we, you, he, she, it, they) act as the doer; Object pronouns (me, us, you, him, her, it, them) receive verb actions or follow prepositions (to, for, with, between).', hi: 'Subject pronouns कार्य करते हैं (I, he, she, they); Object pronouns क्रिया का प्रभाव ग्रहण करते हैं या पूर्वसर्ग (between, to, with) के बाद आते हैं (me, him, her, them)।' },
              whyItMatters: { en: 'In compound pairs like "you and me" or "Riya and I", many speakers pick the wrong case.', hi: 'संयुक्त रूपों जैसे "you and me" या "Riya and I" में सही कारक चुनना अत्यंत आवश्यक है।' },
              howItWorks: { en: 'Drop the other name mentally to test: "Between you and (I/me)" → test "between me" (✓), not *between I.', hi: 'अकेले रखकर जाँचें: "Between me" सही है (*Between I गलत), इसलिए "Between you and me" सही होगा।' },
              formula: 'Subject: I/he/she/we/they + Verb   |   Object: Verb/Preposition + me/him/her/us/them',
              examples: [
                { level: 'Easy', en: '[[subj:She]] invited [[obj:us]] to dinner.', hi: 'उसने हमें रात के खाने पर आमंत्रित किया।' },
                { level: 'Medium', en: 'Between [[obj:you]] and [[obj:me]], the test was fair.', hi: 'तुम्हारे और मेरे बीच, परीक्षा निष्पक्ष थी।' },
                { level: 'Challenging', en: '[[subj:Aarav and I]] solved the riddle together.', hi: 'आरव और मैंने मिलकर पहेली हल की।' }
              ],
              commonError: { wrong: '*Me and Aman went to market. / *Give it to Riya and I.', right: 'Aman and I went to market. / Give it to Riya and me.', reason: { en: 'Use "I" as subject (place the other person first politely: "Aman and I"), and "me" after preposition "to".', hi: 'कर्ता स्थान पर "Aman and I" और पूर्वसर्ग "to" के बाद कर्म रूप "me" लगाएँ।' } },
              quickCheck: [{ id: 'qc-09-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"The prize was shared between Kabir and ____."', hi: 'सही सर्वनाम चुनें:' }, options: ['I', 'me'], answer: 'me', explanation: { en: 'After preposition "between", use object pronoun "me".', hi: 'Preposition "between" के बाद कर्म रूप "me" आता है।' } }],
              quickRecall: { en: 'Drop the partner to test "I" vs "me"!', hi: 'दूसरे नाम को हटाकर "I" या "me" की जाँच करें!' }
            },
            {
              id: 'sub-9-poss-reflexive',
              title: { en: 'Possessive Determiners vs Possessive Pronouns & Reflexives', hi: 'संबंध विशेषक बनाम संबंध सर्वनाम और निजवाचक' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Possessive determiners sit BEFORE a noun (my book, her pen, its tail). Possessive pronouns stand ALONE without a noun (mine, hers, yours, theirs) and NEVER take an apostrophe! Reflexive pronouns (myself, himself, themselves) reflect action back onto the same subject.', hi: 'my/her/their संज्ञा से पहले आते हैं; mine/hers/theirs बिना संज्ञा के अकेले आते हैं और इनमें कभी (’) नहीं लगता। Reflexive (myself, himself) तब आता है जब कर्ता और कर्म एक ही हों।' },
              howItWorks: { en: 'Use "myself" for reflexive ("I taught myself") or emphasis ("I wrote it myself"), NEVER as a standalone subject (*Myself Aman).', hi: '"myself" का उपयोग स्वयं के अर्थ में करें, परिचय में अकेले कर्ता की तरह (*Myself Aman) नहीं।' },
              examples: [
                { level: 'Easy', en: 'This notebook is [[mark:mine]], and that pen is [[mark:hers]].', hi: 'यह कॉपी मेरी है, और वह कलम उसकी है।' },
                { level: 'Medium', en: 'The dog wagged [[mark:its]] tail. (NO apostrophe!)', hi: 'कुत्ते ने अपनी पूँछ हिलाई। ("its" स्वामित्व है; "it’s" = it is)' },
                { level: 'Medium', en: 'They repaired the bicycle [[obj:themselves]].', hi: 'उन्होंने साइकिल स्वयं ठीक की।' }
              ],
              commonError: { wrong: '*This bag is your’s. / *Myself is Kavita.', right: 'This bag is yours. / I am Kavita.', reason: { en: 'Possessive pronouns (yours, hers, ours, theirs, its) never take ’s.', hi: 'yours, hers, its में अपॉस्ट्रॉफी (’) नहीं लगता।' } },
              quickRecall: { en: 'Possessive Pronouns = Zero Apostrophes; Reflexive = Same Doer & Receiver.', hi: 'संबंध सर्वनाम में (’) नहीं; Reflexive में कर्ता=कर्म।' }
            }
          ]
        },
        {
          id: 't9-rel-indef',
          title: { en: 'Demonstrative, Interrogative, Relative & Indefinite Pronouns', hi: 'संकेतवाचक, प्रश्नवाचक, संबंधवाचक और अनिश्चयवाचक सर्वनाम' },
          subtopics: [
            {
              id: 'sub-9-indefinite',
              title: { en: 'Agreement with Indefinite Pronouns & Clear Antecedents', hi: 'अनिश्चयवाचक सर्वनाम और स्पष्ट पूर्ववर्ती संज्ञा' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Indefinite pronouns like everyone, somebody, anyone, nobody, each, and neither take SINGULAR verbs ("Everyone is ready"). A pronoun must have one clear antecedent (noun it refers to).', hi: 'everyone, somebody, nobody, each एकवचन क्रिया लेते हैं। हर सर्वनाम का संदर्भ-संज्ञा (antecedent) स्पष्ट होना चाहिए।' },
              examples: [
                { level: 'Medium', en: '[[subj:Everybody]] [[verb:knows]] the rule.', hi: 'हर कोई नियम जानता है।' },
                { level: 'Challenging', en: 'The boys helped [[obj:one another]] / [[obj:each other]]. (Reciprocal pronouns)', hi: 'लड़कों ने एक-दूसरे की मदद की।' }
              ],
              commonError: { wrong: '*Everyone have their own seat.', right: 'Everyone has their own seat.', reason: { en: '"Everyone" takes singular verb "has", while singular "their" is widely accepted for unknown gender.', hi: '"Everyone" के साथ एकवचन क्रिया "has" लगती है।' } },
              quickRecall: { en: '-body / -one / -thing = Singular Verb!', hi: '-body / -one / -thing = एकवचन क्रिया!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Pronoun Antecedent Rule', hi: 'पूर्ववर्ती संज्ञा नियम' }, body: { en: 'Every pronoun must match its antecedent in number/person and point unambiguously to one noun.', hi: 'सर्वनाम को अपनी पूर्ववर्ती संज्ञा के वचन और पुरुष के अनुरूप तथा स्पष्ट होना चाहिए।' } },
        { kind: 'rule', title: { en: 'Preposition + Object Pronoun', hi: 'पूर्वसर्ग + कर्म सर्वनाम' }, body: { en: 'After prepositions (to, for, with, between, except), always use me, him, her, us, them.', hi: 'पूर्वसर्ग के बाद हमेशा me, him, her, us, them आते हैं।' } }
      ],
      tables: [
        {
          title: { en: 'Complete Pronoun Case Table', hi: 'सर्वनाम रूप तालिका' },
          headers: ['Subject', 'Object', 'Possessive Det.', 'Possessive Pronoun', 'Reflexive'],
          rows: [
            ['I', 'me', 'my', 'mine', 'myself'],
            ['we', 'us', 'our', 'ours', 'ourselves'],
            ['you', 'you', 'your', 'yours', 'yourself / yourselves'],
            ['he / she / it', 'him / her / it', 'his / her / its', 'his / hers / —', 'himself / herself / itself'],
            ['they', 'them', 'their', 'theirs', 'themselves']
          ]
        }
      ],
      diagrams: [{ builder: 'pronoun-map', caption: { en: 'Pronoun cases: Subject, Object, Possessive, and Reflexive', hi: 'सर्वनाम के चारों रूप' } }],
      examples: [
        { level: 'Easy', en: '[[subj:He]] gave [[obj:me]] a pen.', hi: 'उसने मुझे एक कलम दी।' },
        { level: 'Medium', en: 'Between you and [[obj:me]], that plan works.', hi: 'तुम्हारे और मेरे बीच, वह योजना काम करती है।' },
        { level: 'Medium', en: 'The house lost [[mark:its]] roof in the storm.', hi: 'तूफ़ान में घर की छत उड़ गई।' },
        { level: 'Challenging', en: '[[subj:Neither]] of the answers [[verb:is]] completely wrong.', hi: 'दोनों उत्तरों में से कोई भी पूरी तरह गलत नहीं है।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Riya]] blamed [[obj:herself]], even though [[subj:everyone]] supported [[obj:her]].', breakdown: { en: 'herself = reflexive (same person Riya); everyone = singular indefinite subject; her = object pronoun.', hi: 'herself निजवाचक, everyone एकवचन कर्ता और her कर्म सर्वनाम है।' } }],
      commonMistakes: [
        { wrong: '*Myself is Rohan.', right: 'I am Rohan. / My name is Rohan.', reason: { en: 'Never use reflexive "myself" as a standalone subject.', hi: 'परिचय में *Myself न कहें; "I am..." कहें।' } },
        { wrong: '*Between you and I, this is secret.', right: 'Between you and me, this is secret.', reason: { en: 'Preposition "between" requires object case "me".', hi: '"between" के बाद कर्म रूप "me" लगता है।' } }
      ],
      enVsHi: { en: 'Hindi "अपना" changes into my, our, your, his, her, its, or their depending on the subject in English. Hindi तू/तुम/आप all map to "you".', hi: 'हिंदी का "अपना" अंग्रेज़ी में कर्ता के अनुसार my/his/her/their बदलता है। तू/तुम/आप सबके लिए "you" प्रयुक्त होता है।' },
      guidedPractice: [
        { problem: { en: 'Choose between "who" and "whom" / "he" and "him" in: "Wait for Riya and (he/him)."', hi: 'सही रूप चुनें: "Wait for Riya and (he/him)."' }, steps: { en: 'Drop "Riya and": "Wait for him" (object after "for") → "Wait for Riya and him."', hi: '"for" पूर्वसर्ग है, इसलिए कर्म रूप "him" सही है।' } },
        { problem: { en: 'Fix ambiguous pronoun: "Kabir told Aman that his bag was heavy."', hi: 'अस्पष्ट सर्वनाम सुधारें।' }, steps: { en: 'Clarify whose bag: "Kabir told Aman, \'Your bag is heavy.\'" or "Kabir said that Aman’s bag was heavy."', hi: 'यह स्पष्ट करें कि बैग किसका था।' } }
      ],
      simulation: { type: 'pronoun-explorer', title: { en: 'Pronoun Reference & Clarity Explorer', hi: 'सर्वनाम संदर्भ निरीक्षक' } },
      mindMapDiagram: { builder: 'pronoun-map', caption: { en: 'Pronoun Map', hi: 'सर्वनाम मानचित्र' } },
      flashcards: [
        { id: 'fc-09-1', front: { en: 'Difference between "its" and "it’s"?', hi: '"its" और "it’s" में क्या अंतर है?' }, back: { en: 'its = possessive (its tail); it’s = it is / it has.', hi: 'its = इसका/उसका (स्वामित्व); it’s = it is।' } },
        { id: 'fc-09-2', front: { en: 'Which pronoun follows prepositions like "between" or "to"?', hi: '"between" या "to" के बाद कौन-सा रूप आता है?' }, back: { en: 'Object pronoun (me, him, her, us, them).', hi: 'कर्म रूप (me, him, her, us, them)।' } },
        { id: 'fc-09-3', front: { en: 'Are "everyone" and "nobody" singular or plural?', hi: '"everyone" और "nobody" एकवचन हैं या बहुवचन?' }, back: { en: 'Grammatically singular: "Everyone IS ready."', hi: 'व्याकरण में एकवचन: "Everyone IS ready."' } },
        { id: 'fc-09-4', front: { en: 'What are "each other" and "one another" called?', hi: '"each other" और "one another" क्या कहलाते हैं?' }, back: { en: 'Reciprocal pronouns (showing mutual action).', hi: 'पारस्परिक सर्वनाम (Reciprocal pronouns)।' } }
      ],
      activities: [
        { id: 'q-09-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Please give the notebook to ____.', hi: 'सही सर्वनाम चुनें:' }, options: ['I', 'me', 'myself'], answer: 'me', explanation: { en: 'After preposition "to", use object pronoun "me".', hi: 'Preposition "to" के बाद "me" आता है।' } },
        { id: 'q-09-2', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Myself is Priya."', hi: 'सुधारें: "Myself is Priya."' }, answer: 'I am Priya.', acceptedVariants: ['I am Priya', 'My name is Priya.', 'My name is Priya'], explanation: { en: 'Use subject pronoun "I" with "am".', hi: 'परिचय में "I am Priya" कहें।' } },
        { id: 'q-09-3', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fill in "its" or "it’s": "The cat licked ____ paws."', hi: 'सही शब्द भरें: "The cat licked ____ paws."' }, answer: 'its', explanation: { en: 'Possessive determiner "its" takes no apostrophe.', hi: 'स्वामित्व दिखाने के लिए बिना अपॉस्ट्रॉफी वाला "its" आता है।' } },
        { id: 'q-09-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "This pen is her’s" is correct spelling.', hi: 'सही या गलत: "This pen is her’s" सही वर्तनी है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Write "hers" without an apostrophe.', hi: 'सही रूप "hers" है (बिना अपॉस्ट्रॉफी)।' } },
        { id: 'q-09-5', type: 'match', difficulty: 'medium', prompt: { en: 'Match each pronoun type to its example:', hi: 'प्रत्येक प्रकार को उसके उदाहरण से मिलाएँ:' }, pairs: [{ left: 'Subject', right: 'they' }, { left: 'Object', right: 'them' }, { left: 'Possessive Pronoun', right: 'theirs' }, { left: 'Reflexive', right: 'themselves' }], displayAnswer: 'Subject→they; Object→them; Possessive→theirs; Reflexive→themselves', explanation: { en: 'Each case serves a distinct role.', hi: 'प्रत्येक रूप की अलग भूमिका है।' } },
        { id: 'q-09-6', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to English: "यह किताब मेरी है।"', hi: 'अंग्रेज़ी में अनुवाद करें: "यह किताब मेरी है।"' }, answer: 'This book is mine.', acceptedVariants: ['This book is mine'], explanation: { en: 'Stand-alone possessive pronoun at the end is "mine".', hi: 'बिना संज्ञा के अंत में आने पर "mine" लगता है।' } }
      ],
      chapterTest: [
        { id: 't-09-1', type: 'mcq', difficulty: 'medium', prompt: { en: '1. Which possessive form has NO apostrophe?', hi: '1. किस रूप में अपॉस्ट्रॉफी नहीं लगती?' }, options: ["it's", 'its', "who's"], answer: 'its', explanation: { en: '"its" = possessive; "it’s" = it is.', hi: '"its" स्वामित्व दिखाता है।' } },
        { id: 't-09-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. Choose correctly: "Everybody ____ invited to the event."', hi: '2. सही क्रिया चुनें:' }, options: ['is', 'are', 'were'], answer: 'is', explanation: { en: '"Everybody" takes a singular verb.', hi: '"Everybody" एकवचन क्रिया लेता है।' } },
        { id: 't-09-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. Choose correctly: "My sister and ____ study together."', hi: '3. सही सर्वनाम चुनें:' }, options: ['I', 'me', 'myself'], answer: 'I', explanation: { en: 'Subject position takes "I".', hi: 'कर्ता स्थान पर "I" आता है।' } },
        { id: 't-09-4', type: 'error-correction', difficulty: 'medium', prompt: { en: '4. Fix: "She blamed himself for the delay."', hi: '4. सुधारें: "She blamed himself for the delay."' }, answer: 'She blamed herself for the delay.', acceptedVariants: ['She blamed herself for the delay'], explanation: { en: 'Match reflexive pronoun to female subject "She" → "herself".', hi: '"She" के अनुरूप निजवाचक सर्वनाम "herself" होगा।' } }
      ],
      summary: [
        { en: 'Match pronouns to grammatical role: Subject (I/he/they), Object (me/him/them), Possessive (mine/hers/theirs), Reflexive (myself/themselves).', hi: 'भूमिका के अनुसार सर्वनाम चुनें: कर्ता, कर्म, संबंध और निजवाचक।' },
        { en: 'Never put apostrophes on mine, yours, hers, ours, theirs, or its.', hi: 'संबंधवाचक सर्वनामों में कभी अपॉस्ट्रॉफी न लगाएँ।' }
      ],
      memoryNotes: [
        { cue: { en: 'No Apostrophe in Possessive Pronouns: ours, yours, hers, its, theirs.', hi: 'संबंधवाचक सर्वनाम (ours, yours, hers, its, theirs) में कभी (’) नहीं लगता।' }, helpsRemember: { en: 'Avoids *her’s or *it’s for ownership.', hi: 'वर्तनी त्रुटि से बचाव।' }, example: { en: 'The bag is hers; the dog wagged its tail.', hi: 'बैग उसका है; कुत्ते ने अपनी पूँछ हिलाई।' }, limits: { en: 'Indefinite pronouns like "one’s" or "someone’s" DO take ’s.', hi: '"one’s" और "someone’s" में ’s लगता है।' } },
        { cue: { en: 'Drop the Other Name Test: "Between (Riya and) me" → "Between me ✓".', hi: 'अकेले रखकर जाँचें: "Between me" सही है, इसलिए "Between Riya and me" सही!' }, helpsRemember: { en: 'Compound subject vs object pronouns.', hi: 'संयुक्त सर्वनामों में सही कारक।' }, example: { en: 'Aman and I (went); gave it to Aman and me.', hi: 'कर्ता स्थान पर I, कर्म स्थान पर me।' }, limits: { en: 'Politeness puts the other person before "I" ("Aman and I").', hi: 'विनम्रता से अपना नाम बाद में रखते हैं।' } }
      ],
      examSheet: [
        { en: 'After "let", "between", "except", and "than" (informal), check object case: "Let you and me try."', hi: '"let" और "between" के बाद हमेशा कर्म सर्वनाम (me, him, them) लगाएँ।' },
        { en: 'Distinguish "who’s" (who is/has) from "whose" (possession).', hi: '"who’s" (who is) और "whose" (किसका) का अंतर याद रखें।' }
      ],
      faqs: [
        { q: { en: 'Is singular "they" acceptable for an unknown person?', hi: 'क्या अज्ञात व्यक्ति के लिए एकवचन "they" मान्य है?' }, a: { en: 'Yes! "Someone forgot their umbrella" is standard in modern British, American, and international English.', hi: 'हाँ! आधुनिक मानक अंग्रेज़ी में लिंग अज्ञात होने पर "they/their" व्यापक रूप से मान्य है।' } }
      ]
    },

    'ch-10-articles': {
      quickIntro: {
        en: 'Articles (a, an, the) and the zero article show whether a noun is general/first-mentioned or specific/known. Because Hindi has no exact one-to-one words for a/an/the, mastering sound-based a/an and specific "the" transforms your accuracy.',
        hi: 'आर्टिकल (a, an, the) बताते हैं कि संज्ञा सामान्य/नई है या निश्चित/ज्ञात। हिंदी में इनके सीधे शब्द न होने के कारण ध्वनि-आधारित a/an और निश्चित "the" सीखना अत्यंत आवश्यक है।'
      },
      prereqCheck: { en: 'Requires Chapter 3 (Vowel vs Consonant Sounds) and Chapter 8 (Countable vs Uncountable Nouns).', hi: 'अध्याय 3 (स्वर-व्यंजन ध्वनियाँ) और अध्याय 8 (गणनीय/अगणनीय संज्ञा) इस पाठ की नींव हैं।' },
      topics: [
        {
          id: 't10-a-an',
          title: { en: 'Indefinite Articles (a / an) by Sound & Countability', hi: 'अनिश्चित आर्टिकल (a / an): ध्वनि और गणनीयता नियम' },
          subtopics: [
            {
              id: 'sub-10-sound',
              title: { en: 'Sound-Based Choice: a vs an', hi: 'उच्चारण ध्वनि के आधार पर a बनाम an' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Use "a" or "an" ONLY before singular countable nouns when introducing one non-specific member of a class. Choose "a" before a consonant SOUND and "an" before a vowel SOUND.', hi: '"a" या "an" केवल एकवचन गणनीय संज्ञा से पहले लगते हैं। पहली ध्वनि व्यंजन हो तो "a", स्वर हो तो "an" लगाएँ।' },
              howItWorks: { en: 'Listen to the first spoken sound of the very next word: "a useful book" (/j/), "an honest boy" (/ɒ/), "an M.P." (/e/), "a one-rupee coin" (/w/).', hi: 'ठीक अगले शब्द की पहली ध्वनि सुनें: "a useful book" ("य"), "an honest boy" ("ऑ"), "a one-rupee coin" ("व")।' },
              examples: [
                { level: 'Easy', en: 'She ate [[mark:an]] apple and [[mark:a]] banana.', hi: 'उसने एक सेब और एक केला खाया।' },
                { level: 'Medium', en: 'He waited for [[mark:an]] hour at [[mark:a]] university gate.', hi: 'उसने एक विश्वविद्यालय के गेट पर एक घंटे इंतज़ार किया।' },
                { level: 'Challenging', en: 'She holds [[mark:an]] M.Sc. degree and [[mark:a]] B.Ed. certificate.', hi: 'उनके पास एम.एससी. की डिग्री और बी.एड. प्रमाणपत्र है।' }
              ],
              commonError: { wrong: '*She is doctor. / *He gave me an useful advice.', right: 'She is a doctor. / He gave me useful advice.', reason: { en: 'Singular countable professions require "a/an" ("a doctor"). Uncountable "advice" NEVER takes "a/an"!', hi: 'एकवचन पेशे से पहले "a/an" अनिवार्य है; अगणनीय "advice" में कभी a/an नहीं लगता।' } },
              quickRecall: { en: 'Singular Countable + Consonant Sound = a; Vowel Sound = an!', hi: 'एकवचन गणनीय + व्यंजन ध्वनि = a; स्वर ध्वनि = an!' }
            }
          ]
        },
        {
          id: 't10-the-zero',
          title: { en: 'Definite Article ("the") vs Zero Article (Ø)', hi: 'निश्चित आर्टिकल ("the") बनाम शून्य आर्टिकल (Ø)' },
          subtopics: [
            {
              id: 'sub-10-the',
              title: { en: 'When to Use "the" and When to Omit All Articles', hi: 'कब "the" लगाएँ और कब कोई आर्टिकल न लगाएँ' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Use "the" for second mention ("I saw a cat. The cat slept"), unique items (the sun, the earth), superlatives (the tallest), rivers/oceans/mountain ranges (the Ganga, the Himalayas), and specific nouns defined by context. Use ZERO article (Ø) for general plurals ("Dogs are loyal"), general uncountables ("Water is vital"), proper person names, cities, most countries, and meals/languages.', hi: 'दूसरे उल्लेख, अद्वितीय वस्तुओं (the sun), superlatives, नदियों-पर्वत श्रृंखलाओं और निश्चित संदर्भ में "the" लगाएँ। सामान्य बहुवचन, सामान्य अगणनीय, व्यक्ति/शहर के नाम, भाषाओं और भोजन के नामों से पहले शून्य आर्टिकल रखें।' },
              contrast: { en: 'Most countries take zero article (India, Japan), EXCEPT plural or republic/kingdom names (the USA, the UK, the Netherlands, the Philippines).', hi: 'अधिकांश देशों में "the" नहीं लगता (India), पर बहुवचन या गणराज्य/यूनाइटेड नामों (the USA, the UK) में "the" आता है।' },
              examples: [
                { level: 'Easy', en: '[[mark:Ø]] Honesty is valuable. (General abstract concept)', hi: 'ईमानदारी मूल्यवान है।' },
                { level: 'Medium', en: '[[mark:The]] honesty of that child amazed everyone. (Specific honesty → "the")', hi: 'उस बच्चे की ईमानदारी ने सबको चकित कर दिया।' },
                { level: 'Challenging', en: 'He goes to [[mark:Ø]] school to study (primary purpose) vs His father went to [[mark:the]] school for a meeting (building visit).', hi: 'वह पढ़ने स्कूल जाता है (मूल उद्देश्य → कोई आर्टिकल नहीं) बनाम पिताजी मीटिंग के लिए स्कूल भवन गए (the school)।' }
              ],
              commonError: { wrong: '*The gold is costly. / *She speaks the Hindi fluently.', right: 'Gold is costly. / She speaks Hindi fluently.', reason: { en: 'General materials and language names take zero article.', hi: 'सामान्य पदार्थ और भाषा के नाम से पहले "the" नहीं लगाते।' } },
              quickRecall: { en: 'General Plurals/Abstracts/Languages = Ø; Specific/Unique/Superlative = the.', hi: 'सामान्य वर्ग/भाषा = शून्य; विशेष/अद्वितीय = the।' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Golden Sound Rule for a/an', hi: 'a/an का स्वर्णिम ध्वनि नियम' }, body: { en: 'Check the first SOUND, not the first written letter: an hour, an M.A., a uniform, a one-eyed giant.', hi: 'पहला अक्षर नहीं, पहली उच्चारण ध्वनि देखें।' } },
        { kind: 'rule', title: { en: 'Zero Article for General Plural & Mass Nouns', hi: 'सामान्य बहुवचन और अगणनीय संज्ञाओं में शून्य आर्टिकल' }, body: { en: 'Do not write "the" when talking about things in general ("Books expand the mind", "Milk is nutritious").', hi: 'जब सामान्य रूप से बात करें, तो "the" न लगाएँ।' } }
      ],
      tables: [
        {
          title: { en: 'Article Decision Matrix', hi: 'आर्टिकल चयन तालिका' },
          headers: ['Situation', 'Article', 'Example', { en: 'Hindi Note', hi: 'हिंदी टिप्पणी' }],
          rows: [
            ['First mention / General singular', 'a / an', 'a pen, an orange', 'एकवचन गणनीय अनिवार्य'],
            ['Second mention / Specific', 'the', 'the pen you lent me', 'पहले से ज्ञात वस्तु'],
            ['General plural / uncountable', 'Ø (none)', 'Apples are healthy; Sugar is sweet', 'सामान्य वर्ग में आर्टिकल नहीं'],
            ['Rivers, seas, ranges, superlatives', 'the', 'the Yamuna, the Alps, the best', 'नदी, पर्वत श्रृंखला, उत्तम अवस्था']
          ]
        }
      ],
      diagrams: [{ builder: 'article-tree', caption: { en: 'Step-by-step Article Decision Tree (a, an, the, Ø)', hi: 'आर्टिकल निर्णय वृक्ष' } }],
      examples: [
        { level: 'Easy', en: 'I bought [[mark:a]] notebook. [[mark:The]] notebook has 200 pages.', hi: 'मैंने एक कॉपी खरीदी। उस कॉपी में 200 पन्ने हैं।' },
        { level: 'Medium', en: 'She is [[mark:an]] honest leader and [[mark:a]] university professor.', hi: 'वह एक ईमानदार नेता और एक विश्वविद्यालय की प्रोफेसर हैं।' },
        { level: 'Medium', en: '[[mark:The]] Pacific Ocean is the deepest ocean on Earth.', hi: 'प्रशांत महासागर पृथ्वी का सबसे गहरा महासागर है।' },
        { level: 'Challenging', en: 'We had [[mark:Ø]] breakfast at 8, and [[mark:the]] breakfast was delicious.', hi: 'हमने 8 बजे नाश्ता किया (सामान्य), और वह नाश्ता बहुत स्वादिष्ट था (निश्चित)।' }
      ],
      exampleAnalysis: [{ sentence: '[[mark:A]] boy found [[mark:an]] old key; [[mark:the]] key opened [[mark:the]] wooden box.', breakdown: { en: 'First mention: "a boy", "an old key". Second mention / known: "the key", "the wooden box".', hi: 'पहली बार a/an और दूसरी बार निश्चित होने पर "the" प्रयुक्त हुआ।' } }],
      commonMistakes: [
        { wrong: '*He is a best singer in our town.', right: 'He is the best singer in our town.', reason: { en: 'Superlative adjectives take "the".', hi: 'Superlative विशेषण ("best") से पहले "the" लगता है।' } },
        { wrong: '*She is teacher. / *What nice weather it is! (weather is uncountable ✓)', right: 'She is a teacher. / What nice weather it is!', reason: { en: 'Singular countable nouns ("teacher") need "a", while uncountable "weather" takes no "a".', hi: 'एकवचन "teacher" में "a" ज़रूरी है, पर अगणनीय "weather" में "a" नहीं लगता।' } }
      ],
      enVsHi: { en: 'In Hindi "वह शिक्षक है", no word for "a" appears; in English "He is a teacher", "a" is mandatory before singular countable nouns.', hi: 'हिंदी में "वह शिक्षक है" में "एक" नहीं बोलते, पर अंग्रेज़ी में "He is a teacher" में "a" लगाना अनिवार्य है।' },
      guidedPractice: [
        { problem: { en: 'Fill a, an, the, or Ø: "____ Ganga flows into ____ Bay of Bengal."', hi: 'सही आर्टिकल भरें।' }, steps: { en: 'Rivers take "the" → "The Ganga"; gulfs/bays take "the" → "the Bay of Bengal".', hi: 'नदी और खाड़ी के नाम से पहले "the" लगता है।' } },
        { problem: { en: 'Fill a, an, the, or Ø: "____ Copper is ____ useful metal."', hi: 'सही आर्टिकल भरें।' }, steps: { en: 'General material "Copper" → Ø. "useful metal" starts with /j/ consonant sound → "a useful metal".', hi: 'धातु सामान्य होने से Ø; "useful" की ध्वनि "य" होने से "a"।'} }
      ],
      simulation: { type: 'article-tool', title: { en: 'Interactive Article Decision Tool', hi: 'आर्टिकल निर्णय उपकरण' } },
      mindMapDiagram: { builder: 'article-tree', caption: { en: 'Article Flowchart', hi: 'आर्टिकल फ़्लोचार्ट' } },
      flashcards: [
        { id: 'fc-10-1', front: { en: 'Why "a university" but "an umbrella"?', hi: '"a university" और "an umbrella" क्यों कहते हैं?' }, back: { en: '"university" starts with consonant sound /j/; "umbrella" starts with vowel sound /ʌ/.', hi: '"university" की शुरुआत व्यंजन ध्वनि "य" से और "umbrella" की स्वर ध्वनि "अ" से होती है।' } },
        { id: 'fc-10-2', front: { en: 'Do general plural nouns take "the"?', hi: 'क्या सामान्य बहुवचन संज्ञाओं से पहले "the" लगता है?' }, back: { en: 'No! Use zero article: "Children love stories."', hi: 'नहीं! सामान्य अर्थ में कोई आर्टिकल नहीं लगता।' } },
        { id: 'fc-10-3', front: { en: 'Which countries take "the"?', hi: 'किन देशों के नाम से पहले "the" आता है?' }, back: { en: 'Plural names or titles with Republic/Kingdom/States (the USA, the UK, the Netherlands).', hi: 'बहुवचन या संयुक्त/गणराज्य नाम वाले देश (the USA, the UK)।' } },
        { id: 'fc-10-4', front: { en: 'Does "hospital/school/prison" take "the" when used for primary purpose?', hi: 'मूल उद्देश्य के लिए जाने पर क्या school/hospital में "the" लगता है?' }, back: { en: 'No: "She is at school" (studying) vs "I visited the school" (building).', hi: 'नहीं: मूल उद्देश्य के लिए बिना "the", इमारत की तरह जाने पर "the"।'} }
      ],
      activities: [
        { id: 'q-10-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'She bought ____ umbrella.', hi: 'सही आर्टिकल चुनें:' }, options: ['a', 'an', 'the'], answer: 'an', explanation: { en: '"umbrella" starts with vowel sound /ʌ/.', hi: '"umbrella" स्वर ध्वनि से शुरू होता है।' } },
        { id: 'q-10-2', type: 'mcq', difficulty: 'medium', prompt: { en: '____ Mount Everest is the highest peak.', hi: 'सही विकल्प चुनें:' }, options: ['The', 'A', 'No article (Ø)'], answer: 'No article (Ø)', explanation: { en: 'Single peaks take zero article; ranges (the Himalayas) take "the".', hi: 'एकल चोटी के पहले आर्टिकल नहीं लगता।' } },
        { id: 'q-10-3', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Type a, an, or the: "He waited for ____ hour."', hi: 'सही आर्टिकल भरें:' }, answer: 'an', explanation: { en: 'Silent "h" gives an initial vowel sound.', hi: 'मूक "h" के कारण स्वर ध्वनि पहले आती है।' } },
        { id: 'q-10-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "She speaks the English very well" is standard.', hi: 'सही या गलत: "She speaks the English very well" मानक है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Language names take zero article: "She speaks English very well."', hi: 'भाषा के नाम के साथ "the" नहीं लगता।' } },
        { id: 'q-10-5', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "My uncle is engineer."', hi: 'सुधारें: "My uncle is engineer."' }, answer: 'My uncle is an engineer.', acceptedVariants: ['My uncle is an engineer'], explanation: { en: 'Singular countable profession starting with vowel sound needs "an".', hi: '"engineer" स्वर ध्वनि वाला एकवचन पद है, इसलिए "an" ज़रूरी है।' } },
        { id: 'q-10-6', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to English: "गंगा एक पवित्र नदी है।"', hi: 'अंग्रेज़ी में अनुवाद करें: "गंगा एक पवित्र नदी है।"' }, answer: 'The Ganga is a sacred river.', acceptedVariants: ['The Ganga is a holy river.', 'The Ganga is a sacred river', 'The Ganga is a holy river'], explanation: { en: 'River takes "The" ("The Ganga"); singular noun takes "a" ("a sacred/holy river").', hi: 'नदी के पहले "The" और एकवचन "river" के पहले "a" आता है।' } }
      ],
      chapterTest: [
        { id: 't-10-1', type: 'fill-blank', difficulty: 'medium', prompt: { en: '1. "He is ____ European tourist."', hi: '1. खाली स्थान भरें:' }, answer: 'a', explanation: { en: '"European" begins with /j/ consonant sound.', hi: '"European" की पहली ध्वनि व्यंजन "य" है।' } },
        { id: 't-10-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "____ water in this bottle is cold."', hi: '2. सही विकल्प चुनें:' }, options: ['A', 'The', 'No article (Ø)'], answer: 'The', explanation: { en: 'Specific water ("in this bottle") takes "The".', hi: 'निश्चित बोतल के पानी की बात हो रही है, इसलिए "The" आएगा।' } },
        { id: 't-10-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. "What ____ useful suggestion!"', hi: '3. सही आर्टिकल चुनें:' }, options: ['a', 'an', 'the'], answer: 'a', explanation: { en: '"suggestion" is singular countable and "useful" starts with /j/ consonant sound.', hi: '"useful" की शुरुआत व्यंजन ध्वनि "य" से होती है।' } },
        { id: 't-10-4', type: 'error-correction', difficulty: 'medium', prompt: { en: '4. Fix: "The honesty is the best policy."', hi: '4. सुधारें: "The honesty is the best policy."' }, answer: 'Honesty is the best policy.', acceptedVariants: ['Honesty is the best policy'], explanation: { en: 'General abstract noun "Honesty" takes zero article.', hi: 'सामान्य भाववाचक संज्ञा "Honesty" से पहले "The" हटाएँ।' } }
      ],
      summary: [
        { en: 'Choose a/an strictly by first SOUND (not spelling), only for singular countable nouns.', hi: 'a/an का चुनाव पहली ध्वनि से करें और केवल एकवचन गणनीय संज्ञा के साथ।' },
        { en: 'Use "the" for specific/unique nouns; use zero article (Ø) for general plurals, uncountables, and languages.', hi: 'निश्चित संज्ञा में "the", और सामान्य बहुवचन/अगणनीय/भाषाओं में शून्य आर्टिकल रखें।' }
      ],
      memoryNotes: [
        { cue: { en: 'Sound First: An Honest MBA vs A Useful University.', hi: 'ध्वनि पहले: An Honest MBA बनाम A Useful University।' }, helpsRemember: { en: 'Avoids spelling-based a/an mistakes.', hi: 'अक्षर देखकर होने वाली गलती से बचाता है।' }, example: { en: 'an hour, a one-day match.', hi: 'an hour, a one-day match।' }, limits: { en: 'Never use a/an with plural or uncountable nouns.', hi: 'बहुवचन या अगणनीय में a/an नहीं लगता।' } },
        { cue: { en: 'THE = Both Speaker & Listener Know WHICH One!', hi: 'THE = जब वक्ता और श्रोता दोनों को पता हो कि किस खास की बात हो रही है!' }, helpsRemember: { en: 'Core rule of definiteness.', hi: 'निश्चितता का मुख्य नियम।' }, example: { en: 'Open the door (the door of this room).', hi: 'दरवाज़ा खोलो (इस कमरे का निश्चित दरवाज़ा)।' }, limits: { en: 'Idiomatic phrases like "at night", "by bus" drop "the".', hi: '"by bus", "at home" जैसे वाक्यांशों में "the" नहीं आता।' } }
      ],
      examSheet: [
        { en: 'Pairs to watch: "few/a few", "little/a little", "go to school (study) vs go to the school (visit)".', hi: 'स्कूल/अस्पताल में मूल उद्देश्य बनाम सामान्य भवन भ्रमण का अंतर याद रखें।' }
      ],
      faqs: [{ q: { en: 'Do I say "play the guitar" or "play cricket"?', hi: 'वाद्ययंत्र और खेल के साथ क्या अंतर है?' }, a: { en: 'Musical instruments commonly take "the" ("play the guitar/tabla"), while sports take zero article ("play cricket/chess").', hi: 'संगीत वाद्ययंत्रों के साथ "the" (play the guitar) और खेलों के साथ शून्य आर्टिकल (play cricket) आता है।' } }]
    },

    'ch-17-prepositions': {
      quickIntro: {
        en: 'Prepositions connect nouns or -ing forms to show time, place, direction, means, and fixed verb/adjective relationships. Because prepositions rarely translate word-for-word from Hindi postpositions, learning them by spatial logic and collocations is key.',
        hi: 'पूर्वसर्ग (Prepositions) संज्ञा या V-ing का समय, स्थान, दिशा, साधन और संबंध बताते हैं। हिंदी के "में, पर, से" का हमेशा एक जैसा अंग्रेज़ी अनुवाद नहीं होता, इसलिए इन्हें तर्क और शब्द-जोड़े से सीखना ज़रूरी है।'
      },
      prereqCheck: { en: 'Requires Chapter 8 (Nouns) and Chapter 9 (Object Pronouns after prepositions).', hi: 'अध्याय 8 और अध्याय 9 (पूर्वसर्ग के बाद कर्म सर्वनाम) की जानकारी उपयोगी है।' },
      topics: [
        {
          id: 't17-space-time',
          title: { en: 'Prepositions of Time, Place & Movement', hi: 'समय, स्थान और गति के पूर्वसर्ग' },
          subtopics: [
            {
              id: 'sub-17-at-on-in',
              title: { en: 'at / on / in, since / for & between / among', hi: 'at / on / in, since / for और between / among' },
              coverageStatus: 'complete',
              whatItIs: { en: 'at = exact point (at 7 a.m., at the gate); on = surface/day/date (on the desk, on Tuesday, on 5 June); in = enclosed space/city/month/year (in the box, in Jaipur, in May, in 2026). Use "between" for distinct individual entities (two or more clearly separate items) and "among" inside a collective group.', hi: 'at = सटीक बिंदु; on = सतह/दिन/तारीख़; in = बंद स्थान/शहर/महीना/साल। distinct अलग-अलग इकाइयों के लिए "between" और पूरे समूह के बीच होने पर "among"।' },
              howItWorks: { en: 'Movement uses into (entering), onto (moving onto surface), across (to other side), through (inside a tunnel/forest). Use "by" for agent or deadline (by Friday) and "with" for an instrument ("cut with a knife").', hi: 'गति के लिए into, onto, across, through; समय-सीमा के लिए by; और औज़ार/साधन के लिए "with" ("with a knife") प्रयुक्त होता है।' },
              examples: [
                { level: 'Easy', en: 'The train arrives [[mark:at]] 6 p.m. [[mark:on]] Monday [[mark:in]] July.', hi: 'ट्रेन जुलाई में सोमवार को शाम 6 बजे आती है।' },
                { level: 'Medium', en: 'She cut the mango [[mark:with]] a knife.', hi: 'उसने चाकू से आम काटा। (औज़ार → with)' },
                { level: 'Challenging', en: 'The agreement was signed [[mark:between]] India, Nepal, and Bhutan. (3 distinct nations → between ✓)', hi: 'भारत, नेपाल और भूटान के बीच समझौता हुआ।' }
              ],
              commonError: { wrong: '*He cut the apple by a knife. / *I live at Mumbai.', right: 'He cut the apple with a knife. / I live in Mumbai.', reason: { en: 'Physical tools take "with"; large cities take "in" (use "at" for exact addresses/small stops).', hi: 'औज़ार के लिए "with" और बड़े शहर के लिए "in" लगता है।' } },
              quickRecall: { en: 'AT = Point; ON = Day/Surface; IN = Inside/Month/Year; WITH = Tool; BY = Doer/Deadline.', hi: 'AT=बिंदु, ON=दिन/सतह, IN=महीना/अंदर, WITH=औज़ार, BY=कर्ता/समय-सीमा।' }
            }
          ]
        },
        {
          id: 't17-dependent',
          title: { en: 'Dependent Prepositions & Verbs That Take NO Preposition', hi: 'निश्चित पूर्वसर्ग और वे क्रियाएँ जिनमें पूर्वसर्ग नहीं लगता' },
          subtopics: [
            {
              id: 'sub-17-colloc',
              title: { en: 'Fixed Pairings & No-Preposition Traps', hi: 'निश्चित जोड़े और अनावश्यक पूर्वसर्ग से बचाव' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Certain adjectives/verbs pair with fixed prepositions: good at, afraid of, interested in, depend on, listen to, wait for. Meanwhile, transitive verbs like discuss, enter (a room), order (food), marry, and reach take NO preposition directly after them!', hi: 'कुछ निश्चित जोड़े हैं: good at, afraid of, interested in, depend on, listen to। दूसरी ओर discuss, enter (कमरे में), order, reach के बाद सीधे कर्म आता है—कोई preposition नहीं!' },
              examples: [
                { level: 'Medium', en: 'She is [[mark:interested in]] learning coding. (Prep + V-ing!)', hi: 'वह कोडिंग सीखने में रुचि रखती है।' },
                { level: 'Medium', en: 'We [[verb:reached]] the station early. (NOT *reached at/to the station)', hi: 'हम स्टेशन जल्दी पहुँच गए।' }
              ],
              commonError: { wrong: '*Let us discuss about this issue. / *She married with a doctor.', right: 'Let us discuss this issue. / She married a doctor.', reason: { en: '"discuss" and active "marry" take direct objects with no preposition.', hi: '"discuss" और सक्रिय "marry" के साथ about या with नहीं लगाते।' } },
              quickRecall: { en: 'Discuss, Enter, Order, Reach = Direct Object (No Prep!); Prep + V-ing ALWAYS!', hi: 'Discuss, Enter, Order, Reach में कोई पूर्वसर्ग नहीं; और पूर्वसर्ग के बाद हमेशा V-ing!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'rule', title: { en: 'Preposition + V-ing Rule', hi: 'पूर्वसर्ग के बाद V-ing नियम' }, body: { en: 'Whenever a verb follows a preposition (in, on, at, for, before, after, without), use the -ing gerund form, NOT "to + V1".', hi: 'किसी भी पूर्वसर्ग के बाद क्रिया आए, तो V-ing (Gerund) रूप लगाएँ।' } },
        { kind: 'warning', title: { en: 'No "at/in/on" Before "yesterday, today, tomorrow, last/next"', hi: 'yesterday/today/next से पहले in/on/at न लगाएँ' }, body: { en: 'Say "See you next Monday" and "I met him yesterday", NOT *on next Monday or *at yesterday.', hi: 'next/last/this/yesterday/tomorrow के साथ on/at/in नहीं लगता।' } }
      ],
      tables: [
        {
          title: { en: 'High-Frequency Preposition Reference', hi: 'प्रमुख पूर्वसर्ग तालिका' },
          headers: ['Preposition', 'Core Use', 'Example', { en: 'Hindi Meaning', hi: 'हिंदी अर्थ' }],
          rows: [
            ['at / on / in', 'Point / Day-Surface / Enclosed-Month', 'at 9, on Sunday, in May', 'बजे / दिन को / महीने में'],
            ['since / for', 'Start point / Duration', 'since 2022 / for 4 years', '2022 से / 4 साल से'],
            ['with / by', 'Instrument / Agent or Deadline', 'write with a pen / by 5 p.m.', 'पेन से / 5 बजे तक'],
            ['good at / afraid of', 'Fixed adjective collocations', 'good at maths, afraid of heights', 'गणित में अच्छा / ऊँचाई से डर']
          ]
        }
      ],
      diagrams: [{ builder: 'preposition-space', caption: { en: 'AT / ON / IN Spatial and Time Pyramid', hi: 'AT / ON / IN स्थान और समय पिरामिड' } }],
      examples: [
        { level: 'Easy', en: 'The keys are [[mark:on]] the table [[mark:in]] the hall.', hi: 'चाबियाँ हॉल में मेज़ के ऊपर हैं।' },
        { level: 'Medium', en: 'Please listen [[mark:to]] the instructions carefully.', hi: 'कृपया निर्देशों को ध्यान से सुनें।' },
        { level: 'Medium', en: 'She left [[mark:without]] saying goodbye. (Prep + V-ing)', hi: 'वह अलविदा कहे बिना चली गई।' },
        { level: 'Challenging', en: 'We will meet [[mark:Ø]] next Friday [[mark:at]] 4 p.m.', hi: 'हम अगले शुक्रवार को शाम 4 बजे मिलेंगे।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:Rohan]] reached [[obj:college]] [[mod:on time]] [[mod:by bus]].', breakdown: { en: '"reached" needs no preposition; "on time" = punctual; "by bus" = mode of transport (no "the" after "by").', hi: 'reached के बाद कोई पूर्वसर्ग नहीं; on time समय पर; by bus में "the" नहीं लगता।' } }],
      commonMistakes: [
        { wrong: '*We discussed about the project on yesterday.', right: 'We discussed the project yesterday.', reason: { en: 'Drop "about" after "discuss", and drop "on" before "yesterday".', hi: 'discuss के बाद about और yesterday से पहले on नहीं आता।' } },
        { wrong: '*She is good in English.', right: 'She is good at English.', reason: { en: 'Use "good at" for skills and school subjects.', hi: 'विषय या कौशल में निपुणता के लिए "good at" आता है।' } }
      ],
      enVsHi: { en: 'Hindi postpositions follow the noun (मेज़ पर); English prepositions precede the noun (on the table). Also Hindi से maps to "from" (source), "with" (tool), "by" (transport), or "since/for" (time) depending on context!', hi: 'हिंदी का एक "से" प्रसंग के अनुसार from, with, by, या since/for में बदलता है—एक ही अनुवाद हर जगह न लगाएँ!' },
      guidedPractice: [
        { problem: { en: 'Translate: "वह कलम से लिखती है और बस से जाती है।"', hi: 'अंग्रेज़ी में बदलें।' }, steps: { en: 'Tool "कलम से" → with a pen. Transport "बस से" → by bus. → "She writes with a pen and goes by bus."', hi: 'औज़ार के लिए with a pen और यातायात के लिए by bus।' } },
        { problem: { en: 'Fix: "He is interested to learn music."', hi: 'सुधारें।' }, steps: { en: '"interested" pairs with preposition "in" → followed by V-ing → "He is interested in learning music."', hi: 'interested in + V-ing → learning।' } }
      ],
      simulation: { type: 'pos-highlighter', title: { en: 'Word & Preposition Inspector', hi: 'शब्द और पूर्वसर्ग निरीक्षक' } },
      mindMapDiagram: { builder: 'preposition-space', caption: { en: 'AT / ON / IN Pyramid', hi: 'AT / ON / IN मानचित्र' } },
      flashcards: [
        { id: 'fc-17-1', front: { en: 'Which preposition follows "good" for skills/subjects?', hi: 'किसी विषय में निपुणता के लिए "good" के साथ क्या लगता है?' }, back: { en: 'good at ("good at maths").', hi: 'good at ("good at maths")।' } },
        { id: 'fc-17-2', front: { en: 'Why is "*discuss about" incorrect?', hi: '*discuss about गलत क्यों है?' }, back: { en: '"discuss" already means "talk about" and takes a direct object.', hi: '"discuss" अपने आप में "के बारे में बात करना" है।' } },
        { id: 'fc-17-3', front: { en: 'Which verb form follows any preposition?', hi: 'पूर्वसर्ग के बाद क्रिया का कौन-सा रूप आता है?' }, back: { en: 'V-ing (Gerund), e.g., "before leaving", "interested in reading".', hi: 'V-ing (Gerund) रूप।' } },
        { id: 'fc-17-4', front: { en: 'Instrument vs Transport: "____ a knife" vs "____ train"?', hi: 'औज़ार बनाम यातायात में कौन-से पूर्वसर्ग लगते हैं?' }, back: { en: '"with a knife" (instrument) vs "by train" (transport).', hi: '"with a knife" और "by train"।' } }
      ],
      activities: [
        { id: 'q-17-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Her birthday is ____ 14 August.', hi: 'सही पूर्वसर्ग चुनें:' }, options: ['at', 'on', 'in'], answer: 'on', explanation: { en: 'Specific dates take "on".', hi: 'निश्चित तारीख़ के साथ "on" आता है।' } },
        { id: 'q-17-2', type: 'mcq', difficulty: 'medium', prompt: { en: 'She is good ____ mathematics.', hi: 'सही पूर्वसर्ग चुनें:' }, options: ['in', 'at', 'on'], answer: 'at', explanation: { en: 'Collocation is "good at".', hi: 'सही जोड़ा "good at" है।' } },
        { id: 'q-17-3', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fill with/by: "He sliced the bread ____ a sharp knife."', hi: 'with या by भरें:' }, answer: 'with', explanation: { en: 'Physical instrument takes "with".', hi: 'औज़ार के लिए "with" आता है।' } },
        { id: 'q-17-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "I will call you on tomorrow" is correct.', hi: 'सही या गलत: "I will call you on tomorrow" सही है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Do not put "on" before "tomorrow": "I will call you tomorrow."', hi: '"tomorrow" से पहले "on" नहीं लगाते।' } },
        { id: 'q-17-5', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "They entered into the hall quietly."', hi: 'सुधारें: "They entered into the hall quietly."' }, answer: 'They entered the hall quietly.', acceptedVariants: ['They entered the hall quietly'], explanation: { en: 'Physical "enter" takes a direct object without "into".', hi: 'भौतिक प्रवेश में "enter" के बाद "into" नहीं लगता।' } },
        { id: 'q-17-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match each item to its preposition:', hi: 'प्रत्येक का सही पूर्वसर्ग मिलाएँ:' }, pairs: [{ left: '____ Monday', right: 'on' }, { left: '____ midnight', right: 'at' }, { left: '____ December', right: 'in' }, { left: '____ bus', right: 'by' }], displayAnswer: 'Monday→on; midnight→at; December→in; bus→by', explanation: { en: 'Day=on, exact time=at, month=in, transport=by.', hi: 'दिन=on, समय=at, महीना=in, यातायात=by।' } }
      ],
      chapterTest: [
        { id: 't-17-1', type: 'error-correction', difficulty: 'medium', prompt: { en: '1. Remove unnecessary word: "We discussed about the exam."', hi: '1. सही करें: "We discussed about the exam."' }, answer: 'We discussed the exam.', acceptedVariants: ['We discussed the exam'], explanation: { en: '"discuss" takes no "about".', hi: '"discuss" के साथ "about" नहीं आता।' } },
        { id: 't-17-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "Thank you for ____ me."', hi: '2. सही रूप चुनें:' }, options: ['help', 'to help', 'helping'], answer: 'helping', explanation: { en: 'Preposition "for" must be followed by V-ing.', hi: 'Preposition "for" के बाद V-ing आता है।' } },
        { id: 't-17-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. "She has lived here ____ 2019."', hi: '3. सही पूर्वसर्ग चुनें:' }, options: ['for', 'since', 'from'], answer: 'since', explanation: { en: 'Starting point in Present Perfect uses "since".', hi: 'शुरुआती वर्ष के साथ "since" आता है।' } },
        { id: 't-17-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "Please pay attention ____ the speaker."', hi: '4. सही पूर्वसर्ग चुनें:' }, options: ['to', 'on', 'at'], answer: 'to', explanation: { en: 'Fixed expression: "pay attention to".', hi: '"pay attention" के साथ "to" लगता है।' } }
      ],
      summary: [
        { en: 'AT = point, ON = day/surface, IN = enclosed/month/year; WITH = tool, BY = doer/transport.', hi: 'AT=बिंदु, ON=दिन/सतह, IN=अंदर/महीना, WITH=औज़ार, BY=यातायात/कर्ता।' },
        { en: 'Use V-ing after prepositions, and omit prepositions after discuss, enter (place), reach, and before today/tomorrow.', hi: 'पूर्वसर्ग के बाद V-ing लगाएँ, और discuss/reach/today से पहले पूर्वसर्ग हटाएँ।' }
      ],
      memoryNotes: [
        { cue: { en: 'AT = Point, ON = Surface/Day, IN = Inside/Month-Year (Pyramid!).', hi: 'AT = बिंदु, ON = दिन/तारीख़/सतह, IN = बड़ा दायरा/महीना/साल।' }, helpsRemember: { en: 'Core spatial & temporal choice.', hi: 'at/on/in का सही चुनाव।' }, example: { en: 'at 5 p.m., on Friday, in 2026.', hi: 'शाम 5 बजे, शुक्रवार को, 2026 में।' }, limits: { en: 'Idioms like "at night", "in the morning" are fixed.', hi: '"at night" और "in the morning" अपवाद हैं।' } },
        { cue: { en: 'DERM Verbs Take NO Prep: Discuss, Enter (room), Reach, Marry (active)!', hi: 'Discuss, Enter, Reach, Marry के बाद सीधे कर्म आता है—कोई पूर्वसर्ग नहीं!' }, helpsRemember: { en: 'Stops *discuss about and *reach to.', hi: 'अनावश्यक पूर्वसर्ग की गलती रोकता है।' }, example: { en: 'discuss the plan; reach home.', hi: 'योजना पर चर्चा करना; घर पहुँचना।' }, limits: { en: '"enter into" IS used for abstract agreements ("enter into a contract").', hi: 'अनुबंध करने के अर्थ में "enter into an agreement" मान्य है।' } }
      ],
      examSheet: [
        { en: 'Time accuracy: "in time" = early enough; "on time" = punctual at the exact scheduled minute.', hi: '"on time" = ठीक समय पर; "in time" = समय रहते/पर्याप्त जल्दी।' }
      ],
      faqs: [{ q: { en: 'When do we use "into" vs "in"?', hi: '"into" और "in" में क्या अंतर है?' }, a: { en: '"in" shows static location inside ("She is in the room"); "into" shows movement from outside to inside ("She walked into the room").', hi: '"in" अंदर की स्थिर स्थिति दिखाता है; "into" बाहर से अंदर जाने की गति दिखाता है।' } }]
    }
  });

  // Top up 2nd subtopic on manually expanded Articles & Prepositions so all 12 Stage 1 chapters have 2+ subtopics
  if (stage1['ch-10-articles'] && stage1['ch-10-articles'].topics[0].subtopics.length < 2) {
    stage1['ch-10-articles'].topics[0].subtopics.push({
      id: 'sub-10-zero-article',
      title: { en: 'Zero Article Rules (Meals, Languages, Subjects & Institutions)', hi: 'शून्य आर्टिकल नियम (भोजन, भाषाएँ, विषय और संस्थान)' },
      coverageStatus: 'complete',
      whatItIs: { en: 'Do NOT use "the" before general plural/uncountable nouns, meals (breakfast, lunch), school subjects (mathematics), languages (Hindi, English), or primary institutions (go to school/hospital as student/patient). Add "the" only when referring to a specific visit or item ("The breakfast she cooked was delicious").', hi: 'सामान्य भोजन, भाषाओं, विषयों और मूल संस्थान-उद्देश्य (go to school) से पहले आर्टिकल नहीं लगता; केवल विशेष संदर्भ होने पर "the" लगता है।' },
      examples: [
        { level: 'Medium', en: 'I eat [[mark:Ø]] breakfast at 8, then go to [[mark:Ø]] school.', hi: 'मैं 8 बजे नाश्ता करता हूँ, फिर स्कूल जाता हूँ।' }
      ],
      quickRecall: { en: 'General Ideas, Meals, Languages & Primary Purpose → Zero Article (Ø)!', hi: 'सामान्य विचार, भोजन, भाषाएँ और मूल उद्देश्य → शून्य आर्टिकल!' }
    });
  }
  if (stage1['ch-17-prepositions'] && stage1['ch-17-prepositions'].topics[0].subtopics.length < 2) {
    stage1['ch-17-prepositions'].topics[0].subtopics.push({
      id: 'sub-17-dir-vs-loc',
      title: { en: 'Movement vs Static Position (into/in, onto/on, between/among)', hi: 'गति बनाम स्थिर स्थान (into/in, onto/on, between/among)' },
      coverageStatus: 'complete',
      whatItIs: { en: '"in/on" show static position; "into/onto" show motion entering or landing. Use "between" for distinct items/two parties ("between India and Japan"), and "among" for an undifferentiated crowd of 3+ ("among the crowd").', hi: 'in/on स्थिर स्थिति बताते हैं, जबकि into/onto अंदर जाने या ऊपर आने की गति। दो स्पष्ट पक्षों के लिए between और भीड़/अनेक के बीच के लिए among आता है।' },
      examples: [
        { level: 'Medium', en: 'She stepped [[mark:into]] the library and sat [[mark:between]] Riya and Kabir.', hi: 'वह पुस्तकालय के अंदर आई और रिया व कबीर के बीच बैठ गई।' }
      ],
      quickRecall: { en: 'Static = in/on; Motion = into/onto; Two distinct = between; Group = among.', hi: 'स्थिर=in/on; गति=into/onto; दो=between; समूह=among।' }
    });
  }

  global.GrammarData.registerStage(1, stage1);
})(window);
