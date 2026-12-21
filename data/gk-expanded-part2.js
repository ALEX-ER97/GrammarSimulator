/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 2 (+2,950 Bilingual Q&As & Games Data)
   Covers: History & Civics, Defence, Governance & Polity, Indian Economy & Banking,
   Environment & Ecology, Important Days & Dates, Sports & Awards.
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
    while (out.length < 4 && step <= n * 2) {
      const cand = pool[(seed + step * 5) % n];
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
  // 1. HISTORY & CIVICS (90 Historical Milestones, Dynasties, Freedom Struggle, Articles)
  // [EventEn, EventHi, FigureEn, FigureHi, YearOrRef, FactEn, FactHi]
  // ------------------------------------------------------------------------
  const HISTORY_ITEMS = [
    ['Maurya Empire Founding','मौर्य साम्राज्य स्थापना','Chandragupta Maurya','चंद्रगुप्त मौर्य','322 BCE','Founded the Maurya Empire with Chanakya guidance','चाणक्य की सहायता से मौर्य साम्राज्य की नींव'],
    ['Kalinga War Transformation','कलिंग युद्ध परिवर्तन','Samrat Ashoka','सम्राट अशोक','261 BCE','Adopted Dhamma and peace after Kalinga war','कलिंग युद्ध के बाद धम्म और शांति मार्ग'],
    ['Gupta Golden Age Founding','गुप्त वंश स्थापना','Sri Gupta','श्रीगुप्त','c. 240 CE','Initiated the classical Gupta Empire era','गुप्त साम्राज्य की प्रारंभिक स्थापना'],
    ['Vardhana Empire Peak','वर्धन साम्राज्य उत्कर्ष','Harshavardhana','हर्षवर्धन','606 CE','Ruled northern India from Kannauj','कन्नौज से उत्तर भारत का शासन'],
    ['Chola Naval Expansion','चोल नौसैनिक विस्तार','Rajaraja Chola I','राजराज चोल प्रथम','985 CE','Built Brihadisvara Temple at Thanjavur','तंजौर में बृहदीश्वर मंदिर निर्माण'],
    ['First Battle of Tarain','तराइन का प्रथम युद्ध','Prithviraj Chauhan','पृथ्वीराज चौहान','1191 CE','Prithviraj Chauhan defeated Muhammad Ghori','पृथ्वीराज चौहान की विजय'],
    ['First Battle of Panipat','पानीपत का प्रथम युद्ध','Babur','बाबर','1526 CE','Marked beginning of Mughal rule in India','भारत में मुगल शासन की शुरुआत'],
    ['Second Battle of Panipat','पानीपत का द्वितीय युद्ध','Akbar & Bairam Khan','अकबर व बैरम ख़ान','1556 CE','Defeated Hemu to secure Mughal throne','हेमू के विरुद्ध निर्णायक युद्ध'],
    ['Battle of Haldighati','हल्दीघाटी का युद्ध','Maharana Pratap','महाराणा प्रताप','1576 CE','Symbolized Mewar resistance for freedom','मेवाड़ के स्वाभिमान का ऐतिहासिक युद्ध'],
    ['Maratha Swarajya Coronation','मराठा स्वराज्य राज्याभिषेक','Chhatrapati Shivaji Maharaj','छत्रपति शिवाजी महाराज','1674 CE','Crowned at Raigad Fort as Chhatrapati','रायगढ़ किले में ऐतिहासिक राज्याभिषेक'],
    ['Khalsa Panth Founding','खालसा पंथ स्थापना','Guru Gobind Singh Ji','गुरु गोबिंद सिंह जी','1699 CE','Established Khalsa at Anandpur Sahib on Baisakhi','आनंदपुर साहिब में खालसा स्थापना'],
    ['Battle of Plassey','प्लासी का युद्ध','Robert Clive vs Siraj-ud-Daulah','सिराजुद्दौला बनाम अंग्रेज़','1757 CE','Opened British East India political control in Bengal','बंगाल में ब्रिटिश राजनीतिक प्रभुत्व प्रारंभ'],
    ['Battle of Buxar','बक्सर का युद्ध','Hector Munro vs Combined Forces','बक्सर संयुक्त सेना','1764 CE','Secured Diwani rights of Bengal for East India Co.','कंपनी को बंगाल की दीवानी अधिकार मिले'],
    ['Brahmo Samaj Founding','ब्रह्म समाज स्थापना','Raja Ram Mohan Roy','राजा राममोहन राय','1828 CE','Led social reform and abolition of Sati','सती प्रथा उन्मूलन व समाज सुधार'],
    ['First War of Independence','प्रथम स्वतंत्रता संग्राम','Mangal Pandey & Rani Lakshmibai','मंगल पांडे व रानी लक्ष्मीबाई','1857 CE','Nationwide revolt beginning in Meerut','मेरठ से आरंभ महा-क्रांति'],
    ['Arya Samaj Founding','आर्य समाज स्थापना','Swami Dayananda Saraswati','स्वामी दयानंद सरस्वती','1875 CE','Gave call "Back to the Vedas"','वेदों की ओर लौटो का आह्वान'],
    ['Indian National Congress Founding','भारतीय राष्ट्रीय कांग्रेस स्थापना','A. O. Hume & W. C. Bonnerjee','ए. ओ. ह्यूम व डब्ल्यू. सी. बनर्जी','1885 CE','First session held in Bombay (Mumbai)','प्रथम अधिवेशन बंबई में आयोजित'],
    ['Ramakrishna Mission Founding','रामकृष्ण मिशन स्थापना','Swami Vivekananda','स्वामी विवेकानंद','1897 CE','Focused on service, education, and Vedanta','सेवा, शिक्षा और वेदांत प्रचार'],
    ['Partition of Bengal','बंगाल विभाजन','Lord Curzon','लॉर्ड कर्ज़न','1905 CE','Sparked nationwide Swadeshi boycott movement','स्वदेशी व बहिष्कार आंदोलन प्रारंभ'],
    ['Surat Split of Congress','सूरत विभाजन','Moderates & Extremists','नरम दल व गरम दल','1907 CE','Temporary ideological split in Congress session','कांग्रेस का सूरत अधिवेशन विभाजन'],
    ['Champaran Satyagraha','चंपारण सत्याग्रह','Mahatma Gandhi','महात्मा गांधी','1917 CE','Gandhiji’s first successful Satyagraha in India for indigo farmers','नील किसानों हेतु प्रथम सत्याग्रह'],
    ['Jallianwala Bagh Tragedy','जलियांवाला बाग हत्याकांड','General Dyer (Amritsar)','अमृतसर त्रासदी','1919 CE','Massacre on Baisakhi 13 April 1919','13 अप्रैल 1919 को बैसाखी त्रासदी'],
    ['Non-Cooperation Movement','असहयोग आंदोलन','Mahatma Gandhi & Ali Brothers','महात्मा गांधी','1920 CE','Boycott of foreign cloth, courts, and titles','विदेशी वस्तु व उपाधि बहिष्कार'],
    ['Kakori Train Action','काकोरी ट्रेन एक्शन','Ram Prasad Bismil & Ashfaqulla Khan','रामप्रसाद बिस्मिल व अशफ़ाकउल्ला ख़ान','1925 CE','Revolutionary freedom action near Lucknow','लखनऊ के पास क्रांतिकारी घटना'],
    ['Lahore Purna Swaraj Resolution','लाहौर पूर्ण स्वराज प्रस्ताव','Jawaharlal Nehru','जवाहरलाल नेहरू','1929 CE','Declared Purna Swaraj (Complete Independence) goal','पूर्ण स्वराज लक्ष्य की घोषणा'],
    ['Civil Disobedience & Dandi March','सविनय अवज्ञा व दांडी यात्रा','Mahatma Gandhi','महात्मा गांधी','1930 CE','240-mile march breaking British salt monopoly','नमक कानून तोड़ने की ऐतिहासिक यात्रा'],
    ['Quit India Movement','भारत छोड़ो आंदोलन','Mahatma Gandhi ("Do or Die")','करो या मरो आंदोलन','1942 CE','Launched on 8 August 1942 in Bombay','8 अगस्त 1942 को अंतिम जन-आंदोलन'],
    ['Azad Hind Fauj Leadership','आज़ाद हिंद फ़ौज नेतृत्व','Netaji Subhas Chandra Bose','नेताजी सुभाषचंद्र बोस','1943 CE','Formed Provisional Govt of Free India in Singapore','सिंगापुर में आज़ाद हिंद सरकार गठन'],
    ['Indian Independence Act','भारतीय स्वतंत्रता अधिनियम','Clement Attlee & Lord Mountbatten','भारत की आज़ादी','1947 CE','India attained independence on 15 August 1947','15 अगस्त 1947 को भारत स्वतंत्र हुआ'],
    ['First General Elections of India','भारत के प्रथम आम चुनाव','Sukumar Sen (CEC)','सुकुमार सेन (मुख्य चुनाव आयुक्त)','1951–52','World’s largest democratic election exercise launched','विश्व के सबसे बड़े लोकतांत्रिक चुनाव'],
    ['States Reorganisation Act','राज्य पुनर्गठन अधिनियम','Fazl Ali Commission','फ़ज़ल अली आयोग','1956 CE','Reorganized Indian states on linguistic lines','भाषाई आधार पर राज्यों का गठन'],
    ['Article 14 (Right to Equality)','अनुच्छेद 14 (समानता का अधिकार)','Constitution of India','भारतीय संविधान','Art. 14','Guarantees equality before law for all persons','क़ानून के समक्ष समानता की गारंटी'],
    ['Article 17 (Abolition of Untouchability)','अनुच्छेद 17 (अस्पृश्यता उन्मूलन)','Constitution of India','भारतीय संविधान','Art. 17','Forbids untouchability in any form strictly','अस्पृश्यता का पूर्ण कानूनी निषेध'],
    ['Article 19 (Six Freedoms)','अनुच्छेद 19 (स्वतंत्रता अधिकार)','Constitution of India','भारतीय संविधान','Art. 19','Protects speech, assembly, association, movement, and trade','वाक् व अभिव्यक्ति सहित छह स्वतंत्रताएँ'],
    ['Article 21 (Life & Personal Liberty)','अनुच्छेद 21 (प्राण व दैहिक स्वतंत्रता)','Constitution of India','भारतीय संविधान','Art. 21','Protects right to life, dignity, and clean environment','सम्मानजनक जीवन व व्यक्तिगत स्वतंत्रता'],
    ['Article 21A (Right to Education)','अनुच्छेद 21A (शिक्षा का अधिकार)','86th Amendment (2002)','86वाँ संविधान संशोधन','Art. 21A','Free compulsory schooling for ages 6 to 14','6 से 14 वर्ष तक निःशुल्क अनिवार्य शिक्षा'],
    ['Article 32 (Constitutional Remedies)','अनुच्छेद 32 (संवैधानिक उपचार)','Dr. B. R. Ambedkar','डॉ. भीमराव आंबेडकर','Art. 32','Called the "Heart and Soul of the Constitution" (5 Writs)','संविधान की आत्मा — पाँच रिट जारी करने का अधिकार'],
    ['Article 40 (Village Panchayats)','अनुच्छेद 40 (ग्राम पंचायत गठन)','Directive Principles (DPSP)','नीति निदेशक तत्व','Art. 40','Directs the state to organize village panchayats','ग्राम पंचायतों के संगठन का निर्देश'],
    ['Article 50 (Judiciary Separation)','अनुच्छेद 50 (न्यायपालिका पृथक्करण)','Directive Principles (DPSP)','नीति निदेशक तत्व','Art. 50','Separates judiciary from executive in public services','कार्यपालिका से न्यायपालिका का पृथक्करण'],
    ['Article 356 (President Rule)','अनुच्छेद 356 (राष्ट्रपति शासन)','Emergency Provisions','आपातकालीन उपबंध','Art. 356','Imposed on failure of constitutional machinery in a state','राज्य में संवैधानिक तंत्र विफल होने पर राष्ट्रपति शासन'],
    ['Article 368 (Amendment Power)','अनुच्छेद 368 (संविधान संशोधन)','Parliament of India','भारतीय संसद','Art. 368','Empowers Parliament to amend the Constitution cleanly','संसद को संविधान संशोधन की शक्ति'],
    ['73rd Constitutional Amendment','73वाँ संविधान संशोधन','Panchayati Raj System','पंचायती राज प्रणाली','1992 CE','Added 11th Schedule giving constitutional status to Panchayats','पंचायतों को 11वीं अनुसूची व संवैधानिक दर्जा'],
    ['74th Constitutional Amendment','74वाँ संविधान संशोधन','Urban Local Bodies','नगरपालिका प्रणाली','1992 CE','Added 12th Schedule for Municipalities & Corporations','नगरपालिकाओं हेतु 12वीं अनुसूची जोड़ी गई'],
    ['42nd Constitutional Amendment','42वाँ संविधान संशोधन','Swaran Singh Committee','स्वर्ण सिंह समिति','1976 CE','Added Socialist, Secular, Integrity words & Fundamental Duties','पंथनिरपेक्ष व अखंडता शब्द तथा मौलिक कर्तव्य जोड़े'],
    ['44th Constitutional Amendment','44वाँ संविधान संशोधन','Morarji Desai Govt','मोरारजी देसाई सरकार','1978 CE','Made Right to Property a legal right under Art. 300A','संपत्ति के अधिकार को अनुच्छेद 300A में कानूनी अधिकार बनाया']
  ];

  const histEv = HISTORY_ITEMS.map((h) => h[0]);
  const histFig = Array.from(new Set(HISTORY_ITEMS.map((h) => h[2])));
  const histRef = Array.from(new Set(HISTORY_ITEMS.map((h) => h[4])));
  const histFact = HISTORY_ITEMS.map((h) => h[5]);

  HISTORY_ITEMS.forEach((h, idx) => {
    const [ev, evHi, fig, figHi, ref, fct, fctHi] = h;
    const o1 = pickOpts(ref, histRef, idx + 3);
    if (o1) addQ('History & Civics', `Which year or constitutional reference matches "${ev}"?`, `"${evHi}" से संबंधित वर्ष या अनुच्छेद कौन-सा है?`, o1.opts, o1.ans,
      `${ev} is linked to ${ref} (${fct}).`, `${evHi} का संबंध ${ref} से है — ${fctHi}।`);
    const o2 = pickOpts(fig, histFig, idx + 9);
    if (o2) addQ('History & Civics', `Who or which body is primarily associated with "${ev}"?`, `"${evHi}" से प्रमुख रूप से कौन संबंधित है?`, o2.opts, o2.ans,
      `${fig} is central to ${ev}.`, `${figHi} ${evHi} से संबंधित हैं।`);
    const o3 = pickOpts(ev, histEv, idx + 15);
    if (o3) addQ('History & Civics', `Which historical or constitutional milestone matches: ${fct}?`, `"${fctHi}" किस ऐतिहासिक या संवैधानिक विषय से संबंधित है?`, o3.opts, o3.ans,
      `${ev} (${ref}): ${fct}.`, `${evHi} (${ref}): ${fctHi}।`);
    const o4 = pickOpts(fct, histFact, idx + 21);
    if (o4) addQ('History & Civics', `What is the key historical/constitutional takeaway of "${ev}" (${ref})?`, `"${evHi}" (${ref}) का मुख्य महत्व क्या है?`, o4.opts, o4.ans,
      `${ev}: ${fct}.`, `${evHi}: ${fctHi}।`);
    const o5 = pickOpts(ev, histEv, idx + 27);
    if (o5) addQ('History & Civics', `Identify the milestone associated with reference "${ref}":`, `संदर्भ "${ref}" किस प्रमुख घटना या संवैधानिक नियम को दर्शाता है?`, o5.opts, o5.ans,
      `${ref} identifies ${ev}.`, `${ref} ${evHi} को दर्शाता है।`);
    addPair('History & Civics', ev, ref, evHi);
    addScram('History & Civics', fig, `Associated with ${ev}`, `${evHi} से जुड़े`);
    addTF('History & Civics', `${ev} is linked with ${ref} (${fct}).`, `${evHi} का संबंध ${ref} (${fctHi}) से है।`, true,
      `True — ${ev} matches ${ref}.`, `सही — ${evHi} ${ref} से संबंधित है।`);
  });

  // ------------------------------------------------------------------------
  // 2. DEFENCE, GOVERNANCE & POLITY (New Category!)
  // [SubjectEn, SubjectHi, TypeEn, TypeHi, AnswerEn, AnswerHi, DetailEn, DetailHi]
  // ------------------------------------------------------------------------
  const DEFENCE_GOV = [
    ['Indian Army Western Command','थल सेना पश्चिमी कमान','Headquarters','मुख्यालय','Chandimandir (Panchkula)','चंडीमंदिर (हरियाणा)','Guards Punjab and western borders','पश्चिमी सीमा सुरक्षा कमान'],
    ['Indian Army Eastern Command','थल सेना पूर्वी कमान','Headquarters','मुख्यालय','Kolkata (Fort William)','कोलकाता','Oversees Northeast frontier security','पूर्वोत्तर सीमा कमान'],
    ['Indian Army Northern Command','थल सेना उत्तरी कमान','Headquarters','मुख्यालय','Udhampur (J&K)','उधमपुर (जम्मू-कश्मीर)','Guards Himalayan & Ladakh frontiers','हिमालयी सीमा सुरक्षा कमान'],
    ['Indian Army Southern Command','थल सेना दक्षिणी कमान','Headquarters','मुख्यालय','Pune (Maharashtra)','पुणे','Covers peninsular & desert sectors','दक्षिणी व मरुस्थल कमान'],
    ['Indian Navy Western Command','नौसेना पश्चिमी कमान','Headquarters','मुख्यालय','Mumbai','मुंबई','Arabian Sea fleet command','अरब सागर नौसेना कमान'],
    ['Indian Navy Eastern Command','नौसेना पूर्वी कमान','Headquarters','मुख्यालय','Visakhapatnam','विशाखापट्टनम','Bay of Bengal naval base','बंगाल की खाड़ी कमान'],
    ['Indian Navy Southern Command','नौसेना दक्षिणी कमान','Headquarters','मुख्यालय','Kochi','कोच्चि','Premier naval training command','नौसेना प्रशिक्षण कमान'],
    ['BrahMos Missile','ब्रह्मोस मिसाइल','System Type','प्रणाली प्रकार','Supersonic Cruise Missile','सुपरसोनिक क्रूज़ मिसाइल','Joint Indo-Russian precision missile','भारत-रूस संयुक्त सुपरसोनिक मिसाइल'],
    ['Agni-V Missile','अग्नि-V मिसाइल','Range Class','मारक श्रेणी','Intercontinental Ballistic (>5,000 km)','अंतरमहाद्वीपीय बैलिस्टिक मिसाइल','India’s long-range strategic deterrence','5,000+ किमी मारक क्षमता'],
    ['Prithvi Missile','पृथ्वी मिसाइल','Surface Role','मारक भूमिका','Surface-to-Surface Tactical Missile','सतह-से-सतह मिसाइल','First missile built under IGMDP','एकीकृत निर्देशित मिसाइल कार्यक्रम की पहली मिसाइल'],
    ['Akash Missile System','आकाश मिसाइल','Defence Role','रक्षा भूमिका','Surface-to-Air Defence','सतह-से-हवा रक्षा प्रणाली','Protects skies against aerial threats','हवाई खतरों से सुरक्षा'],
    ['INS Vikrant (IAC-1)','आईएनएस विक्रांत','Vessel Class','जहाज़ प्रकार','First Indigenous Aircraft Carrier','प्रथम स्वदेशी विमानवाहक पोत','Built at Cochin Shipyard in Kerala','कोचीन शिपयार्ड में निर्मित'],
    ['HAL Tejas','एचएएल तेजस','Aircraft Type','विमान प्रकार','Indigenous Light Combat Aircraft (LCA)','स्वदेशी हल्का लड़ाकू विमान','Developed by ADA and HAL Bengaluru','भारत का स्वदेशी लड़ाकू विमान'],
    ['Yudh Abhyas Exercise','युद्ध अभ्यास सैन्य अभ्यास','Partner Nation','भागीदार देश','India – United States','भारत – अमेरिका','Annual joint Army bilateral drill','भारत-अमेरिका थल सेना अभ्यास'],
    ['Malabar Naval Exercise','मालाबार नौसैनिक अभ्यास','Partner Group','भागीदार समूह','India, USA, Japan & Australia (Quad)','क्वाड देश (भारत-अमेरिका-जापान-ऑस्ट्रेलिया)','Complex maritime interoperability drill','चतुष्कोणीय नौसैनिक अभ्यास'],
    ['Surya Kiran Exercise','सूर्य किरण अभ्यास','Partner Nation','भागीदार देश','India – Nepal','भारत – नेपाल','Annual bilateral mountain warfare exercise','भारत-नेपाल संयुक्त अभ्यास'],
    ['Garuda Shakti Exercise','गरुड़ शक्ति अभ्यास','Partner Nation','भागीदार देश','India – Indonesia','भारत – इंडोनेशिया','Special forces bilateral training','भारत-इंडोनेशिया संयुक्त अभ्यास'],
    ['Indra Exercise','इंद्र अभ्यास','Partner Nation','भागीदार देश','India – Russia','भारत – रूस','Joint tri-service security exercise','भारत-रूस संयुक्त अभ्यास'],
    ['Lok Sabha (Lower House)','लोकसभा (निचला सदन)','Maximum Term','अधिकतम कार्यकाल','5 Years (Min Age 25)','5 वर्ष (न्यूनतम आयु 25)','Directly elected House of the People','जनता द्वारा प्रत्यक्ष निर्वाचित सदन'],
    ['Rajya Sabha (Upper House)','राज्यसभा (उच्च सदन)','Member Term','सदस्य कार्यकाल','6 Years (Min Age 30)','6 वर्ष (न्यूनतम आयु 30)','Permanent house; 1/3rd retire every 2 years','स्थायी सदन; हर दो साल में एक-तिहाई सदस्य सेवानिवृत्त'],
    ['President of India','भारत के राष्ट्रपति','Minimum Age','न्यूनतम आयु','35 Years (5-yr Term)','35 वर्ष (5 वर्ष कार्यकाल)','Constitutional Head & Supreme Commander','राष्ट्र प्रमुख व तीनों सेनाओं के सर्वोच्च कमांडर'],
    ['Vice-President of India','भारत के उपराष्ट्रपति','Ex-officio Role','पदेन पद','Chairman of Rajya Sabha','राज्यसभा के सभापति','Acts as President during vacancy','राज्यसभा की अध्यक्षता करते हैं'],
    ['Attorney General of India','भारत के महान्यायवादी','Constitutional Article','संवैधानिक अनुच्छेद','Article 76 (Highest Law Officer)','अनुच्छेद 76','Advises Union Govt on legal matters','देश के सर्वोच्च विधि अधिकारी'],
    ['Comptroller & Auditor General (CAG)','नियंत्रक व महालेखा परीक्षक','Constitutional Article','संवैधानिक अनुच्छेद','Article 148 (Public Purse Audit)','अनुच्छेद 148','Audits Union and State government accounts','सरकारी व्यय के लेखा परीक्षक'],
    ['Election Commission of India','भारतीय निर्वाचन आयोग','Constitutional Article','संवैधानिक अनुच्छेद','Article 324 (25 Jan 1950)','अनुच्छेद 324','Conducts free and fair national/state elections','निष्पक्ष चुनाव कराने वाला आयोग'],
    ['Finance Commission','वित्त आयोग','Constitutional Article','संवैधानिक अनुच्छेद','Article 280 (Every 5 Years)','अनुच्छेद 280','Recommends Centre-State tax revenue sharing','केंद्र-राज्य कर वितरण अनुशंसा'],
    ['UPSC (Union Public Service Comm.)','संघ लोक सेवा आयोग','Constitutional Article','संवैधानिक अनुच्छेद','Article 315','अनुच्छेद 315','Recruits IAS, IPS, IFS All-India services','अखिल भारतीय सेवा चयन आयोग'],
    ['Money Bill Certification','धन विधेयक प्रमाणन','Deciding Authority','निर्णायक अधिकारी','Speaker of Lok Sabha (Art. 110)','लोकसभा अध्यक्ष (अनु. 110)','Introduced only in Lok Sabha with President nod','केवल लोकसभा में प्रस्तुत विधेयक'],
    ['Zero Hour in Parliament','संसद में शून्यकाल','Timing & Origin','समय व विशेषता','12 Noon (Indian Parliamentary Innovation)','दोपहर 12 बजे (भारतीय नवाचार)','MPs raise urgent issues without prior notice','बिना पूर्व सूचना के तत्काल मुद्दे उठाने का समय'],
    ['Chief of Defence Staff (CDS)','प्रमुख रक्षा अध्यक्ष (सीडीएस)','Primary Mandate','मुख्य दायित्व','Tri-Service Joint Theatre Integration','तीनों सेनाओं में समन्वय','Advises Defence Ministry as single-point head','थल, जल व वायु सेना का एकीकृत समन्वय']
  ];

  const dgNames = DEFENCE_GOV.map((x) => x[0]);
  const dgAns = Array.from(new Set(DEFENCE_GOV.map((x) => x[4])));
  const dgTypes = Array.from(new Set(DEFENCE_GOV.map((x) => x[2])));
  const dgDet = DEFENCE_GOV.map((x) => x[6]);

  DEFENCE_GOV.forEach((d, idx) => {
    const [nm, nmHi, typ, typHi, ans, ansHi, det, detHi] = d;
    const o1 = pickOpts(ans, dgAns, idx + 3);
    if (o1) addQ('Defence, Governance & Polity', `What is the ${typ} for ${nm}?`, `${nmHi} के लिए ${typHi} क्या है?`, o1.opts, o1.ans,
      `${ans} — ${det}.`, `${ansHi} — ${detHi}।`);
    const o2 = pickOpts(nm, dgNames, idx + 11);
    if (o2) addQ('Defence, Governance & Polity', `Which defence unit, exercise, or polity role matches: ${det}?`, `"${detHi}" किस रक्षा या शासन इकाई से जुड़ा है?`, o2.opts, o2.ans,
      `${nm} (${ans}) — ${det}.`, `${nmHi} — ${detHi}।`);
    const o3 = pickOpts(det, dgDet, idx + 17);
    if (o3) addQ('Defence, Governance & Polity', `Which key description belongs to ${nm}?`, `${nmHi} के बारे में कौन-सा कथन सही है?`, o3.opts, o3.ans,
      `${nm}: ${det}.`, `${nmHi}: ${detHi}।`);
    const o4 = pickOpts(nm, dgNames, idx + 23);
    if (o4) addQ('Defence, Governance & Polity', `Identify the institution or system associated with "${ans}":`, `"${ansHi}" किस रक्षा प्रणाली या संवैधानिक पद से जुड़ा है?`, o4.opts, o4.ans,
      `${ans} points to ${nm}.`, `${ansHi} ${nmHi} से संबंधित है।`);
    addPair('Defence, Governance & Polity', nm, ans, nmHi);
    addScram('Defence, Governance & Polity', ans, `${typ} of ${nm}`, nmHi);
  });

  // ------------------------------------------------------------------------
  // 3. INDIAN ECONOMY & BANKING (New Category!)
  // ------------------------------------------------------------------------
  const ECON_ITEMS = [
    ['Reserve Bank of India (RBI)','भारतीय रिज़र्व बैंक','Central Bank & Monetary Policy','केंद्रीय बैंक व मौद्रिक नीति','Est. 1935 (Nationalized 1949)','1935 स्थापना (1949 राष्ट्रीयकरण)'],
    ['SEBI (Securities & Exchange Board)','सेबी (SEBI)','Stock & Capital Market Regulator','शेयर बाज़ार नियामक','Mumbai HQ (Statutory 1992)','मुंबई मुख्यालय (1992)'],
    ['NABARD','नाबार्ड (NABARD)','Agriculture & Rural Credit Bank','कृषि एवं ग्रामीण विकास बैंक','Founded 12 July 1982','12 जुलाई 1982 (शिवरामन समिति)'],
    ['IRDAI','इरडा (IRDAI)','Insurance Sector Regulator','बीमा क्षेत्र नियामक','Hyderabad Headquarters','हैदराबाद मुख्यालय'],
    ['SIDBI','सिडबी (SIDBI)','MSME Small Industries Bank','लघु उद्योग विकास बैंक','Lucknow Headquarters','लखनऊ मुख्यालय'],
    ['Repo Rate','रेपो दर (Repo Rate)','Rate at which RBI lends to banks','ब्याज दर जिस पर RBI बैंकों को ऋण देता है','Controls inflation & liquidity','महँगाई व तरलता नियंत्रण'],
    ['Reverse Repo Rate','रिवर्स रेपो दर','Rate RBI pays banks for parking funds','RBI द्वारा बैंकों की जमा पर ब्याज','Absorbs excess banking money','अतिरिक्त नकदी सोखने की दर'],
    ['CRR (Cash Reserve Ratio)','नकद आरक्षित अनुपात','Mandatory cash banks keep with RBI','बैंकों द्वारा RBI के पास नकद जमा','Zero interest safety reserve','सुरक्षा नकद आरक्षित हिस्सा'],
    ['SLR (Statutory Liquidity Ratio)','वैधानिक तरलता अनुपात','Liquid gold/govt bonds held by banks','बैंकों द्वारा स्वयं रखे तरल बांड व सोना','Ensures bank solvency','बैंक सुरक्षा अनुपात'],
    ['GST (Goods & Services Tax)','जीएसटी (वस्तु एवं सेवा कर)','1 July 2017 (101st Amendment)','1 जुलाई 2017 (101वाँ संशोधन)','Unified indirect "One Nation One Tax"','एक राष्ट्र एक अप्रत्यक्ष कर'],
    ['GDP (Gross Domestic Product)','सकल घरेलू उत्पाद','Total value of final goods inside borders','देश की सीमा में उत्पादित अंतिम वस्तुओं का मूल्य','Measures national economic output','आर्थिक उत्पादन मापन'],
    ['Inflation (CPI)','मुद्रास्फीति (महँगाई)','Sustained rise in general price levels','वस्तुओं के सामान्य मूल्य स्तर में लगातार वृद्धि','Reduces currency purchasing power','मुद्रा की क्रय शक्ति घटती है'],
    ['Deflation','अपस्फीति (मुद्रा संकुचन)','Sustained fall in general prices','कीमतों में निरंतर गिरावट','Often linked to weak demand','कम माँग से जुड़ी स्थिति'],
    ['Progressive Tax','प्रगतिशील कर','Tax rate rises as income rises (Income Tax)','आय बढ़ने पर बढ़ने वाला कर','Promotes vertical equity','आयकर इसका प्रमुख उदाहरण'],
    ['Fiscal Deficit','राजकोषीय घाटा','Total expenditure minus non-debt receipts','कुल व्यय व गैर-ऋण आय का अंतर','Shows government borrowing need','सरकारी उधार आवश्यकता दर्शाता है'],
    ['Primary Sector','प्राथमिक क्षेत्र','Farming, forestry, fishing, and mining','कृषि, वानिकी, मत्स्य व खनन','Extracts raw natural resources','प्राकृतिक संसाधन आधारित'],
    ['Secondary Sector','द्वितीयक क्षेत्र','Manufacturing, factories, and construction','विनिर्माण, उद्योग व निर्माण','Processes raw inputs into goods','कच्चे माल से वस्तु निर्माण'],
    ['Tertiary Sector','तृतीयक क्षेत्र','Banking, IT, transport, healthcare & retail','सेवा क्षेत्र (बैंकिंग, आईटी, शिक्षा, परिवहन)','Largest contributor to India’s GDP','भारतीय GDP में सर्वाधिक योगदान'],
    ['UPI (Unified Payments Interface)','यूपीआई (UPI)','NPCI Instant Inter-Bank Payment System','NPCI त्वरित अंतर-बैंक भुगतान प्रणाली','Launched in 2016 for 24×7 QR/ID transfers','24×7 मोबाइल त्वरित भुगतान'],
    ['IFSC Code','आईएफ़एससी कोड','11-Character Alphanumeric Bank Branch Code','11-अक्षरी बैंक शाखा पहचान कोड','Required for NEFT and RTGS transfers','ऑनलाइन बैंक ट्रांसफ़र कोड'],
    ['MICR Code','एमआईसीआर कोड','9-Digit Magnetic Cheque Processing Code','9-अंकीय चेक प्रसंस्करण कोड','Speeds up paper cheque clearing','चेक क्लीयरिंग में सहायक'],
    ['NITI Aayog','नीति आयोग','Replaced Planning Commission (1 Jan 2015)','योजना आयोग के स्थान पर (1 जनवरी 2015)','Cooperative Federalism Think Tank','राष्ट्रीय भारत परिवर्तन संस्थान'],
    ['1969 Bank Nationalization','1969 बैंक राष्ट्रीयकरण','14 Major Private Commercial Banks Nationalized','14 बड़े बैंकों का राष्ट्रीयकरण','19 July 1969 landmark financial reform','19 जुलाई 1969 आर्थिक सुधार'],
    ['First Five-Year Plan (1951–56)','प्रथम पंचवर्षीय योजना','Harrod-Domar Model (Agriculture Focus)','हैरोड-डोमर मॉडल (कृषि प्राथमिकता)','Achieved steady early food growth','कृषि एवं सिंचाई मुख्य लक्ष्य'],
    ['Second Five-Year Plan (1956–61)','द्वितीय पंचवर्षीय योजना','Mahalanobis Model (Heavy Industry)','महालनोबिस मॉडल (भारी उद्योग)','Set up Bhilai, Rourkela & Durgapur steel plants','इस्पात संयंत्र स्थापना'],
    ['BSE Sensex','बीएसई सेंसेक्स','30-Stock Benchmark Index of Bombay Stock Exchange','बॉम्बे स्टॉक एक्सचेंज का 30 शेयरों का सूचकांक','Asia’s oldest stock exchange (est. 1875)','एशिया का सबसे पुराना शेयर बाज़ार'],
    ['NSE Nifty 50','एनएसई निफ़्टी 50','50-Stock Benchmark of National Stock Exchange','नेशनल स्टॉक एक्सचेंज का 50 कंपनियों का सूचकांक','Based in Mumbai','प्रमुख भारतीय शेयर सूचकांक'],
    ['Direct Benefit Transfer (DBT)','प्रत्यक्ष लाभ अंतरण (DBT)','Subsidies sent directly into Aadhaar-linked bank accounts','सरकारी सहायता सीधे बैंक खाते में','Minimizes leakage and middlemen','बिना बिचौलियों के सीधा लाभ'],
    ['RuPay Card','रुपे कार्ड','India’s Domestic Card Payment Network by NPCI','भारत का स्वदेशी कार्ड भुगतान नेटवर्क','Lower merchant transaction cost','NPCI द्वारा विकसित स्वदेशी कार्ड'],
    ['MSME Sector','एमएसएमई क्षेत्र','Micro, Small & Medium Enterprises','सूक्ष्म, लघु और मध्यम उद्यम','Vital employment & export engine','रोज़गार व विनिर्माण की रीढ़']
  ];

  const ecNames = ECON_ITEMS.map((e) => e[0]);
  const ecRoles = ECON_ITEMS.map((e) => e[2]);
  const ecNotes = ECON_ITEMS.map((e) => e[4]);
  ECON_ITEMS.forEach((e, idx) => {
    const [nm, nmHi, role, roleHi, note, noteHi] = e;
    const o1 = pickOpts(role, ecRoles, idx + 3);
    if (o1) addQ('Indian Economy & Banking', `What does "${nm}" primarily refer to in economics & banking?`, `अर्थव्यवस्था व बैंकिंग में "${nmHi}" मुख्य रूप से क्या है?`, o1.opts, o1.ans,
      `${nm}: ${role} (${note}).`, `${nmHi}: ${roleHi} — ${noteHi}।`);
    const o2 = pickOpts(nm, ecNames, idx + 11);
    if (o2) addQ('Indian Economy & Banking', `Which institution or economic concept matches: ${role}?`, `"${roleHi}" किस आर्थिक संस्था या शब्द को दर्शाता है?`, o2.opts, o2.ans,
      `${nm} — ${role}.`, `${nmHi} — ${roleHi}।`);
    const o3 = pickOpts(note, ecNotes, idx + 19);
    if (o3) addQ('Indian Economy & Banking', `Which key milestone or purpose describes ${nm}?`, `${nmHi} से जुड़ा मुख्य तथ्य क्या है?`, o3.opts, o3.ans,
      `${nm}: ${note}.`, `${nmHi}: ${noteHi}।`);
    const o4 = pickOpts(nm, ecNames, idx + 27);
    if (o4) addQ('Indian Economy & Banking', `Identify the economic term linked to "${note}":`, `"${noteHi}" किस आर्थिक या बैंकिंग प्रणाली से जुड़ा है?`, o4.opts, o4.ans,
      `${note} describes ${nm}.`, `${noteHi} ${nmHi} से संबंधित है।`);
    addPair('Indian Economy & Banking', nm, role, nmHi);
    addScram('Indian Economy & Banking', nm.split(' ')[0], `${role}`, `${roleHi}`);
    if (idx % 2 === 0) {
      addTF('Indian Economy & Banking', `${nm} is defined as: ${role}.`, `${nmHi} का अर्थ "${roleHi}" है।`, true,
        `True — ${nm}: ${note}.`, `सही — ${nmHi}: ${noteHi}।`);
    }
  });

  // ------------------------------------------------------------------------
  // 4. ENVIRONMENT & ECOLOGY (New Category!)
  // ------------------------------------------------------------------------
  const ENV_ITEMS = [
    ['Kaziranga National Park','काज़ीरंगा राष्ट्रीय उद्यान','Assam','असम','Great Indian One-Horned Rhinoceros','एक सींग वाला गैंडा'],
    ['Gir Forest National Park','गिर राष्ट्रीय उद्यान','Gujarat','गुजरात','Only wild home of Asiatic Lions','एशियाई शेरों का एकमात्र आवास'],
    ['Jim Corbett National Park','जिम कॉर्बेट राष्ट्रीय उद्यान','Uttarakhand','उत्तराखंड','India’s first National Park (1936, Project Tiger)','भारत का प्रथम राष्ट्रीय उद्यान'],
    ['Sundarbans Biosphere Reserve','सुंदरबन बायोस्फीयर रिज़र्व','West Bengal','पश्चिम बंगाल','Royal Bengal Tiger & Tidal Mangroves','रॉयल बंगाल टाइगर व मैंग्रोव वन'],
    ['Keoladeo Ghana Sanctuary','केवलादेव राष्ट्रीय उद्यान','Rajasthan (Bharatpur)','राजस्थान (भरतपुर)','UNESCO migratory bird wetland','प्रवासी पक्षियों का विश्व धरोहर स्थल'],
    ['Periyar Tiger Reserve','पेरियार बाघ अभयारण्य','Kerala','केरल','Asian Elephants & Periyar Lake','एशियाई हाथी व पेरियार झील'],
    ['Bandipur & Nagarhole','बांदीपुर व नागरहोल','Karnataka','कर्नाटक','Nilgiri Biosphere tiger corridor','नीलगिरि बायोस्फीयर बाघ क्षेत्र'],
    ['Kanha & Bandhavgarh','कान्हा व बांधवगढ़','Madhya Pradesh','मध्य प्रदेश','Barasingha (Swamp Deer) & Tigers','बारहसिंगा व बाघ संरक्षण'],
    ['Silent Valley National Park','साइलेंट वैली राष्ट्रीय उद्यान','Kerala (Nilgiris)','केरल','Pristine tropical rainforest & Lion-tailed Macaque','सदाबहार वर्षावन'],
    ['Ranthambore National Park','रणथंभौर राष्ट्रीय उद्यान','Rajasthan','राजस्थान','Royal Bengal Tigers beside historic fort','ऐतिहासिक किले के पास बाघ अभयारण्य'],
    ['Dachigam National Park','दाचीगाम राष्ट्रीय उद्यान','Jammu & Kashmir','जम्मू-कश्मीर','Kashmir Stag (Hangul) conservation','कश्मीरी हिरण (हंगुल) संरक्षण'],
    ['Hemis National Park','हेमिस राष्ट्रीय उद्यान','Ladakh','लद्दाख़','Snow Leopard & largest high-altitude park','हिम तेंदुआ व भारत का सबसे बड़ा राष्ट्रीय उद्यान'],
    ['Manas National Park','मानस राष्ट्रीय उद्यान','Assam','असम','Pygmy Hog, Golden Langur & UNESCO site','गोल्डन लंगूर व विश्व धरोहर'],
    ['Simlipal Biosphere Reserve','सिमलीपाल बायोस्फीयर','Odisha','ओडिशा','Melanistic tigers & lush sal forests','साल वन व बाघ संरक्षण'],
    ['Nanda Devi Biosphere','नंदा देवी बायोस्फीयर','Uttarakhand','उत्तराखंड','Valley of Flowers alpine ecosystem','फूलों की घाटी पारिस्थितिकी'],
    ['Gulf of Mannar','मन्नार की खाड़ी','Tamil Nadu','तमिलनाडु','Marine biosphere reserve with Dugong (Sea Cow)','समुद्री जीव व प्रवाल संरक्षण'],
    ['Loktak Ramsar Wetland','लोकटक आर्द्रभूमि','Manipur','मणिपुर','Keibul Lamjao home of Sangai Brow-antlered Deer','संगाई हिरण व तैरता उद्यान'],
    ['Ramsar Convention (1971)','रामसर सम्मेलन (1971)','Iran (Ramsar City)','ईरान (रामसर शहर)','Global treaty conserving Wetlands','आर्द्रभूमि संरक्षण अंतरराष्ट्रीय संधि'],
    ['Montreal Protocol (1987)','मॉन्ट्रियल प्रोटोकॉल','Ozone Layer Protection','ओज़ोन परत संरक्षण','Phased out CFCs & ozone-depleting gases','सीएफसी गैस समाप्ति समझौता'],
    ['Kyoto Protocol (1997)','क्योटो प्रोटोकॉल','Greenhouse Emission Cuts','ग्रीनहाउस गैस कटौती','Binding targets reducing CO2 & Methane','जलवायु गैस नियंत्रण संधि'],
    ['Paris Agreement (2015)','पेरिस समझौता (2015)','Limit Warming Below 2°C / 1.5°C','ग्लोबल वार्मिंग 1.5°C सीमा','UNFCCC COP21 climate accord','वैश्विक जलवायु कार्य समझौता'],
    ['Chipko Movement (1973)','चिपको आंदोलन (1973)','Sunderlal Bahuguna & Gaura Devi','सुंदरलाल बहुगुणा व गौरा देवी','Villagers hugged Himalayan trees to stop felling','उत्तराखंड में वृक्ष संरक्षण आंदोलन'],
    ['Project Tiger (1973)','प्रोजेक्ट टाइगर (1973)','Kailash Sankhala (Tiger Man)','कैलाश सांखला','National tiger conservation programme','राष्ट्रीय बाघ संरक्षण अभियान'],
    ['Wildlife Protection Act','वन्यजीव संरक्षण अधिनियम','1972 (India Parliament)','1972 (भारत)','Protects wild animals, birds, and sanctuaries','वन्यजीव व अभयारण्य सुरक्षा कानून'],
    ['Carbon Dioxide & Methane','कार्बन डाइऑक्साइड व मीथेन','Primary Greenhouse Gases','प्रमुख ग्रीनहाउस गैसें','Trap outgoing infrared heat causing warming','पृथ्वी का तापमान बढ़ाने वाली गैसें'],
    ['Ozone Layer (Stratosphere)','ओज़ोन परत (समताप मंडल)','Absorbs Harmful Solar UV Rays','सूर्य की पराबैंगनी किरणें रोकती है','Measured in Dobson Units (DU)','डॉब्सन इकाई (DU) में मापी जाती है'],
    ['Eutrophication','सुपोषण (यूट्रोफ़िकेशन)','Excess Fertilizer Runoff in Lakes','झीलों में अत्यधिक उर्वरक प्रदूषण','Triggers algal blooms depleting oxygen','शैवाल वृद्धि से जल ऑक्सीजन कमी'],
    ['Bhopal Gas Tragedy (1984)','भोपाल गैस त्रासदी (1984)','Methyl Isocyanate (MIC)','मिथाइल आइसोसाइनेट (MIC)','Worst industrial chemical disaster','विनाशकारी औद्योगिक गैस रिसाव'],
    ['Minamata Disease','मिनामाता रोग','Mercury Water Pollution','पारा (मर्करी) जल प्रदूषण','Neurological disorder first noted in Japan','पारे के विषैले प्रभाव से रोग'],
    ['Itai-Itai Disease','इताई-इताई रोग','Cadmium Contamination','कैडमियम प्रदूषण','Causes severe bone softening and joint pain','कैडमियम प्रदूषण जनित हड्डी रोग']
  ];

  const envNames = ENV_ITEMS.map((x) => x[0]);
  const envLoc = Array.from(new Set(ENV_ITEMS.map((x) => x[2])));
  const envFeat = ENV_ITEMS.map((x) => x[4]);
  ENV_ITEMS.forEach((e, idx) => {
    const [nm, nmHi, loc, locHi, ft, ftHi] = e;
    const o1 = pickOpts(loc, envLoc, idx + 3);
    if (o1) addQ('Environment & Ecology', `Where or what is the key origin/attribute of ${nm}?`, `${nmHi} किस राज्य, स्थान या मुख्य विषय से संबंधित है?`, o1.opts, o1.ans,
      `${nm} is linked to ${loc} (${ft}).`, `${nmHi} ${locHi} से संबंधित है — ${ftHi}।`);
    const o2 = pickOpts(ft, envFeat, idx + 9);
    if (o2) addQ('Environment & Ecology', `Which environmental highlight matches ${nm}?`, `${nmHi} की मुख्य पर्यावरणीय विशेषता क्या है?`, o2.opts, o2.ans,
      `${nm}: ${ft}.`, `${nmHi}: ${ftHi}।`);
    const o3 = pickOpts(nm, envNames, idx + 15);
    if (o3) addQ('Environment & Ecology', `Which park, protocol, or ecology topic matches: ${ft}?`, `"${ftHi}" किस उद्यान, संधि या पारिस्थितिकी विषय से जुड़ा है?`, o3.opts, o3.ans,
      `${nm} matches ${ft}.`, `${nmHi} ${ftHi} से जुड़ा है।`);
    addPair('Environment & Ecology', nm, loc, nmHi);
    addScram('Environment & Ecology', nm.split(' ')[0], `${loc} — ${ft}`, `${ftHi}`);
    addTF('Environment & Ecology', `${nm} is famous for ${ft}.`, `${nmHi} "${ftHi}" के लिए प्रसिद्ध है।`, true,
      `True — ${nm}: ${loc}.`, `सही — ${nmHi}: ${locHi}।`);
  });

  // ------------------------------------------------------------------------
  // 5. IMPORTANT DAYS & DATES (New Category! 60+ Key National & International Days)
  // [DayEn, DayHi, DateStr, MonthEn, MonthHi, ThemeOrPersonEn, ThemeOrPersonHi]
  // ------------------------------------------------------------------------
  const DAYS_ITEMS = [
    ['National Youth Day','राष्ट्रीय युवा दिवस','12 January','January','जनवरी','Birth anniversary of Swami Vivekananda','स्वामी विवेकानंद जयंती'],
    ['Indian Army Day','भारतीय थल सेना दिवस','15 January','January','जनवरी','Honours Field Marshal K. M. Cariappa taking command','भारतीय सेना कमांड सम्मान दिवस'],
    ['National Voters Day','राष्ट्रीय मतदाता दिवस','25 January','January','जनवरी','Foundation of Election Commission (1950)','निर्वाचन आयोग स्थापना (1950)'],
    ['Indian Republic Day','गणतंत्र दिवस','26 January','January','जनवरी','Adoption effect of India Constitution (1950)','संविधान लागू होने का राष्ट्रीय पर्व'],
    ['Martyrs Day (India)','शहीद दिवस','30 January','January','जनवरी','Remembrance of Mahatma Gandhi & freedom martyrs','महात्मा गांधी स्मृति व बलिदान दिवस'],
    ['World Wetlands Day','विश्व आर्द्रभूमि दिवस','2 February','February','फ़रवरी','Marks Ramsar Wetlands Convention (1971)','रामसर आर्द्रभूमि संधि स्मृति'],
    ['World Radio Day','विश्व रेडियो दिवस','13 February','February','फ़रवरी','Celebrates radio communication globally','रेडियो प्रसारण का वैश्विक दिवस'],
    ['International Mother Language Day','अंतरराष्ट्रीय मातृभाषा दिवस','21 February','February','फ़रवरी','Promotes linguistic diversity worldwide','मातृभाषा संरक्षण दिवस'],
    ['National Science Day','राष्ट्रीय विज्ञान दिवस','28 February','February','फ़रवरी','Marks discovery of Raman Effect by C. V. Raman','रमन प्रभाव खोज दिवस (1928)'],
    ['International Women Day','अंतरराष्ट्रीय महिला दिवस','8 March','March','मार्च','Honours women’s equality and achievements','महिला सशक्तिकरण व समानता दिवस'],
    ['World Consumer Rights Day','विश्व उपभोक्ता अधिकार दिवस','15 March','March','मार्च','Promotes fair consumer awareness worldwide','उपभोक्ता जागरूकता दिवस'],
    ['World Water Day','विश्व जल दिवस','22 March','March','मार्च','Highlights freshwater conservation cleanly','स्वच्छ जल संरक्षण जागरूकता दिवस'],
    ['World Meteorological Day','विश्व मौसम विज्ञान दिवस','23 March','March','मार्च','Founding of WMO (World Meteorological Org)','मौसम व जलवायु सेवा दिवस'],
    ['World Health Day','विश्व स्वास्थ्य दिवस','7 April','April','अप्रैल','Founding of World Health Organization (1948)','WHO स्थापना दिवस (1948)'],
    ['Ambedkar Jayanti','आंबेडकर जयंती','14 April','April','अप्रैल','Birth anniversary of Dr. B. R. Ambedkar','संविधान निर्माता डॉ. आंबेडकर जयंती'],
    ['World Heritage Day','विश्व धरोहर दिवस','18 April','April','अप्रैल','Preservation of monuments and cultural sites','ऐतिहासिक धरोहर संरक्षण दिवस'],
    ['Earth Day','पृथ्वी दिवस','22 April','April','अप्रैल','Global action protecting nature and climate','पर्यावरण व पृथ्वी संरक्षण दिवस'],
    ['National Panchayati Raj Day','राष्ट्रीय पंचायती राज दिवस','24 April','April','अप्रैल','73rd Amendment enactment honouring gram sabhas','स्थानीय स्वशासन व ग्राम सभा दिवस'],
    ['International Labour Day','अंतरराष्ट्रीय मज़दूर दिवस','1 May','May','मई','Honours workers and fair labour dignity','श्रमिक सम्मान व श्रम दिवस'],
    ['World Red Cross Day','विश्व रेड क्रॉस दिवस','8 May','May','मई','Birth anniversary of Henry Dunant','मानवतावादी सहायता दिवस'],
    ['National Technology Day','राष्ट्रीय प्रौद्योगिकी दिवस','11 May','May','मई','1998 Pokhran nuclear & tech milestone','भारत प्रौद्योगिकी उपलब्धि दिवस'],
    ['International Biodiversity Day','अंतरराष्ट्रीय जैव विविधता दिवस','22 May','May','मई','Protecting ecosystems, flora, and fauna','पौधों व जीव-विविधता संरक्षण दिवस'],
    ['World Environment Day','विश्व पर्यावरण दिवस','5 June','June','जून','Led by UNEP since 1973 for planet care','विश्व भर में प्रकृति संरक्षण अभियान'],
    ['World Blood Donor Day','विश्व रक्तदाता दिवस','14 June','June','जून','Thanks voluntary life-saving blood donors','स्वैच्छिक रक्तदान आभार दिवस'],
    ['International Day of Yoga','अंतरराष्ट्रीय योग दिवस','21 June','June','जून','India-led UN observance for holistic wellness','संपूर्ण स्वास्थ्य हेतु वैश्विक योग दिवस'],
    ['National Statistics Day','राष्ट्रीय सांख्यिकी दिवस','29 June','June','जून','Birth anniversary of Prof. P. C. Mahalanobis','प्रो. महालनोबिस जयंती सांख्यिकी दिवस'],
    ['National Doctors Day (India)','राष्ट्रीय चिकित्सक दिवस','1 July','July','जुलाई','Birth & death anniversary of Dr. B. C. Roy','डॉ. बिधान चंद्र रॉय स्मृति सम्मान'],
    ['World Population Day','विश्व जनसंख्या दिवस','11 July','July','जुलाई','Focuses on sustainable population balance','जनसंख्या संतुलन व विकास जागरूकता'],
    ['Kargil Vijay Diwas','कारगिल विजय दिवस','26 July','July','जुलाई','Honours 1999 Kargil war soldiers’ valour','1999 कारगिल वीर सैनिकों का सम्मान'],
    ['International Tiger Day','अंतरराष्ट्रीय बाघ दिवस','29 July','July','जुलाई','Protects wild tiger habitats worldwide','बाघ संरक्षण जागरूकता दिवस'],
    ['National Handloom Day','राष्ट्रीय हथकरघा दिवस','7 August','August','अगस्त','Commemorates 1905 Swadeshi Movement','स्वदेशी व भारतीय बुनकर सम्मान'],
    ['National Space Day (India)','राष्ट्रीय अंतरिक्ष दिवस','23 August','August','अगस्त','Chandrayaan-3 Vikram landing milestone (2023)','चंद्रयान-3 चंद्रमा दक्षिणी ध्रुव विजय'],
    ['National Sports Day (India)','राष्ट्रीय खेल दिवस','29 August','August','अगस्त','Birth anniversary of Major Dhyan Chand','हॉकी सम्राट मेजर ध्यानचंद जयंती'],
    ['Teachers Day (India)','शिक्षक दिवस','5 September','September','सितंबर','Birth anniversary of Dr. Sarvepalli Radhakrishnan','डॉ. सर्वपल्ली राधाकृष्णन जयंती'],
    ['International Literacy Day','अंतरराष्ट्रीय साक्षरता दिवस','8 September','September','सितंबर','UNESCO drive promoting reading & education','वैश्विक साक्षरता व शिक्षा दिवस'],
    ['Hindi Diwas','हिंदी दिवस','14 September','September','सितंबर','Hindi adopted as Official Language in 1949','1949 में हिंदी राजभाषा स्वीकृति दिवस'],
    ['Engineers Day (India)','अभियंता (इंजीनियर्स) दिवस','15 September','September','सितंबर','Birth anniversary of Bharat Ratna M. Visvesvaraya','भारत रत्न मोक्षगुंडम विश्वेश्वरैया जयंती'],
    ['World Ozone Day','विश्व ओज़ोन दिवस','16 September','September','सितंबर','Marks 1987 Montreal Protocol signing','मॉन्ट्रियल प्रोटोकॉल व ओज़ोन सुरक्षा'],
    ['Gandhi Jayanti & Non-Violence Day','गांधी जयंती व अहिंसा दिवस','2 October','October','अक्टूबर','Birth of Mahatma Gandhi & Lal Bahadur Shastri','महात्मा गांधी व लाल बहादुर शास्त्री जयंती'],
    ['Indian Air Force Day','भारतीय वायुसेना दिवस','8 October','October','अक्टूबर','Raising of Indian Air Force (1932)','भारतीय वायुसेना स्थापना (1932)'],
    ['World Students Day','विश्व छात्र दिवस','15 October','October','अक्टूबर','Birth anniversary of Dr. A. P. J. Abdul Kalam','मिसाइल मैन डॉ. ए. पी. जे. अब्दुल कलाम जयंती'],
    ['World Food Day','विश्व खाद्य दिवस','16 October','October','अक्टूबर','Founding of FAO to end hunger','खाद्य एवं कृषि संगठन (FAO) स्थापना'],
    ['United Nations Day','संयुक्त राष्ट्र दिवस','24 October','October','अक्टूबर','UN Charter came into force (1945)','संयुक्त राष्ट्र चार्टर लागू दिवस (1945)'],
    ['National Unity Day (Rashtriya Ekta Diwas)','राष्ट्रीय एकता दिवस','31 October','October','अक्टूबर','Birth anniversary of Sardar Vallabhbhai Patel','लौह पुरुष सरदार वल्लभभाई पटेल जयंती'],
    ['National Education Day (India)','राष्ट्रीय शिक्षा दिवस','11 November','November','नवंबर','Birth anniversary of Maulana Abul Kalam Azad','प्रथम शिक्षा मंत्री मौलाना आज़ाद जयंती'],
    ['Childrens Day (India)','बाल दिवस','14 November','November','नवंबर','Birth anniversary of Pandit Jawaharlal Nehru','पंडित जवाहरलाल नेहरू जयंती'],
    ['Constitution Day (Samvidhan Diwas)','संविधान दिवस','26 November','November','नवंबर','Constitution adopted by Constituent Assembly (1949)','1949 में संविधान अंगीकरण दिवस'],
    ['World AIDS Day','विश्व एड्स दिवस','1 December','December','दिसंबर','Global health awareness and prevention','स्वास्थ्य जागरूकता व रोकथाम दिवस'],
    ['Indian Navy Day','भारतीय नौसेना दिवस','4 December','December','दिसंबर','Commemorates 1971 Operation Trident success','1971 ऑपरेशन ट्राइडेंट विजय दिवस'],
    ['Armed Forces Flag Day','सशस्त्र सेना झंडा दिवस','7 December','December','दिसंबर','Welfare of soldiers and martyrs families','सैनिक व शहीद परिवार कल्याण दिवस'],
    ['Human Rights Day','मानवाधिकार दिवस','10 December','December','दिसंबर','UN Universal Declaration of Human Rights (1948)','संयुक्त राष्ट्र मानवाधिकार घोषणा दिवस'],
    ['National Mathematics Day (India)','राष्ट्रीय गणित दिवस','22 December','December','दिसंबर','Birth anniversary of Srinivasa Ramanujan','महान गणितज्ञ श्रीनिवास रामानुजन जयंती'],
    ['Kisan Diwas (Farmers Day)','किसान दिवस','23 December','December','दिसंबर','Birth anniversary of Chaudhary Charan Singh','पूर्व प्रधानमंत्री चौधरी चरण सिंह जयंती'],
    ['National Consumers Day (India)','राष्ट्रीय उपभोक्ता दिवस','24 December','December','दिसंबर','Consumer Protection Act enactment (1986)','उपभोक्ता संरक्षण अधिनियम (1986)'],
    ['Good Governance Day (India)','सुशासन दिवस','25 December','December','दिसंबर','Honours former PM Atal Bihari Vajpayee','भारत रत्न अटल बिहारी वाजपेयी जयंती']
  ];

  const dayNames = DAYS_ITEMS.map((d) => d[0]);
  const dayDates = DAYS_ITEMS.map((d) => d[2]);
  const dayMonths = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayThemes = DAYS_ITEMS.map((d) => d[5]);

  DAYS_ITEMS.forEach((d, idx) => {
    const [nm, nmHi, dt, mo, moHi, th, thHi] = d;
    const o1 = pickOpts(dt, dayDates, idx + 3);
    if (o1) addQ('Important Days & Dates', `On which date is ${nm} observed?`, `${nmHi} किस तिथि को मनाया जाता है?`, o1.opts, o1.ans,
      `${nm} is observed annually on ${dt} (${th}).`, `${nmHi} प्रतिवर्ष ${dt} को मनाया जाता है — ${thHi}।`);
    const o2 = pickOpts(nm, dayNames, idx + 11);
    if (o2) addQ('Important Days & Dates', `Which important day is observed on ${dt}?`, `${dt} को कौन-सा महत्वपूर्ण दिवस मनाया जाता है?`, o2.opts, o2.ans,
      `${dt} marks ${nm}.`, `${dt} को ${nmHi} मनाया जाता है।`);
    const o3 = pickOpts(th, dayThemes, idx + 17);
    if (o3) addQ('Important Days & Dates', `What is the main tribute or significance of ${nm} (${dt})?`, `${nmHi} (${dt}) का मुख्य उद्देश्य या सम्मान क्या है?`, o3.opts, o3.ans,
      `${nm}: ${th}.`, `${nmHi}: ${thHi}।`);
    const o4 = pickOpts(mo, dayMonths, idx + 23);
    if (o4) addQ('Important Days & Dates', `In which calendar month does ${nm} fall?`, `${nmHi} किस महीने में आता है?`, o4.opts, o4.ans,
      `${nm} is celebrated in ${mo} (${dt}).`, `${nmHi} ${moHi} (${dt}) में मनाया जाता है।`);
    addPair('Important Days & Dates', nm, dt, nmHi);
    addScram('Important Days & Dates', mo, `Month of ${nm}`, `${nmHi} का महीना`);
  });

  // ------------------------------------------------------------------------
  // 6. SPORTS & AWARDS: Expanded Trophies, Olympics, Terms & Major Awards
  // [ItemEn, ItemHi, CategoryFieldEn, CategoryFieldHi, ValEn, ValHi, NoteEn, NoteHi]
  // ------------------------------------------------------------------------
  const SPORTS_AWARDS = [
    ['Ranji Trophy','रणजी ट्रॉफ़ी','sport','खेल','Cricket (Indian Domestic)','क्रिकेट (भारत घरेलू)','Premier first-class Indian tournament since 1934','भारत की प्रमुख प्रथम श्रेणी क्रिकेट प्रतियोगिता'],
    ['Santosh Trophy','संतोष ट्रॉफ़ी','sport','खेल','Football (India)','फ़ुटबॉल','Inter-state football championship since 1941','भारत की अंतर-राज्यीय फ़ुटबॉल प्रतियोगिता'],
    ['Durand Cup','डूरंड कप','sport','खेल','Football (Oldest in Asia)','फ़ुटबॉल (एशिया सबसे पुराना)','Started in Shimla in 1888','1888 में शुरू एशिया का सबसे पुराना फ़ुटबॉल कप'],
    ['Dhyan Chand Trophy & Sultan Azlan Shah','सुल्तान अज़लान शाह कप','sport','खेल','Field Hockey','हॉकी','Annual international men’s hockey tournament','अंतरराष्ट्रीय हॉकी प्रतियोगिता'],
    ['Thomas Cup & Uber Cup','थॉमस व उबेर कप','sport','खेल','Badminton','बैडमिंटन','World team championships in badminton','विश्व बैडमिंटन टीम चैंपियनशिप'],
    ['Davis Cup','डेविस कप','sport','खेल','Lawn Tennis','लॉन टेनिस','Premier men’s international team tennis','अंतरराष्ट्रीय टेनिस टीम प्रतियोगिता'],
    ['Ryder Cup','राइडर कप','sport','खेल','Golf','गोल्फ़','Biennial Europe vs USA golf match','यूरोप बनाम अमेरिका गोल्फ़ कप'],
    ['Checkmate & Stalemate','चेकमेट व स्टेलमेट','sport','खेल','Chess','शतरंज','Classic endgame terms in chess','शतरंज खेल की मुख्य शब्दावली'],
    ['Deuce & Grand Slam','ड्यूस व ग्रैंड स्लैम','sport','खेल','Tennis','टेनिस','Wimbledon, US, French & Australian Open','विंबलडन सहित 4 प्रमुख टेनिस खिताब'],
    ['Butterfly & Freestyle','बटरफ़्लाई व फ़्रीस्टाइल','sport','खेल','Swimming','तैराकी','Competitive Olympic swimming strokes','ओलंपिक तैराकी शैलियाँ'],
    ['Knockout & Uppercut','नॉकआउट व अपरकट','sport','खेल','Boxing','मुक्केबाज़ी','Core Olympic boxing scoring terms','मुक्केबाज़ी शब्दावली'],
    ['Javelin Gold Tokyo 2020','टोक्यो ओलंपिक भाला फेंक स्वर्ण','Indian gold medallist','भारतीय स्वर्ण विजेता','Neeraj Chopra','नीरज चोपड़ा','India’s first athletics Olympic Gold (87.58 m)','एथलेटिक्स में भारत का पहला ओलंपिक स्वर्ण'],
    ['Paris 2024 Olympics','पेरिस 2024 ओलंपिक','dual bronze medallist','दो कांस्य पदक विजेता','Manu Bhaker (Shooting)','मनु भाकर (निशानेबाज़ी)','First Indian post-independence with 2 medals in single Games','एक ही ओलंपिक में दो पदक जीतने वाली भारतीय निशानेबाज़'],
    ['Sydney 2000 Olympics','सिडनी 2000 ओलंपिक','first Indian woman medallist','प्रथम भारतीय महिला पदक विजेता','Karnam Malleswari (Weightlifting)','कर्णम मल्लेश्वरी','Historic Olympic bronze medal in 69 kg','भारोत्तोलन में कांस्य पदक'],
    ['Badminton 2 Olympic Medals','लगातार 2 ओलंपिक पदक','first Indian woman','प्रथम भारतीय महिला','P. V. Sindhu','पी. वी. सिंधु','Rio 2016 Silver & Tokyo 2020 Bronze','रियो रजत व टोक्यो कांस्य पदक'],
    ['Dhyan Chand Khel Ratna Award','मेजर ध्यानचंद खेल रत्न','recognition tier','सम्मान स्तर','India’s Highest Sporting Honour','भारत का सर्वोच्च खेल पुरस्कार','Awarded annually for 4-year excellence','सर्वश्रेष्ठ खेल प्रदर्शन पुरस्कार'],
    ['Dronacharya Award','द्रोणाचार्य पुरस्कार','recipient group','पुरस्कार प्राप्तकर्ता','Outstanding Sports Coaches','उत्कृष्ट खेल प्रशिक्षक (कोच)','Instituted in 1985 for coaching excellence','1985 से श्रेष्ठ प्रशिक्षकों का सम्मान'],
    ['Arjuna Award','अर्जुन पुरस्कार','established year','स्थापना वर्ष','1961 (Consistent Excellence)','1961','Recognizes sustained international sports merit','लगातार उत्कृष्ट खेल प्रदर्शन हेतु'],
    ['Param Vir Chakra','परमवीर चक्र','honour type','सम्मान क्षेत्र','Highest Wartime Gallantry Award','सर्वोच्च युद्धकालीन वीरता सम्मान','Maj. Somnath Sharma was first recipient (1947)','मेजर सोमनाथ शर्मा प्रथम विजेता'],
    ['Ashoka Chakra Award','अशोक चक्र पुरस्कार','honour type','सम्मान क्षेत्र','Highest Peacetime Gallantry Award','सर्वोच्च शांतिकालीन वीरता सम्मान','Honours supreme courage away from war front','शांतिकाल का सर्वोच्च वीरता पदक'],
    ['Dadasaheb Phalke Award','दादासाहेब फाल्के पुरस्कार','field','क्षेत्र','Indian Cinema Lifetime Honour','भारतीय सिनेमा सर्वोच्च सम्मान','Devika Rani was the first recipient (1969)','देविका रानी प्रथम विजेता (1969)'],
    ['Jnanpith Award','ज्ञानपीठ पुरस्कार','field','क्षेत्र','Indian Literature Highest Honour','भारतीय साहित्य सर्वोच्च पुरस्कार','G. Sankara Kurup was first recipient (1965)','जी. शंकर कुरुप प्रथम विजेता (1965)'],
    ['Saraswati Samman','सरस्वती सम्मान','sponsor/field','क्षेत्र','K. K. Birla Foundation (Indian Languages)','के. के. बिड़ला फ़ाउंडेशन साहित्य सम्मान','Honours prose/poetry in 22 scheduled languages','22 भाषाओं में श्रेष्ठ साहित्य कृति'],
    ['C. V. Raman Nobel (1930)','सी. वी. रमन नोबेल (1930)','Nobel category','नोबेल श्रेणी','Physics (First Asian Science Nobel)','भौतिकी विज्ञान','Honoured for scattering of light (Raman Effect)','प्रकाश प्रकीर्णन (रमन प्रभाव) हेतु'],
    ['Amartya Sen Nobel (1998)','अमर्त्य सेन नोबेल (1998)','Nobel category','नोबेल श्रेणी','Economic Sciences','अर्थशास्त्र','Awarded for welfare economics research','कल्याणकारी अर्थशास्त्र हेतु'],
    ['Kailash Satyarthi Nobel (2014)','कैलाश सत्यार्थी नोबेल (2014)','Nobel category','नोबेल श्रेणी','Peace (Child Rights)','शांति (बाल अधिकार)','Founder of Bachpan Bachao Andolan','बचपन बचाओ आंदोलन संस्थापक'],
    ['Pulitzer Prize','पुलित्ज़र पुरस्कार','field','क्षेत्र','Journalism, Letters & Music (USA)','पत्रकारिता व साहित्य','Administered by Columbia University since 1917','पत्रकारिता का प्रतिष्ठित सम्मान'],
    ['Abel Prize','एबेल पुरस्कार','field','क्षेत्र','Mathematics (Global Honour)','गणित का सर्वोच्च पुरस्कार','Awarded annually by Norway Academy','गणित के नोबेल समतुल्य सम्मान'],
    ['Pritzker Prize','प्रित्ज़कर पुरस्कार','field','क्षेत्र','Architecture','वास्तुकला (आर्किटेक्चर)','Balkrishna Doshi won in 2018 from India','बालकृष्ण दोशी भारतीय विजेता (2018)'],
    ['2028 Summer Olympics Host','2028 ग्रीष्मकालीन ओलंपिक','host city','मेज़बान शहर','Los Angeles (USA)','लॉस एंजेलिस (अमेरिका)','Cricket returns as an Olympic event in 2028','2028 ओलंपिक में क्रिकेट की वापसी']
  ];

  const spNames = SPORTS_AWARDS.map((x) => x[0]);
  const spVals = Array.from(new Set(SPORTS_AWARDS.map((x) => x[4])));
  const spNotes = SPORTS_AWARDS.map((x) => x[6]);
  SPORTS_AWARDS.forEach((s, idx) => {
    const [nm, nmHi, fld, fldHi, val, valHi, nt, ntHi] = s;
    const o1 = pickOpts(val, spVals, idx + 3);
    if (o1) addQ('Sports & Awards', `What is the ${fld} associated with ${nm}?`, `${nmHi} से जुड़ा ${fldHi} क्या है?`, o1.opts, o1.ans,
      `${val} — ${nt}.`, `${valHi} — ${ntHi}।`);
    const o2 = pickOpts(nm, spNames, idx + 11);
    if (o2) addQ('Sports & Awards', `Which trophy, athlete, or award matches: ${nt}?`, `"${ntHi}" किस खेल या पुरस्कार से संबंधित है?`, o2.opts, o2.ans,
      `${nm} (${val}): ${nt}.`, `${nmHi} (${valHi}): ${ntHi}।`);
    const o3 = pickOpts(nt, spNotes, idx + 19);
    if (o3) addQ('Sports & Awards', `Which key milestone accurately describes ${nm}?`, `${nmHi} के बारे में सही विवरण कौन-सा है?`, o3.opts, o3.ans,
      `${nm}: ${nt}.`, `${nmHi}: ${ntHi}।`);
    addPair('Sports & Awards', nm, val, nmHi);
    addScram('Sports & Awards', val.split(' ')[0], `${nm} (${fld})`, nmHi);
    if (idx % 2 === 0) {
      addTF('Sports & Awards', `${nm} is associated with ${val} (${nt}).`, `${nmHi} का संबंध ${valHi} से है।`, true,
        `True — ${nm}: ${nt}.`, `सही — ${nmHi}: ${ntHi}।`);
    }
  });

  // Odd-One-Out sets for Part 2 categories
  const ODD_SETS_2 = [
    ['History & Civics','Spot the constitutional body (the other three are historical dynasties):','उस विकल्प को पहचानें जो संवैधानिक संस्था है (अन्य तीन राजवंश हैं):',['Maurya','Gupta','Election Commission','Chola'],2,'Election Commission (Art. 324) is a constitutional body; Maurya, Gupta, and Chola were historic dynasties.','निर्वाचन आयोग संवैधानिक संस्था है, जबकि मौर्य, गुप्त और चोल ऐतिहासिक राजवंश थे।'],
    ['Indian Economy & Banking','Spot the stock market index (the other three are RBI policy rates/ratios):','उस विकल्प को पहचानें जो शेयर बाज़ार सूचकांक है:',['Repo Rate','CRR','BSE Sensex','SLR'],2,'BSE Sensex tracks 30 major stocks; Repo Rate, CRR, and SLR are RBI monetary tools.','बीएसई सेंसेक्स शेयर सूचकांक है, जबकि रेपो, CRR व SLR रिज़र्व बैंक के उपकरण हैं।'],
    ['Environment & Ecology','Spot the wetland bird sanctuary located in Rajasthan (unlike Assam/Bengal parks):','राजस्थान में स्थित पक्षी विहार पहचानें:',['Kaziranga','Sundarbans','Keoladeo Ghana','Manas'],2,'Keoladeo Ghana is in Bharatpur, Rajasthan; Kaziranga and Manas are in Assam, and Sundarbans in West Bengal.','केवलादेव घना राजस्थान के भरतपुर में है।'],
    ['Important Days & Dates','Spot the observance celebrated in JUNE (the others are in January):','जून महीने में मनाया जाने वाला दिवस पहचानें:',['National Youth Day','Republic Day','World Environment Day','Army Day'],2,'World Environment Day falls on 5 June; Youth Day (12 Jan), Army Day (15 Jan), and Republic Day (26 Jan) are in January.','विश्व पर्यावरण दिवस 5 जून को मनाया जाता है।'],
    ['Sports & Awards','Spot the award given specifically to SPORTS COACHES:','खेल प्रशिक्षकों (कोच) को दिया जाने वाला सम्मान पहचानें:',['Bharat Ratna','Dronacharya Award','Jnanpith Award','Dadasaheb Phalke'],1,'The Dronacharya Award honours outstanding coaches; Jnanpith is for literature and Dadasaheb Phalke is for cinema.','द्रोणाचार्य पुरस्कार उत्कृष्ट खेल प्रशिक्षकों को दिया जाता है।']
  ];
  ODD_SETS_2.forEach((o) => gk.oddOneOutBank.push({ category: o[0], promptEn: o[1], promptHi: o[2], options: o[3], oddIdx: o[4], reasonEn: o[5], reasonHi: o[6] }));

  gk.categories = Array.from(new Set(gk.questions.map((q) => q.category))).sort();
})(window);
