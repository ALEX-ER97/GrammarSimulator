/* ==========================================================================
   GrammarSimulator Studio — Bilingual General Knowledge Bank (All GK Types)
   Categories: India GK, World Geography, Science & Inventions,
   History & Civics, Sports & Awards, Computer & Space
   Format per tuple:
   [Category, QuestionEn, QuestionHi, [Opt0, Opt1, Opt2, Opt3], AnswerIdx, ExplEn, ExplHi]
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  const categories = [
    'India GK & Heritage',
    'World Geography',
    'Science & Inventions',
    'History & Civics',
    'Sports & Awards',
    'Computer & Space'
  ];

  const RAW_GK = [
    // India GK & Heritage (20)
    ['India GK & Heritage','Which is the largest state of India by area?','क्षेत्रफल की दृष्टि से भारत का सबसे बड़ा राज्य कौन-सा है?',['Maharashtra','Rajasthan','Madhya Pradesh','Uttar Pradesh'],1,'Rajasthan covers 342,239 square kilometres, making it India’s largest state by area.','क्षेत्रफल के अनुसार राजस्थान भारत का सबसे बड़ा राज्य है।'],
    ['India GK & Heritage','Which is the longest river flowing entirely within India?','पूर्णतः भारत में बहने वाली सबसे लंबी नदी कौन-सी है?',['Yamuna','Ganga','Godavari','Narmada'],1,'The Ganga (2,525 km) is the longest river flowing across northern India.','गंगा भारत की सबसे लंबी और प्रमुख नदी है।'],
    ['India GK & Heritage','What is the national aquatic animal of India?','भारत का राष्ट्रीय जलीय जीव क्या है?',['Blue Whale','Gangetic Dolphin','Olive Ridley Turtle','Gharial'],1,'The Ganges River Dolphin was declared India’s national aquatic animal in 2009.','गंगा नदी डॉल्फ़िन को 2009 में भारत का राष्ट्रीय जलीय जीव घोषित किया गया।'],
    ['India GK & Heritage','Which city is known as the Pink City of India?','भारत का गुलाबी शहर (Pink City) किसे कहा जाता है?',['Udaipur','Jodhpur','Jaipur','Bikaner'],2,'Jaipur, the capital of Rajasthan, is famously known as the Pink City.','राजस्थान की राजधानी जयपुर को गुलाबी शहर कहा जाता है।'],
    ['India GK & Heritage','Where is the Ajanta and Ellora Caves UNESCO site located?','अजंता और एलोरा की गुफाएँ किस राज्य में स्थित हैं?',['Karnataka','Maharashtra','Gujarat','Odisha'],1,'Ajanta and Ellora Caves are in Chhatrapati Sambhajinagar district, Maharashtra.','अजंता और एलोरा की गुफाएँ महाराष्ट्र राज्य में स्थित हैं।'],
    ['India GK & Heritage','Which Indian state has the longest coastline?','भारत के किस राज्य की तटरेखा सबसे लंबी है?',['Tamil Nadu','Andhra Pradesh','Gujarat','Kerala'],2,'Gujarat has the longest coastline (approx. 1,600 km) among Indian states.','भारतीय राज्यों में गुजरात की समुद्र तटरेखा सबसे लंबी है।'],
    ['India GK & Heritage','What does the Ashoka Chakra in the Indian National Flag have?','भारतीय राष्ट्रीय ध्वज के अशोक चक्र में कितनी तीलियाँ होती हैं?',['18 spokes','24 spokes','26 spokes','32 spokes'],1,'The navy-blue Ashoka Chakra has 24 spokes representing continuous progress and dharma.','अशोक चक्र में 24 तीलियाँ होती हैं जो निरंतर प्रगति का प्रतीक हैं।'],
    ['India GK & Heritage','Who wrote the National Anthem "Jana Gana Mana"?','राष्ट्रगान "जन गण मन" के रचयिता कौन हैं?',['Bankim Chandra Chatterjee','Rabindranath Tagore','Sarojini Naidu','Subramania Bharati'],1,'Rabindranath Tagore originally composed Jana Gana Mana in Bengali.','गुरुदेव रवींद्रनाथ टैगोर ने राष्ट्रगान "जन गण मन" की रचना की।'],
    ['India GK & Heritage','Who wrote the National Song "Vande Mataram"?','राष्ट्रगीत "वन्दे मातरम्" के रचयिता कौन हैं?',['Bankim Chandra Chatterjee','Rabindranath Tagore','Muhammad Iqbal','Premchand'],0,'Bankim Chandra Chatterjee included Vande Mataram in his novel Anandamath (1882).','बंकिम चंद्र चट्टोपाध्याय ने अपने उपन्यास आनंदमठ में "वन्दे मातरम्" लिखा।'],
    ['India GK & Heritage','Which is the highest mountain peak located in India?','भारत में स्थित सबसे ऊँची पर्वत चोटी कौन-सी है?',['Nanda Devi','Kanchenjunga','Kamet','Trisul'],1,'Kanchenjunga (8,586 m) on the Sikkim–Nepal border is the highest peak in India.','सिक्किम सीमा पर स्थित कंचनजंगा भारत की सर्वोच्च पर्वत चोटी है।'],
    ['India GK & Heritage','Which state is famous for the classical dance Kathakali?','कथकली शास्त्रीय नृत्य किस राज्य से संबंधित है?',['Tamil Nadu','Kerala','Odisha','Manipur'],1,'Kathakali is a major storytelling classical dance-drama from Kerala.','कथकली केरल का प्रसिद्ध शास्त्रीय नृत्य है।'],
    ['India GK & Heritage','Bharatanatyam originated in which Indian state?','भरतनाट्यम की उत्पत्ति किस भारतीय राज्य में हुई?',['Andhra Pradesh','Karnataka','Tamil Nadu','Telangana'],2,'Bharatanatyam is one of the oldest classical dance traditions from Tamil Nadu.','भरतनाट्यम तमिलनाडु का प्राचीन शास्त्रीय नृत्य है।'],
    ['India GK & Heritage','Which dam is the tallest dam in India?','भारत का सबसे ऊँचा बाँध कौन-सा है?',['Bhakra Nangal Dam','Hirakud Dam','Tehri Dam','Sardar Sarovar Dam'],2,'Tehri Dam (260.5 m) on the Bhagirathi River in Uttarakhand is India’s tallest dam.','उत्तराखंड में भागीरथी नदी पर स्थित टिहरी बाँध भारत का सबसे ऊँचा बाँध है।'],
    ['India GK & Heritage','Which is the smallest state of India by area?','क्षेत्रफल की दृष्टि से भारत का सबसे छोटा राज्य कौन-सा है?',['Sikkim','Tripura','Goa','Mizoram'],2,'Goa is India’s smallest state by land area (3,702 sq km).','क्षेत्रफल के अनुसार गोवा भारत का सबसे छोटा राज्य है।'],
    ['India GK & Heritage','In which city is the Victoria Memorial located?','विक्टोरिया मेमोरियल किस शहर में स्थित है?',['Mumbai','Kolkata','Chennai','Delhi'],1,'Victoria Memorial is an iconic marble monument in Kolkata, West Bengal.','विक्टोरिया मेमोरियल कोलकाता में स्थित है।'],
    ['India GK & Heritage','Which Indian city is known as the Silicon Valley of India?','भारत की सिलिकॉन वैली किस शहर को कहा जाता है?',['Hyderabad','Pune','Bengaluru','Gurugram'],2,'Bengaluru is widely known as India’s Silicon Valley for its IT hub.','सूचना प्रौद्योगिकी केंद्र होने के कारण बेंगलुरु को भारत की सिलिकॉन वैली कहते हैं।'],

    // World Geography (16)
    ['World Geography','Which is the largest ocean on Earth?','पृथ्वी का सबसे बड़ा महासागर कौन-सा है?',['Atlantic Ocean','Indian Ocean','Pacific Ocean','Arctic Ocean'],2,'The Pacific Ocean covers nearly one-third of Earth’s surface.','प्रशांत महासागर पृथ्वी का सबसे बड़ा और गहरा महासागर है।'],
    ['World Geography','Which is the longest river in the world (traditional measure)?','विश्व की सबसे लंबी नदी कौन-सी है?',['Amazon River','Nile River','Yangtze River','Mississippi River'],1,'The Nile River in northeastern Africa stretches roughly 6,650 km.','अफ़्रीका की नील नदी विश्व की सबसे लंबी नदी मानी जाती है।'],
    ['World Geography','Which is the largest continent by land area and population?','क्षेत्रफल और जनसंख्या में विश्व का सबसे बड़ा महाद्वीप कौन-सा है?',['Africa','Asia','Europe','North America'],1,'Asia is the largest continent both in area and population.','एशिया क्षेत्रफल और जनसंख्या दोनों में सबसे बड़ा महाद्वीप है।'],
    ['World Geography','Which desert is the largest hot desert in the world?','विश्व का सबसे बड़ा गर्म मरुस्थल कौन-सा है?',['Thar Desert','Gobi Desert','Sahara Desert','Kalahari Desert'],2,'The Sahara Desert spans much of North Africa across 11 countries.','अफ़्रीका का सहारा मरुस्थल विश्व का सबसे बड़ा गर्म रेगिस्तान है।'],
    ['World Geography','Which country is known as the Land of the Rising Sun?','उगते सूरज का देश किसे कहा जाता है?',['South Korea','Japan','Thailand','Norway'],1,'Japan is called Nippon/Nihon, meaning origin of the sun.','जापान को उगते सूरज का देश कहा जाता है।'],
    ['World Geography','What is the capital city of Australia?','ऑस्ट्रेलिया की राजधानी क्या है?',['Sydney','Melbourne','Canberra','Perth'],2,'Canberra was chosen in 1908 as the compromise capital between Sydney and Melbourne.','ऑस्ट्रेलिया की राजधानी कैनबरा है।'],
    ['World Geography','Which line divides the Earth into Northern and Southern Hemispheres?','कौन-सी रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है?',['Prime Meridian','Tropic of Cancer','Equator','International Date Line'],2,'The Equator lies at 0° latitude and divides Earth into North and South hemispheres.','भूमध्य रेखा (विषुवत वृत्त) पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में विभाजित करती है।'],
    ['World Geography','Which is the deepest oceanic trench on Earth?','पृथ्वी की सबसे गहरी समुद्री खाई कौन-सी है?',['Java Trench','Puerto Rico Trench','Mariana Trench','Tonga Trench'],2,'The Challenger Deep in the Mariana Trench reaches nearly 11,000 metres deep.','प्रशांत महासागर में स्थित मारियाना ट्रेंच पृथ्वी का सबसे गहरा स्थान है।'],
    ['World Geography','Which mountain range separates Europe from Asia?','कौन-सी पर्वत श्रृंखला यूरोप और एशिया को अलग करती है?',['Alps','Andes','Ural Mountains','Rockies'],2,'The Ural Mountains run north–south through Russia forming the traditional boundary.','यूराल पर्वत श्रृंखला यूरोप को एशिया से अलग करती है।'],
    ['World Geography','Which is the largest island in the world (not counting continents)?','विश्व का सबसे बड़ा द्वीप कौन-सा है?',['Madagascar','Greenland','Borneo','Sri Lanka'],1,'Greenland covers over 2.16 million square kilometres.','ग्रीनलैंड विश्व का सबसे बड़ा द्वीप है।'],
    ['World Geography','Which strait separates India from Sri Lanka?','भारत और श्रीलंका को कौन-सा जलडमरूमध्य अलग करता है?',['Bering Strait','Palk Strait','Strait of Malacca','Strait of Gibraltar'],1,'The Palk Strait connects the Bay of Bengal with Palk Bay between Tamil Nadu and Sri Lanka.','पाक जलडमरूमध्य (Palk Strait) भारत और श्रीलंका को अलग करता है।'],
    ['World Geography','What is the capital of Japan?','जापान की राजधानी क्या है?',['Kyoto','Osaka','Tokyo','Yokohama'],2,'Tokyo is Japan’s capital and the world’s largest metropolitan area.','टोक्यो जापान की राजधानी है।'],

    // Science & Inventions (20)
    ['Science & Inventions','What is the chemical symbol for Gold?','सोने (Gold) का रासायनिक प्रतीक क्या है?',['Ag','Gd','Au','Go'],2,'Au comes from the Latin word "Aurum" meaning shining dawn / gold.','लैटिन शब्द Aurum के कारण सोने का रासायनिक प्रतीक Au है।'],
    ['Science & Inventions','Which gas is most abundant in Earth’s atmosphere?','पृथ्वी के वायुमंडल में सर्वाधिक मात्रा में कौन-सी गैस पाई जाती है?',['Oxygen','Carbon Dioxide','Nitrogen','Argon'],2,'Nitrogen makes up about 78% of dry air, while Oxygen is about 21%.','वायुमंडल में नाइट्रोजन लगभग 78% और ऑक्सीजन 21% पाई जाती है।'],
    ['Science & Inventions','What is the SI unit of Electric Current?','विद्युत धारा (Electric Current) का SI मात्रक क्या है?',['Volt','Watt','Ampere','Ohm'],2,'Electric current is measured in Amperes (A), named after André-Marie Ampère.','विद्युत धारा को एम्पीयर (Ampere) में मापा जाता है।'],
    ['Science & Inventions','What is the SI unit of Electrical Resistance?','विद्युत प्रतिरोध का SI मात्रक क्या है?',['Joule','Ohm','Tesla','Newton'],1,'Electrical resistance is measured in Ohms (Ω), named after Georg Simon Ohm.','विद्युत प्रतिरोध का मात्रक ओम (Ohm) होता है।'],
    ['Science & Inventions','Which vitamin is produced by human skin in sunlight?','सूर्य के प्रकाश से मानव त्वचा में कौन-सा विटामिन बनता है?',['Vitamin A','Vitamin B12','Vitamin C','Vitamin D'],3,'Ultraviolet B rays trigger Vitamin D synthesis in skin, essential for strong bones.','सूर्य की किरणों से शरीर में विटामिन D बनता है जो हड्डियों को मज़बूत करता है।'],
    ['Science & Inventions','Who invented the practical electric light bulb and phonograph?','व्यावहारिक विद्युत बल्ब और फ़ोनोग्राफ़ के आविष्कारक कौन थे?',['Nikola Tesla','Thomas Edison','Michael Faraday','Graham Bell'],1,'Thomas Alva Edison developed long-lasting practical incandescent bulbs in 1879.','थॉमस अल्वा एडिसन ने व्यावहारिक विद्युत बल्ब का आविष्कार किया।'],
    ['Science & Inventions','Who discovered electromagnetic induction (basis of transformers and generators)?','विद्युत चुंबकीय प्रेरण की खोज किसने की?',['Michael Faraday','Isaac Newton','Albert Einstein','Galileo Galilei'],0,'Michael Faraday discovered electromagnetic induction in 1831.','माइकल फ़ैराडे ने 1831 में विद्युत चुंबकीय प्रेरण की खोज की।'],
    ['Science & Inventions','How many bones are in a normal adult human body?','एक सामान्य वयस्क मानव शरीर में कितनी हड्डियाँ होती हैं?',['186','206','216','256'],1,'An adult human skeleton consists of 206 bones (infants start with ~270 that fuse).','वयस्क मानव शरीर में कुल 206 हड्डियाँ होती हैं।'],
    ['Science & Inventions','Which organ pumps blood throughout the human body?','मानव शरीर में रक्त को पंप करने वाला अंग कौन-सा है?',['Lungs','Kidney','Heart','Liver'],2,'The four-chambered heart circulates oxygenated and deoxygenated blood continuously.','हृदय (Heart) पूरे शरीर में रक्त का संचार करता है।'],
    ['Science & Inventions','Which gas do plants absorb during photosynthesis?','प्रकाश संश्लेषण के दौरान पौधे कौन-सी गैस ग्रहण करते हैं?',['Nitrogen','Carbon Dioxide','Hydrogen','Methane'],1,'Plants take in Carbon Dioxide (CO2) and release Oxygen using sunlight.','पौधे प्रकाश संश्लेषण में कार्बन डाइऑक्साइड लेते हैं और ऑक्सीजन छोड़ते हैं।'],
    ['Science & Inventions','What is the hardest naturally occurring mineral?','प्रकृति में पाया जाने वाला सबसे कठोर पदार्थ कौन-सा है?',['Quartz','Granite','Diamond','Iron'],2,'Diamond scores 10 on the Mohs hardness scale due to its tetrahedral carbon lattice.','हीरा (Diamond) प्राकृतिक रूप से पाया जाने वाला सबसे कठोर पदार्थ है।'],
    ['Science & Inventions','Which instrument measures atmospheric pressure?','वायुमंडलीय दाब किस यंत्र से मापा जाता है?',['Thermometer','Barometer','Ammeter','Hygrometer'],1,'A Barometer measures atmospheric air pressure to help predict weather changes.','बैरोमीटर द्वारा वायुमंडलीय दाब मापा जाता है।'],
    ['Science & Inventions','Which part of the plant conducts water from roots to leaves?','पौधे का कौन-सा ऊतक जड़ों से पत्तियों तक जल पहुँचाता है?',['Phloem','Xylem','Chlorophyll','Stomata'],1,'Xylem vessels carry water and minerals upward; Phloem transports food.','ज़ाइलम (Xylem) जड़ों से पत्तियों तक पानी पहुँचाता है।'],
    ['Science & Inventions','Which blood cells help fight infections in our body?','हमारे शरीर में संक्रमण से लड़ने में कौन-सी रक्त कोशिकाएँ मदद करती हैं?',['Red Blood Cells','White Blood Cells','Platelets','Plasma'],1,'White Blood Cells (Leukocytes) defend the body against bacteria and viruses.','श्वेत रक्त कणिकाएँ (WBC) रोगों और संक्रमण से शरीर की रक्षा करती हैं।'],

    // History & Civics (16)
    ['History & Civics','When did the Constitution of India come into effect?','भारत का संविधान कब लागू हुआ था?',['15 August 1947','26 November 1949','26 January 1950','2 October 1950'],2,'Adopted on 26 November 1949, the Constitution took full effect on 26 January 1950 (Republic Day).','भारत का संविधान 26 जनवरी 1950 को पूर्ण रूप से लागू हुआ (गणतंत्र दिवस)।'],
    ['History & Civics','Who was the Chairman of the Drafting Committee of the Indian Constitution?','भारतीय संविधान की प्रारूप समिति के अध्यक्ष कौन थे?',['Dr. Rajendra Prasad','Jawaharlal Nehru','Dr. B. R. Ambedkar','Sardar Patel'],2,'Dr. Bhimrao Ramji Ambedkar chaired the Drafting Committee and is called the Architect of the Constitution.','डॉ. भीमराव रामजी आंबेडकर संविधान की प्रारूप समिति के अध्यक्ष थे।'],
    ['History & Civics','Who was the first President of independent India?','स्वतंत्र भारत के प्रथम राष्ट्रपति कौन थे?',['Dr. S. Radhakrishnan','Dr. Rajendra Prasad','C. Rajagopalachari','Zakir Husain'],1,'Dr. Rajendra Prasad served as India’s first President from 1950 to 1962.','डॉ. राजेंद्र प्रसाद स्वतंत्र भारत के प्रथम राष्ट्रपति थे।'],
    ['History & Civics','Who was the first woman Prime Minister of India?','भारत की प्रथम महिला प्रधानमंत्री कौन थीं?',['Sarojini Naidu','Sucheta Kriplani','Indira Gandhi','Pratibha Patil'],2,'Indira Gandhi became India’s first female Prime Minister in January 1966.','इंदिरा गांधी भारत की प्रथम महिला प्रधानमंत्री थीं।'],
    ['History & Civics','Which ancient civilization built Harappa and Mohenjo-daro?','हड़प्पा और मोहनजोदड़ो का निर्माण किस प्राचीन सभ्यता ने किया था?',['Mesopotamian Civilization','Indus Valley Civilization','Egyptian Civilization','Chinese Civilization'],1,'The Bronze Age Indus Valley (Harappan) Civilization flourished around 2600–1900 BCE.','हड़प्पा और मोहनजोदड़ो सिंधु घाटी सभ्यता के प्रमुख नगर थे।'],
    ['History & Civics','Who gave the slogan "Swaraj is my birthright and I shall have it"?','"स्वराज मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूँगा" नारा किसने दिया?',['Mahatma Gandhi','Bal Gangadhar Tilak','Lala Lajpat Rai','Subhas Chandra Bose'],1,'Lokmanya Bal Gangadhar Tilak popularized this iconic freedom movement slogan.','लोकमान्य बाल गंगाधर तिलक ने यह प्रसिद्ध नारा दिया था।'],
    ['History & Civics','How many Fundamental Duties are listed in Article 51A of India’s Constitution?','भारतीय संविधान के अनुच्छेद 51A में कितने मौलिक कर्तव्य हैं?',['6','8','10','11'],3,'There are 11 Fundamental Duties (the 11th was added by the 86th Amendment in 2002).','भारतीय संविधान में कुल 11 मौलिक कर्तव्य वर्णित हैं।'],
    ['History & Civics','What is the minimum voting age in India today?','वर्तमान में भारत में मतदान की न्यूनतम आयु क्या है?',['16 years','18 years','21 years','25 years'],1,'The 61st Constitutional Amendment (1988) lowered the voting age from 21 to 18 years.','61वें संविधान संशोधन के बाद भारत में मतदान की न्यूनतम आयु 18 वर्ष है।'],
    ['History & Civics','Which Emperor built the Sanchi Stupa originally?','साँची के स्तूप का निर्माण मूल रूप से किस सम्राट ने करवाया था?',['Chandragupta Maurya','Samrat Ashoka','Harshavardhana','Kanishka'],1,'Emperor Ashoka commissioned the Great Stupa at Sanchi in the 3rd century BCE.','सम्राट अशोक ने साँची के महान स्तूप का निर्माण करवाया था।'],
    ['History & Civics','Which movement was launched by Mahatma Gandhi on 12 March 1930?','12 मार्च 1930 को महात्मा गांधी ने कौन-सा आंदोलन शुरू किया था?',['Non-Cooperation Movement','Dandi Salt March','Quit India Movement','Champaran Satyagraha'],1,'Gandhiji marched from Sabarmati Ashram to Dandi to break the unjust salt law.','महात्मा गांधी ने 12 मार्च 1930 को नमक कानून तोड़ने के लिए दांडी मार्च शुरू किया।'],

    // Sports & Awards (12)
    ['Sports & Awards','How many rings appear on the Olympic Flag?','ओलंपिक ध्वज में कितने छल्ले होते हैं?',['4 rings','5 rings','6 rings','7 rings'],1,'The five interlocking rings represent the five inhabited continents united by sportsmanship.','ओलंपिक ध्वज के पाँच छल्ले पाँच महाद्वीपों की एकता को दर्शाते हैं।'],
    ['Sports & Awards','Which is India’s highest civilian award?','भारत का सर्वोच्च नागरिक सम्मान कौन-सा है?',['Padma Vibhushan','Bharat Ratna','Arjuna Award','Param Vir Chakra'],1,'Bharat Ratna, instituted in 1954, is the highest civilian honour of India.','भारत रत्न देश का सर्वोच्च नागरिक सम्मान है।'],
    ['Sports & Awards','In which sport is the term "LBW" (Leg Before Wicket) used?','LBW (लेग बिफ़ोर विकेट) शब्द किस खेल से संबंधित है?',['Hockey','Football','Cricket','Badminton'],2,'LBW is one of the primary modes of dismissing a batter in Cricket.','LBW शब्द क्रिकेट खेल से संबंधित है।'],
    ['Sports & Awards','Who was the first Asian to win a Nobel Prize?','नोबेल पुरस्कार जीतने वाले प्रथम एशियाई व्यक्ति कौन थे?',['C. V. Raman','Rabindranath Tagore','Amartya Sen','Mother Teresa'],1,'Rabindranath Tagore won the Nobel Prize in Literature in 1913 for Gitanjali.','रवींद्रनाथ टैगोर ने 1913 में गीतांजलि के लिए साहित्य का नोबेल पुरस्कार जीता।'],
    ['Sports & Awards','Who won India’s first individual Olympic Gold medal (Beijing 2008)?','भारत का पहला व्यक्तिगत ओलंपिक स्वर्ण पदक किसने जीता?',['Neeraj Chopra','Abhinav Bindra','Karnam Malleswari','Rajyavardhan Rathore'],1,'Abhinav Bindra won Gold in the 10m Air Rifle event at the 2008 Beijing Olympics.','अभिनव बिंद्रा ने 2008 में निशानेबाज़ी में भारत का पहला व्यक्तिगत स्वर्ण पदक जीता।'],
    ['Sports & Awards','National Sports Day in India is celebrated on 29 August in honour of whom?','भारत में 29 अगस्त को राष्ट्रीय खेल दिवस किसकी स्मृति में मनाया जाता है?',['Milkha Singh','Major Dhyan Chand','Kapil Dev','P. T. Usha'],1,'29 August marks the birth anniversary of hockey legend Major Dhyan Chand.','हॉकी के जादूगर मेजर ध्यानचंद की जयंती पर राष्ट्रीय खेल दिवस मनाया जाता है।'],

    // Computer & Space (14)
    ['Computer & Space','What does CPU stand for in computers?','कंप्यूटर में CPU का पूरा नाम क्या है?',['Central Power Unit','Central Processing Unit','Computer Program Unit','Core Processing Utility'],1,'CPU stands for Central Processing Unit—the primary processor executing instructions.','CPU का पूरा नाम Central Processing Unit (केंद्रीय प्रसंस्करण इकाई) है।'],
    ['Computer & Space','Which is the smallest unit of digital information in computing?','कंप्यूटर में डिजिटल डेटा की सबसे छोटी इकाई क्या है?',['Byte','Bit','Kilobyte','Nibble'],1,'A Bit (Binary Digit) holds a single 0 or 1; 8 bits make 1 Byte.','बिट (Bit) डिजिटल सूचना की सबसे छोटी इकाई होती है (0 या 1)।'],
    ['Computer & Space','Which Indian space mission successfully landed near the Moon’s south pole in 2023?','2023 में चंद्रमा के दक्षिणी ध्रुव के पास सफल लैंडिंग करने वाला भारतीय मिशन कौन-सा था?',['Chandrayaan-1','Mangalyaan','Chandrayaan-3','Aditya-L1'],2,'ISRO’s Chandrayaan-3 Vikram lander touched down on 23 August 2023 (National Space Day).','इसरो के चंद्रयान-3 ने 23 अगस्त 2023 को चंद्रमा के दक्षिणी ध्रुव पर सफल लैंडिंग की।'],
    ['Computer & Space','Which planet in our Solar System is known as the Red Planet?','सौरमंडल के किस ग्रह को "लाल ग्रह" कहा जाता है?',['Venus','Mars','Jupiter','Saturn'],1,'Mars appears reddish due to iron oxide (rust) covering its surface.','आयरन ऑक्साइड के कारण मंगल ग्रह लाल दिखाई देता है।'],
    ['Computer & Space','Which planet is the largest in our Solar System?','हमारे सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?',['Saturn','Neptune','Jupiter','Uranus'],2,'Jupiter is a gas giant whose diameter is about 11 times Earth’s diameter.','बृहस्पति (Jupiter) हमारे सौरमंडल का सबसे बड़ा ग्रह है।'],
    ['Computer & Space','What is the full form of ISRO?','ISRO का पूरा नाम क्या है?',['International Space Research Office','Indian Space Research Organisation','Indian Satellite Rocket Observatory','Interplanetary Science Research Org'],1,'ISRO stands for Indian Space Research Organisation, founded in 1969.','ISRO का पूर्ण रूप Indian Space Research Organisation (भारतीय अंतरिक्ष अनुसंधान संगठन) है।'],
    ['Computer & Space','What is the shortcut key combination to Copy selected text on Windows?','Windows में चयनित टेक्स्ट को Copy करने की शॉर्टकट कुंजी क्या है?',['Ctrl + V','Ctrl + X','Ctrl + C','Ctrl + Z'],2,'Ctrl + C copies, Ctrl + X cuts, Ctrl + V pastes, and Ctrl + Z undoes an action.','Ctrl + C कॉपी, Ctrl + X कट और Ctrl + V पेस्ट करने की शॉर्टकट कुंजी है।'],
    ['Computer & Space','Which star is the closest to Earth?','पृथ्वी के सबसे निकट का तारा कौन-सा है?',['Alpha Centauri','Polaris','The Sun','Sirius'],2,'The Sun is our nearest star (~150 million km away); Proxima Centauri is the next closest.','सूर्य पृथ्वी का सबसे निकटतम तारा है।']
  ];

  const questions = RAW_GK.map((g, idx) => ({
    id: 'gk-' + (idx + 1),
    category: g[0],
    question: { en: g[1], hi: g[2] },
    options: g[3],
    answer: g[4],
    explanation: { en: g[5], hi: g[6] }
  }));

  const trueFalseBank = [
    { statementEn: 'Rajasthan is the largest state of India by land area.', statementHi: 'क्षेत्रफल के अनुसार राजस्थान भारत का सबसे बड़ा राज्य है।', answer: true, reasonEn: 'True — Rajasthan covers 342,239 sq km.', reasonHi: 'सही — राजस्थान क्षेत्रफल में सबसे बड़ा राज्य है।' },
    { statementEn: 'The SI unit of Electric Current is Volt.', statementHi: 'विद्युत धारा का SI मात्रक वोल्ट (Volt) होता है।', answer: false, reasonEn: 'False — Volt measures voltage; Electric Current is measured in Ampere.', reasonHi: 'गलत — विद्युत धारा का मात्रक एम्पीयर (Ampere) होता है, वोल्ट नहीं।' },
    { statementEn: 'Oxygen is the most abundant gas in Earth’s atmosphere.', statementHi: 'पृथ्वी के वायुमंडल में ऑक्सीजन सबसे अधिक मात्रा में पाई जाती है।', answer: false, reasonEn: 'False — Nitrogen is ~78%, while Oxygen is ~21%.', reasonHi: 'गलत — वायुमंडल में लगभग 78% नाइट्रोजन और 21% ऑक्सीजन होती है।' },
    { statementEn: 'Rabindranath Tagore was the first Asian to win a Nobel Prize.', statementHi: 'रवींद्रनाथ टैगोर नोबेल पुरस्कार जीतने वाले पहले एशियाई थे।', answer: true, reasonEn: 'True — He received the Nobel Prize in Literature in 1913.', reasonHi: 'सही — उन्हें 1913 में साहित्य का नोबेल पुरस्कार मिला था।' },
    { statementEn: '8 Bits make 1 Byte in computer memory.', statementHi: 'कंप्यूटर मेमोरी में 8 बिट्स से 1 बाइट बनता है।', answer: true, reasonEn: 'True — 1 Byte = 8 Bits.', reasonHi: 'सही — 8 बिट मिलकर 1 बाइट बनाते हैं।' },
    { statementEn: 'Xylem transports prepared food from leaves to roots.', statementHi: 'ज़ाइलम पत्तियों से जड़ों तक भोजन पहुँचाता है।', answer: false, reasonEn: 'False — Xylem carries water upward; Phloem transports food.', reasonHi: 'गलत — ज़ाइलम पानी ले जाता है; भोजन फ़्लोएम (Phloem) ले जाता है।' },
    { statementEn: 'Chandrayaan-3 landed near the Moon’s south pole in 2023.', statementHi: 'चंद्रयान-3 ने 2023 में चंद्रमा के दक्षिणी ध्रुव के पास सफल लैंडिंग की।', answer: true, reasonEn: 'True — Touchdown occurred on 23 August 2023.', reasonHi: 'सही — 23 अगस्त 2023 को सफल लैंडिंग हुई थी।' },
    { statementEn: 'The Ashoka Chakra in the Indian National Flag has 24 spokes.', statementHi: 'भारतीय राष्ट्रीय ध्वज के अशोक चक्र में 24 तीलियाँ होती हैं।', answer: true, reasonEn: 'True — It has 24 navy-blue spokes.', reasonHi: 'सही — इसमें 24 तीलियाँ होती हैं।' }
  ];

  const matchPairs = [
    { left: 'India Capital', right: 'New Delhi', hintHi: 'भारत की राजधानी' },
    { left: 'Japan Capital', right: 'Tokyo', hintHi: 'जापान की राजधानी' },
    { left: 'Australia Capital', right: 'Canberra', hintHi: 'ऑस्ट्रेलिया की राजधानी' },
    { left: 'Electric Current Unit', right: 'Ampere', hintHi: 'विद्युत धारा मात्रक' },
    { left: 'Resistance Unit', right: 'Ohm', hintHi: 'प्रतिरोध मात्रक' },
    { left: 'Sunlight Vitamin', right: 'Vitamin D', hintHi: 'सूर्य प्रकाश विटामिन' },
    { left: 'Red Planet', right: 'Mars', hintHi: 'लाल ग्रह' },
    { left: 'Largest Planet', right: 'Jupiter', hintHi: 'सबसे बड़ा ग्रह' },
    { left: 'Pink City', right: 'Jaipur', hintHi: 'गुलाबी शहर' },
    { left: 'Gold Symbol', right: 'Au', hintHi: 'सोने का रासायनिक प्रतीक' }
  ];

  const scrambleTerms = [
    { word: 'JAIPUR', hintEn: 'Famous Pink City of India', hintHi: 'भारत का प्रसिद्ध गुलाबी शहर' },
    { word: 'AMPERE', hintEn: 'SI unit of Electric Current', hintHi: 'विद्युत धारा का SI मात्रक' },
    { word: 'JUPITER', hintEn: 'Largest planet in our Solar System', hintHi: 'सौरमंडल का सबसे बड़ा ग्रह' },
    { word: 'SAHARA', hintEn: 'World’s largest hot desert', hintHi: 'विश्व का सबसे बड़ा गर्म मरुस्थल' },
    { word: 'CANBERRA', hintEn: 'Capital city of Australia', hintHi: 'ऑस्ट्रेलिया की राजधानी' },
    { word: 'DIAMOND', hintEn: 'Hardest naturally occurring mineral', hintHi: 'सबसे कठोर प्राकृतिक पदार्थ' },
    { word: 'XYLOPHONE', hintEn: 'Musical instrument starting with X', hintHi: 'X से शुरू होने वाला वाद्य यंत्र' },
    { word: 'FARADAY', hintEn: 'Scientist who discovered electromagnetic induction', hintHi: 'विद्युत चुंबकीय प्रेरण के खोजकर्ता' },
    { word: 'TEHRI', hintEn: 'Tallest dam in India', hintHi: 'भारत का सबसे ऊँचा बाँध' },
    { word: 'XYLEM', hintEn: 'Plant tissue conducting water upward', hintHi: 'पौधों में जल ले जाने वाला ऊतक' }
  ];

  global.GrammarData.gk = {
    categories,
    questions,
    trueFalseBank,
    matchPairs,
    scrambleTerms
  };
})(window);
