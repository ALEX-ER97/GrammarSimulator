/* ==========================================================================
   GrammarSimulator Studio — Complete English Grammar Vocabulary Master List (Parts 1–6)
   Covers 26 Grammar Categories (WH, How, Demonstratives, Pronouns, Auxiliaries,
   Modals/Semi-Modals, Articles, Determiners, Prepositions, Conjunctions, Adverbs,
   Question Tags, Negatives, Responses, Time, Frequency, Linking, Interjections),
   50 Essential Grammar Topics, Word-Class Differences, and 12-Step Checklist.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  // Tuple: [Word, Category, PronHi, MeaningHi, Romanized, UsageEn, ExEn, ExHi]
  const RAW_MASTER_ITEMS = [
    // 1. WH Family & How Family
    ['What','1. WH Family','व्हॉट','क्या','Kya','Asking about things or actions','What are you reading right now?','आप अभी क्या पढ़ रहे हैं?'],
    ['Why','1. WH Family','व्हाई','क्यों','Kyon','Asking for a reason','Why did she arrive early today?','वह आज जल्दी क्यों आई?'],
    ['When','1. WH Family','व्हेन','कब','Kab','Asking about time','When does the morning train leave?','सुबह की ट्रेन कब निकलती है?'],
    ['Where','1. WH Family','व्हेयर','कहाँ','Kahaan','Asking about place or location','Where is the nearest library?','सबसे नज़दीकी पुस्तकालय कहाँ है?'],
    ['Who','1. WH Family','हू','कौन','Kaun','Asking about a person (subject)','Who teaches English grammar here?','यहाँ अंग्रेज़ी व्याकरण कौन पढ़ाता है?'],
    ['Whom','1. WH Family','हूम','किसे / किसको','Kise / Kisko','Asking about the object of an action','Whom did you invite to the seminar?','आपने संगोष्ठी में किसे आमंत्रित किया?'],
    ['Whose','1. WH Family','हूज़','किसका / किसकी','Kiska / Kiski','Asking about ownership or possession','Whose notebook is lying on the desk?','मेज़ पर किसकी कॉपी रखी है?'],
    ['Which','1. WH Family','व्हिच','कौन-सा / कौन-सी','Kaun-sa','Asking about a specific choice','Which colour do you prefer most?','आपको कौन-सा रंग सबसे अधिक पसंद है?'],
    ['How','1. WH Family','हाउ','कैसे','Kaise','Asking about manner, method, or condition','How did you solve this grammar puzzle?','आपने यह व्याकरण पहेली कैसे हल की?'],
    ['How much','1. How Family','हाउ मच','कितना (मात्रा/मूल्य)','Kitna','Asking about uncountable amount or price','How much water should I boil?','मुझे कितना पानी उबालना चाहिए?'],
    ['How many','1. How Family','हाउ मेनी','कितने (गिनने योग्य)','Kitne','Asking about countable quantity','How many chapters did you finish today?','आज आपने कितने अध्याय पूरे किए?'],
    ['How long','1. How Family','हाउ लॉन्ग','कितनी देर / कितना लंबा','Kitni der','Asking about duration or length','How long have you studied English?','आपने कितने समय से अंग्रेज़ी पढ़ी है?'],
    ['How far','1. How Family','हाउ फ़ार','कितनी दूर','Kitni door','Asking about distance','How far is the station from your home?','आपके घर से स्टेशन कितनी दूर है?'],
    ['How often','1. How Family','हाउ ऑफ़न','कितनी बार','Kitni baar','Asking about frequency','How often do you revise flashcards?','आप कितनी बार फ़्लैशकार्ड दोहराते हैं?'],
    ['How old','1. How Family','हाउ ओल्ड','कितनी उम्र / कितना पुराना','Kitni umr','Asking about age','How old is your younger brother?','आपका छोटा भाई कितने वर्ष का है?'],
    ['How tall','1. How Family','हाउ टॉल','कितनी ऊँचाई / लंबाई (व्यक्ति/पेड़)','Kitni oonchaai','Asking about vertical height of person or tree','How tall is that mango tree?','वह आम का पेड़ कितना ऊँचा है?'],
    ['How high','1. How Family','हाउ हाई','कितनी ऊँचाई (पहाड़/उड़ान)','Kitni oonchaai','Asking about elevation or altitude','How high can this kite fly?','यह पतंग कितनी ऊँचाई तक उड़ सकती है?'],
    ['How deep','1. How Family','हाउ डीप','कितनी गहराई','Kitni gahraai','Asking about depth','How deep is the village well?','गाँव का कुआँ कितना गहरा है?'],
    ['How wide','1. How Family','हाउ वाइड','कितनी चौड़ाई','Kitni chaudaai','Asking about width','How wide is the main highway?','मुख्य राजमार्ग कितना चौड़ा है?'],
    ['How big','1. How Family','हाउ बिग','कितना बड़ा','Kitna bada','Asking about large size','How big is your classroom?','आपकी कक्षा कितनी बड़ी है?'],
    ['How small','1. How Family','हाउ स्मॉल','कितना छोटा','Kitna chhota','Asking about small size','How small is a microchip?','माइक्रोचिप कितनी छोटी होती है?'],
    ['How fast','1. How Family','हाउ फ़ास्ट','कितनी तेज़ी से','Kitni tezi se','Asking about high speed','How fast can a cheetah run?','चीता कितनी तेज़ी से दौड़ सकता है?'],
    ['How slow','1. How Family','हाउ स्लो','कितना धीमा','Kitna dheema','Asking about slow speed','How slow was the morning traffic?','सुबह का यातायात कितना धीमा था?'],
    ['How come','1. How Family','हाउ कम','आखिर ऐसा क्यों / कैसे हुआ','Aisa kyon hua','Informal way to ask for a reason','How come you missed the first bus?','आपकी पहली बस कैसे छूट गई?'],
    ['How about','1. How Family','हाउ अबाउट','कैसा रहेगा (सुझाव)','Kaisa rahega','Making a polite suggestion','How about practising idioms together?','साथ में मुहावरों का अभ्यास करना कैसा रहेगा?'],
    ['How well','1. How Family','हाउ वेल','कितनी अच्छी तरह','Kitni achhi tarah','Asking about ability or quality','How well does she speak Hindi?','वह हिंदी कितनी अच्छी तरह बोलती है?'],
    ['How late','1. How Family','हाउ लेट','कितनी देर से','Kitni der se','Asking about lateness','How late can the library stay open?','पुस्तकालय कितनी देर तक खुला रह सकता है?'],
    ['How soon','1. How Family','हाउ सून','कितनी जल्दी','Kitni jaldi','Asking about time until something happens','How soon will results be declared?','परिणाम कितनी जल्दी घोषित होंगे?'],
    ['How many times','1. How Family','हाउ मेनी टाइम्स','कितनी बार','Kitni baar','Asking about number of occurrences','How many times have you read this lesson?','आपने यह पाठ कितनी बार पढ़ा है?'],

    // 2. Demonstratives
    ['This','2. Demonstratives','दिस','यह','Yah','One thing near the speaker','This dictionary explains Hindi meanings clearly.','यह शब्दकोश हिंदी अर्थ स्पष्ट रूप से समझाता है।'],
    ['That','2. Demonstratives','दैट','वह','Wah','One thing far from the speaker','That building near the river is our college.','नदी के पास वह इमारत हमारा कॉलेज है।'],
    ['These','2. Demonstratives','दीज़','ये','Ye','Multiple things near the speaker','These apples in the basket are fresh.','टोकरी में ये सेब ताज़े हैं।'],
    ['Those','2. Demonstratives','दोज़','वे','We','Multiple things far from the speaker','Those mountains look golden at sunrise.','वे पहाड़ सूर्योदय पर सुनहरे दिखते हैं।'],
    ['Such','2. Demonstratives','सच','ऐसा / ऐसी / ऐसे','Aisa / Aise','Of that particular kind','I admire such honest dedication.','मैं ऐसे ईमानदार समर्पण की सराहना करता हूँ।'],
    ['Same','2. Demonstratives','सेम','वही / समान','Wahi / Samaan','Identical or unchanged','We share the same study schedule.','हमारा अध्ययन कार्यक्रम एक ही है।'],

    // 3. Personal Pronouns (Subject & Object)
    ['I','3. Personal Pronouns','आइ','मैं','Main','First-person singular subject pronoun','I revise ten verbs every morning.','मैं हर सुबह दस क्रियाएँ दोहराता हूँ।'],
    ['We','3. Personal Pronouns','वी','हम','Ham','First-person plural subject pronoun','We learn grammar step by step.','हम कदम-दर-कदम व्याकरण सीखते हैं।'],
    ['You','3. Personal Pronouns','यू','तुम / आप','Tum / Aap','Second-person subject/object pronoun','You explained that example very clearly.','आपने वह उदाहरण बहुत स्पष्ट समझाया।'],
    ['He','3. Personal Pronouns','ही','वह (पुरुष)','Wah (purush)','Third-person singular masculine subject','He practises pronunciation aloud daily.','वह रोज़ ज़ोर से बोलकर उच्चारण का अभ्यास करता है।'],
    ['She','3. Personal Pronouns','शी','वह (महिला)','Wah (mahila)','Third-person singular feminine subject','She wrote a neat summary in Hindi.','उसने हिंदी में एक सुंदर सारांश लिखा।'],
    ['It','3. Personal Pronouns','इट','यह / वह (वस्तु/पशु)','Yah / Wah','Third-person neuter subject/object','It rains heavily during July.','जुलाई में बहुत तेज़ बारिश होती है।'],
    ['They','3. Personal Pronouns','दे','वे / उन्होंने','We','Third-person plural subject pronoun','They visited the science museum yesterday.','वे कल विज्ञान संग्रहालय गए थे।'],
    ['Me','3. Personal Pronouns','मी','मुझे','Mujhe','First-person singular object pronoun','Please pass me the grammar workbook.','कृपया मुझे व्याकरण अभ्यास पुस्तिका दें।'],
    ['Us','3. Personal Pronouns','अस','हमें','Hamein','First-person plural object pronoun','Our mentor gave us helpful feedback.','हमारे गुरु ने हमें उपयोगी सुझाव दिए।'],
    ['Him','3. Personal Pronouns','हिम','उसे (पुरुष)','Use (purush)','Third-person singular masculine object','Ask him about tomorrow’s timetable.','कल के समय-सारणी के बारे में उससे पूछें।'],
    ['Her','3. Personal Pronouns','हर','उसे / उसकी (महिला)','Use / Uski','Third-person singular feminine object/determiner','The teacher praised her clear handwriting.','शिक्षक ने उसकी सुंदर लिखावट की प्रशंसा की।'],
    ['Them','3. Personal Pronouns','देम','उन्हें / उनको','Unhein','Third-person plural object pronoun','Invite them to join our quiz group.','उन्हें हमारे प्रश्नोत्तरी समूह में शामिल होने के लिए बुलाएँ।'],

    // 4. Possessive Words
    ['My','4. Possessives','माई','मेरा / मेरी','Mera / Meri','Possessive determiner (1st person singular)','My notebook is kept on the shelf.','मेरी कॉपी शेल्फ़ पर रखी है।'],
    ['Mine','4. Possessives','माइन','मेरा / मेरी (अकेला सर्वनाम)','Mera','Possessive pronoun standing alone','That blue umbrella near the door is mine.','दरवाज़े के पास वाला नीला छाता मेरा है।'],
    ['Our','4. Possessives','आवर','हमारा / हमारी','Hamaara','Possessive determiner (1st person plural)','Our school library stays open till evening.','हमारे विद्यालय का पुस्तकालय शाम तक खुला रहता है।'],
    ['Ours','4. Possessives','आवर्स','हमारा (सर्वनाम)','Hamaara','Possessive pronoun standing alone','The winning poster on the wall is ours.','दीवार पर लगा विजेता पोस्टर हमारा है।'],
    ['Your','4. Possessives','योर','तुम्हारा / आपका','Aapka','Possessive determiner (2nd person)','Your pronunciation improved rapidly.','आपके उच्चारण में तेज़ी से सुधार हुआ।'],
    ['Yours','4. Possessives','योर्स','तुम्हारा / आपका (सर्वनाम)','Aapka','Possessive pronoun standing alone','Is this pen mine or yours?','यह कलम मेरी है या आपकी?'],
    ['His','4. Possessives','हिज़','उसका / उसकी (पुरुष)','Uska','Possessive determiner & pronoun (masculine)','His answer was completely accurate.','उसका उत्तर बिल्कुल सटीक था।'],
    ['Hers','4. Possessives','हर्स','उसका / उसकी (महिला, सर्वनाम)','Uski','Possessive pronoun standing alone (feminine)','The green bag on the chair is hers.','कुर्सी पर रखा हरा बैग उसका है।'],
    ['Its','4. Possessives','इट्स','इसका / इसकी (निर्जीव/पशु)','Iska','Possessive determiner (without apostrophe)','The dog wagged its tail happily.','कुत्ते ने खुशी से अपनी पूँछ हिलाई।'],
    ['Their','4. Possessives','देअर','उनका / उनकी','Unka','Possessive determiner (3rd person plural)','Their teamwork earned top honours.','उनके सामूहिक प्रयास ने सर्वोच्च सम्मान पाया।'],
    ['Theirs','4. Possessives','देअर्स','उनका (सर्वनाम)','Unka','Possessive pronoun standing alone','Our project is ready, and theirs is too.','हमारा प्रोजेक्ट तैयार है, और उनका भी।'],

    // 5. Reflexive Pronouns
    ['Myself','5. Reflexive Pronouns','माईसेल्फ़','स्वयं / खुद (मैं)','Swayam / Khud','Refers back to I','I taught myself basic English typing.','मैंने स्वयं बुनियादी अंग्रेज़ी टाइपिंग सीखी।'],
    ['Yourself','5. Reflexive Pronouns','योरसेल्फ़','स्वयं / खुद (तुम/आप एकवचन)','Swayam','Refers back to singular You','Believe in yourself during exams.','परीक्षा के दौरान स्वयं पर विश्वास रखें।'],
    ['Himself','5. Reflexive Pronouns','हिमसेल्फ़','स्वयं / खुद (वह पुरुष)','Swayam','Refers back to He','Rohan prepared breakfast himself.','रोहन ने स्वयं नाश्ता तैयार किया।'],
    ['Herself','5. Reflexive Pronouns','हरसेल्फ़','स्वयं / खुद (वह महिला)','Swayam','Refers back to She','Priya checked every spelling herself.','प्रिया ने स्वयं हर वर्तनी जाँची।'],
    ['Itself','5. Reflexive Pronouns','इटसेल्फ़','स्वयं / अपने आप (वस्तु/पशु)','Apne aap','Refers back to It','The automatic door locks itself after sunset.','स्वचालित दरवाज़ा सूर्यास्त के बाद अपने आप बंद हो जाता है।'],
    ['Ourselves','5. Reflexive Pronouns','आवरसेल्व्स','हम स्वयं','Ham swayam','Refers back to We','We organized the quiz competition ourselves.','हमने स्वयं प्रश्नोत्तरी प्रतियोगिता आयोजित की।'],
    ['Yourselves','5. Reflexive Pronouns','योरसेल्व्स','तुम स्वयं / आप स्वयं (बहुवचन)','Aap swayam','Refers back to plural You','Please introduce yourselves to the team.','कृपया टीम के सामने अपना परिचय स्वयं दें।'],
    ['Themselves','5. Reflexive Pronouns','देमसेल्व्स','वे स्वयं','We swayam','Refers back to They','Students corrected their errors themselves.','छात्रों ने अपनी गलतियाँ स्वयं सुधारीं।'],

    // 6. Indefinite Pronouns
    ['Somebody','6. Indefinite Pronouns','समबडी','कोई व्यक्ति','Koi vyakti','Unspecified person (affirmative)','Somebody left a dictionary on the bench.','किसी ने बेंच पर एक शब्दकोश छोड़ दिया है।'],
    ['Someone','6. Indefinite Pronouns','समवन','कोई','Koi','Unspecified person (neutral/polite)','Someone is knocking at the front door.','कोई सामने के दरवाज़े पर दस्तक दे रहा है।'],
    ['Something','6. Indefinite Pronouns','समथिंग','कुछ','Kuch','Unspecified thing','There is something useful in every chapter.','हर अध्याय में कुछ न कुछ उपयोगी अवश्य है।'],
    ['Somewhere','6. Indefinite Pronouns','समव्हेयर','कहीं','Kaheen','Unspecified place','I kept my charger somewhere in this room.','मैंने अपना चार्जर इसी कमरे में कहीं रखा है।'],
    ['Anybody','6. Indefinite Pronouns','एनीबडी','कोई भी (प्रश्न/नकारात्मक)','Koi bhi','Any person in questions/negatives','Did anybody understand the riddle?','क्या कोई भी पहेली समझ पाया?'],
    ['Anyone','6. Indefinite Pronouns','एनीवन','कोई भी व्यक्ति','Koi bhi vyakti','Any person at all','Anyone can learn grammar with steady practice.','निरंतर अभ्यास से कोई भी व्याकरण सीख सकता है।'],
    ['Anything','6. Indefinite Pronouns','एनीथिंग','कुछ भी','Kuch bhi','Any thing in questions/negatives/open statements','Ask me if anything looks unclear.','अगर कुछ भी अस्पष्ट लगे तो मुझसे पूछें।'],
    ['Anywhere','6. Indefinite Pronouns','एनीव्हेयर','कहीं भी','Kaheen bhi','Any place','You can study this offline app anywhere.','आप इस ऑफ़लाइन ऐप से कहीं भी पढ़ सकते हैं।'],
    ['Nobody','6. Indefinite Pronouns','नोबडी','कोई नहीं','Koi nahin','Not any person (takes singular verb)','Nobody knows everything on day one.','पहले ही दिन कोई सब कुछ नहीं जानता।'],
    ['No one','6. Indefinite Pronouns','नो वन','कोई भी नहीं','Koi bhi nahin','Not a single person','No one is absent in today’s class.','आज की कक्षा में कोई भी अनुपस्थित नहीं है।'],
    ['Nothing','6. Indefinite Pronouns','नथिंग','कुछ नहीं','Kuch nahin','Not anything','Nothing beats daily revision.','रोज़ाना पुनरावृत्ति से बढ़कर कुछ नहीं है।'],
    ['Nowhere','6. Indefinite Pronouns','नोव्हेयर','कहीं नहीं','Kaheen nahin','Not any place','Rumours lead you nowhere good.','अफ़वाहें आपको किसी अच्छे रास्ते पर नहीं ले जातीं।'],
    ['Everybody','6. Indefinite Pronouns','एवरीबडी','हर कोई / प्रत्येक व्यक्ति','Har koi','All people (takes singular verb)','Everybody wants clear and simple examples.','हर कोई स्पष्ट और सरल उदाहरण चाहता है।'],
    ['Everyone','6. Indefinite Pronouns','एवरीवन','सभी लोग','Sabhi log','Every person (singular verb agreement)','Everyone is ready for the morning quiz.','हर कोई सुबह की प्रश्नोत्तरी के लिए तैयार है।'],
    ['Everything','6. Indefinite Pronouns','एवरीथिंग','सब कुछ','Sab kuch','All things together','Everything is organized step by step.','सब कुछ क्रमवार व्यवस्थित किया गया है।'],
    ['Everywhere','6. Indefinite Pronouns','एवरीव्हेयर','हर जगह / सर्वत्र','Har jagah','In all places','Greenery spreads everywhere after monsoon rain.','मानसून की बारिश के बाद हर जगह हरियाली फैल जाती है।'],
    ['Each','6. Indefinite Pronouns','ईच','प्रत्येक','Pratyek','Every one individually (singular verb)','Each student received a certificate.','प्रत्येक छात्र को प्रमाणपत्र मिला।'],
    ['Either','6. Indefinite Pronouns','आइदर / ईदर','दोनों में से कोई एक','Donon mein se ek','One or the other of two','Either of these two books is helpful.','इन दोनों में से कोई भी किताब उपयोगी है।'],
    ['Neither','6. Indefinite Pronouns','नाइदर / नीदर','दोनों में से कोई नहीं','Donon mein se koi nahin','Not one and not the other of two','Neither answer fits this blank.','दोनों में से कोई भी उत्तर इस रिक्त स्थान में ठीक नहीं है।'],
    ['Both','6. Indefinite Pronouns','बोथ','दोनों','Donon','Two together (plural verb)','Both sisters speak English and Hindi fluently.','दोनों बहनें अंग्रेज़ी और हिंदी धाराप्रवाह बोलती हैं।'],
    ['All','6. Indefinite Pronouns','ऑल','सभी / सारा','Sabhi','Whole amount or total number','All are welcome to practise daily.','सभी का रोज़ अभ्यास करने के लिए स्वागत है।'],
    ['Some','6. Indefinite Pronouns','सम','कुछ','Kuch','Unspecified quantity in positive sentences','Some words work as both nouns and verbs.','कुछ शब्द संज्ञा और क्रिया दोनों का काम करते हैं।'],
    ['Any','6. Indefinite Pronouns','एनी','कोई भी / थोड़ा','Koi bhi','Questions, negatives, or open choice','Do you have any doubts about modals?','क्या आपको मॉडल क्रियाओं में कोई संदेह है?'],
    ['None','6. Indefinite Pronouns','नन','कोई नहीं','Koi nahin','Not one / zero amount','None of the lights were left on.','कोई भी लाइट खुली नहीं छोड़ी गई थी।'],
    ['Many','6. Indefinite Pronouns','मेनी','बहुत सारे (गिनने योग्य)','Bahut saare','Large countable number','Many learners master tenses through timelines.','बहुत से शिक्षार्थी समय-रेखा से काल सीख लेते हैं।'],
    ['Much','6. Indefinite Pronouns','मच','बहुत अधिक (अगणनीय)','Bahut adhik','Large uncountable quantity','How much effort does fluency require?','प्रवाह के लिए कितने प्रयास की आवश्यकता होती है?'],
    ['Few','6. Indefinite Pronouns','फ़्यू','कुछ / बहुत कम (गिनने योग्य)','Kuch / Bahut kam','Small countable number (almost none vs a few)','Few people know all 26 vowel-sound gaps.','बहुत कम लोग सभी ध्वनि-वर्तनी अंतर जानते हैं।'],
    ['Little','6. Indefinite Pronouns','लिटिल','थोड़ा / न के बराबर (अगणनीय)','Thoda','Small uncountable amount','There is little time left before the bell.','घंटी बजने में बहुत थोड़ा समय बचा है।'],

    // 7. Helping Verbs (Be, Have, Do families)
    ['Am','7. Helping Verbs','ऐम','हूँ','Hoon','Be-family present form used strictly with I','I am practising active and passive voice.','मैं कर्तृवाच्य और कर्मवाच्य का अभ्यास कर रहा हूँ।'],
    ['Is','7. Helping Verbs','इज़','है','Hai','Be-family present singular (He/She/It/Singular)','She is writing neat grammar notes.','वह साफ़ व्याकरण नोट्स लिख रही है।'],
    ['Are','7. Helping Verbs','आर','हैं / हो','Hain / Ho','Be-family present plural & You','You are improving every single week.','आप हर सप्ताह लगातार बेहतर हो रहे हैं।'],
    ['Was','7. Helping Verbs','वॉज़','था / थी','Tha / Thi','Be-family past singular (I/He/She/It)','He was reading in the library yesterday.','वह कल पुस्तकालय में पढ़ रहा था।'],
    ['Were','7. Helping Verbs','वर','थे / थीं','The / Theen','Be-family past plural & You','They were celebrating Teacher’s Day.','वे शिक्षक दिवस मना रहे थे।'],
    ['Being','7. Helping Verbs','बीइंग','होते हुए / किया जा रहा','Hote hue','Continuous/passive participle of Be','The report is being checked carefully.','रिपोर्ट की सावधानी से जाँच की जा रही है।'],
    ['Been','7. Helping Verbs','बीन','रहा / रहे / हो चुका','Raha / Ho chuka','Past participle (V3) of Be used after have/has/had','I have been studying Hindi idioms all week.','मैं पूरे सप्ताह से हिंदी मुहावरे पढ़ रहा हूँ।'],
    ['Has','7. Helping Verbs','हैज़','पास होना / चुका है (एकवचन)','Chuka hai','Have-family present singular (He/She/It)','He has finished all Stage 1 exercises.','उसने चरण 1 के सभी अभ्यास पूरे कर लिए हैं।'],
    ['Having','7. Helping Verbs','हैविंग','रखते हुए / लेने के बाद','Rakhne / Lene','Present participle of Have','Having revised twice, she felt ready.','दो बार दोहराने के बाद वह तैयार महसूस कर रही थी।'],
    ['Does','7. Helping Verbs','डज़','करता है / सहायक क्रिया','Karta hai','Do-family present singular (He/She/It)','Does she live near the market?','क्या वह बाज़ार के पास रहती है?'],
    ['Did','7. Helping Verbs','डिड','किया / था (प्रश्न/नकारात्मक)','Kiya','Do-family past form for all subjects','Did you remember to unplug the iron?','क्या आपको इस्त्री का प्लग निकालना याद रहा?'],
    ['Done','7. Helping Verbs','डन','किया हुआ / हो चुका','Kiya hua','Past participle (V3) of Do','Well done! You completed every stage.','शाबाश! आपने हर चरण पूरा कर लिया।'],
    ['Doing','7. Helping Verbs','डूइंग','कर रहा','Kar raha','Present participle (V4) of Do','What are they doing in the lab?','वे प्रयोगशाला में क्या कर रहे हैं?'],

    // 8. Modal & Semi-Modal Verbs
    ['Can','8. Modal Verbs','कैन','सकता है / योग्यता','Sakta hai','Ability or informal permission','I can read Devanagari and English smoothly.','मैं देवनागरी और अंग्रेज़ी सहजता से पढ़ सकता हूँ।'],
    ['Could','8. Modal Verbs','कुड','सकता था / विनम्र निवेदन','Sakta tha','Past ability, polite request, or possibility','Could you explain this rule once more?','क्या आप यह नियम एक बार और समझा सकते हैं?'],
    ['May','8. Modal Verbs','मे','सकता है / औपचारिक अनुमति','Sakta hai / Anumati','Formal permission or wish/possibility','May I come in, Madam?','क्या मैं अंदर आ सकता हूँ, मैडम?'],
    ['Might','8. Modal Verbs','माइट','शायद','Shaayad','Slight or uncertain possibility','It might rain later this evening.','शायद आज शाम को बारिश हो सकती है।'],
    ['Shall','8. Modal Verbs','शैल','करेगा / सुझाव (I/We)','Karega / Sweekar','Formal future or polite offer with I/We','Shall we start the Jumble Word game?','क्या हम अक्षर पहेली खेल शुरू करें?'],
    ['Should','8. Modal Verbs','शुड','चाहिए (सलाह/कर्तव्य)','Chaahiye','Advice, recommendation, or duty','Students should revise weak words weekly.','छात्रों को हर सप्ताह कठिन शब्द दोहराने चाहिए।'],
    ['Will','8. Modal Verbs','विल','गा / गे / गी (भविष्य)','Ga / Ge / Gi','Future intention, promise, or prediction','I will practise ten minutes daily.','मैं रोज़ दस मिनट अभ्यास करूँगा।'],
    ['Would','8. Modal Verbs','वुड','करता / चाहूँगा (विनम्र/कल्पना)','Chaahenga / Karta','Polite request, past habit, or hypothetical','Would you like some fresh tea?','क्या आप थोड़ी ताज़ी चाय लेना पसंद करेंगे?'],
    ['Must','8. Modal Verbs','मस्ट','अवश्य / ज़रूर चाहिए','Avashya chaahiye','Strong obligation or logical certainty','You must follow electrical safety rules.','आपको विद्युत सुरक्षा नियमों का अवश्य पालन करना चाहिए।'],
    ['Ought to','8. Modal Verbs','ऑट टू','करना चाहिए (नैतिक कर्तव्य)','Karna chaahiye','Moral obligation or right action','We ought to respect parents and teachers.','हमें माता-पिता और शिक्षकों का सम्मान करना चाहिए।'],
    ['Have to','8. Semi-Modal Verbs','हैव टू','करना पड़ता है','Karna padta hai','External necessity/rule (I/We/You/They)','We have to submit our notes tomorrow.','हमें कल अपने नोट्स जमा करने होंगे।'],
    ['Has to','8. Semi-Modal Verbs','हैज़ टू','करना पड़ता है (एकवचन)','Karna padta hai','External necessity for singular subject','He has to wake up at six daily.','उसे रोज़ छह बजे उठना पड़ता है।'],
    ['Had to','8. Semi-Modal Verbs','हैड टू','करना पड़ा','Karna pada','Past necessity','We had to wait due to heavy fog.','घने कोहरे के कारण हमें इंतज़ार करना पड़ा।'],
    ['Need to','8. Semi-Modal Verbs','नीड टू','आवश्यकता है','Aavashyakta hai','Expresses requirement or necessity','You need to check subject-verb agreement.','आपको कर्ता-क्रिया सामंजस्य जाँचने की आवश्यकता है।'],
    ['Dare to','8. Semi-Modal Verbs','डेयर टू','साहस करना','Saahas karna','Expresses courage to do something','Always dare to ask honest questions.','सच्चे प्रश्न पूछने का हमेशा साहस करें।'],
    ['Used to','8. Semi-Modal Verbs','यूज़्ड टू','पहले किया करता था','Kiya karta tha','Discontinued past habit or state','I used to confuse "since" and "for".','मैं पहले "since" और "for" में भ्रमित हो जाता था।'],
    ['Be able to','8. Semi-Modal Verbs','बी एबल टू','सक्षम होना','Saksham hona','Ability across any tense (will be able to)','Soon you will be able to write fluently.','जल्द ही आप धाराप्रवाह लिखने में सक्षम होंगे।'],
    ['Be going to','8. Semi-Modal Verbs','बी गोइंग टू','करने वाला है (पक्की योजना)','Karne waala hai','Planned future intention','I am going to review Chapter 26 tonight.','मैं आज रात अध्याय 26 दोहराने जा रहा हूँ।'],
    ['Had better','8. Semi-Modal Verbs','हैड बेटर','बेहतर होगा कि (चेतावनी/सलाह)','Behtar hoga','Strong advisability/warning','You had better carry an umbrella today.','बेहतर होगा कि आप आज छाता साथ रखें।'],
    ['Would rather','8. Semi-Modal Verbs','वुड रैदर','के बजाय पसंद करना','Ke bajaay pasand','Expresses clear preference','I would rather read quietly than watch TV.','मैं टीवी देखने के बजाय शांत होकर पढ़ना पसंद करूँगा।'],

    // 9 & 10. Articles & Determiners
    ['A','9. Articles','अ / ए','एक (सामान्य व्यंजन ध्वनि से पहले)','Ek','Indefinite article before consonant sounds','She bought a uniform and a university book.','उसने एक वर्दी और एक विश्वविद्यालय पुस्तक खरीदी।'],
    ['An','9. Articles','ऐन','एक (स्वर ध्वनि से पहले)','Ek','Indefinite article before vowel sounds','Carry an umbrella; it will rain for an hour.','एक छाता साथ रखें; एक घंटे बारिश होगी।'],
    ['The','9. Articles','द / दी','वह विशेष / निश्चित','Wah vishesh','Definite article for specific/unique nouns','The sun shines brightly over the Ganga.','सूर्य गंगा नदी पर तेज़ चमकता है।'],
    ['Every','10. Determiners','एवरी','हर एक / प्रत्येक','Har ek','Singular determiner covering all in a group','Every chapter ends with bilingual practice.','हर अध्याय के अंत में द्विभाषी अभ्यास है।'],
    ['Another','10. Determiners','अनदर','एक और / कोई अन्य (एकवचन)','Ek aur','One additional singular item','May I try another example please?','क्या मैं एक और उदाहरण आज़मा सकता हूँ?'],
    ['Other','10. Determiners','अदर','अन्य / दूसरा','Anya','Different or remaining items','Check the other side of the worksheet.','अभ्यास पत्र का दूसरा पृष्ठ देखें।'],
    ['Several','10. Determiners','सेवरल','कई / अनेक','Kai','More than two, not huge number (plural)','Several birds perched on the banyan tree.','बरगद के पेड़ पर कई पक्षी बैठे थे।'],
    ['Enough','10. Determiners','इनफ़','पर्याप्त / काफ़ी','Paryaapt','Sufficient quantity for countable/uncountable nouns','We have enough time to finish cleanly.','हमारे पास साफ़ तरीके से पूरा करने का पर्याप्त समय है।'],

    // 11. Prepositions (Place, Time, Direction, Other)
    ['In','11. Prepositions','इन','में / अंदर','Mein','Inside enclosed area, months, years, cities','Books are kept in the wooden cupboard.','किताबें लकड़ी की अलमारी में रखी हैं।'],
    ['On','11. Prepositions','ऑन','पर / के ऊपर (सतह पर)','Par','Resting on a surface, days, dates','The lamp stands on the study table.','लैम्प पढ़ने की मेज़ पर रखा है।'],
    ['At','11. Prepositions','ऐट','पर / में (निश्चित स्थान/समय)','Par','Exact clock time or specific point/address','Our morning class begins at eight.','हमारी सुबह की कक्षा आठ बजे शुरू होती है।'],
    ['Under','11. Prepositions','अंडर','नीचे','Neeche','Directly beneath something','The cat slept peacefully under the chair.','बिल्ली कुर्सी के नीचे शांति से सो गई।'],
    ['Below','11. Prepositions','बिलो','के नीचे (स्तर/संख्या)','Ke neeche','Lower level or height than something','Temperature dropped below five degrees.','तापमान पाँच डिग्री से नीचे गिर गया।'],
    ['Above','11. Prepositions','अबव','के ऊपर (ऊँचाई/स्तर)','Ke oopar','Higher level than something without touching','Stars glittered brightly above the valley.','घाटी के ऊपर तारे चमक रहे थे।'],
    ['Over','11. Prepositions','ओवर','के ऊपर से / ढके हुए','Ke oopar se','Directly above, covering, or across','An eagle flew smoothly over the bridge.','एक बाज़ पुल के ऊपर से उड़ गया।'],
    ['Between','11. Prepositions','बिटवीन','दो के बीच','Do ke beech','Space or link shared by two distinct items','Sit between Aman and Riya.','अमन और रिया के बीच बैठो।'],
    ['Among','11. Prepositions','अमंग','अनेक के बीच (दो से अधिक)','Anek ke beech','Surrounded by three or more items/people','Share the mangoes among all classmates.','सभी सहपाठियों के बीच आम बाँट दें।'],
    ['Behind','11. Prepositions','बिहाइंड','पीछे','Peechhe','At the back of','The garden lies behind the house.','बगीचा घर के पीछे स्थित है।'],
    ['In front of','11. Prepositions','इन फ़्रंट ऑफ़','के सामने','Ke saamne','Facing ahead of something','Do not park in front of the school gate.','स्कूल के गेट के सामने गाड़ी न खड़ी करें।'],
    ['Beside','11. Prepositions','बिसाइड','बगल में / पास में','Bagal mein','Next to / at the side of','Keep a notebook beside your keyboard.','अपने कीबोर्ड के बगल में एक कॉपी रखें।'],
    ['Next to','11. Prepositions','नेक्स्ट टू','बिल्कुल पास में','Bilkul paas','Immediately adjacent to','The pharmacy stands next to the bank.','दवाखाना बैंक के बिल्कुल बगल में है।'],
    ['Near','11. Prepositions','नियर','नज़दीक / पास','Nazdeek','Close by in distance','Our bus stop is near the park.','हमारा बस स्टॉप पार्क के नज़दीक है।'],
    ['Inside','11. Prepositions','इनसाइड','अंदर / भीतर','Andar','Within interior space','Wait inside the hall until rain stops.','बारिश रुकने तक हॉल के अंदर प्रतीक्षा करें।'],
    ['Outside','11. Prepositions','आउटसाइड','बाहर','Baahar','Exterior space','Children played football outside in the sun.','बच्चों ने बाहर धूप में फ़ुटबॉल खेला।'],
    ['Within','11. Prepositions','विदिन','के भीतर (समय या सीमा)','Ke bheetar','Inside a limit of time or distance','Reply within two working days.','दो कार्यदिवसों के भीतर उत्तर दें।'],
    ['Beyond','11. Prepositions','बियॉन्ड','के पार / से परे','Ke paar','Further than a limit','Never walk beyond the safety fence.','सुरक्षा बाड़ के पार कभी न जाएँ।'],
    ['Opposite','11. Prepositions','ऑपज़िट','सामने / के विपरीत','Saamne','Facing across from','The library is opposite the post office.','पुस्तकालय डाकघर के ठीक सामने है।'],
    ['Around','11. Prepositions','अराउंड','चारों ओर / लगभग','Chaaron or','Surrounding or approximately','We walked around the peaceful lake.','हमने शांत झील के चारों ओर चहलकदमी की।'],
    ['Against','11. Prepositions','अगेंस्ट','के विरुद्ध / सहारे','Ke viruddh','Opposing or leaning on','Lean the ladder carefully against the wall.','सीढ़ी को दीवार के सहारे सावधानी से टिकाएँ।'],
    ['Across','11. Prepositions','अक्रॉस','आर-पार / उस पार','Aar-paar','From one side to the other','They walked safely across the zebra crossing.','वे ज़ेबरा क्रॉसिंग से सुरक्षित पार गए।'],
    ['Before','11. Prepositions','बिफ़ोर','पहले','Pahle','Earlier than a time/event','Wash hands cleanly before eating food.','भोजन करने से पहले हाथ अच्छी तरह धोएँ।'],
    ['After','11. Prepositions','आफ़्टर','बाद में','Baad mein','Following in time or sequence','Practise flashcards after finishing each lesson.','प्रत्येक पाठ पूरा करने के बाद फ़्लैशकार्ड अभ्यास करें।'],
    ['During','11. Prepositions','ड्यूरिंग','के दौरान','Ke dauraan','Throughout the course of an event','Stay hydrated during hot summer afternoons.','गर्म दोपहर के दौरान पानी पीते रहें।'],
    ['Since','11. Prepositions','सिंस','से (निश्चित शुरुआती बिंदु)','Se','From a specific past time till now','She has learned grammar here since Monday.','वह सोमवार से यहाँ व्याकरण सीख रही है।'],
    ['For','11. Prepositions','फ़ॉर','के लिए / समय अवधि से','Ke liye / Se','Purpose, recipient, or duration','I practised aloud for thirty minutes.','मैंने तीस मिनट तक ज़ोर से बोलकर अभ्यास किया।'],
    ['Until','11. Prepositions','अंटिल','जब तक (नहीं)','Jab tak','Up to a specific time point','Keep trying until the answer is clear.','जब तक उत्तर स्पष्ट न हो प्रयास करते रहें।'],
    ['Till','11. Prepositions','टिल','तक','Tak','Up to (informal synonym of until)','The museum remains open till five.','संग्रहालय पाँच बजे तक खुला रहता है।'],
    ['By','11. Prepositions','बाय','द्वारा / पास / समय तक','Dwaara / Tak','Agent, means of transport, or deadline','Submit your worksheet by Friday evening.','शुक्रवार शाम तक अपना अभ्यास पत्र जमा करें।'],
    ['To','11. Prepositions','टू','को / तक / की ओर','Ko / Tak','Direction toward destination or recipient','Send this polite message to your teacher.','यह विनम्र संदेश अपने शिक्षक को भेजें।'],
    ['From','11. Prepositions','फ़्रॉम','से (स्रोत/शुरुआत)','Se','Starting point or origin','Borrow books from the public library.','सार्वजनिक पुस्तकालय से किताबें उधार लें।'],
    ['Into','11. Prepositions','इनटू','के अंदर (गति सहित)','Ke andar','Motion entering inside','Pour warm water into the glass slowly.','गिलास के अंदर धीरे से गुनगुना पानी डालें।'],
    ['Onto','11. Prepositions','ऑन्टू','के ऊपर (गति सहित)','Ke oopar','Movement onto a surface','The sparrow hopped onto the windowsill.','गौरैया खिड़की की मुँडेर पर कूद गई।'],
    ['Towards','11. Prepositions','टुवर्ड्स','की ओर','Ki or','Moving in the direction of','Walk towards the sunny meadow.','धूप वाले मैदान की ओर चलें।'],
    ['Through','11. Prepositions','थ्रू','के माध्यम से / के भीतर से','Ke maadhyam se','Passing from one end to another inside','The train passed through a long tunnel.','ट्रेन एक लंबी सुरंग के भीतर से गुज़री।'],
    ['Along','11. Prepositions','अलॉन्ग','के साथ-साथ / किनारे','Ke saath-saath','Following the length of','Trees grow neatly along the canal road.','नहर की सड़क के साथ-साथ पेड़ लगे हैं।'],
    ['With','11. Prepositions','विद','के साथ / के द्वारा (औज़ार)','Ke saath','Accompaniment or tool/instrument','Cut vegetables carefully with a sharp knife.','तेज़ चाकू से सावधानीपूर्वक सब्ज़ियाँ काटें।'],
    ['Without','11. Prepositions','विदाउट','के बिना','Ke bina','Lacking or absence of','Never touch live sockets without shoes.','बिना जूते पहने बिजली के सॉकेट न छुएँ।'],
    ['About','11. Prepositions','अबाउट','के बारे में / लगभग','Ke baare mein','Topic or approximate amount','Tell me about your favourite hobby.','मुझे अपने पसंदीदा शौक के बारे में बताएँ।'],
    ['Of','11. Prepositions','ऑफ़','का / के / की','Ka / Ke / Ki','Belonging, material, or part','A cup of hot ginger tea refreshes everyone.','एक कप गर्म अदरक चाय सबको तरोताज़ा कर देती है।'],
    ['Despite','11. Prepositions','डिस्पाइट','के बावजूद','Ke baavajood','In spite of (never takes "of" after despite)','She smiled cheerfully despite heavy work.','अधिक काम के बावजूद वह खुशी से मुस्कुराई।'],
    ['In spite of','11. Prepositions','इन स्पाइट ऑफ़','के बावजूद','Ke baavajood','Prepositional contrast phrase','In spite of rain, athletes completed the race.','बारिश के बावजूद खिलाड़ियों ने दौड़ पूरी की।'],
    ['Because of','11. Prepositions','बिकॉज़ ऑफ़','के कारण','Ke kaaran','Preposition introducing noun reason','Flights stopped because of dense fog.','घने कोहरे के कारण उड़ानें रुक गईं।'],
    ['According to','11. Prepositions','अकॉर्डिंग टू','के अनुसार','Ke anusaar','Citing an authority or rule','According to grammar rules, plural subjects take plural verbs.','व्याकरण नियमों के अनुसार बहुवचन कर्ता के साथ बहुवचन क्रिया लगती है।'],
    ['Instead of','11. Prepositions','इन्स्टेड ऑफ़','के बजाय / के स्थान पर','Ke bajaay','In place of something','Use passive voice instead of guessing randomly.','अंदाज़ा लगाने के बजाय सही वाच्य का उपयोग करें।'],
    ['Except','11. Prepositions','एक्सेप्ट','को छोड़कर / के सिवाय','Ko chhodkar','Excluding from a group','The library opens every day except Sunday.','रविवार को छोड़कर पुस्तकालय प्रतिदिन खुलता है।'],
    ['Including','11. Prepositions','इन्क्लूडिंग','समेत / को शामिल करते हुए','Samet','Counting inside a group','All seventy-five chapters including Stage 5 are free.','चरण 5 समेत सभी पचहत्तर अध्याय निःशुल्क हैं।'],

    // 12. Conjunctions (Coordinating, Subordinating, Correlative)
    ['And','12. Conjunctions','ऐंड','और / तथा','Aur','FANBOYS: connects similar ideas','Sunita reads English and speaks Hindi clearly.','सुनीता अंग्रेज़ी पढ़ती है और हिंदी स्पष्ट बोलती है।'],
    ['But','12. Conjunctions','बट','लेकिन / परंतु','Lekin','FANBOYS: shows contrast','He tried hard, but he missed one blank.','उसने कड़ी कोशिश की, लेकिन एक रिक्त स्थान चूक गया।'],
    ['Or','12. Conjunctions','ऑर','या / अथवा','Ya','FANBOYS: presents alternatives','Listen to English audio or read the Devanagari cue.','अंग्रेज़ी ऑडियो सुनें या देवनागरी संकेत पढ़ें।'],
    ['Nor','12. Conjunctions','नॉर','न ही / और न','Na hi','FANBOYS: negative addition (triggers inversion)','She neither shouted nor complained once.','वह न तो चिल्लाई और न ही एक बार शिकायत की।'],
    ['Yet','12. Conjunctions','येट','फिर भी / अभी तक','Phir bhi','FANBOYS: unexpected contrast','The riddle was short, yet tricky to solve.','पहेली छोटी थी, फिर भी हल करने में कठिन थी।'],
    ['So','12. Conjunctions','सो','इसलिए / अतः','Isliye','FANBOYS: introduces result','The exam starts early, so sleep on time.','परीक्षा जल्दी शुरू होती है, इसलिए समय पर सोएँ।'],
    ['Because','12. Conjunctions','बिकॉज़','क्योंकि','Kyonki','Subordinating reason conjunction','Read examples slowly because clarity matters most.','उदाहरण धीरे पढ़ें क्योंकि स्पष्टता सबसे महत्वपूर्ण है।'],
    ['Although','12. Conjunctions','ऑल्दो','हालांकि / यद्यपि','Haalaanki','Subordinating concession (never pair with "but")','Although he started from zero, he now speaks confidently.','हालांकि उसने शून्य से शुरू किया, फिर भी वह अब आत्मविश्वास से बोलता है।'],
    ['Though','12. Conjunctions','दो','हालांकि / भले ही','Haalaanki','Subordinating concession (also used informally at end)','Though the road was steep, hikers enjoyed it.','हालांकि रास्ता खड़ी चढ़ाई था, यात्रियों ने आनंद लिया।'],
    ['Unless','12. Conjunctions','अनलेस','जब तक नहीं / यदि नहीं','Jab tak nahin','Negative condition ("if not")','You will not improve unless you practise daily.','जब तक आप रोज़ अभ्यास नहीं करेंगे, सुधार नहीं होगा।'],
    ['If','12. Conjunctions','इफ़','अगर / यदि','Agar / Yadi','Conditional clause opener','If you water plants daily, they flourish.','यदि आप पौधों को रोज़ पानी देते हैं, तो वे फलते-फूलते हैं।'],
    ['Whenever','12. Conjunctions','व्हेनेवर','जब भी','Jab bhi','Every time when','Check the glossary whenever a new term appears.','जब भी कोई नया शब्द आए, शब्दावली देखें।'],
    ['While','12. Conjunctions','व्हाइल','जबकि / जिस समय','Jabki','Simultaneous action or contrast','Read carefully while listening to the audio.','ऑडियो सुनते समय ध्यान से पढ़ें।'],
    ['Whereas','12. Conjunctions','व्हेयरऐज़','जबकि (तुलना)','Jabki','Formal contrast between two facts','English uses SVO order, whereas Hindi uses SOV order.','अंग्रेज़ी SVO क्रम अपनाती है, जबकि हिंदी SOV क्रम अपनाती है।'],
    ['Whether','12. Conjunctions','व्हेदर','क्या / चाहे','Kya / Chaahe','Introduces choice or indirect yes/no clause','Verify whether the subject is singular or plural.','जाँचें कि कर्ता एकवचन है या बहुवचन।'],
    ['Even if','12. Conjunctions','ईवन इफ़','भले ही','Bhale hi','Hypothetical concession','Continue revising even if a chapter looks easy.','भले ही अध्याय आसान लगे, फिर भी दोहराना जारी रखें।'],
    ['Even though','12. Conjunctions','ईवन दो','भले ही / इसके बावजूद','Bhale hi','Real factual concession','Even though it drizzled, the match continued.','हल्की बूंदाबांदी के बावजूद मैच जारी रहा।'],
    ['Provided that','12. Conjunctions','प्रोवाइडेड दैट','बशर्ते कि','Basharte ki','Strict condition','You may borrow this tool provided that you return it clean.','आप यह औज़ार ले सकते हैं बशर्ते इसे साफ़ वापस करें।'],
    ['As soon as','12. Conjunctions','ऐज़ सून ऐज़','जैसे ही','Jaise hi','Immediate sequence of actions','As soon as the bell rang, students stood up.','जैसे ही घंटी बजी, छात्र खड़े हो गए।'],
    ['Either ... or','12. Conjunctions','आइदर ... ऑर','या तो ... या','Ya to ... ya','Correlative pair offering choice of two','Either Aman or his friends are coming.','या तो अमन या उसके मित्र आ रहे हैं।'],
    ['Neither ... nor','12. Conjunctions','नाइदर ... नॉर','न ... न','Na ... na','Correlative pair negating both','Neither noise nor delay stopped our study.','न शोर ने और न ही देरी ने हमारी पढ़ाई रोकी।'],
    ['Not only ... but also','12. Conjunctions','नॉट ओनली ... बट ऑल्सो','न केवल ... बल्कि यह भी','Na keval ... balki','Correlative emphasis pair','GrammarSimulator teaches not only rules but also speaking.','GrammarSimulator न केवल नियम बल्कि बोलना भी सिखाता है।'],
    ['No sooner ... than','12. Conjunctions','नो सूनर ... दैन','ज्यों ही ... त्यों ही','Jyon hi ... tyon hi','Immediate succession (inversion after No sooner)','No sooner did she arrive than the class began.','ज्यों ही वह पहुँची त्यों ही कक्षा शुरू हो गई।'],

    // 13-18. Adverbs, Negative Words, Agreement/Response, Time & Frequency, Linking, Comparison, Interjections
    ['Already','13. Adverbs & Time','ऑलरेडी','पहले से ही','Pahle se hi','Action completed earlier than expected','I have already finished Stage 0.','मैं चरण 0 पहले ही पूरा कर चुका हूँ।'],
    ['Still','13. Adverbs & Time','स्टिल','अभी भी','Abhi bhi','Continuing situation up to now','Is your brother still living in Jaipur?','क्या आपका भाई अभी भी जयपुर में रह रहा है?'],
    ['Recently','13. Adverbs & Time','रीसेंटली','हाल ही में','Haal hi mein','In the near past','They recently launched a solar plant.','उन्होंने हाल ही में एक सौर संयंत्र शुरू किया।'],
    ['Immediately','13. Adverbs & Time','इमीडिएटली','तुरंत / अविलंब','Turant','Right away without delay','Switch off the main supply immediately in a short circuit.','शॉर्ट सर्किट में तुरंत मुख्य बिजली बंद करें।'],
    ['Eventually','13. Adverbs & Time','इवेंचुअली','आखिरकार / अंततः','Antatah','After a long sequence or effort','With patience, you will eventually speak fluently.','धैर्य के साथ आप अंततः धाराप्रवाह बोल पाएँगे।'],
    ['Seldom','18. Frequency Words','सेल्डम','शायद ही कभी / विरले','Shaayad hi kabhi','Very rarely (almost never)','True masters seldom boast loudly.','सच्चे ज्ञानी शायद ही कभी डींग मारते हैं।'],
    ['Hardly ever','18. Frequency Words','हार्डली एवर','शायद ही कभी / लगभग कभी नहीं','Shaayad hi kabhi','Almost never','We hardly ever miss morning exercise.','हम सुबह का व्यायाम लगभग कभी नहीं छोड़ते।'],
    ['Rarely','18. Frequency Words','रेअरली','कभी-कभार / बहुत कम','Bahut kam','Infrequently','Desert areas rarely receive heavy monsoon rain.','रेगिस्तानी क्षेत्रों में भारी बारिश बहुत कम होती है।'],
    ['Occasionally','18. Frequency Words','अकेज़नली','कभी-कभी / अवसरानुसार','Kabhi-kabhi','Sometimes, not on a strict schedule','We occasionally bake fresh bread at home.','हम कभी-कभी घर पर ताज़ी ब्रेड सेंकते हैं।'],
    ['Usually','18. Frequency Words','यूज़ुअली','आमतौर पर / सामान्यतः','Aamtaur par','In most regular cases','She usually revises notes before bed.','वह आमतौर पर सोने से पहले नोट्स दोहराती है।'],
    ['Normally','18. Frequency Words','नॉर्मली','सामान्यतः','Saamaanyatah','Under ordinary conditions','Normally, the office opens at nine sharp.','सामान्यतः कार्यालय ठीक नौ बजे खुलता है।'],
    ['Barely','15. Negative Words','बेअरली','मुश्किल से / न के बराबर','Mushkil se','Almost not at all (negative sense)','He could barely hear over the thunder.','गरज के बीच वह मुश्किल से सुन पा रहा था।'],
    ['Scarcely','15. Negative Words','स्केअर्सली','मुश्किल से ही','Mushkil se hi','Almost none / hardly','Scarcely had we started when guests arrived.','हमने मुश्किल से शुरू ही किया था कि मेहमान आ गए।'],
    ['Certainly','16. Agreement & Response','सर्टेनली','निश्चित रूप से / ज़रूर','Zaroor','Strong polite agreement or permission','Certainly! I can show you the diagram.','ज़रूर! मैं आपको आरेख दिखा सकता हूँ।'],
    ['Absolutely','16. Agreement & Response','ऐब्सोल्यूटली','बिल्कुल सही / पूरी तरह','Bilkul sahi','Total enthusiastic agreement','Is practice essential? Yes, absolutely!','क्या अभ्यास आवश्यक है? हाँ, बिल्कुल!'],
    ['Indeed','16. Agreement & Response','इंडीद','वास्तव में / सचमुच','Vaastav mein','Formal confirmation or emphasis','Reading daily is indeed the fastest path.','रोज़ पढ़ना वास्तव में सबसे तेज़ मार्ग है।'],
    ['Perhaps','16. Agreement & Response','परहैप्स','शायद / संभवतः','Shaayad','Polite uncertainty or suggestion','Perhaps we should review Question Tags next.','शायद हमें आगे Question Tags दोहराने चाहिए।'],
    ['Maybe','16. Agreement & Response','मेबी','हो सकता है / शायद','Ho sakta hai','Informal possibility','Maybe the parcel will arrive tomorrow afternoon.','हो सकता है पार्सल कल दोपहर पहुँचे।'],
    ['Actually','16. Agreement & Response','ऐक्चुअली','असल में / वास्तव में','Asal mein','Polite correction or clarification in speech','Actually, "uncountable" nouns never take -s.','असल में, अगणनीय संज्ञाओं के साथ -s नहीं लगता।'],
    ['Anyway','16. Agreement & Response','एनीवे','ख़ैर / वैसे भी','Khair','Moving conversation forward cleanly','It was tricky; anyway, we solved it together!','यह कठिन था; ख़ैर, हमने इसे मिलकर हल कर लिया!'],
    ['Currently','17. Time Expressions','करेंटली','वर्तमान में / अभी','Vartamaan mein','Happening in the present period','She is currently studying Stage 4 academic grammar.','वह वर्तमान में चरण 4 का शैक्षणिक व्याकरण पढ़ रही है।'],
    ['Nowadays','17. Time Expressions','नाउअडेज़','आजकल','Aajkal','In these modern days','Nowadays, solar panels power many village homes.','आजकल सौर पैनल कई गाँव के घरों को बिजली देते हैं।'],
    ['At present','17. Time Expressions','ऐट प्रेज़ेंट','इस समय / फ़िलहाल','Filhaal','Right now / currently','At present, all 75 chapters work offline.','फ़िलहाल सभी 75 अध्याय ऑफ़लाइन काम करते हैं।'],
    ['Previously','17. Time Expressions','प्रीवियसली','पूर्व में / पहले','Pahle','At an earlier time','Previously, we discussed noun countability rules.','पहले हमने संज्ञा की गणनीयता नियमों पर चर्चा की थी।'],
    ['Throughout','17. Time Expressions','थ्रूआउट','पूरे समय / शुरू से अंत तक','Poore samay','During the entire duration or area','She stayed attentive throughout the lecture.','वह पूरे व्याख्यान के दौरान एकाग्र रही।'],
    ['Afterward','17. Time Expressions','आफ़्टरवर्ड','उसके बाद / बाद में','Uske baad','Following an earlier action','Finish practice first, and play games afterward.','पहले अभ्यास पूरा करें, और उसके बाद खेल खेलें।'],
    ['Moreover','20. Linking Words','मोरओवर','इसके अलावा / और तो और','Iske alaava','Adds another supporting point formally','The tool is free; moreover, it works offline.','यह टूल निःशुल्क है; इसके अलावा यह ऑफ़लाइन चलता है।'],
    ['Furthermore','20. Linking Words','फ़र्दरमोर','इसके अतिरिक्त','Iske atirikt','Formal addition of major argument','Furthermore, Devanagari cues build reading confidence.','इसके अतिरिक्त, देवनागरी संकेत पढ़ने का आत्मविश्वास बढ़ाते हैं।'],
    ['However','20. Linking Words','हाउएवर','हालांकि / फिर भी','Haalaanki','Shows sharp contrast across sentences','Grammar looks vast; however, 6 stages make it clear.','व्याकरण विशाल लगता है; हालांकि 6 चरण इसे स्पष्ट बनाते हैं।'],
    ['Therefore','20. Linking Words','देअरफ़ॉर','इसलिए / अतः','Isliye','Shows logical result or conclusion','He revised daily; therefore, his score reached 95%.','उसने रोज़ दोहराया; इसलिए उसका स्कोर 95% पहुँच गया।'],
    ['Consequently','20. Linking Words','कॉन्सिक्वेंटली','परिणामस्वरूप / फलस्वरूप','Parinaamswaroop','Formal consequence connector','The switch overheated; consequently, the fuse blew.','स्विच गरम हो गया; परिणामस्वरूप फ़्यूज़ उड़ गया।'],
    ['Otherwise','20. Linking Words','अदरवाइज़','अन्यथा / नहीं तो','Anyatha','Shows negative consequence if skipped','Save your notes regularly, otherwise browser data may clear.','अपने नोट्स सहेजते रहें, अन्यथा डेटा मिट सकता है।'],
    ['Meanwhile','20. Linking Words','मीनव्हाइल','इसी बीच / इस दौरान','Isi beech','Simultaneous action happening together','Boil the milk; meanwhile, chop fresh cardamom.','दूध उबालें; इसी बीच ताज़ी इलायची कूट लें।'],
    ['Instead','20. Linking Words','इन्स्टेड','इसके बजाय','Iske bajaay','Replacing one option with another','Do not memorize blindly; instead, understand usage.','अंधाधुंध न रटें; इसके बजाय प्रयोग समझें।'],
    ['Besides','20. Linking Words','बिसाइड्स','इसके अतिरिक्त / के अलावा','Ke alaava','Adding an extra point','Besides grammar, the vault holds 26,000+ entries.','व्याकरण के अलावा इस कोष में 26,000+ प्रविष्टियाँ हैं।'],
    ['For instance','20. Linking Words','फ़ॉर इन्स्टेंस','उदाहरण के तौर पर','Udaaharan ke taur par','Introduces specific illustrative example','Many words shift class; for instance, "fast" can be adjective or adverb.','कई शब्द वर्ग बदलते हैं; उदाहरण के तौर पर "fast" विशेषण और क्रियाविशेषण दोनों है।'],
    ['In conclusion','20. Linking Words','इन कन्क्लूज़न','निष्कर्ष में','Nishkarsh mein','Signals final summary statement','In conclusion, consistent bilingual practice creates mastery.','निष्कर्ष में, नियमित द्विभाषी अभ्यास से ही महारत मिलती है।'],
    ['Aren’t you?','14. Question Tags','आरंट यू?','क्या आप नहीं हैं?','Kya aap nahin hain?','Negative question tag after positive "You are..."','You are happy with your progress, aren’t you?','आप अपनी प्रगति से खुश हैं, है न?'],
    ['Isn’t he?','14. Question Tags','इज़ंट ही?','क्या वह नहीं है?','Kya wah nahin hai?','Negative question tag after positive "He is..."','He is punctual every day, isn’t he?','वह हर दिन समय का पाबंद है, है न?'],
    ['Can’t she?','14. Question Tags','कांट शी?','क्या वह नहीं कर सकती?','Kya wah nahin kar sakti?','Negative modal tag after positive "She can..."','She can swim across calmly, can’t she?','वह आराम से तैर सकती है, है न?'],
    ['Won’t they?','14. Question Tags','वोन्ट दे?','क्या वे नहीं आएंगे?','Kya we nahin aayenge?','Negative will tag (will not -> won’t)','They will join the quiz tomorrow, won’t they?','वे कल प्रश्नोत्तरी में शामिल होंगे, है न?'],
    ['Don’t you?','14. Question Tags','डोन्ट यू?','क्या आपको नहीं पसंद?','Kya aapko nahin?','Present simple tag with you/we/they/I','You like fresh mango juice, don’t you?','आपको ताज़ा आम का रस पसंद है, है न?'],
    ['Doesn’t he?','14. Question Tags','डज़ंट ही?','क्या वह नहीं करता?','Kya wah nahin karta?','Present simple tag with singular 3rd person','He works in this office, doesn’t he?','वह इस कार्यालय में काम करता है, है न?'],
    ['Didn’t she?','14. Question Tags','डिडंट शी?','क्या उसने नहीं किया?','Kya usne nahin kiya?','Past simple question tag for any subject','She went to the library, didn’t she?','वह पुस्तकालय गई थी, है न?'],
    ['Wow!','25. Interjections','वाउ!','वाह! / कमाल है!','Waah!','Expresses admiration or pleasant surprise','Wow! Look at that colorful rainbow!','वाह! उस रंग-बिरंगे इंद्रधनुष को देखो!'],
    ['Alas!','25. Interjections','अलैस!','अफ़सोस! / हाय!','Afsos!','Expresses grief, regret, or sorrow','Alas! The old banyan tree fell in the cyclone.','अफ़सोस! तूफ़ान में पुराना बरगद का पेड़ गिर गया।'],
    ['Hurrah!','25. Interjections','हुर्रा!','हुर्रे! / शाबाश!','Hurray!','Expresses joy and victory','Hurrah! Our school team won the state trophy!','हुर्रे! हमारी स्कूल टीम ने राज्य ट्रॉफ़ी जीत ली!'],
    ['Oops!','25. Interjections','ऊप्स!','अरे! गलती हो गई','Are! Galti ho gayi','Spoken reaction to a small slip or mistake','Oops! I spilled water on my notebook.','अरे! मुझसे कॉपी पर पानी गिर गया।'],
    ['Ouch!','25. Interjections','आउच!','आह! (चोट लगने पर)','Aah!','Sudden expression of physical pain','Ouch! The hot kettle touched my thumb.','आह! गरम केतली मेरे अँगूठे से छू गई।'],
    ['Bravo!','25. Interjections','ब्रावो!','शाबाश! / बहुत बढ़िया!','Shaabaash!','Praises excellent performance or skill','Bravo! You answered every question correctly!','शाबाश! आपने हर प्रश्न का सही उत्तर दिया!'],
    ['Phew!','25. Interjections','फ़्यू!','चलो, राहत मिली!','Chalo, raahat mili!','Expresses sudden relief after tension','Phew! We reached the train just in time.','चलो जान बची! हम ठीक समय पर ट्रेन तक पहुँच गए।'],
    ['Hmm!','25. Interjections','हम्म!','हम्म! (सोचते हुए)','Hmm!','Sound showing thought or hesitation','Hmm! Let me double-check the tense rule first.','हम्म! मुझे पहले काल नियम दोबारा जाँचने दें।'],
    ['Hey!','25. Interjections','हे!','अरे! / सुनो!','Suno!','Friendly greeting or getting attention','Hey! Did you try the General Knowledge game?','सुनो! क्या तुमने सामान्य ज्ञान गेम खेला?']
  ];

  // Part 3: 50 Essential Grammar Topics mapped directly to GrammarSimulator Chapters
  const topics50 = [
    { no: 1, title: 'Parts of Speech', hi: 'शब्द-भेद (8 मुख्य वर्ग)', chId: 'ch-05-words-word-classes' },
    { no: 2, title: 'Nouns and Their Types', hi: 'संज्ञा और उसके भेद', chId: 'ch-08-nouns' },
    { no: 3, title: 'Singular and Plural', hi: 'एकवचन और बहुवचन', chId: 'ch-08-nouns' },
    { no: 4, title: 'Gender', hi: 'लिंग (पुल्लिंग, स्त्रीलिंग, उभयलिंग)', chId: 'ch-08-nouns' },
    { no: 5, title: 'Pronouns and Their Types', hi: 'सर्वनाम और उसके प्रकार', chId: 'ch-09-pronouns' },
    { no: 6, title: 'Personal Pronouns', hi: 'पुरुषवाचक सर्वनाम (I, We, You, He, She, It, They)', chId: 'ch-09-pronouns' },
    { no: 7, title: 'Possessive Pronouns', hi: 'अधिकारवाचक सर्वनाम (Mine, Ours, Yours)', chId: 'ch-09-pronouns' },
    { no: 8, title: 'Reflexive Pronouns', hi: 'निजवाचक सर्वनाम (Myself, Yourself)', chId: 'ch-09-pronouns' },
    { no: 9, title: 'Demonstrative Pronouns', hi: 'संकेतवाचक सर्वनाम (This, That, These, Those)', chId: 'ch-11-determiners' },
    { no: 10, title: 'Interrogative Pronouns', hi: 'प्रश्नवाचक सर्वनाम (Who, Whom, Whose, Which, What)', chId: 'ch-31-negatives-questions' },
    { no: 11, title: 'Relative Pronouns', hi: 'संबंधवाचक सर्वनाम (Who, Which, That)', chId: 'ch-43-relative-clauses' },
    { no: 12, title: 'Indefinite Pronouns', hi: 'अनिश्चयवाचक सर्वनाम (Someone, Everyone, Nothing)', chId: 'ch-09-pronouns' },
    { no: 13, title: 'Verbs and Their Types', hi: 'क्रिया और उसके प्रकार', chId: 'ch-14-verbs-intro' },
    { no: 14, title: 'Main Verbs', hi: 'मुख्य क्रियाएँ (Action & Stative Verbs)', chId: 'ch-14-verbs-intro' },
    { no: 15, title: 'Helping Verbs', hi: 'सहायक क्रियाएँ (Be, Have, Do)', chId: 'ch-15-auxiliaries' },
    { no: 16, title: 'Regular and Irregular Verbs', hi: 'नियमित और अनियमित क्रियाएँ (V1–V3)', chId: 'ch-14-verbs-intro' },
    { no: 17, title: 'Transitive and Intransitive Verbs', hi: 'सकर्मक और अकर्मक क्रियाएँ', chId: 'ch-14-verbs-intro' },
    { no: 18, title: 'Finite and Non-finite Verbs', hi: 'सीमित और असीमित क्रियाएँ', chId: 'ch-32-non-finite' },
    { no: 19, title: 'Adjectives and Their Types', hi: 'विशेषण और उनके क्रम नियम', chId: 'ch-12-adjectives' },
    { no: 20, title: 'Degrees of Comparison', hi: 'तुलना की तीन अवस्थाएँ (Positive, Comparative, Superlative)', chId: 'ch-39-comparison' },
    { no: 21, title: 'Adverbs and Their Types', hi: 'क्रियाविशेषण (रीति, समय, स्थान, आवृत्ति, परिमाण)', chId: 'ch-13-adverbs' },
    { no: 22, title: 'Articles', hi: 'आर्टिकल्स (A, An, The और Zero Article)', chId: 'ch-10-articles' },
    { no: 23, title: 'Determiners', hi: 'निर्धारक और परिमाणवाचक शब्द', chId: 'ch-11-determiners' },
    { no: 24, title: 'Prepositions', hi: 'पूर्वसर्ग / संबंधबोधक अव्यय', chId: 'ch-17-prepositions' },
    { no: 25, title: 'Conjunctions', hi: 'समुच्चयबोधक और संयोजक शब्द', chId: 'ch-18-conjunctions' },
    { no: 26, title: 'Interjections', hi: 'विस्मयादिबोधक शब्द', chId: 'ch-19-interjections' },
    { no: 27, title: 'All 12 Tenses', hi: 'सभी 12 काल व पक्ष (Past, Present, Future)', chId: 'ch-25-tense-big-picture' },
    { no: 28, title: 'Subject–Verb Agreement', hi: 'कर्ता–क्रिया सामंजस्य', chId: 'ch-24-sv-agreement' },
    { no: 29, title: 'Active and Passive Voice', hi: 'कर्तृवाच्य और कर्मवाच्य', chId: 'ch-35-passive-voice' },
    { no: 30, title: 'Direct and Indirect Speech', hi: 'प्रत्यक्ष और परोक्ष कथन', chId: 'ch-36-reported-speech' },
    { no: 31, title: 'Modals', hi: 'मॉडल क्रियाएँ (Can, Could, Should, Must)', chId: 'ch-16-modals' },
    { no: 32, title: 'Question Formation', hi: 'प्रश्न वाक्य निर्माण', chId: 'ch-31-negatives-questions' },
    { no: 33, title: 'Negative Sentences', hi: 'नकारात्मक वाक्य निर्माण', chId: 'ch-31-negatives-questions' },
    { no: 34, title: 'WH Questions', hi: 'WH परिवार के प्रश्न', chId: 'ch-31-negatives-questions' },
    { no: 35, title: 'Question Tags', hi: 'संहिता प्रश्न (Question Tags)', chId: 'ch-31-negatives-questions' },
    { no: 36, title: 'Conditional Sentences', hi: 'शर्त सूचक वाक्य (Zero, 1st, 2nd, 3rd, Mixed)', chId: 'ch-37-conditionals' },
    { no: 37, title: 'Gerunds and Infinitives', hi: 'जेरंड (-ing) और इन्फिनिटिव (to + V1)', chId: 'ch-33-gerunds-infinitives' },
    { no: 38, title: 'Participles', hi: 'कृदंत (Present & Past Participles)', chId: 'ch-32-non-finite' },
    { no: 39, title: 'Phrasal Verbs', hi: 'फ़्रेज़ल क्रियाएँ (Verb + Particle)', chId: 'ch-34-phrasal-verbs' },
    { no: 40, title: 'Idioms and Phrases', hi: 'मुहावरे और वाक्यांश', chId: 'ch-55-idioms' },
    { no: 41, title: 'Synonyms', hi: 'समानार्थी / पर्यायवाची शब्द', chId: 'ch-54-collocations' },
    { no: 42, title: 'Antonyms', hi: 'विलोम / विपरीतार्थक शब्द', chId: 'ch-54-collocations' },
    { no: 43, title: 'Homophones', hi: 'समध्वनिक शब्द (अलग अर्थ और वर्तनी)', chId: 'ch-52-spelling' },
    { no: 44, title: 'Homonyms', hi: 'समान रूप पर भिन्न अर्थ वाले शब्द', chId: 'ch-52-spelling' },
    { no: 45, title: 'Collocations', hi: 'स्वाभाविक शब्द-संगति (make vs do)', chId: 'ch-54-collocations' },
    { no: 46, title: 'Sentence Structure', hi: 'वाक्य संरचना (Simple, Compound, Complex)', chId: 'ch-23-sentence-structure' },
    { no: 47, title: 'Clauses', hi: 'उपवाक्य (Noun, Relative, Adverbial)', chId: 'ch-41-clauses-intro' },
    { no: 48, title: 'Punctuation', hi: 'विराम चिह्न और बड़े अक्षरों के नियम', chId: 'ch-50-punctuation' },
    { no: 49, title: 'Word Formation', hi: 'उपसर्ग, प्रत्यय और शब्द निर्माण', chId: 'ch-51-morphology' },
    { no: 50, title: 'Common Grammar Errors', hi: 'हिंदी भाषियों की सामान्य त्रुटियाँ व सुधार', chId: 'ch-56-hindi-errors' }
  ];

  // Part 5: Important Multi-Category Word Differences
  const wordClassDifferences = [
    {
      word: 'That',
      pronHi: 'दैट',
      roles: 'Demonstrative Pronoun, Determiner, Relative Pronoun, Conjunction',
      hiSummary: 'वह (सर्वनाम/निर्धारक) या कि (संयोजक)',
      examples: [
        'Pronoun: That is my umbrella. (वह मेरा छाता है।)',
        'Determiner: That tree gives sweet mangoes. (वह पेड़ मीठे आम देता है।)',
        'Conjunction: She said that she revised the lesson. (उसने कहा कि उसने पाठ दोहरा लिया।)'
      ]
    },
    {
      word: 'Before',
      pronHi: 'बिफ़ोर',
      roles: 'Preposition, Conjunction, Adverb',
      hiSummary: 'से पहले / पहले',
      examples: [
        'Preposition: Wash hands before dinner. (रात्रिभोज से पहले हाथ धोएँ।)',
        'Conjunction: Check options before you submit. (जमा करने से पहले विकल्प जाँचें।)',
        'Adverb: I have read this poem before. (मैंने यह कविता पहले पढ़ी है।)'
      ]
    },
    {
      word: 'Fast',
      pronHi: 'फ़ास्ट',
      roles: 'Adjective, Adverb, Verb, Noun',
      hiSummary: 'तेज़ (विशेषण/क्रियाविशेषण) या उपवास (क्रिया/संज्ञा)',
      examples: [
        'Adjective: A fast train saves travel time. (तेज़ ट्रेन यात्रा समय बचाती है।)',
        'Adverb: Never drive too fast in fog. (कोहरे में कभी बहुत तेज़ गाड़ी न चलाएँ।)',
        'Verb/Noun: Many people fast during festivals. (कई लोग त्योहारों में उपवास रखते हैं।)'
      ]
    },
    {
      word: 'Well',
      pronHi: 'वेल',
      roles: 'Adverb, Adjective, Interjection, Noun',
      hiSummary: 'अच्छी तरह, स्वस्थ, अच्छा! या कुआँ',
      examples: [
        'Adverb: She writes essays very well. (वह निबंध बहुत अच्छी तरह लिखती है।)',
        'Adjective: My grandfather feels completely well now. (मेरे दादाजी अब बिल्कुल स्वस्थ हैं।)',
        'Interjection: Well, let us begin Stage 2! (अच्छा, आइए चरण 2 शुरू करें!)'
      ]
    },
    {
      word: 'Like',
      pronHi: 'लाइक',
      roles: 'Verb, Preposition, Conjunction',
      hiSummary: 'पसंद करना (क्रिया) या जैसा (पूर्वसर्ग)',
      examples: [
        'Verb: Students like colourful diagrams. (छात्र रंगीन आरेख पसंद करते हैं।)',
        'Preposition: She swims smoothly like a dolphin. (वह डॉल्फ़िन की तरह सहज तैरती है।)'
      ]
    },
    {
      word: 'Since',
      pronHi: 'सिंस',
      roles: 'Preposition, Conjunction, Adverb',
      hiSummary: 'निश्चित समय से या चूँकि',
      examples: [
        'Preposition: He has lived here since 2021. (वह 2021 से यहाँ रह रहा है।)',
        'Conjunction: Since it rained, we stayed indoors. (चूँकि बारिश हुई, हम अंदर ही रहे।)'
      ]
    },
    {
      word: 'Some',
      pronHi: 'सम',
      roles: 'Determiner, Indefinite Pronoun',
      hiSummary: 'कुछ / थोड़ा',
      examples: [
        'Determiner: Please add some ginger to tea. (कृपया चाय में थोड़ा अदरक डालें।)',
        'Pronoun: Some preferred quizzes, while others chose games. (कुछ ने प्रश्नोत्तरी चुनी, जबकि अन्य ने खेल चुने।)'
      ]
    },
    {
      word: 'Do',
      pronHi: 'डू',
      roles: 'Main Verb, Helping Verb (Auxiliary)',
      hiSummary: 'करना (मुख्य क्रिया) या सहायक क्रिया (प्रश्न/नकारात्मक)',
      examples: [
        'Main Verb: I always do my homework cleanly. (मैं हमेशा अपना गृहकार्य साफ़-सुथरा करता हूँ।)',
        'Helping Verb: Do you practise verbs every morning? (क्या आप हर सुबह क्रियाओं का अभ्यास करते हैं?)'
      ]
    },
    {
      word: 'Have',
      pronHi: 'हैव',
      roles: 'Main Verb (Possession), Helping Verb (Perfect Tense)',
      hiSummary: 'पास होना / लेना (मुख्य) या चुका होना (सहायक)',
      examples: [
        'Main Verb: We have two science books. (हमारे पास विज्ञान की दो किताबें हैं।)',
        'Helping Verb: We have completed 75 grammar chapters! (हमने 75 व्याकरण अध्याय पूरे कर लिए हैं!)'
      ]
    }
  ];

  // Part 6: Recommended 12-Step Learning Checklist
  const checklist12 = [
    { id: 1, title: '1. Basic Vocabulary', hi: 'बुनियादी शब्द', desc: 'WH Family, How Family, This/That, These/Those', link: '#/vocab?tab=master' },
    { id: 2, title: '2. Pronouns', hi: 'सर्वनाम', desc: 'I, We, You, He, She, It, They, My, Your, Myself', link: '#/chapter/ch-09-pronouns' },
    { id: 3, title: '3. Helping Verbs', hi: 'सहायक क्रियाएँ', desc: 'Is, Am, Are, Was, Were, Do, Does, Did, Has, Have, Had', link: '#/chapter/ch-15-auxiliaries' },
    { id: 4, title: '4. Articles and Determiners', hi: 'आर्टिकल्स व निर्धारक', desc: 'A, An, The, Some, Any, Each, Every', link: '#/chapter/ch-10-articles' },
    { id: 5, title: '5. Parts of Speech', hi: 'शब्द-भेद', desc: 'Noun, Pronoun, Verb, Adjective, Adverb', link: '#/chapter/ch-05-words-word-classes' },
    { id: 6, title: '6. Prepositions', hi: 'पूर्वसर्ग', desc: 'In, On, At, Under, Between, Behind, Through', link: '#/chapter/ch-17-prepositions' },
    { id: 7, title: '7. Conjunctions', hi: 'समुच्चयबोधक', desc: 'And, But, Or, Because, Although, Unless', link: '#/chapter/ch-18-conjunctions' },
    { id: 8, title: '8. Modals & Semi-Modals', hi: 'मॉडल क्रियाएँ', desc: 'Can, Could, May, Might, Should, Must, Used to', link: '#/chapter/ch-16-modals' },
    { id: 9, title: '9. Tenses & Verb Forms', hi: 'काल व क्रिया रूप', desc: 'All 12 Tenses, V1, V2, V3, Time Expressions', link: '#/chapter/ch-25-tense-big-picture' },
    { id: 10, title: '10. Sentence Formation', hi: 'वाक्य निर्माण', desc: 'Positive, Negative, Interrogative, WH Questions, Tags', link: '#/chapter/ch-31-negatives-questions' },
    { id: 11, title: '11. Advanced Grammar', hi: 'उच्च व्याकरण', desc: 'Voice, Narration, Conditionals, Clauses', link: '#/chapter/ch-35-passive-voice' },
    { id: 12, title: '12. Advanced Vocabulary', hi: 'उच्च शब्दावली', desc: 'Synonyms, Antonyms, Idioms, Phrasal Verbs & GK', link: '#/vocab?tab=idioms' }
  ];

  const items = RAW_MASTER_ITEMS.map((t, idx) => ({
    id: 'gm-' + (idx + 1),
    word: t[0],
    category: t[1],
    pronHi: t[2],
    meaningHi: t[3],
    roman: t[4],
    usageEn: t[5],
    exampleEn: t[6],
    exampleHi: t[7]
  }));

  const categories = Array.from(new Set(items.map((x) => x.category)));

  global.GrammarData.grammarMasterList = {
    categories,
    items,
    topics50,
    wordClassDifferences,
    checklist12
  };
})(window);
