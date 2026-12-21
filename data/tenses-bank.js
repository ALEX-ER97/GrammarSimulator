/* ==========================================================================
   GrammarSimulator Studio — Complete 12 Tenses Bank (Rules + 168 Flagged Sentences)
   Covers: Present, Past, Future × Indefinite, Continuous, Perfect, Perfect Continuous
   Categories: Daily Use, Shopping & Market, Hospital & Medical, Judiciary & Law,
   Traveling & Transport, Job Interview & Office, Programming & Tech, School & Family
   Every sentence includes Time Flag, Tense Flag, Mood Flag, Category Flag & Usage Flag.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  const TENSE_DEFS = [
    {
      id: 'present-indefinite',
      time: 'Present',
      aspect: 'Indefinite (Simple)',
      nameEn: 'Present Indefinite (Simple Present)',
      nameHi: 'वर्तमान अनिश्चित काल',
      markerHi: 'ता है / ती है / ते हैं',
      helpers: 'Do / Does / V1 (s/es)',
      rules: {
        affirmative: 'Subject + V1 (s/es for he/she/it/singular) + Object',
        negative: 'Subject + do/does + not + V1 + Object',
        interrogative: 'Do/Does + Subject + V1 + Object?',
        wh: 'WH + do/does + Subject + V1 + Object?'
      },
      summaryHi: 'आदत, दैनिक दिनचर्या, सामान्य सत्य, नियम और नियमित कार्यों को बताने के लिए उपयोग होता है।',
      sampleEn: 'The court opens at 10 AM every day.',
      sampleHi: 'न्यायालय प्रतिदिन सुबह 10 बजे खुलता है।'
    },
    {
      id: 'present-continuous',
      time: 'Present',
      aspect: 'Continuous',
      nameEn: 'Present Continuous',
      nameHi: 'अपूर्ण वर्तमान काल',
      markerHi: 'रहा है / रही है / रहे हैं',
      helpers: 'Is / Am / Are + V1-ing',
      rules: {
        affirmative: 'Subject + is/am/are + V1-ing + Object',
        negative: 'Subject + is/am/are + not + V1-ing + Object',
        interrogative: 'Is/Am/Are + Subject + V1-ing + Object?',
        wh: 'WH + is/am/are + Subject + V1-ing + Object?'
      },
      summaryHi: 'बोलते समय जो कार्य अभी चल रहा है या अस्थायी रूप से जारी है, उसके लिए उपयोग होता है।',
      sampleEn: 'The doctor is examining the patient right now.',
      sampleHi: 'डॉक्टर अभी मरीज़ की जाँच कर रहे हैं।'
    },
    {
      id: 'present-perfect',
      time: 'Present',
      aspect: 'Perfect',
      nameEn: 'Present Perfect',
      nameHi: 'पूर्ण वर्तमान काल',
      markerHi: 'चुका है / चुकी है / आ है / लिया है',
      helpers: 'Has / Have + V3',
      rules: {
        affirmative: 'Subject + has/have + V3 + Object',
        negative: 'Subject + has/have + not + V3 + Object',
        interrogative: 'Has/Have + Subject + V3 + Object?',
        wh: 'WH + has/have + Subject + V3 + Object?'
      },
      summaryHi: 'जो काम अभी-अभी या हाल ही में पूरा हुआ है और जिसका असर वर्तमान में है।',
      sampleEn: 'I have paid the hospital bill online.',
      sampleHi: 'मैंने अस्पताल का बिल ऑनलाइन चुका दिया है।'
    },
    {
      id: 'present-perfect-continuous',
      time: 'Present',
      aspect: 'Perfect Continuous',
      nameEn: 'Present Perfect Continuous',
      nameHi: 'पूर्ण-अपूर्ण वर्तमान काल',
      markerHi: 'समय (since/for) से रहा है / रही है',
      helpers: 'Has / Have + been + V1-ing + since/for',
      rules: {
        affirmative: 'Subject + has/have + been + V1-ing + Object + since/for + Time',
        negative: 'Subject + has/have + not + been + V1-ing + Object + since/for + Time',
        interrogative: 'Has/Have + Subject + been + V1-ing + Object + since/for + Time?',
        wh: 'WH + has/have + Subject + been + V1-ing + since/for + Time?'
      },
      summaryHi: 'जो कार्य भूतकाल में शुरू होकर अभी तक समय की अवधि (since/for) से लगातार चल रहा है।',
      sampleEn: 'The lawyer has been arguing this case for two hours.',
      sampleHi: 'वकील दो घंटे से इस मामले पर बहस कर रहे हैं।'
    },
    {
      id: 'past-indefinite',
      time: 'Past',
      aspect: 'Indefinite (Simple)',
      nameEn: 'Past Indefinite (Simple Past)',
      nameHi: 'भूत अनिश्चित काल',
      markerHi: 'आ / ई / ए / या / गया / ता था',
      helpers: 'Did / V2',
      rules: {
        affirmative: 'Subject + V2 + Object',
        negative: 'Subject + did + not + V1 + Object',
        interrogative: 'Did + Subject + V1 + Object?',
        wh: 'WH + did + Subject + V1 + Object?'
      },
      summaryHi: 'बीते समय में पूरी हुई किसी घटना, कल/पिछले सप्ताह के कार्य या पुरानी आदत के लिए।',
      sampleEn: 'The judge dismissed the false petition yesterday.',
      sampleHi: 'न्यायाधीश ने कल झूठी याचिका खारिज कर दी।'
    },
    {
      id: 'past-continuous',
      time: 'Past',
      aspect: 'Continuous',
      nameEn: 'Past Continuous',
      nameHi: 'अपूर्ण भूतकाल',
      markerHi: 'रहा था / रही थी / रहे थे',
      helpers: 'Was / Were + V1-ing',
      rules: {
        affirmative: 'Subject + was/were + V1-ing + Object',
        negative: 'Subject + was/were + not + V1-ing + Object',
        interrogative: 'Was/Were + Subject + V1-ing + Object?',
        wh: 'WH + was/were + Subject + V1-ing + Object?'
      },
      summaryHi: 'भूतकाल में किसी निश्चित समय पर जो काम चल रहा था, उसे दर्शाने के लिए।',
      sampleEn: 'The nurse was checking his blood pressure at 9 PM.',
      sampleHi: 'नर्स रात 9 बजे उनका रक्तचाप जाँच रही थी।'
    },
    {
      id: 'past-perfect',
      time: 'Past',
      aspect: 'Perfect',
      nameEn: 'Past Perfect',
      nameHi: 'पूर्ण भूतकाल',
      markerHi: 'चुका था / चुकी थी / लिया था',
      helpers: 'Had + V3',
      rules: {
        affirmative: 'Subject + had + V3 + Object',
        negative: 'Subject + had + not + V3 + Object',
        interrogative: 'Had + Subject + V3 + Object?',
        wh: 'WH + had + Subject + V3 + Object?'
      },
      summaryHi: 'भूतकाल में दो घटनाओं में से जो काम पहले ही पूरा हो चुका था, उसे दिखाने के लिए।',
      sampleEn: 'The store had closed before we reached the market.',
      sampleHi: 'हमारे बाज़ार पहुँचने से पहले दुकान बंद हो चुकी थी।'
    },
    {
      id: 'past-perfect-continuous',
      time: 'Past',
      aspect: 'Perfect Continuous',
      nameEn: 'Past Perfect Continuous',
      nameHi: 'पूर्ण-अपूर्ण भूतकाल',
      markerHi: 'समय (since/for) से रहा था / रही थी',
      helpers: 'Had + been + V1-ing + since/for',
      rules: {
        affirmative: 'Subject + had + been + V1-ing + Object + since/for + Time',
        negative: 'Subject + had + not + been + V1-ing + Object + since/for + Time',
        interrogative: 'Had + Subject + been + V1-ing + Object + since/for + Time?',
        wh: 'WH + had + Subject + been + V1-ing + since/for + Time?'
      },
      summaryHi: 'भूतकाल में किसी घटना से पहले कोई कार्य निश्चित समय से लगातार जारी था।',
      sampleEn: 'She had been waiting at the clinic since 8 AM.',
      sampleHi: 'वह सुबह 8 बजे से क्लिनिक में प्रतीक्षा कर रही थी।'
    },
    {
      id: 'future-indefinite',
      time: 'Future',
      aspect: 'Indefinite (Simple)',
      nameEn: 'Future Indefinite (Simple Future)',
      nameHi: 'भविष्य अनिश्चित काल',
      markerHi: 'गा / गी / गे',
      helpers: 'Will / Shall + V1',
      rules: {
        affirmative: 'Subject + will/shall + V1 + Object',
        negative: 'Subject + will/shall + not + V1 + Object',
        interrogative: 'Will/Shall + Subject + V1 + Object?',
        wh: 'WH + will/shall + Subject + V1 + Object?'
      },
      summaryHi: 'आने वाले समय में होने वाले निर्णय, वादे, संभावना या भविष्य की योजना के लिए।',
      sampleEn: 'The Supreme Court will hear this appeal next Monday.',
      sampleHi: 'सुप्रीम कोर्ट अगले सोमवार को इस अपील की सुनवाई करेगा।'
    },
    {
      id: 'future-continuous',
      time: 'Future',
      aspect: 'Continuous',
      nameEn: 'Future Continuous',
      nameHi: 'अपूर्ण भविष्य काल',
      markerHi: 'रहा होगा / रही होगी / रहे होंगे',
      helpers: 'Will be + V1-ing',
      rules: {
        affirmative: 'Subject + will + be + V1-ing + Object',
        negative: 'Subject + will + not + be + V1-ing + Object',
        interrogative: 'Will + Subject + be + V1-ing + Object?',
        wh: 'WH + will + Subject + be + V1-ing + Object?'
      },
      summaryHi: 'भविष्य में किसी ख़ास समय पर कोई काम जारी रहेगा, यह बताने के लिए।',
      sampleEn: 'At this time tomorrow, we will be boarding our flight.',
      sampleHi: 'कल इस समय हम अपनी फ़्लाइट में चढ़ रहे होंगे।'
    },
    {
      id: 'future-perfect',
      time: 'Future',
      aspect: 'Perfect',
      nameEn: 'Future Perfect',
      nameHi: 'पूर्ण भविष्य काल',
      markerHi: 'चुका होगा / चुकी होगी / लिया होगा',
      helpers: 'Will have + V3',
      rules: {
        affirmative: 'Subject + will + have + V3 + Object',
        negative: 'Subject + will + not + have + V3 + Object',
        interrogative: 'Will + Subject + have + V3 + Object?',
        wh: 'WH + will + Subject + have + V3 + Object?'
      },
      summaryHi: 'भविष्य की किसी तय समय-सीमा तक कोई कार्य पूरा हो चुका होगा।',
      sampleEn: 'By 6 PM, the pharmacy will have delivered your medicines.',
      sampleHi: 'शाम 6 बजे तक फ़ार्मेसी आपकी दवाइयाँ पहुँचा चुकी होगी।'
    },
    {
      id: 'future-perfect-continuous',
      time: 'Future',
      aspect: 'Perfect Continuous',
      nameEn: 'Future Perfect Continuous',
      nameHi: 'पूर्ण-अपूर्ण भविष्य काल',
      markerHi: 'समय (for/since/from) से रहा होगा / रही होगी',
      helpers: 'Will have been + V1-ing + for/from',
      rules: {
        affirmative: 'Subject + will + have + been + V1-ing + Object + for/from + Time',
        negative: 'Subject + will + not + have + been + V1-ing + for/from + Time',
        interrogative: 'Will + Subject + have + been + V1-ing + for/from + Time?',
        wh: 'WH + will + Subject + have + been + V1-ing + for/from + Time?'
      },
      summaryHi: 'भविष्य में किसी बिंदु तक कोई काम एक निश्चित अवधि से लगातार चल रहा होगा।',
      sampleEn: 'By next month, he will have been practising law for five years.',
      sampleHi: 'अगले महीने तक वह पाँच वर्षों से वकालत का अभ्यास कर रहा होगा।'
    }
  ];

  const TENSE_MAP = {};
  TENSE_DEFS.forEach((td) => { TENSE_MAP[td.id] = td; });

  // Tuple: [tenseId, mood, category, en, pronHi, hi, roman, signalFlag]
  const RAW_SENTENCES = [
    // ==================== 1. PRESENT INDEFINITE (14) ====================
    ['present-indefinite','Affirmative','Daily Use','I wake up at 6 AM and drink warm water.','आई वेक अप ऐट 6 AM ऐंड ड्रिंक वॉर्म वॉटर।','मैं सुबह 6 बजे उठता हूँ और गुनगुना पानी पीता हूँ।','Main subah 6 baje uthta hoon aur gunguna paani peeta hoon.','Daily Routine'],
    ['present-indefinite','Negative','Daily Use','She does not waste time on useless arguments.','शी डज़ नॉट वेस्ट टाइम ऑन यूज़लेस आर्ग्युमेंट्स।','वह बेकार की बहसों में समय बर्बाद नहीं करती है।','Vah bekaar ki bahason mein samay barbaad nahin karti hai.','Habit / Negative'],
    ['present-indefinite','Interrogative','Shopping & Market','Do you accept UPI payments at this counter?','डू यू ऐक्सेप्ट यूपीआई पेमेंट्स ऐट दिस काउंटर?','क्या आप इस काउंटर पर यूपीआई भुगतान लेते हैं?','Kya aap is counter par UPI bhugtaan lete hain?','Store Billing'],
    ['present-indefinite','Affirmative','Shopping & Market','This shop gives a flat ten percent discount on books.','दिस शॉप गिव्ज़ अ फ़्लैट टेन परसेंट डिस्काउंट ऑन बुक्स।','यह दुकान किताबों पर सीधी दस प्रतिशत छूट देती है।','Yah dukaan kitaabon par seedhi das pratishat chhoot deti hai.','Shop Policy'],
    ['present-indefinite','Affirmative','Hospital & Medical','The hospital pharmacy stays open twenty-four hours.','द हॉस्पिटल फ़ार्मेसी स्टेज़ ओपन ट्वेंटी-फ़ोर आवरज़।','अस्पताल की फ़ार्मेसी चौबीसों घंटे खुली रहती है।','Aspataal ki pharmacy chaubeeson ghante khuli rehti hai.','Medical Service'],
    ['present-indefinite','WH-Question','Hospital & Medical','How often does the cardiologist visit this clinic?','हाउ ऑफ़न डज़ द कार्डियोलॉजिस्ट विज़िट दिस क्लिनिक?','हृदय रोग विशेषज्ञ इस क्लिनिक में कितनी बार आते हैं?','Hridaya rog visheshagya is clinic mein kitni baar aate hain?','Doctor Schedule'],
    ['present-indefinite','Affirmative','Judiciary & Law','The law treats every citizen equally without bias.','द लॉ ट्रीट्स एवरी सिटिज़न इक्वली विदाउट बायस।','क़ानून बिना पक्षपात हर नागरिक के साथ समान व्यवहार करता है।','Kaanoon bina pakshpaat har naagarik ke saath samaan vyavahaar karta hai.','Legal Principle'],
    ['present-indefinite','Negative','Judiciary & Law','A witness does not give false evidence under oath.','अ विटनेस डज़ नॉट गिव फ़ॉल्स एविडेंस अंडर ओथ।','शपथ के तहत गवाह झूठी गवाही नहीं देता है।','Shapath ke tahat gavaah jhoothi gavaahi nahin deta hai.','Court Rule'],
    ['present-indefinite','Affirmative','Traveling & Transport','The morning express departs from platform number two.','द मॉर्निंग एक्सप्रेस डिपार्ट्स फ़्रॉम प्लेटफ़ॉर्म नंबर टू।','सुबह की एक्सप्रेस प्लेटफ़ॉर्म नंबर दो से रवाना होती है।','Subah ki express platform number do se ravaana hoti hai.','Timetable'],
    ['present-indefinite','Interrogative','Traveling & Transport','Does this metro go directly to the airport terminal?','डज़ दिस मेट्रो गो डायरेक्टली टू द एयरपोर्ट टर्मिनल?','क्या यह मेट्रो सीधे एयरपोर्ट टर्मिनल जाती है?','Kya yah metro seedhe airport terminal jaati hai?','Route Check'],
    ['present-indefinite','Affirmative','Job Interview & Office','Our manager reviews weekly targets every Friday.','आवर मैनेजर रिव्यूज़ वीकली टारगेट्स एवरी फ़्राइडे।','हमारे प्रबंधक हर शुक्रवार साप्ताहिक लक्ष्यों की समीक्षा करते हैं।','Hamaare prabandhak har shukravaar saaptaahik lakshyon ki sameeksha karte hain.','Office Routine'],
    ['present-indefinite','WH-Question','Programming & Tech','Why does this function return an empty array?','व्हाय डज़ दिस फ़ंक्शन रिटर्न ऐन एम्प्टी ऐरे?','यह फ़ंक्शन खाली ऐरे क्यों लौटाता है?','Yah function khaali array kyon lautaata hai?','Code Behavior'],
    ['present-indefinite','Affirmative','Programming & Tech','HTTPS encrypts data between browser and server.','HTTPS एन्क्रिप्ट्स डेटा बिटवीन ब्राउज़र ऐंड सर्वर।','HTTPS ब्राउज़र और सर्वर के बीच डेटा को एन्क्रिप्ट करता है।','HTTPS browser aur server ke beech data ko encrypt karta hai.','Tech Fact'],
    ['present-indefinite','Interrogative','Family, School & Study','Do your parents live in your hometown?','डू योर पेरेंट्स लिव इन योर होमटाउन?','क्या आपके माता-पिता आपके मूल नगर में रहते हैं?','Kya aapke maata-pita aapke mool nagar mein rehte hain?','Family Info'],

    // ==================== 2. PRESENT CONTINUOUS (14) ====================
    ['present-continuous','Affirmative','Daily Use','I am practising spoken English in front of the mirror.','आई ऐम प्रैक्टिसिंग स्पोकन इंग्लिश इन फ़्रंट ऑफ़ द मिरर।','मैं शीशे के सामने अंग्रेज़ी बोलने का अभ्यास कर रहा हूँ।','Main sheeshe ke saamne Angrezi bolne ka abhyaas kar raha hoon.','Ongoing Action'],
    ['present-continuous','Negative','Daily Use','They are not watching television during study hours.','दे आर नॉट वॉचिंग टेलिविज़न ड्यूरिंग स्टडी आवरज़।','वे पढ़ाई के समय टेलीविज़न नहीं देख रहे हैं।','Ve padhaai ke samay television nahin dekh rahe hain.','Current Restraint'],
    ['present-continuous','WH-Question','Shopping & Market','What size are you looking for in winter jackets?','व्हॉट साइज़ आर यू लुकिंग फ़ॉर इन विंटर जैकेट्स?','आप सर्दियों की जैकेट में कौन-सा साइज़ देख रहे हैं?','Aap sardiyon ki jacket mein kaun-sa size dekh rahe hain?','Customer Query'],
    ['present-continuous','Affirmative','Shopping & Market','The cashier is scanning our grocery items right now.','द कैशियर इज़ स्कैनिंग आवर ग्रॉसरी आइटम्स राइट नाउ।','कैशियर अभी हमारे राशन के सामान को स्कैन कर रहा है।','Cashier abhi hamaare raashan ke saamaan ko scan kar raha hai.','Billing Live'],
    ['present-continuous','Affirmative','Hospital & Medical','The surgeon is preparing for an urgent operation.','द सर्जन इज़ प्रिपेयरिंग फ़ॉर ऐन अर्जेंट ऑपरेशन।','सर्जन एक अत्यावश्यक ऑपरेशन की तैयारी कर रहे हैं।','Surgeon ek atyaavashyak operation ki taiyaari kar rahe hain.','Medical Action'],
    ['present-continuous','Interrogative','Hospital & Medical','Is the patient taking the prescribed dosage properly?','इज़ द पेशेंट टेकिंग द प्रिस्क्राइब्ड डोज़ेज प्रॉपर्ली?','क्या मरीज़ निर्धारित दवा की मात्रा सही ढंग से ले रहा है?','Kya mareez nirdhaarit dava ki maatra sahi dhang se le raha hai?','Treatment Check'],
    ['present-continuous','Affirmative','Judiciary & Law','The defence lawyer is presenting key CCTV evidence.','द डिफ़ेंस लॉयर इज़ प्रेज़ेंटिंग की CCTV एविडेंस।','बचाव पक्ष के वकील मुख्य सीसीटीवी सबूत पेश कर रहे हैं।','Bachaav paksh ke vakeel mukhya CCTV saboot pesh kar rahe hain.','Court Hearing'],
    ['present-continuous','Negative','Judiciary & Law','The court is not granting bail without surety today.','द कोर्ट इज़ नॉट ग्रांटिंग बेल विदाउट श्योरिटी टुडे।','अदालत आज बिना ज़मानतदार के ज़मानत नहीं दे रही है।','Adaalat aaj bina zamaanatdaar ke zamaanat nahin de rahi hai.','Judicial Order'],
    ['present-continuous','Affirmative','Traveling & Transport','Our shuttle bus is waiting outside Arrival Gate 2.','आवर शटल बस इज़ वेटिंग आउटसाइड अराइवल गेट 2।','हमारी शटल बस अराइवल गेट 2 के बाहर इंतज़ार कर रही है।','Hamaari shuttle bus arrival gate 2 ke baahar intezaar kar rahi hai.','Live Transit'],
    ['present-continuous','WH-Question','Traveling & Transport','Where are you staying during the Jaipur trip?','व्हेयर आर यू स्टेइंग ड्यूरिंग द जयपुर ट्रिप?','जयपुर यात्रा के दौरान आप कहाँ ठहर रहे हैं?','Jaipur yaatra ke dauraan aap kahaan thahar rahe hain?','Near Plan'],
    ['present-continuous','Affirmative','Job Interview & Office','HR is conducting final interviews in Conference Room B.','HR इज़ कंडक्टिंग फ़ाइनल इंटरव्यूज़ इन कॉन्फ़्रेंस रूम B।','एचआर कॉन्फ़्रेंस रूम B में अंतिम साक्षात्कार ले रहे हैं।','HR Conference Room B mein antim saakshaatkaar le rahe hain.','Hiring Live'],
    ['present-continuous','Affirmative','Programming & Tech','We are migrating the database to a cloud server today.','वी आर माइग्रेटिंग द डेटाबेस टू अ क्लाउड सर्वर टुडे।','हम आज डेटाबेस को क्लाउड सर्वर पर स्थानांतरित कर रहे हैं।','Hum aaj database ko cloud server par sthaanaantarit kar rahe hain.','Active Sprint'],
    ['present-continuous','Interrogative','Programming & Tech','Are you testing the login API on staging right now?','आर यू टेस्टिंग द लॉगिन API ऑन स्टेजिंग राइट नाउ?','क्या आप अभी स्टेजिंग पर लॉगिन एपीआई की जाँच कर रहे हैं?','Kya aap abhi staging par login API ki jaanch kar rahe hain?','QA Check'],
    ['present-continuous','Affirmative','Family, School & Study','Students are solving grammar flashcards together.','स्टूडेंट्स आर सॉल्विंग ग्रामर फ़्लैशकार्ड्स टुगेदर।','छात्र साथ मिलकर व्याकरण के फ़्लैशकार्ड हल कर रहे हैं।','Chhaatra saath milkar vyaakaran ke flashcard hal kar rahe hain.','Classroom'],

    // ==================== 3. PRESENT PERFECT (14) ====================
    ['present-perfect','Affirmative','Daily Use','I have already finished my morning exercise.','आई हैव ऑलरेडी फ़िनिश्ड माय मॉर्निंग एक्सरसाइज़।','मैं अपना सुबह का व्यायाम पहले ही पूरा कर चुका हूँ।','Main apna subah ka vyaayaam pahle hi poora kar chuka hoon.','Completed Just Now'],
    ['present-perfect','Negative','Daily Use','She has not replied to my text message yet.','शी हैज़ नॉट रिप्लाइड टू माय टेक्स्ट मैसेज येट।','उसने अभी तक मेरे संदेश का उत्तर नहीं दिया है।','Usne abhi tak mere sandesh ka uttar nahin diya hai.','Yet / Incomplete'],
    ['present-perfect','Affirmative','Shopping & Market','I have returned the defective headphones for a refund.','आई हैव रिटर्न्ड द डिफ़ेक्टिव हेडफ़ोन्स फ़ॉर अ रीफ़ंड।','मैंने ख़राब हेडफ़ोन पैसे वापस पाने के लिए लौटा दिए हैं।','Maine kharaab headphone paise waapas paane ke liye lauta diye hain.','Return Done'],
    ['present-perfect','Interrogative','Shopping & Market','Have you checked the expiry date on the milk packet?','हैव यू चेक्ड द एक्सपायरी डेट ऑन द मिल्क पैकेट?','क्या आपने दूध के पैकेट पर समाप्ति तिथि देख ली है?','Kya aapne doodh ke packet par samaapti tithi dekh li hai?','Quality Verification'],
    ['present-perfect','Affirmative','Hospital & Medical','The doctor has prescribed rest and warm fluids.','द डॉक्टर हैज़ प्रिस्क्राइब्ड रेस्ट ऐंड वॉर्म फ़्लुइड्स।','डॉक्टर ने आराम और गुनगुने तरल पदार्थ लेने की सलाह दी है।','Doctor ne aaraam aur gungune taral padaarth lene ki salaah di hai.','Medical Advice'],
    ['present-perfect','WH-Question','Hospital & Medical','Which blood tests has the physician ordered today?','व्हिच ब्लड टेस्ट्स हैज़ द फ़िज़िशियन ऑर्डर्ड टुडे?','चिकित्सक ने आज कौन-से रक्त परीक्षण लिखे हैं?','Chikitsak ne aaj kaun-se rakt parikshan likhe hain?','Lab Check'],
    ['present-perfect','Affirmative','Judiciary & Law','The police have filed a complete chargesheet in court.','द पुलिस हैव फ़ाइल्ड अ कम्प्लीट चार्जशीट इन कोर्ट।','पुलिस ने अदालत में पूरा आरोप-पत्र दाखिल कर दिया है।','Police ne adaalat mein poora aarop-patra daakhil kar diya hai.','Legal Filing'],
    ['present-perfect','Negative','Judiciary & Law','The defendant has not signed the settlement deed yet.','द डिफ़ेंडेंट हैज़ नॉट साइन्ड द सेटलमेंट डीड येट।','प्रतिवादी ने अभी तक समझौता पत्र पर हस्ताक्षर नहीं किए हैं।','Prativaadi ne abhi tak samjhauta patra par hastaakshar nahin kiye hain.','Court Status'],
    ['present-perfect','Affirmative','Traveling & Transport','We have booked confirmed train tickets for next week.','वी हैव बुक्ड कन्फ़र्म्ड ट्रेन टिकट्स फ़ॉर नेक्स्ट वीक।','हमने अगले सप्ताह के लिए कन्फ़र्म ट्रेन टिकट बुक कर लिए हैं।','Humne agle saptaah ke liye confirm train ticket book kar liye hain.','Booking Done'],
    ['present-perfect','Interrogative','Traveling & Transport','Have you packed your passport inside the hand bag?','हैव यू पैक्ड योर पासपोर्ट इनसाइड द हैंड बैग?','क्या आपने अपना पासपोर्ट हैंड बैग में रख लिया है?','Kya aapne apna passport hand bag mein rakh liya hai?','Travel Readiness'],
    ['present-perfect','Affirmative','Job Interview & Office','I have attached my updated CV to the email.','आई हैव अटैच्ड माय अपडेटेड सीवी टू द ईमेल।','मैंने ईमेल के साथ अपना अपडेट किया हुआ सीवी संलग्न कर दिया है।','Maine email ke saath apna update kiya hua CV sanlagn kar diya hai.','Application Sent'],
    ['present-perfect','Affirmative','Programming & Tech','I have fixed the null pointer bug and pushed the commit.','आई हैव फ़िक्स्ड द नल पॉइंट बग ऐंड पुश्ड द कमिट।','मैंने नल पॉइंटर बग ठीक कर दिया है और कमिट भेज दिया है।','Maine null pointer bug theek kar diya hai aur commit bhej diya hai.','Code Shipped'],
    ['present-perfect','WH-Question','Programming & Tech','Who has reviewed our latest pull request on GitHub?','हू हैज़ रिव्यूड आवर लेटेस्ट पुल रिक्वेस्ट ऑन गिटहब?','गिटहब पर हमारे नवीनतम पुल रिक्वेस्ट की समीक्षा किसने की है?','GitHub par hamaare naveentam pull request ki sameeksha kisne ki hai?','Code Review'],
    ['present-perfect','Affirmative','Family, School & Study','She has learned thirty new English verbs this week.','शी हैज़ लर्न्ड थर्टी न्यू इंग्लिश वर्ब्स दिस वीक।','उसने इस सप्ताह तीस नई अंग्रेज़ी क्रियाएँ सीख ली हैं।','Usne is saptaah tees nayi Angrezi kriyaayein seekh li hain.','Study Milestone'],

    // ==================== 4. PRESENT PERFECT CONTINUOUS (14) ====================
    ['present-perfect-continuous','Affirmative','Daily Use','I have been learning English vocabulary since January.','आई हैव बीन लर्निंग इंग्लिश वोकैबुलरी सिंस जनवरी।','मैं जनवरी से अंग्रेज़ी शब्दावली सीख रहा हूँ।','Main January se Angrezi shabdaavali seekh raha hoon.','Since + Point of Time'],
    ['present-perfect-continuous','Negative','Daily Use','He has not been sleeping well for three nights.','ही हैज़ नॉट बीन स्लीपिंग वेल फ़ॉर थ्री नाइट्स।','वह तीन रातों से ठीक से नहीं सो रहा है।','Vah teen raaton se theek se nahin so raha hai.','For + Duration'],
    ['present-perfect-continuous','Affirmative','Shopping & Market','This showroom has been serving customers since 1995.','दिस शोरूम हैज़ बीन सर्विंग कस्टमर्स सिंस 1995।','यह शोरूम 1995 से ग्राहकों की सेवा कर रहा है।','Yah showroom 1995 se graahakon ki seva kar raha hai.','Business Legacy'],
    ['present-perfect-continuous','WH-Question','Shopping & Market','How long have you been waiting at the billing counter?','हाउ लॉन्ग हैव यू बीन वेटिंग ऐट द बिलिंग काउंटर?','आप बिलिंग काउंटर पर कितनी देर से इंतज़ार कर रहे हैं?','Aap billing counter par kitni der se intezaar kar rahe hain?','Duration Question'],
    ['present-perfect-continuous','Affirmative','Hospital & Medical','The patient has been taking antibiotics for five days.','द पेशेंट हैज़ बीन टेकिंग ऐंटिबायोटिक्स फ़ॉर फ़ाइव डेज़।','मरीज़ पाँच दिनों से एंटीबायोटिक्स ले रहा है।','Mareez paanch dinon se antibiotics le raha hai.','Course Duration'],
    ['present-perfect-continuous','Interrogative','Hospital & Medical','Has she been having headaches since yesterday evening?','हैज़ शी बीन हैविंग हेडेक्स सिंस यस्टरडे ईवनिंग?','क्या उसे कल शाम से सिरदर्द हो रहा है?','Kya use kal shaam se sirdard ho raha hai?','Symptom History'],
    ['present-perfect-continuous','Affirmative','Judiciary & Law','The committee has been investigating the fraud since March.','द कमिटी हैज़ बीन इन्वेस्टिगेटिंग द फ़्रॉड सिंस मार्च।','समिति मार्च से इस धोखाधड़ी की जाँच कर रही है।','Samiti March se is dhokhadhadhi ki jaanch kar rahi hai.','Legal Inquiry'],
    ['present-perfect-continuous','Affirmative','Judiciary & Law','Advocate Verma has been practising in the High Court for twenty years.','एडवोकेट वर्मा हैज़ बीन प्रैक्टिसिंग इन द हाई कोर्ट फ़ॉर ट्वेंटी इयरज़।','अधिवक्ता वर्मा बीस वर्षों से उच्च न्यायालय में वकालत कर रहे हैं।','Adhivakta Verma bees varshon se Uchch Nyaayaalaya mein vakaalat kar rahe hain.','Experience Duration'],
    ['present-perfect-continuous','Affirmative','Traveling & Transport','It has been raining heavily since morning on this highway.','इट हैज़ बीन रेनिंग हेविली सिंस मॉर्निंग ऑन दिस हाईवे।','इस राजमार्ग पर सुबह से तेज़ बारिश हो रही है।','Is raajmaarg par subah se tez baarish ho rahi hai.','Weather Duration'],
    ['present-perfect-continuous','WH-Question','Traveling & Transport','How long have passengers been waiting for the delayed flight?','हाउ लॉन्ग हैव पैसेंजर्स बीन वेटिंग फ़ॉर द डिलेड फ़्लाइट?','यात्री विलंबित उड़ान के लिए कितनी देर से प्रतीक्षा कर रहे हैं?','Yaatri vilambit udaan ke liye kitni der se prateeksha kar rahe hain?','Airport Wait'],
    ['present-perfect-continuous','Affirmative','Job Interview & Office','Our team has been building this portal for eight months.','आवर टीम हैज़ बीन बिल्डिंग दिस पोर्टल फ़ॉर एट मंथ्स।','हमारी टीम आठ महीनों से यह पोर्टल बना रही है।','Hamaari team aath maheenon se yah portal bana rahi hai.','Project Duration'],
    ['present-perfect-continuous','Affirmative','Programming & Tech','The background script has been syncing records since midnight.','द बैकग्राउंड स्क्रिप्ट हैज़ बीन सिंकिंग रिकॉर्ड्स सिंस मिडनाइट।','बैकग्राउंड स्क्रिप्ट आधी रात से रिकॉर्ड सिंक कर रही है।','Background script aadhi raat se record sync kar rahi hai.','Daemon Job'],
    ['present-perfect-continuous','Negative','Programming & Tech','The server has not been responding properly for twenty minutes.','द सर्वर हैज़ नॉट बीन रिस्पॉन्डिंग प्रॉपर्ली फ़ॉर ट्वेंटी मिनट्स।','सर्वर बीस मिनट से ठीक से उत्तर नहीं दे रहा है।','Server bees minute se theek se uttar nahin de raha hai.','Outage Duration'],
    ['present-perfect-continuous','Affirmative','Family, School & Study','They have been preparing for UPSC exams since 2024.','दे हैव बीन प्रिपेयरिंग फ़ॉर UPSC एग्ज़ैम्स सिंस 2024।','वे 2024 से यूपीएससी परीक्षा की तैयारी कर रहे हैं।','Ve 2024 se UPSC pariksha ki taiyaari kar rahe hain.','Long Study'],

    // ==================== 5. PAST INDEFINITE (14) ====================
    ['past-indefinite','Affirmative','Daily Use','I visited my grandmother’s village last Sunday.','आई विज़िटेड माय ग्रैंडमदर्स विलेज लास्ट संडे।','मैं पिछले रविवार अपनी दादी के गाँव गया था।','Main pichhle ravivaar apni daadi ke gaanv gaya tha.','Completed Past'],
    ['past-indefinite','Negative','Daily Use','He did not forget to lock the main door.','ही डिड नॉट फ़ॉरगेट टू लॉक द मेन डोर।','वह मुख्य दरवाज़ा बंद करना नहीं भूला।','Vah mukhya darvaaza band karna nahin bhoola.','Did + Not + V1'],
    ['past-indefinite','Affirmative','Shopping & Market','We bought fresh vegetables and mangoes from the market.','वी बॉट फ़्रेश वेजिटेबल्स ऐंड मैंगोज़ फ़्रॉम द मार्केट।','हमने बाज़ार से ताज़ी सब्ज़ियाँ और आम खरीदे।','Humne baazaar se taazi sabziyaan aur aam khareede.','Market Purchase'],
    ['past-indefinite','WH-Question','Shopping & Market','How much did you pay for this cotton shirt?','हाउ मच डिड यू पे फ़ॉर दिस कॉटन शर्ट?','आपने इस सूती शर्ट के लिए कितने पैसे दिए?','Aapne is sooti shirt ke liye kitne paise diye?','Price Question'],
    ['past-indefinite','Affirmative','Hospital & Medical','The ambulance arrived within ten minutes of our call.','द ऐम्बुलेंस अराइव्ड विदिन टेन मिनट्स ऑफ़ आवर कॉल।','हमारे कॉल के दस मिनट के भीतर एम्बुलेंस पहुँच गई।','Hamaare call ke das minute ke bheetar ambulance pahunch gayi.','Emergency Event'],
    ['past-indefinite','Interrogative','Hospital & Medical','Did the pharmacist explain when to take each tablet?','डिड द फ़ार्मासिस्ट एक्सप्लेन व्हेन टू टेक ईच टैबलेट?','क्या दवा विक्रेता ने समझाया कि प्रत्येक गोली कब लेनी है?','Kya dava vikreta ne samjhaaya ki pratyek goli kab leni hai?','Medicine Query'],
    ['past-indefinite','Affirmative','Judiciary & Law','The High Court passed a historic judgement yesterday.','द हाई कोर्ट पास्ड अ हिस्टॉरिक जजमेंट यस्टरडे।','उच्च न्यायालय ने कल एक ऐतिहासिक निर्णय सुनाया।','Uchch Nyaayaalaya ne kal ek aitihaasik nirnay sunaaya.','Court Verdict'],
    ['past-indefinite','Negative','Judiciary & Law','The accused did not confess under questioning.','द अक्यूज़्ड डिड नॉट कन्फ़ेस अंडर क्वेश्चनिंग।','आरोपी ने पूछताछ के दौरान जुर्म स्वीकार नहीं किया।','Aaropi ne poochhtaachh ke dauraan jurm sweekaar nahin kiya.','Investigation'],
    ['past-indefinite','Affirmative','Traveling & Transport','We hired a licensed porter at New Delhi Station.','वी हायर्ड अ लाइसेंस्ड पोर्टर ऐट न्यू दिल्ली स्टेशन।','हमने नई दिल्ली स्टेशन पर एक लाइसेंस प्राप्त कुली लिया।','Humne Nayi Dilli station par ek license praapt kuli liya.','Station Action'],
    ['past-indefinite','WH-Question','Traveling & Transport','Where did you exchange your foreign currency?','व्हेयर डिड यू एक्सचेंज योर फ़ॉरेन करेंसी?','आपने अपनी विदेशी मुद्रा कहाँ बदलवाई?','Aapne apni videshi mudra kahaan badalvaayi?','Past Travel Q'],
    ['past-indefinite','Affirmative','Job Interview & Office','She answered every interview question with great clarity.','शी आंसर्ड एवरी इंटरव्यू क्वेश्चन विद ग्रेट क्लैरिटी।','उसने हर इंटरव्यू प्रश्न का उत्तर बड़ी स्पष्टता से दिया।','Usne har interview prashn ka uttar badi spashtata se diya.','Interview Past'],
    ['past-indefinite','Affirmative','Programming & Tech','We deployed the security patch late last night.','वी डिप्लॉयड द सिक्योरिटी पैच लेट लास्ट नाइट।','हमने कल देर रात सुरक्षा पैच लाइव कर दिया।','Humne kal der raat suraksha patch live kar diya.','Release Event'],
    ['past-indefinite','Interrogative','Programming & Tech','Did you verify all edge cases before merging?','डिड यू वेरिफ़ाय ऑल एज केसेज़ बिफ़ोर मर्जिंग?','क्या आपने मर्ज करने से पहले सभी विशेष स्थितियाँ जाँच लीं?','Kya aapne merge karne se pahle sabhi vishesh sthitiyaan jaanch leen?','Code Check'],
    ['past-indefinite','Affirmative','Family, School & Study','Our teacher explained all twelve tenses with examples.','आवर टीचर एक्सप्लेंड ऑल ट्वेल्व टेंसेज़ विद एग्ज़ैम्पल्स।','हमारे शिक्षक ने उदाहरणों सहित सभी बारह काल समझाए।','Hamaare shikshak ne udaaharanon sahit sabhi baarah kaal samjhaaye.','Class Past'],

    // ==================== 6. PAST CONTINUOUS (14) ====================
    ['past-continuous','Affirmative','Daily Use','I was reading the newspaper when the doorbell rang.','आई वॉज़ रीडिंग द न्यूज़पेपर व्हेन द डोरबेल रैंग।','जब दरवाज़े की घंटी बजी तब मैं अख़बार पढ़ रहा था।','Jab darvaaze ki ghanti baji tab main akhbaar padh raha tha.','Interrupted Action'],
    ['past-continuous','Negative','Daily Use','They were not making noise inside the library.','दे वर नॉट मेकिंग नॉइज़ इनसाइड द लाइब्रेरी।','वे पुस्तकालय के अंदर शोर नहीं कर रहे थे।','Ve pustakaalaya ke andar shor nahin kar rahe the.','Past Conduct'],
    ['past-continuous','Affirmative','Shopping & Market','Customers were standing in queue outside the sale store.','कस्टमर्स वर स्टैंडिंग इन क्यू आउटसाइड द सेल स्टोर।','ग्राहक सेल वाले स्टोर के बाहर कतार में खड़े थे।','Graahak sale waale store ke baahar qataar mein khade the.','Crowd Scene'],
    ['past-continuous','WH-Question','Shopping & Market','Why was the vendor arguing over the weighing scale?','व्हाय वॉज़ द वेंडर आर्ग्युइंग ओवर द वेइंग स्केल?','विक्रेता तराज़ू को लेकर बहस क्यों कर रहा था?','Vikreta taraazoo ko lekar bahas kyon kar raha tha?','Market Dispute'],
    ['past-continuous','Affirmative','Hospital & Medical','Doctors were monitoring the ICU patient closely all night.','डॉक्टर्स वर मॉनिटरिंग द ICU पेशेंट क्लोज़ली ऑल नाइट।','डॉक्टर पूरी रात ICU मरीज़ की बारीकी से निगरानी कर रहे थे।','Doctor poori raat ICU mareez ki baareeki se nigraani kar rahe the.','Continuous Care'],
    ['past-continuous','Interrogative','Hospital & Medical','Was the nurse recording his temperature every hour?','वॉज़ द नर्स रिकॉर्डिंग हिज़ टेम्परेचर एवरी आवर?','क्या नर्स हर घंटे उसका तापमान दर्ज कर रही थी?','Kya nurse har ghante uska taapmaan darj kar rahi thi?','Ward Care'],
    ['past-continuous','Affirmative','Judiciary & Law','The stenographer was typing every statement in court.','द स्टेनोग्राफ़र वॉज़ टाइपिंग एवरी स्टेटमेंट इन कोर्ट।','स्टेनोग्राफ़र अदालत में हर बयान टाइप कर रहा था।','Stenographer adaalat mein har bayaan type kar raha tha.','Court Record'],
    ['past-continuous','Negative','Judiciary & Law','The witness was not hiding any document from the judge.','द विटनेस वॉज़ नॉट हाइडिंग एनी डॉक्युमेंट फ़्रॉम द जज।','गवाह न्यायाधीश से कोई दस्तावेज़ नहीं छिपा रहा था।','Gavaah nyaayaadheesh se koi dastaavez nahin chhipa raha tha.','Testimony'],
    ['past-continuous','Affirmative','Traveling & Transport','A cool breeze was blowing across the ferry deck.','अ कूल ब्रीज़ वॉज़ ब्लोइंग अक्रॉस द फ़ेरी डेक।','फ़ेरी के डेक पर ठंडी हवा चल रही थी।','Ferry ke deck par thandi hawa chal rahi thi.','Travel Scene'],
    ['past-continuous','WH-Question','Traveling & Transport','Where were you going when it started pouring?','व्हेयर वर यू गोइंग व्हेन इट स्टार्टेड पोरिंग?','जब मूसलाधार बारिश शुरू हुई तब आप कहाँ जा रहे थे?','Jab mooslaadhaar baarish shuru hui tab aap kahaan ja rahe the?','Travel Moment'],
    ['past-continuous','Affirmative','Job Interview & Office','The panel was discussing my portfolio projects warmly.','द पैनल वॉज़ डिस्कसिंग माय पोर्टफ़ोलियो प्रोजेक्ट्स वॉर्मली।','पैनल मेरे पोर्टफ़ोलियो प्रोजेक्ट्स पर उत्साह से चर्चा कर रहा था।','Panel mere portfolio projects par utsaah se charcha kar raha tha.','Interview Moment'],
    ['past-continuous','Affirmative','Programming & Tech','I was debugging a memory leak in the cache service.','आई वॉज़ डीबगिंग अ मेमोरी लीक इन द कैश सर्विस।','मैं कैश सर्विस में मेमोरी लीक की त्रुटि ठीक कर रहा था।','Main cache service mein memory leak ki truti theek kar raha tha.','Dev Work'],
    ['past-continuous','Interrogative','Programming & Tech','Were the background workers running smoothly during peak load?','वर द बैकग्राउंड वर्कर्स रनिंग स्मूदली ड्यूरिंग पीक लोड?','क्या पीक लोड के समय बैकग्राउंड वर्कर्स सुचारू चल रहे थे?','Kya peak load ke samay background workers suchaaru chal rahe the?','System Monitor'],
    ['past-continuous','Affirmative','Family, School & Study','My younger brother was drawing maps in his notebook.','माय यंगर ब्रदर वॉज़ ड्रॉइंग मैप्स इन हिज़ नोटबुक।','मेरा छोटा भाई अपनी कॉपी में नक्शे बना रहा था।','Mera chhota bhai apni copy mein nakshe bana raha tha.','Study Activity'],

    // ==================== 7. PAST PERFECT (14) ====================
    ['past-perfect','Affirmative','Daily Use','I had locked the gate before it began to rain.','आई हैड लॉक्ड द गेट बिफ़ोर इट बिगैन टू रेन।','बारिश शुरू होने से पहले ही मैं मुख्य द्वार बंद कर चुका था।','Baarish shuru hone se pahle hi main mukhya dwaar band kar chuka tha.','Before Event'],
    ['past-perfect','Negative','Daily Use','She had never seen snow before visiting Shimla.','शी हैड नेवर सीन स्नो बिफ़ोर विज़िटिंग शिमला।','शिमला जाने से पहले उसने कभी बर्फ़ नहीं देखी थी।','Shimla jaane se pahle usne kabhi barf nahin dekhi thi.','Prior Experience'],
    ['past-perfect','Affirmative','Shopping & Market','The festival stock had sold out before noon.','द फ़ेस्टिवल स्टॉक हैड सोल्ड आउट बिफ़ोर नून।','दोपहर से पहले ही त्योहार का स्टॉक बिक चुका था।','Dopahar se pahle hi tyohaar ka stock bik chuka tha.','Stock Sold'],
    ['past-perfect','Interrogative','Shopping & Market','Had you applied the promo code before checkout?','हैड यू अप्लाइड द प्रोमो कोड बिफ़ोर चेकआउट?','क्या आपने चेकआउट से पहले प्रोमो कोड लगा दिया था?','Kya aapne checkout se pahle promo code laga diya tha?','Order Step'],
    ['past-perfect','Affirmative','Hospital & Medical','The patient had recovered well before discharge day.','द पेशेंट हैड रिकवर्ड वेल बिफ़ोर डिस्चार्ज डे।','छुट्टी के दिन से पहले ही मरीज़ काफ़ी ठीक हो चुका था।','Chhutti ke din se pahle hi mareez kaafi theek ho chuka tha.','Medical Recovery'],
    ['past-perfect','WH-Question','Hospital & Medical','Which clinic had the family visited earlier?','व्हिच क्लिनिक हैड द फ़ैमिली विज़िटेड अर्लियर?','परिवार इससे पहले किस क्लिनिक में गया था?','Parivaar isse pahle kis clinic mein gaya tha?','Prior Visit'],
    ['past-perfect','Affirmative','Judiciary & Law','Both parties had signed the affidavit before the hearing.','बोथ पार्टीज़ हैड साइन्ड द ऐफ़िडेविट बिफ़ोर द हियरिंग।','सुनवाई से पहले ही दोनों पक्षों ने शपथ-पत्र पर हस्ताक्षर कर दिए थे।','Sunvaai se pahle hi donon pakshon ne shapath-patra par hastaakshar kar diye the.','Court Readiness'],
    ['past-perfect','Negative','Judiciary & Law','The appellant had not submitted proof before the deadline.','द अपेलेंट हैड नॉट सबमिटेड प्रूफ़ बिफ़ोर द डेडलाइन।','अपीलकर्ता ने समय-सीमा से पहले प्रमाण जमा नहीं किया था।','Appealkarta ne samay-seema se pahle pramaan jama nahin kiya tha.','Legal Lapse'],
    ['past-perfect','Affirmative','Traveling & Transport','The train had left the platform by the time we arrived.','द ट्रेन हैड लेफ़्ट द प्लेटफ़ॉर्म बाय द टाइम वी अराइव्ड।','जब तक हम पहुँचे, ट्रेन प्लेटफ़ॉर्म से जा चुकी थी।','Jab tak hum pahunche, train platform se ja chuki thi.','Classic Past Perfect'],
    ['past-perfect','Interrogative','Traveling & Transport','Had you printed your boarding pass at home?','हैड यू प्रिंटेड योर बोर्डिंग पास ऐट होम?','क्या आपने घर से ही अपना बोर्डिंग पास प्रिंट कर लिया था?','Kya aapne ghar se hi apna boarding pass print kar liya tha?','Travel Prep'],
    ['past-perfect','Affirmative','Job Interview & Office','He had researched the company deeply before the interview.','ही हैड रिसर्च्ड द कंपनी डीपली बिफ़ोर द इंटरव्यू।','इंटरव्यू से पहले उसने कंपनी के बारे में गहराई से शोध कर लिया था।','Interview se pahle usne company ke baare mein gahraai se shodh kar liya tha.','Interview Prep'],
    ['past-perfect','Affirmative','Programming & Tech','Luckily, the engineer had taken a database backup earlier.','लकिली, द इंजीनियर हैड टेकन अ डेटाबेस बैकअप अर्लियर।','सौभाग्य से इंजीनियर ने पहले ही डेटाबेस का बैकअप ले लिया था।','Saubhaagya se engineer ne pahle hi database ka backup le liya tha.','Safe Backup'],
    ['past-perfect','Negative','Programming & Tech','The junior developer had not run tests before pushing code.','द जूनियर डेवलपर हैड नॉट रन टेस्ट्स बिफ़ोर पुशिंग कोड।','जूनियर डेवलपर ने कोड भेजने से पहले टेस्ट नहीं चलाए थे।','Junior developer ne code bhejne se pahle test nahin chalaaye the.','CI Failure'],
    ['past-perfect','Affirmative','Family, School & Study','All students had completed their notes before revision class.','ऑल स्टूडेंट्स हैड कम्प्लीटेड देयर नोट्स बिफ़ोर रिविज़न क्लास।','दोहराई कक्षा से पहले सभी छात्र अपने नोट्स पूरे कर चुके थे।','Dohraai kaksha se pahle sabhi chhaatra apne notes poore kar chuke the.','Class Readiness'],

    // ==================== 8. PAST PERFECT CONTINUOUS (14) ====================
    ['past-perfect-continuous','Affirmative','Daily Use','She had been watering the garden for half an hour.','शी हैड बीन वॉटरिंग द गार्डन फ़ॉर हाफ़ ऐन आवर।','वह आधे घंटे से बगीचे में पानी दे रही थी।','Vah aadhe ghante se bageeche mein paani de rahi thi.','Past Duration'],
    ['past-perfect-continuous','Negative','Daily Use','I had not been feeling well for two days before seeing a doctor.','आई हैड नॉट बीन फ़ीलिंग वेल फ़ॉर टू डेज़ बिफ़ोर सीइंग अ डॉक्टर।','डॉक्टर को दिखाने से पहले मैं दो दिनों से ठीक महसूस नहीं कर रहा था।','Doctor ko dikhaane se pahle main do dinon se theek mahsoos nahin kar raha tha.','Prior Duration'],
    ['past-perfect-continuous','Affirmative','Shopping & Market','The tailor had been stitching wedding suits since morning.','द टेलर हैड बीन स्टिचिंग वेडिंग सूट्स सिंस मॉर्निंग।','दर्जी सुबह से शादी के सूट सिल रहा था।','Darzi subah se shaadi ke suit sil raha tha.','Work Shift'],
    ['past-perfect-continuous','WH-Question','Shopping & Market','How long had you been searching for that rare textbook?','हाउ लॉन्ग हैड यू बीन सर्चिंग फ़ॉर दैट रेयर टेक्स्टबुक?','आप उस दुर्लभ पाठ्यपुस्तक को कितनी देर से ढूँढ रहे थे?','Aap us durlabh paathyapustak ko kitni der se dhoondh rahe the?','Search Duration'],
    ['past-perfect-continuous','Affirmative','Hospital & Medical','The patient had been coughing continuously for a week.','द पेशेंट हैड बीन कॉफ़िंग कंटीन्यूअसली फ़ॉर अ वीक।','मरीज़ एक सप्ताह से लगातार खाँस रहा था।','Mareez ek saptaah se lagaataar khaans raha tha.','Medical History'],
    ['past-perfect-continuous','Interrogative','Hospital & Medical','Had the paramedics been giving oxygen since pickup?','हैड द पैरामेडिक्स बीन गिविंग ऑक्सीजन सिंस पिकअप?','क्या पैरामेडिक्स मरीज़ को लाने के समय से ही ऑक्सीजन दे रहे थे?','Kya paramedics mareez ko laane ke samay se hi oxygen de rahe the?','Ambulance Care'],
    ['past-perfect-continuous','Affirmative','Judiciary & Law','Senior counsel had been cross-examining the witness for three hours.','सीनियर काउंसिल हैड बीन क्रॉस-एग्ज़ैमिनिंग द विटनेस फ़ॉर थ्री आवरज़।','वरिष्ठ वकील तीन घंटे से गवाह से जिरह कर रहे थे।','Varishth vakeel teen ghante se gavaah se jirah kar rahe the.','Court Cross-Exam'],
    ['past-perfect-continuous','Negative','Judiciary & Law','The tenant had not been paying rent since October.','द टेनेंट हैड नॉट बीन पेइंग रेंट सिंस अक्टूबर।','किरायेदार अक्टूबर से किराया नहीं दे रहा था।','Kiraayedaar October se kiraaya nahin de raha tha.','Legal Dispute'],
    ['past-perfect-continuous','Affirmative','Traveling & Transport','We had been driving along the coast since sunrise.','वी हैड बीन ड्राइविंग अलॉन्ग द कोस्ट सिंस सनराइज़।','हम सूर्योदय से समुद्र तट के किनारे गाड़ी चला रहे थे।','Hum suryoday se samudra tat ke kinaare gaadi chala rahe the.','Journey Duration'],
    ['past-perfect-continuous','WH-Question','Traveling & Transport','For how many hours had the highway traffic been crawling?','फ़ॉर हाउ मेनी आवरज़ हैड द हाईवे ट्रैफ़िक बीन क्रॉलिंग?','हाईवे का ट्रैफ़िक कितने घंटों से रेंग रहा था?','Highway ka traffic kitne ghanton se reng raha tha?','Delay Duration'],
    ['past-perfect-continuous','Affirmative','Job Interview & Office','Before her promotion, Meera had been leading support for two years.','बिफ़ोर हर प्रमोशन, मीरा हैड बीन लीडिंग सपोर्ट फ़ॉर टू इयरज़।','पदोन्नति से पहले मीरा दो वर्षों से सपोर्ट टीम का नेतृत्व कर रही थीं।','Padonnati se pahle Meera do varshon se support team ka netritva kar rahi theen.','Career History'],
    ['past-perfect-continuous','Affirmative','Programming & Tech','The team had been refactoring legacy modules since November.','द टीम हैड बीन रिफ़ैक्टरिंग लेगेसी मॉड्यूल्स सिंस नवम्बर।','टीम नवम्बर से पुराने कोड मॉड्यूल को सुधार रही थी।','Team November se puraane code module ko sudhaar rahi thi.','Long Refactor'],
    ['past-perfect-continuous','Interrogative','Programming & Tech','Had the script been leaking sockets for hours before the alert?','हैड द स्क्रिप्ट बीन लीकिंग सॉकेट्स फ़ॉर आवरज़ बिफ़ोर द अलर्ट?','क्या अलर्ट से पहले स्क्रिप्ट घंटों से सॉकेट लीक कर रही थी?','Kya alert se pahle script ghanton se socket leak kar rahi thi?','Incident Review'],
    ['past-perfect-continuous','Affirmative','Family, School & Study','They had been rehearsing the school play for two weeks.','दे हैड बीन रिहर्सिंग द स्कूल प्ले फ़ॉर टू वीक्स।','वे दो सप्ताह से स्कूल नाटक का पूर्वाभ्यास कर रहे थे।','Ve do saptaah se school naatak ka poorvaabhyaas kar rahe the.','Rehearsal'],

    // ==================== 9. FUTURE INDEFINITE (14) ====================
    ['future-indefinite','Affirmative','Daily Use','I will call you back right after my lunch break.','आई विल कॉल यू बैक राइट आफ़्टर माय लंच ब्रेक।','मैं अपने लंच ब्रेक के तुरंत बाद आपको वापस कॉल करूँगा।','Main apne lunch break ke turant baad aapko waapas call karoonga.','Promise / Plan'],
    ['future-indefinite','Negative','Daily Use','We will not waste electricity when leaving the room.','वी विल नॉट वेस्ट इलेक्ट्रिसिटी व्हेन लीविंग द रूम।','कमरा छोड़ते समय हम बिजली बर्बाद नहीं करेंगे।','Kamra chhodte samay hum bijli barbaad nahin karenge.','Decision'],
    ['future-indefinite','Affirmative','Shopping & Market','The store will deliver our refrigerator tomorrow afternoon.','द स्टोर विल डिलीवर आवर रेफ़्रिजरेटर टुमॉरो आफ़्टरनून।','दुकान कल दोपहर हमारा फ़्रिज पहुँचा देगी।','Dukaan kal dopahar hamaara fridge pahuncha degi.','Delivery Plan'],
    ['future-indefinite','Interrogative','Shopping & Market','Will you exchange these shoes if the size feels tight?','विल यू एक्सचेंज दीज़ शूज़ इफ़ द साइज़ फ़ील्स टाइट?','अगर साइज़ तंग लगा तो क्या आप ये जूते बदल देंगे?','Agar size tang laga to kya aap ye joote badal denge?','Conditional Promise'],
    ['future-indefinite','Affirmative','Hospital & Medical','The lab will email your digital blood report tonight.','द लैब विल ईमेल योर डिजिटल ब्लड रिपोर्ट टुनाइट।','लैब आज रात आपकी डिजिटल रक्त रिपोर्ट ईमेल कर देगी।','Lab aaj raat aapki digital rakt report email kar degi.','Lab Update'],
    ['future-indefinite','WH-Question','Hospital & Medical','When will the senior physician check ward number four?','व्हेन विल द सीनियर फ़िज़िशियन चेक वॉर्ड नंबर फ़ोर?','वरिष्ठ चिकित्सक वॉर्ड नंबर चार की जाँच कब करेंगे?','Varishth chikitsak ward number chaar ki jaanch kab karenge?','Round Timing'],
    ['future-indefinite','Affirmative','Judiciary & Law','The notary will attest all property documents today.','द नोटरी विल अटेस्ट ऑल प्रॉपर्टी डॉक्युमेंट्स टुडे।','नोटरी आज सभी संपत्ति दस्तावेज़ों को सत्यापित कर देगा।','Notary aaj sabhi sampatti dastaavezon ko satyaapit kar dega.','Legal Process'],
    ['future-indefinite','Negative','Judiciary & Law','A fair judge will never ignore verified evidence.','अ फ़ेयर जज विल नेवर इग्नोर वेरिफ़ाइड एविडेंस।','एक निष्पक्ष न्यायाधीश सत्यापित प्रमाण की कभी अनदेखी नहीं करेगा।','Ek nishpaksh nyaayaadheesh satyaapit pramaan ki kabhi andekhi nahin karega.','Justice Principle'],
    ['future-indefinite','Affirmative','Traveling & Transport','Our tour guide will meet us near the fort entrance.','आवर टूर गाइड विल मीट अस नियर द फ़ोर्ट एंट्रेंस।','हमारे टूर गाइड किले के प्रवेश द्वार के पास हमसे मिलेंगे।','Hamaare tour guide kile ke pravesh dwaar ke paas humse milenge.','Trip Plan'],
    ['future-indefinite','Interrogative','Traveling & Transport','Will the airport shuttle run early on Sunday morning?','विल द एयरपोर्ट शटल रन अर्ली ऑन संडे मॉर्निंग?','क्या रविवार सुबह एयरपोर्ट शटल जल्दी चलेगी?','Kya ravivaar subah airport shuttle jaldi chalegi?','Transit Query'],
    ['future-indefinite','Affirmative','Job Interview & Office','HR will send the official offer letter next Tuesday.','HR विल सेंड द ऑफ़िशियल ऑफ़र लेटर नेक्स्ट ट्यूज़डे।','एचआर अगले मंगलवार को आधिकारिक ऑफ़र लेटर भेजेगा।','HR agle mangalvaar ko aadhikaarik offer letter bhejega.','Offer Timeline'],
    ['future-indefinite','Affirmative','Programming & Tech','This index will make search queries three times faster.','दिस इंडेक्स विल मेक सर्च क्वेरीज़ थ्री टाइम्स फ़ास्टर।','यह इंडेक्स सर्च क्वेरी को तीन गुना तेज़ बना देगा।','Yah index search query ko teen guna tez bana dega.','Performance Gain'],
    ['future-indefinite','WH-Question','Programming & Tech','How will this function handle missing user tokens?','हाउ विल दिस फ़ंक्शन हैंडल मिसिंग यूज़र टोकन्स?','यह फ़ंक्शन गायब यूज़र टोकन को कैसे संभालेगा?','Yah function gaayab user token ko kaise sambhaalega?','Error Handling'],
    ['future-indefinite','Affirmative','Family, School & Study','I will revise grammar rules every evening this month.','आई विल रिवाइज़ ग्रामर रूल्स एवरी ईवनिंग दिस मंथ।','मैं इस महीने हर शाम व्याकरण के नियम दोहराऊँगा।','Main is maheene har shaam vyaakaran ke niyam dohraaunga.','Study Resolution'],

    // ==================== 10. FUTURE CONTINUOUS (14) ====================
    ['future-continuous','Affirmative','Daily Use','At 8 PM tonight, we will be having dinner together.','ऐट 8 PM टुनाइट, वी विल बी हैविंग डिनर टुगेदर।','आज रात 8 बजे हम साथ में रात का खाना खा रहे होंगे।','Aaj raat 8 baje hum saath mein raat ka khaana kha rahe honge.','Time-bound Future'],
    ['future-continuous','Negative','Daily Use','I will not be using my phone during the workshop.','आई विल नॉट बी यूज़िंग माय फ़ोन ड्यूरिंग द वर्कशॉप।','कार्यशाला के दौरान मैं अपना फ़ोन उपयोग नहीं कर रहा होऊँगा।','Kaaryashaala ke dauraan main apna phone upyog nahin kar raha hoonga.','Focus Plan'],
    ['future-continuous','Affirmative','Shopping & Market','Hundreds of shoppers will be visiting the clearance sale tomorrow.','हंड्रेड्स ऑफ़ शॉपर्स विल बी विज़िटिंग द क्लियरेंस सेल टुमॉरो।','कल सैकड़ों खरीदार क्लियरेंस सेल में आ रहे होंगे।','Kal saikdon khareedaar clearance sale mein aa rahe honge.','Busy Scene'],
    ['future-continuous','Interrogative','Shopping & Market','Will the wholesale market be opening at 6 AM tomorrow?','विल द होलसेल मार्केट बी ओपनिंग ऐट 6 AM टुमॉरो?','क्या थोक बाज़ार कल सुबह 6 बजे खुल रहा होगा?','Kya thok baazaar kal subah 6 baje khul raha hoga?','Timing Check'],
    ['future-continuous','Affirmative','Hospital & Medical','Doctors will be holding a free health camp here next Sunday.','डॉक्टर्स विल बी होल्डिंग अ फ़्री हेल्थ कैम्प हियर नेक्स्ट संडे।','डॉक्टर अगले रविवार यहाँ मुफ़्त स्वास्थ्य शिविर लगा रहे होंगे।','Doctor agle ravivaar yahaan muft swaasthya shivir laga rahe honge.','Upcoming Camp'],
    ['future-continuous','Negative','Hospital & Medical','The clinic will not be accepting walk-in visits after 7 PM.','द क्लिनिक विल नॉट बी ऐक्सेप्टिंग वॉक-इन विज़िट्स आफ़्टर 7 PM।','शाम 7 बजे के बाद क्लिनिक बिना अपॉइंटमेंट मरीज़ नहीं देख रहा होगा।','Shaam 7 baje ke baad clinic bina appointment mareez nahin dekh raha hoga.','Policy Note'],
    ['future-continuous','Affirmative','Judiciary & Law','The bench will be hearing constitutional petitions this Friday.','द बेंच विल बी हियरिंग कॉन्स्टिट्यूशनल पिटिशन्स दिस फ़्राइडे।','पीठ इस शुक्रवार संवैधानिक याचिकाओं की सुनवाई कर रही होगी।','Peeth is shukravaar samvaidhaanik yaachikaaon ki sunvaai kar rahi hogi.','Court Docket'],
    ['future-continuous','WH-Question','Judiciary & Law','Which advocate will be representing the petitioner next week?','व्हिच एडवोकेट विल बी रिप्रेज़ेंटिंग द पिटिशनर नेक्स्ट वीक?','अगले सप्ताह याचिकाकर्ता की पैरवी कौन-से अधिवक्ता कर रहे होंगे?','Agle saptaah yaachikaakarta ki pairvi kaun-se adhivakta kar rahe honge?','Case Rep'],
    ['future-continuous','Affirmative','Traveling & Transport','Soon we will be crossing the river on the morning ferry.','सून वी विल बी क्रॉसिंग द रिवर ऑन द मॉर्निंग फ़ेरी।','जल्द ही हम सुबह की फ़ेरी से नदी पार कर रहे होंगे।','Jald hi hum subah ki ferry se nadi paar kar rahe honge.','Near Future Trip'],
    ['future-continuous','WH-Question','Traveling & Transport','Where will you be staying when you visit Bengaluru?','व्हेयर विल यू बी स्टेइंग व्हेन यू विज़िट बेंगलुरु?','जब आप बेंगलुरु जाएँगे तब कहाँ ठहर रहे होंगे?','Jab aap Bengaluru jaayenge tab kahaan thahar rahe honge?','Travel Question'],
    ['future-continuous','Affirmative','Job Interview & Office','Next Monday, our new interns will be starting onboarding.','नेक्स्ट मंडे, आवर न्यू इंटर्न्स विल बी स्टार्टिंग ऑनबोर्डिंग।','अगले सोमवार हमारे नए इंटर्न ऑनबोर्डिंग शुरू कर रहे होंगे।','Agle somvaar hamaare naye intern onboarding shuru kar rahe honge.','HR Schedule'],
    ['future-continuous','Affirmative','Programming & Tech','Our team will be monitoring server logs during tonight’s launch.','आवर टीम विल बी मॉनिटरिंग सर्वर लॉग्स ड्यूरिंग टुनाइट्स लॉन्च।','हमारी टीम आज रात के लॉन्च के दौरान सर्वर लॉग की निगरानी कर रही होगी।','Hamaari team aaj raat ke launch ke dauraan server log ki nigraani kar rahi hogi.','Launch Watch'],
    ['future-continuous','Interrogative','Programming & Tech','Will the backup job be running while users upload files?','विल द बैकअप जॉब बी रनिंग व्हाइल यूज़र्स अपलोड फ़ाइल्स?','क्या उपयोगकर्ताओं के फ़ाइल अपलोड करते समय बैकअप जॉब चल रहा होगा?','Kya upyogkartaaon ke file upload karte samay backup job chal raha hoga?','Concurrency Check'],
    ['future-continuous','Affirmative','Family, School & Study','At 10 AM tomorrow, students will be writing their English exam.','ऐट 10 AM टुमॉरो, स्टूडेंट्स विल बी राइटिंग देयर इंग्लिश एग्ज़ैम।','कल सुबह 10 बजे छात्र अपनी अंग्रेज़ी की परीक्षा लिख रहे होंगे।','Kal subah 10 baje chhaatra apni Angrezi ki pariksha likh rahe honge.','Exam Moment'],

    // ==================== 11. FUTURE PERFECT (14) ====================
    ['future-perfect','Affirmative','Daily Use','By 9 PM, I will have completed all household chores.','बाय 9 PM, आई विल हैव कम्प्लीटेड ऑल हाउसहोल्ड चोर्ज़।','रात 9 बजे तक मैं घर के सभी काम पूरे कर चुका होऊँगा।','Raat 9 baje tak main ghar ke sabhi kaam poore kar chuka hoonga.','By + Deadline'],
    ['future-perfect','Negative','Daily Use','They will not have reached home before midnight.','दे विल नॉट हैव रीच्ड होम बिफ़ोर मिडनाइट।','वे आधी रात से पहले घर नहीं पहुँच चुके होंगे।','Ve aadhi raat se pahle ghar nahin pahunch chuke honge.','Negative Deadline'],
    ['future-perfect','Affirmative','Shopping & Market','By Diwali, the online store will have shipped one lakh parcels.','बाय दिवाली, द ऑनलाइन स्टोर विल हैव शिप्ड वन लाख पार्सल्स।','दिवाली तक ऑनलाइन स्टोर एक लाख पार्सल भेज चुका होगा।','Diwali tak online store ek laakh parcel bhej chuka hoga.','Target Milestone'],
    ['future-perfect','Interrogative','Shopping & Market','Will the bank have processed my refund by Friday evening?','विल द बैंक हैव प्रॉसेस्ड माय रीफ़ंड बाय फ़्राइडे ईवनिंग?','क्या शुक्रवार शाम तक बैंक मेरा रीफ़ंड पूरा कर चुका होगा?','Kya shukravaar shaam tak bank mera refund poora kar chuka hoga?','Refund Timeline'],
    ['future-perfect','Affirmative','Hospital & Medical','By tomorrow morning, the nurse will have changed the bandage.','बाय टुमॉरो मॉर्निंग, द नर्स विल हैव चेंज्ड द बैंडेज।','कल सुबह तक नर्स पट्टी बदल चुकी होगी।','Kal subah tak nurse patti badal chuki hogi.','Care Schedule'],
    ['future-perfect','WH-Question','Hospital & Medical','How many doses will she have taken by Sunday night?','हाउ मेनी डोज़ेज़ विल शी हैव टेकन बाय संडे नाइट?','रविवार रात तक वह कितनी खुराकें ले चुकी होगी?','Ravivaar raat tak vah kitni khuraakein le chuki hogi?','Dosage Count'],
    ['future-perfect','Affirmative','Judiciary & Law','By next month, the notary will have verified every signature.','बाय नेक्स्ट मंथ, द नोटरी विल हैव वेरिफ़ाइड एवरी सिग्नेचर।','अगले महीने तक नोटरी हर हस्ताक्षर सत्यापित कर चुका होगा।','Agle maheene tak notary har hastaakshar satyaapit kar chuka hoga.','Legal Verification'],
    ['future-perfect','Negative','Judiciary & Law','The registry will not have listed the urgent petition before 2 PM.','द रजिस्ट्री विल नॉट हैव लिस्टेड द अर्जेंट पिटिशन बिफ़ोर 2 PM।','रजिस्ट्री दोपहर 2 बजे से पहले तत्काल याचिका सूचीबद्ध नहीं कर चुकी होगी।','Registry dopahar 2 baje se pahle tatkaal yaachika soocheebaddh nahin kar chuki hogi.','Court Timeline'],
    ['future-perfect','Affirmative','Traveling & Transport','By sunset, our train will have crossed the desert border.','बाय सनसेट, आवर ट्रेन विल हैव क्रॉस्ड द डेज़र्ट बॉर्डर।','सूर्यास्त तक हमारी ट्रेन रेगिस्तानी सीमा पार कर चुकी होगी।','Suryaast tak hamaari train registaani seema paar kar chuki hogi.','Journey Milestone'],
    ['future-perfect','Interrogative','Traveling & Transport','Will the hotel staff have cleaned our room by noon?','विल द होटल स्टाफ़ हैव क्लीन्ड आवर रूम बाय नून?','क्या दोपहर तक होटल स्टाफ़ हमारा कमरा साफ़ कर चुका होगा?','Kya dopahar tak hotel staff hamaara kamra saaf kar chuka hoga?','Check-in Ready'],
    ['future-perfect','Affirmative','Job Interview & Office','By next Friday, we will have finalized all candidates.','बाय नेक्स्ट फ़्राइडे, वी विल हैव फ़ाइनलाइज़्ड ऑल कैंडिडेट्स।','अगले शुक्रवार तक हम सभी उम्मीदवारों का अंतिम चयन कर चुके होंगे।','Agle shukravaar tak hum sabhi ummeedvaaron ka antim chayan kar chuke honge.','Hiring Closure'],
    ['future-perfect','Affirmative','Programming & Tech','Before morning traffic, the migration will have finished safely.','बिफ़ोर मॉर्निंग ट्रैफ़िक, द माइग्रेशन विल हैव फ़िनिश्ड सेफ़ली।','सुबह के ट्रैफ़िक से पहले डेटा माइग्रेशन सुरक्षित पूरा हो चुका होगा।','Subah ke traffic se pahle data migration surakshit poora ho chuka hoga.','Deployment Cutoff'],
    ['future-perfect','Interrogative','Programming & Tech','Will the automated suite have checked every module by 5 PM?','विल द ऑटोमेटेड सूट हैव चेक्ड एवरी मॉड्यूल बाय 5 PM?','क्या शाम 5 बजे तक स्वचालित टेस्ट हर मॉड्यूल की जाँच कर चुका होगा?','Kya shaam 5 baje tak swachaalit test har module ki jaanch kar chuka hoga?','CI Milestone'],
    ['future-perfect','Affirmative','Family, School & Study','By year-end, you will have mastered all seventy-five grammar chapters.','बाय ईयर-एंड, यू विल हैव मास्टर्ड ऑल सेवंटी-फ़ाइव ग्रामर चैप्टर्स।','वर्ष के अंत तक आप सभी पचहत्तर व्याकरण अध्यायों में निपुण हो चुके होंगे।','Varsh ke ant tak aap sabhi pachhattar vyaakaran adhyaayon mein nipun ho chuke honge.','Learning Goal'],

    // ==================== 12. FUTURE PERFECT CONTINUOUS (14) ====================
    ['future-perfect-continuous','Affirmative','Daily Use','By December, I will have been living in Jaipur for ten years.','बाय दिसम्बर, आई विल हैव बीन लिविंग इन जयपुर फ़ॉर टेन इयरज़।','दिसम्बर तक मुझे जयपुर में रहते हुए दस साल हो चुके होंगे।','December tak mujhe Jaipur mein rehte hue das saal ho chuke honge.','Milestone Duration'],
    ['future-perfect-continuous','Negative','Daily Use','They will not have been exercising long enough to feel tired.','दे विल नॉट हैव बीन एक्सरसाइज़िंग लॉन्ग इनफ़ टू फ़ील टायर्ड।','वे इतनी देर से व्यायाम नहीं कर रहे होंगे कि थकान महसूस हो।','Ve itni der se vyaayaam nahin kar rahe honge ki thakaan mahsoos ho.','Negative Duration'],
    ['future-perfect-continuous','Affirmative','Shopping & Market','Next Diwali, this family store will have been serving the town for fifty years.','नेक्स्ट दिवाली, दिस फ़ैमिली स्टोर विल हैव बीन सर्विंग द टाउन फ़ॉर फ़िफ़्टी इयरज़।','अगली दिवाली तक यह पारिवारिक दुकान शहर की सेवा पचास वर्षों से कर रही होगी।','Agli Diwali tak yah paarivaarik dukaan shahar ki seva pachaas varshon se kar rahi hogi.','Store Golden Jubilee'],
    ['future-perfect-continuous','WH-Question','Shopping & Market','How long will the customer care agent have been resolving calls by 6 PM?','हाउ लॉन्ग विल द कस्टमर केयर एजेंट हैव बीन रिज़ॉल्विंग कॉल्स बाय 6 PM?','शाम 6 बजे तक कस्टमर केयर एजेंट कितनी देर से कॉल्स सुलझा रहा होगा?','Shaam 6 baje tak customer care agent kitni der se calls suljha raha hoga?','Shift Duration'],
    ['future-perfect-continuous','Affirmative','Hospital & Medical','By Friday, the patient will have been receiving physiotherapy for two weeks.','बाय फ़्राइडे, द पेशेंट विल हैव बीन रिसीविंग फ़िज़ियोथेरेपी फ़ॉर टू वीक्स।','शुक्रवार तक मरीज़ दो सप्ताह से फ़िज़ियोथेरेपी ले रहा होगा।','Shukravaar tak mareez do saptaah se physiotherapy le raha hoga.','Therapy Duration'],
    ['future-perfect-continuous','Interrogative','Hospital & Medical','Will Dr. Mehta have been serving this hospital for twenty-five years next June?','विल डॉ. मेहता हैव बीन सर्विंग दिस हॉस्पिटल फ़ॉर ट्वेंटी-फ़ाइव इयरज़ नेक्स्ट जून?','क्या अगले जून में डॉ. मेहता को इस अस्पताल में सेवा देते पच्चीस साल हो चुके होंगे?','Kya agle June mein Dr. Mehta ko is aspataal mein seva dete pachchees saal ho chuke honge?','Service Milestone'],
    ['future-perfect-continuous','Affirmative','Judiciary & Law','By next year, Justice Sharma will have been serving on the bench for twelve years.','बाय नेक्स्ट ईयर, जस्टिस शर्मा विल हैव बीन सर्विंग ऑन द बेंच फ़ॉर ट्वेल्व इयरज़।','अगले वर्ष तक न्यायमूर्ति शर्मा को पीठ पर सेवा देते बारह वर्ष हो चुके होंगे।','Agle varsh tak Nyaayamurti Sharma ko peeth par seva dete baarah varsh ho chuke honge.','Judicial Tenure'],
    ['future-perfect-continuous','WH-Question','Judiciary & Law','How long will the special tribunal have been hearing this dispute by March?','हाउ लॉन्ग विल द स्पेशल ट्रिब्यूनल हैव बीन हियरिंग दिस डिस्प्यूट बाय मार्च?','मार्च तक विशेष न्यायाधिकरण इस विवाद की सुनवाई कितने समय से कर रहा होगा?','March tak vishesh nyaayaadhikaran is vivaad ki sunvaai kitne samay se kar raha hoga?','Tribunal Timeline'],
    ['future-perfect-continuous','Affirmative','Traveling & Transport','By 4 PM, we will have been travelling in this express train for eight hours.','बाय 4 PM, वी विल हैव बीन ट्रैवलिंग इन दिस एक्सप्रेस ट्रेन फ़ॉर एट आवरज़।','शाम 4 बजे तक हम इस एक्सप्रेस ट्रेन में आठ घंटे से यात्रा कर रहे होंगे।','Shaam 4 baje tak hum is express train mein aath ghante se yaatra kar rahe honge.','Travel Span'],
    ['future-perfect-continuous','Interrogative','Traveling & Transport','Will the hikers have been trekking continuously since dawn by lunchtime?','विल द हाइकर्स हैव बीन ट्रेकिंग कंटीन्यूअसली सिंस डॉन बाय लंचटाइम?','क्या दोपहर के भोजन तक पर्वतारोही भोर से लगातार ट्रैकिंग कर रहे होंगे?','Kya dopahar ke bhojan tak parvataarohi bhor se lagaataar trekking kar rahe honge?','Trek Duration'],
    ['future-perfect-continuous','Affirmative','Job Interview & Office','Next month, Priya will have been managing client accounts for four years.','नेक्स्ट मंथ, प्रिया विल हैव बीन मैनेजिंग क्लाइंट अकाउंट्स फ़ॉर फ़ोर इयरज़।','अगले महीने प्रिया को क्लाइंट खाते संभालते हुए चार साल हो चुके होंगे।','Agle maheene Priya ko client khaate sambhaalte hue chaar saal ho chuke honge.','Tenure Check'],
    ['future-perfect-continuous','Affirmative','Programming & Tech','By tomorrow morning, the crawler will have been indexing pages for twelve hours.','बाय टुमॉरो मॉर्निंग, द क्रॉलर विल हैव बीन इंडेक्सिंग पेजेज़ फ़ॉर ट्वेल्व आवरज़।','कल सुबह तक क्रॉलर बारह घंटे से पेजों को इंडेक्स कर रहा होगा।','Kal subah tak crawler baarah ghante se pejon ko index kar raha hoga.','Batch Run'],
    ['future-perfect-continuous','Negative','Programming & Tech','The microservice will not have been running on the old node since midnight.','द माइक्रोसर्विस विल नॉट हैव बीन रनिंग ऑन द ओल्ड नोड सिंस मिडनाइट।','माइक्रोसर्विस आधी रात से पुराने नोड पर नहीं चल रही होगी।','Microservice aadhi raat se puraane node par nahin chal rahi hogi.','Decommission'],
    ['future-perfect-continuous','Affirmative','Family, School & Study','By exam week, students will have been revising English tenses for sixty days.','बाय एग्ज़ैम वीक, स्टूडेंट्स विल हैव बीन रिवाइज़िंग इंग्लिश टेंसेज़ फ़ॉर सिक्सटी डेज़।','परीक्षा सप्ताह तक छात्र साठ दिनों से अंग्रेज़ी काल दोहरा रहे होंगे।','Pariksha saptaah tak chhaatra saath dinon se Angrezi kaal dohra rahe honge.','Revision Streak'],

    // ==================== LETTER, ESSAY & PARAGRAPH WRITING (ALL 12 TENSES — 24) ====================
    ['present-indefinite','Affirmative','Letter, Essay & Writing','A formal letter always begins with the sender address and date.','अ फ़ॉर्मल लेटर ऑलवेज़ बिगिन्स विद द सेंडर ऐड्रेस ऐंड डेट।','एक औपचारिक पत्र हमेशा प्रेषक के पते और तारीख से शुरू होता है।','Ek aupachaarik patra hamesha preshak ke pate aur taareekh se shuru hota hai.','Letter Rule'],
    ['present-indefinite','Negative','Letter, Essay & Writing','Strong essay conclusions do not introduce completely new arguments.','स्ट्रॉन्ग एसे कन्क्लूज़न्स डू नॉट इंट्रोड्यूस कम्प्लीटली न्यू आर्ग्युमेंट्स।','मज़बूत निबंध के निष्कर्ष बिल्कुल नए तर्क प्रस्तुत नहीं करते हैं।','Mazboot nibandh ke nishkarsh bilkul naye tark prastut nahin karte hain.','Essay Structure'],
    ['present-continuous','Affirmative','Letter, Essay & Writing','I am writing this letter to draw attention to frequent power cuts.','आई ऐम राइटिंग दिस लेटर टू ड्रॉ अटेंशन टू फ़्रीक्वेंट पावर कट्स।','मैं बार-बार बिजली कटौती की ओर ध्यान आकर्षित करने के लिए यह पत्र लिख रहा हूँ।','Main baar-baar bijli katauti ki or dhyaan aakarshit karne ke liye yah patra likh raha hoon.','Editor Letter'],
    ['present-continuous','Affirmative','Letter, Essay & Writing','Students are drafting an analytical paragraph on climate action today.','स्टूडेंट्स आर ड्राफ़्टिंग ऐन ऐनालिटिकल पैराग्राफ़ ऑन क्लाइमेट ऐक्शन टुडे।','छात्र आज जलवायु कार्रवाई पर एक विश्लेषणात्मक अनुच्छेद का मसौदा लिख रहे हैं।','Chhaatra aaj jalvaayu kaarvayi par ek vishleshanaatmak anuchchhed ka masauda likh rahe hain.','Drafting Now'],
    ['present-perfect','Affirmative','Letter, Essay & Writing','I have enclosed my attested certificates with this application.','आई हैव एनक्लोज़्ड माय अटेस्टेड सर्टिफ़िकेट्स विद दिस ऐप्लिकेशन।','मैंने इस आवेदन पत्र के साथ अपने सत्यापित प्रमाणपत्र संलग्न कर दिए हैं।','Maine is aavedan patra ke saath apne satyaapit pramaanpatra sanlagn kar diye hain.','Formal Encl.'],
    ['present-perfect','Interrogative','Letter, Essay & Writing','Have you proofread every paragraph for subject-verb agreement?','हैव यू प्रूफ़रेड एवरी पैराग्राफ़ फ़ॉर सब्जेक्ट-वर्ब अग्रीमेंट?','क्या आपने कर्ता-क्रिया सहमति के लिए हर अनुच्छेद की प्रूफ़रीडिंग कर ली है?','Kya aapne karta-kriya sahmati ke liye har anuchchhed ki proofreading kar li hai?','Editing Check'],
    ['present-perfect-continuous','Affirmative','Letter, Essay & Writing','Residents have been writing complaint letters to the council for six months.','रेज़िडेंट्स हैव बीन राइटिंग कम्प्लेंट लेटर्स टू द काउंसिल फ़ॉर सिक्स मंथ्स।','निवासी छह महीनों से नगर परिषद को शिकायत पत्र लिख रहे हैं।','Nivaasi chhah maheenon se nagar parishad ko shikaayat patra likh rahe hain.','Civic Grievance'],
    ['present-perfect-continuous','Affirmative','Letter, Essay & Writing','She has been polishing her descriptive essay since afternoon.','शी हैज़ बीन पॉलिशिंग हर डिस्क्रिप्टिव एसे सिंस आफ़्टरनून।','वह दोपहर से अपने वर्णनात्मक निबंध को निखार रही है।','Vah dopahar se apne varnanaatmak nibandh ko nikhaar rahi hai.','Writing Revision'],
    ['past-indefinite','Affirmative','Letter, Essay & Writing','Our principal issued a clear notice regarding the science fair yesterday.','आवर प्रिंसिपल इशूड अ क्लियर नोटिस रिगार्डिंग द साइंस फ़ेयर यस्टरडे।','हमारे प्रधानाचार्य ने कल विज्ञान मेले के संबंध में स्पष्ट सूचना जारी की।','Hamaare pradhaanaachaarya ne kal vigyaan mele ke sambandh mein spasht soochana jaari ki.','Notice Event'],
    ['past-indefinite','WH-Question','Letter, Essay & Writing','How did the writer connect the second paragraph smoothly to the first?','हाउ डिड द राइटर कनेक्ट द सेकंड पैराग्राफ़ स्मूदली टू द फ़र्स्ट?','लेखक ने दूसरे अनुच्छेद को पहले अनुच्छेद से सहजता से कैसे जोड़ा?','Lekhak ne doosre anuchchhed ko pahle anuchchhed se sahajta se kaise joda?','Cohesion Analysis'],
    ['past-continuous','Affirmative','Letter, Essay & Writing','Yesterday evening, Meera was outlining her essay on rural education.','यस्टरडे ईवनिंग, मीरा वॉज़ आउटलाइनिंग हर एसे ऑन रूरल एजुकेशन।','कल शाम मीरा ग्रामीण शिक्षा पर अपने निबंध की रूपरेखा बना रही थी।','Kal shaam Meera graameen shiksha par apne nibandh ki rooprekha bana rahi thi.','Pre-writing'],
    ['past-continuous','Negative','Letter, Essay & Writing','The applicant was not using slang in the official apology letter.','द ऐप्लिकेंट वॉज़ नॉट यूज़िंग स्लैंग इन द ऑफ़िशियल अपॉलजी लेटर।','आवेदक आधिकारिक क्षमा-पत्र में बोलचाल के अपशब्दों का उपयोग नहीं कर रहा था।','Aavedak aadhikaarik kshama-patra mein bolchaal ke shabdon ka upyog nahin kar raha tha.','Formal Tone'],
    ['past-perfect','Affirmative','Letter, Essay & Writing','He had gathered authentic survey statistics before writing the body paragraph.','ही हैड गैदर्ड ऑथेंटिक सर्वे स्टैटिस्टिक्स बिफ़ोर राइटिंग द बॉडी पैराग्राफ़।','मुख्य अनुच्छेद लिखने से पहले उसने प्रामाणिक सर्वेक्षण आँकड़े जुटा लिए थे।','Mukhya anuchchhed likhne se pahle usne praamaanik sarvekshan aankade juta liye the.','Essay Research'],
    ['past-perfect','Negative','Letter, Essay & Writing','She had not forgotten to write the date above the salutation.','शी हैड नॉट फ़ॉरगॉटन टू राइट द डेट अबव द सैल्यूटेशन।','वह अभिवादन से ऊपर तारीख लिखना नहीं भूली थी।','Vah abhivaadan se oopar taareekh likhna nahin bhooli thi.','Format Care'],
    ['past-perfect-continuous','Affirmative','Letter, Essay & Writing','The editorial board had been reviewing essays for five hours before results.','द एडिटोरियल बोर्ड हैड बीन रिव्यूइंग एसेज़ फ़ॉर फ़ाइव आवरज़ बिफ़ोर रिज़ल्ट्स।','परिणाम से पहले संपादकीय मंडल पाँच घंटे से निबंधों की समीक्षा कर रहा था।','Parinaam se pahle sampaadakiya mandal paanch ghante se nibandhon ki sameeksha kar raha tha.','Evaluation Span'],
    ['past-perfect-continuous','WH-Question','Letter, Essay & Writing','Since when had you been practising précis writing for competitive exams?','सिंस व्हेन हैड यू बीन प्रैक्टिसिंग प्रेसी राइटिंग फ़ॉर कॉम्पिटिटिव एग्ज़ैम्स?','प्रतियोगी परीक्षाओं के लिए आप कब से सार-लेखन का अभ्यास कर रहे थे?','Pratiyogi parikshaaon ke liye aap kab se saar-lekhan ka abhyaas kar rahe the?','Exam Prep Span'],
    ['future-indefinite','Affirmative','Letter, Essay & Writing','I will address my complaint letter directly to the Municipal Commissioner.','आई विल ऐड्रेस माय कम्प्लेंट लेटर डायरेक्टली टू द म्युनिसिपल कमिश्नर।','मैं अपना शिकायत पत्र सीधे नगर आयुक्त को संबोधित करूँगा।','Main apna shikaayat patra seedhe nagar aayukt ko sambodhit karoonga.','Letter Plan'],
    ['future-indefinite','Affirmative','Letter, Essay & Writing','Effective transition words will immediately boost your paragraph clarity.','इफ़ेक्टिव ट्रांज़िशन वर्ड्स विल इमीडिएटली बूस्ट योर पैराग्राफ़ क्लैरिटी।','प्रभावी संयोजक शब्द तुरंत आपके अनुच्छेद की स्पष्टता बढ़ा देंगे।','Prabhaavi sanyojak shabd turant aapke anuchchhed ki spashtata badha denge.','Writing Impact'],
    ['future-continuous','Affirmative','Letter, Essay & Writing','This Saturday morning, candidates will be writing essays on green cities.','दिस सैटरडे मॉर्निंग, कैंडिडेट्स विल बी राइटिंग एसेज़ ऑन ग्रीन सिटीज़।','इस शनिवार सुबह उम्मीदवार हरित शहरों पर निबंध लिख रहे होंगे।','Is shanivaar subah ummeedvaar harit shaharon par nibandh likh rahe honge.','Exam Scene'],
    ['future-continuous','Negative','Letter, Essay & Writing','Careful examinees will not be copying lines directly during précis writing.','केयरफ़ुल एग्ज़ैमिनीज़ विल नॉट बी कॉपीइंग लाइन्स डायरेक्टली ड्यूरिंग प्रेसी राइटिंग।','सावधान परीक्षार्थी सार-लेखन के दौरान सीधे पंक्तियाँ नकल नहीं कर रहे होंगे।','Saavadhaan pariksharthi saar-lekhan ke dauraan seedhe panktiyaan nakal nahin kar rahe honge.','Paraphrasing'],
    ['future-perfect','Affirmative','Letter, Essay & Writing','By noon, our class will have submitted all formal application drafts.','बाय नून, आवर क्लास विल हैव सबमिटेड ऑल फ़ॉर्मल ऐप्लिकेशन ड्राफ़्ट्स।','दोपहर तक हमारी कक्षा सभी औपचारिक आवेदन पत्रों के मसौदे जमा कर चुकी होगी।','Dopahar tak hamaari kaksha sabhi aupachaarik aavedan patron ke masaude jama kar chuki hogi.','Submission Cutoff'],
    ['future-perfect','Interrogative','Letter, Essay & Writing','Will you have completed your essay outline before the timer ends?','विल यू हैव कम्प्लीटेड योर एसे आउटलाइन बिफ़ोर द टाइमर एंड्स?','क्या समय समाप्त होने से पहले आप अपने निबंध की रूपरेखा पूरी कर चुके होंगे?','Kya samay samaapt hone se pahle aap apne nibandh ki rooprekha poori kar chuke honge?','Time Management'],
    ['future-perfect-continuous','Affirmative','Letter, Essay & Writing','By next month, Aarav will have been keeping a daily English diary for a year.','बाय नेक्स्ट मंथ, आरव विल हैव बीन कीपिंग अ डेली इंग्लिश डायरी फ़ॉर अ ईयर।','अगले महीने तक आरव को रोज़ अंग्रेज़ी डायरी लिखते हुए एक वर्ष पूरा हो चुका होगा।','Agle maheene tak Aarav ko roz Angrezi diary likhte hue ek varsh poora ho chuka hoga.','Writing Habit'],
    ['future-perfect-continuous','WH-Question','Letter, Essay & Writing','For how many weeks will the students have been drafting editorial letters by May?','फ़ॉर हाउ मेनी वीक्स विल द स्टूडेंट्स हैव बीन ड्राफ़्टिंग एडिटोरियल लेटर्स बाय मे?','मई तक छात्र कितने सप्ताह से संपादकीय पत्रों का अभ्यास कर रहे होंगे?','May tak chhaatra kitne saptaah se sampaadakiya patron ka abhyaas kar rahe honge?','Course Span']
  ];

  const sentences = RAW_SENTENCES.map((r, idx) => {
    const def = TENSE_MAP[r[0]];
    return {
      id: 'ts-' + (idx + 1),
      tenseId: r[0],
      time: def.time,
      aspect: def.aspect,
      tenseName: def.nameEn,
      tenseNameHi: def.nameHi,
      markerHi: def.markerHi,
      formula: def.rules[r[1] === 'Affirmative' ? 'affirmative' : r[1] === 'Negative' ? 'negative' : r[1] === 'Interrogative' ? 'interrogative' : 'wh'],
      mood: r[1],
      category: r[2],
      en: r[3],
      pronHi: r[4],
      hi: r[5],
      roman: r[6],
      signalFlag: r[7]
    };
  });

  const categories = Array.from(new Set(sentences.map((s) => s.category))).sort();

  global.GrammarData.tensesBank = {
    tenses: TENSE_DEFS,
    tenseMap: TENSE_MAP,
    categories,
    sentences
  };
})(window);
