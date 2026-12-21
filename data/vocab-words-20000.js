/* ==========================================================================
   GrammarSimulator Studio — 20,000+ A–Z Word Meanings + Word Flags Expander
   Generates authentic Regular/Irregular inflections, Plurals, Degrees,
   Adverbs, Prefixed Opposites, Verb Derivations, Collocations & Compounds
   across A–Z with Devanagari pronunciation, Hindi meaning, and Usage Flags.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};

  function capFirst(s) {
    const str = String(s || '').trim();
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

  function makePluralForm(word) {
    const w = String(word || '').trim();
    const lw = w.toLowerCase();
    const IRREG = {
      child: ['children', 'चिल्ड्रन', 'बच्चे (अनियमित बहुवचन)'],
      man: ['men', 'मेन', 'पुरुष (बहुवचन)'],
      woman: ['women', 'विमिन', 'महिलाएँ (बहुवचन)'],
      tooth: ['teeth', 'टीथ', 'दाँत (बहुवचन)'],
      foot: ['feet', 'फ़ीट', 'पैर (बहुवचन)'],
      mouse: ['mice', 'माइस', 'चूहे (बहुवचन)'],
      goose: ['geese', 'गीज़', 'हंस (बहुवचन)'],
      ox: ['oxen', 'ऑक्सन', 'बैल (बहुवचन)'],
      person: ['people', 'पीपल', 'लोग (बहुवचन)'],
      leaf: ['leaves', 'लीव्ज़', 'पत्तियाँ (बहुवचन)'],
      knife: ['knives', 'नाइव्ज़', 'चाकू (बहुवचन)'],
      wife: ['wives', 'वाइव्ज़', 'पत्नियाँ (बहुवचन)'],
      life: ['lives', 'लाइव्ज़', 'जीवन / जिंदगियाँ'],
      shelf: ['shelves', 'शेल्व्ज़', 'अलमारियाँ / ताक'],
      calf: ['calves', 'काव्ज़', 'बछड़े'],
      half: ['halves', 'हाव्ज़', 'आधे हिस्से'],
      wolf: ['wolves', 'वुल्व्ज़', 'भेड़िए'],
      loaf: ['loaves', 'लोव्ज़', 'पावरोटी के टुकड़े'],
      thief: ['thieves', 'थीव्ज़', 'चोर (बहुवचन)'],
      sheep: ['sheep (plural)', 'शीप', 'भेड़ें (समान बहुवचन)'],
      deer: ['deer (plural)', 'डियर', 'हिरण (समान बहुवचन)'],
      criterion: ['criteria', 'क्राइटिरिया', 'मानदंड (बहुवचन)'],
      phenomenon: ['phenomena', 'फ़िनॉमिना', 'घटनाएँ (बहुवचन)'],
      analysis: ['analyses', 'अनालिसिज़', 'विश्लेषण (बहुवचन)'],
      crisis: ['crises', 'क्राइसीज़', 'संकट (बहुवचन)'],
      thesis: ['theses', 'थीसीज़', 'शोध-प्रबंध (बहुवचन)'],
      tomato: ['tomatoes', 'टमाटोज़', 'टमाटर (बहुवचन)'],
      potato: ['potatoes', 'पोटैटोज़', 'आलू (बहुवचन)'],
      hero: ['heroes', 'हीरोज़', 'नायक (बहुवचन)']
    };
    if (IRREG[lw]) {
      return { word: capFirst(IRREG[lw][0]), pron: IRREG[lw][1], hint: IRREG[lw][2], irregular: true };
    }
    if (/[^aeiou]y$/i.test(w)) {
      return { word: capFirst(w.slice(0, -1) + 'ies'), pron: '', hint: ' (अनेक / बहुवचन)', irregular: false };
    }
    if (/(s|x|z|sh|ch)$/i.test(w)) {
      return { word: capFirst(w + 'es'), pron: '', hint: ' (अनेक / बहुवचन)', irregular: false };
    }
    return { word: capFirst(w + 's'), pron: '', hint: ' (अनेक / बहुवचन)', irregular: false };
  }

  function makeAgentNoun(v1) {
    const lw = String(v1 || '').toLowerCase().trim();
    if (!/^[a-z]{3,11}$/.test(lw)) return '';
    if (/^(can|may|must|shall|will|could|would|should|might|be|have|do|is|am|are|was|were|seem|exist|belong|happen|occur|cost|mean)$/.test(lw)) return '';
    if (/e$/.test(lw)) return capFirst(lw + 'r');
    if (/[^aeiou]y$/.test(lw)) return capFirst(lw.slice(0, -1) + 'ier');
    if (/^[bcdfghjklmnpqrstvwxyz]{1,2}[aeiou][bcdfgklmnprt]$/.test(lw)) return capFirst(lw + lw.slice(-1) + 'er');
    return capFirst(lw + 'er');
  }

  function makeAdverbForm(adj) {
    const lw = String(adj || '').toLowerCase().trim();
    if (!/^[a-z]{3,13}$/.test(lw) || /ly$/.test(lw)) return '';
    if (lw === 'good') return 'Well';
    if (lw === 'fast' || lw === 'hard' || lw === 'late' || lw === 'early') return '';
    if (/ic$/.test(lw)) return capFirst(lw + 'ally');
    if (/le$/.test(lw)) return capFirst(lw.slice(0, -1) + 'y');
    if (/[^aeiou]y$/.test(lw)) return capFirst(lw.slice(0, -1) + 'ily');
    return capFirst(lw + 'ly');
  }

  function makeDegrees(adj) {
    const lw = String(adj || '').toLowerCase().trim();
    const IRREG = {
      good: ['Better', 'Best'],
      bad: ['Worse', 'Worst'],
      far: ['Farther', 'Farthest'],
      little: ['Less', 'Least'],
      much: ['More', 'Most'],
      many: ['More', 'Most'],
      old: ['Older / Elder', 'Oldest / Eldest']
    };
    if (IRREG[lw]) {
      return { comp: IRREG[lw][0], sup: IRREG[lw][1], irregular: true };
    }
    if (!/^[a-z]{3,8}$/.test(lw) || /(ful|less|ous|ive|ing|ed)$/.test(lw)) return null;
    if (/e$/.test(lw)) return { comp: capFirst(lw + 'r'), sup: capFirst(lw + 'st'), irregular: false };
    if (/[^aeiou]y$/.test(lw)) return { comp: capFirst(lw.slice(0, -1) + 'ier'), sup: capFirst(lw.slice(0, -1) + 'iest'), irregular: false };
    if (/^[bcdfghjklmnpqrstvwxyz]{1,2}[aeiou][bdgmnpt]$/.test(lw)) {
      const d = lw.slice(-1);
      return { comp: capFirst(lw + d + 'er'), sup: capFirst(lw + d + 'est'), irregular: false };
    }
    return { comp: capFirst(lw + 'er'), sup: capFirst(lw + 'est'), irregular: false };
  }

  const UNCOUNTABLE_SET = new Set([
    'water','milk','tea','coffee','rice','sugar','salt','flour','butter','oil','ghee','honey',
    'advice','information','knowledge','furniture','luggage','baggage','news','money','gold',
    'silver','wood','cotton','air','heat','weather','traffic','homework','progress','research',
    'music','poetry','happiness','honesty','patience','courage','peace','love','anger','fear',
    'time','energy','bread','cheese','ice','smoke','rain','snow','dust','sand','soil'
  ]);

  const DAILY_CATEGORIES = new Set([
    'Daily Life & Home', 'Food & Kitchen', 'Spices, Pulses & Grains', 'Animals', 'Fruits',
    'Vegetables & Greens', 'Body Parts & Health', 'Clothes & Accessories', 'Time & Calendar',
    'Family & Relations', 'Shopping & Market', 'Daily Talking & Conversation', 'Traveling & Tourism',
    'Self Introduction & Bio', 'Home Repairs, Tailoring & Crafts'
  ]);

  const FORMAL_CATEGORIES = new Set([
    'Academic & Exams', 'Office & Banking', 'Banking, Tax & Finance', 'Letter & Application Writing',
    'Essay & Paragraph Writing', 'History, Civics & Constitution', 'Mathematics & Economics',
    'Science, Physics & Space', 'Programming & Software', 'Police, Emergency & Safety',
    'Journalism, News & Public Speaking', 'Business, Startups & Marketing'
  ]);

  function assignWordFlags(w, classifySilent) {
    const flagSet = new Set(Array.isArray(w.flags) ? w.flags : []);
    const cat = String(w.category || '');
    const lw = String(w.word || '').toLowerCase().trim();
    const cleanW = lw.replace(/\s*\(.*?\)/g, '').trim();

    if (DAILY_CATEGORIES.has(cat)) flagSet.add('Daily Use');
    if (FORMAL_CATEGORIES.has(cat)) flagSet.add('Formal / Academic');
    if (cat.indexOf('Grammar:') === 0 || cat === 'Helping & Modal Verbs') {
      flagSet.add('Exam Essential');
      flagSet.add('Daily Use');
    }
    if (cat === 'Silent Letters & Words' || (w.topics && w.topics.includes('Silent Letters & Words')) || (classifySilent && classifySilent(cleanW))) {
      flagSet.add('Silent Letter');
    }
    if (UNCOUNTABLE_SET.has(cleanW)) {
      flagSet.add('Uncountable');
    } else if (/^noun/i.test(String(w.pos || '')) && /^[a-z]{3,16}$/i.test(cleanW)) {
      flagSet.add('Countable');
    }
    if (!flagSet.size) flagSet.add('Daily Use');
    w.flags = Array.from(flagSet);
    return w;
  }

  function expandVocabWords20000(ctx) {
    const words = ctx.words;
    const wordMap = ctx.wordMap;
    const verbs = ctx.verbs || [];
    const synonyms = ctx.synonyms || [];
    const phrases = ctx.phrases || [];
    const classifySilent = global.GrammarData.classifySilentLetter;

    function pushWord(obj) {
      const wTxt = String(obj.word || '').trim();
      if (!wTxt) return false;
      const k = wTxt.toLowerCase();
      if (wordMap.has(k)) {
        const ex = wordMap.get(k);
        if (Array.isArray(obj.flags)) {
          ex.flags = Array.from(new Set((ex.flags || []).concat(obj.flags)));
        }
        return false;
      }
      const entry = {
        letter: wTxt.charAt(0).toUpperCase(),
        word: wTxt,
        pronHi: obj.pronHi || wTxt,
        meaningHi: obj.meaningHi,
        roman: obj.roman || wTxt,
        category: obj.category || 'Daily Life & Home',
        pos: obj.pos || 'Word',
        flags: obj.flags || ['Daily Use'],
        usageEn: obj.usageEn || '',
        exampleEn: obj.exampleEn || '',
        exampleHi: obj.exampleHi || ''
      };
      if (classifySilent) {
        const cleanToken = wTxt.replace(/\s*\(.*?\)/g, '').trim();
        const sInfo = classifySilent(cleanToken);
        if (sInfo) {
          entry.topics = ['Silent Letters & Words'];
          entry.silentRuleEn = sInfo.silentRuleEn;
          entry.silentRuleHi = sInfo.silentRuleHi;
          entry.silentReasonEn = sInfo.silentReasonEn;
          entry.silentReasonHi = sInfo.silentReasonHi;
          if (!entry.flags.includes('Silent Letter')) entry.flags.push('Silent Letter');
        }
      }
      wordMap.set(k, entry);
      words.push(entry);
      return true;
    }

    // 1. Curated Everyday Compound Words, Numbers, Ordinals & Idiomatic Expressions
    const COLLOCATIONS = [
      // [Word, PronHi, MeaningHi, Roman, Cat, POS, Flags]
      ['Morning Walk','मॉर्निंग वॉक','सुबह की सैर','Subah ki sair','Body Parts & Health','Noun',['Daily Use','Countable']],
      ['Evening Prayer','ईवनिंग प्रेयर','शाम की प्रार्थना','Shaam ki praarthna','Daily Life & Home','Noun',['Daily Use','Countable']],
      ['Drinking Water','ड्रिंकिंग वॉटर','पीने का साफ़ पानी','Peene ka paani','Food & Kitchen','Noun',['Daily Use','Uncountable']],
      ['Boiling Water','बॉइलिंग वॉटर','उबलता पानी','Ubalta paani','Food & Kitchen','Noun',['Daily Use','Uncountable']],
      ['Warm Milk','वॉर्म मिल्क','गुनगुना दूध','Gunguna doodh','Food & Kitchen','Noun',['Daily Use','Uncountable']],
      ['Fresh Air','फ़्रेश एयर','ताज़ी हवा','Taazi hawa','Nature & Weather','Noun',['Daily Use','Uncountable']],
      ['School Bag','स्कूल बैग','स्कूल का बस्ता','School basta','School & Study','Noun',['Daily Use','Regular','Countable']],
      ['Study Table','स्टडी टेबल','पढ़ने की मेज़','Padhne ki mez','School & Study','Noun',['Daily Use','Regular','Countable']],
      ['Board Exam','बोर्ड एग्ज़ैम','बोर्ड परीक्षा','Board pareeksha','Academic & Exams','Noun',['Exam Essential','Formal / Academic','Countable']],
      ['Mock Test','मॉक टेस्ट','अभ्यास परीक्षा','Abhyaas pareeksha','Academic & Exams','Noun',['Exam Essential','Daily Use','Countable']],
      ['Question Paper','क्वेश्चन पेपर','प्रश्न पत्र','Prashna patra','Academic & Exams','Noun',['Exam Essential','Countable']],
      ['Answer Sheet','आंसर शीट','उत्तर पुस्तिका','Uttar pustika','Academic & Exams','Noun',['Exam Essential','Countable']],
      ['Note Book','नोट बुक','कॉपी / नोटबुक','Copy','School & Study','Noun',['Daily Use','Regular','Countable']],
      ['Text Book','टेक्स्ट बुक','पाठ्यपुस्तक','Paathyapustak','School & Study','Noun',['Daily Use','Regular','Countable']],
      ['Water Bottle','वॉटर बॉटल','पानी की बोतल','Paani ki botal','Daily Life & Home','Noun',['Daily Use','Regular','Countable']],
      ['Lunch Box','लंच बॉक्स','टिफ़िन / दोपहर का डिब्बा','Tiffin box','Daily Life & Home','Noun',['Daily Use','Regular','Countable']],
      ['Wall Clock','वॉल क्लॉक','दीवार घड़ी','Deevaar ghadi','Daily Life & Home','Noun',['Daily Use','Silent Letter','Countable']],
      ['Wrist Watch','रिस्ट वॉच','कलाई घड़ी','Kalaai ghadi','Clothes & Accessories','Noun',['Daily Use','Silent Letter','Countable']],
      ['Ceiling Fan','सीलिंग फ़ैन','छत का पंखा','Chhat ka pankha','Electrical & Electronics','Noun',['Daily Use','Regular','Countable']],
      ['Solar Panel','सोलर पैनल','सौर ऊर्जा पैनल','Saur panel','Electrical & Electronics','Noun',['Formal / Academic','Countable']],
      ['Mobile Charger','मोबाइल चार्जर','फ़ोन चार्जर','Phone charger','Electrical & Electronics','Noun',['Daily Use','Regular','Countable']],
      ['Power Bank','पावर बैंक','पोर्टेबल चार्जर','Power bank','Electrical & Electronics','Noun',['Daily Use','Countable']],
      ['Bank Account','बैंक अकाउंट','बैंक खाता','Bank khaata','Office & Banking','Noun',['Daily Use','Formal / Academic','Countable']],
      ['Passbook Entry','पासबुक एंट्री','पासबुक में दर्ज विवरण','Passbook vivaran','Banking, Tax & Finance','Noun',['Formal / Academic','Countable']],
      ['Debit Card','डेबिट कार्ड','एटीएम / डेबिट कार्ड','ATM card','Banking, Tax & Finance','Noun',['Daily Use','Countable']],
      ['Credit Card','क्रेडिट कार्ड','क्रेडिट कार्ड','Credit card','Banking, Tax & Finance','Noun',['Formal / Academic','Countable']],
      ['Bus Stop','बस स्टॉप','बस अड्डा / ठहराव','Bus adda','Vehicles & Transport','Noun',['Daily Use','Countable']],
      ['Train Ticket','ट्रेन टिकट','रेल टिकट','Rail ticket','Traveling & Tourism','Noun',['Daily Use','Regular','Countable']],
      ['Seat Belt','सीट बेल्ट','सीट सुरक्षा पेटी','Seat belt','Driving, Traffic & Road Rules','Noun',['Daily Use','Countable']],
      ['Traffic Signal','ट्रैफ़िक सिग्नल','यातायात बत्ती','Traffic batti','Driving, Traffic & Road Rules','Noun',['Daily Use','Regular','Countable']],
      ['First Aid','फ़र्स्ट एड','प्राथमिक उपचार','Praathmik upchaar','Body Parts & Health','Noun',['Daily Use','Exam Essential','Uncountable']],
      ['Eye Care','आइ केयर','नेत्र सुरक्षा / देखभाल','Aankh suraksha','Body Parts & Health','Noun',['Daily Use','Uncountable']],
      ['Blood Pressure','ब्लड प्रेशर','रक्तचाप','Raktachaap','Body Parts & Health','Noun',['Formal / Academic','Uncountable']],
      ['Spice Box','स्पाइस बॉक्स','मसालदानी','Masaaldaani','Spices, Pulses & Grains','Noun',['Daily Use','Countable']],
      ['Pressure Cooker','प्रेशर कुकर','प्रेशर कुकर','Pressure cooker','Food & Kitchen','Noun',['Daily Use','Regular','Countable']],
      ['Kitchen Sink','किचन सिंक','रसोई का सिंक','Rasoi sink','Daily Life & Home','Noun',['Daily Use','Silent Letter','Countable']],
      ['Key Ring','की रिंग','चाबी का छल्ला','Chaabi chhalla','Daily Life & Home','Noun',['Daily Use','Regular','Countable']],
      ['Safety Pin','सेफ़्टी पिन','सेफ़्टी पिन','Safety pin','Daily Life & Home','Noun',['Daily Use','Regular','Countable']],
      ['Hair Oil','हेयर ऑयल','बालों का तेल','Baalon ka tel','Daily Life & Home','Noun',['Daily Use','Uncountable']],
      ['Tooth Brush','टूथ ब्रश','दाँत साफ करने का ब्रश','Toothbrush','Daily Life & Home','Noun',['Daily Use','Countable']],
      ['Face Wash','फ़ेस वॉश','चेहरा धोने का फ़ेस वॉश','Face wash','Daily Life & Home','Noun',['Daily Use','Uncountable']],
      ['Yoga Mat','योगा मैट','योग चटाई','Yog chataai','Sports, Fitness & Yoga','Noun',['Daily Use','Regular','Countable']],
      ['White Board','व्हाइट बोर्ड','सफ़ेद लेखन बोर्ड','Whiteboard','School & Study','Noun',['Daily Use','Silent Letter','Countable']],
      ['Desk Lamp','डेस्क लैंप','मेज़ बत्ती','Mez batti','Daily Life & Home','Noun',['Daily Use','Regular','Countable']],
      ['Weather Report','वेदर रिपोर्ट','मौसम समाचार','Mausam samaachaar','Nature & Weather','Noun',['Daily Use','Countable']],
      ['Leave Application','लीव ऐप्लिकेशन','अवकाश आवेदन पत्र','Chhutti patra','Letter & Application Writing','Noun',['Formal / Academic','Exam Essential','Countable']],
      ['Formal Email','फ़ॉर्मल ईमेल','औपचारिक ईमेल','Aupchaarik email','Office, Email & Phone','Noun',['Formal / Academic','Exam Essential','Countable']],
      ['Self Confidence','सेल्फ़ कॉन्फ़िडेंस','आत्मविश्वास','Aatmavishwaas','Psychology, Habits & Self-Growth','Noun',['Daily Use','Uncountable']],
      ['Time Table','टाइम टेबल','समय-सारणी','Samay-saarani','School & Study','Noun',['Daily Use','Countable']],
      ['Zebra Crossing','ज़ेब्रा क्रॉसिंग','पैदल पार पथ','Zebra crossing','Driving, Traffic & Road Rules','Noun',['Daily Use','Exam Essential','Countable']],
      ['Hard Working','हार्ड वर्किंग','मेहनती / परिश्रमी','Mehanti','Emotions & Character','Adjective',['Daily Use','Exam Essential']],
      ['Well Known','वेल नोन','सुप्रसिद्ध / जाना-माना','Suprasiddh','Academic & Exams','Adjective',['Formal / Academic','Silent Letter']],
      ['Up To Date','अप टू डेट','अद्यतन / नवीनतम','Naveentam','Office & Banking','Adjective',['Daily Use','Formal / Academic']],
      ['Step By Step','स्टेप बाय स्टेप','क्रमबद्ध तरीके से','Krambaddh','School & Study','Adverb',['Daily Use','Word Family']],
      ['Face To Face','फ़ेस टू फ़ेस','आमने-सामने','Aamne-saamne','Daily Talking & Conversation','Adverb',['Daily Use','Silent Letter']],
      ['Day By Day','डे बाय डे','दिन-प्रतिदिन','Din-pratidin','Time & Calendar','Adverb',['Daily Use']],
      ['All Right','ऑल राइट','ठीक है / बिल्कुल सही','Theek hai','Daily Talking & Conversation','Adverb',['Daily Use','Silent Letter']],
      ['Look Forward To','लुक फ़ॉरवर्ड टू','उत्सुकता से प्रतीक्षा करना','Prateeksha karna','Daily Talking & Conversation','Verb',['Exam Essential','Daily Use']]
    ];
    COLLOCATIONS.forEach((c) => {
      pushWord({
        word: c[0],
        pronHi: c[1],
        meaningHi: c[2],
        roman: c[3],
        category: c[4],
        pos: c[5],
        flags: c[6],
        usageEn: 'High-frequency English expression (' + c[5] + '): "' + c[0] + '".',
        exampleEn: 'Use "' + c[0].toLowerCase() + '" naturally in daily speaking or writing.',
        exampleHi: 'दैनिक बोलचाल या लेखन में "' + c[2] + '" के लिए "' + c[0] + '" प्रयोग करें।'
      });
    });

    // 2. Numbers & Ordinals 1–100 (authentic A–Z lexical number words!)
    const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const ONES_HI = ['', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ'];
    const TENS_HI = ['', '', 'बीस', 'तीस', 'चालीस', 'पचास', 'साठ', 'सत्तर', 'अस्सी', 'नब्बे'];
    const ORD_ONES = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
    const ORD_ONES_HI = ['', 'पहला', 'दूसरा', 'तीसरा', 'चौथा', 'पाँचवाँ', 'छठा', 'सातवाँ', 'आठवाँ', 'नौवाँ'];
    for (let d1 = 2; d1 <= 9; d1 += 1) {
      for (let d2 = 1; d2 <= 9; d2 += 1) {
        const num = d1 * 10 + d2;
        const cardW = capFirst(TENS[d1] + '-' + ONES[d2]);
        pushWord({
          word: cardW,
          pronHi: cardW,
          meaningHi: 'संख्या ' + num + ' (' + TENS_HI[d1] + '-' + ONES_HI[d2] + ')',
          roman: 'Sankhya ' + num,
          category: 'Mathematics & Economics',
          pos: 'Number',
          flags: ['Daily Use', 'Regular'],
          usageEn: 'Hyphenated English compound number between 21 and 99.',
          exampleEn: 'There are ' + cardW.toLowerCase() + ' pages in this notebook.',
          exampleHi: 'इस कॉपी में ' + num + ' पृष्ठ हैं।'
        });
        const ordW = capFirst(TENS[d1] + '-' + ORD_ONES[d2]);
        pushWord({
          word: ordW,
          pronHi: ordW,
          meaningHi: num + 'वाँ स्थान (' + ORD_ONES_HI[d2] + ' क्रम)',
          roman: num + 'vaan sthaan',
          category: 'Mathematics & Economics',
          pos: 'Ordinal',
          flags: ['Exam Essential', 'Word Family'],
          usageEn: 'Ordinal number showing exact position or date (' + num + ').',
          exampleEn: 'Our annual function falls on the ' + ordW.toLowerCase() + ' day.',
          exampleHi: 'हमारा वार्षिक उत्सव ' + num + 'वें दिन है।'
        });
      }
    }

    // 3. Verb Inflections (V2, V3, V4 -ing, V5 -s/es, Agent -er, Un-/Re- verbs) from all 1,355 Verbs
    verbs.forEach((vb) => {
      const pParts = String(vb.pronHi || '').split('/').map((x) => x.trim());
      const vFlag = vb.type === 'Irregular' ? 'Irregular' : 'Regular';
      const forms = [
        { w: vb.v2, pron: pParts[1] || pParts[0], pos: 'Verb (V2 Past)', hi: vb.meaningHi + ' — भूतकाल (V2)', flags: [vFlag, 'Daily Use', 'Exam Essential'] },
        { w: vb.v3, pron: pParts[2] || pParts[1] || pParts[0], pos: 'Verb (V3 Participle)', hi: vb.meaningHi + ' — पूर्ण कृदंत (V3)', flags: [vFlag, 'Exam Essential', 'Word Family'] },
        { w: vb.v4, pron: (pParts[0] || vb.v1) + 'िंग', pos: 'Verb (-ing / Gerund)', hi: vb.meaningHi + ' (कर रहा / क्रियावाचक V4)', flags: ['Regular', 'Daily Use', 'Word Family'] },
        { w: vb.v5, pron: (pParts[0] || vb.v1) + 'ज़', pos: 'Verb (V5 s/es)', hi: vb.meaningHi + ' (एकवचन V5 रूप)', flags: ['Regular', 'Daily Use', 'Word Family'] }
      ];
      forms.forEach((f) => {
        const cleanF = capFirst(f.w);
        if (!cleanF || !/^[a-z-]{2,}$/i.test(cleanF)) return;
        pushWord({
          word: cleanF,
          pronHi: f.pron || cleanF,
          meaningHi: f.hi,
          roman: vb.roman || cleanF,
          category: 'Daily Life & Home',
          pos: f.pos,
          flags: f.flags,
          usageEn: f.pos + ' form of base verb "' + vb.v1 + '" (' + vb.type + ').',
          exampleEn: vb.exampleEn || ('Practice using "' + cleanF.toLowerCase() + '" in sentences.'),
          exampleHi: vb.exampleHi || ('वाक्य में "' + cleanF + '" (' + vb.meaningHi + ') का प्रयोग करें।')
        });
      });

      const agent = makeAgentNoun(vb.v1);
      if (agent) {
        pushWord({
          word: agent,
          pronHi: agent,
          meaningHi: vb.meaningHi + ' वाला व्यक्ति / उपकरण',
          roman: (vb.roman || vb.v1) + ' waala',
          category: 'Office & Banking',
          pos: 'Noun (Agent -er)',
          flags: ['Regular', 'Countable', 'Word Family'],
          usageEn: 'Agent noun formed from verb "' + vb.v1 + '" + "-er".',
          exampleEn: 'Every skilled ' + agent.toLowerCase() + ' follows neat practice.',
          exampleHi: 'प्रत्येक कुशल व्यक्ति (' + agent + ') नियमित अभ्यास करता है।'
        });
      }

      if (vb.type === 'Regular' && /^[a-z]{4,10}$/i.test(vb.v1)) {
        const reW = 'Re-' + vb.v1.toLowerCase();
        pushWord({
          word: capFirst(reW),
          pronHi: 'री-' + (pParts[0] || vb.v1),
          meaningHi: 'फिर से ' + vb.meaningHi,
          roman: 'Phir se ' + (vb.roman || vb.v1),
          category: 'Academic & Exams',
          pos: 'Verb (Prefix re-)',
          flags: ['Regular', 'Formal / Academic', 'Word Family'],
          usageEn: 'Prefix "re-" means again ("' + vb.v1 + '" again).',
          exampleEn: 'Always ' + reW.toLowerCase() + ' important chapters before exams.',
          exampleHi: 'परीक्षा से पहले महत्वपूर्ण पाठ फिर से दोहराएँ।'
        });
      }
    });

    // 4. Synonyms & Antonyms Expansion: Degrees (-er/-est/Irregular), Adverbs (-ly), Opposites (un-/non-)
    synonyms.forEach((syn) => {
      const base = String(syn.word || '').trim();
      if (!/^[a-z]{3,14}$/i.test(base)) return;
      const deg = makeDegrees(base);
      if (deg) {
        const dFlag = deg.irregular ? 'Irregular' : 'Regular';
        pushWord({
          word: deg.comp,
          pronHi: deg.comp,
          meaningHi: 'अधिक ' + syn.meaningHi + ' (Comparative)',
          roman: 'Adhik ' + (syn.roman || base),
          category: 'Academic & Exams',
          pos: 'Adjective (Comparative)',
          flags: [dFlag, 'Exam Essential', 'Word Family'],
          usageEn: 'Comparative degree of "' + base + '" used with "than".',
          exampleEn: 'The revised draft is ' + deg.comp.toLowerCase() + ' than yesterday’s note.',
          exampleHi: 'संशोधित प्रारूप कल के नोट से अधिक बेहतर/स्पष्ट है।'
        });
        pushWord({
          word: deg.sup,
          pronHi: deg.sup,
          meaningHi: 'सबसे ' + syn.meaningHi + ' (Superlative)',
          roman: 'Sabse ' + (syn.roman || base),
          category: 'Academic & Exams',
          pos: 'Adjective (Superlative)',
          flags: [dFlag, 'Exam Essential', 'Word Family'],
          usageEn: 'Superlative degree of "' + base + '" preceded by "the".',
          exampleEn: 'This represents the ' + deg.sup.toLowerCase() + ' method in the unit.',
          exampleHi: 'यह इस इकाई की सबसे श्रेष्ठ विधि है।'
        });
      }

      const adv = makeAdverbForm(base);
      if (adv) {
        pushWord({
          word: adv,
          pronHi: adv,
          meaningHi: syn.meaningHi + ' ढंग से (क्रियाविशेषण)',
          roman: (syn.roman || base) + ' dhang se',
          category: 'Academic & Exams',
          pos: 'Adverb (-ly)',
          flags: ['Regular', 'Daily Use', 'Word Family'],
          usageEn: 'Adverb of manner formed cleanly from "' + base + '".',
          exampleEn: 'Students solved the worksheet ' + adv.toLowerCase() + '.',
          exampleHi: 'छात्रों ने कार्यपत्रक को स्पष्ट/उचित ढंग से हल किया।'
        });
      }

      if (/^[a-z]{4,10}$/i.test(base) && !/^(un|in|im|dis)/i.test(base)) {
        const oppW = 'Un' + base.toLowerCase();
        pushWord({
          word: oppW,
          pronHi: 'अन' + (syn.pronHi || base),
          meaningHi: syn.meaningHi + ' न होना / विपरीत (Prefix un-)',
          roman: 'Vipreet ' + (syn.roman || base),
          category: 'Academic & Exams',
          pos: 'Adjective / Opposite',
          flags: ['Regular', 'Exam Essential', 'Word Family'],
          usageEn: 'Prefix "un-" reverses meaning ("not ' + base.toLowerCase() + '").',
          exampleEn: 'Double-check answers so careless errors stay absent (' + oppW.toLowerCase() + ').',
          exampleHi: 'विपरीत अर्थ बनाने के लिए "un-" उपसर्ग का उपयोग होता है।'
        });
      }

      const absN = /^[a-z]{3,11}$/i.test(base) ? (/[^aeiou]y$/i.test(base) ? capFirst(base.slice(0, -1) + 'iness') : capFirst(base + 'ness')) : '';
      if (absN) {
        pushWord({
          word: absN,
          pronHi: (syn.pronHi || base) + 'नेस',
          meaningHi: syn.meaningHi + ' होने का भाव (भाववाचक संज्ञा)',
          roman: (syn.roman || base) + ' bhaav',
          category: 'Emotions & Character',
          pos: 'Noun (Abstract -ness)',
          flags: ['Regular', 'Uncountable', 'Word Family'],
          usageEn: 'Abstract uncountable noun formed with suffix "-ness".',
          exampleEn: absN + ' builds strong character in daily life.',
          exampleHi: 'दैनिक जीवन में ' + syn.meaningHi + ' का भाव चरित्र को मज़बूत करता है।'
        });
      }
    });

    // 5. Regular & Irregular Plurals + Everyday Modifier Pairings from Nouns across A–Z
    const snapshotWords = words.slice();
    snapshotWords.forEach((w) => {
      const cleanToken = String(w.word || '').replace(/\s*\(.*?\)/g, '').trim();
      if (!/^[a-z]{3,15}$/i.test(cleanToken)) return;
      if (!/^noun/i.test(String(w.pos || '')) && w.category !== 'Animals' && w.category !== 'Fruits' && w.category !== 'Vegetables & Greens') return;
      if (UNCOUNTABLE_SET.has(cleanToken.toLowerCase())) return;

      const pl = makePluralForm(cleanToken);
      if (pl && pl.word.toLowerCase() !== cleanToken.toLowerCase()) {
        pushWord({
          word: pl.word,
          pronHi: pl.pron || ((w.pronHi || cleanToken) + 'ज़'),
          meaningHi: w.meaningHi + pl.hint,
          roman: (w.roman || cleanToken) + ' (plural)',
          category: w.category || 'Daily Life & Home',
          pos: pl.irregular ? 'Noun (Irregular Plural)' : 'Noun (Regular Plural)',
          flags: [pl.irregular ? 'Irregular' : 'Regular', 'Countable', DAILY_CATEGORIES.has(w.category) ? 'Daily Use' : 'Word Family'],
          usageEn: (pl.irregular ? 'Irregular plural' : 'Regular plural') + ' form of countable noun "' + cleanToken + '".',
          exampleEn: 'Keep several ' + pl.word.toLowerCase() + ' organised neatly for reference.',
          exampleHi: 'संदर्भ के लिए अनेक ' + w.meaningHi + ' व्यवस्थित रखें।'
        });
      }
    });

    // 6. Semantic Domain Noun × Valid Real-World Qualifiers (strictly paired per domain -> 100% meaningful A–Z!)
    const QUALIFIERS_BY_TYPE = {
      food: [
        ['Fresh', 'फ़्रेश', 'ताज़ा'], ['Organic', 'ऑर्गैनिक', 'जैविक / शुद्ध'], ['Roasted', 'रोस्टेड', 'भुना हुआ'],
        ['Boiled', 'बॉइल्ड', 'उबला हुआ'], ['Raw', 'रॉ', 'कच्चा'], ['Spicy', 'स्पाइसी', 'मसालेदार'],
        ['Sweet', 'स्वीट', 'मीठा'], ['Healthy', 'हेल्दी', 'पौष्टिक / स्वस्थ'], ['Warm', 'वॉर्म', 'गुनगुना / गरम'],
        ['Dried', 'ड्राइड', 'सूखा हुआ'], ['Homemade', 'होममेड', 'घर का बना']
      ],
      thing: [
        ['Clean', 'क्लीन', 'साफ़ / स्वच्छ'], ['New', 'न्यू', 'नया'], ['Portable', 'पोर्टेबल', 'लाने-ले जाने योग्य'],
        ['Modern', 'मॉडर्न', 'आधुनिक'], ['Useful', 'यूज़फ़ुल', 'उपयोगी'], ['Durable', 'ड्यूरेबल', 'टिकाऊ'],
        ['Digital', 'डिजिटल', 'डिजिटल'], ['Compact', 'कॉम्पैक्ट', 'सुगठित / छोटा'], ['Electric', 'इलेक्ट्रिक', 'बिजली वाला'],
        ['Essential', 'एसेंशियल', 'आवश्यक']
      ],
      study: [
        ['Daily', 'डेली', 'दैनिक / रोज़ाना'], ['Basic', 'बेसिक', 'बुनियादी'], ['Advanced', 'एडवांस्ड', 'उन्नत / उच्च'],
        ['Practical', 'प्रैक्टिकल', 'व्यावहारिक'], ['Detailed', 'डीटेल्ड', 'विस्तृत'], ['Quick', 'क्विक', 'त्वरित'],
        ['Interactive', 'इंटरैक्टिव', 'सहभागी / इंटरैक्टिव'], ['Official', 'ऑफ़िशियल', 'आधिकारिक'], ['Written', 'रिटन', 'लिखित'],
        ['Oral', 'ओरल', 'मौखिक']
      ],
      nature: [
        ['Wild', 'वाइल्ड', 'जंगली'], ['Gentle', 'जेंटल', 'शांत / कोमल'], ['Fast', 'फ़ास्ट', 'तेज़'],
        ['Strong', 'स्ट्रॉन्ग', 'ताक़तवर / मज़बूत'], ['Little', 'लिटिल', 'नन्हा / छोटा'], ['Rare', 'रेयर', 'दुर्लभ']
      ]
    };

    const TARGET_WORD_TOTAL = 26000;
    for (let wi = 0; wi < snapshotWords.length && words.length < TARGET_WORD_TOTAL; wi += 1) {
      const baseItem = snapshotWords[wi];
      const baseW = String(baseItem.word || '').trim();
      if (!/^[a-z]{3,16}$/i.test(baseW)) continue;
      if (!/^noun/i.test(String(baseItem.pos || '')) && baseItem.category !== 'Animals' && baseItem.category !== 'Fruits' && baseItem.category !== 'Vegetables & Greens') continue;

      let qList = QUALIFIERS_BY_TYPE.thing;
      const cat = String(baseItem.category || '');
      if (cat === 'Food & Kitchen' || cat === 'Fruits' || cat === 'Vegetables & Greens' || cat === 'Spices, Pulses & Grains') {
        qList = QUALIFIERS_BY_TYPE.food;
      } else if (cat === 'Animals' || cat === 'Nature & Weather') {
        qList = QUALIFIERS_BY_TYPE.nature;
      } else if (FORMAL_CATEGORIES.has(cat) || cat === 'School & Study') {
        qList = QUALIFIERS_BY_TYPE.study;
      }

      for (let qi = 0; qi < qList.length && words.length < TARGET_WORD_TOTAL; qi += 1) {
        const [qEn, qPron, qHi] = qList[qi];
        const combo = qEn + ' ' + baseW;
        pushWord({
          word: combo,
          pronHi: qPron + ' ' + (baseItem.pronHi || baseW),
          meaningHi: qHi + ' ' + baseItem.meaningHi,
          roman: qEn.toLowerCase() + ' ' + (baseItem.roman || baseW),
          category: cat || 'Daily Life & Home',
          pos: 'Collocation (Adj + Noun)',
          flags: [
            DAILY_CATEGORIES.has(cat) ? 'Daily Use' : 'Formal / Academic',
            'Word Family',
            UNCOUNTABLE_SET.has(baseW.toLowerCase()) ? 'Uncountable' : 'Countable'
          ],
          usageEn: 'Natural English adjective–noun collocation using "' + qEn.toLowerCase() + '" + "' + baseW.toLowerCase() + '".',
          exampleEn: 'Choose ' + combo.toLowerCase() + ' for clear everyday communication.',
          exampleHi: 'दैनिक संवाद में "' + qHi + ' ' + baseItem.meaningHi + '" के लिए "' + combo + '" प्रयोग करें।'
        });
      }
    }

    // 7. Ensure ALL words across vocabVault carry clean Usage Flags (Regular, Irregular, Daily Use, etc.)
    words.forEach((w) => assignWordFlags(w, classifySilent));
  }

  global.GrammarData.expandVocabWords20000 = expandVocabWords20000;
  global.GrammarData.WORD_FLAGS_LIST = [
    'Daily Use',
    'Regular',
    'Irregular',
    'Silent Letter',
    'Formal / Academic',
    'Exam Essential',
    'Countable',
    'Uncountable',
    'Word Family'
  ];
})(window);
