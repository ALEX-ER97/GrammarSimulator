/* ==========================================================================
   GrammarSimulator Studio — Global & Indian Newspaper Vocabulary (2021–2026)
   Covers: The Hindu, Indian Express, Mint (India), NYT, Washington Post, WSJ (US),
   The Guardian, BBC, The Economist, Financial Times (UK), plus Oxford / Cambridge /
   Merriam-Webster Words of the Year (2021–2025), Editorial Idioms & News Phrases.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  // [word, pronHi, meaningHi, pos, subCategory, sourceRegion, exampleEn, exampleHi]
  const NEWSPAPER_VOCAB = [
    // 1. Indian Editorial: Governance, Polity & Parliament (The Hindu / Indian Express 2021–2026)
    ['Reining in', 'रेनिंग इन', 'लगाम लगाना / नियंत्रण में रखना', 'Phrasal Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India (The Hindu)', 'The RBI focused on reining in food inflation.', 'आरबीआई ने खाद्य महंगाई पर लगाम लगाने पर ध्यान दिया।'],
    ['Draconian', 'ड्रैकोनियन', 'अत्यंत कठोर / सख़्त (क़ानून)', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Editorial', 'Critics termed the emergency provision draconian.', 'आलोचकों ने इस आपातकालीन प्रावधान को अत्यंत कठोर बताया।'],
    ['Trenchant', 'ट्रेंचेंट', 'तीखा / प्रखर / असरदार', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India (The Hindu)', 'The editorial offered a trenchant critique of policy gaps.', 'संपादकीय ने नीतिगत कमियों की तीखी और सटीक समीक्षा की।'],
    ['Impetus', 'इम्पिटस', 'प्रोत्साहन / गति / बल', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India (Indian Express)', 'Public capex gave fresh impetus to rural manufacturing.', 'सरकारी पूँजीगत व्यय ने ग्रामीण निर्माण को नई गति दी।'],
    ['Status quo', 'स्टेटस क्वो', 'यथास्थिति / वर्तमान स्थिति', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India / Global Editorial', 'Both sides agreed to maintain the status quo along the border.', 'दोनों पक्ष सीमा पर यथास्थिति बनाए रखने पर सहमत हुए।'],
    ['Repeal', 'रिपील', 'निरस्त करना / क़ानून रद्द करना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India / US / UK News', 'Parliament voted to repeal the outdated statute.', 'संसद ने पुराने क़ानून को निरस्त करने के पक्ष में मतदान किया।'],
    ['Stymie', 'स्टाइमी', 'बाधा डालना / अटकाना / रोकना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India (The Hindu)', 'Supply bottlenecks continue to stymie export targets.', 'आपूर्ति बाधाएँ निर्यात लक्ष्यों को अटका रही हैं।'],
    ['Mired', 'मायर्ड', 'उलझा हुआ / फँसा हुआ', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / US News', 'The infrastructure project remained mired in litigation.', 'बुनियादी ढाँचा परियोजना मुक़दमेबाज़ी में उलझी रही।'],
    ['Consensus', 'कॉन्सेंसस', 'आम सहमति / सर्वसम्मति', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India (Indian Express)', 'Federal reforms succeed best with broad state consensus.', 'संघीय सुधार राज्यों की व्यापक आम सहमति से सबसे सफल होते हैं।'],
    ['Accountability', 'अकाउंटेबिलिटी', 'जवाबदेही / उत्तरदायित्व', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK / US News', 'Social audits strengthen administrative accountability.', 'सामाजिक ऑडिट प्रशासनिक जवाबदेही को मज़बूत करते हैं।'],
    ['Envisage', 'एनविज़ेज', 'परिकल्पना करना / भविष्य में देखना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK News', 'The master plan envisages solar power for every district.', 'मास्टर प्लान हर ज़िले के लिए सौर ऊर्जा की परिकल्पना करता है।'],
    ['Bipartisan', 'बाइपार्टिज़न', 'द्विदलीय / दो प्रमुख दलों के समर्थन वाला', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'US / India News', 'The data privacy bill received rare bipartisan support.', 'डेटा गोपनीयता विधेयक को दुर्लभ द्विदलीय समर्थन मिला।'],
    ['Mendacious', 'मेंडेशियस', 'झूठा / मिथ्या / भ्रामक', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Editorial', 'Fact-checkers debunked the mendacious viral claim.', 'तथ्य-जाँचकर्ताओं ने झूठे वायरल दावे का खंडन किया।'],
    ['Incumbent', 'इनकम्बेंट', 'वर्तमान पदधारी / मौजूदा / अनिवार्य', 'Noun / Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / US Elections', 'It is incumbent upon regulators to safeguard consumers.', 'उपभोक्ताओं की रक्षा करना नियामकों का अनिवार्य दायित्व है।'],
    ['Collegium', 'कॉलेजियम', 'न्यायाधीश चयन मंडल', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India (The Hindu / Express)', 'The Supreme Court collegium recommended high court appointments.', 'सुप्रीम कोर्ट कॉलेजियम ने उच्च न्यायालय में नियुक्तियों की अनुशंसा की।'],
    ['Devolution', 'डेवोल्यूशन', 'अधिकारों व वित्त का विकेंद्रीकरण', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Governance', 'Fiscal devolution empowers local panchayats and municipalities.', 'वित्तीय विकेंद्रीकरण स्थानीय पंचायतों व निकायों को सशक्त बनाता है।'],
    ['Ordinance', 'ऑर्डिनेंस', 'अध्यादेश', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Polity', 'An ordinance requires legislative ratification within six weeks.', 'अध्यादेश को छह सप्ताह के भीतर विधायी मंज़ूरी ज़रूरी होती है।'],
    ['Delimitation', 'डीलिमिटेशन', 'परिसीमन (चुनाव क्षेत्र पुनर्गठन)', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Polity', 'Delimitation of constituencies follows census figures.', 'निर्वाचन क्षेत्रों का परिसीमन जनगणना के आँकड़ों के आधार पर होता है।'],
    ['Whistleblower', 'व्हिसलब्लोअर', 'भ्रष्टाचार उजागर करने वाला व्यक्ति', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / US / UK News', 'Strong whistleblower protection fosters institutional transparency.', 'मज़बूत व्हिसलब्लोअर संरक्षण संस्थानों में पारदर्शिता लाता है।'],
    ['Redressal', 'रिड्रेसल', 'निवारण / शिकायत समाधान', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Governance', 'Online portals speed up citizen grievance redressal.', 'ऑनलाइन पोर्टल नागरिक शिकायत निवारण को तेज़ करते हैं।'],
    ['Ombudsman', 'ऑम्बड्समैन', 'लोकपाल / शिकायत निवारण अधिकारी', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Banking', 'The banking ombudsman resolved digital payment complaints.', 'बैंकिंग लोकपाल ने डिजिटल भुगतान शिकायतों का समाधान किया।'],
    ['Promulgate', 'प्रॉमलगेट', 'प्रख्यापित करना / आधिकारिक रूप से लागू करना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India Law', 'The Governor can promulgate an ordinance during recess.', 'अवकाश काल में राज्यपाल अध्यादेश प्रख्यापित कर सकते हैं।'],
    ['Ratify', 'रैटिफ़ाई', 'अनुसमर्थन करना / औपचारिक मंज़ूरी देना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'Global Treaties', 'Over 190 nations ratified the global climate framework.', '190 से अधिक देशों ने वैश्विक जलवायु ढाँचे का अनुसमर्थन किया।'],
    ['Anti-defection', 'एंटी-डिफ़ेक्शन', 'दलबदल-रोधी', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India Polity', 'The Speaker hears petitions under the anti-defection law.', 'अध्यक्ष दलबदल-रोधी क़ानून के अंतर्गत याचिकाओं की सुनवाई करते हैं।'],

    // 2. Judiciary & Legal Editorial Words (2021–2026)
    ['Suo motu', 'सुओ मोटू', 'स्वतः संज्ञान (न्यायालय द्वारा)', 'Adverb / Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India Judiciary', 'The court took suo motu cognizance of clean air violations.', 'अदालत ने स्वच्छ वायु उल्लंघन पर स्वतः संज्ञान लिया।'],
    ['Scrutiny', 'स्क्रूटिनी', 'गहन जाँच / सूक्ष्म परीक्षण', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / US / UK News', 'AI hiring tools face strict regulatory scrutiny.', 'एआई भर्ती उपकरण सख़्त नियामक जाँच के दायरे में हैं।'],
    ['Arbitrary', 'आर्बिट्रेरी', 'मनमाना / विवेकहीन / आधारहीन', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / Global Law', 'Constitutional courts strike down arbitrary administrative orders.', 'संवैधानिक अदालतें मनमाने प्रशासनिक आदेशों को रद्द करती हैं।'],
    ['Scathing', 'स्केदिंग', 'तीखा / कठोर आलोचनापूर्ण', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Journalism', 'The bench issued scathing remarks on delayed investigations.', 'पीठ ने जाँच में देरी पर तीखी टिप्पणी की।'],
    ['Ambiguity', 'ऐम्बिक्विटी', 'अस्पष्टता / दोहरे अर्थ की गुंजाइश', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'Law & Grammar', 'Clear drafting eliminates legal ambiguity.', 'स्पष्ट लेखन क़ानूनी अस्पष्टता को समाप्त कर देता है।'],
    ['Prerogative', 'प्रिरॉगटिव', 'विशेषाधिकार / विशिष्ट अधिकार', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Law', 'Granting clemency is a constitutional prerogative.', 'क्षमादान देना एक संवैधानिक विशेषाधिकार है।'],
    ['Abrogation', 'ऐब्रोगेशन', 'निरस्तीकरण / रद्द करना', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Judiciary', 'Constitutional benches review the abrogation of special clauses.', 'संवैधानिक पीठ विशेष धाराओं के निरस्तीकरण की समीक्षा करती है।'],
    ['Jurisprudence', 'ज्यूरिस्प्रूडेंस', 'विधिशास्त्र / न्यायशास्त्र', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'Law / Judiciary', 'Environmental jurisprudence has expanded citizen rights.', 'पर्यावरणीय विधिशास्त्र ने नागरिक अधिकारों का विस्तार किया है।'],
    ['Vindicated', 'विंडिकेटेड', 'दोषमुक्त / सही साबित हुआ', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / US Media', 'Years later, the researchers stood fully vindicated.', 'वर्षों बाद शोधकर्ताओं का पक्ष पूरी तरह सही साबित हुआ।'],
    ['Ostensibly', 'ऑस्टेंसिबली', 'प्रत्यक्ष रूप से / ऊपर से देखने में', 'Adverb', 'The Hindu & Indian Editorial (2021–2026)', 'The Hindu / Economist', 'The tariff was ostensibly introduced for safety checks.', 'ऊपर से शुल्क सुरक्षा जाँच के नाम पर लगाया गया था।'],
    ['Cognizance', 'कॉग्निज़ेंस', 'संज्ञान / न्यायिक नोटिस', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Judiciary', 'The magistrate took cognizance of the charge sheet.', 'मजिस्ट्रेट ने आरोप-पत्र का संज्ञान लिया।'],
    ['Acquittal', 'अक्विटल', 'दोषमुक्ति / बरी होना', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India / US Courts', 'High courts upheld the acquittal due to weak evidence.', 'कमज़ोर सबूतों के कारण उच्च न्यायालय ने दोषमुक्ति बरकरार रखी।'],
    ['Quash', 'क्वॉश', 'रद्द करना / अमान्य घोषित करना', 'Verb', 'The Hindu & Indian Editorial (2021–2026)', 'India Judiciary', 'The court moved to quash the flawed notification.', 'न्यायालय ने त्रुटिपूर्ण अधिसूचना को रद्द कर दिया।'],
    ['Sub judice', 'सब जूडिस', 'न्यायाधीन / अदालत में विचाराधीन', 'Adjective', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Law', 'Lawmakers avoided commenting while the matter is sub judice.', 'मामला न्यायाधीन होने के कारण सांसदों ने टिप्पणी से परहेज़ किया।'],
    ['Recusal', 'रिक्यूज़ल', 'सुनवाई से स्वयं को अलग करना', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'India Judiciary', 'Judicial recusal prevents conflict of interest.', 'न्यायिक रिक्यूज़ल हितों के टकराव को रोकता है।'],
    ['Dissent', 'डिसेंट', 'असहमति / भिन्न मत', 'Noun / Verb', 'The Hindu & Indian Editorial (2021–2026)', 'Supreme Court News', 'A reasoned dissent often guides future constitutional law.', 'तर्कसंगत असहमति भविष्य के संवैधानिक क़ानून का मार्गदर्शन करती है।'],
    ['Injunction', 'इंजंक्शन', 'न्यायादेश / स्थगन आदेश', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'US / India Courts', 'The judge granted a temporary injunction against demolition.', 'न्यायाधीश ने तोड़फोड़ के विरुद्ध अस्थायी स्थगन आदेश दिया।'],
    ['Indictment', 'इंडाइटमेंट', 'अभियोग / औपचारिक आरोप-पत्र', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'US / UK Courts', 'The federal grand jury returned an indictment.', 'फ़ेडरल ग्रैंड जूरी ने औपचारिक अभियोग दायर किया।'],
    ['Extradition', 'एक्स्ट्राडिशन', 'प्रत्यर्पण (भगोड़े को सौंपना)', 'Noun', 'The Hindu & Indian Editorial (2021–2026)', 'UK / India Courts', 'Legal teams argued the extradition treaty conditions.', 'क़ानूनी दलों ने प्रत्यर्पण संधि की शर्तों पर बहस की।'],

    // 3. Global & Indian Economy, Inflation, Fed/RBI, Trade & Tariffs (WSJ / Economist / Mint / Hindu 2021–2026)
    ['Tariff', 'टैरिफ़', 'सीमा शुल्क / आयात शुल्क', 'Noun', 'Global Trade, Economy & Tariffs', 'WSJ / NYT / Mint', 'Retaliatory tariffs rattled global automotive stocks.', 'जवाबी आयात शुल्कों ने वैश्विक वाहन बाज़ार के शेयर हिला दिए।'],
    ['Protectionism', 'प्रोटेक्शनिज़्म', 'संरक्षणवाद (घरेलू उद्योग को विदेशी प्रतिस्पर्धा से बचाना)', 'Noun', 'Global Trade, Economy & Tariffs', 'The Economist / FT', 'Rising trade protectionism reshaped global export routes.', 'बढ़ते व्यापार संरक्षणवाद ने वैश्विक निर्यात मार्गों को बदल दिया।'],
    ['Geoeconomics', 'जियोइकॉनॉमिक्स', 'भू-अर्थशास्त्र (रणनीति के लिए आर्थिक शक्ति का उपयोग)', 'Noun', 'Global Trade, Economy & Tariffs', 'Financial Times / India', 'Semiconductor hubs sit at the heart of modern geoeconomics.', 'सेमीकंडक्टर केंद्र आधुनिक भू-अर्थशास्त्र के केंद्र में हैं।'],
    ['Fiscal deficit', 'फ़िस्कल डेफ़िसिट', 'राजकोषीय घाटा', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / Economic Times', 'Tax buoyancy helped narrow India’s fiscal deficit target.', 'कर संग्रह बढ़ने से भारत के राजकोषीय घाटे का लक्ष्य कम हुआ।'],
    ['Monetary tightening', 'मॉनेटरी टाइटनिंग', 'मौद्रिक सख़्ती (ब्याज दरें बढ़ाकर महंगाई रोकना)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'Fed / RBI / WSJ', 'Prolonged monetary tightening cooled excess consumer borrowing.', 'लगातार मौद्रिक सख़्ती ने अतिरिक्त उधारी को शांत किया।'],
    ['Quantitative easing', 'क्वांटिटेटिव ईज़िंग', 'मात्रात्मक सहजता (बाज़ार में नकदी बढ़ाना)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'FT / Economist', 'Central banks used quantitative easing during pandemic shocks.', 'केंद्रीय बैंकों ने महामारी के संकट में मात्रात्मक सहजता का सहारा लिया।'],
    ['Soft landing', 'सॉफ़्ट लैंडिंग', 'सॉफ़्ट लैंडिंग (बिना मंदी के महंगाई नियंत्रित करना)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'WSJ / BBC / NYT', 'Economists debated whether the Federal Reserve achieved a soft landing.', 'अर्थशास्त्रियों ने बहस की कि क्या फ़ेडरल रिज़र्व ने सॉफ़्ट लैंडिंग हासिल कर ली।'],
    ['Sticky inflation', 'स्टिकी इन्फ़्लेशन', 'ज़िद्दी / अड़ी हुई महंगाई (जो जल्दी कम न हो)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'FT / Mint / BBC', 'Sticky inflation in services delayed early interest rate cuts.', 'सेवा क्षेत्र की अड़ी हुई महंगाई ने ब्याज दर कटौती में देरी की।'],
    ['Stagflation', 'स्टैगफ़्लेशन', 'मुद्रास्फीतिजनित मंदी (धीमी वृद्धि + ऊँची महंगाई)', 'Noun', 'Global Trade, Economy & Tariffs', 'The Economist / WSJ', 'Oil supply shocks triggered fresh fears of global stagflation.', 'तेल आपूर्ति के झटकों से वैश्विक स्टैगफ़्लेशन की आशंका बढ़ी।'],
    ['Hawkish', 'हॉकिश', 'कठोर मौद्रिक रुख वाला (दरें ऊँची रखने के पक्ष में)', 'Adjective', 'Global Trade, Economy & Tariffs', 'RBI / Fed News', 'A hawkish central bank statement pushed bond yields higher.', 'केंद्रीय बैंक के कठोर रुख से बॉन्ड यील्ड बढ़ गई।'],
    ['Dovish', 'डविश', 'नरम मौद्रिक रुख वाला (दरें घटाने व विकास के पक्ष में)', 'Adjective', 'Global Trade, Economy & Tariffs', 'RBI / Fed News', 'Markets cheered the governor’s surprisingly dovish outlook.', 'बाज़ार ने गवर्नर के अपेक्षाकृत नरम रुख का स्वागत किया।'],
    ['Disinflation', 'डिसइन्फ़्लेशन', 'महंगाई बढ़ने की दर में कमी आना', 'Noun', 'Global Trade, Economy & Tariffs', 'The Economist / Mint', 'Gradual disinflation improved household purchasing power.', 'क्रमिक डिसइन्फ़्लेशन से परिवारों की क्रय शक्ति सुधरी।'],
    ['Shrinkflation', 'श्रिंकफ़्लेशन', 'दाम वही रखते हुए पैकेट की मात्रा घटाना', 'Noun', 'Global Trade, Economy & Tariffs', 'BBC / Guardian / Mint', 'Shoppers noticed shrinkflation across snacks and soaps.', 'ख़रीदारों ने स्नैक्स व साबुन के पैकेटों में श्रिंकफ़्लेशन महसूस किया।'],
    ['Greedflation', 'ग्रीडफ़्लेशन', 'मुनाफ़ा बढ़ाने के लिए कंपनियों द्वारा अनुचित मूल्य वृद्धि', 'Noun', 'Global Trade, Economy & Tariffs', 'Guardian / NYT', 'Regulators investigated whether greedflation drove grocery prices.', 'नियामकों ने जाँच की कि क्या किराना महंगाई के पीछे ग्रीडफ़्लेशन था।'],
    ['Supply chain resilience', 'सप्लाई चेन रेज़िलिएंस', 'आपूर्ति श्रृंखला की मज़बूती / लचीलापन', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'FT / Indian Express', 'Global manufacturers invested heavily in supply chain resilience.', 'वैश्विक कंपनियों ने आपूर्ति श्रृंखला की मज़बूती में बड़ा निवेश किया।'],
    ['Friend-shoring', 'फ़्रेंड-शोरिंग', 'मित्र देशों के साथ उत्पादन और आपूर्ति नेटवर्क जोड़ना', 'Noun', 'Global Trade, Economy & Tariffs', 'WSJ / Economist', 'Electronics firms adopted friend-shoring across India and ASEAN.', 'इलेक्ट्रॉनिक्स कंपनियों ने भारत और आसियान में फ़्रेंड-शोरिंग अपनाई।'],
    ['De-risking', 'डी-रिस्किंग', 'एकल देश पर निर्भरता का जोख़िम कम करना', 'Noun', 'Global Trade, Economy & Tariffs', 'FT / Guardian / India', 'European leaders stressed de-risking rather than complete decoupling.', 'यूरोपीय नेताओं ने पूर्ण अलगाव की बजाय डी-रिस्किंग पर ज़ोर दिया।'],
    ['Decoupling', 'डीकपलिंग', 'आर्थिक व व्यापारिक संबंधों को पूरी तरह अलग करना', 'Noun', 'Global Trade, Economy & Tariffs', 'WSJ / The Economist', 'Full tech decoupling between major economies raises global costs.', 'बड़ी अर्थव्यवस्थाओं के बीच पूर्ण तकनीकी अलगाव से लागत बढ़ती है।'],
    ['Industrial policy', 'इंडस्ट्रियल पॉलिसी', 'औद्योगिक नीति (उत्पादन प्रोत्साहन)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'NYT / FT / Mint', 'Production-linked incentives revived active industrial policy.', 'उत्पादन-आधारित प्रोत्साहन ने सक्रिय औद्योगिक नीति को पुनर्जीवित किया।'],
    ['Plummet', 'प्लमेट', 'तेज़ी से नीचे गिरना / धड़ाम होना', 'Verb', 'Global Trade, Economy & Tariffs', 'Global News Headlines', 'Tech valuations plummeted after stricter rate forecasts.', 'सख़्त ब्याज दर अनुमानों के बाद टेक मूल्यांकन तेज़ी से नीचे गिरे।'],
    ['Exacerbate', 'एग्ज़ैसर्बेट', 'और बदतर बनाना / समस्या बढ़ाना', 'Verb', 'Global Trade, Economy & Tariffs', 'The Hindu / NYT', 'Unplanned urban growth can exacerbate monsoon flooding.', 'अनियोजित शहरी विकास मानसूनी बाढ़ को और बदतर बना सकता है।'],
    ['Austerity', 'ऑस्टेरिटी', 'सरकारी ख़र्च में कठोर कटौती / मितव्ययिता', 'Noun', 'Global Trade, Economy & Tariffs', 'BBC / Guardian', 'Voters protested severe fiscal austerity measures.', 'मतदाताओं ने कठोर वित्तीय कटौती उपायों का विरोध किया।'],
    ['Windfall tax', 'विंडफ़ॉल टैक्स', 'अप्रत्याशित अतिरिक्त मुनाफ़े पर लगाया जाने वाला कर', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'BBC / Mint', 'Oil refiners paid a windfall tax on extraordinary quarterly profits.', 'तेल रिफ़ाइनरियों ने असाधारण तिमाही मुनाफ़े पर विंडफ़ॉल टैक्स चुकाया।'],
    ['Remittance', 'रेमिटेंस', 'प्रवासी आय (विदेश से स्वदेश भेजा गया धन)', 'Noun', 'Global Trade, Economy & Tariffs', 'Indian Express / World Bank', 'India remained the top recipient of global remittances.', 'भारत वैश्विक प्रवासी आय प्राप्त करने वाला शीर्ष देश बना रहा।'],
    ['Capex', 'कैपेक्स', 'पूँजीगत व्यय (Capital Expenditure)', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / FT / WSJ', 'Big tech AI capex reached record multi-billion levels.', 'बड़ी टेक कंपनियों का एआई पूँजीगत व्यय रिकॉर्ड स्तर पर पहुँचा।'],

    // 4. Geopolitics & Global Order (NYT / Guardian / Economist / The Hindu 2021–2026)
    ['Multipolarity', 'मल्टीपोलैरिटी', 'बहुध्रुवीयता (कई शक्ति केंद्रों वाली विश्व व्यवस्था)', 'Noun', 'Geopolitics & Diplomacy (2021–2026)', 'The Hindu / Economist', 'India advocates inclusive multipolarity in global institutions.', 'भारत वैश्विक संस्थानों में समावेशी बहुध्रुवीयता का समर्थन करता है।'],
    ['Strategic autonomy', 'स्ट्रैटेजिक ऑटोनॉमी', 'रणनीतिक स्वायत्तता (स्वतंत्र विदेश नीति निर्णय क्षमता)', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'Indian Express / FT', 'Strategic autonomy guides India’s balanced diplomatic partnerships.', 'रणनीतिक स्वायत्तता भारत की संतुलित कूटनीतिक साझेदारी का आधार है।'],
    ['Weaponized interdependence', 'वेपनाइज़्ड इंटरडिपेंडेंस', 'वैश्विक निर्भरता को दबाव के हथियार के रूप में उपयोग करना', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'The Economist / NYT', 'Semiconductor chokepoints illustrate weaponized interdependence.', 'सेमीकंडक्टर अवरोध वैश्विक निर्भरता के रणनीतिक उपयोग को दर्शाते हैं।'],
    ['Democratic backsliding', 'डेमोक्रेटिक बैकस्लाइडिंग', 'लोकतांत्रिक संस्थाओं व मानकों में क्रमिक गिरावट', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'NYT / Guardian', 'Watchdogs warned against quiet democratic backsliding.', 'निगरानी संस्थाओं ने लोकतांत्रिक मानकों की गिरावट के प्रति आगाह किया।'],
    ['Information warfare', 'इनफ़ॉर्मेशन वॉरफ़ेयर', 'सूचना युद्ध / दुष्प्रचार अभियान', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'BBC / NYT', 'Deepfakes have become potent tools of information warfare.', 'डीपफ़ेक सूचना युद्ध के प्रभावी हथियार बन गए हैं।'],
    ['Critical minerals', 'क्रिटिकल मिनरल्स', 'महत्वपूर्ण खनिज (लिथियम, कोबाल्ट, दुर्लभ मृदा)', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'FT / Mint / Reuters', 'Battery factories depend on secure access to critical minerals.', 'बैटरी कारख़ाने महत्वपूर्ण खनिजों की सुरक्षित आपूर्ति पर निर्भर हैं।'],
    ['Maritime chokepoint', 'मैरीटाइम चोकपॉइंट', 'समुद्री व्यापार का संकरा व रणनीतिक मार्ग', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'BBC / The Economist', 'Shipping delays near maritime chokepoints lift freight insurance.', 'समुद्री चोकपॉइंट्स के पास देरी से माल-भाड़ा बीमा बढ़ जाता है।'],
    ['Humanitarian corridor', 'ह्यूमैनिटेरियन कॉरिडोर', 'मानवीय सहायता व सुरक्षित निकासी गलियारा', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'BBC / Guardian / UN', 'Aid convoys requested an uninterrupted humanitarian corridor.', 'राहत काफ़िलों ने निर्बाध मानवीय गलियारे की माँग की।'],
    ['Diplomatic thaw', 'डिप्लोमैटिक थॉ', 'कूटनीतिक रिश्तों में जमी बर्फ़ पिघलना / तनाव कम होना', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'The Hindu / NYT', 'Senior envoys met amid signs of a cautious diplomatic thaw.', 'रिश्तों में सुधार के संकेतों के बीच वरिष्ठ दूतों ने मुलाक़ात की।'],
    ['Deterrence', 'डिटरेंस', 'निवारण / भय से आक्रमण रोकना', 'Noun', 'Geopolitics & Diplomacy (2021–2026)', 'The Economist / NYT', 'Credible deterrence underpins regional maritime stability.', 'विश्वसनीय निवारण क्षमता क्षेत्रीय समुद्री स्थिरता का आधार है।'],
    ['De-escalation', 'डी-एस्केलेशन', 'तनाव में कमी / संघर्ष घटाना', 'Noun', 'Geopolitics & Diplomacy (2021–2026)', 'BBC / The Hindu', 'Mediators urged immediate de-escalation on both fronts.', 'मध्यस्थों ने दोनों मोर्चों पर तत्काल तनाव कम करने का आग्रह किया।'],
    ['Global South', 'ग्लोबल साउथ', 'विकासशील व उभरते राष्ट्रों का समूह', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'The Hindu / BBC', 'The G20 summit amplified priorities of the Global South.', 'जी-20 शिखर सम्मेलन ने ग्लोबल साउथ की प्राथमिकताओं को प्रमुखता दी।'],
    ['Diaspora', 'डायस्पोरा', 'प्रवासी समुदाय (विदेश में बसे मूल नागरिक)', 'Noun', 'Geopolitics & Diplomacy (2021–2026)', 'Indian Express / BBC', 'The Indian diaspora drives innovation across global tech hubs.', 'भारतीय प्रवासी समुदाय वैश्विक टेक केंद्रों में नवाचार को आगे बढ़ा रहा है।'],

    // 5. AI, Digital Culture & 2021–2025 Dictionary Words of the Year (Oxford / Merriam-Webster / Cambridge)
    ['Vax', 'वैक्स', 'टीका / टीकाकरण करना (Oxford Word of the Year 2021)', 'Noun / Verb', 'AI, Digital & Media Buzzwords (2021–2026)', 'Oxford 2021 WOTY', 'Rapid vax rollouts reopened international classrooms.', 'तीव्र टीकाकरण अभियानों ने अंतरराष्ट्रीय कक्षाओं को फिर से खोला।'],
    ['Perseverance', 'पर्सिवियरेंस', 'दृढ़ता / लगातार प्रयास (Cambridge 2021)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Cambridge 2021 WOTY', 'With steady perseverance, learners master English fluency.', 'निरंतर दृढ़ प्रयास से छात्र अंग्रेज़ी प्रवाह हासिल करते हैं।'],
    ['Goblin mode', 'गॉब्लिन मोड', 'बिना किसी दिखावे के आलसी व मनमौजी अंदाज़ (Oxford 2022)', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'Oxford 2022 WOTY', 'After long exams, students joked about entering goblin mode for a day.', 'लंबी परीक्षाओं के बाद छात्रों ने एक दिन आराम के मूड का मज़ाक किया।'],
    ['Gaslighting', 'गैसलाइटिंग', 'मनोवैज्ञानिक हेरफेर से किसी को अपने ही सच पर संदेह कराना (Merriam-Webster 2022)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Merriam-Webster 2022', 'Newsrooms analyzed online gaslighting in misleading viral clips.', 'समाचार कक्षों ने भ्रामक वायरल क्लिप्स में मनोवैज्ञानिक हेरफेर का विश्लेषण किया।'],
    ['Rizz', 'रिज़', 'आकर्षण / करिश्मा / बात करने का जादुई अंदाज़ (Oxford 2023)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Oxford 2023 WOTY', 'Clear communication gives speakers natural charisma or rizz.', 'स्पष्ट संवाद वक्ताओं को स्वाभाविक आकर्षण देता है।'],
    ['Authentic', 'ऑथेंटिक', 'प्रामाणिक / वास्तविक / खरा (Merriam-Webster 2023)', 'Adjective', 'AI, Digital & Media Buzzwords (2021–2026)', 'Merriam-Webster 2023', 'In the deepfake era, readers demand authentic verified sources.', 'डीपफ़ेक के दौर में पाठक प्रामाणिक व सत्यापित स्रोत चाहते हैं।'],
    ['Hallucinate', 'हैल्यूसिनेट', 'एआई द्वारा मनगढ़ंत या ग़लत तथ्य सच की तरह बनाना (Cambridge 2023)', 'Verb', 'AI, Digital & Media Buzzwords (2021–2026)', 'Cambridge 2023 WOTY', 'Always fact-check outputs because chatbots can hallucinate citations.', 'आउटपुट की जाँच ज़रूर करें क्योंकि चैटबॉट संदर्भ गढ़ सकते हैं।'],
    ['Brain rot', 'ब्रेन रॉट', 'निम्न-स्तरीय रील/स्क्रीन सामग्री अधिक देखने से मानसिक थकान (Oxford 2024)', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'Oxford 2024 WOTY', 'Reading books prevents digital brain rot from endless short reels.', 'पुस्तकें पढ़ना अंतहीन रील्स से होने वाली मानसिक थकान से बचाता है।'],
    ['Polarization', 'पोलराइज़ेशन', 'ध्रुवीकरण / समाज या विचारों का दो विरोधी धड़ों में बँटना (Merriam-Webster 2024)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Merriam-Webster 2024', 'Algorithms often amplify social media polarization.', 'एल्गोरिदम अक्सर सोशल मीडिया ध्रुवीकरण को बढ़ा देते हैं।'],
    ['Manifest', 'मैनिफ़ेस्ट', 'सकारात्मक संकल्प व कल्पना से लक्ष्य साकार करना / प्रकट होना (Cambridge 2024)', 'Verb', 'AI, Digital & Media Buzzwords (2021–2026)', 'Cambridge 2024 WOTY', 'Daily disciplined practice helps you manifest top exam scores.', 'रोज़ाना अनुशासित अभ्यास शीर्ष परीक्षा अंक साकार करने में मदद करता है।'],
    ['Rage bait', 'रेज बेट', 'क्लिक पाने के लिए जानबूझकर ग़ुस्सा भड़काने वाली पोस्ट (Oxford 2025)', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'Oxford 2025 WOTY', 'Thoughtful readers ignore viral rage bait in comment threads.', 'समझदार पाठक टिप्पणी अनुभागों में भड़काऊ पोस्ट को अनदेखा करते हैं।'],
    ['Slop', 'स्लॉप', 'बिना गुणवत्ता के थोक में बनाया गया एआई कचरा टेक्स्ट/चित्र (Merriam-Webster 2025)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Merriam-Webster 2025', 'Publishers filter out low-effort AI slop to keep journalism credible.', 'प्रकाशक पत्रकारिता की साख बचाने के लिए निम्न-स्तरीय एआई सामग्री छांटते हैं।'],
    ['Parasocial', 'पैरासोशल', 'किसी सेलिब्रिटी या एआई से एकतरफ़ा भावनात्मक जुड़ाव (Cambridge 2025)', 'Adjective', 'AI, Digital & Media Buzzwords (2021–2026)', 'Cambridge 2025 WOTY', 'Psychologists study parasocial bonds with virtual influencers.', 'मनोवैज्ञानिक वर्चुअल इन्फ्लुएंसर्स के साथ एकतरफ़ा जुड़ाव का अध्ययन करते हैं।'],
    ['Generative AI', 'जेनरेटिव ए-आई', 'नया टेक्स्ट, चित्र, कोड बनाने वाली कृत्रिम बुद्धिमत्ता', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'NYT / Guardian / BBC', 'Generative AI reshaped coding, translation, and newsroom workflows.', 'जेनरेटिव एआई ने कोडिंग, अनुवाद और समाचार कक्ष के तरीक़ों को बदल दिया।'],
    ['Guardrails', 'गार्डरेल्स', 'सुरक्षा सीमाएँ व नैतिक नियम (एआई/टेक में)', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'US / UK Tech Policy', 'Safety guardrails prevent autonomous models from causing harm.', 'सुरक्षा नियम स्वचालित मॉडलों को नुक़सान पहुँचाने से रोकते हैं।'],
    ['Algorithmic bias', 'ऐल्गोरिदमिक बायस', 'कंप्यूटर प्रोग्राम या डेटा में निहित पक्षपात', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'Guardian / NYT', 'Auditors test credit scoring software for algorithmic bias.', 'लेखा परीक्षक ऋण मूल्यांकन सॉफ़्टवेयर में पक्षपात की जाँच करते हैं।'],
    ['Deepfake', 'डीपफ़ेक', 'एआई से बनाया गया नक़ली वीडियो या आवाज़', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'BBC / The Hindu', 'Digital watermarking helps identify deepfake election clips.', 'डिजिटल वॉटरमार्किंग डीपफ़ेक चुनावी क्लिप्स की पहचान में मदद करती है।'],
    ['Disinformation', 'डिसइनफ़ॉर्मेशन', 'जानबूझकर फैलाया गया झूठा प्रचार', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'BBC / Washington Post', 'Media literacy empowers youth to counter disinformation.', 'मीडिया साक्षरता युवाओं को झूठे प्रचार से लड़ने की शक्ति देती है।'],
    ['Doomscrolling', 'डूमस्क्रॉलिंग', 'लगातार बुरी या तनावपूर्ण ख़बरें स्क्रॉल करते रहना', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'NYT / Guardian', 'Evening eye-care filters discourage late-night doomscrolling.', 'शाम के आई-केयर फ़िल्टर देर रात नकारात्मक ख़बरें देखने की आदत रोकते हैं।'],
    ['Polycrisis', 'पॉलीक्राइसिस', 'कई वैश्विक संकटों (जलवायु, युद्ध, महंगाई) का एक साथ टकराना', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Financial Times / UN', 'Global summits address the intersecting economic and climate polycrisis.', 'वैश्विक सम्मेलन परस्पर जुड़े आर्थिक व जलवायु संकटों पर चर्चा करते हैं।'],
    ['Quiet quitting', 'क्वाइट क्विटिंग', 'बिना अतिरिक्त तनाव लिए केवल तय काम के घंटे तक कार्य करना', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'WSJ / BBC Worklife', 'Burnout fueled debates over quiet quitting across corporate offices.', 'थकान ने कॉर्पोरेट कार्यालयों में तय समय तक काम करने की बहस को जन्म दिया।'],
    ['Antitrust', 'एंटीट्रस्ट', 'एकाधिकार-रोधी क़ानून / निष्पक्ष प्रतिस्पर्धा नियम', 'Adjective / Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'WSJ / NYT / CCI', 'Antitrust regulators scrutinized app store fees and digital monopolies.', 'एकाधिकार-रोधी नियामकों ने ऐप स्टोर शुल्क की जाँच की।'],
    ['Watermarking', 'वॉटरमार्किंग', 'स्रोत प्रमाणित करने हेतु डिजिटल चिह्न लगाना', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'EU / US AI Act', 'Mandatory watermarking flags synthetic media clearly.', 'अनिवार्य वॉटरमार्किंग कृत्रिम मीडिया की स्पष्ट पहचान कराती है।'],

    // 6. Climate Breakdown, Extreme Weather & Energy Transition (The Guardian / BBC / Mint 2021–2026)
    ['Climate breakdown', 'क्लाइमेट ब्रेकडाउन', 'गंभीर जलवायु संकट / मौसम तंत्र का बिगड़ना', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'The Guardian Style', 'Coastal cities prepare flood barriers amid climate breakdown.', 'तटीय शहर गंभीर जलवायु संकट के बीच बाढ़ सुरक्षा बाँध तैयार कर रहे हैं।'],
    ['Global heating', 'ग्लोबल हीटिंग', 'पृथ्वी के तापमान में तेज़ वृद्धि', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'The Guardian / UN', 'Glacier melt accelerates with every tenth of a degree of global heating.', 'तापमान बढ़ने के हर अंश के साथ ग्लेशियर पिघलने की गति बढ़ती है।'],
    ['Tipping point', 'टिपिंग पॉइंट', 'निर्णायक सीमा (जिसके बाद बदलाव अपरिवर्तनीय हो जाए)', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'BBC / Guardian', 'Coral reefs face an ecological tipping point as oceans warm.', 'महासागर गर्म होने से प्रवाल भित्तियाँ निर्णायक संकट बिंदु के क़रीब हैं।'],
    ['Decarbonization', 'डीकार्बनाइज़ेशन', 'कार्बन उत्सर्जन घटाने की प्रक्रिया', 'Noun', 'Climate & Net-Zero News (2021–2026)', 'FT / Mint', 'Steel and cement sectors are central to heavy decarbonization.', 'इस्पात और सीमेंट क्षेत्र कार्बन कटौती के केंद्र में हैं।'],
    ['Net-zero', 'नेट-ज़ीरो', 'शुद्ध-शून्य कार्बन उत्सर्जन लक्ष्य', 'Adjective / Noun', 'Climate & Net-Zero News (2021–2026)', 'COP / India 2070', 'India announced its long-term 2070 net-zero roadmap.', 'भारत ने अपना दीर्घकालिक 2070 शुद्ध-शून्य उत्सर्जन लक्ष्य घोषित किया।'],
    ['Loss and damage', 'लॉस ऐंड डैमेज', 'जलवायु आपदा से हुई क्षति की भरपाई हेतु वैश्विक कोष', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'UN COP / The Hindu', 'Island nations welcomed operationalization of the Loss and Damage fund.', 'द्वीप देशों ने जलवायु क्षतिपूर्ति कोष के संचालन का स्वागत किया।'],
    ['Greenwashing', 'ग्रीनवॉशिंग', 'पर्यावरण-मित्र होने का झूठा या बढ़ा-चढ़ाकर दावा करना', 'Noun', 'Climate & Net-Zero News (2021–2026)', 'Guardian / Mint', 'Advertising standards banned misleading corporate greenwashing claims.', 'विज्ञापन मानकों ने कंपनियों के भ्रामक हरित दावों पर रोक लगाई।'],
    ['Just transition', 'जस्ट ट्रांज़िशन', 'स्वच्छ ऊर्जा बदलाव के दौरान श्रमिकों व समुदायों की आजीविका की रक्षा', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'Guardian / ILO / India', 'Reskilling coal workers is vital for a fair, just transition.', 'कोयला श्रमिकों का पुनः कौशल विकास न्यायसंगत ऊर्जा बदलाव के लिए आवश्यक है।'],
    ['Wet-bulb temperature', 'वेट-बल्ब टेम्परेचर', 'अत्यधिक गर्मी व उमस का घातक संयुक्त स्तर', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'NYT / Indian Express', 'Outdoor workers face severe risks during high wet-bulb temperatures.', 'उच्च उमस-गर्मी में खुले में काम करने वालों को गंभीर स्वास्थ्य जोखिम रहता है।'],
    ['Green hydrogen', 'ग्रीन हाइड्रोजन', 'सौर या पवन ऊर्जा से तैयार स्वच्छ हाइड्रोजन ईंधन', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'Mint / Guardian', 'Green hydrogen hubs aim to power clean fertilizers and shipping.', 'ग्रीन हाइड्रोजन केंद्र स्वच्छ उर्वरक और जहाज़रानी को ऊर्जा देंगे।'],
    ['Carbon border tax', 'कार्बन बॉर्डर टैक्स', 'अधिक उत्सर्जन वाले आयात पर सीमा शुल्क (CBAM)', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'FT / Indian Express', 'Exporters evaluated compliance with the European carbon border tax.', 'निर्यातकों ने यूरोपीय कार्बन सीमा कर के अनुपालन की समीक्षा की।'],
    ['Permafrost', 'पर्माफ़्रॉस्ट', 'वर्षों से जमी ध्रुवीय भूमि की बर्फ़ीली परत', 'Noun', 'Climate & Net-Zero News (2021–2026)', 'BBC / NYT', 'Thawing Arctic permafrost releases trapped methane.', 'पिघलता आर्कटिक पर्माफ़्रॉस्ट दबी हुई मीथेन गैस छोड़ता है।'],
    ['Biodiversity loss', 'बायोडायवर्सिटी लॉस', 'जैव विविधता में तीव्र कमी', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'BBC / The Hindu', 'Wetland conservation helps reverse local biodiversity loss.', 'आर्द्रभूमि संरक्षण स्थानीय जैव विविधता हानि को रोकने में मदद करता है।'],
    ['Circular economy', 'सर्कुलर इकॉनॉमी', 'पुनर्चक्रण व पुनः उपयोग आधारित अर्थव्यवस्था', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'Mint / Economist', 'E-waste recycling strengthens a resource-efficient circular economy.', 'ई-कचरा पुनर्चक्रण संसाधन-कुशल चक्रीय अर्थव्यवस्था को मज़बूत करता है।'],

    // 7. Universal Editorial Verbs & Adjectives across US, UK & Indian Press (SSC / UPSC / GRE / IELTS)
    ['Mitigate', 'मिटिगेट', 'कम करना / न्यूनीकरण करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / BBC', 'Tree belts help mitigate urban heat island effects.', 'हरित पट्टियाँ शहरी गर्मी के प्रभाव को कम करने में मदद करती हैं।'],
    ['Ambivalent', 'ऐम्बिवैलेंट', 'दुविधा में / मिले-जुले भाव वाला', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / The Hindu', 'Public surveys showed an ambivalent view on autonomous taxis.', 'सर्वेक्षणों में स्वचालित टैक्सियों पर मिलीजुली राय दिखी।'],
    ['Ubiquitous', 'यूबिक्विटस', 'सर्वव्यापी / हर जगह मौजूद', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Guardian / Mint', 'UPI QR codes became ubiquitous across Indian street markets.', 'यूपीआई क्यूआर कोड भारतीय बाज़ारों में हर जगह दिखने लगे।'],
    ['Dichotomy', 'डाइकॉटमी', 'द्वैत / दो विपरीत पहलुओं का विभाजन', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / NYT', 'Analysts questioned the false dichotomy between growth and ecology.', 'विश्लेषकों ने विकास और पर्यावरण के बीच ग़लत विभाजन पर प्रश्न उठाया।'],
    ['Pragmatic', 'प्रैग्मैटिक', 'व्यावहारिक / यथार्थवादी', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Economist / Express', 'A pragmatic foreign policy balances trade and security.', 'व्यावहारिक विदेश नीति व्यापार और सुरक्षा के बीच संतुलन रखती है।'],
    ['Conundrum', 'कनंड्रम', 'पहेली / जटिल दुविधा', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu / FT', 'Policymakers wrestled with the inflation-versus-growth conundrum.', 'नीति-निर्माता महंगाई बनाम विकास की जटिल दुविधा से जूझते रहे।'],
    ['Scuttle', 'स्कटल', 'योजना को नाकाम करना / पटरी से उतारना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / Reuters', 'Last-minute objections threatened to scuttle the trade pact.', 'अंतिम समय की आपत्तियों ने व्यापार समझौते को पटरी से उतारने की आशंका जगाई।'],
    ['Panacea', 'पैनसीया', 'रामबाण उपाय / हर मर्ज़ की दवा', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Indian Express / BBC', 'Technology alone is no panacea for structural inequality.', 'केवल तकनीक संरचनात्मक असमानता का रामबाण समाधान नहीं है।'],
    ['Belligerent', 'बेलिजरेंट', 'आक्रामक / युद्धरत / लड़ाकू', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'NYT / The Hindu', 'Diplomats avoided belligerent rhetoric during peace talks.', 'शांति वार्ता के दौरान राजनयिकों ने उग्र बयानबाज़ी से परहेज़ किया।'],
    ['Acrimony', 'ऐक्रिमनी', 'कटुता / कड़वाहट / तीखा विवाद', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Washington Post / Hindu', 'Lawmakers urged debate without personal acrimony.', 'सांसदों ने व्यक्तिगत कटुता के बिना चर्चा का आग्रह किया।'],
    ['Unprecedented', 'अनप्रेसिडेंटेड', 'अभूतपूर्व / पहले कभी न हुआ', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'BBC / NYT / Hindu', 'Mountain regions recorded unprecedented monsoon cloudbursts.', 'पर्वतीय क्षेत्रों में अभूतपूर्व मानसूनी बादल फटने की घटनाएँ हुईं।'],
    ['Ramification', 'रैमिफ़िकेशन', 'दूरगामी परिणाम / प्रभाव', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Economist / Express', 'Tariff hikes carry wide ramifications for consumer prices.', 'शुल्क वृद्धि के उपभोक्ता क़ीमतों पर दूरगामी परिणाम होते हैं।'],
    ['Stringent', 'स्ट्रिंजेंट', 'कठोर / कड़े नियम', 'Adjective', 'Editorial Power Words (IN/US/UK)', 'Mint / Guardian', 'Strict food safety rules enforce stringent quality checks.', 'खाद्य सुरक्षा क़ानून कड़े गुणवत्ता मानक लागू करते हैं।'],
    ['Lacuna', 'लक्यूना', 'कमी / रिक्ति / क़ानूनी ख़ामी', 'Noun', 'Editorial Power Words (IN/US/UK)', 'The Hindu Judiciary', 'The new statute plugged a longstanding procedural lacuna.', 'नए क़ानून ने लंबे समय से चली आ रही प्रक्रियागत कमी को दूर किया।'],
    ['Stalemate', 'स्टेलमेट', 'गतिरोध / ठहराव', 'Noun', 'Editorial Power Words (IN/US/UK)', 'BBC / The Hindu', 'Fresh talks broke the multi-month diplomatic stalemate.', 'ताज़ा वार्ताओं ने महीनों के कूटनीतिक गतिरोध को तोड़ा।'],
    ['Proliferate', 'प्रोलिफ़रेट', 'तेज़ी से संख्या में बढ़ना / फैलना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'NYT / Mint', 'Mobile wallets proliferated across small rural towns.', 'छोटे ग्रामीण कस्बों में मोबाइल वॉलेट तेज़ी से फैले।'],
    ['Bolster', 'बोल्स्टर', 'मज़बूत करना / सहारा देना / बढ़ावा देना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'The Hindu / WSJ', 'Export subsidies helped bolster solar panel assembly.', 'निर्यात प्रोत्साहन ने सौर पैनल निर्माण को मज़बूत किया।'],
    ['Galvanize', 'गैल्वनाइज़', 'प्रेरित करना / जोश भरना / सक्रिय करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Guardian / Hindu', 'Youth movements galvanized civic clean-up campaigns.', 'युवा आंदोलनों ने नागरिक स्वच्छता अभियानों में नया जोश भरा।'],
    ['Paradigm', 'पैराडाइम', 'प्रतिमान / कार्यप्रणाली का मॉडल', 'Noun', 'Editorial Power Words (IN/US/UK)', 'FT / Express', 'Digital public infrastructure marks a new governance paradigm.', 'डिजिटल सार्वजनिक अवसंरचना शासन का एक नया प्रतिमान है।'],
    ['Catalyst', 'कैटलिस्ट', 'उत्प्रेरक / बदलाव को तेज़ करने वाला कारक', 'Noun', 'Editorial Power Words (IN/US/UK)', 'Mint / BBC', 'Fast rail corridors act as an economic catalyst.', 'तीव्र रेल गलियारे आर्थिक उत्प्रेरक का काम करते हैं।'],
    ['Corroborate', 'करॉबोरेट', 'पुष्टि करना / प्रमाणों से सिद्ध करना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Washington Post / Hindu', 'Satellite images corroborated field rainfall reports.', 'उपग्रह चित्रों ने ज़मीनी वर्षा रिपोर्टों की पुष्टि की।'],
    ['Reiterate', 'रीइटरेट', 'दोहराना / बल देकर फिर कहना', 'Verb', 'Editorial Power Words (IN/US/UK)', 'Indian Express / BBC', 'Officials reiterated their commitment to price stability.', 'अधिकारियों ने मूल्य स्थिरता के प्रति अपनी प्रतिबद्धता दोहराई।'],

    // 8. Extended 2021–2026 Indian, US & UK Current Affairs, Parliament, Tech & Climate Terms
    ['Dark pattern', 'डार्क पैटर्न', 'उपयोगकर्ता को भ्रमित कर ग़लत क्लिक या ख़रीदारी कराने वाला यूआई डिज़ाइन', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'Mint / Guardian / CCPA', 'Consumer watchdogs penalized e-commerce sites for deceptive dark patterns.', 'उपभोक्ता नियामकों ने भ्रामक डार्क पैटर्न के लिए ई-कॉमर्स साइटों पर जुर्माना लगाया।'],
    ['Data localization', 'डेटा लोकलाइज़ेशन', 'नागरिकों का डिजिटल डेटा देश की सीमा के भीतर सर्वरों पर रखना', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'The Hindu / WSJ', 'Banking rules mandate payment data localization inside India.', 'बैंकिंग नियम भारत के भीतर भुगतान डेटा स्थानीयकरण को अनिवार्य बनाते हैं।'],
    ['Frontier model', 'फ़्रंटियर मॉडल', 'अत्याधुनिक व सर्वाधिक सक्षम एआई प्रणाली', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'BBC / NYT / FT', 'Safety institutes evaluate frontier models prior to public release.', 'सुरक्षा संस्थान सार्वजनिक जारी करने से पहले अग्रणी एआई मॉडलों का मूल्यांकन करते हैं।'],
    ['Synthetic data', 'सिंथेटिक डेटा', 'कंप्यूटर द्वारा कृत्रिम रूप से तैयार प्रशिक्षण डेटा', 'Noun Phrase', 'AI, Digital & Media Buzzwords (2021–2026)', 'The Economist / Tech', 'Researchers augment scarce medical records with privacy-safe synthetic data.', 'शोधकर्ता गोपनीयता-सुरक्षित सिंथेटिक डेटा से चिकित्सा रिकॉर्ड की कमी पूरी करते हैं।'],
    ['Zero-trust', 'ज़ीरो-ट्रस्ट', 'हर उपयोगकर्ता व डिवाइस को लगातार सत्यापित करने वाला साइबर सुरक्षा मॉडल', 'Adjective / Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'WSJ / India CERT', 'Government networks adopted zero-trust cybersecurity architecture.', 'सरकारी नेटवर्क ने ज़ीरो-ट्रस्ट साइबर सुरक्षा ढाँचा अपनाया।'],
    ['Digital Public Infrastructure', 'डिजिटल पब्लिक इन्फ़्रास्ट्रक्चर', 'आधार, यूपीआई और डिजिलॉकर जैसी सार्वजनिक डिजिटल व्यवस्था (DPI)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'Indian Express / World Bank', 'India showcased its Digital Public Infrastructure model across developing nations.', 'भारत ने विकासशील देशों के सामने अपना डिजिटल पब्लिक इन्फ़्रास्ट्रक्चर मॉडल प्रस्तुत किया।'],
    ['Cooperative federalism', 'कोऑपरेटिव फ़ेडरलिज़्म', 'केंद्र और राज्यों के बीच सहयोगी संघवाद', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'The Hindu / GST Council', 'The GST Council exemplifies cooperative federalism in tax policymaking.', 'जीएसटी परिषद कर नीति निर्माण में सहयोगी संघवाद का उदाहरण है।'],
    ['Basic structure doctrine', 'बेसिक स्ट्रक्चर डॉक्ट्रिन', 'संविधान के मूल ढाँचे का सिद्धांत (जिसे बदला नहीं जा सकता)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India Constitutional Law', 'The basic structure doctrine safeguards constitutional supremacy.', 'मूल ढाँचा सिद्धांत संविधान की सर्वोच्चता की रक्षा करता है।'],
    ['Judicial activism', 'जुडिशियल ऐक्टिविज़्म', 'नागरिक अधिकारों की रक्षा हेतु न्यायपालिका की सक्रिय भूमिका', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'The Hindu / Express', 'Public interest litigation fueled positive judicial activism on clean air.', 'जनहित याचिकाओं ने स्वच्छ वायु पर सकारात्मक न्यायिक सक्रियता को बढ़ावा दिया।'],
    ['Coalition government', 'कोअलिशन गवर्नमेंट', 'गठबंधन सरकार (कई दलों के सहयोग से बनी)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK / EU Elections', 'A coalition government relies on consensus among alliance partners.', 'गठबंधन सरकार सहयोगी दलों के बीच आम सहमति पर निर्भर करती है।'],
    ['Model Code of Conduct', 'मॉडल कोड ऑफ़ कंडक्ट', 'चुनाव के दौरान लागू आदर्श आचार संहिता', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'Election Commission News', 'The Model Code of Conduct restricts new policy announcements before polling.', 'आदर्श आचार संहिता मतदान से पहले नई नीतिगत घोषणाओं पर रोक लगाती है।'],
    ['No-confidence motion', 'नो-कॉन्फ़िडेंस मोशन', 'अविश्वास प्रस्ताव (संसद में सरकार के विरुद्ध)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Parliament', 'Opposition parties tabled a no-confidence motion for floor debate.', 'विपक्षी दलों ने सदन में चर्चा के लिए अविश्वास प्रस्ताव पेश किया।'],
    ['Zero hour', 'ज़ीरो आवर', 'संसद में प्रश्नकाल के तुरंत बाद महत्वपूर्ण मुद्दे उठाने का समय (शून्यकाल)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India Parliament', 'MPs raised urgent regional flood concerns during Zero Hour.', 'सांसदों ने शून्यकाल के दौरान क्षेत्रीय बाढ़ की तात्कालिक चिंताएँ उठाईं।'],
    ['Standing committee', 'स्टैंडिंग कमिटी', 'संसदीय स्थायी समिति (विधेयकों की गहन समीक्षा हेतु)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'The Hindu / Parliament', 'Referring bills to a standing committee improves legislative quality.', 'विधेयकों को स्थायी समिति के पास भेजने से क़ानून निर्माण की गुणवत्ता बढ़ती है।'],
    ['Direct Benefit Transfer', 'डायरेक्ट बेनिफ़िट ट्रांसफ़र', 'लाभार्थी के बैंक खाते में सीधे सरकारी सहायता (DBT)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'Mint / Economic Survey', 'Direct Benefit Transfer reduced leakage in welfare subsidies.', 'प्रत्यक्ष लाभ अंतरण ने कल्याणकारी सब्सिडी में रिसाव को कम किया।'],
    ['Minimum Support Price', 'मिनिमम सपोर्ट प्राइस', 'किसानों की फ़सल हेतु न्यूनतम समर्थन मूल्य (MSP)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'The Hindu / Rural Economy', 'Farm unions sought statutory assurance for Minimum Support Price.', 'किसान संगठनों ने न्यूनतम समर्थन मूल्य के लिए वैधानिक गारंटी की माँग की।'],
    ['Yield inversion', 'यील्ड इन्वर्ज़न', 'अल्पकालिक बॉन्ड ब्याज का दीर्घकालिक बॉन्ड से अधिक हो जाना (मंदी संकेत)', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'WSJ / FT Markets', 'Bond analysts watch yield inversion as an early recession signal.', 'बॉन्ड विश्लेषक यील्ड इन्वर्ज़न को संभावित मंदी के प्रारंभिक संकेत के रूप में देखते हैं।'],
    ['Sovereign rating', 'सॉवरिन रेटिंग', 'किसी देश की ऋण चुकाने की साख-रेटिंग', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'FT / Mint', 'Lower debt ratios strengthen a nation’s sovereign rating outlook.', 'कम ऋण अनुपात किसी देश की सॉवरिन रेटिंग संभावनाओं को मज़बूत करता है।'],
    ['Nearshoring', 'नियरशोरिंग', 'उत्पादन को ग्राहक बाज़ार के निकटवर्ती देश में स्थानांतरित करना', 'Noun', 'Global Trade, Economy & Tariffs', 'WSJ / Economist', 'North American manufacturers accelerated nearshoring to cut transit time.', 'उत्तरी अमेरिकी निर्माताओं ने परिवहन समय घटाने के लिए नियरशोरिंग तेज़ की।'],
    ['Chip embargo', 'चिप एम्बार्गो', 'उन्नत सेमीकंडक्टर चिप्स के निर्यात पर प्रतिबंध', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'NYT / FT Tech', 'A strict chip embargo reshaped global AI server supply chains.', 'कड़े चिप निर्यात प्रतिबंध ने वैश्विक एआई सर्वर आपूर्ति श्रृंखला को बदल दिया।'],
    ['Creditworthiness', 'क्रेडिटवर्दीनेस', 'ऋण चुकाने की क्षमता एवं वित्तीय साख', 'Noun', 'Global Trade, Economy & Tariffs', 'Mint / Economist', 'Consistent repayment history builds digital borrower creditworthiness.', 'नियमित पुनर्भुगतान इतिहास उधारकर्ता की वित्तीय साख बनाता है।'],
    ['Moonlighting', 'मूनलाइटिंग', 'मुख्य नौकरी के साथ गुपचुप या अतिरिक्त दूसरी नौकरी करना', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Mint / BBC Worklife', 'IT firms updated employment contracts to clarify rules on moonlighting.', 'आईटी कंपनियों ने अतिरिक्त काम के नियम स्पष्ट करने हेतु अनुबंध अद्यतन किए।'],
    ['Severance', 'सेवरेंस', 'छँटनी या नौकरी समाप्ति पर मिलने वाला क्षतिपूर्ति पैकेज', 'Noun', 'Global Trade, Economy & Tariffs', 'WSJ / Guardian', 'Laid-off tech staff received twelve weeks of severance pay.', 'छँटनी प्रभावित टेक कर्मचारियों को बारह सप्ताह का सेवरेंस वेतन मिला।'],
    ['Heat dome', 'हीट डोम', 'वायुमंडल में उच्च दाब से लंबे समय तक अटकी भीषण गर्मी', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'NYT / Washington Post', 'A persistent heat dome broke century-old summer temperature records.', 'लगातार बने हीट डोम ने सदी पुराने ग्रीष्म तापमान रिकॉर्ड तोड़ दिए।'],
    ['Glacial lake outburst', 'ग्लेशियल लेक आउटबर्स्ट', 'हिमनद झील फटने से आने वाली विनाशकारी बाढ़ (GLOF)', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'The Hindu / Himalayan News', 'Early warning sensors monitor Himalayan glacial lake outburst risks.', 'प्रारंभिक चेतावनी सेंसर हिमालयी ग्लेशियल झील विस्फोट के जोख़िम की निगरानी करते हैं।'],
    ['Atmospheric river', 'ऐटमॉस्फ़ेरिक रिवर', 'आकाश में नमी की लंबी संकरी पट्टी जो मूसलाधार बारिश लाती है', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'NYT / BBC Weather', 'An atmospheric river dumped record rainfall across coastal valleys.', 'एटमॉस्फेरिक रिवर ने तटीय घाटियों में रिकॉर्ड बारिश की।'],
    ['Urban heat island', 'अर्बन हीट आइलैंड', 'कंक्रीट व कम हरियाली के कारण शहरों का आसपास से अधिक गर्म रहना', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'The Hindu / Guardian', 'Cool roofs and pocket forests mitigate the urban heat island effect.', 'ठंडी छतें और छोटे वन शहरी गर्मी द्वीप प्रभाव को कम करते हैं।'],
    ['Electric mobility', 'इलेक्ट्रिक मोबिलिटी', 'इलेक्ट्रिक वाहनों (EV) व चार्जिंग नेटवर्क आधारित परिवहन', 'Noun Phrase', 'Climate & Net-Zero News (2021–2026)', 'Mint / BBC', 'Battery swapping stations accelerate urban electric mobility.', 'बैटरी स्वैपिंग स्टेशन शहरी इलेक्ट्रिक मोबिलिटी को गति देते हैं।'],
    ['Shuttle diplomacy', 'शटल डिप्लोमेसी', 'मध्यस्थ द्वारा दोनों देशों के बीच लगातार यात्रा करके शांति वार्ता करना', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'BBC / NYT', 'Weeks of shuttle diplomacy produced a temporary hostage ceasefire.', 'सप्ताहों की शटल कूटनीति के बाद अस्थायी युद्धविराम संभव हुआ।'],
    ['Confidence-building measure', 'कॉन्फ़िडेंस-बिल्डिंग मेज़र', 'पक्षों के बीच अविश्वास घटाकर भरोसा बढ़ाने वाला क़दम (CBM)', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'The Hindu / UN', 'Hotlines and joint patrols serve as practical confidence-building measures.', 'हॉटलाइन और संयुक्त गश्त व्यावहारिक विश्वास-बहाली उपाय के रूप में काम करते हैं।'],
    ['Border standoff', 'बॉर्डर स्टैंडऑफ़', 'सीमा पर सैन्य या कूटनीतिक गतिरोध', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'Indian Express / Reuters', 'Disengagement talks eased the prolonged high-altitude border standoff.', 'पीछे हटने की वार्ताओं ने लंबे सीमा गतिरोध को कम किया।'],
    ['Sanctions evasion', 'सैंक्शंस इवेज़न', 'अंतरराष्ट्रीय आर्थिक प्रतिबंधों से बचकर व्यापार करना', 'Noun Phrase', 'Geopolitics & Diplomacy (2021–2026)', 'FT / WSJ', 'Financial watchdogs tightened audits to curb sanctions evasion.', 'वित्तीय निगरानी संस्थाओं ने प्रतिबंध उल्लंघन रोकने को ऑडिट सख़्त किए।'],
    ['Sovereign green bond', 'सॉवरिन ग्रीन बॉन्ड', 'स्वच्छ ऊर्जा परियोजनाओं हेतु सरकार द्वारा जारी हरित बॉन्ड', 'Noun Phrase', 'Global Trade, Economy & Tariffs', 'Mint / RBI', 'Proceeds from sovereign green bonds finance solar and metro rail grids.', 'सॉवरिन ग्रीन बॉन्ड की राशि सौर ऊर्जा व मेट्रो रेल ग्रिड में लगती है।'],
    ['White paper', 'व्हाइट पेपर', 'किसी मुद्दे पर सरकार या संस्था की विस्तृत आधिकारिक रिपोर्ट (श्वेत-पत्र)', 'Noun Phrase', 'The Hindu & Indian Editorial (2021–2026)', 'India / UK Parliament', 'The finance ministry tabled a white paper reviewing ten-year growth.', 'वित्त मंत्रालय ने दस-वर्षीय विकास की समीक्षा करता श्वेत-पत्र पेश किया।'],
    ['Disinformation', 'डिसइनफ़ॉर्मेशन', 'जानबूझकर फैलाया गया भ्रामक झूठ', 'Noun', 'AI, Digital & Media Buzzwords (2021–2026)', 'Global News', 'Cross-checking official press releases stops viral disinformation.', 'आधिकारिक प्रेस विज्ञप्तियों की जाँच वायरल दुष्प्रचार रोकती है।']
  ];

  // Editorial Idioms & Phrasal Verbs (2021–2026) -> added to BOTH idioms & phrases!
  const NEWSPAPER_IDIOMS = [
    ['A sword of Damocles', 'अ सोर्ड ऑफ़ डैमोकलीज़', 'सिर पर मंडराता हुआ निरंतर ख़तरा', 'With pending court appeals, debt remains a sword of Damocles over the project.', 'लंबित अपीलों के बीच क़र्ज़ परियोजना के सिर पर तलवार की तरह लटका हुआ है।'],
    ['At loggerheads', 'ऐट लॉगरहेड्स', 'तीखे मतभेद या टकराव की स्थिति में होना', 'The central regulator and tech platforms were at loggerheads over user privacy.', 'उपयोगकर्ता गोपनीयता को लेकर नियामक और टेक मंचों में तीखा टकराव था।'],
    ['Walk a tightrope', 'वॉक अ टाइटरोप', 'बहुत नाज़ुक और जोखिम भरे संतुलन की स्थिति सँभालना', 'Central banks walk a tightrope between curbing inflation and protecting jobs.', 'केंद्रीय बैंक महंगाई रोकने व रोज़गार बचाने के बीच नाज़ुक संतुलन साधते हैं।'],
    ['Open a Pandora’s box', 'ओपन अ पैंडोराज़ बॉक्स', 'नई और अनगिनत जटिल समस्याओं को न्योता देना', 'Retrospective tax changes often open a Pandora’s box of litigation.', 'पूर्वव्यापी कर बदलाव अक्सर मुक़दमेबाज़ी की अनगिनत समस्याएँ खोल देते हैं।'],
    ['Stir up a hornet’s nest', 'स्टर अप अ हॉर्नेट्स नेस्ट', 'भारी विवाद या नाराज़गी भड़का देना', 'The sudden tariff announcement stirred up a hornet’s nest among exporters.', 'अचानक शुल्क घोषणा ने निर्यातकों में भारी विवाद खड़ा कर दिया।'],
    ['A bone of contention', 'अ बोन ऑफ़ कंटेंशन', 'विवाद या झगड़े की मुख्य जड़', 'Water-sharing remains a longtime bone of contention between the regions.', 'जल-बँटवारा दोनों क्षेत्रों के बीच लंबे समय से विवाद की जड़ बना हुआ है।'],
    ['Brush aside', 'ब्रश असाइड', 'अनदेखा करना / ख़ारिज कर देना', 'The panel refused to brush aside safety concerns raised by engineers.', 'पैनल ने इंजीनियरों की सुरक्षा चिंताओं को अनदेखा करने से इनकार कर दिया।'],
    ['Shore up', 'शोर अप', 'कमज़ोर पड़ती स्थिति को सहारा देकर मज़बूत करना', 'Fresh capital helped shore up confidence in regional banks.', 'नई पूँजी ने क्षेत्रीय बैंकों में विश्वास को मज़बूत किया।'],
    ['Phase out', 'फ़ेज़ आउट', 'धीरे-धीरे बंद करना / चरणबद्ध तरीक़े से हटाना', 'Cities plan to phase out diesel buses in favour of electric fleets.', 'शहर डीज़ल बसों को चरणबद्ध तरीक़े से हटाकर इलेक्ट्रिक बसें चलाने की योजना बना रहे हैं।'],
    ['Zero-sum game', 'ज़ीरो-सम गेम', 'ऐसी स्थिति जहाँ एक की जीत दूसरे की हार पर टिकी हो', 'Modern climate action cannot be treated as a zero-sum game.', 'आधुनिक जलवायु कार्रवाई को एक पक्ष की हार-जीत का खेल नहीं माना जा सकता।'],
    ['Read the tea leaves', 'रीड द टी लीव्ज़', 'संकेतों से भविष्य की दिशा या रुझान का अनुमान लगाना', 'Bond traders read the tea leaves in every central bank speech.', 'बॉन्ड कारोबारी हर केंद्रीय बैंक भाषण के संकेतों से भविष्य का अंदाज़ा लगाते हैं।'],
    ['Weather the storm', 'वेदर द स्टॉर्म', 'कठिन संकट से सुरक्षित निकल आना', 'Diversified exporters managed to weather the global freight storm.', 'विविध उत्पादों वाले निर्यातक वैश्विक माल-भाड़ा संकट से सुरक्षित निकल आए।'],
    ['Kick the can down the road', 'किक द कैन डाउन द रोड', 'कठिन फ़ैसले को आगे के लिए टालते रहना', 'Delaying fiscal reform merely kicks the can down the road.', 'वित्तीय सुधार में देरी करना केवल समस्या को आगे टालने जैसा है।'],
    ['A level playing field', 'अ लेवल प्लेइंग फ़ील्ड', 'सभी के लिए समान और निष्पक्ष अवसर', 'Fair competition rules ensure a level playing field for small startups.', 'निष्पक्ष प्रतिस्पर्धा नियम छोटे स्टार्टअप्स के लिए समान अवसर सुनिश्चित करते हैं।'],
    ['Acid test / Litmus test', 'ऐसिड टेस्ट / लिटमस टेस्ट', 'असली और निर्णायक परीक्षा', 'Monsoon preparedness is the annual litmus test for municipal governance.', 'मानसून की तैयारी नगर प्रशासन की वार्षिक निर्णायक परीक्षा होती है।'],
    ['Watershed moment', 'वॉटरशेड मोमेंट', 'ऐतिहासिक और निर्णायक मोड़', 'UPI adoption became a watershed moment for instant retail payments.', 'यूपीआई अपनाना त्वरित खुदरा भुगतान के लिए एक ऐतिहासिक मोड़ बन गया।'],
    ['Move the needle', 'मूव द नीडल', 'स्पष्ट और मापने योग्य बदलाव लाना', 'Targeted skilling programmes genuinely move the needle on rural incomes.', 'लक्षित कौशल कार्यक्रम ग्रामीण आय में वास्तविक बदलाव लाते हैं।'],
    ['Bear the brunt of', 'बेयर द ब्रंट ऑफ़', 'किसी संकट का सबसे बड़ा नुक़सान झेलना', 'Small farmers often bear the brunt of unseasonal hailstorms.', 'छोटे किसान अक्सर बेमौसम ओलावृष्टि की सबसे बड़ी मार झेलते हैं।'],
    ['Double-edged sword', 'डबल-एज्ड सोर्ड', 'दोधारी तलवार (लाभ व ख़तरा दोनों वाला)', 'Generative AI is a double-edged sword for cybersecurity teams.', 'साइबर सुरक्षा टीमों के लिए जेनरेटिव एआई एक दोधारी तलवार है।'],
    ['Tip of the iceberg', 'टिप ऑफ़ द आइसबर्ग', 'किसी बड़ी समस्या का केवल छोटा-सा दिखने वाला हिस्सा', 'Reported phishing cases are merely the tip of the iceberg.', 'दर्ज किए गए फ़िशिंग मामले बड़ी समस्या का केवल एक छोटा हिस्सा हैं।'],
    ['On the anvil', 'ऑन द ऐनविल', 'तैयारी या चर्चा के अंतिम चरण में (प्रस्तावित)', 'Several rail modernization bills are currently on the anvil.', 'रेल आधुनिकीकरण से जुड़े कई विधेयक अभी विचाराधीन व तैयार हैं।'],
    ['At the helm of', 'ऐट द हेल्म ऑफ़', 'नेतृत्व या संचालन की कमान सँभाले होना', 'With a seasoned economist at the helm, inflation eased steadily.', 'अनुभवी अर्थशास्त्री के नेतृत्व में महंगाई धीरे-धीरे कम हुई।'],
    ['Caught in the crossfire', 'कॉट इन द क्रॉसफ़ायर', 'दो पक्षों के विवाद के बीच पिस जाना', 'Small businesses were caught in the crossfire of trade tariff disputes.', 'छोटे व्यवसाय व्यापारिक शुल्क विवादों के बीच फँस गए।'],
    ['A shot in the arm', 'अ शॉट इन द आर्म', 'नई ऊर्जा, उत्साह या मदद देने वाला क़दम', 'Tax incentives acted as a shot in the arm for clean-tech manufacturing.', 'कर प्रोत्साहन ने स्वच्छ-तकनीक विनिर्माण को नई ऊर्जा दी।'],
    ['Writing on the wall', 'राइटिंग ऑन द वॉल', 'आने वाले संकट या बदलाव के स्पष्ट संकेत', 'Falling subscriber numbers showed the writing on the wall for print ads.', 'घटती ग्राहक संख्या ने प्रिंट विज्ञापनों के लिए स्पष्ट संकेत दे दिए।'],
    ['Red herring', 'रेड हेरिंग', 'मुख्य मुद्दे से ध्यान भटकाने वाली बात', 'Critics dismissed the minor rumour as a political red herring.', 'आलोचकों ने छोटी अफ़वाह को मुख्य मुद्दे से ध्यान भटकाने वाला बताया।'],
    ['Cross the Rubicon', 'क्रॉस द रूबिकॉन', 'ऐसा निर्णायक क़दम उठाना जहाँ से पीछे लौटना संभव न हो', 'Switching entire grids to renewables meant crossing the Rubicon on coal.', 'पूरे ग्रिड को नवीकरणीय ऊर्जा पर लाना एक अपरिवर्तनीय निर्णायक क़दम था।'],
    ['Carrot-and-stick approach', 'कैरट-ऐंड-स्टिक अप्रोच', 'प्रोत्साहन (इनाम) और दंड दोनों की मिली-जुली नीति', 'Regulators use a carrot-and-stick approach for green industrial compliance.', 'नियामक हरित औद्योगिक अनुपालन के लिए प्रोत्साहन व जुर्माने दोनों की नीति अपनाते हैं।']
  ];

  // Editorial Context Sentences & Headline Phrase Builders (generates 1,200+ News Phrases across IN/US/UK!)
  const NEWS_FRAMES = [
    ['Indian Editorial (The Hindu / Express)', 'The editorial warned against', 'द एडिटोरियल वॉर्न्ड अगेंस्ट', 'संपादकीय ने इसके विरुद्ध चेतावनी दी — ', 'the editorial warned against'],
    ['Indian Editorial (The Hindu / Express)', 'Supreme Court scrutiny focused on', 'सुप्रीम कोर्ट स्क्रूटिनी फ़ोकस्ड ऑन', 'सर्वोच्च न्यायालय की गहन जाँच इस पर केंद्रित रही — ', 'supreme court scrutiny'],
    ['Indian Editorial (The Hindu / Express)', 'Economic commentators highlighted', 'इकॉनॉमिक कॉमेंटेटर्स हाइलाइटेड', 'आर्थिक विश्लेषकों ने इसे प्रमुखता से उठाया — ', 'economic commentators'],
    ['US & UK News (NYT / Guardian / BBC)', 'Global headlines debated the impact of', 'ग्लोबल हेडलाइंस डिबेटेड द इम्पैक्ट ऑफ़', 'वैश्विक सुर्ख़ियों में इसके प्रभाव पर बहस हुई — ', 'global headlines'],
    ['US & UK News (NYT / Guardian / BBC)', 'Central banks monitored trends in', 'सेंट्रल बैंक्स मॉनिटर्ड ट्रेंड्स इन', 'केंद्रीय बैंकों ने इस रुझान पर नज़र रखी — ', 'central banks'],
    ['US & UK News (NYT / Guardian / BBC)', 'Policy analysts examined solutions for', 'पॉलिसी ऐनालिस्ट्स एग्ज़ैमिन्ड सॉल्यूशंस फ़ॉर', 'नीति विश्लेषकों ने इसके समाधान तलाशे — ', 'policy analysts'],
    ['AI & Tech Journalism (2021–2026)', 'Tech regulators proposed rules covering', 'टेक रेग्युलेटर्स प्रपोज़्ड रूल्स कवरिंग', 'प्रौद्योगिकी नियामकों ने इसके नियम प्रस्तावित किए — ', 'tech regulators'],
    ['Climate & Trade News (2021–2026)', 'International summits stressed action on', 'इंटरनेशनल समिट्स स्ट्रेस्ड ऐक्शन ऑन', 'अंतरराष्ट्रीय शिखर सम्मेलनों ने इस पर कार्रवाई पर ज़ोर दिया — ', 'international summits']
  ];

  function expandNewspaperEditorialVocab(vault) {
    if (!vault || !Array.isArray(vault.words)) return;
    const seen = new Set(vault.words.map((w) => String(w.word || '').toLowerCase().trim()));
    const phraseSeen = new Set((vault.phrases || []).map((p) => String(p.en || '').toLowerCase().trim()));
    const idiomSeen = new Set((vault.idioms || []).map((i) => String(i.en || '').toLowerCase().trim()));

    NEWSPAPER_VOCAB.forEach((row) => {
      const word = row[0];
      const pronHi = row[1];
      const meaningHi = row[2];
      const pos = row[3];
      const cat = row[4];
      const srcTag = row[5];
      const exEn = row[6];
      const exHi = row[7];
      const low = word.toLowerCase().trim();

      if (!seen.has(low)) {
        seen.add(low);
        vault.words.push({
          letter: word.charAt(0).toUpperCase(),
          word: word,
          pronHi: pronHi,
          meaningHi: meaningHi,
          roman: low,
          category: cat,
          pos: pos,
          flags: ['Newspaper & Editorial', 'Exam Essential', 'Formal / Academic'],
          usageEn: srcTag + ' • Key 2021–2026 Editorial & News Vocabulary',
          exampleEn: exEn,
          exampleHi: exHi
        });
      }

      if (exEn && !phraseSeen.has(exEn.toLowerCase().trim())) {
        phraseSeen.add(exEn.toLowerCase().trim());
        vault.phrases.push({
          category: cat,
          en: exEn,
          pronHi: pronHi + ' — समाचार प्रयोग',
          hi: exHi,
          roman: low
        });
      }

      // Pair core newspaper terms with journalistic headline frames (produces 800+ clean bilingual news phrases)
      for (let fi = 0; fi < NEWS_FRAMES.length; fi += 1) {
        const fr = NEWS_FRAMES[fi];
        const phrEn = fr[1] + ' "' + low + '"';
        const keyP = phrEn.toLowerCase();
        if (!phraseSeen.has(keyP)) {
          phraseSeen.add(keyP);
          vault.phrases.push({
            category: fr[0],
            en: phrEn,
            pronHi: fr[2] + ' ' + pronHi,
            hi: fr[3] + word + ' (' + meaningHi + ')',
            roman: fr[4] + ' ' + low
          });
        }
      }
    });

    NEWSPAPER_IDIOMS.forEach((idRow) => {
      const en = idRow[0];
      const pronHi = idRow[1];
      const meaningHi = idRow[2];
      const exEn = idRow[3];
      const exHi = idRow[4];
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
          category: 'Editorial Idioms & Phrases (2021–2026)',
          en: en,
          pronHi: pronHi,
          hi: meaningHi,
          roman: k
        });
      }
    });
  }

  global.GrammarData.expandNewspaperEditorialVocab = expandNewspaperEditorialVocab;
})(window);
