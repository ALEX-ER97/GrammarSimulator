/* ==========================================================================
   GrammarSimulator — NCERT Class 1 to Class 12 Comprehensive Vocabulary Vault
   Covers English, Mathematics, EVS / Science, Physics, Chemistry, Biology
   All Official Chapters (NEP Mridang/Santoor/Poorvi/Ganita Prakash/Curiosity
   + Classic Honeydew/Beehive/First Flight/Hornbill/Flamingo & PCMB) + Full Forms
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  // Tuple: [word, pronHi, meaningHi, roman, class, subject, book, chapter, entryType, exampleEn, exampleHi]
  const NCERT_CORE_ENTRIES = [
    // ══════════════════════════════════════════════════════════════════════
    // CLASS 1 (English: Mridang | Maths: Joyful Mathematics | EVS Basics)
    // ══════════════════════════════════════════════════════════════════════
    ['Furry', 'फ़री', 'रोएँदार / मुलायम बालों वाला', 'Roendar', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 1: Finding the Furry Cat', 'Vocabulary', 'The furry cat is sitting inside the basket.', 'रोएँदार बिल्ली टोकरी के अंदर बैठी है।'],
    ['Above', 'अबव', 'ऊपर (किसी वस्तु से ऊँचे स्थान पर)', 'Upar', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 1: Finding the Furry Cat', 'Concept / Formula', 'The bird is flying above the green tree.', 'पक्षी हरे पेड़ के ऊपर उड़ रहा है।'],
    ['Sphere', 'स्फ़ियर', 'गोला (गेंद जैसा गोल ठोस आकार)', 'Gola', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 2: What is Long What is Round', 'Concept / Formula', 'An orange and a football have a sphere shape.', 'संतरा और फ़ुटबॉल गोलाकार (Sphere) होते हैं।'],
    ['Cylinder', 'सिलिंडर', 'बेलनाकार आकार (जैसे पेंसिल या पाइप)', 'Belnakar', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 2: What is Long What is Round', 'Concept / Formula', 'A chalk stick and a steel bottle look like a cylinder.', 'चॉक और स्टील की बोतल बेलनाकार दिखती हैं।'],
    ['Treat', 'ट्रीट', 'दावत / विशेष स्वादिष्ट भोजन', 'Davat / Mitha bhoj', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 3: Mango Treat', 'Vocabulary', 'Ria shared sweet mangoes as a summer treat.', 'रिया ने गर्मियों की दावत के रूप में मीठे आम बाँटे।'],
    ['Bundle', 'बन्डल', 'गट्ठर / दस-दस वस्तुओं का समूह', 'Gatthar / Samuh', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 4: Making 10', 'Concept / Formula', 'Ten wooden sticks make one bundle of ten.', 'दस लकड़ियों से दहाई का एक बंडल बनता है।'],
    ['Addition', 'ऐडिशन', 'जोड़ / दो संख्याओं को मिलाना (+)', 'Jod', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 5: How Many', 'Concept / Formula', 'Addition of four and three gives seven.', 'चार और तीन का जोड़ सात होता है।'],
    ['Subtraction', 'सब्ट्रैक्शन', 'घटाव / एक संख्या से दूसरी कम करना (-)', 'Ghatav', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 6: Vegetable Farm', 'Concept / Formula', 'Subtraction helps us find how many carrots remain.', 'घटाव से हमें पता चलता है कि कितनी गाजरें बची हैं।'],
    ['Span', 'स्पैन', 'बित्ता (अँगूठे से कनिष्ठा तक हाथ की लंबाई)', 'Bitta', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 7: Linas Family', 'Concept / Formula', 'Lina measured her study table with her hand span.', 'लीना ने अपनी मेज़ हाथ के बित्ते से नापी।'],
    ['Numeral', 'न्यूमरल', 'अंक या संख्या लिखने का चिह्न', 'Ank', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 8: Fun with Numbers', 'Concept / Formula', 'Write the numeral 45 in your notebook.', 'अपनी कॉपी में संख्या 45 लिखो।'],
    ['Pattern', 'पैटर्न', 'नियमित दोहराव वाला क्रम या डिज़ाइन', 'Niyamit kram', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 9: Utsav', 'Concept / Formula', 'Draw a colourful pattern using circles and triangles.', 'गोले और त्रिभुज से एक रंगीन पैटर्न बनाओ।'],
    ['Morning', 'मॉर्निंग', 'सुबह / प्रातःकाल', 'Subah', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 10: How do I Spend My Day', 'Vocabulary', 'I brush my teeth early in the morning.', 'मैं सुबह जल्दी अपने दाँत साफ़ करता हूँ।'],
    ['Currency', 'करेन्सी', 'मुद्रा / लेन-देन के सिक्के और नोट', 'Mudra / Paise', 'Class 1', 'Mathematics', 'Joyful Mathematics', 'Ch 12: How Much Can We Spend', 'Concept / Formula', 'Ten rupees is common Indian currency.', 'दस रुपये सामान्य भारतीय मुद्रा है।'],
    ['Greetings', 'ग्रीटिंग्स', 'अभिवादन / नमस्ते या शुभ वचन', 'Abhivadan', 'Class 1', 'English', 'Mridang', 'Ch 2: Greetings', 'Vocabulary', 'Polite greetings make everyone smile.', 'विनम्र अभिवादन से सबके चेहरे पर मुस्कान आती है।'],
    ['Cap-seller', 'कैप-सेलर', 'टोपी बेचने वाला फेरीवाला', 'Topi bechne wala', 'Class 1', 'English', 'Mridang', 'Ch 4: The Cap-seller and the Monkeys', 'Chapter Key Term', 'The clever cap-seller threw his own cap down.', 'चतुर टोपी वाले ने अपनी टोपी नीचे फेंक दी।'],
    ['Naughty', 'नॉटी', 'शरारती / नटखट', 'Shararati', 'Class 1', 'English', 'Mridang', 'Ch 4: The Cap-seller and the Monkeys', 'Vocabulary', 'The naughty monkeys copied every action of the man.', 'शरारती बंदरों ने आदमी के हर काम की नक़ल की।'],
    ['Meadow', 'मेडो', 'हरा-भरा घास का मैदान', 'Ghaas ka maidan', 'Class 1', 'English', 'Mridang', 'Ch 5: A Farm', 'Vocabulary', 'Cows graze peacefully on the green meadow.', 'गायें हरे मैदान में शांति से घास चरती हैं।'],
    ['Nutritious', 'न्यूट्रिशस', 'पौष्टिक / सेहतमंद भोजन', 'Paushtik', 'Class 1', 'English', 'Mridang', 'Ch 7: The Food We Eat', 'Vocabulary', 'Fresh fruits and pulses are nutritious food.', 'ताज़े फल और दालें पौष्टिक भोजन हैं।'],
    ['Seasons', 'सीज़न्स', 'ऋतुएँ / मौसम (गर्मी, सर्दी, बरसात, वसंत)', 'Rituyen', 'Class 1', 'English', 'Mridang', 'Ch 8: The Four Seasons', 'Chapter Key Term', 'Trees bloom with flowers during the spring season.', 'वसंत ऋतु में पेड़ों पर सुंदर फूल खिलते हैं।'],
    ['Rainbow', 'रेन्बो', 'इंद्रधनुष (सात रंगों की आकाश पट्टी)', 'Indradhanush', 'Class 1', 'English', 'Mridang', 'Ch 9: Anandis Rainbow', 'Chapter Key Term', 'Anandi saw a bright seven-colour rainbow after the rain.', 'आनंदी ने बारिश के बाद सात रंगों का इंद्रधनुष देखा।'],
    ['Senses', 'सेन्सेस', 'ज्ञानेन्द्रियाँ (आँख, कान, नाक, जीभ, त्वचा)', 'Gyanendriyan', 'Class 1', 'EVS', 'Environmental Awareness', 'Unit 1: Our Body & Senses', 'Concept / Formula', 'Our five senses help us see, hear, smell, taste, and touch.', 'हमारी पाँच ज्ञानेंद्रियाँ देखने, सुनने, सूँघने, चखने और छूने में मदद करती हैं।'],
    ['Cleanliness', 'क्लीन्लीनेस', 'स्वच्छता / साफ़-सफ़ाई की आदत', 'Saf-safai', 'Class 1', 'EVS', 'Environmental Awareness', 'Unit 2: Good Habits & Hygiene', 'Vocabulary', 'Daily cleanliness keeps diseases far away.', 'रोज़ाना की सफ़ाई बीमारियों को दूर रखती है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 2 (English: Mridang | Maths: Joyful Mathematics | EVS Basics)
    // ══════════════════════════════════════════════════════════════════════
    ['Bicycle', 'बाइसिकल', 'दो पहियों की साइकिल', 'Cycle', 'Class 2', 'English', 'Mridang', 'Ch 1: My Bicycle', 'Chapter Key Term', 'My red bicycle has a bright bell and a basket.', 'मेरी लाल साइकिल में चमकती घंटी और टोकरी है।'],
    ['Pedal', 'पेडल', 'साइकिल चलाने के लिए पैर से दबाने का पायदान', 'Pedal', 'Class 2', 'English', 'Mridang', 'Ch 1: My Bicycle', 'Vocabulary', 'Push the pedal gently to ride forward smoothly.', 'आगे चलने के लिए धीरे से पेडल दबाओ।'],
    ['Braille', 'ब्रेल', 'दृष्टिहीन लोगों के लिए उभरे बिंदुओं की लिपि', 'Ubhari bindu lipi', 'Class 2', 'English', 'Mridang', 'Ch 4: Seeing Without Seeing', 'Chapter Key Term', 'Blind readers read books smoothly using raised Braille dots.', 'दृष्टिबाधित पाठक उभरे ब्रेल बिंदुओं से किताबें पढ़ते हैं।'],
    ['Traffic Light', 'ट्रैफ़िक लाइट', 'सड़क यातायात की लाल, पीली व हरी बत्ती', 'Yatayat batti', 'Class 2', 'English', 'Mridang', 'Ch 6: Between Home and School', 'Vocabulary', 'Always cross the road only when traffic lights permit.', 'सड़क हमेशा यातायात बत्ती के नियम अनुसार पार करें।'],
    ['Clever', 'क्लेवर', 'चतुर / समझदार', 'Chatur', 'Class 2', 'English', 'Mridang', 'Ch 11: The Smart Monkey', 'Vocabulary', 'The clever bird saved its nest from danger.', 'चतुर पक्षी ने अपने घोंसले को ख़तरे से बचाया।'],
    ['Pebbles', 'पेबल्स', 'नदी के चिकने छोटे कंकड़', 'Kankad', 'Class 2', 'English', 'Mridang', 'Ch 10: The Crow', 'Vocabulary', 'The thirsty crow dropped pebbles into the pitcher.', 'प्यासे कौवे ने घड़े में कंकड़ डाले।'],
    ['Ocean', 'ओशन', 'महासागर (खारे पानी का विशाल सागर)', 'Mahasagar', 'Class 2', 'English', 'Mridang', 'Ch 12: Little Drops of Water', 'Vocabulary', 'Little drops of water together form a mighty ocean.', 'पानी की छोटी बूँदें मिलकर विशाल महासागर बनाती हैं।'],
    ['Place Value', 'प्लेस वैल्यू', 'स्थानीय मान (इकाई, दहाई, सैकड़ा)', 'Sthaniya maan', 'Class 2', 'Mathematics', 'Joyful Mathematics', 'Ch 2: Counting in Tens & Hundreds', 'Concept / Formula', 'The place value of 3 in 354 is 300.', '354 में 3 का स्थानीय मान 300 है।'],
    ['Even Number', 'ईवन नम्बर', 'सम संख्या (जो 2 से पूरा विभाजित हो)', 'Sam sankhya', 'Class 2', 'Mathematics', 'Joyful Mathematics', 'Ch 3: Fun with Numbers', 'Concept / Formula', 'Every even number ends with 0, 2, 4, 6, or 8.', 'प्रत्येक सम संख्या 0, 2, 4, 6 या 8 पर समाप्त होती है।'],
    ['Odd Number', 'ऑड नम्बर', 'विषम संख्या (जो 2 से विभाजित न हो)', 'Visham sankhya', 'Class 2', 'Mathematics', 'Joyful Mathematics', 'Ch 3: Fun with Numbers', 'Concept / Formula', 'Seven, nine, and fifteen are odd numbers.', 'सात, नौ और पंद्रह विषम संख्याएँ हैं।'],
    ['Balance Scale', 'बैलेन्स स्केल', 'वस्तुओं का भार तोलने का तराजू', 'Tarazu', 'Class 2', 'Mathematics', 'Joyful Mathematics', 'Ch 6: How Much Weight', 'Concept / Formula', 'Vegetables are weighed accurately on a balance scale.', 'सब्ज़ियाँ तराजू से सटीक तौली जाती हैं।'],
    ['Pictograph', 'पिक्टोग्राफ़', 'चित्रों के ज़रिए आँकड़े दिखाने वाला चार्ट', 'Chitra aalekh', 'Class 2', 'Mathematics', 'Joyful Mathematics', 'Ch 11: Data Handling', 'Concept / Formula', 'Our class made a fruit pictograph using stickers.', 'हमारी कक्षा ने स्टिकर से फलों का चित्र-आलेख बनाया।'],
    ['Shelter', 'शेल्टर', 'आश्रय / मौसम व ख़तरों से बचाने वाला घर', 'Aashray', 'Class 2', 'EVS', 'Environmental Awareness', 'Unit 3: Houses & Clothes', 'Vocabulary', 'Every living creature needs food, water, and shelter.', 'हर जीव को भोजन, पानी और आश्रय की ज़रूरत होती है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 3 (English: Santoor | Maths: Maths Mela | EVS: Our Wondrous World)
    // ══════════════════════════════════════════════════════════════════════
    ['Friendship', 'फ़्रेन्डशिप', 'मित्रता / सच्ची दोस्ती', 'Mitratā', 'Class 3', 'English', 'Santoor', 'Ch 1: Fun with Friends', 'Vocabulary', 'True friendship means helping one another kindly.', 'सच्ची मित्रता का अर्थ एक-दूसरे की प्यार से मदद करना है।'],
    ['Loyal', 'लॉयल', 'वफ़ादार / भरोसेमंद', 'Wafadar', 'Class 3', 'English', 'Santoor', 'Ch 2: Badal and Moti', 'Vocabulary', 'Moti the dog was loyal to his friend Badal.', 'मोती कुत्ता अपने दोस्त बादल का वफ़ादार था।'],
    ['Float', 'फ़्लोट', 'पानी की सतह पर तैरना', 'Tairna', 'Class 3', 'English', 'Santoor', 'Ch 6: Paper Boats', 'Vocabulary', 'I watch my paper boats float down the stream.', 'मैं अपनी कागज़ की नावों को धारा में तैरते देखता हूँ।'],
    ['Gratitude', 'ग्रैटिट्यूड', 'कृतज्ञता / आभार और धन्यवाद भाव', 'Aabhaar', 'Class 3', 'English', 'Santoor', 'Ch 8: Thank God', 'Vocabulary', 'Express gratitude toward farmers who grow our food.', 'अन्न उगाने वाले किसानों के प्रति आभार प्रकट करें।'],
    ['Astronaut', 'ऐस्ट्रोनॉट', 'अंतरिक्ष में यात्रा करने वाला यात्री', 'Antariksh yatri', 'Class 3', 'English', 'Santoor', 'Ch 12: Chandrayaan', 'Chapter Key Term', 'An astronaut wears a special suit in space.', 'अंतरिक्ष यात्री अंतरिक्ष में विशेष पोशाक पहनता है।'],
    ['Lunar', 'लूनर', 'चंद्रमा से संबंधित', 'Chandra sambandhi', 'Class 3', 'English', 'Santoor', 'Ch 12: Chandrayaan', 'Vocabulary', 'India’s lunar rover landed near the Moon’s south pole.', 'भारत का चंद्र रोवर चंद्रमा के दक्षिणी ध्रुव के पास उतरा।'],
    ['Double Century', 'डबल सेन्चुरी', 'दोहरा शतक (200 संख्या)', 'Dohra shatak', 'Class 3', 'Mathematics', 'Maths Mela', 'Ch 3: Double Century', 'Concept / Formula', 'Two centuries together equal a double century, or 200.', 'दो शतक मिलकर एक दोहरा शतक यानी 200 बनाते हैं।'],
    ['Fraction', 'फ़्रैक्शन', 'भिन्न (पूर्ण वस्तु का हिस्सा जैसे 1/2, 1/4)', 'Bhinn / Hissa', 'Class 3', 'Mathematics', 'Maths Mela', 'Ch 8: Fair Share', 'Concept / Formula', 'Sharing one pizza equally among four friends gives a 1/4 fraction.', 'चार दोस्तों में एक पिज़्ज़ा बराबर बाँटने पर 1/4 भिन्न मिलता है।'],
    ['Capacity', 'कैपेसिटी', 'धारिता (बर्तन में आने वाले तरल की मात्रा)', 'Dharita', 'Class 3', 'Mathematics', 'Maths Mela', 'Ch 11: Filling and Lifting', 'Concept / Formula', 'A large bucket has greater water capacity than a mug.', 'बाल्टी की जल धारिता मग से अधिक होती है।'],
    ['Symmetry', 'सिमेट्री', 'सममिति (मोड़ने पर दोनों भाग ठीक मिलना)', 'Sammiti', 'Class 3', 'Mathematics', 'Maths Mela', 'Ch 5: Fun with Shapes', 'Concept / Formula', 'A butterfly shows natural mirror symmetry.', 'तितली प्राकृतिक दर्पण सममिति दर्शाती है।'],
    ['Shrub', 'श्रब', 'झाड़ी (मध्यम ऊँचाई का कठोर तने वाला पौधा)', 'Jhadi', 'Class 3', 'EVS', 'Our Wondrous World', 'Ch 4: Plants Around Us', 'Concept / Formula', 'A rose plant is a leafy shrub with thorns.', 'गुलाब का पौधा काँटों वाली पत्तेदार झाड़ी है।'],
    ['Herb', 'हर्ब', 'शाक (कोमल हरे तने वाला छोटा पौधा जैसे तुलसी)', 'Shaak / Chhota paudha', 'Class 3', 'EVS', 'Our Wondrous World', 'Ch 4: Plants Around Us', 'Concept / Formula', 'Coriander and tulsi are medicinal green herbs.', 'धनिया और तुलसी औषधीय शाक हैं।'],
    ['Habitat', 'हैबिटैट', 'प्राकृतिक आवास जहाँ जीव या पौधा रहता है', 'Prakritik aawas', 'Class 3', 'EVS', 'Our Wondrous World', 'Ch 6: Living in Harmony', 'Concept / Formula', 'A forest pond is a safe habitat for frogs and lotus.', 'वन तालाब मेंढकों और कमल का सुरक्षित आवास है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 4 (English: Santoor | Maths: Maths Mela | EVS: Our Wondrous World)
    // ══════════════════════════════════════════════════════════════════════
    ['Unity', 'यूनिटी', 'एकता / मिलकर कार्य करने की शक्ति', 'Ekta', 'Class 4', 'English', 'Santoor', 'Ch 1: Together We Can', 'Vocabulary', 'Unity helps a team overcome tough challenges.', 'एकता टीम को कठिन चुनौतियों से पार दिलाती है।'],
    ['Discipline', 'डिसिप्लिन', 'अनुशासन / समय व नियम पालन', 'Anushasan', 'Class 4', 'English', 'Santoor', 'Ch 4: One Thing at a Time', 'Vocabulary', 'Quiet discipline improves focus while studying.', 'शांत अनुशासन पढ़ाई के समय एकाग्रता बढ़ाता है।'],
    ['Stamina', 'स्टैमिना', 'लंबे समय तक थके बिना काम करने की सहनशक्ति', 'Sahanshakti', 'Class 4', 'English', 'Santoor', 'Ch 7: Fit Body Fit Mind Fit Nation', 'Vocabulary', 'Morning exercise builds physical stamina and freshness.', 'सुबह का व्यायाम शारीरिक सहनशक्ति व ताज़गी बढ़ाता है।'],
    ['Endurance', 'एन्ड्योरेन्स', 'सहनशीलता / धैर्यपूर्वक डटे रहने की क्षमता', 'Dhairya shakti', 'Class 4', 'English', 'Santoor', 'Ch 11: Journey to Magical Mountains', 'Vocabulary', 'Mountain climbers need strong endurance in cold winds.', 'पर्वतारोहियों को ठंडी हवाओं में मज़बूत सहनशीलता चाहिए।'],
    ['Perimeter', 'पेरिमीटर', 'परिमाप (किसी आकृति की बाहरी चारों भुजाओं का कुल योग)', 'Parimap', 'Class 4', 'Mathematics', 'Maths Mela', 'Unit: Perimeter and Area', 'Concept / Formula', 'The perimeter of a square equals four times its side.', 'वर्ग का परिमाप उसकी भुजा के चार गुने के बराबर होता है।'],
    ['Area', 'एरिया', 'क्षेत्रफल (किसी सतह द्वारा घेरी गई कुल जगह)', 'Kshetrafal', 'Class 4', 'Mathematics', 'Maths Mela', 'Unit: Perimeter and Area', 'Concept / Formula', 'Find the floor area by multiplying length by breadth.', 'लंबाई और चौड़ाई गुणा करके फ़र्श का क्षेत्रफल निकालें।'],
    ['Multiple', 'मल्टीपल', 'गुणज (किसी संख्या के पहाड़े में आने वाली संख्या)', 'Gunaj', 'Class 4', 'Mathematics', 'Maths Mela', 'Unit: Multiples & Factors', 'Concept / Formula', 'Twenty-four is a common multiple of 4 and 6.', 'चौबीस, 4 और 6 का एक उभयनिष्ठ गुणज है।'],
    ['Factor', 'फ़ैक्टर', 'गुणनखंड (जो किसी संख्या को पूरा विभाजित करे)', 'Gunankhand', 'Class 4', 'Mathematics', 'Maths Mela', 'Unit: Multiples & Factors', 'Concept / Formula', 'One, two, three, and six are exact factors of six.', 'एक, दो, तीन और छह, 6 के सटीक गुणनखंड हैं।'],
    ['Nocturnal', 'नॉक्टर्नल', 'रात्रिचर (रात में जागने व शिकार करने वाला जीव)', 'Ratrichar', 'Class 4', 'EVS', 'Our Wondrous World', 'Unit: Animal Life & Senses', 'Concept / Formula', 'Owls and bats are nocturnal animals with keen hearing.', 'उल्लू और चमगादड़ तेज़ सुनने वाले रात्रिचर जीव हैं।'],
    ['Nectar', 'नेक्टर', 'मकरंद / फूलों का मीठा रस जिसे मधुमक्खियाँ चूसती हैं', 'Phoolon ka ras', 'Class 4', 'EVS', 'Our Wondrous World', 'Unit: Bees & Flowers', 'Vocabulary', 'Honeybees collect sweet nectar from blooming flowers.', 'मधुमक्खियाँ खिले फूलों से मीठा मकरंद इकट्ठा करती हैं।'],
    ['Weaving', 'वीविंग', 'ताने-बाने से कपड़ा बुनने की कला', 'Bunai', 'Class 4', 'EVS', 'Our Wondrous World', 'Unit: Crafts & Heritage', 'Chapter Key Term', 'Traditional Pochampalli sarees are famous for weaving.', 'पारंपरिक पोचमपल्ली साड़ियाँ अपनी बुनाई के लिए प्रसिद्ध हैं।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 5 (English: Marigold | Maths: Maths Mela | EVS: Our Wondrous World)
    // ══════════════════════════════════════════════════════════════════════
    ['Ingenuity', 'इंजैन्यूइटी', 'रचनात्मक चतुराई / बेकार चीज़ से उपयोगी बनाना', 'Chaturai / Kaushal', 'Class 5', 'English', 'Marigold', 'Ch 1: Wonderful Waste', 'Vocabulary', 'The cook showed great ingenuity by making Avial from vegetable scraps.', 'रसोइये ने बची सब्ज़ी के छिलकों से अवियल बनाकर बड़ी चतुराई दिखाई।'],
    ['Teamwork', 'टीमवर्क', 'सामूहिक सहयोग से मिलकर काम करना', 'Samuhik sahyog', 'Class 5', 'English', 'Marigold', 'Ch 2: Teamwork', 'Vocabulary', 'Great goals are achieved faster through honest teamwork.', 'ईमानदार टीमवर्क से बड़े लक्ष्य तेज़ी से पूरे होते हैं।'],
    ['Flock', 'फ़्लॉक', 'पक्षियों या भेड़ों का झुंड', 'Jhund', 'Class 5', 'English', 'Marigold', 'Ch 2: Flying Together', 'Vocabulary', 'A wise flock of wild geese escaped the hunter’s net.', 'बुद्धिमान जंगली हंसों का झुंड शिकारी के जाल से बच निकला।'],
    ['Explore', 'एक्सप्लोर', 'नए स्थानों या विचारों की खोज व छानबीन करना', 'Khoj karna', 'Class 5', 'English', 'Marigold', 'Ch 3: Robinson Crusoe', 'Vocabulary', 'Cruising sailors used to explore unknown islands.', 'नाविक अनजान द्वीपों की खोज किया करते थे।'],
    ['Experience', 'एक्स्पीरिएन्स', 'जीवन का व्यावहारिक अनुभव', 'Anubhav', 'Class 5', 'English', 'Marigold', 'Ch 4: My Elder Brother', 'Vocabulary', 'Elders often guide us wisely through life experience.', 'बड़े अक्सर जीवन के अनुभव से हमें सही राह दिखाते हैं।'],
    ['Idleness', 'आइडलनेस', 'आलस्य / बिना कुछ किए समय गँवाना', 'Aalasya', 'Class 5', 'English', 'Marigold', 'Ch 5: Rip Van Winkle', 'Vocabulary', 'Rip wasted twenty years due to his habit of idleness.', 'रिप ने अपनी आलस्य की आदत के कारण बीस साल गँवा दिए।'],
    ['Fluent', 'फ़्लूएन्ट', 'धाराप्रवाह (बिना अटके स्पष्ट बोलने वाला)', 'Dharapravah', 'Class 5', 'English', 'Marigold', 'Ch 7: The Scholars Mother Tongue', 'Vocabulary', 'Birbal knew the scholar spoke his mother tongue when startled.', 'बीरबल समझ गए कि चौंकने पर पंडित अपनी मातृभाषा में धाराप्रवाह बोलेगा।'],
    ['Generosity', 'जेनरॉसिटी', 'उदारता / निस्वार्थ भाव से देना', 'Udartā', 'Class 5', 'English', 'Marigold', 'Ch 8: The Giving Tree', 'Vocabulary', 'The giving tree showed selfless generosity throughout its life.', 'दानी पेड़ ने जीवन भर निस्वार्थ उदारता दिखाई।'],
    ['Volume', 'वॉल्यूम', 'आयतन (किसी ठोस वस्तु द्वारा घेरा गया त्रि-आयामी स्थान)', 'Aayatan', 'Class 5', 'Mathematics', 'Maths Mela', 'Unit: Area, Volume & Mapping', 'Concept / Formula', 'The volume of a cube equals side × side × side.', 'घन का आयतन भुजा × भुजा × भुजा होता है।'],
    ['Decimal', 'डेसिमल', 'दशमलव बिंदु (.) द्वारा दसवें-सौवें भाग लिखना', 'Dashamalav', 'Class 5', 'Mathematics', 'Maths Mela', 'Unit: Tenths and Hundredths', 'Concept / Formula', 'Half written cleanly in decimal form is 0.5.', 'आधे को दशमलव रूप में 0.5 लिखा जाता है।'],
    ['Angle', 'ऐंगल', 'कोण (एक ही बिंदु से निकलने वाली दो किरणों के बीच झुकाव)', 'Kon', 'Class 5', 'Mathematics', 'Maths Mela', 'Unit: Shapes and Angles', 'Concept / Formula', 'A square corner always forms a 90-degree right angle.', 'वर्ग का कोना हमेशा 90 डिग्री का समकोण बनाता है।'],
    ['Digestion', 'डाइजेशन', 'पाचन क्रिया (भोजन का शरीर द्वारा पचकर ऊर्जा बनना)', 'Pachan kriya', 'Class 5', 'EVS', 'Our Wondrous World', 'Unit 2: Food and Health', 'Concept / Formula', 'Proper chewing speeds up healthy digestion in the stomach.', 'ठीक से चबाने से पेट में पाचन तेज़ और स्वस्थ होता है।'],
    ['Conservation', 'कन्ज़र्वेशन', 'वन, जल व ऊर्जा का संरक्षण व समझदारी से बचाव', 'Sanrakshan', 'Class 5', 'EVS', 'Our Wondrous World', 'Unit 5: Earth — Our Shared Home', 'Concept / Formula', 'Water conservation keeps rivers flowing for future generations.', 'जल संरक्षण आने वाली पीढ़ियों के लिए नदियों को जीवित रखता है।'],
    ['Renewable', 'रिन्यूएबल', 'नवीकरणीय (सूर्य व हवा जैसी कभी न ख़त्म होने वाली ऊर्जा)', 'Navikaraniya', 'Class 5', 'EVS', 'Our Wondrous World', 'Ch 7: Energy — How Things Work', 'Concept / Formula', 'Solar panels convert renewable sunlight into electricity.', 'सौर पैनल नवीकरणीय धूप को बिजली में बदलते हैं।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 6 (English: Poorvi/Honeysuckle | Maths: Ganita Prakash | Science: Curiosity)
    // ══════════════════════════════════════════════════════════════════════
    ['Observation', 'ऑब्ज़र्वेशन', 'अवलोकन (विज्ञान में ध्यानपूर्वक देखकर तथ्य नोट करना)', 'Avlokan', 'Class 6', 'Science', 'Curiosity', 'Ch 1: Wonderful World of Science', 'Concept / Formula', 'Scientific discovery begins with careful observation and curiosity.', 'वैज्ञानिक खोज ध्यानपूर्वक अवलोकन और जिज्ञासा से शुरू होती है।'],
    ['Biodiversity', 'बायोडायवर्सिटी', 'जैव विविधता (पृथ्वी पर पौधों व जीवों की अनेक प्रजातियाँ)', 'Jaiv vividhta', 'Class 6', 'Science', 'Curiosity', 'Ch 2: Diversity in the Living World', 'Concept / Formula', 'Forests protect rich biodiversity of insects, birds, and medicinal trees.', 'जंगल कीटों, पक्षियों और औषधीय पेड़ों की जैव विविधता बचाते हैं।'],
    ['Venation', 'वेनेशन', 'पत्ती में शिराओं की व्यवस्था (जालिका या समानांतर)', 'Shira vinyas', 'Class 6', 'Science', 'Curiosity', 'Ch 2: Diversity in the Living World', 'Concept / Formula', 'Grass leaves show parallel venation while peepal shows reticulate venation.', 'घास की पत्ती में समानांतर और पीपल में जालिका शिरा-विन्यास होता है।'],
    ['Lustre', 'लस्टर', 'धातुई चमक (तांबे या सोने की सतह की चमक)', 'Dhatui chamak', 'Class 6', 'Science', 'Curiosity', 'Ch 3: Materials Around Us', 'Concept / Formula', 'Freshly cut copper and aluminium shine with metallic lustre.', 'ताज़े कटे तांबे और एल्यूमीनियम में धातुई चमक होती है।'],
    ['Thermometer', 'थर्मोमीटर', 'तापमान मापने का यंत्र (क्लिनिकल या प्रयोगशाला)', 'Tapmapi', 'Class 6', 'Science', 'Curiosity', 'Ch 4: Temperature & Its Measurement', 'Concept / Formula', 'A clinical thermometer reads normal human temperature near 37°C.', 'क्लिनिकल थर्मामीटर मनुष्य का सामान्य तापमान लगभग 37°C दिखाता है।'],
    ['Condensation', 'कन्डेन्सेशन', 'संघनन (जलवाष्प का ठंडा होकर तरल बूँद बनना)', 'Sanghanan', 'Class 6', 'Science', 'Curiosity', 'Ch 5: States of Matter', 'Concept / Formula', 'Water droplets on an ice bottle form due to condensation of air vapour.', 'बर्फ़ की बोतल के बाहर बूँदें हवा की भाप के संघनन से जमती हैं।'],
    ['Winnowing', 'विनोइंग', 'हवा से भारी अनाज और हल्का भूसा अलग करना', 'Osai vidhi', 'Class 6', 'Science', 'Curiosity', 'Ch 6: Nature of Materials — Separating', 'Concept / Formula', 'Farmers use winnowing to separate wheat grains from light husk.', 'किसान गेहूँ से हल्का भूसा अलग करने को ओसाई विधि अपनाते हैं।'],
    ['Stomata', 'स्टोमेटा', 'पत्तों की निचली सतह पर सूक्ष्म रंध्र जिनसे गैस आदान-प्रदान हो', 'Parna randhra', 'Class 6', 'Science', 'Curiosity', 'Ch 7: Living Creatures', 'Concept / Formula', 'Plants breathe oxygen and carbon dioxide through tiny leaf stomata.', 'पौधे पत्तियों के सूक्ष्म स्टोमेटा से गैसों का आदान-प्रदान करते हैं।'],
    ['Adaptation', 'अडैप्टेशन', 'अनुकूलन (किसी आवास के अनुरूप शरीर या आदत का ढलना)', 'Anukulan', 'Class 6', 'Science', 'Curiosity', 'Ch 8: Habitat and Adaptation', 'Concept / Formula', 'A camel’s padded feet are an adaptation for walking on hot sand.', 'ऊँट के गद्देदार पैर गर्म रेत पर चलने का अनुकूलन हैं।'],
    ['Rectilinear Motion', 'रेक्टीलीनियर मोशन', 'सीधी रेखा में होने वाली गति', 'Saral rekhiya gati', 'Class 6', 'Science', 'Curiosity', 'Ch 9: Motion and Measurement', 'Concept / Formula', 'Soldiers marching straight forward show rectilinear motion.', 'सीधे चलते सैनिक सरल रेखीय गति दर्शाते हैं।'],
    ['Opaque', 'ओपेक', 'अपारदर्शी (जिसके आर-पार प्रकाश न जा सके)', 'Apardarshi', 'Class 6', 'Science', 'Curiosity', 'Ch 10: Light and Reflections', 'Concept / Formula', 'An opaque wooden door blocks sunlight and casts a dark shadow.', 'अपारदर्शी लकड़ी का दरवाज़ा रोशनी रोककर गहरी छाया बनाता है।'],
    ['Electric Circuit', 'इलेक्ट्रिक सर्किट', 'विद्युत धारा बहने का बंद और पूर्ण पथ', 'Vidyut paripath', 'Class 6', 'Science', 'Curiosity', 'Ch 11: Electricity and Circuits', 'Concept / Formula', 'The bulb glows brightly only when the electric circuit is closed.', 'बल्ब तभी जलता है जब विद्युत परिपथ पूरी तरह बंद व पूर्ण हो।'],
    ['Constellation', 'कॉन्स्टलेशन', 'आकाश में विशेष आकृति बनाने वाला तारा-मंडल', 'Nakshatra mandal', 'Class 6', 'Science', 'Curiosity', 'Ch 12: Beyond Earth — Solar System', 'Concept / Formula', 'Ursa Major (Saptarishi) is a bright winter-spring constellation.', 'सप्तर्षि (Ursa Major) आकाश में एक प्रसिद्ध तारा-मंडल है।'],
    ['Prime Number', 'प्राइम नम्बर', 'अभाज्य संख्या (जिसके ठीक 2 गुणनखंड 1 और स्वयं हों)', 'Abhajya sankhya', 'Class 6', 'Mathematics', 'Ganita Prakash', 'Ch 5: Prime Time', 'Concept / Formula', 'Two is the only even prime number.', 'दो एकमात्र सम अभाज्य संख्या है।'],
    ['Composite Number', 'कॉम्पोज़िट नम्बर', 'भाज्य संख्या (जिसके 2 से अधिक गुणनखंड हों)', 'Bhajya sankhya', 'Class 6', 'Mathematics', 'Ganita Prakash', 'Ch 5: Prime Time', 'Concept / Formula', 'Twelve is a composite number divisible by 1, 2, 3, 4, 6, and 12.', 'बारह एक भाज्य संख्या है।'],
    ['Integers', 'इंटीजर्स', 'पूर्णांक (धनात्मक, ऋणात्मक व शून्य संख्याएँ)', 'Purnank', 'Class 6', 'Mathematics', 'Ganita Prakash', 'Ch 10: The Other Side of Zero', 'Concept / Formula', 'Minus five (-5), zero, and +12 are all integers.', 'माइनस पाँच (-5), शून्य और +12 सभी पूर्णांक हैं।'],
    ['Line Segment', 'लाइन सेगमेन्ट', 'रेखाखंड (दो निश्चित बिंदुओं के बीच सीधी दूरी)', 'Rekhakhand', 'Class 6', 'Mathematics', 'Ganita Prakash', 'Ch 2: Lines and Angles', 'Concept / Formula', 'A line segment has two fixed endpoints and measurable length.', 'रेखाखंड के दो निश्चित अंत बिंदु होते हैं और इसे मापा जा सकता है।'],
    ['Diligence', 'डिलिजेन्स', 'मेहनत व लगन से काम करना', 'Parishram', 'Class 6', 'English', 'Poorvi / Honeysuckle', 'Unit 1: Learning Together / Whod Did Patricks Homework', 'Vocabulary', 'Consistent diligence turns weak subjects into strengths.', 'निरंतर मेहनत कमज़ोर विषयों को मज़बूत बनाती है।'],
    ['Compassion', 'कम्पैशन', 'करुणा / दूसरों के दुख में दया व मदद की भावना', 'Karuna / Daya', 'Class 6', 'English', 'Poorvi / Honeysuckle', 'Unit 2: Fables & Folk Tales', 'Vocabulary', 'Helping injured animals teaches us real compassion.', 'घायल पशुओं की मदद हमें सच्ची करुणा सिखाती है।'],
    ['Curiosity', 'क्यूरियॉसिटी', 'जिज्ञासा / नया जानने की प्रबल इच्छा', 'Jigyasa', 'Class 6', 'English', 'Poorvi / Honeysuckle', 'Unit 3: Nature & Science Stories', 'Vocabulary', 'Healthy curiosity drives young students to ask why and how.', 'सच्ची जिज्ञासा छात्रों को क्यों और कैसे पूछने की प्रेरणा देती है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 7 (English: Honeycomb | Maths: Ganita Prakash | Science: Curiosity)
    // ══════════════════════════════════════════════════════════════════════
    ['Indicator', 'इन्डिकेटर', 'सूचक पदार्थ (लिटमस आदि जो अम्ल व क्षार का रंग बदलकर बताएं)', 'Suchak', 'Class 7', 'Science', 'Curiosity', 'Ch 2: Acidic Basic and Neutral', 'Concept / Formula', 'Blue litmus paper turns red when dipped in acidic lemon juice.', 'नींबू के रस (अम्ल) में डुबोने पर नीला लिटमस लाल हो जाता है।'],
    ['Neutralization', 'न्यूट्रलाइज़ेशन', 'उदासीनीकरण (अम्ल + क्षार मिलकर लवण व जल बनना)', 'Udasinikaran', 'Class 7', 'Science', 'Curiosity', 'Ch 2: Acidic Basic and Neutral', 'Concept / Formula', 'Antacid tablets cure acidity through chemical neutralization.', 'एंटासिड गोली रासायनिक उदासीनीकरण द्वारा एसिडिटी ठीक करती है।'],
    ['Malleability', 'मैलियेबिलिटी', 'आघातवर्धनीयता (धातु को पीटकर पतली चादर बनाना)', 'Aaghatvardhniyata', 'Class 7', 'Science', 'Curiosity', 'Ch 4: Metals and Non-metals', 'Concept / Formula', 'Aluminium shows high malleability, letting us roll thin foil sheets.', 'एल्यूमीनियम की आघातवर्धनीयता से इसकी पतली पन्नी बनती है।'],
    ['Chemical Change', 'केमिकल चेन्ज', 'रासायनिक परिवर्तन (जिसमें नया पदार्थ बने जैसे लोहे में जंग)', 'Rasayanik parivartan', 'Class 7', 'Science', 'Curiosity', 'Ch 5: Physical and Chemical Changes', 'Concept / Formula', 'Rusting of iron is an irreversible chemical change.', 'लोहे में जंग लगना एक स्थायी रासायनिक परिवर्तन है।'],
    ['Radiation', 'रेडिएशन', 'विकिरण (बिना किसी माध्यम के सूर्य से ऊष्मा पहुँचना)', 'Vikiran', 'Class 7', 'Science', 'Curiosity', 'Ch 7: Heat Transfer in Nature', 'Concept / Formula', 'Heat from the Sun reaches Earth across empty space via radiation.', 'सूर्य की ऊष्मा विकिरण द्वारा बिना माध्यम के पृथ्वी तक आती है।'],
    ['Uniform Motion', 'यूनिफ़ॉर्म मोशन', 'एकसमान गति (बराबर समय में बराबर दूरी तय करना)', 'Ek-saman gati', 'Class 7', 'Science', 'Curiosity', 'Ch 8: Measurement of Time and Motion', 'Concept / Formula', 'A train running steadily at 60 km/h displays uniform motion.', 'लगातार 60 किमी/घंटा चलती ट्रेन एकसमान गति दर्शाती है।'],
    ['Respiration', 'रेस्पिरेशन', 'श्वसन (कोशिकाओं में ऑक्सीजन से ग्लूकोज़ टूटकर ऊर्जा बनना)', 'Shwasan', 'Class 7', 'Science', 'Curiosity', 'Ch 9: Life Processes in Animals', 'Concept / Formula', 'Cellular respiration releases usable ATP energy inside body cells.', 'कोशिकीय श्वसन शरीर की कोशिकाओं में ऊर्जा मुक्त करता है।'],
    ['Transpiration', 'ट्रांसपाइरेशन', 'वाष्पोत्सर्जन (पौधों के पत्तों से जलवाष्प बाहर निकलना)', 'Vashpotsarjan', 'Class 7', 'Science', 'Curiosity', 'Ch 10: Life Processes in Plants', 'Concept / Formula', 'Transpiration pulls water upward from roots and cools plant leaves.', 'वाष्पोत्सर्जन जड़ों से पानी ऊपर खींचता और पत्तों को ठंडा रखता है।'],
    ['Eclipse', 'एक्लिप्स', 'ग्रहण (सूर्य व पृथ्वी या चंद्रमा की छाया का एक रेखा में आना)', 'Grahan', 'Class 7', 'Science', 'Curiosity', 'Ch 12: Earth Moon and the Sun', 'Concept / Formula', 'A solar eclipse happens when the Moon blocks sunlight toward Earth.', 'सूर्य ग्रहण तब होता है जब चंद्रमा सूर्य और पृथ्वी के बीच आता है।'],
    ['Variable', 'वेरिएबल', 'चर राशि (x, y जैसा अक्षर जिसका संख्यात्मक मान बदल सके)', 'Char rashi', 'Class 7', 'Mathematics', 'Ganita Prakash', 'Ch 4: Expressions Using Letter Numbers', 'Concept / Formula', 'In the expression 3x + 5, the letter x is a variable.', 'व्यंजक 3x + 5 में अक्षर x एक चर (Variable) है।'],
    ['Transversal', 'ट्रांसवर्सल', 'तिर्यक रेखा जो दो या अधिक रेखाओं को अलग बिंदुओं पर काटे', 'Tiryak rekha', 'Class 7', 'Mathematics', 'Ganita Prakash', 'Ch 5: Parallel and Intersecting Lines', 'Concept / Formula', 'When a transversal cuts parallel lines, alternate interior angles stay equal.', 'समानांतर रेखाओं को तिर्यक रेखा काटने पर एकांतर अंतःकोण बराबर होते हैं।'],
    ['Rational Number', 'रैशनल नम्बर', 'परिमेय संख्या (जिसे p/q रूप में लिखा जाए जहाँ q ≠ 0)', 'Parimey sankhya', 'Class 7', 'Mathematics', 'Ganita Prakash', 'Ch 8: Working with Fractions', 'Concept / Formula', 'Every fraction like -3/4 or 5/1 is a rational number.', 'प्रत्येक भिन्न जैसे -3/4 या 5/1 एक परिमेय संख्या है।'],
    ['Hermit', 'हर्मिट', 'एकांतवासी साधु या तपस्वी जो जंगल में रहे', 'Sadhu / Tapasvi', 'Class 7', 'English', 'Honeycomb', 'Ch 1: Three Questions', 'Vocabulary', 'The king visited a wise hermit to find answers to three questions.', 'राजा तीन प्रश्नों के उत्तर पाने एक ज्ञानी साधु के पास गया।'],
    ['Compensate', 'कॉम्पेन्सेट', 'क्षतिपूर्ति करना / कमी पूरी करना', 'Bharpai karna', 'Class 7', 'English', 'Honeycomb', 'Ch 2: A Gift of Chappals', 'Vocabulary', 'Kindness can often compensate for lack of wealth.', 'दयालुता अक्सर धन की कमी की भरपाई कर देती है।'],
    ['Courageous', 'करेजस', 'साहसी / निडर', 'Sahasi', 'Class 7', 'English', 'Honeycomb', 'Ch 5: Quality', 'Vocabulary', 'True craftspeople remain honest and courageous despite poverty.', 'सच्चे शिल्पकार गरीबी में भी ईमानदार व साहसी रहते हैं।'],
    ['Chivalry', 'शिवलरी', 'वीरता व महिलाओं/कमज़ोरों के प्रति शिष्ट सम्मान', 'Veerta aur shishtata', 'Class 7', 'English', 'Honeycomb', 'Poem: Chivvy / Quality', 'Vocabulary', 'Stories of old knights celebrate bravery and chivalry.', 'पुराने शूरवीरों की कहानियाँ वीरता और सम्मान की प्रशंसा करती हैं।'],
    ['Invention', 'इन्व्हेन्शन', 'आविष्कार / बिल्कुल नई उपयोगी चीज़ बनाना', 'Aavishkar', 'Class 7', 'English', 'Honeycomb', 'Ch 7: The Invention of Vita-Wonk', 'Vocabulary', 'Every great invention begins with bold imagination.', 'हर बड़ा आविष्कार साहसी कल्पना से शुरू होता है।']
  ];

  const NCERT_MID_SEC_ENTRIES = [
    // ══════════════════════════════════════════════════════════════════════
    // CLASS 8 (English: Honeydew | Maths: Ganita Prakash | Science: Curiosity)
    // ══════════════════════════════════════════════════════════════════════
    ['Microorganism', 'माइक्रोऑर्गैनिज़्म', 'सूक्ष्मजीव (जीवाणु, विषाणु, शैवाल जो केवल सूक्ष्मदर्शी से दिखें)', 'Sukshmajiva', 'Class 8', 'Science', 'Curiosity', 'Ch 2: Invisible Living World', 'Concept / Formula', 'Lactobacillus is a helpful microorganism turning milk into curd.', 'लैक्टोबैसिलस एक उपयोगी सूक्ष्मजीव है जो दूध से दही जमाता है।'],
    ['Antibody', 'ऐन्टीबॉडी', 'प्रतिरक्षी प्रोटीन जो रोगाणुओं से शरीर की रक्षा करे', 'Pratirakshi', 'Class 8', 'Science', 'Curiosity', 'Ch 3: Health — The Ultimate Treasure', 'Concept / Formula', 'Vaccines train white blood cells to produce protective antibodies.', 'टीके श्वेत रक्त कणिकाओं को सुरक्षात्मक एंटीबॉडी बनाना सिखाते हैं।'],
    ['Atmospheric Pressure', 'ऐट्मॉस्फेरिक प्रेशर', 'वायुमंडलीय दाब (हवा की परतों द्वारा पृथ्वी पर डाला गया दबाव)', 'Vayumandaliya dab', 'Class 8', 'Science', 'Curiosity', 'Ch 4: Force and Pressure', 'Concept / Formula', 'Rubber suckers stick tightly to glass due to atmospheric pressure.', 'वायुमंडलीय दबाव के कारण रबर सक्शन कप काँच से कसकर चिपकते हैं।'],
    ['Lubricant', 'लुब्रिकैन्ट', 'स्नेहक (मशीन के पुर्जों में घर्षण घटाने वाला तेल/ग्रीस)', 'Snehak', 'Class 8', 'Science', 'Curiosity', 'Ch 5: Friction', 'Concept / Formula', 'Oil works as a lubricant between bicycle chain links.', 'तेल साइकिल चेन की कड़ियों के बीच स्नेहक का काम करता है।'],
    ['Amplitude', 'ऐम्प्लीट्यूड', 'आयाम (ध्वनि कंपन की अधिकतम ऊँचाई जो प्रबलता तय करे)', 'Aayaam', 'Class 8', 'Science', 'Curiosity', 'Ch 6: Sound — Vibrations and Waves', 'Concept / Formula', 'Larger vibration amplitude produces a louder sound wave.', 'कंपन का बड़ा आयाम अधिक तेज़ ध्वनि उत्पन्न करता है।'],
    ['Electroplating', 'इलेक्ट्रोप्लेटिंग', 'विद्युत लेपन (बिजली से एक धातु पर दूसरी चमकदार धातु चढ़ाना)', 'Vidyut lepan', 'Class 8', 'Science', 'Curiosity', 'Ch 7: Chemical Effects of Electric Current', 'Concept / Formula', 'Chromium electroplating prevents iron bicycle handlebars from rusting.', 'क्रोमियम विद्युत लेपन साइकिल के हैंडल को जंग लगने से बचाता है।'],
    ['Calorific Value', 'कैलोरिफ़िक वैल्यू', 'ऊष्मीय मान (1 किग्रा ईंधन जलने पर मिलने वाली कुल ऊष्मा)', 'Ushmiya maan', 'Class 8', 'Science', 'Curiosity', 'Ch 9: Combustion Flame and Fossil Fuels', 'Concept / Formula', 'LPG has a higher calorific value than dry wood or coal.', 'LPG का ऊष्मीय मान सूखी लकड़ी और कोयले से बहुत अधिक होता है।'],
    ['Endemic Species', 'एन्डेमिक स्पीशीज़', 'स्थानिक प्रजाति (जो केवल किसी विशेष जंगल/क्षेत्र में ही मिले)', 'Sthanik prajati', 'Class 8', 'Science', 'Curiosity', 'Ch 10: Biodiversity and Conservation', 'Concept / Formula', 'Lion-tailed macaque is an endemic species of India’s Western Ghats.', 'लायन-टेल्ड मकाक भारत के पश्चिमी घाट की स्थानिक प्रजाति है।'],
    ['Metamorphosis', 'मेटामॉर्फ़ोसिस', 'कायांतरण (टैडपोल का मेंढक या इल्ली का तितली में रूपांतरण)', 'Kayantaran', 'Class 8', 'Science', 'Curiosity', 'Ch 11: Reproduction in Animals', 'Concept / Formula', 'Frogs undergo dramatic metamorphosis from gill-breathing tadpole to adult.', 'मेंढक टैडपोल अवस्था से वयस्क बनने तक कायांतरण प्रक्रिया से गुज़रता है।'],
    ['Endocrine Gland', 'एन्डोक्राइन ग्लैन्ड', 'अंतःस्रावी ग्रंथि जो सीधे रक्त में हार्मोन छोड़े', 'Antahsravi granthi', 'Class 8', 'Science', 'Curiosity', 'Ch 12: Reaching the Age of Adolescence', 'Concept / Formula', 'The thyroid endocrine gland secretes thyroxine hormone.', 'थायरॉइड अंतःस्रावी ग्रंथि थायरॉक्सिन हार्मोन स्रावित करती है।'],
    ['Light Year', 'लाइट ईयर', 'प्रकाश वर्ष (प्रकाश द्वारा 1 वर्ष में तय की गई खगोलीय दूरी)', 'Prakash varsh', 'Class 8', 'Science', 'Curiosity', 'Ch 13: Stars and the Solar System', 'Concept / Formula', 'Distances between distant stars are measured in light years.', 'दूर स्थित तारों की दूरी प्रकाश वर्ष में मापी जाती है।'],
    ['Quadrilateral', 'क्वॉड्रिलैटरल', 'चतुर्भुज (चार भुजाओं वाली बंद बहुभुज आकृति; कोण योग 360°)', 'Chaturbhuj', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 4: Quadrilaterals', 'Concept / Formula', 'Parallelograms, rhombuses, rectangles, and squares are special quadrilaterals.', 'समानांतर चतुर्भुज, समचतुर्भुज, आयत और वर्ग विशेष चतुर्भुज हैं।'],
    ['Algebraic Identity', 'ऐल्जिब्राइक आइडेंटिटी', 'बीजगणितीय सर्वसमिका जैसे (a + b)² = a² + 2ab + b²', 'Sarvasamika', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 8: Algebraic Identities', 'Concept / Formula', 'Use the algebraic identity (a - b)(a + b) = a² - b² for fast squares.', 'तेज़ गणना के लिए सर्वसमिका (a - b)(a + b) = a² - b² लगाएँ।'],
    ['Factorisation', 'फ़ैक्टराइज़ेशन', 'गुणनखंडन (बीजगणितीय व्यंजक को गुणा रूप में तोड़ना)', 'Gunankhandan', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 13: Factorisation', 'Concept / Formula', 'Factorisation of x² + 5x + 6 gives (x + 2)(x + 3).', 'x² + 5x + 6 का गुणनखंडन (x + 2)(x + 3) होता है।'],
    ['Mensuration', 'मेन्सुरेशन', 'क्षेत्रमिति (बेलन, घन, घनाभ के पृष्ठीय क्षेत्रफल व आयतन की माप)', 'Kshetramiti', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 10: Mensuration Area and Volume', 'Concept / Formula', 'Mensuration formulas help calculate paint needed for a cylindrical tank.', 'क्षेत्रमिति सूत्र बेलनाकार टंकी के पेंट का क्षेत्र निकालने में मदद करते हैं।'],
    ['Armistice', 'आर्मिस्टिस', 'युद्धविराम (दो सेनाओं के बीच लड़ने से रुकने का समझौता)', 'Yuddhaviram', 'Class 8', 'English', 'Honeydew', 'Ch 1: The Best Christmas Present', 'Vocabulary', 'Soldiers remembered the brief Christmas peace like an armistice.', 'सैनिकों ने क्रिसमस पर हुई संक्षिप्त शांति को युद्धविराम की तरह याद किया।'],
    ['Tsunami', 'त्सुनामी', 'समुद्र तल में भूकंप से उठने वाली विनाशकारी ऊँची लहरें', 'Samudri tufani lahar', 'Class 8', 'English', 'Honeydew', 'Ch 2: The Tsunami', 'Chapter Key Term', 'Animals sensed early ground vibrations before the 2004 tsunami struck.', '2004 की सुनामी से पहले ही जानवरों ने धरती का कंपन भाँप लिया था।'],
    ['Exploitation', 'एक्स्प्लॉयटेशन', 'शोषण / किसी व्यक्ति या संसाधन का अनुचित लाभ उठाना', 'Shoshan', 'Class 8', 'English', 'Honeydew', 'Ch 3: Glimpses of the Past', 'Vocabulary', 'Colonial policies caused severe economic exploitation of artisans.', 'औपनिवेशिक नीतियों ने शिल्पकारों का भारी आर्थिक शोषण किया।'],
    ['Summit', 'समिट', 'पर्वत की सर्वोच्च चोटी / शिखर', 'Shikhar', 'Class 8', 'English', 'Honeydew', 'Ch 5: The Summit Within', 'Chapter Key Term', 'Major Ahluwalia felt humble standing on the Everest summit.', 'मेजर अहलूवालिया ने एवरेस्ट के शिखर पर खड़े होकर विनम्रता महसूस की।'],
    ['Monsoon', 'मॉनसून', 'वर्षा ऋतु की मौसमी हवाएँ व झमाझम बारिश', 'Varsa ritu', 'Class 8', 'English', 'Honeydew', 'Ch 8: A Short Monsoon Diary', 'Chapter Key Term', 'Ruskin Bond captured mountain mist and flowers in his monsoon diary.', 'रस्किन बॉन्ड ने अपनी मानसून डायरी में पहाड़ी धुंध व फूलों का वर्णन किया।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 9 (English: Beehive | Maths: NCERT Class 9 | Science: NCERT Class 9)
    // ══════════════════════════════════════════════════════════════════════
    ['Telebook', 'टेलीबुक', 'कंप्यूटर स्क्रीन पर शब्दों के साथ चलने वाली डिजिटल किताब', 'Digital pustak', 'Class 9', 'English', 'Beehive', 'Ch 1: The Fun They Had', 'Chapter Key Term', 'Margie preferred printed paper pages over a glowing telebook.', 'मार्गी को चमकती टेलीबुक से ज़्यादा छपे कागज़ के पन्ने पसंद थे।'],
    ['Virtuoso', 'वर्च्युओसो', 'संगीत या कला में अद्भुत दक्षता रखने वाला सिद्ध कलाकार', 'Siddh kalakar', 'Class 9', 'English', 'Beehive', 'Ch 2: The Sound of Music', 'Vocabulary', 'Evelyn Glennie became a world-famous percussion virtuoso despite deafness.', 'एवलिन ग्लेनी बधिर होने के बावजूद विश्वप्रसिद्ध वाद्य-सिद्ध कलाकार बनीं।'],
    ['Relativity', 'रेलेटिविटी', 'सापेक्षता सिद्धांत (आइंस्टीन का समय, स्थान व गुरुत्वाकर्षण नियम)', 'Sapekshata', 'Class 9', 'English', 'Beehive', 'Ch 4: A Truly Beautiful Mind', 'Chapter Key Term', 'Einstein’s General Theory of Relativity reshaped modern physics.', 'आइंस्टीन के सापेक्षता सिद्धांत ने आधुनिक भौतिकी को नई दिशा दी।'],
    ['Pacifism', 'पैसिफ़िज़्म', 'शांतिवाद (युद्ध का विरोध कर अहिंसा से समाधान खोजना)', 'Shantivad', 'Class 9', 'English', 'Beehive', 'Ch 4: A Truly Beautiful Mind', 'Vocabulary', 'Einstein strongly promoted global peace and nuclear pacifism.', 'आइंस्टीन ने वैश्विक शांति और परमाणु शांतिवाद का प्रबल समर्थन किया।'],
    ['Secularism', 'सेक्युलरिज़्म', 'पंथनिरपेक्षता / सभी धर्मों के प्रति समान सम्मान', 'Dharmanirapekshta', 'Class 9', 'English', 'Beehive', 'Ch 6: My Childhood', 'Vocabulary', 'Rameswaram taught young Kalam harmony and secularism.', 'रामेश्वरम ने युवा कलाम को सद्भाव और पंथनिरपेक्षता सिखाई।'],
    ['Resilience', 'रेज़िलिएन्स', 'कठिन परिस्थितियों व असफलता से उबरकर डटे रहने की ताक़त', 'Jujharupan', 'Class 9', 'English', 'Beehive', 'Ch 8: Reach for the Top', 'Vocabulary', 'Santosh Yadav’s resilience took her twice to Mount Everest.', 'संतोष यादव के जुझारूपन ने उन्हें दो बार एवरेस्ट तक पहुँचाया।'],
    ['Diverge', 'डाइवर्ज', 'एक बिंदु से दो अलग दिशाओं में रास्तों का बंट जाना', 'Alag disha mein mudna', 'Class 9', 'English', 'Beehive', 'Poem: The Road Not Taken', 'Vocabulary', 'Two paths diverge inside the yellow autumn wood.', 'पीले पतझड़ के जंगल में दो रास्ते अलग दिशाओं में मुड़ते हैं।'],
    ['Mitochondria', 'माइटोकॉन्ड्रिया', 'कोशिका का ऊर्जा-घर जहाँ ATP बनता है', 'Koshika urja-ghar', 'Class 9', 'Science', 'Science Class 9', 'Ch 2 / 5: Cell — Unit of Life', 'Concept / Formula', 'Mitochondria are known as the powerhouse of the eukaryotic cell.', 'माइटोकॉन्ड्रिया को कोशिका का ऊर्जा-घर कहा जाता है।'],
    ['Meristematic Tissue', 'मेरिस्टमैटिक टिश्यू', 'विभज्योतक ऊतक (पौधे के सिरे पर लगातार विभाजित होने वाली कोशिकाएँ)', 'Vibhajyotak utak', 'Class 9', 'Science', 'Science Class 9', 'Ch 3 / 6: Tissues', 'Concept / Formula', 'Apical meristematic tissue increases stem and root length.', 'शीर्षस्थ विभज्योतक ऊतक तने और जड़ की लंबाई बढ़ाता है।'],
    ['Acceleration', 'ऐक्सेलेरेशन', 'त्वरण (प्रति सेकंड वेग परिवर्तन की दर; a = (v - u)/t)', 'Tvaran', 'Class 9', 'Science', 'Science Class 9', 'Ch 4 / 7: Motion', 'Concept / Formula', 'A freely falling stone moves with uniform gravitational acceleration.', 'मुक्त रूप से गिरता पत्थर एकसमान गुरुत्वीय त्वरण से चलता है।'],
    ['Inertia', 'इनर्शिया', 'जड़त्व (वस्तु का अपनी विराम या गति अवस्था बदलने का विरोध; न्यूटन 1st नियम)', 'Jadatva', 'Class 9', 'Science', 'Science Class 9', 'Ch 6 / 8: Force and Laws of Motion', 'Concept / Formula', 'Greater mass means greater inertia against sudden stopping.', 'अधिक द्रव्यमान का अर्थ गति बदलने के प्रति अधिक जड़त्व है।'],
    ['Momentum', 'मोमेन्टम', 'संवेग (द्रव्यमान × वेग; p = m × v)', 'Sanveg', 'Class 9', 'Science', 'Science Class 9', 'Ch 6 / 8: Force and Laws of Motion', 'Concept / Formula', 'Total momentum stays conserved during a collision without external force.', 'बाह्य बल न होने पर टकराव में कुल संवेग संरक्षित रहता है।'],
    ['Kinetic Energy', 'काइनेटिक एनर्जी', 'गतिज ऊर्जा (गति के कारण ऊर्जा; KE = ½mv²)', 'Gatij urja', 'Class 9', 'Science', 'Science Class 9', 'Ch 7 / 10: Work and Energy', 'Concept / Formula', 'Fast-moving river water carries immense kinetic energy.', 'तेज़ बहता नदी जल विशाल गतिज ऊर्जा धारण करता है।'],
    ['Avogadro Constant', 'ऐवोगैड्रो कॉन्स्टैन्ट', 'एक मोल में कणों की निश्चित संख्या (6.022 × 10²³)', 'Mole sankhya', 'Class 9', 'Science', 'Science Class 9', 'Ch 8 / 3: Atoms and Molecules', 'Concept / Formula', 'One mole of carbon always equals Avogadro constant particles.', 'एक मोल कार्बन में हमेशा 6.022 × 10²³ परमाणु होते हैं।'],
    ['Isotopes', 'आइसोटोप्स', 'समस्थानिक (समान परमाणु क्रमांक पर भिन्न द्रव्यमान संख्या वाले तत्व)', 'Samasthanik', 'Class 9', 'Science', 'Science Class 9', 'Ch 9 / 4: Structure of Atom', 'Concept / Formula', 'Protium, deuterium, and tritium are three hydrogen isotopes.', 'प्रोटियम, ड्यूटीरियम और ट्रिटियम हाइड्रोजन के समस्थानिक हैं।'],
    ['Irrational Number', 'इरैशनल नम्बर', 'अपरिमेय संख्या (जिसे p/q रूप में न लिख सकें, जैसे √2, π)', 'Aparimey sankhya', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 1: Number Systems', 'Concept / Formula', 'Pi (π) and √2 have non-terminating non-repeating decimal expansions.', 'π और √2 अशांत अनावर्ती दशमलव वाली अपरिमेय संख्याएँ हैं।'],
    ['Polynomial', 'पॉलीनोमियल', 'बहुपद (चर के पूर्ण संख्या घात वाला बीजीय व्यंजक)', 'Bahupad', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 2: Polynomials', 'Concept / Formula', 'A quadratic polynomial always has degree two.', 'द्विघात बहुपद की अधिकतम घात हमेशा दो होती है।'],
    ['Abscissa & Ordinate', 'ऐब्सिसा ऐंड ऑर्डिनेट', 'भुज (x-निर्देशांक) व कोटि (y-निर्देशांक)', 'Bhuj aur Koti', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 3: Coordinate Geometry', 'Concept / Formula', 'In point (4, -3), abscissa is 4 and ordinate is -3.', 'बिंदु (4, -3) में भुज 4 और कोटि -3 है।'],
    ['Herons Formula', 'हेरॉन्स फ़ॉर्मूला', 'तीन भुजाएँ ज्ञात होने पर त्रिभुज क्षेत्रफल सूत्र √[s(s-a)(s-b)(s-c)]', 'Heron ka sutra', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 10: Herons Formula', 'Concept / Formula', 'Use semi-perimeter s in Heron’s formula to find any triangle’s area.', 'त्रिभुज का क्षेत्रफल निकालने के लिए हेरॉन के सूत्र में अर्ध-परिमाप s रखें।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 10 (English: First Flight | Maths: Class 10 | Science: Class 10)
    // ══════════════════════════════════════════════════════════════════════
    ['Apartheid', 'अपार्थाइड', 'दक्षिण अफ्रीका में रंगभेद आधारित क्रूर भेदभाव व्यवस्था', 'Rangbhed niti', 'Class 10', 'English', 'First Flight', 'Ch 2: Nelson Mandela Long Walk to Freedom', 'Chapter Key Term', 'Nelson Mandela fought peacefully to dismantle the apartheid regime.', 'नेल्सन मंडेला ने रंगभेद शासन समाप्त करने के लिए संघर्ष किया।'],
    ['Emancipation', 'इमैन्सिपेशन', 'दासता व अन्याय के बंधनों से पूर्ण मुक्ति / आज़ादी', 'Mukti', 'Class 10', 'English', 'First Flight', 'Ch 2: Nelson Mandela Long Walk to Freedom', 'Vocabulary', 'Democracy brought political emancipation to oppressed citizens.', 'लोकतंत्र ने शोषित नागरिकों को राजनीतिक मुक्ति दिलाई।'],
    ['Hailstones', 'हेलस्टोन्स', 'ओले (जो फ़सल नष्ट कर देते हैं — लेन्चो कहानी)', 'Ole', 'Class 10', 'English', 'First Flight', 'Ch 1: A Letter to God', 'Vocabulary', 'Large hailstones destroyed Lencho’s ripe cornfield completely.', 'बड़े ओलों ने लेन्चो की पकी मक्के की फ़सल पूरी तरह नष्ट कर दी।'],
    ['Courageous Flight', 'करेजस फ़्लाइट', 'भय त्यागकर पहली साहसी उड़ान भरना', 'Sahasi udaan', 'Class 10', 'English', 'First Flight', 'Ch 3: Two Stories about Flying', 'Chapter Key Term', 'Hunger pushed the young seagull to make his first courageous flight.', 'भूख ने युवा सीगल पक्षी को अपनी पहली साहसी उड़ान भरने को प्रेरित किया।'],
    ['Confide', 'कन्फ़ाइड', 'अपनी गुप्त व सच्ची भावनाएँ किसी भरोसेमंद मित्र या डायरी से कहना', 'Man ki baat batana', 'Class 10', 'English', 'First Flight', 'Ch 4: From the Diary of Anne Frank', 'Vocabulary', 'Anne felt free to confide her deepest feelings in her diary Kitty.', 'ऐन फ़्रैंक अपनी डायरी किटी से मन की हर बात साझा कर सकती थी।'],
    ['Lamentation', 'लैमेन्टेशन', 'प्रिये के वियोग में गहरा शोक व विलाप', 'Vilap / Shok', 'Class 10', 'English', 'First Flight', 'Ch 8: The Sermon at Benares', 'Vocabulary', 'Buddha explained that lamentation cannot bring back the dead.', 'बुद्ध ने समझाया कि शोक व विलाप मृत व्यक्ति को वापस नहीं ला सकता।'],
    ['Oxidation & Reduction', 'ऑक्सीडेशन ऐंड रिडक्शन', 'ऑक्सीकरण (O₂ जुड़ना/e⁻ घटना) व अपचयन — Redox अभिक्रिया', 'Redox abhikriya', 'Class 10', 'Science', 'Science Class 10', 'Ch 1: Chemical Reactions and Equations', 'Concept / Formula', 'When copper oxide loses oxygen with H₂, both oxidation and reduction occur.', 'जब कॉपर ऑक्साइड हाइड्रोजन से अभिक्रिया करे तो ऑक्सीकरण व अपचयन दोनों होते हैं।'],
    ['pH Scale', 'पीएच स्केल', 'अम्ल (0–7), उदासीन (7) व क्षार (7–14) शक्ति मापने का पैमाना', 'Amla-kshar paimana', 'Class 10', 'Science', 'Science Class 10', 'Ch 2: Acids Bases and Salts', 'Concept / Formula', 'Tooth enamel starts decaying when mouth pH drops below 5.5.', 'मुँह का pH मान 5.5 से नीचे जाने पर दाँतों का क्षय शुरू हो जाता है।'],
    ['Catenation', 'कैटिनेशन', 'कार्बन परमाणुओं का आपस में जुड़कर लंबी श्रृंखला बनाने का अनूठा गुण', 'Shrankhalan gun', 'Class 10', 'Science', 'Science Class 10', 'Ch 4: Carbon and its Compounds', 'Concept / Formula', 'Carbon forms millions of compounds due to tetravalency and catenation.', 'चतुःसंयोजकता और शृंखलन के कारण कार्बन लाखों यौगिक बनाता है।'],
    ['Homologous Series', 'होमोलॉगस सीरीज़', 'सजातीय श्रेणी (जहाँ लगातार सदस्यों में -CH₂- का अंतर हो)', 'Sajatiya shreni', 'Class 10', 'Science', 'Science Class 10', 'Ch 4: Carbon and its Compounds', 'Concept / Formula', 'Methane, ethane, and propane belong to the alkane homologous series.', 'मीथेन, एथेन और प्रोपेन एल्केन सजातीय श्रेणी के सदस्य हैं।'],
    ['Nephron', 'नेफ़्रॉन', 'वृक्क (किडनी) की सूक्ष्म छानन इकाई जो रक्त से यूरिया साफ़ करे', 'Vrikkakaanu', 'Class 10', 'Science', 'Science Class 10', 'Ch 5: Life Processes', 'Concept / Formula', 'Each human kidney contains over a million filtering nephrons.', 'प्रत्येक मानव गुर्दे में दस लाख से अधिक छानक नेफ़्रॉन होते हैं।'],
    ['Synapse', 'सिनैप्स', 'दो तंत्रिका कोशिकाओं (Neurons) के बीच सूक्ष्म संकेत संधि स्थान', 'Tantrika sandhi', 'Class 10', 'Science', 'Science Class 10', 'Ch 6: Control and Coordination', 'Concept / Formula', 'Electrical impulses cross a synapse by releasing neurotransmitters.', 'विद्युत आवेग सिनैप्स पार करने हेतु रासायनिक संदेशवाहक छोड़ते हैं।'],
    ['Snells Law', 'स्नेल्स लॉ', 'अपवर्तन नियम: sin(i) / sin(r) = स्थिर अपवर्तनांक (n)', 'Apvartan niyam', 'Class 10', 'Science', 'Science Class 10', 'Ch 9: Light — Reflection and Refraction', 'Concept / Formula', 'Snell’s law calculates how light bends when entering glass from air.', 'स्नेल का नियम बताता है कि हवा से काँच में जाने पर प्रकाश कितना मुड़ेगा।'],
    ['Myopia & Hypermetropia', 'मायोपिया ऐंड हाइपरमेट्रोपिया', 'निकट दृष्टि दोष (अवतल लेंस) व दूर दृष्टि दोष (उत्तल लेंस)', 'Drishti dosh', 'Class 10', 'Science', 'Science Class 10', 'Ch 10: Human Eye and Colourful World', 'Concept / Formula', 'Myopia is corrected cleanly using a concave spectacle lens.', 'निकट दृष्टि दोष को अवतल लेंस के चश्मे से ठीक किया जाता है।'],
    ['Ohms Law', 'ओम्स लॉ', 'स्थिर ताप पर V = I × R (विभवांतर धारा के समानुपाती है)', 'Ohm ka niyam', 'Class 10', 'Science', 'Science Class 10', 'Ch 11: Electricity', 'Concept / Formula', 'Ohm’s law states current grows proportionally with voltage at constant R.', 'ओम के नियम अनुसार स्थिर प्रतिरोध पर धारा वोल्टेज के समानुपाती होती है।'],
    ['Electromagnetic Induction', 'इलेक्ट्रोमैग्नेटिक इन्डकशन', 'बदलते चुंबकीय क्षेत्र से कुंडली में प्रेरित विद्युत धारा उत्पन्न होना', 'Vidyut-chumbakiya preran', 'Class 10', 'Science', 'Science Class 10', 'Ch 12: Magnetic Effects of Current', 'Concept / Formula', 'Electric generators convert motion to electricity via electromagnetic induction.', 'विद्युत जनरेटर इसी प्रेरण सिद्धांत से यांत्रिक ऊर्जा को बिजली में बदलते हैं।'],
    ['Biomagnification', 'बायोमैग्निफ़िकेशन', 'जैव आवर्धन (खाद्य श्रृंखला में ऊपर बढ़ते हुए DDT जैसे रसायनों का संचय)', 'Jaiv aavardhan', 'Class 10', 'Science', 'Science Class 10', 'Ch 13: Our Environment', 'Concept / Formula', 'Harmful pesticides accumulate highest in humans due to biomagnification.', 'जैव आवर्धन के कारण खाद्य श्रृंखला के शीर्ष जीवों में कीटनाशक सबसे अधिक जमते हैं।'],
    ['Arithmetic Progression', 'अरिथमेटिक प्रोग्रेशन', 'समांतर श्रेणी (AP: a, a+d, a+2d… जहाँ सार्व अंतर d समान रहे)', 'Samantar shreni', 'Class 10', 'Mathematics', 'Mathematics Class 10', 'Ch 5: Arithmetic Progressions', 'Concept / Formula', 'In an AP, the nth term equals a + (n - 1)d.', 'समांतर श्रेणी में nवाँ पद a + (n - 1)d होता है।'],
    ['Quadratic Discriminant', 'क्वॉड्रैटिक डिस्क्रिमिनैन्ट', 'विविक्तकर D = b² - 4ac जो द्विघात समीकरण के मूलों की प्रकृति बताए', 'Viviktakar D', 'Class 10', 'Mathematics', 'Mathematics Class 10', 'Ch 4: Quadratic Equations', 'Concept / Formula', 'If discriminant b² - 4ac > 0, the equation has two distinct real roots.', 'यदि b² - 4ac > 0 हो तो समीकरण के दो भिन्न वास्तविक मूल होते हैं।'],
    ['Trigonometry', 'ट्रिगोनोमेट्री', 'त्रिकोणमिति (समकोण त्रिभुज की भुजाओं व sin/cos/tan अनुपातों का अध्ययन)', 'Trikonamiti', 'Class 10', 'Mathematics', 'Mathematics Class 10', 'Ch 8: Introduction to Trigonometry', 'Concept / Formula', 'Engineers use trigonometry to measure tower height from ground angles.', 'इंजीनियर ज़मीन के कोणों से मीनार की ऊँचाई मापने में त्रिकोणमिति उपयोग करते हैं।'],
    ['Standard Deviation / Mean', 'मीन / मीडियन / मोड', 'माध्य, माध्यिका व बहुलक (केंद्रीय प्रवृत्ति के सांख्यिकीय माप)', 'Kendriya pravritti', 'Class 10', 'Mathematics', 'Mathematics Class 10', 'Ch 13: Statistics', 'Concept / Formula', 'Median divides sorted data into two equal 50% halves.', 'माध्यिका क्रमबद्ध आँकड़ों को दो बराबर 50% भागों में बाँटती है।']
  ];

  const NCERT_SR_SEC_ENTRIES = [
    // ══════════════════════════════════════════════════════════════════════
    // CLASS 11 ENGLISH (Hornbill & Snapshots)
    // ══════════════════════════════════════════════════════════════════════
    ['Serenity', 'सेरेनिटी', 'गंभीर शांति और आत्मिक ठहराव (दादी माँ का शांत स्वभाव)', 'Shanti / Sthirta', 'Class 11', 'English', 'Hornbill', 'Ch 1: The Portrait of a Lady', 'Vocabulary', 'The grandmother’s silver hair radiated calm serenity as she prayed.', 'प्रार्थना करते समय दादी माँ के चेहरे पर शांत तेज झलकता था।'],
    ['Stoicism', 'स्टोइसिज़्म', 'विपदा में बिना शिकायत शांत साहस के साथ अडिग रहना', 'Atal sahanshilta', 'Class 11', 'English', 'Hornbill', 'Ch 2: Were Not Afraid to Die', 'Vocabulary', 'Young Jonathan showed extraordinary stoicism amidst raging ocean waves.', 'उफनते समुद्र की लहरों के बीच छोटे जोनाथन ने अद्भुत धैर्य दिखाया।'],
    ['Archaeology', 'आर्कियोलॉजी', 'पुरातत्व विज्ञान (तुतनखामुन की ममी व प्राचीन अवशेषों की खोज)', 'Puratattva vigyan', 'Class 11', 'English', 'Hornbill', 'Ch 3: Discovering Tut', 'Chapter Key Term', 'Modern CT scanning helped archaeology uncover King Tut’s cause of death.', 'आधुनिक सीटी स्कैन ने पुरातत्व को राजा तुत की मृत्यु का रहस्य जानने में मदद की।'],
    ['Sustainable Development', 'सस्टेनेबल डेवलपमेन्ट', 'सतत विकास (आने वाली पीढ़ियों की ज़रूरतें बचाते हुए प्रगति)', 'Satat vikas', 'Class 11', 'English', 'Hornbill', 'Ch 4: The Ailing Planet', 'Chapter Key Term', 'The Green Movement popularized sustainable development for humanity’s survival.', 'ग्रीन मूवमेंट ने मानवता की रक्षा हेतु सतत विकास को लोकप्रिय बनाया।'],
    ['Catastrophe Theory', 'कटैस्ट्रफ़ी थ्योरी', 'अचानक बड़े ऐतिहासिक मोड़ का वैज्ञानिक/काल्पनिक सिद्धांत', 'Aakasmik parivartan siddhant', 'Class 11', 'English', 'Hornbill', 'Ch 5: The Adventure', 'Chapter Key Term', 'Professor Gaitonde experienced an alternate history explained by quantum and catastrophe theory.', 'प्रोफ़ेसर गायतोंडे ने वैकल्पिक इतिहास का अद्भुत अनुभव किया।'],
    ['Acclimatize', 'अक्लाइमटाइज़', 'ऊँचे पर्वतों या नए मौसम के अनुकूल शरीर को ढालना', 'Mausam anukul banna', 'Class 11', 'English', 'Hornbill', 'Ch 6: Silk Road', 'Vocabulary', 'Travellers rest in Darchen to acclimatize cleanly before Kailash Kora.', 'कैलाश परिक्रमा से पहले यात्री मौसम के अनुकूल ढलने हेतु दारचेन में रुकते हैं।'],
    ['Impalpable', 'इम्पैल्पेबल', 'अस्पृश्य (जिसे हाथों से छुआ न जा सके, जैसे ऊपर उठती जलवाष्प)', 'Asparshya', 'Class 11', 'English', 'Hornbill', 'Poem: The Voice of the Rain', 'Vocabulary', 'Rain rises impalpable out of warm land and bottomless sea.', 'वर्षा धरती और अथाह सागर से अदृश्य भाप बनकर ऊपर उठती है।'],
    ['Hypocrisy', 'हिपॉक्रसी', 'पाखंड (कथनी और करनी में अंतर — वयस्क संसार की आलोचना)', 'Pakhand / Dikhawa', 'Class 11', 'English', 'Hornbill', 'Poem: Childhood', 'Vocabulary', 'The poet noticed adults preached love yet lacked honesty due to hypocrisy.', 'कवि ने देखा कि कई वयस्क प्यार का उपदेश देते पर आचरण में पाखंड रखते हैं।'],
    ['Nostalgia', 'नॉस्टैल्जिया', 'युद्ध या बचपन के पुराने दिनों की भावनात्मक याद', 'Atit smriti', 'Class 11', 'English', 'Snapshots', 'Ch 2: The Address', 'Vocabulary', 'Seeing her mother’s silver cutlery stirred bittersweet nostalgia in the narrator.', 'अपनी माँ के चाँदी के बर्तन देखकर कथावाचक में पुरानी यादें जाग उठीं।'],
    ['Assertive', 'असर्टिव', 'दृढ़ व आत्मविश्वास से अपनी बात कहना (मिसेज़ पियरसन)', 'Dridh', 'Class 11', 'English', 'Snapshots', 'Ch 5: Mothers Day', 'Vocabulary', 'Mrs. Fitzgerald taught timid Mrs. Pearson to be respectful yet assertive.', 'मिसेज़ फ़िट्ज़गेराल्ड ने मिसेज़ पियरसन को विनम्र पर दृढ़ बनना सिखाया।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 11 MATHEMATICS (Ch 1–14)
    // ══════════════════════════════════════════════════════════════════════
    ['Cardinality', 'कार्डिनैलिटी', 'किसी समुच्चय (Set) में उपस्थित कुल विशिष्ट तत्वों की संख्या n(A)', 'Samuchchaya sankhya', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 1: Sets', 'Concept / Formula', 'The cardinality of the empty null set ∅ is always zero.', 'रिक्त समुच्चय ∅ में तत्वों की संख्या हमेशा शून्य होती है।'],
    ['Domain & Range', 'डोमेन ऐंड रेन्ज', 'प्रांत (मान्य इनपुट मान) व परिसर (प्राप्त आउटपुट मान)', 'Prant aur Parisar', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 2: Relations and Functions', 'Concept / Formula', 'For f(x) = √x on real numbers, the domain is all x ≥ 0.', 'वास्तविक संख्याओं में f(x) = √x का प्रांत सभी x ≥ 0 होता है।'],
    ['Radian Measure', 'रेडियन मेज़र', 'कोण मापन इकाई जहाँ π रेडियन = 180° होता है', 'Radian maap', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 3: Trigonometric Functions', 'Concept / Formula', 'Multiply degrees by π/180 to convert directly into radian measure.', 'डिग्री को रेडियन में बदलने के लिए π/180 से गुणा करें।'],
    ['Complex Conjugate', 'कॉम्प्लेक्स कॉन्जुगेट', 'सम्मिश्र संख्या z = a + ib का संयुग्मी z̄ = a - ib (जहाँ i = √-1)', 'Sanyugmi sankhya', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 4: Complex Numbers', 'Concept / Formula', 'Multiplying any complex number by its conjugate yields a real magnitude a² + b².', 'किसी सम्मिश्र संख्या को उसके संयुग्मी से गुणा करने पर वास्तविक मान a² + b² मिलता है।'],
    ['Linear Inequality', 'लीनियर इनइक्वॉलिटी', 'रैखिक असमिका (<, >, ≤, ≥) चिह्न वाला बीजीय संबंध', 'Raikhik asamika', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 5: Linear Inequalities', 'Concept / Formula', 'Multiplying an inequality by a negative number reverses the inequality sign.', 'ऋणात्मक संख्या से गुणा करने पर असमिका का चिह्न पलट जाता है।'],
    ['Permutation & Combination', 'पर्म्यूटेशन ऐंड कॉम्बिनेशन', 'क्रमचय (क्रम महत्वपूर्ण nPr) व संचय (चयन nCr)', 'Kramchay aur Sanchay', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 6: Permutations and Combinations', 'Concept / Formula', 'Passwords require permutation because digit order changes the lock code.', 'पासवर्ड में क्रमचय (Permutation) लगता है क्योंकि अंकों का क्रम मायने रखता है।'],
    ['Binomial Theorem', 'बाइनोमियल थ्योरम', 'द्विपद प्रमेय द्वारा (a + b)ⁿ का सटीक विस्तार सूत्र', 'Dwipad pramey', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 7: Binomial Theorem', 'Concept / Formula', 'Pascal’s triangle provides coefficients used inside the binomial theorem.', 'पास्कल त्रिभुज द्विपद प्रमेय के गुणांक सरलता से देता है।'],
    ['Geometric Progression', 'जियोमेट्रिक प्रोग्रेशन', 'गुणोत्तर श्रेणी (GP: a, ar, ar²… जहाँ सार्व अनुपात r समान हो)', 'Gunottar shreni', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 8: Sequences and Series', 'Concept / Formula', 'Compound interest grows like a geometric progression each year.', 'चक्रवृद्धि ब्याज हर साल गुणोत्तर श्रेणी (GP) की तरह बढ़ता है।'],
    ['Conic Sections', 'कोनिक सेक्शन्स', 'शंकु परिच्छेद (वृत्त, परवलय, दीर्घवृत्त व अतिपरवलय)', 'Shanku parichchhed', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 10: Conic Sections', 'Concept / Formula', 'Planets travel around the Sun along elliptical conic sections.', 'ग्रह सूर्य के चारों ओर दीर्घवृत्ताकार शंकु परिच्छेद पथ पर घूमते हैं।'],
    ['Derivative', 'डेरिवेटिव', 'अवकलज dy/dx (तात्कालिक परिवर्तन की दर व स्पर्शरेखा की ढाल)', 'Avkalaj', 'Class 11', 'Mathematics', 'Mathematics Class 11', 'Ch 12: Limits and Derivatives', 'Concept / Formula', 'Velocity is the exact first time derivative of displacement ds/dt.', 'वेग, विस्थापन का समय के सापेक्ष प्रथम अवकलज ds/dt है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 11 PHYSICS (Part 1 & 2)
    // ══════════════════════════════════════════════════════════════════════
    ['Dimensional Analysis', 'डाइमेन्शनल ऐनालिसिस', 'विमीय विश्लेषण ([M L T] से भौतिक समीकरण की सत्यता जाँचना)', 'Vimiya vishleshan', 'Class 11', 'Physics', 'Physics Part 1 Class 11', 'Ch 1: Units and Measurements', 'Concept / Formula', 'Dimensional analysis verifies whether both sides of an equation match physically.', 'विमीय विश्लेषण जाँचता है कि समीकरण के दोनों पक्ष भौतिक रूप से सही हैं या नहीं।'],
    ['Projectile Motion', 'प्रोजेक्टाइल मोशन', 'प्रक्षेप्य गति (गुरुत्व के अधीन हवा में फेंकी वस्तु का परवलयाकार पथ)', 'Prakshepya gati', 'Class 11', 'Physics', 'Physics Part 1 Class 11', 'Ch 3: Motion in a Plane', 'Concept / Formula', 'A javelin achieves maximum horizontal range at a 45-degree launch angle.', 'भाला 45 डिग्री कोण पर फेंकने से अधिकतम क्षैतिज दूरी तय करता है।'],
    ['Centripetal Force', 'सेन्ट्रीपीटल फ़ोर्स', 'अभिकेंद्रीय बल (वृत्तीय गति में केंद्र की ओर लगने वाला बल mv²/r)', 'Abhikendriya bal', 'Class 11', 'Physics', 'Physics Part 1 Class 11', 'Ch 4: Laws of Motion', 'Concept / Formula', 'Banking of curved roads provides horizontal centripetal force safely.', 'मुड़ी सड़कों का ढलाव सुरक्षित रूप से आवश्यक अभिकेंद्रीय बल देता है।'],
    ['Angular Momentum', 'ऐंग्युलर मोमेन्टम', 'कोणीय संवेग (L = Iω = r × p; बाह्य टॉर्क न होने पर संरक्षित)', 'Koniya sanveg', 'Class 11', 'Physics', 'Physics Part 1 Class 11', 'Ch 6: System of Particles', 'Concept / Formula', 'An ice skater spins faster when pulling arms inward to conserve angular momentum.', 'हाथ समेटने पर आइस स्केटर का घूर्णन कोणीय संवेग संरक्षण के कारण तेज़ हो जाता है।'],
    ['Escape Velocity', 'एस्केप वेलोसिटी', 'पलायन वेग (~11.2 km/s जिससे वस्तु पृथ्वी के गुरुत्व से बाहर निकल जाए)', 'Palayan veg', 'Class 11', 'Physics', 'Physics Part 1 Class 11', 'Ch 7: Gravitation', 'Concept / Formula', 'Earth’s escape velocity equals √(2gR), independent of rocket mass.', 'पृथ्वी का पलायन वेग √(2gR) होता है जो रॉकेट के द्रव्यमान से स्वतंत्र है।'],
    ['Youngs Modulus', 'यंग्स मॉड्युलस', 'प्रत्यास्थता गुणांक (तनन प्रतिबल और अनुदैर्ध्य विकृति का अनुपात)', 'Pratyasthata gunank', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 8: Mechanical Properties of Solids', 'Concept / Formula', 'Steel has a higher Young’s modulus than rubber, resisting stretching far better.', 'स्टील का यंग गुणांक रबर से बहुत अधिक होने से यह खिंचाव को अधिक रोकता है।'],
    ['Bernoullis Principle', 'बर्नूलीज़ प्रिन्सिपल', 'बहते आदर्श द्रव की दाब, गतिज व स्थितिज ऊर्जा का योग स्थिर रहना', 'Bernoulli siddhant', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 9: Mechanical Properties of Fluids', 'Concept / Formula', 'Aerodynamic wing lift relies partly on Bernoulli’s pressure difference.', 'विमान के पंख की लिफ्ट आंशिक रूप से बर्नूली के दाब अंतर सिद्धांत पर काम करती है।'],
    ['Specific Heat Capacity', 'स्पेसिफ़िक हीट कैपेसिटी', 'विशिष्ट ऊष्मा (1 किग्रा पदार्थ का ताप 1°C बढ़ाने हेतु आवश्यक ऊष्मा)', 'Vishisht ushma', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 10: Thermal Properties of Matter', 'Concept / Formula', 'Water’s high specific heat makes it an ideal car radiator coolant.', 'पानी की उच्च विशिष्ट ऊष्मा इसे कार रेडिएटर के लिए श्रेष्ठ शीतलक बनाती है।'],
    ['Carnot Engine', 'कार्नो इन्जन', 'ऊष्मागतिकी के द्वितीय नियम पर आधारित आदर्श अधिकतम दक्ष ऊष्मा इंजन', 'Adarsh ushma engine', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 11: Thermodynamics', 'Concept / Formula', 'No real heat engine can exceed the efficiency of a reversible Carnot engine.', 'कोई भी वास्तविक इंजन उत्क्रमणीय कार्नो इंजन से अधिक दक्ष नहीं हो सकता।'],
    ['Simple Harmonic Motion', 'सिम्पल हार्मोनिक मोशन', 'सरल आवर्त गति (SHM जहाँ त्वरण हमेशा विस्थापन के विपरीत समानुपाती हो)', 'Saral aavart gati', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 13: Oscillations', 'Concept / Formula', 'For small angles, a swinging pendulum executes simple harmonic motion.', 'छोटे कोणों के लिए झूलता लोलक सरल आवर्त गति करता है।'],
    ['Doppler Effect', 'डॉप्लर इफ़ेक्ट', 'श्रोता या स्रोत की गति के कारण ध्वनि/प्रकाश की आवृत्ति में आभासी बदलाव', 'Doppler prabhav', 'Class 11', 'Physics', 'Physics Part 2 Class 11', 'Ch 14: Waves', 'Concept / Formula', 'An approaching ambulance siren sounds higher pitched due to the Doppler effect.', 'पास आती एम्बुलेंस का सायरन डॉप्लर प्रभाव से अधिक तीखा सुनाई देता है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 11 CHEMISTRY (Part 1 & 2)
    // ══════════════════════════════════════════════════════════════════════
    ['Stoichiometry', 'स्टॉयकिओमेट्री', 'रासायनिक समीकरणों में अभिकारक व उत्पाद के द्रव्यमान-मोल की गणना', 'Rasayanik matra ganana', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 1: Some Basic Concepts', 'Concept / Formula', 'Balanced chemical stoichiometry tells exact grams of CO₂ formed.', 'संतुलित स्टॉयकिओमेट्री बताती है कि ठीक कितने ग्राम CO₂ बनेगी।'],
    ['Quantum Numbers', 'क्वॉन्टम नम्बर्स', 'परमाणु में इलेक्ट्रॉन की कक्षा, उपकक्षा व चक्रण बताने वाली 4 संख्याएँ', 'Quantum sankhya', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 2: Structure of Atom', 'Concept / Formula', 'No two electrons in an atom share all four quantum numbers identically.', 'पाउली नियम अनुसार किसी परमाणु के दो इलेक्ट्रॉनों की चारों क्वांटम संख्याएँ समान नहीं होतीं।'],
    ['Electronegativity', 'इलेक्ट्रोनेगेटिविटी', 'सहसंयोजक बंध में साझे के इलेक्ट्रॉन को अपनी ओर खींचने की प्रवृत्ति', 'Vidyut-rinatmakata', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 3: Classification of Elements', 'Concept / Formula', 'Fluorine possesses the highest electronegativity in the periodic table.', 'आवर्त सारणी में फ़्लोरीन की विद्युत-ऋणात्मकता सर्वाधिक है।'],
    ['Hybridization', 'हाइब्रिडाइज़ेशन', 'संकरण (परमाणविक कक्षकों का मिलकर समान ऊर्जा वाले sp/sp²/sp³ कक्षक बनाना)', 'Sankaran', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 4: Chemical Bonding', 'Concept / Formula', 'Methane CH₄ adopts tetrahedral geometry via sp³ carbon hybridization.', 'मीथेन CH₄ में कार्बन के sp³ संकरण से चतुष्फलकीय आकार बनता है।'],
    ['Gibbs Free Energy', 'गिब्स फ़्री एनर्जी', 'ΔG = ΔH - TΔS (जो अभिक्रिया के स्वतः होने या न होने की शर्त बताए)', 'Swatah urja maan', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 5: Thermodynamics', 'Concept / Formula', 'A chemical process occurs spontaneously when ΔG is negative.', 'जब गिब्स ऊर्जा परिवर्तन ΔG ऋणात्मक हो, तभी क्रिया स्वतः होती है।'],
    ['Le Chateliers Principle', 'ला शातैलिए प्रिन्सिपल', 'साम्य पर दाब, ताप या सांद्रता बदलने पर निकाय का विरोध में संतुलन बदलना', 'Samya niyam', 'Class 11', 'Chemistry', 'Chemistry Part 1 Class 11', 'Ch 6: Equilibrium', 'Concept / Formula', 'High pressure shifts ammonia Haber equilibrium toward fewer gas moles.', 'उच्च दाब अमोनिया संश्लेषण साम्य को अधिक उत्पाद की ओर मोड़ता है।'],
    ['Isomerism', 'आइसोमरिज़्म', 'समावयवता (समान आणविक सूत्र पर संरचना या त्रिविम व्यवस्था भिन्न)', 'Samavayavata', 'Class 11', 'Chemistry', 'Chemistry Part 2 Class 11', 'Ch 8: Organic Chemistry Basics', 'Concept / Formula', 'Ethanol and dimethyl ether show functional isomerism sharing C₂H₆O.', 'एथेनॉल और डाइमेथिल ईथर सूत्र C₂H₆O के साथ क्रियात्मक समावयवता दर्शाते हैं।'],
    ['Aromaticity', 'ऐरोमैटिसिटी', 'बेंज़ीन जैसे चक्रीय समतल वलय में 4n+2 π इलेक्ट्रॉन का विशेष स्थायित्व', 'Chakriya sthayitva', 'Class 11', 'Chemistry', 'Chemistry Part 2 Class 11', 'Ch 9: Hydrocarbons', 'Concept / Formula', 'Benzene obeys Hückel rule (6π electrons) giving high aromaticity.', 'बेंज़ीन हकल नियम (6π इलेक्ट्रॉन) का पालन कर ऐरोमैटिक स्थायित्व दिखाती है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 11 BIOLOGY (Units I–V)
    // ══════════════════════════════════════════════════════════════════════
    ['Binomial Nomenclature', 'बाइनोमियल नॉमेन्क्लेचर', 'द्विनाम पद्धति (वंश + जाति दो लैटिन नाम, जैसे Homo sapiens — लीनियस)', 'Dwinam paddhati', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 1: The Living World', 'Concept / Formula', 'Mangifera indica follows universal ICBN binomial nomenclature.', 'Mangifera indica सर्वमान्य द्विनाम पद्धति के नियमों का पालन करता है।'],
    ['Mycorrhiza', 'माइकोराइज़ा', 'कवक और उच्च पौधों की जड़ों के बीच सहजीवी लाभकारी संबंध', 'Kavak-mul sahjivan', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 2: Biological Classification', 'Concept / Formula', 'Mycorrhiza fungi help pine roots absorb phosphorus from soil.', 'माइकोराइज़ा कवक चीड़ की जड़ों को मिट्टी से फॉस्फोरस सोखने में मदद करते हैं।'],
    ['Bryophytes', 'ब्रायोफ़ाइट्स', 'पादप जगत के उभयचर (जो नम भूमि पर उगें पर निषेचन हेतु जल चाहें)', 'Padap ubhaychar', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 3: Plant Kingdom', 'Concept / Formula', 'Mosses and liverworts are moisture-loving bryophytes preventing soil erosion.', 'मॉस और लिवरवर्ट ब्रायोफ़ाइट्स हैं जो मिट्टी का कटाव रोकते हैं।'],
    ['Vascular Bundles', 'वैस्क्युलर बन्डल्स', 'संवहन बंडल (जाइलम जो जल व फ़्लोएम जो भोजन पहुँचाए)', 'Sanvahan pul', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 6: Anatomy of Flowering Plants', 'Concept / Formula', 'Dicot stems arrange vascular bundles neatly in a protective ring.', 'द्विबीजपत्री तने में संवहन बंडल एक व्यवस्थित वलय में रहते हैं।'],
    ['Mitosis & Meiosis', 'माइटोसिस ऐंड मियोसिस', 'समसूत्री विभाजन (वृद्धि, 2n) व अर्धसूत्री विभाजन (युग्मक निर्माण, n)', 'Koshika vibhajan', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 10: Cell Cycle and Cell Division', 'Concept / Formula', 'Crossing over during meiosis creates genetic variation among siblings.', 'अर्धसूत्री विभाजन में जीन विनिमय से संतानों में आनुवंशिक विविधता आती है।'],
    ['Calvin Cycle', 'केल्विन साइकिल', 'प्रकाश संश्लेषण की C₃ अप्रकाशित अभिक्रिया जहाँ CO₂ से शर्करा बने', 'CO2 sthirikaran chakra', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 11: Photosynthesis in Higher Plants', 'Concept / Formula', 'RuBisCO catalyzes the first CO₂ fixation step of the Calvin cycle.', 'RuBisCO एंजाइम केल्विन चक्र के प्रथम CO₂ स्थिरीकरण चरण को उत्प्रेरित करता है।'],
    ['Glycolysis', 'ग्लाइकोलिसिस', 'कोशिकाद्रव्य में 1 ग्लूकोज़ का 2 पायरुवेट अणुओं में टूटना (EMP पथ)', 'Glucose vikhandan', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 12: Respiration in Plants', 'Concept / Formula', 'Glycolysis works smoothly in both aerobic and anaerobic cells.', 'ग्लाइकोलिसिस ऑक्सी और अनॉक्सी दोनों प्रकार की कोशिकाओं में होता है।'],
    ['Auxin & Gibberellin', 'ऑक्सिन ऐंड जिबेरेलिन', 'प्रमुख पादप वृद्धि हार्मोन (शीर्ष प्रमुखता व तने की लंबाई बढ़ाना)', 'Padap vriddhi hormone', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 13: Plant Growth and Development', 'Concept / Formula', 'Auxin stimulates root formation in stem cuttings during horticulture.', 'बाग़वानी में तने की कलम पर जड़ें उगाने को ऑक्सिन उपयोग होता है।'],
    ['Haemoglobin', 'हीमोग्लोबिन', 'लाल रक्त कणिकाओं का लौह-युक्त वर्णक जो ऑक्सीजन ढोता है', 'Rakt varnak', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 14: Breathing and Exchange', 'Concept / Formula', 'Each haemoglobin molecule can carry up to four oxygen molecules cleanly.', 'प्रत्येक हीमोग्लोबिन अणु अधिकतम चार ऑक्सीजन अणु वहन करता है।'],
    ['Nephron Ultrafiltration', 'नेफ़्रॉन अल्ट्राफ़िल्ट्रेशन', 'ग्लोमेरुलस में उच्च दाब द्वारा रक्त से अपशिष्ट तरल छनना', 'Paranis-yandan', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 16: Excretory Products', 'Concept / Formula', 'Bowman’s capsule collects protein-free glomerular filtrate during ultrafiltration.', 'बोमन संपुट परानिस्यंदन के दौरान रक्त से प्रोटीन-रहित निस्यंद एकत्र करता है।'],
    ['Sarcomere', 'सार्कोमियर', 'मांसपेशी तंतु की संकुचन की मूल कार्यात्मक इकाई (दो Z-रेखाओं के बीच)', 'Peshi ikai', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 17: Locomotion and Movement', 'Concept / Formula', 'Sliding actin and myosin filaments shorten the sarcomere during muscle flex.', 'मांसपेशी सिकुड़ने पर एक्टिन व मायोसिन तंतु खिसककर सार्कोमियर छोटा करते हैं।'],
    ['Action Potential', 'ऐक्शन पोटेन्शियल', 'तंत्रिका झिल्ली पर सोडियम-पोटैशियम आयनों से उत्पन्न विद्युत संकेत आवेग', 'Tantrika aaveg', 'Class 11', 'Biology', 'Biology Class 11', 'Ch 18: Neural Control and Coordination', 'Concept / Formula', 'Rapid Na⁺ influx triggers an action potential along the axon.', 'एक्सॉन में तेज़ सोडियम प्रवेश से तंत्रिका क्रिया-विभव उत्पन्न होता है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 12 ENGLISH (Flamingo & Vistas)
    // ══════════════════════════════════════════════════════════════════════
    ['Linguistic Chauvinism', 'लिंग्विस्टिक शॉविनिज़्म', 'अपनी भाषा को श्रेष्ठ मानकर दूसरों पर ज़बरदस्ती थोपने का घमंड', 'Bhashai andh-abhimana', 'Class 12', 'English', 'Flamingo', 'Ch 1: The Last Lesson', 'Chapter Key Term', 'M. Hamel opposed Prussian linguistic chauvinism banning French in Alsace.', 'एम. हैमेल ने अल्सास में फ़्रेंच पर प्रतिबंध लगाने वाले भाषाई अहंकार का विरोध किया।'],
    ['Procrastination', 'प्रोक्रैस्टिनेशन', 'कल पर काम टालने की घातक आदत ("कल सीख लेंगे")', 'Kaam taalna', 'Class 12', 'English', 'Flamingo', 'Ch 1: The Last Lesson', 'Vocabulary', 'Franz regretted his foolish procrastination only when the last lesson arrived.', 'अंतिम पाठ के दिन ही फ्रांज़ को अपने काम टालने की आदत पर पछतावा हुआ।'],
    ['Perpetual Poverty', 'पर्पेचुअल पॉवर्टी', 'पीढ़ी दर पीढ़ी चलने वाली अंतहीन ग़रीबी व बाल-श्रम चक्र', 'Nirantar garibi', 'Class 12', 'English', 'Flamingo', 'Ch 2: Lost Spring', 'Vocabulary', 'Exploitation traps bangle-makers of Firozabad in perpetual poverty.', 'शोषण फिरोज़ाबाद के चूड़ी कारीगरों को अंतहीन ग़रीबी में फँसाए रखता है।'],
    ['Hydrophobia', 'हाइड्रोफ़ोबिया', 'पानी से गहरा डर जिसे विलियम डगलस ने संकल्प से जीता', 'Jal bhay', 'Class 12', 'English', 'Flamingo', 'Ch 3: Deep Water', 'Chapter Key Term', 'Douglas conquered lifelong hydrophobia through methodical swimming practice.', 'डगलस ने क्रमबद्ध तैराकी अभ्यास से जीवन भर के जल-भय को जीत लिया।'],
    ['Redemption', 'रिडेम्पशन', 'सहानुभूति व प्रेम से किसी भटके इंसान का नैतिक सुधार/मुक्ति', 'Naitik uddhar', 'Class 12', 'English', 'Flamingo', 'Ch 4: The Rattrap', 'Vocabulary', 'Edla’s compassionate hospitality brought inner redemption to the peddler.', 'एडला की करुणा व सत्कार ने फेरीवाले के भीतर नैतिक सुधार ला दिया।'],
    ['Civil Disobedience', 'सिविल डिसओबीडिएन्स', 'अन्यायपूर्ण क़ानून के विरुद्ध अहिंसक सविनय अवज्ञा (चंपारण)', 'Savinay avagya', 'Class 12', 'English', 'Flamingo', 'Ch 5: Indigo', 'Chapter Key Term', 'Gandhiji turned Champaran into India’s first triumph of civil disobedience.', 'गांधीजी ने चंपारण को भारत की सविनय अवज्ञा की पहली विजय बनाया।'],
    ['Quiet Introspection', 'क्वायट इन्ट्रोस्पेक्शन', 'शांति से मौन रहकर अपने कर्मों का आत्मनिरीक्षण करना', 'Aatmanirikshan', 'Class 12', 'English', 'Flamingo', 'Poem: Keeping Quiet', 'Vocabulary', 'Pablo Neruda urges twelve seconds of quiet introspection for global peace.', 'पाब्लो नेरुदा विश्व शांति के लिए मौन आत्मनिरीक्षण का आह्वान करते हैं।'],
    ['Escapism', 'एस्केपिज़्म', 'कठोर आधुनिक तनाव से बचने हेतु अतीत या कल्पना में शरण खोजना', 'Palayanvad', 'Class 12', 'English', 'Vistas', 'Ch 1: The Third Level', 'Chapter Key Term', 'Charley’s fantasy of Galesburg 1894 reflected gentle psychological escapism.', 'चार्ली की 1894 के गेल्सबर्ग की कल्पना आधुनिक तनाव से पलायनवाद दर्शाती है।'],
    ['Irony & Satire', 'आयरनी ऐंड सैटायर', 'व्यंग्य व विडंबना (सौवें बाघ की लकड़ी के खिलौने से राजा की मृत्यु)', 'Vyangya aur Vidambana', 'Class 12', 'English', 'Vistas', 'Ch 2: The Tiger King', 'Chapter Key Term', 'The wooden toy tiger killing the arrogant ruler is sharp dramatic irony.', 'लकड़ी के खिलौने से अहंकारी राजा की मृत्यु तीव्र नाटकीय विडंबना है।'],
    ['Humanitarian Duty', 'ह्यूमैनिटेरियन ड्यूटी', 'युद्ध-शत्रुता से ऊपर उठकर डॉक्टर का घायल मनुष्य की जान बचाना', 'Manaviya kartavya', 'Class 12', 'English', 'Vistas', 'Ch 4: The Enemy', 'Chapter Key Term', 'Dr. Sadao prioritized his medical oath and humanitarian duty over prejudice.', 'डॉ. सदाओ ने पूर्वाग्रह से ऊपर उठकर अपने मानवीय व चिकित्सीय धर्म को चुना।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 12 MATHEMATICS (Part 1 & 2)
    // ══════════════════════════════════════════════════════════════════════
    ['Equivalence Relation', 'इक्विवैलेन्स रिलेशन', 'ऐसा संबंध जो स्वतुल्य (Reflexive), सममित (Symmetric) व संक्रामक (Transitive) तीनों हो', 'Tulyata sambandh', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 1: Relations and Functions', 'Concept / Formula', 'Similarity of triangles forms a classic mathematical equivalence relation.', 'त्रिभुजों की समरूपता एक आदर्श तुल्यता संबंध बनाती है।'],
    ['Determinant', 'डिटर्मिनेन्ट', 'वर्ग आव्यूह से जुड़ा अद्वितीय संख्यात्मक मान det(A) या |A|', 'Saranik', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 4: Determinants', 'Concept / Formula', 'A square matrix has an inverse if and only if its determinant is non-zero.', 'किसी वर्ग आव्यूह का व्युत्क्रम तभी संभव है जब उसका सारणिक अशून्य हो।'],
    ['Continuity & Differentiability', 'कॉन्टिन्यूटी ऐंड डिफ़रेन्शिएबिलिटी', 'बिना टूटे संतत वक्र (LHL=RHL=f(a)) और प्रत्येक बिंदु पर अद्वितीय स्पर्शरेखा', 'Santatyata aur Avkalniyata', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 5: Continuity and Differentiability', 'Concept / Formula', 'Every differentiable function is necessarily continuous, though converse can fail.', 'प्रत्येक अवकलनीय फलन अनिवार्यतः संतत होता है।'],
    ['Local Maxima & Minima', 'लोकल मैक्सिमा ऐंड मिनिमा', 'किसी क्षेत्र में फलन का उच्चतम या निम्नतम मान (f′(c) = 0 द्वारा ज्ञात)', 'Uchchist aur Nimnist', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 6: Application of Derivatives', 'Concept / Formula', 'Engineers use maxima and minima to minimize metal while maximizing tank volume.', 'न्यूनतम धातु में अधिकतम आयतन पाने हेतु उच्चिष्ठ-निम्निष्ठ का प्रयोग होता है।'],
    ['Definite Integral', 'डेफ़िनिट इन्टीग्रल', 'दो सीमाओं [a, b] के बीच वक्र के नीचे सटीक क्षेत्रफल ∫f(x)dx', 'Nishchit samakalan', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 7: Integrals', 'Concept / Formula', 'By the Fundamental Theorem of Calculus, definite integrals compute exact area.', 'कैलकुलस के मूल प्रमेय से निश्चित समाकलन सटीक क्षेत्रफल निकालता है।'],
    ['Differential Equation', 'डिफ़रेन्शियल इक्वेशन', 'अवकल गुणांकों (dy/dx) वाला समीकरण जो वृद्धि, क्षय या दोलन दर्शाए', 'Avkal samikaran', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 9: Differential Equations', 'Concept / Formula', 'Radioactive decay follows the simple differential equation dN/dt = -kN.', 'रेडियोधर्मी क्षय सरल अवकल समीकरण dN/dt = -kN का पालन करता है।'],
    ['Dot & Cross Product', 'डॉट ऐंड क्रॉस प्रॉडक्ट', 'दो सदिशों का अदिश गुणन (a·b cosθ) तथा सदिश गुणन (a×b sinθ n̂)', 'Sadish gunan', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 10: Vector Algebra', 'Concept / Formula', 'Zero dot product proves two non-zero vectors are strictly perpendicular.', 'शून्य डॉट गुणनफल सिद्ध करता है कि दो अशून्य सदिश परस्पर लंबवत हैं।'],
    ['Linear Programming', 'लीनियर प्रोग्रामिंग', 'सीमित संसाधनों में अधिकतम लाभ या न्यूनतम लागत निकालने की अनुकूलन विधि (LPP)', 'Raikhik programan', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 12: Linear Programming', 'Concept / Formula', 'Factories solve linear programming corner-point graphs to maximize profit.', 'कारखाने अधिकतम मुनाफ़ा पाने को रैखिक प्रोग्रामन विधि अपनाते हैं।'],
    ['Bayes Theorem', 'बेज़ थ्योरम', 'नए साक्ष्य मिलने पर पुरानी प्रायिकता को सटीक अद्यतन करने का सूत्र P(Eᵢ|A)', 'Bayes pramey', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 13: Probability', 'Concept / Formula', 'Medical diagnosis and spam filters rely heavily on Bayes’ theorem.', 'चिकित्सा परीक्षण और स्पैम फ़िल्टर बेज़ प्रमेय पर आधारित होते हैं।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 12 PHYSICS (Part 1 & 2)
    // ══════════════════════════════════════════════════════════════════════
    ['Electric Flux & Gausss Law', 'इलेक्ट्रिक फ़्लक्स ऐंड गॉस लॉ', 'बंद पृष्ठ से निकलने वाला कुल विद्युत फ्लक्स Φ = q / ε₀', 'Gauss ka niyam', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 1: Electric Charges and Fields', 'Concept / Formula', 'Gauss’s law simplifies electric field calculation for symmetric spheres and cylinders.', 'गॉस का नियम सममित गोलों और बेलनों का विद्युत क्षेत्र निकालना सरल बनाता है।'],
    ['Dielectric Constant', 'डाइइलेक्ट्रिक कॉन्स्टैन्ट', 'परावैद्युतांक (K) जो संधारित्र की आवेश धारिता को K गुना बढ़ा दे', 'Paravaidyutank', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 2: Electrostatic Potential & Capacitance', 'Concept / Formula', 'Inserting a mica dielectric boosts capacitor energy storage cleanly.', 'अभ्रक परावैद्युत रखने से संधारित्र की धारिता कई गुना बढ़ जाती है।'],
    ['Kirchhoffs Rules', 'किरचॉफ़्स रूल्स', 'संधि नियम (ΣI = 0 आवेश संरक्षण) व पाश नियम (ΣV = 0 ऊर्जा संरक्षण)', 'Kirchhoff niyam', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 3: Current Electricity', 'Concept / Formula', 'Complex multi-battery Wheatstone circuits are solved using Kirchhoff’s rules.', 'जटिल बहु-बैटरी परिपथ किरचॉफ़ नियमों से हल किए जाते हैं।'],
    ['Lorentz Force', 'लॉरेन्ट्ज़ फ़ोर्स', 'विद्युत व चुंबकीय दोनों क्षेत्रों में गतिमान आवेश पर बल F = q(E + v×B)', 'Lorentz bal', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 4: Moving Charges and Magnetism', 'Concept / Formula', 'Charged particles spiral inside cyclotrons under magnetic Lorentz force.', 'चुंबकीय लॉरेंट्ज़ बल से आवेशित कण साइक्लोट्रॉन में वृत्ताकार घूमते हैं।'],
    ['Ferromagnetism', 'फ़ेरोमैग्नेटिज़्म', 'लौहचुंबकत्व (लोहा, कोबाल्ट, निकल में प्रबल स्थायी चुंबकीय डोमेन)', 'Lauh-chumbakatva', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 5: Magnetism and Matter', 'Concept / Formula', 'Soft iron’s high ferromagnetism makes it ideal for transformer cores.', 'नर्म लोहे का प्रबल लौहचुंबकत्व इसे ट्रांसफ़ॉर्मर कोर हेतु श्रेष्ठ बनाता है।'],
    ['Faradays Law & Lenzs Law', 'फ़ैराडे ऐंड लेन्ज़ लॉ', 'प्रेरित EMF e = -dΦ/dt जो हमेशा पैदा करने वाले कारण का विरोध करे', 'Vidyut preran niyam', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 6: Electromagnetic Induction', 'Concept / Formula', 'Lenz’s law upholds conservation of energy inside induced current loops.', 'लेंज़ का नियम प्रेरित धारा में ऊर्जा संरक्षण सिद्धांत की रक्षा करता है।'],
    ['Total Internal Reflection', 'टोटल इन्टर्नल रिफ़्लेक्शन', 'पूर्ण आंतरिक परावर्तन (सघन से विरल माध्यम में क्रांतिक कोण से अधिक पर संपूर्ण परावर्तन)', 'Purna aantarik paravartan', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 9: Ray Optics and Instruments', 'Concept / Formula', 'Optical fibre internet cables transmit laser light via total internal reflection.', 'ऑप्टिकल फ़ाइबर केबल पूर्ण आंतरिक परावर्तन द्वारा प्रकाश संकेत भेजते हैं।'],
    ['Interference & Diffraction', 'इन्टरफ़ीरेन्स ऐंड डिफ़्रैक्शन', 'तरंगों का व्यतिकरण (यंग डबल स्लिट) व किनारों से मुड़ना (विवर्तन)', 'Vyatikaran aur Vivartan', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 10: Wave Optics', 'Concept / Formula', 'Soap bubbles show rainbow rings from thin-film optical interference.', 'साबुन के बुलबुले प्रकाश व्यतिकरण के कारण सतरंगी दिखते हैं।'],
    ['Photoelectric Effect', 'फ़ोटोइलेक्ट्रिक इफ़ेक्ट', 'प्रकाश-विद्युत प्रभाव (फ़ोटॉन कणों की प्रकृति से धातु से इलेक्ट्रॉन उत्सर्जन)', 'Prakash-vidyut prabhav', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 11: Dual Nature of Radiation', 'Concept / Formula', 'Einstein’s photoelectric equation proved light carries discrete energy quanta hf.', 'आइंस्टीन के प्रकाश-विद्युत समीकरण ने सिद्ध किया कि प्रकाश ऊर्जा के कणों (फ़ोटॉन) में चलता है।'],
    ['Nuclear Fission & Fusion', 'न्यूक्लियर फ़िशन ऐंड फ़्यूज़न', 'नाभिकीय विखंडन (परमाणु रिएक्टर) व संलयन (सूर्य व तारों की अपार ऊर्जा)', 'Nabhikiya vikhandan-sanlayan', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 13: Nuclei', 'Concept / Formula', 'The Sun shines by hydrogen fusion whereas power plants use uranium fission.', 'सूर्य हाइड्रोजन संलयन से चमकता है जबकि बिजलीघर यूरेनियम विखंडन उपयोग करते हैं।'],
    ['p-n Junction Diode', 'पी-एन जंक्शन डायोड', 'अर्धचालक संधि जो अग्र अभिनति में करंट चलाए और पश्च में रोके (दिष्टकारी)', 'Ardhchalak sandhi', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 14: Semiconductor Electronics', 'Concept / Formula', 'A full-wave bridge of p-n junction diodes turns AC cleanly into DC.', 'पी-एन जंक्शन डायोड ब्रिज AC को शुद्ध DC में बदल देता है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 12 CHEMISTRY (Part 1 & 2)
    // ══════════════════════════════════════════════════════════════════════
    ['Osmotic Pressure', 'ऑस्मोटिक प्रेशर', 'परासरण दाब (π = CRT; अणुसंख्यक गुणधर्म व RO जल शोधन सिद्धांत)', 'Parasan dab', 'Class 12', 'Chemistry', 'Chemistry Part 1 Class 12', 'Ch 1: Solutions', 'Concept / Formula', 'Reverse osmosis purifiers apply pressure greater than seawater osmotic pressure.', 'आरओ जल शोधक समुद्री जल के परासरण दाब से अधिक दाब लगाकर शुद्ध पानी निकालते हैं।'],
    ['Nernst Equation', 'नेर्न्स्ट इक्वेशन', 'अमानक सांद्रता व ताप पर गैल्वेनिक सेल का सटीक विभव गणना समीकरण', 'Cell vibhav samikaran', 'Class 12', 'Chemistry', 'Chemistry Part 1 Class 12', 'Ch 2: Electrochemistry', 'Concept / Formula', 'Battery voltage shifts gently as ion concentrations change per the Nernst equation.', 'आयन सांद्रता बदलने पर बैटरी वोल्टेज नेर्न्स्ट समीकरण अनुसार बदलता है।'],
    ['Activation Energy', 'ऐक्टिवेशन एनर्जी', 'सक्रियण ऊर्जा (अभिकारकों को उत्पाद बनने के लिए आवश्यक न्यूनतम ऊर्जा शिखर)', 'Sakriyan urja', 'Class 12', 'Chemistry', 'Chemistry Part 1 Class 12', 'Ch 3: Chemical Kinetics', 'Concept / Formula', 'Catalysts speed up reactions by lowering the activation energy barrier.', 'उत्प्रेरक सक्रियण ऊर्जा अवरोध को कम करके अभिक्रिया तेज़ करते हैं।'],
    ['Lanthanoid Contraction', 'लैन्थेनॉइड कॉन्ट्रैक्शन', '4f इलेक्ट्रॉनों के कमज़ोर परिरक्षण से परमाणु त्रिज्या में क्रमिक कमी', 'Aakar sankuchan', 'Class 12', 'Chemistry', 'Chemistry Part 1 Class 12', 'Ch 4: The d- and f-Block Elements', 'Concept / Formula', 'Zirconium and hafnium share nearly identical radii due to lanthanoid contraction.', 'लैन्थेनॉइड संकुचन के कारण ज़िर्कोनियम व हैफ़नियम की त्रिज्या लगभग समान हो जाती है।'],
    ['Chelation & Ligands', 'कीलेशन ऐंड लिगैन्ड्स', 'केंद्रीय धातु आयन से उपसहसंयोजक बंध बनाने वाले दाता समूह (जैसे EDTA, हीमोग्लोबिन)', 'Up-sahsanyojak bandh', 'Class 12', 'Chemistry', 'Chemistry Part 1 Class 12', 'Ch 5: Coordination Compounds', 'Concept / Formula', 'Cisplatin coordination complex is used clinically in cancer therapy.', 'सिसप्लैटिन उपसहसंयोजक यौगिक कैंसर उपचार में काम आता है।'],
    ['Chirality & Enantiomers', 'काइरैलिटी ऐंड एनैन्टिओमर्स', 'असममित कार्बन अणु जो अपने दर्पण प्रतिबिंब पर अध्यारोपित न हों', 'Prakashik samavayavata', 'Class 12', 'Chemistry', 'Chemistry Part 2 Class 12', 'Ch 6: Haloalkanes and Haloarenes', 'Concept / Formula', 'Left-hand and right-hand glove shapes illustrate molecular chirality clearly.', 'बायाँ और दायाँ दस्ताना आणविक काइरैलिटी को स्पष्ट समझाता है।'],
    ['Esterification', 'एस्टरीफ़िकेशन', 'कार्बोक्सिलिक अम्ल + अल्कोहल की क्रिया से सुगंधित एस्टर बनना', 'Sugandhit yaugik nirman', 'Class 12', 'Chemistry', 'Chemistry Part 2 Class 12', 'Ch 8: Aldehydes Ketones Carboxylic Acids', 'Concept / Formula', 'Fruity perfumes are synthesized industrially via acid-catalyzed esterification.', 'फलों जैसी खुशबू वाले इत्र एस्टरीफ़िकेशन अभिक्रिया से बनाए जाते हैं।'],
    ['Peptide Bond & Denaturation', 'पेप्टाइड बॉन्ड ऐंड डिनैचुरेशन', 'अमीनो अम्लों के बीच -CONH- बंध तथा ताप/pH से प्रोटीन संरचना टूटना', 'Protein bandh aur vikritikaran', 'Class 12', 'Chemistry', 'Chemistry Part 2 Class 12', 'Ch 10: Biomolecules', 'Concept / Formula', 'Boiling an egg white demonstrates irreversible protein denaturation.', 'अंडे की सफेदी का उबलकर ठोस होना प्रोटीन का स्थायी विकृतिकरण दर्शाता है।'],

    // ══════════════════════════════════════════════════════════════════════
    // CLASS 12 BIOLOGY (Units VI–X)
    // ══════════════════════════════════════════════════════════════════════
    ['Double Fertilization', 'डबल फ़र्टिलाइज़ेशन', 'आवृतबीजी पौधों में संयुग्मन (युग्मनज) व त्रिसंलयन (भ्रूणपोष) एक साथ होना', 'Dwighat nishechan', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 1: Sexual Reproduction in Plants', 'Concept / Formula', 'Double fertilization is a hallmark feature unique to flowering angiosperms.', 'द्विनिषेचन पुष्पीय आवृतबीजी पौधों की अनूठी प्रमुख विशेषता है।'],
    ['Spermatogenesis & Placenta', 'स्पर्मेटोजेनेसिस ऐंड प्लैसेन्टा', 'शुक्रजनन तथा गर्भ को पोषण व ऑक्सीजन देने वाला अपरा ऊतक', 'Garbha poshan ang', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 2: Human Reproduction', 'Concept / Formula', 'The placenta acts as an endocrine barrier nourishing the growing foetus.', 'अपरा (Placenta) विकसित होते भ्रूण को पोषण और सुरक्षा प्रदान करता है।'],
    ['Codominance & Linkage', 'कोडॉमिनेन्स ऐंड लिंकेज', 'AB रक्त समूह में दोनों एलील साथ दिखना तथा एक ही गुणसूत्र पर जुड़े जीन', 'Sah-prabhavita aur Sahalagnata', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 4: Principles of Inheritance', 'Concept / Formula', 'Human blood group AB shows classical genetic codominance.', 'मनुष्य का AB रक्त समूह आनुवंशिक सह-प्रभाविता का सटीक उदाहरण है।'],
    ['Central Dogma (Transcription)', 'सेन्ट्रल डॉग्मा (ट्रांसक्रिप्शन)', 'DNA → mRNA (अनुलेखन) → Protein (अनुवादन) में आनुवंशिक सूचना का प्रवाह', 'Anulekhan aur Anuvadan', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 5: Molecular Basis of Inheritance', 'Concept / Formula', 'RNA polymerase catalyzes transcription of mRNA from a DNA template.', 'RNA पॉलीमरेज़ DNA टेम्पलेट से mRNA अनुलेखन उत्प्रेरित करता है।'],
    ['Natural Selection', 'नैचुरल सिलेक्शन', 'डार्विन का प्राकृतिक वरण सिद्धांत — अनुकूलित जीवों का जीवित रहकर वंश बढ़ाना', 'Prakritik varan', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 6: Evolution', 'Concept / Formula', 'Antibiotic resistance in bacteria evolves rapidly via natural selection.', 'जीवाणुओं में दवा-प्रतिरोध प्राकृतिक वरण द्वारा तेज़ी से विकसित होता है।'],
    ['Humoral Immunity', 'ह्यूमोरल इम्यूनिटी', 'B-लिम्फोसाइट्स द्वारा रक्त में एंटीबॉडी बनाकर रोगाणुओं से रक्षा', 'Taral pratiraksha', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 7: Human Health and Disease', 'Concept / Formula', 'IgG and IgM antibodies drive primary and secondary humoral immunity.', 'IgG और IgM एंटीबॉडी शरीर की ह्यूमोरल प्रतिरक्षा चलाते हैं।'],
    ['Recombinant DNA Technology', 'रीकॉम्बिनेन्ट डीएनए टेक्नोलॉजी', 'प्रतिबंधन एंजाइम से जीन काटकर प्लाज़्मिड वेक्टर द्वारा नया उपयोगी गुण जोड़ना', 'Punar-yojit DNA taknik', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 9: Biotechnology Principles', 'Concept / Formula', 'Humulin human insulin is manufactured safely using recombinant DNA in E. coli.', 'मानव इंसुलिन (ह्यूमूलिन) इसी तकनीक से ई. कोलाई जीवाणु द्वारा सुरक्षित बनाया जाता है।'],
    ['Bt Cotton & RNAi', 'बीटी कॉटन ऐंड आरएनएआई', 'कीट-प्रतिरोधी ट्रांसजेनिक कपास व mRNA साइलेंसिंग सुरक्षा तकनीक', 'Jaiv-pradyogiki fasal', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 10: Biotechnology Applications', 'Concept / Formula', 'Bt cotton carries Cry1Ac gene toxins protecting bolls from bollworm pests.', 'बीटी कपास में मौजूद Cry जीन बॉलवर्म कीटों से फ़सल की रक्षा करता है।'],
    ['Ecological Pyramid & Trophic Level', 'इकोलॉजिकल पिरामिड', 'पोषण स्तरों में ऊर्जा का प्रवाह (हमेशा 10% लिंडमैन नियम से सीधा पिरामिड)', 'Paristithiki pyramid', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 12: Ecosystem', 'Concept / Formula', 'Energy pyramids stay always upright because 90% energy dissipates as heat per step.', 'ऊर्जा का पिरामिड हमेशा सीधा रहता है क्योंकि अगले स्तर में केवल 10% ऊर्जा जाती है।'],
    ['Ex-Situ & In-Situ Conservation', 'एक्स-सीटू ऐंड इन-सीटू कन्ज़र्वेशन', 'जैव विविधता संरक्षण: प्राकृतिक आवास में (राष्ट्रीय उद्यान) व बाहर (बीज बैंक/चिड़ियाघर)', 'Jaiv sanrakshan vidhi', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 13: Biodiversity and Conservation', 'Concept / Formula', 'Cryopreservation seed banks are vital ex-situ biodiversity safeguards.', 'क्रायोप्रिज़र्वेशन बीज बैंक महत्वपूर्ण बाह्य-स्थाने (Ex-situ) संरक्षण केंद्र हैं।']
  ];

  // ══════════════════════════════════════════════════════════════════════════
  // 110+ NCERT CLASS 1–12 OFFICIAL FULL FORMS, ACRONYMS & EXAM CONSTANTS
  // Format: [short, full, pronHi, meaningHi, ncertClass, subject, chapter]
  // ══════════════════════════════════════════════════════════════════════════
  const NCERT_FULL_FORMS = [
    // Foundation & General Education + Maths (22)
    ['NCERT', 'National Council of Educational Research and Training', 'एनसीईआरटी', 'राष्ट्रीय शैक्षिक अनुसंधान और प्रशिक्षण परिषद', 'Class 1', 'English', 'All NCERT Textbooks'],
    ['NEP', 'National Education Policy (2020)', 'एनईपी', 'राष्ट्रीय शिक्षा नीति 2020', 'Class 1', 'English', 'Curriculum Framework'],
    ['NCF', 'National Curriculum Framework', 'एनसीएफ़', 'राष्ट्रीय पाठ्यचर्या की रूपरेखा', 'Class 1', 'English', 'Curriculum Framework'],
    ['EVS', 'Environmental Studies', 'ईवीएस', 'पर्यावरण अध्ययन (कक्षा 1–5)', 'Class 3', 'EVS', 'Our Wondrous World'],
    ['BODMAS', 'Bracket, Of, Division, Multiplication, Addition, Subtraction', 'बॉडमास', 'गणितीय संक्रिया हल करने का मानक क्रम नियम', 'Class 5', 'Mathematics', 'Arithmetic Operations'],
    ['LCM', 'Least Common Multiple', 'एलसीएम', 'लघुत्तम समापवर्त्य (ल.स.प.)', 'Class 5', 'Mathematics', 'Multiples & Factors'],
    ['HCF', 'Highest Common Factor (GCD)', 'एचसीएफ़', 'महत्तम समापवर्तक (म.स.प.)', 'Class 5', 'Mathematics', 'Factors & Multiples'],
    ['AP', 'Arithmetic Progression', 'एपी', 'समांतर श्रेणी', 'Class 10', 'Mathematics', 'Ch 5: Arithmetic Progressions'],
    ['GP', 'Geometric Progression', 'जीपी', 'गुणोत्तर श्रेणी', 'Class 11', 'Mathematics', 'Ch 8: Sequences and Series'],
    ['RHS', 'Right Angle – Hypotenuse – Side Congruence', 'आरएचएस', 'समकोण-कर्ण-भुजा सर्वांगसमता नियम', 'Class 7', 'Mathematics', 'Triangles'],
    ['SSS', 'Side – Side – Side Congruence', 'एसएसएस', 'भुजा-भुजा-भुजा सर्वांगसमता नियम', 'Class 9', 'Mathematics', 'Ch 7: Triangles'],
    ['SAS', 'Side – Angle – Side Congruence', 'एसएएस', 'भुजा-कोण-भुजा सर्वांगसमता नियम', 'Class 9', 'Mathematics', 'Ch 7: Triangles'],
    ['ASA', 'Angle – Side – Angle Congruence', 'एएसए', 'कोण-भुजा-कोण सर्वांगसमता नियम', 'Class 9', 'Mathematics', 'Ch 7: Triangles'],
    ['CPCT', 'Corresponding Parts of Congruent Triangles', 'सीपीसीटी', 'सर्वांगसम त्रिभुजों के संगत भाग बराबर होते हैं', 'Class 9', 'Mathematics', 'Ch 7: Triangles'],
    ['BPT', 'Basic Proportionality Theorem (Thales Theorem)', 'बीपीटी', 'आधारभूत आनुपातिकता प्रमेय', 'Class 10', 'Mathematics', 'Ch 6: Triangles'],
    ['LPP', 'Linear Programming Problem', 'एलपीपी', 'रैखिक प्रोग्रामन समस्या', 'Class 12', 'Mathematics', 'Ch 12: Linear Programming'],
    ['sin / cos / tan', 'Sine, Cosine, Tangent (Trigonometric Ratios)', 'साइन / कॉस / टैन', 'समकोण त्रिभुज के त्रिकोणमितीय अनुपात', 'Class 10', 'Mathematics', 'Ch 8: Trigonometry'],
    ['LHL & RHL', 'Left Hand Limit & Right Hand Limit', 'एलएचएल / आरएचएल', 'बायाँ सीमा मान व दायाँ सीमा मान (सांतत्य जाँच)', 'Class 12', 'Mathematics', 'Ch 5: Continuity'],

    // Physics & Astronomy Full Forms (Class 6–12) (28)
    ['SI', 'Système International d’unités (International System of Units)', 'एसआई इकाई', 'मापन की अंतरराष्ट्रीय मानक इकाई प्रणाली', 'Class 6', 'Physics', 'Units & Measurements'],
    ['CGS', 'Centimetre – Gram – Second System', 'सीजीएस', 'सेंटीमीटर-ग्राम-सेकंड मापन पद्धति', 'Class 11', 'Physics', 'Ch 1: Units and Measurements'],
    ['MKS', 'Metre – Kilogram – Second System', 'एमकेएस', 'मीटर-किलोग्राम-सेकंड मापन पद्धति', 'Class 11', 'Physics', 'Ch 1: Units and Measurements'],
    ['AC', 'Alternating Current', 'एसी', 'प्रत्यावर्ती धारा (जो दिशा बदलती रहे)', 'Class 12', 'Physics', 'Ch 7: Alternating Current'],
    ['DC', 'Direct Current', 'डीसी', 'दिष्ट धारा (एक दिशा में बहने वाली बैटरी धारा)', 'Class 10', 'Science', 'Ch 12: Magnetic Effects of Current'],
    ['EMF', 'Electromotive Force', 'ईएमएफ़', 'विद्युत वाहक बल (बैटरी का खुला परिपथ विभव)', 'Class 12', 'Physics', 'Ch 3: Current Electricity'],
    ['RMS', 'Root Mean Square (e.g. Vrms, Irms)', 'आरएमएस', 'वर्ग-माध्य-मूल मान (घरेलू 220V AC मान)', 'Class 12', 'Physics', 'Ch 7: Alternating Current'],
    ['LED', 'Light Emitting Diode', 'एलईडी', 'प्रकाश उत्सर्जक डायोड', 'Class 12', 'Physics', 'Ch 14: Semiconductor Electronics'],
    ['LCD', 'Liquid Crystal Display', 'एलसीडी', 'तरल क्रिस्टल डिस्प्ले स्क्रीन', 'Class 12', 'Physics', 'Semiconductors & Optics'],
    ['OLED', 'Organic Light Emitting Diode', 'ओएलईडी', 'कार्बनिक प्रकाश उत्सर्जक डायोड स्क्रीन', 'Class 12', 'Physics', 'Modern Display Physics'],
    ['CFL', 'Compact Fluorescent Lamp', 'सीएफ़एल', 'कॉम्पैक्ट प्रतिदीप्त लैंप', 'Class 7', 'Science', 'Electricity'],
    ['CRT', 'Cathode Ray Tube', 'सीआरटी', 'कैथोड किरण नलिका (इलेक्ट्रॉन पुंज ट्यूब)', 'Class 11', 'Chemistry', 'Ch 2: Structure of Atom'],
    ['LASER', 'Light Amplification by Stimulated Emission of Radiation', 'लेज़र', 'उद्दीपित विकिरण उत्सर्जन द्वारा प्रकाश प्रवर्धन', 'Class 12', 'Physics', 'Optics & Atoms'],
    ['MASER', 'Microwave Amplification by Stimulated Emission of Radiation', 'मेज़र', 'माइक्रोवेव तरंग प्रवर्धन तकनीक', 'Class 12', 'Physics', 'Electromagnetic Waves'],
    ['RADAR', 'Radio Detection and Ranging', 'राडार', 'रेडियो तरंगों से विमान व वस्तु दूरी-दिशा मापन', 'Class 12', 'Physics', 'Ch 8: Electromagnetic Waves'],
    ['SONAR', 'Sound Navigation and Ranging', 'सोनार', 'पराश्रव्य ध्वनि से समुद्र की गहराई व वस्तु खोजना', 'Class 9', 'Science', 'Ch 10: Sound'],
    ['MRI', 'Magnetic Resonance Imaging', 'एमआरआई', 'चुंबकीय अनुनाद द्वारा शरीर के भीतर का सटीक स्कैन', 'Class 10', 'Science', 'Magnetic Effects of Current'],
    ['CT Scan', 'Computed Tomography Scan', 'सीटी स्कैन', 'कंप्यूटर एक्स-रे द्वारा त्रि-आयामी आंतरिक जाँच', 'Class 11', 'English', 'Discovering Tut'],
    ['MCB', 'Miniature Circuit Breaker', 'एमसीबी', 'लघु स्वतः सुरक्षा परिपथ वियोजक', 'Class 7', 'Science', 'Ch 3: Electricity Circuits'],
    ['KE & PE', 'Kinetic Energy & Potential Energy', 'केई / पीई', 'गतिज ऊर्जा (½mv²) व स्थितिज ऊर्जा (mgh)', 'Class 9', 'Science', 'Work and Energy'],
    ['SHM', 'Simple Harmonic Motion', 'एसएचएम', 'सरल आवर्त गति', 'Class 11', 'Physics', 'Ch 13: Oscillations'],
    ['TIR', 'Total Internal Reflection', 'टीआईआर', 'पूर्ण आंतरिक परावर्तन (ऑप्टिकल फ़ाइबर सिद्धांत)', 'Class 12', 'Physics', 'Ch 9: Ray Optics'],
    ['UV / IR', 'Ultraviolet & Infrared Radiation', 'यूवी / आईआर', 'पराबैंगनी व अवरक्त विद्युतचुंबकीय किरणें', 'Class 12', 'Physics', 'Ch 8: Electromagnetic Waves'],
    ['AM & FM', 'Amplitude Modulation & Frequency Modulation', 'एएम / एफ़एम', 'आयाम मॉड्यूलेशन व आवृत्ति मॉड्यूलेशन रेडियो', 'Class 12', 'Physics', 'Communication Physics'],
    ['ISRO', 'Indian Space Research Organisation', 'इसरो', 'भारतीय अंतरिक्ष अनुसंधान संगठन', 'Class 3', 'English', 'Ch 12: Chandrayaan'],

    // Chemistry Full Forms (Class 7–12) (24)
    ['IUPAC', 'International Union of Pure and Applied Chemistry', 'आईयूपीएसी', 'तत्वों व कार्बनिक यौगिकों के नामकरण की अंतरराष्ट्रीय संस्था', 'Class 11', 'Chemistry', 'Organic Chemistry'],
    ['pH', 'Potential / Power of Hydrogen', 'पीएच', 'हाइड्रोजन आयन सांद्रता (अम्लता-क्षारकता माप)', 'Class 10', 'Science', 'Acids Bases & Salts'],
    ['STP / NTP', 'Standard / Normal Temperature and Pressure', 'एसटीपी / एनटीपी', 'मानक ताप (273 K) व दाब (1 bar/atm) गैस अवस्था', 'Class 11', 'Chemistry', 'Some Basic Concepts'],
    ['LPG', 'Liquefied Petroleum Gas', 'एलपीजी', 'द्रवित पेट्रोलियम गैस (प्रोपेन व ब्यूटेन मिश्रण)', 'Class 8', 'Science', 'Combustion & Fuels'],
    ['CNG', 'Compressed Natural Gas', 'सीएनजी', 'संपीड़ित प्राकृतिक गैस (मुख्यतः मीथेन)', 'Class 8', 'Science', 'Combustion & Fuels'],
    ['LNG', 'Liquefied Natural Gas', 'एलएनजी', 'द्रवित प्राकृतिक गैस', 'Class 10', 'Science', 'Fuels & Hydrocarbons'],
    ['CFC', 'Chlorofluorocarbon', 'सीएफ़सी', 'क्लोरोफ़्लोरोकार्बन (ओज़ोन परत को नुकसान पहुँचाने वाली गैस)', 'Class 10', 'Science', 'Our Environment'],
    ['DDT', 'Dichlorodiphenyltrichloroethane', 'डीडीटी', 'अविघटनीय कीटनाशक जो जैव आवर्धन करता है', 'Class 12', 'Chemistry', 'Ch 6: Haloalkanes'],
    ['PVC', 'Polyvinyl Chloride', 'पीवीसी', 'मज़बूत प्लास्टिक बहुलक (पाइप व तार आवरण हेतु)', 'Class 12', 'Chemistry', 'Polymers & Haloalkenes'],
    ['BHC', 'Benzene Hexachloride (Gammaxene)', 'बीएचसी', 'बेंज़ीन हेक्साक्लोराइड कीटनाशक', 'Class 12', 'Chemistry', 'Haloarenes'],
    ['TNT', 'Trinitrotoluene', 'टीएनटी', 'ट्राईनाइट्रोटॉलूईन विस्फोटक यौगिक', 'Class 12', 'Chemistry', 'Nitrogen Compounds'],
    ['PPM', 'Parts Per Million', 'पीपीएम', 'दस लाख भागों में विलेय के सूक्ष्म भाग (प्रदूषण/कठोरता माप)', 'Class 12', 'Chemistry', 'Ch 1: Solutions'],
    ['VSEPR', 'Valence Shell Electron Pair Repulsion Theory', 'वीएसईपीआर', 'अणु की सटीक ज्यामिति बताने वाला इलेक्ट्रॉन प्रतिकर्षण सिद्धांत', 'Class 11', 'Chemistry', 'Ch 4: Chemical Bonding'],
    ['MOT', 'Molecular Orbital Theory', 'एमओटी', 'आणविक कक्षक सिद्धांत (O₂ का अनुचुंबकत्व व्याख्या)', 'Class 11', 'Chemistry', 'Ch 4: Chemical Bonding'],
    ['SN1 / SN2', 'Unimolecular / Bimolecular Nucleophilic Substitution', 'एसएन1 / एसएन2', 'नाभिकरागी प्रतिस्थापन अभिक्रिया के 2 प्रमुख मार्ग', 'Class 12', 'Chemistry', 'Ch 6: Haloalkanes'],
    ['EDTA', 'Ethylenediaminetetraacetate', 'ईडीटीए', 'कठोर जल मापन व लेड विषाक्तता उपचार हेतु हेक्साडेंटेट लिगैंड', 'Class 12', 'Chemistry', 'Ch 5: Coordination Compounds'],
    ['RO', 'Reverse Osmosis', 'आरओ', 'व्युत्क्रम परासरण द्वारा खारे पानी को पीने योग्य बनाना', 'Class 12', 'Chemistry', 'Ch 1: Solutions'],
    ['COD', 'Chemical Oxygen Demand', 'सीओडी', 'जल के रासायनिक प्रदूषण मापन हेतु ऑक्सीजन माँग', 'Class 11', 'Chemistry', 'Environmental Chemistry'],

    // Biology & Medicine Full Forms (Class 6–12) (42)
    ['DNA', 'Deoxyribonucleic Acid', 'डीएनए', 'आनुवंशिक सूचना धारण करने वाला द्वि-कुंडलिनी अणु', 'Class 12', 'Biology', 'Ch 5: Molecular Basis of Inheritance'],
    ['RNA', 'Ribonucleic Acid', 'आरएनए', 'प्रोटीन संश्लेषण व संदेशवाहक एक-रज्जुक न्यूक्लिक अम्ल', 'Class 12', 'Biology', 'Ch 5: Molecular Basis of Inheritance'],
    ['mRNA', 'Messenger Ribonucleic Acid', 'एमआरएनए', 'DNA से राइबोसोम तक प्रोटीन कोड ले जाने वाला संदेशवाहक RNA', 'Class 12', 'Biology', 'Ch 5: Molecular Basis of Inheritance'],
    ['tRNA', 'Transfer Ribonucleic Acid', 'टीआरएनए', 'सही अमीनो अम्ल लाकर अनुवादन करने वाला अनुकूलक RNA', 'Class 12', 'Biology', 'Ch 5: Molecular Basis of Inheritance'],
    ['rRNA', 'Ribosomal Ribonucleic Acid', 'आरआरएनए', 'राइबोसोम की संरचना व उत्प्रेरण बनाने वाला RNA', 'Class 12', 'Biology', 'Ch 5: Molecular Basis of Inheritance'],
    ['ATP', 'Adenosine Triphosphate', 'एटीपी', 'कोशिका की सार्वभौमिक ऊर्जा मुद्रा (Energy Currency)', 'Class 11', 'Biology', 'Ch 12: Respiration in Plants'],
    ['ADP', 'Adenosine Diphosphate', 'एडीपी', 'ATP से 1 फॉस्फेट निकलने के बाद बना ऊर्जा-ग्राही अणु', 'Class 11', 'Biology', 'Ch 11: Photosynthesis'],
    ['NADPH', 'Nicotinamide Adenine Dinucleotide Phosphate (Reduced)', 'एनएडीपीएच', 'प्रकाश अभिक्रिया में बनने वाला अपचायक ऊर्जा अणु', 'Class 11', 'Biology', 'Ch 11: Photosynthesis'],
    ['FAD', 'Flavin Adenine Dinucleotide', 'एफ़एडी', 'क्रेब्स चक्र में इलेक्ट्रॉन वाहक सह-एंजाइम', 'Class 11', 'Biology', 'Ch 12: Respiration in Plants'],
    ['RuBisCO', 'Ribulose Bisphosphate Carboxylase-Oxygenase', 'रुबिस्को', 'पृथ्वी पर सर्वाधिक प्रचुर प्रकाश-संश्लेषी एंजाइम', 'Class 11', 'Biology', 'Ch 11: Photosynthesis'],
    ['PEP', 'Phosphoenolpyruvate', 'पीईपी', 'C₄ पौधों (मक्का, गन्ना) में प्रथम CO₂ ग्राही 3-कार्बन अणु', 'Class 11', 'Biology', 'Ch 11: Photosynthesis'],
    ['RBC & WBC', 'Red Blood Corpuscles & White Blood Corpuscles', 'आरबीसी / डब्ल्यूबीसी', 'लाल रक्त कणिकाएँ (ऑक्सीजन वाहक) व श्वेत रक्त कणिकाएँ (रक्षा सैनिक)', 'Class 11', 'Biology', 'Ch 15: Body Fluids'],
    ['ECG', 'Electrocardiograph / Electrocardiogram', 'ईसीजी', 'हृदय की विद्युत गतिविधि व धड़कन जाँचने का ग्राफ़', 'Class 11', 'Biology', 'Ch 15: Body Fluids and Circulation'],
    ['EEG', 'Electroencephalogram', 'ईईजी', 'मस्तिष्क की विद्युत तरंगों का अभिलेखन', 'Class 11', 'Biology', 'Neural Control'],
    ['SA Node', 'Sino-Atrial Node', 'एसए नोड', 'हृदय का प्राकृतिक पेसमेकर जो धड़कन शुरू करता है', 'Class 11', 'Biology', 'Ch 15: Body Fluids and Circulation'],
    ['GFR', 'Glomerular Filtration Rate', 'जीएफ़आर', 'गुर्दों द्वारा प्रति मिनट छने रक्त निस्यंद की दर (~125 mL/min)', 'Class 11', 'Biology', 'Ch 16: Excretory Products'],
    ['PCT & DCT', 'Proximal & Distal Convoluted Tubule', 'पीसीटी / डीसीटी', 'नेफ़्रॉन के पोषक तत्व व जल पुनःअवशोषण नलिका भाग', 'Class 11', 'Biology', 'Ch 16: Excretory Products'],
    ['AIDS', 'Acquired Immuno Deficiency Syndrome', 'एड्स', 'HIV विषाणु से प्रतिरक्षा तंत्र कमज़ोर होने वाला रोग', 'Class 12', 'Biology', 'Ch 7: Human Health and Disease'],
    ['HIV', 'Human Immunodeficiency Virus', 'एचआईवी', 'सहायक T-कोशिकाओं को नष्ट करने वाला रेट्रोवायरस', 'Class 12', 'Biology', 'Ch 7: Human Health and Disease'],
    ['ELISA', 'Enzyme-Linked Immunosorbent Assay', 'एलाइज़ा', 'संक्रमण व एंटीबॉडी की पहचान करने वाला संवेदनशील परीक्षण', 'Class 12', 'Biology', 'Ch 7 & Ch 10: Biotechnology'],
    ['PCR', 'Polymerase Chain Reaction', 'पीसीआर', 'Taq पॉलीमरेज़ से एक DNA की करोड़ों प्रतियाँ बनाने की विधि', 'Class 12', 'Biology', 'Ch 9: Biotechnology Principles'],
    ['GMO', 'Genetically Modified Organism', 'जीएमओ', 'वांछित गुणों हेतु आनुवंशिक रूप से संशोधित जीव या फ़सल', 'Class 12', 'Biology', 'Ch 10: Biotechnology Applications'],
    ['RNAi', 'RNA Interference', 'आरएनएआई', 'द्वि-रज्जुक RNA से शत्रु परजीवी के mRNA को चुप कराने की कोशिकीय रक्षा', 'Class 12', 'Biology', 'Ch 10: Biotechnology Applications'],
    ['HGP', 'Human Genome Project', 'एचजीपी', 'मानव DNA के सभी ~3 अरब क्षार युग्म क्रम ज्ञात करने का महाअभियान', 'Class 12', 'Biology', 'Ch 5: Molecular Basis'],
    ['BAC & YAC', 'Bacterial & Yeast Artificial Chromosome', 'बीएसी / वाईएसी', 'HGP में बड़े मानव DNA खंड क्लोन करने वाले वाहक', 'Class 12', 'Biology', 'Ch 5: Molecular Basis'],
    ['VNTR', 'Variable Number of Tandem Repeats', 'वीएनटीआर', 'DNA फ़िंगरप्रिंटिंग में व्यक्ति पहचानने का मुख्य सैटेलाइट चिह्नक', 'Class 12', 'Biology', 'Ch 5: Molecular Basis'],
    ['IVF', 'In Vitro Fertilization', 'आईवीएफ़', 'प्रयोगशाला में निषेचन द्वारा संतान प्राप्ति (टेस्ट ट्यूब बेबी)', 'Class 12', 'Biology', 'Ch 3: Reproductive Health'],
    ['ZIFT', 'Zygote Intra-Fallopian Transfer', 'ज़िफ़्ट', '8-ब्लास्टोमियर युग्मनज को फ़ैलोपियन नलिका में स्थानांतरित करना', 'Class 12', 'Biology', 'Ch 3: Reproductive Health'],
    ['GIFT', 'Gamete Intra-Fallopian Transfer', 'गिफ़्ट', 'दाता अंडाणु को अन्य महिला की अंडवाहिनी में स्थानांतरित करना', 'Class 12', 'Biology', 'Ch 3: Reproductive Health'],
    ['IUD', 'Intrauterine Device', 'आईयूडी', 'गर्भाशय में लगने वाला सुरक्षित गर्भनिरोधक साधन (जैसे Copper-T)', 'Class 12', 'Biology', 'Ch 3: Reproductive Health'],
    ['MTP', 'Medical Termination of Pregnancy', 'एमटीपी', 'चिकित्सीय देखरेख में गर्भ का स्वैच्छिक व सुरक्षित समापन', 'Class 12', 'Biology', 'Ch 3: Reproductive Health'],
    ['BOD', 'Biological Oxygen Demand', 'बीओडी', 'पानी में सूक्ष्मजीवों द्वारा कार्बनिक कचरा सड़ाने हेतु आवश्यक ऑक्सीजन', 'Class 12', 'Biology', 'Ch 8: Microbes in Human Welfare'],
    ['STP', 'Sewage Treatment Plant', 'एसटीपी', 'गंदे नाले के पानी को सूक्ष्मजीवों से साफ़ करने का संयंत्र', 'Class 12', 'Biology', 'Ch 8: Microbes in Human Welfare'],
    ['ICBN & ICZN', 'International Code for Botanical / Zoological Nomenclature', 'आईसीबीएन / आईसीज़ेडएन', 'पौधों व जंतुओं के वैज्ञानिक नामकरण के मानक अंतरराष्ट्रीय नियम', 'Class 11', 'Biology', 'Ch 1: The Living World'],
    ['IUCN', 'International Union for Conservation of Nature', 'आईयूसीएन', 'विलुप्तप्राय जीवों की Red Data Book जारी करने वाली वैश्विक संस्था', 'Class 12', 'Biology', 'Ch 13: Biodiversity'],
    ['JFM', 'Joint Forest Management', 'जेएफ़एम', 'स्थानीय ग्रामीण समुदायों के साथ मिलकर वन सुरक्षा व संरक्षण अभियान', 'Class 12', 'Biology', 'Environmental Issues'],
    ['ORS', 'Oral Rehydration Solution', 'ओआरएस', 'दस्त व निर्जलीकरण में जीवन रक्षक नमक-चीनी घोल', 'Class 5', 'EVS', 'Food & Health'],
    ['BCG', 'Bacillus Calmette–Guérin Vaccine', 'बीसीजी', 'टीबी (क्षय रोग) से बचाव का प्रमुख बचपन टीका', 'Class 8', 'Science', 'Microorganisms & Vaccines'],
    ['DPT', 'Diphtheria, Pertussis, and Tetanus Vaccine', 'डीपीटी', 'गलघोंटू, काली खाँसी व टिटनेस का संयुक्त टीका', 'Class 8', 'Science', 'Immunization']
  ];

  const NCERT_MORE_CHAPTER_COVERAGE = [
    // Class 1–5 Extra Supplementary & Core Chapters
    ['Polite', 'पोलाइट', 'विनम्र व मीठा बोलने का तरीका ("Please", "Thank you")', 'Vinamra', 'Class 1', 'English', 'Mridang', 'Ch 2: Greetings', 'Vocabulary', 'Polite children greet elders warmly every morning.', 'विनम्र बच्चे हर सुबह बड़ों का आदरपूर्वक अभिवादन करते हैं।'],
    ['Harvest', 'हार्वेस्ट', 'पकी फ़सल काटकर घर लाना', 'Fasal katai', 'Class 1', 'English', 'Mridang', 'Ch 5: A Farm', 'Vocabulary', 'Farmers celebrate a good winter wheat harvest happily.', 'किसान अच्छी गेहूँ फ़सल की कटाई खुशी से मनाते हैं।'],
    ['Shadow', 'शैडो', 'परछाई (प्रकाश के मार्ग में अपारदर्शी वस्तु आने पर बनी आकृति)', 'Parchhai', 'Class 2', 'English', 'Mridang', 'Ch 4: Seeing Without Seeing', 'Vocabulary', 'Our shadow grows shorter at noon and longer at sunset.', 'दोपहर में हमारी परछाई छोटी और शाम को लंबी हो जाती है।'],
    ['Cooperation', 'कोऑपरेशन', 'एक साथ सहयोग करके कठिन काम आसान बनाना', 'Sahyog', 'Class 3', 'English', 'Santoor', 'Ch 1: Fun with Friends', 'Vocabulary', 'Cleanliness drives succeed only with student cooperation.', 'स्वच्छता अभियान छात्रों के सहयोग से ही सफल होते हैं।'],
    ['Orbit', 'ऑर्बिट', 'परिक्रमा पथ जिस पर उपग्रह या ग्रह घूमते हैं', 'Kaksha path', 'Class 3', 'English', 'Santoor', 'Ch 12: Chandrayaan', 'Concept / Formula', 'Chandrayaan-3 entered lunar orbit smoothly before landing.', 'चंद्रयान-3 उतरने से पहले चंद्रमा की कक्षा में सफलतापूर्वक प्रविष्ट हुआ।'],
    ['Empathy', 'एम्पैथी', 'दूसरे की कठिनाई को उनके स्थान पर रखकर महसूस करना', 'Samanubhuti', 'Class 4', 'English', 'Santoor', 'Ch 6: Braille', 'Vocabulary', 'Learning about Braille deepens empathy for visually impaired friends.', 'ब्रेल लिपि जानना दृष्टिबाधित साथियों के प्रति संवेदनशीलता बढ़ाता है।'],
    ['Fraction Equivalent', 'इक्विवैलेन्ट फ़्रैक्शन', 'समतुल्य भिन्न (जैसे 1/2 = 2/4 = 3/6 जिनका मान समान हो)', 'Samtulya bhinn', 'Class 4', 'Mathematics', 'Maths Mela', 'Unit: Halves and Quarters', 'Concept / Formula', 'One-half and two-fourths are equivalent fractions.', '1/2 और 2/4 समतुल्य भिन्न हैं।'],
    ['Compass Direction', 'कम्पास डायरेक्शन', 'उत्तर, दक्षिण, पूर्व, पश्चिम की मानक भौगोलिक दिशाएँ', 'Disha gyan', 'Class 5', 'Mathematics', 'Maths Mela', 'Unit: Mapping Your Way', 'Concept / Formula', 'Top edges of standard geographical maps always point North.', 'मानचित्र का ऊपरी सिरा हमेशा उत्तर दिशा दिखाता है।'],
    ['Super Senses', 'सुपर सेन्सेस', 'पशुओं की तीव्र इंद्रियाँ (चींटी की गंध, चील की नज़र)', 'Tez gyanendriyan', 'Class 5', 'EVS', 'Looking Around / Wondrous World', 'Unit 1: Super Senses', 'Chapter Key Term', 'Kites and eagles spot food from far higher than humans.', 'चील और बाज इंसान से कई गुना दूर से अपना शिकार देख लेते हैं।'],
    ['Mountaineering', 'माउन्टेनियरिंग', 'ऊँचे बर्फीले पहाड़ों पर चढ़ने का साहसिक अभियान', 'Parvatarohan', 'Class 5', 'EVS', 'Looking Around / Wondrous World', 'Unit: Up You Go', 'Chapter Key Term', 'Mountaineering builds leadership, balance, and courage.', 'पर्वतारोहण नेतृत्व, संतुलन और साहस सिखाता है।'],

    // Class 6–8 Supplementary & Additional Official Chapters
    ['Nurturing', 'नर्चरिंग', 'स्नेह से पालन-पोषण व देखभाल करना (Unit: Nurturing Nature)', 'Palan poshan', 'Class 6', 'English', 'Poorvi', 'Unit 3: Nurturing Nature', 'Vocabulary', 'Nurturing saplings turns barren hills green again.', 'पौधों की देखभाल करने से बंजर पहाड़ियाँ फिर से हरी-भरी हो जाती हैं।'],
    ['Folklore', 'फ़ोकलोर', 'पीढ़ियों से चली आ रही पारंपरिक लोककथाएँ व गीत', 'Lok katha', 'Class 6', 'English', 'Poorvi / Pact with the Sun', 'Ch: Tansen / Folk Tales', 'Vocabulary', 'Indian folklore preserves wise Panchatantra and Birbal stories.', 'भारतीय लोकसाहित्य पंचतंत्र और बीरबल की बुद्धिमानी सँजोकर रखता है।'],
    ['Pythagorean Triplet', 'पाइथागोरियन ट्रिपलेट', 'तीन प्राकृतिक संख्याएँ जहाँ a² + b² = c² हो (जैसे 3, 4, 5)', 'Pythagoras trik', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 1: A Square and a Cube', 'Concept / Formula', 'Six, eight, and ten satisfy 6² + 8² = 10² as a Pythagorean triplet.', 'छह, आठ और दस पाइथागोरस त्रिक बनाते हैं।'],
    ['Compound Interest', 'कम्पाउन्ड इन्टरेस्ट', 'चक्रवृद्धि ब्याज जहाँ पिछले वर्ष के ब्याज पर भी ब्याज मिले A = P(1+r/100)ⁿ', 'Chakravriddhi byaj', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 7: Proportional Reasoning', 'Concept / Formula', 'Banks calculate savings growth over multiple years using compound interest.', 'बैंक कई वर्षों की बचत वृद्धि की गणना चक्रवृद्धि ब्याज से करते हैं।'],
    ['Cartesian Plane', 'कार्टेशियन प्लेन', 'X-अक्ष व Y-अक्ष से बना निर्देशांक तल जहाँ बिंदुओं का ग्राफ़ बने', 'Nirdeshank tal', 'Class 8', 'Mathematics', 'Ganita Prakash', 'Ch 14: Introducing Graphs', 'Concept / Formula', 'Distance-time line graphs are plotted neatly on a Cartesian plane.', 'दूरी-समय के ग्राफ़ कार्टेशियन तल पर सुंदर ढंग से बनाए जाते हैं।'],
    ['Magnetic Field', 'मैग्नेटिक फ़ील्ड', 'चुंबक के चारों ओर का क्षेत्र जहाँ लोहे पर आकर्षण बल अनुभव हो', 'Chumbakiya kshetra', 'Class 6', 'Science', 'Curiosity', 'Ch: Magnetism & Exploration', 'Concept / Formula', 'A freely suspended compass needle aligns along Earth’s magnetic field.', 'स्वतंत्र लटकी चुंबकीय सुई हमेशा पृथ्वी के चुंबकीय क्षेत्र की उत्तर-दक्षिण दिशा में ठहरती है।'],
    ['Aeration & Humus', 'एयरेशन ऐंड ह्यूमस', 'तालाब या खेत की मिट्टी में वायु-संचार व जैविक उपजाऊ अंश', 'Mrida vayu aur humus', 'Class 7', 'Science', 'Curiosity', 'Ch: Forest & Soil Conservation', 'Concept / Formula', 'Earthworms increase soil aeration and rich humus content naturally.', 'केंचुए मिट्टी में वायु-संचार और उपजाऊ ह्यूमस प्राकृतिक रूप से बढ़ाते हैं।'],

    // Class 9–10 Additional Textbook Chapters (Beehive, Moments, First Flight, Footprints)
    ['Hospitality', 'हॉस्पिटैलिटी', 'मेहमानों का आदर-सत्कार व प्रेम से स्वागत', 'Atithi satkar', 'Class 9', 'English', 'Moments', 'Ch 4: In the Kingdom of Fools', 'Vocabulary', 'Simple villagers are praised across India for warm hospitality.', 'भारत भर में गाँव वालों के आत्मीय आतिथ्य सत्कार की सराहना होती है।'],
    ['Selflessness', 'सेल्फ़लेसनेस', 'बिना किसी स्वार्थ के दूसरों की भलाई करना (Happy Prince)', 'Niswarth bhav', 'Class 9', 'English', 'Moments', 'Ch 5: The Happy Prince', 'Vocabulary', 'The swallow and the Happy Prince gave away gold out of pure selflessness.', 'अबाबील और हैप्पी प्रिंस ने निस्वार्थ भाव से अपना सारा सोना ग़रीबों को बाँट दिया।'],
    ['Remorse', 'रिमॉर्स', 'अपनी ग़लती पर गहरा पश्चाताप व दुख महसूस करना', 'Pachhatava', 'Class 10', 'English', 'Footprints Without Feet', 'Ch 1: A Triumph of Surgery', 'Vocabulary', 'False vanity caused Mrs. Pumphrey to pamper Tricki excessively without remorse.', 'अत्यधिक लाड़-प्यार ने ट्रिकी का स्वास्थ्य बिगाड़ दिया था।'],
    ['Invisibility', 'इन्विज़िबिलिटी', 'अदृश्य हो जाने की वैज्ञानिक अवस्था (Griffin — The Invisible Man)', 'Adrishyata', 'Class 10', 'English', 'Footprints Without Feet', 'Ch 5: Footprints Without Feet', 'Chapter Key Term', 'Griffin discovered drugs causing invisibility yet misused science selfishly.', 'ग्रिफ़िन ने अदृश्य होने की दवा खोजी पर विज्ञान का दुरुपयोग किया।'],
    ['Euclids Postulates', 'यूक्लिड्स पॉस्ट्युलेट्स', 'ज्यामिति के 5 आधारभूत स्वयंसिद्ध नियम (सीधी रेखा, वृत्त, समकोण)', 'Euclid abhidharana', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 5: Introduction to Euclids Geometry', 'Concept / Formula', 'Only one unique straight line passes through any two distinct points.', 'दो अलग-अलग बिंदुओं से होकर केवल एक अद्वितीय सीधी रेखा गुज़रती है।'],
    ['Cyclic Quadrilateral', 'साइक्लिक क्वॉड्रिलैटरल', 'चक्रीय चतुर्भुज (जिसके चारों शीर्ष वृत्त पर हों; विपरीत कोण योग 180°)', 'Chakriya chaturbhuj', 'Class 9', 'Mathematics', 'Mathematics Class 9', 'Ch 9: Circles', 'Concept / Formula', 'Opposite interior angles of a cyclic quadrilateral always sum to 180 degrees.', 'चक्रीय चतुर्भुज के सम्मुख कोणों का योग हमेशा 180° होता है।'],
    ['Secant & Tangent', 'सीकैन्ट ऐंड टैन्जेन्ट', 'छेदक रेखा (वृत्त को 2 बिंदुओं पर काटे) व स्पर्श रेखा (1 बिंदु पर छुए)', 'Chhedak aur Sparsh rekha', 'Class 10', 'Mathematics', 'Mathematics Class 10', 'Ch 10: Circles', 'Concept / Formula', 'A tangent meets a circle’s radius strictly at a 90-degree right angle.', 'वृत्त की स्पर्श रेखा त्रिज्या के साथ संपर्क बिंदु पर ठीक 90° का कोण बनाती है।'],

    // Class 11–12 Deep Coverage Across Chapters (Maths, Physics, Chemistry, Biology, English)
    ['Skew Lines', 'स्क्यू लाइन्स', 'त्रि-आयामी अंतरिक्ष में न समानांतर और न प्रतिच्छेदी विषमतलीय रेखाएँ', 'Vishamtaliya rekha', 'Class 12', 'Mathematics', 'Mathematics Part 2 Class 12', 'Ch 11: Three-Dimensional Geometry', 'Concept / Formula', 'Overpass flyover roads at different heights act like 3D skew lines.', 'अलग-अलग ऊँचाई पर बने दो फ्लाईओवर 3D विषमतलीय रेखाओं जैसे होते हैं।'],
    ['Symmetric & Skew-Symmetric Matrix', 'सिमेट्रिक मैट्रिक्स', 'सममित आव्यूह (Aᵀ = A) व विषम-सममित आव्यूह (Aᵀ = -A)', 'Sammit aavyuh', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 3: Matrices', 'Concept / Formula', 'Every square matrix splits uniquely into symmetric plus skew-symmetric parts.', 'प्रत्येक वर्ग आव्यूह को सममित व विषम-सममित भागों के योग में लिखा जा सकता है।'],
    ['Inverse Trigonometric Principle Value', 'इन्वर्ष ट्रिगोनोमेट्रिक फंक्शन', 'arcsin(x), arccos(x), arctan(x) के मुख्य मान अंतराल [-π/2, π/2] व [0, π]', 'Pratilom trikonamiti', 'Class 12', 'Mathematics', 'Mathematics Part 1 Class 12', 'Ch 2: Inverse Trigonometric Functions', 'Concept / Formula', 'For sin⁻¹(1/2), the unique principal branch value is π/6.', 'sin⁻¹(1/2) का मुख्य मान हमेशा π/6 (30°) होता है।'],
    ['Resonance in LCR Circuit', 'रेज़ोनेन्स (LCR परिपथ)', 'अनुनाद स्थिति (X_L = X_C) जहाँ AC परिपथ में प्रतिबाधा न्यूनतम व धारा अधिकतम हो', 'Vidyut anunaad', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 7: Alternating Current', 'Concept / Formula', 'Radio tuners select a desired station sharply using LCR electrical resonance.', 'रेडियो ट्यूनर LCR अनुनाद का उपयोग कर ठीक एक स्टेशन की आवृत्ति पकड़ता है।'],
    ['Displacement Current', 'डिस्प्लेसमेन्ट करेन्ट', 'बदलते विद्युत फ्लक्स से उत्पन्न धारा (I_d = ε₀ dΦ_E/dt) — मैक्सवेल समीकरण', 'Visthapan dhara', 'Class 12', 'Physics', 'Physics Part 1 Class 12', 'Ch 8: Electromagnetic Waves', 'Concept / Formula', 'Maxwell added displacement current between capacitor plates so electromagnetic waves exist.', 'मैक्सवेल ने संधारित्र प्लेटों के बीच विस्थापन धारा जोड़कर विद्युतचुंबकीय तरंग सिद्धांत पूरा किया।'],
    ['Bohr Quantization', 'बोर क्वॉन्टाइज़ेशन', 'परमाणु में इलेक्ट्रॉन केवल उन्हीं कक्षाओं में घूमते हैं जहाँ कोणीय संवेग nh/2π हो', 'Koniya sanveg quantikaran', 'Class 12', 'Physics', 'Physics Part 2 Class 12', 'Ch 12: Atoms', 'Concept / Formula', 'Hydrogen line spectra confirm Bohr’s quantized orbital energy jumps.', 'हाइड्रोजन रेखा स्पेक्ट्रम बोर की क्वांटीकृत कक्षा ऊर्जा छलांग को सिद्ध करता है।'],
    ['Diazotization', 'डाइएज़ोटाइज़ेशन', '0–5°C पर एनिलीन + NaNO₂ + HCl से बेंज़ीन डाइएज़ोनियम क्लोराइड निर्माण', 'Diazonium nirman', 'Class 12', 'Chemistry', 'Chemistry Part 2 Class 12', 'Ch 9: Amines', 'Concept / Formula', 'Sandmeyer and azo-dye reactions start cleanly from diazotization at ice temperature.', 'सैंडमेयर अभिक्रिया व एज़ो रंग निर्माण बर्फ़ीले ताप पर डाइएज़ोटाइज़ेशन से शुरू होते हैं।'],
    ['Williamson Synthesis', 'विलियमसन सिन्थेसिस', 'सोडियम एल्कॉक्साइड + एल्किल हैलाइड (R-X) से शुद्ध ईथर बनाने की SN2 विधि', 'Ether nirman vidhi', 'Class 12', 'Chemistry', 'Chemistry Part 2 Class 12', 'Ch 7: Alcohols Phenols and Ethers', 'Concept / Formula', 'Primary alkyl halides react fastest in Williamson ether synthesis.', 'विलियमसन संश्लेषण में प्राथमिक एल्किल हैलाइड सबसे तेज़ी से ईथर देते हैं।'],
    ['Hardy-Weinberg Equilibrium', 'हार्डी-वीनबर्ग साम्य', 'p² + 2pq + q² = 1 (बाहरी विकास कारक न होने पर जीन आवृत्ति स्थिर रहना)', 'Anuvanshik samya', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 6: Evolution', 'Concept / Formula', 'Deviation from Hardy-Weinberg equilibrium signals active natural evolution.', 'हार्डी-वीनबर्ग साम्य में बदलाव दर्शाता है कि जनसंख्या में जैव विकास हो रहा है।'],
    ['Amniocentesis', 'ऐम्नियोसेन्टेसिस', 'भ्रूण के चारों ओर के द्रव की जाँच से आनुवंशिक विकार पहचानने की विधि (लैंगिक जाँच गैरकानूनी)', 'Garbh drav parikshan', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 3: Reproductive Health', 'Concept / Formula', 'Statutory ban prevents misuse of amniocentesis while protecting genetic screening.', 'क़ानूनी प्रतिबंध लिंग-निर्धारण में इसके दुरुपयोग को रोकता है।'],
    ['Eutrophication', 'यूट्रोफ़िकेशन', 'जल निकायों में नाइट्रेट-फॉस्फेट बढ़ने से शैवाल वृद्धि व ऑक्सीजन कमी', 'Suposhan (Jal pradushan)', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 12: Ecosystem', 'Concept / Formula', 'Agricultural fertilizer runoff accelerates lake eutrophication rapidly.', 'खेतों के अतिरिक्त उर्वरक बहकर झीलों में यूट्रोफ़िकेशन बढ़ाते हैं।'],
    ['Carrying Capacity (K)', 'कैरिंग कैपेसिटी (K)', 'किसी आवास में संसाधनों द्वारा पोषित की जा सकने वाली अधिकतम जनसंख्या सीमा', 'Vahan kshamta', 'Class 12', 'Biology', 'Biology Class 12', 'Ch 11: Organisms and Populations', 'Concept / Formula', 'Verhulst-Pearl logistic growth flattens cleanly near carrying capacity K.', 'सक्रिय वृद्धि वक्र (Logistic curve) वहन क्षमता K के पास आकर स्थिर हो जाता है।']
  ];

  // Build unified structured ncertVault + expand smoothly into vocabVault
  const ALL_RAW_CONCEPTS = NCERT_CORE_ENTRIES
    .concat(NCERT_MID_SEC_ENTRIES)
    .concat(NCERT_SR_SEC_ENTRIES)
    .concat(NCERT_MORE_CHAPTER_COVERAGE);

  function getBandGroup(cls) {
    const n = parseInt(String(cls || '').replace(/\D+/g, ''), 10) || 0;
    if (n <= 5) return 'NCERT Class 1–5 (Primary)';
    if (n <= 8) return 'NCERT Class 6–8 (Middle)';
    if (n <= 10) return 'NCERT Class 9–10 (Secondary)';
    return 'NCERT Class 11–12 (Senior Secondary)';
  }

  const ncertEntries = [];

  ALL_RAW_CONCEPTS.forEach((r) => {
    ncertEntries.push({
      word: r[0],
      pronHi: r[1],
      meaningHi: r[2],
      roman: r[3],
      ncertClass: r[4],
      ncertSubject: r[5],
      ncertBook: r[6],
      ncertChapter: r[7],
      entryType: r[8],
      exampleEn: r[9],
      exampleHi: r[10],
      bandCategory: getBandGroup(r[4])
    });
  });

  NCERT_FULL_FORMS.forEach((f) => {
    ncertEntries.push({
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
      exampleEn: f[0] + ' stands for ' + f[1] + ', taught in ' + f[4] + ' ' + f[5] + '.',
      exampleHi: f[4] + ' ' + f[5] + ' में ' + f[0] + ' का पूर्ण रूप "' + f[1] + '" (' + f[3] + ') पढ़ाया जाता है।',
      bandCategory: 'NCERT Full Forms & Acronyms'
    });
  });

  // Also include rich NCERT Chapter Summaries index for all Classes 1 to 12
  const NCERT_CURRICULUM_INDEX = {
    classes: ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'],
    subjects: ['English', 'Mathematics', 'EVS', 'Science', 'Physics', 'Chemistry', 'Biology'],
    entryTypes: ['Vocabulary', 'Concept / Formula', 'Full Form', 'Chapter Key Term']
  };

  function expandNcertIntoVault(ctx) {
    if (typeof global.GrammarData.expandNcert20000 === 'function') {
      global.GrammarData.expandNcert20000(ncertEntries, NCERT_FULL_FORMS);
    }

    // Pre-build ultra-fast O(1) Chapter Lookup Index by Class|Subject for UI dropdowns
    const chapterCache = {};
    ncertEntries.forEach((e) => {
      if (!e.ncertChapter) return;
      const keys = [
        'ALL|ALL',
        e.ncertClass + '|ALL',
        'ALL|' + e.ncertSubject,
        e.ncertClass + '|' + e.ncertSubject,
        getBandGroup(e.ncertClass) + '|ALL',
        getBandGroup(e.ncertClass) + '|' + e.ncertSubject
      ];
      keys.forEach((k) => {
        if (!chapterCache[k]) chapterCache[k] = new Set();
        chapterCache[k].add(e.ncertChapter);
      });
    });
    const finalMap = {};
    Object.keys(chapterCache).forEach((k) => {
      finalMap[k] = Array.from(chapterCache[k]).sort();
    });
    if (global.GrammarData.ncertVault) {
      global.GrammarData.ncertVault._chaptersMap = finalMap;
    }

    if (!ctx || !Array.isArray(ctx.words) || !ctx.wordMap) return;
    const { words, wordMap, phrases } = ctx;

    ncertEntries.forEach((e) => {
      const cleanWord = e.shortForm ? (e.shortForm + ' (' + e.fullForm + ')') : e.word;
      const key = cleanWord.toLowerCase();
      if (!wordMap.has(key)) {
        const obj = {
          letter: cleanWord[0].toUpperCase(),
          word: cleanWord,
          pronHi: e.pronHi,
          meaningHi: e.meaningHi,
          roman: e.roman,
          category: e.bandCategory,
          pos: e.entryType === 'Full Form' ? 'Full Form' : 'NCERT Term',
          flags: ['Exam Essential', e.ncertClass, e.ncertSubject].slice(0, 3),
          ncertClass: e.ncertClass,
          ncertSubject: e.ncertSubject,
          ncertBook: e.ncertBook,
          ncertChapter: e.ncertChapter,
          entryType: e.entryType,
          exampleEn: e.exampleEn,
          exampleHi: e.exampleHi,
          usageEn: e.ncertClass + ' · ' + e.ncertSubject + ' · ' + e.ncertBook + ' (' + e.ncertChapter + ')'
        };
        words.push(obj);
        wordMap.set(key, obj);
      }
      if (!e.isExpanded20k && Array.isArray(phrases) && e.exampleEn) {
        phrases.push({
          en: e.exampleEn,
          pronHi: e.pronHi,
          meaningHi: e.exampleHi || e.meaningHi,
          roman: e.roman,
          category: e.bandCategory
        });
      }
    });
  }

  function mergeNcertFullFormsIntoShortForms() {
    const U = global.GrammarUtils;
    if (!U || !Array.isArray(U.SHORT_FORM_LIST)) return;
    const seen = new Set(U.SHORT_FORM_LIST.map((x) => String(x.short || '').toLowerCase()));
    NCERT_FULL_FORMS.forEach((f) => {
      const k = f[0].toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        U.SHORT_FORM_LIST.push({
          short: f[0],
          full: f[1] + ' — ' + f[3],
          cat: 'NCERT ' + f[5] + ' (' + f[4] + ')'
        });
      }
    });
  }

  global.GrammarData.ncertVault = {
    entries: ncertEntries,
    fullForms: NCERT_FULL_FORMS,
    meta: NCERT_CURRICULUM_INDEX
  };
  global.GrammarData.expandNcertIntoVault = expandNcertIntoVault;
  global.GrammarData.mergeNcertFullFormsIntoShortForms = mergeNcertFullFormsIntoShortForms;
})(window);
