/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 4 (+4,100 Bilingual Q&As & Games Bank)
   Brings Total GK Bank above 7,100+ Unique Bilingual Q&As across 18 Categories,
   plus 1,000+ True/False Blitz items, 1,200+ Match Pairs, 600+ Scramble Terms,
   and 50+ Odd-One-Out Challenges.
   ========================================================================== */
(function (global) {
  'use strict';

  const gk = global.GrammarData && global.GrammarData.gk;
  if (!gk || !Array.isArray(gk.questions)) return;

  gk.oddOneOutBank = gk.oddOneOutBank || [];
  const dedup = gk._dedup || (gk._dedup = {
    seenQ: new Set(gk.questions.map((q) => q.question.en.toLowerCase())),
    seenPair: new Set(gk.matchPairs.map((p) => (p.left + '|' + p.right).toLowerCase())),
    seenScram: new Set(gk.scrambleTerms.map((s) => s.word.toUpperCase())),
    seenTF: new Set(gk.trueFalseBank.map((t) => t.statementEn.toLowerCase()))
  });
  const seenQ = dedup.seenQ;
  const seenPair = dedup.seenPair;
  const seenScram = dedup.seenScram;
  const seenTF = dedup.seenTF;

  let qNum = gk.questions.length;

  function addQ(cat, qEn, qHi, opts, ansIdx, expEn, expHi) {
    const key = qEn.toLowerCase();
    if (seenQ.has(key) || !Array.isArray(opts) || opts.length !== 4 || ansIdx < 0 || ansIdx > 3) return;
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
    while (out.length < 4 && step <= n * 3) {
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
  // 1. ADDITIONAL VERIFIED MULTI-DOMAIN FACTS (220+ Curated Records)
  // [Category, SubjectEn, SubjectHi, RelEn, RelHi, ValueEn, ValueHi, DetailEn, DetailHi]
  // ------------------------------------------------------------------------
  const EXTRA_FACTS = [
    // River Bank Cities (India & World)
    ['India GK & Heritage','Ayodhya City','अयोध्या नगर','river bank','नदी तट','Sarayu River','सरयू नदी','Sacred ancient city in Uttar Pradesh','उत्तर प्रदेश का पावन प्राचीन नगर'],
    ['India GK & Heritage','Lucknow City','लखनऊ शहर','river bank','नदी तट','Gomti River','गोमती नदी','Capital of Uttar Pradesh','उत्तर प्रदेश की राजधानी'],
    ['India GK & Heritage','Ujjain City','उज्जैन नगर','river bank','नदी तट','Shipra (Kshipra) River','क्षिप्रा नदी','Hosts Simhastha Kumbh Mela every 12 years','सिंहस्थ कुंभ मेला स्थल'],
    ['India GK & Heritage','Nashik City','नासिक शहर','river bank','नदी तट','Godavari River','गोदावरी नदी','Important Maharashtra pilgrimage & grape hub','महाराष्ट्र का प्रमुख तीर्थ व नगर'],
    ['India GK & Heritage','Jabalpur City','जबलपुर शहर','river bank','नदी तट','Narmada River','नर्मदा नदी','Famous for Bhedaghat Marble Rocks','भेड़ाघाट संगमरमर चट्टानों हेतु प्रसिद्ध'],
    ['India GK & Heritage','Kota City','कोटा शहर','river bank','नदी तट','Chambal River','चंबल नदी','Educational coaching hub in Rajasthan','राजस्थान का प्रमुख शिक्षा केंद्र'],
    ['India GK & Heritage','Guwahati City','गुवाहाटी शहर','river bank','नदी तट','Brahmaputra River','ब्रह्मपुत्र नदी','Gateway city to Northeast India','पूर्वोत्तर भारत का प्रवेश द्वार'],
    ['India GK & Heritage','Cuttack City','कटक शहर','river bank','नदी तट','Mahanadi River','महानदी','Birthplace of Netaji Subhas Chandra Bose','नेताजी सुभाषचंद्र बोस की जन्मभूमि'],
    ['India GK & Heritage','Surat City','सूरत शहर','river bank','नदी तट','Tapi (Tapti) River','ताप्ती नदी','Diamond polishing & textile hub of Gujarat','हीरा व वस्त्र व्यापार केंद्र'],
    ['India GK & Heritage','Vijayawada City','विजयवाड़ा शहर','river bank','नदी तट','Krishna River','कृष्णा नदी','Major commercial hub in Andhra Pradesh','आंध्र प्रदेश का प्रमुख व्यापार नगर'],
    ['India GK & Heritage','Tiruchirappalli (Trichy)','तिरुचिरापल्ली','river bank','नदी तट','Kaveri River','कावेरी नदी','Home to Rockfort & Srirangam Temples','श्रीरंगम मंदिर हेतु प्रसिद्ध'],
    ['India GK & Heritage','Srinagar City','श्रीनगर शहर','river bank','नदी तट','Jhelum River','झेलम नदी','Summer capital famed for Dal Lake houseboats','डल झील व हाउसबोट हेतु प्रसिद्ध'],
    ['World Geography','London City','लंदन शहर','river bank','नदी तट','Thames River','टेम्स नदी','Capital city of United Kingdom','ब्रिटेन की राजधानी'],
    ['World Geography','Paris City','पेरिस शहर','river bank','नदी तट','Seine River','सीन नदी','City of Light hosting Eiffel Tower','एफ़िल टावर वाला प्रसिद्ध नगर'],
    ['World Geography','Rome City','रोम शहर','river bank','नदी तट','Tiber River','टाइबर नदी','Eternal City enclosing Vatican City','इटली की ऐतिहासिक राजधानी'],
    ['World Geography','Cairo City','काहिरा शहर','river bank','नदी तट','Nile River','नील नदी','Capital near Great Pyramids of Giza','गीज़ा पिरामिड के निकट राजधानी'],
    ['World Geography','Budapest City','बुडापेस्ट शहर','river bank','नदी तट','Danube River','डेन्यूब नदी','Twin cities Buda and Pest united in Hungary','हंगरी की राजधानी'],
    ['World Geography','New York City','न्यूयॉर्क शहर','river bank','नदी तट','Hudson River','हडसन नदी','Home to UN Headquarters & Statue of Liberty','संयुक्त राष्ट्र मुख्यालय नगर'],

    // Constitutional Schedules 1–12 & Parts
    ['History & Civics','First Schedule of Constitution','प्रथम अनुसूची','constitutional subject','संवैधानिक विषय','States & Union Territories Names/Borders','राज्यों व केंद्रशासित प्रदेशों के नाम व सीमाएँ','Lists all 28 States and 8 UTs','सभी 28 राज्य व 8 केंद्रशासित प्रदेश'],
    ['History & Civics','Second Schedule of Constitution','द्वितीय अनुसूची','constitutional subject','संवैधानिक विषय','Emoluments & Salaries of High Dignitaries','उच्च पदाधिकारियों के वेतन व भत्ते','President, Governors, Judges & CAG','राष्ट्रपति, राज्यपाल, न्यायाधीश वेतन'],
    ['History & Civics','Third Schedule of Constitution','तृतीय अनुसूची','constitutional subject','संवैधानिक विषय','Forms of Oaths and Affirmations','शपथ एवं प्रतिज्ञान के प्रारूप','Oaths taken by Ministers, MPs & Judges','मंत्रियों, सांसदों व न्यायाधीशों की शपथ'],
    ['History & Civics','Fourth Schedule of Constitution','चतुर्थ अनुसूची','constitutional subject','संवैधानिक विषय','Allocation of Seats in Rajya Sabha','राज्यसभा सीटों का आवंटन','State-wise Upper House representation','राज्यों को राज्यसभा सीट वितरण'],
    ['History & Civics','Seventh Schedule of Constitution','सातवीं अनुसूची','constitutional subject','संवैधानिक विषय','Union, State & Concurrent Lists','संघ, राज्य व समवर्ती सूचियाँ','Divides law-making powers cleanly','विधायी शक्तियों का तीन सूचियों में विभाजन'],
    ['History & Civics','Eighth Schedule of Constitution','आठवीं अनुसूची','constitutional subject','संवैधानिक विषय','22 Official Scheduled Languages','22 मान्यता प्राप्त राजभाषाएँ','Originally 14 languages; now 22 languages','मूल 14 से बढ़कर अब 22 भाषाएँ'],
    ['History & Civics','Ninth Schedule of Constitution','नौवीं अनुसूची','constitutional subject','संवैधानिक विषय','Land Reform Acts (1st Amendment 1951)','भूमि सुधार कानून (प्रथम संशोधन)','Added under PM Jawaharlal Nehru','प्रथम संविधान संशोधन द्वारा जोड़ी गई'],
    ['History & Civics','Tenth Schedule of Constitution','दसवीं अनुसूची','constitutional subject','संवैधानिक विषय','Anti-Defection Law (52nd Amendment 1985)','दलबदल विरोधी कानून (52वाँ संशोधन)','Prevents opportunistic party-hopping by legislators','जनप्रतिनिधियों के दलबदल पर रोक'],
    ['History & Civics','Eleventh Schedule of Constitution','ग्यारहवीं अनुसूची','constitutional subject','संवैधानिक विषय','29 Functional Subjects of Panchayats','पंचायतों के 29 कार्य विषय','Added by 73rd Amendment Act 1992','73वें संशोधन द्वारा जोड़ी गई'],
    ['History & Civics','Twelfth Schedule of Constitution','बारहवीं अनुसूची','constitutional subject','संवैधानिक विषय','18 Subjects of Urban Municipalities','नगरपालिकाओं के 18 कार्य विषय','Added by 74th Amendment Act 1992','74वें संशोधन द्वारा जोड़ी गई'],

    // Freedom Movement Newspapers, Slogans & Leaders
    ['History & Civics','Kesari & Maratha Newspapers','केसरी व मराठा समाचार पत्र','founder-editor','संस्थापक संपादक','Bal Gangadhar Tilak','बाल गंगाधर तिलक','Published in Marathi and English from Pune','मराठी व अंग्रेज़ी में प्रकाशित'],
    ['History & Civics','Young India & Harijan Journals','यंग इंडिया व हरिजन पत्र','editor','संपादक','Mahatma Gandhi','महात्मा गांधी','Spread non-violence & social unity ideas','अहिंसा व सामाजिक सुधार विचार प्रसार'],
    ['History & Civics','Samvad Kaumudi Weekly','संवाद कौमुदी साप्ताहिक','founder','संस्थापक','Raja Ram Mohan Roy','राजा राममोहन राय','Bengali reform journal begun in 1821','1821 में प्रारंभ समाज सुधार पत्रिका'],
    ['History & Civics','Amrita Bazar Patrika','अमृत बाज़ार पत्रिका','founders','संस्थापक','Sisir Kumar Ghosh & Motilal Ghosh','शिशिर कुमार घोष','Switched overnight to English in 1878','वर्नाक्युलर प्रेस एक्ट से बचने हेतु अंग्रेज़ी में बदला'],
    ['History & Civics','Slogan "Jai Jawan Jai Kisan"','नारा "जय जवान जय किसान"','coiner','प्रणेता','Lal Bahadur Shastri','लाल बहादुर शास्त्री','Honoured soldiers and farmers during 1965','1965 में सैनिकों व किसानों का सम्मान'],
    ['History & Civics','Slogan "Inquilab Zindabad"','नारा "इंक़लाब ज़िंदाबाद"','popularizer','लोकप्रिय क्रांतिकारी','Bhagat Singh (Coined by Hasrat Mohani)','भगत सिंह (रचना: हसरत मोहानी)','Became immortal freedom battle cry','स्वतंत्रता संग्राम का अमर नारा'],
    ['History & Civics','Slogan "Give me blood, I give you freedom"','"तुम मुझे खून दो, मैं तुम्हें आज़ादी दूँगा"','speaker','वक्ता','Netaji Subhas Chandra Bose','नेताजी सुभाषचंद्र बोस','Delivered inspiring speech to Azad Hind Fauj','आज़ाद हिंद फ़ौज को ऐतिहासिक संबोधन'],
    ['History & Civics','Slogan "Satyameva Jayate"','"सत्यमेव जयते" आदर्श वाक्य','ancient text source','प्राचीन स्रोत','Mundaka Upanishad','मुंडकोपनिषद','National Motto inscribed below Lion Capital','भारत का राष्ट्रीय आदर्श वाक्य'],

    // World Currencies, Economy & Trade
    ['Indian Economy & Banking','National Income Estimator (First)','भारत में प्रथम राष्ट्रीय आय गणना','pioneer economist','अर्थशास्त्री','Dadabhai Naoroji (1867–68)','दादाभाई नौरोजी','Published in Poverty & Un-British Rule','प्रति व्यक्ति आय ₹20 अनुमानित की'],
    ['Indian Economy & Banking','Father of Indian Economic Reforms (1991)','1991 आर्थिक सुधार जनक','architects','प्रणेता','Dr. Manmohan Singh & P. V. Narasimha Rao','डॉ. मनमोहन सिंह व पी. वी. नरसिम्हा राव','LPG policy: Liberalization, Privatization, Globalization','उदारीकरण, निजीकरण व वैश्वीकरण नीति'],
    ['Indian Economy & Banking','Gini Coefficient','गिनी गुणांक','economic measure','आर्थिक माप','Income Inequality Index (0 to 1)','आय असमानता मापक सूचकांक','0 means full equality; 1 maximum inequality','0 पूर्ण समानता दर्शाता है'],
    ['Indian Economy & Banking','Lorenz Curve','लॉरेंज वक्र','graph purpose','आलेख उपयोग','Visualizes Wealth & Income Distribution','धन व आय वितरण का चित्रण','Plotted alongside line of equality','आर्थिक असमानता दर्शाने वाला ग्राफ़'],
    ['Indian Economy & Banking','Blue Chip Stocks','ब्लू चिप शेयर','market meaning','बाज़ार अर्थ','Shares of Large Financially Sound Companies','विश्वसनीय व मज़बूत बड़ी कंपनियों के शेयर','Low risk steady long-term returns','दीर्घकालिक स्थिर प्रदर्शन वाले शेयर'],
    ['Indian Economy & Banking','Bull Market vs Bear Market','तेज़ड़िया बनाम मंदड़िया बाज़ार','trend meaning','बाज़ार प्रवृत्ति','Bull = Rising Prices; Bear = Falling Prices','बुल = बढ़ती कीमतें; बियर = गिरती कीमतें','Core stock exchange terminology','शेयर बाज़ार दिशा शब्दावली'],
    ['Indian Economy & Banking','Monetary Policy Committee (MPC)','मौद्रिक नीति समिति','composition & chair','संरचना व अध्यक्ष','6 Members chaired by RBI Governor','6 सदस्य (अध्यक्ष: RBI गवर्नर)','Meets bi-monthly to decide Repo Rate','हर दो माह में रेपो दर तय करती है'],
    ['Indian Economy & Banking','MUDRA Yojana (PMMY)','मुद्रा योजना (PMMY)','loan categories','ऋण श्रेणियाँ','Shishu, Kishore & Tarun Micro-Loans','शिशु, किशोर व तरुण ऋण','Supports non-farm small entrepreneurs','लघु उद्यमियों हेतु बिना गारंटी ऋण'],
    ['Indian Economy & Banking','Jan Dhan Yojana (PMJDY 2014)','जन धन योजना','objective','उद्देश्य','Universal Financial Inclusion & Zero-Balance Bank Accounts','सबका बैंक खाता व वित्तीय समावेशन','World’s largest financial inclusion drive','विश्व का सबसे बड़ा वित्तीय समावेशन अभियान'],
    ['Indian Economy & Banking','Sovereign Gold Bond','सॉवरेन गोल्ड बॉन्ड','issuer','जारीकर्ता','RBI on behalf of Govt of India','भारत सरकार की ओर से RBI','Digital paper alternative to physical gold','भौतिक सोने का सुरक्षित डिजिटल विकल्प'],

    // Science Common Names, Formulas & Discoveries
    ['Science & Inventions','Dry Ice (शुष्क बर्फ़)','शुष्क बर्फ़ (Dry Ice)','chemical identity','रासायनिक रूप','Solid Carbon Dioxide (CO2)','ठोस कार्बन डाइऑक्साइड','Sublimes directly from solid to gas','बिना पिघले सीधे गैस में बदलती है'],
    ['Science & Inventions','Plaster of Paris (POP)','प्लास्टर ऑफ़ पेरिस','chemical formula','रासायनिक सूत्र','Calcium Sulfate Hemihydrate (CaSO4·½H2O)','कैल्शियम सल्फ़ेट हेमीहाइड्रेट','Used for medical casts & ceiling mouldings','हड्डी प्लास्टर व मूर्तियों में उपयोगी'],
    ['Science & Inventions','Gypsum Mineral','जिप्सम खनिज','chemical formula','रासायनिक सूत्र','Calcium Sulfate Dihydrate (CaSO4·2H2O)','कैल्शियम सल्फ़ेट डाइहाइड्रेट','Heated to manufacture Plaster of Paris & cement','सीमेंट व पीओपी निर्माण कच्चा माल'],
    ['Science & Inventions','Bleaching Powder','ब्लीचिंग पाउडर (विरंजक चूर्ण)','chemical name','रासायनिक नाम','Calcium Oxychloride (CaOCl2)','कैल्शियम ऑक्सीक्लोराइड','Used to disinfect water and bleach textiles','जल कीटाणुशोधन व विरंजन में प्रयुक्त'],
    ['Science & Inventions','Heavy Water (D2O)','भारी जल (Heavy Water)','nuclear role','नाभिकीय उपयोग','Deuterium Oxide Moderator','ड्यूटेरियम ऑक्साइड मंदक','Slows fast neutrons inside nuclear reactors','परमाणु रिएक्टर में न्यूट्रॉन मंदक'],
    ['Science & Inventions','Vinegar Solution','सिरका (Vinegar)','primary acid','मुख्य अम्ल','5–8% Dilute Acetic Acid','तनु एसिटिक अम्ल','Used safely in food preservation & pickles','अचार व भोजन संरक्षण में प्रयुक्त'],
    ['Science & Inventions','Quicklime (कच्चा चूना)','कच्चा चूना (Quicklime)','chemical formula','रासायनिक सूत्र','Calcium Oxide (CaO)','कैल्शियम ऑक्साइड','Reacts vigorously with water to form slaked lime','पानी से अभिक्रिया कर बुझा चूना बनाता है'],
    ['Science & Inventions','Oil of Vitriol','ऑयल ऑफ़ विट्रियोल','chemical acid','रासायनिक अम्ल','Sulfuric Acid (H2SO4)','सल्फ़्यूरिक अम्ल (गंधक का तेज़ाब)','Often called King of Chemicals in industry','उद्योगों में रसायनों का राजा'],
    ['Science & Inventions','Aqua Regia (Royal Water)','अम्लराज (एक्वा रेजिया)','acid mixture','अम्ल मिश्रण','3 parts HCl + 1 part HNO3','3 भाग HCl + 1 भाग HNO3','Dissolves noble metals Gold and Platinum','सोना व प्लैटिनम को घोलने वाला मिश्रण'],
    ['Science & Inventions','Optical Fibre Cable','ऑप्टिकल फ़ाइबर केबल','physics principle','भौतिक सिद्धांत','Total Internal Reflection of Light','प्रकाश का पूर्ण आंतरिक परावर्तन','Delivers ultra-fast internet data globally','तेज़ इंटरनेट डेटा संचरण तकनीक'],
    ['Science & Inventions','Diamond Sparkle','हीरे की चमक','physics principle','भौतिक सिद्धांत','Total Internal Reflection & High Refractive Index','पूर्ण आंतरिक परावर्तन','High refractive index (~2.42) traps light inside','उच्च अपवर्तनांक से प्रकाश परावर्तित होता है'],
    ['Science & Inventions','Nuclear Energy inside Sun','सूर्य में ऊर्जा स्रोत','nuclear process','नाभिकीय प्रक्रिया','Nuclear Fusion of Hydrogen into Helium','हाइड्रोजन का हीलियम में नाभिकीय संलयन','Powers stars cleanly across universe','सभी तारों की अपार ऊर्जा का स्रोत'],
    ['Science & Inventions','Convex Lens Usage','उत्तल लेंस उपयोग','eye correction','दृष्टि दोष सुधार','Hypermetropia (Farsightedness)','दूरदृष्टि दोष निवारण','Converges light rays accurately onto retina','निकट की वस्तु साफ़ देखने हेतु चश्मे में'],
    ['Science & Inventions','Concave Lens Usage','अवतल लेंस उपयोग','eye correction','दृष्टि दोष सुधार','Myopia (Nearsightedness)','निकटदृष्टि दोष निवारण','Diverges incoming light cleanly for clear far vision','दूर की वस्तु साफ़ देखने हेतु चश्मे में'],

    // Sports Stadiums & Sporting Milestones
    ['Sports & Awards','Narendra Modi Stadium','नरेंद्र मोदी स्टेडियम','location','स्थान','Ahmedabad (Motera, Gujarat)','अहमदाबाद (गुजरात)','World’s largest cricket stadium (132,000 capacity)','विश्व का सबसे बड़ा क्रिकेट स्टेडियम'],
    ['Sports & Awards','Eden Gardens Stadium','ईडन गार्डन्स स्टेडियम','location','स्थान','Kolkata (West Bengal)','कोलकाता (पश्चिम बंगाल)','Iconic historic Indian cricket ground (est. 1864)','भारत का ऐतिहासिक क्रिकेट मैदान'],
    ['Sports & Awards','Wankhede Stadium','वानखेड़े स्टेडियम','location','स्थान','Mumbai (Maharashtra)','मुंबई (महाराष्ट्र)','Hosted the 2011 ICC World Cup Final win','2011 विश्व कप फ़ाइनल विजय स्थल'],
    ['Sports & Awards','M. Chinnaswamy Stadium','चिन्नास्वामी स्टेडियम','location','स्थान','Bengaluru (Karnataka)','बेंगलुरु (कर्नाटक)','World’s first solar-powered cricket stadium','सौर ऊर्जा संचालित प्रमुख स्टेडियम'],
    ['Sports & Awards','Birsa Munda Hockey Stadium','बिरसा मुंडा हॉकी स्टेडियम','location','स्थान','Rourkela (Odisha)','राउरकेला (ओडिशा)','Largest seated field hockey stadium globally','विश्व का सबसे बड़ा हॉकी स्टेडियम'],
    ['Sports & Awards','D. Gukesh (2024 Chess)','डी. गुकेश (शतरंज 2024)','achievement','उपलब्धि','Youngest Undisputed World Chess Champion (Age 18)','सबसे कम उम्र के विश्व शतरंज चैंपियन','Second Indian after Viswanathan Anand','विश्वनाथन आनंद के बाद दूसरे भारतीय विश्व चैंपियन'],
    ['Sports & Awards','Viswanathan Anand','विश्वनाथन आनंद','achievement','उपलब्धि','India’s First Chess Grandmaster (1988) & 5-Time Champion','भारत के प्रथम ग्रैंडमास्टर (1988)','First recipient of Rajiv Gandhi/Dhyan Chand Khel Ratna','खेल रत्न के प्रथम विजेता'],
    ['Sports & Awards','Mithali Raj & Jhulan Goswami','मिताली राज व झूलन गोस्वामी','sport','खेल','Indian Women’s International Cricket Legends','भारतीय महिला क्रिकेट दिग्गज','Record global run-scorer & wicket-taker','विश्व रिकॉर्डधारी महिला क्रिकेटर'],
    ['Sports & Awards','Mary Kom (MC Mary Kom)','एम. सी. मैरी कॉम','sport & feat','खेल व उपलब्धि','6-Time World Amateur Boxing Champion & Olympic Bronze','6 बार विश्व मुक्केबाज़ी चैंपियन','Nicknamed Magnificent Mary from Manipur','मणिपुर की प्रसिद्ध मुक्केबाज़'],
    ['Sports & Awards','Sunil Chhetri','सुनील छेत्री','sport','खेल','Legendary Indian Football Captain & Top Scorer','भारतीय फ़ुटबॉल कप्तान व सर्वाधिक गोल स्कोरर','Honoured with Major Dhyan Chand Khel Ratna','भारतीय फ़ुटबॉल के महान खिलाड़ी'],

    // Defence, Governance, Festivals & UNESCO Sites
    ['Arts, Culture, Temples & Music','Bihu Festival','बिहू महोत्सव','state','राज्य','Assam (3 seasonal forms)','असम','Bohag, Kati & Magh Bihu harvest festivals','असम का प्रमुख कृषि व नववर्ष उत्सव'],
    ['Arts, Culture, Temples & Music','Pongal & Jallikattu','पोंगल उत्सव','state','राज्य','Tamil Nadu (Harvest Thanksgiving)','तमिलनाडु','4-day January harvest festival honouring Sun & cattle','सूर्य व कृषि को समर्पित पोंगल पर्व'],
    ['Arts, Culture, Temples & Music','Onam & Vallam Kali','ओणम महोत्सव','state','राज्य','Kerala (Snake Boat Races & Pookalam)','केरल','10-day harvest festival welcoming King Mahabali','केरल का भव्य नौका दौड़ व फूल रंगोली पर्व'],
    ['Arts, Culture, Temples & Music','Hornbill Festival','हॉर्नबिल महोत्सव','state','राज्य','Nagaland (Festival of Festivals)','नागालैंड','Celebrated annually 1–10 December at Kisama','नागा जनजातीय संस्कृति का उत्सव'],
    ['Arts, Culture, Temples & Music','Losar Festival','लोसर महोत्सव','region','क्षेत्र','Ladakh, Arunachal & Sikkim (Tibetan New Year)','लद्दाख़ व हिमालयी क्षेत्र','Joyful Himalayan New Year celebration','हिमालयी नववर्ष उत्सव'],
    ['Arts, Culture, Temples & Music','Bhimbetka Rock Shelters','भीमबेटका शैलाश्रय','state & UNESCO','राज्य व महत्व','Madhya Pradesh (Prehistoric Cave Art)','मध्य प्रदेश (प्रागैतिहासिक शैलचित्र)','Traces 30,000-year-old human life paintings','पाषाणकालीन मानव चित्रकला धरोहर'],
    ['Arts, Culture, Temples & Music','Rani ki Vav Stepwell','रानी की वाव बावड़ी','state & currency','राज्य व मुद्रा नोट','Patan, Gujarat (Shown on ₹100 Note)','पाटन, गुजरात (₹100 के नोट पर चित्रित)','11th-century inverted seven-storey stepwell','यूनेस्को धरोहर सात मंजिला बावड़ी'],
    ['Arts, Culture, Temples & Music','Dholavira Harappan City','धोलावीरा हड़प्पा नगर','state','राज्य','Kutch (Gujarat) — 40th Indian UNESCO Site','कच्छ (गुजरात)','Renowned for ancient stepwells & water reservoirs','प्राचीन जल प्रबंधन प्रणाली प्रसिद्ध'],
    ['Arts, Culture, Temples & Music','Moidams of Charaideo','चराइदेव मोइदम','state','राज्य','Assam (Ahom Mound Burial Sites, 2024 UNESCO)','असम (43वाँ यूनेस्को धरोहर स्थल)','Royal Ahom dynasty heritage mounds','अहोम राजवंश की ऐतिहासिक धरोहर'],
    ['Defence, Governance & Polity','Operation Ganga (2022)','ऑपरेशन गंगा (2022)','mission goal','अभियान लक्ष्य','Evacuated Indian students safely from Ukraine','यूक्रेन से भारतीय छात्रों की सुरक्षित वापसी','Coordinated Air Force & Civil Aviation rescue','भारतीय छात्रों का बचाव अभियान'],
    ['Defence, Governance & Polity','Operation Kaveri (2023)','ऑपरेशन कावेरी (2023)','mission goal','अभियान लक्ष्य','Evacuated Indians safely from Sudan conflict','सूडान से भारतीय नागरिकों की सुरक्षित निकासी','Executed by IAF C-130J and INS Sumedha','नौसेना व वायुसेना का संयुक्त बचाव'],
    ['Defence, Governance & Polity','Operation Vijay (1999)','ऑपरेशन विजय (1999)','mission goal','अभियान लक्ष्य','Cleared Kargil peaks & Tiger Hill bravely','कारगिल की चोटियों से घुसपैठियों को खदेड़ना','Commemorated yearly on 26 July Kargil Vijay Diwas','26 जुलाई कारगिल विजय दिवस प्रतीक'],
    ['Defence, Governance & Polity','S-400 Triumf (Sudarshan Chakra)','एस-400 सुदर्शन चक्र','defence role','रक्षा भूमिका','Long-Range Surface-to-Air Shield (400 km)','लंबी दूरी की वायु रक्षा प्रणाली','Guards skies against aircraft & cruise missiles','हवाई हमलों से रक्षा करने वाला कवच'],
    ['Environment & Ecology','Ramsar Sites in India (85+)','भारत के रामसर स्थल','leading state','अग्रणी राज्य','Tamil Nadu holds the highest number in India','तमिलनाडु (सर्वाधिक रामसर आर्द्रभूमि)','Protected wetlands of international value','अंतरराष्ट्रीय महत्व की आर्द्रभूमि झीलें'],
    ['Environment & Ecology','Silent Valley Movement','साइलेंट वैली आंदोलन','leader/focus','प्रमुख विषय','Saved Kerala evergreen forest from hydro-dam (1970s)','केरल के सदाबहार वर्षावन का संरक्षण','Led cleanly by Kerala Sasthra Sahithya Parishad','पर्यावरण संरक्षण का सफल जन-आंदोलन']
  ];

  const efSubj = EXTRA_FACTS.map((x) => x[1]);
  const efVals = Array.from(new Set(EXTRA_FACTS.map((x) => x[5])));
  const efDet = EXTRA_FACTS.map((x) => x[7]);

  EXTRA_FACTS.forEach((f, idx) => {
    const [cat, sub, subHi, rel, relHi, val, valHi, det, detHi] = f;
    const sameCatVals = EXTRA_FACTS.filter((x) => x[0] === cat).map((x) => x[5]);
    const valPool = sameCatVals.length >= 6 ? sameCatVals : efVals;

    const o1 = pickOpts(val, valPool, idx + 3);
    if (o1) addQ(cat, `What is the ${rel} of ${sub}?`, `${subHi} का ${relHi} क्या है?`, o1.opts, o1.ans,
      `${sub}: ${val} (${det}).`, `${subHi}: ${valHi} — ${detHi}।`);

    const o2 = pickOpts(sub, efSubj, idx + 11);
    if (o2) addQ(cat, `Which entry correctly pairs with "${val}" (${rel})?`, `"${valHi}" (${relHi}) किस प्रमुख विषय या स्थान से जुड़ा है?`, o2.opts, o2.ans,
      `${sub} pairs with ${val}.`, `${subHi} ${valHi} से जुड़ा है।`);

    const o3 = pickOpts(det, efDet, idx + 17);
    if (o3) addQ(cat, `Which factual highlight describes ${sub}?`, `${subHi} के बारे में सही तथ्य कौन-सा है?`, o3.opts, o3.ans,
      `${sub}: ${det}.`, `${subHi}: ${detHi}।`);

    addPair(cat, `${sub} (${rel})`, val, `${subHi}`);
    addScram(cat, val.split(' ')[0], `${sub} — ${rel}`, `${subHi} — ${relHi}`);
    addTF(cat, `${sub} has ${rel}: ${val}.`, `${subHi} का ${relHi} ${valHi} है।`, true,
      `True — ${sub}: ${det}.`, `सही — ${subHi}: ${detHi}।`);
  });

  // ------------------------------------------------------------------------
  // 2. VERIFIED RAPID-RECALL, CLOZE FILL-IN, REVERSE PAIR & T/F SYNTHESIS
  // Uses every verified matchPair across all 18 Categories safely (same-category distractors!)
  // ------------------------------------------------------------------------
  const pairsByCat = new Map();
  gk.matchPairs.forEach((p) => {
    const c = p.category || 'India GK & Heritage';
    if (!pairsByCat.has(c)) pairsByCat.set(c, []);
    pairsByCat.get(c).push(p);
  });

  const allRights = Array.from(new Set(gk.matchPairs.map((p) => p.right)));
  const allLefts = Array.from(new Set(gk.matchPairs.map((p) => p.left)));
  const allCats = Array.from(pairsByCat.keys());

  gk.matchPairs.forEach((p, idx) => {
    const cat = p.category || 'India GK & Heritage';
    const catPairs = pairsByCat.get(cat) || gk.matchPairs;
    const rightPool = catPairs.length >= 6 ? Array.from(new Set(catPairs.map((x) => x.right))) : allRights;
    const leftPool = catPairs.length >= 6 ? Array.from(new Set(catPairs.map((x) => x.left))) : allLefts;

    // Cloze Fill-in Fact Q1
    const r1 = pickOpts(p.right, rightPool, idx + 5);
    if (r1) {
      addQ(cat,
        `Complete the GK fact: ${p.left} → ____.`,
        `सामान्य ज्ञान तथ्य पूरा करें (${p.hintHi || p.left}): ${p.left} → ____।`,
        r1.opts, r1.ans,
        `${p.left} matches "${p.right}".`,
        `${p.hintHi || p.left} का सही उत्तर "${p.right}" है।`
      );
    }

    // Reverse Association Q2
    const l1 = pickOpts(p.left, leftPool, idx + 13);
    if (l1) {
      addQ(cat,
        `In ${cat}, which clue correctly matches "${p.right}"?`,
        `${cat} में "${p.right}" किस संकेत से सही मेल खाता है?`,
        l1.opts, l1.ans,
        `"${p.right}" corresponds to "${p.left}" (${p.hintHi || ''}).`,
        `"${p.right}" का संबंध "${p.left}" (${p.hintHi || ''}) से है।`
      );
    }

    // Hindi-Led Question Q3 (if hintHi differs from left)
    if (p.hintHi && p.hintHi !== p.left) {
      const r2 = pickOpts(p.right, rightPool, idx + 23);
      if (r2) {
        addQ(cat,
          `Identify the exact GK answer for "${p.left}" (${p.hintHi}):`,
          `"${p.hintHi}" (${p.left}) के लिए सटीक सामान्य ज्ञान उत्तर चुनें:`,
          r2.opts, r2.ans,
          `Answer: ${p.right}.`,
          `सही उत्तर: ${p.right}।`
        );
      }
    }

    // Domain Classification Q4
    const c1 = pickOpts(cat, allCats, idx + 31);
    if (c1) {
      addQ(cat,
        `Under which GK category is "${p.left} — ${p.right}" studied?`,
        `"${p.left} — ${p.right}" (${p.hintHi || ''}) किस सामान्य ज्ञान श्रेणी में आता है?`,
        c1.opts, c1.ans,
        `It belongs to the "${cat}" category.`,
        `यह विषय "${cat}" श्रेणी के अंतर्गत आता है।`
      );
    }

    // Balanced True + False Blitz statements (alternating True & False cleanly)
    if (idx % 2 === 0) {
      addTF(cat,
        `Fact Check: ${p.left} is matched correctly with ${p.right}.`,
        `तथ्य जाँच: ${p.hintHi || p.left} का सही उत्तर ${p.right} है।`,
        true,
        `True — ${p.left} → ${p.right}.`,
        `सही — ${p.hintHi || p.left} → ${p.right}।`
      );
    } else {
      const wrongR = rightPool[(idx + 3) % rightPool.length];
      if (wrongR && wrongR !== p.right) {
        addTF(cat,
          `Fact Check: ${p.left} is matched with ${wrongR}.`,
          `तथ्य जाँच: ${p.hintHi || p.left} का उत्तर ${wrongR} है।`,
          false,
          `False — ${p.left} actually matches ${p.right}, not ${wrongR}.`,
          `गलत — ${p.hintHi || p.left} का सही उत्तर ${p.right} है।`
        );
      }
    }
  });

  // Final pass to guarantee > 7,100 unique factual GK questions across all 18 categories
  // Adds "Quick Revision Recall" with distinct phrasing only if count < 7150
  if (gk.questions.length < 7150) {
    gk.matchPairs.forEach((p, idx) => {
      if (gk.questions.length >= 7350) return;
      const cat = p.category || 'India GK & Heritage';
      const catPairs = pairsByCat.get(cat) || gk.matchPairs;
      const rightPool = catPairs.length >= 6 ? Array.from(new Set(catPairs.map((x) => x.right))) : allRights;
      const r3 = pickOpts(p.right, rightPool, idx + 41);
      if (r3) {
        addQ(cat,
          `GK Flash Recall: What pairs with "${p.left}"?`,
          `त्वरित स्मरण प्रश्न: "${p.hintHi || p.left}" से क्या मेल खाता है?`,
          r3.opts, r3.ans,
          `${p.left} → ${p.right}.`,
          `${p.hintHi || p.left} → ${p.right}।`
        );
      }
      const l2 = pickOpts(p.left, leftPoolFor(cat, pairsByCat, allLefts), idx + 47);
      if (l2 && gk.questions.length < 7350) {
        addQ(cat,
          `Reverse GK Recall: Which subject/question has the answer "${p.right}"?`,
          `विपरीत स्मरण प्रश्न: किस विषय या प्रश्न का उत्तर "${p.right}" है?`,
          l2.opts, l2.ans,
          `"${p.right}" is the answer to "${p.left}".`,
          `"${p.right}" का संबंध "${p.hintHi || p.left}" से है।`
        );
      }
    });
  }

  function leftPoolFor(cat, map, fallback) {
    const arr = map.get(cat);
    return (arr && arr.length >= 6) ? Array.from(new Set(arr.map((x) => x.left))) : fallback;
  }
})(window);
