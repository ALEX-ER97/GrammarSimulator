/* ==========================================================================
   GrammarSimulator Studio — 10-Year Global & Indian Newspaper Vocabulary (2016–2026)
   Covers: 2016–2020 Oxford/Merriam-Webster/Cambridge Words of the Year,
   Brexit & Pandemic Era Terminology, High-Frequency The Hindu / Indian Express /
   NYT / Washington Post / WSJ / Guardian / BBC / Economist Power Words,
   Editorial Phrasal Verbs & Newspaper Idioms.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  // [word, pronHi, meaningHi, pos, category, sourceEra, exampleEn, exampleHi]
  const NEWSPAPER_10YR_VOCAB = [
    // 1. 2016–2020 Words of the Year & Historic Global Headlines (Brexit, Populism, Pandemic)
    ['Post-truth', 'पोस्ट-ट्रुथ', 'सत्योत्तर (जहाँ तथ्यों से ज़्यादा भावना व विश्वास मायने रखे — Oxford 2016)', 'Adjective', 'US & UK Media (2016–2026)', 'Oxford 2016 WOTY', 'Fact-checkers warned of post-truth election campaigning.', 'तथ्य-जाँचकर्ताओं ने सत्योत्तर चुनावी प्रचार के प्रति आगाह किया।'],
    ['Surreal', 'सरियल', 'अतियथार्थ / स्वप्न जैसा अवास्तविक (Merriam-Webster 2016)', 'Adjective', 'US & UK Media (2016–2026)', 'Merriam-Webster 2016', 'Empty international airport terminals looked surreal in 2020.', '2020 में खाली अंतरराष्ट्रीय हवाई अड्डे स्वप्न जैसे अवास्तविक दिखते थे।'],
    ['Paranoia', 'पैरानॉया', 'अत्यधिक संदेह व असुरक्षा का भ्रम (Cambridge 2016)', 'Noun', 'US & UK Media (2016–2026)', 'Cambridge 2016 WOTY', 'Unverified rumours fueled digital paranoia among traders.', 'असत्यापित अफ़वाहों ने व्यापारियों में अनावश्यक संदेह बढ़ाया।'],
    ['Brexit', 'ब्रेक्ज़िट', 'ब्रिटेन का यूरोपीय संघ से बाहर निकलना (2016 जनमत संग्रह)', 'Noun', 'US & UK Media (2016–2026)', 'BBC / Guardian 2016–2020', 'Post-Brexit trade rules altered customs checks across ports.', 'ब्रेक्ज़िट के बाद के व्यापार नियमों ने बंदरगाहों पर सीमा शुल्क जाँच बदल दी।'],
    ['Youthquake', 'यूथक्वेक', 'युवाओं की पहल से आया बड़ा राजनीतिक या सामाजिक बदलाव (Oxford 2017)', 'Noun', 'US & UK Media (2016–2026)', 'Oxford 2017 WOTY', 'First-time voters sparked a civic youthquake in local polls.', 'पहली बार मतदान करने वाले युवाओं ने स्थानीय चुनावों में बड़ा बदलाव लाया।'],
    ['Populism', 'पॉपुलिज़्म', 'लोकरुचिवाद / आम जनता की भावनाओं को साधने की राजनीति (Cambridge 2017)', 'Noun', 'US & UK Media (2016–2026)', 'Cambridge 2017 WOTY', 'Economic grievances fueled waves of populism across continents.', 'आर्थिक असंतोष ने कई महाद्वीपों में लोकरुचिवाद की लहर को हवा दी।'],
    ['Feminism', 'फ़ेमिनिज़्म', 'नारीवाद / स्त्री-पुरुष समान अधिकार सिद्धांत (Merriam-Webster 2017)', 'Noun', 'US & UK Media (2016–2026)', 'Merriam-Webster 2017', 'Workplace equality remained central to modern feminism.', 'कार्यस्थल समानता आधुनिक नारीवाद के केंद्र में रही।'],
    ['Toxic', 'टॉक्सिक', 'विषाक्त / अत्यंत हानिकारक (Oxford 2018)', 'Adjective', 'US & UK Media (2016–2026)', 'Oxford 2018 WOTY', 'Toxic partisan rhetoric harms parliamentary decorum.', 'विषाक्त दलगत बयानबाज़ी संसदीय मर्यादा को नुक़सान पहुँचाती है।'],
    ['Nomophobia', 'नोमोफ़ोबिया', 'मोबाइल फ़ोन न होने या नेटवर्क से कटने का डर (Cambridge 2018)', 'Noun', 'US & UK Media (2016–2026)', 'Cambridge 2018 WOTY', 'Digital detox weekends help teenagers overcome nomophobia.', 'डिजिटल डिटॉक्स सप्ताहांत किशोरों को फ़ोन के डर से उबरने में मदद करते हैं।'],
    ['Climate emergency', 'क्लाइमेट इमरजेंसी', 'जलवायु आपातकाल (Oxford 2019)', 'Noun Phrase', 'Climate & Net-Zero News (2016–2026)', 'Oxford 2019 WOTY', 'Dozens of municipalities declared a local climate emergency.', 'दर्जनों नगर निकायों ने स्थानीय जलवायु आपातकाल घोषित किया।'],
    ['Upcycling', 'अपसाइक्लिंग', 'पुराने सामान से अधिक उपयोगी व सुंदर नई वस्तु बनाना (Cambridge 2019)', 'Noun', 'Climate & Net-Zero News (2016–2026)', 'Cambridge 2019 WOTY', 'Artisan startups turn textile scraps into fashion through upcycling.', 'कलाकार स्टार्टअप अपसाइक्लिंग से कपड़े के कतरनों को नया रूप देते हैं।'],
    ['Pandemic', 'पैंडेमिक', 'विश्वव्यापी महामारी (Merriam-Webster 2020)', 'Noun', 'US & UK Media (2016–2026)', 'Merriam-Webster 2020', 'The pandemic accelerated remote learning and telemedicine worldwide.', 'महामारी ने दुनिया भर में ऑनलाइन शिक्षा और टेलीमेडिसिन को तेज़ किया।'],
    ['Quarantine', 'क्वारंटीन', 'संक्रमण रोकने हेतु अलग-थलग एकांतवास (Cambridge 2020)', 'Noun / Verb', 'US & UK Media (2016–2026)', 'Cambridge 2020 WOTY', 'Travel advisories outlined mandatory home quarantine protocols.', 'यात्रा परामर्शों में अनिवार्य होम क्वारंटीन नियमों की रूपरेखा दी गई।'],
    ['Lockdown', 'लॉकडाउन', 'आपातकाल में आवाजाही व गतिविधियों पर पूर्ण प्रतिबंध', 'Noun', 'US & UK Media (2016–2026)', '2020 Global Headlines', 'Supply networks adapted swiftly after pandemic lockdowns.', 'महामारी लॉकडाउन के बाद आपूर्ति नेटवर्क ने तेज़ी से अनुकूलन किया।'],
    ['Social distancing', 'सोशल डिस्टेंसिंग', 'संक्रमण से बचने हेतु लोगों के बीच सुरक्षित दूरी बनाए रखना', 'Noun Phrase', 'US & UK Media (2016–2026)', '2020 Health Press', 'Public parks marked circles to encourage social distancing.', 'सार्वजनिक उद्यानों में सुरक्षित दूरी हेतु घेरे बनाए गए।'],
    ['Infodemic', 'इन्फ़ोडेमिक', 'संकट के समय सही व झूठी सूचनाओं की बाढ़ आ जाना', 'Noun', 'US & UK Media (2016–2026)', 'WHO / BBC 2020–2024', 'Verified science portals counter a viral health infodemic.', 'सत्यापित विज्ञान पोर्टल स्वास्थ्य संबंधी भ्रामक सूचनाओं की बाढ़ रोकते हैं।'],
    ['Telemedicine', 'टेलीमेडिसिन', 'वीडियो/ऑनलाइन माध्यम से दूरस्थ चिकित्सा परामर्श', 'Noun', 'The Hindu & Indian Editorial (2016–2026)', 'India Health News', 'Telemedicine connected rural clinics to urban specialists.', 'टेलीमेडिसिन ने ग्रामीण क्लीनिकों को शहरी विशेषज्ञों से जोड़ा।'],

    // 2. 10-Year Geopolitics, Sovereignty & Trade Wars (2016–2026)
    ['Hegemony', 'हेजेमनी', 'वर्चस्व / किसी एक शक्ति का प्रभुत्व', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'The Hindu / Economist', 'Regional forums resist economic hegemony by any single power.', 'क्षेत्रीय मंच किसी एक शक्ति के आर्थिक वर्चस्व का विरोध करते हैं।'],
    ['Sanction', 'सैंक्शन', 'आर्थिक या कूटनीतिक प्रतिबंध / आधिकारिक स्वीकृति', 'Noun / Verb', 'Geopolitics & Diplomacy (2016–2026)', 'BBC / NYT / Hindu', 'Secondary sanctions complicate cross-border energy settlements.', 'द्वितीयक प्रतिबंध सीमा-पार ऊर्जा भुगतान को जटिल बनाते हैं।'],
    ['Referendum', 'रेफ़रेंडम', 'जनमत संग्रह (जनता से सीधा मतदान)', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'UK / EU News 2016–2024', 'Citizens voted closely in the historic constitutional referendum.', 'नागरिकों ने ऐतिहासिक संवैधानिक जनमत संग्रह में मतदान किया।'],
    ['Gridlock', 'ग्रिडलॉक', 'राजनीतिक गतिरोध / पूर्ण ठहराव / यातायात जाम', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'NYT / Washington Post', 'Partisan gridlock stalled passage of the annual budget bill.', 'दलीय गतिरोध ने वार्षिक बजट विधेयक के पारित होने को रोक दिया।'],
    ['Fallout', 'फ़ॉलआउट', 'दुष्परिणाम / किसी घटना के बाद का नकारात्मक प्रभाव', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'BBC / Indian Express', 'Governments weighed the economic fallout of shipping disruptions.', 'सरकारों ने समुद्री परिवहन बाधाओं के आर्थिक दुष्परिणामों का आकलन किया।'],
    ['Rapprochement', 'रैप्रोशमाँ', 'विरोधी देशों के बीच संबंधों में पुनः सुधार / मेलमिलाप', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'The Hindu / Economist', 'Backchannel talks paved the way for a cautious rapprochement.', 'पर्दे के पीछे की वार्ताओं ने सावधानीपूर्ण मेलमिलाप का मार्ग प्रशस्त किया।'],
    ['Détente', 'देताँत', 'दो राष्ट्रों के बीच तनाव में औपचारिक कमी / शिथिलता', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'FT / NYT Diplomacy', 'Energy cooperation signalled a brief diplomatic détente.', 'ऊर्जा सहयोग ने संक्षिप्त कूटनीतिक तनाव-कमी का संकेत दिया।'],
    ['Armistice', 'आर्मिस्टिस', 'युद्धविराम संधि / अस्थायी शांति समझौता', 'Noun', 'Geopolitics & Diplomacy (2016–2026)', 'BBC / History / News', 'Negotiators proposed a humanitarian armistice ahead of winter.', 'वार्ताकारों ने सर्दियों से पहले मानवीय युद्धविराम का प्रस्ताव रखा।'],
    ['Unilateral', 'यूनिलैटरल', 'एकतरफ़ा (बिना दूसरे पक्ष की सहमति के)', 'Adjective', 'Geopolitics & Diplomacy (2016–2026)', 'The Hindu / UN News', 'UN envoys criticized unilateral changes to maritime rules.', 'संयुक्त राष्ट्र दूतों ने समुद्री नियमों में एकतरफ़ा बदलावों की आलोचना की।'],
    ['Multilateral', 'मल्टीलैटरल', 'बहुपक्षीय (कई देशों से जुड़ा)', 'Adjective', 'Geopolitics & Diplomacy (2016–2026)', 'The Hindu / Economist', 'Multilateral development banks expanded climate lending.', 'बहुपक्षीय विकास बैंकों ने जलवायु ऋण का विस्तार किया।'],
    ['Indo-Pacific', 'इंडो-पैसिफ़िक', 'हिंद-प्रशांत रणनीतिक और समुद्री क्षेत्र', 'Adjective / Noun', 'Geopolitics & Diplomacy (2016–2026)', 'India / US / Quad Press', 'Freedom of navigation remains vital across the Indo-Pacific.', 'हिंद-प्रशांत क्षेत्र में नौवहन की स्वतंत्रता अत्यंत महत्वपूर्ण बनी हुई है।'],
    ['Extraterritorial', 'एक्स्ट्राटेरिटोरियल', 'राष्ट्रीय सीमा के बाहर लागू होने वाला', 'Adjective', 'Geopolitics & Diplomacy (2016–2026)', 'FT / Law Reviews', 'Trade lawyers challenged extraterritorial export restrictions.', 'व्यापार वकीलों ने सीमा-पार निर्यात प्रतिबंधों को चुनौती दी।'],

    // 3. 10-Year Economy, Banking, Crypto, Startups & Markets (2016–2026)
    ['Taper tantrum', 'टेपर टैन्ट्रम', 'केंद्रीय बैंक द्वारा नकदी समर्थन घटाने पर बाज़ार में मची घबराहट', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'WSJ / Mint 2016–2024', 'Emerging markets built forex buffers to avoid another taper tantrum.', 'उभरते बाज़ारों ने टेपर टैन्ट्रम से बचने को विदेशी मुद्रा भंडार बढ़ाया।'],
    ['Headwind', 'हेडविंड', 'प्रतिकूल परिस्थिति / विकास में बाधा', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / Economist / FT', 'Exporters grew despite stiff global demand headwinds.', 'वैश्विक माँग की प्रतिकूल परिस्थितियों के बावजूद निर्यातकों ने प्रगति की।'],
    ['Tailwind', 'टेलविंड', 'अनुकूल परिस्थिति / आगे बढ़ाने वाला सहारा', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / WSJ', 'Lower crude prices provided a welcome tailwind to logistics.', 'सस्ते कच्चे तेल ने लॉजिस्टिक्स क्षेत्र को अच्छा सहारा दिया।'],
    ['Bottleneck', 'बॉटलनेक', 'बाधा / अवरोध (जहाँ काम की गति रुक जाए)', 'Noun', 'Global Trade, Economy & Tariffs', 'The Hindu / FT', 'Port digitization cleared chronic cargo bottlenecks.', 'बंदरगाह डिजिटलीकरण ने पुराने माल ढुलाई अवरोधों को दूर किया।'],
    ['Insolvency', 'इन्सॉल्वेंसी', 'दिवालियापन / ऋण चुकाने में असमर्थता', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / IBC India', 'The Insolvency Code sped up corporate debt resolution.', 'दिवालियापन संहिता ने कॉर्पोरेट ऋण समाधान को तेज़ किया।'],
    ['Moratorium', 'मॉरेटोरियम', 'अस्थायी रोक / क़िस्त भुगतान में मोहलत', 'Noun', 'Global Trade, Economy & Tariffs', 'RBI / BBC / Hindu', 'Banks extended a temporary loan moratorium for affected farmers.', 'बैंकों ने प्रभावित किसानों के लिए अस्थायी ऋण मोहलत बढ़ाई।'],
    ['Bailout', 'बेलआउट', 'वित्तीय संकट में डूबती संस्था को उबारने हेतु आर्थिक मदद', 'Noun', 'Global Trade, Economy & Tariffs', 'FT / WSJ / BBC', 'Regulators avoided a taxpayer bailout through private mergers.', 'नियामकों ने निजी विलय के ज़रिए करदाता बेलआउट से बचाव किया।'],
    ['Recessionary', 'रिसेशनरी', 'मंदी की ओर ले जाने वाला / मंदी संबंधी', 'Adjective', 'Global Trade, Economy & Tariffs', 'Economist / WSJ', 'Analysts watched factory orders for recessionary signs.', 'विश्लेषकों ने मंदी के संकेतों के लिए कारख़ाना ऑर्डरों पर नज़र रखी।'],
    ['Retrenchment', 'रिट्रेंचमेंट', 'ख़र्च या कर्मचारियों की छँटनी / कटौती', 'Noun', 'Global Trade, Economy & Tariffs', 'ET / Guardian', 'Strict fiscal retrenchment lowered municipal capital outlays.', 'कठोर वित्तीय कटौती से नगर निकायों का पूँजी व्यय घटा।'],
    ['Accommodative', 'अकॉमडेटिव', 'लचीला / विकास को सहारा देने वाला (ब्याज दर रुख)', 'Adjective', 'Global Trade, Economy & Tariffs', 'RBI MPC / Fed', 'Central bankers shifted from an accommodative to a neutral stance.', 'केंद्रीय बैंक लचीले रुख से तटस्थ मौद्रिक रुख की ओर बढ़े।'],
    ['Twin deficit', 'ट्विन डेफ़िसिट', 'दोहरा घाटा (राजकोषीय घाटा + चालू खाता घाटा)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'Mint / Economist', 'Service exports cushioned India against twin deficit risks.', 'सेवा निर्यातों ने भारत को दोहरे घाटे के जोख़िम से बचाया।'],
    ['Forex reserve', 'फ़ॉरेक्स रिज़र्व', 'विदेशी मुद्रा भंडार', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'RBI / Economic Times', 'Strong forex reserves stabilize exchange rate swings.', 'मज़बूत विदेशी मुद्रा भंडार विनिमय दर के उतार-चढ़ाव को स्थिर रखता है।'],
    ['Demonetisation', 'डिमॉनेटाइज़ेशन', 'विमुद्रीकरण / पुराने नोटों को चलन से बाहर करना', 'Noun', 'The Hindu & Indian Editorial (2016–2026)', 'India Economy 2016–2024', 'Digital transactions surged rapidly in the years after demonetisation.', 'विमुद्रीकरण के बाद के वर्षों में डिजिटल लेनदेन तेज़ी से बढ़ा।'],
    ['Formalization', 'फ़ॉर्मलाइज़ेशन', 'असंगठित क्षेत्र का औपचारिक पंजीकृत अर्थव्यवस्था में आना', 'Noun', 'The Hindu & Indian Editorial (2016–2026)', 'Mint / Economic Survey', 'GST registration drove gradual formalization of small enterprises.', 'जीएसटी पंजीकरण ने छोटे उद्यमों के औपचारिकीकरण को बढ़ावा दिया।'],
    ['FinTech', 'फ़िनटेक', 'वित्तीय प्रौद्योगिकी (डिजिटल बैंकिंग, यूपीआई आदि)', 'Noun', 'AI, Digital & Media Buzzwords (2016–2026)', 'Mint / FT', 'Indian FinTech platforms lead globally in real-time payments.', 'भारतीय फ़िनटेक मंच त्वरित भुगतान में विश्व स्तर पर अग्रणी हैं।'],
    ['Unicorn', 'यूनिकॉर्न', '1 बिलियन डॉलर से अधिक मूल्य वाला स्टार्टअप', 'Noun', 'Global Trade, Economy & Tariffs', 'ET / WSJ Startup News', 'Deep-tech startups joined India’s expanding unicorn club.', 'डीप-टेक स्टार्टअप्स भारत के बढ़ते यूनिकॉर्न समूह में शामिल हुए।'],

    // 4. High-Frequency Indian / US / UK Editorial Verbs, Adjectives & Nouns (2016–2026)
    ['Undermine', 'अंडरमाइन', 'कमज़ोर करना / भीतर से खोखला करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / NYT / BBC', 'Rushing verification can undermine public trust in science.', 'जाँच में जल्दबाज़ी विज्ञान पर जनता के भरोसे को कमज़ोर कर सकती है।'],
    ['Encumber', 'एनकम्बर', 'बोझ डालना / अवरुद्ध करना / बाधित करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Economist / Hindu', 'Excessive paperwork continues to encumber small exporters.', 'अत्यधिक काग़ज़ी कार्रवाई छोटे निर्यातकों पर बोझ डालती है।'],
    ['Precedent', 'प्रेसिडेंट', 'नज़ीर / पूर्व उदाहरण / मिसाल', 'Noun', 'The Hindu & Indian Editorial (2016–2026)', 'SC / Guardian / NYT', 'The landmark ruling set a clear constitutional precedent.', 'ऐतिहासिक फ़ैसले ने एक स्पष्ट संवैधानिक नज़ीर पेश की।'],
    ['Impasse', 'इम्पास', 'गतिरोध / बंद गली (जहाँ समझौता आगे न बढ़े)', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / BBC', 'Mediators offered a fresh formula to end the trade impasse.', 'मध्यस्थों ने व्यापारिक गतिरोध समाप्त करने का नया सूत्र पेश किया।'],
    ['Vulnerable', 'वल्नरेबल', 'असुरक्षित / संवेदनशील / आहत होने योग्य', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu / UN', 'Heat action plans prioritize vulnerable outdoor workers.', 'ग्रीष्म कार्य योजनाएँ असुरक्षित खुले कामगारों को प्राथमिकता देती हैं।'],
    ['Erode', 'इरोड', 'क्षरण करना / धीरे-धीरे कम होना (भरोसा / मिट्टी)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'FT / The Hindu', 'Persistent inflation erodes household savings over time.', 'लगातार महंगाई समय के साथ घरेलू बचत का क्षरण करती है।'],
    ['Curb', 'कर्ब', 'रोक लगाना / अंकुश लगाना / नियंत्रण', 'Verb / Noun', 'Editorial Power Words (IN/US/UK)', 'BBC / Indian Express', 'Cities enforced odd-even rules to curb winter smog.', 'सर्दियों का धुआँ रोकने के लिए शहरों ने कड़े नियम लागू किए।'],
    ['Alleviate', 'अलीविएट', 'कम करना / राहत पहुँचाना (कष्ट या ग़रीबी)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / UN', 'Direct cash transfers help alleviate rural distress.', 'प्रत्यक्ष नकद अंतरण ग्रामीण संकट कम करने में मदद करता है।'],
    ['Assuage', 'अस्वेज', 'शांत करना / चिंता कम करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Economist / Hindu', 'Clear bank liquidity assurances helped assuage depositors.', 'बैंक नकदी के स्पष्ट आश्वासनों ने जमाकर्ताओं की चिंता शांत की।'],
    ['Augment', 'ऑग्मेंट', 'बढ़ाना / वृद्धि करना / सशक्त बनाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'India Budget / Tech', 'Rooftop solar will augment daytime power supply.', 'छत पर सौर ऊर्जा दिन की बिजली आपूर्ति को बढ़ाएगी।'],
    ['Circumvent', 'सर्कमवेंट', 'दरकिनार करना / क़ानून से बच निकलना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'WSJ / Express', 'Compliance audits prevent firms from circumventing safety rules.', 'अनुपालन ऑडिट कंपनियों को सुरक्षा नियम दरकिनार करने से रोकते हैं।'],
    ['Contravene', 'कॉन्ट्रवीन', 'उल्लंघन करना (क़ानून या संधि का)', 'Verb', 'The Hindu & Indian Editorial (2016–2026)', 'SC / UK Law', 'Unauthorized data sharing contravenes citizen privacy statutes.', 'अनधिकृत डेटा साझाकरण नागरिक गोपनीयता क़ानूनों का उल्लंघन करता है।'],
    ['Curtail', 'करटेल', 'कटौती करना / सीमित करना / घटाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'Regulators moved to curtail excessive speculative trading.', 'नियामकों ने अत्यधिक सट्टा कारोबार को सीमित करने के क़दम उठाए।'],
    ['Daunting', 'डॉन्टिंग', 'चुनौतीपूर्ण / हतोत्साहित करने वाला कठिन कार्य', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / Indian Express', 'Cleaning urban rivers remains a daunting civic task.', 'शहरी नदियों की सफ़ाई एक कठिन नागरिक चुनौती बनी हुई है।'],
    ['Deleterious', 'डेलिटीरियस', 'हानिकारक / स्वास्थ्य या समाज को नुक़सानदेह', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu Editorial', 'Untreated effluents have deleterious effects on soil fertility.', 'अनुपचारित औद्योगिक कचरे का मिट्टी की उर्वरता पर हानिकारक प्रभाव पड़ता है।'],
    ['Detrimental', 'डेट्रिमेंटल', 'हानिकारक / अहितकर', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / Express', 'Late-night screen glare is detrimental to sleep quality.', 'देर रात स्क्रीन की चमक नींद की गुणवत्ता के लिए हानिकारक है।'],
    ['Derail', 'डिरेल', 'पटरी से उतारना / योजना बिगाड़ना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Reuters / Hindu', 'Port strikes threatened to derail festival retail deliveries.', 'बंदरगाह हड़तालों ने त्योहारी खुदरा आपूर्ति को बाधित करने की आशंका पैदा की।'],
    ['Dispel', 'डिस्पेल', 'दूर करना (भ्रम, डर या अफ़वाह)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / PIB', 'Official clarifications helped dispel market panic.', 'आधिकारिक स्पष्टीकरणों ने बाज़ार के डर को दूर करने में मदद की।'],
    ['Dwindle', 'ड्विंडल', 'कम होते जाना / घटकर क्षीण होना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Guardian / NYT', 'Summer heatwaves caused reservoir levels to dwindle sharply.', 'गर्मी की लू से जलाशयों का जल स्तर तेज़ी से घट गया।'],
    ['Elucidate', 'इलूसिडेट', 'स्पष्ट करना / उदाहरण सहित समझाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'SSC / UPSC / Hindu', 'Charts elucidate complex constitutional provisions quickly.', 'चार्ट जटिल संवैधानिक प्रावधानों को शीघ्र स्पष्ट कर देते हैं।'],
    ['Embolden', 'एम्बोल्डन', 'साहस बढ़ाना / हौसला देना (कभी-कभी ग़लत काम को भी)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'NYT / Guardian', 'Lenient penalties can embolden cyber fraudsters.', 'नरम दंड साइबर ठगों का दुस्साहस बढ़ा सकते हैं।'],
    ['Engender', 'एनजेंडर', 'जन्म देना / उत्पन्न करना (विश्वास या विवाद)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Economist', 'Open hearings engender greater public confidence.', 'खुली सुनवाई जनता में अधिक विश्वास पैदा करती है।'],
    ['Entrench', 'एंट्रेंच', 'जड़ जमाना / मज़बूती से स्थापित करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'FT / Express', 'Digital networks help entrench cashless habits.', 'डिजिटल नेटवर्क नकदी-रहित आदतों को मज़बूती से स्थापित करते हैं।'],
    ['Eradicate', 'इरैडिकेट', 'जड़ से समाप्त करना / उन्मूलन करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'WHO / India Health', 'Community drives aim to eradicate preventable illnesses.', 'सामुदायिक अभियानों का लक्ष्य रोके जा सकने वाले रोगों का उन्मूलन है।'],
    ['Espouse', 'इस्पाउज़', 'समर्थन करना / किसी सिद्धांत को अपनाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Atlantic', 'Universities espouse free scientific inquiry.', 'विश्वविद्यालय स्वतंत्र वैज्ञानिक जिज्ञासा का समर्थन करते हैं।'],
    ['Exonerate', 'एग्ज़ॉनरेट', 'दोषमुक्त करना / आरोप से बरी करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'India / US Courts', 'Fresh forensic proof served to exonerate the accused.', 'ताज़ा फ़ोरेंसिक प्रमाण ने आरोपी को दोषमुक्त कर दिया।'],
    ['Expedite', 'एक्सपेडाइट', 'शीघ्र पूरा करना / गति तेज़ करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Governance', 'Fast-track courts expedite commercial contract disputes.', 'फ़ास्ट-ट्रैक अदालतें वाणिज्यिक विवादों का निपटारा तेज़ करती हैं।'],
    ['Flout', 'फ़्लाउट', 'खुलकर उल्लंघन करना / नियम की अवहेलना करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Indian Express / BBC', 'Fines target factories that flout river pollution norms.', 'जुर्माने उन कारख़ानों पर लगते हैं जो नदी प्रदूषण नियमों का उल्लंघन करते हैं।'],
    ['Formidable', 'फ़ॉर्मिडेबल', 'अजेय / अत्यंत शक्तिशाली / कठिन', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / BBC', 'Infrastructure gaps remain a formidable barrier for remote islands.', 'बुनियादी ढाँचे की कमी दूरस्थ द्वीपों के लिए बड़ी चुनौती है।'],
    ['Foster', 'फ़ॉस्टर', 'बढ़ावा देना / पोषण करना / प्रोत्साहित करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / OECD', 'Hackathons foster practical engineering innovation.', 'हैकाथॉन व्यावहारिक इंजीनियरिंग नवाचार को बढ़ावा देते हैं।'],
    ['Fruition', 'फ़्रूइशन', 'फलीभूत होना / साकार रूप लेना', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu Editorial', 'Years of space research came to fruition with Chandrayaan-3.', 'वर्षों का अंतरिक्ष शोध चंद्रयान-3 के साथ साकार हुआ।'],
    ['Futile', 'फ़्यूटाइल', 'व्यर्थ / निरर्थक / बेकार', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'Ignoring scientific evidence is ultimately a futile exercise.', 'वैज्ञानिक प्रमाणों की अनदेखी अंततः व्यर्थ प्रयास है।'],
    ['Garner', 'गार्नर', 'इकट्ठा करना / प्राप्त करना (समर्थन या प्रशंसा)', 'Verb', 'Editorial Power Words (IN/US/UK)', 'NYT / Indian Express', 'The multilingual portal began to garner praise from teachers.', 'बहुभाषी पोर्टल को शिक्षकों से प्रशंसा मिलने लगी।'],
    ['Grapple', 'ग्रैपल', 'जूझना / समस्या से निपटना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'BBC / NYT / Mint', 'Megacities grapple with commuter congestion daily.', 'महानगर रोज़ाना यातायात भीड़भाड़ से जूझते हैं।'],
    ['Harbinger', 'हार्बिंगर', 'अग्रदूत / किसी आगामी बदलाव का पूर्व संकेत', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Atlantic', 'Early monsoon showers are a welcome harbinger of harvest.', 'समय पर मानसूनी बौछारें अच्छी फ़सल का शुभ संकेत हैं।'],
    ['Imperative', 'इम्पैरेटिव', 'अनिवार्य / अत्यावश्यक / आज्ञार्थक', 'Adjective / Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Economist', 'Teacher training is an urgent policy imperative.', 'शिक्षक प्रशिक्षण एक अत्यावश्यक नीतिगत ज़रूरत है।'],
    ['Impede', 'इम्पीड', 'बाधा डालना / गति धीमी करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'FT / Express', 'Outdated customs portals can impede perishable exports.', 'पुराने कस्टम पोर्टल जल्दी ख़राब होने वाले निर्यात में बाधा डाल सकते हैं।'],
    ['Inadvertent', 'इनऐडवर्टेंट', 'अनजाने में हुआ / असावधानीवश', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / The Hindu', 'An inadvertent coding bug delayed morning ticket bookings.', 'अनजाने में हुई कोडिंग त्रुटि ने सुबह की टिकट बुकिंग में देरी की।'],
    ['Incessant', 'इनसेसेंट', 'निरंतर / लगातार / बिना रुके', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Weather', 'Incessant hill rains triggered highway landslides.', 'लगातार पहाड़ी बारिश ने राजमार्ग भूस्खलन को जन्म दिया।'],
    ['Indispensable', 'इंडिस्पेंसेबल', 'अपरिहार्य / जिसके बिना काम न चले', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / UPSC', 'Reading daily editorials is indispensable for strong writing.', 'प्रभावशाली लेखन के लिए रोज़ाना संपादकीय पढ़ना अपरिहार्य है।'],
    ['Inevitable', 'इनएविटेबल', 'अपरिहार्य / अटल / अवश्यंभावी', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / BBC', 'Clean grid storage makes solar transition inevitable.', 'स्वच्छ ग्रिड भंडारण सौर बदलाव को अपरिहार्य बना देता है।'],
    ['Insidious', 'इनसिडियस', 'चुपचाप नुक़सान पहुँचाने वाला / कपटपूर्ण', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / Hindu Health', 'Fake medical claims pose an insidious risk to families.', 'फ़र्ज़ी चिकित्सा दावे परिवारों के लिए चुपचाप गंभीर ख़तरा पैदा करते हैं।'],
    ['Juxtapose', 'जक्स्टापोज़', 'तुलना हेतु दो चीज़ों को पास-पास रखना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Guardian / Reviews', 'The report juxtaposed rural clinic shortages with urban spending.', 'रिपोर्ट ने ग्रामीण क्लीनिक कमी और शहरी ख़र्च को आमने-सामने रखा।'],
    ['Laudable', 'लॉडेबल', 'प्रशंसनीय / सराहनीय', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu Editorial', 'Zero-fee community libraries are a laudable civic step.', 'निःशुल्क सामुदायिक पुस्तकालय एक सराहनीय नागरिक पहल है।'],
    ['Meticulous', 'मेटिक्युलस', 'अति सावधान / सूक्ष्मता से भरा / बारीक़', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'WSJ / UPSC', 'Meticulous proofreading catches subtle tense mismatches.', 'सावधानीपूर्वक प्रूफ़रीडिंग सूक्ष्म काल-दोष पकड़ लेती है।'],
    ['Moribund', 'मॉरिबंड', 'मरणासन्न / पतन के कगार पर / निष्क्रिय', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / Express', 'Targeted credit revived moribund village handicrafts.', 'लक्षित ऋण ने लुप्तप्राय ग्राम हस्तशिल्प को पुनर्जीवित किया।'],
    ['Multifaceted', 'मल्टीफ़ैसेटेड', 'बहुआयामी / कई पहलुओं वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Express', 'Air quality requires a multifaceted regional action plan.', 'वायु गुणवत्ता सुधार के लिए बहुआयामी क्षेत्रीय कार्ययोजना आवश्यक है।'],
    ['Myriad', 'मिरियड', 'असंख्य / अनगिनत / विविध', 'Adjective / Noun', 'Editorial Power Words (IN/US/UK)', 'NYT / Guardian', 'Learners face myriad choices among digital courses today.', 'छात्रों के सामने आज डिजिटल पाठ्यक्रमों के असंख्य विकल्प हैं।'],
    ['Nuanced', 'न्यूआंस्ड', 'सूक्ष्म / बारीक़ अंतर समझने वाला / संतुलित', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Atlantic / Hindu', 'Complex geopolitics demands nuanced analysis over slogans.', 'जटिल भू-राजनीति नारों की बजाय संतुलित सूक्ष्म विश्लेषण माँगती है।'],
    ['Ominous', 'ऑमिनस', 'अशुभ / आने वाले संकट का संकेत देने वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / Guardian', 'Dark monsoon clouds carried an ominous warning for riverbanks.', 'काले मानसूनी बादल नदी किनारों के लिए संकट का संकेत लाए।'],
    ['Overreach', 'ओवररीच', 'अधिकार क्षेत्र से बाहर जाकर हस्तक्षेप करना', 'Noun / Verb', 'Editorial Power Words (IN/US/UK)', 'Indian Express / SCOTUS', 'Judges cautioned against administrative overreach in local rules.', 'न्यायाधीशों ने स्थानीय नियमों में प्रशासनिक अतिक्रमण से आगाह किया।'],
    ['Palpable', 'पैल्पेबल', 'स्पष्ट महसूस होने योग्य / प्रत्यक्ष', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / The Hindu', 'Relief was palpable across coastal towns as the cyclone weakened.', 'चक्रवात कमज़ोर पड़ने पर तटीय कस्बों में स्पष्ट राहत दिखी।'],
    ['Paramount', 'पैरामाउंट', 'सर्वोपरि / सबसे महत्वपूर्ण', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Supreme Court / News', 'Passenger safety remains of paramount importance in rail policy.', 'रेल नीति में यात्री सुरक्षा सर्वोपरि महत्व रखती है।'],
    ['Paucity', 'पॉसिटी', 'कमी / अभाव / न्यूनता', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu Editorial', 'A paucity of soil data hampered early crop insurance.', 'मृदा आँकड़ों के अभाव ने प्रारंभिक फ़सल बीमा को प्रभावित किया।'],
    ['Perilous', 'पेरिलस', 'जोख़िम भरा / ख़तरनाक', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / Guardian', 'Deforestation makes mountain roads perilous in heavy rain.', 'वनों की कटाई भारी बारिश में पहाड़ी सड़कों को ख़तरनाक बनाती है।'],
    ['Pervasive', 'परवेसिव', 'व्यापक / हर तरफ़ फैला हुआ', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / Hindu', 'Algorithmic recommendations have become pervasive online.', 'एल्गोरिदमिक सुझाव ऑनलाइन हर जगह फैल चुके हैं।'],
    ['Plausible', 'प्लॉज़िबल', 'तर्कसंगत / संभावित / विश्वसनीय', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'WSJ / BBC', 'Analysts offered a plausible explanation for rising wheat yields.', 'विश्लेषकों ने बढ़ते गेहूँ उत्पादन की तर्कसंगत व्याख्या दी।'],
    ['Precarious', 'प्रिकेरियस', 'अस्थिर / अनिश्चित / नाज़ुक स्थिति में', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'Gig riders often work under precarious income schedules.', 'गिग डिलीवरी कर्मी अक्सर अनिश्चित आय व्यवस्था में काम करते हैं।'],
    ['Predicament', 'प्रिडिकामेंट', 'दुविधा / कठिन स्थिति / संकट', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Indian Express / BBC', 'Exporters explained their predicament amid Red Sea delays.', 'निर्यातकों ने लाल सागर की देरी के बीच अपनी कठिन स्थिति बताई।'],
    ['Probity', 'प्रॉबिटी', 'ईमानदारी / सत्यनिष्ठा / चरित्र की शुद्धता', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / UPSC', 'Public procurement demands financial probity at every step.', 'सरकारी ख़रीद में हर क़दम पर वित्तीय सत्यनिष्ठा आवश्यक है।'],
    ['Protracted', 'प्रोट्रैक्टेड', 'लंबा खिंचा हुआ / दीर्घकालिक', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / The Hindu', 'Protracted boundary talks finally produced concrete maps.', 'लंबी खिंची सीमा वार्ताओं से अंततः ठोस मानचित्र तैयार हुए।'],
    ['Quandary', 'क्वांडरी', 'असमंजस / उलझन / कठिन निर्णय स्थिति', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Mint / Atlantic', 'Homebuyers faced a quandary over fixed versus floating rates.', 'गृह ख़रीदार स्थिर बनाम परिवर्तनशील ब्याज दर की उलझन में थे।'],
    ['Rampant', 'रैम्पेंट', 'बेकाबू / व्यापक रूप से फैला हुआ', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / BBC', 'Regulators cracked down on rampant loan-app harassment.', 'नियामकों ने बेकाबू लोन-ऐप उत्पीड़न पर सख़्त कार्रवाई की।'],
    ['Reconcile', 'रेकन्साइल', 'मेल-मिलाप कराना / तालमेल बिठाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Economist / Hindu', 'Policy aims to reconcile industrial speed with forest protection.', 'नीति का लक्ष्य औद्योगिक गति और वन संरक्षण में तालमेल बिठाना है।'],
    ['Repercussion', 'रिपर्कशन', 'दूरगामी प्रभाव / प्रतिक्रिया / दुष्परिणाम', 'Noun', 'Editorial Power Words (IN/US/UK)', 'FT / Express', 'Data leaks carry severe reputational repercussions.', 'डेटा लीक के साख पर गंभीर दूरगामी प्रभाव पड़ते हैं।'],
    ['Rescind', 'रिसिंड', 'रद्द करना / आदेश वापस लेना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'NYT / India Polity', 'The university agreed to rescind the unpopular circular.', 'विश्वविद्यालय अलोकप्रिय परिपत्र को वापस लेने पर सहमत हुआ।'],
    ['Reverberate', 'रिवर्बरेट', 'गूँजना / दूर तक असर दिखाई देना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'BBC / WSJ', 'US rate decisions reverberate across Asian bond markets.', 'अमेरिकी ब्याज दर फ़ैसलों की गूँज एशियाई बॉन्ड बाज़ारों में दिखती है।'],
    ['Robust', 'रोबस्ट', 'मज़बूत / सुदृढ़ / सशक्त', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Mint', 'Robust tax revenues supported rural road construction.', 'मज़बूत कर राजस्व ने ग्रामीण सड़क निर्माण को सहारा दिया।'],
    ['Salient', 'सेलियंट', 'प्रमुख / मुख्य / उल्लेखनीय', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'UPSC / The Hindu', 'Read the salient features of the new education policy.', 'नई शिक्षा नीति की प्रमुख विशेषताएँ पढ़ें।'],
    ['Sanguine', 'सैंग्विन', 'आशावादी / सकारात्मक उम्मीद वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'FT / Economist', 'Tourism boards remained sanguine despite off-season rains.', 'ऑफ़-सीज़न बारिश के बावजूद पर्यटन बोर्ड आशावादी बने रहे।'],
    ['Seismic', 'साइज़्मिक', 'अत्यंत बड़ा / भूकंपीय (उथल-पुथल लाने वाला बदलाव)', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / Tech Press', 'Generative AI triggered a seismic shift in software workflows.', 'जेनरेटिव एआई ने सॉफ़्टवेयर कार्यप्रणाली में बहुत बड़ा बदलाव ला दिया।'],
    ['Sporadic', 'स्पोरैडिक', 'छिटपुट / कभी-कभार होने वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / Indian Express', 'Forecasters predicted sporadic afternoon showers this week.', 'मौसम विभाग ने इस सप्ताह दोपहर में छिटपुट बौछारों का अनुमान जताया।'],
    ['Staunch', 'स्टॉन्च', 'कट्टर / दृढ़ समर्थक / निष्ठावान', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'She has been a staunch advocate of girls’ STEM education.', 'वह बालिकाओं की विज्ञान-प्रौद्योगिकी शिक्षा की दृढ़ समर्थक रही हैं।'],
    ['Stipulate', 'स्टिप्युलेट', 'शर्त तय करना / स्पष्ट प्रावधान रखना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Law / Mint', 'Contracts stipulate strict delivery timelines.', 'अनुबंध सख़्त आपूर्ति समय-सीमा की शर्त तय करते हैं।'],
    ['Substantiate', 'सबस्टैंशिएट', 'सबूतों से सिद्ध करना / प्रमाणित करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Washington Post / Hindu', 'Auditors must substantiate every anomaly with receipts.', 'लेखा परीक्षकों को हर विसंगति को रसीदों से प्रमाणित करना होता है।'],
    ['Supersede', 'सुपरसीड', 'स्थान लेना / पुराने नियम को निरस्त कर नया लागू करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Law', 'Digital criminal codes supersede colonial-era provisions.', 'डिजिटल आपराधिक संहिताएँ औपनिवेशिक युग के प्रावधानों का स्थान लेती हैं।'],
    ['Susceptible', 'ससेप्टिबल', 'अति संवेदनशील / प्रभावित होने योग्य', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'WHO / BBC', 'Coastal deltas are highly susceptible to storm surges.', 'तटीय डेल्टा समुद्री तूफ़ानी लहरों के प्रति अति संवेदनशील हैं।'],
    ['Tantamount', 'टैंटामाउंट', 'के बराबर / के समतुल्य (प्रभाव में)', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Guardian', 'Silencing dissent is tantamount to weakening accountability.', 'असहमति दबाना जवाबदेही कमज़ोर करने के बराबर है।'],
    ['Tenacious', 'टेनेशियस', 'दृढ़ / अडिग / हार न मानने वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / Sports', 'Tenacious investigative reporting uncovered the pension fraud.', 'अडिग खोजी पत्रकारिता ने पेंशन धोखाधड़ी उजागर की।'],
    ['Tenuous', 'टेन्युअस', 'कमज़ोर / क्षीण / धुँधला (संबंध या तर्क)', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / Hindu', 'The defence cited a tenuous link between the two events.', 'बचाव पक्ष ने दोनों घटनाओं के बीच कमज़ोर कड़ी का हवाला दिया।'],
    ['Thwart', 'थ्वॉर्ट', 'विफल करना / नाकाम बनाना / रोकना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'BBC / Reuters', 'Multi-factor authentication helped thwart phishing attacks.', 'मल्टी-फ़ैक्टर प्रमाणीकरण ने फ़िशिंग हमलों को नाकाम किया।'],
    ['Trajectory', 'ट्रैजेक्टरी', 'विकास पथ / दिशा / प्रक्षेपवक्र', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Mint / FT / ISRO', 'Quarterly indicators confirmed an upward growth trajectory.', 'तिमाही संकेतकों ने ऊपर जाती विकास दिशा की पुष्टि की।'],
    ['Turmoil', 'टर्मॉयल', 'अशांत स्थिति / उथल-पुथल / हंगामा', 'Noun', 'Editorial Power Words (IN/US/UK)', 'WSJ / The Hindu', 'Bond market turmoil eased after central bank intervention.', 'केंद्रीय बैंक के हस्तक्षेप के बाद बॉन्ड बाज़ार की उथल-पुथल शांत हुई।'],
    ['Unanimous', 'यूनैनिमस', 'सर्वसम्मत / एकमत', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'India / UN / SC', 'The five-judge bench delivered a unanimous verdict.', 'पाँच न्यायाधीशों की पीठ ने सर्वसम्मत फ़ैसला सुनाया।'],
    ['Underpin', 'अंडरपिन', 'नींव मज़बूत करना / आधार प्रदान करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'FT / The Hindu', 'Skilled teachers underpin every successful school reform.', 'कुशल शिक्षक हर सफल स्कूल सुधार की नींव मज़बूत करते हैं।'],
    ['Underscore', 'अंडरस्कोर', 'रेखांकित करना / महत्व पर बल देना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'NYT / Indian Express', 'Recent droughts underscore the urgency of rainwater harvesting.', 'हाल के सूखे ने वर्षा जल संचयन की तात्कालिकता को रेखांकित किया।'],
    ['Unravel', 'अनरैवल', 'बिखर जाना / जटिल रहस्य सुलझाना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'Investigators worked to unravel the shell-company network.', 'जाँचकर्ताओं ने शेल-कंपनी नेटवर्क की गुत्थी सुलझाने पर काम किया।'],
    ['Unwarranted', 'अनवॉरंटेड', 'अनावश्यक / अनुचित / निराधार', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'SC / BBC Editorial', 'The tribunal dismissed unwarranted regulatory penalties.', 'न्यायाधिकरण ने निराधार नियामक जुर्मानों को ख़ारिज कर दिया।'],
    ['Upheaval', 'अपहीवल', 'भारी उथल-पुथल / आमूल-चूल बदलाव', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Economist / Express', 'Tariff shifts brought sudden upheaval to container shipping.', 'शुल्क बदलावों ने कंटेनर जहाज़रानी में अचानक उथल-पुथल ला दी।'],
    ['Vehement', 'वीहिमेंट', 'प्रबल / उग्र / ज़ोरदार (विरोध या समर्थन)', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / WashPost', 'Consumer groups voiced vehement opposition to hidden fees.', 'उपभोक्ता समूहों ने छिपे शुल्कों का ज़ोरदार विरोध किया।'],
    ['Viable', 'वायबल', 'व्यावहारिक / सफल होने में सक्षम / टिकाऊ', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Mint / Guardian', 'Battery storage makes hybrid solar plants economically viable.', 'बैटरी भंडारण हाइब्रिड सौर संयंत्रों को आर्थिक रूप से व्यावहारिक बनाता है।'],
    ['Vigilant', 'विजिलेंट', 'सतर्क / चौकन्ना / सावधान', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'RBI / Cyber News', 'Users must stay vigilant against OTP-sharing scams.', 'उपयोगकर्ताओं को ओटीपी-साझाकरण ठगी के प्रति सतर्क रहना चाहिए।'],
    ['Vociferous', 'वॉसिफ़रस', 'मुखर / ज़ोरशोर से आवाज़ उठाने वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'The Hindu / BBC', 'Resident welfare groups were vociferous about park preservation.', 'निवासी कल्याण संघ पार्क संरक्षण को लेकर काफ़ी मुखर रहे।'],
    ['Wary', 'वेरी', 'सचेत / सावधान / संदिग्ध निगाह रखने वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'WSJ / Mint', 'Investors remained wary ahead of quarterly earnings reports.', 'तिमाही आय रिपोर्ट से पहले निवेशक सावधान रहे।'],
    ['Zealous', 'ज़ेलस', 'अति उत्साही / जोशीला / निष्ठावान', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Atlantic', 'Over-zealous enforcement can hurt honest small taxpayers.', 'अति-उत्साही प्रवर्तन ईमानदार छोटे करदाताओं को नुक़सान पहुँचा सकता है।']
  ];

  // Editorial Phrasal Verbs & Newspaper Idioms (2016–2026) -> added to Words, Phrases & Idioms!
  const EDITORIAL_10YR_PHRASAL_IDIOMS = [
    ['Water down', 'वॉटर डाउन', 'किसी क़ानून, प्रस्ताव या बयान को हल्का/कमज़ोर कर देना', 'The final draft watered down several environmental penalties.', 'अंतिम मसौदे ने कई पर्यावरणीय दंडों को कमज़ोर कर दिया।'],
    ['Rule out', 'रूल आउट', 'पूरी तरह नकारना / संभावना ख़ारिज करना', 'Officials did not rule out an emergency interest-rate cut.', 'अधिकारियों ने आपातकालीन ब्याज दर कटौती की संभावना ख़ारिज नहीं की।'],
    ['Fall back on', 'फ़ॉल बैक ऑन', 'आपात स्थिति में पुराने सहारे या विकल्प पर निर्भर होना', 'During droughts, villages fall back on community tanks.', 'सूखे के दौरान गाँव सामुदायिक तालाबों का सहारा लेते हैं।'],
    ['Step up', 'स्टेप अप', 'प्रयास, गति या निगरानी तेज़ करना / बढ़ाना', 'Port authorities stepped up inspections ahead of the monsoon.', 'मानसून से पहले बंदरगाह अधिकारियों ने जाँच तेज़ कर दी।'],
    ['Clamp down on', 'क्लैम्प डाउन ऑन', 'अवैध काम पर सख़्त अंकुश या कार्रवाई करना', 'Cyber cells clamped down on fake loan mobile apps.', 'साइबर प्रकोष्ठ ने फ़र्ज़ी ऋण मोबाइल ऐप्स पर सख़्त शिकंजा कसा।'],
    ['Backpedal on', 'बैकपेडल ऑन', 'पहले किए गए वादे या नीति से पीछे हटना / पलटना', 'Facing backlash, the board backpedalled on fee hikes.', 'विरोध देखते हुए बोर्ड शुल्क वृद्धि के फ़ैसले से पीछे हट गया।'],
    ['Taper off', 'टेपर ऑफ़', 'धीरे-धीरे कम होना या बंद होना', 'Post-festival retail demand began to taper off in January.', 'त्योहारों के बाद खुदरा माँग जनवरी में धीरे-धीरे कम होने लगी।'],
    ['Lay out', 'ले आउट', 'योजना या नीति को स्पष्ट रूप से सामने रखना', 'The finance bill laid out clear targets for clean transit.', 'वित्त विधेयक ने स्वच्छ परिवहन के स्पष्ट लक्ष्य सामने रखे।'],
    ['Spell out', 'स्पेल आउट', 'विस्तार और स्पष्टता से नियम समझाना', 'The guideline spells out user rights for data deletion.', 'दिशानिर्देश डेटा हटाने के उपयोगकर्ता अधिकारों को स्पष्ट रूप से बताता है।'],
    ['Iron out', 'आयरन आउट', 'छोटी-मोटी बाधाएँ या मतभेद सुलझा लेना', 'Negotiators met to iron out technical tariff differences.', 'वार्ताकारों ने तकनीकी शुल्क मतभेद सुलझाने के लिए बैठक की।'],
    ['Zero in on', 'ज़ीरो इन ऑन', 'सटीक बिंदु पर ध्यान केंद्रित करना / निशाना साधना', 'Researchers zeroed in on battery thermal safety.', 'शोधकर्ताओं ने बैटरी थर्मल सुरक्षा पर सटीक ध्यान केंद्रित किया।'],
    ['Double down on', 'डबल डाउन ऑन', 'किसी रणनीति या दावे पर और अधिक ज़ोर देना', 'Manufacturers doubled down on domestic chip packaging.', 'निर्माताओं ने घरेलू चिप पैकेजिंग पर अपना ज़ोर और बढ़ा दिया।'],
    ['Pull the plug', 'पुल द प्लग', 'किसी परियोजना या धन सहायता को अचानक बंद कर देना', 'Investors pulled the plug on unprofitable delivery startups.', 'निवेशकों ने घाटे वाले डिलीवरी स्टार्टअप का समर्थन बंद कर दिया।'],
    ['Paper over the cracks', 'पेपर ओवर द क्रैक्स', 'गंभीर आंतरिक समस्याओं को ऊपर-ऊपर से छिपाना', 'Short-term loans merely paper over the cracks in civic budgets.', 'अल्पकालिक क़र्ज़ नगर बजट की गहरी खामियों को केवल ऊपर से ढँकते हैं।'],
    ['Break the deadlock', 'ब्रेक द डेडलॉक', 'लंबे गतिरोध को तोड़कर बातचीत आगे बढ़ाना', 'Neutral arbitrators helped break the protracted deadlock.', 'तटस्थ मध्यस्थों ने लंबे गतिरोध को तोड़ने में मदद की।'],
    ['Flattening the curve', 'फ़्लैटनिंग द कर्व', 'महामारी या संकट की तीव्र वृद्धि को धीमा कर स्थिर करना', 'Early vaccinations proved vital for flattening the curve.', 'शुरुआती टीकाकरण संक्रमण की तेज़ लहर को धीमा करने में महत्वपूर्ण रहा।'],
    ['Under the scanner', 'अंडर द स्कैनर', 'कड़ी जाँच या निगरानी के दायरे में होना', 'Shell companies came under the scanner of tax auditors.', 'शेल कंपनियाँ कर लेखा परीक्षकों की कड़ी जाँच के दायरे में आ गईं।'],
    ['In the pipeline', 'इन द पाइपलाइन', 'तैयारी में / आने वाले समय में लागू होने वाला', 'Six high-speed rail corridors are currently in the pipeline.', 'छह हाई-स्पीड रेल गलियारे अभी तैयारी के चरण में हैं।'],
    ['Toe the line', 'टो द लाइन', 'नियम या नेतृत्व की नीति का सख़्ती से पालन करना', 'Subsidiaries must toe the line on environmental standards.', 'सहायक कंपनियों को पर्यावरणीय मानकों का सख़्ती से पालन करना होगा।'],
    ['Out of the woods', 'आउट ऑफ़ द वुड्स', 'ख़तरे या कठिन संकट से पूरी तरह बाहर निकल आना', 'Economists cautioned that global trade is not yet out of the woods.', 'अर्थशास्त्रियों ने चेताया कि वैश्विक व्यापार अभी संकट से पूरी तरह बाहर नहीं है।']
  ];

  const EXTRA_10YR_FRAMES = [
    ['Indian Editorial (The Hindu / Express 2016–2026)', 'A decade of Indian editorials examined', 'अ डेकेड ऑफ़ इंडियन एडिटोरियल्स एग्ज़ैमिन्ड', 'दशक के भारतीय संपादकीयों ने इस विषय का विश्लेषण किया — '],
    ['US & UK Media (2016–2026)', 'Ten-year news archives frequently highlight', 'टेन-ईयर न्यूज़ आर्काइव्ज़ फ़्रीक्वेंटली हाइलाइट', 'दस वर्षीय समाचार अभिलेख अक्सर इसे प्रमुखता देते हैं — '],
    ['UPSC / SSC Editorial Bank (2016–2026)', 'In competitive essays, learn to apply', 'इन कॉम्पिटिटिव एसेज़, लर्न टू ऐप्लाई', 'प्रतियोगी निबंध लेखन में इसका प्रयोग सीखें — ']
  ];

  function expandNewspaper10Yr(vault) {
    if (!vault || !Array.isArray(vault.words)) return;

    const wordMap = new Map();
    vault.words.forEach((w) => {
      const k = String(w.word || '').toLowerCase().trim();
      if (k && !wordMap.has(k)) wordMap.set(k, w);
    });
    const phraseSeen = new Set((vault.phrases || []).map((p) => String(p.en || '').toLowerCase().trim()));
    const idiomSeen = new Set((vault.idioms || []).map((i) => String(i.en || '').toLowerCase().trim()));

    NEWSPAPER_10YR_VOCAB.forEach((row) => {
      const [word, pronHi, meaningHi, pos, cat, srcEra, exEn, exHi] = row;
      const low = word.toLowerCase().trim();
      const existing = wordMap.get(low);

      if (!existing) {
        const obj = {
          letter: word.charAt(0).toUpperCase(),
          word: word,
          pronHi: pronHi,
          meaningHi: meaningHi,
          roman: low,
          category: cat,
          pos: pos,
          flags: ['Newspaper & Editorial', 'Exam Essential', 'Formal / Academic'],
          usageEn: srcEra + ' • 10-Year Newspaper & Editorial Vocabulary (2016–2026)',
          exampleEn: exEn,
          exampleHi: exHi
        };
        vault.words.push(obj);
        wordMap.set(low, obj);
      } else {
        existing.flags = Array.isArray(existing.flags) ? existing.flags : [];
        if (!existing.flags.includes('Newspaper & Editorial')) existing.flags.push('Newspaper & Editorial');
        existing.topics = Array.isArray(existing.topics) ? existing.topics : [];
        if (cat && !existing.topics.includes(cat)) existing.topics.push(cat);
      }

      if (exEn && !phraseSeen.has(exEn.toLowerCase().trim())) {
        phraseSeen.add(exEn.toLowerCase().trim());
        vault.phrases.push({
          category: cat,
          en: exEn,
          pronHi: pronHi + ' — 10-वर्षीय संपादकीय',
          hi: exHi,
          roman: low
        });
      }

      for (let fi = 0; fi < EXTRA_10YR_FRAMES.length; fi += 1) {
        const fr = EXTRA_10YR_FRAMES[fi];
        const phrEn = fr[1] + ' "' + low + '"';
        const pKey = phrEn.toLowerCase();
        if (!phraseSeen.has(pKey)) {
          phraseSeen.add(pKey);
          vault.phrases.push({
            category: fr[0],
            en: phrEn,
            pronHi: fr[2] + ' ' + pronHi,
            hi: fr[3] + word + ' (' + meaningHi + ')',
            roman: low
          });
        }
      }
    });

    EDITORIAL_10YR_PHRASAL_IDIOMS.forEach((idRow) => {
      const [en, pronHi, meaningHi, exEn, exHi] = idRow;
      const k = en.toLowerCase().trim();
      if (!idiomSeen.has(k)) {
        idiomSeen.add(k);
        vault.idioms.push({
          en: en,
          pronHi: pronHi,
          meaningHi: meaningHi,
          roman: k,
          exampleEn: exEn,
          exampleHi: exHi
        });
      }
      if (!phraseSeen.has(k)) {
        phraseSeen.add(k);
        vault.phrases.push({
          category: 'Editorial Phrasal Verbs & Idioms (2016–2026)',
          en: en,
          pronHi: pronHi,
          hi: meaningHi,
          roman: k
        });
      }
      if (exEn && !phraseSeen.has(exEn.toLowerCase().trim())) {
        phraseSeen.add(exEn.toLowerCase().trim());
        vault.phrases.push({
          category: 'Editorial Phrasal Verbs & Idioms (2016–2026)',
          en: exEn,
          pronHi: pronHi + ' (प्रयोग)',
          hi: exHi,
          roman: k
        });
      }
    });
  }

  global.GrammarData.expandNewspaper10Yr = expandNewspaper10Yr;
})(window);
