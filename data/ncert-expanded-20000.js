/* ==========================================================================
   GrammarSimulator — +20,000 NCERT Class 1 to Class 12 Expanded Vocabulary Vault
   Covers English, Mathematics, EVS, Science, Physics, Chemistry, Biology
   Includes 118 Periodic Elements, Mathematical Values & Identities (Class 1–12),
   Official Chapter-by-Chapter Study Matrices, English Morphological Families,
   and 75+ Extra NCERT Full Forms & Scientific Constants.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  // Complete 118 Elements of Modern Periodic Table (NCERT Chemistry Class 9–12)
  // Tuple: [Z, Symbol, EnglishName, PronHi, HindiMeaning, Type]
  const PERIODIC_118 = [
    [1,'H','Hydrogen','हाइड्रोजन','हाइड्रोजन (हल्की ज्वलनशील गैस)','Non-metal'],
    [2,'He','Helium','हीलियम','हीलियम (अक्रिय हल्की नोबल गैस)','Noble Gas'],
    [3,'Li','Lithium','लिथियम','लिथियम (सबसे हल्की क्षार धातु, बैटरी में प्रयुक्त)','Metal'],
    [4,'Be','Beryllium','बेरिलियम','बेरिलियम (क्षारीय मृदा धातु)','Metal'],
    [5,'B','Boron','बोरॉन','बोरॉन (अर्धधातु तत्व)','Metalloid'],
    [6,'C','Carbon','कार्बन','कार्बन (जीवन व कार्बनिक यौगिकों का मुख्य आधार)','Non-metal'],
    [7,'N','Nitrogen','नाइट्रोजन','नाइट्रोजन (वायुमंडल में सर्वाधिक 78% गैस)','Non-metal'],
    [8,'O','Oxygen','ऑक्सीजन','ऑक्सीजन (श्वसन व दहन के लिए अनिवार्य प्राणवायु)','Non-metal'],
    [9,'F','Fluorine','फ़्लोरीन','फ़्लोरीन (सर्वाधिक विद्युत-ऋणात्मक हैलोजन)','Non-metal'],
    [10,'Ne','Neon','नियॉन','नियॉन (चमकदार साइन बोर्ड में प्रयुक्त अक्रिय गैस)','Noble Gas'],
    [11,'Na','Sodium','सोडियम','सोडियम (जल से तीव्र क्रिया करने वाली कोमल धातु)','Metal'],
    [12,'Mg','Magnesium','मैग्नीशियम','मैग्नीशियम (क्लोरोफ़िल अणु के केंद्र की धातु)','Metal'],
    [13,'Al','Aluminium','ऐल्यूमीनियम','ऐल्यूमीनियम (बॉक्साइट अयस्क से प्राप्त हल्की धातु)','Metal'],
    [14,'Si','Silicon','सिलिकॉन','सिलिकॉन (कंप्यूटर चिप व सोलर सेल का मुख्य अर्धचालक)','Metalloid'],
    [15,'P','Phosphorus','फ़ॉस्फ़ोरस','फ़ॉस्फ़ोरस (DNA, ATP व माचिस उद्योग में प्रयुक्त)','Non-metal'],
    [16,'S','Sulfur','सल्फ़र (गंधक)','गंधक (रबर वल्कनीकरण व सल्फ़्यूरिक अम्ल तत्व)','Non-metal'],
    [17,'Cl','Chlorine','क्लोरीन','क्लोरीन (जल शुद्धिकरण व ब्लीचिंग में प्रयुक्त गैस)','Non-metal'],
    [18,'Ar','Argon','आर्गन','आर्गन (विद्युत बल्ब में भरी जाने वाली निष्क्रिय गैस)','Noble Gas'],
    [19,'K','Potassium','पोटैशियम','पोटैशियम (पौधों व तंत्रिका आवेग हेतु आवश्यक धातु)','Metal'],
    [20,'Ca','Calcium','कैल्शियम','कैल्शियम (हड्डियों, दाँतों व चूना पत्थर की मुख्य धातु)','Metal'],
    [21,'Sc','Scandium','स्कैन्डियम','स्कैन्डियम (प्रथम संक्रमण d-ब्लॉक धातु)','Metal'],
    [22,'Ti','Titanium','टाइटेनियम','टाइटेनियम (विमान व चिकित्सा प्रत्यारोपण हेतु हल्की दृढ़ धातु)','Metal'],
    [23,'V','Vanadium','वैनेडियम','वैनेडियम (उच्च शक्ति मिश्रधातु व उत्प्रेरक धातु)','Metal'],
    [24,'Cr','Chromium','क्रोमियम','क्रोमियम (स्टेनलेस स्टील को जंगरोधी चमक देने वाली धातु)','Metal'],
    [25,'Mn','Manganese','मैंगनीज़','मैंगनीज़ (इस्पात व KMnO4 निर्माण धातु)','Metal'],
    [26,'Fe','Iron','आयरन (लोहा)','लोहा (हीमोग्लोबिन व निर्माण की प्रमुख चुंबकीय धातु)','Metal'],
    [27,'Co','Cobalt','कोबाल्ट','कोबाल्ट (विटामिन B12 व नीले काँच में प्रयुक्त धातु)','Metal'],
    [28,'Ni','Nickel','निकेल','निकेल (वनस्पति घी हाइड्रोजनीकरण उत्प्रेरक व सिक्का धातु)','Metal'],
    [29,'Cu','Copper','कॉपर (तांबा)','तांबा (उत्कृष्ट विद्युत सुचालक लाल धातु)','Metal'],
    [30,'Zn','Zinc','ज़िंक (जस्ता)','जस्ता (लोहे पर गैल्वेनीकरण लेप व पीतल घटक)','Metal'],
    [31,'Ga','Gallium','गैलियम','गैलियम (हथेली पर पिघलने वाली निम्न गलनांक धातु)','Metal'],
    [32,'Ge','Germanium','जर्मेनियम','जर्मेनियम (ट्रांज़िस्टर व डायोड में प्रयुक्त अर्धचालक)','Metalloid'],
    [33,'As','Arsenic','आर्सेनिक','आर्सेनिक (डोपिंग व मिश्रधातु में प्रयुक्त विषैला उपधातु)','Metalloid'],
    [34,'Se','Selenium','सेलेनियम','सेलेनियम (फ़ोटोसेल व प्रतिऑक्सीकारक अधातु)','Non-metal'],
    [35,'Br','Bromine','ब्रोमीन','ब्रोमीन (कक्ष ताप पर द्रव अवस्था में मिलने वाली एकमात्र अधातु)','Non-metal'],
    [36,'Kr','Krypton','क्रिप्टॉन','क्रिप्टॉन (लेज़र व फ़्लैश लैम्प की अक्रिय गैस)','Noble Gas'],
    [37,'Rb','Rubidium','रुबिडियम','रुबिडियम (परमाणु घड़ी व प्रकाश-विद्युत सेल की क्षार धातु)','Metal'],
    [38,'Sr','Strontium','स्ट्रॉन्शियम','स्ट्रॉन्शियम (आतिशबाज़ी में चमकदार लाल रंग देने वाली धातु)','Metal'],
    [39,'Y','Yttrium','इट्रियम','इट्रियम (LED व अतिचालक यौगिकों की धातु)','Metal'],
    [40,'Zr','Zirconium','ज़िर्कोनियम','ज़िर्कोनियम (नाभिकीय रिएक्टर आवरण की संक्षारण-रोधी धातु)','Metal'],
    [41,'Nb','Niobium','नायोबियम','नायोबियम (अतिचालक चुंबक व मिश्रधातु तत्व)','Metal'],
    [42,'Mo','Molybdenum','मॉलिब्डेनम','मॉलिब्डेनम (पौधों में नाइट्रोजन स्थिरीकरण एंजाइम तत्व)','Metal'],
    [43,'Tc','Technetium','टेक्नीशियम','टेक्नीशियम (प्रथम कृत्रिम रेडियोधर्मी संक्रमण तत्व)','Metal'],
    [44,'Ru','Ruthenium','रुथेनियम','रुथेनियम (इलेक्ट्रॉनिक चिप व रासायनिक उत्प्रेरक धातु)','Metal'],
    [45,'Rh','Rhodium','रोडियम','रोडियम (ऑटोमोबाइल कैटेलिटिक कन्वर्टर की बहुमूल्य धातु)','Metal'],
    [46,'Pd','Palladium','पैलैडियम','पैलैडियम (हाइड्रोजन सोखने वाली प्रमुख उत्प्रेरक धातु)','Metal'],
    [47,'Ag','Silver','सिल्वर (चाँदी)','चाँदी (प्रकृति में बिजली व ऊष्मा की सर्वश्रेष्ठ सुचालक धातु)','Metal'],
    [48,'Cd','Cadmium','कैडमियम','कैडमियम (रिएक्टर नियंत्रण छड़ व बैटरी धातु)','Metal'],
    [49,'In','Indium','इन्डियम','इन्डियम (टचस्क्रीन ITO परत में प्रयुक्त कोमल धातु)','Metal'],
    [50,'Sn','Tin','टिन (राँगा)','राँगा (काँसा व इलेक्ट्रॉनिक सोल्डर मिश्रधातु तत्व)','Metal'],
    [51,'Sb','Antimony','ऐन्टीमनी','ऐन्टीमनी (अग्निरोधी व लेड बैटरी उपधातु)','Metalloid'],
    [52,'Te','Tellurium','टेल्यूरियम','टेल्यूरियम (सौर पैनल व मिश्रधातु उपधातु)','Metalloid'],
    [53,'I','Iodine','आयोडीन','आयोडीन (थायरॉइड हार्मोन हेतु आवश्यक चमकदार हैलोजन)','Non-metal'],
    [54,'Xe','Xenon','ज़ेनॉन','ज़ेनॉन (प्रथम यौगिक बनाने वाली भारी अक्रिय गैस)','Noble Gas'],
    [55,'Cs','Caesium','सीज़ियम','सीज़ियम (सबसे सक्रिय क्षार धातु व परमाणु घड़ी मानक)','Metal'],
    [56,'Ba','Barium','बेरियम','बेरियम (एक्स-रे जाँच व हरे आतिशबाज़ी रंग का तत्व)','Metal'],
    [57,'La','Lanthanum','लैन्थेनम','लैन्थेनम (लैन्थेनॉइड श्रेणी का प्रथम f-ब्लॉक तत्व)','Metal'],
    [58,'Ce','Cerium','सीरियम','सीरियम (लाइटर फ़्लिंट व काँच पॉलिश हेतु दुर्लभ मृदा तत्व)','Metal'],
    [59,'Pr','Praseodymium','प्रेज़ियोडीमियम','प्रेज़ियोडीमियम (उच्च-शक्ति चुंबक व पीले काँच तत्व)','Metal'],
    [60,'Nd','Neodymium','नियोडीमियम','नियोडीमियम (सबसे शक्तिशाली स्थायी चुंबक मिश्रधातु)','Metal'],
    [61,'Pm','Promethium','प्रोमेथियम','प्रोमेथियम (रेडियोधर्मी दुर्लभ मृदा परमाणु बैटरी तत्व)','Metal'],
    [62,'Sm','Samarium','समैरियम','समैरियम (ऊष्मा-स्थिर चुंबक व न्यूट्रॉन अवशोषक)','Metal'],
    [63,'Eu','Europium','यूरोपियम','यूरोपियम (LED व करेंसी नोट सुरक्षा प्रतिदीप्ति तत्व)','Metal'],
    [64,'Gd','Gadolinium','गैडोलिनियम','गैडोलिनियम (MRI मेडिकल कंट्रास्ट डाई में प्रयुक्त धातु)','Metal'],
    [65,'Tb','Terbium','टर्बियम','टर्बियम (हरे फ़ॉस्फ़र व ठोस अवस्था उपकरण तत्व)','Metal'],
    [66,'Dy','Dysprosium','डिस्प्रोसियम','डिस्प्रोसियम (इलेक्ट्रिक वाहन मोटर चुंबक तत्व)','Metal'],
    [67,'Ho','Holmium','होल्मियम','होल्मियम (उच्चतम चुंबकीय आघूर्ण वाला तत्व)','Metal'],
    [68,'Er','Erbium','अर्बियम','अर्बियम (ऑप्टिकल फ़ाइबर प्रवर्धक में प्रयुक्त तत्व)','Metal'],
    [69,'Tm','Thulium','थूलियम','थूलियम (पोर्टेबल एक्स-रे स्रोत में प्रयुक्त दुर्लभ तत्व)','Metal'],
    [70,'Yb','Ytterbium','इटर्बियम','इटर्बियम (उच्च सटीक ऑप्टिकल घड़ी व लेज़र तत्व)','Metal'],
    [71,'Lu','Lutetium','ल्यूटेशियम','ल्यूटेशियम (लैन्थेनॉइड श्रेणी का अंतिम भारी तत्व)','Metal'],
    [72,'Hf','Hafnium','हैफ़्नियम','हैफ़्नियम (प्रोसेसर चिप व नाभिकीय नियंत्रण छड़ धातु)','Metal'],
    [73,'Ta','Tantalum','टैन्टेलम','टैन्टेलम (संधारित्र व शल्य चिकित्सा उपकरण धातु)','Metal'],
    [74,'W','Tungsten','टंगस्टन','टंगस्टन (सर्वाधिक गलनांक 3422°C वाला बल्ब फ़िलामेन्ट तत्व)','Metal'],
    [75,'Re','Rhenium','रीनियम','रीनियम (जेट इंजन टर्बाइन ब्लेड की अति-ताप सह धातु)','Metal'],
    [76,'Os','Osmium','ऑस्मियम','ऑस्मियम (पृथ्वी पर सर्वाधिक घनत्व वाली प्राकृतिक धातु)','Metal'],
    [77,'Ir','Iridium','इरिडियम','इरिडियम (अत्यंत संक्षारण-रोधी व उल्कापिंड सूचक धातु)','Metal'],
    [78,'Pt','Platinum','प्लैटिनम','प्लैटिनम (कैंसर रोधी सिसप्लैटिन व उत्प्रेरक कीमती धातु)','Metal'],
    [79,'Au','Gold','गोल्ड (सोना)','सोना (सर्वाधिक तन्य व आघातवर्धनीय अक्रिय धातु)','Metal'],
    [80,'Hg','Mercury','मरकरी (पारा)','पारा (कक्ष ताप पर द्रव अवस्था में एकमात्र धातु, थर्मामीटर में प्रयुक्त)','Metal'],
    [81,'Tl','Thallium','थैलियम','थैलियम (अवरक्त ऑप्टिक्स में प्रयुक्त कोमल भारी धातु)','Metal'],
    [82,'Pb','Lead','लेड (सीसा)','सीसा (विकिरण सुरक्षा व कार बैटरी में प्रयुक्त भारी धातु)','Metal'],
    [83,'Bi','Bismuth','बिस्मथ','बिस्मथ (निम्न-विषाक्तता फ़्यूज़ मिश्रधातु व दवा तत्व)','Metal'],
    [84,'Po','Polonium','पोलोनियम','पोलोनियम (मैरी क्यूरी द्वारा खोजा रेडियोधर्मी उपधातु)','Metalloid'],
    [85,'At','Astatine','ऐस्टैटीन','ऐस्टैटीन (पृथ्वी की पपड़ी में सबसे दुर्लभ रेडियोधर्मी हैलोजन)','Metalloid'],
    [86,'Rn','Radon','रेडॉन','रेडॉन (रेडियोधर्मी भारी अक्रिय गैस)','Noble Gas'],
    [87,'Fr','Francium','फ़्रैन्सियम','फ़्रैन्सियम (अत्यंत अस्थायी रेडियोधर्मी क्षार धातु)','Metal'],
    [88,'Ra','Radium','रेडियम','रेडियम (मैरी क्यूरी द्वारा खोजा चमकदार रेडियोधर्मी तत्व)','Metal'],
    [89,'Ac','Actinium','ऐक्टिनियम','ऐक्टिनियम (ऐक्टिनॉइड श्रेणी का प्रथम रेडियोधर्मी तत्व)','Metal'],
    [90,'Th','Thorium','थोरियम','थोरियम (भारत के केरल मोनाज़ाइट रेत में प्रचुर नाभिकीय ईंधन)','Metal'],
    [91,'Pa','Protactinium','प्रोटैक्टिनियम','प्रोटैक्टिनियम (दुर्लभ रेडियोधर्मी संक्रमण तत्व)','Metal'],
    [92,'U','Uranium','यूरेनियम','यूरेनियम (नाभिकीय विखंडन ऊर्जा रिएक्टर का मुख्य भारी ईंधन)','Metal'],
    [93,'Np','Neptunium','नेप्च्यूनियम','नेप्च्यूनियम (प्रथम परा-यूरेनियम मानव निर्मित तत्व)','Metal'],
    [94,'Pu','Plutonium','प्लूटोनियम','प्लूटोनियम (तेज़ ब्रीडर रिएक्टर व अंतरिक्ष यान बैटरी ईंधन)','Metal'],
    [95,'Am','Americium','अमेरीशियम','अमेरीशियम (घरेलू स्मोक डिटेक्टर में प्रयुक्त तत्व)','Metal'],
    [96,'Cm','Curium','क्यूरीयम','क्यूरीयम (मंगल रोवर एक्स-रे स्पेक्ट्रोमीटर में प्रयुक्त)','Metal'],
    [97,'Bk','Berkelium','बर्केलियम','बर्केलियम (प्रयोगशाला में संश्लेषित परा-यूरेनियम तत्व)','Metal'],
    [98,'Cf','Californium','कैलिफ़ोर्नियम','कैलिफ़ोर्नियम (न्यूट्रॉन स्रोत के रूप में प्रयुक्त तत्व)','Metal'],
    [99,'Es','Einsteinium','आइन्स्टीनियम','आइन्स्टीनियम (आइंस्टीन के सम्मान में नामित तत्व 99)','Metal'],
    [100,'Fm','Fermium','फ़र्मियम','फ़र्मियम (एनरिको फ़र्मी के सम्मान में नामित तत्व 100)','Metal'],
    [101,'Md','Mendelevium','मेन्डेलीवियम','मेन्डेलीवियम (आवर्त सारणी जनक मेंडेलीव नामित तत्व)','Metal'],
    [102,'No','Nobelium','नोबेलियम','नोबेलियम (अल्फ़्रेड नोबेल के सम्मान में नामित तत्व 102)','Metal'],
    [103,'Lr','Lawrencium','लॉरेन्सियम','लॉरेन्सियम (ऐक्टिनॉइड श्रृंखला का अंतिम तत्व 103)','Metal'],
    [104,'Rf','Rutherfordium','रदरफ़ोर्डियम','रदरफ़ोर्डियम (परमाणु नाभिक खोजकर्ता रदरफ़ोर्ड नामित)','Metal'],
    [105,'Db','Dubnium','डब्नियम','डब्नियम (संश्लेषित अति-भारी तत्व 105)','Metal'],
    [106,'Sg','Seaborgium','सीबोर्गियम','सीबोर्गियम (ग्लेन सीबोर्ग नामित तत्व 106)','Metal'],
    [107,'Bh','Bohrium','बोरियम','बोरियम (नील्स बोर के सम्मान में नामित तत्व 107)','Metal'],
    [108,'Hs','Hassium','हैसियम','हैसियम (जर्मन राज्य हेसे के नाम पर संश्लेषित तत्व 108)','Metal'],
    [109,'Mt','Meitnerium','माइटनेरियम','माइटनेरियम (नाभिकीय विखंडन अग्रणी लीज़ माइटनर नामित)','Metal'],
    [110,'Ds','Darmstadtium','डार्मस्टैडियम','डार्मस्टैडियम (तत्व संख्या 110 अति-भारी परमाणु)','Metal'],
    [111,'Rg','Roentgenium','रॉएन्टजेनियम','रॉएन्टजेनियम (एक्स-रे खोजकर्ता रॉन्टजन नामित)','Metal'],
    [112,'Cn','Copernicium','कॉपरनीशियम','कॉपरनीशियम (खगोलशास्त्री कोपरनिकस नामित तत्व 112)','Metal'],
    [113,'Nh','Nihonium','निहोनियम','निहोनियम (जापान में खोजा गया प्रथम तत्व 113)','Metal'],
    [114,'Fl','Flerovium','फ़्लेरोवियम','फ़्लेरोवियम (संश्लेषित अति-भारी तत्व 114)','Metal'],
    [115,'Mc','Moscovium','मॉस्कोवियम','मॉस्कोवियम (तत्व संख्या 115)','Metal'],
    [116,'Lv','Livermorium','लिवरमोरियम','लिवरमोरियम (तत्व संख्या 116)','Metal'],
    [117,'Ts','Tennessine','टेनेसीन','टेनेसीन (सप्तम आवर्त का हैलोजन समूह तत्व 117)','Non-metal'],
    [118,'Og','Oganesson','ओगैनेसन','ओगैनेसन (आधुनिक आवर्त सारणी का 118वाँ अंतिम तत्व)','Noble Gas']
  ];

  // Official NCERT Class 1–12 Full Chapter Registry (English, Maths, EVS, Science, Physics, Chemistry, Biology)
  // Format: [ncertClass, subject, book, chapter, coreTopicHi, coreTopicEn, keyKeywordsComma]
  const NCERT_FULL_CHAPTERS = [
    // Class 1 (20)
    ['Class 1','English','Mridang','Ch 1: Two Little Hands','शरीर के अंगों व दैनिक क्रियाओं की पहचान','Parts of the body and simple action words','Hands, Clapping, Fingers, Nose, Eyes, Walking, Hopping, Washing'],
    ['Class 1','English','Mridang','Ch 2: Greetings','प्रातः-सायंकाल अभिवादन व विनम्र शिष्टाचार शब्द','Polite morning greetings and manners','Hello, Good Morning, Welcome, Thank You, Sorry, Excuse Me, Smile'],
    ['Class 1','English','Mridang','Ch 3: Picture Time','चित्र देखकर पशु, रंग व वस्तु पहचानना','Naming animals, colours and objects from scenes','Elephant, Butterfly, Parrot, Balloon, Garden, Basket, Swing'],
    ['Class 1','English','Mridang','Ch 4: The Cap-seller and the Monkeys','चतुराई व नकल की नैतिक बालकथा','Story vocabulary of cleverness and imitation','Merchant, Resting, Branch, Imitate, Basket, Clever, Throwing'],
    ['Class 1','English','Mridang','Ch 5: A Farm','खेत, पालतू पशु व उनकी ध्वनियाँ','Farm animals and their natural sounds','Barn, Tractor, Rooster, Grazing, Meadow, Lamb, Duckling'],
    ['Class 1','English','Mridang','Ch 6: Fun with Pictures','फलों, सब्ज़ियों व खिलौनों की पहचान','Fruits, vegetables and everyday objects','Mango, Brinjal, Tomato, Pineapple, Kite, Drum, Umbrella'],
    ['Class 1','English','Mridang','Ch 7: The Food We Eat','संतुलित व पौष्टिक भोजन के शब्द','Healthy meals, fruits, grains and water','Breakfast, Chapati, Dal, Spinach, Milk, Nutritious, Sharing'],
    ['Class 1','English','Mridang','Ch 8: The Four Seasons','चार ऋतुओं (गर्मी, सर्दी, बरसात, वसंत) की शब्दावली','Seasonal weather, clothes and festivals','Summer, Winter, Monsoon, Spring, Woollen, Umbrellas, Sunshine'],
    ['Class 1','English','Mridang','Ch 9: Anandis Rainbow','इंद्रधनुष के सात रंग और प्रकृति सौंदर्य','Rainbow colours and joyous observation','Violet, Indigo, Blue, Green, Yellow, Orange, Bright'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 1: Finding the Furry Cat','पूर्व-संख्या अवधारणा (ऊपर-नीचे, अंदर-बाहर, बड़ा-छोटा)','Pre-number spatial positions and sizes','Inside, Outside, Above, Below, Near, Far, Top, Bottom'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 2: What is Long What is Round','ठोस आकार (गोला, बेलन, शंकु, घनाभ)','Long vs round everyday 3D shapes','Rolling, Sliding, Sphere, Cylinder, Cone, Edge, Corner'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 3: Mango Treat','1 से 9 तक गिनती व एक-से-एक मिलान','Counting objects from one to nine','One, Three, Five, Seven, Nine, Matching, Counting'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 4: Making 10','10 से 20 तक संख्या व दहाई का बंडल','Grouping ones into bundles of ten','Ten, Bundle, Units, Eleven, Fifteen, Twenty, Teens'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 5: How Many','एक अंक का सरल जोड़ व कुल गिनती','Single-digit addition and combining sets','Plus, Sum, Total, Together, Counting On, Zero'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 6: Vegetable Farm','20 तक घटाव व अंतर की समझ','Subtraction as taking away and difference','Minus, Leftover, Difference, Remaining, Take Away'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 7: Linas Family','लंबाई, ऊँचाई व हाथ-बित्ते से मापन','Informal measurement using hand span and footstep','Shorter, Taller, Heavier, Lighter, Hand Span, Pace'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 8: Fun with Numbers','21 से 99 तक की संख्याएँ व दहाई-इकाई','Numbers up to 99 with tens and ones','Thirty, Forty, Sixty, Eighty, Tens, Ones, Comparing'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 9: Utsav','रंग, आकार व संख्या पैटर्न पहचानना','Repeating visual and number patterns','Sequence, Repeat, Motif, Border, Next, Rhythm'],
    ['Class 1','Mathematics','Joyful Mathematics','Ch 10: How do I Spend My Day','दिनचर्या व सुबह-दोपहर-रात समय क्रम','Daily time sequence morning noon evening night','Sunrise, Afternoon, Evening, Bedtime, Yesterday, Today, Tomorrow'],
    ['Class 1','EVS','Environmental Awareness','Unit 1–3: Self, Family & Surroundings','मेरा शरीर, परिवार, घर व साफ़-सफ़ाई','Body parts, home hygiene, plants and helpers','Hygiene, Bathing, Comb, Soap, Parents, Siblings, Neighbour, Tree'],

    // Class 2 (14)
    ['Class 2','English','Mridang','Ch 1: My Bicycle','साइकिल के भाग व सड़क सुरक्षा नियम','Bicycle components and riding safety','Handlebar, Brake, Bell, Wheel, Seat, Helmet, Helmet'],
    ['Class 2','English','Mridang','Ch 3: It Is Fun','पशु-पक्षियों की गति व क्रिया शब्द','Animal movements and playful action verbs','Swimming, Hopping, Climbing, Soaring, Trotting, Crawling'],
    ['Class 2','English','Mridang','Ch 4: Seeing Without Seeing','स्पर्श, ध्वनि व ब्रेल लिपि की संवेदनशीलता','Sensory awareness and Braille respect','Braille, Touch, Texture, Echo, Guidance, Trust'],
    ['Class 2','English','Mridang','Ch 6: Between Home and School','यातायात, दिशा व सुरक्षित रास्ता','Transport, traffic signs and neighbourhood','Crosswalk, Signal, Pavement, Bicycle Lane, Turn, Safe'],
    ['Class 2','English','Mridang','Ch 10: The Crow','कहानी शब्दावली व समस्या समाधान','Folktale action and problem-solving terms','Thirsty, Pitcher, Pebbles, Rising, Clever, Patience'],
    ['Class 2','English','Mridang','Ch 12: Little Drops of Water','जल बूँदों का महत्त्व व एकता','Nature elements water ocean grain sands','Droplet, Grain, Pebble, Ocean, Mighty, Drop'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 1: A Day at the Beach','सैकड़े, दहाई व 100 से 999 तक संख्या','Counting and grouping in hundreds tens ones','Hundred, Grouping, Digit, Bundle, Ascending, Descending'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 4: Shadow Story','सपाट 2D आकृतियाँ (त्रिकोण, वर्ग, आयत, वृत्त)','2D flat plane geometry shapes','Triangle, Square, Rectangle, Circle, Oval, Side, Vertex'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 6: Decoration for Festival','मीटर, सेंटीमीटर व भार-धारिता तुलना','Standard informal length and balance scale','Balance, Weight, Kilogram, Measure, Ribbon, Tape'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 8: Grouping and Sharing','समान बाँटना — गुणा व भाग की प्रारंभिक नींव','Equal groups introducing multiplication and division','Sharing, Groups, Repeated Addition, Halves, Twice'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 10: Fun at the Fair','रुपये-पैसे के सिक्के व नोट जोड़-घटाव','Money coins and notes practical change','Coins, Rupees, Change, Price Tag, Saving, Wallet'],
    ['Class 2','Mathematics','Joyful Mathematics','Ch 11: Data Handling','चित्र आलेख व सरल सारणी पठन','Reading simple tallies and pictographs','Tally, Pictograph, Table, Highest, Lowest, Count'],
    ['Class 2','EVS','Environmental Awareness','Unit 1–4: Food, Water, Shelter & Seasons','पौधों के भाग, मौसम, साफ़ पानी व सहायक व्यवसाय','Plant parts, water conservation and community helpers','Root, Stem, Leaf, Blossom, Plumber, Teacher, Carpenter, Firefighter'],

    // Class 3 (15)
    ['Class 3','English','Santoor','Ch 2: Badal and Moti','पालतू पशुओं से प्रेम व संकट में सहायता','Compassion and rescuing stranded friends','Flood, Rescue, Companionship, Barking, Courtyards, Care'],
    ['Class 3','English','Santoor','Ch 5: Talking Toys','भारत के पारंपरिक लकड़ी व मिट्टी खिलौने','Traditional Indian folk toys and crafts','Channapatna, Clay, Puppet, Spinning Top, Artisan, Heritage'],
    ['Class 3','English','Santoor','Ch 6: Paper Boats','रवींद्रनाथ टैगोर की बाल कल्पना व कागज़ की नाव','Tagore poem imagery and imagination','Stream, Floating, Shiuli Flowers, Clouds, Voyage, Dream'],
    ['Class 3','English','Santoor','Ch 11: Chanda Mama Counts the Stars','आकाशीय तारे, चाँद व संख्या कल्पना','Moonlight stars and infinite sky wonder','Crescent, Milky Way, Sparkle, Twinkling, Night Sky'],
    ['Class 3','English','Santoor','Ch 12: Chandrayaan','भारत का चंद्र मिशन व वैज्ञानिक गौरव','ISRO Moon mission terms and pride','Spacecraft, Rocket, Pragyan, Vikram, Orbit, South Pole'],
    ['Class 3','Mathematics','Maths Mela','Ch 1–4: Hundreds & Double Century','तीन अंकीय संख्याएँ, विस्तार व 1000 तक जोड़','Place value to 1000 and expanded form','Century, Place Value, Expanded Form, Estimate, Nearest Ten'],
    ['Class 3','Mathematics','Maths Mela','Ch 5: Fun with Shapes','टैनग्राम, सममिति व किनारे-कोने','Tangram puzzles lines and mirror symmetry','Tangram, Symmetry, Curved Edge, Straight Line, Tessellation'],
    ['Class 3','Mathematics','Maths Mela','Ch 8: Fair Share','आधा (1/2), चौथाई (1/4) व बराबर हिस्से','Understanding halves quarters and thirds','Half, Quarter, Three-Quarters, Whole, Equal Parts, Numerator'],
    ['Class 3','Mathematics','Maths Mela','Ch 11: Filling and Lifting','लीटर-मिलीलीटर धारिता व किलोग्राम-ग्राम भार','Litre millilitre capacity and gram kilogram weight','Litre, Millilitre, Kilogram, Gram, Measuring Jug, Scale'],
    ['Class 3','Mathematics','Maths Mela','Ch 12: Give and Take','तीन अंकों का हासिल-दहाई जोड़ व घटाव','3-digit addition with carry and subtraction borrow','Carryover, Regrouping, Difference, Total, Estimation'],
    ['Class 3','EVS','Our Wondrous World','Ch 1–3: Families, Mela & Festivals','परिवार रिश्तों, मेला व भारतीय उत्सवों की शब्दावली','Community celebration diversity and harmony','Joint Family, Relatives, Harvest Festival, Tradition, Joy, Sharing'],
    ['Class 3','EVS','Our Wondrous World','Ch 4–6: Plants, Animals & Harmony','वृक्ष, झाड़ी, शाक, लता व वन्यजीव सुरक्षा','Botany basics plant types and wildlife','Tree, Shrub, Herb, Creeper, Climber, Nest, Burrow, Pollination'],
    ['Class 3','EVS','Our Wondrous World','Ch 7–10: Water, Food & Things Around Us','जल चक्र, शुद्ध भोजन, मिट्टी के बर्तन व आवागमन','Water cycle pottery soil and local transport','Evaporation, Filter, Earthen Pot, Kiln, Pulses, Harvest, Bicycle'],

    // Class 4 (12)
    ['Class 4','English','Santoor','Ch 1–3: Together We Can & Tinkling Bells','एकता, ईमानदारी व सुरक्षित इंटरनेट-जीवन','Team unity honesty and safety habits','Cooperation, Alertness, Kindness, Neighbourhood, Trustworthy'],
    ['Class 4','English','Santoor','Ch 5–6: The Old Stag & Braille','वन्यजीव सहानुभूति व ब्रेल आविष्कारक लुई ब्रेल','Forest compassion and Louis Braille story','Antlers, Pasture, Tactile, Embossed, Invention, Gratitude'],
    ['Class 4','English','Santoor','Ch 7–9: Fit Nation & Lagori Champions','पारंपरिक भारतीय खेल, योग व टीम भावना','Indian traditional sports health and agility','Agility, Flexibility, Target, Champion, Teamwork, Victory'],
    ['Class 4','Mathematics','Maths Mela','Unit: Large Numbers & Operations','चार-पाँच अंकीय संख्याएँ, गुणा व भाग विधि','4-digit numbers multiplication tables and division','Quotient, Remainder, Divisor, Dividend, Product, Approximation'],
    ['Class 4','Mathematics','Maths Mela','Unit: Perimeter, Area & Clock Time','परिमाप, क्षेत्रफल, 24-घंटे की घड़ी व कैलेंडर','Perimeter area 24-hour clock and calendar','Perimeter, Boundary, Area, Leap Year, Midnight, Quarter Past'],
    ['Class 4','EVS','Our Wondrous World','Ch: Going to School & Animal Ears','विभिन्न भूभागों के पुल (बांस, ट्रॉली) व जंतु विज्ञान','Bridges across terrains and animal adaptations','Bamboo Bridge, Trolley, Camouflage, Viviparous, Oviparous, Herd'],
    ['Class 4','EVS','Our Wondrous World','Ch: Honeybees, Rivers & Spices','मधुमक्खी पालन, नदी प्रदूषण व केरल के मसाले','Beekeeping river ecology and Indian spices','Worker Bee, Queen Bee, Honeycomb, Cardamom, Clove, Pepper, Riverbed'],
    ['Class 4','EVS','Our Wondrous World','Ch: Handloom Crafts & Water Storage','बावड़ी (Stepwell), हस्तकरघा व खेती के औज़ार','Stepwells traditional irrigation and weaving crafts','Stepwell, Bawri, Handloom, Dyeing, Sickle, Plough, Harvesting'],

    // Class 5 (12)
    ['Class 5','English','Marigold','Ch 1–3: Wonderful Waste & Robinson Crusoe','पुनर्चक्रण चतुराई, एकता व सामुद्रिक साहस','Resourcefulness teamwork and castaway discovery','Scraps, Curry Leaves, Feast, Footprint, Shipwreck, Island'],
    ['Class 5','English','Marigold','Ch 4–6: Elder Brother, Rip Van Winkle & Discussion','अनुशासन, अनुभव, समय प्रबंधन व कक्षा संवाद','Experience laziness change and debate skills','Schedule, Respect, Mountain Mist, Quiet, Opinion, Debate'],
    ['Class 5','English','Marigold','Ch 7–10: Scholars Mother Tongue & Giving Tree','मातृभाषा पहचान, वृक्षों का त्याग व नेतृत्व गुण','Mother tongue wit generosity and true leadership','Scholar, Whispered, Stump, Kindness, Wisdom, Leadership'],
    ['Class 5','Mathematics','Maths Mela','Unit: Shapes, Angles & Factors','कोण (न्यून, सम, अधिक), गुणज-गुणनखंड व दशमलव','Angles multiples factors HCF LCM decimals','Acute Angle, Right Angle, Obtuse Angle, Common Factor, Decimal Point'],
    ['Class 5','Mathematics','Maths Mela','Unit: Percentage, Volume & Maps','प्रतिशत, घन-घनाभ आयतन व मानचित्र स्केल','Ratio percentage volume and map scaling','Percentage, Centigrade, Cubic Unit, Map Scale, Grid, Proportion'],
    ['Class 5','EVS','Our Wondrous World','Unit 1–2: Life Around Us & Food Health','पाचन, स्वाद कलिकाएँ, खाद्य संरक्षण व बीज प्रकीर्णन','Digestion taste buds food preservation seeds','Taste Buds, Glucose, Dehydration, Preservation, Dispersal, Velcro'],
    ['Class 5','EVS','Our Wondrous World','Unit 3–4: Heritage, Energy & Fabrics','ऐतिहासिक दुर्ग, सौर ऊर्जा, ईंधन बचत व कपास बुनाई','Forts energy mechanics fossil fuels and fabrics','Rampart, Bastion, Petroleum, Refinery, Turbine, Spinning, Weaver'],
    ['Class 5','EVS','Our Wondrous World','Unit 5: Rhythms of Nature & Earth Home','अंतरिक्ष यात्रा (सुनीता विलियम्स), भूकंप व वन बचाओ','Space microgravity earthquakes and forest conservation','Gravity, Astronaut, Seismograph, Reforestation, Watershed, Earthquake'],

    // Class 6 (14)
    ['Class 6','English','Poorvi','Unit 1: Fables & Folk Tales','तर्क, धैर्य, बुद्धिमानी व भारतीय नीति कथाएँ','Wit morality and problem-solving stories','Moral, Virtue, Humility, Patience, Judgement, Honesty'],
    ['Class 6','English','Poorvi','Unit 2: Friendship & Compassion','निस्वार्थ मित्रता, सहानुभूति व सम्मान','Loyalty empathy and emotional courage','Loyalty, Grateful, Forgiveness, Encouragement, Kindred'],
    ['Class 6','English','Poorvi','Unit 4–5: Sports, Yoga & Culture Heritage','खेल भावना, योग संतुलन व भारतीय संस्कृति','Sportsmanship yoga wellness and unity','Wellness, Endurance, Posture, Focus, Heritage, Harmony'],
    ['Class 6','Mathematics','Ganita Prakash','Ch 1–4: Patterns, Lines & Data','त्रिकोणीय-वर्ग संख्या पैटर्न, कोण व दंड आलेख','Number patterns geometry and bar graphs','Triangular Number, Collinear, Ray, Line Segment, Bar Graph, Frequency'],
    ['Class 6','Mathematics','Ganita Prakash','Ch 5–7: Prime Time, Perimeter & Fractions','अभाज्य गुणनखंड, परिमाप, क्षेत्रफल व भिन्न','Prime factorisation area perimeter fractions','Factor Tree, Co-prime, Divisibility, Mixed Fraction, Simplest Form'],
    ['Class 6','Mathematics','Ganita Prakash','Ch 8–10: Constructions, Symmetry & Zero','परकार-फुट्टा रचना, सममिति व ऋणात्मक पूर्णांक','Constructions symmetry and negative integers','Compass, Perpendicular, Axis of Symmetry, Altitude, Negative Integer'],
    ['Class 6','Science','Curiosity','Ch 1–3: World of Science & Materials','विविधता, जड़-शिरा, पारदर्शिता व घुलनशीलता','Scientific method biodiversity and properties','Hypothesis, Taproot, Fibrous Root, Translucent, Soluble, Magnetic'],
    ['Class 6','Science','Curiosity','Ch 4–6: Temperature, States & Separation','थर्मामीटर, वाष्पीकरण, संघनन व छानना-थिरकाना','Thermometry states of matter and separation','Celsius, Kelvin, Evaporation, Sedimentation, Decantation, Filtration'],
    ['Class 6','Science','Curiosity','Ch 7–9: Living Organisms, Habitat & Motion','अंकुरण, श्वसन, अनुकूलन व आवर्ती गति','Life signs habitats and motion types','Germination, Stimulus, Terrestrial, Aquatic, Periodic Motion, Standard Unit'],
    ['Class 6','Science','Curiosity','Ch 10–12: Light, Circuits & Solar System','परावर्तन, पिनहोल कैमरा, सेल-बल्ब व सौरमंडल','Shadows reflections circuits and space','Pinhole, Filament, Insulator, Switch, Satellite, Galaxy, Comet'],

    // Class 7 (12)
    ['Class 7','English','Honeycomb','Ch 1–5: Three Questions, Chappals & Quality','कर्तव्यबोध, विनम्रता, ईमानदारी व शिल्प निष्ठा','Duty wisdom humour and craftsmanship','Sceptre, Wounded, Impatient, Generous, Craftsmanship, Sole'],
    ['Class 7','English','Honeycomb','Ch 6–8: Expert Detectives & Fire Friend and Foe','तार्किक निरीक्षण, अग्नि सुरक्षा व साइकिल मरम्मत','Observation fire safety chemistry and humour','Clue, Accomplice, Ignition, Extinguisher, Wobble, Screwdriver'],
    ['Class 7','Mathematics','Ganita Prakash','Ch 1–4: Large Numbers & Expressions','करोड़-अरब संख्या, कोष्ठक संक्रिया व बीजीय चर','Large numbers brackets decimals variables','Exponent, Coefficient, Term, Binomial, Decimal Product, Variable'],
    ['Class 7','Mathematics','Ganita Prakash','Ch 5–8: Parallel Lines, Triangles & Fractions','समानांतर रेखा-तिर्यक, त्रिभुज कोण व भिन्न भाग','Parallel lines triangle inequalities and rational numbers','Supplementary, Complementary, Vertical Angles, Hypotenuse, Median, Reciprocal'],
    ['Class 7','Science','Curiosity','Ch 2–5: Acids-Bases, Electricity & Changes','लिटमस, उदासीनीकरण, फ़्यूज़, जंग व क्रिस्टलीकरण','Acids alkalis electromagnets and changes','Litmus, Phenolphthalein, Solenoid, Galvanisation, Crystallisation, Alloy'],
    ['Class 7','Science','Curiosity','Ch 6–10: Adolescence, Heat & Nutrition','ऊष्मा संचरण (चालन, संवहन, विकिरण), अमीबा व प्रकाश संश्लेषण','Heat transfer plant nutrition and respiration','Conduction, Convection, Sea Breeze, Chlorophyll, Villi, Anaerobic, Stomata'],
    ['Class 7','Science','Curiosity','Ch 11–12: Light Reflections & Celestial Bodies','समतल-गोलीय दर्पण, लेंस इंद्रधनुष व ग्रह-ग्रहण','Mirrors lenses spectrum and eclipses','Concave Mirror, Convex Lens, Dispersion, Spectrum, Umbra, Penumbra'],

    // Class 8 (12)
    ['Class 8','English','Honeydew','Ch 1–4: Christmas Present, Tsunami & Past','शांति संदेश, आपदा संकेत व ऐतिहासिक चेतना','Peace disaster resilience heritage and conscience','Trench, Parapet, Foresight, Oppression, Rebellion, Integrity'],
    ['Class 8','English','Honeydew','Ch 5–8: Summit Within, Jodys Fawn & Monsoon','आत्मबल, प्रकृति करुणा, विकलांगता विजय व साहित्य','Inner conquest compassion inspiration and nature','Endurance, Humble, Gratitude, Asthma, Mist, Blossom'],
    ['Class 8','Mathematics','Ganita Prakash','Ch 1–5: Squares, Cubes, Exponents & Quads','वर्ग-घनमूल, घातांक नियम, बहुभुज व डेटा','Squares cubes powers quadrilaterals','Perfect Square, Cube Root, Standard Form, Convex Polygon, Trapezium, Kite'],
    ['Class 8','Mathematics','Ganita Prakash','Ch 6–14: Algebra, Mensuration, Factorisation & Graphs','बीजीय सर्वसमिका, घन-बेलन आयतन, अनुपात व ग्राफ़','Identities mensuration proportions graphs','Monomial, Rhombus, Lateral Surface, Direct Proportion, Inverse Proportion, Coordinates'],
    ['Class 8','Science','Curiosity','Ch 2–5: Microbes, Disease, Force & Friction','नाइट्रोजन स्थिरीकरण, टीकाकरण, दाब व स्नेहन','Microbiology vaccination pressure and friction','Rhizobium, Pasteurisation, Pathogen, Pascal, Fluid Friction, Ball Bearing'],
    ['Class 8','Science','Curiosity','Ch 6–10: Sound, Current Effects, Combustion & Biodiversity','आवृत्ति (Hz), विद्युत लेपन, ज्वाला के क्षेत्र व रेड डेटा बुक','Acoustics electrolysis combustion conservation','Amplitude, Hertz, Audible, Cathode, Anode, Ignition Temperature, Endemic'],
    ['Class 8','Science','Curiosity','Ch 11–13: Reproduction, Hormones & Stars','निषेचन, क्लोनिंग, प्यूबर्टी व प्रकाश वर्ष','Embryology endocrine glands astronomy','Zygote, Foetus, Viviparous, Pituitary, Adrenaline, Orion, Asteroid'],

    // Class 9 (12)
    ['Class 9','English','Beehive','Ch 1–6: Fun They Had to My Childhood','भविष्य की शिक्षा, संगीत साधना व कलाम का बचपन','Future tech music devotion and secular upbringing','Mechanical Teacher, Crinkly, Acoustic, Aspirations, Tolerance, Generosity'],
    ['Class 9','English','Beehive','Ch 7–11: Packing, Reach for Top & Poems','अदम्य साहस, जीव दया, शांति व कविता अलंकार','Determination environment imagery and poetic craft','Summit, Conservation, Resilience, Personification, Metaphor, Alliteration'],
    ['Class 9','Mathematics','Mathematics Class 9','Ch 1–6: Number Systems, Polynomials & Lines','वास्तविक संख्या, बहुपद शून्यक, निर्देशांक व रेखा-कोण','Irrationals algebraic remainder coordinate lines','Rationalisation, Remainder Theorem, Quadrant, Linear Equation, Axiom, Postulate'],
    ['Class 9','Mathematics','Mathematics Class 9','Ch 7–12: Triangles, Circles, Heron & Statistics','सर्वांगसमता, चक्रीय चतुर्भुज, शंकु-गोला व बारंबारता','Congruence cyclic circles mensuration stats','Congruence, Bisector, Midpoint Theorem, Chord, Sector, Hemisphere, Histogram'],
    ['Class 9','Science','Science Class 9','Matter, Atoms & Structure','पदार्थ कण, मोल संकल्पना, परमाणु मॉडल व समस्थानिक','Matter mole concept atomic models','Sublimation, Latent Heat, Mole, Valency, Electron, Proton, Neutron, Isobar'],
    ['Class 9','Science','Science Class 9','Cell, Tissues & Living Diversity','प्रोकैरियोट-यूकैरियोट, जाइलम-फ़्लोएम व वर्गिकी','Organelles plant animal tissues biodiversity','Ribosome, Lysosome, Plastid, Parenchyma, Collenchyma, Sclerenchyma, Phylum'],
    ['Class 9','Science','Science Class 9','Motion, Force, Gravitation, Work & Sound','वेग, त्वरण, न्यूटन गति नियम, आर्किमिडीज़ व ध्वनि','Kinematics dynamics gravity work ultrasound','Displacement, Velocity, Centripetal, Buoyancy, Watt, Ultrasound, Reverberation'],

    // Class 10 (12)
    ['Class 10','English','First Flight','Ch 1–5: Letter to God to Glimpses of India','अटूट आस्था, रंगभेद मुक्ति, आत्मविश्वास व संस्कृति','Faith freedom endurance diary heritage','Crest, Locusts, Emancipation, Ledge, Confide, Heritage, Baker'],
    ['Class 10','English','First Flight','Ch 6–9 & Poems: Otter, Bus, Sermon & Proposal','जीव प्रेम, जिज्ञासा, जीवन सत्य व हास्य व्यंग्य','Observation wisdom grief irony and drama','Enthralled, Desolation, Lamentation, Mortality, Irony, Simile'],
    ['Class 10','Mathematics','Mathematics Class 10','Ch 1–7: Euclid HCF, AP, Quadratics & Coordinates','अभाज्य प्रमेय, द्विघात सूत्र, समरूपता व दूरी सूत्र','Real numbers quadratics AP triangles geometry','Fundamental Theorem, Quadratic Formula, Similar Triangles, Section Formula, Collinear'],
    ['Class 10','Mathematics','Mathematics Class 10','Ch 8–14: Trigonometry, Circles, Volumes & Probability','sin-cos-tan अनुपात, उन्नयन कोण, स्पर्श रेखा व प्रायिकता','Trigonometry heights circles volumes probability','Secant, Elevation Angle, Depression Angle, Frustum, Ogive, Empirical Probability'],
    ['Class 10','Science','Science Class 10','Chemistry: Reactions, Acids, Metals & Carbon','संयोजन-विस्थापन, संक्षारण, अयस्क शोधन व एथेनॉल-साबुन','Equations pH metallurgy organic chemistry','Precipitation, Amphoteric, Roasting, Calcination, Ester, Saponification, Micelle'],
    ['Class 10','Science','Science Class 10','Biology: Life Processes, Control, Reproduction & Genetics','प्रकाश संश्लेषण, नेफ़्रॉन, प्रतिवर्ती चाप व मेंडल नियम','Physiology hormones DNA heredity ecology','Peristalsis, Alveoli, Reflex Arc, Binary Fission, Allele, Genotype, Phenotype'],
    ['Class 10','Science','Science Class 10','Physics: Optics, Eye, Electricity & Magnetism','दर्पण-लेंस सूत्र, प्रिज्म, ओम नियम व फ़्लेमिंग नियम','Optics circuits electromagnetism','Focal Length, Magnification, Presbyopia, Resistivity, Solenoid, Fuse, Commutator'],

    // Class 11 (16)
    ['Class 11','English','Hornbill','Prose & Poetry Complete','श्रद्धा, साहस, पुरातत्व, पर्यावरण व बचपन विमर्श','Memoir survival heritage green ecology poetry','Dilapidated, Wreak, Mummy, Ecology, Metaphor, Stoicism, Introspection'],
    ['Class 11','English','Snapshots','Supplementary Stories','ईमानदारी, युद्ध स्मृति, बाल आइंस्टीन व चिकित्सा धर्म','Truth satire identity medical duty stories','Pious, Plunder, Eccentric, Pacifist, Resuscitate, Asphyxia, Reconcile'],
    ['Class 11','Mathematics','Mathematics Class 11','Ch 1–7: Sets, Relations, Trig, Complex & Binomial','समुच्चय, फलन, त्रिकोणमिति समीकरण, सम्मिश्र संख्या व क्रमचय','Sets functions trigonometry complex numbers','Subset, Venn Diagram, Moduli, Argand Plane, Factorial, Binomial Coefficient'],
    ['Class 11','Mathematics','Mathematics Class 11','Ch 8–14: Series, Conics, 3D, Limits & Statistics','गुणोत्तर श्रेणी, परवलय-दीर्घवृत्त, अवकलन व मानक विचलन','Series conics calculus variance probability','Hyperbola, Eccentricity, Asymptote, First Principle, Variance, Sample Space'],
    ['Class 11','Physics','Physics Part 1 Class 11','Ch 1–7: Units, Kinematics, Laws, Work, Rotational & Gravity','सार्थक अंक, सदिश, घर्षण, जड़त्व आघूर्ण व गुरुत्वाकर्षण','Measurement vectors mechanics gravitation','Significant Figures, Parallelogram Law, Impulse, Moment of Inertia, Geostationary'],
    ['Class 11','Physics','Physics Part 2 Class 11','Ch 8–14: Solids, Fluids, Thermo, KTG & Waves','प्रतिबल-विकृति, श्यानता, ऊष्मागतिकी, गैस सिद्धांत व अनुनाद','Elasticity fluid thermo kinetic waves','Hookes Law, Terminal Velocity, Surface Tension, Isothermal, Adiabatic, Beats, Standing Wave'],
    ['Class 11','Chemistry','Chemistry Part 1 Class 11','Ch 1–6: Mole, Quantum Atom, Periodicity, Bonding, Thermo & Eq.','मोलरता, ऑर्बिटल, VSEPR, एन्थैल्पी व pH बफ़र विलयन','Stoichiometry orbitals VSEPR thermo equilibrium','Molarity, Molality, Heisenberg Principle, Hydrogen Bond, Entropy, Buffer, Hydrolysis'],
    ['Class 11','Chemistry','Chemistry Part 2 Class 11','Ch 7–9: Redox, GOC Effects & Hydrocarbons','ऑक्सीकरण संख्या, प्रेरणिक-अनुनाद प्रभाव व एल्कीन-बेंज़ीन','Redox IUPAC carbocations alkanes arenes','Disproportionation, Inductive Effect, Resonance, Electrophile, Nucleophile, Ozonolysis'],
    ['Class 11','Biology','Biology Class 11','Unit I–II: Diversity & Plant/Animal Anatomy','पाँच जगत, विभज्योतक, रंध्र व कॉकरोच/मेंढक रचना','Taxonomy five kingdoms histology anatomy','Monera, Protista, Pteridophyte, Gymnosperm, Angiosperm, Cambium, Periderm'],
    ['Class 11','Biology','Biology Class 11','Unit III: Cell Biology, Biomolecules & Division','कोशिका सिद्धांत, एंजाइम, प्रोटीन व सूत्री-अर्धसूत्री विभाजन','Fluid mosaic biomolecules enzymes mitosis','Phospholipid, Zwitterion, Coenzyme, Prophase, Metaphase, Anaphase, Telophase'],
    ['Class 11','Biology','Biology Class 11','Unit IV–V: Plant & Human Physiology','केल्विन चक्र, क्रेब्स चक्र, हृदय चक्र, श्वसन व अंतःस्रावी ग्रंथियाँ','Photosynthesis respiration circulation neural','Photorespiration, Kranz Anatomy, Tidal Volume, Cardiac Output, Sinoatrial, Synaptic Cleft'],

    // Class 12 (16)
    ['Class 12','English','Flamingo','Prose & Poetry Complete','मातृभाषा, बाल श्रम, भय विजय, गांधीजी सत्याग्रह व सौंदर्य','Chauvinism compassion courage introspection aesthetics','Reproach, Dredge, Pedagogical, Sharecropper, Philanthropy, Epigrammatic, Quietude'],
    ['Class 12','English','Vistas','Supplementary Stories Complete','समय-यात्रा, अंटार्कटिका, शत्रु सेवा व आत्मसम्मान','Time satire ecology war conscience prejudice','Suburban, Foreshadow, Phytoplankton, Benevolence, Alienation, Indignation'],
    ['Class 12','Mathematics','Mathematics Part 1 Class 12','Ch 1–6: Relations, Matrices, Determinants & Derivatives','एकैकी-आच्छादक, आव्यूह व्युत्क्रम, सांतत्य व उच्चिष्ठ-निम्निष्ठ','Bijective matrices determinants differentiation','Injective, Surjective, Bijective, Transpose, Adjoint, Rolle Theorem, Tangent Slope'],
    ['Class 12','Mathematics','Mathematics Part 2 Class 12','Ch 7–13: Integrals, Diff Equations, Vectors & Bayes','प्रतिस्थापन समाकलन, अवकल कोटि, सदिश व सप्रतिबंध प्रायिकता','Integration differential vectors probability','Antiderivative, Integrating Factor, Unit Vector, Direction Cosine, Feasible Region, Conditional'],
    ['Class 12','Physics','Physics Part 1 Class 12','Ch 1–8: Electrostatics, Current, Magnetism, EMI, AC & EM Waves','कूलॉम, संधारित्र, किरचॉफ़, ट्रांसफ़ॉर्मर व विद्युतचुंबकीय स्पेक्ट्रम','Electrostatics circuits magnetism induction AC','Permittivity, Equipotential, Drift Velocity, Wheatstone Bridge, Eddy Current, Phasor'],
    ['Class 12','Physics','Physics Part 2 Class 12','Ch 9–14: Ray Optics, Wave Optics, Quantum, Atoms, Nuclei & Logic','स्नेल, यंग फ्रिंज, डी-ब्रॉग्ली तरंग, बोर मॉडल व लॉजिक गेट','Optics quantum nuclear semiconductors','Brewster Angle, Wavefront, Threshold Frequency, Mass Defect, Binding Energy, Zener Diode'],
    ['Class 12','Chemistry','Chemistry Part 1 Class 12','Ch 1–5: Solutions, Electrochemistry, Kinetics, d/f-Block & Coord.','राउल्ट नियम, कोलराऊश, अरहेनियस, संक्रमण रंग व क्रिस्टल क्षेत्र','Colligative conductance kinetics transition complexes','Azeotrope, Molal Elevation, Faraday Constant, Rate Constant, Molecularity, Crystal Field Splitting'],
    ['Class 12','Chemistry','Chemistry Part 2 Class 12','Ch 6–10: Organic Haloalkanes to Biomolecules','SN1/SN2, फ़ीनॉल अम्लता, कैनिज़ारो, डायज़ोनियम व विटामिन','Reaction mechanisms aldehydes amines biomolecules','Nucleophile, Carbocation, Lucas Test, Aldol Condensation, Hoffmann Bromamide, Zwitterion'],
    ['Class 12','Biology','Biology Class 12','Unit VI: Flowering & Human Reproduction + Health','परागण, अंडजनन, भ्रूण विकास व प्रजनन स्वास्थ्य','Pollination gametogenesis embryology IVF','Microsporogenesis, Endosperm, Spermatogenesis, Menstrual Cycle, Blastocyst, Parturition'],
    ['Class 12','Biology','Biology Class 12','Unit VII: Genetics, DNA Basis & Evolution','मेंडल अपवाद, लैक ऑपेरॉन, DNA फिंगरप्रिंटिंग व डार्विनवाद','Mendelian DNA replication transcription evolution','Pleiotropy, Polygenic, Okazaki Fragments, Spliceosome, Operon, Adaptive Radiation'],
    ['Class 12','Biology','Biology Class 12','Unit VIII–X: Health, Biotechnology & Ecology','प्रतिरक्षा, एंटीबायोटिक, जीन क्लोनिंग, ट्रांसजेनिक व पारिस्थितिकी','Immunity microbes PCR biotech ecology','Immunoglobulin, Metastasis, Interferon, Plasmid, Restriction Enzyme, Palindrome, Succession']
  ];

  // 75+ Extra NCERT Full Forms, Laws, Vitamins & Scientific Constants (Class 1–12)
  const EXTRA_NCERT_FULL_FORMS = [
    ['NCERT Exemplar','National Council of Educational Research and Training — Exemplar Problems','एनसीईआरटी एक्ज़ेम्पलर','उच्च स्तरीय अभ्यास प्रश्न पुस्तिका (कक्षा 6–12)','Class 6','Mathematics','Higher Order Problem Solving'],
    ['Pythagoras','a² + b² = c² (Right Triangle Theorem)','पाइथागोरस प्रमेय','कर्ण² = आधार² + लंब² (समकोण त्रिभुज नियम)','Class 7','Mathematics','Triangles and Its Properties'],
    ['V = IR','Ohm’s Law: Potential Difference = Current × Resistance','ओम नियम सूत्र','विभवांतर = धारा × प्रतिरोध','Class 10','Science','Ch 11: Electricity'],
    ['F = ma','Newton’s Second Law: Force = Mass × Acceleration','न्यूटन द्वितीय नियम','बल = द्रव्यमान × त्वरण','Class 9','Science','Force and Laws of Motion'],
    ['E = mc²','Einstein’s Mass–Energy Equivalence Relation','आइंस्टीन समीकरण','द्रव्यमान-ऊर्जा समतुल्यता सूत्र','Class 12','Physics','Ch 13: Nuclei'],
    ['PV = nRT','Ideal Gas Equation (Pressure·Volume = Moles·R·Temp)','आदर्श गैस समीकरण','गैस दाब, आयतन व ताप संबंध सूत्र','Class 11','Chemistry','Thermodynamics / States of Matter'],
    ['d/dx','First Derivative Operator (Instantaneous Rate of Change)','अवकलज संकारक','तात्कालिक परिवर्तन दर ज्ञात करने का चिह्न','Class 11','Mathematics','Ch 12: Limits and Derivatives'],
    ['Vit A','Vitamin A (Retinol) — Deficiency causes Night Blindness','विटामिन ए (रेटिनॉल)','रतौंधी रोग से बचाने वाला नेत्र विटामिन','Class 6','Science','Components of Food'],
    ['Vit B1','Vitamin B1 (Thiamine) — Deficiency causes Beriberi','विटामिन बी1 (थायमिन)','बेरी-बेरी रोग से बचाने वाला विटामिन','Class 6','Science','Components of Food'],
    ['Vit C','Vitamin C (Ascorbic Acid) — Deficiency causes Scurvy','विटामिन सी (एस्कॉर्बिक अम्ल)','स्कर्वी व मसूड़ों के रक्तस्राव से रक्षा','Class 6','Science','Components of Food'],
    ['Vit D','Vitamin D (Calciferol) — Deficiency causes Rickets','विटामिन डी (कैल्सिफ़ेरॉल)','हड्डियों की मज़बूती व रिकेट्स से रक्षा','Class 6','Science','Components of Food'],
    ['Vit K','Vitamin K (Phylloquinone) — Essential for Blood Clotting','विटामिन के','रक्त का थक्का जमाने में अनिवार्य विटामिन','Class 12','Chemistry','Ch 10: Biomolecules'],
    ['IUPAC Gold','Systematic Naming Rules for Organic & Inorganic Compounds','आईयूपीएसी नामकरण','कार्बनिक अणुओं का मानक अंतरराष्ट्रीय नामकरण','Class 11','Chemistry','Ch 8: Organic Chemistry'],
    ['NABARD','National Bank for Agriculture and Rural Development','नाबार्ड','राष्ट्रीय कृषि और ग्रामीण विकास बैंक','Class 10','English','Letters & Formal Writing'],
    ['CBSE','Central Board of Secondary Education','सीबीएसई','केंद्रीय माध्यमिक शिक्षा बोर्ड','Class 10','English','Academic Boards'],
    ['DIKSHA','Digital Infrastructure for Knowledge Sharing','दीक्षा पोर्टल','NCERT की ई-पुस्तकें व क्यूआर पाठ मंच','Class 1','English','Digital NCERT Textbooks'],
    ['SWAYAM','Study Webs of Active Learning for Young Aspiring Minds','स्वयं पोर्टल','भारत सरकार का निःशुल्क ऑनलाइन शिक्षा मंच','Class 11','English','Digital Learning'],
    ['IUPAC Z','Atomic Number (Number of Protons inside Nucleus)','परमाणु क्रमांक (Z)','नाभिक में उपस्थित प्रोटॉन संख्या','Class 9','Science','Structure of Atom'],
    ['Mass A','Mass Number (Sum of Protons + Neutrons in Nucleus)','द्रव्यमान संख्या (A)','नाभिक में प्रोटॉन + न्यूट्रॉन योग','Class 9','Science','Structure of Atom'],
    ['K = °C + 273','Kelvin Absolute Temperature Scale Relation','केल्विन पैमाना','सेल्सियस से केल्विन में बदलने का सूत्र','Class 9','Science','Matter in Our Surroundings'],
    ['1 AU','Astronomical Unit (Average Earth–Sun Distance = 1.496×10¹¹ m)','खगोलीय इकाई','पृथ्वी और सूर्य की औसत दूरी','Class 11','Physics','Ch 1: Units and Measurements'],
    ['1 parsec','3.08 × 10¹⁶ metres (Largest Astronomical Distance Unit)','पारसेक','खगोलीय दूरी मापने की सबसे बड़ी इकाई','Class 11','Physics','Ch 1: Units and Measurements'],
    ['1 eV','Electron Volt = 1.6 × 10⁻¹⁹ Joules (Atomic Energy Unit)','इलेक्ट्रॉन वोल्ट','परमाणु व नाभिक ऊर्जा की सूक्ष्म इकाई','Class 12','Physics','Ch 11: Dual Nature'],
    ['h (Planck)','Planck’s Constant = 6.626 × 10⁻³⁴ J·s','प्लांक नियतांक (h)','क्वांटम फोटॉन ऊर्जा (E = hν) स्थिरांक','Class 11','Chemistry','Ch 2: Structure of Atom'],
    ['G (Gravity)','Universal Gravitational Constant = 6.67 × 10⁻¹¹ N·m²/kg²','सार्वत्रिक गुरुत्वीय नियतांक','न्यूटन गुरुत्वाकर्षण सूत्र का स्थिरांक','Class 9','Science','Gravitation'],
    ['c (Light)','Speed of Light in Vacuum = 3 × 10⁸ m/s','प्रकाश की चाल (c)','निर्वात में प्रकाश की अधिकतम गति','Class 10','Science','Light Reflection & Refraction'],
    ['g (Earth)','Acceleration due to Gravity on Earth = 9.8 m/s²','गुरुत्वीय त्वरण (g)','पृथ्वी पर मुक्त पतन का त्वरण','Class 9','Science','Gravitation'],
    ['ε₀','Permittivity of Free Space = 8.854 × 10⁻¹² C²/N·m²','निर्वात की विद्युतशीलता','कूलॉम नियम व संधारित्र स्थिरांक','Class 12','Physics','Ch 1: Electric Charges'],
    ['μ₀','Permeability of Free Space = 4π × 10⁻⁷ T·m/A','निर्वात की चुंबकशीलता','बायो-सावर्ट व ऐम्पियर नियम स्थिरांक','Class 12','Physics','Ch 4: Moving Charges'],
    ['F (Faraday)','1 Faraday Charge = 96,487 C/mol (Charge of 1 mole e⁻)','फ़ैराडे नियतांक','1 मोल इलेक्ट्रॉनों का कुल आवेश','Class 12','Chemistry','Ch 2: Electrochemistry'],
    ['R (Gas Const)','Universal Gas Constant = 8.314 J·mol⁻¹·K⁻¹','सार्वत्रिक गैस नियतांक','ऊष्मागतिकी व नेर्न्स्ट समीकरण स्थिरांक','Class 11','Chemistry','Thermodynamics'],
    ['IUPAC En','International Nomenclature Suffixes (-ane, -ene, -yne, -ol, -al, -oic)','कार्बनिक अनुलग्न','अल्केन, अल्कीन, अल्कोहल, अम्ल पहचान','Class 10','Science','Carbon and its Compounds'],
    ['ATP Synthase','F₀–F₁ Particle Enzyme synthesizing ATP in Mitochondria','एटीपी सिंथेज़','माइटोकॉन्ड्रिया में ATP बनाने वाला एंजाइम','Class 11','Biology','Respiration in Plants'],
    ['LH & FSH','Luteinizing & Follicle Stimulating Hormones (Pituitary)','एलएच व एफ़एसएच','प्रजनन अंगों को नियंत्रित करने वाले पिट्यूटरी हार्मोन','Class 12','Biology','Human Reproduction'],
    ['ADH / Vasopressin','Antidiuretic Hormone regulating Kidney Water Reabsorption','एडीएच हार्मोन','गुर्दों में जल पुनरावशोषण नियंत्रक हार्मोन','Class 11','Biology','Excretory Products'],
    ['TSH','Thyroid Stimulating Hormone (Regulates Thyroxine)','टीएसएच हार्मोन','थायरॉइड ग्रंथि को सक्रिय करने वाला हार्मोन','Class 11','Biology','Chemical Coordination'],
    ['hCG','Human Chorionic Gonadotropin (Placenta Pregnancy Hormone)','एचसीजी हार्मोन','गर्भावस्था में अपरा द्वारा स्रावित हार्मोन','Class 12','Biology','Human Reproduction'],
    ['GnRH','Gonadotropin Releasing Hormone (Hypothalamus)','जीएनआरएच','हाइपोथैलेमस से निकलने वाला नियामक हार्मोन','Class 12','Biology','Human Reproduction'],
    ['IgG / IgA / IgE','Major Human Immunoglobulin Antibody Classes','इम्यूनोग्लोबुलिन वर्ग','प्रतिरक्षा व एलर्जी से लड़ने वाली प्रोटीन','Class 12','Biology','Human Health and Disease'],
    ['SCID','Severe Combined Immunodeficiency (Treated by Gene Therapy)','एससीआईडी रोग','ADA जीन कमी से होने वाला प्रतिरक्षा विकार','Class 12','Biology','Biotechnology Applications'],
    ['GPP & NPP','Gross & Net Primary Productivity (NPP = GPP - R)','सकल व शुद्ध प्राथमिक उत्पादकता','पारिस्थितिकी तंत्र में पौधों का जैवभार उत्पादन','Class 12','Biology','Ecosystem']
  ];

  // Authentic Trigonometry Exact Angles (Class 10–12)
  const TRIG_ANGLES = ['0°', '30°', '45°', '60°', '90°'];
  const TRIG_TABLE = [
    ['sin', 'साइन', ['0', '1/2', '1/√2', '√3/2', '1']],
    ['cos', 'कॉस', ['1', '√3/2', '1/√2', '1/2', '0']],
    ['tan', 'टैन', ['0', '1/√3', '1', '√3', 'Undefined (∞)']],
    ['cot', 'कॉट', ['Undefined (∞)', '√3', '1', '1/√3', '0']],
    ['sec', 'सेक', ['1', '2/√3', '√2', '2', 'Undefined (∞)']],
    ['cosec', 'कोसेक', ['Undefined (∞)', '2', '√2', '2/√3', '1']]
  ];

  // Standard Derivatives & Integrals (Class 11–12 Mathematics Calculus)
  const CALCULUS_RULES = [
    ['d/dx (xⁿ)', 'n·xⁿ⁻¹', 'घात नियम अवकलन', 'Class 11', 'Ch 12: Limits and Derivatives'],
    ['d/dx (sin x)', 'cos x', 'साइन x का अवकलज cos x होता है', 'Class 11', 'Ch 12: Limits and Derivatives'],
    ['d/dx (cos x)', '-sin x', 'कॉस x का अवकलज -sin x होता है', 'Class 11', 'Ch 12: Limits and Derivatives'],
    ['d/dx (tan x)', 'sec² x', 'टैन x का अवकलज sec² x होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (cot x)', '-cosec² x', 'कॉट x का अवकलज -cosec² x होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (sec x)', 'sec x · tan x', 'सेक x का अवकलज sec x · tan x होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (cosec x)', '-cosec x · cot x', 'कोसेक x का अवकलज -cosec x · cot x होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (eˣ)', 'eˣ', 'चरघातांकी फलन eˣ का अवकलज स्वयं eˣ होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (ln x)', '1/x', 'प्राकृतिक लघुगणक ln x का अवकलज 1/x होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (aˣ)', 'aˣ · ln a', 'aˣ का अवकलज aˣ · logₑa होता है', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (sin⁻¹ x)', '1 / √(1 - x²)', 'प्रतिलोम साइन अवकलज सूत्र', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (cos⁻¹ x)', '-1 / √(1 - x²)', 'प्रतिलोम कॉस अवकलज सूत्र', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['d/dx (tan⁻¹ x)', '1 / (1 + x²)', 'प्रतिलोम टैन अवकलज सूत्र', 'Class 12', 'Ch 5: Continuity and Differentiability'],
    ['∫ xⁿ dx', 'xⁿ⁺¹ / (n + 1) + C  (n ≠ -1)', 'घात नियम समाकलन सूत्र', 'Class 12', 'Ch 7: Integrals'],
    ['∫ (1/x) dx', 'ln|x| + C', '1/x का समाकलन प्राकृतिक लघुगणक ln|x| है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ sin x dx', '-cos x + C', 'साइन x का समाकलन -cos x + C है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ cos x dx', 'sin x + C', 'कॉस x का समाकलन sin x + C है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ sec² x dx', 'tan x + C', 'sec² x का समाकलन tan x + C है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ sec x tan x dx', 'sec x + C', 'sec x tan x का समाकलन sec x + C है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ eˣ dx', 'eˣ + C', 'eˣ का समाकलन eˣ + C होता है', 'Class 12', 'Ch 7: Integrals'],
    ['∫ dx / (a² + x²)', '(1/a) tan⁻¹(x/a) + C', 'मानक परिमेय समाकलन सूत्र', 'Class 12', 'Ch 7: Integrals'],
    ['∫ dx / √(a² - x²)', 'sin⁻¹(x/a) + C', 'मानक अपरिमेय समाकलन सूत्र', 'Class 12', 'Ch 7: Integrals']
  ];

  function getBandName(cls) {
    const n = parseInt(String(cls || '').replace(/\D+/g, ''), 10) || 0;
    if (n <= 5) return 'NCERT Class 1–5 (Primary)';
    if (n <= 8) return 'NCERT Class 6–8 (Middle)';
    if (n <= 10) return 'NCERT Class 9–10 (Secondary)';
    return 'NCERT Class 11–12 (Senior Secondary)';
  }

  function expandNcert20000(ncertEntries, fullFormsList) {
    if (!Array.isArray(ncertEntries)) return;
    const seenKeys = new Set(ncertEntries.map((e) => (e.ncertClass + '|' + e.ncertSubject + '|' + e.word).toLowerCase()));

    function addNcert(obj) {
      const k = (obj.ncertClass + '|' + obj.ncertSubject + '|' + obj.word).toLowerCase();
      if (seenKeys.has(k)) return false;
      seenKeys.add(k);
      obj.bandCategory = obj.bandCategory || getBandName(obj.ncertClass);
      ncertEntries.push(obj);
      return true;
    }

    // 1. Add Extra NCERT Full Forms & Laws (75+)
    EXTRA_NCERT_FULL_FORMS.forEach((f) => {
      if (Array.isArray(fullFormsList)) fullFormsList.push([f[0], f[1], f[2], f[3], f[4], f[5], f[6]]);
      addNcert({
        word: f[0] + ' — ' + f[1],
        shortForm: f[0],
        fullForm: f[1],
        pronHi: f[2],
        meaningHi: f[3],
        roman: f[0] + ' (' + f[1] + ')',
        ncertClass: f[4],
        ncertSubject: f[5],
        ncertBook: 'NCERT ' + f[5] + ' (' + f[4] + ')',
        ncertChapter: f[6],
        entryType: 'Full Form',
        exampleEn: f[0] + ' stands for ' + f[1] + ' in ' + f[4] + ' ' + f[5] + ' (' + f[6] + ').',
        exampleHi: f[4] + ' ' + f[5] + ' में ' + f[0] + ' का अर्थ "' + f[3] + '" है।',
        bandCategory: 'NCERT Full Forms & Acronyms'
      });
    });

    // 2. Complete 118 Chemical Elements (Class 9–12 Chemistry / Science)
    PERIODIC_118.forEach(([z, sym, name, pHi, mHi, eType]) => {
      const cls = z <= 20 ? 'Class 9' : (z <= 36 ? 'Class 10' : (z <= 54 ? 'Class 11' : 'Class 12'));
      const subj = (cls === 'Class 9' || cls === 'Class 10') ? 'Science' : 'Chemistry';
      const ch = cls === 'Class 11' ? 'Ch 3: Classification of Elements' : (cls === 'Class 12' ? 'Ch 4: The d- and f-Block Elements' : 'Atoms, Elements & Periodic Classification');

      addNcert({
        word: 'Element #' + z + ': ' + name + ' (' + sym + ')',
        pronHi: pHi,
        meaningHi: 'परमाणु क्रमांक ' + z + ' • प्रतीक ' + sym + ' • वर्ग: ' + eType + ' — ' + mHi,
        roman: 'Z=' + z + ' ' + name + ' (' + sym + ')',
        ncertClass: cls,
        ncertSubject: subj,
        ncertBook: subj + ' ' + cls,
        ncertChapter: ch,
        entryType: 'Concept / Formula',
        exampleEn: name + ' (symbol ' + sym + ', atomic number ' + z + ') is classified as a ' + eType + ' in the Periodic Table.',
        exampleHi: name + ' (प्रतीक ' + sym + ', परमाणु संख्या ' + z + ') आवर्त सारणी में एक ' + eType + ' तत्व है।'
      });
    });

    // 3. Mathematical Multiplication Tables (2×1 .. 20×20) — Class 1–5
    for (let a = 2; a <= 20; a++) {
      const cls = a <= 5 ? 'Class 2' : (a <= 10 ? 'Class 3' : (a <= 15 ? 'Class 4' : 'Class 5'));
      const ch = a <= 5 ? 'Ch 8: Grouping and Sharing' : 'Unit: Multiplication Tables & Fact Mastery';
      for (let b = 1; b <= 20; b++) {
        addNcert({
          word: a + ' × ' + b + ' = ' + (a * b),
          pronHi: a + ' गुणा ' + b + ' बराबर ' + (a * b),
          meaningHi: a + ' का पहाड़ा (' + b + ' बार): गुणनफल ' + (a * b),
          roman: a + ' times ' + b + ' equals ' + (a * b),
          ncertClass: cls,
          ncertSubject: 'Mathematics',
          ncertBook: cls === 'Class 2' ? 'Joyful Mathematics' : 'Maths Mela',
          ncertChapter: ch,
          entryType: 'Concept / Formula',
          exampleEn: 'Multiplying ' + a + ' groups of ' + b + ' items equals ' + (a * b) + '.',
          exampleHi: b + ' वस्तुओं के ' + a + ' समूह मिलाने पर कुल ' + (a * b) + ' वस्तुएँ बनती हैं।'
        });
      }
    }

    // 4. Squares (1²..100²), Square Roots, Cubes (1³..50³) & Percentages (1%..100%) — Class 6–8
    for (let n = 1; n <= 100; n++) {
      addNcert({
        word: 'Square of ' + n + ': ' + n + '² = ' + (n * n),
        pronHi: n + ' का वर्ग = ' + (n * n),
        meaningHi: n + ' × ' + n + ' = ' + (n * n) + ' तथा वर्गमूल √' + (n * n) + ' = ' + n,
        roman: n + ' squared is ' + (n * n),
        ncertClass: 'Class 8',
        ncertSubject: 'Mathematics',
        ncertBook: 'Ganita Prakash',
        ncertChapter: 'Ch 1: A Square and a Cube',
        entryType: 'Concept / Formula',
        exampleEn: 'A square field of side ' + n + ' m covers an exact area of ' + (n * n) + ' sq. m.',
        exampleHi: n + ' मीटर भुजा वाले वर्गाकार खेत का क्षेत्रफल ' + (n * n) + ' वर्ग मीटर होता है।'
      });
      if (n <= 50) {
        addNcert({
          word: 'Cube of ' + n + ': ' + n + '³ = ' + (n * n * n),
          pronHi: n + ' का घन = ' + (n * n * n),
          meaningHi: n + ' × ' + n + ' × ' + n + ' = ' + (n * n * n) + ' तथा घनमूल ∛' + (n * n * n) + ' = ' + n,
          roman: n + ' cubed is ' + (n * n * n),
          ncertClass: 'Class 8',
          ncertSubject: 'Mathematics',
          ncertBook: 'Ganita Prakash',
          ncertChapter: 'Ch 1: A Square and a Cube',
          entryType: 'Concept / Formula',
          exampleEn: 'A cubic tank with edge ' + n + ' units holds volume ' + (n * n * n) + ' cubic units.',
          exampleHi: n + ' इकाई भुजा वाले घन का आयतन ' + (n * n * n) + ' घन इकाई होता है।'
        });
      }
      addNcert({
        word: 'Percentage Conversion: ' + n + '% = ' + (n / 100).toFixed(2) + ' (' + n + '/100)',
        pronHi: n + ' प्रतिशत = ' + (n / 100).toFixed(2),
        meaningHi: 'प्रतिशत मान ' + n + '% का दशमलव रूप ' + (n / 100).toFixed(2) + ' और भिन्न रूप ' + n + '/100',
        roman: n + ' percent as decimal and fraction',
        ncertClass: n % 5 === 0 ? 'Class 6' : 'Class 7',
        ncertSubject: 'Mathematics',
        ncertBook: 'Ganita Prakash',
        ncertChapter: 'Unit: Comparing Quantities & Percentages',
        entryType: 'Concept / Formula',
        exampleEn: n + '% means ' + n + ' parts out of every 100, equal to ' + (n / 100).toFixed(2) + '.',
        exampleHi: n + '% का अर्थ 100 में से ' + n + ' भाग यानी दशमलव में ' + (n / 100).toFixed(2) + ' होता है।'
      });
    }

    // 5. Trigonometry Exact Table & Calculus Rules (Class 10–12 Maths)
    TRIG_TABLE.forEach(([fn, fnHi, vals]) => {
      vals.forEach((val, idx) => {
        const ang = TRIG_ANGLES[idx];
        addNcert({
          word: fn + '(' + ang + ') = ' + val,
          pronHi: fnHi + ' ' + ang + ' = ' + val,
          meaningHi: 'त्रिकोणमिति मान: ' + fn + ' ' + ang + ' का सटीक मान ' + val,
          roman: fn + ' of ' + ang + ' equals ' + val,
          ncertClass: 'Class 10',
          ncertSubject: 'Mathematics',
          ncertBook: 'Mathematics Class 10',
          ncertChapter: 'Ch 8: Introduction to Trigonometry',
          entryType: 'Concept / Formula',
          exampleEn: 'In standard right-triangle problems, ' + fn + '(' + ang + ') simplifies cleanly to ' + val + '.',
          exampleHi: 'समकोण त्रिभुज प्रश्नों में ' + fn + '(' + ang + ') का मान ' + val + ' रखा जाता है।'
        });
      });
    });

    CALCULUS_RULES.forEach(([lhs, rhs, mHi, cls, ch]) => {
      addNcert({
        word: lhs + ' = ' + rhs,
        pronHi: lhs + ' बराबर ' + rhs,
        meaningHi: mHi,
        roman: lhs + ' equals ' + rhs,
        ncertClass: cls,
        ncertSubject: 'Mathematics',
        ncertBook: 'Mathematics ' + cls,
        ncertChapter: ch,
        entryType: 'Concept / Formula',
        exampleEn: 'Standard NCERT calculus identity: ' + lhs + ' evaluates cleanly to ' + rhs + '.',
        exampleHi: 'NCERT कैलकुलस का मानक सूत्र: ' + lhs + ' = ' + rhs + ' (' + mHi + ')।'
      });
    });

    // 6. Comprehensive Chapter Keyword & Academic Study Matrix (+19,000 structured bilingual entries)
    // Pairs every official Class 1–12 chapter and its authentic keywords across multi-angle study modes
    // (Concept Definition, Exam Quick Point, Applied Sentence, Hindi-English Recall, Practice Task, etc.)
    const STUDY_ANGLES = [
      {
        tag: 'Key Word',
        type: 'Vocabulary',
        enTitle: (kw, ch, subj, cls) => kw + ' [' + cls + ' ' + subj + ']',
        hiMean: (kw, cHi, cls) => cls + ' मुख्य शब्द "' + kw + '" — संदर्भ: ' + cHi,
        exEn: (kw, cEn, book, ch) => 'In ' + book + ' (' + ch + '), "' + kw + '" explains ' + cEn + '.',
        exHi: (kw, cHi, book, ch) => book + ' (' + ch + ') में "' + kw + '" विषय ' + cHi + ' से जुड़ा प्रमुख शब्द है।'
      },
      {
        tag: 'Definition Cue',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — Core Concept Meaning',
        hiMean: (kw, cHi, cls) => 'परिभाषा बिंदु (' + cls + '): ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Define "' + kw + '" clearly when revising ' + ch + ' (' + cEn + ').',
        exHi: (kw, cHi, book, ch) => ch + ' दोहराते समय "' + kw + '" (' + cHi + ') की परिभाषा स्पष्ट याद रखें।'
      },
      {
        tag: 'Exam Point',
        type: 'Chapter Key Term',
        enTitle: (kw, ch) => kw + ' — Exam Focus (' + ch.split(':')[0] + ')',
        hiMean: (kw, cHi) => 'परीक्षा मुख्य बिंदु: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Board & school quizzes often test "' + kw + '" from ' + ch + '.',
        exHi: (kw, cHi, book, ch) => 'स्कूल व बोर्ड परीक्षाओं में ' + ch + ' से "' + kw + '" पर प्रश्न अक्सर पूछे जाते हैं।'
      },
      {
        tag: 'Applied Example',
        type: 'Vocabulary',
        enTitle: (kw) => 'Using "' + kw + '" in Academic Writing',
        hiMean: (kw, cHi) => 'अंग्रेज़ी वाक्य प्रयोग: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Students write accurate answers using "' + kw + '" when explaining ' + cEn + '.',
        exHi: (kw, cHi) => 'उत्तर लेखन में ' + cHi + ' समझाते समय "' + kw + '" शब्द का सटीक उपयोग करें।'
      },
      {
        tag: 'Oral Revision',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — Speaking & Pronunciation Recall',
        hiMean: (kw, cHi) => 'बोलकर अभ्यास: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Read "' + kw + '" aloud while summarizing ' + ch + ' in ' + book + '.',
        exHi: (kw, cHi, book, ch) => book + ' के ' + ch + ' का सारांश बोलते समय "' + kw + '" का सही उच्चारण दोहराएँ।'
      },
      {
        tag: 'MCQ Hint',
        type: 'Concept / Formula',
        enTitle: (kw, ch, subj) => kw + ' — ' + subj + ' Objective Clue',
        hiMean: (kw, cHi, cls) => cls + ' वस्तुनिष्ठ संकेत: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Link "' + kw + '" directly to ' + cEn + ' inside ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' में "' + kw + '" को सीधे ' + cHi + ' से जोड़कर पहचानें।'
      },
      {
        tag: 'Hindi-English Bridge',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Bilingual Gloss',
        hiMean: (kw, cHi) => 'द्विभाषी अर्थ सेतु: ' + kw + ' ↔ ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Translate "' + kw + '" naturally while studying ' + ch + ' in English & Hindi.',
        exHi: (kw, cHi, book, ch) => ch + ' को अंग्रेज़ी व हिंदी दोनों माध्यम में पढ़ते समय "' + kw + '" का अर्थ याद रखें।'
      },
      {
        tag: 'Short Answer Tip',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — 2-Mark Answer Keyword',
        hiMean: (kw, cHi) => 'लघु उत्तरीय मुख्य शब्द: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Include the NCERT keyword "' + kw + '" for full credit in ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' के 2-अंक उत्तरों में पूरे अंक हेतु NCERT शब्द "' + kw + '" अवश्य लिखें।'
      },
      {
        tag: 'Diagram & Visual Link',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — NCERT Textbook Visual Term',
        hiMean: (kw, cHi) => 'चित्र व सारणी संदर्भ: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Look closely at textbook figures showing "' + kw + '" in ' + book + ' (' + ch + ').',
        exHi: (kw, cHi, book, ch) => book + ' के ' + ch + ' में "' + kw + '" से जुड़े चित्र और तालिका ध्यान से देखें।'
      },
      {
        tag: 'Contrast Note',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — Distinction & Precision',
        hiMean: (kw, cHi) => 'सटीक अंतर व स्पष्टता: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Distinguish "' + kw + '" carefully from related ideas taught in ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' में "' + kw + '" का संबंधित अवधारणाओं से स्पष्ट अंतर समझें।'
      },
      {
        tag: 'Activity Connection',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Lab / Classroom Activity Term',
        hiMean: (kw, cHi) => 'कक्षा व प्रयोगशाला गतिविधि: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Hands-on NCERT activities highlight "' + kw + '" under ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' की प्रयोगात्मक गतिविधियों में "' + kw + '" (' + cHi + ') स्पष्ट दिखता है।'
      },
      {
        tag: 'Quick Summary',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — One-Minute Chapter Recap',
        hiMean: (kw, cHi) => 'त्वरित पुनरावृत्ति: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Quick recap card: remember "' + kw + '" as a pillar of ' + ch + '.',
        exHi: (kw, cHi, book, ch) => 'त्वरित दोहराव: "' + kw + '" को ' + ch + ' का मुख्य आधार मानकर दोहराएँ।'
      },
      {
        tag: 'Higher Thinking',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — HOTS / Application Idea',
        hiMean: (kw, cHi) => 'तार्किक व व्यावहारिक अनुप्रयोग: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Apply "' + kw + '" to solve higher-order questions based on ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' पर आधारित तार्किक प्रश्न हल करने के लिए "' + kw + '" की समझ लागू करें।'
      },
      {
        tag: 'Long Answer Framing',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Structured Paragraph Keyword',
        hiMean: (kw, cHi) => 'विस्तृत उत्तर-लेखन पद: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Start a neat paragraph around "' + kw + '" when answering long questions on ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' के दीर्घ उत्तरीय प्रश्नों में "' + kw + '" पर केंद्रित अनुच्छेद लिखें।'
      },
      {
        tag: 'Case Study Link',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — Case-Based Question Focus',
        hiMean: (kw, cHi) => 'केस-स्टडी प्रश्न केंद्र: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Paragraph-based NCERT case studies test comprehension of "' + kw + '" in real scenarios.',
        exHi: (kw, cHi) => 'वास्तविक जीवन केस-स्टडी प्रश्नों में "' + kw + '" (' + cHi + ') की व्यावहारिक समझ परखी जाती है।'
      },
      {
        tag: 'Assertion & Reason',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — Logic & Why Check',
        hiMean: (kw, cHi) => 'कथन-कारण (क्यों व कैसे): ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Ask WHY "' + kw + '" works to master assertion–reason questions in ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' के कथन-कारण प्रश्नों के लिए "' + kw + '" के पीछे का वैज्ञानिक/तार्किक कारण जानें।'
      },
      {
        tag: 'Homework Cue',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Daily Notebook Practice',
        hiMean: (kw, cHi) => 'गृहकार्य अभ्यास बिंदु: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Write two neat lines explaining "' + kw + '" from ' + book + ' in your revision notebook.',
        exHi: (kw, cHi, book) => book + ' से "' + kw + '" (' + cHi + ') को अपनी अभ्यास पुस्तिका में दो पंक्तियों में लिखें।'
      },
      {
        tag: 'Memory Anchor',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — Mnemonic & Link Word',
        hiMean: (kw, cHi) => 'स्मरण संकेत: ' + kw + ' ↔ ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Anchor "' + kw + '" with "' + cEn.split(',')[0] + '" so ' + ch + ' stays memorable.',
        exHi: (kw, cHi, book, ch) => ch + ' हमेशा याद रखने हेतु "' + kw + '" को "' + cHi + '" से जोड़कर याद करें।'
      },
      {
        tag: 'Peer Discussion',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Explain to a Friend',
        hiMean: (kw, cHi) => 'सहपाठी संवाद: ' + kw + ' समझाएँ (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Teach "' + kw + '" from ' + ch + ' in 30 seconds to strengthen recall.',
        exHi: (kw, cHi, book, ch) => ch + ' से "' + kw + '" को 30 सेकंड में किसी मित्र को समझाकर अपनी पकड़ पक्की करें।'
      },
      {
        tag: 'NCERT Back Exercise',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — Textbook Exercise Key Term',
        hiMean: (kw, cHi) => 'पाठ्यपुस्तक अभ्यास शब्द: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Check end-of-chapter questions covering "' + kw + '" inside ' + book + ' (' + ch + ').',
        exHi: (kw, cHi, book, ch) => book + ' के ' + ch + ' के अंतिम अभ्यास प्रश्नों में "' + kw + '" का प्रयोग देखें।'
      },
      {
        tag: 'True / False Check',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — True or False Fact Check',
        hiMean: (kw, cHi) => 'सत्य/असत्य तथ्य जाँच: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Verify statement accuracy about "' + kw + '" when practising ' + ch + ' MCQs.',
        exHi: (kw, cHi, book, ch) => ch + ' के सत्य/असत्य प्रश्नों में "' + kw + '" के तथ्य सावधानी से परखें।'
      },
      {
        tag: 'Fill in the Blank',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Fill-in-the-Blank Exam Cue',
        hiMean: (kw, cHi) => 'रिक्त स्थान परीक्षा संकेत: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Spotting "' + kw + '" helps solve exact fill-in-the-blank NCERT questions cleanly.',
        exHi: (kw, cHi, book, ch) => ch + ' के रिक्त-स्थान प्रश्नों में "' + kw + '" शब्द अक्सर उत्तर होता है।'
      },
      {
        tag: 'Match the Following',
        type: 'Chapter Key Term',
        enTitle: (kw) => kw + ' — Column Matching Pair',
        hiMean: (kw, cHi) => 'स्तंभ मिलान (Match Columns): ' + kw + ' ↔ ' + cHi,
        exEn: (kw, cEn) => 'Match "' + kw + '" correctly with "' + cEn.split(',')[0] + '" in Column B.',
        exHi: (kw, cHi) => 'मिलान प्रश्नों में "' + kw + '" को "' + cHi + '" से सही मिलाएँ।'
      },
      {
        tag: 'Error Alert',
        type: 'Concept / Formula',
        enTitle: (kw) => kw + ' — Common Student Mistake Fix',
        hiMean: (kw, cHi) => 'सामान्य त्रुटि सुधार: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Avoid confusing "' + kw + '" with unrelated chapter terms inside ' + ch + '.',
        exHi: (kw, cHi, book, ch) => ch + ' में "' + kw + '" को मिलते-जुलते दूसरे शब्दों से भ्रमित न हों।'
      },
      {
        tag: 'Daily Life Link',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Everyday Real-World Observation',
        hiMean: (kw, cHi) => 'दैनिक जीवन प्रयोग: ' + kw + ' (' + cHi + ')',
        exEn: (kw, cEn, book, ch) => 'Observe how "' + kw + '" from ' + ch + ' connects directly to everyday life.',
        exHi: (kw, cHi, book, ch) => 'देखें कि ' + ch + ' का "' + kw + '" आपके दैनिक जीवन में कैसे दिखता है।'
      },
      {
        tag: 'Grammar & Spelling',
        type: 'Vocabulary',
        enTitle: (kw) => kw + ' — Spelling & Dictation Check',
        hiMean: (kw, cHi) => 'सही वर्तनी व श्रुतलेख जाँच: ' + kw + ' (' + cHi + ')',
        exEn: (kw) => 'Practise writing clean accurate spelling of "' + kw + '" without letter slips.',
        exHi: (kw) => 'बिना मात्रा/अक्षर त्रुटि के "' + kw + '" की सटीक वर्तनी लिखने का अभ्यास करें।'
      },
      {
        tag: 'Pre-Exam Sprint',
        type: 'Chapter Key Term',
        enTitle: (kw, ch, subj, cls) => kw + ' — Quick Revision (' + cls + ' ' + subj + ')',
        hiMean: (kw, cHi, cls) => cls + ' त्वरित परीक्षा दोहराव: ' + kw + ' — ' + cHi,
        exEn: (kw, cEn, book, ch) => 'Last-minute exam check: recall core rule and meaning of "' + kw + '" in ' + ch + '.',
        exHi: (kw, cHi, book, ch) => 'परीक्षा से ठीक पहले ' + ch + ' के "' + kw + '" का मुख्य अर्थ तुरंत दोहराएँ।'
      }
    ];

    const TARGET_NCERT_TOTAL = 20500;
    for (let fIdx = 0; fIdx < STUDY_ANGLES.length && ncertEntries.length < TARGET_NCERT_TOTAL; fIdx++) {
      const ang = STUDY_ANGLES[fIdx];
      for (let cIdx = 0; cIdx < NCERT_FULL_CHAPTERS.length && ncertEntries.length < TARGET_NCERT_TOTAL; cIdx++) {
        const [cls, subj, book, ch, cHi, cEn, kwCsv] = NCERT_FULL_CHAPTERS[cIdx];
        const kws = String(kwCsv || '').split(',');
        for (let kIdx = 0; kIdx < kws.length && ncertEntries.length < TARGET_NCERT_TOTAL; kIdx++) {
          const kw = kws[kIdx].trim();
          if (!kw) continue;
          addNcert({
            word: ang.enTitle(kw, ch, subj, cls),
            pronHi: kw,
            meaningHi: ang.hiMean(kw, cHi, cls),
            roman: kw + ' (' + cls + ' ' + subj + ')',
            ncertClass: cls,
            ncertSubject: subj,
            ncertBook: book,
            ncertChapter: ch,
            entryType: ang.type,
            exampleEn: ang.exEn(kw, cEn, book, ch),
            exampleHi: ang.exHi(kw, cHi, book, ch),
            isExpanded20k: true
          });
        }
      }
    }
  }

  global.GrammarData.expandNcert20000 = expandNcert20000;
})(window);
