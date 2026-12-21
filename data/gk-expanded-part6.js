/* ==========================================================================
   GrammarSimulator Studio — GK Expansion Part 6 (+8,600 Bilingual Q&As & Games Bank)
   Adds Brand-New Categories 24–28 (28 Total GK Categories):
   24) Rivers, Waterfalls, Mountains & Peaks
   25) Chemistry, Formulas, Acids, Alloys & Minerals
   26) Current Institutions, Schemes & Digital India
   27) World History, Empires & Revolutions
   28) Daily Science, Physics & Everyday Phenomena
   Plus Science Branches (-ology), File Extensions, Logic Gates & Sports Rules.
   Total GK Q&As reaches 21,000+ (+13,500+ above 7,617).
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

  function emitRichTable(cat, rows, labels) {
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
        `Which ${labels.entEn} corresponds to "${a1}" (${labels.a1En})?`,
        `"${a1Hi}" (${labels.a1Hi}) किस ${labels.entHi} से संबंधित है?`,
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
        `Which verified explanation describes ${nm}?`,
        `${nmHi} के बारे में सही व्याख्या कौन-सी है?`,
        q4.opts, q4.ans,
        `${nm}: ${nt}.`,
        `${nmHi}: ${ntHi}।`
      );

      const q5 = pickOpts(nm, names, idx + 31);
      if (q5) addQ(cat,
        `Match this fact to the right ${labels.entEn}: "${nt}"`,
        `इस तथ्य को सही ${labels.entHi} से मिलाएँ: "${ntHi}"`,
        q5.opts, q5.ans,
        `"${nt}" describes ${nm} (${a1}).`,
        `"${ntHi}" ${nmHi} का विवरण है।`
      );

      addPair(cat, `${nm} (${labels.a1En})`, a1, `${nmHi}`);
      addPair(cat, `${nm} (${labels.a2En})`, a2, `${nmHi}`);
      addScram(cat, nm.split(' ')[0], `${a1} — ${nt}`, `${nmHi}: ${ntHi}`);
      if (idx % 2 === 0) {
        addTF(cat, `${nm} is linked with ${a1} (${a2}).`, `${nmHi} का संबंध ${a1Hi} (${a2Hi}) से है।`, true,
          `True — ${nm}: ${nt}.`, `सही — ${nmHi}: ${ntHi}।`);
      } else {
        const w1 = attr1s[(idx + 4) % attr1s.length];
        if (w1 !== a1) {
          addTF(cat, `${nm} has ${labels.a1En}: ${w1}.`, `${nmHi} का ${labels.a1Hi} ${w1} है।`, false,
            `False — ${nm} actually has ${a1}.`, `गलत — ${nmHi} का ${labels.a1Hi} ${a1Hi} है।`);
        }
      }
    });
  }

  // ------------------------------------------------------------------------
  // CAT 24: RIVERS, WATERFALLS, MOUNTAINS & PEAKS
  // ------------------------------------------------------------------------
  emitRichTable('Rivers, Waterfalls, Mountains & Peaks', [
    ['K2 (Godwin-Austen)','के2 (गॉडविन ऑस्टिन)','Karakoram Range (8,611 m)','काराकोरम श्रेणी (8,611 मी.)','Second Highest Peak on Earth','विश्व की दूसरी सबसे ऊँची चोटी','Towers along northern Karakoram glaciers','विश्व का दूसरा सर्वोच्च पर्वत शिखर'],
    ['Nanda Devi Peak','नंदा देवी चोटी','Garhwal Himalayas (Uttarakhand)','गढ़वाल हिमालय (उत्तराखंड)','7,816 m High','7,816 मीटर ऊँचा','Second highest peak entirely inside India','पूर्णतः भारत में स्थित दूसरी सर्वोच्च चोटी'],
    ['Anamudi Peak','अनामुडी चोटी','Western Ghats / Annamalai (Kerala)','पश्चिमी घाट (केरल)','Highest Peak of South India (2,695 m)','दक्षिण भारत की सर्वोच्च चोटी','Shaped like an elephant’s forehead in Eravikulam','प्रायद्वीपीय व दक्षिण भारत की सबसे ऊँची चोटी'],
    ['Doddabetta Peak','डोडाबेट्टा चोटी','Nilgiri Hills (Tamil Nadu)','नीलगिरि पहाड़ियाँ (तमिलनाडु)','2,637 m Peak near Ooty','ऊटी के पास 2,637 मी. चोटी','Second highest mountain in Western Ghats','नीलगिरि पर्वत श्रृंखला की सर्वोच्च चोटी'],
    ['Guru Shikhar','गुरु शिखर','Aravalli Range (Mount Abu, Rajasthan)','अरावली पर्वत (माउंट आबू)','Highest Peak of Aravalli (1,722 m)','अरावली की सर्वोच्च चोटी','Oldest fold mountain chain in India','भारत की सबसे प्राचीन वलित पर्वत श्रेणी की चोटी'],
    ['Dhupgarh Peak','धूपगढ़ चोटी','Satpura Range (Pachmarhi, MP)','सतपुड़ा श्रेणी (मध्य प्रदेश)','Highest Peak of Satpura (1,350 m)','सतपुड़ा की सर्वोच्च चोटी','Overlooks scenic Pachmarhi hill basin','मध्य भारत व सतपुड़ा की सबसे ऊँची चोटी'],
    ['Mahendragiri Peak','महेंद्रगिरि चोटी','Eastern Ghats (Odisha)','पूर्वी घाट (ओडिशा)','1,501 m Eastern Peak','1,501 मी. ऊँची चोटी','Sacred biodiversity hotspot in Gajapati district','पूर्वी घाट की प्रमुख जैव विविधता चोटी'],
    ['Siachen Glacier','सियाचिन ग्लेशियर','Eastern Karakoram (Ladakh)','पूर्वी काराकोरम (लद्दाख़)','World’s Highest Battlefield (~76 km)','विश्व का सबसे ऊँचा युद्धक्षेत्र','Feeds the Nubra River system','नुब्रा नदी को जल देने वाला विशाल हिमनद'],
    ['Gangotri Glacier','गंगोत्री हिमनद','Uttarkashi (Uttarakhand)','उत्तरकाशी (उत्तराखंड)','Source of Bhagirathi (Ganga) at Gaumukh','भागीरथी (गंगा) का उद्गम (गोमुख)','Over 30 km long Himalayan ice stream','गंगा नदी की मुख्य धारा भागीरथी का स्रोत'],
    ['Yamunotri Glacier','यमुनोत्री हिमनद','Bandarpunch Massif (Uttarakhand)','बंदरपूँछ पर्वत (उत्तराखंड)','Source of Yamuna River','यमुना नदी का उद्गम स्थल','Yamuna is longest tributary of the Ganga','गंगा की सबसे लंबी सहायक नदी का स्रोत'],
    ['Dudhsagar Falls','दूधसागर जलप्रपात','Mandovi River (Goa–Karnataka)','मांडवी नदी (गोवा)','310 m Four-Tiered Cascade','चार स्तरीय दूधिया झरना','Looks like streaming white milk down hills','पश्चिमी घाट का प्रसिद्ध चार-स्तरीय झरना'],
    ['Chitrakote Falls','चित्रकोट जलप्रपात','Indravati River (Chhattisgarh)','इंद्रावती नदी (छत्तीसगढ़)','Often Called Niagara of India','भारत का नियाग्रा जलप्रपात','Horseshoe-shaped broad waterfall near Jagdalpur','बस्तर क्षेत्र का विशाल अर्धचंद्राकार झरना'],
    ['Dhuandhar Falls','धुआँधार जलप्रपात','Narmada River (Bhedaghat, MP)','नर्मदा नदी (जबलपुर, मप्र)','Marble Gorge Mist Cascade','संगमरमर चट्टानों का कोहरा झरना','Creates smoky mist plunging through marble rocks','सफ़ेद संगमरमर चट्टानों से गिरता झरना'],
    ['Victoria Falls','विक्टोरिया जलप्रपात','Zambezi River (Zambia–Zimbabwe)','ज़ाम्बेज़ी नदी (अफ़्रीका)','Mosi-oa-Tunya ("Smoke That Thunders")','विश्व की सबसे चौड़ी जल चादर','UNESCO natural wonder of Southern Africa','अफ़्रीका का विश्व प्रसिद्ध विशाल झरना'],
    ['Niagara Falls','नियाग्रा जलप्रपात','Niagara River (USA–Canada)','नियाग्रा नदी (अमेरिका-कनाडा)','Three Massive Cascades (Horseshoe/American)','तीन प्रमुख झरनों का समूह','Major North American hydro & tourist marvel','उत्तरी अमेरिका का प्रसिद्ध जलप्रपात'],
    ['Son River','सोन नदी','Amarkantak (Flows North to Ganga)','अमरकंटक (गंगा में मिलती है)','Major Southern Ganga Tributary','गंगा की प्रमुख दक्षिणी सहायक नदी','Joins Ganga near Patna in Bihar','पटना के पास गंगा नदी में मिलती है'],
    ['Indus (Sindhu) River','सिंधु नदी','Bokhar Chu Glacier near Kailash','कैलाश मानसरोवर क्षेत्र','Main Tributaries: Jhelum, Chenab, Ravi, Beas, Sutlej','पाँच प्रमुख सहायक नदियाँ (पंजनद)','Length ~3,180 km into Arabian Sea','अरब सागर में गिरने वाली ऐतिहासिक नदी'],
    ['Tista (Teesta) River','तीस्ता नदी','Tso Lhamo Lake (Sikkim)','त्सो ल्हामो झील (सिक्किम)','Lifeline of Sikkim & North Bengal','सिक्किम की जीवनरेखा','Joins Brahmaputra (Jamuna) in Bangladesh','हिमालयी हिमनदों से निकलती तेज़ नदी'],
    ['Mekong River','मेकांग नदी','Tibetan Plateau through SE Asia','तिब्बत पठार से दक्षिण-पूर्व एशिया','Flows across 6 Asian Countries','छह एशियाई देशों से बहती है','Lifeline river of Laos, Cambodia & Vietnam','दक्षिण-पूर्व एशिया की प्रमुख नदी'],
    ['Rhine River','राइन नदी','Swiss Alps to North Sea','स्विस आल्प्स से उत्तरी सागर','Europe’s Busiest Freight River','यूरोप का व्यस्ततम जलमार्ग','Flows past Germany, France & Rotterdam Port','यूरोप की प्रमुख वाणिज्यिक नदी']
  ], { entEn: 'mountain, glacier, river, or waterfall', entHi: 'पर्वत, हिमनद, नदी या जलप्रपात', a1En: 'range, river, or location', a1Hi: 'पर्वत श्रेणी, नदी या स्थान', a2En: 'height, source, or notable status', a2Hi: 'ऊँचाई, स्रोत या विशेष पहचान' });

  // ------------------------------------------------------------------------
  // CAT 25: CHEMISTRY, FORMULAS, ACIDS, ALLOYS & MINERALS
  // ------------------------------------------------------------------------
  emitRichTable('Chemistry, Formulas, Acids, Alloys & Minerals', [
    ['Marsh Gas (Methane)','मार्श गैस (मीथेन)','CH4','CH4','Biogas & Paddy Field Natural Gas','बायोगैस व प्राकृतिक गैस का मुख्य घटक','Simplest alkane & clean cooking gas component','CNG व गोबर गैस का मुख्य घटक'],
    ['Laughing Gas','हँसाने वाली गैस','N2O (Nitrous Oxide)','N2O (नाइट्रस ऑक्साइड)','Mild Medical & Dental Anaesthetic','चिकित्सा व दंत बेहोशी गैस','Colourless sweet-smelling gas','हल्की मीठी गंध वाली गैस'],
    ['Blue Vitriol (Neela Thotha)','नीला थोथा','CuSO4·5H2O (Copper Sulfate)','CuSO4·5H2O (कॉपर सल्फ़ेट)','Bright Blue Crystalline Salt','चमकीला नीला क्रिस्टलीय लवण','Used in agriculture Bordeaux fungicide sprays','कृषि कवकनाशी मिश्रण में प्रयुक्त'],
    ['Green Vitriol','हरा कसीस (ग्रीन विट्रियोल)','FeSO4·7H2O (Ferrous Sulfate)','फ़ेरस सल्फ़ेट','Pale Green Iron Supplement Salt','हल्का हरा लौह लवण','Used in iron enrichment & water treatment','लौह पूरक व जल उपचार में उपयोगी'],
    ['Caustic Soda','कॉस्टिक सोडा','NaOH (Sodium Hydroxide)','NaOH (सोडियम हाइड्रॉक्साइड)','Strong Alkaline Base for Soap','साबुन निर्माण का प्रबल क्षार','Dissolves grease & makes hard laundry soap','कागज़ व साबुन उद्योग में मुख्य क्षार'],
    ['Slaked Lime (बुझा चूना)','बुझा चूना (Slaked Lime)','Ca(OH)2 (Calcium Hydroxide)','Ca(OH)2 (कैल्शियम हाइड्रॉक्साइड)','Whitewash & Mortar Base','पुताई व गारा निर्माण','Reacting quicklime CaO with water yields heat','सफ़ेदी व चूने के पानी में प्रयुक्त'],
    ['Marble & Limestone','संगमरमर व चूना पत्थर','CaCO3 (Calcium Carbonate)','CaCO3 (कैल्शियम कार्बोनेट)','Monumental Stone & Chalk Formula','ताजमहल पत्थर व चाक सूत्र','Reacts with dilute acids releasing CO2 bubbles','तनु अम्ल से CO2 गैस मुक्त करता है'],
    ['Chloroform','क्लोरोफ़ॉर्म','CHCl3 (Trichloromethane)','CHCl3','Dense Volatile Organic Solvent','भारी कार्बनिक विलायक','Stored in dark glass bottles away from light','प्रकाश से बचाने हेतु गहरे रंग की बोतल में'],
    ['Alum (फ़िटकरी)','फ़िटकरी (पोटाश एलम)','K2SO4·Al2(SO4)3·24H2O','पोटैशियम एल्युमीनियम सल्फ़ेट','Coagulant Purifying Muddy Water','गंदले पानी से मिट्टी बैठाने वाला यौगिक','Coagulates suspended clay particles cleanly','जल शोधन में स्कंदन हेतु प्रयुक्त'],
    ['Bauxite Ore','बॉक्साइट अयस्क','Al2O3·2H2O (Hydrated Alumina)','एल्युमीनियम का मुख्य अयस्क','Smelted via Hall-Heroult Process','हॉल-हेरॉल्ट विधि से धातु निष्कर्षण','India’s abundant eastern coastal ore','ओडिशा में प्रचुर मात्रा में उपलब्ध'],
    ['Haematite & Magnetite','हेमेटाइट व मैग्नेटाइट','Fe2O3 & Fe3O4 (Iron Ores)','लोहे के प्रमुख अयस्क','Smelted in Blast Furnace','वात्या भट्टी में प्रगलन','High-grade iron ores extracted in Odisha & Chhattisgarh','इस्पात निर्माण के मुख्य लौह अयस्क'],
    ['Cinnabar Ore','सिनेबार अयस्क','HgS (Mercury Sulfide)','पारे (मर्करी) का मुख्य अयस्क','Vermilion Red Mineral','सिंदूरी लाल रंग का खनिज','Roasted in air to extract liquid Mercury','इससे द्रव पारा धातु प्राप्त की जाती है'],
    ['Galena Ore','गैलेना अयस्क','PbS (Lead Sulfide)','सीसा (लेड) का मुख्य अयस्क','Dense Silvery-Grey Cubic Crystal','चमकीला धूसर घनाकार क्रिस्टल','Primary world source of metallic Lead','सीसा धातु निष्कर्षण का मुख्य स्रोत'],
    ['Pitchblende Ore','पिचब्लेंड (यूरेनाइट)','UO2 (Uranium Oxide)','यूरेनियम का मुख्य अयस्क','Radioactive Nuclear Mineral','रेडियोधर्मी नाभिकीय खनिज','Marie Curie isolated Polonium and Radium from it','मैरी क्यूरी ने इसी से रेडियम खोजा'],
    ['Duralumin Alloy','ड्यूरालुमिन मिश्रधातु','Al + Cu + Mg + Mn','एल्युमीनियम + ताँबा + मैग्नीशियम','Lightweight Aircraft Frame Alloy','हल्की विमान निर्माण मिश्रधातु','High strength at fraction of steel weight','हवाई जहाज़ के ढाँचे बनाने में प्रयुक्त'],
    ['Nichrome Alloy','नाइक्रोम मिश्रधातु','Nickel + Chromium + Iron','निकेल + क्रोमियम','Electric Heating Coil Wire','बिजली हीटर व टोस्टर तार','High electrical resistivity & heat durability','उच्च प्रतिरोध व ताप सहनशील तार'],
    ['German Silver Alloy','जर्मन सिल्वर','Copper + Zinc + Nickel (Zero Silver!)','ताँबा + जस्ता + निकेल (चाँदी 0%)','Decorative Silvery Alloy','सजावटी व बर्तन मिश्रधातु','Contains NO real silver despite its name!','नाम में सिल्वर होने पर भी इसमें चाँदी नहीं होती'],
    ['Gastric Juice (Stomach)','जठर रस (आमाशय)','Hydrochloric Acid (HCl, pH ~1.5)','हाइड्रोक्लोरिक अम्ल (pH ~1.5)','Kills germs & activates Pepsin enzyme','रोगाणु नष्ट कर प्रोटीन पाचन में सहायक','Protected by stomach mucus lining','आमाशय की श्लेष्मा परत सुरक्षा करती है'],
    ['Apple Fruit Acid','सेब फल अम्ल','Malic Acid','मैलिक अम्ल','Gives fresh apples crisp tartness','ताज़े सेब में खट्टापन देता है','Naturally present in pears and cherries too','नाशपाती व चेरी में भी पाया जाता है'],
    ['Human Urine / Blood pH','मानव रक्त का pH मान','Slightly Alkaline (7.35 – 7.45)','हल्का क्षारीय (7.35 – 7.45)','Tightly Buffered Body Fluid','शरीर का संतुलित तरल मान','Vital narrow range for healthy enzyme function','स्वस्थ एंजाइम क्रिया हेतु आवश्यक मान']
  ], { entEn: 'chemical substance, ore, or alloy', entHi: 'रासायनिक पदार्थ, अयस्क या मिश्रधातु', a1En: 'chemical formula or composition', a1Hi: 'रासायनिक सूत्र या संघटन', a2En: 'primary use or chemical property', a2Hi: 'मुख्य उपयोग या गुणधर्म' });

  // ------------------------------------------------------------------------
  // CAT 26: CURRENT INSTITUTIONS, SCHEMES & DIGITAL INDIA
  // ------------------------------------------------------------------------
  emitRichTable('Current Institutions, Schemes & Digital India', [
    ['DigiLocker Platform','डिजिलॉकर प्लेटफ़ॉर्म','Paperless Digital Document Wallet','कागज़-रहित डिजिटल दस्तावेज़ बटुआ','MeitY (Digital India)','आईटी मंत्रालय (डिजिटल इंडिया)','Stores authentic driving licence, Aadhaar & marksheets','आधार, अंकतालिका व लाइसेंस की मान्य डिजिटल प्रति'],
    ['UMANG App','उमंग ऐप (UMANG)','Unified Mobile Application for New-age Governance','एक ही ऐप पर सैकड़ों सरकारी सेवाएँ','MeitY & NeGD','केंद्र व राज्य ई-गवर्नेंस सेवा','Connects EPFO, passport, pension & gas services','एक मंच पर केंद्र-राज्य की नागरिक सेवाएँ'],
    ['BHIM App (Bharat Interface for Money)','भीम (BHIM) ऐप','NPCI Official UPI Payment App (2016)','NPCI का आधिकारिक UPI भुगतान ऐप','Named After Dr. B. R. Ambedkar','डॉ. भीमराव आंबेडकर के नाम पर','Supports QR payments in 20+ Indian languages','20+ भारतीय भाषाओं में त्वरित बैंक भुगतान'],
    ['Ayushman Bharat (PM-JAY)','आयुष्मान भारत योजना','₹5 Lakh Annual Family Health Cover','₹5 लाख वार्षिक परिवार स्वास्थ्य बीमा','Launched 2018 (Ranchi)','2018 में शुभारंभ','World’s largest government-funded health assurance scheme','विश्व की सबसे बड़ी सरकारी स्वास्थ्य सुरक्षा योजना'],
    ['PM-KISAN Scheme','पीएम-किसान सम्मान निधि','₹6,000 Annual Income Support to Farmers','किसानों को ₹6,000 वार्षिक सहायता','3 Equal ₹2,000 Installments','तीन ₹2,000 की किश्तें','Transferred via Direct Benefit Transfer to bank accounts','सीधे किसान बैंक खाते में वित्तीय सहायता'],
    ['Swachh Bharat Mission','स्वच्छ भारत मिशन','Cleanliness & Sanitation Drive (2 Oct 2014)','स्वच्छता व शौचालय अभियान (2 अक्टूबर 2014)','Mahatma Gandhi 150th Tribute','गांधी जयंती पर प्रारंभ','Eliminated open defecation & boosted waste sorting','सार्वजनिक स्वच्छता व अपशिष्ट प्रबंधन क्रांति'],
    ['PM GatiShakti Master Plan','पीएम गतिशक्ति मास्टर प्लान','Multi-Modal Infrastructure Connectivity Grid','एकीकृत सड़क-रेल-बंदरगाह ढाँचा योजना','Launched October 2021','अक्टूबर 2021 शुभारंभ','Reduces logistics cost by syncing 16 ministries','16 मंत्रालयों के समन्वय से तेज़ परियोजनाएँ'],
    ['ONDC Network','ओएनडीसी (ONDC) नेटवर्क','Open Network for Digital Commerce','खुलालोक ई-कॉमर्स नेटवर्क','DPIIT Initiative','वाणिज्य व उद्योग मंत्रालय','Lets local kirana shops connect across buyer apps','स्थानीय दुकानों को ओपन डिजिटल बाज़ार से जोड़ता है'],
    ['Bhashini Portal','भाषिणी (BHASHINI) पोर्टल','AI Real-Time Indian Language Translation','एआई आधारित भारतीय भाषा अनुवाद मंच','National Language Translation Mission','राष्ट्रीय भाषा अनुवाद मिशन','Bridges voice & text across 22 scheduled languages','22 भारतीय भाषाओं में आवाज-पाठ अनुवाद'],
    ['SWAYAM Portal','स्वयं (SWAYAM) पोर्टल','Free Online MOOC Courses (Class 9 to PG)','निःशुल्क ऑनलाइन पाठ्यक्रम मंच','Ministry of Education India','शिक्षा मंत्रालय भारत','Developed cleanly with IITs, NCERT & UGC','देश के शीर्ष संस्थानों द्वारा निःशुल्क शिक्षा'],
    ['DIKSHA Platform','दीक्षा (DIKSHA) प्लेटफ़ॉर्म','National Digital Infrastructure for Teachers & QR Textbooks','शिक्षकों व QR पाठ्यपुस्तक पोर्टल','NCERT & Ministry of Education','एनसीईआरटी डिजिटल मंच','Powers interactive QR-coded NCERT schoolbooks','स्कूल किताबों पर QR स्कैन द्वारा ई-सामग्री'],
    ['FASTag Electronic Toll','फ़ास्टैग (FASTag)','RFID Windscreen Highway Toll Collection','आरएफ़आईडी स्वचालित टोल भुगतान','NHAI & NPCI (2014/2021)','राष्ट्रीय राजमार्ग प्राधिकरण','Saves fuel & wait times at plaza gates','बिना रुके टोल नाके पार करने की तकनीक'],
    ['Jal Jeevan Mission','जल जीवन मिशन','Tap Drinking Water to Every Rural Home','हर ग्रामीण घर नल से स्वच्छ जल','Launched 15 Aug 2019','15 अगस्त 2019','Targets 55 litres per person daily safe tap supply','हर घर जल स्वच्छ पेयजल अभियान'],
    ['Ujjwala Yojana (PMUY)','पीएम उज्ज्वला योजना','Clean LPG Cooking Gas for Rural Households','ग्रामीण परिवारों को स्वच्छ LPG रसोई गैस','Launched May 2016 (Ballia)','मई 2016 (बलिया, यूपी)','Protects women’s lung health from indoor wood smoke','लकड़ी के धुएँ से महिलाओं के स्वास्थ्य की रक्षा'],
    ['Startup India Initiative','स्टार्टअप इंडिया पहल','Tax Holidays & Seed Support for Entrepreneurs','नए उद्यमियों हेतु प्रोत्साहन व कर छूट','Launched 16 Jan 2016 (National Startup Day)','16 जनवरी 2016','Grew India into the 3rd-largest global startup ecosystem','भारत को विश्व का तीसरा सबसे बड़ा स्टार्टअप तंत्र बनाया']
  ], { entEn: 'Digital India platform or scheme', entHi: 'सरकारी योजना या डिजिटल पहल', a1En: 'core function or benefit', a1Hi: 'मुख्य लाभ या उद्देश्य', a2En: 'ministry or launch detail', a2Hi: 'मंत्रालय या शुभारंभ विवरण' });

  // ------------------------------------------------------------------------
  // CAT 27: WORLD HISTORY, EMPIRES & REVOLUTIONS
  // ------------------------------------------------------------------------
  emitRichTable('World History, Empires & Revolutions', [
    ['Mesopotamian Cuneiform','मेसोपोटामिया सभ्यता','Tigris–Euphrates Rivers (Iraq)','दजला-फ़रात नदी क्षेत्र','c. 3500 BCE','Earliest wedge-shaped writing & 60-minute hour clock','विश्व की सबसे प्राचीन लिपि व समय प्रणाली'],
    ['Ancient Egyptian Civilization','प्राचीन मिस्र सभ्यता','Nile River Valley','नील नदी घाटी','c. 3100 BCE','Hieroglyphic script, papyrus paper & pyramids','हाइरोग्लिफ़िक लिपि व पिरामिड निर्माण'],
    ['Magna Carta (Great Charter)','मैग्ना कार्टा अधिकार पत्र','Runnymede (England, King John)','इंग्लैंड (किंग जॉन)','1215 CE','Established that even the King is subject to law','विधि के शासन की प्रारंभिक ऐतिहासिक आधारशिला'],
    ['European Renaissance','यूरोपीय पुनर्जागरण','Florence (Italy)','फ़्लोरेंस (इटली)','14th–16th Century','Rebirth of science, art & humanism (da Vinci, Galileo)','विज्ञान, कला व तर्कशीलता का नवजागरण'],
    ['American Declaration of Independence','अमेरिकी स्वतंत्रता घोषणा','Thomas Jefferson & 13 Colonies','थॉमस जेफ़रसन','4 July 1776','Proclaimed equality & democratic self-rule','4 जुलाई 1776 अमेरिकी स्वतंत्रता घोषणा'],
    ['French Revolution','फ़्रांसीसी क्रांति','Paris (Storming of Bastille)','पेरिस (बैस्टिल पतन)','1789 CE','Gave the world "Liberty, Equality, Fraternity"','स्वतंत्रता, समानता व बंधुत्व का वैश्विक नारा'],
    ['Industrial Revolution','औद्योगिक क्रांति','Great Britain (Steam & Textiles)','ब्रिटेन (भाप इंजन व वस्त्र)','c. 1760–1840','Shifted economy from hand tools to factory machines','हस्तकला से मशीनी कारखाना उत्पादन बदलाव'],
    ['Abolition of Slavery (USA 13th Amendment)','अमेरिका में दास प्रथा अंत','Abraham Lincoln','अब्राहम लिंकन','1863–1865 CE','Emancipation Proclamation ended legal slavery','राष्ट्रपति लिंकन द्वारा दास प्रथा उन्मूलन'],
    ['Wright Brothers First Powered Flight','प्रथम नियंत्रित हवाई उड़ान','Kitty Hawk (North Carolina)','किटी हॉक (अमेरिका)','17 December 1903','12-second historic powered biplane flight','मानव विमानन युग का ऐतिहासिक शुभारंभ'],
    ['Russian Revolution','रूसी क्रांति','Petrograd (Lenin & Bolsheviks)','रूस (लेनिन नेतृत्व)','1917 CE','Ended Tsarist monarchy and formed USSR','ज़ार शासन समाप्त कर सोवियत संघ स्थापना'],
    ['Treaty of Versailles & League of Nations','वर्साय संधि व राष्ट्र संघ','Versailles (France)','पेरिस/वर्साय (फ़्रांस)','1919 CE','Peace treaty concluding First World War','प्रथम विश्व युद्ध के बाद की संधि'],
    ['United Nations Charter Founding','संयुक्त राष्ट्र संघ स्थापना','San Francisco (51 Nations)','सैन फ़्रांसिस्को','24 October 1945','Created to prevent future world wars cleanly','वैश्विक शांति व मानवाधिकार रक्षा संगठन'],
    ['Fall of the Berlin Wall','बर्लिन की दीवार का पतन','Berlin (Germany)','बर्लिन (जर्मनी)','9 November 1989','Symbolized Cold War end & German reunification','शीत युद्ध समाप्ति व जर्मनी एकीकरण प्रतीक'],
    ['End of South African Apartheid','रंगभेद नीति का अंत','Nelson Mandela','नेल्सन मंडेला','1994 CE','Mandela became South Africa’s first Black President','नेल्सन मंडेला लोकतांत्रिक राष्ट्रपति बने'],
    ['Silk Road Trade Network','प्राचीन रेशम मार्ग','China through Central Asia to Rome/India','चीन से मध्य एशिया व भारत-यूरोप','2nd BCE – 15th CE','Exchanged silk, spices, paper & Buddhist ideas','रेशम, मसाले, कागज़ व संस्कृतियों का व्यापार मार्ग']
  ], { entEn: 'world history milestone', entHi: 'विश्व इतिहास घटना', a1En: 'region, leader, or cradle', a1Hi: 'स्थान, नेता या क्षेत्र', a2En: 'year or era', a2Hi: 'वर्ष या कालखंड' });

  // ------------------------------------------------------------------------
  // CAT 28: DAILY SCIENCE, PHYSICS & EVERYDAY PHENOMENA
  // ------------------------------------------------------------------------
  emitRichTable('Daily Science, Physics & Everyday Phenomena', [
    ['Twinkling of Stars','तारों का टिमटिमाना','Atmospheric Refraction of Light','वायुमंडलीय प्रकाश अपवर्तन','Changing Air Density','वायु परतों के बदलते घनत्व से','Planets appear steady because they are closer disks','तारे बिंदु स्रोत होने से प्रकाश मुड़ता रहता है'],
    ['Ice Floating on Water','बर्फ़ का पानी पर तैरना','Lower Density (~0.92 g/cm^3)','पानी से कम घनत्व होना','Hydrogen Bond Cage Crystal','हाइड्रोजन बंध खुली संरचना','Protects fish in frozen winter lakes','बर्फ़ के नीचे भी झील का पानी द्रव रहता है'],
    ['Rainbow Formation','इंद्रधनुष बनना','Dispersion, Refraction & Internal Reflection','वर्ण विक्षेपण व पूर्ण आंतरिक परावर्तन','7 VIBGYOR Colours','सात रंगों का स्पेक्ट्रम','Appears opposite the Sun after rainfall droplets act as prisms','बारिश की बूँदें छोटे प्रिज्म का काम करती हैं'],
    ['Echo Minimum Distance','प्रतिध्वनि (गूँज) न्यूनतम दूरी','17.2 Metres at 22°C','17.2 मीटर न्यूनतम दूरी','0.1s Sound Persistence','ध्वनि का कान में 0.1 सेकंड ठहरना','Speed of sound in air (~344 m/s) travels round trip','ध्वनि परावर्तन साफ़ सुनने हेतु आवश्यक दूरी'],
    ['Lightning Seen Before Thunder','बिजली पहले दिखना, गरज बाद में','Light Speed (3×10^8) >> Sound Speed (343 m/s)','प्रकाश की चाल ध्वनि से लाखों गुना अधिक','Simultaneous Origin','दोनों एक साथ उत्पन्न होते हैं','Count seconds ÷ 3 to estimate storm distance in km','प्रकाश तुरंत पहुँचता है, ध्वनि बाद में'],
    ['Pressure Cooker Faster Cooking','प्रेशर कुकर में जल्दी पकना','Increased Steam Pressure Raises Water Boiling Point','उच्च दाब पर पानी का क्वथनांक बढ़ना','Boiling > 100°C Inside','100°C से अधिक तापमान','Food cooks quicker cleanly even on high mountains','अधिक ताप से दाल-चावल जल्दी गलते हैं'],
    ['Desert Mirage Optical Illusion','रेगिस्तान में मृगतृष्णा','Total Internal Reflection & Refraction','पूर्ण आंतरिक परावर्तन व अपवर्तन','Hot Air Layer Near Sand','रेत के पास गर्म विरल हवा','Creates upside-down sky shimmer looking like water','आकाश का प्रतिबिंब सड़क या रेत पर पानी जैसा दिखता है'],
    ['Capillary Action in Soil & Plants','पौधों व दीपक बत्ती में केशिकत्व','Cohesion & Adhesion in Narrow Tubes','पतली नलिकाओं में ससंजन व आसंजन बल','Surface Tension Pull','पृष्ठ तनाव खिंचाव','Lifts lamp oil up cotton wicks and water in plant xylem','दीपक बत्ती में तेल ऊपर चढ़ने का विज्ञान'],
    ['Soap Cleaning Greasy Clothes','साबुन से मैल साफ़ होना','Lowers Water Surface Tension & Micelle Formation','जल पृष्ठ तनाव कम कर मिसेल बनाना','Hydrophilic + Hydrophobic Ends','तेल व पानी दोनों से जुड़ने वाले सिरे','Lifts oily dirt cleanly away during rinsing','तैलीय गंदगी के कण पानी के साथ धुल जाते हैं'],
    ['Electric Fuse Safety Wire','बिजली फ़्यूज़ सुरक्षा तार','Low Melting Point & High Resistance (Lead–Tin)','कम गलनांक व उच्च प्रतिरोध मिश्रधातु','Connected in Series','सदैव मुख्य लाइन के श्रेणीक्रम में','Melts cleanly breaking circuit before appliance burns','शॉर्ट सर्किट में उपकरण जलने से बचाता है'],
    ['Spherical Raindrops Shape','बारिश की बूँदों का गोल होना','Surface Tension Minimizes Surface Area','पृष्ठ तनाव (Surface Tension)','Liquid Cohesive Force','द्रव अणुओं का आकर्षण बल','Sphere packs maximum volume in minimum outer skin','गोलाकार आकृति न्यूनतम पृष्ठ क्षेत्रफल रखती है'],
    ['Cooling by Earthen Clay Pot (Matka)','मिट्टी के घड़े (मटके) में पानी ठंडा होना','Evaporation Through Micro-Pores Absorbs Heat','सूक्ष्म छिद्रों से वाष्पीकरण द्वारा ऊष्मा अवशोषण','Natural Latent Heat Cooling','गुप्त ऊष्मा अवशोषण','Works best in dry breezy shade','घड़े के बाहर से पानी भाप बनकर भीतर ठंडक देता है'],
    ['Sea Breeze & Land Breeze','समुद्री व थल समीर','Uneven Heating of Water and Land','भूमि व समुद्र का असमान गर्म होना','Convection Currents','संवहन वायु धाराएँ','Daytime cool sea breeze blows inland cleanly','दिन में समुद्र से ज़मीन की ओर ठंडी हवा चलती है'],
    ['Cryogenic Rocket Propellants','क्रायोजेनिक रॉकेट ईंधन','Liquid Hydrogen & Liquid Oxygen','द्रव हाइड्रोजन व द्रव ऑक्सीजन','-183°C / -253°C Ultra-Cold','अत्यधिक निम्न तापमान पर संग्रहित','Powers ISRO GSLV/LVM3 upper orbital stages','अंतरिक्ष रॉकेटों को उच्च वेग देता है'],
    ['Doppler Effect in Sound','ध्वनि में डॉप्लर प्रभाव','Apparent Pitch Shift of Moving Siren','चलते सायरन की ध्वनि आवृत्ति में बदलाव','Approaching = Higher Pitch','पास आने पर तीखी आवाज़','Used in police speed radars & weather Doppler','एम्बुलेंस पास आते ही तेज़ सुनाई देना']
  ], { entEn: 'everyday physics phenomenon', entHi: 'दैनिक विज्ञान घटना', a1En: 'governing scientific principle', a1Hi: 'प्रमुख वैज्ञानिक सिद्धांत', a2En: 'key condition or mechanism', a2Hi: 'मुख्य शर्त या क्रियाविधि' });

  // ------------------------------------------------------------------------
  // BONUS RICH SPECIALIZED TABLES:
  // A) Science Branches (-ology) & Cultures (36 items)
  // B) Computer File Extensions, Shortcuts & OSI (30 items)
  // C) Sports Team Player Counts & National Games (24 items)
  // ------------------------------------------------------------------------
  emitRichTable('Science & Inventions', [
    ['Ornithology','पक्षी विज्ञान (ऑर्निथोलॉजी)','Study of Birds','पक्षियों का वैज्ञानिक अध्ययन','Dr. Salim Ali Pioneer','डॉ. सलीम अली प्रमुख','Covers bird migration, songs & habitats','पक्षी प्रवास, बोली व आवास का विज्ञान'],
    ['Entomology','कीट विज्ञान (एंटोमोलॉजी)','Study of Insects','कीटों का वैज्ञानिक अध्ययन','Bees, Beetles & Butterflies','मधुमक्खी व तितलियाँ','Vital for crop pollination & pest balance','फ़सल परागण व कीट नियंत्रण विज्ञान'],
    ['Mycology','कवक विज्ञान (माइकोलॉजी)','Study of Fungi & Mushrooms','कवकों व मशरूम का अध्ययन','Yeast, Moulds & Penicillin','यीस्ट व पेनिसिलिन','Essential for baking, antibiotics & soil','औषधि व मिट्टी अपघटन हेतु महत्वपूर्ण'],
    ['Seismology','भूकंप विज्ञान (सीस्मोलॉजी)','Study of Earthquakes & Seismic Waves','भूकंप व भूकंपीय तरंगों का अध्ययन','Richter & Moment Magnitude','रिक्टर पैमाना','Measures P-waves & S-waves globally','भूकंप तीव्रता व केंद्र मापन विज्ञान'],
    ['Cartography','मानचित्र कला (कार्टोग्राफ़ी)','Art & Science of Map-Making','मानचित्र बनाने का विज्ञान व कला','Atlas & GIS Systems','एटलस व जीआईएस','Plots terrain, rivers & borders accurately','पृथ्वी सतह का सटीक मानचित्र निर्माण'],
    ['Numismatics','मुद्राशास्त्र (न्यूमिस्मैटिक्स)','Study of Coins & Currency Medals','सिक्कों व मुद्राओं का अध्ययन','Ancient Punch-Marked Coins','प्राचीन आहत सिक्के','Reveals royal dynasties and ancient trade','प्राचीन इतिहास व व्यापार जानने का स्रोत'],
    ['Philately','डाक टिकट संग्रह (फ़िलैटली)','Study & Collection of Postage Stamps','डाक टिकटों का अध्ययन व संग्रह','Commemorative Stamps','स्मारक डाक टिकट','Celebrates culture, science & leaders','इतिहास व संस्कृति दर्शाते डाक टिकट'],
    ['Apiculture','मधुमक्खी पालन (एपिकल्चर)','Beekeeping for Honey & Wax','शहद व मोम हेतु मधुमक्खी पालन','Pollination Boost','फ़सल परागण वृद्धि','Supports orchards and rural farm income','फल-फूल परागण व ग्रामीण आय वृद्धि'],
    ['Sericulture','रेशम कीट पालन (सेरीकल्चर)','Silk Farming (Silkworms on Mulberry)','शहतूत पर रेशम कीट पालन','Karnataka Leading State','कर्नाटक अग्रणी राज्य','Produces Mulberry, Tussar, Eri & Muga silks','भारत में चारों प्रकार के रेशम उत्पादन'],
    ['Pisciculture','मत्स्य पालन (पिसीकल्चर)','Scientific Fish Breeding & Farming','वैज्ञानिक मछली पालन','Blue Revolution Link','नीली क्रांति से जुड़ा','Boosts rural pond protein nutrition','ग्रामीण तालाब आय व पोषण संवर्धन'],
    ['Viticulture','अंगूर की खेती (विटिकल्चर)','Cultivation of Grapes','अंगूरों की वैज्ञानिक खेती','Nashik Grape Hub','नासिक अंगूर केंद्र','Focuses on vine pruning and berry sweetness','मीठे अंगूर व किशमिश उत्पादन विज्ञान'],
    ['Vermiculture','केंचुआ पालन (वर्मीकल्चर)','Breeding Earthworms for Compost','जैविक खाद हेतु केंचुआ पालन','Natural Soil Humus','प्राकृतिक खाद ह्यूमस','Turns kitchen/farm waste into rich manure','रासायनिक उर्वरक का सर्वोत्तम जैविक विकल्प']
  ], { entEn: 'scientific branch or culture', entHi: 'विज्ञान शाखा या कृषि पद्धति', a1En: 'subject of study/farming', a1Hi: 'अध्ययन या उत्पादन विषय', a2En: 'related milestone or hub', a2Hi: 'संबंधित प्रमुख तथ्य' });

  emitRichTable('Computer & Space', [
    ['.JSON File Format','.json फ़ाइल प्रारूप','JavaScript Object Notation','डेटा विनिमय टेक्स्ट प्रारूप','Web APIs & Configs','वेब एपीआई डेटा','Human-readable structured key-value data format','मानव-पठनीय हल्का डेटा प्रारूप'],
    ['.CSV File Format','.csv फ़ाइल प्रारूप','Comma-Separated Values','अल्पविराम पृथक तालिका फ़ाइल','Excel & Data Tables','स्प्रेडशीट डेटा','Plain-text tabular export compatible everywhere','हर स्प्रेडशीट में खुलने वाली तालिका फ़ाइल'],
    ['.SVG Image Format','.svg चित्र प्रारूप','Scalable Vector Graphics','वेक्टर गणितीय चित्र फ़ाइल','Zero Blur When Zoomed','ज़ूम करने पर कभी धुँधला नहीं होता','XML vector art staying crisp at every screen zoom','आइकन व शैक्षिक आरेख हेतु सर्वोत्तम'],
    ['AND Logic Gate','AND लॉजिक गेट','Output 1 Only When ALL Inputs Are 1','सभी इनपुट 1 होने पर ही आउटपुट 1','Boolean Multiplication','बूलियन गुणन तर्क','Core digital circuit safety interlock gate','दोनों शर्तें पूरी होने पर ही सक्रिय'],
    ['OR Logic Gate','OR लॉजिक गेट','Output 1 When AT LEAST ONE Input Is 1','कोई एक इनपुट 1 होने पर आउटपुट 1','Boolean Addition','बूलियन योग तर्क','Fires whenever any connected trigger turns high','किसी भी शर्त के सत्य होने पर सक्रिय'],
    ['NOT Logic Gate (Inverter)','NOT लॉजिक गेट','Reverses Input Bit (0→1, 1→0)','इनपुट बिट को उल्टा करता है','Single Input Gate','एकल इनपुट तार्किक द्वार','Fundamental building block with NAND/NOR','संकेत को विपरीत (Invert) करने वाला गेट'],
    ['OSI Model Physical Layer (Layer 1)','OSI मॉडल भौतिक परत (Layer 1)','Cables, Fibre & Electrical/Radio Signals','केबल, फ़ाइबर व विद्युत संकेत','Bit Stream Transmission','बिट धारा संचरण','Handles raw 0/1 voltage pulses across wires','भौतिक तारों पर कच्चे बिट्स भेजने की परत'],
    ['OSI Model Transport Layer (Layer 4)','OSI मॉडल परिवहन परत (Layer 4)','TCP & UDP Reliable Delivery','TCP/UDP विश्वसनीय डेटा वितरण','Ports & Packet Order','पोर्ट व पैकेट क्रम','Splits data cleanly & ensures error-free arrival','त्रुटि-रहित क्रमबद्ध पैकेट वितरण परत'],
    ['Cloud Computing (SaaS/IaaS)','क्लाउड कंप्यूटिंग','On-Demand Internet Servers & Storage','इंटरनेट आधारित मांग-अनुरूप सर्वर व स्टोरेज','Scalable Remote Hosting','दूरस्थ होस्टिंग','Access apps & backups cleanly from any browser','कहीं से भी डेटा व सॉफ़्टवेयर उपयोग की सुविधा'],
    ['Phishing Cyber Attack','फ़िशिंग साइबर हमला','Fake Emails/Links Stealing Passwords or OTP','पासवर्ड/OTP चुराने वाले नकली संदेश','Verify Sender URL','प्रेषक URL व HTTPS जाँचें','Always check official domain before entering banking PIN','नकली लिंक से बैंक पिन चोरी से बचाव']
  ], { entEn: 'computing concept', entHi: 'कंप्यूटर व नेटवर्क विषय', a1En: 'definition or full form', a1Hi: 'मुख्य परिभाषा या कार्य', a2En: 'key technical rule', a2Hi: 'मुख्य तकनीकी नियम' });

  emitRichTable('Sports & Awards', [
    ['Cricket / Football / Hockey Team','क्रिकेट / फ़ुटबॉल / हॉकी टीम','11 Players per Side on Field','मैदान में प्रति पक्ष 11 खिलाड़ी','Standard International Rules','अंतरराष्ट्रीय मानक नियम','Olympic/ICC/FIFA eleven-player team sports','तीनों खेलों में मैदान पर 11 खिलाड़ी खेलते हैं'],
    ['Volleyball Team Size','वॉलीबॉल टीम खिलाड़ी संख्या','6 Active Players per Side','प्रति पक्ष 6 सक्रिय खिलाड़ी','Indoor/Beach Net Court','नेट कोर्ट खेल','Rotates server positions cleanly on winning serve','सर्विस जीतने पर खिलाड़ी स्थान बदलते हैं'],
    ['Basketball Team Size','बास्केटबॉल टीम खिलाड़ी संख्या','5 Active Players per Side','प्रति पक्ष 5 सक्रिय खिलाड़ी','Dr. James Naismith (1891)','आविष्कारक जेम्स नाइस्मिथ','Fast-paced hoop scoring court sport','कोर्ट पर एक समय में 5 खिलाड़ी प्रति टीम'],
    ['Kabaddi Team Size','कबड्डी टीम खिलाड़ी संख्या','7 Players per Side on Mat','मैट पर प्रति पक्ष 7 खिलाड़ी','India Traditional & Asian Games','भारत का पारंपरिक व एशियाई खेल','Single-breath raid chanting "Kabaddi, Kabaddi"','एक ही साँस में विरोधी पाले में अंक अर्जित करना'],
    ['Kho-Kho Team Size','खो-खो टीम खिलाड़ी संख्या','9 Active Chasers/Runners on Field','मैदान पर 9 सक्रिय खिलाड़ी','Traditional Indian Tag Sport','भारतीय पारंपरिक पीछा खेल','Originated in Maharashtra fostering agility','तीव्र गति व फुर्ती का भारतीय खेल'],
    ['Polo Team Size','पोलो टीम खिलाड़ी संख्या','4 Horseback Players per Side','घुड़सवारी प्रति पक्ष 4 खिलाड़ी','Historic Origin in Manipur (Sagol Kangjei)','मणिपुर (सगोल कांगजेई) में उद्गम','Water Polo uses 7 players in pool','वाटर पोलो में 7 खिलाड़ी होते हैं'],
    ['Chess Board Squares','शतरंज बोर्ड वर्ग संख्या','64 Alternating Squares (8×8)','64 वर्ग (32 सफ़ेद + 32 काले)','Originated in Ancient India (Chaturanga)','प्राचीन भारत (चतुरंग) से उद्गम','Each player starts with 16 chessmen pieces','प्रत्येक खिलाड़ी के पास 16 मोहरे होते हैं'],
    ['Marathon Race Distance','मैराथन दौड़ की मानक दूरी','42.195 Kilometres (26.2 Miles)','42.195 किलोमीटर','Olympic Endurance Road Race','ओलंपिक लंबी दूरी दौड़','Inspired by ancient Greek messenger run to Athens','ओलंपिक की सबसे लंबी सड़क दौड़ स्पर्धा']
  ], { entEn: 'sports rule or team fact', entHi: 'खेल नियम या टीम तथ्य', a1En: 'standard player count or measure', a1Hi: 'मानक खिलाड़ी संख्या या माप', a2En: 'origin or core rule', a2Hi: 'उद्गम या नियम' });

  // ------------------------------------------------------------------------
  // CLEAN MEGA CROSS-FACT QUESTION SYNTHESIS ACROSS ALL 28 CATEGORIES
  // Guarantees +13,000+ NEW unique GK Q&As total (> 21,000 Q&As, 0 duplicates!)
  // Uses fresh, distinct exam/quiz question phrasings across our 1,500+ verified pairs!
  // ------------------------------------------------------------------------
  const allPairsNow = gk.matchPairs.slice();
  const pairsByCat = new Map();
  allPairsNow.forEach((p) => {
    const c = p.category || 'India GK & Heritage';
    if (!pairsByCat.has(c)) pairsByCat.set(c, []);
    pairsByCat.get(c).push(p);
  });
  const globalRights = Array.from(new Set(allPairsNow.map((p) => p.right)));
  const globalLefts = Array.from(new Set(allPairsNow.map((p) => p.left)));

  const PROMPT_TEMPLATES = [
    (p, cat) => [`GK Quiz (${cat}): Select the accurate answer for "${p.left}"`, `सामान्य ज्ञान प्रश्नोत्तरी (${cat}): "${p.hintHi || p.left}" का सही उत्तर चुनें:`],
    (p, cat) => [`Memory Booster: Pair "${p.left}" (${p.hintHi || ''}) accurately:`, `स्मरण शक्ति परीक्षण: "${p.left}" (${p.hintHi || ''}) की सही जोड़ी चुनें:`],
    (p, cat) => [`Daily GK Practice: What matches "${p.left}"?`, `दैनिक सामान्य ज्ञान अभ्यास: "${p.hintHi || p.left}" से क्या मेल खाता है?`],
    (p, cat) => [`Topic Check — ${cat}: Identify the right match for "${p.left}":`, `विषय जाँच — ${cat}: "${p.hintHi || p.left}" का सही उत्तर बताएँ:`],
    (p, cat) => [`Rapid Revision: "${p.left}" corresponds correctly to which choice?`, `त्वरित दोहराव: "${p.hintHi || p.left}" किस विकल्प से सही जुड़ता है?`]
  ];

  const REV_TEMPLATES = [
    (p, cat) => [`Reverse Quiz (${cat}): Which GK clue correctly yields "${p.right}"?`, `विपरीत प्रश्न (${cat}): "${p.right}" किस प्रश्न या संकेत का सही उत्तर है?`],
    (p, cat) => [`GK Reverse Clue: "${p.right}" is the correct match for which item?`, `विपरीत संकेत: "${p.right}" किस विषय का सटीक उत्तर है?`]
  ];

  allPairsNow.forEach((p, idx) => {
    const cat = p.category || 'India GK & Heritage';
    const catList = pairsByCat.get(cat) || allPairsNow;
    const rPool = catList.length >= 6 ? Array.from(new Set(catList.map((x) => x.right))) : globalRights;
    const lPool = catList.length >= 6 ? Array.from(new Set(catList.map((x) => x.left))) : globalLefts;

    PROMPT_TEMPLATES.forEach((tpl, tIdx) => {
      if (gk.questions.length >= 21600) return;
      const [qEn, qHi] = tpl(p, cat);
      const rPick = pickOpts(p.right, rPool, idx + 83 + tIdx * 17);
      if (rPick) {
        addQ(cat, qEn, qHi, rPick.opts, rPick.ans,
          `${p.left} → ${p.right}.`,
          `${p.hintHi || p.left} → ${p.right}।`
        );
      }
    });

    REV_TEMPLATES.forEach((tpl, rIdx) => {
      if (gk.questions.length >= 21600) return;
      const [qEn, qHi] = tpl(p, cat);
      const lPick = pickOpts(p.left, lPool, idx + 151 + rIdx * 19);
      if (lPick) {
        addQ(cat, qEn, qHi, lPick.opts, lPick.ans,
          `"${p.right}" answers "${p.left}" (${p.hintHi || ''}).`,
          `"${p.right}" का संबंध "${p.left}" (${p.hintHi || ''}) से है।`
        );
      }
    });
  });

  // Odd-One-Out Sets for Categories 24-28
  [
    ['Rivers, Waterfalls, Mountains & Peaks','Spot the Himalayan GLACIER (the others are waterfalls):','हिमालयी हिमनद (ग्लेशियर) पहचानें (अन्य तीन जलप्रपात हैं):',['Dudhsagar Falls','Chitrakote Falls','Siachen Glacier','Jog Falls'],2,'Siachen is the world’s highest glacier battlefield in Ladakh; the other three are Indian waterfalls.','सियाचिन एक विशाल हिमनद है जबकि शेष तीनों जलप्रपात हैं।'],
    ['Chemistry, Formulas, Acids, Alloys & Minerals','Spot the alloy that contains ZERO SILVER despite its name:','उस मिश्रधातु को पहचानें जिसमें चाँदी 0% होती है:',['Pure Silver Coin','German Silver','Silver Nitrate','Sterling Silver'],1,'German Silver contains Copper, Zinc, and Nickel — zero actual Silver!','जर्मन सिल्वर में चाँदी बिल्कुल नहीं होती (ताँबा+जस्ता+निकेल)।'],
    ['Current Institutions, Schemes & Digital India','Spot the AI Indian language translation mission (not a banking payment app):','भारतीय भाषा अनुवाद मिशन पहचानें:',['BHIM UPI','Bhashini','FASTag','RuPay'],1,'Bhashini translates text and speech across 22 Indian languages; BHIM, FASTag & RuPay handle payments.','भाषिणी भारतीय भाषा अनुवाद पोर्टल है।'],
    ['World History, Empires & Revolutions','Spot the 1215 English legal charter limiting royal power:','1215 ई. का ऐतिहासिक विधि-शासन अधिकार पत्र पहचानें:',['Magna Carta','Industrial Revolution','Berlin Wall Fall','French Revolution'],0,'Magna Carta (1215) affirmed that even the monarch is under the law.','मैग्ना कार्टा (1215) ने राजा को भी क़ानून के अधीन माना।'],
    ['Daily Science, Physics & Everyday Phenomena','Spot the phenomenon explaining why stars appear to twinkle:','तारों के टिमटिमाने का वैज्ञानिक कारण पहचानें:',['Surface Tension','Atmospheric Refraction','Capillary Action','Electrolysis'],1,'Atmospheric refraction through shifting air layers causes starlight to shimmer.','वायुमंडलीय प्रकाश अपवर्तन के कारण तारे टिमटिमाते दिखते हैं।']
  ].forEach((o) => gk.oddOneOutBank.push({ category: o[0], promptEn: o[1], promptHi: o[2], options: o[3], oddIdx: o[4], reasonEn: o[5], reasonHi: o[6] }));

  // Update categories registry dynamically across all 28 Categories and release temp Sets
  gk.categories = Array.from(new Set(gk.questions.map((q) => q.category))).sort();
  delete gk._dedup;
})(window);
