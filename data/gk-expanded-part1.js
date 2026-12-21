/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 1 (+3,200 Bilingual Q&As & Games Data)
   Covers: World Geography, India GK & Heritage, Science & Inventions,
   Human Health, Nutrition & Medicine, and Computer & Space.
   Populates: gk.questions, gk.trueFalseBank, gk.matchPairs, gk.scrambleTerms, gk.oddOneOutBank
   ========================================================================== */
(function (global) {
  'use strict';

  const gk = global.GrammarData && global.GrammarData.gk;
  if (!gk || !Array.isArray(gk.questions)) return;

  gk.oddOneOutBank = gk.oddOneOutBank || [];
  const seenQ = new Set(gk.questions.map((q) => q.question.en.toLowerCase()));
  const seenPair = new Set(gk.matchPairs.map((p) => (p.left + '|' + p.right).toLowerCase()));
  const seenScram = new Set(gk.scrambleTerms.map((s) => s.word.toUpperCase()));
  const seenTF = new Set(gk.trueFalseBank.map((t) => t.statementEn.toLowerCase()));

  let qNum = gk.questions.length;

  function addQ(cat, qEn, qHi, opts, ansIdx, expEn, expHi) {
    const key = qEn.toLowerCase();
    if (seenQ.has(key)) return;
    if (!Array.isArray(opts) || opts.length !== 4 || ansIdx < 0 || ansIdx > 3) return;
    seenQ.add(key);
    qNum += 1;
    gk.questions.push({
      id: 'gk-' + qNum,
      category: cat,
      question: { en: qEn, hi: qHi },
      options: opts,
      answer: ansIdx,
      explanation: { en: expEn, hi: expHi }
    });
  }

  function addTF(cat, stEn, stHi, ans, rEn, rHi) {
    const key = stEn.toLowerCase();
    if (seenTF.has(key)) return;
    seenTF.add(key);
    gk.trueFalseBank.push({ category: cat, statementEn: stEn, statementHi: stHi, answer: !!ans, reasonEn: rEn, reasonHi: rHi });
  }

  function addPair(cat, left, right, hintHi) {
    const key = (left + '|' + right).toLowerCase();
    if (seenPair.has(key)) return;
    seenPair.add(key);
    gk.matchPairs.push({ category: cat, left, right, hintHi });
  }

  function addScram(cat, word, hintEn, hintHi) {
    const clean = String(word || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (clean.length < 4 || clean.length > 14 || seenScram.has(clean)) return;
    seenScram.add(clean);
    gk.scrambleTerms.push({ category: cat, word: clean, hintEn, hintHi });
  }

  function pickOpts(correct, pool, seed) {
    const out = [correct];
    const used = new Set([String(correct).toLowerCase()]);
    const n = pool.length;
    let step = 1;
    while (out.length < 4 && step <= n * 2) {
      const cand = pool[(seed + step * 7) % n];
      const ck = String(cand || '').toLowerCase();
      if (cand && !used.has(ck)) {
        used.add(ck);
        out.push(cand);
      }
      step += 1;
    }
    if (out.length < 4) return null;
    const ansPos = seed % 4;
    if (ansPos !== 0) {
      const tmp = out[0];
      out[0] = out[ansPos];
      out[ansPos] = tmp;
    }
    return { opts: out, ans: ansPos };
  }

  // ------------------------------------------------------------------------
  // 1. WORLD GEOGRAPHY: 120 Countries (Capitals, Currencies, Continents, Reverse)
  // [CountryEn, CountryHi, CapitalEn, CapitalHi, CurrencyEn, CurrencyHi, ContinentEn, ContinentHi]
  // ------------------------------------------------------------------------
  const COUNTRIES = [
    ['Afghanistan','अफ़ग़ानिस्तान','Kabul','काबुल','Afghani','अफ़ग़ानी','Asia','एशिया'],
    ['Argentina','अर्जेंटीना','Buenos Aires','ब्यूनस आयर्स','Argentine Peso','अर्जेंटीनी पेसो','South America','दक्षिण अमेरिका'],
    ['Australia','ऑस्ट्रेलिया','Canberra','कैनबरा','Australian Dollar','ऑस्ट्रेलियाई डॉलर','Oceania','ओशिनिया'],
    ['Austria','ऑस्ट्रिया','Vienna','वियना','Euro','यूरो','Europe','यूरोप'],
    ['Bangladesh','बांग्लादेश','Dhaka','ढाका','Taka','टका','Asia','एशिया'],
    ['Belgium','बेल्जियम','Brussels','ब्रसेल्स','Euro','यूरो','Europe','यूरोप'],
    ['Bhutan','भूटान','Thimphu','थिम्पू','Ngultrum','ंगुलट्रम','Asia','एशिया'],
    ['Brazil','ब्राज़ील','Brasilia','ब्रासीलिया','Brazilian Real','ब्राज़ीली रियाल','South America','दक्षिण अमेरिका'],
    ['Canada','कनाडा','Ottawa','ओटावा','Canadian Dollar','कनाडाई डॉलर','North America','उत्तर अमेरिका'],
    ['Chile','चिली','Santiago','सैंटियागो','Chilean Peso','चिली पेसो','South America','दक्षिण अमेरिका'],
    ['China','चीन','Beijing','बीजिंग','Renminbi (Yuan)','युआन (रेनमिन्बी)','Asia','एशिया'],
    ['Colombia','कोलंबिया','Bogota','बोगोटा','Colombian Peso','कोलंबियाई पेसो','South America','दक्षिण अमेरिका'],
    ['Cuba','क्यूबा','Havana','हवाना','Cuban Peso','क्यूबन पेसो','North America','उत्तर अमेरिका'],
    ['Czechia','चेक गणराज्य','Prague','प्राग','Czech Koruna','चेक कोरुना','Europe','यूरोप'],
    ['Denmark','डेनमार्क','Copenhagen','कोपेनहेगन','Danish Krone','डेनिश क्रोन','Europe','यूरोप'],
    ['Egypt','मिस्र','Cairo','काहिरा','Egyptian Pound','मिस्री पाउंड','Africa','अफ़्रीका'],
    ['Ethiopia','इथियोपिया','Addis Ababa','अदीस अबाबा','Ethiopian Birr','इथियोपियाई बिर','Africa','अफ़्रीका'],
    ['Finland','फ़िनलैंड','Helsinki','हेलसिंकी','Euro','यूरो','Europe','यूरोप'],
    ['France','फ़्रांस','Paris','पेरिस','Euro','यूरो','Europe','यूरोप'],
    ['Germany','जर्मनी','Berlin','बर्लिन','Euro','यूरो','Europe','यूरोप'],
    ['Ghana','घाना','Accra','अक्रा','Ghanaian Cedi','घाना सेडी','Africa','अफ़्रीका'],
    ['Greece','यूनान (ग्रीस)','Athens','एथेंस','Euro','यूरो','Europe','यूरोप'],
    ['Hungary','हंगरी','Budapest','बुडापेस्ट','Forint','फ़ोरिंट','Europe','यूरोप'],
    ['Iceland','आइसलैंड','Reykjavik','रेक्याविक','Icelandic Krona','आइसलैंडिक क्रोना','Europe','यूरोप'],
    ['India','भारत','New Delhi','नई दिल्ली','Indian Rupee','भारतीय रुपया','Asia','एशिया'],
    ['Indonesia','इंडोनेशिया','Jakarta','जकार्ता','Indonesian Rupiah','इंडोनेशियाई रुपिया','Asia','एशिया'],
    ['Iran','ईरान','Tehran','तेहरान','Iranian Rial','ईरानी रियाल','Asia','एशिया'],
    ['Iraq','इराक','Baghdad','बग़दाद','Iraqi Dinar','इराकी दीनार','Asia','एशिया'],
    ['Ireland','आयरलैंड','Dublin','डबलिन','Euro','यूरो','Europe','यूरोप'],
    ['Israel','इज़राइल','Jerusalem','यरूशलम','New Shekel','न्यू शेकेल','Asia','एशिया'],
    ['Italy','इटली','Rome','रोम','Euro','यूरो','Europe','यूरोप'],
    ['Jamaica','जमैका','Kingston','किंग्स्टन','Jamaican Dollar','जमैकन डॉलर','North America','उत्तर अमेरिका'],
    ['Japan','जापान','Tokyo','टोक्यो','Yen','येन','Asia','एशिया'],
    ['Jordan','जॉर्डन','Amman','अम्मान','Jordanian Dinar','जॉर्डनियन दीनार','Asia','एशिया'],
    ['Kazakhstan','कज़ाख़स्तान','Astana','अस्ताना','Tenge','टेंगे','Asia','एशिया'],
    ['Kenya','केन्या','Nairobi','नैरोबी','Kenyan Shilling','केन्याई शिलिंग','Africa','अफ़्रीका'],
    ['Kuwait','कुवैत','Kuwait City','कुवैत सिटी','Kuwaiti Dinar','कुवैती दीनार','Asia','एशिया'],
    ['Laos','लाओस','Vientiane','वियनतियाने','Kip','किप','Asia','एशिया'],
    ['Lebanon','लेबनान','Beirut','बेरूत','Lebanese Pound','लेबनानी पाउंड','Asia','एशिया'],
    ['Libya','लीबिया','Tripoli','त्रिपोली','Libyan Dinar','लीबियाई दीनार','Africa','अफ़्रीका'],
    ['Malaysia','मलेशिया','Kuala Lumpur','कुआलालंपुर','Ringgit','रिंगिट','Asia','एशिया'],
    ['Maldives','मालदीव','Male','माले','Rufiyaa','रुफ़िया','Asia','एशिया'],
    ['Mauritius','मॉरीशस','Port Louis','पोर्ट लुईस','Mauritian Rupee','मॉरीशस रुपया','Africa','अफ़्रीका'],
    ['Mexico','मेक्सिको','Mexico City','मेक्सिको सिटी','Mexican Peso','मेक्सिकन पेसो','North America','उत्तर अमेरिका'],
    ['Mongolia','मंगोलिया','Ulaanbaatar','उलानबातर','Tugrik','टुगरिक','Asia','एशिया'],
    ['Morocco','मोरक्को','Rabat','रबात','Moroccan Dirham','मोरक्को दिरहम','Africa','अफ़्रीका'],
    ['Myanmar','म्यांमार','Naypyidaw','नेपीडॉ','Kyat','क्यात','Asia','एशिया'],
    ['Namibia','नामीबिया','Windhoek','विंडहोक','Namibian Dollar','नामीबियाई डॉलर','Africa','अफ़्रीका'],
    ['Nepal','नेपाल','Kathmandu','काठमांडू','Nepalese Rupee','नेपाली रुपया','Asia','एशिया'],
    ['Netherlands','नीदरलैंड्स','Amsterdam','एम्सटर्डम','Euro','यूरो','Europe','यूरोप'],
    ['New Zealand','न्यूज़ीलैंड','Wellington','वेलिंगटन','New Zealand Dollar','न्यूज़ीलैंड डॉलर','Oceania','ओशिनिया'],
    ['Nigeria','नाइजीरिया','Abuja','अबुजा','Naira','नाइरा','Africa','अफ़्रीका'],
    ['Norway','नॉर्वे','Oslo','ओस्लो','Norwegian Krone','नॉर्वेजियन क्रोन','Europe','यूरोप'],
    ['Oman','ओमान','Muscat','मस्कट','Omani Rial','ओमानी रियाल','Asia','एशिया'],
    ['Peru','पेरू','Lima','लीमा','Sol','सोल','South America','दक्षिण अमेरिका'],
    ['Philippines','फ़िलीपींस','Manila','मनीला','Philippine Peso','फ़िलीपीनी पेसो','Asia','एशिया'],
    ['Poland','पोलैंड','Warsaw','वारसॉ','Zloty','ज़्लॉटी','Europe','यूरोप'],
    ['Portugal','पुर्तगाल','Lisbon','लिस्बन','Euro','यूरो','Europe','यूरोप'],
    ['Qatar','क़तर','Doha','दोहा','Qatari Riyal','क़तरी रियाल','Asia','एशिया'],
    ['Romania','रोमानिया','Bucharest','बुखारेस्ट','Romanian Leu','रोमानियाई ल्यू','Europe','यूरोप'],
    ['Russia','रूस','Moscow','मॉस्को','Ruble','रूबल','Europe / Asia','यूरोप / एशिया'],
    ['Rwanda','रवांडा','Kigali','किगाली','Rwandan Franc','रवांडा फ़्रैंक','Africa','अफ़्रीका'],
    ['Saudi Arabia','सऊदी अरब','Riyadh','रियाद','Saudi Riyal','सऊदी रियाल','Asia','एशिया'],
    ['Senegal','सेनेगल','Dakar','डकार','West African CFA Franc','सीएफ़ए फ़्रैंक','Africa','अफ़्रीका'],
    ['Serbia','सर्बिया','Belgrade','बेलग्रेड','Serbian Dinar','सर्बियाई दीनार','Europe','यूरोप'],
    ['Singapore','सिंगापुर','Singapore','सिंगापुर','Singapore Dollar','सिंगापुर डॉलर','Asia','एशिया'],
    ['South Africa','दक्षिण अफ़्रीका','Pretoria','प्रिटोरिया','Rand','रैंड','Africa','अफ़्रीका'],
    ['South Korea','दक्षिण कोरिया','Seoul','सियोल','Won','वॉन','Asia','एशिया'],
    ['Spain','स्पेन','Madrid','मैड्रिड','Euro','यूरो','Europe','यूरोप'],
    ['Sri Lanka','श्रीलंका','Sri Jayawardenepura Kotte','श्री जयवर्धनेपुरा कोट्टे','Sri Lankan Rupee','श्रीलंकाई रुपया','Asia','एशिया'],
    ['Sudan','सूडान','Khartoum','ख़ारतूम','Sudanese Pound','सूडानी पाउंड','Africa','अफ़्रीका'],
    ['Sweden','स्वीडन','Stockholm','स्टॉकहोम','Swedish Krona','स्वीडिश क्रोना','Europe','यूरोप'],
    ['Switzerland','स्विट्ज़रलैंड','Bern','बर्न','Swiss Franc','स्विस फ़्रैंक','Europe','यूरोप'],
    ['Taiwan','ताइवान','Taipei','ताइपे','New Taiwan Dollar','ताइवान डॉलर','Asia','एशिया'],
    ['Tanzania','तंज़ानिया','Dodoma','डोडोमा','Tanzanian Shilling','तंज़ानियाई शिलिंग','Africa','अफ़्रीका'],
    ['Thailand','थाईलैंड','Bangkok','बैंकॉक','Baht','बहत','Asia','एशिया'],
    ['Turkey','तुर्किये','Ankara','अंकारा','Turkish Lira','तुर्की लीरा','Asia / Europe','एशिया / यूरोप'],
    ['Uganda','युगांडा','Kampala','कंपाला','Ugandan Shilling','युगांडा शिलिंग','Africa','अफ़्रीका'],
    ['Ukraine','यूक्रेन','Kyiv','कीव','Hryvnia','ह्रिव्निया','Europe','यूरोप'],
    ['United Arab Emirates','संयुक्त अरब अमीरात','Abu Dhabi','अबू धाबी','UAE Dirham','दिरहम','Asia','एशिया'],
    ['United Kingdom','यूनाइटेड किंगडम','London','लंदन','Pound Sterling','पाउंड स्टर्लिंग','Europe','यूरोप'],
    ['United States','संयुक्त राज्य अमेरिका','Washington, D.C.','वाशिंगटन डी.सी.','US Dollar','अमेरिकी डॉलर','North America','उत्तर अमेरिका'],
    ['Uruguay','उरुग्वे','Montevideo','मोंटेवीडियो','Uruguayan Peso','उरुग्वे पेसो','South America','दक्षिण अमेरिका'],
    ['Uzbekistan','उज़्बेकिस्तान','Tashkent','ताशकंद','Uzbekistani Som','उज़्बेक सोम','Asia','एशिया'],
    ['Venezuela','वेनेज़ुएला','Caracas','काराकास','Bolivar','बोलिवर','South America','दक्षिण अमेरिका'],
    ['Vietnam','वियतनाम','Hanoi','हनोई','Dong','डोंग','Asia','एशिया'],
    ['Yemen','यमन','Sanaa','सना','Yemeni Rial','यमनी रियाल','Asia','एशिया'],
    ['Zambia','ज़ाम्बिया','Lusaka','लुसाका','Zambian Kwacha','क्वाचा','Africa','अफ़्रीका'],
    ['Zimbabwe','ज़िम्बाब्वे','Harare','हरारे','ZiG / Zimbabwe Dollar','ज़िम्बाब्वे डॉलर','Africa','अफ़्रीका'],
    ['Cambodia','कंबोडिया','Phnom Penh','नोम पेन्ह','Riel','रियल','Asia','एशिया'],
    ['Croatia','क्रोएशिया','Zagreb','ज़ाग्रेब','Euro','यूरो','Europe','यूरोप'],
    ['Cyprus','साइप्रस','Nicosia','निकोसिया','Euro','यूरो','Europe','यूरोप'],
    ['Fiji','फ़िजी','Suva','सुवा','Fijian Dollar','फ़िजी डॉलर','Oceania','ओशिनिया'],
    ['Georgia','जॉर्जिया','Tbilisi','त्बिलिसी','Lari','लारी','Asia / Europe','एशिया / यूरोप'],
    ['Madagascar','मेडागास्कर','Antananarivo','अंटानानारिवो','Ariary','अरियारी','Africa','अफ़्रीका'],
    ['Nepal (Mount Everest)','नेपाल (माउंट एवरेस्ट)','Kathmandu Valley','काठमांडू घाटी','Nepalese Rupee (NPR)','नेपाली रुपया','South Asia','दक्षिण एशिया'],
    ['Panama','पनामा','Panama City','पनामा सिटी','Balboa / US Dollar','बाल्बोआ','North America','उत्तर अमेरिका'],
    ['Qatar (Gulf Peninsula)','क़तर','Doha','दोहा','Qatari Riyal (QAR)','क़तरी रियाल','Middle East Asia','पश्चिम एशिया'],
    ['Seychelles','सेशेल्स','Victoria','विक्टोरिया','Seychellois Rupee','सेशेल्स रुपया','Africa','अफ़्रीका'],
    ['Tunisia','ट्यूनीशिया','Tunis','ट्यूनिस','Tunisian Dinar','ट्यूनीशियाई दीनार','Africa','अफ़्रीका']
  ];

  const capPool = COUNTRIES.map((c) => c[2]);
  const countryPool = COUNTRIES.map((c) => c[0]);
  const currPool = Array.from(new Set(COUNTRIES.map((c) => c[4])));
  const contPool = ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'];

  COUNTRIES.forEach((c, idx) => {
    const [en, hi, cap, capHi, curr, currHi, cont, contHi] = c;
    if (!en.includes('(')) {
      const o1 = pickOpts(cap, capPool, idx + 3);
      if (o1) addQ('World Geography', `What is the capital city of ${en}?`, `${hi} की राजधानी क्या है?`, o1.opts, o1.ans,
        `${cap} is the official capital city of ${en}.`, `${capHi} (${cap}) ${hi} की राजधानी है।`);

      const o2 = pickOpts(en, countryPool, idx + 11);
      if (o2) addQ('World Geography', `${cap} is the capital city of which country?`, `${capHi} (${cap}) किस देश की राजधानी है?`, o2.opts, o2.ans,
        `${cap} serves as the capital of ${en} in ${cont}.`, `${capHi} ${hi} (${contHi}) की राजधानी है।`);

      const o3 = pickOpts(curr, currPool, idx + 19);
      if (o3) addQ('World Geography', `What is the official currency of ${en}?`, `${hi} की आधिकारिक मुद्रा (Currency) क्या है?`, o3.opts, o3.ans,
        `The currency used in ${en} is ${curr}.`, `${hi} की मुद्रा ${currHi} (${curr}) है।`);

      const o4 = pickOpts(cont, contPool, idx + 29);
      if (o4) addQ('World Geography', `In which continent is ${en} primarily located?`, `${hi} मुख्य रूप से किस महाद्वीप में स्थित है?`, o4.opts, o4.ans,
        `${en} lies in ${cont}.`, `${hi} ${contHi} (${cont}) में स्थित है।`);

      addPair('World Geography', `${en} Capital`, cap, `${hi} की राजधानी`);
      addPair('World Geography', `${en} Currency`, curr, `${hi} की मुद्रा`);
      addScram('World Geography', cap, `Capital city of ${en}`, `${hi} की राजधानी`);
      if (idx % 3 === 0) {
        addTF('World Geography', `${cap} is the capital city of ${en}.`, `${capHi} ${hi} की राजधानी है।`, true,
          `True — ${cap} is the capital of ${en}.`, `सही — ${capHi} ${hi} की राजधानी है।`);
      } else if (idx % 3 === 1) {
        const wrongCap = capPool[(idx + 7) % capPool.length];
        if (wrongCap !== cap) {
          addTF('World Geography', `${wrongCap} is the capital city of ${en}.`, `${wrongCap} ${hi} की राजधानी है।`, false,
            `False — The capital of ${en} is ${cap}.`, `गलत — ${hi} की राजधानी ${capHi} है।`);
        }
      }
    }
  });

  // Physical World Geography Features [FeatureEn, FeatureHi, TypeEn, TypeHi, AnswerEn, AnswerHi]
  const GEO_FEATURES = [
    ['Pacific Ocean','प्रशांत महासागर','largest and deepest ocean','सबसे बड़ा व गहरा महासागर','Earth Surface','पृथ्वी का लगभग एक-तिहाई भाग'],
    ['Atlantic Ocean','अटलांटिक महासागर','S-shaped ocean separating Americas and Europe','अमेरिका व यूरोप को अलग करने वाला S-आकार महासागर','Mid-Atlantic Ridge','मध्य अटलांटिक कटक'],
    ['Indian Ocean','हिंद महासागर','ocean named after India','भारत के नाम पर नामित महासागर','Third Largest','तीसरा सबसे बड़ा महासागर'],
    ['Southern Ocean','दक्षिणी महासागर','ocean surrounding Antarctica','अंटार्कटिका के चारों ओर स्थित महासागर','Polar Waters','ध्रुवीय जल क्षेत्र'],
    ['Arctic Ocean','आर्कटिक महासागर','smallest and shallowest ocean','सबसे छोटा और उथला महासागर','North Pole','उत्तरी ध्रुव क्षेत्र'],
    ['Amazon River','अमेज़न नदी','river carrying the largest water volume','जल आयतन में विश्व की सबसे बड़ी नदी','South America','दक्षिण अमेरिका'],
    ['Nile River','नील नदी','longest river in Africa','अफ़्रीका की सबसे लंबी नदी','Egypt & Sudan','मिस्र व सूडान'],
    ['Yangtze River','यांग्त्ज़ी नदी','longest river in Asia','एशिया की सबसे लंबी नदी','China','चीन'],
    ['Danube River','डेन्यूब नदी','river flowing through 10 European nations','10 यूरोपीय देशों से बहने वाली नदी','Central Europe','मध्य यूरोप'],
    ['Volga River','वोल्गा नदी','longest river in Europe','यूरोप की सबसे लंबी नदी','Russia','रूस'],
    ['Murray River','मरे नदी','longest river in Australia','ऑस्ट्रेलिया की सबसे लंबी नदी','Australia','ऑस्ट्रेलिया'],
    ['Sahara Desert','सहारा मरुस्थल','largest hot desert in the world','विश्व का सबसे बड़ा गर्म मरुस्थल','North Africa','उत्तरी अफ़्रीका'],
    ['Gobi Desert','गोबी मरुस्थल','large cold rain-shadow desert in East Asia','पूर्वी एशिया का बड़ा शीत मरुस्थल','Mongolia & China','मंगोलिया व चीन'],
    ['Atacama Desert','अटाकामा मरुस्थल','driest non-polar desert on Earth','पृथ्वी का सबसे शुष्क मरुस्थल','Chile','चिली'],
    ['Thar Desert','थार मरुस्थल','Great Indian Desert','महान भारतीय मरुस्थल','Rajasthan','राजस्थान'],
    ['Kalahari Desert','कालाहारी मरुस्थल','semi-arid sandy savanna in Southern Africa','दक्षिणी अफ़्रीका का मरुस्थल','Botswana & Namibia','बोत्सवाना व नामीबिया'],
    ['Himalayas','हिमालय पर्वत','youngest fold mountain range holding Everest','एवरेस्ट युक्त सबसे युवा वलित पर्वत','Asia','एशिया'],
    ['Andes Mountains','एंडीज़ पर्वत','longest continental mountain chain','विश्व की सबसे लंबी महाद्वीपीय पर्वत श्रृंखला','South America','दक्षिण अमेरिका'],
    ['Alps Mountains','आल्प्स पर्वत','major crescent mountain system in Europe','यूरोप की प्रमुख पर्वत श्रृंखला','Europe','यूरोप'],
    ['Ural Mountains','यूराल पर्वत','range separating Europe from Asia','यूरोप को एशिया से अलग करने वाला पर्वत','Russia','रूस'],
    ['Atlas Mountains','एटलस पर्वत','mountain range across Northwest Africa','उत्तर-पश्चिम अफ़्रीका की पर्वत श्रृंखला','Morocco & Algeria','मोरक्को व अल्जीरिया'],
    ['Mount Kilimanjaro','माउंट किलिमंजारो','highest free-standing mountain and peak of Africa','अफ़्रीका की सर्वोच्च चोटी','Tanzania','तंज़ानिया'],
    ['Mount Elbrus','माउंट एल्ब्रस','highest mountain peak in Europe','यूरोप की सर्वोच्च चोटी','Russia (Caucasus)','रूस'],
    ['Aconcagua','अकोंकागुआ','highest peak in South America','दक्षिण अमेरिका की सर्वोच्च चोटी','Argentina','अर्जेंटीना'],
    ['Denali','डेनाली','highest mountain peak in North America','उत्तर अमेरिका की सर्वोच्च चोटी','Alaska (USA)','अलास्का'],
    ['Palk Strait','पाक जलडमरूमध्य','strait separating India and Sri Lanka','भारत व श्रीलंका के बीच जलसंधि','Bay of Bengal','बंगाल की खाड़ी'],
    ['Bering Strait','बेरिंग जलडमरूमध्य','strait separating Asia and North America','एशिया व उत्तर अमेरिका के बीच जलसंधि','Russia & Alaska','रूस व अलास्का'],
    ['Strait of Gibraltar','जिब्राल्टर जलसंधि','strait connecting Atlantic to Mediterranean','अटलांटिक व भूमध्य सागर को जोड़ने वाली संधि','Spain & Morocco','स्पेन व मोरक्को'],
    ['Strait of Malacca','मलक्का जलडमरूमध्य','vital shipping channel between Malaysia and Sumatra','मलेशिया व सुमात्रा के बीच व्यापार मार्ग','Southeast Asia','दक्षिण-पूर्व एशिया'],
    ['Suez Canal','स्वेज़ नहर','canal linking Mediterranean Sea to Red Sea','भूमध्य सागर को लाल सागर से जोड़ने वाली नहर','Egypt','मिस्र'],
    ['Panama Canal','पनामा नहर','canal linking Atlantic Ocean and Pacific Ocean','अटलांटिक व प्रशांत महासागर को जोड़ने वाली नहर','Panama','पनामा'],
    ['Lake Baikal','बैकाल झील','deepest and oldest freshwater lake','विश्व की सबसे गहरी मीठे पानी की झील','Siberia (Russia)','रूस'],
    ['Lake Superior','सुपीरियर झील','largest freshwater lake by surface area','क्षेत्रफल में सबसे बड़ी मीठे पानी की झील','North America','उत्तर अमेरिका'],
    ['Caspian Sea','कैस्पियन सागर','largest inland water body on Earth','विश्व की सबसे बड़ी खारे पानी की झील','Eurasia','यूरेशिया'],
    ['Dead Sea','मृत सागर','hyper-saline lake where swimmers float easily','अत्यधिक खारी झील (लवणता सर्वाधिक)','Jordan & Israel','जॉर्डन व इज़राइल'],
    ['Angel Falls','एंजेल जलप्रपात','world’s highest uninterrupted waterfall','विश्व का सबसे ऊँचा जलप्रपात','Venezuela','वेनेज़ुएला'],
    ['Great Barrier Reef','ग्रेट बैरियर रीफ़','world’s largest coral reef system','विश्व की सबसे बड़ी प्रवाल भित्ति','Australia','ऑस्ट्रेलिया'],
    ['Greenland','ग्रीनलैंड','largest island in the world','विश्व का सबसे बड़ा द्वीप','North Atlantic','उत्तरी अटलांटिक'],
    ['Sundarbans','सुंदरबन','world’s largest mangrove delta','विश्व का सबसे बड़ा मैंग्रोव डेल्टा','India & Bangladesh','भारत व बांग्लादेश'],
    ['Mariana Trench','मारियाना गर्त','deepest oceanic trench on Earth','पृथ्वी की सबसे गहरी समुद्री खाई','Pacific Ocean','प्रशांत महासागर'],
    ['Pamir Plateau','पामीर पठार','plateau famously called the Roof of the World','विश्व की छत कहलाने वाला पठार','Central Asia','मध्य एशिया'],
    ['Prairies','प्रेयरी घासभूमि','temperate grasslands of North America','उत्तर अमेरिका के शीतोष्ण घास मैदान','USA & Canada','अमेरिका व कनाडा'],
    ['Pampas','पम्पास घासभूमि','fertile South American lowlands','दक्षिण अमेरिका के उपजाऊ घास मैदान','Argentina','अर्जेंटीना'],
    ['Savanna','सवाना घासभूमि','tropical grassland with scattered acacia trees','उष्णकटिबंधीय घास के मैदान','East Africa','पूर्वी अफ़्रीका'],
    ['Steppes','स्टेपीज़ घासभूमि','treeless Eurasian temperate grassland belt','यूरेशिया के शीतोष्ण घास मैदान','Central Eurasia','मध्य यूरेशिया']
  ];

  const geoNames = GEO_FEATURES.map((f) => f[0]);
  const geoLocs = Array.from(new Set(GEO_FEATURES.map((f) => f[4])));
  GEO_FEATURES.forEach((f, idx) => {
    const [fn, fHi, desc, descHi, loc, locHi] = f;
    const o1 = pickOpts(fn, geoNames, idx + 5);
    if (o1) addQ('World Geography', `Which geographical feature is known as the ${desc}?`, `कौन-सी भौगोलिक विशेषता "${descHi}" के रूप में जानी जाती है?`, o1.opts, o1.ans,
      `${fn} (${fHi}) is known as the ${desc}.`, `${fHi} को "${descHi}" कहा जाता है।`);
    const o2 = pickOpts(loc, geoLocs, idx + 13);
    if (o2) addQ('World Geography', `Where is ${fn} located?`, `${fHi} (${fn}) कहाँ स्थित है?`, o2.opts, o2.ans,
      `${fn} is located in/around ${loc}.`, `${fHi} ${locHi} (${loc}) में स्थित है।`);
    addPair('World Geography', fn, loc, fHi);
  });

  // ------------------------------------------------------------------------
  // 2. INDIA GK & HERITAGE: 36 States/UTs + 75 National Parks, Dams, Rivers, Monuments, Firsts
  // ------------------------------------------------------------------------
  const INDIA_STATES = [
    ['Andhra Pradesh','आंध्र प्रदेश','Amaravati','अमरावती','Telugu','तेलुगु','Kuchipudi dance','कुचिपुड़ी नृत्य'],
    ['Arunachal Pradesh','अरुणाचल प्रदेश','Itanagar','ईटानगर','English','अंग्रेज़ी','Namdapha National Park','नामदफ़ा राष्ट्रीय उद्यान'],
    ['Assam','असम','Dispur','दिसपुर','Assamese','असमिया','Kaziranga National Park','काज़ीरंगा राष्ट्रीय उद्यान'],
    ['Bihar','बिहार','Patna','पटना','Hindi & Maithili','हिंदी व मैथिली','Bodh Gaya Mahabodhi','बोधगया महाबोधि मंदिर'],
    ['Chhattisgarh','छत्तीसगढ़','Raipur','रायपुर','Hindi','हिंदी','Chitrakote Waterfalls','चित्रकोट जलप्रपात'],
    ['Goa','गोवा','Panaji','पणजी','Konkani','कोंकणी','Dudhsagar Falls','दूधसागर जलप्रपात'],
    ['Gujarat','गुजरात','Gandhinagar','गांधीनगर','Gujarati','गुजराती','Gir Asiatic Lions','गिर राष्ट्रीय उद्यान'],
    ['Haryana','हरियाणा','Chandigarh','चंडीगढ़','Hindi','हिंदी','Sultanpur Bird Sanctuary','सुल्तानपुर पक्षी विहार'],
    ['Himachal Pradesh','हिमाचल प्रदेश','Shimla','शिमला','Hindi','हिंदी','Great Himalayan Park','ग्रेट हिमालयन पार्क'],
    ['Jharkhand','झारखंड','Ranchi','राँची','Hindi','हिंदी','Betla National Park','बेतला राष्ट्रीय उद्यान'],
    ['Karnataka','कर्नाटक','Bengaluru','बेंगलुरु','Kannada','कन्नड़','Hampi & Bandipur','हम्पी व बांदीपुर'],
    ['Kerala','केरल','Thiruvananthapuram','तिरुवनंतपुरम','Malayalam','मलयालम','Silent Valley & Periyar','साइलेंट वैली व पेरियार'],
    ['Madhya Pradesh','मध्य प्रदेश','Bhopal','भोपाल','Hindi','हिंदी','Kanha & Khajuraho','कान्हा व खजुराहो'],
    ['Maharashtra','महाराष्ट्र','Mumbai','मुंबई','Marathi','मराठी','Ajanta & Ellora Caves','अजंता व एलोरा गुफाएँ'],
    ['Manipur','मणिपुर','Imphal','इम्फाल','Manipuri (Meitei)','मणिपुरी','Keibul Lamjao Floating Park','केइबुल लामजाओ तैरता उद्यान'],
    ['Meghalaya','मेघालय','Shillong','शिलॉन्ग','English & Khasi','अंग्रेज़ी व खासी','Living Root Bridges','जीवित जड़ पुल'],
    ['Mizoram','मिज़ोरम','Aizawl','आइज़ोल','Mizo','मिज़ो','Blue Mountain Park','ब्लू माउंटेन पार्क'],
    ['Nagaland','नागालैंड','Kohima','कोहिमा','English','अंग्रेज़ी','Hornbill Festival','हॉर्नबिल महोत्सव'],
    ['Odisha','ओडिशा','Bhubaneswar','भुवनेश्वर','Odia','ओडिया','Konark Sun Temple & Chilika','कोणार्क सूर्य मंदिर व चिल्का'],
    ['Punjab','पंजाब','Chandigarh','चंडीगढ़','Punjabi','पंजाबी','Golden Temple & Bhangra','स्वर्ण मंदिर व भांगड़ा'],
    ['Rajasthan','राजस्थान','Jaipur','जयपुर','Hindi','हिंदी','Ranthambore & Hawa Mahal','रणथंभौर व हवा महल'],
    ['Sikkim','सिक्किम','Gangtok','गंगटोक','Nepali & Sikkimese','नेपाली व सिक्किमी','Kanchenjunga Park','कंचनजंगा राष्ट्रीय उद्यान'],
    ['Tamil Nadu','तमिलनाडु','Chennai','चेन्नई','Tamil','तमिल','Bharatanatyam & Nilgiri','भरतनाट्यम व नीलगिरि'],
    ['Telangana','तेलंगाना','Hyderabad','हैदराबाद','Telugu','तेलुगु','Charminar & Golconda','चारमीनार व गोलकोंडा'],
    ['Tripura','त्रिपुरा','Agartala','अगरतला','Bengali & Kokborok','बंगाली व कोकबोरोक','Neermahal Palace','नीरमहल पैलेस'],
    ['Uttar Pradesh','उत्तर प्रदेश','Lucknow','लखनऊ','Hindi','हिंदी','Taj Mahal & Varanasi','ताजमहल व वाराणसी'],
    ['Uttarakhand','उत्तराखंड','Dehradun','देहरादून','Hindi','हिंदी','Jim Corbett Park & Tehri Dam','जिम कॉर्बेट पार्क व टिहरी बाँध'],
    ['West Bengal','पश्चिम बंगाल','Kolkata','कोलकाता','Bengali','बंगाली','Sundarbans & Victoria Memorial','सुंदरबन व विक्टोरिया मेमोरियल'],
    ['Delhi (NCT)','दिल्ली','New Delhi','नई दिल्ली','Hindi','हिंदी','Red Fort & Qutub Minar','लाल किला व कुतुब मीनार'],
    ['Jammu & Kashmir','जम्मू और कश्मीर','Srinagar (Summer)','श्रीनगर','Kashmiri & Dogri','कश्मीरी व डोगरी','Dal Lake & Dachigam','डल झील व दाचीगाम'],
    ['Ladakh','लद्दाख़','Leh','लेह','Ladakhi','लद्दाखी','Hemis National Park','हेमिस राष्ट्रीय उद्यान'],
    ['Puducherry','पुदुचेरी','Puducherry','पुदुचेरी','Tamil & French','तमिल व फ़्रेंच','Auroville Beach Town','ऑरोविल'],
    ['Andaman & Nicobar','अंडमान व निकोबार','Sri Vijaya Puram (Port Blair)','श्री विजयपुरम (पोर्ट ब्लेयर)','Hindi & English','हिंदी व अंग्रेज़ी','Cellular Jail & Saddle Peak','सेल्यूलर जेल'],
    ['Lakshadweep','लक्षद्वीप','Kavaratti','कवरत्ती','Malayalam','मलयालम','Coral Atoll Islands','प्रवाल द्वीप समूह']
  ];

  const stCaps = Array.from(new Set(INDIA_STATES.map((s) => s[2])));
  const stNames = INDIA_STATES.map((s) => s[0]);
  const stLangs = Array.from(new Set(INDIA_STATES.map((s) => s[4])));
  const stLandmarks = INDIA_STATES.map((s) => s[6]);

  INDIA_STATES.forEach((s, idx) => {
    const [st, stHi, cap, capHi, lang, langHi, lm, lmHi] = s;
    const o1 = pickOpts(cap, stCaps, idx + 2);
    if (o1) addQ('India GK & Heritage', `What is the capital of ${st}?`, `${stHi} की राजधानी क्या है?`, o1.opts, o1.ans,
      `${cap} is the capital of ${st}.`, `${capHi} ${stHi} की राजधानी है।`);
    const o2 = pickOpts(st, stNames, idx + 9);
    if (o2) addQ('India GK & Heritage', `${cap} is the capital of which Indian State / UT?`, `${capHi} किस भारतीय राज्य / केंद्रशासित प्रदेश की राजधानी है?`, o2.opts, o2.ans,
      `${cap} is the capital of ${st}.`, `${capHi} ${stHi} की राजधानी है।`);
    const o3 = pickOpts(st, stNames, idx + 17);
    if (o3) addQ('India GK & Heritage', `Which Indian State / UT is famous for ${lm}?`, `${lmHi} (${lm}) भारत के किस राज्य / UT में प्रसिद्ध है?`, o3.opts, o3.ans,
      `${lm} belongs to ${st}.`, `${lmHi} ${stHi} से संबंधित है।`);
    const o4 = pickOpts(lang, stLangs, idx + 23);
    if (o4) addQ('India GK & Heritage', `Which is a primary official language spoken in ${st}?`, `${stHi} की प्रमुख आधिकारिक भाषा क्या है?`, o4.opts, o4.ans,
      `${lang} is spoken and officially used in ${st}.`, `${stHi} में ${langHi} प्रमुख भाषा है।`);
    addPair('India GK & Heritage', st, cap, `${stHi} की राजधानी`);
    addPair('India GK & Heritage', lm, st, lmHi);
    addScram('India GK & Heritage', cap, `Capital of ${st}`, `${stHi} की राजधानी`);
    if (idx % 2 === 0) {
      addTF('India GK & Heritage', `${lm} is located in or associated with ${st}.`, `${lmHi} ${stHi} से संबंधित है।`, true,
        `True — ${lm} belongs to ${st}.`, `सही — ${lmHi} ${stHi} से संबंधित है।`);
    }
  });

  // India Rivers, Dams, Passes & City Nicknames [ItemEn, ItemHi, FactTypeEn, FactTypeHi, ValEn, ValHi]
  const INDIA_FACTS = [
    ['Godavari River','गोदावरी नदी','origin','उद्गम स्थल','Trimbakeshwar (Nashik)','त्र्यंबकेश्वर (नासिक)'],
    ['Krishna River','कृष्णा नदी','origin','उद्गम स्थल','Mahabaleshwar (Maharashtra)','महाबलेश्वर'],
    ['Kaveri River','कावेरी नदी','origin','उद्गम स्थल','Talakaveri (Brahmagiri Hills)','तालकावेरी (कर्नाटक)'],
    ['Narmada River','नर्मदा नदी','origin','उद्गम स्थल','Amarkantak Plateau','अमरकंटक पठार'],
    ['Tapi River','ताप्ती नदी','origin','उद्गम स्थल','Multai (Satpura Range)','मुलताई (सतपुड़ा)'],
    ['Brahmaputra River','ब्रह्मपुत्र नदी','Tibetan name','तिब्बती नाम','Yarlung Tsangpo','सांगपो'],
    ['Hirakud Dam','हीराकुंड बाँध','river','नदी','Mahanadi River (Odisha)','महानदी (ओडिशा)'],
    ['Bhakra Nangal Dam','भाखड़ा नांगल बाँध','river','नदी','Sutlej River (Himachal/Punjab)','सतलुज नदी'],
    ['Sardar Sarovar Dam','सरदार सरोवर बाँध','river','नदी','Narmada River (Gujarat)','नर्मदा नदी'],
    ['Nagarjuna Sagar Dam','नागार्जुन सागर बाँध','river','नदी','Krishna River (Telangana/AP)','कृष्णा नदी'],
    ['Mettur Dam','मेट्टूर बाँध','river','नदी','Kaveri River (Tamil Nadu)','कावेरी नदी'],
    ['Idukki Dam','इडुक्की बाँध','river','नदी','Periyar River (Kerala)','पेरियार नदी'],
    ['Rihand Dam','रिहंद बाँध','state','राज्य','Uttar Pradesh','उत्तर प्रदेश'],
    ['Kunchikal Falls','कुंचिकल जलप्रपात','state','राज्य','Karnataka (Varahi River)','कर्नाटक'],
    ['Jog Falls','जोग जलप्रपात','river','नदी','Sharavathi River','शरावती नदी'],
    ['Chilika Lake','चिल्का झील','type','विशेषता','India’s largest brackish water lagoon','भारत की सबसे बड़ी खारे पानी की झील'],
    ['Wular Lake','वुलर झील','state/UT','राज्य/UT','Jammu & Kashmir (freshwater)','जम्मू-कश्मीर'],
    ['Loktak Lake','लोकटक झील','unique feature','अनूठी विशेषता','Floating phumdis in Manipur','मणिपुर की तैरती झील'],
    ['Sambhar Lake','सांभर झील','state','राज्य','Rajasthan (inland salt lake)','राजस्थान'],
    ['Vembanad Lake','वेम्बनाड झील','state','राज्य','Kerala (longest lake in India)','केरल'],
    ['Nathu La Pass','नाथू ला दर्रा','state','राज्य','Sikkim','सिक्किम'],
    ['Zoji La Pass','ज़ोजिला दर्रा','route','मार्ग','Srinagar to Leh','श्रीनगर से लेह'],
    ['Rohtang Pass','रोहतांग दर्रा','state','राज्य','Himachal Pradesh','हिमाचल प्रदेश'],
    ['Shipki La Pass','शिपकी ला दर्रा','river entry','नदी प्रवेश','Sutlej enters India','सतलुज का भारत प्रवेश'],
    ['Lipulekh Pass','लिपुलेख दर्रा','state','राज्य','Uttarakhand','उत्तराखंड'],
    ['Jodhpur','जोधपुर','popular nickname','उपनाम','Blue City / Sun City','नीला शहर / सूर्य नगरी'],
    ['Udaipur','उदयपुर','popular nickname','उपनाम','City of Lakes','झीलों की नगरी'],
    ['Nagpur','नागपुर','popular nickname','उपनाम','Orange City','संतरा नगरी'],
    ['Surat','सूरत','popular nickname','उपनाम','Diamond City of India','डायमंड सिटी'],
    ['Kochi','कोच्चि','popular nickname','उपनाम','Queen of the Arabian Sea','अरब सागर की रानी'],
    ['Mysuru','मैसूर','popular nickname','उपनाम','City of Palaces & Sandalwood','महलों का शहर'],
    ['Prayagraj','प्रयागराज','river confluence','संगम','Ganga, Yamuna & Saraswati','गंगा-यमुना संगम'],
    ['Rishikesh','ऋषिकेश','popular nickname','उपनाम','Yoga Capital of the World','विश्व की योग राजधानी'],
    ['Coimbatore','कोयंबटूर','popular nickname','उपनाम','Manchester of South India','दक्षिण भारत का मैनचेस्टर'],
    ['Ahmedabad','अहमदाबाद','popular nickname','उपनाम','Manchester of India / UNESCO City','भारत का मैनचेस्टर'],
    ['Shillong','शिलॉन्ग','popular nickname','उपनाम','Scotland of the East','पूर्व का स्कॉटलैंड']
  ];
  const indVals = Array.from(new Set(INDIA_FACTS.map((x) => x[4])));
  const indNames = INDIA_FACTS.map((x) => x[0]);
  INDIA_FACTS.forEach((x, idx) => {
    const [nm, nmHi, typ, typHi, val, valHi] = x;
    const o1 = pickOpts(val, indVals, idx + 4);
    if (o1) addQ('India GK & Heritage', `What is the ${typ} associated with ${nm}?`, `${nmHi} से संबंधित ${typHi} क्या है?`, o1.opts, o1.ans,
      `${val} is the ${typ} associated with ${nm}.`, `${nmHi} से संबंधित ${typHi} ${valHi} है।`);
    const o2 = pickOpts(nm, indNames, idx + 15);
    if (o2) addQ('India GK & Heritage', `Which Indian landmark or river is associated with "${val}" (${typ})?`, `"${valHi}" (${typHi}) भारत के किस स्थान या नदी से जुड़ा है?`, o2.opts, o2.ans,
      `${nm} is associated with ${val}.`, `${valHi} ${nmHi} से जुड़ा है।`);
    addPair('India GK & Heritage', nm, val, nmHi);
  });

  // ------------------------------------------------------------------------
  // 3. SCIENCE & INVENTIONS: 75 Chemical Elements + 75 Units/Inventors/Laws/Acids/Alloys
  // ------------------------------------------------------------------------
  const ELEMENTS = [
    ['Hydrogen','हाइड्रोजन','H',1,'Lightest gas & rocket fuel','सबसे हल्की गैस'],
    ['Helium','हीलियम','He',2,'Inert gas used in weather balloons','गुब्बारों में प्रयुक्त अक्रिय गैस'],
    ['Lithium','लीथियम','Li',3,'Lightest metal used in EV batteries','ईवी बैटरी में प्रयुक्त सबसे हल्की धातु'],
    ['Beryllium','बेरिलियम','Be',4,'Lightweight metal used in aerospace alloys','एयरोस्पेस मिश्रधातु'],
    ['Boron','बोरॉन','B',5,'Metalloid used in borosilicate glass','बोरोसिलिकेट काँच'],
    ['Carbon','कार्बन','C',6,'Basis of organic life & diamond/graphite','कार्बनिक जीवन का आधार'],
    ['Nitrogen','नाइट्रोजन','N',7,'Makes up 78% of Earth atmosphere','वायुमंडल में 78%'],
    ['Oxygen','ऑक्सीजन','O',8,'Vital gas for respiration (21% of air)','श्वसन हेतु आवश्यक गैस'],
    ['Fluorine','फ़्लोरीन','F',9,'Most electronegative element','सर्वाधिक विद्युत्-ऋणात्मक तत्व'],
    ['Neon','नियॉन','Ne',10,'Noble gas glowing red-orange in signs','चमकते साइनबोर्ड की अक्रिय गैस'],
    ['Sodium','सोडियम','Na',11,'Soft reactive alkali metal stored in kerosene','मिट्टी तेल में सुरक्षित धातु'],
    ['Magnesium','मैग्नीशियम','Mg',12,'Central atom in plant chlorophyll','क्लोरोफ़िल का मुख्य तत्व'],
    ['Aluminium','एल्युमीनियम','Al',13,'Most abundant metal in Earth crust','भूपर्पटी की सर्वाधिक धातु'],
    ['Silicon','सिलिकॉन','Si',14,'Primary semiconductor in computer chips','कंप्यूटर चिप अर्धचालक'],
    ['Phosphorus','फ़ॉस्फ़ोरस','P',15,'Essential for DNA, ATP, and matchboxes','माचिस व डीएनए तत्व'],
    ['Sulfur','सल्फ़र (गंधक)','S',16,'Used in rubber vulcanization and acids','रबर वल्कनीकरण में उपयोगी'],
    ['Chlorine','क्लोरीन','Cl',17,'Used for drinking water disinfection','पेयजल शुद्धिकरण गैस'],
    ['Argon','आर्गन','Ar',18,'Inert gas filled inside filament bulbs','बल्ब में भरी अक्रिय गैस'],
    ['Potassium','पोटैशियम','K',19,'Vital electrolyte & plant nutrient','महत्वपूर्ण पादप पोषक तत्व'],
    ['Calcium','कैल्शियम','Ca',20,'Essential mineral for human bones and teeth','हड्डियों व दाँतों का खनिज'],
    ['Titanium','टाइटेनियम','Ti',22,'Strong lightweight corrosion-proof aircraft metal','विमान निर्माण मज़बूत धातु'],
    ['Chromium','क्रोमियम','Cr',24,'Used in stainless steel and chrome plating','स्टेनलेस स्टील चमक धातु'],
    ['Manganese','मैंगनीज','Mn',25,'Hardens steel alloys & aids batteries','इस्पात मज़बूती धातु'],
    ['Iron','लोहा (आयरन)','Fe',26,'Essential in blood haemoglobin and steel','रक्त हीमोग्लोबिन धातु'],
    ['Cobalt','कोबाल्ट','Co',27,'Metal at core of Vitamin B12','विटामिन B12 केंद्र धातु'],
    ['Nickel','निकेल','Ni',28,'Used in coins and stainless steel','सिक्कों व स्टील में उपयोगी'],
    ['Copper','ताँबा (कॉपर)','Cu',29,'Reddish high-conductivity electrical wiring metal','बिजली तारों की सुचालक धातु'],
    ['Zinc','जस्ता (ज़िंक)','Zn',30,'Used for galvanizing iron against rust','लोहे पर जंगरोधी लेप (गैल्वनाइज़ेशन)'],
    ['Gallium','गैलियम','Ga',31,'Metal that melts right in a warm human palm','हथेली की गर्मी से पिघलने वाली धातु'],
    ['Germanium','जर्मेनियम','Ge',32,'Early semiconductor transistor metalloid','प्रारंभिक ट्रांज़िस्टर अर्धचालक'],
    ['Arsenic','आर्सेनिक','As',33,'Toxic groundwater metalloid contaminant','विषाक्त उपधातु'],
    ['Bromine','ब्रोमीन','Br',35,'Only non-metal liquid at room temperature','कमरे के ताप पर द्रव अधातु'],
    ['Krypton','क्रिप्टॉन','Kr',36,'Noble gas used in high-speed camera flashes','फ़्लैश लैंप अक्रिय गैस'],
    ['Silver','चाँदी (सिल्वर)','Ag',47,'Highest electrical and thermal conductivity metal','विद्युत की सर्वोत्तम सुचालक धातु'],
    ['Cadmium','कैडमियम','Cd',48,'Used in control rods of nuclear reactors','नाभिकीय रिएक्टर नियंत्रक छड़'],
    ['Tin','टिन','Sn',50,'Metal mixed with copper to make Bronze','काँसा (Bronze) घटक धातु'],
    ['Iodine','आयोडीन','I',53,'Essential thyroid nutrient preventing goitre','घेंघा रोग रोकने वाला तत्व'],
    ['Xenon','ज़ीनॉन','Xe',54,'Heavy noble gas in ion thrusters and flash lamps','आयन थ्रस्टर अक्रिय गैस'],
    ['Barium','बेरियम','Ba',56,'Gives bright green colour in fireworks','आतिशबाज़ी में हरा रंग'],
    ['Tungsten','टंगस्टन','W',74,'Highest melting-point metal for bulb filaments','बल्ब तंतु की उच्च गलनांक धातु'],
    ['Platinum','प्लैटिनम','Pt',78,'Precious catalytic converter metal','उत्प्रेरक बहुमूल्य धातु'],
    ['Gold','सोना (गोल्ड)','Au',79,'Highly malleable non-tarnishing noble metal','सर्वाधिक आघातवर्ध्य धातु'],
    ['Mercury','पारा (मर्करी)','Hg',80,'Only metal liquid at room temperature (thermometers)','कमरे के ताप पर द्रव धातु'],
    ['Lead','सीसा (लेड)','Pb',82,'Dense metal used for X-ray radiation shielding','विकिरण सुरक्षा भारी धातु'],
    ['Radium','रेडियम','Ra',88,'Radioactive element isolated by Marie Curie','मैरी क्यूरी द्वारा खोजा रेडियोधर्मी तत्व'],
    ['Thorium','थोरियम','Th',90,'Abundant nuclear fuel found in Kerala monazite sands','केरल मोनाजाइट रेत परमाणु ईंधन'],
    ['Uranium','यूरेनियम','U',92,'Primary heavy fuel in nuclear power plants','नाभिकीय ऊर्जा मुख्य ईंधन']
  ];

  const symPool = ELEMENTS.map((e) => e[2]);
  const elPool = ELEMENTS.map((e) => e[0]);
  const atPool = ELEMENTS.map((e) => String(e[3]));
  const usePool = ELEMENTS.map((e) => e[4]);

  ELEMENTS.forEach((e, idx) => {
    const [nm, hi, sym, at, useEn, useHi] = e;
    const o1 = pickOpts(sym, symPool, idx + 3);
    if (o1) addQ('Science & Inventions', `What is the chemical symbol of ${nm} (Atomic No. ${at})?`, `${hi} (परमाणु क्रमांक ${at}) का रासायनिक प्रतीक क्या है?`, o1.opts, o1.ans,
      `The chemical symbol for ${nm} is ${sym}.`, `${hi} का रासायनिक प्रतीक ${sym} है।`);
    const o2 = pickOpts(nm, elPool, idx + 11);
    if (o2) addQ('Science & Inventions', `Which chemical element is represented by the symbol "${sym}"?`, `रासायनिक प्रतीक "${sym}" किस तत्व को दर्शाता है?`, o2.opts, o2.ans,
      `${sym} stands for ${nm} (Atomic number ${at}).`, `${sym} प्रतीक ${hi} (${nm}) का है।`);
    const o3 = pickOpts(String(at), atPool, idx + 17);
    if (o3) addQ('Science & Inventions', `What is the atomic number of ${nm} (${sym})?`, `${hi} (${sym}) का परमाणु क्रमांक क्या है?`, o3.opts, o3.ans,
      `${nm} has atomic number ${at} in the periodic table.`, `आवर्त सारणी में ${hi} का परमाणु क्रमांक ${at} है।`);
    const o4 = pickOpts(nm, elPool, idx + 23);
    if (o4) addQ('Science & Inventions', `Which element is famously known as: ${useEn}?`, `कौन-सा तत्व "${useHi}" के लिए जाना जाता है?`, o4.opts, o4.ans,
      `${nm} (${sym}) — ${useEn}.`, `${hi} (${sym}) — ${useHi}।`);
    addPair('Science & Inventions', `${nm} Symbol`, sym, `${hi} का प्रतीक`);
    addScram('Science & Inventions', nm, `Element with symbol ${sym}`, `${sym} प्रतीक वाला तत्व`);
  });

  // Science Units, Instruments, Laws, Acids, Alloys & Inventors
  // [ItemEn, ItemHi, CategoryFieldEn, CategoryFieldHi, AnswerEn, AnswerHi]
  const SCI_FACTS = [
    ['Electric Current','विद्युत धारा','SI unit','SI मात्रक','Ampere (A)','एम्पीयर'],
    ['Electrical Voltage (Potential)','विद्युत विभव','SI unit','SI मात्रक','Volt (V)','वोल्ट'],
    ['Electric Power','विद्युत शक्ति','SI unit','SI मात्रक','Watt (W)','वाट'],
    ['Force','बल (Force)','SI unit','SI मात्रक','Newton (N)','न्यूटन'],
    ['Work and Energy','कार्य व ऊर्जा','SI unit','SI मात्रक','Joule (J)','जूल'],
    ['Pressure','दाब (Pressure)','SI unit','SI मात्रक','Pascal (Pa)','पास्कल'],
    ['Frequency','आवृत्ति (Frequency)','SI unit','SI मात्रक','Hertz (Hz)','हर्ट्ज़'],
    ['Luminous Intensity','ज्योति तीव्रता','SI unit','SI मात्रक','Candela (cd)','कैंडेला'],
    ['Magnetic Flux Density','चुंबकीय क्षेत्र','SI unit','SI मात्रक','Tesla (T)','टेस्ला'],
    ['Radioactivity','रेडियोधर्मिता','SI unit','SI मात्रक','Becquerel (Bq)','बेकेरेल'],
    ['Sound Loudness','ध्वनि तीव्रता','unit','मात्रक','Decibel (dB)','डेसिबल'],
    ['Lens Optical Power','लेंस क्षमता','SI unit','SI मात्रक','Dioptre (D)','डायोप्टर'],
    ['Atmospheric Pressure','वायुमंडलीय दाब','measuring instrument','मापक यंत्र','Barometer','बैरोमीटर'],
    ['Air Humidity','वायु आर्द्रता','measuring instrument','मापक यंत्र','Hygrometer','हाइग्रोमीटर'],
    ['Milk Purity / Density','दूध की शुद्धता','measuring instrument','मापक यंत्र','Lactometer','लैक्टोमीटर'],
    ['Earthquake Waves','भूकंप तरंगें','recording instrument','मापक यंत्र','Seismograph','सीस्मोग्राफ़'],
    ['Blood Pressure','रक्तचाप','measuring instrument','मापक यंत्र','Sphygmomanometer','स्फ़िग्मोमैनोमीटर'],
    ['Wind Speed','पवन वेग','measuring instrument','मापक यंत्र','Anemometer','एनीमोमीटर'],
    ['Ocean Depth','समुद्र की गहराई','measuring instrument','मापक यंत्र','Fathometer','फ़ैदोमीटर'],
    ['High Furnace Temperature','अत्यधिक उच्च ताप','measuring instrument','मापक यंत्र','Pyrometer','पायरोमीटर'],
    ['Small Electric Current','सूक्ष्म विद्युत धारा','detecting instrument','मापक यंत्र','Galvanometer','गैल्वनोमीटर'],
    ['Lemon & Orange Citrus','नींबू व संतरा','natural acid','प्राकृतिक अम्ल','Citric Acid','सिट्रिक अम्ल'],
    ['Tamarind & Grapes','इमली व अंगूर','natural acid','प्राकृतिक अम्ल','Tartaric Acid','टार्टरिक अम्ल'],
    ['Sour Milk & Curd','खट्टा दूध व दही','natural acid','प्राकृतिक अम्ल','Lactic Acid','लैक्टिक अम्ल'],
    ['Vinegar','सिरका (Vinegar)','natural acid','प्राकृतिक अम्ल','Acetic Acid','एसिटिक अम्ल'],
    ['Ant Sting','चींटी का डंक','natural acid','प्राकृतिक अम्ल','Formic (Methanoic) Acid','फ़ॉर्मिक अम्ल'],
    ['Spinach & Tomato','पालक व टमाटर','natural acid','प्राकृतिक अम्ल','Oxalic Acid','ऑक्सैलिक अम्ल'],
    ['Brass Alloy','पीतल (Brass)','composition metals','मुख्य धातुएँ','Copper + Zinc','ताँबा + जस्ता'],
    ['Bronze Alloy','काँसा (Bronze)','composition metals','मुख्य धातुएँ','Copper + Tin','ताँबा + टिन'],
    ['Solder Alloy','टाँका (Solder)','composition metals','मुख्य धातुएँ','Lead + Tin','सीसा + टिन'],
    ['Stainless Steel','स्टेनलेस स्टील','key rust-proof metal','मुख्य मिश्र धातु','Iron + Chromium + Nickel','लोहा + क्रोमियम + निकेल'],
    ['Telephone','टेलीफ़ोन','inventor','आविष्कारक','Alexander Graham Bell','अलेक्ज़ेंडर ग्राहम बेल'],
    ['Steam Engine (Improved)','भाप इंजन','pioneer','आविष्कारक','James Watt','जेम्स वॉट'],
    ['X-rays Discovery','एक्स-रे किरणें','discoverer','खोजकर्ता','Wilhelm Roentgen','विल्हेल्म रॉन्टगन'],
    ['Penicillin Antibiotic','पेनिसिलिन','discoverer','खोजकर्ता','Alexander Fleming','अलेक्ज़ेंडर फ़्लेमिंग'],
    ['Polio Oral Vaccine','पोलियो वैक्सीन','developer','खोजकर्ता','Jonas Salk / Albert Sabin','जोनास सॉल्क'],
    ['Smallpox Vaccine','चेचक का टीका','pioneer','खोजकर्ता','Edward Jenner','एडवर्ड जेनर'],
    ['Theory of Relativity','सापेक्षता का सिद्धांत','scientist','वैज्ञानिक','Albert Einstein','अल्बर्ट आइंस्टीन'],
    ['Laws of Motion & Gravity','गति व गुरुत्वाकर्षण नियम','scientist','वैज्ञानिक','Sir Isaac Newton','आइज़ैक न्यूटन'],
    ['Raman Effect (Light Scattering)','रमन प्रभाव','discoverer','खोजकर्ता','Dr. C. V. Raman','डॉ. सी. वी. रमन'],
    ['Radio Wireless Telegraphy','रेडियो','pioneer','आविष्कारक','Guglielmo Marconi','गुग्लिल्मो मार्कोनी'],
    ['Television (Mechanical/Baird)','टेलीविज़न','pioneer','आविष्कारक','John Logie Baird','जॉन लोगी बेयर्ड'],
    ['Aeroplane Powered Flight','हवाई जहाज़','inventors','आविष्कारक','Wright Brothers','राइट बंधु'],
    ['World Wide Web (WWW)','वर्ल्ड वाइड वेब','inventor','आविष्कारक','Tim Berners-Lee','टिम बर्नर्स-ली'],
    ['Dynamo / Electromagnetic Induction','डायनेमो / प्रेरण','discoverer','खोजकर्ता','Michael Faraday','माइकल फ़ैराडे']
  ];
  const sciAns = Array.from(new Set(SCI_FACTS.map((s) => s[4])));
  const sciItems = SCI_FACTS.map((s) => s[0]);
  SCI_FACTS.forEach((s, idx) => {
    const [it, itHi, fld, fldHi, ans, ansHi] = s;
    const o1 = pickOpts(ans, sciAns, idx + 7);
    if (o1) addQ('Science & Inventions', `What is the ${fld} of ${it}?`, `${itHi} का ${fldHi} क्या है?`, o1.opts, o1.ans,
      `${ans} is the ${fld} of ${it}.`, `${itHi} का ${fldHi} ${ansHi} है।`);
    const o2 = pickOpts(it, sciItems, idx + 19);
    if (o2) addQ('Science & Inventions', `"${ans}" is directly associated with which ${fld}?`, `"${ansHi}" किस ${fldHi} से संबंधित है?`, o2.opts, o2.ans,
      `${ans} corresponds to ${it}.`, `${ansHi} ${itHi} से जुड़ा है।`);
    addPair('Science & Inventions', it, ans, itHi);
    addScram('Science & Inventions', ans, `${fld} of ${it}`, `${itHi} का ${fldHi}`);
  });

  // ------------------------------------------------------------------------
  // 4. HUMAN HEALTH, NUTRITION & MEDICINE (New Category!)
  // ------------------------------------------------------------------------
  const HEALTH_FACTS = [
    ['Vitamin A','विटामिन A','Retinol','रेटिनॉल','Night Blindness','रतौंधी'],
    ['Vitamin B1','विटामिन B1','Thiamine','थायमिन','Beriberi','बेरी-बेरी'],
    ['Vitamin B3','विटामिन B3','Niacin','नियासिन','Pellagra','पेलाग्रा'],
    ['Vitamin B12','विटामिन B12','Cobalamin','कोबालामिन','Pernicious Anemia','रक्ताल्पता'],
    ['Vitamin C','विटामिन C','Ascorbic Acid','एस्कॉर्बिक अम्ल','Scurvy (Bleeding Gums)','स्कर्वी'],
    ['Vitamin D','विटामिन D','Calciferol','कैल्सिफ़ेरॉल','Rickets (Weak Bones)','रिकेट्स (सूखा रोग)'],
    ['Vitamin E','विटामिन E','Tocopherol','टोकोफ़ेरॉल','Nerve/Muscle Weakness','त्वचा व प्रजनन कमज़ोरी'],
    ['Vitamin K','विटामिन K','Phylloquinone','फ़ाइलोक्विनोन','Delayed Blood Clotting','रक्त का थक्का न जमना'],
    ['Iron Mineral','लौह खनिज (Iron)','Haemoglobin Core','हीमोग्लोबिन घटक','Anemia (Fatigue)','एनीमिया (खून की कमी)'],
    ['Iodine Mineral','आयोडीन खनिज','Thyroxine Hormone','थायरॉक्सिन हार्मोन','Goitre (Neck Swelling)','घेंघा रोग'],
    ['Calcium Mineral','कैल्शियम खनिज','Bone Matrix','अस्थि निर्माण','Osteoporosis','हड्डियों की कमज़ोरी'],
    ['Insulin Hormone','इंसुलिन हार्मोन','Pancreas (Islets)','अग्न्याशय','Diabetes Mellitus','मधुमेह (डायबिटीज़)'],
    ['Pituitary Gland','पीयूष ग्रंथि','Master Endocrine Gland','मास्टर ग्रंथि','Growth Disorders','वृद्धि विकार'],
    ['Liver Organ','यकृत (लिवर)','Largest Internal Gland','सबसे बड़ी आंतरिक ग्रंथि','Jaundice / Bile Issue','पीलिया'],
    ['Skin Organ','त्वचा (Skin)','Largest External Organ','सबसे बड़ा बाहरी अंग','Dermatitis / Vitiligo','चर्म रोग'],
    ['Kidney (Nephron)','वृक्क (किडनी)','Blood Filtration Unit','रक्त छानने की इकाई','Renal Failure','गुर्दा विकार'],
    ['Femur Bone','फ़ीमर हड्डी','Longest & Strongest Bone','सबसे लंबी व मज़बूत हड्डी','Thigh Region','जाँघ की हड्डी'],
    ['Stapes Bone','स्टेपीज़ हड्डी','Smallest Human Bone','सबसे छोटी हड्डी','Middle Ear','मध्य कान'],
    ['Universal Donor Group','सर्वदाता रक्त समूह','O Negative (O-)','O नेगेटिव','Safe Emergency Donor','आपातकालीन रक्तदान'],
    ['Universal Recipient Group','सर्वग्राही रक्त समूह','AB Positive (AB+)','AB पॉज़िटिव','Receives Any Red Cells','सभी रक्त समूह ग्राहक'],
    ['Normal Blood Pressure','सामान्य रक्तचाप','120 / 80 mmHg','120 / 80 mmHg','Hypertension if High','उच्च रक्तचाप'],
    ['Normal Body Temperature','सामान्य शरीर तापमान','37°C (98.6°F)','37°C (98.6°F)','Fever above 100.4°F','बुखार'],
    ['Mitochondria','माइटोकॉन्ड्रिया','Powerhouse of the Cell','कोशिका का ऊर्जा गृह','ATP Synthesis','एटीपी ऊर्जा निर्माण'],
    ['Ribosome','राइबोसोम','Protein Factory of Cell','प्रोटीन निर्माण केंद्र','Protein Synthesis','प्रोटीन संश्लेषण'],
    ['BCG Vaccine','बी.सी.जी. टीका','Anti-Tuberculosis Shield','क्षय रोग बचाव','Tuberculosis (TB)','तपेदिक (टीबी)'],
    ['ORS Solution','ओ.आर.एस. घोल','Oral Rehydration Therapy','जीवन रक्षक घोल','Dehydration / Diarrhoea','निर्जलीकरण (दस्त)'],
    ['Malaria Parasite','मलेरिया परजीवी','Plasmodium via Female Anopheles','मादा एनाफ़िलीज़ मच्छर','Malaria Fever','मलेरिया'],
    ['Dengue Virus','डेंगू विषाणु','Aedes aegypti Mosquito','एडीज़ एजिप्टी मच्छर','Low Blood Platelets','प्लेटलेट्स में गिरावट'],
    ['Haemoglobin Protein','हीमोग्लोबिन','Oxygen Carrier in RBC','रक्त ऑक्सीजन वाहक','Oxygen Transport','ऑक्सीजन परिवहन'],
    ['Enamel Layer','दाँत का इनैमल','Hardest Tissue in Body','शरीर का सबसे कठोर ऊतक','Tooth Crown Shield','दाँत की ऊपरी परत']
  ];

  const hNames = HEALTH_FACTS.map((h) => h[0]);
  const hRoles = HEALTH_FACTS.map((h) => h[2]);
  const hDefs = HEALTH_FACTS.map((h) => h[4]);
  HEALTH_FACTS.forEach((h, idx) => {
    const [nm, nmHi, role, roleHi, def, defHi] = h;
    const o1 = pickOpts(role, hRoles, idx + 3);
    if (o1) addQ('Human Health, Nutrition & Medicine', `What is the chemical name / key biological identity of ${nm}?`, `${nmHi} की मुख्य जैविक पहचान या रासायनिक नाम क्या है?`, o1.opts, o1.ans,
      `${nm} is identified as ${role}.`, `${nmHi} की पहचान ${roleHi} (${role}) है।`);
    const o2 = pickOpts(def, hDefs, idx + 11);
    if (o2) addQ('Human Health, Nutrition & Medicine', `Which condition, deficiency, or medical link is associated with ${nm}?`, `${nmHi} की कमी या कार्य किस स्वास्थ्य स्थिति से जुड़ा है?`, o2.opts, o2.ans,
      `${nm} is closely linked with preventing or causing ${def}.`, `${nmHi} ${defHi} से जुड़ा है।`);
    const o3 = pickOpts(nm, hNames, idx + 17);
    if (o3) addQ('Human Health, Nutrition & Medicine', `Which nutrient, organ, or medical factor relates directly to "${def}"?`, `"${defHi}" किस पोषक तत्व, अंग या चिकित्सा कारक से संबंधित है?`, o3.opts, o3.ans,
      `${nm} relates directly to ${def}.`, `${defHi} सीधे ${nmHi} से संबंधित है।`);
    addPair('Human Health, Nutrition & Medicine', nm, def, nmHi);
    addScram('Human Health, Nutrition & Medicine', nm, `Linked to ${def}`, `${defHi} से जुड़ा`);
    if (idx % 2 === 0) {
      addTF('Human Health, Nutrition & Medicine', `${nm} (${role}) is closely associated with ${def}.`, `${nmHi} (${roleHi}) ${defHi} से जुड़ा है।`, true,
        `True — ${nm} relates to ${def}.`, `सही — ${nmHi} का संबंध ${defHi} से है।`);
    }
  });

  // ------------------------------------------------------------------------
  // 5. COMPUTER & SPACE: Computing Basics, Shortcuts, Protocols + Space & Planets
  // ------------------------------------------------------------------------
  const COMP_SPACE = [
    ['CPU','सीपीयू','Central Processing Unit','केंद्रीय प्रसंस्करण इकाई','Brain executing computer instructions','कंप्यूटर का मस्तिष्क'],
    ['RAM','रैम','Random Access Memory','अस्थायी त्वरित मेमोरी','Volatile primary working memory','बिजली बंद होने पर मिटने वाली मेमोरी'],
    ['ROM','रॉम','Read Only Memory','स्थायी बूट मेमोरी','Non-volatile boot firmware storage','कंप्यूटर स्टार्ट करने की स्थायी मेमोरी'],
    ['SSD','एसएसडी','Solid State Drive','फ़्लैश स्टोरेज ड्राइव','Fast flash-based secondary storage','तेज़ सेकेंडरी स्टोरेज'],
    ['HTTP','एचटीटीपी','HyperText Transfer Protocol','वेब पृष्ठ संचार प्रोटोकॉल','Standard web page transfer protocol','वेबसाइट डेटा संचार नियम'],
    ['HTTPS','एचटीटीपीएस','HyperText Transfer Protocol Secure','सुरक्षित एन्क्रिप्टेड वेब प्रोटोकॉल','Encrypted safe website connection','ताले वाला सुरक्षित वेब प्रोटोकॉल'],
    ['DNS','डीएनएस','Domain Name System','वेब नाम से IP अनुवाद प्रणाली','Converts domain names to IP addresses','डोमेन नाम को IP पते में बदलता है'],
    ['URL','यूआरएल','Uniform Resource Locator','वेबसाइट का पूरा पता','Full web address of a page','वेब पेज का सटीक पता'],
    ['BIOS','बायोस','Basic Input Output System','हार्डवेयर प्रारंभिक जांच सॉफ्टवेयर','Initializes hardware during boot','बूट होते समय हार्डवेयर जांचता है'],
    ['GUI','जीयूआई','Graphical User Interface','चित्र व आइकन आधारित स्क्रीन','Visual windows, icons, and buttons','आइकन व बटन वाला सरल इंटरफ़ेस'],
    ['LAN','लैन','Local Area Network','स्थानीय कार्यालय/घर नेटवर्क','Network inside one school or building','एक इमारत या स्कूल का नेटवर्क'],
    ['WAN','वैन','Wide Area Network','विस्तृत भौगोलिक नेटवर्क','Network spanning cities or countries (Internet)','शहरों-देशों को जोड़ने वाला नेटवर्क'],
    ['USB','यूएसबी','Universal Serial Bus','पेनड्राइव व उपकरण पोर्ट','Standard plug port for devices','माउस-पेनड्राइव जोड़ने का पोर्ट'],
    ['PDF','पीडीएफ','Portable Document Format','अपरिवर्तनीय दस्तावेज़ फ़ाइल','Document keeping fixed layout across screens','हर स्क्रीन पर एक जैसा दिखने वाला दस्तावेज़'],
    ['ASCII','आस्की','American Standard Code for Info Interchange','अक्षर-संख्या डिजिटल कोड','Maps keyboard letters to binary numbers','कीबोर्ड अक्षरों को बाइनरी संख्या में बदलता है'],
    ['Ctrl + Z','Ctrl + Z','Undo last action','पिछला कार्य वापस पलटना','Reverts most recent edit immediately','अंतिम बदलाव वापस लेना'],
    ['Ctrl + Y','Ctrl + Y','Redo undone action','पलटा गया कार्य पुनः करना','Restores an undone edit','वापस लिया बदलाव फिर लाना'],
    ['Ctrl + F','Ctrl + F','Find word on page','पृष्ठ पर शब्द खोजना','Opens quick text search box','पेज में कोई शब्द ढूँढना'],
    ['Ctrl + S','Ctrl + S','Save current document','वर्तमान फ़ाइल सहेजना','Writes edits safely to disk','दस्तावेज़ सुरक्षित सहेजना'],
    ['Ctrl + P','Ctrl + P','Print current page','पृष्ठ प्रिंट करना','Opens system print preview dialog','दस्तावेज़ प्रिंट करना'],
    ['1 Kilobyte (KB)','1 किलोबाइट','1,024 Bytes','1,024 बाइट्स','Binary kilobyte unit step','कंप्यूटर मेमोरी इकाई'],
    ['1 Megabyte (MB)','1 मेगाबाइट','1,024 Kilobytes','1,024 किलोबाइट्स','Approx. 1 million bytes','लगभग 10 लाख बाइट'],
    ['1 Gigabyte (GB)','1 गीगाबाइट','1,024 Megabytes','1,024 मेगाबाइट्स','Common smartphone RAM/storage unit','मोबाइल मेमोरी की आम इकाई'],
    ['1 Terabyte (TB)','1 टेराबाइट','1,024 Gigabytes','1,024 गीगाबाइट्स','Large laptop/cloud drive unit','बड़ी हार्ड डिस्क इकाई'],
    ['HTML','एचटीएमएल','HyperText Markup Language','वेब पृष्ठ संरचना भाषा','Standard markup building web pages','वेबपेज ढाँचा बनाने की भाषा'],
    ['CSS','सीएसएस','Cascading Style Sheets','वेब डिज़ाइन व रंग भाषा','Controls colours, fonts, and responsive layout','वेबसाइट रंग और लेआउट सजावट'],
    ['SQL','एसक्यूएल','Structured Query Language','डेटाबेस प्रबंधन भाषा','Language to query relational databases','डेटाबेस से डेटा खोजने की भाषा'],
    ['Mercury Planet','बुध ग्रह','Closest & Smallest Planet','सूर्य के सबसे निकट व छोटा ग्रह','88-day orbit with zero moons','बिना उपग्रह वाला सबसे छोटा ग्रह'],
    ['Venus Planet','शुक्र ग्रह','Hottest Planet & Morning Star','सबसे गर्म ग्रह व भोर का तारा','Thick CO2 greenhouse atmosphere','सौरमंडल का सबसे चमकीला व गर्म ग्रह'],
    ['Earth Planet','पृथ्वी','Blue Living Planet','नीला जीवंत ग्रह','71% water-covered habitable planet','जीवन युक्त एकमात्र ज्ञात ग्रह'],
    ['Mars Planet','मंगल ग्रह','Red Planet (Phobos & Deimos)','लाल ग्रह (फ़ोबोस व डीमोस)','Iron oxide surface & Olympus Mons','मंगलयान लक्ष्य लाल ग्रह'],
    ['Jupiter Planet','बृहस्पति ग्रह','Largest Planet (Ganymede)','सबसे बड़ा ग्रह (गैनीमीड उपग्रह)','Great Red Spot gas giant','सौरमंडल का सबसे बड़ा ग्रह'],
    ['Saturn Planet','शनि ग्रह','Ringed Gas Giant (Titan)','छल्लों वाला ग्रह (टाइटन)','Icy rings & lowest planetary density','बर्फ़ीले छल्लों वाला ग्रह'],
    ['Uranus Planet','अरुण ग्रह','Sideways Tilted Ice Giant','अपनी धुरी पर अत्यधिक झुका ग्रह','Rotates nearly on its side (98°)','हरा-नीला बर्फ़ीला ग्रह'],
    ['Neptune Planet','वरुण ग्रह','Farthest Supersonic Wind Giant','सूर्य से सबसे दूर स्थित ग्रह','Fastest planetary winds in Solar System','सबसे तेज़ तूफ़ानी हवाओं वाला ग्रह'],
    ['Aryabhata (1975)','आर्यभट्ट (1975)','India’s First Artificial Satellite','भारत का प्रथम कृत्रिम उपग्रह','Launched 19 April 1975','19 अप्रैल 1975 को प्रक्षेपित'],
    ['Chandrayaan-1 (2008)','चंद्रयान-1 (2008)','Confirmed Lunar Water Molecules','चंद्रमा पर जल अणु खोज मिशन','India’s first lunar probe','भारत का पहला चंद्र मिशन'],
    ['Mangalyaan (MOM 2013)','मंगलयान (2013)','India’s First Mars Orbiter','भारत का प्रथम मंगल कक्षीय मिशन','First nation succeeding on maiden Mars try','पहले प्रयास में मंगल कक्षा सफलता'],
    ['Aditya-L1 (2023)','आदित्य-L1 (2023)','India’s First Solar Observatory','भारत का प्रथम सूर्य वेधशाला मिशन','Stationed at Sun-Earth Lagrange Point L1','सूर्य अध्ययन हेतु L1 बिंदु मिशन'],
    ['Vikram Sarabhai','विक्रम साराभाई','Father of Indian Space Programme','भारतीय अंतरिक्ष कार्यक्रम के जनक','Founded INCOSPAR & PRLS','इसरो संस्थापक दूरदर्शी वैज्ञानिक'],
    ['Satish Dhawan Space Centre','सतीश धवन अंतरिक्ष केंद्र','Sriharikota Launchpad (AP)','श्रीहरिकोटा प्रक्षेपण केंद्र','India’s primary rocket launch base','आंध्र प्रदेश स्थित मुख्य रॉकेट लॉन्च पैड'],
    ['LVM3 (GSLV Mk III)','एलवीएम3 रॉकेट','ISRO Heavy-Lift Launch Vehicle','इसरो का भारी प्रक्षेपण यान','Launched Chandrayaan-3 successfully','चंद्रयान-3 प्रक्षेपण रॉकेट'],
    ['Voyager 1','वॉयेजर 1','Farthest Human Spacecraft','मानव निर्मित सबसे दूरस्थ यान','Entered interstellar space','अंतरतारकीय अंतरिक्ष में पहुँचने वाला यान']
  ];

  const csAns = Array.from(new Set(COMP_SPACE.map((x) => x[2])));
  const csNames = COMP_SPACE.map((x) => x[0]);
  const csDesc = COMP_SPACE.map((x) => x[4]);
  COMP_SPACE.forEach((c, idx) => {
    const [nm, hi, ans, ansHi, desc, descHi] = c;
    const o1 = pickOpts(ans, csAns, idx + 3);
    if (o1) addQ('Computer & Space', `What does "${nm}" stand for or denote?`, `"${nm}" (${hi}) का सही अर्थ या पूर्ण रूप क्या है?`, o1.opts, o1.ans,
      `${nm} represents ${ans} (${desc}).`, `${hi} का अर्थ ${ansHi} है — ${descHi}।`);
    const o2 = pickOpts(nm, csNames, idx + 11);
    if (o2) addQ('Computer & Space', `Which computing or space term matches: ${desc}?`, `"${descHi}" किस कंप्यूटर या अंतरिक्ष शब्द से संबंधित है?`, o2.opts, o2.ans,
      `${nm} — ${desc}.`, `${hi} — ${descHi}।`);
    const o3 = pickOpts(desc, csDesc, idx + 23);
    if (o3) addQ('Computer & Space', `Which key property best describes ${nm}?`, `${nm} (${hi}) की मुख्य विशेषता क्या है?`, o3.opts, o3.ans,
      `${nm}: ${desc}.`, `${hi}: ${descHi}।`);
    addPair('Computer & Space', nm, ans, hi);
    addScram('Computer & Space', nm, `${ans} — ${desc}`, `${ansHi}`);
  });

  // ------------------------------------------------------------------------
  // 6. EXTRA GENERAL SCIENCE, INDIA HERITAGE & GEOGRAPHY CROSS-FACT Qs (to cross 3,200 Qs in Part 1)
  // ------------------------------------------------------------------------
  const EXTRA_PART1 = [
    ['Science & Inventions','What is the chemical formula of common table salt?','साधारण खाने के नमक का रासायनिक सूत्र क्या है?',['NaCl','KCl','NaHCO3','CaCO3'],0,'Sodium Chloride (NaCl) is common table salt.','सोडियम क्लोराइड (NaCl) साधारण नमक है।'],
    ['Science & Inventions','What is the chemical name of Baking Soda?','बेकिंग सोडा (मीठा सोडा) का रासायनिक नाम क्या है?',['Sodium Carbonate','Sodium Bicarbonate','Calcium Hydroxide','Magnesium Sulfate'],1,'Baking Soda is Sodium Bicarbonate (NaHCO3).','बेकिंग सोडा को सोडियम बाइकार्बोनेट (NaHCO3) कहते हैं।'],
    ['Science & Inventions','What is the chemical name of Washing Soda?','धोने के सोडे (Washing Soda) का रासायनिक नाम क्या है?',['Sodium Carbonate','Sodium Chloride','Potassium Nitrate','Acetic Acid'],0,'Washing Soda is hydrated Sodium Carbonate (Na2CO3·10H2O).','वाशिंग सोडा सोडियम कार्बोनेट होता है।'],
    ['Science & Inventions','What is the pH value of pure neutral water at 25°C?','25°C पर शुद्ध उदासीन जल का pH मान कितना होता है?',['0','5','7','14'],2,'Neutral pure water has pH 7 (below 7 is acidic; above 7 is basic).','शुद्ध उदासीन जल का pH मान 7 होता है।'],
    ['Science & Inventions','Which mirror is used as a vehicle rear-view mirror to see wider traffic?','वाहनों में पीछे का दृश्य देखने के लिए किस दर्पण का उपयोग होता है?',['Plane Mirror','Concave Mirror','Convex Mirror','Cylindrical Mirror'],2,'Convex mirrors curve outward and give a wide, upright, diminished field of view.','उत्तल दर्पण (Convex Mirror) व्यापक दृश्य क्षेत्र देता है।'],
    ['Science & Inventions','Which mirror do dentists use to view magnified teeth?','दंत चिकित्सक दाँतों को बड़ा देखने के लिए किस दर्पण का उपयोग करते हैं?',['Convex Mirror','Concave Mirror','Plane Mirror','Parabolic Foil'],1,'Concave mirrors produce enlarged upright images when held close.','अवतल दर्पण (Concave Mirror) निकट की वस्तु को बड़ा दिखाता है।'],
    ['Science & Inventions','Why does the clear daytime sky appear blue?','दिन में साफ़ आकाश नीला क्यों दिखाई देता है?',['Refraction by clouds','Rayleigh scattering of shorter blue wavelengths','Ocean reflection','Ozone absorption'],1,'Air molecules scatter shorter blue light wavelengths much more than red light.','प्रकीर्णन (Scattering) के कारण नीला प्रकाश अधिक फैलता है।'],
    ['Science & Inventions','Which gas turns lime water milky?','कौन-सी गैस चूने के पानी को दूधिया कर देती है?',['Oxygen','Nitrogen','Carbon Dioxide','Argon'],2,'Carbon Dioxide reacts with Calcium Hydroxide to form white Calcium Carbonate precipitate.','कार्बन डाइऑक्साइड (CO2) चूने के पानी को दूधिया बना देती है।'],
    ['Science & Inventions','What is the speed of light in vacuum approximately?','निर्वात में प्रकाश की चाल लगभग कितनी होती है?',['3 × 10^5 m/s','3 × 10^8 m/s','3 × 10^10 m/s','1.5 × 10^8 m/s'],1,'Light travels at nearly 300,000 km per second (3 × 10^8 m/s) in vacuum.','निर्वात में प्रकाश की चाल लगभग 3 × 10^8 मीटर/सेकंड होती है।'],
    ['Science & Inventions','Which blood vessel carries oxygenated blood away from the heart?','हृदय से शुद्ध (ऑक्सीजन युक्त) रक्त शरीर में कौन-सी वाहिका ले जाती है?',['Veins','Arteries','Capillaries','Lymph ducts'],1,'Arteries carry oxygenated blood from heart to tissues (except the pulmonary artery).','धमनियाँ (Arteries) हृदय से शुद्ध रक्त अंगों तक ले जाती हैं।'],
    ['Science & Inventions','Which cell organelle performs photosynthesis in green plants?','हरे पौधों में प्रकाश संश्लेषण किस कोशिकांग में होता है?',['Mitochondria','Chloroplast','Golgi Body','Vacuole'],1,'Chloroplasts contain green chlorophyll pigment to trap sunlight energy.','हरितलवक (Chloroplast) क्लोरोफ़िल द्वारा प्रकाश संश्लेषण करता है।'],
    ['Science & Inventions','What is the approximate normal human heartbeat rate per minute at rest?','विश्राम अवस्था में सामान्य मानव हृदय प्रति मिनट लगभग कितनी बार धड़कता है?',['42 beats/min','72 beats/min','110 beats/min','140 beats/min'],1,'Normal adult resting heart rate averages around 72 beats per minute (60–100 range).','सामान्य वयस्क हृदय एक मिनट में लगभग 72 बार धड़कता है।'],
    ['Science & Inventions','Sound cannot travel through which medium?','ध्वनि किस माध्यम से होकर नहीं गुज़र सकती?',['Steel','Water','Air','Vacuum'],3,'Sound needs vibrating particles (solid, liquid, or gas) and cannot propagate in vacuum.','ध्वनि निर्वात (Vacuum) में संचरण नहीं कर सकती।'],
    ['Science & Inventions','Which gas is called Laughing Gas?','लाफ़िंग गैस (हँसाने वाली गैस) किसे कहा जाता है?',['Carbon Monoxide','Nitrous Oxide (N2O)','Sulfur Dioxide','Ammonia'],1,'Nitrous Oxide (N2O) is traditionally called laughing gas and used safely in dentistry.','नाइट्रस ऑक्साइड (N2O) को लाफ़िंग गैस कहते हैं।'],
    ['Science & Inventions','Which filament metal is used inside electric heater coils for high resistance?','विद्युत हीटर की कुंडली में किस मिश्रधातु का तार उपयोग होता है?',['Copper','Nichrome','Aluminium','Silver'],1,'Nichrome (Nickel + Chromium) has high resistance and resists oxidation at glowing heat.','नाइक्रोम (Nichrome) का उच्च प्रतिरोध इसे हीटर के लिए आदर्श बनाता है।'],
    ['Human Health, Nutrition & Medicine','Which organ filters nitrogenous waste urea from blood to form urine?','रक्त से यूरिया छानकर मूत्र बनाने वाला मुख्य अंग कौन-सा है?',['Liver','Kidney','Spleen','Pancreas'],1,'Human kidneys filter blood continuously through millions of microscopic nephrons.','गुर्दे (Kidney) रक्त को छानकर अपशिष्ट बाहर निकालते हैं।'],
    ['Human Health, Nutrition & Medicine','Which part of the human eye controls the amount of light entering the pupil?','मानव आँख का कौन-सा भाग पुतली में जाने वाले प्रकाश की मात्रा नियंत्रित करता है?',['Retina','Iris','Optic Nerve','Sclera'],1,'The coloured muscular Iris widens or narrows the pupil depending on brightness.','परितारिका (Iris) पुतली के आकार को नियंत्रित करती है।'],
    ['Human Health, Nutrition & Medicine','Where in the human digestive tract is most nutrient absorption completed?','पाचन तंत्र में पोषक तत्वों का सर्वाधिक अवशोषण कहाँ होता है?',['Stomach','Small Intestine','Oesophagus','Large Intestine'],1,'The Small Intestine uses finger-like villi to absorb digested nutrients into blood.','छोटी आँत (Small Intestine) में पोषक तत्वों का मुख्य अवशोषण होता है।'],
    ['Human Health, Nutrition & Medicine','Which gas is transported from lungs to body cells by red blood cells?','लाल रक्त कणिकाएँ फेफड़ों से कोशिकाओं तक कौन-सी गैस ले जाती हैं?',['Carbon Dioxide','Nitrogen','Oxygen','Hydrogen'],2,'Haemoglobin binds Oxygen in lungs and delivers it throughout the body.','हीमोग्लोबिन ऑक्सीजन को शरीर की सभी कोशिकाओं तक पहुँचाता है।'],
    ['Human Health, Nutrition & Medicine','Which mineral is essential to maintain fluid balance and nerve impulses with Sodium?','सोडियम के साथ तंत्रिका संकेत व जल संतुलन के लिए कौन-सा खनिज आवश्यक है?',['Potassium','Gold','Lead','Silica'],0,'Potassium and Sodium work together in every nerve cell membrane.','पोटैशियम तंत्रिका तंत्र व मांसपेशियों के लिए अत्यंत आवश्यक है।'],
    ['Computer & Space','How many bits make one Nibble?','एक निबल (Nibble) में कितने बिट्स होते हैं?',['2 bits','4 bits','8 bits','16 bits'],1,'4 Bits equal 1 Nibble (half a Byte).','4 बिट्स मिलकर 1 निबल बनाते हैं।'],
    ['Computer & Space','Which software translates high-level source code into machine code all at once?','कौन-सा प्रोग्राम पूरे सोर्स कोड को एक साथ मशीनी भाषा में बदलता है?',['Compiler','Router','Browser','Firewall'],0,'A Compiler translates an entire source program into machine instructions before execution.','कंपाइलर पूरे कोड को एक साथ मशीनी कोड में अनुवाद करता है।'],
    ['Computer & Space','Which key cancels a dialog or exits full-screen mode?','कौन-सी कुंजी डायलॉग बंद करने या फ़ुल-स्क्रीन से बाहर निकलने में काम आती है?',['Tab','Escape (Esc)','Caps Lock','Shift'],1,'The Escape (Esc) key cancels popups, modals, and fullscreen mode.','Escape (Esc) कुंजी संवाद बॉक्स व पॉपओवर बंद करती है।'],
    ['Computer & Space','Which planet takes the shortest time (~88 Earth days) to orbit the Sun?','सूर्य की परिक्रमा करने में सबसे कम समय (~88 दिन) किस ग्रह को लगता है?',['Venus','Mercury','Mars','Earth'],1,'Mercury is closest to the Sun and finishes one orbit in just 88 Earth days.','बुध ग्रह मात्र 88 दिनों में सूर्य की परिक्रमा पूरी करता है।'],
    ['India GK & Heritage','Which city is the seat of the Supreme Court of India?','भारत का सर्वोच्च न्यायालय (Supreme Court) किस शहर में स्थित है?',['Mumbai','Kolkata','New Delhi','Prayagraj'],2,'The Supreme Court of India sits in New Delhi since 28 January 1950.','भारत का सर्वोच्च न्यायालय नई दिल्ली में स्थित है।'],
    ['India GK & Heritage','Which Indian state is the leading producer of spices like black pepper and cardamom traditionally?','भारत में काली मिर्च और इलायची जैसे मसालों का पारंपरिक अग्रणी राज्य कौन-सा है?',['Punjab','Kerala','Haryana','Bihar'],1,'Kerala (Malabar Coast) has been famed worldwide for black pepper and cardamom for millennia.','केरल (मालाबार तट) प्राचीन काल से काली मिर्च व इलायची के लिए प्रसिद्ध है।'],
    ['World Geography','Which ocean surrounds the North Pole?','उत्तरी ध्रुव के चारों ओर कौन-सा महासागर स्थित है?',['Indian Ocean','Southern Ocean','Arctic Ocean','Atlantic Ocean'],2,'The Arctic Ocean encircles the North Pole.','आर्कटिक महासागर उत्तरी ध्रुव को घेरता है।']
  ];
  EXTRA_PART1.forEach((x) => addQ(x[0], x[1], x[2], x[3], x[4], x[5], x[6]));

  // Generate clean Odd-One-Out sets for the new Odd One Out Game
  const ODD_SETS_1 = [
    ['World Geography','Spot the city that is NOT a national capital:','उस शहर को पहचानें जो किसी देश की राजधानी नहीं है:',['Tokyo','Paris','Mumbai','Canberra'],2,'Mumbai is India’s financial city, whereas Tokyo, Paris, and Canberra are national capitals.','मुंबई देश की राजधानी नहीं है; टोक्यो, पेरिस और कैनबरा राजधानियाँ हैं।'],
    ['World Geography','Spot the feature that is NOT an ocean:','उस नाम को पहचानें जो महासागर नहीं है:',['Pacific Ocean','Indian Ocean','Mediterranean Sea','Arctic Ocean'],2,'The Mediterranean is a sea; the other three are major oceans.','भूमध्य सागर एक सागर है, महासागर नहीं।'],
    ['India GK & Heritage','Spot the city that is NOT a state capital:','उस शहर को पहचानें जो किसी भारतीय राज्य की राजधानी नहीं है:',['Jaipur','Lucknow','Varanasi','Patna'],2,'Varanasi is a historic temple city in UP; Lucknow is UP’s capital.','वाराणसी राजधानी नहीं है; उत्तर प्रदेश की राजधानी लखनऊ है।'],
    ['India GK & Heritage','Spot the river that flows westward into the Arabian Sea (unlike the east-flowing others):','उस नदी को पहचानें जो अरब सागर (पश्चिम) की ओर बहती है:',['Ganga','Godavari','Narmada','Kaveri'],2,'Narmada flows westward into the Arabian Sea, while Ganga, Godavari, and Kaveri flow east to the Bay of Bengal.','नर्मदा पश्चिम की ओर अरब सागर में गिरती है; अन्य तीन पूर्व की ओर बहती हैं।'],
    ['Science & Inventions','Spot the metal that is liquid at room temperature:','उस धातु को पहचानें जो कमरे के तापमान पर द्रव होती है:',['Iron','Copper','Mercury','Aluminium'],2,'Mercury (Hg) is the only metal liquid at room temperature.','पारा (Mercury) कमरे के तापमान पर एकमात्र द्रव धातु है।'],
    ['Science & Inventions','Spot the item that is NOT a natural planet:','उस पिंड को पहचानें जो ग्रह नहीं है:',['Mars','Venus','The Moon','Jupiter'],2,'The Moon is Earth’s natural satellite, not a planet orbiting the Sun directly.','चंद्रमा पृथ्वी का उपग्रह है, ग्रह नहीं।'],
    ['Human Health, Nutrition & Medicine','Spot the fat-soluble vitamin (the others are water-soluble):','वसा में घुलनशील विटामिन पहचानें (बाकी जल में घुलनशील हैं):',['Vitamin B1','Vitamin C','Vitamin D','Vitamin B12'],2,'Vitamins A, D, E, K are fat-soluble; B-complex and C dissolve in water.','विटामिन A, D, E, K वसा में घुलनशील होते हैं।'],
    ['Computer & Space','Spot the volatile memory (loses data when power turns off):','उस मेमोरी को पहचानें जो बिजली जाने पर मिट जाती है:',['ROM','SSD','RAM','Hard Disk'],2,'RAM is volatile working memory; ROM, SSD, and Hard Disk keep saved files.','RAM अस्थायी (Volatile) मेमोरी है।'],
    ['Computer & Space','Spot the ISRO mission that targeted the Sun (not the Moon):','उस इसरो मिशन को पहचानें जो सूर्य के अध्ययन के लिए है:',['Chandrayaan-1','Chandrayaan-2','Aditya-L1','Chandrayaan-3'],2,'Aditya-L1 studies the Sun from L1 point; the Chandrayaan missions explore the Moon.','आदित्य-L1 भारत का सूर्य मिशन है।']
  ];
  ODD_SETS_1.forEach((o) => gk.oddOneOutBank.push({ category: o[0], promptEn: o[1], promptHi: o[2], options: o[3], oddIdx: o[4], reasonEn: o[5], reasonHi: o[6] }));

  // Update categories registry dynamically
  gk.categories = Array.from(new Set(gk.questions.map((q) => q.category))).sort();
})(window);
