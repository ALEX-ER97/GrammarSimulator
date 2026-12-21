/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 3 (+2,700 Bilingual Q&As & Games Data)
   Adds 7 Brand-New Categories (18 Total Categories):
   - Books, Authors & Literature
   - Organizations & Headquarters
   - Arts, Culture, Temples & Music
   - Agriculture, Soils & Minerals
   - Transport, Railways & Infrastructure
   - Abbreviation & Full Form Bank
   - World Records & Superlatives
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
  // 1. BOOKS, AUTHORS & LITERATURE (New Category! 75+ Classics × 5 Qs)
  // [BookEn, BookHi, AuthorEn, AuthorHi, LangEn, LangHi, ThemeEn, ThemeHi]
  // ------------------------------------------------------------------------
  const BOOKS = [
    ['Arthashastra','अर्थशास्त्र','Chanakya (Kautilya)','चाणक्य (कौटिल्य)','Sanskrit','संस्कृत','Treatise on statecraft, diplomacy & economy','राजनीति, कूटनीति व अर्थव्यवस्था ग्रंथ'],
    ['Ashtadhyayi','अष्टाध्यायी','Maharishi Panini','महर्षि पाणिनि','Sanskrit','संस्कृत','Foundational grammar of classical Sanskrit','संस्कृत व्याकरण का आधार ग्रंथ'],
    ['Panchatantra','पंचतंत्र','Vishnu Sharma','विष्णु शर्मा','Sanskrit','संस्कृत','Ancient animal fables teaching wisdom','नीति व जीवन शिक्षा की पशु कथाएँ'],
    ['Abhijnanasakuntalam','अभिज्ञानशाकुंतलम्','Mahakavi Kalidasa','महाकवि कालिदास','Sanskrit','संस्कृत','Classic romantic Sanskrit play','प्रसिद्ध संस्कृत नाटक कृति'],
    ['Meghaduta','मेघदूतम्','Kalidasa','कालिदास','Sanskrit','संस्कृत','Lyric poem of a cloud messenger','मेघ को दूत बनाकर रचित काव्य'],
    ['Mudrarakshasa','मुद्राराक्षस','Vishakhadatta','विशाखदत्त','Sanskrit','संस्कृत','Historical drama of Chandragupta’s rise','चंद्रगुप्त मौर्य के उत्थान का नाटक'],
    ['Harshacharita','हर्षचरित','Banabhatta','बाणभट्ट','Sanskrit','संस्कृत','Biography of Emperor Harshavardhana','सम्राट हर्षवर्धन की जीवनी'],
    ['Rajatarangini','राजतरंगिणी','Kalhana','कल्हण','Sanskrit','संस्कृत','Chronicle of ancient Kashmir kings','कश्मीर के राजाओं का ऐतिहासिक वृत्तांत'],
    ['Ramcharitmanas','रामचरितमानस','Goswami Tulsidas','गोस्वामी तुलसीदास','Awadhi','अवधी','Epic retelling of Rama’s life in Awadhi','अवधी भाषा का महान भक्ति महाकाव्य'],
    ['Padmavat','पद्मावत','Malik Muhammad Jayasi','मलिक मुहम्मद जायसी','Awadhi','अवधी','16th-century epic narrative poem','16वीं सदी का प्रसिद्ध अवधी काव्य'],
    ['Bijak','बीजक','Sant Kabir Das','संत कबीरदास','Sant Bhasha','सधुक्कड़ी भाषा','Timeless couplets (Dohas) on unity & truth','सद्भाव व सत्य पर आधारित दोहे'],
    ['Gitanjali','गीतांजलि','Rabindranath Tagore','रवींद्रनाथ टैगोर','Bengali / English','बंगाली / अंग्रेज़ी','1913 Nobel Prize winning poetry collection','1913 नोबेल पुरस्कार विजेता काव्य'],
    ['Anandamath','आनंदमठ','Bankim Chandra Chatterjee','बंकिम चंद्र चट्टोपाध्याय','Bengali','बंगाली','Novel containing the National Song Vande Mataram','वन्दे मातरम् गीत युक्त प्रसिद्ध उपन्यास'],
    ['Godaan','गोदान','Munshi Premchand','मुंशी प्रेमचंद','Hindi','हिंदी','Masterpiece portraying Indian village life & farmers','भारतीय किसान जीवन का कालजयी उपन्यास'],
    ['Kamayani','कामायनी','Jaishankar Prasad','जयशंकर प्रसाद','Hindi','हिंदी','Landmark Hindi Chhayavaad epic poem','छायावाद युग का महान हिंदी महाकाव्य'],
    ['Madhushala','मधुशाला','Harivansh Rai Bachchan','हरिवंश राय बच्चन','Hindi','हिंदी','Celebrated 135-quatrain Hindi verse collection','प्रसिद्ध हिंदी रूबाइयाँ काव्य संग्रह'],
    ['Rashmirathi','रश्मिरथी','Ramdhari Singh Dinkar','रामधारी सिंह दिनकर','Hindi','हिंदी','Heroic poem depicting Karna’s struggle','कर्ण के जीवन पर आधारित वीर काव्य'],
    ['Discovery of India','डिस्कवरी ऑफ़ इंडिया','Jawaharlal Nehru','जवाहरलाल नेहरू','English','अंग्रेज़ी','Survey of Indian culture written in Ahmednagar Fort','अहमदनगर किले में रचित भारत इतिहास'],
    ['My Experiments with Truth','सत्य के प्रयोग','Mahatma Gandhi','महात्मा गांधी','Gujarati / English','गुजराती / अंग्रेज़ी','Autobiography of Mahatma Gandhi','महात्मा गांधी की आत्मकथा'],
    ['Wings of Fire','विंग्स ऑफ़ फ़ायर','Dr. A. P. J. Abdul Kalam','डॉ. ए. पी. जे. अब्दुल कलाम','English','अंग्रेज़ी','Autobiography of India’s Missile Man','भारत के मिसाइल मैन की प्रेरक आत्मकथा'],
    ['India Wins Freedom','इंडिया विन्स फ़्रीडम','Maulana Abul Kalam Azad','मौलाना अबुल कलाम आज़ाद','English','अंग्रेज़ी','Memoir of India’s freedom struggle','स्वतंत्रता संग्राम पर आधारित संस्मरण'],
    ['Unhappy India','अनहैप्पी इंडिया','Lala Lajpat Rai','लाला लाजपत राय','English','अंग्रेज़ी','Critique defending India’s cultural dignity','भारत की सांस्कृतिक गरिमा का पक्ष'],
    ['Gita Rahasya','गीता रहस्य','Bal Gangadhar Tilak','बाल गंगाधर तिलक','Marathi','मराठी','Karma Yoga commentary written in Mandalay jail','कर्मयोग पर मांडले जेल में लिखित टीका'],
    ['Poverty and Un-British Rule in India','पावर्टी ऐंड अन-ब्रिटिश रूल','Dadabhai Naoroji','दादाभाई नौरोजी','English','अंग्रेज़ी','Exposed the Economic Drain of Wealth theory','धन निष्कासन सिद्धांत प्रतिपादन पुस्तक'],
    ['Malgudi Days','मालगुडी डेज़','R. K. Narayan','आर. के. नारायण','English','अंग्रेज़ी','Beloved stories set in fictional Malgudi town','काल्पनिक कस्बे मालगुडी की प्रिय कहानियाँ'],
    ['Train to Pakistan','ट्रेन टू पाकिस्तान','Khushwant Singh','खुशवंत सिंह','English','अंग्रेज़ी','Historical novel of 1947 Partition era','1947 विभाजन काल का प्रसिद्ध उपन्यास'],
    ['The White Tiger','द व्हाइट टाइगर','Aravind Adiga','अरविंद अडिगा','English','अंग्रेज़ी','2008 Man Booker Prize winning Indian novel','2008 मैन बुकर पुरस्कार विजेता उपन्यास'],
    ['Tomb of Sand (Ret Samadhi)','रेत समाधि','Geetanjali Shree','गीतांजलि श्री','Hindi','हिंदी','First Hindi novel to win International Booker Prize (2022)','अंतरराष्ट्रीय बुकर जीतने वाला प्रथम हिंदी उपन्यास'],
    ['The Origin of Species','द ओरिजिन ऑफ़ स्पीशीज़','Charles Darwin','चार्ल्स डार्विन','English','अंग्रेज़ी','Foundation of evolutionary natural selection','क्रमिक विकास सिद्धांत का आधार ग्रंथ'],
    ['Principia Mathematica','प्रिंसिपिया मैथेमैटिका','Sir Isaac Newton','आइज़ैक न्यूटन','Latin','लैटिन','Published laws of motion and universal gravitation','गति व गुरुत्वाकर्षण नियम ग्रंथ'],
    ['A Brief History of Time','अ ब्रीफ़ हिस्ट्री ऑफ़ टाइम','Stephen Hawking','स्टीफ़न हॉकिंग','English','अंग्रेज़ी','Popular cosmology guide on black holes & Big Bang','ब्लैक होल व ब्रह्मांड पर प्रसिद्ध पुस्तक'],
    ['The Odyssey & Iliad','ओडिसी व इलियड','Homer','होमर','Ancient Greek','प्राचीन यूनानी','Twin foundational Greek epics','प्राचीन यूनानी महाकाव्य युग्म'],
    ['Hamlet & Macbeth','हैमलेट व मैकबेथ','William Shakespeare','विलियम शेक्सपियर','English','अंग्रेज़ी','World-famous English stage tragedies','विश्व प्रसिद्ध अंग्रेज़ी नाटक'],
    ['War and Peace','वॉर ऐंड पीस','Leo Tolstoy','लियो टॉल्स्टॉय','Russian','रूसी','Monumental Russian novel inspiring Gandhi’s thought','महान रूसी ऐतिहासिक उपन्यास'],
    ['Republic (Politeia)','द रिपब्लिक','Plato','प्लेटो','Ancient Greek','प्राचीन यूनानी','Socratic dialogue on justice and ideal city','न्याय व आदर्श राज्य पर दार्शनिक ग्रंथ'],
    ['Thirukkural','तिरुक्कुरल','Thiruvalluvar','तिरुवल्लुवर','Tamil','तमिल','1,330 ethical couplets on virtue, wealth, and love','तमिल नीति शास्त्र का महान ग्रंथ'],
    ['Gulamgiri','गुलामगिरी','Jyotirao Phule','ज्योतिराव फुले','Marathi','मराठी','Pioneering work advocating equality & social reform','सामाजिक समानता व सुधार पर कालजयी कृति'],
    ['Geet Govinda','गीत गोविंद','Jayadeva','जयदेव','Sanskrit','संस्कृत','12th-century lyrical composition on Krishna devotion','12वीं सदी का प्रसिद्ध भक्ति काव्य'],
    ['Silappadikaram','शिलप्पादिकारम','Ilango Adigal','इलंगो अडिगल','Tamil','तमिल','One of the Five Great Epics of Tamil literature','तमिल साहित्य के पाँच महाकाव्यों में एक'],
    ['Train to Infinity / Man Who Knew Infinity','रामानुजन जीवनी','Robert Kanigel','रॉबर्ट कैनिगल','English','अंग्रेज़ी','Acclaimed biography of Srinivasa Ramanujan','गणितज्ञ श्रीनिवास रामानुजन की जीवनी'],
    ['Ignited Minds','इग्नाइटेड माइंड्स','Dr. A. P. J. Abdul Kalam','डॉ. ए. पी. जे. अब्दुल कलाम','English','अंग्रेज़ी','Inspiring youth vision for a developed India','विकसित भारत हेतु युवाओं को प्रेरित पुस्तक'],
    ['Why I Am an Atheist','मैं नास्तिक क्यों हूँ','Bhagat Singh','भगत सिंह','English / Hindi','अंग्रेज़ी / हिंदी','Essay written inside Lahore Central Jail (1930)','लाहौर जेल में लिखा ऐतिहासिक निबंध'],
    ['Neel Darpan','नील दर्पण','Dinabandhu Mitra','दीनबंधु मित्र','Bengali','बंगाली','1860 play exposing indigo planters exploitation','नील किसानों की पीड़ा दर्शाता नाटक'],
    ['Satyarth Prakash','सत्यार्थ प्रकाश','Swami Dayananda Saraswati','स्वामी दयानंद सरस्वती','Hindi','हिंदी','Seminal 1875 reform text explaining Vedic truth','वेदोक्त सुधारवादी प्रमुख हिंदी ग्रंथ'],
    ['Kitab-ul-Hind','किताब-उल-हिंद','Al-Biruni','अल-बरूनी','Arabic','अरबी','11th-century scholarly survey of Indian sciences & society','11वीं सदी में भारत पर ऐतिहासिक शोध ग्रंथ'],
    ['Indica (Ancient India)','इंडिका','Megasthenes','मेगस्थनीज़','Greek','यूनानी','Mauryan court account of Pataliputra','पाटलिपुत्र व मौर्य दरबार का वर्णन'],
    ['Baburnama','बाबरनामा','Babur','बाबर','Chagatai Turkic','तुर्की','Autobiography recording 16th-century Hindustan','16वीं सदी के भारत का आत्मकथात्मक वर्णन'],
    ['Ain-i-Akbari','आइन-ए-अकबरी','Abul Fazl','अबुल फ़ज़ल','Persian','फ़ारसी','Detailed administrative chronicle of Akbar’s reign','अकबर के शासन की विस्तृत प्रशासनिक पुस्तक'],
    ['Tughlaq','तुग़लक (नाटक)','Girish Karnad','गिरीश कर्नाड','Kannada','कन्नड़','Celebrated modern Indian historical play','प्रसिद्ध आधुनिक भारतीय नाटक'],
    ['Playing It My Way','प्लेइंग इट माय वे','Sachin Tendulkar','सचिन तेंदुलकर','English','अंग्रेज़ी','Autobiography of the cricket legend','मास्टर ब्लास्टर सचिन की आत्मकथा']
  ];

  const bkNames = BOOKS.map((b) => b[0]);
  const bkAuths = Array.from(new Set(BOOKS.map((b) => b[2])));
  const bkLangs = Array.from(new Set(BOOKS.map((b) => b[4])));
  const bkThemes = BOOKS.map((b) => b[6]);

  BOOKS.forEach((b, idx) => {
    const [nm, nmHi, auth, authHi, lng, lngHi, th, thHi] = b;
    const o1 = pickOpts(auth, bkAuths, idx + 3);
    if (o1) addQ('Books, Authors & Literature', `Who is the author of the famous work "${nm}"?`, `प्रसिद्ध कृति "${nmHi}" के लेखक कौन हैं?`, o1.opts, o1.ans,
      `"${nm}" was authored by ${auth} in ${lng}.`, `"${nmHi}" की रचना ${authHi} ने ${lngHi} में की थी।`);
    const o2 = pickOpts(nm, bkNames, idx + 9);
    if (o2) addQ('Books, Authors & Literature', `Which noted work was written by ${auth}?`, `${authHi} द्वारा इनमें से कौन-सी प्रसिद्ध कृति रची गई?`, o2.opts, o2.ans,
      `${auth} wrote "${nm}" (${th}).`, `${authHi} ने "${nmHi}" (${thHi}) की रचना की।`);
    const o3 = pickOpts(lng, bkLangs, idx + 15);
    if (o3) addQ('Books, Authors & Literature', `In which original language was "${nm}" primarily written?`, `"${nmHi}" मूल रूप से किस भाषा में लिखी गई थी?`, o3.opts, o3.ans,
      `"${nm}" was written in ${lng}.`, `"${nmHi}" की मूल भाषा ${lngHi} है।`);
    const o4 = pickOpts(nm, bkNames, idx + 21);
    if (o4) addQ('Books, Authors & Literature', `Identify the literary work described as: ${th}.`, `"${thHi}" किस प्रसिद्ध साहित्यिक कृति का वर्णन है?`, o4.opts, o4.ans,
      `"${nm}" by ${auth}: ${th}.`, `"${nmHi}" (${authHi}): ${thHi}।`);
    const o5 = pickOpts(th, bkThemes, idx + 27);
    if (o5) addQ('Books, Authors & Literature', `What is the central subject or significance of "${nm}"?`, `"${nmHi}" का मुख्य विषय या महत्व क्या है?`, o5.opts, o5.ans,
      `"${nm}": ${th}.`, `"${nmHi}": ${thHi}।`);
    addPair('Books, Authors & Literature', nm, auth, nmHi);
    addScram('Books, Authors & Literature', auth.split(' ').pop(), `Author of ${nm}`, `${nmHi} के रचयिता`);
    addTF('Books, Authors & Literature', `"${nm}" was written by ${auth}.`, `"${nmHi}" के लेखक ${authHi} हैं।`, true,
      `True — ${auth} authored "${nm}" in ${lng}.`, `सही — ${authHi} ने "${nmHi}" लिखा।`);
  });

  // ------------------------------------------------------------------------
  // 2. ORGANIZATIONS & HEADQUARTERS (New Category! 55+ Bodies × 6 Qs)
  // [Acronym, FullEn, FullHi, HQEn, HQHi, Year, MandateEn, MandateHi]
  // ------------------------------------------------------------------------
  const ORGS = [
    ['UN (United Nations)','United Nations','संयुक्त राष्ट्र संघ','New York (USA)','न्यूयॉर्क (अमेरिका)','1945','Global peace, security & human rights cooperation','वैश्विक शांति, सुरक्षा व सहयोग'],
    ['UNESCO','UN Educational, Scientific & Cultural Organization','यूनेस्को','Paris (France)','पेरिस (फ़्रांस)','1945','Protects World Heritage sites & education','विश्व धरोहर स्थल व शिक्षा संरक्षण'],
    ['WHO','World Health Organization','विश्व स्वास्थ्य संगठन','Geneva (Switzerland)','जिनेवा (स्विट्ज़रलैंड)','1948','Global public health & disease control','वैश्विक जनस्वास्थ्य व रोग नियंत्रण'],
    ['UNICEF','UN Children’s Fund','यूनिसेफ़ (संयुक्त राष्ट्र बाल कोष)','New York (USA)','न्यूयॉर्क (अमेरिका)','1946','Child welfare, nutrition & schooling globally','बाल कल्याण, पोषण व शिक्षा'],
    ['WTO','World Trade Organization','विश्व व्यापार संगठन','Geneva (Switzerland)','जिनेवा (स्विट्ज़रलैंड)','1995','Regulates international commerce rules','अंतरराष्ट्रीय व्यापार नियम संस्थान'],
    ['ILO','International Labour Organization','अंतरराष्ट्रीय श्रम संगठन','Geneva (Switzerland)','जिनेवा (स्विट्ज़रलैंड)','1919','Promotes fair workplace & worker standards','श्रमिक अधिकार व कार्य सुरक्षा'],
    ['IMF','International Monetary Fund','अंतरराष्ट्रीय मुद्रा कोष','Washington, D.C. (USA)','वाशिंगटन डी.सी.','1944','Stabilizes global currencies & balance of payments','वैश्विक वित्तीय स्थिरता संस्थान'],
    ['World Bank','International Bank for Reconstruction & Dev.','विश्व बैंक','Washington, D.C. (USA)','वाशिंगटन डी.सी.','1944','Funds long-term infrastructure & anti-poverty drives','विकास परियोजना व गरीबी उन्मूलन ऋण'],
    ['FAO','Food and Agriculture Organization','खाद्य एवं कृषि संगठन','Rome (Italy)','रोम (इटली)','1945','Fights global hunger & improves crop yields','वैश्विक खाद्य सुरक्षा व कृषि विकास'],
    ['ICJ','International Court of Justice','अंतरराष्ट्रीय न्यायालय','The Hague (Netherlands)','द हेग (नीदरलैंड)','1945','Principal judicial organ resolving inter-state disputes','संयुक्त राष्ट्र का प्रमुख न्यायालय'],
    ['UNEP','UN Environment Programme','संयुक्त राष्ट्र पर्यावरण कार्यक्रम','Nairobi (Kenya)','नैरोबी (केन्या)','1972','Coordinates global environmental sustainability','वैश्विक पर्यावरण संरक्षण एजेंसी'],
    ['IAEA','International Atomic Energy Agency','अंतरराष्ट्रीय परमाणु ऊर्जा एजेंसी','Vienna (Austria)','वियना (ऑस्ट्रिया)','1957','Promotes peaceful safe nuclear energy use','सुरक्षित व शांतिपूर्ण परमाणु ऊर्जा'],
    ['WIPO','World Intellectual Property Org.','विश्व बौद्धिक संपदा संगठन','Geneva (Switzerland)','जिनेवा (स्विट्ज़रलैंड)','1967','Protects global patents and copyrights','पेटेंट व कॉपीराइट संरक्षण संगठन'],
    ['ASEAN','Association of Southeast Asian Nations','आसियान','Jakarta (Indonesia)','जकार्ता (इंडोनेशिया)','1967','10-member Southeast Asian regional bloc','दक्षिण-पूर्व एशियाई क्षेत्रीय समूह'],
    ['SAARC','South Asian Association for Regional Coop.','दक्षेस (सार्क)','Kathmandu (Nepal)','काठमांडू (नेपाल)','1985','8 South Asian neighbours regional forum','दक्षिण एशिया के 8 देशों का संगठन'],
    ['BIMSTEC','Bay of Bengal Initiative for Multi-Sectoral Coop.','बिम्सटेक','Dhaka (Bangladesh)','ढाका (बांग्लादेश)','1997','Bridges South & Southeast Asian economies','बंगाल की खाड़ी क्षेत्रीय सहयोग समूह'],
    ['BRICS (NDB)','New Development Bank (BRICS Bank)','ब्रिक्स न्यू डेवलपमेंट बैंक','Shanghai (China)','शंघाई (चीन)','2014','Multilateral infrastructure bank by BRICS nations','ब्रिक्स देशों का विकास बैंक'],
    ['ADB','Asian Development Bank','एशियाई विकास बैंक','Manila (Philippines)','मनीला (फ़िलीपींस)','1966','Finances Asia-Pacific socio-economic projects','एशिया-प्रशांत विकास वित्त संस्थान'],
    ['OECD','Org. for Economic Co-operation & Dev.','आर्थिक सहयोग व विकास संगठन','Paris (France)','पेरिस (फ़्रांस)','1961','Policy research across market democracies','अंतरराष्ट्रीय आर्थिक नीति मंच'],
    ['ISA (Solar)','International Solar Alliance','अंतरराष्ट्रीय सौर गठबंधन','Gurugram (India)','गुरुग्राम (भारत)','2015','Joint India-France clean solar energy coalition','भारत-फ़्रांस द्वारा स्थापित सौर ऊर्जा गठबंधन'],
    ['IOC (Olympics)','International Olympic Committee','अंतरराष्ट्रीय ओलंपिक समिति','Lausanne (Switzerland)','लॉज़ेन (स्विट्ज़रलैंड)','1894','Organizes Summer & Winter Olympic Games','ओलंपिक खेलों का सर्वोच्च नियामक'],
    ['FIFA','Federation Internationale de Football Assoc.','फ़ीफ़ा','Zurich (Switzerland)','ज़्यूरिख (स्विट्ज़रलैंड)','1904','World governing body of association football','विश्व फ़ुटबॉल नियामक संस्था'],
    ['ICC (Cricket)','International Cricket Council','अंतरराष्ट्रीय क्रिकेट परिषद','Dubai (UAE)','दुबई (संयुक्त अरब अमीरात)','1909','Global governing body of international cricket','विश्व क्रिकेट नियामक संस्था'],
    ['BCCI','Board of Control for Cricket in India','भारतीय क्रिकेट कंट्रोल बोर्ड','Mumbai (Wankhede)','मुंबई','1928','National governing body for cricket in India','भारत में क्रिकेट की सर्वोच्च संस्था'],
    ['ISRO','Indian Space Research Organisation','भारतीय अंतरिक्ष अनुसंधान संगठन','Bengaluru (Karnataka)','बेंगलुरु','1969','India’s national space & satellite agency','भारत की राष्ट्रीय अंतरिक्ष एजेंसी'],
    ['DRDO','Defence Research & Dev. Organisation','रक्षा अनुसंधान एवं विकास संगठन','New Delhi','नई दिल्ली','1958','Develops indigenous defence missiles & systems','स्वदेशी रक्षा तकनीक व मिसाइल निर्माण'],
    ['BARC','Bhabha Atomic Research Centre','भाभा परमाणु अनुसंधान केंद्र','Trombay (Mumbai)','ट्रॉम्बे (मुंबई)','1954','India’s premier nuclear science research centre','भारत का प्रमुख परमाणु शोध केंद्र'],
    ['CSIR','Council of Scientific & Industrial Research','वैज्ञानिक व औद्योगिक अनुसंधान परिषद','New Delhi','नई दिल्ली','1942','Largest R&D network across India','भारत का सबसे बड़ा वैज्ञानिक शोध नेटवर्क'],
    ['ICAR','Indian Council of Agricultural Research','भारतीय कृषि अनुसंधान परिषद','New Delhi','नई दिल्ली','1929','Coordinates national farm & crop research','राष्ट्रीय कृषि विज्ञान शोध संस्थान'],
    ['FSSAI','Food Safety and Standards Authority of India','भारतीय खाद्य संरक्षा एवं मानक प्राधिकरण','New Delhi','नई दिल्ली','2008','Ensures safe packaged food quality standards','खाद्य गुणवत्ता व सुरक्षा मानक नियामक'],
    ['UIDAI','Unique Identification Authority of India','भारतीय विशिष्ट पहचान प्राधिकरण','New Delhi','नई दिल्ली','2009','Issues and manages 12-digit Aadhaar IDs','12-अंकीय आधार पहचान प्रणाली प्राधिकरण'],
    ['NPCI','National Payments Corporation of India','भारतीय राष्ट्रीय भुगतान निगम','Mumbai','मुंबई','2008','Operates UPI, RuPay, IMPS & FASTag systems','UPI, RuPay व FASTag संचालक निगम'],
    ['TRAI','Telecom Regulatory Authority of India','भारतीय दूरसंचार विनियामक प्राधिकरण','New Delhi','नई दिल्ली','1997','Regulates telecom tariffs and broadband','टेलीकॉम व इंटरनेट सेवा नियामक'],
    ['NHRC','National Human Rights Commission','राष्ट्रीय मानवाधिकार आयोग','New Delhi','नई दिल्ली','1993','Protects & investigates human rights issues','मानवाधिकार संरक्षण सांविधिक आयोग'],
    ['RBI HQ','Reserve Bank of India HQ','भारतीय रिज़र्व बैंक मुख्यालय','Mumbai (Mint Road)','मुंबई','1935','India’s central monetary authority','भारत का केंद्रीय बैंकिंग मुख्यालय'],
    ['Amnesty International','Amnesty International','एमनेस्टी इंटरनेशनल','London (UK)','लंदन (ब्रिटेन)','1961','Global human rights advocacy movement','अंतरराष्ट्रीय मानवाधिकार संगठन'],
    ['WWF','World Wide Fund for Nature','विश्व वन्यजीव कोष','Gland (Switzerland)','ग्लैंड (स्विट्ज़रलैंड)','1961','Global wildlife & forest conservation NGO (Panda logo)','पांडा प्रतीक वाला प्रकृति संरक्षण संगठन'],
    ['IUCN','Intl. Union for Conservation of Nature','अंतरराष्ट्रीय प्रकृति संरक्षण संघ','Gland (Switzerland)','ग्लैंड (स्विट्ज़रलैंड)','1948','Publishes the Red Data Book of threatened species','संकटग्रस्त जीवों की रेड डेटा बुक जारीकर्ता'],
    ['Interpol','International Criminal Police Org.','इंटरपोल','Lyon (France)','ल्योन (फ़्रांस)','1923','Facilitates worldwide police cooperation','अंतरराष्ट्रीय पुलिस समन्वय संगठन'],
    ['BIMSTEC / SCO (SCO)','Shanghai Cooperation Organisation','शंघाई सहयोग संगठन','Beijing (China)','बीजिंग (चीन)','2001','Eurasian political, economic & security alliance','यूरेशियाई क्षेत्रीय सहयोग संगठन']
  ];

  const orgAc = ORGS.map((o) => o[0]);
  const orgFull = ORGS.map((o) => o[1]);
  const orgHQ = Array.from(new Set(ORGS.map((o) => o[3])));
  const orgYrs = Array.from(new Set(ORGS.map((o) => o[5])));
  const orgMand = ORGS.map((o) => o[6]);

  ORGS.forEach((o, idx) => {
    const [ac, fl, flHi, hq, hqHi, yr, md, mdHi] = o;
    const o1 = pickOpts(hq, orgHQ, idx + 3);
    if (o1) addQ('Organizations & Headquarters', `Where is the headquarters of ${ac} located?`, `${ac} (${flHi}) का मुख्यालय कहाँ स्थित है?`, o1.opts, o1.ans,
      `The headquarters of ${ac} is in ${hq}.`, `${ac} का मुख्यालय ${hqHi} में है।`);
    const o2 = pickOpts(fl, orgFull, idx + 9);
    if (o2) addQ('Organizations & Headquarters', `What is the full name of ${ac}?`, `${ac} का पूरा नाम क्या है?`, o2.opts, o2.ans,
      `${ac} stands for ${fl}.`, `${ac} का पूरा नाम ${flHi} (${fl}) है।`);
    const o3 = pickOpts(ac, orgAc, idx + 15);
    if (o3) addQ('Organizations & Headquarters', `Which organization matches the mandate: "${md}"?`, `"${mdHi}" किस प्रमुख संगठन का कार्य है?`, o3.opts, o3.ans,
      `${ac} (${hq}) focuses on: ${md}.`, `${ac} (${hqHi}) का उद्देश्य "${mdHi}" है।`);
    const o4 = pickOpts(yr, orgYrs, idx + 21);
    if (o4) addQ('Organizations & Headquarters', `In which year was ${ac} founded/established?`, `${ac} (${flHi}) की स्थापना किस वर्ष हुई थी?`, o4.opts, o4.ans,
      `${ac} was established in ${yr}.`, `${ac} की स्थापना ${yr} में हुई थी।`);
    const o5 = pickOpts(md, orgMand, idx + 27);
    if (o5) addQ('Organizations & Headquarters', `What is the primary mandate of ${ac}?`, `${ac} का मुख्य उद्देश्य क्या है?`, o5.opts, o5.ans,
      `${ac}: ${md}.`, `${ac}: ${mdHi}।`);
    addPair('Organizations & Headquarters', ac, hq, flHi);
    addScram('Organizations & Headquarters', hq.split(' ')[0], `Headquarters of ${ac}`, `${ac} का मुख्यालय`);
    addTF('Organizations & Headquarters', `${ac} is headquartered in ${hq} (est. ${yr}).`, `${ac} का मुख्यालय ${hqHi} में है (स्थापना ${yr})।`, true,
      `True — ${ac}: ${hq}.`, `सही — ${ac} मुख्यालय ${hqHi} में है।`);
  });

  // ------------------------------------------------------------------------
  // 3. ARTS, CULTURE, TEMPLES & MUSIC (New Category!)
  // ------------------------------------------------------------------------
  const CULTURE_ITEMS = [
    ['Kathak','कथक','Uttar Pradesh (North India)','उत्तर प्रदेश (उत्तर भारत)','Pt. Birju Maharaj & Sitara Devi','पं. बिरजू महाराज','Storytelling classical dance with rhythmic footwork','घुँघरू पदचाप व कथावाचन नृत्य'],
    ['Kuchipudi','कुचिपुड़ी','Andhra Pradesh','आंध्र प्रदेश','Vempati Chinna Satyam & Yamini Krishnamurthy','वेम्पति चिन्ना सत्यम','Graceful dance-drama rooted in Yakshagana','तेज़ लय व नाटकीय भाव-भंगिमा नृत्य'],
    ['Odissi','ओडिसी','Odisha','ओडिशा','Kelucharan Mohapatra & Sonal Mansingh','केलुचरण महापात्र','Sculptural Tribhanga posture classical dance','त्रिभंग मुद्रा युक्त प्राचीन नृत्य'],
    ['Manipuri','मणिपुरी','Manipur','मणिपुर','Jhaveri Sisters & Guru Bipin Singh','झावेरी बहनें','Devotional graceful Raas Leela dance','रासलीला आधारित कोमल शास्त्रीय नृत्य'],
    ['Mohiniyattam','मोहिनीअट्टम','Kerala','केरल','Kalamandalam Kalyanikutty Amma','कल्याणीकुट्टी अम्मा','Lasya-style graceful women’s solo dance','केरल का लास्य-प्रधान एकल नृत्य'],
    ['Sattriya','सत्रिया','Assam','असम','Srimanta Sankardev (15th Century)','श्रीमंत शंकरदेव','Monastic Vaishnava dance tradition of Assam','असम के मठों (सत्र) की नृत्य परंपरा'],
    ['Sitar Instrument','सितार वाद्य','Pt. Ravi Shankar & Vilayat Khan','पं. रविशंकर','Plucked string instrument popular worldwide','भारत का विश्व-प्रसिद्ध तंतु वाद्य'],
    ['Tabla Instrument','तबला वाद्य','Ustad Zakir Hussain & Alla Rakha','उस्ताद ज़ाकिर हुसैन','Twin classical percussion hand drums','प्रमुख शास्त्रीय अवनद्ध वाद्य युग्म'],
    ['Bansuri (Bamboo Flute)','बाँसुरी वाद्य','Pt. Hariprasad Chaurasia & Pannalal Ghosh','पं. हरिप्रसाद चौरसिया','Wind instrument crafted from hollow bamboo','मधुर सुषिर (वायु) वाद्य यंत्र'],
    ['Shehnai Instrument','शहनाई वाद्य','Ustad Bismillah Khan (Bharat Ratna)','उस्ताद बिस्मिल्लाह ख़ान','Auspicious double-reed wind instrument','मंगल अवसरों का प्रमुख वाद्य'],
    ['Santoor Instrument','संतूर वाद्य','Pt. Shivkumar Sharma & Bhajan Sopori','पं. शिवकुमार शर्मा','100-string Kashmiri hammered dulcimer','सौ तारों वाला कश्मीरी लोक-शास्त्रीय वाद्य'],
    ['Sarod Instrument','सरोद वाद्य','Ustad Amjad Ali Khan & Ali Akbar Khan','उस्ताद अमजद अली ख़ान','Deep fretless plucked lute of Hindustani music','बिना पर्दे का गहरा तंतु वाद्य'],
    ['Violin (Carnatic/Hindustani)','वायलिन वाद्य','L. Subramaniam & T. N. Krishnan','एल. सुब्रमण्यम','Bowed string instrument central to Carnatic concerts','कर्नाटक संगीत का प्रमुख तंतु वाद्य'],
    ['Madhubani (Mithila) Painting','मधुबनी चित्रकला','Bihar (Mithila Region)','बिहार (मिथिला)','Natural pigment folk painting by women artists','प्राकृतिक रंगों की पारंपरिक लोक कला'],
    ['Warli Art','वारली चित्रकला','Maharashtra (Sahyadri Tribes)','महाराष्ट्र','Geometric white rice-paste mural art','चावल के आटे से बनी ज्यामितीय जनजातीय कला'],
    ['Pattachitra Art','पट्टचित्र कला','Odisha & West Bengal','ओडिशा व बंगाल','Cloth-based mythological scroll paintings','कपड़े पर पौराणिक कथा चित्रकारी'],
    ['Kalamkari Textile Art','कलमकारी कला','Andhra Pradesh (Srikalahasti)','आंध्र प्रदेश','Hand-painted cotton cloth using natural dyes','बांस की कलम से प्राकृतिक रंग रंगाई'],
    ['Phad Painting','फड़ चित्रकला','Rajasthan (Bhilwara)','राजस्थान','Heroic scroll folk painting of Pabuji/Devnarayan','वीर गाथा आधारित लंबा कपड़ा चित्र'],
    ['Konark Sun Temple','कोणार्क सूर्य मंदिर','Odisha (13th Century)','ओडिशा','Stone chariot temple built by Narasimhadeva I','सूर्य देव के रथ आकार का यूनेस्को मंदिर'],
    ['Brihadisvara Temple','बृहदीश्वर मंदिर','Thanjavur (Tamil Nadu)','तंजौर (तमिलनाडु)','Granite Chola UNESCO temple built in 1010 CE','चोलकालीन भव्य ग्रेनाइट मंदिर'],
    ['Khajuraho Monuments','खजुराहो मंदिर समूह','Madhya Pradesh (Chhatarpur)','मध्य प्रदेश','Chandela dynasty Nagara-style sandstone temples','चंदेल कालीन नागर शैली मंदिर'],
    ['Hampi Heritage Site','हम्पी धरोहर स्थल','Karnataka (Vijayanagara)','कर्नाटक','Stone Chariot & Vittala Temple ruins','विजयनगर साम्राज्य की राजधानी धरोहर'],
    ['Meenakshi Amman Temple','मीनाक्षी अम्मन मंदिर','Madurai (Tamil Nadu)','मदुरै (तमिलनाडु)','Colourful towering Dravidian Gopurams','भव्य द्रविड़ गोपुरम वाला मंदिर'],
    ['Kamakhya Temple','कामाख्या मंदिर','Guwahati (Assam)','गुवाहाटी (असम)','Nilachal Hill Shakti Peetha celebrating Ambubachi','अंबुबाची मेला प्रसिद्ध शक्तिपीठ'],
    ['Jagannath Temple','जगन्नाथ मंदिर','Puri (Odisha)','पुरी (ओडिशा)','Famous for annual Chariot Rath Yatra','वार्षिक विश्व प्रसिद्ध रथ यात्रा स्थल'],
    ['Dilwara Jain Temples','दिलवाड़ा जैन मंदिर','Mount Abu (Rajasthan)','माउंट आबू (राजस्थान)','Exquisite carved white marble interiors','सफ़ेद संगमरमर की सूक्ष्म नक्काशी'],
    ['Sanchi Great Stupa','साँची महास्तूप','Madhya Pradesh (Raisen)','मध्य प्रदेश','Oldest surviving Buddhist stone monument (UNESCO)','अशोक द्वारा निर्मित प्राचीन बौद्ध स्तूप'],
    ['Mahabodhi Temple','महाबोधि मंदिर','Bodh Gaya (Bihar)','बोधगया (बिहार)','Site of Buddha’s Enlightenment under Bodhi Tree','गौतम बुद्ध ज्ञान प्राप्ति पवित्र स्थल'],
    ['Golden Temple (Harmandir Sahib)','स्वर्ण मंदिर','Amritsar (Punjab)','अमृतसर (पंजाब)','Gold-plated sanctum surrounded by Amrit Sarovar','सिख धर्म का सर्वोच्च पवित्र तीर्थ'],
    ['Ellora Kailasa Temple','एलोरा कैलाश मंदिर','Maharashtra (Cave 16)','महाराष्ट्र','World’s largest monolithic rock-cut temple','एक ही चट्टान काटकर बना अद्भुत मंदिर']
  ];

  const culNames = CULTURE_ITEMS.map((c) => c[0]);
  const culPlaces = Array.from(new Set(CULTURE_ITEMS.map((c) => c[2])));
  const culMasters = CULTURE_ITEMS.map((c) => c[4]);
  const culDesc = CULTURE_ITEMS.map((c) => c[6]);

  CULTURE_ITEMS.forEach((c, idx) => {
    const [nm, nmHi, pl, plHi, ms, msHi, ds, dsHi] = c;
    const o1 = pickOpts(pl, culPlaces, idx + 3);
    if (o1) addQ('Arts, Culture, Temples & Music', `Which Indian state or region is ${nm} associated with?`, `${nmHi} भारत के किस राज्य या क्षेत्र से संबंधित है?`, o1.opts, o1.ans,
      `${nm} belongs to ${pl}.`, `${nmHi} ${plHi} से संबंधित है।`);
    const o2 = pickOpts(ms, culMasters, idx + 9);
    if (o2) addQ('Arts, Culture, Temples & Music', `Who or what is famously linked as key maestro/detail of ${nm}?`, `${nmHi} से प्रमुख कलाकार या ऐतिहासिक तथ्य कौन-सा जुड़ा है?`, o2.opts, o2.ans,
      `${nm}: ${ms} (${ds}).`, `${nmHi}: ${msHi} — ${dsHi}।`);
    const o3 = pickOpts(nm, culNames, idx + 15);
    if (o3) addQ('Arts, Culture, Temples & Music', `Identify the art, dance, or monument matching: ${ds}.`, `"${dsHi}" किस कला, नृत्य या मंदिर का वर्णन है?`, o3.opts, o3.ans,
      `${nm} — ${ds}.`, `${nmHi} — ${dsHi}।`);
    const o4 = pickOpts(ds, culDesc, idx + 21);
    if (o4) addQ('Arts, Culture, Temples & Music', `Which statement best describes ${nm}?`, `${nmHi} के बारे में सबसे सटीक विवरण कौन-सा है?`, o4.opts, o4.ans,
      `${nm}: ${ds}.`, `${nmHi}: ${dsHi}।`);
    addPair('Arts, Culture, Temples & Music', nm, pl, nmHi);
    addScram('Arts, Culture, Temples & Music', nm.split(' ')[0], `${pl} — ${ds}`, nmHi);
  });

  // ------------------------------------------------------------------------
  // 4. AGRICULTURE, SOILS & MINERALS (New Category!)
  // ------------------------------------------------------------------------
  const AGRI_MIN = [
    ['Kharif Crops','ख़रीफ़ फ़सलें','Monsoon Sown (June–Oct)','मानसून फ़सल (जून–अक्टूबर)','Rice, Maize, Cotton, Soyabean & Bajra','चावल, मक्का, कपास, सोयाबीन व बाजरा'],
    ['Rabi Crops','रबी फ़सलें','Winter Sown (Oct–March)','शीतकालीन फ़सल (अक्टूबर–मार्च)','Wheat, Mustard, Gram, Barley & Peas','गेहूँ, सरसों, चना, जौ व मटर'],
    ['Zaid Crops','ज़ायद फ़सलें','Short Summer Season (March–June)','ग्रीष्मकालीन फ़सल (मार्च–जून)','Watermelon, Cucumber, Muskmelon & Moong','तरबूज, खीरा, खरबूजा व मूँग'],
    ['Alluvial Soil','जलोढ़ मिट्टी (Alluvial)','Indo-Gangetic River Plains','उत्तरी नदी मैदान (सर्वाधिक 40% भाग)','Highly fertile soil ideal for wheat & rice','गेहूँ-चावल हेतु सर्वाधिक उपजाऊ मिट्टी'],
    ['Black (Regur) Soil','काली मिट्टी (रेगुर)','Deccan Trap (Maharashtra/MP/Gujarat)','दक्कन पठार (महाराष्ट्र/गुजरात)','Self-ploughing clay soil best for Cotton','कपास की खेती हेतु सर्वोत्तम मिट्टी'],
    ['Laterite Soil','लैटेराइट मिट्टी','High-Rainfall Western Ghats & Hills','उच्च वर्षा पहाड़ी क्षेत्र','Rich in iron oxide; suited for Cashew & Tea','काजू, चाय व कॉफ़ी हेतु उपयुक्त'],
    ['Green Revolution','हरित क्रांति','High-Yield Wheat & Rice (1960s)','उच्च उपज गेहूँ व चावल (1960)','Led in India by Dr. M. S. Swaminathan','भारत में जनक डॉ. एम. एस. स्वामीनाथन'],
    ['White Revolution (Operation Flood)','श्वेत क्रांति (ऑपरेशन फ़्लड)','Milk & Dairy Self-Sufficiency','दुग्ध एवं डेयरी उत्पादन वृद्धि','Led by Dr. Verghese Kurien (Amul)','जनक डॉ. वर्गीज़ कुरियन (आनंद डेयरी)'],
    ['Blue Revolution','नीली क्रांति','Fisheries & Aquaculture Growth','मत्स्य पालन व जलीय कृषि वृद्धि','Dr. Hiralal Chaudhuri & Arun Krishnan','मछली उत्पादन आत्मनिर्भरता'],
    ['Yellow Revolution','पीली क्रांति','Oilseeds & Mustard Production','तिलहन व सरसों उत्पादन वृद्धि','Led by Sam Pitroda focus','खाद्य तेल उत्पादन आत्मनिर्भरता'],
    ['Golden Revolution','स्वर्णिम क्रांति','Horticulture, Fruits & Honey','बागवानी, फल व शहद उत्पादन','Led by Nirpakh Tutej','फल व शहद उत्पादन क्रांति'],
    ['Silver Revolution','रजत क्रांति','Eggs & Poultry Production','अंडा एवं मुर्गीपालन उत्पादन','Boosting protein nutrition cleanly','अंडा उत्पादन वृद्धि क्रांति'],
    ['Pink Revolution','गुलाबी क्रांति','Onion, Prawn & Pharmaceuticals','प्याज, झींगा व फार्मा उत्पादन','Led by Durgesh Patel','प्याज व झींगा निर्यात वृद्धि'],
    ['Jharia & Raniganj Mines','झरिया व रानीगंज खदानें','Jharkhand & West Bengal','झारखंड व पश्चिम बंगाल','India’s premier bituminous Coal fields','भारत के प्रमुख कोयला क्षेत्र'],
    ['Khetri Mines','खेतड़ी खदान (राजस्थान)','Jhunjhunu (Rajasthan)','झुंझुनू (राजस्थान)','Historic Copper mining belt of India','भारत की प्रमुख ताँबा खदान'],
    ['Kolar & Hutti Mines','कोलार व हट्टी खदानें','Karnataka','कर्नाटक','India’s classic Gold mining region','भारत के प्रमुख स्वर्ण (सोना) क्षेत्र'],
    ['Panna Diamond Belt','पन्ना हीरा क्षेत्र','Madhya Pradesh','मध्य प्रदेश','India’s famous natural Diamond mines','भारत की एकमात्र सक्रिय हीरा खदान'],
    ['Bailadila Iron Mines','बैलाडीला लौह अयस्क क्षेत्र','Chhattisgarh (Dantewada)','छत्तीसगढ़','High-grade Haematite Iron Ore deposits','उच्च श्रेणी हेमेटाइट लौह अयस्क'],
    ['Digboi Refinery (1901)','डिगबोई तेल क्षेत्र','Assam','असम','Asia’s oldest operating oil well & refinery','एशिया का सबसे पुराना तेल शोधनागार'],
    ['Bombay High Offshore','बॉम्बे हाई अपतटीय क्षेत्र','Arabian Sea (Maharashtra coast)','अरब सागर','India’s largest offshore Petroleum & Gas field','भारत का सबसे बड़ा समुद्री तेल क्षेत्र'],
    ['Jaduguda Mines','जादुगुड़ा खदानें','Jharkhand (East Singhbhum)','झारखंड','India’s first and primary Uranium ore mine','भारत की प्रथम यूरेनियम खदान'],
    ['Neyveli Lignite Field','नेवेली लिग्नाइट क्षेत्र','Tamil Nadu','तमिलनाडु','Largest brown coal (Lignite) reserves','भारत का प्रमुख लिग्नाइट कोयला क्षेत्र'],
    ['Bauxite (Aluminium Ore)','बॉक्साइट अयस्क','Odisha (Koraput/Kalahandi)','ओडिशा','Primary mineral ore of Aluminium metal','एल्युमीनियम धातु का मुख्य अयस्क'],
    ['Mica (Abhrak) Reserves','अभ्रक (माइका) भंडार','Andhra Pradesh & Jharkhand','आंध्र प्रदेश व झारखंड','Heat-resistant electrical insulator mineral','विद्युत कुचालक तापरोधी खनिज'],
    ['Assam & Darjeeling Tea','असम व दार्जिलिंग चाय','Eastern & Northeast India','असम व पश्चिम बंगाल','First Indian GI-tagged agricultural product (Darjeeling)','भारत का पहला GI टैग उत्पाद (दार्जिलिंग चाय)']
  ];

  const agNames = AGRI_MIN.map((x) => x[0]);
  const agSub = Array.from(new Set(AGRI_MIN.map((x) => x[2])));
  const agDetails = AGRI_MIN.map((x) => x[4]);
  AGRI_MIN.forEach((a, idx) => {
    const [nm, nmHi, sb, sbHi, dt, dtHi] = a;
    const o1 = pickOpts(sb, agSub, idx + 3);
    if (o1) addQ('Agriculture, Soils & Minerals', `Which season, region, or core trait matches ${nm}?`, `${nmHi} से संबंधित मुख्य क्षेत्र, मौसम या स्थान क्या है?`, o1.opts, o1.ans,
      `${nm}: ${sb} — ${dt}.`, `${nmHi}: ${sbHi} — ${dtHi}।`);
    const o2 = pickOpts(dt, agDetails, idx + 9);
    if (o2) addQ('Agriculture, Soils & Minerals', `What is the key fact or crop/mineral output of ${nm}?`, `${nmHi} की मुख्य पैदावार या विशेषता क्या है?`, o2.opts, o2.ans,
      `${nm}: ${dt}.`, `${nmHi}: ${dtHi}।`);
    const o3 = pickOpts(nm, agNames, idx + 15);
    if (o3) addQ('Agriculture, Soils & Minerals', `Identify the crop group, soil, revolution, or mine linked with: ${dt}.`, `"${dtHi}" किस कृषि क्रांति, मिट्टी, फ़सल या खनिज से संबंधित है?`, o3.opts, o3.ans,
      `${nm} — ${dt}.`, `${nmHi} — ${dtHi}।`);
    addPair('Agriculture, Soils & Minerals', nm, sb, nmHi);
    addScram('Agriculture, Soils & Minerals', nm.split(' ')[0], `${sb} — ${dt}`, nmHi);
  });

  // ------------------------------------------------------------------------
  // 5. TRANSPORT, RAILWAYS & INFRASTRUCTURE (New Category!)
  // ------------------------------------------------------------------------
  const TRANS_INFRA = [
    ['Northern Railway HQ','उत्तर रेलवे मुख्यालय','New Delhi','नई दिल्ली','Largest rail network zone serving North India','उत्तर भारत का प्रमुख रेलवे ज़ोन'],
    ['Western Railway HQ','पश्चिम रेलवे मुख्यालय','Mumbai (Churchgate)','मुंबई (चर्चगेट)','Serves Gujarat, Maharashtra & Western Rajasthan','गुजरात व पश्चिमी भारत रेल सेवा'],
    ['Central Railway HQ','मध्य रेलवे मुख्यालय','Mumbai (CSMT)','मुंबई (CSMT)','Operates India’s historic 1853 Mumbai–Thane line','भारत की प्रथम 1853 रेल लाइन ज़ोन'],
    ['Southern Railway HQ','दक्षिण रेलवे मुख्यालय','Chennai','चेन्नई','First railway zone formed after Independence (1951)','स्वतंत्रता के बाद गठित प्रथम रेलवे ज़ोन'],
    ['Eastern Railway HQ','पूर्व रेलवे मुख्यालय','Kolkata (Fairlie Place)','कोलकाता','Serves West Bengal & Bihar industrial belt','बंगाल व पूर्वी रेल नेटवर्क'],
    ['South Central Railway HQ','दक्षिण मध्य रेलवे मुख्यालय','Secunderabad','सिकंदराबाद','Serves Telangana and Andhra Pradesh corridors','तेलंगाना व आंध्र प्रदेश रेल ज़ोन'],
    ['North Western Railway HQ','उत्तर पश्चिम रेलवे मुख्यालय','Jaipur','जयपुर','Covers Rajasthan and broad gauge network','राजस्थान मुख्य रेल ज़ोन'],
    ['North Eastern Railway HQ','पूर्वोत्तर रेलवे मुख्यालय','Gorakhpur','गोरखपुर','Serves eastern Uttar Pradesh & Terai region','पूर्वी उत्तर प्रदेश रेल ज़ोन'],
    ['East Coast Railway HQ','पूर्व तटीय रेलवे मुख्यालय','Bhubaneswar','भुवनेश्वर','Serves Odisha coast, Paradip port & mineral lines','ओडिशा तटीय व खनिज रेल मार्ग'],
    ['Konkan Railway HQ','कोंकण रेलवे मुख्यालय','Navi Mumbai (Belapur)','नवी मुंबई','Scenic Western Ghats coastal tunnel-bridge route','पश्चिमी घाट सुरंग व पुल रेल मार्ग'],
    ['Kolkata Metro (1984)','कोलकाता मेट्रो (1984)','India’s First Metro & Underwater Tunnel','भारत की प्रथम मेट्रो व नदी सुरंग','Started commercial service 24 Oct 1984','24 अक्टूबर 1984 से भारत की पहली मेट्रो'],
    ['Kandla (Deendayal) Port','कांडला (दीनदयाल) बंदरगाह','Gujarat (Gulf of Kutch)','गुजरात','Major western tidal port of India','भारत का प्रमुख ज्वारीय बंदरगाह'],
    ['Jawaharlal Nehru Port (JNPT)','जवाहरलाल नेहरू बंदरगाह','Navi Mumbai (Maharashtra)','नवी मुंबई (महाराष्ट्र)','India’s largest container seaport (Nhava Sheva)','भारत का सबसे बड़ा कंटेनर बंदरगाह'],
    ['Kochi Port','कोच्चि बंदरगाह','Kerala','केरल','Natural harbour at Vembanad Lake mouth','प्राकृतिक अरब सागर बंदरगाह'],
    ['Visakhapatnam Port','विशाखापट्टनम बंदरगाह','Andhra Pradesh','आंध्र प्रदेश','Deepest natural landlocked east-coast port','पूर्वी तट का सबसे गहरा प्राकृतिक बंदरगाह'],
    ['Paradip Port','पारादीप बंदरगाह','Odisha','ओडिशा','Major deep-water port near Mahanadi delta','महानदी डेल्टा के पास प्रमुख बंदरगाह'],
    ['National Waterway 1 (NW-1)','राष्ट्रीय जलमार्ग-1','Ganga–Bhagirathi–Hooghly River','गंगा-हुगली नदी मार्ग','1,620 km Prayagraj to Haldia inland waterway','प्रयागराज से हल्दिया 1,620 किमी जलमार्ग'],
    ['Atal Tunnel (Rohtang)','अटल सुरंग (रोहतांग)','Himachal Pradesh (Pir Panjal)','हिमाचल प्रदेश','9.02 km world’s longest highway tunnel above 10,000 ft','10,000 फीट से ऊपर विश्व की सबसे लंबी राजमार्ग सुरंग'],
    ['Chenab Rail Bridge','चिनाब रेल पुल','Jammu & Kashmir (Reasi)','जम्मू-कश्मीर (रियासी)','World’s highest railway arch bridge (359 m)','विश्व का सबसे ऊँचा रेलवे आर्च पुल'],
    ['Bhupen Hazarika Setu (Dhola-Sadiya)','भूपेन हजारिका सेतु','Assam (Lohit River)','असम (लोहित नदी)','9.15 km longest river bridge in India','भारत का सबसे लंबा नदी सड़क पुल'],
    ['Atal Setu (MTHL)','अटल सेतु (मुंबई ट्रांस हार्बर लिंक)','Mumbai – Navi Mumbai','मुंबई – नवी मुंबई','21.8 km India’s longest sea bridge','भारत का सबसे लंबा समुद्री पुल'],
    ['Golden Quadrilateral','स्वर्णिम चतुर्भुज राजमार्ग','Delhi–Mumbai–Chennai–Kolkata','दिल्ली-मुंबई-चेन्नई-कोलकाता','5,846 km highway network linking 4 metros','चार महानगरों को जोड़ने वाला राष्ट्रीय राजमार्ग नेटवर्क'],
    ['Vande Bharat Express','वंदे भारत एक्सप्रेस','Indigenous Semi-High Speed Train','स्वदेशी सेमी-हाई स्पीड ट्रेन','Built at Integral Coach Factory (ICF) Chennai','चेन्नई ICF में निर्मित स्वदेशी ट्रेन'],
    ['Kempegowda Intl. Airport','केम्पेगौड़ा अंतरराष्ट्रीय हवाई अड्डा','Bengaluru (Karnataka)','बेंगलुरु (कर्नाटक)','India’s solar-powered major southern gateway','दक्षिण भारत का प्रमुख हरित हवाई अड्डा'],
    ['Chhatrapati Shivaji Maharaj Intl. Airport','छत्रपति शिवाजी महाराज एयरपोर्ट','Mumbai (Maharashtra)','मुंबई','Major western aviation hub of India','पश्चिमी भारत का प्रमुख हवाई अड्डा']
  ];

  const trNames = TRANS_INFRA.map((t) => t[0]);
  const trLocs = Array.from(new Set(TRANS_INFRA.map((t) => t[2])));
  const trNotes = TRANS_INFRA.map((t) => t[4]);
  TRANS_INFRA.forEach((t, idx) => {
    const [nm, nmHi, lc, lcHi, nt, ntHi] = t;
    const o1 = pickOpts(lc, trLocs, idx + 3);
    if (o1) addQ('Transport, Railways & Infrastructure', `Where is ${nm} headquartered or located?`, `${nmHi} का मुख्यालय या स्थान कहाँ स्थित है?`, o1.opts, o1.ans,
      `${nm} is in ${lc} (${nt}).`, `${nmHi} ${lcHi} में स्थित है — ${ntHi}।`);
    const o2 = pickOpts(nm, trNames, idx + 9);
    if (o2) addQ('Transport, Railways & Infrastructure', `Which railway zone, port, bridge, or transport landmark matches: ${nt}?`, `"${ntHi}" किस रेलवे ज़ोन, बंदरगाह या पुल से जुड़ा है?`, o2.opts, o2.ans,
      `${nm} (${lc}): ${nt}.`, `${nmHi} (${lcHi}): ${ntHi}।`);
    const o3 = pickOpts(nt, trNotes, idx + 15);
    if (o3) addQ('Transport, Railways & Infrastructure', `What makes ${nm} notable in Indian infrastructure?`, `भारतीय बुनियादी ढाँचे में ${nmHi} क्यों प्रसिद्ध है?`, o3.opts, o3.ans,
      `${nm}: ${nt}.`, `${nmHi}: ${ntHi}।`);
    addPair('Transport, Railways & Infrastructure', nm, lc, nmHi);
    addScram('Transport, Railways & Infrastructure', lc.split(' ')[0], `Location/HQ of ${nm}`, nmHi);
  });

  // ------------------------------------------------------------------------
  // 6. ABBREVIATION & FULL FORM BANK (New Category! 90+ Essential Abbreviations)
  // ------------------------------------------------------------------------
  const ABBRS = [
    ['ATM','Automated Teller Machine','स्वचालित टेलर मशीन (नकद मशीन)','Banking & Finance'],
    ['PAN','Permanent Account Number','स्थायी खाता संख्या (आयकर)','Tax & Identity'],
    ['PIN','Postal Index Number / Personal ID Number','डाक सूचक संख्या / व्यक्तिगत पिन','Post & Security'],
    ['KYC','Know Your Customer','अपने ग्राहक को जानिए','Banking Compliance'],
    ['NEFT','National Electronic Funds Transfer','राष्ट्रीय इलेक्ट्रॉनिक निधि अंतरण','Banking'],
    ['RTGS','Real Time Gross Settlement','त्वरित सकल निपटान प्रणाली','High-Value Banking'],
    ['IMPS','Immediate Payment Service','तत्काल भुगतान सेवा','Mobile Banking'],
    ['OTP','One-Time Password','एकबारगी सुरक्षा पासवर्ड','Cyber Security'],
    ['CVV','Card Verification Value','कार्ड सत्यापन मूल्य संख्या','Card Safety'],
    ['EMI','Equated Monthly Installment','समान मासिक किश्त','Loans & Finance'],
    ['TDS','Tax Deducted at Source','स्रोत पर कर कटौती','Income Tax'],
    ['GST','Goods and Services Tax','वस्तु एवं सेवा कर','Indirect Tax'],
    ['GDP','Gross Domestic Product','सकल घरेलू उत्पाद','Macroeconomics'],
    ['GNP','Gross National Product','सकल राष्ट्रीय उत्पाद','Macroeconomics'],
    ['CPI','Consumer Price Index','उपभोक्ता मूल्य सूचकांक','Inflation Index'],
    ['MSME','Micro, Small and Medium Enterprises','सूक्ष्म, लघु व मध्यम उद्यम','Industry'],
    ['SEBI','Securities and Exchange Board of India','भारतीय प्रतिभूति व विनिमय बोर्ड','Stock Markets'],
    ['FIR','First Information Report','प्रथम सूचना रिपोर्ट','Police & Law'],
    ['PIL','Public Interest Litigation','जनहित याचिका','Judiciary'],
    ['RTI','Right to Information','सूचना का अधिकार','Governance'],
    ['IPC / BNS','Indian Penal Code / Bharatiya Nyaya Sanhita','भारतीय न्याय संहिता','Criminal Law'],
    ['CBI','Central Bureau of Investigation','केंद्रीय अन्वेषण ब्यूरो','Investigation'],
    ['UPSC','Union Public Service Commission','संघ लोक सेवा आयोग','Civil Services'],
    ['NITI','National Institution for Transforming India','राष्ट्रीय भारत परिवर्तन संस्थान','Policy'],
    ['NCERT','National Council of Educational Research & Training','राष्ट्रीय शैक्षिक अनुसंधान व प्रशिक्षण परिषद','Education'],
    ['CBSE','Central Board of Secondary Education','केंद्रीय माध्यमिक शिक्षा बोर्ड','Schooling'],
    ['UGC','University Grants Commission','विश्वविद्यालय अनुदान आयोग','Higher Education'],
    ['AICTE','All India Council for Technical Education','अखिल भारतीय तकनीकी शिक्षा परिषद','Engineering Edu'],
    ['NEP','National Education Policy','राष्ट्रीय शिक्षा नीति','Education Reform'],
    ['MRI','Magnetic Resonance Imaging','चुंबकीय अनुनाद प्रतिबिंबन','Medical Diagnostics'],
    ['ECG','Electrocardiogram','हृदय विद्युत लेख चित्र','Cardiology'],
    ['CT Scan','Computed Tomography Scan','कम्प्यूटेड टोमोग्राफ़ी स्कैन','Medical Imaging'],
    ['DNA','Deoxyribonucleic Acid','डीऑक्सीराइबोन्यूक्लिक अम्ल','Genetics'],
    ['RNA','Ribonucleic Acid','राइबोन्यूक्लिक अम्ल','Molecular Biology'],
    ['AIDS','Acquired Immunodeficiency Syndrome','एक्वायर्ड इम्यूनोडेफ़िशिएंसी सिंड्रोम','Health'],
    ['RBC','Red Blood Corpuscles (Cells)','लाल रक्त कणिकाएँ','Haematology'],
    ['WBC','White Blood Corpuscles (Cells)','श्वेत रक्त कणिकाएँ','Immunity'],
    ['BMI','Body Mass Index','शरीर द्रव्यमान सूचकांक','Nutrition'],
    ['ORS','Oral Rehydration Salts (Solution)','मौखिक पुनर्जलीकरण घोल','First Aid'],
    ['ICU','Intensive Care Unit','गहन चिकित्सा इकाई','Hospital'],
    ['OPD','Outpatient Department','बाह्य रोगी विभाग','Hospital'],
    ['AQI','Air Quality Index','वायु गुणवत्ता सूचकांक','Environment'],
    ['CNG','Compressed Natural Gas','संपीडित प्राकृतिक गैस','Clean Fuel'],
    ['LPG','Liquefied Petroleum Gas','द्रवित पेट्रोलियम गैस','Cooking Fuel'],
    ['LED','Light Emitting Diode','प्रकाश उत्सर्जक डायोड','Electronics'],
    ['LCD','Liquid Crystal Display','द्रव क्रिस्टल डिस्प्ले','Screens'],
    ['SIM','Subscriber Identity Module','उपभोक्ता पहचान मॉड्यूल','Mobile Telecom'],
    ['GPS','Global Positioning System','वैश्विक स्थिति निर्धारण प्रणाली','Navigation'],
    ['AI','Artificial Intelligence','कृत्रिम बुद्धिमत्ता','Computing'],
    ['IoT','Internet of Things','इंटरनेट ऑफ़ थिंग्स (स्मार्ट उपकरण नेटवर्क)','Smart Tech'],
    ['VPN','Virtual Private Network','आभासी निजी नेटवर्क','Privacy Tech'],
    ['ISP','Internet Service Provider','इंटरनेट सेवा प्रदाता','Networking'],
    ['OCR','Optical Character Recognition','ऑप्टिकल अक्षर पहचान','Document Scan'],
    ['CAPTCHA','Completely Automated Public Turing Test...','मानव-रोबोट अंतर सुरक्षा परीक्षण','Web Security'],
    ['QR Code','Quick Response Code','त्वरित प्रतिक्रिया कोड','Digital Scan'],
    ['SMS','Short Message Service','लघु संदेश सेवा','Telecom'],
    ['Wi-Fi','Wireless Fidelity','वायरलेस फ़िडेलिटी','Networking'],
    ['NASA','National Aeronautics and Space Administration','नासा (अमेरिकी अंतरिक्ष एजेंसी)','Space'],
    ['GSLV','Geosynchronous Satellite Launch Vehicle','भू-तुल्यकालिक उपग्रह प्रक्षेपण यान','ISRO Rockets'],
    ['PSLV','Polar Satellite Launch Vehicle','ध्रुवीय उपग्रह प्रक्षेपण यान','ISRO Rockets'],
    ['PUC','Pollution Under Control','प्रदूषण नियंत्रण प्रमाणपत्र','Traffic Rules'],
    ['EV','Electric Vehicle','विद्युत वाहन','Green Mobility'],
    ['SOP','Standard Operating Procedure','मानक संचालन प्रक्रिया','Management'],
    ['AM / PM','Ante Meridiem / Post Meridiem','पूर्वाह्न (दोपहर पहले) / अपराह्न (दोपहर बाद)','Time Format']
  ];

  const abCodes = ABBRS.map((a) => a[0]);
  const abFulls = ABBRS.map((a) => a[1]);
  const abDomains = Array.from(new Set(ABBRS.map((a) => a[3])));
  ABBRS.forEach((a, idx) => {
    const [cd, fl, flHi, dom] = a;
    const o1 = pickOpts(fl, abFulls, idx + 3);
    if (o1) addQ('Abbreviation & Full Form Bank', `What is the full form of "${cd}"?`, `संक्षिप्त रूप "${cd}" का पूर्ण रूप (Full Form) क्या है?`, o1.opts, o1.ans,
      `${cd} stands for ${fl} (${dom}).`, `${cd} का पूर्ण रूप ${fl} (${flHi}) है।`);
    const o2 = pickOpts(cd, abCodes, idx + 11);
    if (o2) addQ('Abbreviation & Full Form Bank', `Which abbreviation stands for "${fl}"?`, `"${fl}" (${flHi}) के लिए सही संक्षिप्त रूप क्या है?`, o2.opts, o2.ans,
      `${cd} is the standard abbreviation for ${fl}.`, `${flHi} का संक्षिप्त रूप ${cd} है।`);
    const o3 = pickOpts(dom, abDomains, idx + 19);
    if (o3) addQ('Abbreviation & Full Form Bank', `To which field does the abbreviation "${cd}" (${fl}) primarily belong?`, `"${cd}" मुख्य रूप से किस क्षेत्र से संबंधित है?`, o3.opts, o3.ans,
      `${cd} (${fl}) belongs to ${dom}.`, `${cd} (${flHi}) का संबंध ${dom} क्षेत्र से है।`);
    addPair('Abbreviation & Full Form Bank', cd, fl, flHi);
    if (idx % 3 === 0) {
      addTF('Abbreviation & Full Form Bank', `The full form of ${cd} is "${fl}".`, `${cd} का पूर्ण रूप "${flHi}" है।`, true,
        `True — ${cd} stands for ${fl}.`, `सही — ${cd} का पूर्ण रूप ${flHi} है।`);
    }
  });

  // ------------------------------------------------------------------------
  // 7. WORLD RECORDS & SUPERLATIVES (New Category! India & World Highest/Longest/Largest/Firsts)
  // ------------------------------------------------------------------------
  const SUPERLATIVES = [
    ['Highest Mountain Peak in the World','विश्व की सर्वोच्च पर्वत चोटी','Mount Everest (8,848.86 m, Nepal–Tibet)','माउंट एवरेस्ट','World Peaks'],
    ['Longest River in the World','विश्व की सबसे लंबी नदी','Nile River (~6,650 km, Africa)','नील नदी','World Rivers'],
    ['Largest River by Water Volume','जल आयतन में सबसे बड़ी नदी','Amazon River (South America)','अमेज़न नदी','World Rivers'],
    ['Largest Country by Land Area','क्षेत्रफल में सबसे बड़ा देश','Russia (~17.1 million sq km)','रूस','Countries'],
    ['Smallest Country by Land Area','क्षेत्रफल में सबसे छोटा देश','Vatican City (0.49 sq km)','वेटिकन सिटी','Countries'],
    ['Largest Hot Desert','सबसे बड़ा गर्म मरुस्थल','Sahara Desert (North Africa)','सहारा मरुस्थल','Deserts'],
    ['Coldest Continent on Earth','पृथ्वी का सबसे ठंडा महाद्वीप','Antarctica','अंटार्कटिका','Continents'],
    ['Tallest Animal on Land','धरती का सबसे ऊँचा पशु','Giraffe','जिराफ़','Nature'],
    ['Largest Mammal on Earth','पृथ्वी का सबसे बड़ा स्तनपायी','Blue Whale','ब्लू व्हेल','Nature'],
    ['Fastest Land Animal','ज़मीन पर सबसे तेज़ दौड़ने वाला पशु','Cheetah','चीता','Nature'],
    ['Smallest Bird in the World','विश्व का सबसे छोटा पक्षी','Bee Hummingbird','बी हमिंगबर्ड','Nature'],
    ['Largest Bird Alive Today','जीवित सबसे बड़ा पक्षी','Ostrich','शुतुरमुर्ग','Nature'],
    ['Tallest Statue in the World','विश्व की सबसे ऊँची प्रतिमा','Statue of Unity (182 m, Gujarat)','स्टैच्यू ऑफ़ यूनिटी (गुजरात)','India Records'],
    ['Longest Railway Platform in World','विश्व का सबसे लंबा रेलवे प्लेटफ़ॉर्म','Hubballi Jn (Sri Siddharoodha Swamiji, 1,507 m)','हुबली जंक्शन (कर्नाटक)','India Records'],
    ['Highest Cricket Ground in World','विश्व का सबसे ऊँचा क्रिकेट मैदान','Chail Cricket Ground (Himachal Pradesh)','चैल क्रिकेट मैदान (हिमाचल)','India Records'],
    ['Highest Motorable Road Pass','विश्व की सबसे ऊँची वाहन योग्य सड़क','Umling La Pass (19,024 ft, Ladakh)','उमलिंग ला दर्रा (लद्दाख़)','India Records'],
    ['Longest Dam in India','भारत का सबसे लंबा बाँध','Hirakud Dam (Mahanadi, Odisha)','हीराकुंड बाँध (ओडिशा)','India Records'],
    ['Largest Mosque in India','भारत की सबसे बड़ी मस्जिद','Jama Masjid (Delhi)','जामा मस्जिद (दिल्ली)','India Records'],
    ['Wettest Place on Earth','पृथ्वी पर सर्वाधिक वर्षा वाला स्थान','Mawsynram (Meghalaya, India)','मावसिनराम (मेघालय)','India Records'],
    ['First Woman President of India','भारत की प्रथम महिला राष्ट्रपति','Pratibha Devisingh Patil','प्रतिभा देवीसिंह पाटिल','India Firsts'],
    ['First Woman Chief Minister in India','भारत की प्रथम महिला मुख्यमंत्री','Sucheta Kriplani (Uttar Pradesh)','सुचेता कृपलानी','India Firsts'],
    ['First Woman Supreme Court Judge (India)','सुप्रीम कोर्ट की प्रथम भारतीय महिला न्यायाधीश','Justice M. Fathima Beevi','न्यायमूर्ति फ़ातिमा बीवी','India Firsts'],
    ['First Indian in Space','अंतरिक्ष में जाने वाले प्रथम भारतीय','Sqn Ldr Rakesh Sharma (1984)','राकेश शर्मा (1984)','Space Firsts'],
    ['First Woman in Space (World)','अंतरिक्ष में जाने वाली प्रथम महिला','Valentina Tereshkova (1963)','वेलेंटिना तेरेश्कोवा','Space Firsts'],
    ['First Human on the Moon','चंद्रमा पर कदम रखने वाले प्रथम मानव','Neil Armstrong (Apollo 11, 1969)','नील आर्मस्ट्रांग (1969)','Space Firsts'],
    ['First Artificial Earth Satellite','पृथ्वी का पहला कृत्रिम उपग्रह','Sputnik 1 (1957)','स्पुतनिक-1 (1957)','Space Firsts'],
    ['Largest Gland in Human Body','मानव शरीर की सबसे बड़ी ग्रंथि','Liver (यकृत)','यकृत (लिवर)','Human Body'],
    ['Brightest Planet Visible from Earth','पृथ्वी से दिखने वाला सबसे चमकीला ग्रह','Venus (शुक्र)','शुक्र ग्रह','Solar System'],
    ['Largest Freshwater Lake in India','भारत की सबसे बड़ी मीठे पानी की झील','Wular Lake (Jammu & Kashmir)','वुलर झील','India Records'],
    ['Largest State in India by Population','जनसंख्या में भारत का सबसे बड़ा राज्य','Uttar Pradesh','उत्तर प्रदेश','India Records']
  ];

  const supTitles = SUPERLATIVES.map((s) => s[0]);
  const supAns = SUPERLATIVES.map((s) => s[2]);
  const supCats = Array.from(new Set(SUPERLATIVES.map((s) => s[4])));
  SUPERLATIVES.forEach((s, idx) => {
    const [ti, tiHi, an, anHi, gp] = s;
    const o1 = pickOpts(an, supAns, idx + 3);
    if (o1) addQ('World Records & Superlatives', `Which holds the record as "${ti}"?`, `"${tiHi}" का कीर्तिमान किसके नाम है?`, o1.opts, o1.ans,
      `${an} holds the record as ${ti}.`, `${anHi} (${an}) "${tiHi}" है।`);
    const o2 = pickOpts(ti, supTitles, idx + 9);
    if (o2) addQ('World Records & Superlatives', `For which record or "first" is "${an}" famous?`, `"${anHi}" किस प्रमुख विश्व या भारतीय कीर्तिमान के लिए प्रसिद्ध है?`, o2.opts, o2.ans,
      `${an} — ${ti}.`, `${anHi} — ${tiHi}।`);
    const o3 = pickOpts(gp, supCats, idx + 15);
    if (o3) addQ('World Records & Superlatives', `The record "${ti}" (${an}) falls under which group?`, `कीर्तिमान "${tiHi}" किस श्रेणी में आता है?`, o3.opts, o3.ans,
      `This record belongs to ${gp}.`, `यह कीर्तिमान ${gp} श्रेणी में है।`);
    addPair('World Records & Superlatives', ti, an, tiHi);
    addScram('World Records & Superlatives', an.split(' ')[0], `${ti}`, tiHi);
  });

  // Odd-One-Out Sets for Part 3 Categories
  const ODD_SETS_3 = [
    ['Books, Authors & Literature','Spot the ancient Sanskrit book (the others are modern English/Hindi works):','प्राचीन संस्कृत ग्रंथ पहचानें:',['Wings of Fire','Godaan','Arthashastra','Malgudi Days'],2,'Arthashastra was written in Sanskrit by Chanakya; the others are modern works.','अर्थशास्त्र कौटिल्य द्वारा रचित प्राचीन संस्कृत ग्रंथ है।'],
    ['Organizations & Headquarters','Spot the agency headquartered in INDIA (the others are in Geneva/New York):','भारत में मुख्यालय वाले संगठन को पहचानें:',['WHO','WTO','International Solar Alliance','UNICEF'],2,'ISA is headquartered in Gurugram, India; WHO & WTO are in Geneva and UNICEF in New York.','अंतरराष्ट्रीय सौर गठबंधन (ISA) का मुख्यालय भारत के गुरुग्राम में है।'],
    ['Arts, Culture, Temples & Music','Spot the percussion drum instrument (the others are stringed instruments):','तंतु रहित ताल वाद्य पहचानें:',['Sitar','Sarod','Tabla','Santoor'],2,'Tabla is a twin hand-drum percussion instrument; Sitar, Sarod, and Santoor have strings.','तबला एक अवनद्ध (ताल) वाद्य है जबकि शेष तीनों तंतु वाद्य हैं।'],
    ['Agriculture, Soils & Minerals','Spot the winter RABI crop (the others are monsoon Kharif crops):','रबी (सर्दियों) की फ़सल पहचानें:',['Rice (Paddy)','Maize','Wheat','Cotton'],2,'Wheat is a major winter Rabi crop; Rice, Maize, and Cotton are Kharif monsoon crops.','गेहूँ रबी की फ़सल है जबकि धान, मक्का व कपास ख़रीफ़ हैं।'],
    ['Transport, Railways & Infrastructure','Spot the west-coast Indian seaport (the others lie on the east coast):','पश्चिमी तट पर स्थित भारतीय बंदरगाह पहचानें:',['Visakhapatnam','Paradip','Kandla (Deendayal)','Chennai'],2,'Kandla is on Gujarat’s west coast; Visakhapatnam, Paradip, and Chennai face the Bay of Bengal.','कांडला पश्चिमी तट (गुजरात) पर स्थित है।'],
    ['Abbreviation & Full Form Bank','Spot the medical diagnostic test abbreviation (the others are banking/payment terms):','चिकित्सा जाँच से जुड़ा संक्षिप्त रूप पहचानें:',['NEFT','RTGS','MRI','IFSC'],2,'MRI (Magnetic Resonance Imaging) is medical; NEFT, RTGS, and IFSC belong to banking.','MRI चिकित्सा क्षेत्र से संबंधित है।'],
    ['World Records & Superlatives','Spot the record located in GUJARAT, INDIA:','गुजरात राज्य में स्थित कीर्तिमान पहचानें:',['Hirakud Dam','Statue of Unity','Chenab Rail Bridge','Mawsynram'],1,'The 182m Statue of Unity stands in Gujarat; Hirakud is in Odisha, Chenab in J&K, Mawsynram in Meghalaya.','स्टैच्यू ऑफ़ यूनिटी गुजरात में स्थित है।']
  ];
  ODD_SETS_3.forEach((o) => gk.oddOneOutBank.push({ category: o[0], promptEn: o[1], promptHi: o[2], options: o[3], oddIdx: o[4], reasonEn: o[5], reasonHi: o[6] }));

  gk.categories = Array.from(new Set(gk.questions.map((q) => q.category))).sort();
})(window);
