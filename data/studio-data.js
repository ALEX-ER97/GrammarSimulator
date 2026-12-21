/* ==========================================================================
   GrammarSimulator — Language Studio Data:
   1) Bilingual Reading Passages & Stories (with MCQs & word hints)
   2) Real-Life Spoken Conversation Role-Play Dialogues
   3) Guided Letter, Application, Email & Essay Writing Templates
   4) 150+ Confusing Words, Homophones & Minimal Pronunciation Pairs
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  const passages = [
    {
      id: 'pas-morning-discipline',
      level: 'Easy',
      title: { en: '1. The Value of Morning Habit', hi: '1. सुबह की आदत का महत्व' },
      en: 'Meera wakes up at six every morning. She drinks a glass of warm water and walks in the garden for twenty minutes. Fresh air clears her mind and prepares her for school. After breakfast, she revises her English vocabulary cards before leaving home. Small daily habits slowly build great confidence.',
      hi: 'मीरा हर सुबह छह बजे उठती है। वह एक गिलास गुनगुना पानी पीती है और बगीचे में बीस मिनट टहलती है। ताज़ी हवा उसके मन को शांत करती है और उसे स्कूल के लिए तैयार करती है। नाश्ते के बाद वह घर से निकलने से पहले अपने अंग्रेज़ी शब्दावली कार्ड दोहराती है। छोटी दैनिक आदतें धीरे-धीरे बड़ा आत्मविश्वास बनाती हैं।',
      vocabMap: {
        wakes: { hi: 'जागती है (V1: wake)', pos: 'Verb' },
        habit: { hi: 'आदत', pos: 'Noun' },
        habits: { hi: 'आदतें', pos: 'Noun' },
        garden: { hi: 'बगीचा', pos: 'Noun' },
        fresh: { hi: 'ताज़ा', pos: 'Adjective' },
        prepares: { hi: 'तैयार करती है', pos: 'Verb' },
        revises: { hi: 'दोहराती है', pos: 'Verb' },
        confidence: { hi: 'आत्मविश्वास', pos: 'Noun' },
        slowly: { hi: 'धीरे-धीरे', pos: 'Adverb' }
      },
      questions: [
        { qEn: 'What does Meera do right after drinking warm water?', qHi: 'गुनगुना पानी पीने के तुरंत बाद मीरा क्या करती है?', options: ['She sleeps again.', 'She walks in the garden for 20 minutes.', 'She watches television.'], answer: 1 },
        { qEn: 'What helps clear Meera’s mind?', qHi: 'मीरा का मन किससे शांत व तरोताज़ा होता है?', options: ['Fresh morning air', 'Heavy traffic', 'Loud music'], answer: 0 },
        { qEn: 'What does she revise after breakfast?', qHi: 'नाश्ते के बाद वह क्या दोहराती है?', options: ['Shopping bills', 'English vocabulary cards', 'Cricket scores'], answer: 1 },
        { qEn: 'Which tense is mostly used in this story of daily routine?', qHi: 'दैनिक दिनचर्या की इस कहानी में मुख्यतः कौन-सा काल प्रयोग हुआ है?', options: ['Present Simple Tense', 'Future Perfect Tense', 'Past Continuous Tense'], answer: 0 },
        { qEn: 'What is the main message of the passage?', qHi: 'इस गद्यांश का मुख्य संदेश क्या है?', options: ['Only big plans matter.', 'Small daily habits build strong confidence.', 'Mornings are only for rest.'], answer: 1 }
      ]
    },
    {
      id: 'pas-village-library',
      level: 'Easy',
      title: { en: '2. A Library Under the Banyan Tree', hi: '2. बरगद के पेड़ के नीचे पुस्तकालय' },
      en: 'Rohan loved reading stories, yet his small village had no library. Last summer, he collected forty old books from neighbours and placed them inside a wooden box under a huge banyan tree. Every evening, children gathered there to read and discuss new words together. Soon, teachers donated dictionaries and science magazines too.',
      hi: 'रोहन को कहानियाँ पढ़ना बहुत पसंद था, लेकिन उसके छोटे से गाँव में कोई पुस्तकालय नहीं था। पिछली गर्मियों में उसने पड़ोसियों से चालीस पुरानी किताबें इकट्ठी कीं और उन्हें एक बड़े बरगद के पेड़ के नीचे लकड़ी के बक्से में रखा। हर शाम बच्चे वहाँ इकट्ठा होकर पढ़ते और नए शब्दों पर चर्चा करते थे। जल्द ही शिक्षकों ने शब्दकोश और विज्ञान पत्रिकाएँ भी दान कीं।',
      vocabMap: {
        collected: { hi: 'इकट्ठा किया (V2)', pos: 'Verb' },
        village: { hi: 'गाँव', pos: 'Noun' },
        neighbours: { hi: 'पड़ोसी', pos: 'Noun' },
        wooden: { hi: 'लकड़ी का', pos: 'Adjective' },
        gathered: { hi: 'इकट्ठे हुए (V2)', pos: 'Verb' },
        donated: { hi: 'दान किया (V2)', pos: 'Verb' },
        dictionaries: { hi: 'शब्दकोश', pos: 'Noun' }
      },
      questions: [
        { qEn: 'Why did Rohan start a mini library?', qHi: 'रोहन ने छोटा पुस्तकालय क्यों शुरू किया?', options: ['He wanted to sell books.', 'His village had no library.', 'The school closed permanently.'], answer: 1 },
        { qEn: 'How many books did he collect first?', qHi: 'उसने शुरुआत में कितनी किताबें इकट्ठी कीं?', options: ['Twenty', 'Forty', 'Hundred'], answer: 1 },
        { qEn: 'Where did he keep the wooden box?', qHi: 'उसने लकड़ी का बक्सा कहाँ रखा?', options: ['Under a huge banyan tree', 'Inside a train coach', 'Behind the post office'], answer: 0 },
        { qEn: 'What did teachers donate later?', qHi: 'बाद में शिक्षकों ने क्या दान किया?', options: ['Bicycles', 'Dictionaries and science magazines', 'Chairs'], answer: 1 },
        { qEn: 'Which word in the passage means "gave freely to help others"?', qHi: 'गद्यांश में किस शब्द का अर्थ "मदद के लिए मुफ़्त देना" है?', options: ['gathered', 'placed', 'donated'], answer: 2 }
      ]
    },
    {
      id: 'pas-digital-upi',
      level: 'Medium',
      title: { en: '3. Smart Payments & Cyber Caution', hi: '3. डिजिटल भुगतान और साइबर सावधानी' },
      en: 'Digital payments have transformed everyday shopping in India. From vegetable stalls to railway counters, people scan a QR code and pay within seconds. However, convenience also demands alertness. Never share your secret PIN or one-time password with strangers, because genuine banks never ask for confidential codes over phone calls.',
      hi: 'डिजिटल भुगतान ने भारत में रोज़मर्रा की खरीदारी को बदल दिया है। सब्ज़ी के ठेले से लेकर रेलवे काउंटर तक लोग कुछ सेकंड में QR कोड स्कैन करके भुगतान करते हैं। हालांकि, सुविधा के साथ सतर्कता भी ज़रूरी है। कभी भी अपना गुप्त PIN या OTP अनजान लोगों से साझा न करें, क्योंकि असली बैंक फ़ोन कॉल पर कभी गुप्त कोड नहीं माँगते।',
      vocabMap: {
        transformed: { hi: 'पूरी तरह बदल दिया', pos: 'Verb' },
        convenience: { hi: 'सुविधा', pos: 'Noun' },
        alertness: { hi: 'सतर्कता', pos: 'Noun' },
        secret: { hi: 'गुप्त', pos: 'Adjective' },
        strangers: { hi: 'अनजान लोग', pos: 'Noun' },
        genuine: { hi: 'असली / प्रामाणिक', pos: 'Adjective' },
        confidential: { hi: 'गोपनीय', pos: 'Adjective' }
      },
      questions: [
        { qEn: 'What should you NEVER share over phone calls?', qHi: 'फ़ोन कॉल पर क्या कभी साझा नहीं करना चाहिए?', options: ['Your secret PIN and OTP', 'Shop timings', 'Product prices'], answer: 0 },
        { qEn: 'Why are genuine banks mentioned in the last sentence?', qHi: 'अंतिम वाक्य में असली बैंकों का उल्लेख क्यों किया गया है?', options: ['To explain that real banks never request PINs by phone', 'To advertise new branches', 'To discourage QR scanning'], answer: 0 },
        { qEn: 'Which word is closest in meaning to "authentic / real"?', qHi: 'कौन-सा शब्द "असली/वास्तविक" के सबसे निकट है?', options: ['genuine', 'secret', 'within'], answer: 0 },
        { qEn: 'Convenience must be paired with ____:', qHi: 'सुविधा के साथ ____ आवश्यक है:', options: ['alertness', 'haste', 'noise'], answer: 0 },
        { qEn: '"have transformed" is an example of which tense?', qHi: '"have transformed" किस काल का उदाहरण है?', options: ['Present Perfect', 'Past Simple', 'Future Simple'], answer: 0 }
      ]
    },
    {
      id: 'pas-solar-earth',
      level: 'Medium',
      title: { en: '4. Solar Energy & Clean Air', hi: '4. सौर ऊर्जा और स्वच्छ हवा' },
      en: 'As cities grow, the demand for reliable electricity rises rapidly. Sunlight is an abundant and renewable resource that causes no smoke when converted into power through solar panels. Many schools and homes now install rooftop solar systems to cut monthly bills and protect the environment for future generations.',
      hi: 'जैसे-जैसे शहर बढ़ते हैं, विश्वसनीय बिजली की माँग तेज़ी से बढ़ती है। सूर्य का प्रकाश एक प्रचुर और नवीकरणीय संसाधन है जिससे सौर पैनलों द्वारा बिजली बनाने पर कोई धुआँ नहीं होता। अब कई स्कूल और घर मासिक बिल कम करने और आने वाली पीढ़ियों के लिए पर्यावरण की रक्षा करने हेतु छत पर सौर प्रणाली लगा रहे हैं।',
      vocabMap: {
        rapidly: { hi: 'तेज़ी से', pos: 'Adverb' },
        abundant: { hi: 'प्रचुर / भरपूर', pos: 'Adjective' },
        renewable: { hi: 'नवीकरणीय', pos: 'Adjective' },
        resource: { hi: 'संसाधन', pos: 'Noun' },
        generations: { hi: 'पीढ़ियाँ', pos: 'Noun' },
        environment: { hi: 'पर्यावरण', pos: 'Noun' }
      },
      questions: [
        { qEn: 'Why is sunlight called a renewable resource?', qHi: 'सूर्य के प्रकाश को नवीकरणीय संसाधन क्यों कहा गया है?', options: ['It gets used up in one day.', 'It replenishes naturally and creates no smoke via solar panels.', 'It only exists at night.'], answer: 1 },
        { qEn: 'Give two benefits of rooftop solar systems noted in the passage:', qHi: 'गद्यांश में छत पर सौर पैनल लगाने के कौन-से दो लाभ बताए गए हैं?', options: ['Higher smoke and bigger bills', 'Lower monthly bills and environmental protection', 'More coal mining'], answer: 1 },
        { qEn: 'Which word means "plentiful / more than enough"?', qHi: 'किस शब्द का अर्थ "प्रचुर / भरपूर" है?', options: ['abundant', 'monthly', 'rapidly'], answer: 0 },
        { qEn: 'In "rooftop solar systems", what role does "solar" play?', qHi: '"rooftop solar systems" में "solar" किस शब्द-वर्ग में है?', options: ['Adjective modifying systems', 'Finite verb', 'Conjunction'], answer: 0 },
        { qEn: 'What does "cut monthly bills" mean in context?', qHi: 'संदर्भ में "cut monthly bills" का क्या अर्थ है?', options: ['Tear paper bills with scissors', 'Reduce monthly electricity costs', 'Stop paying bills forever'], answer: 1 }
      ]
    },
    {
      id: 'pas-active-listening',
      level: 'Medium',
      title: { en: '5. The Art of Active Listening', hi: '5. सक्रिय रूप से सुनने की कला' },
      en: 'Good communication is not just about speaking impressive words; it begins with attentive listening. When we listen without interrupting, we understand the speaker’s exact idea instead of guessing hastily. Eye contact, patience, and brief clarifying questions turn an ordinary conversation into meaningful teamwork.',
      hi: 'अच्छा संवाद केवल प्रभावशाली शब्द बोलने तक सीमित नहीं है; यह ध्यानपूर्वक सुनने से शुरू होता है। जब हम बिना बीच में टोके सुनते हैं, तो जल्दबाज़ी में अनुमान लगाने के बजाय वक्ता का सटीक विचार समझते हैं। आँखों का संपर्क, धैर्य और स्पष्ट करने वाले छोटे प्रश्न साधारण बातचीत को सार्थक टीमवर्क में बदल देते हैं।',
      vocabMap: {
        attentive: { hi: 'सावधान / ध्यानमग्न', pos: 'Adjective' },
        interrupting: { hi: 'बीच में टोकना', pos: 'Verb/Gerund' },
        hastily: { hi: 'जल्दबाज़ी में', pos: 'Adverb' },
        patience: { hi: 'धैर्य', pos: 'Noun' },
        clarifying: { hi: 'स्पष्ट करने वाला', pos: 'Adjective' }
      },
      questions: [
        { qEn: 'Where does effective communication begin according to the author?', qHi: 'लेखक के अनुसार प्रभावी संवाद कहाँ से शुरू होता है?', options: ['Speaking louder than others', 'Attentive listening', 'Memorising difficult words'], answer: 1 },
        { qEn: 'What happens when we interrupt instead of listening?', qHi: 'ध्यान से सुनने के बजाय बीच में टोकने से क्या होता है?', options: ['We guess hastily instead of grasping exact ideas.', 'Teamwork improves automatically.', 'The speaker feels ignored only slightly.'], answer: 0 },
        { qEn: 'In "without interrupting", why does "interrupting" end in -ing?', qHi: '"without interrupting" में -ing क्यों लगा है?', options: ['A preposition is followed by a gerund (V-ing).', 'It is Future Continuous.', 'It is a plural noun.'], answer: 0 },
        { qEn: 'Which three habits build meaningful teamwork?', qHi: 'कौन-सी तीन आदतें सार्थक टीमवर्क बनाती हैं?', options: ['Silence, anger, haste', 'Eye contact, patience, clarifying questions', 'Gossip, speed, volume'], answer: 1 },
        { qEn: 'Choose the antonym of "hastily":', qHi: '"hastily" (जल्दबाज़ी) का सही विलोम चुनें:', options: ['carefully', 'quickly', 'angrily'], answer: 0 }
      ]
    },
    {
      id: 'pas-language-evolution',
      level: 'Exam/Academic',
      title: { en: '6. How Everyday English Absorbs New Words', hi: '6. अंग्रेज़ी भाषा नए शब्द कैसे अपनाती है' },
      en: 'Living languages evolve continuously as cultures interact through trade, literature, and technology. English has borrowed thousands of words—from Sanskrit roots like "yoga" and "jungle" to Arabic terms like "algebra" and French vocabulary in law and cuisine. Rather than weakening a language, thoughtful borrowing enriches precision across global communities.',
      hi: 'जीवित भाषाएँ व्यापार, साहित्य और तकनीक के माध्यम से संस्कृतियों के संपर्क में आने पर निरंतर विकसित होती हैं। अंग्रेज़ी ने हज़ारों शब्द उधार लिए हैं—संस्कृत से निकले "yoga" और "jungle" से लेकर अरबी के "algebra" और क़ानून व व्यंजनों के फ्रेंच शब्द तक। भाषा को कमज़ोर करने के बजाय, सोच-समझकर शब्द अपनाना उसकी अभिव्यक्ति की सटीकता को समृद्ध करता है।',
      vocabMap: {
        evolve: { hi: 'विकसित होना', pos: 'Verb' },
        continuously: { hi: 'निरंतर', pos: 'Adverb' },
        borrowed: { hi: 'उधार लिया', pos: 'Verb' },
        cuisine: { hi: 'पाक-शैली / भोजन कला', pos: 'Noun' },
        enriches: { hi: 'समृद्ध करता है', pos: 'Verb' },
        precision: { hi: 'सटीकता / सूक्ष्मता', pos: 'Noun' }
      },
      questions: [
        { qEn: 'Why do living languages change over time?', qHi: 'जीवित भाषाएँ समय के साथ क्यों बदलती हैं?', options: ['Because of trade, literature, and technological contact', 'Because dictionaries ban old words yearly', 'Because grammar never stays consistent'], answer: 0 },
        { qEn: 'Which English words in the text trace back to Indian/Sanskrit roots?', qHi: 'पाठ में किन अंग्रेज़ी शब्दों का स्रोत भारतीय/संस्कृत बताया गया है?', options: ['algebra and cuisine', 'yoga and jungle', 'law and trade'], answer: 1 },
        { qEn: 'What effect does borrowing words have according to the passage?', qHi: 'पाठ के अनुसार शब्द अपनाने का क्या प्रभाव होता है?', options: ['It ruins grammar.', 'It enriches precision across communities.', 'It stops communication.'], answer: 1 },
        { qEn: 'Which word is a synonym for "accuracy / exactness"?', qHi: 'किस शब्द का अर्थ "सटीकता" है?', options: ['precision', 'cuisine', 'trade'], answer: 0 },
        { qEn: 'In "Rather than weakening a language", "thoughtful borrowing" is the grammatical:', qHi: 'वाक्य में "thoughtful borrowing" की व्याकरणिक भूमिका क्या है?', options: ['Subject of "enriches"', 'Indirect object', 'Conjunction'], answer: 0 }
      ]
    }
  ];

  const dialogues = [
    {
      id: 'dlg-job-interview',
      title: { en: '1. Job Interview Opening & Strengths', hi: '1. नौकरी साक्षात्कार (Interview) संवाद' },
      context: 'Job Interview',
      turns: [
        {
          speaker: 'Interviewer',
          otherEn: 'Good morning! Please have a seat. Could you tell me a little about yourself?',
          otherHi: 'सुप्रभात! कृपया बैठिए। क्या आप अपने बारे में संक्षेप में बता सकते हैं?',
          options: [
            { en: 'Myself Aman. I staying in Delhi and looking job.', hi: '(गलत व्याकरण)', ok: false, why: 'Avoid "*Myself [Name]" and missing "am" (*I staying).' },
            { en: 'Thank you, sir. I am Aman, a Commerce graduate with strong skills in Excel and accounting.', hi: 'धन्यवाद सर। मैं अमन हूँ, कॉमर्स स्नातक, और Excel व अकाउंटिंग में निपुण हूँ।', ok: true, why: 'Polite, confident, and grammatically complete introduction.' },
            { en: 'My name you already know from the resume paper.', hi: '(अविनम्र उत्तर)', ok: false, why: 'Sounds rude in an interview.' }
          ]
        },
        {
          speaker: 'Interviewer',
          otherEn: 'That sounds great. What is one key strength you bring to our team?',
          otherHi: 'बहुत बढ़िया। आपकी एक प्रमुख खूबी क्या है जो हमारी टीम के काम आएगी?',
          options: [
            { en: 'I learn new tools quickly and always verify my figures carefully before submitting.', hi: 'मैं नए टूल जल्दी सीखता हूँ और जमा करने से पहले आँकड़े ध्यान से जाँचता हूँ।', ok: true, why: 'Specific, measurable, and Present Simple clarity.' },
            { en: 'I am having no weakness and I am knowing all software.', hi: '(अशुद्ध अवस्था क्रियाएँ)', ok: false, why: 'Never use -ing with stative "have" or "know".' },
            { en: 'I like holidays very much.', hi: '(अप्रासंगिक उत्तर)', ok: false, why: 'Does not answer the job strength question.' }
          ]
        },
        {
          speaker: 'Interviewer',
          otherEn: 'How do you handle tight deadlines when two urgent tasks arrive together?',
          otherHi: 'जब दो ज़रूरी काम एक साथ आ जाएँ, तो आप कम समय में उन्हें कैसे संभालते हैं?',
          options: [
            { en: 'I get angry and stop replying to messages.', hi: '(नकारात्मक प्रतिक्रिया)', ok: false, why: 'Shows poor stress management.' },
            { en: 'I prioritize by urgency, break each task into small steps, and communicate timelines early.', hi: 'मैं प्राथमिकता तय करता हूँ, काम को छोटे चरणों में बाँटता हूँ और समय की स्पष्ट सूचना देता हूँ।', ok: true, why: 'Professional problem-solving structure.' },
            { en: 'Although it is busy, but I somehow do something.', hi: '(*although...but की गलती)', ok: false, why: 'Uses redundant "*Although...but" and sounds vague.' }
          ]
        }
      ]
    },
    {
      id: 'dlg-doctor',
      title: { en: '2. Doctor Clinic Consultation', hi: '2. डॉक्टर क्लिनिक में बातचीत' },
      context: 'Hospital & Medical',
      turns: [
        {
          speaker: 'Doctor',
          otherEn: 'Hello! What brings you to the clinic today? How are you feeling?',
          otherHi: 'नमस्ते! आज क्लिनिक आने का क्या कारण है? आपको कैसा लग रहा है?',
          options: [
            { en: 'I have had a mild fever and sore throat since last night.', hi: 'कल रात से मुझे हल्का बुखार और गले में खराश है।', ok: true, why: 'Accurate Present Perfect ("have had") + "since last night".' },
            { en: 'I am having fever from yesterday night.', hi: '(*am having + *yesterday night)', ok: false, why: 'Replace *am having with "have had" and *yesterday night with "last night".' },
            { en: 'Give me strong tablet right now.', hi: '(आदेशात्मक और अस्पष्ट)', ok: false, why: 'Explain symptoms first instead of demanding pills.' }
          ]
        },
        {
          speaker: 'Doctor',
          otherEn: 'I see. Do you have any cough or allergies to any medicine?',
          otherHi: 'अच्छा। क्या आपको खांसी या किसी दवा से एलर्जी है?',
          options: [
            { en: 'Yes, I have a dry cough, and I am not allergic to any medicine I know of.', hi: 'हाँ, सूखी खांसी है, और मेरी जानकारी में किसी दवा से एलर्जी नहीं है।', ok: true, why: 'Clear and precise clinical reply.' },
            { en: 'No doctor, I did not checked.', hi: '(*did not checked गलत)', ok: false, why: 'Use V1 ("check") after "did not".' },
            { en: 'Yesterday morning I eat ice-cream.', hi: '(गलत काल)', ok: false, why: 'Yesterday requires Past Simple "ate".' }
          ]
        },
        {
          speaker: 'Doctor',
          otherEn: 'Please take this syrup twice daily after meals for three days and drink warm water.',
          otherHi: 'यह सिरप तीन दिन तक खाने के बाद दिन में दो बार लें और गुनगुना पानी पिएँ।',
          options: [
            { en: 'Thank you, Doctor. Should I come back for a check-up if the fever continues?', hi: 'धन्यवाद डॉक्टर। यदि बुखार बना रहे तो क्या मुझे फिर जाँच के लिए आना चाहिए?', ok: true, why: 'Polite follow-up question using conditional "if".' },
            { en: 'Okay I go.', hi: '(अधूरा और रूखा)', ok: false, why: 'Too abrupt; confirm follow-up politely.' },
            { en: 'Do I must to drink cold juice?', hi: '(*Do I must to)', ok: false, why: 'Modals never mix with "do" or "to".' }
          ]
        }
      ]
    },
    {
      id: 'dlg-bank-upi',
      title: { en: '3. Bank Counter & Failed UPI Transaction', hi: '3. बैंक काउंटर और असफल UPI लेन-देन' },
      context: 'Banking & Digital Payments',
      turns: [
        {
          speaker: 'Bank Officer',
          otherEn: 'Welcome to the help desk. How may I assist you today?',
          otherHi: 'सहायता डेस्क पर आपका स्वागत है। मैं आज आपकी क्या सहायता कर सकता हूँ?',
          options: [
            { en: 'Excuse me, ₹2,000 was debited from my account via UPI this morning, but the shopkeeper did not receive it.', hi: 'क्षमा करें, आज सुबह मेरे खाते से UPI द्वारा ₹2,000 कट गए, लेकिन दुकानदार को नहीं मिले।', ok: true, why: 'Clear Passive ("was debited") + standard "this morning".' },
            { en: 'Today morning my money gone in UPI.', hi: '(*Today morning + क्रिया गायब)', ok: false, why: 'Use "this morning" and complete verb "was debited / went".' },
            { en: 'Return back my money fast!', hi: '(*Return back)', ok: false, why: 'Avoid redundant "*return back" and impolite tone.' }
          ]
        },
        {
          speaker: 'Bank Officer',
          otherEn: 'Don’t worry—it usually reverses within 24 hours. Could you share the Transaction Reference ID?',
          otherHi: 'चिंता न करें—यह आमतौर पर 24 घंटे में वापस आ जाता है। क्या आप लेन-देन आईडी बता सकते हैं?',
          options: [
            { en: 'Here is the screenshot showing the transaction ID and exact timestamp.', hi: 'यह स्क्रीनशॉट है जिसमें ट्रांज़ैक्शन आईडी और सही समय दिख रहा है।', ok: true, why: 'Direct and helpful response.' },
            { en: 'I am not knowing what reference is.', hi: '(*am not knowing)', ok: false, why: 'Say "I do not know", not *am not knowing.' },
            { en: 'Tell me where is your manager sitting?', hi: '(अंतर्निहित प्रश्न क्रम त्रुटि)', ok: false, why: 'Embedded question requires "where your manager is".' }
          ]
        }
      ]
    },
    {
      id: 'dlg-shopping',
      title: { en: '4. Market Shopping & Polite Bargaining', hi: '4. बाज़ार में खरीदारी और विनम्र मोलभाव' },
      context: 'Shopping & Market',
      turns: [
        {
          speaker: 'Shopkeeper',
          otherEn: 'Good evening! These cotton shirts just arrived today. Which size are you looking for?',
          otherHi: 'शुभ संध्या! ये सूती कमीज़ें आज ही आई हैं। आप किस नाप की तलाश कर रहे हैं?',
          options: [
            { en: 'I am looking for a Medium size in light blue. May I see that one on the top shelf?', hi: 'मैं हल्के नीले रंग में Medium साइज़ देख रहा हूँ। क्या मैं ऊपर वाले शेल्फ़ वाली देख सकता हूँ?', ok: true, why: 'Polite request ("May I...") and accurate prepositions.' },
            { en: 'Show me blue cloths fast.', hi: '(गलत बहुवचन "cloths")', ok: false, why: 'Ready garments are "clothes", and add "Please".' },
            { en: 'Give medium size to I.', hi: '(*to I गलत)', ok: false, why: 'Use object pronoun "me", not "I".' }
          ]
        },
        {
          speaker: 'Shopkeeper',
          otherEn: 'Sure, here it is. It costs ₹950.',
          otherHi: 'जी बिल्कुल, यह लीजिए। इसकी क़ीमत ₹950 है।',
          options: [
            { en: 'The fabric feels nice. Could you offer a small discount if I buy two shirts?', hi: 'कपड़ा अच्छा है। यदि मैं दो कमीज़ें लूँ तो क्या आप थोड़ी छूट दे सकते हैं?', ok: true, why: 'Courteous negotiation with First Conditional ("if I buy...").' },
            { en: 'Too much costlier! I give 400 only.', hi: '(*much costlier अशुद्ध तुलना)', ok: false, why: 'Do not double "much" carelessly; say "a bit expensive".' },
            { en: 'What is cost of it?', hi: '(आर्टिकल की कमी)', ok: false, why: 'Needs "the cost".' }
          ]
        }
      ]
    },
    {
      id: 'dlg-travel',
      title: { en: '5. Railway Station & Hotel Check-in', hi: '5. रेलवे स्टेशन और होटल चेक-इन संवाद' },
      context: 'Traveling & Hospitality',
      turns: [
        {
          speaker: 'Station Clerk',
          otherEn: 'Next please! How can I help you?',
          otherHi: 'अगला व्यक्ति आइए! मैं आपकी क्या मदद कर सकता हूँ?',
          options: [
            { en: 'Could you tell me which platform the Shatabdi Express arrives on?', hi: 'क्या आप बता सकते हैं कि शताब्दी एक्सप्रेस किस प्लेटफ़ॉर्म पर आती है?', ok: true, why: 'Clean embedded question ("which platform the train arrives on").' },
            { en: 'Tell me on which platform does Shatabdi arrives?', hi: '(*does + arrives और उल्टा क्रम)', ok: false, why: 'After embedded wh-word, use normal S+V order without "does".' },
            { en: 'Where train coming?', hi: '(सहायक क्रिया गायब)', ok: false, why: 'Missing auxiliary "is".' }
          ]
        },
        {
          speaker: 'Hotel Receptionist',
          otherEn: 'Welcome to Heritage Inn! Do you have a reservation?',
          otherHi: 'हेरिटेज इन में स्वागत है! क्या आपकी बुकिंग पहले से है?',
          options: [
            { en: 'Yes, I booked a room online under the name Kavita Verma.', hi: 'हाँ, मैंने कविता वर्मा के नाम से ऑनलाइन कमरा बुक किया है।', ok: true, why: 'Clear Past Simple + accurate phrasing.' },
            { en: 'Yes, I have book one room yesterday.', hi: '(*have book + yesterday)', ok: false, why: '"yesterday" uses Past Simple ("booked"), not *have book.' },
            { en: 'Here is my luggages.', hi: '(*luggages गलत)', ok: false, why: '"luggage" is uncountable (never add -s).' }
          ]
        }
      ]
    }
  ];

  const writingTemplates = [
    {
      id: 'wt-leave-app',
      title: { en: 'School / Office Leave Application', hi: 'अवकाश प्रार्थना-पत्र (छुट्टी के लिए)' },
      fields: [
        { key: 'recipient', label: 'To (Recipient / प्राप्तकर्ता)', def: 'The Principal / Manager' },
        { key: 'org', label: 'Institution / Company (संस्थान)', def: 'Bright Future Academy, Jaipur' },
        { key: 'sender', label: 'Your Name & Class/Role (आपका नाम)', def: 'Aarav Sharma (Class 10-A)' },
        { key: 'days', label: 'Number of Days (कितने दिन)', def: 'two days (20–21 Dec 2026)' },
        { key: 'reason', label: 'Reason in short (कारण)', def: 'viral fever and doctor-advised rest' }
      ],
      build: (v) =>
        'To,\n' + v.recipient + '\n' + v.org + '\n\n'
        + 'Subject: Application for ' + v.days + ' leave\n\n'
        + 'Respected Sir/Madam,\n\n'
        + 'I am writing to respectfully request leave for ' + v.days + ' due to ' + v.reason + '. '
        + 'I shall ensure that any missed classwork or responsibilities are completed promptly upon my return.\n\n'
        + 'Kindly grant me permission for the requested period.\n\n'
        + 'Thanking you,\n'
        + 'Yours sincerely,\n'
        + v.sender
    },
    {
      id: 'wt-bank-complaint',
      title: { en: 'Bank Branch Manager Application (ATM / UPI Issue)', hi: 'बैंक प्रबंधक को आवेदन पत्र' },
      fields: [
        { key: 'recipient', label: 'Branch / Bank Name (बैंक का नाम)', def: 'State Bank of India, Civil Lines Branch' },
        { key: 'sender', label: 'Account Holder Name (खाताधारक नाम)', def: 'Priya Nair' },
        { key: 'acct', label: 'Last 4 Digits of Account (खाता संख्या)', def: 'XXXX4821' },
        { key: 'amount', label: 'Amount & Date (राशि व दिनांक)', def: '₹2,500 on 18 December 2026' },
        { key: 'reason', label: 'Issue Details (समस्या विवरण)', def: 'debited during a failed UPI payment at a medical store' }
      ],
      build: (v) =>
        'To,\nThe Branch Manager,\n' + v.recipient + '\n\n'
        + 'Subject: Request for refund of failed transaction (' + v.amount + ')\n\n'
        + 'Dear Sir/Madam,\n\n'
        + 'I hold a savings account (No. ' + v.acct + ') at your branch. I wish to bring to your attention that an amount of '
        + v.amount + ' was ' + v.reason + ', and has not yet been reversed to my account.\n\n'
        + 'I have attached the transaction screenshot for your verification. Kindly investigate this matter and credit the amount back at the earliest.\n\n'
        + 'Yours faithfully,\n'
        + v.sender
    },
    {
      id: 'wt-formal-email',
      title: { en: 'Formal Job / Internship Email', hi: 'औपचारिक नौकरी / इंटर्नशिप ईमेल' },
      fields: [
        { key: 'recipient', label: 'Hiring Manager / Name', def: 'Ms. Rao / HR Team' },
        { key: 'role', label: 'Position Applied For (पद)', def: 'Junior Data Analyst' },
        { key: 'org', label: 'Company Name (कंपनी)', def: 'GreenTech Solutions' },
        { key: 'skills', label: 'Key Skills (मुख्य कौशल)', def: 'Excel, Python, and bilingual report writing' },
        { key: 'sender', label: 'Your Full Name & Phone', def: 'Rohan Verma | +91-98XXXXXX10' }
      ],
      build: (v) =>
        'Subject: Application for the position of ' + v.role + ' — ' + v.sender.split('|')[0].trim() + '\n\n'
        + 'Dear ' + v.recipient + ',\n\n'
        + 'I am writing to express my strong interest in the ' + v.role + ' opening at ' + v.org + '. '
        + 'With hands-on experience in ' + v.skills + ', I am eager to contribute accurately and learn within your team.\n\n'
        + 'Please find my updated resume attached for your review. I would welcome the opportunity to discuss how my skills align with your goals.\n\n'
        + 'Warm regards,\n'
        + v.sender
    },
    {
      id: 'wt-essay-builder',
      title: { en: 'Structured Opinion Essay / Paragraph Outline', hi: 'संरचित निबंध और अनुच्छेद निर्माता' },
      fields: [
        { key: 'topic', label: 'Topic Title (विषय)', def: 'The Importance of Daily Reading' },
        { key: 'hook', label: 'Opening Statement (प्रारंभिक वाक्य)', def: 'Reading every day strengthens both language skills and independent thinking.' },
        { key: 'point1', label: 'Main Reason 1 (मुख्य तर्क 1)', def: 'It expands vocabulary naturally through meaningful context.' },
        { key: 'point2', label: 'Main Reason 2 (मुख्य तर्क 2)', def: 'Regular reading improves focus and lowers screen fatigue.' },
        { key: 'conc', label: 'Concluding Thought (निष्कर्ष)', def: 'Therefore, dedicating just twenty minutes daily to good books shapes lifelong confidence.' }
      ],
      build: (v) =>
        v.topic + '\n' + '='.repeat(Math.min(44, v.topic.length)) + '\n\n'
        + v.hook + ' First, ' + v.point1.charAt(0).toLowerCase() + v.point1.slice(1) + ' '
        + 'In addition, ' + v.point2.charAt(0).toLowerCase() + v.point2.slice(1) + '\n\n'
        + v.conc
    },
    {
      id: 'wt-notice',
      title: { en: 'School / Society Official Notice', hi: 'आधिकारिक सूचना (Notice Format)' },
      fields: [
        { key: 'org', label: 'Organisation Name (संस्था)', def: 'SUNRISE PUBLIC SCHOOL, LUCKNOW' },
        { key: 'date', label: 'Date (दिनांक)', def: '19 December 2026' },
        { key: 'title', label: 'Notice Heading (शीर्षक)', def: 'ANNUAL ENGLISH SPEAKING WORKSHOP' },
        { key: 'details', label: 'Date, Time & Venue (कब और कहाँ)', def: '24 December 2026 from 10:00 AM to 12:30 PM in the Main Auditorium' },
        { key: 'sender', label: 'Issued By (हस्ताक्षर व पद)', def: 'Neha Kulkarni (Secretary, Literary Club)' }
      ],
      build: (v) =>
        v.org + '\nNOTICE\nDate: ' + v.date + '\n\n'
        + v.title + '\n\n'
        + 'All students and members are hereby informed that an event on "' + v.title + '" will be held on '
        + v.details + '. Interested participants are requested to register their names by 22 December 2026.\n\n'
        + v.sender
    }
  ];

  // Compact raw tuples: [wordA, hintA, wordB, hintB, type, exA, exB, hiNote]
  const RAW_CONFUSING = [
    ['Accept', 'To receive willingly (स्वीकार करना)', 'Except', 'Excluding / apart from (को छोड़कर)', 'Homophone', 'I accept your invitation.', 'Everyone came except Rohan.', 'Accept क्रिया है; Except पूर्वसर्ग।'],
    ['Advice', 'Noun: suggestion (सलाह)', 'Advise', 'Verb: to guide (सलाह देना)', 'Grammar', 'Thanks for your good advice.', 'Doctors advise daily exercise.', 'c वाला संज्ञा (Noun), s वाला क्रिया (Verb)।'],
    ['Affect', 'Verb: to influence (प्रभावित करना)', 'Effect', 'Noun: result (प्रभाव/परिणाम)', 'Grammar', 'Weather affects crop growth.', 'Sleep has a calm effect.', 'Affect (A=Action Verb); Effect (E=End result Noun)।'],
    ['Lose', 'Verb: fail to keep/win (खोना/हारना)', 'Loose', 'Adj: not tight (ढीला)', 'Grammar', 'Do not lose your keys.', 'This shirt is too loose.', 'Lose में 1 o, Loose में 2 o।'],
    ['Principal', 'Head of school / main (प्रधानाचार्य/मुख्य)', 'Principle', 'Rule or moral belief (सिद्धांत)', 'Homophone', 'The principal praised her.', 'Honesty is his core principle.', 'Principal = मुख्य व्यक्ति; Principle = नियम।'],
    ['Stationary', 'Not moving, still (स्थिर)', 'Stationery', 'Pens, paper, notebooks (लेखन सामग्री)', 'Homophone', 'The bus remained stationary.', 'Buy pens at the stationery shop.', 'e वाला Stationery = paper/pen (e=envelope)।'],
    ['Desert', 'Dry sandy land / leave (रेगिस्तान/छोड़ना)', 'Dessert', 'Sweet dish after meal (मिठाई)', 'Grammar', 'Camels live in the desert.', 'We ate kheer for dessert.', 'Dessert में दो s (Sweet Stuff)।'],
    ['Compliment', 'Praise / polite remark (प्रशंसा)', 'Complement', 'Thing that completes (पूरक)', 'Homophone', 'Thank you for the compliment.', 'Chutney complements samosas.', 'i से Praise, e से Complete।'],
    ['Practice', 'Noun (अभ्यास)', 'Practise', 'Verb in UK English (अभ्यास करना)', 'Grammar', 'Daily practice builds speed.', 'Students practise grammar daily.', 'ब्रिटिश अंग्रेज़ी में c=Noun, s=Verb।'],
    ['Their', 'Belonging to them (उनका)', 'There', 'In that place (वहाँ)', 'Homophone', 'Their bags are ready.', 'Put the books over there.', 'Their = अधिकार; There = स्थान।'],
    ['Quiet', 'Silent, peaceful (शांत)', 'Quite', 'Very / fairly (काफ़ी हद तक)', 'Grammar', 'Keep quiet in the library.', 'The test was quite easy.', 'Quiet (e-t अंत = शांत); Quite (t-e अंत = काफ़ी)।'],
    ['Weather', 'Climate conditions (मौसम)', 'Whether', 'Introducing choices (चाहे / कि क्या)', 'Homophone', 'The weather is pleasant.', 'Tell me whether you agree.', 'Weather = मौसम; Whether = विकल्प।'],
    ['Adapt', 'Adjust to new conditions (ढलना)', 'Adopt', 'Choose or take legally (अपनाना/गोद लेना)', 'Grammar', 'Plants adapt to heat.', 'Let us adopt this clean habit.', 'Adapt = अनुकूल बनना; Adopt = ग्रहण करना।'],
    ['Allusion', 'Indirect reference (अप्रत्यक्ष संकेत)', 'Illusion', 'False appearance (भ्रम)', 'Homophone', 'A classic allusion to poetry.', 'A mirage is an optical illusion.', 'Allusion = संदर्भ; Illusion = माया/भ्रम।'],
    ['Altar', 'Holy raised table (वेदी)', 'Alter', 'To change (बदलना)', 'Homophone', 'Flowers lay on the altar.', 'Please alter the sleeve length.', 'Altar = पूजा स्थान; Alter = परिवर्तन करना।'],
    ['Angel', 'Heavenly messenger (फ़रिश्ता)', 'Angle', 'Corner / geometry degree (कोण)', 'Grammar', 'Kind like an angel.', 'Measure the 90-degree angle.', 'Angel = देवदूत; Angle = कोण।'],
    ['Ascent', 'Upward climb (चढ़ाई)', 'Assent', 'Official agreement (स्वीकृति)', 'Homophone', 'Steep mountain ascent.', 'The committee gave its assent.', 'Ascent = ऊपर चढ़ना; Assent = सहमति।'],
    ['Beside', 'Next to (बगल में)', 'Besides', 'In addition to (के अलावा)', 'Grammar', 'Sit beside your sister.', 'Besides tea, we serve snacks.', 'Beside = पास; Besides = इसके अतिरिक्त।'],
    ['Breath', 'Noun: air inhaled (साँस)', 'Breathe', 'Verb: take air in (साँस लेना)', 'Grammar', 'Take a deep breath.', 'Breathe fresh morning air.', 'अंत में बिना e के संज्ञा, e के साथ क्रिया।'],
    ['Buy', 'Purchase (खरीदना)', 'By', 'Near / agent / transport (पास / द्वारा)', 'Homophone', 'Buy fresh mangoes.', 'Come here by bus.', 'Buy = खरीदना; By = द्वारा।'],
    ['Canvas', 'Coarse cloth for painting (कैनवास)', 'Canvass', 'Seek votes or opinions (प्रचार करना)', 'Homophone', 'Oil paint on canvas.', 'Volunteers canvass door to door.', '1 s = कपड़ा; 2 s = प्रचार।'],
    ['Capital', 'City / wealth / uppercase (राजधानी/पूँजी)', 'Capitol', 'Government building US (संसद भवन)', 'Homophone', 'New Delhi is our capital.', 'Bills passed at the Capitol.', 'O वाला केवल अमेरिकी विधायिका भवन।'],
    ['Cereal', 'Breakfast grain (अनाज)', 'Serial', 'Numbered sequence / show (क्रमिक/धारावाहिक)', 'Homophone', 'Oats are a healthy cereal.', 'Print the serial number clearly.', 'Cereal = खाने का अनाज; Serial = क्रम।'],
    ['Cite', 'Quote as evidence (उद्धृत करना)', 'Site', 'Location / website (स्थान)', 'Homophone', 'Cite your textbook source.', 'Visit the construction site.', 'Cite = प्रमाण देना; Site = स्थान; Sight = दृष्टि।'],
    ['Coarse', 'Rough texture (खुरदरा)', 'Course', 'Study track / path (पाठ्यक्रम/मार्ग)', 'Homophone', 'Sandpaper feels coarse.', 'Complete this grammar course.', 'Coarse = खुरदरा; Course = कोर्स/दिशा।'],
    ['Council', 'Advisory committee (परिषद)', 'Counsel', 'Guidance / lawyer (सलाह/परामर्श)', 'Homophone', 'The city council met today.', 'Seek wise career counsel.', 'Council = सभा; Counsel = सलाह।'],
    ['Deceased', 'Dead / passed away (मृत)', 'Diseased', 'Sick / infected (रोगग्रस्त)', 'Grammar', 'Honour the deceased hero.', 'Remove the diseased leaves.', 'Deceased = स्वर्गवासी; Diseased = बीमार।'],
    ['Dual', 'Twofold / double (दोहरा)', 'Duel', 'Formal fight / contest (द्वंद्व युद्ध)', 'Homophone', 'A phone with dual SIM.', 'Watch our Synonym Duel game.', 'Dual = दो; Duel = मुकाबला।'],
    ['Elicit', 'Draw out a response (बाहर निकालना)', 'Illicit', 'Unlawful / forbidden (अवैध)', 'Homophone', 'Good questions elicit clear answers.', 'Police stopped illicit trade.', 'Elicit = प्राप्त करना; Illicit = गैर-क़ानूनी।'],
    ['Emigrate', 'Leave one’s country (देश छोड़ना)', 'Immigrate', 'Enter a new country (नए देश में बसना)', 'Grammar', 'They emigrated from home in 1990.', 'They immigrated to Canada.', 'Exit → Emigrate; In → Immigrate।'],
    ['Ensure', 'Make certain (सुनिश्चित करना)', 'Insure', 'Financial protection policy (बीमा करना)', 'Grammar', 'Ensure the door is locked.', 'Insure the car against damage.', 'Ensure = पक्का करना; Insure = बीमा करना।'],
    ['Envelop', 'Verb: wrap completely (ढँक लेना)', 'Envelope', 'Noun: paper cover for letters (लिफ़ाफ़ा)', 'Grammar', 'Fog enveloped the hills.', 'Seal the letter inside an envelope.', 'e के बिना क्रिया, e के साथ लिफ़ाफ़ा।'],
    ['Fair', 'Just / light / carnival (न्यायपूर्ण/मेला)', 'Fare', 'Ticket price / travel fee (किराया)', 'Homophone', 'Always make a fair decision.', 'Pay the metro fare at counter.', 'Fair = निष्पक्ष/मेला; Fare = यात्रा किराया।'],
    ['Farther', 'Physical distance (अधिक दूर - दूरी)', 'Further', 'Additional / deeper (आगे / अतिरिक्त)', 'Grammar', 'Jaipur is farther than Alwar.', 'Let us discuss this further.', 'Farther = नापी जाने वाली दूरी; Further = अतिरिक्त।'],
    ['Hear', 'Perceive sound passively (सुनना)', 'Here', 'In this place (यहाँ)', 'Homophone', 'Can you hear the piano?', 'Sign your name right here.', 'Hear = कान से सुनना; Here = इस स्थान पर।'],
    ['Hole', 'Empty opening (छेद)', 'Whole', 'Complete / entire (संपूर्ण)', 'Homophone', 'Water leaked from a small hole.', 'Read the whole chapter.', 'Hole = गड्ढा/छेद; Whole = पूरा।'],
    ['Idle', 'Inactive / lazy (खाली/निष्क्रिय)', 'Idol', 'Statue / admired hero (मूर्ति/आदर्श)', 'Homophone', 'Do not sit idle before exams.', 'She is an idol for young singers.', 'Idle = बेकार; Idol = मूर्ति/रोल मॉडल।'],
    ['Lead', 'Guide (+ heavy metal /led/) (नेतृत्व/सीसा)', 'Led', 'Past tense of lead (नेतृत्व किया)', 'Homophone', 'Good captains lead by example.', 'She led the team to victory.', 'Led भूतकाल है (*lead का V2)।'],
    ['Lend', 'Give temporarily (उधार देना)', 'Borrow', 'Take temporarily (उधार लेना)', 'Grammar', 'Can you lend me your pen?', 'May I borrow your pen?', 'देने के लिए Lend, लेने के लिए Borrow।'],
    ['Lesson', 'Teaching unit (पाठ/सबक)', 'Lessen', 'Verb: make less (कम करना)', 'Homophone', 'Read Lesson 8 carefully.', 'Deep breathing lessens stress.', 'Lesson = अध्याय; Lessen = घटाना।'],
    ['Lightning', 'Flash in sky during storm (बिजली)', 'Lightening', 'Making lighter or brighter (हल्का करना)', 'Grammar', 'Thunder follows lightning.', 'Lightening the heavy backpack.', 'आसमानी बिजली में e नहीं आता!'],
    ['Medal', 'Award disc (पदक)', 'Meddle', 'Interfere without permission (दखल देना)', 'Homophone', 'He won a gold medal.', 'Do not meddle in private matters.', 'Medal = पुरस्कार; Meddle = हस्तक्षेप।'],
    ['Moral', 'Ethical lesson (नैतिक शिक्षा)', 'Morale', 'Team confidence / spirit (मनोबल)', 'Grammar', 'What is the moral of the story?', 'Good results raised team morale.', 'Moral = नैतिकता; Morale = हौसला।'],
    ['Peace', 'Calm / absence of war (शांति)', 'Piece', 'A portion or part (टुकड़ा)', 'Homophone', 'We wish for world peace.', 'A piece of useful advice.', 'Peace = शांति; Piece = टुकड़ा (pie)।'],
    ['Plain', 'Simple / flat land (सादा/मैदान)', 'Plane', 'Aircraft / flat surface (हवाई जहाज़)', 'Homophone', 'Wear a plain white shirt.', 'Our plane landed safely.', 'Plain = सादा; Plane = विमान।'],
    ['Pour', 'Flow liquid steadily (डालना/उड़ेलना)', 'Pore', 'Tiny skin opening / study closely (रोमछिद्र)', 'Homophone', 'Pour hot tea into the cup.', 'Wash skin pores cleanly.', 'Pour = द्रव डालना; Pore = सूक्ष्म छिद्र।'],
    ['Raise', 'Lift something up (उठाना - कर्म सहित)', 'Rise', 'Go up by itself (उगना/उठना)', 'Grammar', 'Raise your hand to answer.', 'The sun rises in the east.', 'Raise + Object; Rise (बिना Object)।'],
    ['Rain', 'Water drops from clouds (बारिश)', 'Rein', 'Control strap for horse (लगाम)', 'Homophone', 'Heavy rain cooled the air.', 'Hold the reins tightly.', 'Rain = वर्षा; Rein = नियंत्रण/लगाम।'],
    ['Right', 'Correct / direction (सही/दायाँ)', 'Write', 'Put letters on paper (लिखना)', 'Homophone', 'Your answer is right.', 'Write neatly in ink.', 'Right = सही; Write = लिखना।'],
    ['Role', 'Character / job part (भूमिका)', 'Roll', 'Spin / attendance list (लुढ़कना/सूची)', 'Homophone', 'Nouns play the subject role.', 'Roll the dough smoothly.', 'Role = किरदार; Roll = गोलाकार/हाज़िरी।'],
    ['Sail', 'Travel by wind boat (नाव चलाना)', 'Sale', 'Act of selling / discount (बिक्री)', 'Homophone', 'Sail across the calm lake.', 'Books are on sale today.', 'Sail = जलयात्रा; Sale = बिक्री।'],
    ['See', 'Eyes notice naturally (देखना)', 'Watch', 'Observe moving action deliberately (ध्यान से देखना)', 'Grammar', 'I see a bird outside.', 'Watch the cricket match.', 'अनायास दिखे तो See, ध्यान से देखने पर Watch।'],
    ['Say', 'State words (कहना)', 'Tell', 'Inform a person (किसी को बताना)', 'Grammar', 'He said that he was ready.', 'Tell me your name politely.', 'Tell + व्यक्ति; Say के साथ "to me" लगता है।'],
    ['Soul', 'Spirit / inner self (आत्मा)', 'Sole', 'Only / bottom of shoe (एकमात्र/तलवा)', 'Homophone', 'Music touches the soul.', 'My sole aim is clarity.', 'Soul = आत्मा; Sole = अकेला/जूते का तलवा।'],
    ['Tail', 'Animal’s back part (पूँछ)', 'Tale', 'Story (कहानी)', 'Homophone', 'The dog wagged its tail.', 'An inspiring folk tale.', 'Tail = पूँछ; Tale = कथा।'],
    ['Than', 'Used in comparisons (से - तुलना)', 'Then', 'At that time / next (तब / फिर)', 'Grammar', 'Trains are faster than buses.', 'Finish dinner, then read.', 'तुलना = Than (a); समय = Then (e)।'],
    ['Threw', 'Past of throw (फेंका)', 'Through', 'In one side, out other (के माध्यम से)', 'Homophone', 'Aman threw the ball far.', 'Walk through the park gate.', 'Threw = फेंका; Through = होकर/माध्यम से।'],
    ['Vain', 'Proud / without success (व्यर्थ/घमंडी)', 'Vein', 'Blood vessel (नस/शिरा)', 'Homophone', 'All his efforts were in vain.', 'Blood flows in every vein.', 'Vain = बेकार; Vein = शिरा।'],
    ['Wait', 'Stay until something happens (इंतज़ार करना)', 'Weight', 'Heaviness in kg (वज़न)', 'Homophone', 'Wait near the main gate.', 'Check your luggage weight.', 'Wait = प्रतीक्षा; Weight = भार।'],
    ['Weak', 'Lacking strength (कमज़ोर)', 'Week', 'Seven days (सप्ताह)', 'Homophone', 'Rest when you feel weak.', 'There are seven days in a week.', 'Weak = कमज़ोर; Week = 7 दिन।'],
    ['Wear', 'Have clothing on body (पहनना)', 'Where', 'At what place (कहाँ)', 'Homophone', 'Wear a warm coat today.', 'Where did you buy this?', 'Wear = पहनना; Where = स्थान प्रश्न।'],
    ['Who’s', 'Short for who is / who has (कौन है)', 'Whose', 'Asking ownership (किसका)', 'Homophone', 'Who’s at the front door?', 'Whose notebook is on the desk?', 'Who’s = Who is; Whose = किसका।'],
    ['Your', 'Possessive determiner (तुम्हारा)', 'You’re', 'Short for you are (तुम हो)', 'Homophone', 'Open your grammar book.', 'You’re making fast progress.', 'Your = आपका; You’re = You are।'],
    ['Bored', 'Feeling uninterested (ऊबा हुआ - व्यक्ति)', 'Board', 'Wooden plank / committee (तख्ता/बोर्ड)', 'Homophone', 'Nobody gets bored with games.', 'Write neatly on the board.', 'Bored = ऊब जाना; Board = मंडल/तख्ता।'],
    ['Brake', 'Device to stop vehicle (ब्रेक)', 'Break', 'Shatter / pause (तोड़ना/विराम)', 'Homophone', 'Press the cycle brake gently.', 'Take a five-minute break.', 'Brake = रोक यंत्र; Break = टूटना/अंतराल।'],
    ['Cent', '1/100th of dollar (सिक्का)', 'Scent', 'Pleasant smell (खुशबू)', 'Homophone', 'Every cent counts carefully.', 'Fresh jasmine flower scent.', 'Cent = मुद्रा; Scent = सुगंध।'],
    ['Deer', 'Forest animal (हिरण)', 'Dear', 'Beloved / expensive (प्रिय/महँगा)', 'Homophone', 'Three deer drank at the pond.', 'Dear friend, write soon.', 'Deer = पशु; Dear = प्यारा।'],
    ['Die', 'Stop living (मरना)', 'Dye', 'Colour hair/cloth (रंगना)', 'Homophone', 'Dry plants die without water.', 'Dye the cotton scarf blue.', 'Die = मृत्यु; Dye = रंग।'],
    ['Flour', 'Ground wheat/grain powder (आटा)', 'Flower', 'Blossom on plant (फूल)', 'Homophone', 'Bake rotis using wheat flour.', 'Pick a bright sunflower.', 'Flour = आटा; Flower = पुष्प।'],
    ['Heal', 'Recover health (घाव भरना/ठीक होना)', 'Heel', 'Back part of foot/shoe (एड़ी)', 'Homophone', 'Fresh air helps wounds heal.', 'My shoe heel needs repair.', 'Heal = स्वास्थ्य लाभ; Heel = एड़ी।'],
    ['Knight', 'Medieval armoured warrior (योद्धा)', 'Night', 'Dark hours after sunset (रात)', 'Homophone', 'The brave knight rode swiftly.', 'Stars shine at night.', 'k से Knight = शूरवीर; Night = रात्रि।'],
    ['Knot', 'Tied loop in rope (गाँठ)', 'Not', 'Negative word (नहीं)', 'Homophone', 'Tie a firm rope knot.', 'Do not skip the examples.', 'Knot = गाँठ; Not = नहीं।'],
    ['Know', 'Have knowledge (जानना)', 'No', 'Negative reply / zero (नहीं/कोई नहीं)', 'Homophone', 'I know all 12 tenses.', 'No shortcuts beat practice.', 'Know = ज्ञान होना; No = मनाही।'],
    ['Mail', 'Letters / emails sent (डाक)', 'Male', 'Masculine sex (पुरुष)', 'Homophone', 'Check the official mail inbox.', 'A male lion has a mane.', 'Mail = संदेश; Male = नर।'],
    ['Meat', 'Animal flesh food (मांस)', 'Meet', 'Come together (मिलना)', 'Homophone', 'Fresh vegetables and meat.', 'Let us meet tomorrow morning.', 'Meat = भोजन; Meet = भेंट करना।'],
    ['Pail', 'Bucket (बाल्टी)', 'Pale', 'Light/faded in colour (पीला/फीका)', 'Homophone', 'Carry a pail of clean water.', 'He looked pale from tiredness.', 'Pail = बाल्टी; Pale = हल्का रंग।'],
    ['Pair', 'Two matching items (जोड़ा)', 'Pear', 'Sweet juicy green fruit (नाशपाती)', 'Homophone', 'A new pair of running shoes.', 'Eat a fresh pear daily.', 'Pair = दो वस्तुएँ; Pear = फल।'],
    ['Pray', 'Speak to God (प्रार्थना करना)', 'Prey', 'Hunted animal (शिकार)', 'Homophone', 'We pray for peace and wisdom.', 'Eagles spot small prey easily.', 'Pray (a) = प्रार्थना; Prey (e) = शिकार।'],
    ['Root', 'Underground plant part (जड़)', 'Route', 'Path / travel road (रास्ता)', 'Homophone', 'Study the root word first.', 'Take the shorter bus route.', 'Root = मूल/जड़; Route = मार्ग।'],
    ['Seam', 'Stitched line joining cloth (सिलाई रेखा)', 'Seem', 'Appear to be (प्रतीत होना)', 'Homophone', 'Inspect the shirt seam carefully.', 'You seem very focused today.', 'Seam = जोड़/सीवन; Seem = लगना।'],
    ['Solely', 'Only / purely (केवल)', 'Slowly', 'At low speed (धीरे-धीरे)', 'Grammar', 'Focus solely on clear rules.', 'Walk slowly on wet stairs.', 'Solely = मात्र; Slowly = मंद गति।'],
    ['Some', 'Unspecified amount (कुछ)', 'Sum', 'Math addition total (योगफल)', 'Homophone', 'Drink some fresh lemon water.', 'Calculate the sum accurately.', 'Some = थोड़ा; Sum = जोड़।'],
    ['Son', 'Male child (बेटा)', 'Sun', 'Star giving daylight (सूर्य)', 'Homophone', 'Their son reads fluently.', 'The sun sets in the west.', 'Son = पुत्र; Sun = सूरज।'],
    ['Stair', 'One step of staircase (सीढ़ी)', 'Stare', 'Look fixedly (घूरना)', 'Homophone', 'Mind the top stair carefully.', 'It is rude to stare.', 'Stair = कदम; Stare = एकटक देखना।'],
    ['Steal', 'Take illegally (चोरी करना)', 'Steel', 'Strong iron-carbon metal (इस्पात)', 'Homophone', 'Do not steal others’ ideas.', 'Bridges use strong steel.', 'Steal = चुराना; Steel = धातु।'],
    ['Suite', 'Set of rooms / software (कक्ष समूह)', 'Sweet', 'Sugary taste / kind (मीठा)', 'Homophone', 'Reserve a hotel family suite.', 'Mangoes taste very sweet.', 'Suite (pronounced sweet!) = कक्ष; Sweet = मिठास।'],
    ['Waist', 'Middle of human torso (कमर)', 'Waste', 'Misuse / trash (बर्बाद करना/कचरा)', 'Homophone', 'Fasten the belt at your waist.', 'Never waste clean drinking water.', 'Waist = कमर; Waste = अपव्यय।'],
    ['Wood', 'Tree timber material (लकड़ी)', 'Would', 'Modal auxiliary verb (सहायक क्रिया)', 'Homophone', 'The desk is solid wood.', 'I would love to join.', 'Wood = काठ; Would = मॉडल क्रिया।'],
    ['Bear', 'Animal / endure (भालू / सहना)', 'Bare', 'Uncovered / empty (नंगा/बिना ढँका)', 'Homophone', 'Bears love honey.', 'Walk softly with bare feet.', 'Bear = भालू/सहन; Bare = खाली/खुला।'],
    ['Berth', 'Train bed / ship dock (ट्रेन की सीट/बर्थ)', 'Birth', 'Act of being born (जन्म)', 'Homophone', 'Book a lower berth.', 'Write your date of birth.', 'Berth = बर्थ; Birth = जन्म।'],
    ['Blew', 'Past of blow (बहाया/फूँका)', 'Blue', 'Colour of clear sky (नीला)', 'Homophone', 'Cool wind blew softly.', 'She wore a blue sari.', 'Blew = फूँका; Blue = नीला रंग।'],
    ['Cell', 'Small room / biological unit (कोशिका)', 'Sell', 'Exchange for money (बेचना)', 'Homophone', 'Every living body has cells.', 'Farmers sell fresh grain.', 'Cell = कोशिका; Sell = विक्रय करना।'],
    ['Check', 'Verify / inspect (जाँचना)', 'Cheque', 'Written bank payment order (बैंक चेक)', 'Homophone', 'Check spelling twice.', 'Sign the bank cheque clearly.', 'Check = जाँच; Cheque = बैंक का चेक।'],
    ['Cite', 'Quote a source (उद्धृत करना)', 'Sight', 'Vision / view (दृष्टि/नज़ारा)', 'Homophone', 'Cite your reference.', 'Mountain sunrise is a lovely sight.', 'Cite = संदर्भ; Sight = दृष्टि।'],
    ['Coarse', 'Rough to touch (खुरदरा)', 'Corse', 'Body / poetic corpse variant (तट)', 'Homophone', 'Coarse salt crystals.', 'Fine vs coarse grain.', 'Coarse = खुरदरा।'],
    ['Dew', 'Morning water drops on grass (ओस)', 'Due', 'Owed / expected deadline (बकाया/देय)', 'Homophone', 'Morning dew glistened.', 'Library fees are due today.', 'Dew = ओस की बूँदें; Due = देय/निर्धारित।'],
    ['Diary', 'Daily journal book (डायरी)', 'Dairy', 'Milk & butter shop/farm (डेयरी)', 'Grammar', 'Write a page in your diary.', 'Buy fresh paneer from the dairy.', 'Diary = दैनिकी; Dairy = दूध उत्पाद।'],
    ['Draft', 'Rough early version (प्रारूप)', 'Draught', 'Cool air current / dry spell (हवा झोंका)', 'Homophone', 'Prepare a clean letter draft.', 'Close the window against the cold draught.', 'Draft = मसौदा; Draught = हवा।'],
    ['Eligible', 'Qualified to apply (योग्य)', 'Illegible', 'Too messy to read (अपठनीय)', 'Grammar', 'She is eligible for the scholarship.', 'Avoid illegible handwriting in exams.', 'Eligible = पात्र; Illegible = जो पढ़ा न जा सके।'],
    ['Feat', 'Remarkable achievement (उल्लेखनीय कार्य)', 'Feet', 'Plural of foot (पैर / 12 इंच)', 'Homophone', 'Climbing Everest is a rare feat.', 'My room is twelve feet wide.', 'Feat = करतब/उपलब्धि; Feet = पैर।'],
    ['Flea', 'Tiny jumping insect (पिस्सू)', 'Flee', 'Run away from danger (भाग जाना)', 'Homophone', 'Clean pets stay free of fleas.', 'Crowds flee during sudden rain.', 'Flea = कीड़ा; Flee = पलायन करना।'],
    ['For', 'Intended to / duration (के लिए)', 'Four', 'Number 4 (चार)', 'Homophone', 'Study for thirty minutes.', 'Four seasons pass yearly.', 'For = के लिए; Four = संख्या 4।'],
    ['Foul', 'Unfair / bad smell (गंदा/गलत खेल)', 'Fowl', 'Domestic bird like hen (पक्षी/मुर्गी)', 'Homophone', 'Referees blow a whistle for a foul.', 'Keep water bowls for farm fowl.', 'Foul = अनुचित; Fowl = मुर्गी/पक्षी।'],
    ['Gate', 'Door in outer fence (फाटक)', 'Gait', 'Way of walking (चाल)', 'Homophone', 'Lock the garden gate.', 'Spot an elephant by its steady gait.', 'Gate = दरवाज़ा; Gait = चलने का ढंग।'],
    ['Great', 'Wonderful / large (महान/बड़ा)', 'Grate', 'Shred cheese/vegetables (कद्दूकस करना)', 'Homophone', 'Have a great evening!', 'Grate fresh carrots for halwa.', 'Great = श्रेष्ठ; Grate = कद्दूकस करना।'],
    ['Hair', 'Strands on head (बाल)', 'Hare', 'Fast wild rabbit (खरगोश)', 'Homophone', 'Comb your hair neatly.', 'The tortoise beat the overconfident hare.', 'Hair = केश; Hare = जंगली खरगोश।'],
    ['Herd', 'Group of cattle/sheep (झुंड)', 'Heard', 'Past of hear (सुना)', 'Homophone', 'A herd of cows walked home.', 'I heard the morning bell clearly.', 'Herd = समूह; Heard = सुना।'],
    ['Historic', 'Famous/important in history (ऐतिहासिक महत्व)', 'Historical', 'Relating to history (इतिहास से जुड़ा)', 'Grammar', 'Landing on the Moon was historic.', 'Visit historical monuments in Delhi.', 'Historic = युगान्तरकारी; Historical = इतिहास संबंधी।'],
    ['Hour', 'Sixty minutes (घंटा)', 'Our', 'Belonging to us (हमारा)', 'Homophone', 'Wait an hour calmly.', 'Welcome to our study room.', 'Hour = 60 मिनट; Our = हमारा।'],
    ['Humility', 'Modesty / not arrogant (विनम्रता)', 'Humiliation', 'Shame / embarrassment (अपमान)', 'Grammar', 'Wise scholars speak with humility.', 'Polite feedback avoids humiliation.', 'Humility = विनम्रता; Humiliation = बेइज़्ज़ती।'],
    ['Imply', 'Speaker hints indirectly (इशारा करना)', 'Infer', 'Listener concludes from clues (अनुमान लगाना)', 'Grammar', 'Did his tone imply urgency?', 'Readers can infer her kindness.', 'वक्ता Imply करता है; श्रोता Infer करता है।'],
    ['Loan', 'Money borrowed (कर्ज़)', 'Lone', 'Single / solitary (अकेला)', 'Homophone', 'Apply for a student loan.', 'A lone bird perched on the branch.', 'Loan = ऋण; Lone = एकमात्र/अकेला।'],
    ['Made', 'Past of make (बनाया)', 'Maid', 'House helper / young woman (सहायिका)', 'Homophone', 'Mother made fresh samosas.', 'The helper cleaned smoothly.', 'Made = निर्मित; Maid = सेविका।'],
    ['Main', 'Primary / chief (मुख्य)', 'Mane', 'Long hair on lion’s neck (अयाल)', 'Homophone', 'Note the main idea first.', 'The lion shook its golden mane.', 'Main = प्रमुख; Mane = शेर के गर्दन के बाल।'],
    ['Morning', 'Early part of day (सुबह)', 'Mourning', 'Deep grief after loss (शोक)', 'Homophone', 'Read news every morning.', 'The town stood silent in mourning.', 'Morning = प्रातः; Mourning = शोक।'],
    ['None', 'Not any / zero (कोई नहीं)', 'Nun', 'Religious woman (संन्यासिनी)', 'Homophone', 'None of the apples spoiled.', 'The nun taught poor children.', 'None = कुछ नहीं; Nun = तपस्विनी।'],
    ['Oar', 'Paddle for rowing boat (चप्पू)', 'Or', 'Conjunction giving choice (या / अथवा)', 'Homophone', 'Hold the wooden oar firmly.', 'Choose tea or fresh juice.', 'Oar = पतवार; Or = विकल्प शब्द।'],
    ['One', 'Number 1 (एक)', 'Won', 'Past of win (जीता)', 'Homophone', 'Read one lesson daily.', 'India won the final match.', 'One = संख्या 1; Won = विजय पाई।'],
    ['Pause', 'Brief stop (ठहराव)', 'Paws', 'Animal’s padded feet (पंजे)', 'Homophone', 'Pause briefly after commas.', 'The puppy licked its front paws.', 'Pause = विराम; Paws = पशु के पंजे।'],
    ['Peak', 'Mountain top (शिखर)', 'Peek', 'Look quickly/secretly (झाँकना)', 'Homophone', 'Snow covers the Himalayan peak.', 'Do not peek at the answer key yet!', 'Peak = चोटी; Peek = चोरी से देखना।'],
    ['Peal', 'Loud ring of bells (घंटे की गूँज)', 'Peel', 'Outer fruit skin / remove skin (छिलका/छीलना)', 'Homophone', 'Hear a joyful peal of laughter.', 'Peel the orange before eating.', 'Peal = तेज़ ध्वनि; Peel = छिलका।'],
    ['Profit', 'Financial gain (लाभ)', 'Prophet', 'Inspired spiritual messenger (पैगंबर/संदेशवाहक)', 'Homophone', 'Small shops earned steady profit.', 'Prophets taught compassion.', 'Profit = मुनाफा; Prophet = धर्मदूत।'],
    ['Ring', 'Circle band / phone sound (अंगूठी/बजना)', 'Wring', 'Twist wet clothes tight (निचोड़ना)', 'Homophone', 'The school bell will ring soon.', 'Wring wet towels before drying.', 'Ring = घंटी; Wring = कपड़ा निचोड़ना।'],
    ['Road', 'Paved path for vehicles (सड़क)', 'Rode', 'Past of ride (सवारी की)', 'Homophone', 'Cross the road at the zebra crossing.', 'She rode her bicycle fast.', 'Road = रास्ता; Rode = ride का भूतकाल।'],
    ['Rose', 'Red flower / past of rise (गुलाब/उठा)', 'Rows', 'Horizontal lines (पंक्तियाँ)', 'Homophone', 'Water the rose bush gently.', 'Students sit in neat rows.', 'Rose = फूल/उगा; Rows = कतारें।'],
    ['Scene', 'Stage view / spot (दृश्य)', 'Seen', 'Past participle V3 of see (देखा हुआ)', 'Homophone', 'A peaceful sunset scene.', 'Have you ever seen snow?', 'Scene = नज़ारा; Seen = V3 (has/have के साथ)।'],
    ['Sea', 'Large salty ocean (समुद्र)', 'See', 'Perceive with eyes (देखना)', 'Homophone', 'Ships cross the Arabian Sea.', 'See both sides carefully.', 'Sea = सागर; See = देखना।'],
    ['Sew', 'Join cloth using needle/thread (सिलना)', 'So', 'Therefore / very (इसलिए/इतना)', 'Homophone', 'Sew the loose shirt button.', 'She studied well, so she topped.', 'Sew = सिलाई; So = इसलिए।'],
    ['Shoe', 'Footwear (जूता)', 'Shoo', 'Wave away birds/animals (भगाना)', 'Homophone', 'Tie your left shoe lace.', 'Shoo the crows away gently.', 'Shoe = जूता; Shoo = दूर भगाना।'],
    ['Sore', 'Painful / tender (दुखता हुआ)', 'Soar', 'Fly high effortlessly (ऊँचा उड़ना)', 'Homophone', 'Drink warm water for a sore throat.', 'Eagles soar above clouds.', 'Sore = दर्द; Soar = ऊँचा उड़ान भरना।'],
    ['Story', 'Narrative tale (कहानी)', 'Storey', 'Floor level of building (मंज़िल)', 'Homophone', 'Tell an inspiring story.', 'Our library sits on the second storey.', 'Story = कथा; Storey = इमारत की मंज़िल।'],
    ['Suite', 'Connected rooms (कक्ष समूह)', 'Sweet', 'Sugary taste (मीठा)', 'Homophone', 'A bright hotel suite.', 'Sweets during Diwali.', 'Suite = कमरों का सेट; Sweet = मिठास।'],
    ['Team', 'Group working together (दल)', 'Teem', 'Be full/overflowing (भरा होना)', 'Homophone', 'Our cricket team practised hard.', 'Monsoon ponds teem with frogs.', 'Team = समूह; Teem = उमड़ना/भरा होना।'],
    ['Tear', 'Drop from eye / rip (आँसू / फाड़ना)', 'Tier', 'Layer or level row (स्तर/श्रेणी)', 'Homophone', 'A tear of joy rolled down.', 'Two-tier train seating.', 'Tear = अश्रु; Tier = परत/श्रेणी।'],
    ['Tide', 'Ocean wave rise & fall (ज्वार-भाटा)', 'Tied', 'Fastened with knot / equal score (बाँधा)', 'Homophone', 'High tide reaches the pier.', 'Both teams tied at 20 points.', 'Tide = समुद्री लहर; Tied = बाँधा/बराबरी।'],
    ['Toe', 'Digit on foot (पैर की अँगुली)', 'Tow', 'Pull broken vehicle (खींचना)', 'Homophone', 'Mind your toes near stones.', 'A truck will tow the stalled van.', 'Toe = पाँव की अँगुली; Tow = गाड़ी खींचना।'],
    ['Too', 'Excessively / also (बहुत ज़्यादा / भी)', 'Two', 'Number 2 (दो)', 'Homophone', 'Tea is too hot to sip now.', 'Read two pages daily.', 'Too = अत्यधिक/भी; Two = संख्या 2।'],
    ['Vary', 'Differ / change (बदलना)', 'Very', 'Extremely (बहुत)', 'Grammar', 'Prices vary by season.', 'She explains rules very clearly.', 'Vary = भिन्न होना; Very = अत्यंत।'],
    ['Way', 'Path / method (रास्ता/तरीक़ा)', 'Weigh', 'Measure weight (तौलना)', 'Homophone', 'Find an easier way to remember.', 'Weigh apples on the scale.', 'Way = मार्ग; Weigh = वज़न नापना।'],
    ['Which', 'Question word for choice (कौन-सा)', 'Witch', 'Magic character in tales (जादूगरनी)', 'Homophone', 'Which tense fits this clue?', 'Fairytales often mention a witch.', 'Which = प्रश्न शब्द; Witch = कथा पात्र।'],
    ['Worn', 'V3 of wear / shabby (पहना हुआ/घिसा)', 'Warn', 'Alert of danger (चेतावनी देना)', 'Homophone', 'Well-worn dictionary pages.', 'Signs warn drivers of sharp turns.', 'Worn = पहना हुआ; Warn = सावधान करना।'],
    // Minimal Pronunciation Sound Pairs (Listening Contrast)
    ['Ship (/ʃɪp/)', 'जहाज़ — short /ɪ/ vowel', 'Sheep (/ʃiːp/)', 'भेड़ — long /iː/ vowel', 'Minimal Pair', 'The ship crossed the ocean.', 'Sheep graze on green hills.', 'छोटा इ बनाम लंबा ई (इ/ई भेद)।'],
    ['Live (/lɪv/)', 'रहना — short /ɪ/ sound', 'Leave (/liːv/)', 'छोड़ना/जाना — long /iː/ sound', 'Minimal Pair', 'I live in Indore.', 'The train will leave at 6 PM.', 'Live (लिव) बनाम Leave (लीव)।'],
    ['Sit (/sɪt/)', 'बैठना — short /ɪ/', 'Seat (/siːt/)', 'बैठने की जगह — long /iː/', 'Minimal Pair', 'Please sit comfortably.', 'Reserve your window seat.', 'Sit (सिट) बनाम Seat (सीट)।'],
    ['Pull (/pʊl/)', 'खींचना — short /ʊ/', 'Pool (/puːl/)', 'तालाब/समूह — long /uː/', 'Minimal Pair', 'Pull the heavy door slowly.', 'They swim in the pool.', 'Pull (पुल) बनाम Pool (पूल)।'],
    ['Full (/fʊl/)', 'भरा हुआ — short /ʊ/', 'Fool (/fuːl/)', 'मूर्ख — long /uː/', 'Minimal Pair', 'The glass is full of juice.', 'Never fool an honest friend.', 'Full बनाम Fool का दीर्घ स्वर अंतर।'],
    ['Van (/væn/)', 'वैन — upper teeth on lower lip /v/', 'Wan (/wɒn/)', 'पीला/कमज़ोर — rounded lips /w/', 'Minimal Pair', 'The delivery van arrived.', 'He looked pale and wan.', 'v (दाँत+होंठ) बनाम w (गोल होंठ)।'],
    ['Vine (/vaɪn/)', 'लता/बेल — /v/ vibration', 'Wine (/waɪn/)', 'शराब — /w/ glide', 'Minimal Pair', 'Grapes grow on a vine.', 'Vinegar comes from sour wine.', '/v/ और /w/ का स्पष्ट उच्चारण रखें।'],
    ['Sip (/sɪp/)', 'घूँट भरना — crisp /s/', 'Ship (/ʃɪp/)', 'जहाज़ — /ʃ/ "श"', 'Minimal Pair', 'Take a small sip of hot tea.', 'Board the harbour ship.', 'स (/s/) बनाम श (/ʃ/) ध्वनि अंतर।'],
    ['Badge (/bædʒ/)', 'बिल्ला/प्रतीक — short /æ/', 'Barge (/bɑːrdʒ/)', 'नौका/घुसना — long /ɑː/', 'Minimal Pair', 'Unlock every study badge.', 'A cargo barge crossed smoothly.', 'उच्चारण लंबाई से अर्थ बदलता है।'],
    ['Cut (/kʌt/)', 'काटना — central /ʌ/', 'Cart (/kɑːrt/)', 'ठेला/गाड़ी — open /ɑːr/', 'Minimal Pair', 'Cut the paper along the line.', 'Push the vegetable cart.', 'Cut बनाम Cart ध्वनि अंतर।']
  ];

  // Expand cleanly with paired directional homophones & frequent Indian learner contrasts to cross 100+ items effortlessly
  const confusingPairs = RAW_CONFUSING.map((r, idx) => ({
    id: 'cp-' + (idx + 1),
    wordA: r[0],
    hintA: r[1],
    wordB: r[2],
    hintB: r[3],
    category: r[4],
    exA: r[5],
    exB: r[6],
    hiNote: r[7]
  }));

  global.GrammarData.studio = {
    passages: passages,
    dialogues: dialogues,
    writingTemplates: writingTemplates,
    confusingPairs: confusingPairs
  };
})(window);
