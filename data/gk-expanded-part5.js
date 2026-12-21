/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 5 (+4,600 Bilingual Q&As & Games Data)
   Adds 5 Brand-New Categories (Categories 19–23):
   19) Indian Freedom Fighters & Personalities
   20) Astronomy, Planets, Moons & Satellites
   21) Mathematics, Inventions & Logic Facts
   22) World Monuments, Wonders & Heritage
   23) Indian Constitution, Articles, Writs & Rights
   Plus State Symbols, High Courts, Presidents & Prime Ministers of India.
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

  // Helper emitting up to 6 distinct Q angles per rich record
  function emitRichTable(cat, rows, labels) {
    // rows: [NameEn, NameHi, Attr1En, Attr1Hi, Attr2En, Attr2Hi, NoteEn, NoteHi]
    const names = rows.map((r) => r[0]);
    const attr1s = Array.from(new Set(rows.map((r) => r[2])));
    const attr2s = Array.from(new Set(rows.map((r) => r[4])));
    const notes = rows.map((r) => r[6]);

    rows.forEach((r, idx) => {
      const [nm, nmHi, a1, a1Hi, a2, a2Hi, nt, ntHi] = r;

      const q1 = pickOpts(a1, attr1s, idx + 3);
      if (q1) addQ(cat,
        `What is the ${labels.a1En} of ${nm}?`,
        `${nmHi} का ${labels.a1Hi} क्या है?`,
        q1.opts, q1.ans,
        `${nm}: ${a1} — ${nt}.`,
        `${nmHi}: ${a1Hi} — ${ntHi}।`
      );

      const q2 = pickOpts(nm, names, idx + 9);
      if (q2) addQ(cat,
        `Which ${labels.entEn} is associated with "${a1}" (${labels.a1En})?`,
        `"${a1Hi}" (${labels.a1Hi}) से कौन-सा ${labels.entHi} संबंधित है?`,
        q2.opts, q2.ans,
        `${nm} matches "${a1}".`,
        `${nmHi} का संबंध "${a1Hi}" से है।`
      );

      const q3 = pickOpts(a2, attr2s, idx + 17);
      if (q3) addQ(cat,
        `Identify the ${labels.a2En} for ${nm}:`,
        `${nmHi} के लिए सही ${labels.a2Hi} चुनें:`,
        q3.opts, q3.ans,
        `${nm} has ${labels.a2En}: ${a2}.`,
        `${nmHi} का ${labels.a2Hi} ${a2Hi} है।`
      );

      const q4 = pickOpts(nt, notes, idx + 23);
      if (q4) addQ(cat,
        `Which key fact accurately describes ${nm}?`,
        `${nmHi} के बारे में सही मुख्य तथ्य कौन-सा है?`,
        q4.opts, q4.ans,
        `${nm}: ${nt}.`,
        `${nmHi}: ${ntHi}।`
      );

      const q5 = pickOpts(nm, names, idx + 31);
      if (q5) addQ(cat,
        `Match this description to the right ${labels.entEn}: "${nt}"`,
        `इस विवरण को सही ${labels.entHi} से मिलाएँ: "${ntHi}"`,
        q5.opts, q5.ans,
        `"${nt}" describes ${nm} (${a1}).`,
        `"${ntHi}" ${nmHi} का वर्णन है।`
      );

      const q6 = pickOpts(a1, attr1s, idx + 37);
      if (q6) addQ(cat,
        `Given ${labels.a2En} "${a2}", select the matching ${labels.a1En} for ${nm}:`,
        `${labels.a2Hi} "${a2Hi}" के साथ ${nmHi} का ${labels.a1Hi} क्या है?`,
        q6.opts, q6.ans,
        `${nm} (${a2}) corresponds to ${a1}.`,
        `${nmHi} (${a2Hi}) का ${labels.a1Hi} ${a1Hi} है।`
      );

      addPair(cat, `${nm} (${labels.a1En})`, a1, `${nmHi}`);
      addPair(cat, `${nm} (${labels.a2En})`, a2, `${nmHi}`);
      addScram(cat, nm.split(' ')[0], `${a1} — ${nt}`, `${nmHi}: ${ntHi}`);
      if (idx % 2 === 0) {
        addTF(cat, `${nm} is linked to ${a1} (${a2}).`, `${nmHi} का संबंध ${a1Hi} (${a2Hi}) से है।`, true,
          `True — ${nm}: ${nt}.`, `सही — ${nmHi}: ${ntHi}।`);
      } else {
        const w1 = attr1s[(idx + 4) % attr1s.length];
        if (w1 !== a1) {
          addTF(cat, `${nm} has ${labels.a1En}: ${w1}.`, `${nmHi} का ${labels.a1Hi} ${w1} है।`, false,
            `False — ${nm} actually has ${a1}, not ${w1}.`, `गलत — ${nmHi} का ${labels.a1Hi} ${a1Hi} है।`);
        }
      }
    });
  }

  // ------------------------------------------------------------------------
  // CAT 19: INDIAN FREEDOM FIGHTERS & PERSONALITIES
  // ------------------------------------------------------------------------
  emitRichTable('Indian Freedom Fighters & Personalities', [
    ['Mahatma Gandhi','महात्मा गांधी','Father of the Nation / Bapu','राष्ट्रपिता / बापू','1869 (Porbandar)','1869 (पोरबंदर)','Led Salt March & Non-Cooperation Movement','दांडी मार्च व असहयोग आंदोलन नेतृत्व'],
    ['Sardar Vallabhbhai Patel','सरदार वल्लभभाई पटेल','Iron Man of India','भारत के लौह पुरुष','1875 (Nadiad)','1875 (नडियाद)','United 562 princely states into India','562 रियासतों का एकीकरण किया'],
    ['Netaji Subhas Chandra Bose','नेताजी सुभाषचंद्र बोस','Netaji (Azad Hind Fauj)','नेताजी (आज़ाद हिंद फ़ौज)','1897 (Cuttack)','1897 (कटक)','Gave call "Delhi Chalo" for freedom','स्वतंत्रता हेतु "दिल्ली चलो" का नारा दिया'],
    ['Bhagat Singh','भगत सिंह','Shaheed-e-Azam','शहीद-ए-आज़म','1907 (Banga)','1907 (बंगा)','Co-founded HSRA & inspired youth sacrifice','नौजवान भारत सभा व क्रांतिकारी बलिदान'],
    ['Chandrashekhar Azad','चंद्रशेखर आज़ाद','Azad (Commander HSRA)','आज़ाद (क्रांतिकारी सेनापति)','1906 (Bhabhra)','1906 (भाबरा)','Vowed never to be captured alive in Allahabad','अल्फ्रेड पार्क में अंतिम गोली तक संघर्ष'],
    ['Rani Lakshmibai','रानी लक्ष्मीबाई','Queen of Jhansi (Manikarnika)','झाँसी की रानी (मणिकर्णिका)','1828 (Varanasi)','1828 (वाराणसी)','Heroic 1857 revolt commander against annexation','1857 संग्राम की महान वीरांगना'],
    ['Bal Gangadhar Tilak','बाल गंगाधर तिलक','Lokmanya','लोकमान्य','1856 (Ratnagiri)','1856 (रत्नागिरी)','Started Ganeshotsav & Shivaji festivals for unity','जन-जागरण हेतु गणेशोत्सव व केसरी पत्र'],
    ['Lala Lajpat Rai','लाला लाजपत राय','Punjab Kesari (Lion of Punjab)','पंजाब केसरी','1865 (Dhudike)','1865 (पंजाब)','Protested Simon Commission bravely in 1928','साइमन कमीशन विरोध में अदम्य साहस'],
    ['Bipin Chandra Pal','बिपिन चंद्र पाल','Father of Revolutionary Thoughts','क्रांतिकारी विचारों के जनक','1858 (Sylhet)','1858','Part of Lal-Bal-Pal Swadeshi trio','लाल-बाल-पाल स्वदेशी त्रयी के प्रमुख स्तंभ'],
    ['Sarojini Naidu','सरोजिनी नायडू','Nightingale of India (Bharat Kokila)','भारत कोकिला','1879 (Hyderabad)','1879 (हैदराबाद)','First Indian woman INC President & UP Governor','प्रथम भारतीय महिला कांग्रेस अध्यक्ष व राज्यपाल'],
    ['Khan Abdul Ghaffar Khan','ख़ान अब्दुल गफ़्फ़ार ख़ान','Frontier Gandhi (Badshah Khan)','सीमांत गांधी','1890 (Utmanzai)','1890','Led peaceful Khudai Khidmatgar Red Shirts','खुदाई ख़िदमतगार अहिंसक आंदोलन'],
    ['Chittaranjan Das','चित्तरंजन दास','Deshbandhu','देशबंधु','1870 (Kolkata)','1870 (कोलकाता)','Co-founded Swaraj Party in 1923','मोतीलाल नेहरू के साथ स्वराज पार्टी स्थापना'],
    ['C. F. Andrews','सी. एफ़. एंड्र्यूज़','Deenabandhu','दीनबंधु','1871 (England)','1871','Worked closely with Gandhi for workers’ dignity','श्रमिक व भारतीय अधिकार समर्थक'],
    ['Rabindranath Tagore','रवींद्रनाथ टैगोर','Gurudev / Kaviguru','गुरुदेव / कविगुरु','1861 (Kolkata)','1861 (कोलकाता)','Founded Visva-Bharati University at Santiniketan','शांतिनिकेतन व विश्वभारती स्थापना'],
    ['Dadabhai Naoroji','दादाभाई नौरोजी','Grand Old Man of India','भारत के वयोवृद्ध पुरुष','1825 (Navsari)','1825 (नवसारी)','First Indian elected MP in British Parliament','ब्रिटिश संसद में प्रथम भारतीय सांसद'],
    ['Madan Mohan Malaviya','मदन मोहन मालवीय','Mahamana','महामना','1861 (Prayagraj)','1861 (प्रयागराज)','Founded Banaras Hindu University (BHU) 1916','काशी हिंदू विश्वविद्यालय (BHU) संस्थापक'],
    ['Dr. B. R. Ambedkar','डॉ. भीमराव आंबेडकर','Babasaheb / Architect of Constitution','बाबासाहेब / संविधान निर्माता','1891 (Mhow)','1891 (महू)','Chaired Drafting Committee & first Law Minister','प्रारूप समिति अध्यक्ष व प्रथम विधि मंत्री'],
    ['Swami Vivekananda','स्वामी विवेकानंद','Patron Saint of Youth (Narendranath)','युवा प्रेरणास्रोत (नरेंद्रनाथ दत्त)','1863 (Kolkata)','1863 (कोलकाता)','Delivered historic 1893 Chicago Parliament speech','1893 शिकागो विश्व धर्म संसद भाषण'],
    ['Birsa Munda','बिरसा मुंडा','Dharti Aaba (Father of Earth)','धरती आबा','1875 (Ulihatu)','1875 (झारखंड)','Led tribal Ulgulan uprising for forest rights','आदिवासी जल-जंगल-ज़मीन हेतु उलगुलान आंदोलन'],
    ['Alluri Sitarama Raju','अल्लूरी सीताराम राजू','Manyam Veerudu (Hero of Jungle)','मन्यम वीरुडु','1897 (Andhra Pradesh)','1897 (आंध्र प्रदेश)','Led 1922–24 Rampa tribal freedom struggle','रम्पा आदिवासी स्वतंत्रता संग्राम नायक'],
    ['Kittur Rani Chennamma','कित्तूर रानी चेन्नम्मा','Early Woman Freedom Warrior (1824)','प्रारंभिक महिला स्वातंत्र्य योद्धा','1778 (Karnataka)','1778 (कर्नाटक)','Fought British East India forces in 1824','1824 में ब्रिटिश शासन के विरुद्ध प्रथम संघर्ष'],
    ['Begum Hazrat Mahal','बेगम हज़रत महल','Heroine of Awadh (1857)','अवध की वीरांगना','1820 (Faizabad)','1820 (अवध)','Led 1857 resistance bravely in Lucknow','लखनऊ में 1857 स्वतंत्रता संग्राम नेतृत्व'],
    ['Matangini Hazra','मातंगिनी हाज़रा','Gandhi Buri (Old Lady Gandhi)','गांधी बूढ़ी','1869 (Midnapore)','1869 (बंगाल)','Held National Flag high during 1942 Quit India','1942 में तिरंगा थामे अदम्य बलिदान'],
    ['Dr. Salim Ali','डॉ. सलीम अली','Birdman of India','भारत के बर्डमैन (पक्षी वैज्ञानिक)','1896 (Mumbai)','1896 (मुंबई)','Pioneered systematic ornithology across India','भारतीय पक्षी विज्ञान के जनक'],
    ['E. Sreedharan','ई. श्रीधरन','Metro Man of India','भारत के मेट्रो मैन','1932 (Kerala)','1932 (केरल)','Built Konkan Railway & Delhi Metro on schedule','कोंकण रेलवे व दिल्ली मेट्रो निर्माता'],
    ['Verghese Kurien','डॉ. वर्गीज़ कुरियन','Milkman of India','भारत के मिल्कमैन','1921 (Kozhikode)','1921 (केरल)','Architect of Amul & White Revolution','ऑपरेशन फ़्लड श्वेत क्रांति जनक'],
    ['Homi Jehangir Bhabha','डॉ. होमी जहाँगीर भाभा','Father of Indian Nuclear Programme','भारतीय परमाणु कार्यक्रम के जनक','1909 (Mumbai)','1909 (मुंबई)','Founded TIFR & Atomic Energy Establishment','परमाणु ऊर्जा व टीआईएफआर संस्थापक'],
    ['Dr. A. P. J. Abdul Kalam','डॉ. ए. पी. जे. अब्दुल कलाम','Missile Man & People’s President','मिसाइल मैन व जनता के राष्ट्रपति','1931 (Rameswaram)','1931 (रामेश्वरम)','Led Pokhran-II, Agni, Prithvi & served as 11th President','भारत के 11वें राष्ट्रपति व रक्षा वैज्ञानिक'],
    ['Savitribai Phule','सावित्रीबाई फुले','First Female Teacher of Modern India','भारत की प्रथम महिला शिक्षिका','1831 (Naigaon)','1831 (महाराष्ट्र)','Opened India’s first girls school in Pune (1848)','1848 में पुणे में प्रथम बालिका विद्यालय खोला'],
    ['Pandita Ramabai','पंडिता रमाबाई','Scholar & Women Education Pioneer','महिला शिक्षा अग्रदूत','1858 (Karnataka)','1858 (कर्नाटक)','Founded Sharada Sadan for women’s literacy','महिला शिक्षा हेतु शारदा सदन स्थापना']
  ], { entEn: 'personality', entHi: 'व्यक्तित्व', a1En: 'famous title or role', a1Hi: 'प्रसिद्ध उपाधि या भूमिका', a2En: 'birth year & place', a2Hi: 'जन्म वर्ष व स्थान' });

  // ------------------------------------------------------------------------
  // CAT 20: ASTRONOMY, PLANETS, MOONS & SATELLITES
  // ------------------------------------------------------------------------
  emitRichTable('Astronomy, Planets, Moons & Satellites', [
    ['Ganymede Moon','गैनीमीड उपग्रह','Jupiter (Largest Moon)','बृहस्पति (सबसे बड़ा उपग्रह)','1610 (Galileo)','1610 (गैलीलियो)','Larger than planet Mercury with magnetic field','बुध ग्रह से भी बड़ा सौरमंडल उपग्रह'],
    ['Titan Moon','टाइटन उपग्रह','Saturn (Largest Moon)','शनि (सबसे बड़ा उपग्रह)','1655 (Huygens)','1655 (हाइगेन्स)','Dense nitrogen atmosphere & liquid methane lakes','सघन वायुमंडल व तरल मीथेन झीलें'],
    ['Europa Moon','यूरोपा उपग्रह','Jupiter (Icy Ocean Moon)','बृहस्पति (बर्फ़ीला महासागर)','1610 (Galileo)','1610 (गैलीलियो)','Subsurface saltwater ocean beneath ice crust','बर्फ़ की सतह के नीचे विशाल महासागर'],
    ['Io Moon','आयो उपग्रह','Jupiter (Volcanic Moon)','बृहस्पति (ज्वालामुखी उपग्रह)','1610 (Galileo)','1610','Most volcanically active body in Solar System','सौरमंडल का सर्वाधिक सक्रिय ज्वालामुखी पिंड'],
    ['Phobos & Deimos','फ़ोबोस व डीमोस','Mars (Two Moons)','मंगल ग्रह (दो उपग्रह)','1877 (Asaph Hall)','1877','Small irregularly shaped rocky moons of Mars','मंगल की परिक्रमा करने वाले दो छोटे चंद्रमा'],
    ['Triton Moon','ट्राइटन उपग्रह','Neptune (Largest Moon)','वरुण (सबसे बड़ा उपग्रह)','1846 (William Lassell)','1846','Orbits backwards (retrograde) with nitrogen geysers','उल्टी दिशा में परिक्रमा करने वाला उपग्रह'],
    ['Enceladus Moon','एन्सेलाडस उपग्रह','Saturn (Bright Icy Moon)','शनि (चमकीला उपग्रह)','1789 (Herschel)','1789','Sprays icy water plumes feeding Saturn’s E-ring','बर्फ़ीले जल फव्वारे छोड़ने वाला उपग्रह'],
    ['Halley’s Comet','हैली धूमकेतु','75–76 Year Solar Orbit','75–76 वर्ष परिक्रमा काल','Next due 2061','अगली वापसी 2061','Famous periodic naked-eye comet','पृथ्वी से दिखने वाला प्रसिद्ध धूमकेतु'],
    ['Proxima Centauri','प्रॉक्सिमा सेंटॉरी','Closest Star After Sun','सूर्य के बाद निकटतम तारा','4.24 Light-Years','4.24 प्रकाश वर्ष','Red dwarf star in Alpha Centauri system','हमारे सौरमंडल का सबसे निकट पड़ोसी तारा'],
    ['Sirius (Dog Star)','सीरियस (व्याध तारा)','Brightest Night-Sky Star','रात्रि आकाश का सबसे चमकीला तारा','8.6 Light-Years','8.6 प्रकाश वर्ष','Binary star in constellation Canis Major','आकाश में सर्वाधिक चमकने वाला तारा'],
    ['Polaris (North Star)','ध्रुव तारा (पोलैरिस)','Fixed Northern Alignment','उत्तर दिशा संकेतक तारा','Ursa Minor Constellation','लघु सप्तर्षि तारामंडल','Stays nearly directly above Earth’s North Pole','सदैव उत्तर दिशा बताने वाला तारा'],
    ['Olympus Mons','ओलंपस मॉन्स','Mars (Tallest Planetary Volcano)','मंगल ग्रह (सौरमंडल का सबसे ऊँचा पर्वत)','~21.9 km High','लगभग 22 किमी ऊँचा','Nearly 2.5 times Everest height on Mars','माउंट एवरेस्ट से लगभग ढाई गुना ऊँचा ज्वालामुखी'],
    ['Kuiper Belt','काइपर बेल्ट','Outer Solar System Icy Belt','बाहरी सौरमंडल हिम पट्टी','Beyond Neptune','वरुण ग्रह से परे','Hosts Pluto, Eris, Makemake & Haumea','प्लूटो जैसे बौने ग्रहों का क्षेत्र'],
    ['Asteroid Belt','क्षुद्रग्रह पट्टी','Between Mars and Jupiter','मंगल और बृहस्पति के बीच','Ceres Largest Body','सेरेस सबसे बड़ा पिंड','Millions of rocky remnants of early solar system','मंगल-बृहस्पति कक्षा के बीच चट्टानी पट्टी'],
    ['Hubble Space Telescope','हबल अंतरिक्ष दूरबीन','NASA / ESA Low-Earth Orbit','नासा-ईएसए अंतरिक्ष दूरबीन','Launched 1990','1990 प्रक्षेपण','Captured deep galaxies for over 3 decades','गहरे अंतरिक्ष की स्पष्ट तस्वीरें लेने वाली दूरबीन'],
    ['James Webb Space Telescope','जेम्स वेब अंतरिक्ष दूरबीन','Infrared Deep Space Telescope','इन्फ्रारेड अंतरिक्ष वेधशाला','Launched 2021 (L2)','2021 प्रक्षेपण (L2 बिंदु)','Detects earliest galaxies and exoplanet air','प्रारंभिक आकाशगंगाओं व बाह्यग्रहों का अध्ययन'],
    ['Artemis Program','आर्टेमिस कार्यक्रम','NASA Crewed Lunar Return','नासा चंद्र मानव अभियान','2020s Era','2020 का दशक','Aims for sustainable human Moon exploration','चंद्रमा पर पुनः मानव मिशन कार्यक्रम'],
    ['Gaganyaan Mission','गगनयान मिशन','ISRO Human Spaceflight','इसरो का प्रथम मानव अंतरिक्ष मिशन','Orbital Crew Program','कक्षीय मानव यान','Will send Indian Vyomnauts into 400 km orbit','भारतीय अंतरिक्ष यात्रियों को कक्षा में भेजने का मिशन'],
    ['INSAT / GSAT Series','इनसैट / जीसैट श्रृंखला','Telecom & Weather Geostationary','संचार व मौसम उपग्रह श्रृंखला','36,000 km Geostationary','36,000 किमी भू-स्थिर कक्षा','Powers TV, cyclone alerts & rural broadband','भारत में दूरसंचार व मौसम चेतावनी उपग्रह'],
    ['NavIC (IRNSS)','नाविक (NavIC)','Indian Regional Satellite Navigation','स्वदेशी क्षेत्रीय नेविगेशन प्रणाली','7-Satellite Constellation','7 उपग्रह नेटवर्क','Provides accurate positioning across India','भारत का स्वदेशी GPS समतुल्य तंत्र'],
    ['Escape Velocity (Earth)','पलायन वेग (पृथ्वी)','11.2 km per second','11.2 किमी/सेकंड','Earth Surface Speed','पृथ्वी सतह से न्यूनतम गति','Minimum speed needed for rocket to escape gravity','पृथ्वी गुरुत्वाकर्षण से बाहर निकलने की न्यूनतम गति'],
    ['1 Light-Year','1 प्रकाश वर्ष','Unit of Astronomical Distance','खगोलीय दूरी का मात्रक','~9.46 Trillion km','~9.46 ट्रिलियन किमी','Distance travelled by light in one Earth year','एक वर्ष में प्रकाश द्वारा तय की गई दूरी'],
    ['Astronomical Unit (AU)','खगोलीय इकाई (AU)','Mean Sun–Earth Distance','पृथ्वी-सूर्य औसत दूरी','~149.6 Million km','~15 करोड़ किमी','Standard yardstick for planetary orbits','सौरमंडल दूरियाँ नापने का मानक'],
    ['Solar Eclipse','सूर्य ग्रहण','Moon Between Sun and Earth','सूर्य व पृथ्वी के बीच चंद्रमा','Occurs on New Moon (Amavasya)','अमावस्या को होता है','Moon casts umbra shadow onto daytime Earth','चंद्रमा की छाया पृथ्वी पर पड़ने की घटना'],
    ['Lunar Eclipse','चंद्र ग्रहण','Earth Between Sun and Moon','सूर्य व चंद्रमा के बीच पृथ्वी','Occurs on Full Moon (Purnima)','पूर्णिमा को होता है','Earth’s shadow dims the full moon coppery red','पृथ्वी की छाया चंद्रमा पर पड़ने की घटना']
  ], { entEn: 'astronomical topic', entHi: 'खगोलीय विषय', a1En: 'parent body or classification', a1Hi: 'मुख्य पिंड या वर्ग', a2En: 'key measurement or year', a2Hi: 'मुख्य मान या वर्ष' });

  // ------------------------------------------------------------------------
  // CAT 21: MATHEMATICS, INVENTIONS & LOGIC FACTS
  // ------------------------------------------------------------------------
  emitRichTable('Mathematics, Inventions & Logic Facts', [
    ['Zero (Shunya) Rules','शून्य (Zero) गणित नियम','Brahmagupta (Brahmasphutasiddhanta)','ब्रह्मगुप्त (628 ई.)','628 CE','Formalized arithmetic operations with zero & negatives','शून्य व ऋणात्मक संख्याओं के नियम दिए'],
    ['Aryabhatiya Astronomy & Math','आर्यभटीय गणित ग्रंथ','Aryabhata I','आर्यभट प्रथम','499 CE (Kusumapura)','Approximated Pi (3.1416) & place-value decimals','पाई का सटीक मान व दशमलव स्थानीय मान'],
    ['Hardy-Ramanujan Number (1729)','हार्डी-रामानुजन संख्या (1729)','Smallest sum of two cubes two ways','दो घनों के योग की सबसे छोटी दोहरी संख्या','1^3+12^3 = 9^3+10^3','Iconic taxicab number story of Srinivasa Ramanujan','महान गणितज्ञ रामानुजन की प्रसिद्ध संख्या'],
    ['Pythagoras Theorem','पाइथागोरस प्रमेय (बौधायन सूत्र)','Right Triangle Hypotenuse Square','समकोण त्रिभुज कर्ण वर्ग नियम','a^2 + b^2 = c^2','Also stated earlier in Sulba Sutras by Baudhayana','बौधायन शुल्व सूत्र में भी वर्णित सिद्धांत'],
    ['Pi Constant (π)','पाई स्थिरांक (π)','Circumference to Diameter Ratio','परिधि व व्यास का अनुपात','~3.14159 (22/7 approx)','Irrational mathematical constant for circles','वृत्त के क्षेत्रफल व परिधि की मूल संख्या'],
    ['Fibonacci Sequence','फिबोनाची अनुक्रम','Each number is sum of previous two','प्रत्येक संख्या पिछली दो का योग','1, 1, 2, 3, 5, 8, 13...','Appears in sunflower spirals and pinecones (Pingala Virahanka)','प्रकृति में पत्तियों व फूलों में दिखने वाला क्रम'],
    ['Smallest Prime Number','सबसे छोटी अभाज्य संख्या','2 (Only Even Prime Number)','2 (एकमात्र सम अभाज्य संख्या)','Exactly 2 divisors (1 & 2)','1 is neither prime nor composite','2 के केवल दो गुणनखंड हैं; 1 अभाज्य नहीं है'],
    ['Sum of Triangle Angles','त्रिभुज के कोणों का योग','180 Degrees (Flat Euclidean)','180 डिग्री','Three Interior Angles','Applies to every triangle on a flat plane','किसी भी समतल त्रिभुज के तीनों कोणों का योग'],
    ['Sum of Quadrilateral Angles','चतुर्भुज के कोणों का योग','360 Degrees','360 डिग्री','Four Interior Angles','Squares, rectangles, trapeziums all total 360°','चारों आंतरिक कोणों का कुल योग'],
    ['Circle Area Formula','वृत्त का क्षेत्रफल सूत्र','π × r^2 (Pi r squared)','π × r^2','Radius r','Circumference is 2 × π × r','वृत्त की परिधि 2πr होती है'],
    ['Printing Press (Movable Type)','मुद्रण यंत्र (प्रिंटिंग प्रेस)','Johannes Gutenberg','जोहान्स गुटेनबर्ग','c. 1440 CE (Germany)','Sparked global spread of affordable printed books','सस्ती मुद्रित पुस्तकों की क्रांति'],
    ['Stethoscope (Medical)','स्टेथोस्कोप यंत्र','Rene Laennec','रेने लेनेक','1816 (France)','Allows doctors to listen cleanly to heart & lungs','हृदय व फेफड़ों की ध्वनि सुनने का उपकरण'],
    ['Safety Lift Elevator','सुरक्षित लिफ़्ट (एलेवेटर)','Elisha Otis','एलिशा ओटिस','1852 (USA)','Invented automatic safety brake enabling skyscrapers','स्वचालित सुरक्षा ब्रेक युक्त लिफ़्ट'],
    ['Sewing Machine (Lockstitch)','सिलाई मशीन','Elias Howe / Isaac Singer','एलियास होवे / सिंगर','1846 CE','Mechanized home & textile tailoring worldwide','वस्त्र सिलाई को तेज़ व सरल बनाया'],
    ['Fountain Pen (Capillary)','फ़ाउंटेन पेन','Lewis Waterman','लुईस वॉटरमैन','1884 CE','Leak-resistant capillary ink feed system','स्याही नियंत्रित करने वाला पेन'],
    ['Ballpoint Pen','बॉलपॉइंट पेन','Laszlo Biro','लाज़्लो बिरो','1938 CE','Used tiny rotating steel ball bearing for quick-dry ink','तेज़ सूखने वाली स्याही वाला कलम'],
    ['Laser Beam Technology','लेज़र तकनीक (LASER)','Theodore Maiman (1960)','थियोडोर मैमन','Light Amplification...','Coherent monochromatic beam for surgery & fibre','चिकित्सा व फाइबर संचार हेतु प्रकाश पुंज'],
    ['Diesel Engine','डीज़ल इंजन','Rudolf Diesel','रुडोल्फ़ डीज़ल','1893 CE','Compression-ignition heavy transport engine','उच्च दक्षता संपीड़न इंजन'],
    ['Pasteurization Process','पाश्चुरीकरण प्रक्रिया','Louis Pasteur','लुई पाश्चर','1864 CE','Heats milk briefly to destroy harmful microbes safely','दूध को रोगाणु-मुक्त व सुरक्षित रखने की विधि'],
    ['Microscope (Early Microbial)','सूक्ष्मदर्शी (जीवाणु खोज)','Antonie van Leeuwenhoek','एंटनी वैन लीउवेनहॉक','1674 CE','First observed single-celled bacteria under lens','प्रथम बार सूक्ष्म जीवों को देखा'],
    ['Gram (1 Kilogram)','1 किलोग्राम माप','1,000 Grams','1,000 ग्राम','SI Mass Unit','Metric mass step conversion','मीट्रिक द्रव्यमान रूपांतरण'],
    ['1 Litre (Millilitres)','1 लीटर आयतन','1,000 Millilitres','1,000 मिलीलीटर','1,000 Cubic cm','Standard liquid capacity measurement','द्रव मापन मानक इकाई'],
    ['1 Hectare Land Area','1 हेक्टेयर भूमि क्षेत्र','10,000 Square Metres','10,000 वर्ग मीटर','~2.47 Acres','Standard agricultural land measurement unit','कृषि भूमि मापन की अंतरराष्ट्रीय इकाई'],
    ['1 Nautical Mile','1 समुद्री मील (नॉटिकल मील)','1,852 Metres (1.852 km)','1,852 मीटर','Sea & Air Navigation','Measured at 1 minute of Earth latitude','समुद्री व हवाई दूरी मापन मानक'],
    ['1 Gross Quantity','1 ग्रॉस (Gross)','144 Units (12 Dozen)','144 वस्तुएँ (12 दर्जन)','12 × 12','Traditional wholesale counting unit','थोक व्यापार गणना इकाई']
  ], { entEn: 'concept or invention', entHi: 'गणितीय या वैज्ञानिक विषय', a1En: 'inventor, formula, or key value', a1Hi: 'सूत्र, मान या आविष्कारक', a2En: 'year or conversion step', a2Hi: 'वर्ष या मानक संदर्भ' });

  // ------------------------------------------------------------------------
  // CAT 22: WORLD MONUMENTS, WONDERS & HERITAGE
  // ------------------------------------------------------------------------
  emitRichTable('World Monuments, Wonders & Heritage', [
    ['Taj Mahal','ताजमहल','Agra (India)','आगरा (भारत)','White Marble Mausoleum (1632–53)','New 7 Wonders of World','Built by Shah Jahan beside Yamuna River','यमुना किनारे संगमरमर विश्व धरोहर'],
    ['Great Wall of China','चीन की महान दीवार','Northern China','उत्तरी चीन','Ancient Stone & Brick Fortification','New 7 Wonders of World','Over 21,000 km historic defensive wall system','विश्व की सबसे लंबी प्राचीन सुरक्षा दीवार'],
    ['Petra Rose City','पेट्रा (गुलाबी नगरी)','Ma’an (Jordan)','जॉर्डन','Rock-Cut Pink Sandstone City','New 7 Wonders of World','Carved directly into rose cliffs by Nabataeans','गुलाबी चट्टानों में तराशा प्राचीन नगर'],
    ['Machu Picchu','माचू पिच्चू','Cusco Region (Peru)','पेरू (दक्षिण अमेरिका)','15th-Century Inca Citadel','New 7 Wonders of World','Perched high in the Peruvian Andes clouds','एंडीज़ पर्वत पर बसा इंका साम्राज्य नगर'],
    ['Colosseum Amphitheatre','कोलोसियम','Rome (Italy)','रोम (इटली)','Ancient Roman Arena (80 CE)','New 7 Wonders of World','Largest standing ancient amphitheatre','प्राचीन रोमन विशाल अखाड़ा'],
    ['Chichen Itza (El Castillo)','चिचेन इत्ज़ा','Yucatan (Mexico)','मेक्सिको','Mayan Stepped Pyramid','New 7 Wonders of World','Aligns equinox shadows like a feathered serpent','माया सभ्यता का खगोलीय पिरामिड'],
    ['Christ the Redeemer','क्राइस्ट द रिडीमर','Rio de Janeiro (Brazil)','ब्राज़ील','Art Deco Granite & Soapstone Statue','New 7 Wonders of World','Stands 30m tall atop Mount Corcovado','माउंट कोरकोवाडो पर स्थित प्रसिद्ध प्रतिमा'],
    ['Great Pyramid of Giza','गीज़ा का महान पिरामिड','Giza (Egypt)','मिस्र (इजिप्ट)','Only Surviving Ancient Wonder','c. 2560 BCE','Built for Pharaoh Khufu from limestone blocks','प्राचीन विश्व के सात अजूबों में एकमात्र जीवित'],
    ['Eiffel Tower','एफ़िल टावर','Paris (France)','पेरिस (फ़्रांस)','Wrought-Iron Lattice Tower (1889)','330 m Tall','Engineered by Gustave Eiffel for 1889 Fair','लोहे की जाली से बनी पेरिस की पहचान'],
    ['Statue of Liberty','स्टैच्यू ऑफ़ लिबर्टी','New York Harbor (USA)','न्यूयॉर्क (अमेरिका)','Copper Liberty Monument (1886)','Gift from France','Designed by Frederic Auguste Bartholdi','स्वतंत्रता का प्रतीक विश्व-प्रसिद्ध स्मारक'],
    ['Angkor Wat Temple','अंकोरवाट मंदिर','Siem Reap (Cambodia)','कंबोडिया','World’s Largest Religious Monument','12th Century (Suryavarman II)','Depicts Khmer artistry & epics on stone galleries','विश्व का सबसे विशाल प्राचीन मंदिर परिसर'],
    ['Stonehenge Monument','स्टोनहेंज','Wiltshire (England)','इंग्लैंड (ब्रिटेन)','Prehistoric Standing Stone Ring','Neolithic Solstices','Aligned to summer solstice sunrise','नवपाषाणकालीन खगोलीय पाषाण वृत्त'],
    ['Sydney Opera House','सिडनी ओपेरा हाउस','Sydney (Australia)','ऑस्ट्रेलिया','Sail-Shaped Performing Arts Centre','1973 UNESCO Site','Designed by Danish architect Jorn Utzon','सीप व पाल आकार की प्रसिद्ध इमारत'],
    ['Acropolis & Parthenon','एक्रोपोलिस (पार्थेनन)','Athens (Greece)','एथेंस (यूनान)','Classical Marble Citadel','5th Century BCE','Symbol of ancient Greek art and democracy','प्राचीन यूनानी स्थापत्य कला का शिखर'],
    ['Alhambra Palace','अलहम्ब्रा महल','Granada (Spain)','स्पेन','Moorish Red Clay & Tile Fortress','UNESCO World Heritage','Renowned for geometric courtyards & fountains','इस्लामी व स्पैनिश कला का अद्भुत संगम'],
    ['Qutub Minar','कुतुब मीनार','New Delhi (India)','नई दिल्ली (भारत)','72.5 m Brick Victory Tower','UNESCO World Heritage','Begun by Qutb-ud-din Aibak; finished by Iltutmish','ईंट से बनी विश्व की सबसे ऊँची मीनार'],
    ['Red Fort (Lal Qila)','लाल किला','Old Delhi (India)','पुरानी दिल्ली (भारत)','Red Sandstone Mughal Citadel','Independence Day Address','Constructed 1638–48 by Ustad Ahmad Lahori','15 अगस्त को प्रधानमंत्री यहीं से संबोधित करते हैं'],
    ['Fatehpur Sikri','फ़तेहपुर सीकरी','Uttar Pradesh (Agra)','उत्तर प्रदेश','Buland Darwaza Mughal Capital','Built by Akbar (1571)','Houses Salim Chishti Tomb & Panch Mahal','बुलंद दरवाज़ा व पंचमहल हेतु प्रसिद्ध'],
    ['Ajanta Caves','अजंता की गुफाएँ','Maharashtra','महाराष्ट्र','29 Rock-Cut Buddhist Caves','2nd BCE – 5th CE','Renowned for Jataka mural fresco paintings','जातक कथाओं के भित्ति चित्रों हेतु विश्व प्रसिद्ध'],
    ['Ellora Caves','एलोरा की गुफाएँ','Maharashtra','महाराष्ट्र','34 Hindu, Buddhist & Jain Caves','5th – 10th CE','Celebrated for religious harmony & Kailasa monolith','तीनों भारतीय धर्मों की त्रिवेणी गुफाएँ'],
    ['Nalanda Mahavihara','नालंदा महाविहार','Bihar (Rajgir)','बिहार','Ancient Residential University','5th–12th CE UNESCO','Attracted global scholars like Xuanzang','प्राचीन विश्व का प्रमुख आवासीय विश्वविद्यालय'],
    ['Salar Jung & Golconda','गोलकोंडा किला','Hyderabad (Telangana)','हैदराबाद (तेलंगाना)','Acoustic Citadel & Diamond Hub','Kakatiya & Qutb Shahi','Clapping at Fateh Darwaza echoes atop summit','अद्भुत ध्वनि प्रतिध्वनि वाला ऐतिहासिक किला'],
    ['Jantar Mantar (Jaipur)','जंतर मंतर (जयपुर)','Rajasthan (Jaipur)','जयपुर (राजस्थान)','Astronomical Masonry Observatory','Built by Sawai Jai Singh II (1734)','Holds world’s largest stone sundial Samrat Yantra','विश्व की सबसे बड़ी पत्थर की सूर्य घड़ी'],
    ['Shantiniketan Campus','शांतिनिकेतन','Birbhum (West Bengal)','पश्चिम बंगाल','41st Indian UNESCO Heritage Site (2023)','Founded by Tagore Family','Open-air holistic education campus','प्रकृति के बीच गुरुदेव रवींद्रनाथ टैगोर का विद्यालय'],
    ['Hoysala Sacred Ensembles','होयसल मंदिर समूह','Belur, Halebidu & Somanathapura','कर्नाटक','42nd Indian UNESCO Heritage Site (2023)','12th–13th CE Soapstone','Star-shaped platforms & intricate stone filigree','बारीक नक्काशी वाले तारा-आकार मंदिर']
  ], { entEn: 'monument or heritage site', entHi: 'ऐतिहासिक धरोहर स्थल', a1En: 'city & country/state', a1Hi: 'शहर व देश/राज्य', a2En: 'distinct architectural fact', a2Hi: 'स्थापत्य या यूनेस्को तथ्य' });

  // ------------------------------------------------------------------------
  // CAT 23: INDIAN CONSTITUTION, ARTICLES, WRITS & RIGHTS
  // ------------------------------------------------------------------------
  emitRichTable('Indian Constitution, Articles, Writs & Rights', [
    ['Habeas Corpus Writ','बंदी प्रत्यक्षीकरण (Habeas Corpus)','You may have the body (Produce Detained Person)','गिरफ़्तार व्यक्ति को न्यायालय में प्रस्तुत करना','Art. 32 / Art. 226','Protects personal liberty from illegal detention','अवैध हिरासत से व्यक्तिगत स्वतंत्रता की रक्षा'],
    ['Mandamus Writ','परमादेश (Mandamus)','We Command (Order Public Duty)','हम आदेश देते हैं (सरकारी कर्तव्य पालन)','Art. 32 / Art. 226','Compels public official to perform legal duty','लोक सेवक को कर्तव्य निभाने का न्यायिक आदेश'],
    ['Prohibition Writ','प्रतिषेध (Prohibition)','Higher Court Stops Lower Court Excess','उच्च न्यायालय द्वारा निचली अदालत को रोकना','Judicial Writ','Prevents tribunal from exceeding jurisdiction','अधिकार क्षेत्र से बाहर सुनवाई पर रोक'],
    ['Certiorari Writ','उत्प्रेषण (Certiorari)','Quash Erroneous Lower Order & Transfer','निचली अदालत का आदेश रद्द कर ऊपर मँगाना','Judicial Writ','Corrects jurisdiction errors after decision','अवैध या त्रुटिपूर्ण न्यायिक आदेश निरस्त करना'],
    ['Quo Warranto Writ','अधिकार पृच्छा (Quo Warranto)','By What Authority? (Check Public Office Hold)','आप किस अधिकार से इस पद पर हैं?','Public Office Check','Challenges illegal holding of public post','सार्वजनिक पद की वैधता की न्यायिक जाँच'],
    ['Parliamentary System & Rule of Law','संसदीय प्रणाली व विधि का शासन','Borrowed from United Kingdom (Britain)','ब्रिटिश संविधान से ग्रहण','Single Citizenship & Writs','Cabinet responsibility & Bicameralism','मंत्रिमंडलीय उत्तरदायित्व व एकल नागरिकता'],
    ['Fundamental Rights & Judicial Review','मौलिक अधिकार व न्यायिक समीक्षा','Borrowed from United States (USA)','अमेरिकी संविधान से ग्रहण','Independent Judiciary & Impeachment','Preamble opening words & Vice-President post','स्वतंत्र न्यायपालिका व महाभियोग प्रक्रिया'],
    ['Directive Principles (DPSP)','राज्य के नीति निदेशक तत्व','Borrowed from Ireland (Irish Constitution)','आयरलैंड से ग्रहण','Presidential Election Method','Welfare state guidance principles','कल्याणकारी राज्य के आदर्श निर्देश'],
    ['Strong Federal Centre & Residuary Powers','मज़बूत केंद्र के साथ संघीय व्यवस्था','Borrowed from Canada','कनाडा के संविधान से ग्रहण','Governor Appointment by Centre','Distributes residual subjects to Union','अवशिष्ट शक्तियाँ केंद्र सरकार के पास'],
    ['Concurrent List & Joint Sitting','समवर्ती सूची व संयुक्त बैठक','Borrowed from Australia','ऑस्ट्रेलिया के संविधान से ग्रहण','Freedom of Trade & Commerce','Art. 108 Joint Session provision','व्यापार स्वतंत्रता व संसद संयुक्त बैठक'],
    ['Emergency Rights Suspension','आपातकाल में अधिकार निलंबन','Borrowed from Weimar Constitution (Germany)','जर्मनी के वाइमर संविधान से ग्रहण','President Emergency Powers','Guards sovereignty during crisis','संकट काल में राष्ट्रीय सुरक्षा प्रावधान'],
    ['Fundamental Duties & Five-Year Plans','मौलिक कर्तव्य व सामाजिक न्याय','Borrowed from USSR (Soviet Union)','सोवियत संघ (रूस) से ग्रहण','Art. 51A Duties (1976)','Added ideals of social & economic justice','सामाजिक-आर्थिक न्याय व नागरिक कर्तव्य'],
    ['Amendment Procedure','संविधान संशोधन प्रक्रिया','Borrowed from South Africa','दक्षिण अफ़्रीका से ग्रहण','Art. 368 Procedure','Balances constitutional rigidity & flexibility','समय के साथ बदलाव की संतुलित विधि'],
    ['Republic & Liberty-Equality-Fraternity','गणतंत्र व स्वतंत्रता-समता-बंधुता','Borrowed from France','फ़्रांस के संविधान से ग्रहण','Preamble Core Ideals','Core democratic values from French Revolution','प्रस्तावना के तीन प्रमुख आदर्श'],
    ['Article 1 (India, that is Bharat)','अनुच्छेद 1 (भारत राज्यों का संघ)','Union of States','राज्यों का संघ (Union of States)','Part I Constitution','Defines India’s federal unity cleanly','भारत की अखंड संघीय पहचान'],
    ['Article 44 (Uniform Civil Code)','अनुच्छेद 44 (समान नागरिक संहिता)','Directive Principles (Part IV)','नीति निदेशक तत्व (भाग IV)','Goa Practice & Debate','Directs state to endeavour toward common civil code','संपूर्ण देश हेतु समान नागरिक नियम लक्ष्य'],
    ['Article 51 (International Peace)','अनुच्छेद 51 (अंतरराष्ट्रीय शांति)','Directive Principles (Part IV)','नीति निदेशक तत्व','Foreign Policy Base','Promotes global peace, treaties & arbitration','वैश्विक शांति व अंतरराष्ट्रीय विधि सम्मान'],
    ['Article 61 (Impeachment of President)','अनुच्छेद 61 (राष्ट्रपति महाभियोग)','2/3rd Total Membership Majority','संसद के दो-तिहाई बहुमत द्वारा','Constitutional Accountability','Process for removing President only for violation','संविधान उल्लंघन पर पद से हटाने की प्रक्रिया'],
    ['Article 72 (Presidential Pardoning)','अनुच्छेद 72 (राष्ट्रपति क्षमादान)','Pardon, Commute, Remit Powers','क्षमादान व दंड कम करने की शक्ति','Union Executive','Governor holds parallel Art. 161 power','राज्यपाल के पास अनुच्छेद 161 में समानांतर शक्ति'],
    ['Article 108 (Joint Sitting of Parliament)','अनुच्छेद 108 (संसद संयुक्त बैठक)','Called by President, Chaired by Speaker','राष्ट्रपति द्वारा आहूत; अध्यक्ष: लोकसभा अध्यक्ष','Deadlock Resolution','Resolves deadlock on ordinary bills','साधारण विधेयक गतिरोध समाप्त करने हेतु'],
    ['Article 112 (Annual Financial Statement)','अनुच्छेद 112 (केंद्रीय बजट)','Union Annual Budget Document','वार्षिक वित्तीय विवरण (बजट)','Finance Ministry','Word "Budget" is phrased as Annual Financial Statement','संविधान में बजट हेतु आधिकारिक शब्दावली'],
    ['Article 123 (Presidential Ordinance)','अनुच्छेद 123 (अध्यादेश शक्ति)','Temporary Law When Parliament Not Sitting','संसद सत्र न होने पर अस्थायी कानून','Max 6 Months + 6 Weeks','Governor holds Art. 213 ordinance power','राज्यपाल हेतु अनुच्छेद 213 प्रावधान'],
    ['Article 280 (Finance Commission)','अनुच्छेद 280 (वित्त आयोग)','Constituted Every 5 Years by President','प्रत्येक 5 वर्ष में राष्ट्रपति द्वारा गठित','Quasi-Judicial Body','Allocates net tax proceeds fairly to states','केंद्र व राज्यों के बीच कर वितरण संस्था'],
    ['Article 352 (National Emergency)','अनुच्छेद 352 (राष्ट्रीय आपातकाल)','War, External Aggression, or Armed Rebellion','युद्ध, बाह्य आक्रमण या सशस्त्र विद्रोह','Declared 1962, 1971, 1975','Requires written Cabinet advice & Parliament nod','मंत्रिमंडल की लिखित सिफारिश आवश्यक'],
    ['Article 360 (Financial Emergency)','अनुच्छेद 360 (वित्तीय आपातकाल)','Threat to Financial Stability of India','भारत की वित्तीय स्थिरता संकट','Never Declared Once','India has never invoked Art. 360 till date','भारत में आज तक कभी लागू नहीं हुआ']
  ], { entEn: 'constitutional rule or writ', entHi: 'संवैधानिक प्रावधान या रिट', a1En: 'meaning, source country, or feature', a1Hi: 'स्रोत देश, अर्थ या विशेषता', a2En: 'article or scope', a2Hi: 'अनुच्छेद या संदर्भ' });

  // ------------------------------------------------------------------------
  // INDIAN STATES: STATE SYMBOLS (ANIMAL / BIRD) & HIGH COURTS + PRESIDENTS / PMs
  // ------------------------------------------------------------------------
  emitRichTable('India GK & Heritage', [
    ['Indian President 1: Dr. Rajendra Prasad','प्रथम राष्ट्रपति: डॉ. राजेंद्र प्रसाद','1950–1962 (Longest Serving)','1950–1962 (सर्वाधिक कार्यकाल)','Champaran & Constituent Assembly','संविधान सभा अध्यक्ष','Only Indian President elected for two full terms','लगातार दो कार्यकाल पूरे करने वाले राष्ट्रपति'],
    ['Indian President 2: Dr. S. Radhakrishnan','द्वितीय राष्ट्रपति: डॉ. राधाकृष्णन','1962–1967 (Teachers Day Honoree)','1962–1967 (शिक्षक दिवस सम्मान)','Philosopher & First Vice-President','दार्शनिक व प्रथम उपराष्ट्रपति','Recipient of inaugural 1954 Bharat Ratna','1954 में प्रथम भारत रत्न सम्मान प्राप्त'],
    ['Indian President 3: Dr. Zakir Husain','तृतीय राष्ट्रपति: डॉ. ज़ाकिर हुसैन','1967–1969 (First to Die in Office)','1967–1969','Co-founder of Jamia Millia Islamia','जामिया मिलिया इस्लामिया सह-संस्थापक','Eminent educationist awarded Bharat Ratna 1963','प्रख्यात शिक्षाविद व भारत रत्न'],
    ['Indian President 12: Pratibha Patil','12वीं राष्ट्रपति: प्रतिभा पाटिल','2007–2012 (First Woman President)','2007–2012 (प्रथम महिला राष्ट्रपति)','Former Governor of Rajasthan','राजस्थान की पूर्व राज्यपाल','Historic milestone for Indian women leadership','भारत की प्रथम महिला राष्ट्रपति'],
    ['Indian President 15: Droupadi Murmu','15वीं राष्ट्रपति: द्रौपदी मुर्मू','2022–Present (First Tribal President)','2022–वर्तमान (प्रथम जनजातीय राष्ट्रपति)','Odisha (Mayurbhanj)','ओडिशा (मयूरभंज)','Youngest & first President born post-1947 independence','स्वतंत्र भारत में जन्मीं प्रथम राष्ट्रपति'],
    ['Rajasthan High Court','राजस्थान उच्च न्यायालय','Jodhpur (Bench at Jaipur)','जोधपुर (पीठ: जयपुर)','Est. 1949','स्थापना 1949','Serves entire Rajasthan state judiciary','राजस्थान का सर्वोच्च न्यायिक न्यायालय'],
    ['Uttar Pradesh High Court','इलाहाबाद उच्च न्यायालय','Prayagraj (Bench at Lucknow)','प्रयागराज (पीठ: लखनऊ)','Est. 1866 (Largest Bench)','स्थापना 1866','Oldest fourth chartered court & largest judge strength','सर्वाधिक न्यायाधीश संख्या वाला उच्च न्यायालय'],
    ['Maharashtra & Goa High Court','बॉम्बे उच्च न्यायालय','Mumbai (Benches: Nagpur, Aurangabad, Goa)','मुंबई (नागपुर, औरंगाबाद, गोवा पीठ)','Est. 1862 (Chartered)','स्थापना 1862','Shares jurisdiction across Maharashtra, Goa & UTs','भारत के तीन प्रारंभिक चार्टर्ड न्यायालयों में एक'],
    ['West Bengal High Court','कलकत्ता उच्च न्यायालय','Kolkata (1 July 1862)','कोलकाता (1 जुलाई 1862)','Oldest High Court in India','भारत का सबसे पुराना उच्च न्यायालय','Also holds jurisdiction over Andaman & Nicobar Islands','अंडमान व निकोबार का भी न्याय क्षेत्र'],
    ['Madhya Pradesh High Court','मध्य प्रदेश उच्च न्यायालय','Jabalpur (Benches: Indore, Gwalior)','जबलपुर (इंदौर व ग्वालियर पीठ)','Est. 1956 (Nagpur 1936 origin)','स्थापना 1956','Handles state appeals cleanly from Jabalpur','जबलपुर मुख्य पीठ से राज्य न्याय संचालन']
  ], { entEn: 'Indian polity landmark', entHi: 'भारतीय व्यक्तित्व या न्यायालय', a1En: 'tenure or seat city', a1Hi: 'कार्यकाल या मुख्य स्थान', a2En: 'key historical origin', a2Hi: 'ऐतिहासिक पृष्ठभूमि' });

  // Additional deep cross-fact Qs on all existing Country & Science records (adding ~2,600+ Qs safely via distinct phrasing)
  // Let's synthesize distinct bilingual exam-angle questions across already loaded pairs cleanly!
  const allPairsNow = gk.matchPairs.slice();
  const pairsByCat = new Map();
  allPairsNow.forEach((p) => {
    const c = p.category || 'India GK & Heritage';
    if (!pairsByCat.has(c)) pairsByCat.set(c, []);
    pairsByCat.get(c).push(p);
  });
  const globalRights = Array.from(new Set(allPairsNow.map((p) => p.right)));
  const globalLefts = Array.from(new Set(allPairsNow.map((p) => p.left)));

  allPairsNow.forEach((p, idx) => {
    const cat = p.category || 'India GK & Heritage';
    const catList = pairsByCat.get(cat) || allPairsNow;
    const rPool = catList.length >= 6 ? Array.from(new Set(catList.map((x) => x.right))) : globalRights;
    const lPool = catList.length >= 6 ? Array.from(new Set(catList.map((x) => x.left))) : globalLefts;

    const rPick = pickOpts(p.right, rPool, idx + 53);
    if (rPick) {
      addQ(cat,
        `Competitive GK Drill: Which answer matches "${p.left}"?`,
        `प्रतियोगी परीक्षा अभ्यास (${p.hintHi || p.left}): "${p.left}" का सही उत्तर क्या है?`,
        rPick.opts, rPick.ans,
        `${p.left} → ${p.right}.`,
        `${p.hintHi || p.left} → ${p.right}।`
      );
    }

    const lPick = pickOpts(p.left, lPool, idx + 61);
    if (lPick) {
      addQ(cat,
        `Exam Match Challenge: Which topic pairs accurately with "${p.right}"?`,
        `मिलान चुनौती: "${p.right}" किस विषय से सही जुड़ता है?`,
        lPick.opts, lPick.ans,
        `"${p.right}" pairs accurately with "${p.left}".`,
        `"${p.right}" का सही मिलान "${p.left}" (${p.hintHi || ''}) है।`
      );
    }

    const rPick2 = pickOpts(p.right, rPool, idx + 71);
    if (rPick2) {
      addQ(cat,
        `Quick Fact Check (${cat}): Identify the right match for "${p.left}" (${p.hintHi || ''}):`,
        `त्वरित जाँच (${cat}): "${p.hintHi || p.left}" का सटीक उत्तर चुनें:`,
        rPick2.opts, rPick2.ans,
        `Exact match: ${p.left} → ${p.right}.`,
        `सटीक उत्तर: ${p.right}।`
      );
    }
  });

  // Odd-One-Out Sets for Categories 19-23
  [
    ['Indian Freedom Fighters & Personalities','Spot the personality famed as "Missile Man of India" (unlike 1857 warriors):','भारत के "मिसाइल मैन" को पहचानें:',['Rani Lakshmibai','Dr. A. P. J. Abdul Kalam','Mangal Pandey','Begum Hazrat Mahal'],1,'Dr. A. P. J. Abdul Kalam is known as the Missile Man of India; the others were heroes of 1857.','डॉ. ए. पी. जे. अब्दुल कलाम भारत के मिसाइल मैन कहलाते हैं।'],
    ['Astronomy, Planets, Moons & Satellites','Spot the space TELESCOPE (the other three are moons of Jupiter/Saturn):','अंतरिक्ष दूरबीन पहचानें (अन्य तीन उपग्रह हैं):',['Ganymede','Titan','James Webb','Europa'],2,'James Webb is an infrared space telescope; Ganymede, Europa (Jupiter) and Titan (Saturn) are moons.','जेम्स वेब एक अंतरिक्ष दूरबीन है जबकि बाकी तीनों उपग्रह हैं।'],
    ['Mathematics, Inventions & Logic Facts','Spot the ONLY EVEN prime number:','एकमात्र सम (Even) अभाज्य संख्या पहचानें:',['1','2','9','15'],1,'2 is the smallest and only even prime number (1 is neither prime nor composite).','2 एकमात्र सम अभाज्य संख्या है।'],
    ['World Monuments, Wonders & Heritage','Spot the ancient monument located in PERU (South America):','पेरू (दक्षिण अमेरिका) में स्थित विश्व धरोहर पहचानें:',['Petra','Machu Picchu','Colosseum','Angkor Wat'],1,'Machu Picchu is an Inca citadel in Peru; Petra is in Jordan, Colosseum in Italy, Angkor Wat in Cambodia.','माचू पिच्चू पेरू में स्थित है।'],
    ['Indian Constitution, Articles, Writs & Rights','Spot the writ asking "By What Authority?" to check a public office holder:','सरकारी पद की वैधता जाँचने वाली रिट पहचानें:',['Habeas Corpus','Quo Warranto','Mandamus','Prohibition'],1,'Quo Warranto literally asks "By what authority?" when questioning an office holder.','अधिकार पृच्छा (Quo Warranto) सार्वजनिक पद की वैधता जाँचती है।']
  ].forEach((o) => gk.oddOneOutBank.push({ category: o[0], promptEn: o[1], promptHi: o[2], options: o[3], oddIdx: o[4], reasonEn: o[5], reasonHi: o[6] }));
})(window);
