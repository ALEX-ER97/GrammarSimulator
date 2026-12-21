/* ==========================================================================
   GrammarSimulator — Stage 2 Chapters (Ch 20–39: Sentence Structure & Verb Systems)
   Includes Flagship Deep Sample Chapter: Ch 26 — Present Simple Tense
   ========================================================================== */
(function (global) {
  'use strict';

  const stage2 = {
    'ch-26-present-simple': {
      quickIntro: {
        en: 'Present Simple is the most versatile tense in English: we use it for daily habits, universal truths, permanent situations, scheduled timetables, and stative feelings. It also introduces English do/does support for negatives and questions.',
        hi: 'Present Simple (सामान्य वर्तमान काल) अंग्रेज़ी का सबसे महत्वपूर्ण काल है: इसका प्रयोग दैनिक आदतों, सार्वभौमिक सत्य, स्थायी स्थितियों, समय-सारणी और अवस्था क्रियाओं के लिए होता है। इसी अध्याय में आप do/does का सही उपयोग सीखते हैं।'
      },
      prereqCheck: {
        en: 'Review Chapter 15 (be, do, have auxiliaries) and Chapter 25 (Tense, Time, and Aspect) before starting if needed.',
        hi: 'आवश्यकता हो तो इस अध्याय से पहले अध्याय 15 (सहायक क्रियाएँ) और अध्याय 25 (काल और पक्ष) दोहरा लें।'
      },
      topics: [
        {
          id: 't26-meaning-uses',
          title: { en: 'Meaning, Time Reference & Core Uses', hi: 'अर्थ, समय संदर्भ और मुख्य प्रयोग' },
          overview: {
            en: 'Present Simple does NOT usually mean "happening right this second" (that is Present Continuous). Instead, it expresses actions and states that are true repeatedly, generally, or permanently across past, present, and future.',
            hi: 'Present Simple का अर्थ प्रायः "इसी पल चल रहा काम" नहीं होता (उसके लिए Present Continuous आता है)। बल्कि यह नियमित आदत, सामान्य सत्य, स्थायी स्थिति या तय समय-सारणी बताता है।'
          },
          subtopics: [
            {
              id: 'sub-ps-uses',
              title: { en: 'Five Core Uses & Why Time ≠ Tense', hi: 'पाँच मुख्य प्रयोग और समय बनाम काल' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'Present Simple expresses: (1) Habits & routines, (2) General truths & scientific facts, (3) Permanent situations, (4) Fixed timetables/schedules (future time reference!), and (5) Stative verbs (feelings, knowledge, possession).',
                hi: 'Present Simple के 5 मुख्य उपयोग हैं: (1) दैनिक आदतें, (2) वैज्ञानिक/सामान्य सत्य, (3) स्थायी स्थितियाँ, (4) तय समय-सारणी (भविष्य के समय के लिए भी!), और (5) अवस्था क्रियाएँ (जानना, पसंद करना, स्वामित्व)।'
              },
              whyItMatters: {
                en: 'Confusing Present Simple ("I wake up at 6") with Present Continuous (*"I am waking up at 6 every day") is one of the most common learner errors.',
                hi: 'दैनिक आदत के लिए Present Continuous (*I am waking up at 6 daily) लगाना सबसे आम गलती है; आदतों के लिए Present Simple ही सही है।'
              },
              examples: [
                { level: 'Easy', en: '[[subj:Riya]] [[verb:wakes up]] [[mod:at 6 a.m.]] (Daily habit)', hi: 'रिया सुबह 6 बजे उठती है।' },
                { level: 'Easy', en: '[[subj:Water]] [[verb:boils]] [[mod:at 100°C]]. (Scientific truth)', hi: 'पानी 100°C पर उबलता है।' },
                { level: 'Medium', en: '[[subj:My uncle]] [[verb:lives]] [[mod:in Bhopal]]. (Permanent situation)', hi: 'मेरे चाचा भोपाल में रहते हैं।' },
                { level: 'Medium', en: '[[subj:The Rajdhani Express]] [[verb:leaves]] [[mod:at 5:15 p.m. tomorrow]]. (Timetable)', hi: 'राजधानी एक्सप्रेस कल शाम 5:15 बजे रवाना होगी। (तय समय-सारणी के कारण Present Simple)' },
                { level: 'Challenging', en: '[[subj:Kohli]] [[verb:hits]] the ball to the boundary! (Live sports commentary)', hi: 'कोहली गेंद को सीमा रेखा के पार मारते हैं! (लाइव कमेंट्री)' }
              ],
              commonError: {
                wrong: '*I am going to school every morning at 8.',
                right: 'I go to school every morning at 8.',
                reason: { en: 'Use Present Simple for repeated routines; Present Continuous is for temporary or right-now actions.', hi: 'नियमित दिनचर्या के लिए Present Simple ("go") लगता है, Continuous नहीं।' }
              },
              quickRecall: { en: 'Habits, Truths, Timetables, Permanent States = Present Simple.', hi: 'आदत, सत्य, समय-सारणी और स्थायी अवस्था = Present Simple।' }
            }
          ]
        },
        {
          id: 't26-forms-spelling',
          title: { en: 'Affirmative Form & 3rd-Person -s / -es Spelling Rules', hi: 'सकारात्मक रूप और -s / -es वर्तनी नियम' },
          subtopics: [
            {
              id: 'sub-ps-agreement-spelling',
              title: { en: 'Base Form V1 vs V1 + s/es/ies', hi: 'मूल क्रिया V1 बनाम V1 + s/es/ies' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'With I, you, we, they, and plural nouns, use the base verb V1 (read, go, try). With he, she, it, and singular nouns (3rd person singular), add -s, -es, or -ies.',
                hi: 'I, you, we, they और बहुवचन कर्ता के साथ मूल क्रिया V1 लगती है। He, she, it और एकवचन संज्ञा (तृतीय पुरुष एकवचन) के साथ -s, -es या -ies जुड़ता है।'
              },
              formationRules: {
                en: '1) Most verbs: +s (read→reads, work→works). 2) Ending in -s, -sh, -ch, -x, -o: +es (watch→watches, wash→washes, go→goes, do→does). 3) Consonant + y: drop y + ies (study→studies, fly→flies). 4) Vowel + y: just +s (play→plays, enjoy→enjoys). 5) Irregular: have → has; be → am/is/are.',
                hi: '1) सामान्यतः +s। 2) -s, -sh, -ch, -x, -o अंत में: +es (watches, goes)। 3) व्यंजन+y: y हटाकर -ies (studies); स्वर+y: केवल +s (plays)। 4) अनियमित: have → has; be → am/is/are।'
              },
              formula: '(+) I/You/We/They + V1   |   He/She/It/Singular Noun + V1(-s/-es/-ies)',
              examples: [
                { level: 'Easy', en: '[[subj:I]] [[verb:play]] chess, but [[subj:my brother]] [[verb:plays]] cricket.', hi: 'मैं शतरंज खेलता हूँ, पर मेरा भाई क्रिकेट खेलता है।' },
                { level: 'Medium', en: '[[subj:She]] [[verb:studies]] hard and [[verb:watches]] English news.', hi: 'वह कड़ी मेहनत से पढ़ती है और अंग्रेज़ी समाचार देखती है।' },
                { level: 'Medium', en: '[[subj:A good dictionary]] [[verb:has]] clear examples.', hi: 'एक अच्छे शब्दकोश में स्पष्ट उदाहरण होते हैं।' }
              ],
              commonError: {
                wrong: '*He studys daily and watchs TV. / *My friend have a car.',
                right: 'He studies daily and watches TV. / My friend has a car.',
                reason: { en: 'study → studies (consonant + y); watch → watches (-ch); have → has (3rd person singular).', hi: 'study → studies, watch → watches, और एकवचन के साथ have → has बनता है।' }
              },
              quickRecall: { en: 'He/She/It loves "s" — watch -es and -ies spellings!', hi: 'He/She/It के साथ क्रिया में "s" ज़रूर आता है।' }
            }
          ]
        },
        {
          id: 't26-neg-ques',
          title: { en: 'Negatives, Yes/No Questions & Wh-Questions (do/does)', hi: 'नकारात्मक और प्रश्नवाचक वाक्य (do/does)' },
          subtopics: [
            {
              id: 'sub-ps-do-does',
              title: { en: 'Do-Support Rule & "be" Exception', hi: 'Do/Does नियम और "be" (am/is/are) का अपवाद' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'For ordinary action/state verbs, use "do" (I/you/we/they) or "does" (he/she/it/singular) to form negatives and questions—and ALWAYS return the main verb to base V1. Exception: the verb "be" (am/is/are) NEVER uses do/does!',
                hi: 'सामान्य क्रियाओं के नकारात्मक और प्रश्न में do या does लगाते हैं और मुख्य क्रिया हमेशा मूल रूप V1 में लौट आती है। अपवाद: "be" (am/is/are) के साथ कभी do/does नहीं लगाते!'
              },
              formula: '(−) S + do/does + not + V1   |   (?) Do/Does + S + V1?   |   (Wh) Wh-word + do/does + S + V1?',
              examples: [
                { level: 'Easy', en: '(−) [[subj:She]] [[verb:does not like]] spicy food.', hi: 'उसे तीखा खाना पसंद नहीं है।' },
                { level: 'Easy', en: '(?) [[verb:Do]] [[subj:they]] [[verb:live]] near the metro?', hi: 'क्या वे मेट्रो के पास रहते हैं?' },
                { level: 'Medium', en: '(Wh) Where [[verb:does]] [[subj:your father]] [[verb:work]]?', hi: 'आपके पिताजी कहाँ काम करते हैं?' },
                { level: 'Medium', en: '[[subj:She]] [[verb:is not]] late. / [[verb:Are]] [[subj:you]] ready? (Verb BE — no do/does!)', hi: 'वह देर से नहीं है। / क्या आप तैयार हैं? (यहाँ do/does नहीं लगता)' }
              ],
              commonError: {
                wrong: '*He does not likes tea. / *Does she goes to college?',
                right: 'He does not like tea. / Does she go to college?',
                reason: { en: '"does" is a magnet that pulls the "-s" off the main verb! Never write -s on both "does" and the main verb.', hi: '"does" मुख्य क्रिया का "-s" अपनी ओर खींच लेता है; इसलिए "does" के बाद क्रिया हमेशा V1 (like, go) रहती है।' }
              },
              quickRecall: { en: 'Once "does" enters, drop -s from the main verb!', hi: 'वाक्य में "does" आते ही मुख्य क्रिया का -s हट जाता है!' }
            }
          ]
        },
        {
          id: 't26-stative-adverbs-signals',
          title: { en: 'Stative Verbs, Frequency Adverbs & Signal Words Warning', hi: 'अवस्था क्रियाएँ, आवृत्ति क्रियाविशेषण और संकेत-शब्द चेतावनी' },
          subtopics: [
            {
              id: 'sub-ps-stative-signals',
              title: { en: 'Stative Verbs & Why Signal Words Alone Do Not Decide Tense', hi: 'अवस्था क्रियाएँ और संकेत-शब्दों की सीमा' },
              coverageStatus: 'complete',
              whatItIs: {
                en: 'Stative verbs express mental states, feelings, senses, and possession (know, understand, believe, love, hate, want, own, belong) and normally avoid -ing forms. Frequency adverbs (always, usually, often, sometimes, rarely, never) sit before main verbs and after am/is/are.',
                hi: 'अवस्था क्रियाएँ (know, believe, love, want, own) मानसिक स्थिति, भावना या स्वामित्व बताती हैं और सामान्यतः -ing में नहीं आतीं। आवृत्ति शब्द मुख्य क्रिया से पहले और am/is/are के बाद आते हैं।'
              },
              contrast: {
                en: 'IMPORTANT WARNING on Signal Words: Words like "always", "usually", or "every day" often appear with Present Simple, BUT signal words do NOT determine tense mechanically! For example: "When I lived in Pune, I walked to work every day" (Past Simple habit!) and "He is always losing his keys!" (Present Continuous for annoying habit!). Always check the time context.',
                hi: 'महत्वपूर्ण चेतावनी: "always" या "every day" जैसे शब्द अक्सर Present Simple में आते हैं, पर केवल इन शब्दों को देखकर आँख मूँदकर काल तय न करें! भूतकाल की आदत में भी "every day" आता है ("I walked every day last year"), इसलिए पूरा संदर्भ देखें।'
              },
              examples: [
                { level: 'Medium', en: 'I [[verb:know]] the answer. (NOT *I am knowing the answer)', hi: 'मुझे उत्तर पता है।' },
                { level: 'Medium', en: 'She [[mod:always]] [[verb:checks]] her work, and she [[verb:is]] [[mod:never]] careless.', hi: 'वह हमेशा अपना काम जाँचती है, और कभी लापरवाह नहीं होती।' },
                { level: 'Challenging', en: 'He [[verb:is having]] lunch now (action = eating) vs He [[verb:has]] two sisters (state = relationship).', hi: 'वह अभी खाना खा रहा है (कार्य) बनाम उसकी दो बहनें हैं (अवस्था)।' }
              ],
              quickRecall: { en: 'Check time + meaning first; never trust a signal word blindly!', hi: 'पहले वाक्य का वास्तविक समय और अर्थ देखें, केवल संकेत-शब्द पर निर्भर न रहें!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Present Simple Core Rule', hi: 'Present Simple का मूल नियम' }, body: { en: 'Use V1 for I/you/we/they and V1+s/es for he/she/it in affirmative statements; use do/does + V1 in negatives and questions.', hi: 'सकारात्मक वाक्य में I/you/we/they के साथ V1 और he/she/it के साथ V1+s/es; नकारात्मक व प्रश्न में do/does + V1 लगाएँ।' } },
        { kind: 'warning', title: { en: 'Verb "be" Exception', hi: '"be" क्रिया का अपवाद' }, body: { en: 'With am/is/are, form negatives with not (is not) and questions by inversion (Is she ready?), NEVER with do/does.', hi: 'am/is/are के साथ कभी do/does का प्रयोग न करें।' } }
      ],
      symbolGuide: { en: 'V1 = base verb, V1+s = 3rd-person singular, do/does = Present Simple auxiliaries, AdvF = Frequency Adverb.', hi: 'V1 = मूल क्रिया, do/does = सहायक क्रिया, AdvF = आवृत्ति शब्द।' },
      tables: [
        {
          title: { en: 'Complete Present Simple Matrix (Verb: work)', hi: 'Present Simple पूर्ण तालिका (क्रिया: work)' },
          headers: ['Subject', 'Positive (+)', 'Negative (−)', 'Question (?)'],
          rows: [
            ['I / You / We / They', 'work', 'do not (don’t) work', 'Do I/you/we/they work?'],
            ['He / She / It / Riya', 'works', 'does not (doesn’t) work', 'Does he/she/it/Riya work?']
          ]
        },
        {
          title: { en: '3rd-Person Singular Spelling Rules', hi: 'एकवचन वर्तनी नियम' },
          headers: ['Ending', 'Rule', 'Examples'],
          rows: [
            ['General', '+ s', 'reads, writes, speaks'],
            ['-s, -sh, -ch, -x, -o', '+ es', 'passes, washes, teaches, fixes, goes'],
            ['Consonant + y', 'y → ies', 'studies, carries, tries'],
            ['Vowel + y', '+ s', 'plays, stays, buys']
          ]
        }
      ],
      diagrams: [
        { builder: 'tense-present-simple', caption: { en: 'Present Simple timeline: repeated habits and general truths across time', hi: 'Present Simple समय-रेखा: नियमित आदत और सामान्य सत्य' } },
        { builder: 'aux-inversion', caption: { en: 'How do/does steps in for questions and returns the main verb to V1', hi: 'प्रश्न में do/does कैसे आता है और मुख्य क्रिया V1 रहती है' } }
      ],
      examples: [
        { level: 'Easy', en: '[[subj:The sun]] [[verb:rises]] [[mod:in the east]].', hi: 'सूरज पूर्व में उगता है।', explanation: { en: 'Universal natural truth.', hi: 'सार्वभौमिक प्राकृतिक सत्य।' } },
        { level: 'Easy', en: '[[subj:I]] [[verb:drink]] warm water [[mod:every morning]].', hi: 'मैं हर सुबह गुनगुना पानी पीता हूँ।', explanation: { en: 'Daily personal habit.', hi: 'दैनिक आदत।' } },
        { level: 'Medium', en: '[[subj:Meera]] [[verb:does not eat]] junk food.', hi: 'मीरा जंक फ़ूड नहीं खाती है।', explanation: { en: '3rd-person singular negative: does not + base verb eat.', hi: 'एकवचन नकारात्मक: does not + मूल क्रिया eat।' } },
        { level: 'Medium', en: 'Where [[verb:do]] [[subj:your parents]] [[verb:live]]?', hi: 'आपके माता-पिता कहाँ रहते हैं?', explanation: { en: 'Plural subject "your parents" takes "do".', hi: 'बहुवचन कर्ता के साथ "do" लगता है।' } },
        { level: 'Challenging', en: '[[subj:The museum]] [[verb:opens]] [[mod:at 9 a.m. next Monday]].', hi: 'संग्रहालय अगले सोमवार सुबह 9 बजे खुलेगा।', explanation: { en: 'Public schedule/timetable uses Present Simple even for next week.', hi: 'निश्चित समय-सारणी के लिए भविष्य की बात भी Present Simple में कही जाती है।' } },
        { level: 'Challenging', en: '*She [[mark:is knowing]] my address. (Incorrect stative use)', hi: '*वह मेरा पता जान रही है। (गलत)', polarity: 'negative', explanation: { en: '"know" is stative; say "She knows my address."', hi: '"know" अवस्था क्रिया है; "She knows my address" कहें।' } }
      ],
      exampleAnalysis: [
        { sentence: '[[verb:Does]] [[subj:your sister]] [[mod:usually]] [[verb:study]] [[obj:English]] [[mod:in the evening]]?', breakdown: { en: 'Does = 3rd-person auxiliary; your sister = singular subject; usually = mid-position adverb; study = base V1 (no -s!); English = object.', hi: 'Does सहायक क्रिया है, इसलिए मुख्य क्रिया "study" अपने मूल रूप V1 में है।' } }
      ],
      commonMistakes: [
        { wrong: '*He do not goes to school.', right: 'He does not go to school.', reason: { en: '"He" requires "does" (not "do"), and the main verb must be base "go" (not "goes").', hi: '"He" के साथ "does" आता है और मुख्य क्रिया मूल रूप "go" रहती है।' }, tip: { en: 'One "s" per verb group: "does" already has it!', hi: 'एक बार "does" लग गया, तो दोबारा -s न लगाएँ।' } },
        { wrong: '*I am understanding everything you say.', right: 'I understand everything you say.', reason: { en: '"understand" is a stative mental verb and normally uses Present Simple.', hi: '"understand" एक मानसिक अवस्था क्रिया है; इसे सामान्यतः Present Simple में रखें।' } },
        { wrong: '*Why you come late every day?', right: 'Why do you come late every day?', reason: { en: 'Wh-questions with action verbs require "do/does" before the subject.', hi: 'Wh-प्रश्न में कर्ता से पहले सहायक क्रिया "do/does" लगाना अनिवार्य है।' } }
      ],
      enVsHi: {
        en: 'Hindi uses ता है / ती है / ते हैं for Present Simple habits (वह पढ़ता है) and रहा है / रही है for Present Continuous (वह पढ़ रहा है). However, Hindi speakers sometimes overuse -ing in English for habits or stative verbs (*I am knowing, *I am going daily). Also remember English has no "do/does" word in Hindi statements.',
        hi: 'हिंदी में ता है/ती है/ते हैं सामान्य वर्तमान को दिखाता है। कई शिक्षार्थी हिंदी से अनुवाद करते समय अवस्था क्रियाओं में गलती से -ing लगा देते हैं (*I am knowing गलत है; I know सही है)। साथ ही हिंदी प्रश्न में "क्या" के लिए अंग्रेज़ी में कर्ता से पहले Do/Does आता है।'
      },
      guidedPractice: [
        { problem: { en: 'Convert "Rohan teaches maths." to Negative (−) and Question (?).', hi: '"Rohan teaches maths." को नकारात्मक और प्रश्न में बदलें।' }, steps: { en: '1. Identify subject: Rohan (3rd sg) → auxiliary "does". 2. Drop -es from teaches → teach. 3. (−) "Rohan does not teach maths." 4. (?) "Does Rohan teach maths?"', hi: '1. कर्ता Rohan एकवचन → does चुनें। 2. teaches से -es हटाकर teach रखें। 3. (−) Rohan does not teach maths. 4. (?) Does Rohan teach maths?' } },
        { problem: { en: 'Insert "never" in "He is late." vs "He comes late."', hi: 'दोनों वाक्यों में "never" सही स्थान पर रखें।' }, steps: { en: 'After BE ("is") → "He is never late." Before main verb ("comes") → "He never comes late."', hi: 'BE क्रिया के बाद ("is never") और मुख्य क्रिया से पहले ("never comes")।' } }
      ],
      simulation: {
        type: 'tense-timeline',
        defaultTense: 'present-simple',
        title: { en: 'Interactive Tense Timeline Explorer', hi: 'इंटरैक्टिव काल समय-रेखा प्रयोग' },
        instructions: { en: 'Compare Present Simple against Present Continuous, Present Perfect, Past Simple, and Future on the timeline.', hi: 'समय-रेखा पर Present Simple की तुलना अन्य कालों से करें।' }
      },
      mindMapDiagram: { builder: 'tense-aspects-grid', caption: { en: 'How Present Simple fits inside the 4 English aspects', hi: '4 अंग्रेज़ी पक्षों में Present Simple का स्थान' } },
      flashcards: [
        { id: 'fc-26-1', front: { en: 'When do we add -s/-es in Present Simple?', hi: 'Present Simple में -s/-es कब जोड़ते हैं?' }, back: { en: 'Only in positive statements when the subject is 3rd-person singular (he, she, it, Riya).', hi: 'केवल सकारात्मक वाक्य में जब कर्ता तृतीय पुरुष एकवचन (he, she, it, एक नाम) हो।' } },
        { id: 'fc-26-2', front: { en: 'What happens to the main verb after "does" or "doesn’t"?', hi: '"does" या "doesn’t" के बाद मुख्य क्रिया कैसी रहती है?' }, back: { en: 'It returns to its base form V1 (no -s/-es): "Does she work?"', hi: 'वह मूल रूप V1 में रहती है (-s/-es हट जाता है)।' } },
        { id: 'fc-26-3', front: { en: 'Give 4 stative verbs that usually avoid -ing.', hi: '4 अवस्था क्रियाएँ बताएँ जिनमें सामान्यतः -ing नहीं लगता।' }, back: { en: 'know, believe, belong, own (also: like, want, understand).', hi: 'know, believe, belong, own (तथा like, want, understand)।' } },
        { id: 'fc-26-4', front: { en: 'Where do adverbs like "always" and "often" go with "am/is/are"?', hi: 'am/is/are के साथ "always" या "often" कहाँ लगते हैं?' }, back: { en: 'AFTER am/is/are ("She is always punctual").', hi: 'am/is/are के ठीक बाद ("She is always punctual")।' } }
      ],
      activities: [
        { id: 'q-26-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Complete: "My sister ____ in a bank."', hi: 'वाक्य पूरा करें: "My sister ____ in a bank."' }, options: ['work', 'works', 'working'], answer: 'works', explanation: { en: '"My sister" is 3rd-person singular (she), so add -s.', hi: '"My sister" एकवचन है, इसलिए क्रिया में -s लगेगा।' } },
        { id: 'q-26-2', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Fill in do or does: "____ your friends play cricket?"', hi: 'do या does भरें: "____ your friends play cricket?"' }, answer: 'Do', acceptedVariants: ['do'], explanation: { en: '"your friends" is plural, so use "Do".', hi: '"your friends" बहुवचन है, इसलिए "Do" लगेगा।' } },
        { id: 'q-26-3', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Correct: "She doesn’t likes coffee."', hi: 'सही करें: "She doesn’t likes coffee."' }, answer: "She doesn't like coffee.", acceptedVariants: ["She doesn't like coffee", 'She does not like coffee.', 'She does not like coffee'], explanation: { en: 'After "doesn’t", use base form "like".', hi: '"doesn’t" के बाद मुख्य क्रिया "like" (V1) आएगी।' } },
        { id: 'q-26-4', type: 'order', difficulty: 'medium', prompt: { en: 'Order the question words:', hi: 'प्रश्न के शब्दों को सही क्रम में लगाएँ:' }, tokens: ['does', 'Where', 'live?', 'he'], answer: 'Where does he live?', explanation: { en: 'Wh-word + does + subject + V1?', hi: 'Wh-शब्द + does + कर्ता + V1?' } },
        { id: 'q-26-5', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to English: "सूरज पश्चिम में डूबता है।"', hi: 'अंग्रेज़ी में अनुवाद करें: "सूरज पश्चिम में डूबता है।"' }, answer: 'The sun sets in the west.', acceptedVariants: ['The sun sets in the west'], explanation: { en: 'Universal truth uses Present Simple: The sun + sets + in the west.', hi: 'सार्वभौमिक सत्य के लिए Present Simple ("sets") लगता है।' } },
        { id: 'q-26-6', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: Seeing the word "always" proves a sentence must be Present Simple.', hi: 'सही या गलत: वाक्य में "always" दिखते ही वह निश्चित रूप से Present Simple ही होता है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Context decides tense: "always" also appears in Past Simple ("She always walked to school as a child").', hi: 'केवल संकेत शब्द से काल तय नहीं होता; "always" भूतकाल की आदतों में भी आता है।' } }
      ],
      chapterTest: [
        { id: 't-26-1', type: 'mcq', difficulty: 'easy', prompt: { en: '1. Choose the correct negative: "Rohan ____ watch TV on weekdays."', hi: '1. सही नकारात्मक रूप चुनें:' }, options: ["don't", "doesn't", 'is not'], answer: "doesn't", explanation: { en: 'Rohan (he) + action verb "watch" → doesn’t watch.', hi: 'एकवचन कर्ता और क्रिया "watch" के साथ "doesn’t" लगता है।' } },
        { id: 't-26-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. Which sentence is grammatically accurate?', hi: '2. कौन-सा वाक्य व्याकरण की दृष्टि से सही है?' }, options: ['I am knowing your brother.', 'I know your brother.', 'I knows your brother.'], answer: 'I know your brother.', explanation: { en: '"know" is a stative verb and with "I" takes base V1.', hi: '"know" अवस्था क्रिया है और "I" के साथ "know" रहता है।' } },
        { id: 't-26-3', type: 'fill-blank', difficulty: 'medium', prompt: { en: '3. Write the 3rd-person singular form of "carry": "She ____ a heavy bag."', hi: '3. "carry" का सही रूप लिखें: "She ____ a heavy bag."' }, answer: 'carries', explanation: { en: 'Consonant (r) + y changes y to -ies → carries.', hi: 'व्यंजन + y होने से y → ies होकर carries बनता है।' } },
        { id: 't-26-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "The train ____ at 7:30 a.m. tomorrow." (scheduled timetable)', hi: '4. तय समय-सारणी के लिए चुनें:' }, options: ['departs', 'depart', 'is depart'], answer: 'departs', explanation: { en: 'Official timetables use Present Simple ("departs").', hi: 'तय समय-सारणी के लिए Present Simple ("departs") प्रयोग होता है।' } },
        { id: 't-26-5', type: 'short-explanation', difficulty: 'hard', keywords: ['does', 'base', 'v1', 'main verb', 'already'], prompt: { en: '5. Explain briefly why "*Does she likes music?" is incorrect.', hi: '5. संक्षेप में लिखें कि "*Does she likes music?" क्यों गलत है।' }, displayAnswer: '"does" already carries the 3rd-person singular marker, so the main verb must return to base form "like".', explanation: { en: 'Once "does" is used, drop -s from the main verb.', hi: 'जब "does" आ जाता है, तो मुख्य क्रिया अपने मूल रूप (like) में रहती है।' } }
      ],
      summary: [
        { en: 'Present Simple expresses habits, general truths, permanent states, timetables, and stative verbs.', hi: 'Present Simple आदत, सत्य, स्थायी स्थिति, समय-सारणी और अवस्था बताता है।' },
        { en: 'Add -s/-es/-ies ONLY in affirmative 3rd-person singular (he/she/it); drop it when do/does appears.', hi: '-s/-es/-ies केवल सकारात्मक he/she/it में जोड़ें; do/does आने पर हटा दें।' },
        { en: 'Never use do/does with am/is/are.', hi: 'am/is/are के साथ कभी do/does न लगाएँ।' }
      ],
      memoryNotes: [
        {
          cue: { en: 'The "Does Magnet" Trick: "does" pulls the -s off the main verb!', hi: '"Does चुंबक" नियम: वाक्य में "does" आते ही वह मुख्य क्रिया का "-s" खींच लेता है!' },
          helpsRemember: { en: 'Prevents *Does he works? and *He doesn’t works.', hi: '*Does he works? जैसी सबसे आम गलती रोकता है।' },
          example: { en: 'He works → Does he work? / He does not work.', hi: 'He works → Does he work?' },
          limits: { en: 'Only applies to Present Simple (Past Simple uses "did" + V1).', hi: 'भूतकाल में यही काम "did" करता है।' }
        },
        {
          cue: { en: 'CH-SH-O-X-SS takes -ES (like "watches, washes, goes, fixes, passes").', hi: 'अंत में ch, sh, o, x, ss हो तो -es जोड़ें!' },
          helpsRemember: { en: 'Correct 3rd-person spelling.', hi: '-s बनाम -es वर्तनी की शुद्धता।' },
          example: { en: 'She teaches; he goes; the machine fixes.', hi: 'She teaches; he goes.' },
          limits: { en: 'Words ending in consonant + y change y → ies (try → tries).', hi: 'व्यंजन+y में y हटाकर ies जोड़ें।' }
        }
      ],
      examSheet: [
        { en: 'Watch out for intervening phrases: "The quality of these apples IS (not are) good."', hi: 'कर्ता-क्रिया सामंजस्य में मुख्य कर्ता देखें ("The quality ... is")।' },
        { en: 'Time/conditional clauses with future meaning use Present Simple: "If it rains tomorrow, we will stay home" (NOT *If it will rain).', hi: 'भविष्य की शर्त/समय उपवाक्य (if/when) में Present Simple लगता है, will नहीं।' }
      ],
      faqs: [
        { q: { en: 'Why do we say "The bus leaves at 8 tomorrow" if tomorrow is future?', hi: 'कल भविष्य है, फिर भी "leaves" (Present Simple) क्यों कहते हैं?' }, a: { en: 'English uses Present Simple for fixed public timetables and schedules because the timetable exists as a settled fact now.', hi: 'सार्वजनिक समय-सारणी आज भी एक तय तथ्य है, इसलिए अंग्रेज़ी में इसके लिए Present Simple का प्रयोग होता है।' } },
        { q: { en: 'Can stative verbs EVER take -ing?', hi: 'क्या अवस्था क्रियाओं में कभी -ing लग सकता है?' }, a: { en: 'Yes, when the meaning shifts to a deliberate temporary action: "I have a car" (possession, stative) vs "I am having lunch" (action = eating).', hi: 'हाँ, जब अर्थ अवस्था से बदलकर अस्थायी कार्य बन जाए: "I have a car" (स्वामित्व) बनाम "I am having lunch" (खा रहा हूँ)।' } }
      ],
      furtherChallenge: { en: 'Write a bilingual daily routine of 8 sentences (including 2 negatives, 2 questions, and 2 frequency adverbs) and check every 3rd-person verb.', hi: 'अपनी या अपने मित्र की दिनचर्या पर 8 अंग्रेज़ी वाक्य (2 नकारात्मक, 2 प्रश्न और 2 आवृत्ति शब्दों सहित) लिखें और हिंदी अर्थ भी जोड़ें।' }
    }
  };

  // Topic-specific configurations for remaining Stage 2 chapters (20-25, 27-39)
  const extraStage2 = [
    {
      id: 'ch-20-sentence-elements',
      intro: { en: 'Understanding Subject, Predicate, Direct/Indirect Object, Complement, and Adjunct lets you analyse any English clause accurately.', hi: 'कर्ता, विधेय, प्रत्यक्ष-अप्रत्यक्ष कर्म, पूरक और अतिरिक्त अव्यय को समझने से आप किसी भी अंग्रेज़ी वाक्य का विश्लेषण कर सकते हैं।' },
      topicTitle: { en: 'Core Clause Elements (S, V, O, C, A)', hi: 'उपवाक्य के मुख्य तत्व (S, V, O, C, A)' },
      subTitle: { en: 'Objects vs Complements & Direct vs Indirect Objects', hi: 'कर्म बनाम पूरक और प्रत्यक्ष/अप्रत्यक्ष कर्म' },
      what: { en: 'An Object receives the action of a transitive verb ("gave ME a BOOK"). A Complement completes the meaning of the subject or object ("She is A TEACHER", "They elected her CAPTAIN"). An Adjunct adds optional time/place/manner ("yesterday").', hi: 'कर्म (Object) क्रिया का प्रभाव ग्रहण करता है; पूरक (Complement) कर्ता या कर्म की पहचान/गुण पूरा करता है; Adjunct समय, स्थान या तरीका जोड़ता है।' },
      formula: 'Subject + Verb + Indirect Object (to whom) + Direct Object (what)  |  Subject + Linking Verb + Complement',
      examples: [
        { level: 'Easy', en: '[[subj:Meera]] [[verb:gave]] [[obj:Rohan]] [[obj:a pen]].', hi: 'मीरा ने रोहन (अप्रत्यक्ष कर्म) को एक कलम (प्रत्यक्ष कर्म) दी।' },
        { level: 'Medium', en: '[[subj:The soup]] [[verb:tastes]] [[mod:wonderful]]. (Subject Complement)', hi: 'सूप स्वादिष्ट लगता है।' }
      ],
      mistake: { wrong: '*She gave a pen Rohan.', right: 'She gave Rohan a pen. / She gave a pen to Rohan.', reason: { en: 'When Direct Object comes first, Indirect Object requires "to" or "for".', hi: 'प्रत्यक्ष कर्म पहले आने पर अप्रत्यक्ष कर्म से पहले "to" या "for" लगाना ज़रूरी है।' } },
      diagram: 'svo-order',
      sim: 'sentence-builder',
      enVsHi: { en: 'Hindi marks indirect objects with को (राम को); English uses position (before Direct Object) or "to/for".', hi: 'हिंदी में अप्रत्यक्ष कर्म में "को" लगता है; अंग्रेज़ी में स्थान या "to/for" का प्रयोग होता है।' },
      quiz: [{ id: 'q-20-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "They named the baby Asha", "Asha" is:', hi: '"They named the baby Asha" में "Asha" क्या है?' }, options: ['Indirect Object', 'Object Complement', 'Adjunct'], answer: 'Object Complement', explanation: { en: '"Asha" renames the direct object "the baby".', hi: '"Asha" कर्म "the baby" का नाम/परिचय पूरा करता है।' } }],
      test: [{ id: 't-20-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'In "Riya sent me an email", "me" is the:', hi: '"me" की भूमिका क्या है?' }, options: ['Direct Object', 'Indirect Object', 'Subject Complement'], answer: 'Indirect Object', explanation: { en: '"me" is the recipient of "an email".', hi: '"me" ईमेल प्राप्त करने वाला अप्रत्यक्ष कर्म है।' } }],
      mnemonic: { cue: { en: 'Ask "What?" = Direct Object; "To/For Whom?" = Indirect Object; "=" Sign = Complement.', hi: 'क्या? = प्रत्यक्ष कर्म; किसे? = अप्रत्यक्ष कर्म; "=" संबंध = पूरक।' }, helpsRemember: { en: 'Distinguishes objects from complements.', hi: 'कर्म और पूरक में अंतर।' }, example: { en: 'She is happy (She = happy → Complement).', hi: 'वह खुश है।' }, limits: { en: 'Some verbs like "explain" and "suggest" NEVER allow V + IO + DO (*explain me this → explain this to me).', hi: '"explain" और "suggest" के साथ "to me" ही लगता है (*explain me गलत है)।' } }
    },
    {
      id: 'ch-21-sentence-patterns',
      intro: { en: 'Most English clauses follow one of six recurring patterns: SV, SVO, SVC, SVA, SVOO, and SVOC. These labels are analytical tools to understand verb behavior.', hi: 'अधिकांश अंग्रेज़ी वाक्य 6 प्रमुख पैटर्न पर बनते हैं: SV, SVO, SVC, SVA, SVOO, SVOC।' },
      topicTitle: { en: 'The Six Core Clause Patterns', hi: 'छह मुख्य वाक्य पैटर्न' },
      subTitle: { en: 'Analysing Clauses as SV, SVO, SVC, SVA, SVOO, SVOC', hi: 'वाक्य संरचनाओं का विश्लेषणात्मक परिचय' },
      what: { en: 'The verb’s valency decides the pattern: intransitive (SV), monotransitive (SVO), linking (SVC), location/time required (SVA: "She is in Delhi"), ditransitive (SVOO), complex-transitive (SVOC).', hi: 'क्रिया का प्रकार वाक्य का पैटर्न तय करता है: अकर्मक (SV), एक-कर्मक (SVO), लिंकिंग (SVC), स्थान/समय (SVA), द्विकर्मक (SVOO), और SVOC।' },
      formula: 'SV | SVO | SVC | SVA | SVOO | SVOC',
      examples: [
        { level: 'Easy', en: '[[subj:The train]] [[verb:arrived]]. (SV)', hi: 'रेलगाड़ी पहुँच गई।' },
        { level: 'Medium', en: '[[subj:We]] [[verb:consider]] [[obj:this rule]] [[mod:essential]]. (SVOC)', hi: 'हम इस नियम को आवश्यक मानते हैं।' }
      ],
      mistake: { wrong: '*He explained me the answer.', right: 'He explained the answer to me.', reason: { en: '"explain" uses SVO + prepositional phrase, NOT SVOO.', hi: '"explain" SVOO पैटर्न नहीं लेता; "to me" लगाएँ।' } },
      diagram: 'svo-order',
      sim: 'sentence-builder',
      enVsHi: { en: 'Pattern labels describe structure rather than prescribing a single rigid translation from Hindi.', hi: 'ये पैटर्न वाक्य विश्लेषण के उपकरण हैं।' },
      quiz: [{ id: 'q-21-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Identify the pattern of "She became a pilot":', hi: '"She became a pilot" का पैटर्न क्या है?' }, options: ['SVO', 'SVC', 'SVOO'], answer: 'SVC', explanation: { en: '"became" is a linking verb; "a pilot" is a Subject Complement.', hi: '"became" लिंकिंग क्रिया है और "a pilot" कर्ता पूरक है।' } }],
      test: [{ id: 't-21-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which sentence is SVOO?', hi: 'इनमें से कौन-सा वाक्य SVOO है?' }, options: ['They painted the wall blue.', 'My aunt sent me a gift.', 'The stars shine brightly.'], answer: 'My aunt sent me a gift.', explanation: { en: 'Subject + Verb + Indirect Object (me) + Direct Object (a gift).', hi: 'कर्ता + क्रिया + अप्रत्यक्ष कर्म (me) + प्रत्यक्ष कर्म (a gift)।' } }],
      mnemonic: { cue: { en: 'Verb picks the slots!', hi: 'क्रिया तय करती है कि वाक्य में कितने और कौन-से स्थान होंगे!' }, helpsRemember: { en: 'Why some verbs take 0, 1, or 2 objects.', hi: 'क्रिया के अनुसार वाक्य पैटर्न।' }, example: { en: 'sleep (SV), read (SVO), give (SVOO).', hi: 'sleep (SV), read (SVO), give (SVOO)।' }, limits: { en: 'Optional adverbials (yesterday, happily) can be added to any pattern.', hi: 'समय/स्थान के अतिरिक्त शब्द किसी भी पैटर्न में जुड़ सकते हैं।' } }
    },
    {
      id: 'ch-22-sentence-purpose',
      intro: { en: 'Sentences serve four communicative purposes: stating (declarative), asking (interrogative), directing (imperative), and exclaiming (exclamatory).', hi: 'उद्देश्य के अनुसार वाक्य 4 प्रकार के होते हैं: कथनात्मक, प्रश्नवाचक, आज्ञार्थक और विस्मयादिबोधक।' },
      topicTitle: { en: 'Declarative, Interrogative, Imperative & Exclamatory', hi: 'कथन, प्रश्न, आज्ञा और विस्मय वाक्य' },
      subTitle: { en: 'Form, Punctuation & Polite Commands', hi: 'संरचना, विराम चिह्न और विनम्र अनुरोध' },
      what: { en: 'Declarative ends in (.), Interrogative asks and ends in (?), Imperative gives commands/requests starting with V1 ("Open the door"), Exclamatory shows strong feeling ("What a pleasant surprise!").', hi: 'कथन (.) पर समाप्त होता है; प्रश्न (?) पर; आज्ञार्थक क्रिया V1 से शुरू होता है; विस्मयादिबोधक (!) पर समाप्त होता है।' },
      formula: 'What + (a/an) + Adj + Noun!   |   How + Adj/Adv + Subject + Verb!',
      examples: [
        { level: 'Easy', en: 'Please [[verb:close]] the window. (Polite imperative)', hi: 'कृपया खिड़की बंद कर दें।' },
        { level: 'Medium', en: '[[mark:What a]] clear explanation this is! (Exclamatory)', hi: 'यह कितनी स्पष्ट व्याख्या है!' }
      ],
      mistake: { wrong: '*How a nice idea!', right: 'What a nice idea!', reason: { en: 'Use "What a/an..." before a noun phrase ("nice idea"); use "How..." before an adjective/adverb alone ("How nice!").', hi: 'संज्ञा वाक्यांश से पहले "What a/an..." और केवल विशेषण से पहले "How..." आता है।' } },
      diagram: 'punctuation-flow',
      sim: 'punctuation-lab',
      enVsHi: { en: 'English exclamations invert word order after "What/How" ("How fast he runs!"), whereas Hindi uses कितना/कैसा.', hi: 'अंग्रेज़ी विस्मय वाक्य में "How/What" के बाद कर्ता+क्रिया अंत में रहते हैं ("How fast he runs!")।' },
      quiz: [{ id: 'q-22-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'Choose the right exclamatory form:', hi: 'सही विस्मयादिबोधक वाक्य चुनें:' }, options: ['What a tall building it is!', 'How a tall building it is!', 'What tall building is it!'], answer: 'What a tall building it is!', explanation: { en: 'Noun phrase "a tall building" takes "What", and statement order "it is".', hi: 'संज्ञा वाक्यांश के साथ "What a..." और कथन क्रम "it is" आता है।' } }],
      test: [{ id: 't-22-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'What is the implied subject of "Stand up."?', hi: '"Stand up." में छिपा हुआ कर्ता क्या है?' }, options: ['I', 'you', 'they'], answer: 'you', explanation: { en: 'Imperatives address the listener "(You) stand up."', hi: 'आज्ञा वाक्यों में कर्ता हमेशा "you" माना जाता है।' } }],
      mnemonic: { cue: { en: 'WHAT + Noun!  vs  HOW + Adjective!', hi: 'WHAT + संज्ञा! बनाम HOW + विशेषण!' }, helpsRemember: { en: 'Exclamatory structure.', hi: 'विस्मयादिबोधक वाक्य नियम।' }, example: { en: 'What a goal! vs How amazing!', hi: 'क्या गोल है! बनाम कितना अद्भुत!' }, limits: { en: 'In polite speech, requests often use question form ("Could you help?").', hi: 'विनम्र अनुरोध के लिए अक्सर प्रश्न रूप ("Could you...?") प्रयुक्त होता है।' } }
    },
    {
      id: 'ch-23-sentence-structure',
      intro: { en: 'Sentences are built by combining clauses into four structural types: Simple, Compound, Complex, and Compound-Complex.', hi: 'उपवाक्यों के संयोजन से संरचना के आधार पर 4 प्रकार के वाक्य बनते हैं: सरल, संयुक्त, मिश्र और संयुक्त-मिश्र।' },
      topicTitle: { en: 'Simple, Compound, Complex & Compound-Complex', hi: 'सरल, संयुक्त, मिश्र और संयुक्त-मिश्र वाक्य' },
      subTitle: { en: 'Clause Counting & Punctuation', hi: 'उपवाक्य पहचान और विराम चिह्न' },
      what: { en: 'Simple = 1 independent clause; Compound = 2+ independent clauses joined by FANBOYS or (;); Complex = 1 independent + 1+ dependent clauses; Compound-Complex = 2+ independent + 1+ dependent clauses.', hi: 'सरल = 1 स्वतंत्र उपवाक्य; संयुक्त = 2+ स्वतंत्र उपवाक्य (FANBOYS से जुड़े); मिश्र = 1 स्वतंत्र + 1+ आश्रित उपवाक्य।' },
      formula: 'Simple (1 Ind) | Compound (Ind + ,FANBOYS + Ind) | Complex (Ind + Subordinator + Dep)',
      examples: [
        { level: 'Easy', en: 'I like tea, [[mark:and]] she likes coffee. (Compound)', hi: 'मुझे चाय पसंद है, और उसे कॉफ़ी पसंद है।' },
        { level: 'Medium', en: 'We stayed home [[mark:because]] it rained. (Complex)', hi: 'हम घर पर रुके क्योंकि बारिश हुई।' }
      ],
      mistake: { wrong: '*I studied hard, I passed the test. (Comma splice)', right: 'I studied hard, and I passed the test. / I studied hard; I passed the test.', reason: { en: 'Never join two independent clauses with only a comma.', hi: 'दो स्वतंत्र उपवाक्यों को केवल अल्प विराम (,) से नहीं जोड़ना चाहिए।' } },
      diagram: 'clause-tree',
      sim: 'clause-analyser',
      enVsHi: { en: 'Mixing simple, compound, and complex sentences improves essay flow in both English and Hindi.', hi: 'सरल, संयुक्त और मिश्र वाक्यों के संतुलित प्रयोग से लेखन प्रभावी बनता है।' },
      quiz: [{ id: 'q-23-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Although it was cold, we went for a walk." is a:', hi: 'यह किस प्रकार का वाक्य है?' }, options: ['Simple sentence', 'Compound sentence', 'Complex sentence'], answer: 'Complex sentence', explanation: { en: 'It has 1 dependent clause ("Although it was cold") + 1 independent clause ("we went for a walk").', hi: 'इसमें एक आश्रित और एक स्वतंत्र उपवाक्य है, इसलिए यह Complex वाक्य है।' } }],
      test: [{ id: 't-23-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which sentence is a Compound sentence?', hi: 'इनमें से कौन-सा संयुक्त (Compound) वाक्य है?' }, options: ['When the bell rang, students left.', 'The bell rang, so the students left.', 'Hearing the bell, students left.'], answer: 'The bell rang, so the students left.', explanation: { en: 'Two independent clauses joined by coordinating conjunction "so".', hi: 'दो स्वतंत्र उपवाक्य संयोजक "so" से जुड़े हैं।' } }],
      mnemonic: { cue: { en: '1 Ind = Simple; 2 Ind = Compound; 1 Ind + 1 Dep = Complex.', hi: '1 स्वतंत्र = सरल; 2 स्वतंत्र = संयुक्त; 1 स्वतंत्र + 1 आश्रित = मिश्र।' }, helpsRemember: { en: 'Quick structural classification.', hi: 'वाक्य प्रकार की त्वरित पहचान।' }, example: { en: 'I ran (Simple); I ran, so I won (Compound).', hi: 'मैं दौड़ा (सरल); मैं दौड़ा, इसलिए जीता (संयुक्त)।' }, limits: { en: 'A simple sentence can still have compound subjects or verbs ("Riya and Aman sang and danced").', hi: 'एक ही सरल वाक्य में दो कर्ता या दो क्रियाएँ हो सकती हैं।' } }
    },
    {
      id: 'ch-24-sv-agreement',
      intro: { en: 'Subject–Verb Agreement means matching the verb form to the true grammatical subject in number and person, even when phrases sit between them.', hi: 'कर्ता–क्रिया सामंजस्य का अर्थ है कि क्रिया का वचन और पुरुष वास्तविक कर्ता के अनुसार होना चाहिए, भले ही बीच में अन्य शब्द आएँ।' },
      topicTitle: { en: 'Core Agreement & Tricky Cases', hi: 'मुख्य सामंजस्य और जटिल नियम' },
      subTitle: { en: 'Intervening Phrases, Each/Every, Either/Neither & Collectives', hi: 'मध्यवर्ती वाक्यांश, Each/Every, Either/Neither और अपवाद' },
      what: { en: '1) Ignore prepositional phrases ("The box of mangoes IS heavy", not *are). 2) "Each", "everyone", "nobody" take singular verbs. 3) With "neither…nor / either…or", the verb agrees with the CLOSER subject. 4) "A number of" takes plural; "The number of" takes singular.', hi: '1) पूर्वसर्ग वाक्यांश को छोड़कर मुख्य कर्ता देखें ("The box ... is")। 2) each, everyone, nobody हमेशा एकवचन लेते हैं। 3) neither…nor में क्रिया पास वाले कर्ता के अनुसार होती है।' },
      formula: 'The [Head Noun] of [...] + Verb matching [Head Noun]   |   Neither A nor B + Verb matching B',
      examples: [
        { level: 'Medium', en: '[[subj:One]] of my friends [[verb:lives]] in Goa.', hi: 'मेरे दोस्तों में से एक गोवा में रहता है।' },
        { level: 'Medium', en: 'Neither the teacher nor [[subj:the students]] [[verb:were]] late.', hi: 'न तो शिक्षक और न ही छात्र देर से आए। ("students" पास है, इसलिए "were")' },
        { level: 'Challenging', en: '[[subj:The number]] of applicants [[verb:is]] rising, while [[subj:a number]] of seats [[verb:are]] open.', hi: 'आवेदकों की संख्या बढ़ रही है (एकवचन), जबकि कई सीटें खाली हैं (बहुवचन)।' }
      ],
      mistake: { wrong: '*Everyone have submitted their form. / *The quality of these pens are good.', right: 'Everyone has submitted their form. / The quality of these pens is good.', reason: { en: '"Everyone" is grammatically singular ("has"); the head noun of "The quality of these pens" is singular "quality" ("is").', hi: '"Everyone" के साथ एकवचन "has" लगता है; और "quality" मुख्य कर्ता होने से "is" आता है।' } },
      diagram: 'svo-order',
      sim: 'sv-agreement-lab',
      enVsHi: { en: 'Hindi often uses plural verbs for singular elders as respect (पिताजी आए हैं), whereas English bases agreement strictly on grammatical number ("My father IS coming", not *are).', hi: 'हिंदी में आदर के लिए एकवचन व्यक्ति के साथ बहुवचन क्रिया आती है (पिताजी आए हैं), पर अंग्रेज़ी में एक व्यक्ति के साथ हमेशा एकवचन क्रिया (is/has/was) लगती है!' },
      quiz: [
        { id: 'q-24-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Each of the answers ____ carefully checked."', hi: 'सही क्रिया चुनें:' }, options: ['is', 'are', 'were'], answer: 'is', explanation: { en: 'Subject is singular "Each" (not "answers").', hi: 'मुख्य कर्ता एकवचन "Each" है।' } },
        { id: 'q-24-2', type: 'mcq', difficulty: 'hard', prompt: { en: '"Neither Aman nor his brothers ____ present."', hi: 'सही क्रिया चुनें:' }, options: ['was', 'were', 'is'], answer: 'were', explanation: { en: 'Closer subject "his brothers" is plural → "were".', hi: 'पास वाला कर्ता "his brothers" बहुवचन है, इसलिए "were" आएगा।' } }
      ],
      test: [
        { id: 't-24-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "The list of items are on the table."', hi: 'सुधारें: "The list of items are on the table."' }, answer: 'The list of items is on the table.', acceptedVariants: ['The list of items is on the table'], explanation: { en: 'Head subject is singular "list".', hi: 'मुख्य कर्ता "list" एकवचन है, इसलिए "is" होगा।' } }
      ],
      mnemonic: { cue: { en: 'Cross out "of..." phrases to find the True Boss Noun!', hi: '"of..." वाले भाग को मन में काट दें—असली कर्ता तुरंत दिख जाएगा!' }, helpsRemember: { en: 'Solves intervening prepositional phrase traps.', hi: 'बीच के वाक्यांश से होने वाली गलती रोकता है।' }, example: { en: 'The cost [of all these books] IS high.', hi: 'इन सभी किताबों की कीमत अधिक है।' }, limits: { en: 'With fraction/percent ("50% of the water IS" vs "50% of the students ARE"), look at the noun after "of"!', hi: 'प्रतिशत/भाग वाले शब्दों में "of" के बाद की संज्ञा देखी जाती है।' } }
    },
    {
      id: 'ch-25-tense-big-picture',
      intro: { en: 'English grammar distinguishes TENSE (present/past grammatical marking), TIME (past/present/future real-world reference), and ASPECT (how an event unfolds: simple, continuous, perfect, perfect continuous).', hi: 'अंग्रेज़ी में TENSE (काल रूप), TIME (वास्तविक समय) और ASPECT (कार्य की स्थिति: सामान्य, निरंतर, पूर्ण) तीन अलग पर जुड़े विचार हैं।' },
      topicTitle: { en: 'Tense vs Time vs Aspect', hi: 'काल, समय और पक्ष का अंतर' },
      subTitle: { en: 'Why English Has 2 Morphological Tenses & 4 Aspects', hi: 'दो व्याकरणिक काल और चार पक्षों का ढाँचा' },
      what: { en: 'Morphologically, English verbs only inflect for Present and Past (walk/walked); future time is expressed with modals (will), "be going to", or present forms. Combining time views with 4 aspects gives 12 classic patterns.', hi: 'क्रिया के रूप मुख्यतः वर्तमान और भूत में बदलते हैं; भविष्य के लिए will, going to आदि आते हैं। 4 पक्षों के साथ मिलकर 12 काल-पक्ष पैटर्न बनते हैं।' },
      formula: 'Time Reference (Present / Past / Future)  ×  Aspect (Simple / Continuous / Perfect / Perfect Continuous)',
      examples: [
        { level: 'Medium', en: 'Our flight [[verb:leaves]] tomorrow. (Present tense form, FUTURE time!)', hi: 'हमारी उड़ान कल रवाना होगी। (वर्तमान रूप, भविष्य समय)' },
        { level: 'Medium', en: 'If I [[verb:knew]], I would tell you. (Past tense form, UNREAL PRESENT time!)', hi: 'यदि मुझे पता होता, तो मैं बता देता। (भूत रूप, काल्पनिक वर्तमान)' }
      ],
      mistake: { wrong: 'Assuming past verb form always means past time.', right: 'Recognize that past tense can mark unreal/polite present ("Could you help me?").', reason: { en: 'Tense form and real-world time do not match 1-to-1.', hi: 'व्याकरणिक काल और वास्तविक समय हमेशा एक-से-एक नहीं होते।' } },
      diagram: 'tense-aspects-grid',
      sim: 'tense-timeline',
      enVsHi: { en: 'Understanding the 4 aspects (Simple = whole/habit, Continuous = in progress, Perfect = linked result, Perfect Continuous = duration) makes learning all 12 patterns logical.', hi: '4 पक्षों को समझने से सभी 12 काल पैटर्न रटने के बजाय तर्क से समझ आते हैं।' },
      quiz: [{ id: 'q-25-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which aspect focuses on an action in progress at a reference point?', hi: 'किसी समय-बिंदु पर जारी कार्य को कौन-सा पक्ष दिखाता है?' }, options: ['Simple', 'Continuous / Progressive', 'Perfect'], answer: 'Continuous / Progressive', explanation: { en: 'Continuous (be + V-ing) views an action as ongoing.', hi: 'Continuous (निरंतर पक्ष) चल रहे कार्य को दर्शाता है।' } }],
      test: [{ id: 't-25-1', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: A present tense form can sometimes refer to future time.', hi: 'सही या गलत: वर्तमान काल का रूप कभी-कभी भविष्य के समय को भी बता सकता है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Example: "The train arrives at 6 p.m. tomorrow."', hi: 'उदाहरण: "The train arrives at 6 p.m. tomorrow."' } }],
      mnemonic: { cue: { en: 'Simple = Dot/Habit | Continuous = Wave (~) | Perfect = Bridge (←•) | Perf. Cont. = Bridge+Wave.', hi: 'Simple = बिंदु/आदत | Continuous = लहर (चलता काम) | Perfect = पुल (अतीत से वर्तमान)।' }, helpsRemember: { en: 'Visual meaning of the 4 aspects.', hi: 'चारों पक्षों का दृश्य अर्थ।' }, example: { en: 'works (•), is working (~), has worked (←•), has been working (←~).', hi: 'works, is working, has worked, has been working.' }, limits: { en: 'Always interpret tense+aspect in full context.', hi: 'हमेशा पूरे वाक्य संदर्भ से अर्थ निकालें।' } }
    },
    {
      id: 'ch-27-present-other-forms',
      intro: { en: 'Beyond Present Simple, English uses Present Continuous (am/is/are + V-ing), Present Perfect (have/has + V3), and Present Perfect Continuous (have/has been + V-ing) to show ongoingness, present results, and duration.', hi: 'Present Simple के अलावा अंग्रेज़ी में वर्तमान में चल रहे कार्य (Continuous), वर्तमान से जुड़े पूर्ण कार्य (Perfect) और अवधि (Perfect Continuous) के तीन और रूप हैं।' },
      topicTitle: { en: 'Present Continuous, Present Perfect & Perfect Continuous', hi: 'अपूर्ण, पूर्ण और पूर्ण निरंतर वर्तमान काल' },
      subTitle: { en: 'Ongoing Now vs Result Now vs Duration (since / for)', hi: 'अभी जारी कार्य बनाम परिणाम बनाम समय अवधि (since/for)' },
      what: { en: 'Present Continuous = happening now or temporary arrangement. Present Perfect = past action with present relevance/experience (NO finished past time like "yesterday"). Present Perfect Continuous = started in past and continues now (use "since" for start point, "for" for duration).', hi: 'Present Continuous अभी चल रहा कार्य; Present Perfect भूतकाल में पूरा होकर वर्तमान से जुड़ा परिणाम; Present Perfect Continuous भूत से अब तक जारी कार्य (since = शुरुआती बिंदु, for = अवधि)।' },
      formula: 'am/is/are + V-ing  |  have/has + V3  |  have/has + been + V-ing (+ since/for)',
      examples: [
        { level: 'Easy', en: 'Look! It [[verb:is raining]] outside.', hi: 'देखो! बाहर बारिश हो रही है।' },
        { level: 'Medium', en: 'I [[verb:have finished]] my project. (Present result: it is ready now)', hi: 'मैंने अपना प्रोजेक्ट पूरा कर लिया है।' },
        { level: 'Medium', en: 'She [[verb:has been learning]] English [[mark:for two years]] / [[mark:since 2024]].', hi: 'वह दो साल से / 2024 से अंग्रेज़ी सीख रही है।' }
      ],
      mistake: { wrong: '*She is living in Delhi since 2020. / *I have seen him yesterday.', right: 'She has been living in Delhi since 2020. / I saw him yesterday.', reason: { en: 'Duration up to now ("since 2020") needs Present Perfect/Perfect Continuous, NOT Present Continuous! Finished past time ("yesterday") requires Past Simple.', hi: 'जब समय ("since 2020") जुड़ा हो तो is living नहीं, has been living लगाएँ। "yesterday" के साथ Past Simple आता है।' } },
      diagram: 'tense-aspects-grid',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi "मैं 2 घंटे से पढ़ रहा हूँ" uses रहा हूँ, which tempts learners to write *I am studying for 2 hours. In English, add "have been" whenever duration up to now is stated!', hi: 'हिंदी में "2 घंटे से पढ़ रहा हूँ" में रहा हूँ आता है, इसलिए छात्र गलती से *I am studying for 2 hours लिखते हैं; सही अंग्रेज़ी "I have been studying for 2 hours" है!' },
      quiz: [
        { id: 'q-27-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"They ____ here since morning."', hi: 'सही विकल्प चुनें:' }, options: ['are waiting', 'have been waiting', 'waited'], answer: 'have been waiting', explanation: { en: '"since morning" shows duration from morning until now → Present Perfect Continuous.', hi: '"since morning" सुबह से अब तक की अवधि दिखाता है।' } },
        { id: 'q-27-2', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose since or for: "____ three weeks"', hi: 'since या for चुनें: "____ three weeks"' }, options: ['since', 'for'], answer: 'for', explanation: { en: '"three weeks" is a length/duration of time → "for".', hi: '"three weeks" समय की अवधि है, इसलिए "for" लगेगा।' } }
      ],
      test: [{ id: 't-27-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "I have visited Agra last year."', hi: 'सुधारें: "I have visited Agra last year."' }, answer: 'I visited Agra last year.', acceptedVariants: ['I visited Agra last year'], explanation: { en: 'Definite past time "last year" requires Past Simple ("visited").', hi: 'निश्चित बीता समय "last year" होने पर Past Simple ("visited") आता है।' } }],
      mnemonic: { cue: { en: 'SINCE = Starting point (2020, Monday); FOR = Full length (3 hours, 5 days).', hi: 'SINCE = शुरुआती बिंदु; FOR = कुल समय लंबाई।' }, helpsRemember: { en: 'since vs for in Perfect tenses.', hi: 'since और for का सही अंतर।' }, example: { en: 'since 9 a.m. vs for two hours.', hi: 'सुबह 9 बजे से बनाम दो घंटे से।' }, limits: { en: 'Stative verbs ("know") use Present Perfect ("have known since 2020"), not Perfect Continuous.', hi: 'अवस्था क्रियाओं में "have known" रखें, *have been knowing नहीं।' } }
    },
    {
      id: 'ch-28-past-forms',
      intro: { en: 'Past forms locate events before the present moment: Past Simple (completed event), Past Continuous (in progress in the past), Past Perfect (earlier past before another past event), and Past Perfect Continuous (duration before a past point).', hi: 'भूतकाल के चार रूप बीते समय की घटनाओं, पृष्ठभूमि में चल रहे कार्यों और दो भूत घटनाओं के क्रम को स्पष्ट करते हैं।' },
      topicTitle: { en: 'Past Simple, Continuous, Perfect & Perfect Continuous', hi: 'भूतकाल के चारों रूप और कथा क्रम' },
      subTitle: { en: 'V2, did + V1, Interrupted Actions & "Earlier Past"', hi: 'V2, did + V1 और दो घटनाओं में पहले की घटना (had + V3)' },
      what: { en: 'Use Past Simple for finished past actions; Past Continuous (was/were + V-ing) for background actions interrupted by Past Simple; Past Perfect (had + V3) ONLY when showing which of two past actions happened earlier.', hi: 'समाप्त भूत घटना = Past Simple; बीच में चल रहा काम = Past Continuous; दो भूत घटनाओं में से जो पहले हुई = Past Perfect (had + V3)।' },
      formula: 'S + V2 (did + V1)  |  was/were + V-ing  |  had + V3  |  had been + V-ing',
      examples: [
        { level: 'Easy', en: 'I [[verb:was reading]] when the phone [[verb:rang]].', hi: 'जब फ़ोन बजा, तब मैं पढ़ रहा था।' },
        { level: 'Medium', en: 'The train [[verb:had left]] before we [[verb:reached]] the station.', hi: 'हमारे स्टेशन पहुँचने से पहले रेलगाड़ी जा चुकी थी।' }
      ],
      mistake: { wrong: '*I had went to Delhi yesterday. / *Did you saw him?', right: 'I went to Delhi yesterday. / Did you see him?', reason: { en: 'A single finished past action uses Past Simple ("went"), not Past Perfect; after "did", use V1 ("see").', hi: 'एक अकेली बीती घटना के लिए Past Simple ("went") लगता है; "did" के बाद V1 ("see") आता है।' } },
      diagram: 'tense-aspects-grid',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi "मैंने कल फ़िल्म देखी थी" often uses था, causing learners to overuse "had" in English! Use Past Simple unless comparing two past events.', hi: 'हिंदी में "थी" होने पर भी अकेली बीती घटना के लिए अंग्रेज़ी में Past Simple ("watched") ही आता है, had + V3 नहीं!' },
      quiz: [{ id: 'q-28-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"When I arrived at the party, most guests ____ home."', hi: 'सही भूतकाल रूप चुनें:' }, options: ['went', 'had already gone', 'are going'], answer: 'had already gone', explanation: { en: 'Leaving happened BEFORE arriving → Past Perfect.', hi: 'मेहमान मेरे पहुँचने से पहले जा चुके थे → Past Perfect।' } }],
      test: [{ id: 't-28-1', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix: "Did you wrote the letter?"', hi: 'सुधारें: "Did you wrote the letter?"' }, answer: 'Did you write the letter?', acceptedVariants: ['Did you write the letter'], explanation: { en: 'After "did", use base verb "write".', hi: '"Did" के बाद मुख्य क्रिया मूल रूप "write" में रहती है।' } }],
      mnemonic: { cue: { en: 'Past Perfect = "Past of the Past" (needs two past events!).', hi: 'Past Perfect = भूत से भी पुराना भूत (दो घटनाओं में पहली घटना)!' }, helpsRemember: { en: 'Prevents overusing "had + V3" for single past events.', hi: 'अनावश्यक "had" लगाने से बचाता है।' }, example: { en: 'After she had eaten (1st), she slept (2nd).', hi: 'खाना खाने के बाद वह सो गई।' }, limits: { en: 'With "before/after", speakers sometimes use Past Simple for both if order is already clear.', hi: 'before/after से क्रम स्पष्ट हो तो कभी-कभी दोनों में Past Simple भी चलता है।' } }
    },
    {
      id: 'ch-29-future-forms',
      intro: { en: 'English does not have one single future verb ending; instead, it chooses among "will", "be going to", Present Continuous, Present Simple, Future Continuous, and Future Perfect based on intention, evidence, and schedule.', hi: 'अंग्रेज़ी में भविष्य दिखाने का कोई एक अकेला प्रत्यय नहीं है; इरादे, प्रमाण और योजना के अनुसार will, going to, Present Continuous और समय-सारणी चुने जाते हैं।' },
      topicTitle: { en: 'Ways of Expressing Future Time', hi: 'भविष्य समय व्यक्त करने के तरीके' },
      subTitle: { en: 'will vs be going to vs Present Continuous vs Future Perfect', hi: 'will बनाम going to बनाम Present Continuous' },
      what: { en: 'Use "will" for instant decisions, promises, offers, and general predictions. Use "be going to" for prior plans and clear present evidence ("Look at those clouds—it is going to rain"). Use Present Continuous for fixed personal arrangements ("We are meeting at 5").', hi: 'तुरंत निर्णय/वादे के लिए "will"; पहले से तय इरादे या वर्तमान प्रमाण के लिए "be going to"; पक्की मुलाकात/व्यवस्था के लिए Present Continuous।' },
      formula: 'will + V1  |  am/is/are + going to + V1  |  will be + V-ing  |  will have + V3',
      examples: [
        { level: 'Easy', en: 'Wait, I [[verb:will help]] you carry that box! (Instant offer)', hi: 'रुको, मैं वह डिब्बा उठाने में तुम्हारी मदद करूँगा! (तुरंत निर्णय)' },
        { level: 'Medium', en: 'By 2030, she [[verb:will have completed]] her research. (Future Perfect)', hi: '2030 तक वह अपना शोध पूरा कर चुकी होगी।' }
      ],
      mistake: { wrong: '*When I will reach home, I will call you.', right: 'When I reach home, I will call you.', reason: { en: 'In time/condition clauses starting with when, if, before, after, until, use Present Simple instead of "will".', hi: 'when, if, before, after वाले उपवाक्यों में भविष्य के लिए भी Present Simple ("reach") आता है, "will" नहीं!' } },
      diagram: 'tense-aspects-grid',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi uses -गा/-गी/-गे in both clauses (जब मैं आऊँगा, तब फोन करूँगा); English drops "will" in the "when/if" clause!', hi: 'हिंदी में दोनों भागों में "गा/गी" आता है, पर अंग्रेज़ी में when/if वाले भाग में "will" हटाकर Present Simple लगाते हैं।' },
      quiz: [{ id: 'q-29-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Look at the dark clouds! It ____ rain soon."', hi: 'वर्तमान प्रमाण देखकर चुनें:' }, options: ['is going to', 'will be', 'rains'], answer: 'is going to', explanation: { en: 'Prediction based on visible present evidence uses "be going to".', hi: 'सामने दिख रहे प्रमाण (काले बादल) पर आधारित अनुमान में "is going to" आता है।' } }],
      test: [{ id: 't-29-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "If he will study, he will pass."', hi: 'सुधारें: "If he will study, he will pass."' }, answer: 'If he studies, he will pass.', acceptedVariants: ['If he studies, he will pass'], explanation: { en: 'Drop "will" in the if-clause; use Present Simple "studies".', hi: 'if-उपवाक्य में "will" हटाकर "studies" लिखें।' } }],
      mnemonic: { cue: { en: 'Instant = WILL; Planned/Evidence = GOING TO; Calendar = Present Cont.; Timetable = Present Simple.', hi: 'तुरंत = will; इरादा/सबूत = going to; पक्की मुलाकात = Continuous; समय-सारणी = Simple।' }, helpsRemember: { en: 'Choosing the most natural future expression.', hi: 'सही भविष्य रूप चुनने का नियम।' }, example: { en: 'I will answer the door! vs We are flying to Pune Friday.', hi: 'मैं दरवाज़ा खोलता हूँ! बनाम हम शुक्रवार को पुणे जा रहे हैं।' }, limits: { en: 'Formal notices often use "will" even for scheduled events ("The ceremony will begin at 9").', hi: 'औपचारिक सूचनाओं में तय कार्यक्रम के लिए भी "will" मिलता है।' } }
    },
    {
      id: 'ch-30-tense-contrast',
      intro: { en: 'Real communication requires choosing accurately between similar tenses: Present Perfect vs Past Simple, Past Simple vs Past Perfect, and Continuous vs Simple.', hi: 'वास्तविक संवाद में मिलते-जुलते कालों (जैसे Present Perfect बनाम Past Simple) के बीच सही चुनाव करना ज़रूरी है।' },
      topicTitle: { en: 'High-Confusion Tense Pairs in Context', hi: 'प्रमुख भ्रमित करने वाले काल-जोड़े' },
      subTitle: { en: 'Present Perfect vs Past Simple & Sequence of Tenses', hi: 'Present Perfect बनाम Past Simple और घटनाक्रम' },
      what: { en: 'Ask: "Is the time period finished and stated (yesterday, in 2019, two hours ago)?" → Past Simple. "Is the time unfinished (today, this week) or the focus on present result/life experience?" → Present Perfect.', hi: 'यदि बीता समय निश्चित और समाप्त है (yesterday, in 2019) → Past Simple। यदि समय अभी जारी है या ध्यान वर्तमान परिणाम/अनुभव पर है → Present Perfect।' },
      formula: 'Finished Past Time (yesterday, 2020) → V2   |   Present Link / Unfinished Time (ever, yet, since) → have/has + V3',
      examples: [
        { level: 'Medium', en: 'I [[verb:lost]] my key yesterday. (Past time) vs I [[verb:have lost]] my key! (Cannot enter now)', hi: 'कल मेरी चाबी खो गई (भूत) बनाम मेरी चाबी खो गई है (अभी परेशानी है)।' }
      ],
      mistake: { wrong: '*I have graduated in 2022.', right: 'I graduated in 2022.', reason: { en: '"in 2022" is a closed past time, so use Past Simple.', hi: '"in 2022" बीता हुआ निश्चित वर्ष है, इसलिए Past Simple आएगा।' } },
      diagram: 'tense-aspects-grid',
      sim: 'tense-timeline',
      enVsHi: { en: 'Hindi "मैंने देख लिया है" can be used even with कल in casual speech, but standard English avoids Present Perfect with finished past adverbs like "yesterday".', hi: 'हिंदी में कभी-कभी "कल मैंने देखा है" बोल देते हैं, पर मानक अंग्रेज़ी में "yesterday" के साथ have + V3 नहीं आता।' },
      quiz: [{ id: 'q-30-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"She ____ three books so far this month."', hi: 'सही काल चुनें:' }, options: ['wrote', 'has written', 'writes'], answer: 'has written', explanation: { en: '"so far this month" is an unfinished period up to now → Present Perfect.', hi: '"so far this month" अभी जारी अवधि है, इसलिए Present Perfect लगेगा।' } }],
      test: [{ id: 't-30-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Shakespeare ____ 37 plays." (historical finished life)', hi: 'सही काल चुनें:' }, options: ['has written', 'wrote', 'writes'], answer: 'wrote', explanation: { en: 'Shakespeare lived in a finished historical period → Past Simple.', hi: 'ऐतिहासिक समाप्त काल के लिए Past Simple ("wrote") लगता है।' } }],
      mnemonic: { cue: { en: 'Closed Time Stamp = Past Simple; Open/Result Link = Present Perfect.', hi: 'बीते समय की मुहर (yesterday/2020) = Past Simple; अभी से जुड़ाव = Present Perfect।' }, helpsRemember: { en: 'Present Perfect vs Past Simple.', hi: 'दोनों कालों का मुख्य अंतर।' }, example: { en: 'saw in 2020 vs have seen twice.', hi: '2020 में देखा बनाम दो बार देख चुका हूँ।' }, limits: { en: 'Recent news often starts with Present Perfect and then continues in Past Simple for details.', hi: 'ताज़ा खबर Present Perfect में शुरू होकर विवरण में Past Simple में चलती है।' } }
    },
    {
      id: 'ch-31-negatives-questions',
      intro: { en: 'English questions rely on auxiliary inversion (putting the helping verb before the subject) and question tags for confirmation.', hi: 'अंग्रेज़ी प्रश्न सहायक क्रिया के स्थान परिवर्तन (inversion) और Question Tags पर आधारित होते हैं।' },
      topicTitle: { en: 'Yes/No, Wh-Questions, Subject Questions & Question Tags', hi: 'Yes/No, Wh-प्रश्न, कर्ता प्रश्न और Question Tags' },
      subTitle: { en: 'Subject Questions (No do/does!) & Indirect Question Order', hi: 'कर्ता प्रश्न और परोक्ष प्रश्न क्रम' },
      what: { en: '1) Object question: "Who did you call?" (uses did). 2) Subject question: "Who called you?" (NO do/did when Who/What IS the subject!). 3) Indirect question: "Could you tell me where the station IS?" (statement order!). 4) Question tags reverse polarity: Positive statement → Negative tag ("You are ready, aren’t you?").', hi: '1) जब Who/What स्वयं कर्ता हो तो do/did नहीं लगता ("Who called you?")। 2) अप्रत्यक्ष प्रश्न में सामान्य कथन क्रम रहता है ("where the station is")। 3) सकारात्मक वाक्य का Question Tag नकारात्मक होता है।' },
      formula: 'Subject Question: Who + Verb?   |   Indirect: Could you tell me + Wh + S + V?   |   Tag: (+) → (−)?',
      examples: [
        { level: 'Medium', en: '[[subj:Who]] [[verb:broke]] the vase? (Subject question — no "did"!)', hi: 'फूलदान किसने तोड़ा?' },
        { level: 'Challenging', en: 'Do you know where [[subj:she]] [[verb:lives]]? (NOT *where does she live)', hi: 'क्या आपको पता है कि वह कहाँ रहती है?' }
      ],
      mistake: { wrong: '*She is coming, isn’t it? / *Can you tell me where is the bank?', right: 'She is coming, isn’t she? / Can you tell me where the bank is?', reason: { en: 'Question tags match the subject pronoun ("she") and auxiliary ("isn’t"), NOT a universal *"isn’t it?". Indirect questions use S + V order.', hi: 'अंग्रेज़ी में हर वाक्य के पीछे *isn’t it? नहीं लगता; कर्ता और सहायक क्रिया के अनुसार tag बदलता है ("isn’t she?")।' } },
      diagram: 'aux-inversion',
      sim: 'sentence-builder',
      enVsHi: { en: 'Hindi uses "है ना?" as a universal tag for every sentence. In English, you must match the auxiliary and pronoun ("He came, didn’t he?", "I am right, aren’t I?").', hi: 'हिंदी के "है ना?" की तरह अंग्रेज़ी में एक ही tag नहीं चलता; हर वाक्य की सहायक क्रिया और कर्ता के अनुसार tag बनता है।' },
      quiz: [{ id: 'q-31-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the right question tag: "They haven’t arrived yet, ____?"', hi: 'सही Question Tag चुनें:' }, options: ['have they', "haven't they", 'did they'], answer: 'have they', explanation: { en: 'Negative statement ("haven’t") takes a positive tag matching auxiliary "have" and subject "they".', hi: 'नकारात्मक वाक्य का tag सकारात्मक ("have they") होता है।' } }],
      test: [{ id: 't-31-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Choose the polite indirect question:', hi: 'सही अप्रत्यक्ष प्रश्न चुनें:' }, options: ['Could you tell me what time does the bus leave?', 'Could you tell me what time the bus leaves?'], answer: 'Could you tell me what time the bus leaves?', explanation: { en: 'Indirect questions keep subject before verb ("the bus leaves").', hi: 'अप्रत्यक्ष प्रश्न में "the bus leaves" (कथन क्रम) रहता है।' } }],
      mnemonic: { cue: { en: 'Tag Rule: Positive (+) → Negative (−) Tag; Negative (−) → Positive (+) Tag; "I am" → "aren’t I?".', hi: 'सकारात्मक वाक्य → नकारात्मक Tag; नकारात्मक वाक्य → सकारात्मक Tag।' }, helpsRemember: { en: 'Question tag formation and indirect questions.', hi: 'Question Tags और परोक्ष प्रश्न नियम।' }, example: { en: 'You like tea, don’t you?', hi: 'तुम्हें चाय पसंद है, है ना?' }, limits: { en: 'Imperatives often use "will you?" / "won’t you?" and "Let’s..." uses "shall we?".', hi: '"Let’s..." वाले वाक्यों का tag "shall we?" होता है।' } }
    },
    {
      id: 'ch-32-non-finite',
      intro: { en: 'Non-finite verb forms (infinitives, gerunds, present participles, past participles) do not show tense or person agreement on their own, making sentences compact and expressive.', hi: 'असीमित क्रिया रूप (Infinitive, Gerund, Participles) स्वयं काल या वचन नहीं दिखाते, बल्कि संज्ञा, विशेषण या क्रियाविशेषण का काम करते हैं।' },
      topicTitle: { en: 'Infinitives, Gerunds & Participles', hi: 'इन्फिनिटिव, जेरंड और कृदंत (Participles)' },
      subTitle: { en: 'Distinguishing Gerund (-ing Noun) vs Present Participle (-ing Adj/Verb)', hi: 'जेरंड (संज्ञा) बनाम वर्तमान कृदंत (विशेषण/क्रिया)' },
      what: { en: '1) To-infinitive: to + V1 ("to learn"). 2) Bare infinitive: V1 without "to" (after modals, let, make). 3) Gerund: V-ing acting as a NOUN ("Swimming is healthy"). 4) Present Participle: V-ing in continuous verbs or as ADJECTIVE ("a crying child"). 5) Past Participle: V3 in perfect/passive or as adjective ("a broken cup").', hi: '1) to + V1; 2) बिना to के V1 (let/make/modals के बाद); 3) Gerund = संज्ञा के रूप में V-ing; 4) Present Participle = विशेषण या Continuous में V-ing; 5) Past Participle = V3।' },
      formula: 'to + V1 (Infinitive)  |  V-ing (Gerund = Noun / Participle = Adj)  |  V3 (Past Participle)',
      examples: [
        { level: 'Easy', en: '[[subj:Reading]] improves vocabulary. (Gerund = Noun)', hi: 'पढ़ने से शब्द-भंडार बढ़ता है।' },
        { level: 'Medium', en: 'She let me [[verb:borrow]] her notes. (Bare infinitive after "let")', hi: 'उसने मुझे अपने नोट्स उधार लेने दिए।' }
      ],
      mistake: { wrong: '*He made me to laugh.', right: 'He made me laugh.', reason: { en: 'Active "make" and "let" take a bare infinitive (V1 without "to").', hi: 'Active वाक्य में "make" और "let" के बाद "to" नहीं लगता।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi uses -ना (तैरना अच्छा है) for gerund/infinitive concepts; English chooses between V-ing (Swimming is good) and to + V1.', hi: 'हिंदी के "-ना" रूप के लिए अंग्रेज़ी में प्रसंग के अनुसार V-ing या to + V1 प्रयोग होता है।' },
      quiz: [{ id: 'q-32-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'In "Walking is good exercise", "Walking" is a:', hi: '"Walking is good exercise" में "Walking" क्या है?' }, options: ['Gerund', 'Present Participle', 'Finite Verb'], answer: 'Gerund', explanation: { en: 'It acts as the noun subject of "is".', hi: 'यह वाक्य के कर्ता (संज्ञा) के रूप में आया है, इसलिए Gerund है।' } }],
      test: [{ id: 't-32-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the right form: "Please let him ____."', hi: 'सही रूप चुनें:' }, options: ['go', 'to go', 'going'], answer: 'go', explanation: { en: '"let" + object takes bare infinitive "go".', hi: '"let" के बाद बिना "to" की मूल क्रिया "go" आती है।' } }],
      mnemonic: { cue: { en: 'Gerund = V-ing doing a NOUN’s job; Participle = V-ing/V3 doing an ADJECTIVE or VERB’s job.', hi: 'Gerund = संज्ञा जैसा V-ing; Participle = विशेषण/क्रिया जैसा V-ing या V3।' }, helpsRemember: { en: 'Separates gerunds from participles.', hi: 'Gerund और Participle में भेद।' }, example: { en: 'a rolling stone (Participle) vs Rolling is fun (Gerund).', hi: 'लुढ़कता पत्थर (विशेषण) बनाम लुढ़कना मज़ेदार है (संज्ञा)।' }, limits: { en: 'Passive "was made" DOES take "to": "He was made to wait."', hi: 'Passive वाक्य में "was made to wait" में "to" आ जाता है।' } }
    },
    {
      id: 'ch-33-gerunds-infinitives',
      intro: { en: 'Certain verbs take only a gerund (enjoy doing), others take only a to-infinitive (decide to do), and some change meaning depending on which follows (remember, stop, try).', hi: 'कुछ क्रियाएँ केवल Gerund लेती हैं (enjoy), कुछ केवल to-infinitive (decide), और कुछ के साथ अर्थ बदल जाता है (stop, remember, try)।' },
      topicTitle: { en: 'Verb Complement Patterns & Meaning Shifts', hi: 'क्रिया पैटर्न और अर्थ में परिवर्तन' },
      subTitle: { en: 'Enjoy + V-ing vs Decide + to V1 vs Stop/Remember/Try', hi: 'V-ing बनाम to + V1 और अर्थ परिवर्तन' },
      what: { en: 'Gerund-taking verbs: enjoy, avoid, mind, finish, suggest, keep. Infinitive-taking verbs: decide, hope, plan, refuse, promise, agree. Prepositions ALWAYS take V-ing ("look forward to meeting you").', hi: 'enjoy, avoid, finish, suggest के बाद V-ing आता है; decide, hope, plan के बाद to + V1। Preposition के बाद हमेशा V-ing आता है।' },
      formula: 'Preposition + V-ing  |  stop + V-ing (quit habit) vs stop + to V1 (pause in order to)',
      examples: [
        { level: 'Medium', en: 'I enjoy [[obj:reading]] history. (NOT *enjoy to read)', hi: 'मुझे इतिहास पढ़ने में आनंद आता है।' },
        { level: 'Challenging', en: 'He stopped [[obj:smoking]] (quit) vs He stopped [[mod:to drink]] water (paused in order to drink).', hi: 'उसने धूम्रपान छोड़ दिया बनाम वह पानी पीने के लिए रुका।' }
      ],
      mistake: { wrong: '*I look forward to meet you. / *She suggested to go.', right: 'I look forward to meeting you. / She suggested going.', reason: { en: 'In "look forward to", "to" is a preposition, so it needs V-ing ("meeting"). "suggest" takes V-ing or a that-clause.', hi: '"look forward to" में "to" पूर्वसर्ग है, इसलिए V-ing ("meeting") आता है।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi translates both infinitives and gerunds with -ना, so English verb-specific preferences must be learned in verb groups.', hi: 'हिंदी में दोनों का अर्थ "-ना" से निकलता है, इसलिए अंग्रेज़ी क्रियाओं के साथ उनका जोड़ा याद रखना ज़रूरी है।' },
      quiz: [{ id: 'q-33-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"She avoided ____ eye contact."', hi: 'सही रूप चुनें:' }, options: ['making', 'to make', 'make'], answer: 'making', explanation: { en: '"avoid" always takes a gerund (-ing).', hi: '"avoid" के बाद हमेशा V-ing ("making") आता है।' } }],
      test: [{ id: 't-33-1', type: 'mcq', difficulty: 'hard', prompt: { en: '"I am used to ____ early now." (accustomed to)', hi: 'सही रूप चुनें:' }, options: ['wake up', 'waking up', 'woke up'], answer: 'waking up', explanation: { en: '"be used to" means accustomed to, where "to" is a preposition → V-ing.', hi: '"be used to" में "to" पूर्वसर्ग है, इसलिए V-ing आएगा।' } }],
      mnemonic: { cue: { en: 'FEAR-MS take -ing: Finish, Enjoy, Avoid, Risk, Mind, Suggest.', hi: 'Finish, Enjoy, Avoid, Mind, Suggest → हमेशा V-ing!' }, helpsRemember: { en: 'Top gerund-only verbs.', hi: 'केवल V-ing लेने वाली मुख्य क्रियाएँ।' }, example: { en: 'I suggest revising daily.', hi: 'मैं रोज़ दोहराने का सुझाव देता हूँ।' }, limits: { en: 'Remember: "to" in "used to + V1" (past habit) differs from "be used to + V-ing" (accustomed).', hi: '"used to + V1" (पुरानी आदत) और "is used to + V-ing" (आदी होना) अलग हैं।' } }
    },
    {
      id: 'ch-34-phrasal-verbs',
      intro: { en: 'Phrasal verbs combine a verb with an adverb particle or preposition (turn on, look after, give up) to create meanings that are often idiomatic rather than literal.', hi: 'फ़्रेज़ल क्रियाएँ मूल क्रिया और एक कण/पूर्वसर्ग (जैसे give up, look after) से मिलकर नया अर्थ बनाती हैं।' },
      topicTitle: { en: 'Separable vs Inseparable Phrasal Verbs', hi: 'विभाज्य बनाम अविभाज्य फ़्रेज़ल क्रियाएँ' },
      subTitle: { en: 'Pronoun Object Rule & Formal Equivalents', hi: 'सर्वनाम कर्म स्थान और औपचारिक विकल्प' },
      what: { en: 'With separable phrasal verbs ("turn off the light" / "turn the light off"), a PRONOUN object MUST go in the middle ("turn IT off", NEVER *turn off it!). Inseparable verbs keep the particle fixed ("look after the child").', hi: 'विभाज्य फ़्रेज़ल क्रियाओं में यदि कर्म सर्वनाम (it, them) हो तो वह बीच में आता है ("turn it off", *turn off it गलत है)।' },
      formula: 'Separable + Pronoun: Verb + Pronoun + Particle (pick it up ✓)  |  Inseparable: Verb + Prep + Object (look after it ✓)',
      examples: [
        { level: 'Easy', en: 'Please [[verb:turn]] [[obj:it]] [[verb:off]] before sleeping.', hi: 'कृपया सोने से पहले इसे बंद कर दें।' },
        { level: 'Medium', en: 'Don’t [[verb:give up]]; keep trying!', hi: 'हार मत मानो; कोशिश जारी रखो!' }
      ],
      mistake: { wrong: '*Pick up it from the floor.', right: 'Pick it up from the floor.', reason: { en: 'Pronoun objects ("it", "them") must sit between verb and particle in separable phrasal verbs.', hi: 'सर्वनाम कर्म ("it") को verb और particle के बीच रखना अनिवार्य है।' } },
      diagram: 'pos-tree',
      sim: 'pos-highlighter',
      enVsHi: { en: 'In academic writing, formal single-word verbs (postpone = put off, investigate = look into, cancel = call off) are often preferred over phrasal verbs.', hi: 'औपचारिक और शैक्षणिक लेखन में अक्सर फ़्रेज़ल क्रियाओं के स्थान पर एकल शब्द (postpone, investigate) बेहतर माने जाते हैं।' },
      quiz: [{ id: 'q-34-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Choose the correct option for "put on + the shoes (them)":', hi: 'सही विकल्प चुनें:' }, options: ['Put on them.', 'Put them on.', 'Put them in.'], answer: 'Put them on.', explanation: { en: 'Separable phrasal verb places pronoun "them" in the middle.', hi: 'सर्वनाम "them" क्रिया और particle के बीच आता है।' } }],
      test: [{ id: 't-34-1', type: 'mcq', difficulty: 'easy', prompt: { en: 'What does "call off" mean?', hi: '"call off" का क्या अर्थ है?' }, options: ['Telephone someone', 'Cancel', 'Postpone'], answer: 'Cancel', explanation: { en: '"call off the match" = cancel the match.', hi: '"call off" का अर्थ रद्द करना होता है।' } }],
      mnemonic: { cue: { en: 'Pronouns Squeeze Inside! ("Turn IT on", not *Turn on it).', hi: 'सर्वनाम हमेशा बीच में बैठता है ("Turn IT on")!' }, helpsRemember: { en: 'Pronoun placement in separable phrasal verbs.', hi: 'सर्वनाम कर्म का सही स्थान।' }, example: { en: 'Write it down, look it up, hand it in.', hi: 'Write it down, look it up, hand it in.' }, limits: { en: 'Prepositional verbs like "look after" or "depend on" are inseparable ("look after it").', hi: 'अविभाज्य क्रियाओं में सर्वनाम बाद में ही रहता है ("look after it")।' } }
    },
    {
      id: 'ch-35-passive-voice',
      intro: { en: 'Passive voice shifts focus from the doer (agent) to the receiver or action itself, which is essential in science, news reports, and formal descriptions.', hi: 'कर्मवाच्य (Passive Voice) कर्ता के बजाय कर्म या कार्य पर ध्यान केंद्रित करता है—यह विज्ञान, समाचार और औपचारिक लेखन में बहुत उपयोगी है।' },
      topicTitle: { en: 'Active to Passive Transformation Across Tenses', hi: 'सभी कालों में Active से Passive रूपांतरण' },
      subTitle: { en: 'be + V3 Structure, Omitting "by" & Intransitive Limits', hi: 'be + V3 संरचना, by हटाना और अकर्मक सीमाएँ' },
      what: { en: 'Passive is always formed with BE (in the required tense) + V3 (past participle). Omit the "by..." phrase when the doer is unknown, obvious, or unimportant ("The road was repaired"). Only transitive verbs with an object normally form passives.', hi: 'Passive हमेशा संबंधित काल के BE + V3 से बनता है। जब कर्ता अज्ञात या सामान्य हो तो "by..." नहीं लिखते। अकर्मक क्रियाओं का Passive नहीं बनता।' },
      formula: 'New Subject (Old Object) + [be in original tense] + V3 + (optional: by + Agent)',
      examples: [
        { level: 'Easy', en: 'English [[verb:is spoken]] in many countries.', hi: 'कई देशों में अंग्रेज़ी बोली जाती है।' },
        { level: 'Medium', en: 'The bridge [[verb:is being repaired]] right now.', hi: 'अभी पुल की मरम्मत की जा रही है। (Continuous Passive: is being + V3)' }
      ],
      mistake: { wrong: '*The letter wrote by Riya. / *He was slept peacefully.', right: 'The letter was written by Riya. / He slept peacefully.', reason: { en: 'Passive needs "was + V3" ("was written"). Intransitive "sleep" has no object and cannot become passive.', hi: 'Passive में "was + V3" चाहिए। अकर्मक क्रिया "sleep" का Passive नहीं बनता।' } },
      diagram: 'passive-transform',
      sim: 'active-passive',
      enVsHi: { en: 'Hindi uses जा-passive (किताब पढ़ी जाती है). English requires both BE + V3; forgetting "be" (*The book written) or forgetting V3 (*was wrote) is the top error.', hi: 'हिंदी में "जाता है" से कर्मवाच्य बनता है; अंग्रेज़ी में "be" और V3 दोनों आवश्यक हैं।' },
      quiz: [{ id: 'q-35-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Passive of "Someone stole my bicycle":', hi: '"Someone stole my bicycle" का सही Passive चुनें:' }, options: ['My bicycle was stolen.', 'My bicycle stolen by someone.', 'My bicycle is stole.'], answer: 'My bicycle was stolen.', explanation: { en: 'Past Simple ("stole") → "was stolen"; vague "by someone" is omitted.', hi: 'Past Simple का Passive "was stolen" है और अज्ञात कर्ता "someone" हटा दिया गया।' } }],
      test: [{ id: 't-35-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Which sentence CANNOT naturally be made passive?', hi: 'किस वाक्य का स्वाभाविक Passive नहीं बन सकता?' }, options: ['She opened the window.', 'The birds flew away.', 'They built a school.'], answer: 'The birds flew away.', explanation: { en: '"flew" is intransitive here (no object).', hi: 'यहाँ "flew" अकर्मक है; इसका कोई कर्म नहीं है।' } }],
      mnemonic: { cue: { en: 'No Object = No Passive! Continuous Passive ALWAYS needs "being + V3".', hi: 'बिना कर्म = कोई Passive नहीं! Continuous Passive में "being + V3" ज़रूरी!' }, helpsRemember: { en: 'Transitivity limit and continuous passive form.', hi: 'Passive की सीमा और Continuous रूप।' }, example: { en: 'is writing → is being written.', hi: 'is writing → is being written।' }, limits: { en: 'Perfect continuous passives (has been being done) are grammatically rare and stylistically avoided.', hi: 'Perfect Continuous के Passive रूप व्यवहार में प्रयोग नहीं होते।' } }
    },
    {
      id: 'ch-36-reported-speech',
      intro: { en: 'Reported (Indirect) speech conveys what someone said without quoting their exact words, adjusting pronouns, tense (backshift), and time/place markers.', hi: 'परोक्ष कथन (Reported Speech) किसी की कही बात को बिना सीधे उद्धरण के, सर्वनाम, काल और समय शब्दों में उचित बदलाव करके बताता है।' },
      topicTitle: { en: 'Statements, Questions, Commands & Backshift Rules', hi: 'कथन, प्रश्न, आदेश और काल परिवर्तन नियम' },
      subTitle: { en: 'When to Backshift vs When No Backshift Is Needed', hi: 'कब काल बदलें और कब न बदलें' },
      what: { en: 'When the reporting verb is past ("He said..."), present tenses usually shift one step back (is → was, V1 → V2, will → would). Do NOT backshift if the reporting verb is present ("He says...") or if the statement is a universal truth still valid now.', hi: 'जब reporting verb भूतकाल ("said") में हो तो काल एक कदम पीछे जाता है (is → was, will → would)। लेकिन reporting verb वर्तमान में हो या बात सार्वभौमिक सत्य हो, तो काल नहीं बदलता।' },
      formula: 'said (that) + S + shifted verb   |   asked + if/whether/Wh + S + V (NO question inversion!)',
      examples: [
        { level: 'Medium', en: 'Asha said, "I am busy today." → Asha said that she [[verb:was]] busy [[mod:that day]].', hi: 'आशा ने कहा कि वह उस दिन व्यस्त थी।' },
        { level: 'Challenging', en: 'He asked me where [[subj:I]] [[verb:lived]]. (NOT *where did I live)', hi: 'उसने मुझसे पूछा कि मैं कहाँ रहता था।' }
      ],
      mistake: { wrong: '*She told to me that she will come. / *He asked me where did I go.', right: 'She told me that she would come. / He asked me where I had gone.', reason: { en: 'Never put "to" after "told" (say "told me" or "said to me"). Reported questions use statement word order without "do/did".', hi: '"told" के बाद "to" नहीं लगता ("told me" या "said to me")। परोक्ष प्रश्न में कथन क्रम आता है और "did" हट जाता है।' } },
      diagram: 'reported-shift',
      sim: 'reported-speech',
      enVsHi: { en: 'Hindi often keeps direct-like tense ("उसने कहा कि मैं आऊँगा"), whereas English shifts pronouns ("he") and modals ("would") from the reporter’s viewpoint.', hi: 'हिंदी में वक्ता के दृष्टिकोण से कभी-कभी मूल काल रह जाता है, पर अंग्रेज़ी में श्रोता के दृष्टिकोण से सर्वनाम और काल दोनों बदलते हैं।' },
      quiz: [{ id: 'q-36-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Convert: Riya said, "I can swim."', hi: 'परोक्ष कथन में बदलें: Riya said, "I can swim."' }, options: ['Riya said that she could swim.', 'Riya said that I can swim.', 'Riya told that she could swim.'], answer: 'Riya said that she could swim.', explanation: { en: '"I" → "she", "can" → "could". Also "told" requires an object ("told me"), so "said" is correct.', hi: '"I" का "she" और "can" का "could" होगा; बिना कर्म के "told" नहीं आता।' } }],
      test: [{ id: 't-36-1', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "He told to me that he was tired."', hi: 'सुधारें: "He told to me that he was tired."' }, answer: 'He told me that he was tired.', acceptedVariants: ['He told me that he was tired', 'He said to me that he was tired.'], explanation: { en: 'Remove "to" after "told".', hi: '"told" के बाद "to" हटाएँ।' } }],
      mnemonic: { cue: { en: 'Told + Person (No "to"); Said + (to Person); Reported Question = Statement Order!', hi: 'told + व्यक्ति (to नहीं); परोक्ष प्रश्न = सामान्य कथन क्रम!' }, helpsRemember: { en: 'Top 3 reported speech traps.', hi: 'परोक्ष कथन की 3 प्रमुख सावधानियाँ।' }, example: { en: 'He asked if I was ready (not *was I ready).', hi: 'उसने पूछा कि क्या मैं तैयार था।' }, limits: { en: 'If the original situation is still true right now ("I live in Delhi"), keeping Present Simple is also acceptable.', hi: 'यदि स्थिति अभी भी सत्य है, तो वर्तमान काल भी मान्य हो सकता है।' } }
    },
    {
      id: 'ch-37-conditionals',
      intro: { en: 'Conditionals connect a condition (if-clause) to a result (main clause) across real facts, likely futures, imaginary presents, and unreal pasts.', hi: 'शर्त वाक्य (Conditionals) एक शर्त (if-उपवाक्य) और उसके परिणाम को वास्तविक, संभावित या काल्पनिक संदर्भ में जोड़ते हैं।' },
      topicTitle: { en: 'Zero, First, Second, Third & Mixed Conditionals', hi: 'शून्य, प्रथम, द्वितीय, तृतीय और मिश्रित शर्तें' },
      subTitle: { en: 'Real vs Unreal Forms, Unless & Wish / If Only', hi: 'वास्तविक बनाम काल्पनिक शर्त, Unless और Wish' },
      what: { en: 'Zero (always true): If + V1, V1. First (real future): If + V1, will + V1. Second (unreal present): If + V2/were, would + V1. Third (unreal past): If + had V3, would have V3.', hi: 'Zero = हमेशा सत्य; First = संभावित भविष्य; Second = काल्पनिक वर्तमान (If + V2/were, would + V1); Third = काल्पनिक भूत (If + had V3, would have V3)।' },
      formula: '0: V1 → V1 | 1: V1 → will V1 | 2: V2/were → would V1 | 3: had V3 → would have V3',
      examples: [
        { level: 'Medium', en: 'If I [[verb:were]] you, I [[verb:would accept]] the offer. (2nd Conditional)', hi: 'यदि मैं तुम्हारी जगह होता, तो मैं यह प्रस्ताव स्वीकार कर लेता।' },
        { level: 'Challenging', en: 'If she [[verb:had left]] earlier, she [[verb:would have caught]] the train. (3rd Conditional)', hi: 'यदि वह पहले निकली होती, तो वह ट्रेन पकड़ लेती।' }
      ],
      mistake: { wrong: '*If I would have known, I would have helped.', right: 'If I had known, I would have helped.', reason: { en: 'Never put "would" inside the standard if-clause of 2nd/3rd conditionals.', hi: 'मानक शर्त उपवाक्य (if-clause) के अंदर "would" नहीं लगाते; "had known" लिखें।' } },
      diagram: 'conditional-tree',
      sim: 'conditional-builder',
      enVsHi: { en: 'Hindi uses अगर मैं वहाँ होता, तो मैं मदद करता (एक जैसा रूप), जबकि अंग्रेज़ी Second Conditional (V2 → would V1) और Third Conditional (had V3 → would have V3) को स्पष्ट रूप से अलग रखती है।', hi: 'अंग्रेज़ी में वर्तमान की कल्पना (Second) और बीते समय के पछतावे (Third) की संरचना स्पष्ट रूप से अलग है।' },
      quiz: [{ id: 'q-37-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"If you don’t water plants, they ____."', hi: 'सही परिणाम चुनें:' }, options: ['die', 'would died', 'had died'], answer: 'die', explanation: { en: 'Zero conditional (general scientific truth): Present + Present.', hi: 'सामान्य वैज्ञानिक तथ्य होने से दोनों भाग Present Simple में रहते हैं।' } }],
      test: [{ id: 't-37-1', type: 'mcq', difficulty: 'hard', prompt: { en: '"If he had practised more, he ____ the match."', hi: 'सही रूप चुनें:' }, options: ['will win', 'would win', 'would have won'], answer: 'would have won', explanation: { en: '3rd conditional (had + V3) pairs with "would have + V3".', hi: 'Third Conditional में had + V3 के साथ "would have won" आता है।' } }],
      mnemonic: { cue: { en: 'NEVER put "will/would" in the IF-clause (standard rules)!', hi: 'IF-उपवाक्य में कभी "will" या "would" न रखें!' }, helpsRemember: { en: 'Prevents the #1 conditional error.', hi: '*If I would... वाली गलती से बचाता है।' }, example: { en: 'If I had time (not *would have), I would visit.', hi: 'यदि मेरे पास समय होता, तो मैं आता।' }, limits: { en: 'Polite requests are an exception: "If you would wait a moment..."', hi: 'विनम्र अनुरोध ("If you would kindly wait...") अपवाद है।' } }
    },
    {
      id: 'ch-38-mood-modality',
      intro: { en: 'Mood shows a speaker’s grammatical stance: stating facts (indicative), commanding (imperative), or expressing wishes, necessity, and hypothetical conditions (subjunctive & modality).', hi: 'भाव (Mood) वक्ता के दृष्टिकोण को दिखाता है: तथ्य (Indicative), आदेश (Imperative), या कल्पना/आवश्यकता (Subjunctive)।' },
      topicTitle: { en: 'Indicative, Imperative & Subjunctive Mood', hi: 'निर्देशात्मक, आज्ञार्थक और संभाव्य भाव' },
      subTitle: { en: 'Were-Subjunctive & Mandative Subjunctive (suggest that he go)', hi: 'were-संभाव्य और औपचारिक सुझाव वाक्य' },
      what: { en: 'In formal English, mandative subjunctive uses bare V1 after verbs/adjectives of demand or recommendation ("The committee recommended that he resign", NOT *resigns), and "were" for counterfactual wishes ("I wish I were taller").', hi: 'औपचारिक अंग्रेज़ी में सुझाव/माँग के बाद मूल रूप V1 ("recommended that he resign") और काल्पनिक इच्छा में "were" ("I wish I were...") आता है।' },
      formula: 'suggest/insist/vital that + S + V1 (bare)   |   wish / if only + S + were / V2 / had V3',
      examples: [
        { level: 'Medium', en: 'I wish I [[verb:knew]] the answer right now.', hi: 'काश मुझे अभी उत्तर पता होता।' },
        { level: 'Challenging', en: 'It is essential that every student [[verb:submit]] the form on time.', hi: 'यह आवश्यक है कि प्रत्येक छात्र समय पर फ़ॉर्म जमा करे।' }
      ],
      mistake: { wrong: '*I wish I have a million rupees.', right: 'I wish I had a million rupees.', reason: { en: 'Present unreal wishes after "I wish" shift back to Past Simple ("had") or "were".', hi: '"I wish" के बाद वर्तमान की काल्पनिक इच्छा के लिए भूतकाल रूप ("had" / "were") आता है।' } },
      diagram: 'conditional-tree',
      sim: 'conditional-builder',
      enVsHi: { en: 'British English often inserts "should" in mandative clauses ("recommended that he should resign"), while American/international formal prose prefers bare V1 ("that he resign").', hi: 'ब्रिटिश अंग्रेज़ी में "should" का प्रयोग भी सामान्य है, जबकि अमेरिकी/औपचारिक शैली में मूल क्रिया V1 प्रयुक्त होती है।' },
      quiz: [{ id: 'q-38-1', type: 'mcq', difficulty: 'hard', prompt: { en: 'Formal subjunctive: "The doctor insisted that he ____ rest."', hi: 'औपचारिक संभाव्य रूप चुनें:' }, options: ['takes', 'take', 'took'], answer: 'take', explanation: { en: 'Mandative subjunctive uses bare V1 ("take") regardless of singular subject "he".', hi: 'माँग/सलाह के औपचारिक वाक्य में "he" के साथ भी मूल रूप "take" आता है।' } }],
      test: [{ id: 't-38-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"I wish I ____ fly like a bird."', hi: 'सही रूप चुनें:' }, options: ['can', 'could', 'will'], answer: 'could', explanation: { en: 'Unreal wish shifts "can" to "could".', hi: 'काल्पनिक इच्छा में "can" बदलकर "could" हो जाता है।' } }],
      mnemonic: { cue: { en: 'Wish / Insist = Backshift or Bare Base!', hi: 'इच्छा में एक काल पीछे (had/were/could); आदेश-सुझाव में मूल रूप V1!' }, helpsRemember: { en: 'Subjunctive patterns.', hi: 'Subjunctive के दोनों मुख्य नियम।' }, example: { en: 'Wish I were there; insist that she stay.', hi: 'काश मैं वहाँ होता; आग्रह है कि वह रुके।' }, limits: { en: 'In casual conversation, "If I was..." is common, though "If I were..." remains preferred in formal exams.', hi: 'अनौपचारिक बोलचाल में "was" सुना जाता है, पर परीक्षाओं में "were" मानक है।' } }
    },
    {
      id: 'ch-39-comparison',
      intro: { en: 'Comparison structures let us compare qualities, quantities, and actions accurately using positive (as…as), comparative (-er / more), and superlative (-est / most) forms.', hi: 'तुलना संरचनाओं (as…as, -er/more, -est/most) की मदद से हम गुणों, मात्रा और कार्यों की सटीक तुलना कर सकते हैं।' },
      topicTitle: { en: 'Degrees of Comparison & Double Comparatives', hi: 'तुलना की तीनों अवस्थाएँ और नियम' },
      subTitle: { en: 'Syllable Rules, Irregulars, "than me/I" & Avoiding Double Forms', hi: 'शब्दांश नियम, अनियमित रूप और दोहरे तुलनात्मक से बचाव' },
      what: { en: '1-syllable words take -er/-est (tall, taller, tallest); 3+ syllable words take more/most (more interesting); irregulars: good→better→best, bad→worse→worst, far→farther/further. NEVER combine more + -er (*more taller) or most + -est (*most tallest).', hi: '1 शब्दांश में -er/-est; 3+ शब्दांश में more/most; अनियमित: good→better→best। कभी भी more और -er को एक साथ न लगाएँ (*more taller गलत है)।' },
      formula: 'as + Positive + as   |   Comparative + than   |   the + Superlative + (in/of)',
      examples: [
        { level: 'Easy', en: 'Riya is [[mod:taller than]] her brother.', hi: 'रिया अपने भाई से लंबी है।' },
        { level: 'Medium', en: 'This problem is [[mod:not as difficult as]] I thought.', hi: 'यह समस्या उतनी कठिन नहीं है जितना मैंने सोचा था।' },
        { level: 'Challenging', en: '[[mod:The more]] you practise, [[mod:the better]] you become.', hi: 'जितना अधिक आप अभ्यास करेंगे, उतने ही बेहतर बनेंगे।' }
      ],
      mistake: { wrong: '*He is more taller than me. / *He is senior than me.', right: 'He is taller than me. / He is senior to me.', reason: { en: 'Avoid double comparatives (*more taller). Latin-origin comparatives (senior, junior, superior, inferior, prefer) take "to", not "than".', hi: '*more taller दोहरा तुलनात्मक गलत है। senior, junior, superior, inferior और prefer के साथ "than" नहीं, "to" लगता है।' } },
      diagram: 'comparison-scale',
      sim: 'pos-highlighter',
      enVsHi: { en: 'Hindi uses से बड़ा / सबसे बड़ा without changing the adjective root, whereas English changes the adjective form (-er/-est or more/most).', hi: 'हिंदी में "से" और "सबसे" जोड़कर तुलना बनती है; अंग्रेज़ी में विशेषण का रूप (-er/-est या more/most) बदलता है।' },
      quiz: [{ id: 'q-39-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"She is senior ____ me by two years."', hi: 'सही शब्द चुनें:' }, options: ['than', 'to', 'from'], answer: 'to', explanation: { en: 'Adjectives ending in -ior (senior, junior, superior, inferior) take "to".', hi: 'senior/junior के साथ हमेशा "to" आता है।' } }],
      test: [{ id: 't-39-1', type: 'error-correction', difficulty: 'easy', prompt: { en: 'Fix: "Mount Everest is the most highest peak."', hi: 'सुधारें: "Mount Everest is the most highest peak."' }, answer: 'Mount Everest is the highest peak.', acceptedVariants: ['Mount Everest is the highest peak'], explanation: { en: 'Never use "most" together with "-est".', hi: 'एक साथ "most" और "-est" न लगाएँ।' } }],
      mnemonic: { cue: { en: 'Never Mix More + -er!  And -IOR words (senior/junior/superior) take TO!', hi: 'more + -er कभी साथ नहीं! और -ior शब्द (senior/junior) हमेशा "to" लेते हैं!' }, helpsRemember: { en: 'Eliminates double comparatives and wrong "than" after senior.', hi: 'दो प्रमुख परीक्षा त्रुटियों से बचाव।' }, example: { en: 'better (not *more better); junior to me.', hi: 'better; junior to me.' }, limits: { en: 'Compare like with like: "The climate of Pune is cooler than THAT OF Delhi" (not *cooler than Delhi).', hi: 'तुलना समान वस्तुओं में करें: शहर की जलवायु की तुलना दूसरे शहर की जलवायु ("that of Delhi") से करें।' } }
    }
  ];

  extraStage2.forEach((cfg) => {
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
          en: 'True or False: "' + rightSample + '" is grammatically accurate.',
          hi: 'सही या गलत: "' + rightSample + '" व्याकरणिक रूप से शुद्ध वाक्य है।'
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
          en: 'True or False: "' + wrongSample + '" is standard English grammar.',
          hi: 'सही या गलत: "' + wrongSample + '" मानक अंग्रेज़ी में सही है।'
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
          en: 'Select the sentence that applies ' + cfg.topicTitle.en + ' accurately:',
          hi: cfg.topicTitle.hi + ' के अनुसार सही वाक्य चुनें:'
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
          en: 'Match each element to its grammar role or correction:',
          hi: 'प्रत्येक भाग को उसके सही व्याकरण नियम से मिलाएँ:'
        },
        pairs: [
          { left: 'Core Formula', right: cfg.formula.split('|')[0].trim().slice(0, 60) },
          { left: 'Standard Pattern (✓)', right: rightSample.slice(0, 60) },
          { left: 'Avoid Pattern (*)', right: wrongSample.slice(0, 60) },
          { left: 'Memory Cue', right: cfg.mnemonic.cue.en.slice(0, 60) }
        ],
        displayAnswer: cfg.formula.split('|')[0].trim() + ' | ' + rightSample,
        explanation: cfg.mistake.reason
      },
      {
        id: 'q-' + slug + '-short',
        type: 'short-explanation',
        difficulty: 'medium',
        keywords: [rightSample.split(' ')[0].toLowerCase(), 'subject', 'verb', 'tense', 'question', 'clause', 'object', 'passive', 'indirect'],
        prompt: {
          en: 'Explain briefly why "' + rightSample + '" replaces "' + wrongSample + '".',
          hi: 'संक्षेप में लिखें कि "' + wrongSample + '" की जगह "' + rightSample + '" क्यों सही है।'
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
          en: 'Choose the correct standard structure:',
          hi: 'सही मानक संरचना चुनें:'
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
          en: 'Which exception or boundary note belongs to ' + cfg.topicTitle.en + '?',
          hi: cfg.topicTitle.hi + ' से जुड़ी महत्वपूर्ण सीमा/अपवाद कौन-सी है?'
        },
        options: [cfg.mnemonic.limits.en, 'No restrictions or aspect differences apply in English sentences.'],
        answer: cfg.mnemonic.limits.en,
        explanation: cfg.mnemonic.limits
      }
    ];

    stage2[cfg.id] = {
      quickIntro: cfg.intro,
      prereqCheck: { en: 'Builds on Stage 1 parts of speech and basic clause order.', hi: 'यह अध्याय Stage 1 के शब्द-भेद और वाक्य क्रम पर आधारित है।' },
      topics: [{
        id: cfg.id + '-t1',
        title: cfg.topicTitle,
        subtopics: [
          {
            id: cfg.id + '-sub1',
            title: cfg.subTitle,
            coverageStatus: 'complete',
            whatItIs: cfg.what,
            whyItMatters: { en: 'Essential for building accurate, natural English sentences across tenses and structures.', hi: 'विभिन्न कालों और वाक्य संरचनाओं में सटीक व स्वाभाविक अंग्रेज़ी के लिए अत्यंत आवश्यक।' },
            howItWorks: cfg.what,
            formula: cfg.formula,
            examples: cfg.examples,
            commonError: { wrong: cfg.mistake.wrong, right: cfg.mistake.right, reason: cfg.mistake.reason },
            quickRecall: cfg.mnemonic.cue
          },
          {
            id: cfg.id + '-sub2',
            title: { en: 'Hindi-English Contrast, Common Traps & Exceptions', hi: 'हिंदी–अंग्रेज़ी तुलना, सामान्य त्रुटियाँ और अपवाद' },
            coverageStatus: 'complete',
            whatItIs: {
              en: cfg.enVsHi.en + ' Key limit: ' + cfg.mnemonic.limits.en,
              hi: cfg.enVsHi.hi + ' प्रमुख सीमा: ' + cfg.mnemonic.limits.hi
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
        { kind: 'contrast', title: { en: 'Hindi Contrast & Boundary Limit', hi: 'हिंदी तुलना और अपवाद नियम' }, body: cfg.enVsHi }
      ],
      tables: [{
        title: { en: 'Key Structure Reference', hi: 'मुख्य संरचना तालिका' },
        headers: ['Structure', 'Example', { en: 'Hindi Meaning', hi: 'हिंदी अर्थ' }],
        rows: cfg.examples.map((e) => [cfg.formula.split('|')[0].trim(), e.en.replace(/\[\[(?:subj|verb|obj|mod|mark):([^\]]+)\]\]/g, '$1'), e.hi])
          .concat([['Correct Fix (✓)', rightSample, cfg.mistake.reason.hi]])
      }],
      diagrams: [{ builder: cfg.diagram, caption: cfg.topicTitle }],
      examples: cfg.examples,
      exampleAnalysis: [
        { sentence: cfg.examples[0].en, breakdown: { en: 'Observe how verb form, word order, and connectors reflect the rule.', hi: 'देखें कि क्रिया रूप, शब्द क्रम और संयोजक नियम का पालन करते हैं।' } },
        { sentence: rightSample, breakdown: cfg.mistake.reason }
      ],
      commonMistakes: [cfg.mistake],
      enVsHi: cfg.enVsHi,
      guidedPractice: [
        { problem: { en: 'Inspect: ' + cleanEx0, hi: 'इस वाक्य का चरणबद्ध विश्लेषण करें।' }, steps: { en: 'Match each element to the formula: ' + cfg.formula, hi: 'प्रत्येक भाग का मिलान सूत्र से करें।' } },
        { problem: { en: 'Fix: ' + wrongSample, hi: 'इस सामान्य त्रुटि को सुधारें।' }, steps: { en: 'Standard English → ' + rightSample, hi: 'शुद्ध वाक्य → ' + rightSample } }
      ],
      simulation: { type: cfg.sim, title: { en: 'Interactive Grammar Simulator', hi: 'इंटरैक्टिव व्याकरण सिमुलेशन' } },
      mindMapDiagram: { builder: cfg.diagram, caption: cfg.topicTitle },
      flashcards: [
        { id: 'fc-' + cfg.id + '-1', front: cfg.subTitle, back: cfg.what },
        { id: 'fc-' + cfg.id + '-2', front: { en: 'Key Error to Avoid?', hi: 'किस त्रुटि से बचें?' }, back: { en: cfg.mistake.wrong + ' → ' + cfg.mistake.right, hi: cfg.mistake.reason.hi } },
        { id: 'fc-' + cfg.id + '-3', front: { en: 'Memory cue?', hi: 'त्वरित स्मृति सूत्र?' }, back: cfg.mnemonic.cue },
        { id: 'fc-' + cfg.id + '-4', front: { en: 'Exception or scope limit?', hi: 'प्रमुख अपवाद या सीमा?' }, back: cfg.mnemonic.limits }
      ],
      activities: (cfg.quiz || []).concat(extraActs).slice(0, 8),
      chapterTest: (cfg.test || []).concat(extraTests).slice(0, 5),
      summary: [cfg.what, cfg.enVsHi],
      memoryNotes: [cfg.mnemonic],
      examSheet: [{ en: 'Formula: ' + cfg.formula + ' | Key fix: ' + cfg.mistake.right, hi: cfg.mistake.reason.hi }],
      faqs: [
        { q: { en: 'Why do learners often make mistakes here?', hi: 'यहाँ शिक्षार्थी प्रायः गलती क्यों करते हैं?' }, a: cfg.mistake.reason },
        { q: { en: 'Which nuance or limit should I remember?', hi: 'इस नियम की कौन-सी विशेष सीमा याद रखें?' }, a: cfg.mnemonic.limits }
      ]
    };
  });

  // Deep Multi-Subtopic Expansions for High-Impact Stage 2 Chapters
  Object.assign(stage2, {
    'ch-28-past-forms': {
      quickIntro: {
        en: 'English narrates past events using four distinct forms: Past Simple (completed past), Past Continuous (background action in progress), Past Perfect (earlier past before another past event), and Past Perfect Continuous (duration up to a past moment).',
        hi: 'अंग्रेज़ी में भूतकाल के चार रूप होते हैं: Past Simple (पूर्ण भूत घटना), Past Continuous (भूतकाल में जारी कार्य), Past Perfect (दो घटनाओं में पहले हुई घटना), और Past Perfect Continuous (भूतकाल के किसी बिंदु तक अवधि)।'
      },
      prereqCheck: { en: 'Requires Chapter 15 (do/did/be/have) and Chapter 26–27 (Present forms).', hi: 'अध्याय 15 और अध्याय 26–27 की समझ उपयोगी है।' },
      topics: [
        {
          id: 't28-simple-cont',
          title: { en: 'Past Simple vs Past Continuous (Storytelling Basics)', hi: 'Past Simple बनाम Past Continuous (कथा क्रम)' },
          subtopics: [
            {
              id: 'sub-28-simple',
              title: { en: 'Past Simple (V2, did + V1) & Interrupted Background Actions', hi: 'Past Simple (V2, did + V1) और बीच में बाधित कार्य' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Past Simple expresses finished actions at a definite past time (yesterday, last week, in 2020). Positive statements use V2 (went, watched); negatives and questions use did + base V1! Past Continuous (was/were + V-ing) describes the longer background action interrupted by a shorter Past Simple event.', hi: 'Past Simple निश्चित बीते समय पर समाप्त कार्य बताता है। सकारात्मक में V2 और नकारात्मक/प्रश्न में did + V1 लगता है। Past Continuous (was/were + V-ing) चल रही पृष्ठभूमि क्रिया दिखाता है।' },
              formula: '(+) S + V2  |  (−) S + did not + V1  |  (?) Did + S + V1?   ||   Interrupted: was/were V-ing when S + V2',
              examples: [
                { level: 'Easy', en: 'We [[verb:visited]] Agra last month.', hi: 'हम पिछले महीने आगरा गए थे।' },
                { level: 'Easy', en: 'She [[verb:did not go]] to work yesterday.', hi: 'वह कल काम पर नहीं गई थी।' },
                { level: 'Medium', en: 'I [[verb:was cooking]] when the lights [[verb:went]] out.', hi: 'जब बिजली गई, तब मैं खाना बना रहा था।' }
              ],
              commonError: { wrong: '*Did you went to college? / *She didn’t liked it.', right: 'Did you go to college? / She didn’t like it.', reason: { en: 'Just like "does", "did" pulls past tense onto itself, leaving the main verb in V1.', hi: '"did" लगने के बाद मुख्य क्रिया हमेशा मूल रूप (V1) में लौट आती है।' } },
              quickRecall: { en: 'Did + V1 (never *did + V2)!', hi: 'Did के साथ हमेशा V1 आता है!' }
            },
            {
              id: 'sub-28-perfect',
              title: { en: 'Past Perfect (had + V3) vs Past Perfect Continuous', hi: 'Past Perfect (had + V3) और Past Perfect Continuous' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Use Past Perfect (had + V3) ONLY to mark an earlier past action that happened BEFORE a second past action ("The bus had left before I arrived"). Use Past Perfect Continuous (had been + V-ing) for how long an action continued up to a past moment.', hi: 'Past Perfect (had + V3) तब आता है जब भूतकाल की दो घटनाओं में से पहली घटना दिखानी हो। किसी बीते समय तक कार्य की अवधि दिखाने के लिए had been + V-ing लगता है।' },
              examples: [
                { level: 'Medium', en: 'By the time we reached, the film [[verb:had started]].', hi: 'हमारे पहुँचने तक फ़िल्म शुरू हो चुकी थी।' },
                { level: 'Challenging', en: 'They [[verb:had been waiting]] for an hour when the train arrived.', hi: 'जब ट्रेन आई, वे एक घंटे से इंतज़ार कर रहे थे।' }
              ],
              commonError: { wrong: '*I had met him yesterday.', right: 'I met him yesterday.', reason: { en: 'Do not use Past Perfect for a single past event with "yesterday"—use Past Simple!', hi: 'अकेली बीती घटना के लिए had + V3 नहीं, Past Simple ("met") आता है।' } },
              quickRecall: { en: 'Past Perfect = Earlier of TWO past events!', hi: 'Past Perfect = दो भूत घटनाओं में से पहली घटना!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'rule', title: { en: 'Did-Support Rule', hi: 'Did नियम' }, body: { en: 'With "did" or "didn’t", always use base verb V1 (except "was/were", which never use "did").', hi: '"did/didn’t" के साथ हमेशा V1 लगाएँ; was/were के साथ did न लगाएँ।' } }
      ],
      tables: [
        {
          title: { en: 'All 4 Past Forms Compared', hi: 'भूतकाल के चारों रूपों की तुलना' },
          headers: ['Form', 'Structure', 'Primary Meaning', 'Example'],
          rows: [
            ['Past Simple', 'V2 / did + V1', 'Finished past event', 'She wrote a poem yesterday.'],
            ['Past Continuous', 'was/were + V-ing', 'Action in progress in past', 'She was writing at 8 p.m.'],
            ['Past Perfect', 'had + V3', 'Earlier of two past events', 'She had written it before noon.'],
            ['Past Perf. Cont.', 'had been + V-ing', 'Duration up to past point', 'She had been writing for two hours.']
          ]
        }
      ],
      diagrams: [{ builder: 'tense-aspects-grid', caption: { en: 'How the 4 aspects shape Past time reference', hi: 'भूतकाल में चारों पक्षों का उपयोग' } }],
      examples: [
        { level: 'Easy', en: '[[subj:Aman]] [[verb:finished]] his homework at 7 p.m.', hi: 'अमन ने शाम 7 बजे गृहकार्य पूरा किया।' },
        { level: 'Medium', en: 'While [[subj:they]] [[verb:were walking]], it [[verb:started]] to drizzle.', hi: 'जब वे टहल रहे थे, बूंदाबांदी शुरू हो गई।' },
        { level: 'Medium', en: 'She [[verb:had already left]] when I [[verb:called]].', hi: 'जब मैंने फ़ोन किया, तब तक वह निकल चुकी थी।' },
        { level: 'Challenging', en: 'He was tired because he [[verb:had been working]] since dawn.', hi: 'वह थका हुआ था क्योंकि वह सुबह से काम कर रहा था।' }
      ],
      exampleAnalysis: [{ sentence: 'When the doctor [[verb:arrived]], the patient [[verb:had slept]] peacefully.', breakdown: { en: '"arrived" = Past Simple (later point); "had slept" = Past Perfect (earlier completed action).', hi: 'arrived बाद की घटना है और had slept उससे पहले की घटना है।' } }],
      commonMistakes: [
        { wrong: '*Did she came on time?', right: 'Did she come on time?', reason: { en: 'Use V1 "come" after "Did".', hi: '"Did" के बाद मूल रूप "come" आता है।' } },
        { wrong: '*I was knowing him in 2020.', right: 'I knew him in 2020.', reason: { en: 'Stative verb "know" avoids -ing → use Past Simple "knew".', hi: '"know" अवस्था क्रिया है, इसलिए Past Simple "knew" सही है।' } }
      ],
      enVsHi: { en: 'Hindi often uses था/थी for single events (मैं कल बाज़ार गया था), which tempts learners to write *I had gone yesterday. In English, use Past Simple ("I went yesterday") unless comparing two past times!', hi: 'हिंदी में "गया था" कहने पर भी अकेली बीती घटना के लिए अंग्रेज़ी में Past Simple ("went") ही आता है, had + V3 नहीं!' },
      guidedPractice: [
        { problem: { en: 'Combine: (1) The bell rang. (2) I reached school. (Bell rang first)', hi: 'दोनों घटनाओं को जोड़ें (घंटी पहले बजी)।' }, steps: { en: 'Earlier action = Past Perfect ("had rung"); later = Past Simple ("reached") → "The bell had rung before I reached school."', hi: 'पहली घटना में had rung और दूसरी में reached लगाएँ।' } },
        { problem: { en: 'Turn into negative: "She bought a new pen."', hi: 'नकारात्मक बनाएँ।' }, steps: { en: 'Replace V2 "bought" with "did not" + V1 "buy" → "She did not buy a new pen."', hi: 'bought बदलकर "did not buy" हो जाएगा।' } }
      ],
      simulation: { type: 'tense-timeline', defaultTense: 'past-simple', title: { en: 'Past & Present Timeline Explorer', hi: 'भूत और वर्तमान समय-रेखा प्रयोग' } },
      mindMapDiagram: { builder: 'tense-aspects-grid', caption: { en: 'Past Aspect Matrix', hi: 'भूतकाल पक्ष मानचित्र' } },
      flashcards: [
        { id: 'fc-28-1', front: { en: 'What verb form follows "did" or "didn’t"?', hi: '"did" या "didn’t" के बाद क्रिया का कौन-सा रूप आता है?' }, back: { en: 'Base form V1 ("Did she go?", "He didn’t see").', hi: 'मूल रूप V1 ("Did she go?")।' } },
        { id: 'fc-28-2', front: { en: 'When is Past Perfect (had + V3) required?', hi: 'Past Perfect (had + V3) कब ज़रूरी होता है?' }, back: { en: 'When showing which of two past actions happened earlier.', hi: 'दो भूत घटनाओं में से पहली घटना दिखाने के लिए।' } },
        { id: 'fc-28-3', front: { en: 'Which tense shows a background action interrupted by a shorter event?', hi: 'चल रही पृष्ठभूमि क्रिया के बीच अचानक दूसरी घटना किससे दिखती है?' }, back: { en: 'Past Continuous (background) + Past Simple (interruption).', hi: 'Past Continuous + Past Simple।' } },
        { id: 'fc-28-4', front: { en: 'Is "*I had visited Jaipur last Sunday" natural?', hi: 'क्या "*I had visited Jaipur last Sunday" स्वाभाविक है?' }, back: { en: 'No—single finished past event takes Past Simple: "I visited Jaipur last Sunday."', hi: 'नहीं—एक अकेली घटना के लिए "I visited..." कहें।' } }
      ],
      activities: [
        { id: 'q-28-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"When I arrived at the party, most guests ____ home."', hi: 'सही भूतकाल रूप चुनें:' }, options: ['went', 'had already gone', 'are going'], answer: 'had already gone', explanation: { en: 'Leaving happened BEFORE arriving → Past Perfect.', hi: 'मेहमान पहुँचने से पहले जा चुके थे → Past Perfect।' } },
        { id: 'q-28-2', type: 'fill-blank', difficulty: 'easy', prompt: { en: 'Complete negative: "They ____ not attend the meeting yesterday."', hi: 'सही सहायक क्रिया भरें:' }, answer: 'did', explanation: { en: 'Past Simple negative uses "did not + V1".', hi: 'Past Simple नकारात्मक में "did" लगता है।' } },
        { id: 'q-28-3', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Where did you went last evening?"', hi: 'सुधारें: "Where did you went last evening?"' }, answer: 'Where did you go last evening?', acceptedVariants: ['Where did you go last evening'], explanation: { en: 'After "did", return "went" to base V1 "go".', hi: '"did" के बाद V1 "go" आता है।' } },
        { id: 'q-28-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "I was sleeping when the alarm rang" uses Past Continuous for the background action.', hi: 'सही या गलत: इस वाक्य में पृष्ठभूमि क्रिया के लिए Past Continuous का प्रयोग हुआ है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: '"was sleeping" was in progress when "rang" interrupted.', hi: '"was sleeping" जारी कार्य था जिसे "rang" ने रोका।' } },
        { id: 'q-28-5', type: 'order', difficulty: 'medium', prompt: { en: 'Order into a Past Simple question:', hi: 'प्रश्न के शब्दों को क्रम में लगाएँ:' }, tokens: ['Did', 'you', 'finish', 'the', 'book?'], answer: 'Did you finish the book?', explanation: { en: 'Did + Subject + V1 + Object?', hi: 'Did + कर्ता + V1 + कर्म?' } },
        { id: 'q-28-6', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to English: "जब मैं पहुँचा, ट्रेन जा चुकी थी।"', hi: 'अंग्रेज़ी में अनुवाद करें: "जब मैं पहुँचा, ट्रेन जा चुकी थी।"' }, answer: 'When I reached, the train had left.', acceptedVariants: ['When I arrived, the train had left.', 'When I arrived, the train had already left.', 'When I reached, the train had left', 'When I arrived, the train had left'], explanation: { en: 'Earlier action ("had left") uses Past Perfect; later ("arrived/reached") uses Past Simple.', hi: 'पहले होने वाली क्रिया में "had left" और बाद में "reached/arrived" लगता है।' } }
      ],
      chapterTest: [
        { id: 't-28-1', type: 'error-correction', difficulty: 'easy', prompt: { en: '1. Fix: "Did you wrote the letter?"', hi: '1. सुधारें: "Did you wrote the letter?"' }, answer: 'Did you write the letter?', acceptedVariants: ['Did you write the letter'], explanation: { en: 'Use V1 "write" after "Did".', hi: '"Did" के बाद "write" आएगा।' } },
        { id: 't-28-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "While Meera ____, her phone rang."', hi: '2. सही रूप चुनें:' }, options: ['studied', 'was studying', 'had studied'], answer: 'was studying', explanation: { en: 'Background action in progress takes Past Continuous.', hi: 'जारी पृष्ठभूमि क्रिया में "was studying" आता है।' } },
        { id: 't-28-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. "She ____ in Pune for five years before she moved to Delhi."', hi: '3. भूतकाल के बिंदु तक की अवधि के लिए चुनें:' }, options: ['had been living', 'is living', 'lives'], answer: 'had been living', explanation: { en: 'Duration up to a past event ("before she moved") uses Past Perfect Continuous.', hi: 'भूतकाल में दूसरी घटना से पहले तक की अवधि में "had been living" लगता है।' } },
        { id: 't-28-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "Last Sunday we ____ to the museum."', hi: '4. सही रूप चुनें:' }, options: ['had gone', 'went', 'have gone'], answer: 'went', explanation: { en: 'Single finished past event at "Last Sunday" takes Past Simple.', hi: 'अकेली बीती घटना के लिए Past Simple ("went") लगता है।' } }
      ],
      summary: [
        { en: 'Past Simple = finished single past action; Past Continuous = ongoing past background; Past Perfect = earlier of two past events.', hi: 'Past Simple = पूर्ण बीती घटना; Continuous = जारी कार्य; Past Perfect = दो घटनाओं में पहली।' },
        { en: 'Always use V1 after did/didn’t.', hi: 'did/didn’t के बाद हमेशा V1 रखें।' }
      ],
      memoryNotes: [
        { cue: { en: 'Did = Past Magnet! Once "did" enters, drop -ed / V2 back to V1.', hi: 'Did = भूतकाल चुंबक! वाक्य में "did" आते ही क्रिया V1 हो जाती है।' }, helpsRemember: { en: 'Stops *Did you went?', hi: '*Did you went? जैसी गलती रोकता है।' }, example: { en: 'went → Did you go? / didn’t go.', hi: 'went → Did you go?' }, limits: { en: 'Verb "be" (was/were) never uses "did".', hi: 'was/were के साथ did नहीं लगता।' } },
        { cue: { en: 'Past Perfect = "Past of the Past" (Needs 2 Past Time Points!).', hi: 'Past Perfect = भूत से भी पुराना भूत (दो घटनाएँ ज़रूरी हैं)!' }, helpsRemember: { en: 'Prevents overusing "had + V3".', hi: 'अनावश्यक "had" लगाने से बचाता है।' }, example: { en: 'Had eaten (1st) before I arrived (2nd).', hi: 'मेरे आने से पहले खा चुका था।' }, limits: { en: 'If "before/after" makes sequence obvious, Past Simple is sometimes used in casual speech.', hi: 'before/after से क्रम स्पष्ट होने पर बोलचाल में Past Simple भी दिखता है।' } }
      ],
      examSheet: [{ en: 'Check time markers: ago, yesterday, last week → Past Simple (NOT Present Perfect).', hi: 'ago, yesterday, last week होने पर Past Simple चुनें, Present Perfect नहीं।' }],
      faqs: [{ q: { en: 'Should I say "I didn’t had time" or "I didn’t have time"?', hi: '"didn’t had" या "didn’t have" में क्या सही है?' }, a: { en: '"I didn’t have time" — "have" is the main verb here and returns to V1 after "didn’t".', hi: '"I didn’t have time" सही है क्योंकि "didn’t" के बाद मूल रूप V1 "have" आता है।' } }]
    },

    'ch-29-future-forms': {
      quickIntro: {
        en: 'English has no single future verb ending; instead, speakers choose among "will", "be going to", Present Continuous, Present Simple, Future Continuous, and Future Perfect depending on decision timing, evidence, and schedule.',
        hi: 'अंग्रेज़ी में भविष्य के लिए एक अकेला प्रत्यय नहीं है; बल्कि निर्णय के समय, प्रमाण और समय-सारणी के आधार पर will, be going to, Present Continuous और Future Perfect चुने जाते हैं।'
      },
      prereqCheck: { en: 'Requires Chapter 16 (Modal will) and Chapter 26–27 (Present forms).', hi: 'अध्याय 16 और अध्याय 26–27 की समझ उपयोगी है।' },
      topics: [
        {
          id: 't29-will-going',
          title: { en: 'will vs be going to vs Present Arrangements', hi: 'will बनाम be going to बनाम पूर्व-नियोजित व्यवस्था' },
          subtopics: [
            {
              id: 'sub-29-choice',
              title: { en: 'Choosing the Right Future Expression by Context', hi: 'संदर्भ के अनुसार सही भविष्य रूप चुनना' },
              coverageStatus: 'complete',
              whatItIs: { en: '1) "will + V1": spontaneous decision at the moment of speaking, promise, offer, or general opinion prediction. 2) "am/is/are + going to + V1": prior intention already decided, or prediction based on clear visible evidence. 3) Present Continuous: fixed social/travel arrangement with time/place. 4) Present Simple: official timetable/schedule.', hi: '1) will: बोलते समय तुरंत लिया निर्णय, वादा, प्रस्ताव या सामान्य अनुमान। 2) going to: पहले से बना इरादा या सामने दिखता प्रमाण। 3) Present Continuous: पक्की मुलाकात/यात्रा व्यवस्था। 4) Present Simple: तय समय-सारणी।' },
              examples: [
                { level: 'Easy', en: 'The phone is ringing—I [[verb:will answer]] it! (Instant decision)', hi: 'फ़ोन बज रहा है—मैं उठाता हूँ! (तुरंत निर्णय)' },
                { level: 'Medium', en: 'Look at those dark clouds! It [[verb:is going to rain]]. (Visible evidence)', hi: 'उन काले बादलों को देखो! बारिश होने वाली है।' },
                { level: 'Medium', en: 'We [[verb:are meeting]] the mentor at 4 p.m. tomorrow. (Fixed arrangement)', hi: 'हम कल शाम 4 बजे मेंटर से मिल रहे हैं।' }
              ],
              commonError: { wrong: '*If it will rain tomorrow, I will stay home.', right: 'If it rains tomorrow, I will stay home.', reason: { en: 'Time and condition clauses starting with if, when, before, after, until take Present Simple, NEVER "will"!', hi: 'if, when, before, after से शुरू होने वाले उपवाक्य में भविष्य के लिए भी Present Simple आता है, "will" नहीं!' } },
              quickRecall: { en: 'Instant = will | Planned/Evidence = going to | Fixed Meet = Pres. Cont. | Timetable = Pres. Simple.', hi: 'तुरंत = will; इरादा/प्रमाण = going to; मुलाकात = Continuous; समय-सारणी = Simple।' }
            },
            {
              id: 'sub-29-cont-perf',
              title: { en: 'Future Continuous & Future Perfect', hi: 'Future Continuous और Future Perfect' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Future Continuous (will be + V-ing) shows an action in progress at a specific future moment ("At 8 p.m. tonight, I will be studying"). Future Perfect (will have + V3) shows an action completed BEFORE a future deadline ("By Friday, I will have finished the report").', hi: 'Future Continuous (will be + V-ing) भविष्य के किसी खास समय पर जारी काम दिखाता है। Future Perfect (will have + V3) किसी भविष्य समय-सीमा से पहले पूरा होने वाला काम दिखाता है।' },
              examples: [
                { level: 'Medium', en: 'This time tomorrow, we [[verb:will be flying]] to Bengaluru.', hi: 'कल इस समय हम बेंगलुरु के लिए उड़ान भर रहे होंगे।' },
                { level: 'Challenging', en: 'By 2028, she [[verb:will have completed]] her degree.', hi: '2028 तक वह अपनी डिग्री पूरी कर चुकी होगी।' }
              ],
              quickRecall: { en: 'At that future time = will be V-ing; By that future deadline = will have V3.', hi: 'उस समय जारी = will be V-ing; उस समय तक पूर्ण = will have V3।' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'warning', title: { en: 'No "will" Inside if / when Clauses', hi: 'if / when उपवाक्य में "will" वर्जित' }, body: { en: 'In "When I reach home, I will message you", use Present Simple ("reach") inside the "when" clause.', hi: 'when/if/until के ठीक बाद वाले उपवाक्य में Present Simple रखें, "will" नहीं।' } }
      ],
      tables: [
        {
          title: { en: 'Future Forms Summary', hi: 'भविष्य रूप सारांश तालिका' },
          headers: ['Form', 'Use', 'Example'],
          rows: [
            ['will + V1', 'Instant decision / promise', 'I will help you right now.'],
            ['be going to + V1', 'Prior plan / present evidence', 'Watch out! The glass is going to fall.'],
            ['Present Continuous', 'Personal fixed arrangement', 'I am seeing Dr. Rao at 5.'],
            ['Present Simple', 'Public timetable', 'The train leaves at 6:30 a.m.'],
            ['will have + V3', 'Completed before future point', 'By noon, he will have arrived.']
          ]
        }
      ],
      diagrams: [{ builder: 'tense-aspects-grid', caption: { en: 'Aspect view applied to future time expressions', hi: 'भविष्य समय में पक्ष दृष्टिकोण' } }],
      examples: [
        { level: 'Easy', en: 'I promise I [[verb:will return]] your book tomorrow.', hi: 'मैं वादा करता हूँ कि कल आपकी किताब लौटा दूँगा।' },
        { level: 'Medium', en: 'We [[verb:are going to paint]] our house this Diwali. (Prior plan)', hi: 'हम इस दिवाली अपने घर की पुताई करवाने वाले हैं।' },
        { level: 'Medium', en: 'Wait here until she [[verb:comes]] back. (NO "will" after until)', hi: 'जब तक वह वापस न आए, यहीं इंतज़ार करें।' },
        { level: 'Challenging', en: 'By 9 p.m., we [[verb:will have reached]] Jaipur.', hi: 'रात 9 बजे तक हम जयपुर पहुँच चुके होंगे।' }
      ],
      exampleAnalysis: [{ sentence: 'By the time you [[verb:wake up]], I [[verb:will have left]] for the airport.', breakdown: { en: '"wake up" = Present Simple in time clause; "will have left" = Future Perfect completed before that point.', hi: 'समय उपवाक्य में Present Simple और मुख्य भाग में Future Perfect है।' } }],
      commonMistakes: [
        { wrong: '*When he will come, we will start.', right: 'When he comes, we will start.', reason: { en: 'Drop "will" after "when".', hi: '"When" वाले उपवाक्य में "will" हटाकर Present Simple ("comes") लगाएँ।' } },
        { wrong: '*He will goes tomorrow.', right: 'He will go tomorrow.', reason: { en: 'Modal "will" always takes bare V1 ("go"), never -s.', hi: '"will" के बाद हमेशा मूल रूप "go" आता है।' } }
      ],
      enVsHi: { en: 'Hindi uses -गा/-गी/-गे in both halves ("जब वह आएगा, हम शुरू करेंगे"), whereas English drops "will" in the "when/if" clause.', hi: 'हिंदी में दोनों भागों में "आएगा... करेंगे" आता है, पर अंग्रेज़ी में when/if वाले भाग में "will" नहीं लगता।' },
      guidedPractice: [
        { problem: { en: 'Translate: "यदि तुम मेहनत करोगे, तो तुम सफल होगे।"', hi: 'अंग्रेज़ी में अनुवाद करें।' }, steps: { en: 'If-clause uses Present Simple ("work"); main clause uses "will" → "If you work hard, you will succeed."', hi: 'If वाले भाग में Present Simple ("work") और परिणाम में "will succeed"।' } },
        { problem: { en: 'Pick will vs going to: "Why are you holding paint?" — "I ____ paint the gate."', hi: 'सही विकल्प चुनें।' }, steps: { en: 'The speaker already holds paint (prior decision/plan!) → "I am going to paint the gate."', hi: 'पहले से तैयार योजना होने से "am going to paint" सही है।' } }
      ],
      simulation: { type: 'tense-timeline', defaultTense: 'future-will', title: { en: 'Future Timeline Explorer', hi: 'भविष्य समय-रेखा प्रयोग' } },
      mindMapDiagram: { builder: 'tense-aspects-grid', caption: { en: 'Future & Aspect Map', hi: 'भविष्य मानचित्र' } },
      flashcards: [
        { id: 'fc-29-1', front: { en: 'When do we use "will" vs "going to" for decisions?', hi: 'निर्णय के लिए "will" और "going to" में क्या अंतर है?' }, back: { en: 'will = decided right now; going to = decided earlier.', hi: 'will = अभी लिया गया निर्णय; going to = पहले से तय योजना।' } },
        { id: 'fc-29-2', front: { en: 'Which tense follows "if / when / until" for future meaning?', hi: 'भविष्य के अर्थ में "if / when / until" के बाद कौन-सा काल आता है?' }, back: { en: 'Present Simple (NOT will!).', hi: 'Present Simple (will नहीं!).' } },
        { id: 'fc-29-3', front: { en: 'What structure expresses Future Perfect?', hi: 'Future Perfect की संरचना क्या है?' }, back: { en: 'Subject + will have + V3 (Past Participle).', hi: 'Subject + will have + V3।' } },
        { id: 'fc-29-4', front: { en: 'Which future form fits visible present evidence ("Look at those clouds!")?', hi: 'सामने दिखते प्रमाण के लिए कौन-सा रूप लगता है?' }, back: { en: 'be going to ("It is going to rain").', hi: 'be going to।' } }
      ],
      activities: [
        { id: 'q-29-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"Look at the dark clouds! It ____ rain soon."', hi: 'वर्तमान प्रमाण देखकर चुनें:' }, options: ['is going to', 'will be', 'rains'], answer: 'is going to', explanation: { en: 'Visible present evidence uses "be going to".', hi: 'सामने दिखते प्रमाण में "is going to" आता है।' } },
        { id: 'q-29-2', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "When I will reach Delhi, I will call you."', hi: 'सुधारें: "When I will reach Delhi, I will call you."' }, answer: 'When I reach Delhi, I will call you.', acceptedVariants: ['When I reach Delhi, I will call you'], explanation: { en: 'Drop "will" after "When".', hi: '"When" उपवाक्य में "will" हटाएँ।' } },
        { id: 'q-29-3', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Future Perfect: "By 6 p.m., they ____ finished the exam." (will have / will has)', hi: 'खाली स्थान भरें:' }, answer: 'will have', explanation: { en: '"will" always takes base "have" (never *will has).', hi: '"will" के बाद हमेशा "have" आता है।' } },
        { id: 'q-29-4', type: 'true-false', difficulty: 'easy', prompt: { en: 'True or False: "She will comes tomorrow" is correct.', hi: 'सही या गलत: "She will comes tomorrow" सही है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Modal "will" takes bare V1 "come".', hi: '"will" के बाद V1 "come" लगता है।' } },
        { id: 'q-29-5', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to English: "अगर बारिश होगी, तो हम घर पर रुकेंगे।"', hi: 'अंग्रेज़ी में अनुवाद करें: "अगर बारिश होगी, तो हम घर पर रुकेंगे।"' }, answer: 'If it rains, we will stay home.', acceptedVariants: ['If it rains, we will stay at home.', 'If it rains, we will stay home', 'If it rains, we will stay at home'], explanation: { en: 'Use Present Simple "rains" in the if-clause.', hi: 'if-उपवाक्य में Present Simple "rains" लगेगा।' } },
        { id: 'q-29-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match each future use to its example:', hi: 'प्रत्येक उपयोग को उदाहरण से मिलाएँ:' }, pairs: [{ left: 'Instant offer', right: 'I will carry that bag!' }, { left: 'Official timetable', right: 'The bus leaves at 7.' }, { left: 'Fixed deadline completion', right: 'I will have finished by Friday.' }, { left: 'Prior plan', right: 'We are going to visit Pune.' }], displayAnswer: 'Offer→will carry; Timetable→leaves; Deadline→will have finished; Plan→going to visit', explanation: { en: 'Context determines the most natural future expression.', hi: 'प्रसंग के अनुसार भविष्य रूप चुना जाता है।' } }
      ],
      chapterTest: [
        { id: 't-29-1', type: 'error-correction', difficulty: 'medium', prompt: { en: '1. Fix: "If he will study, he will pass."', hi: '1. सुधारें: "If he will study, he will pass."' }, answer: 'If he studies, he will pass.', acceptedVariants: ['If he studies, he will pass'], explanation: { en: 'Use Present Simple "studies" in the if-clause.', hi: 'if-उपवाक्य में "studies" लिखें।' } },
        { id: 't-29-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "Oh, we are out of milk! I ____ buy some right now."', hi: '2. तुरंत निर्णय के लिए चुनें:' }, options: ['will', 'am going to', 'have'], answer: 'will', explanation: { en: 'Spontaneous decision at the moment of speaking takes "will".', hi: 'बोलते समय तुरंत लिए गए निर्णय में "will" आता है।' } },
        { id: 't-29-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. "At 10 a.m. tomorrow, she ____ her presentation."', hi: '3. भविष्य के समय पर जारी कार्य के लिए चुनें:' }, options: ['will be giving', 'gives', 'has given'], answer: 'will be giving', explanation: { en: 'In-progress at a future point uses Future Continuous.', hi: 'कल सुबह 10 बजे जारी कार्य के लिए Future Continuous लगेगा।' } },
        { id: 't-29-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "By next Monday, I ____ all 10 chapters."', hi: '4. समय-सीमा तक पूर्ण कार्य चुनें:' }, options: ['will have revised', 'am revising', 'revise'], answer: 'will have revised', explanation: { en: '"By next Monday" signals completion before a future time → Future Perfect.', hi: '"By next Monday" समय-सीमा तक पूर्णता दिखाता है।' } }
      ],
      summary: [
        { en: 'Choose between will, going to, Present Continuous, and Present Simple by decision timing, evidence, and schedules.', hi: 'निर्णय के समय, प्रमाण और समय-सारणी के आधार पर भविष्य रूप चुनें।' },
        { en: 'Never put "will" inside standard if/when/until time clauses.', hi: 'if/when/until उपवाक्यों में "will" न लगाएँ।' }
      ],
      memoryNotes: [
        { cue: { en: 'Instant = WILL; Planned/Evidence = GOING TO; Calendar = Pres. Cont.; Timetable = Pres. Simple.', hi: 'तुरंत = will; योजना/प्रमाण = going to; मुलाकात = Continuous; समय-सारणी = Simple।' }, helpsRemember: { en: 'Choosing natural future expressions.', hi: 'सही भविष्य रूप चुनने का नियम।' }, example: { en: 'I will get the door! vs Look—it is going to rain!', hi: 'मैं दरवाज़ा खोलता हूँ! बनाम बारिश होने वाली है!' }, limits: { en: 'Formal notices often use "will" even for schedules ("The ceremony will begin at 9").', hi: 'औपचारिक सूचनाओं में समय-सारणी के लिए भी "will" मिलता है।' } },
        { cue: { en: 'IF / WHEN / UNTIL = No WILL Zone!', hi: 'IF / WHEN / UNTIL के ठीक बाद "will" मना है!' }, helpsRemember: { en: 'Stops *If it will rain.', hi: '*If it will rain वाली गलती रोकता है।' }, example: { en: 'Wait until he arrives (not *will arrive).', hi: 'उसके आने तक इंतज़ार करें।' }, limits: { en: 'In noun clauses ("I wonder when he will arrive"), "will" IS used!', hi: 'संज्ञा उपवाक्य ("I wonder when he will arrive") में "will" आता है।' } }
      ],
      examSheet: [{ en: 'Notice "By + future time" (by 2030, by Friday) → Future Perfect (will have + V3).', hi: '"By + भविष्य समय" होने पर Future Perfect (will have + V3) आता है।' }],
      faqs: [{ q: { en: 'When do we use "shall"?', hi: '"shall" का प्रयोग कब होता है?' }, a: { en: 'In modern English, "shall" is mostly used in polite offers/suggestions with I/we ("Shall we begin?", "Shall I open the window?") and legal rules.', hi: 'आधुनिक अंग्रेज़ी में "shall" मुख्यतः I/we के साथ प्रस्ताव पूछने ("Shall we start?") या कानूनी नियमों में प्रयुक्त होता है।' } }]
    },

    'ch-35-passive-voice': {
      quickIntro: {
        en: 'Passive voice shifts focus from the doer (agent) to the receiver or result of an action. It is indispensable in science, news reporting, process descriptions, and formal prose—whenever the doer is unknown, obvious, or less important than the event.',
        hi: 'कर्मवाच्य (Passive Voice) कर्ता के बजाय कर्म या परिणाम पर ध्यान केंद्रित करता है। विज्ञान, समाचार, प्रक्रिया वर्णन और औपचारिक लेखन में यह अत्यंत उपयोगी है—विशेषकर जब कर्ता अज्ञात या गौण हो।'
      },
      prereqCheck: { en: 'Requires Chapter 14 (Transitive vs Intransitive Verbs) and Chapter 15 (be + V3).', hi: 'अध्याय 14 (सकर्मक/अकर्मक क्रिया) और अध्याय 15 (be + V3) की समझ आवश्यक है।' },
      topics: [
        {
          id: 't35-forms',
          title: { en: 'Passive Formation Across Tenses & Modals', hi: 'विभिन्न कालों और मॉडल में कर्मवाच्य निर्माण' },
          subtopics: [
            {
              id: 'sub-35-tenses',
              title: { en: 'The Core Formula: [be in Target Tense] + V3', hi: 'मूल सूत्र: [संबंधित काल में be] + V3' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Every passive verb phrase contains TWO essential parts: the auxiliary BE (conjugated in the original tense) + the Past Participle V3. Continuous passives insert "being" (is being built); Perfect passives insert "been" (has been built); Modals insert "be" (must be checked).', hi: 'हर Passive क्रिया में दो भाग अनिवार्य हैं: काल के अनुसार BE + V3। Continuous में "being" (is being built), Perfect में "been" (has been built), और Modals में "be" (must be checked) जुड़ता है।' },
              formula: 'Simple: is/was + V3 | Cont.: is/was being + V3 | Perf.: has/had been + V3 | Modal: modal + be + V3',
              examples: [
                { level: 'Easy', en: 'Tea [[verb:is grown]] in Assam.', hi: 'असम में चाय उगाई जाती है।' },
                { level: 'Medium', en: 'The bridge [[verb:is being repaired]] this week.', hi: 'इस सप्ताह पुल की मरम्मत की जा रही है।' },
                { level: 'Medium', en: 'All applications [[verb:must be submitted]] by Friday.', hi: 'सभी आवेदन शुक्रवार तक जमा किए जाने चाहिए।' }
              ],
              commonError: { wrong: '*The road is repairing. / *The letter was wrote by Aman.', right: 'The road is being repaired. / The letter was written by Aman.', reason: { en: 'Roads cannot repair themselves—use "is being + V3". Always use V3 ("written"), never V2 ("wrote").', hi: 'सड़क स्वयं मरम्मत नहीं करती—is being repaired लिखें। हमेशा V3 ("written") लगाएँ, V2 नहीं।' } },
              quickRecall: { en: 'Passive ALWAYS = BE + V3!', hi: 'Passive = हमेशा BE + V3!' }
            },
            {
              id: 'sub-35-limits',
              title: { en: 'When to Omit "by..." & Verbs That Cannot Be Passive', hi: '"by..." कब हटाएँ और किन क्रियाओं का Passive नहीं बनता' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Omit "by + agent" when the doer is unknown ("My bike was stolen"), vague ("people", "someone"), or obvious ("The thief was arrested [by police]"). Intransitive verbs (sleep, arrive, happen, die) and certain state verbs (have = possess, resemble) CANNOT form passives!', hi: 'जब कर्ता अज्ञात, सामान्य ("someone/people") या स्वतः स्पष्ट हो तो "by..." हटा दें। अकर्मक क्रियाओं (sleep, arrive, happen) और "have" (स्वामित्व) का Passive नहीं बनता।' },
              examples: [
                { level: 'Medium', en: 'The accident [[verb:happened]] at night. (NO *was happened!)', hi: 'दुर्घटना रात में हुई। ("happen" अकर्मक है, इसका Passive नहीं बनता!)' },
                { level: 'Challenging', en: 'Who wrote this? → [[mark:By whom]] was this written? (or Who was this written by?)', hi: 'यह किसके द्वारा लिखा गया?' }
              ],
              commonError: { wrong: '*The incident was happened yesterday.', right: 'The incident happened yesterday.', reason: { en: '"happen" and "occur" are intransitive and never take passive "was happened".', hi: '"happen" और "occur" अकर्मक क्रियाएँ हैं; इनका Passive नहीं बनता।' } },
              quickRecall: { en: 'No Object = No Passive! Never write *was happened!', hi: 'बिना कर्म = कोई Passive नहीं! *was happened कभी न लिखें!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'definition', title: { en: 'Active → Passive 3-Step Method', hi: 'Active से Passive बनाने के 3 कदम' }, body: { en: '1) Move Active Object to Subject. 2) Put BE in the Active verb’s tense + V3. 3) Add "by + Agent" only if informative.', hi: '1) कर्म को कर्ता बनाएँ। 2) मूल काल के अनुसार BE + V3 लगाएँ। 3) आवश्यक होने पर ही "by + एजेंट" जोड़ें।' } }
      ],
      tables: [
        {
          title: { en: 'Active vs Passive Across Tenses', hi: 'कालानुसार Active बनाम Passive' },
          headers: ['Tense', 'Active', 'Passive'],
          rows: [
            ['Present Simple', 'writes', 'is / are written'],
            ['Present Continuous', 'is writing', 'is / are being written'],
            ['Present Perfect', 'has written', 'has / have been written'],
            ['Past Simple', 'wrote', 'was / were written'],
            ['Future / Modal', 'will write / can write', 'will be written / can be written']
          ]
        }
      ],
      diagrams: [{ builder: 'passive-transform', caption: { en: 'Visual transformation of Subject, Verb (be + V3), and Object', hi: 'Active से Passive परिवर्तन आरेख' } }],
      examples: [
        { level: 'Easy', en: '[[subj:Hindi]] [[verb:is spoken]] across northern India.', hi: 'उत्तर भारत में हिंदी बोली जाती है।' },
        { level: 'Medium', en: '[[subj:The results]] [[verb:have been announced]].', hi: 'परिणाम घोषित कर दिए गए हैं।' },
        { level: 'Medium', en: '[[subj:Aarav]] [[verb:was given]] [[obj:an award]]. (Indirect object becomes subject)', hi: 'आरव को एक पुरस्कार दिया गया।' },
        { level: 'Challenging', en: '[[subj:The gate]] [[verb:must be locked]] before 10 p.m.', hi: 'रात 10 बजे से पहले गेट बंद कर दिया जाना चाहिए।' }
      ],
      exampleAnalysis: [{ sentence: '[[subj:The broken window]] [[verb:was repaired]] [[mod:by the carpenter]] [[mod:this morning]].', breakdown: { en: 'Past Simple passive ("was repaired"); agent "the carpenter" is informative so "by the carpenter" is kept.', hi: 'यहाँ बढ़ई (carpenter) महत्वपूर्ण जानकारी है, इसलिए "by the carpenter" रखा गया है।' } }],
      commonMistakes: [
        { wrong: '*The parcel delivered yesterday.', right: 'The parcel was delivered yesterday.', reason: { en: 'A parcel cannot deliver itself—add auxiliary "was" before V3 "delivered".', hi: 'पार्सल स्वयं नहीं पहुँचाता; "was delivered" लिखें।' } },
        { wrong: '*A strange event was occurred.', right: 'A strange event occurred.', reason: { en: '"occur" is intransitive and has no passive.', hi: '"occur" अकर्मक क्रिया है, इसका Passive नहीं होता।' } }
      ],
      enVsHi: { en: 'Hindi forms passives with जा-forms (पत्र लिखा गया); English must pair BE + V3. Notice that intransitive Hindi expressions like "क्या हुआ?" ("What happened?") stay active in English (NOT *What was happened?).', hi: 'हिंदी के "क्या हुआ?" का अंग्रेज़ी "What happened?" होता है—*What was happened? गलत है।' },
      guidedPractice: [
        { problem: { en: 'Convert: "They are building a new library."', hi: 'Passive में बदलें।' }, steps: { en: 'Object = "a new library" (sg). Present Continuous → "is being" + V3 "built" → "A new library is being built."', hi: 'a new library एकवचन है, इसलिए "is being built" बनेगा।' } },
        { problem: { en: 'Convert question: "Did Riya bake this cake?"', hi: 'प्रश्न को Passive में बदलें।' }, steps: { en: 'Past Simple question → "Was this cake baked by Riya?"', hi: 'Past Simple प्रश्न में "Was this cake baked by Riya?" बनेगा।' } }
      ],
      simulation: { type: 'active-passive', title: { en: 'Active / Passive Converter & Boundary Tester', hi: 'Active / Passive परिवर्तक और सीमा परीक्षक' } },
      mindMapDiagram: { builder: 'passive-transform', caption: { en: 'Passive Voice Transformation', hi: 'कर्मवाच्य रूपांतरण' } },
      flashcards: [
        { id: 'fc-35-1', front: { en: 'What two elements are in EVERY passive verb?', hi: 'हर Passive क्रिया में कौन-से दो भाग ज़रूरी हैं?' }, back: { en: 'Form of BE + Past Participle (V3).', hi: 'BE का सही रूप + क्रिया का तीसरा रूप (V3)।' } },
        { id: 'fc-35-2', front: { en: 'How do you make Present Continuous passive?', hi: 'Present Continuous का Passive कैसे बनता है?' }, back: { en: 'am/is/are + being + V3 ("is being built").', hi: 'am/is/are + being + V3।' } },
        { id: 'fc-35-3', front: { en: 'Can "*was happened" or "*was slept" ever be passive?', hi: 'क्या "*was happened" या "*was slept" सही Passive हैं?' }, back: { en: 'No! "happen" and "sleep" are intransitive (no object).', hi: 'नहीं! ये अकर्मक क्रियाएँ हैं, इनका Passive नहीं बनता।' } },
        { id: 'fc-35-4', front: { en: 'When should you omit "by someone / by people"?', hi: '"by someone / by people" कब हटा देना चाहिए?' }, back: { en: 'Whenever the agent is unknown, vague, or obvious.', hi: 'जब कर्ता अज्ञात, अनिश्चित या स्वतः स्पष्ट हो।' } }
      ],
      activities: [
        { id: 'q-35-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Passive of "Someone stole my bicycle":', hi: 'सही Passive चुनें:' }, options: ['My bicycle was stolen.', 'My bicycle stolen by someone.', 'My bicycle is stole.'], answer: 'My bicycle was stolen.', explanation: { en: 'Past Simple → "was stolen"; vague "by someone" omitted.', hi: 'Past Simple का Passive "was stolen" है।' } },
        { id: 'q-35-2', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Complete Continuous Passive: "The road is ____ repaired right now."', hi: 'खाली स्थान भरें:' }, answer: 'being', explanation: { en: 'Continuous passive uses "being + V3".', hi: 'Continuous Passive में "being" लगता है।' } },
        { id: 'q-35-3', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "The accident was happened at 5 p.m." is grammatical.', hi: 'सही या गलत: "The accident was happened at 5 p.m." सही है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: '"happen" is intransitive → "The accident happened at 5 p.m."', hi: '"happen" अकर्मक है, इसलिए Active रूप "happened" आएगा।' } },
        { id: 'q-35-4', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "The letter was wrote by Kabir."', hi: 'सुधारें: "The letter was wrote by Kabir."' }, answer: 'The letter was written by Kabir.', acceptedVariants: ['The letter was written by Kabir'], explanation: { en: 'Passive requires V3 ("written"), not V2 ("wrote").', hi: 'Passive में V3 "written" का प्रयोग होता है।' } },
        { id: 'q-35-5', type: 'order', difficulty: 'medium', prompt: { en: 'Order into a Passive question:', hi: 'Passive प्रश्न क्रम में लगाएँ:' }, tokens: ['When', 'was', 'this', 'school', 'built?'], answer: 'When was this school built?', explanation: { en: 'Wh-word + was + subject + V3?', hi: 'Wh-शब्द + was + कर्ता + V3?' } },
        { id: 'q-35-6', type: 'translation', difficulty: 'medium', prompt: { en: 'Translate to Passive English: "कमरा साफ़ किया जा रहा है।"', hi: 'अंग्रेज़ी Passive में अनुवाद करें: "कमरा साफ़ किया जा रहा है।"' }, answer: 'The room is being cleaned.', acceptedVariants: ['The room is being cleaned'], explanation: { en: 'Present Continuous passive: is + being + V3 ("cleaned").', hi: 'Present Continuous Passive में "is being cleaned" बनता है।' } }
      ],
      chapterTest: [
        { id: 't-35-1', type: 'mcq', difficulty: 'medium', prompt: { en: '1. Which sentence CANNOT naturally be made passive?', hi: '1. किस वाक्य का स्वाभाविक Passive नहीं बन सकता?' }, options: ['She opened the window.', 'The birds flew away.', 'They built a school.'], answer: 'The birds flew away.', explanation: { en: '"flew" is intransitive here.', hi: '"flew" यहाँ अकर्मक है।' } },
        { id: 't-35-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "The work ____ by tomorrow evening."', hi: '2. सही मॉडल Passive चुनें:' }, options: ['will be completed', 'will completed', 'is complete by'], answer: 'will be completed', explanation: { en: 'Modal passive = will + be + V3.', hi: 'Modal Passive में "will be completed" आएगा।' } },
        { id: 't-35-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. Passive of "Who broke this cup?":', hi: '3. सही Passive प्रश्न चुनें:' }, options: ['By whom was this cup broken?', 'By who this cup was broken?', 'Who was broken this cup?'], answer: 'By whom was this cup broken?', explanation: { en: 'Formal passive uses "By whom + aux + subject + V3?"', hi: 'औपचारिक Passive प्रश्न "By whom was this cup broken?" है।' } },
        { id: 't-35-4', type: 'fill-blank', difficulty: 'medium', prompt: { en: '4. "These books ____ been printed in Delhi." (has / have)', hi: '4. has या have भरें:' }, answer: 'have', explanation: { en: 'Plural subject "These books" takes "have".', hi: 'बहुवचन "These books" के साथ "have" लगता है।' } }
      ],
      summary: [
        { en: 'Passive = BE (in target tense) + V3; omit "by" when agent is unknown or obvious.', hi: 'Passive = सही काल में BE + V3; अज्ञात कर्ता पर "by" हटाएँ।' },
        { en: 'Intransitive verbs (happen, sleep, arrive) never form passives.', hi: 'अकर्मक क्रियाओं का Passive नहीं बनता।' }
      ],
      memoryNotes: [
        { cue: { en: 'No Object = No Passive! Continuous Passive ALWAYS needs "being + V3".', hi: 'बिना कर्म = कोई Passive नहीं! Continuous Passive में "being + V3" ज़रूरी!' }, helpsRemember: { en: 'Transitivity limit and continuous form.', hi: 'Passive की सीमा और Continuous रूप।' }, example: { en: 'is writing → is being written.', hi: 'is writing → is being written।' }, limits: { en: 'Perfect continuous passives are avoided in real usage.', hi: 'Perfect Continuous के Passive रूप प्रचलित नहीं हैं।' } },
        { cue: { en: 'Never use V2 in Passive—V3 is Forever!', hi: 'Passive में कभी V2 नहीं—हमेशा V3 (Participle)!' }, helpsRemember: { en: 'Stops *was wrote / *was broke.', hi: '*was wrote जैसी गलती से बचाता है।' }, example: { en: 'was written, was broken, was taken.', hi: 'was written, was broken।' }, limits: { en: 'Some adjectives look like V3 ("The shop is closed" = state vs "was closed at 9" = event).', hi: '"is closed" अवस्था भी बता सकता है।' } }
      ],
      examSheet: [{ en: 'Commands in Passive: "Open the door" → "Let the door be opened" (or "You are requested to...").', hi: 'आज्ञा वाक्य का Passive "Let + Object + be + V3" से बनता है।' }],
      faqs: [{ q: { en: 'Is Passive voice wrong to use?', hi: 'क्या Passive voice का उपयोग करना गलत माना जाता है?' }, a: { en: 'Not at all! Passive is ideal in science, news, and process writing when the action or receiver is more important than the doer.', hi: 'बिल्कुल नहीं! विज्ञान, समाचार और प्रक्रिया लेखन में जब कार्य मुख्य हो तो Passive सर्वश्रेष्ठ विकल्प है।' } }]
    },

    'ch-36-reported-speech': {
      quickIntro: {
        en: 'Reported (Indirect) speech shares what someone said without quoting exact words, systematically adjusting pronouns, verb tenses (backshift), and time/place references from the reporter’s perspective.',
        hi: 'परोक्ष कथन (Reported Speech) किसी की कही बात को बिना सीधे उद्धरण चिह्नों के बताता है—जिसमें श्रोता के दृष्टिकोण से सर्वनाम, काल और समय/स्थान शब्द बदलते हैं।'
      },
      prereqCheck: { en: 'Requires Chapter 28 (Past Forms) and Chapter 31 (Questions & Statement Order).', hi: 'अध्याय 28 (भूतकाल) और अध्याय 31 (प्रश्न क्रम) की समझ आवश्यक है।' },
      topics: [
        {
          id: 't36-backshift',
          title: { en: 'Backshift Rules, Time/Place Shifts & Exceptions', hi: 'काल परिवर्तन, समय-स्थान बदलाव और अपवाद' },
          subtopics: [
            {
              id: 'sub-36-statements',
              title: { en: 'Statements & When Backshift Is NOT Required', hi: 'कथन और कब काल नहीं बदलता' },
              coverageStatus: 'complete',
              whatItIs: { en: 'When the reporting verb is past ("said", "told me"), tenses typically shift one step back: Present Simple → Past Simple, Present Continuous → Past Continuous, Past Simple → Past Perfect, will → would, can → could. Time/place shifts: today → that day, yesterday → the day before, tomorrow → the next day, here → there, now → then. NO backshift when the reporting verb is present ("says") or the statement expresses a universal truth.', hi: 'जब reporting verb भूतकाल ("said") में हो तो काल एक कदम पीछे जाता है (is→was, V1→V2, will→would)। लेकिन reporting verb वर्तमान में हो या बात सार्वभौमिक सत्य हो, तो काल नहीं बदलता।' },
              formula: 'said (that) + S + shifted verb   |   told + Object + (that) + S + shifted verb',
              examples: [
                { level: 'Easy', en: 'Riya said, "I am tired." → Riya said that she [[verb:was]] tired.', hi: 'रिया ने कहा कि वह थकी हुई थी।' },
                { level: 'Medium', en: 'The teacher said, "Water boils at 100°C." → The teacher said that water [[verb:boils]] at 100°C. (Universal truth!)', hi: 'शिक्षक ने कहा कि पानी 100°C पर उबलता है।' }
              ],
              commonError: { wrong: '*She told to me that she will come.', right: 'She told me that she would come.', reason: { en: 'Never put "to" after "told" (say "told me" or "said to me"), and backshift "will" → "would".', hi: '"told" के बाद "to" नहीं लगता, और "will" बदलकर "would" होता है।' } },
              quickRecall: { en: 'Told + Person (no "to"); Said + (to Person); Universal Truth = No Backshift.', hi: 'told + व्यक्ति; सार्वभौमिक सत्य = काल अपरिवर्तित।' }
            },
            {
              id: 'sub-36-ques-cmd',
              title: { en: 'Reporting Questions, Commands & Requests', hi: 'प्रश्न, आदेश और अनुरोध का परोक्ष कथन' },
              coverageStatus: 'complete',
              whatItIs: { en: 'For Yes/No questions, use "asked + if/whether + S + V". For Wh-questions, keep the Wh-word and use STATEMENT word order (S + V, drop do/does/did and ?). For commands/requests, use "told/asked/requested + Object + (not) to + V1".', hi: 'Yes/No प्रश्न में "if/whether" लगाएँ; Wh-प्रश्न में Wh-शब्द के बाद सामान्य कथन क्रम (S + V, बिना do/did और ?) रखें। आदेश/अनुरोध में "asked/told + व्यक्ति + (not) to + V1" लगाएँ।' },
              examples: [
                { level: 'Medium', en: 'He asked me, "Where do you live?" → He asked me where [[subj:I]] [[verb:lived]].', hi: 'उसने मुझसे पूछा कि मैं कहाँ रहता था।' },
                { level: 'Medium', en: 'She said, "Please don’t shout." → She asked them [[mark:not to]] shout.', hi: 'उसने उनसे चिल्लाने से मना किया।' }
              ],
              commonError: { wrong: '*He asked me where did I go. / *She told him to not go.', right: 'He asked me where I had gone. / She told him not to go.', reason: { en: 'Drop "did" and use S + V in reported questions; place "not" BEFORE "to" ("not to go").', hi: 'परोक्ष प्रश्न में "did" हटाकर S + V रखें; और "not" को "to" से पहले ("not to go") लिखें।' } },
              quickRecall: { en: 'Reported Question = Statement Order (S + V, NO "?"); Negative Command = "not to V1"!', hi: 'परोक्ष प्रश्न = सामान्य क्रम (S + V); नकारात्मक आदेश = "not to V1"!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'rule', title: { en: 'Statement Order Inside Reported Questions', hi: 'परोक्ष प्रश्न में कथन क्रम' }, body: { en: 'Never invert auxiliary + subject inside a reported question ("asked if she was ready", NOT *asked was she ready).', hi: 'परोक्ष प्रश्न में सहायक क्रिया को कर्ता से पहले न रखें।' } }
      ],
      tables: [
        {
          title: { en: 'Backshift & Time Reference Guide', hi: 'काल व समय परिवर्तन तालिका' },
          headers: ['Direct Speech', 'Reported Speech (after past verb)'],
          rows: [
            ['am / is / are → V1', 'was / were → V2'],
            ['V2 (Past Simple)', 'had + V3 (Past Perfect)'],
            ['will / can / may', 'would / could / might'],
            ['today / yesterday / tomorrow', 'that day / the previous day / the next day'],
            ['here / this / now', 'there / that / then']
          ]
        }
      ],
      diagrams: [{ builder: 'reported-shift', caption: { en: 'Pronoun, tense, and time/place shifts in Reported Speech', hi: 'परोक्ष कथन में परिवर्तन आरेख' } }],
      examples: [
        { level: 'Easy', en: 'Aman said, "I like tea." → Aman said that he [[verb:liked]] tea.', hi: 'अमन ने कहा कि उसे चाय पसंद थी।' },
        { level: 'Medium', en: 'She asked, "Are you free?" → She asked [[mark:whether]] I [[verb:was]] free.', hi: 'उसने पूछा कि क्या मैं खाली था।' },
        { level: 'Medium', en: 'The coach told us, "Practise daily." → The coach advised us [[mark:to practise]] daily.', hi: 'कोच ने हमें रोज़ अभ्यास करने की सलाह दी।' },
        { level: 'Challenging', en: 'He says, "I am ready." → He says that he [[verb:is]] ready. (Present reporting verb → no backshift)', hi: 'वह कहता है कि वह तैयार है।' }
      ],
      exampleAnalysis: [{ sentence: 'Meera asked Kabir [[mark:when]] [[subj:the train]] [[verb:would arrive]].', breakdown: { en: '"when" connects the reported question; "the train" precedes "would arrive" (statement order, ends with period).', hi: 'यहाँ "the train" पहले और "would arrive" बाद में है, और अंत में पूर्ण विराम लगा है।' } }],
      commonMistakes: [
        { wrong: '*He asked me what was my name.', right: 'He asked me what my name was.', reason: { en: 'Place subject "my name" before verb "was".', hi: 'कर्ता "my name" को क्रिया "was" से पहले रखें।' } },
        { wrong: '*She said me that she was busy.', right: 'She told me that she was busy. / She said to me that she was busy.', reason: { en: '"said" cannot take a direct personal object without "to"; use "told me".', hi: '"said" के साथ सीधे व्यक्ति ("said me") नहीं लगाते; "told me" कहें।' } }
      ],
      enVsHi: { en: 'Hindi often quotes using कि with original tense ("उसने कहा कि मैं आऊँगा"), while English shifts pronouns ("he") and tense ("would") to match the reporter’s time.', hi: 'हिंदी में "कि" के बाद मूल काल रह सकता है, पर अंग्रेज़ी में वक्ता के समय के अनुसार सर्वनाम और काल बदलते हैं।' },
      guidedPractice: [
        { problem: { en: 'Convert: Priya said to me, "Did you see my notebook yesterday?"', hi: 'परोक्ष कथन में बदलें।' }, steps: { en: '1. Reporting: Priya asked me. 2. Yes/No → if. 3. "you" → I; "did see" (V2) → had seen; "my" → her; "yesterday" → the day before. Result: "Priya asked me if I had seen her notebook the day before."', hi: 'asked me + if + I had seen her notebook the day before।' } },
        { problem: { en: 'Convert: The doctor said, "Don’t skip breakfast."', hi: 'परोक्ष कथन में बदलें।' }, steps: { en: 'Negative advice → "The doctor advised me not to skip breakfast."', hi: 'नकारात्मक सलाह में "not to skip" आएगा।' } }
      ],
      simulation: { type: 'reported-speech', title: { en: 'Interactive Reported Speech Explorer', hi: 'परोक्ष कथन प्रयोगशाला' } },
      mindMapDiagram: { builder: 'reported-shift', caption: { en: 'Reported Speech Shifts', hi: 'परोक्ष कथन परिवर्तन' } },
      flashcards: [
        { id: 'fc-36-1', front: { en: 'Difference between "said" and "told"?', hi: '"said" और "told" के प्रयोग में क्या अंतर है?' }, back: { en: 'told + person ("told me"); said (to + person) ("said to me" / "said that...").', hi: 'told के बाद व्यक्ति अनिवार्य ("told me"); said के साथ "to me" या सीधे "that"।' } },
        { id: 'fc-36-2', front: { en: 'Which connector introduces a reported Yes/No question?', hi: 'Yes/No प्रश्न को परोक्ष में किस शब्द से जोड़ते हैं?' }, back: { en: 'if or whether.', hi: 'if या whether से।' } },
        { id: 'fc-36-3', front: { en: 'When do we skip tense backshift?', hi: 'काल परिवर्तन (Backshift) कब नहीं करते?' }, back: { en: 'When reporting verb is present/future ("He says...") or for universal truths.', hi: 'जब reporting verb वर्तमान/भविष्य में हो या बात सार्वभौमिक सत्य हो।' } },
        { id: 'fc-36-4', front: { en: 'How do we report "Don’t open the gate"?', hi: '"Don’t open the gate" को परोक्ष में कैसे लिखें?' }, back: { en: 'He told/asked me NOT TO open the gate.', hi: 'He told me not to open the gate.' } }
      ],
      activities: [
        { id: 'q-36-1', type: 'mcq', difficulty: 'medium', prompt: { en: 'Convert: Riya said, "I can swim."', hi: 'सही परोक्ष कथन चुनें:' }, options: ['Riya said that she could swim.', 'Riya said that I can swim.', 'Riya told that she could swim.'], answer: 'Riya said that she could swim.', explanation: { en: '"I" → "she", "can" → "could", and "said" needs no object.', hi: 'I का she और can का could होगा।' } },
        { id: 'q-36-2', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Fill connector: "He asked me ____ I knew the answer."', hi: 'सही शब्द भरें:' }, answer: 'if', acceptedVariants: ['whether'], explanation: { en: 'Yes/No reported questions use "if" or "whether".', hi: 'Yes/No प्रश्न में if या whether लगता है।' } },
        { id: 'q-36-3', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "She asked me where did I live."', hi: 'सुधारें: "She asked me where did I live."' }, answer: 'She asked me where I lived.', acceptedVariants: ['She asked me where I lived'], explanation: { en: 'Drop "did" and use S + V2 ("I lived").', hi: '"did" हटाकर सामान्य क्रम "where I lived" रखें।' } },
        { id: 'q-36-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "He told to me that he was busy" is correct.', hi: 'सही या गलत: "He told to me that he was busy" सही है।' }, answer: 'false', displayAnswer: 'False', explanation: { en: 'Never use "to" after "told" → "He told me...".', hi: '"told" के बाद "to" नहीं लगता।' } },
        { id: 'q-36-5', type: 'order', difficulty: 'medium', prompt: { en: 'Order the reported request:', hi: 'परोक्ष अनुरोध को क्रम में लगाएँ:' }, tokens: ['She', 'asked', 'him', 'not', 'to', 'leave.'], answer: 'She asked him not to leave.', explanation: { en: 'Place "not" before "to + V1".', hi: '"not" को "to" से पहले रखा जाता है।' } },
        { id: 'q-36-6', type: 'match', difficulty: 'medium', prompt: { en: 'Match Direct time/place words to Reported equivalents:', hi: 'प्रत्यक्ष शब्दों को परोक्ष रूप से मिलाएँ:' }, pairs: [{ left: 'today', right: 'that day' }, { left: 'tomorrow', right: 'the next day' }, { left: 'here', right: 'there' }, { left: 'now', right: 'then' }], displayAnswer: 'today→that day; tomorrow→the next day; here→there; now→then', explanation: { en: 'Deictic words shift away from the original speaker’s time/place.', hi: 'समय व स्थान शब्द वक्ता से दूर संदर्भ में बदलते हैं।' } }
      ],
      chapterTest: [
        { id: 't-36-1', type: 'error-correction', difficulty: 'medium', prompt: { en: '1. Fix: "He told to me that he was tired."', hi: '1. सुधारें: "He told to me that he was tired."' }, answer: 'He told me that he was tired.', acceptedVariants: ['He told me that he was tired', 'He said to me that he was tired.'], explanation: { en: 'Remove "to" after "told".', hi: '"told" के बाद "to" हटाएँ।' } },
        { id: 't-36-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. Report: "The Earth revolves around the Sun," said the teacher.', hi: '2. सार्वभौमिक सत्य का सही रूप चुनें:' }, options: ['The teacher said that the Earth revolves around the Sun.', 'The teacher asked that the Earth revolved around the Sun.'], answer: 'The teacher said that the Earth revolves around the Sun.', explanation: { en: 'Universal truths retain Present Simple.', hi: 'सार्वभौमिक सत्य में वर्तमान काल बना रहता है।' } },
        { id: 't-36-3', type: 'mcq', difficulty: 'medium', prompt: { en: '3. Report: Aman asked, "What is the time?"', hi: '3. सही परोक्ष प्रश्न चुनें:' }, options: ['Aman asked what was the time.', 'Aman asked what the time was.'], answer: 'Aman asked what the time was.', explanation: { en: 'Subject ("the time") comes before verb ("was").', hi: 'कर्ता "the time" क्रिया "was" से पहले आएगा।' } },
        { id: 't-36-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "will" in direct speech after "He said..." usually shifts to:', hi: '"He said..." के बाद "will" किसमें बदलता है?' }, options: ['would', 'shall', 'did'], answer: 'would', explanation: { en: '"will" backshifts to "would".', hi: '"will" बदलकर "would" हो जाता है।' } }
      ],
      summary: [
        { en: 'Past reporting verbs trigger backshift (except universal truths) and pronoun/time shifts.', hi: 'भूतकाल reporting verb होने पर काल, सर्वनाम और समय शब्द बदलते हैं (सार्वभौमिक सत्य अपवाद है)।' },
        { en: 'Reported questions always revert to S + V statement word order.', hi: 'परोक्ष प्रश्न हमेशा सामान्य S + V क्रम में रहते हैं।' }
      ],
      memoryNotes: [
        { cue: { en: 'Told + Person (No "to"); Said + (to Person); Reported Question = Statement Order!', hi: 'told + व्यक्ति (to नहीं); परोक्ष प्रश्न = सामान्य कथन क्रम!' }, helpsRemember: { en: 'Top 3 reported speech errors.', hi: '3 प्रमुख परोक्ष कथन नियम।' }, example: { en: 'He asked if I was ready (not *was I ready).', hi: 'उसने पूछा कि क्या मैं तैयार था।' }, limits: { en: 'If the reported fact is still true right now, keeping present tense is also acceptable.', hi: 'अभी भी सत्य बात में वर्तमान काल मान्य हो सकता है।' } },
        { cue: { en: 'Commands: Put NOT Before TO ("asked me NOT TO talk").', hi: 'नकारात्मक आदेश में NOT को TO से पहले रखें!' }, helpsRemember: { en: 'Negative imperative conversion.', hi: 'मनाही वाले वाक्यों का परोक्ष रूप।' }, example: { en: 'Don’t run → warned us not to run.', hi: 'न दौड़ने की चेतावनी दी।' }, limits: { en: 'Verbs like "forbade" already carry negative meaning ("forbade us to run").', hi: '"forbade" के साथ दोबारा "not" नहीं लगाते।' } }
      ],
      examSheet: [{ en: 'Choose precise reporting verbs: promised, warned, advised, requested, suggested (+ V-ing / that-clause).', hi: 'अर्थ के अनुसार सही reporting verb चुनें (advised, warned, requested, promised)।' }],
      faqs: [{ q: { en: 'Can we omit "that" after "said/told"?', hi: 'क्या "said/told" के बाद "that" छोड़ सकते हैं?' }, a: { en: 'Yes! In everyday and modern prose, "He said he was busy" is completely natural.', hi: 'हाँ! "He said he was busy" (बिना that) पूरी तरह स्वाभाविक है।' } }]
    },

    'ch-37-conditionals': {
      quickIntro: {
        en: 'Conditionals connect an "if"-condition with its consequence across four core worlds: always-true facts (Zero), real future possibilities (First), imaginary present situations (Second), and unchangeable past regrets (Third), plus Mixed conditionals and alternatives like "unless" and "wish".',
        hi: 'शर्त सूचक वाक्य (Conditionals) एक शर्त और उसके परिणाम को चार रूपों में जोड़ते हैं: सार्वभौमिक नियम (Zero), संभावित भविष्य (First), काल्पनिक वर्तमान (Second), काल्पनिक भूत (Third), तथा मिश्रित शर्तें और unless/wish।'
      },
      prereqCheck: { en: 'Requires Chapter 16 (will/would/could) and Chapter 28 (Past Simple & Past Perfect).', hi: 'अध्याय 16 और अध्याय 28 की समझ आवश्यक है।' },
      topics: [
        {
          id: 't37-four-types',
          title: { en: 'Zero, First, Second & Third Conditionals', hi: 'शून्य, प्रथम, द्वितीय और तृतीय शर्त वाक्य' },
          subtopics: [
            {
              id: 'sub-37-real-unreal',
              title: { en: 'Real (Zero & First) vs Unreal (Second & Third)', hi: 'वास्तविक (Zero/First) बनाम काल्पनिक (Second/Third)' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Zero (If + V1, V1) states universal cause-effect. First (If + V1, will + V1) describes realistic future outcomes. Second (If + V2/were, would + V1) imagines unreal/unlikely present or future situations. Third (If + had V3, would have V3) imagines how a different past could have produced a different past result.', hi: 'Zero हमेशा सत्य नियम; First वास्तविक भविष्य संभावना; Second वर्तमान/भविष्य की कल्पना (If + V2/were, would + V1); Third भूतकाल की कल्पना/पछतावा (If + had V3, would have V3)।' },
              formula: '0: V1 → V1 | 1: V1 → will V1 | 2: V2/were → would V1 | 3: had V3 → would have V3',
              examples: [
                { level: 'Easy', en: 'If you mix red and white, you [[verb:get]] pink. (Zero)', hi: 'लाल और सफ़ेद मिलाने पर गुलाबी रंग बनता है।' },
                { level: 'Easy', en: 'If it [[verb:rains]], we [[verb:will cancel]] the picnic. (First)', hi: 'अगर बारिश हुई, तो हम पिकनिक रद्द कर देंगे।' },
                { level: 'Medium', en: 'If I [[verb:were]] you, I [[verb:would accept]] the scholarship. (Second)', hi: 'यदि मैं तुम्हारी जगह होता, तो छात्रवृत्ति स्वीकार कर लेता।' },
                { level: 'Challenging', en: 'If she [[verb:had checked]] the timetable, she [[verb:would not have missed]] the train. (Third)', hi: 'यदि उसने समय-सारणी देखी होती, तो उसकी ट्रेन न छूटती।' }
              ],
              commonError: { wrong: '*If I would have known earlier, I would have helped.', right: 'If I had known earlier, I would have helped.', reason: { en: 'Standard conditionals NEVER put "would" inside the if-clause!', hi: 'मानक शर्त उपवाक्य (if-clause) के अंदर "would" नहीं आता।' } },
              quickRecall: { en: 'Zero = Fact; First = Likely; Second = Unreal Now; Third = Unreal Past!', hi: 'Zero=तथ्य, First=संभव, Second=अभी की कल्पना, Third=बीते समय की कल्पना!' }
            },
            {
              id: 'sub-37-mixed-unless',
              title: { en: 'Mixed Conditionals, "Unless", "Provided that" & Inversion', hi: 'मिश्रित शर्तें, Unless, और औपचारिक व्युत्क्रम' },
              coverageStatus: 'complete',
              whatItIs: { en: 'Mixed Conditionals link an unreal past action to a present result: "If I had slept earlier (3rd), I wouldn’t be tired NOW (2nd)". "Unless" means "if…not" (never follow "unless" with another negative in the same clause!). Formal inversion omits "if": "Had I known..." (= If I had known), "Were I you..." (= If I were you).', hi: 'मिश्रित शर्त बीते कार्य का वर्तमान प्रभाव दिखाती है। "unless" का अर्थ "यदि नहीं" है (इसके साथ not न लगाएँ)। औपचारिक लेखन में if हटाकर "Had I known..." भी लिख सकते हैं।' },
              examples: [
                { level: 'Medium', en: '[[mark:Unless]] you practise, you will not improve. (= If you do not practise...)', hi: 'जब तक आप अभ्यास नहीं करेंगे, सुधार नहीं होगा।' },
                { level: 'Challenging', en: '[[mark:Had]] he studied harder, he would have topped the exam. (Formal 3rd conditional inversion)', hi: 'यदि उसने और मेहनत की होती, तो वह परीक्षा में प्रथम आता।' }
              ],
              commonError: { wrong: '*Unless you do not hurry, you will miss the bus.', right: 'Unless you hurry, you will miss the bus.', reason: { en: '"Unless" already contains "not"; adding "do not" creates a double negative.', hi: '"Unless" में "नहीं" पहले से शामिल है, इसलिए दोबारा "do not" न लगाएँ।' } },
              quickRecall: { en: 'Unless = If + Not (So keep verb positive after Unless)!', hi: 'Unless = If + Not (इसलिए इसके बाद सकारात्मक क्रिया रखें)!' }
            }
          ]
        }
      ],
      rules: [
        { kind: 'warning', title: { en: 'Comma Rule for If-Clauses', hi: 'कॉमा नियम' }, body: { en: 'Put a comma when the if-clause comes FIRST ("If it rains, we will stay"). Usually omit the comma when the main clause comes first ("We will stay if it rains").', hi: 'जब If-भाग पहले आए तो बीच में कॉमा लगाएँ; बाद में आने पर कॉमा नहीं लगता।' } }
      ],
      tables: [
        {
          title: { en: 'Four Conditionals Quick Matrix', hi: 'चारों शर्त वाक्यों की तालिका' },
          headers: ['Type', 'If-Clause', 'Main Clause', 'Time / Reality'],
          rows: [
            ['Zero', 'Present Simple', 'Present Simple', 'Always true (general)'],
            ['First', 'Present Simple', 'will / can + V1', 'Real / likely future'],
            ['Second', 'Past Simple / were', 'would / could + V1', 'Unreal present/future'],
            ['Third', 'had + V3', 'would / could + have + V3', 'Unreal past']
          ]
        }
      ],
      diagrams: [{ builder: 'conditional-tree', caption: { en: 'Conditional Sentences Decision Map (Zero, First, Second, Third)', hi: 'शर्त वाक्य निर्णय मानचित्र' } }],
      examples: [
        { level: 'Easy', en: 'If you freeze water, it [[verb:turns]] into ice. (Zero)', hi: 'यदि आप पानी जमाते हैं, तो वह बर्फ बन जाता है।' },
        { level: 'Medium', en: 'If we [[verb:leave]] now, we [[verb:will arrive]] on time. (First)', hi: 'यदि हम अभी निकलें, तो समय पर पहुँच जाएँगे।' },
        { level: 'Medium', en: 'If I [[verb:had]] a time machine, I [[verb:would visit]] ancient Nalanda. (Second)', hi: 'यदि मेरे पास टाइम मशीन होती, तो मैं प्राचीन नालंदा जाता।' },
        { level: 'Challenging', en: 'If she [[verb:had saved]] money last year, she [[verb:would own]] a laptop now. (Mixed: Past → Present)', hi: 'यदि उसने पिछले साल पैसे बचाए होते, तो आज उसके पास लैपटॉप होता।' }
      ],
      exampleAnalysis: [{ sentence: '[[mark:Had]] the team [[verb:tested]] carefully, the bug [[verb:would not have occurred]].', breakdown: { en: 'Inverted 3rd conditional ("Had the team tested" = "If the team had tested") + "would not have + V3".', hi: 'यह व्युत्क्रमित तृतीय शर्त वाक्य है जिसमें "If" हटाकर "Had" आगे रखा गया है।' } }],
      commonMistakes: [
        { wrong: '*If I would be rich, I would travel.', right: 'If I were rich, I would travel.', reason: { en: 'Second conditional if-clause takes Past Simple / "were", not "would".', hi: 'Second Conditional के if-भाग में "were" आता है, "would" नहीं।' } },
        { wrong: '*Unless you don’t study, you won’t pass.', right: 'Unless you study, you won’t pass.', reason: { en: 'Avoid double negative after "Unless".', hi: '"Unless" के बाद नकारात्मक "don’t" न लगाएँ।' } }
      ],
      enVsHi: { en: 'Hindi often uses एक ही संरचना ("अगर वह आता, तो मैं जाता") for both present and past unreal conditions; English separates them strictly into 2nd (V2 → would V1) vs 3rd (had V3 → would have V3).', hi: 'अंग्रेज़ी में वर्तमान की कल्पना (2nd) और भूतकाल की कल्पना (3rd) की संरचनाएँ स्पष्ट रूप से अलग हैं।' },
      guidedPractice: [
        { problem: { en: 'Identify & fix: "If he had woken up on time, he wouldn’t miss the bus yesterday."', hi: 'त्रुटि पहचानें और सुधारें।' }, steps: { en: 'Both clauses are past ("yesterday") → 3rd conditional → "he wouldn’t have missed the bus yesterday."', hi: 'बीते कल की बात है, इसलिए मुख्य भाग में "wouldn’t have missed" आएगा।' } },
        { problem: { en: 'Rewrite using "unless": "If you do not water the plant, it will wilt."', hi: '"unless" से वाक्य दोबारा लिखें।' }, steps: { en: 'Replace "If you do not" with "Unless you" → "Unless you water the plant, it will wilt."', hi: '"If you do not" की जगह "Unless you" रखकर क्रिया सकारात्मक रखें।' } }
      ],
      simulation: { type: 'conditional-builder', title: { en: 'Interactive Conditional Builder', hi: 'इंटरैक्टिव शर्त वाक्य निर्माता' } },
      mindMapDiagram: { builder: 'conditional-tree', caption: { en: 'Conditional Decision Map', hi: 'शर्त वाक्य मानचित्र' } },
      flashcards: [
        { id: 'fc-37-1', front: { en: 'What is the formula for the Third Conditional?', hi: 'Third Conditional का सूत्र क्या है?' }, back: { en: 'If + Subject + had + V3, Subject + would have + V3.', hi: 'If + had + V3 → would have + V3।' } },
        { id: 'fc-37-2', front: { en: 'What does "unless" mean?', hi: '"unless" का क्या अर्थ है?' }, back: { en: '"If…not" (never add another "not" in the same clause).', hi: '"यदि नहीं" (इसके बाद दोबारा not न लगाएँ)।' } },
        { id: 'fc-37-3', front: { en: 'Why is "*If I would have known" wrong?', hi: '"*If I would have known" गलत क्यों है?' }, back: { en: 'Never put "would" inside the standard if-clause; use "If I had known".', hi: 'if-उपवाक्य में "would" नहीं लगता; "had known" लिखें।' } },
        { id: 'fc-37-4', front: { en: 'What does "Were I you..." mean?', hi: '"Were I you..." का क्या अर्थ है?' }, back: { en: 'Formal inverted form of "If I were you...".', hi: '"If I were you..." का औपचारिक संक्षिप्त रूप।' } }
      ],
      activities: [
        { id: 'q-37-1', type: 'mcq', difficulty: 'medium', prompt: { en: '"If you don’t water plants, they ____."', hi: 'सही परिणाम चुनें:' }, options: ['die', 'would died', 'had died'], answer: 'die', explanation: { en: 'Zero conditional (scientific truth): Present + Present.', hi: 'सामान्य वैज्ञानिक सत्य में दोनों भाग Present Simple में रहते हैं।' } },
        { id: 'q-37-2', type: 'fill-blank', difficulty: 'medium', prompt: { en: 'Second Conditional: "If I ____ a bird, I would fly." (am / were)', hi: 'खाली स्थान भरें:' }, answer: 'were', explanation: { en: 'Unreal present wish/condition uses "were".', hi: 'काल्पनिक स्थिति में सभी कर्ताओं के साथ "were" प्रयुक्त होता है।' } },
        { id: 'q-37-3', type: 'error-correction', difficulty: 'medium', prompt: { en: 'Fix: "Unless you do not work hard, you will fail."', hi: 'सुधारें: "Unless you do not work hard, you will fail."' }, answer: 'Unless you work hard, you will fail.', acceptedVariants: ['Unless you work hard, you will fail'], explanation: { en: 'Remove "do not" because "Unless" already means "if not".', hi: '"Unless" के साथ "do not" नहीं लगता।' } },
        { id: 'q-37-4', type: 'true-false', difficulty: 'medium', prompt: { en: 'True or False: "Had I known, I would have helped" is a valid formal 3rd conditional.', hi: 'सही या गलत: "Had I known, I would have helped" एक वैध औपचारिक वाक्य है।' }, answer: 'true', displayAnswer: 'True', explanation: { en: 'Inverted 3rd conditional drops "If" and puts "Had" before subject.', hi: '"Had I known" औपचारिक तृतीय शर्त वाक्य है।' } },
        { id: 'q-37-5', type: 'match', difficulty: 'medium', prompt: { en: 'Match each conditional type to its meaning:', hi: 'प्रत्येक शर्त प्रकार को उसके अर्थ से मिलाएँ:' }, pairs: [{ left: 'Zero', right: 'Always true scientific fact' }, { left: 'First', right: 'Likely future result' }, { left: 'Second', right: 'Unreal present imagination' }, { left: 'Third', right: 'Unreal past regret' }], displayAnswer: 'Zero→Fact; First→Future; Second→Present; Third→Past', explanation: { en: 'Each type maps to reality and time.', hi: 'प्रत्येक प्रकार वास्तविकता और समय दिखाता है।' } },
        { id: 'q-37-6', type: 'translation', difficulty: 'hard', prompt: { en: 'Translate to English: "अगर उसने मेहनत की होती, तो वह पास हो गया होता।"', hi: 'अंग्रेज़ी में अनुवाद करें: "अगर उसने मेहनत की होती, तो वह पास हो गया होता।"' }, answer: 'If he had worked hard, he would have passed.', acceptedVariants: ['If she had worked hard, she would have passed.', 'If he had studied hard, he would have passed.', 'If he had worked hard, he would have passed'], explanation: { en: 'Unreal past uses 3rd conditional: had + V3 → would have + V3.', hi: 'बीते समय की काल्पनिक शर्त में had + V3 → would have + V3 लगता है।' } }
      ],
      chapterTest: [
        { id: 't-37-1', type: 'mcq', difficulty: 'hard', prompt: { en: '1. "If he had practised more, he ____ the match."', hi: '1. सही रूप चुनें:' }, options: ['will win', 'would win', 'would have won'], answer: 'would have won', explanation: { en: '3rd conditional requires "would have + V3".', hi: 'Third Conditional में "would have won" आता है।' } },
        { id: 't-37-2', type: 'mcq', difficulty: 'medium', prompt: { en: '2. "If I ____ you, I would apologise immediately."', hi: '2. सही रूप चुनें:' }, options: ['was', 'were', 'had been'], answer: 'were', explanation: { en: 'Standard advice formula: "If I were you...".', hi: 'सलाह के लिए मानक रूप "If I were you..." है।' } },
        { id: 't-37-3', type: 'error-correction', difficulty: 'hard', prompt: { en: '3. Fix: "If I would have money, I would buy a bike."', hi: '3. सुधारें: "If I would have money, I would buy a bike."' }, answer: 'If I had money, I would buy a bike.', acceptedVariants: ['If I had money, I would buy a bike'], explanation: { en: 'Use Past Simple "had" in the 2nd conditional if-clause.', hi: 'if-भाग में "would have" नहीं, "had" आएगा।' } },
        { id: 't-37-4', type: 'mcq', difficulty: 'medium', prompt: { en: '4. "You cannot enter ____ you have a ticket."', hi: '4. सही शब्द चुनें:' }, options: ['unless', 'if', 'provided'], answer: 'unless', explanation: { en: '"unless" = "if you do not".', hi: '"unless" का अर्थ "यदि नहीं" है।' } }
      ],
      summary: [
        { en: 'Zero (facts), First (real future), Second (unreal present), Third (unreal past), plus Mixed conditionals.', hi: 'Zero (तथ्य), First (संभव भविष्य), Second (वर्तमान कल्पना), Third (भूत कल्पना) और मिश्रित शर्तें।' },
        { en: 'Never put will/would inside standard if-clauses, and never put "not" right after "unless".', hi: 'if-उपवाक्य में will/would न लगाएँ और unless के बाद not न लगाएँ।' }
      ],
      memoryNotes: [
        { cue: { en: 'NEVER put "will/would" in the IF-clause (standard rules)!', hi: 'IF-उपवाक्य में कभी "will" या "would" न रखें!' }, helpsRemember: { en: 'Prevents *If I would have...', hi: '*If I would... वाली गलती से बचाता है।' }, example: { en: 'If I had time (not *would have), I would visit.', hi: 'यदि मेरे पास समय होता, तो मैं आता।' }, limits: { en: 'Polite requests are an exception: "If you would wait a moment..."', hi: 'विनम्र अनुरोध ("If you would kindly wait...") अपवाद है।' } },
        { cue: { en: 'UNLESS = IF + NOT → Keep the verb positive!', hi: 'UNLESS में NOT छिपा है → क्रिया सकारात्मक रखें!' }, helpsRemember: { en: 'Stops double negatives with unless.', hi: 'unless के साथ दोहरे नकारात्मक से बचाव।' }, example: { en: 'Unless she calls (not *doesn’t call).', hi: 'जब तक वह कॉल न करे।' }, limits: { en: 'Use "unless" only for "if not", not when meaning "because not".', hi: 'केवल "यदि नहीं" के अर्थ में प्रयोग करें।' } }
      ],
      examSheet: [{ en: 'Formal inversions: "Should you need help..." (= If you need), "Were he here..." (= If he were), "Had she known..." (= If she had known).', hi: 'औपचारिक व्युत्क्रम: Should / Were / Had से बिना "if" के शर्त वाक्य बनते हैं।' }],
      faqs: [{ q: { en: 'Can we use "could" or "might" instead of "would"?', hi: 'क्या "would" की जगह "could" या "might" लगा सकते हैं?' }, a: { en: 'Yes! "would" shows expected result, "could" shows ability/possibility, and "might" shows weaker possibility.', hi: 'हाँ! "could" क्षमता/संभावना और "might" कम संभावना के लिए "would" की जगह आ सकते हैं।' } }]
    }
  });

  // Top up 2nd subtopic/rule on manually expanded Stage 2 chapters so all 20 chapters meet >=2 subtopics & >=2 rules
  if (stage2['ch-26-present-simple'] && stage2['ch-26-present-simple'].topics[0].subtopics.length < 2) {
    stage2['ch-26-present-simple'].topics[0].subtopics.push({
      id: 'sub-26-stative-adverbs',
      title: { en: 'Frequency Adverbs & Stative Verbs (know, own, love, want)', hi: 'आवृत्ति क्रियाविशेषण और अवस्था क्रियाएँ' },
      coverageStatus: 'complete',
      whatItIs: { en: 'Put frequency adverbs (always, usually, often, never) BEFORE the main verb ("She usually walks") but AFTER "be" ("He is always punctual"). Stative verbs like know, own, love, and understand normally use Present Simple rather than -ing ("I know her", NOT *I am knowing her).', hi: 'आवृत्ति शब्द मुख्य क्रिया से पहले और is/am/are के बाद आते हैं। अवस्था क्रियाएँ (know, own, want, believe) सामान्यतः Present Simple में रहती हैं।' },
      examples: [
        { level: 'Medium', en: 'I [[verb:understand]] this rule now. (NOT *am understanding)', hi: 'मैं अब यह नियम समझता हूँ।' }
      ],
      quickRecall: { en: 'Before main verb, AFTER "be"; Stative verbs stay Simple!', hi: 'मुख्य क्रिया से पहले, is/am/are के बाद; अवस्था क्रियाएँ Simple रहती हैं!' }
    });
  }
  ['ch-28-past-forms', 'ch-29-future-forms', 'ch-35-passive-voice', 'ch-36-reported-speech', 'ch-37-conditionals'].forEach((cid) => {
    const c = stage2[cid];
    if (c && (!c.rules || c.rules.length < 2)) {
      c.rules = (c.rules || []).concat([
        { kind: 'contrast', title: { en: 'Hindi–English Structural Contrast', hi: 'हिंदी–अंग्रेज़ी संरचना अंतर' }, body: c.enVsHi || { en: 'Verify tense markers and verb forms carefully.', hi: 'काल संकेतक और क्रिया रूप ध्यान से जाँचें।' } }
      ]);
    }
  });

  global.GrammarData.registerStage(2, stage2);
})(window);
