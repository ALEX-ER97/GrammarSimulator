/* ==========================================================================
   GrammarSimulator Studio — Complete Silent Letters & Silent Words Vocabulary
   Category: "Silent Letters & Words" (मूक अक्षर व शब्द)
   Covers: Silent K, B, H, L, W, G, GH, N, T, P, C, D, U, S, A, I, O, CH
   Format: [Word, PronHi, MeaningHi, Romanized, Category, POS, UsageEn, ExampleEn, ExampleHi]
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};
  global.GrammarData.vocabParts = global.GrammarData.vocabParts || {};

  const CAT = 'Silent Letters & Words';

  const SILENT_WORDS_RAW = [
    // --- Silent K (before n — 14) ---
    ['Knife','नाइफ़','चाकू / छुरी','Chaakoo','Silent Letters & Words','Noun','Silent K before N: Pronounced "naif", never "k-naif".','Chop fresh vegetables carefully with a sharp kitchen knife.','तेज़ रसोई चाकू से ताज़ी सब्ज़ियाँ सावधानी से काटें।'],
    ['Knee','नी','घुटना','Ghutna','Silent Letters & Words','Noun','Silent K before N: Pronounced "nee".','He hurt his left knee while running in the park.','पार्क में दौड़ते समय उसके बाएँ घुटने में चोट लग गई।'],
    ['Kneel','नील','घुटने टेकना','Ghutne tekna','Silent Letters & Words','Verb','Silent K before N: Pronounced "neel".','Players kneel briefly on the grass before stretching.','खिलाड़ी स्ट्रेचिंग से पहले घास पर घुटने टेकते हैं।'],
    ['Knit','निट','बुनना (स्वेटर आदि)','Bunna','Silent Letters & Words','Verb','Silent K before N: Pronounced "nit".','Grandmother loves to knit warm woollen sweaters in winter.','दादी सर्दियों में गरम ऊनी स्वेटर बुनना पसंद करती हैं।'],
    ['Knock','नॉक','खटखटाना / दस्तक देना','Khatkhataana','Silent Letters & Words','Verb','Silent K before N: Pronounced "nok".','Always knock politely on the office door before entering.','अंदर आने से पहले हमेशा दफ़्तर का दरवाज़ा शालीनता से खटखटाएँ।'],
    ['Knot','नॉट','गाँठ / गिरह','Gaanth','Silent Letters & Words','Noun','Silent K before N: Pronounced "not".','Tie a tight knot so the luggage rope does not slip.','सामान की रस्सी न फिसले इसलिए एक मज़बूत गाँठ बाँध दें।'],
    ['Know','नो','जानना / पता होना','Jaanna','Silent Letters & Words','Verb','Silent K before N: Pronounced exactly like "no".','I know the shortest route to the railway station.','मुझे रेलवे स्टेशन जाने का सबसे छोटा रास्ता पता है।'],
    ['Knowledge','नॉलेज','ज्ञान / जानकारी','Gyaan','Silent Letters & Words','Noun','Silent K before N + Silent D before G: Pronounced "noll-ij".','Reading good books builds lasting knowledge and wisdom.','अच्छी किताबें पढ़ने से स्थायी ज्ञान और समझ बढ़ती है।'],
    ['Knuckle','नकल','अंगुली का जोड़','Anguli ka jod','Silent Letters & Words','Noun','Silent K before N: Pronounced "nuk-uhl".','He tapped softly on the window glass with his knuckle.','उसने अपनी अँगुली के जोड़ से खिड़की के शीशे पर धीरे से थपथपाया।'],
    ['Knight','नाइट','योद्धा / शूरवीर','Yoddha','Silent Letters & Words','Noun','Silent K before N + Silent GH: Pronounced like "night".','Stories describe brave knights riding horses to defend the fort.','कहानियों में बहादुर योद्धाओं का किले की रक्षा करते हुए वर्णन मिलता है।'],
    ['Knob','नॉब','दस्ता / घुंडी','Ghundi / Dasta','Silent Letters & Words','Noun','Silent K before N: Pronounced "nob".','Turn the round door knob slowly to open the cabin.','केबिन खोलने के लिए दरवाज़े की गोल घुंडी धीरे से घुमाएँ।'],
    ['Knead','नीड','आटा गूँथना','Aata goonthna','Silent Letters & Words','Verb','Silent K before N: Pronounced like "need".','Knead the wheat dough smoothly for five minutes before making rotis.','रोटी बनाने से पहले गेहूँ का आटा पाँच मिनट तक नरम गूँथें।'],
    ['Knack','नैक','कौशल / हुनर / ढब','Hunar / Dhab','Silent Letters & Words','Noun','Silent K before N: Pronounced "nak".','She has a natural knack for explaining tough grammar simply.','उनमें कठिन व्याकरण को सरल तरीके से समझाने का स्वाभाविक हुनर है।'],
    ['Knapsack','नैपसैक','पीठ पर टाँगने वाला थैला','Pithhoo bag','Silent Letters & Words','Noun','Silent K before N: Pronounced "nap-sak".','Pack your water bottle and notebook inside the school knapsack.','अपनी पानी की बोतल और कॉपी स्कूल बैग में रख लें।'],

    // --- Silent B (after m or before t — 16) ---
    ['Lamb','लैम','मेमना (भेड़ का बच्चा)','Memna','Silent Letters & Words','Noun','Silent B after M: Pronounced "lam", never "lamb-b".','A playful white lamb walked beside its mother on the meadow.','चरागाह में एक चंचल सफेद मेमना अपनी माँ के साथ चल रहा था।'],
    ['Comb','कोम','कंघी / कंघा','Kanghi','Silent Letters & Words','Noun','Silent B after M: Pronounced "kohm".','Use a clean wooden comb to neaten your hair each morning.','हर सुबह बाल संवारने के लिए साफ लकड़ी की कंघी का प्रयोग करें।'],
    ['Thumb','थम','अंगूठा','Angootha','Silent Letters & Words','Noun','Silent B after M: Pronounced "thum".','Press your thumb gently on the biometric scanner.','बायोमेट्रिक स्कैनर पर अपना अंगूठा हल्के से दबाएँ।'],
    ['Climb','क्लाइम','चढ़ना','Chadhna','Silent Letters & Words','Verb','Silent B after M: Pronounced "klym".','Tourists climb sixty stone steps to reach the hilltop temple.','पहाड़ी मंदिर पहुँचने के लिए यात्री साठ पत्थर की सीढ़ियाँ चढ़ते हैं।'],
    ['Bomb','बॉम','बम / विस्फोटक','Bam','Silent Letters & Words','Noun','Silent B after M: Pronounced "bom".','Security officers cleared the area after the false bomb scare.','झूठी बम सूचना के बाद सुरक्षा अधिकारियों ने क्षेत्र खाली कराया।'],
    ['Tomb','टूम','मकबरा / समाधि','Makbara','Silent Letters & Words','Noun','Silent B after M: Pronounced "toom".','Humayun’s Tomb in Delhi attracts history lovers worldwide.','दिल्ली स्थित हुमायूँ का मकबरा विश्व भर के इतिहास प्रेमियों को आकर्षित करता है।'],
    ['Womb','वूम','गर्भ / कोख','Garbh','Silent Letters & Words','Noun','Silent B after M: Pronounced "woom".','Doctors monitor the baby’s steady heartbeat inside the womb.','डॉक्टर गर्भ में शिशु की धड़कन की नियमित जांच करते हैं।'],
    ['Numb','नम','सुन्न (स्पर्शहीन)','Sunn','Silent Letters & Words','Adjective','Silent B after M: Pronounced "num".','My fingers felt numb after riding in the icy morning wind.','बर्फीली सुबह की हवा में बाइक चलाने से मेरी अँगुलियाँ सुन्न हो गईं।'],
    ['Dumb','डम','गूँगा / मौन','Goonga','Silent Letters & Words','Adjective','Silent B after M: Pronounced "dum".','Do not stay silent or strike dumb during important discussions; speak politely.','जरूरी चर्चा में चुप न बैठें; विनम्रता से अपनी बात रखें।'],
    ['Crumb','क्रम','रोटी/केक का छोटा टुकड़ा','Chhota tukda','Silent Letters & Words','Noun','Silent B after M: Pronounced "krum".','Brush every biscuit crumb off the study desk cleanly.','स्टडी मेज से बिस्कुट का हर छोटा टुकड़ा साफ कर दें।'],
    ['Plumber','प्ल्मर','नलसाज़ / पाइप सुधारने वाला','Nalsaaz','Silent Letters & Words','Noun','Silent B after M stays silent even with -er: Pronounced "pluh-mer".','Call the local plumber to fix the leaking kitchen tap.','रसोई के टपकते नल को ठीक कराने के लिए प्लंबर को बुलाएँ।'],
    ['Doubt','डाउट','संदेह / शक','Sandeh','Silent Letters & Words','Noun','Silent B before T: Pronounced "dowt".','Ask immediately if you have any doubt about passive voice.','यदि Passive Voice में कोई संदेह हो तो तुरंत पूछें।'],
    ['Debt','डेट','कर्ज़ / उधार / ऋण','Karz / Rin','Silent Letters & Words','Noun','Silent B before T: Pronounced "det".','Clear your monthly credit card debt before the due date.','देय तिथि से पहले अपना मासिक क्रेडिट कार्ड बकाया चुका दें।'],
    ['Subtle','सटल','सूक्ष्म / बारीक','Sookshm / Bareek','Silent Letters & Words','Adjective','Silent B before T: Pronounced "sut-uhl".','Notice the subtle difference between "since" and "for".','"since" और "for" के बीच के सूक्ष्म अंतर पर ध्यान दें।'],
    ['Limb','लिम','अंग (हाथ या पैर)','Ang','Silent Letters & Words','Noun','Silent B after M: Pronounced "lim".','Stretch each arm and leg limb before yoga practice.','योगाभ्यास से पहले हाथ और पैर के प्रत्येक अंग को हल्का खींचें।'],
    ['Succumb','सकम','हार मान लेना / झुक जाना','Haar maan lena','Silent Letters & Words','Verb','Silent B after M: Pronounced "suh-kum".','Never succumb to panic during an exam; breathe steadily.','परीक्षा के दौरान घबराहट के आगे कभी न झुकें; शांत साँस लें।'],

    // --- Silent H (22) ---
    ['Hour','आवर','घंटा (60 मिनट)','Ghanta','Silent Letters & Words','Noun','Silent initial H (takes "an hour"): Pronounced "ow-er".','Wait for one hour before opening the sealed parcel.','सील बंद पार्सल खोलने से पहले एक घंटे तक प्रतीक्षा करें।'],
    ['Honest','ऑनेस्ट','ईमानदार / सच्चा','Eemaandaar','Silent Letters & Words','Adjective','Silent initial H (takes "an honest"): Pronounced "on-ist".','Give an honest answer even when nobody is watching.','कोई न देख रहा हो तब भी ईमानदार उत्तर दें।'],
    ['Honour','ऑनर','सम्मान / आदर','Sammaan','Silent Letters & Words','Noun','Silent initial H (takes "an honour"): Pronounced "on-er".','It was a great honour to welcome our retired teacher.','अपने सेवानिवृत्त शिक्षक का स्वागत करना हमारे लिए बड़ा सम्मान था।'],
    ['Heir','एयर','उत्तराधिकारी / वारिस','Vaaris','Silent Letters & Words','Noun','Silent initial H (takes "an heir"): Pronounced like "air".','The youngest daughter became the legal heir to the library.','सबसे छोटी बेटी पुस्तकालय की कानूनी उत्तराधिकारी बनी।'],
    ['Ghost','गोस्ट','भूत / छाया','Bhoot','Silent Letters & Words','Noun','Silent H after G: Pronounced "gohst".','Children laughed at the silly ghost mask at the fair.','मेले में बच्चे मज़ाकिया भूत वाले मुखौटे पर हँस पड़े।'],
    ['Rhyme','राइम','तुकबंदी / कविता की लय','Tukbandi','Silent Letters & Words','Noun','Silent H after R: Pronounced "rym".','Young learners remember alphabet songs quickly through simple rhyme.','छोटे बच्चे सरल तुकबंदी से वर्णमाला गीत जल्दी याद कर लेते हैं।'],
    ['Rhythm','रिदम','ताल / लय','Taal / Lay','Silent Letters & Words','Noun','Silent H after R: Pronounced "ri-thuhm".','Listen carefully to the natural stress rhythm of spoken English.','बोली जाने वाली अंग्रेज़ी की स्वाभाविक लय ध्यान से सुनें।'],
    ['Vehicle','वीइकल','वाहन / गाड़ी','Vaahan','Silent Letters & Words','Noun','Silent H in middle: Pronounced "vee-i-kuhl".','Every motor vehicle needs valid insurance and pollution papers.','हर मोटर वाहन के पास वैध बीमा और प्रदूषण कागज़ात होने चाहिए।'],
    ['Whisper','व्हिस्पर','फुसफुसाना / धीमे बोलना','Fusfusaana','Silent Letters & Words','Verb','Silent H in "wh-": Pronounced "wis-per".','Students whisper quietly inside the reading hall.','रीडिंग हॉल के अंदर छात्र धीरे से फुसफुसाकर बात करते हैं।'],
    ['Whistle','व्हिसल','सीटी / सीटी बजाना','Seeti','Silent Letters & Words','Noun','Silent H in "wh-" AND Silent T before -le: Pronounced "wis-uhl".','The referee blew the silver whistle to end the football match.','फ़ुटबॉल मैच समाप्त करने के लिए रेफ़री ने सीटी बजाई।'],
    ['Exhaust','एग्ज़ॉस्ट','थका देना / धुआँ निकास','Thaka dena','Silent Letters & Words','Verb','Silent H after X: Pronounced "ig-zawst".','Walking in midday heat can quickly exhaust travellers.','दोपहर की तेज़ धूप में चलना यात्रियों को जल्दी थका सकता है।'],
    ['Exhibit','एग्ज़िबिट','प्रदर्शित करना / प्रदर्शनी वस्तु','Pradarshit karna','Silent Letters & Words','Verb','Silent H after X: Pronounced "ig-zib-it".','Schools exhibit student science models every February.','स्कूल हर फरवरी में छात्रों के विज्ञान मॉडल प्रदर्शित करते हैं।'],
    ['Shepherd','शेपर्ड','चरवाहा / गड़रिया','Charvaaha','Silent Letters & Words','Noun','Silent H in "ph" cluster here: Pronounced "shep-erd".','The calm shepherd guided fifty sheep down the green hill.','चरवाहे ने पचास भेड़ों को हरी पहाड़ी से नीचे उतारा।'],
    ['Forehead','फ़ॉरहेड / फ़ॉरिड','माथा / ललाट','Maatha','Silent Letters & Words','Noun','Often silent H in natural "for-id" speech (or "for-hed").','Place a cool wet cloth gently on a warm forehead.','गर्म माथे पर हल्का ठंडा गीला कपड़ा रखें।'],
    ['Anchor','ऐंकर','लंगर / कार्यक्रम संचालक','Langar / Sanchaalak','Silent Letters & Words','Noun','Silent H in "ch" (/k/ sound): Pronounced "ang-ker".','The cheerful stage anchor introduced every school speaker clearly.','प्रसन्नचित्त मंच संचालक ने हर छात्र वक्ता का स्पष्ट परिचय दिया।'],
    ['Chaos','केऑस','अव्यवस्था / अराजकता','Avyavastha','Silent Letters & Words','Noun','Silent H in "ch" (/k/ sound): Pronounced "kay-os".','Traffic signals prevent chaos at busy city crossroads.','ट्रैफ़िक सिग्नल व्यस्त चौराहों पर अव्यवस्था को रोकते हैं।'],
    ['Echo','एको','गूँज / प्रतिध्वनि','Goonj','Silent Letters & Words','Noun','Silent H in "ch" (/k/ sound): Pronounced "ek-oh".','We heard a loud echo across the quiet mountain valley.','हमने शांत पहाड़ी घाटी में अपनी आवाज़ की तेज़ गूँज सुनी।'],
    ['Mechanic','मिकैनिक','मिस्त्री / यांत्रिकी कारीगर','Mistri','Silent Letters & Words','Noun','Silent H in "ch" (/k/): Pronounced "mi-kan-ik".','A skilled scooter mechanic repaired the brake cable in ten minutes.','एक कुशल मिस्त्री ने दस मिनट में स्कूटर का ब्रेक तार ठीक कर दिया।'],
    ['Monarch','मॉनार्क','सम्राट / राजा','Samraat','Silent Letters & Words','Noun','Silent H in "ch" (/k/): Pronounced "mon-erk".','The wise monarch listened fairly to villagers’ complaints.','बुद्धिमान सम्राट ने ग्रामीणों की शिकायतें निष्पक्षता से सुनीं।'],
    ['Chemistry','केमिस्ट्री','रसायन विज्ञान','Rasaayan vigyaan','Silent Letters & Words','Noun','Silent H in "ch" (/k/): Pronounced "kem-is-tree".','Practical chemistry experiments make lab classes exciting.','प्रयोगात्मक रसायन विज्ञान प्रयोगशाला कक्षाओं को रोचक बनाते हैं।'],
    ['Stomach','स्टमक','पेट / उदर','Pet','Silent Letters & Words','Noun','Silent H in "-ch" (/k/): Pronounced "stum-uhk".','Drink clean water to avoid stomach infections in monsoon.','मानसून में पेट के संक्रमण से बचने के लिए स्वच्छ पानी पिएँ।'],
    ['Scheme','स्कीम','योजना / प्रणाली','Yojana','Silent Letters & Words','Noun','Silent H in "sch-" (/sk/): Pronounced "skeem".','The village library launched a free book-lending scheme.','गाँव के पुस्तकालय ने मुफ़्त पुस्तक-उधार योजना शुरू की।'],

    // --- Silent L (16) ---
    ['Walk','वॉक','टहलना / पैदल चलना','Tahalna','Silent Letters & Words','Verb','Silent L before K: Pronounced "wawk".','We walk twenty minutes together every evening after dinner.','हम रोज़ शाम भोजन के बाद बीस मिनट साथ टहलते हैं।'],
    ['Talk','टॉक','बात करना','Baat karna','Silent Letters & Words','Verb','Silent L before K: Pronounced "tawk".','Let us talk calmly and solve the schedule clash.','आइए शांति से बात करके समय-सारणी की समस्या सुलझाएँ।'],
    ['Chalk','चॉक','खड़िया / चॉक','Khadiya','Silent Letters & Words','Noun','Silent L before K: Pronounced "chawk".','The teacher wrote clear examples on the green board with chalk.','शिक्षक ने चॉक से हरे बोर्ड पर स्पष्ट उदाहरण लिखे।'],
    ['Stalk','स्टॉक','डंठल / पौधे का तना','Danthal','Silent Letters & Words','Noun','Silent L before K: Pronounced "stawk".','Cut the hard woody stalk off the spinach bunch first.','पालक के गुच्छे से पहले सख़्त डंठल काट लें।'],
    ['Calm','काम','शांत / धैर्यवान','Shaant','Silent Letters & Words','Adjective','Silent L before M: Pronounced "kaam".','Stay calm before interviews; steady confidence helps answers flow.','साक्षात्कार से पहले शांत रहें; स्थिर आत्मविश्वास उत्तर आसान बनाता है।'],
    ['Palm','पाम','हथेली / ताड़ का पेड़','Hatheli / Taad','Silent Letters & Words','Noun','Silent L before M: Pronounced "paam".','Crush ajwain seeds in your palm before kneading dough.','आटा गूँथने से पहले हथेली में अजवाइन हल्की मसल लें।'],
    ['Balm','बाम','मरहम / आराम देने वाला लेप','Marham','Silent Letters & Words','Noun','Silent L before M: Pronounced "baam".','Apply a soothing herbal balm gently on tired shoulders.','थके कंधों पर आराम देने वाला हर्बल बाम हल्के से लगाएँ।'],
    ['Almond','आमंड','बादाम','Baadaam','Silent Letters & Words','Noun','Silent L before M: Pronounced "ah-muhnd".','Two soaked almonds in the morning boost memory focus.','सुबह दो भीगे बादाम याददाश्त और एकाग्रता बढ़ाते हैं।'],
    ['Salmon','सैमन','सैमन मछली','Saimon machhli','Silent Letters & Words','Noun','Silent L before M: Pronounced "sam-uhn".','Baked salmon is rich in healthy omega-3 fats.','बेक्ड सैमन में स्वस्थ ओमेगा-3 फ़ैट भरपूर होता है।'],
    ['Half','हाफ़','आधा (1/2)','Aadha','Silent Letters & Words','Noun','Silent L before F: Pronounced "haaf".','Please read half of the chapter today and half tomorrow.','कृपया आज आधा अध्याय पढ़ें और आधा कल।'],
    ['Calf','काफ़','गाय का बछड़ा / पिंडली','Bachhda / Pindli','Silent Letters & Words','Noun','Silent L before F: Pronounced "kaaf".','A spotted brown calf drank milk near the farm shed.','एक चितकबरे भूरे बछड़े ने बाड़े के पास दूध पिया।'],
    ['Could','कुड','सका / सकता था','Saka / Sakta tha','Silent Letters & Words','Verb','Silent L before D: Pronounced "kood".','Could you pass the dictionary on the shelf, please?','क्या आप कृपया शेल्फ़ से शब्दकोश दे सकते हैं?'],
    ['Should','शुड','चाहिए','Chaahiye','Silent Letters & Words','Verb','Silent L before D: Pronounced "shood".','You should verify spelling before submitting your essay.','निबंध जमा करने से पहले आपको वर्तनी जाँचनी चाहिए।'],
    ['Would','वुड','करता / चाहूँगा','Karta / Chaahoonga','Silent Letters & Words','Verb','Silent L before D: Pronounced "wood".','I would love a cup of hot ginger tea right now.','मैं अभी एक कप गरम अदरक वाली चाय लेना चाहूँगा।'],
    ['Yolk','योक','अंडे का पीला भाग','Ande ki zardi','Silent Letters & Words','Noun','Silent L before K: Pronounced "yohk".','Separate the golden egg yolk cleanly from the egg white.','अंडे की पीली ज़र्दी को सफ़ेद हिस्से से साफ़ अलग कर लें।'],
    ['Folk','फ़ोक','लोक / जन-सामान्य','Lok / Log','Silent Letters & Words','Noun','Silent L before K: Pronounced "fohk".','Rajasthani folk songs celebrate monsoon clouds and harvest joy.','राजस्थानी लोक गीत मानसून और फ़सल की खुशी का जश्न मनाते हैं।'],

    // --- Silent W (before r and inside wh/sw — 15) ---
    ['Write','राइट','लिखना','Likhna','Silent Letters & Words','Verb','Silent W before R: Pronounced like "right".','Write two neat English sentences daily to build speed.','गति बढ़ाने के लिए रोज़ दो साफ़ अंग्रेज़ी वाक्य लिखें।'],
    ['Wrong','रॉन्ग','गलत / अशुद्ध','Galat','Silent Letters & Words','Adjective','Silent W before R: Pronounced "rong".','Spot the wrong preposition and correct it with confidence.','गलत पूर्वसर्ग पहचानें और आत्मविश्वास से सुधारें।'],
    ['Wrap','रैप','लपेटना / पैक करना','Lapetna','Silent Letters & Words','Verb','Silent W before R: Pronounced "rap".','Wrap the delicate glass gift carefully in soft paper.','नाज़ुक काँच के उपहार को नरम कागज़ में सावधानी से लपेटें।'],
    ['Wrist','रिस्ट','कलाई','Kalaai','Silent Letters & Words','Noun','Silent W before R: Pronounced "rist".','Wear your sports watch comfortably on your left wrist.','अपनी स्पोर्ट्स घड़ी बाईं कलाई पर आराम से पहनें।'],
    ['Wrench','रेंच','पाना / मरोड़','Paana / Marod','Silent Letters & Words','Noun','Silent W before R: Pronounced "rench".','Use an adjustable wrench to tighten the loose bicycle nut.','ढीले साइकिल नट को कसने के लिए एडजस्टेबल पाना उपयोग करें।'],
    ['Wrestle','रेसल','कुश्ती लड़ना / जूझना','Kushti ladna','Silent Letters & Words','Verb','Silent W before R AND Silent T before -le: Pronounced "res-uhl".','Traditional mud wrestlers wrestle cleanly during village fairs.','गाँव के मेलों में पहलवान मिट्टी के अखाड़े में कुश्ती लड़ते हैं।'],
    ['Wrinkle','रिंकल','झुर्री / सिलवट','Jhurri / Silvat','Silent Letters & Words','Noun','Silent W before R: Pronounced "ring-kuhl".','Hang washed cotton shirts neatly to prevent deep wrinkles.','सिलवटों से बचने के लिए धुली सूती कमीज़ों को ठीक से टाँगें।'],
    ['Wreck','रेक','मलबा / तबाही / दुर्घटनाग्रस्त करना','Malba / Tabaahi','Silent Letters & Words','Noun','Silent W before R: Pronounced "rek".','Divers explored the sunken ship wreck off the coast.','गोताखोरों ने तट के पास डूबे जहाज़ के मलबे का निरीक्षण किया।'],
    ['Answer','आंसर','उत्तर / जवाब देना','Uttar','Silent Letters & Words','Noun','Silent W after S: Pronounced "aan-ser".','Give a clear and concise answer to every interview question.','साक्षात्कार के हर प्रश्न का स्पष्ट और संक्षिप्त उत्तर दें।'],
    ['Sword','सॉर्ड','तलवार','Talvaar','Silent Letters & Words','Noun','Silent W after S: Pronounced "sord".','An antique steel sword was displayed inside the museum hall.','संग्रहालय कक्ष में एक प्राचीन इस्पात तलवार प्रदर्शित की गई थी।'],
    ['Whole','होल','संपूर्ण / पूरा','Poora / Sampoorn','Silent Letters & Words','Adjective','Silent W before H + O: Pronounced like "hole".','We revised the whole grammar syllabus before Sunday’s mock test.','हमने रविवार के मॉक टेस्ट से पहले पूरा व्याकरण पाठ्यक्रम दोहराया।'],
    ['Who','हू','कौन / जो (व्यक्ति)','Kaun','Silent Letters & Words','Pronoun','Silent W before H + O: Pronounced "hoo".','Who is going to present the science project tomorrow?','कल विज्ञान प्रोजेक्ट कौन प्रस्तुत करने जा रहा है?'],
    ['Whose','हूज़','किसका / जिसका','Kiska','Silent Letters & Words','Pronoun','Silent W before H + O: Pronounced "hooz".','Whose notebook was left on the front desk?','आगे की डेस्क पर किसकी कॉपी छूट गई थी?'],
    ['Two','टू','दो (संख्या 2)','Do (2)','Silent Letters & Words','Noun','Silent W between T and O: Pronounced like "too".','Mix two spoons of honey into lukewarm lemon water.','गुनगुने नींबू पानी में दो चम्मच शहद मिलाएँ।'],
    ['Awry','अराई','गड़बड़ / टेढ़ा / बेतरतीब','Gadbad / Tedha','Silent Letters & Words','Adverb','Silent W in middle: Pronounced "uh-rye".','Our weekend picnic plan went slightly awry when rain arrived early.','जल्दी बारिश आने से हमारी सप्ताहांत पिकनिक योजना थोड़ी गड़बड़ हो गई।'],

    // --- Silent G & Silent GH (20) ---
    ['Sign','साइन','हस्ताक्षर / संकेत चिह्न','Hastaakshar / Sanket','Silent Letters & Words','Noun','Silent G before N: Pronounced "syn".','Please sign neatly at the bottom right of the application form.','कृपया आवेदन पत्र के नीचे दाईं ओर साफ़ हस्ताक्षर करें।'],
    ['Design','डिज़ाइन','रूपरेखा / नक्शा बनाना','Rooprekha','Silent Letters & Words','Noun','Silent G before N: Pronounced "di-zyn".','Clean graphic design makes study infographics easier to understand.','साफ़ ग्राफ़िक डिज़ाइन अध्ययन इन्फ़ोग्राफ़िक्स को समझना आसान बनाता है।'],
    ['Foreign','फ़ॉरेन / फ़ॉरिन','विदेशी / बाहरी','Videshi','Silent Letters & Words','Adjective','Silent G before N: Pronounced "for-uhn".','Learning a foreign language opens global career doors.','एक विदेशी भाषा सीखने से वैश्विक करियर के द्वार खुलते हैं।'],
    ['Reign','रेन','शासनकाल / राज करना','Shaasankaal','Silent Letters & Words','Noun','Silent G before N: Pronounced like "rain".','Many roads and wells were built during Queen Ahilyabai’s reign.','महारानी अहिल्याबाई के शासनकाल में अनेक सड़कें व कुएँ बनवाए गए।'],
    ['Resign','रिज़ाइन','त्यागपत्र / इस्तीफ़ा देना','Isteefa dena','Silent Letters & Words','Verb','Silent G before N: Pronounced "ri-zyn".','He decided to resign respectfully after ten years of service.','दस वर्ष की सेवा के बाद उन्होंने सम्मानपूर्वक इस्तीफ़ा देने का निर्णय लिया।'],
    ['Assign','असाइन','सौंपना / कार्य देना','Saumpna','Silent Letters & Words','Verb','Silent G before N: Pronounced "uh-syn".','Teachers assign short daily tasks for steady revision.','नियमित पुनरावृत्ति के लिए शिक्षक रोज़ छोटे कार्य सौंपते हैं।'],
    ['Campaign','कैम्पेन','अभियान / मुहिम','Abhiyaan','Silent Letters & Words','Noun','Silent G before N: Pronounced "kam-payn".','Students ran a clean-campus campaign across every block.','छात्रों ने हर ब्लॉक में स्वच्छ-परिसर अभियान चलाया।'],
    ['Gnome','नोम','बौना / उद्यान की छोटी मूर्ति','Bauna moorti','Silent Letters & Words','Noun','Silent initial G before N: Pronounced "nohm".','A painted clay gnome stood near the flowerpots.','फूलों के गमलों के पास मिट्टी की एक छोटी रंगीन मूर्ति रखी थी।'],
    ['Gnaw','नॉ','कुतरना (चूहे आदि द्वारा)','Kutarna','Silent Letters & Words','Verb','Silent initial G before N: Pronounced "naw".','Rats gnaw through cardboard boxes if food is left open.','खाना खुला छोड़ने पर चूहे गत्ते के डिब्बों को कुतर देते हैं।'],
    ['Cologne','कलोन','सुगंधित इत्र / कोलोन','Sugandhit itra','Silent Letters & Words','Noun','Silent G before N + silent E: Pronounced "kuh-lohn".','Apply a mild drop of cologne lightly on shirt cuffs.','कमीज़ की बांह पर हल्के से कोलोन की एक बूंद लगाएँ।'],
    ['Phlegm','फ़्लेम','बलगम / कफ़','Balgam','Silent Letters & Words','Noun','Silent G before M: Pronounced "flem".','Warm saline gargles help clear morning throat phlegm.','गर्म नमक वाले पानी के गरारे सुबह गले का बलगम साफ़ करते हैं।'],
    ['Height','हाइट','ऊँचाई / कद','Oonchaai','Silent Letters & Words','Noun','Silent GH: Pronounced "hyt".','Measure the room’s ceiling height accurately before ordering curtains.','पर्दे मँगवाने से पहले कमरे की छत की ऊँचाई सही नाप लें।'],
    ['Weight','वेट','वज़न / भार','Vazan','Silent Letters & Words','Noun','Silent GH: Pronounced like "wait".','Check the luggage weight before heading to the airport counter.','एयरपोर्ट काउंटर जाने से पहले सामान का वज़न जाँच लें।'],
    ['Eight','एट','आठ (संख्या 8)','Aath (8)','Silent Letters & Words','Noun','Silent GH: Pronounced like "ate".','Our morning study session starts sharply at eight o’clock.','हमारा सुबह का अध्ययन सत्र ठीक आठ बजे शुरू होता है।'],
    ['Daughter','डॉटर','बेटी / पुत्री','Beti','Silent Letters & Words','Noun','Silent GH: Pronounced "daw-ter".','Their elder daughter qualified for the national scholarship exam.','उनकी बड़ी बेटी ने राष्ट्रीय छात्रवृत्ति परीक्षा उत्तीर्ण की।'],
    ['Caught','कॉट','पकड़ा / पकड़ा गया (catch का V2/V3)','Pakda','Silent Letters & Words','Verb','Silent GH: Pronounced "kawt".','The goalkeeper caught the fast ball effortlessly.','गोलकीपर ने तेज़ गेंद को आसानी से पकड़ लिया।'],
    ['Thought','थॉट','विचार / सोचा (think का V2/V3)','Vichaar / Socha','Silent Letters & Words','Noun','Silent GH: Pronounced "thawt".','A kind thought leads naturally to helpful action.','एक दयालु विचार स्वाभाविक रूप से मददगार कार्य की ओर ले जाता है।'],
    ['Through','थ्रू','के माध्यम से / आर-पार','Ke maadhyam se','Silent Letters & Words','Preposition','Silent GH: Pronounced like "threw".','The cool breeze came through the open balcony window.','खुली बालकनी खिड़की से ठंडी हवा अंदर आई।'],
    ['Though','दो','यद्यपि / हालांकि','Haalaanki','Silent Letters & Words','Conjunction','Silent GH: Pronounced "thoh".','We continued revising, though the lights flickered briefly.','बिजली थोड़ी देर झिलमिलाने पर भी हमने दोहराव जारी रखा।'],
    ['Dough','डो','गूँथा हुआ आटा','Goontha aata','Silent Letters & Words','Noun','Silent GH: Pronounced "doh".','Cover the resting chapati dough with a damp muslin cloth.','रखे हुए आटे को नम सूती कपड़े से ढककर रखें।'],

    // --- Silent N (after m — 6) ---
    ['Autumn','ऑटम','शरद ऋतु / पतझड़','Sharad ritu','Silent Letters & Words','Noun','Silent N after M: Pronounced "aw-tuhm".','Crisp yellow leaves fall across garden paths during autumn.','शरद ऋतु में बगीचे के रास्तों पर पीले पत्ते गिरते हैं।'],
    ['Column','कॉलम','स्तंभ / खंभा / तालिका का खाना','Stambh / Khaana','Silent Letters & Words','Noun','Silent N after M: Pronounced "kol-uhm".','Read the second column of the verb forms table carefully.','क्रिया रूप तालिका का दूसरा कॉलम ध्यान से पढ़ें।'],
    ['Hymn','हिम','भजन / स्तुति गीत','Bhajan / Stuti','Silent Letters & Words','Noun','Silent N after M: Pronounced like "him".','The choir sang a peaceful morning hymn at sunrise.','सूर्योदय के समय समूह ने शांत सुबह का स्तुति गीत गाया।'],
    ['Condemn','कन्डेम','निंदा करना / दोषी ठहराना','Ninda karna','Silent Letters & Words','Verb','Silent N after M: Pronounced "kuhn-dem".','Good citizens strongly condemn unfair corruption.','सचेत नागरिक अनुचित भ्रष्टाचार की कड़ी निंदा करते हैं।'],
    ['Solemn','सॉलम','गंभीर / पवित्र / निष्ठापूर्ण','Gambheer','Silent Letters & Words','Adjective','Silent N after M: Pronounced "sol-uhm".','Graduates took a solemn oath to serve society honestly.','स्नातकों ने समाज की ईमानदारी से सेवा करने की गंभीर शपथ ली।'],
    ['Damn','डैम','धित्कार / सख़्त निंदा','Ninda / Dhitkaar','Silent Letters & Words','Verb','Silent N after M: Pronounced "dam".','Critics gave faint praise instead of a clear review.','समीक्षकों ने स्पष्ट समीक्षा के बजाय हल्की प्रशंसा की।'],

    // --- Silent T (18) ---
    ['Listen','लिसन','सुनना (ध्यान से)','Sunna','Silent Letters & Words','Verb','Silent T after S: Pronounced "lis-uhn".','Listen closely to both English and Hindi pronunciations.','अंग्रेज़ी और हिंदी दोनों उच्चारण ध्यान से सुनें।'],
    ['Castle','कासल','किला / दुर्ग','Kila / Durg','Silent Letters & Words','Noun','Silent T before -le: Pronounced "kaa-suhl".','The hilltop stone castle overlooks the entire valley.','पहाड़ी के ऊपर बना पत्थर का किला पूरी घाटी पर नज़र रखता है।'],
    ['Fasten','फ़ासन','बाँधना / कसना (बेल्ट आदि)','Baandhna / Kasna','Silent Letters & Words','Verb','Silent T before -en: Pronounced "faa-suhn".','Please fasten your seat belt before the train or flight departs.','यात्रा शुरू होने से पहले कृपया अपनी सीट बेल्ट बाँध लें।'],
    ['Hasten','हेसन','जल्दी करना / तेज़ी दिखाना','Jaldi karna','Silent Letters & Words','Verb','Silent T before -en: Pronounced "hay-suhn".','Let us hasten home before dark clouds bring rain.','काले बादल बारिश लाएँ उससे पहले घर जल्दी चलें।'],
    ['Soften','सॉफ़न','नरम करना / कोमल बनाना','Naram karna','Silent Letters & Words','Verb','Silent T before -en: Pronounced "sof-uhn".','Warm butter will soften easily within ten minutes.','गरम कमरे में मक्खन दस मिनट में आसानी से नरम हो जाएगा।'],
    ['Often','ऑफ़न','अक्सर / प्रायः','Aksar','Silent Letters & Words','Adverb','Silent T (standard pronunciation "of-uhn"; "of-ten" is also heard).','How often do you revise your flashcards each week?','आप हर सप्ताह अपने फ़्लैशकार्ड कितनी बार दोहराते हैं?'],
    ['Nestle','नेसल','सुकून से बैठना / बसना','Sukoon se baithna','Silent Letters & Words','Verb','Silent T before -le: Pronounced "nes-uhl".','Small hill villages nestle quietly among green pine trees.','छोटे पहाड़ी गाँव हरे देवदार पेड़ों के बीच शांति से बसे होते हैं।'],
    ['Rustle','रसल','सरसराहट (पत्तों या कागज़ की)','Sarsaraahat','Silent Letters & Words','Verb','Silent T before -le: Pronounced "rus-uhl".','Dry leaves rustle gently whenever the evening breeze blows.','शाम की हवा चलने पर सूखे पत्ते धीरे से सरसराते हैं।'],
    ['Christmas','क्रिसमस','क्रिसमस पर्व','Christmas','Silent Letters & Words','Noun','Silent T in -stm-: Pronounced "kris-muhs".','December brings joyful winter holidays and Christmas lights.','दिसंबर सर्दियों की छुट्टियाँ और क्रिसमस की रोशनी लाता है।'],
    ['Ballet','बैले','शास्त्रीय बैले नृत्य','Ballet nritya','Silent Letters & Words','Noun','Silent final T (French origin): Pronounced "bal-ay".','Classical ballet dancers train for years in balance and grace.','शास्त्रीय बैले नर्तक संतुलन और लय के लिए वर्षों अभ्यास करते हैं।'],
    ['Buffet','बुफ़े / बफ़े','बुफ़े भोजन व्यवस्था','Bufe bhojan','Silent Letters & Words','Noun','Silent final T (French origin): Pronounced "buh-fay".','The wedding lunch offered a clean vegetarian buffet spread.','विवाह के दोपहर भोजन में शाकाहारी बुफ़े की सुंदर व्यवस्था थी।'],
    ['Gourmet','गुर्मे','उत्तम पाककला / स्वादिष्ट भोजन संबंधी','Uttam swaadisht','Silent Letters & Words','Adjective','Silent final T: Pronounced "goor-may".','Visitors enjoyed gourmet Indian spices at the food festival.','आगंतुकों ने फ़ूड फ़ेस्टिवल में उत्तम भारतीय मसालों का आनंद लिया।'],
    ['Debut','डेब्यू','प्रथम मंच प्रवेश / शुरुआत','Pratham pravesh','Silent Letters & Words','Noun','Silent final T: Pronounced "day-byoo".','The young author made an impressive debut with her short story book.','युवा लेखिका ने अपनी कहानी-पुस्तक से शानदार शुरुआत की।'],
    ['Depot','डीपो','डिपो / भंडार-गृह / बस अड्डा','Dipoo / Adda','Silent Letters & Words','Noun','Silent final T: Pronounced "dep-oh / dee-poh".','City buses park neatly inside the central bus depot at night.','रात में शहर की बसें केंद्रीय बस डिपो में खड़ी होती हैं।'],
    ['Mortgage','मॉर्गेज','गिरवी / बंधक ऋण','Girvi / Bandhak','Silent Letters & Words','Noun','Silent T in middle: Pronounced "mor-gij".','Compare bank interest rates carefully before taking a home mortgage.','गृह ऋण लेने से पहले बैंकों की ब्याज दरों की तुलना अवश्य करें।'],
    ['Bristle','ब्रिसल','कड़ा बाल / ब्रश का रेशा','Kada resha','Silent Letters & Words','Noun','Silent T before -le: Pronounced "bris-uhl".','Choose a toothbrush with soft bristles for healthy gums.','स्वस्थ मसूड़ों के लिए नरम रेशों वाला टूथब्रश चुनें।'],
    ['Glisten','ग्लिसन','चमकना / झिलमिलाना','Chamakna','Silent Letters & Words','Verb','Silent T after S: Pronounced "glis-uhn".','Raindrops glisten brightly on green leaves after a shower.','बारिश के बाद हरी पत्तियों पर पानी की बूँदें चमकती हैं।'],
    ['Moisten','मॉइसन','हल्का गीला / नम करना','Nam karna','Silent Letters & Words','Verb','Silent T after S: Pronounced "moi-suhn".','Moisten the sponge slightly before wiping the blackboard.','ब्लैकबोर्ड पोंछने से पहले स्पंज को हल्का गीला कर लें।'],

    // --- Silent P (10) ---
    ['Psychology','साइकॉलजी','मनोविज्ञान','Manovigyaan','Silent Letters & Words','Noun','Silent P before S: Pronounced "sy-kol-uh-jee".','Studying educational psychology helps teachers understand student motivation.','शैक्षिक मनोविज्ञान से शिक्षकों को विद्यार्थियों की प्रेरणा समझने में मदद मिलती है।'],
    ['Psychiatrist','साइकाइट्रिस्ट','मनोचिकित्सक','Manochikitsak','Silent Letters & Words','Noun','Silent P before S: Pronounced "sy-ky-uh-trist".','A qualified psychiatrist guides patients gently toward mental well-being.','एक योग्य मनोचिकित्सक मानसिक स्वास्थ्य की ओर मार्गदर्शन करते हैं।'],
    ['Pneumonia','न्यूमोनिया','निमोनिया (फेफड़ों का संक्रमण)','Nimoniya','Silent Letters & Words','Noun','Silent P before N: Pronounced "nyoo-moh-nyuh".','Early medical check-ups prevent chest cold from turning into pneumonia.','समय पर जांच छाती की ठंड को निमोनिया बनने से रोकती है।'],
    ['Psalm','साम','भजन / पवित्र गीत','Pavitra bhajan','Silent Letters & Words','Noun','Silent P before S AND Silent L: Pronounced "saam".','The assembly ended calmly with an inspiring peace psalm.','सभा शांतिपूर्ण रूप से एक प्रेरक प्रार्थना गीत के साथ समाप्त हुई।'],
    ['Pseudonym','स्यूडोनिम','उपनाम / छद्म नाम','Upnaam','Silent Letters & Words','Noun','Silent P before S: Pronounced "syoo-duh-nim".','Many nineteenth-century authors published novels under a pseudonym.','उन्नीसवीं सदी के कई लेखकों ने छद्म नाम से उपन्यास प्रकाशित किए।'],
    ['Receipt','रिसीट','रसीद / प्राप्ति पत्र','Raseed','Silent Letters & Words','Noun','Silent P between I and T: Pronounced "ri-seet".','Always keep the payment receipt safely after buying electronics.','इलेक्ट्रॉनिक सामान खरीदने के बाद भुगतान रसीद हमेशा संभालकर रखें।'],
    ['Cupboard','कबर्ड','अलमारी','Almaari','Silent Letters & Words','Noun','Silent P in "cup-board": Pronounced "kub-erd".','Keep folded woollen blankets inside the upper wooden cupboard.','तह किए हुए ऊनी कंबल ऊपर वाली लकड़ी की अलमारी में रखें।'],
    ['Raspberry','राज़बेरी','रसभरी फल','Rasbhari','Silent Letters & Words','Noun','Silent P in middle: Pronounced "raaz-be-ree".','Fresh raspberry jam tastes tangy on warm breakfast toast.','गरम टोस्ट पर ताज़ा रसभरी जैम खट्टा-मीठा लगता है।'],
    ['Corps','कॉर','सैन्य दल / विशेष समूह','Sainya dal','Silent Letters & Words','Noun','Silent P and Silent S at end: Pronounced "kor".','Cadets from the National Cadet Corps marched smartly on Republic Day.','गणतंत्र दिवस पर एनसीसी कैडेटों ने शानदार मार्च किया।'],
    ['Coup','कू','तख़्तापलट / अचानक बड़ी सफलता','Takhtaapalat','Silent Letters & Words','Noun','Silent final P: Pronounced "koo".','Securing the city contract was a major business coup for the team.','शहर का अनुबंध पाना टीम के लिए एक बड़ी व्यावसायिक सफलता थी।'],

    // --- Silent C (12) ---
    ['Science','साइंस','विज्ञान','Vigyaan','Silent Letters & Words','Noun','Silent C after S: Pronounced "sy-uhns".','Curiosity and careful observation form the foundation of science.','जिज्ञासा और सूक्ष्म अवलोकन विज्ञान की नींव हैं।'],
    ['Scissors','सिज़र्ज़','कैंची','Kainchi','Silent Letters & Words','Noun','Silent C after S (always plural): Pronounced "siz-erz".','Use blunt safety scissors for children’s paper craft activities.','बच्चों की कागज़ कला गतिविधियों के लिए सुरक्षित गोल सिरे वाली कैंची दें।'],
    ['Scene','सीन','दृश्य / नज़ारा','Drishya','Silent Letters & Words','Noun','Silent C after S: Pronounced like "seen".','The sunrise scene over the calm lake looked unforgettable.','शांत झील के ऊपर सूर्योदय का दृश्य अविस्मरणीय था।'],
    ['Scent','सेंट','सुगंध / खुशबू / गंध','Sugandh','Silent Letters & Words','Noun','Silent C after S: Pronounced like "sent".','Jasmine blossoms fill the evening courtyard with sweet scent.','चमेली के फूल शाम को आँगन में मीठी सुगंध भर देते हैं।'],
    ['Muscle','मसल','मांसपेशी / पट्ठा','Maanspeshi','Silent Letters & Words','Noun','Silent C after S: Pronounced "mus-uhl".','Regular stretching and protein keep every body muscle strong.','नियमित स्ट्रेचिंग और प्रोटीन शरीर की हर मांसपेशी को मज़बूत रखते हैं।'],
    ['Ascend','असेंड','ऊपर चढ़ना / आरोहण करना','Oopar chadhna','Silent Letters & Words','Verb','Silent C after S: Pronounced "uh-send".','Hikers ascend the stone trail slowly before sunrise.','पर्वतारोही सूर्योदय से पहले पत्थर के रास्ते पर धीरे-धीरे ऊपर चढ़ते हैं।'],
    ['Descend','डिसेंड','नीचे उतरना','Neeche utarna','Silent Letters & Words','Verb','Silent C after S: Pronounced "di-send".','Passengers descend the staircase safely once the train halts.','ट्रेन रुकने के बाद यात्री सुरक्षित रूप से सीढ़ियों से नीचे उतरते हैं।'],
    ['Conscience','कॉन्शंस','अंतरात्मा / विवेक','Antaraatma','Silent Letters & Words','Noun','Silent C after S: Pronounced "kon-shuhns".','A clear conscience brings peaceful sleep every night.','साफ़ अंतरात्मा हर रात शांतिपूर्ण नींद लाती है।'],
    ['Conscious','कॉन्शस','सचेत / होश में / जागरूक','Sachet / Jaagrook','Silent Letters & Words','Adjective','Silent C after S: Pronounced "kon-shuhs".','Stay conscious of subject–verb agreement while writing essays.','निबंध लिखते समय कर्ता–क्रिया अन्विति के प्रति सचेत रहें।'],
    ['Fascinate','फ़ैसिनेट','मोहित / आकर्षित करना','Mohit karna','Silent Letters & Words','Verb','Silent C after S: Pronounced "fas-i-nayt".','Night sky constellations never fail to fascinate young learners.','रात के आकाश के नक्षत्र हमेशा युवा विद्यार्थियों को आकर्षित करते हैं।'],
    ['Crescent','क्रेसेंट','अर्धचंद्राकार / दूज का चाँद','Ardhachandra','Silent Letters & Words','Noun','Silent C after S: Pronounced "kres-uhnt".','A bright crescent moon appeared above the rooftops at dusk.','शाम ढलते ही छतों के ऊपर चमकता अर्धचंद्र दिखाई दिया।'],
    ['Indict','इनडाइट','अभियोग लगाना / दोषी ठहराना','Abhiyog lagaana','Silent Letters & Words','Verb','Silent C before T: Pronounced "in-dyt".','Prosecutors must gather clear proof before they indict anyone.','अभियोग लगाने से पहले वकीलों को स्पष्ट प्रमाण जुटाने होते हैं।'],

    // --- Silent D (10) ---
    ['Wednesday','वेन्ज़डे','बुधवार','Budhvaar','Silent Letters & Words','Noun','Silent D (after n): Pronounced "wenz-day".','Weekly grammar mock tests are held every Wednesday afternoon.','साप्ताहिक व्याकरण मॉक टेस्ट हर बुधवार दोपहर आयोजित होते हैं।'],
    ['Sandwich','सैंडविच / सैन्विच','सैंडविच','Sandwich','Silent Letters & Words','Noun','Silent D in natural speech: Pronounced "san-wich".','Pack a fresh cucumber and mint chutney sandwich for the journey.','यात्रा के लिए ताज़ा खीरा व पुदीना चटनी सैंडविच पैक करें।'],
    ['Handkerchief','हैंग्करचिफ़','रूमाल','Rumaal','Silent Letters & Words','Noun','Silent D before K: Pronounced "hang-ker-chif".','Carry a clean cotton handkerchief inside your pocket daily.','रोज़ अपनी जेब में एक साफ़ सूती रूमाल रखें।'],
    ['Edge','एज','किनारा / धार','Kinaara / Dhaar','Silent Letters & Words','Noun','Silent D before G: Pronounced "ej".','Do not place glass tumblers right on the table edge.','काँच के गिलास मेज़ के बिल्कुल किनारे पर न रखें।'],
    ['Bridge','ब्रिज','पुल / सेतु','Pul / Setu','Silent Letters & Words','Noun','Silent D before G: Pronounced "brij".','The new steel bridge cut travel time between both towns in half.','नए स्टील पुल ने दोनों शहरों के बीच यात्रा का समय आधा कर दिया।'],
    ['Badge','बैज','बिल्ला / पहचान चिह्न','Billa / Pehchaan','Silent Letters & Words','Noun','Silent D before G: Pronounced "baj".','Every school monitor wears a blue volunteer badge cleanly.','हर स्कूल मॉनिटर नीला स्वयंसेवक बैज पहनता है।'],
    ['Judge','जज','न्यायाधीश / परखना','Nyaayaadheesh','Silent Letters & Words','Noun','Silent D before G: Pronounced "juj".','Never judge a student’s potential by one difficult test alone.','केवल एक कठिन परीक्षा से कभी किसी छात्र की क्षमता का आकलन न करें।'],
    ['Pledge','प्लेज','शपथ / प्रतिज्ञा','Shapath / Pratigya','Silent Letters & Words','Noun','Silent D before G: Pronounced "plej".','Students took a green pledge to plant five saplings this monsoon.','छात्रों ने इस मानसून में पाँच पौधे लगाने की हरित प्रतिज्ञा ली।'],
    ['Handsome','हैंडसम / हैंसम','सुंदर / आकर्षक / उदार','Sundar / Aakarshak','Silent Letters & Words','Adjective','Silent D in natural speech: Pronounced "han-suhm".','The library received a handsome donation of bilingual reference books.','पुस्तकालय को द्विभाषी संदर्भ पुस्तकों का अच्छा दान प्राप्त हुआ।'],
    ['Grudge','ग्रज','द्वेष / मनमुटाव','Dwesh / Manmutaav','Silent Letters & Words','Noun','Silent D before G: Pronounced "gruj".','Let go of old grudges; peaceful teamwork helps everyone grow.','पुराने मनमुटाव भुला दें; शांत टीमवर्क से सबकी उन्नति होती है।'],

    // --- Silent U (after g — 13) ---
    ['Guess','गेस','अनुमान लगाना','Anumaan lagaana','Silent Letters & Words','Verb','Silent U after G: Pronounced "ges".','Try to guess the word’s meaning from sentence context before checking.','जाँचने से पहले वाक्य के संदर्भ से शब्द का अर्थ अनुमान लगाने की कोशिश करें।'],
    ['Guest','गेस्ट','मेहमान / अतिथि','Mehmaan / Atithi','Silent Letters & Words','Noun','Silent U after G: Pronounced "gest".','Warm cardamom tea was served promptly to every guest.','हर मेहमान को तुरंत गरम इलायची चाय परोसी गई।'],
    ['Guard','गार्ड','रक्षक / चौकीदार / रक्षा करना','Rakshak / Chaukidaar','Silent Letters & Words','Noun','Silent U after G: Pronounced "gaard".','The friendly security guard checks visitor passes at the main gate.','मुख्य द्वार पर सुरक्षा गार्ड आगंतुक पास की जाँच करता है।'],
    ['Guide','गाइड','मार्गदर्शक / राह दिखाना','Maargdarshak','Silent Letters & Words','Noun','Silent U after G: Pronounced "gyd".','This step-by-step syllabus guide helps self-learners stay on track.','यह चरणबद्ध पाठ्यक्रम मार्गदर्शिका स्वयं सीखने वालों की मदद करती है।'],
    ['Guitar','गिटार','गिटार वाद्य यंत्र','Gitaar','Silent Letters & Words','Noun','Silent U after G: Pronounced "gi-taar".','Soft acoustic guitar chords help maintain focus during reading.','कोमल एकॉस्टिक गिटार की तान पढ़ाई के समय एकाग्रता बनाए रखती है।'],
    ['Guilt','गिल्ट','अपराधबोध / दोष','Aparaadhbodh','Silent Letters & Words','Noun','Silent U after G: Pronounced "gilt".','Apologising honestly removes unnecessary guilt quickly.','ईमानदारी से माफ़ी माँग लेने से अनावश्यक अपराधबोध दूर हो जाता है।'],
    ['Biscuit','बिस्किट','बिस्कुट','Biskut','Silent Letters & Words','Noun','Silent U in -ui-: Pronounced "bis-kit".','Enjoy two crisp cumin biscuits with afternoon masala tea.','दोपहर की मसाला चाय के साथ दो कुरकुरे जीरा बिस्कुट का आनंद लें।'],
    ['Build','बिल्ड','निर्माण करना / बनाना','Nirmaan karna','Silent Letters & Words','Verb','Silent U in -ui-: Pronounced "bild".','Practice builds real fluency step by step.','नियमित अभ्यास धीरे-धीरे वास्तविक धाराप्रवाह क्षमता का निर्माण करता है।'],
    ['Circuit','सर्किट','विद्युत परिपथ / चक्कर','Vidyut paripath','Silent Letters & Words','Noun','Silent U in -ui-: Pronounced "sur-kit".','Always switch off main power before checking a home electric circuit.','घर के विद्युत परिपथ की जाँच से पहले मुख्य बिजली बंद कर दें।'],
    ['Disguise','डिस्गाइज़','भेष बदलना / छद्मवेश','Bhesh badalna','Silent Letters & Words','Noun','Silent U after G: Pronounced "dis-gyz".','Kindness in difficulty is often a blessing in disguise.','कठिनाई में मिली सीख अक्सर छिपे हुए वरदान जैसी होती है।'],
    ['League','लीग','संघ / खेल श्रेणी / दल','Sangh / Dal','Silent Letters & Words','Noun','Silent U and E in -gue: Pronounced "leeg".','Eight school cricket teams joined the annual city youth league.','आठ स्कूल क्रिकेट टीमों ने वार्षिक शहर युवा लीग में भाग लिया।'],
    ['Tongue','टंग','जीभ / भाषा','Jeebh / Bhaasha','Silent Letters & Words','Noun','Silent U and E in -gue: Pronounced "tung".','Practise tongue-twisters slowly to sharpen English consonant clarity.','अंग्रेज़ी व्यंजन स्पष्ट करने के लिए टंग-ट्विस्टर धीरे-धीरे बोलें।'],
    ['Dialogue','डायलॉग','संवाद / बातचीत','Samvaad','Silent Letters & Words','Noun','Silent U and E in -gue: Pronounced "dy-uh-log".','Practise real-life dialogue roles in the Language Studio tab.','Language Studio टैब में वास्तविक जीवन के संवादों का अभ्यास करें।'],

    // --- Silent S, A, I, CH & Special Tricky Silent Letters (14) ---
    ['Island','आइलैंड','द्वीप / टापू','Dweep / Taapoo','Silent Letters & Words','Noun','Silent S before L: Pronounced "eye-land", NEVER "is-land".','Andaman and Nicobar Islands are famous for turquoise blue seas.','अंडमान और निकोबार द्वीप नीले समुद्र के लिए प्रसिद्ध हैं।'],
    ['Isle','आइल','छोटा द्वीप','Chhota dweep','Silent Letters & Words','Noun','Silent S before L: Pronounced like "aisle / I’ll".','A small rocky isle stood two kilometres off the western coast.','पश्चिमी तट से दो किलोमीटर दूर एक छोटा चट्टानी द्वीप स्थित था।'],
    ['Aisle','आइल','सीटों के बीच का रास्ता','Bech ka raasta','Silent Letters & Words','Noun','Silent initial A and Silent S: Pronounced "eye-l".','Please keep bags off the train aisle so passengers can walk easily.','कृपया ट्रेन के बीच के रास्ते में बैग न रखें ताकि यात्री चल सकें।'],
    ['Debris','डेब्री / डेब्रिस','मलबा / टूटे अवशेष','Malba','Silent Letters & Words','Noun','Silent final S (French origin): Pronounced "deb-ree".','Volunteers cleared fallen storm debris from the school courtyard.','स्वयंसेवकों ने स्कूल आँगन से तूफ़ान में गिरा मलबा साफ़ किया।'],
    ['Chassis','शैसी','गाड़ी का ढाँचा / चेसिस','Dhaancha','Silent Letters & Words','Noun','Silent middle/final S: Pronounced "shas-ee".','Engineers inspect the steel bus chassis for rust and alignment.','इंजीनियर बस के स्टील चेसिस की मजबूती जाँचते हैं।'],
    ['Basically','बेसिकली','मूल रूप से / बुनियादी तौर पर','Mool roop se','Silent Letters & Words','Adverb','Silent A in -ally: Pronounced "bay-sik-lee" (3 syllables).','English sentence order is basically Subject + Verb + Object.','अंग्रेज़ी वाक्य क्रम मूल रूप से Subject + Verb + Object होता है।'],
    ['Logically','लॉजिकली','तर्कसंगत रूप से','Tarksangat roop se','Silent Letters & Words','Adverb','Silent A in -ally: Pronounced "loj-ik-lee".','Explain each paragraph logically with clear linking words.','स्पष्ट जोड़ने वाले शब्दों के साथ हर अनुच्छेद तर्कसंगत रूप से समझाएँ।'],
    ['Physically','फ़िज़िकली','शारीरिक रूप से','Shaareerik roop se','Silent Letters & Words','Adverb','Silent A in -ally: Pronounced "fiz-ik-lee".','Daily outdoor games keep students physically active and energetic.','रोज़ाना बाहरी खेल छात्रों को शारीरिक रूप से सक्रिय और ऊर्जावान रखते हैं।'],
    ['Business','बिज़नेस','व्यवसाय / व्यापार / कामकाज','Vyavasaay','Silent Letters & Words','Noun','Silent I after S: Pronounced "biz-nuhs" (2 syllables).','Always write polite emails in formal business communication.','औपचारिक व्यावसायिक संवाद में हमेशा विनम्र ईमेल लिखें।'],
    ['Parliament','पार्लिमेंट','संसद','Sansad','Silent Letters & Words','Noun','Silent second A in "-ia-": Pronounced "paar-luh-muhnt".','The Parliament of India meets at Sansad Bhavan in New Delhi.','भारत की संसद नई दिल्ली स्थित संसद भवन में बैठती है।'],
    ['Chocolate','चॉकलेट / चॉकलिट','चॉकलेट','Chocolate','Silent Letters & Words','Noun','Silent middle O in natural speech: Pronounced "chok-lit".','Share a small bar of dark chocolate after finishing homework.','होमवर्क पूरा करने के बाद डार्क चॉकलेट का एक छोटा टुकड़ा बाँटकर खाएँ।'],
    ['Yacht','यॉट','पाल वाली नाव / नौका','Naav / Yot','Silent Letters & Words','Noun','Silent CH: Pronounced "yot".','A white sailing yacht glided smoothly across the harbour bay.','बंदरगाह की खाड़ी में एक सफ़ेद पाल वाली नौका सहजता से तैर रही थी।'],
    ['Wednesday Evening','वेन्ज़डे ईवनिंग','बुधवार शाम','Budhvaar shaam','Silent Letters & Words','Noun','Silent D in Wednesday + silent E at end of evening.','Our spoken English club gathers every Wednesday evening.','हमारा स्पोकन अंग्रेज़ी क्लब हर बुधवार शाम मिलता है।'],
    ['Colonel','कॅर्नल','कर्नल (सैन्य पद)','Karnal','Silent Letters & Words','Noun','Unusual historical spelling (pronounced "ker-nuhl").','The retired army colonel spoke inspiringly about discipline.','सेवानिवृत्त कर्नल ने अनुशासन के बारे में प्रेरणादायक बात कही।']
  ];

  function buildSilentRuleReason(word, usageEn) {
    const u = String(usageEn || '');
    const lw = String(word || '').toLowerCase();
    if (/Silent K before N/i.test(u) || lw.startsWith('kn')) {
      return {
        ruleEn: 'Silent K Rule: When "kn-" starts a word, the letter K is completely silent and pronunciation begins with /n/.',
        ruleHi: 'नियम (Silent K): जब शब्द की शुरुआत "kn-" से होती है, तो K पूरी तरह मूक रहता है और उच्चारण "न" से शुरू होता है।',
        reasonEn: 'Reason: In Old English both /k/ and /n/ were spoken, but over centuries the /k/ sound dropped while the spelling stayed "kn-".',
        reasonHi: 'कारण: पुरानी अंग्रेज़ी में दोनों ध्वनियाँ बोली जाती थीं, पर समय के साथ बोलचाल में "क" हट गया और वर्तनी वही बनी रही।'
      };
    }
    if (/Silent B after M/i.test(u)) {
      return {
        ruleEn: 'Silent B Rule: The letter "b" after "m" at the end of a root word (-mb) is silent.',
        ruleHi: 'नियम (Silent B): मूल शब्द के अंत में "m" के ठीक बाद आने वाला "b" (-mb) हमेशा मूक रहता है।',
        reasonEn: 'Reason: Keeping lips closed after /m/ naturally drops the final /b/ release in modern English speech.',
        reasonHi: 'कारण: "म" बोलने के बाद होंठ बंद रहने से अंत में "ब" की ध्वनि स्वाभाविक रूप से लुप्त हो जाती है।'
      };
    }
    if (/Silent B before T/i.test(u)) {
      return {
        ruleEn: 'Silent B Rule: The letter "b" placed directly before "t" (-bt) is silent (doubt, debt, subtle).',
        ruleHi: 'नियम (Silent B): "t" से ठीक पहले आने वाला "b" (जैसे doubt, debt, subtle) मूक रहता है।',
        reasonEn: 'Reason: Renaissance scholars re-inserted Latin "b" into spelling even though speakers only pronounced /t/.',
        reasonHi: 'कारण: लैटिन मूल दिखाने के लिए वर्तनी में "b" जोड़ा गया, लेकिन उच्चारण केवल "ट" का ही होता रहा।'
      };
    }
    if (/Silent initial H/i.test(u)) {
      return {
        ruleEn: 'Silent Initial H Rule: Initial "h" is silent, so the word begins with a vowel sound and takes article "an".',
        ruleHi: 'नियम (Silent H): शुरुआती "H" मूक रहता है; स्वर ध्वनि से शुरू होने के कारण इनसे पहले "an" लगता है।',
        reasonEn: 'Reason: Borrowed via Old French, where initial Latin /h/ was not pronounced aloud.',
        reasonHi: 'कारण: ये शब्द पुरानी फ्रेंच के माध्यम से आए जहाँ शुरुआती "ह" नहीं बोला जाता था।'
      };
    }
    if (/Silent H in "ch"/i.test(u) || /Silent H/i.test(u)) {
      return {
        ruleEn: 'Silent H Rule: Inside "gh, rh, wh, exh-, ch (/k/)" patterns, "h" stays silent and modifies spelling rather than sounding like /h/.',
        ruleHi: 'नियम (Silent H): "gh, rh, wh, exh-, ch (/k/)" जैसे अक्षर-समूहों में "H" की अलग "ह" ध्वनि नहीं निकलती।',
        reasonEn: 'Reason: In Greek/Latin loanwords (echo, chaos, anchor, rhythm), "h" marks classical Greek aspiration rather than English /h/.',
        reasonHi: 'कारण: ग्रीक व लैटिन मूल के कारण "h" केवल ऐतिहासिक वर्तनी संकेत के रूप में जुड़ा रहता है।'
      };
    }
    if (/Silent L/i.test(u)) {
      return {
        ruleEn: 'Silent L Rule: Before "k, m, f, d" after a/o (walk, calm, half, could), the letter "L" is silent.',
        ruleHi: 'नियम (Silent L): "a" या "o" के बाद और k, m, f, d से पहले आने वाला "L" (walk, calm, half, could) मूक रहता है।',
        reasonEn: 'Reason: Historical vowel darkening absorbed the dark /l/ sound, leaving only a lengthened vowel.',
        reasonHi: 'कारण: ध्वनि परिवर्तन के दौरान पिछला स्वर लंबा हो गया और बीच की "ल" ध्वनि गायब हो गई।'
      };
    }
    if (/Silent W/i.test(u)) {
      return {
        ruleEn: 'Silent W Rule: In "wr-" (write, wrong), "wh+o" (who, whole), and "sw-" (answer, sword), "W" is silent.',
        ruleHi: 'नियम (Silent W): "wr-" (write, wrong), "wh+o" (who, whole) और answer/sword जैसे शब्दों में "W" मूक रहता है।',
        reasonEn: 'Reason: Pronunciation simplified difficult consonant clusters (/wr/ → /r/, /sw/ → /s/), while spelling stayed traditional.',
        reasonHi: 'कारण: कठिन संयुक्त ध्वनियों को बोलने में सरल बनाने के लिए "व" ध्वनि समय के साथ छूट गई।'
      };
    }
    if (/Silent GH/i.test(u)) {
      return {
        ruleEn: 'Silent GH Rule: In "-igh, -eigh, -aught, -ought, -ough", the "gh" pair is silent (or rarely /f/ in laugh/cough).',
        ruleHi: 'नियम (Silent GH): "-igh, -eigh, -aught, -ought, -ough" में "gh" मूक रहता है।',
        reasonEn: 'Reason: Old English had a guttural throat sound /x/ written as "gh", which vanished in Modern English.',
        reasonHi: 'कारण: पुरानी अंग्रेज़ी में कंठ से निकलने वाली ध्वनि बाद में लुप्त हो गई, पर उसकी वर्तनी "gh" शेष रह गई।'
      };
    }
    if (/Silent G/i.test(u) || /Silent initial G/i.test(u)) {
      return {
        ruleEn: 'Silent G Rule: "G" before "n" (sign, design, foreign, gnome) or "m" (phlegm) is silent.',
        ruleHi: 'नियम (Silent G): "n" से पहले (sign, design, foreign, gnome) या "m" से पहले (phlegm) आने वाला "G" मूक रहता है।',
        reasonEn: 'Reason: Retained from French/Latin/Greek spelling patterns to show word family links (sign → signal).',
        reasonHi: 'कारण: शब्द-परिवार का संबंध दिखाने के लिए फ्रेंच/लैटिन वर्तनी का "G" लिखा जाता है (जैसे sign से signal बनता है)।'
      };
    }
    if (/Silent N/i.test(u)) {
      return {
        ruleEn: 'Silent N Rule: Final "n" directly following "m" (-mn) in a base word (autumn, column, hymn) is silent.',
        ruleHi: 'नियम (Silent N): मूल शब्द के अंत में "m" के बाद आने वाला अंतिम "N" (-mn) मूक रहता है।',
        reasonEn: 'Reason: Pronouncing both /m/ and /n/ at the end of one syllable was dropped, though /n/ returns in derivatives (autumn → autumnal).',
        reasonHi: 'कारण: एक साथ "मन" अंत का उच्चारण कठिन होने से "न" मूक हो गया, पर आगे प्रत्यय जुड़ने पर (column → columnist) यह वापस बोला जाता है।'
      };
    }
    if (/Silent.*T/i.test(u)) {
      return {
        ruleEn: 'Silent T Rule: "T" in "-sten / -stle" (listen, castle, whistle) and French loanwords ending in "-et" (ballet, buffet) is silent.',
        ruleHi: 'नियम (Silent T): "-sten / -stle" (listen, castle) और फ्रेंच "-et" अंत वाले शब्दों (ballet, buffet) में "T" मूक रहता है।',
        reasonEn: 'Reason: Consonant clusters like /stl/ dropped the middle /t/ in smooth speech, and French "-et" words drop final consonants.',
        reasonHi: 'कारण: सहज प्रवाह के लिए "स्तल" से "त" हटा दिया गया, तथा फ्रेंच शब्दों में अंतिम व्यंजन नहीं बोला जाता।'
      };
    }
    if (/Silent.*P/i.test(u)) {
      return {
        ruleEn: 'Silent P Rule: Initial "P" before "s/n" (psychology, pneumonia, psalm) and "p" in receipt/cupboard are silent.',
        ruleHi: 'नियम (Silent P): "ps-/pn-" (psychology, pneumonia) की शुरुआत में तथा receipt/cupboard में "P" मूक रहता है।',
        reasonEn: 'Reason: English speakers simplified Greek "ps-/pn-" clusters at word beginnings and kept historical "p" in "receipt".',
        reasonHi: 'कारण: ग्रीक मूल के "प्स/प्न" उच्चारण को सरल करके "स/न" कर दिया गया, जबकि वर्तनी ज्यों की त्यों रखी गई।'
      };
    }
    if (/Silent C/i.test(u)) {
      return {
        ruleEn: 'Silent C Rule: After "s" before e/i/y (science, scene, scissors, muscle), "C" blends silently into /s/.',
        ruleHi: 'नियम (Silent C): "s" के बाद e/i/y आने पर (science, scene, scissors, muscle) "C" मूक रहता है।',
        reasonEn: 'Reason: Following Latin spelling, "sc" represents a single soft /s/ sound before front vowels.',
        reasonHi: 'कारण: लैटिन वर्तनी नियम के अनुसार इन स्वरों से पहले "sc" मिलकर केवल एक "स" ध्वनि देता है।'
      };
    }
    if (/Silent D/i.test(u)) {
      return {
        ruleEn: 'Silent D Rule: "D" before "g" (edge, bridge, judge) and in rapid-speech clusters (Wednesday, sandwich, handkerchief) is silent.',
        ruleHi: 'नियम (Silent D): "g" से पहले (edge, bridge, judge) तथा तेज़ उच्चारण (Wednesday, sandwich) में "D" मूक रहता है।',
        reasonEn: 'Reason: "-dg-" merges smoothly into a single /dʒ/ ("ज") sound, while middle /d/ drops between consonants.',
        reasonHi: 'कारण: "d+g" मिलकर एक "ज" ध्वनि बनाते हैं और दो व्यंजनों के बीच "ड" स्वाभाविक रूप से छूट जाता है।'
      };
    }
    if (/Silent U/i.test(u)) {
      return {
        ruleEn: 'Silent U Rule: The letter "u" after "g" (guess, guest, guide, guitar, dialogue) stays silent.',
        ruleHi: 'नियम (Silent U): "g" के बाद आने वाला "u" (guess, guest, guide, guitar) स्वयं मूक रहता है।',
        reasonEn: 'Reason: Silent "u" acts as a spelling shield keeping "g" hard (/ग/) instead of soft /dʒ/ ("ज") before e/i.',
        reasonHi: 'कारण: e या i से पहले "g" का उच्चारण "ज" न बनकर "ग" बना रहे, इसलिए वर्तनी में मूक "u" लगाया जाता है।'
      };
    }
    if (/Silent.*S/i.test(u)) {
      return {
        ruleEn: 'Silent S Rule: "S" in "island, isle, aisle" and French-origin final "-s" words (debris, chassis) is silent.',
        ruleHi: 'नियम (Silent S): "island, isle, aisle" तथा फ्रेंच मूल के "debris / chassis" में "S" मूक रहता है।',
        reasonEn: 'Reason: Scribes mistakenly added "s" to "island" by false analogy with Latin "insula", while French words omit final /s/.',
        reasonHi: 'कारण: ऐतिहासिक लेखन भ्रम से "island" में "s" जुड़ गया, और फ्रेंच शब्दों के अंत में "s" नहीं बोला जाता।'
      };
    }
    return {
      ruleEn: 'Special Silent Letter Rule: ' + u,
      ruleHi: 'विशेष मूक अक्षर नियम: ' + u,
      reasonEn: 'Reason: Fast natural pronunciation compresses or drops weakly stressed letters in historical English spellings.',
      reasonHi: 'कारण: स्वाभाविक तेज़ उच्चारण में कमज़ोर अक्षर दब जाते हैं, जबकि पुरानी मानक वर्तनी वही रहती है।'
    };
  }

  const silentWords = SILENT_WORDS_RAW.map((t) => {
    const rr = buildSilentRuleReason(t[0], t[6]);
    return {
      letter: t[0].charAt(0).toUpperCase(),
      word: t[0],
      pronHi: t[1],
      meaningHi: t[2],
      roman: t[3],
      category: CAT,
      pos: t[5],
      usageEn: t[6],
      silentRuleEn: rr.ruleEn,
      silentRuleHi: rr.ruleHi,
      silentReasonEn: rr.reasonEn,
      silentReasonHi: rr.reasonHi,
      exampleEn: t[7],
      exampleHi: t[8]
    };
  });

  const SILENT_PHRASES_RAW = [
    [CAT,'Listen quietly while cutting vegetables with a sharp knife.','लिसन क्वाइटली व्हाइल कटिंग वेजिटेबल्स विद अ शार्प नाइफ़।','तेज़ चाकू से सब्ज़ियाँ काटते समय शांत होकर सुनें।','Listen quietly (t, k silent).'],
    [CAT,'An honest plumber should arrive within an hour on Wednesday.','ऐन ऑनेस्ट प्लमर शुड अराइव विदिन ऐन आवर ऑन वेन्ज़डे।','एक ईमानदार प्लंबर बुधवार को एक घंटे में पहुँच जाना चाहिए।','Honest (h), plumber (b), should (l), hour (h), Wednesday (d).'],
    [CAT,'Write the correct psychology answer on the calm island.','राइट द करेक्ट साइकॉलजी आंसर ऑन द काम आइलैंड।','शांत द्वीप पर मनोविज्ञान का सही उत्तर लिखें।','Write (w), psychology (p), answer (w), calm (l), island (s).'],
    [CAT,'Remember to collect your receipt after clearing every debt.','रिमेंबर टू कलेक्ट योर रिसीट आफ्टर क्लियरिंग एवरी डेट।','हर उधार चुकाने के बाद अपनी रसीद लेना न भूलें।','Receipt (p), debt (b).'],
    [CAT,'Fasten your belt, comb your hair, and keep your knowledge sharp.','फ़ासन योर बेल्ट, कोम योर हेयर, ऐंड कीप योर नॉलेज शार्प।','अपनी बेल्ट बाँधें, कंघी करें और अपना ज्ञान तेज़ रखें।','Fasten (t), comb (b), knowledge (k, d).'],
    [CAT,'Do not climb a wet bridge without checking the warning sign.','डू नॉट क्लाइम अ वेट ब्रिज विदाउट चेकिंग द वॉर्निंग साइन।','चेतावनी संकेत देखे बिना गीले पुल पर न चढ़ें।','Climb (b), bridge (d), sign (g).'],
    [CAT,'We walked half the castle path and bought almond biscuits.','वी वॉक्ड हाफ़ द कासल पाथ ऐंड बॉट आमंड बिस्किट्स।','हम किले के आधे रास्ते पैदल चले और बादाम बिस्कुट खरीदे।','Walked (l), half (l), castle (t), bought (gh), almond (l), biscuits (u).'],
    [CAT,'Could you wrap this guitar gently inside the wooden cupboard?','कुड यू रैप दिस गिटार जेंटली इनसाइड द वुडन कबर्ड?','क्या आप इस गिटार को लकड़ी की अलमारी के अंदर आराम से लपेट सकते हैं?','Could (l), wrap (w), guitar (u), cupboard (p).']
  ];

  const silentWordPhrases = SILENT_PHRASES_RAW.map((p) => ({
    category: p[0],
    en: p[1],
    pronHi: p[2],
    meaningHi: p[3],
    roman: p[4]
  }));

  global.GrammarData.vocabParts.silentWords = silentWords;
  global.GrammarData.vocabParts.silentWordPhrases = silentWordPhrases;
})(window);
