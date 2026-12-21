/* ==========================================================================
   GrammarSimulator Studio — Mega 12-Tenses Expansion (+5,100 Flagged Sentences)
   425 Distinct Real-Life Scenarios × All 12 Tenses = 5,100 New Sentences
   Combined with existing 2,244 sentences -> 7,344+ Total Flagged Sentences
   Covers: Affirmative (+), Negative (-), Interrogative (?), & WH-Question (WH)
   across 35 real-life categories including Helping Verbs in Tenses,
   Digital Payments & UPI, Spices & Cooking, Hospital, Judiciary, Tech, etc.
   ========================================================================== */
(function (global) {
  'use strict';

  const bank = global.GrammarData && global.GrammarData.tensesBank;
  if (!bank || !bank.tenseMap) return;

  const SUBJS = {
    I_m:        { en: 'I',             enPron: 'आई',            hi: 'मैं',           ne: 'मैंने',             rom: 'Main',           neRom: 'Maine',              plural: true,  isI: true,  isYou: false, g: 'm', hiNum: 'sg' },
    you:        { en: 'You',           enPron: 'यू',            hi: 'आप',           ne: 'आपने',             rom: 'Aap',            neRom: 'Aapne',              plural: true,  isI: false, isYou: true,  g: 'm', hiNum: 'pl' },
    we:         { en: 'We',            enPron: 'वी',            hi: 'हम',            ne: 'हमने',             rom: 'Hum',            neRom: 'Humne',              plural: true,  isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    they:       { en: 'They',          enPron: 'दे',            hi: 'वे',            ne: 'उन्होंने',         rom: 'Ve',             neRom: 'Unhone',             plural: true,  isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    he:         { en: 'He',            enPron: 'ही',            hi: 'वह',           ne: 'उसने',             rom: 'Vah',            neRom: 'Usne',               plural: false, isI: false, isYou: false, g: 'm', hiNum: 'sg' },
    she:        { en: 'She',           enPron: 'शी',            hi: 'वह',           ne: 'उसने',             rom: 'Vah',            neRom: 'Usne',               plural: false, isI: false, isYou: false, g: 'f', hiNum: 'sg' },
    arav:       { en: 'Aarav',         enPron: 'आरव',           hi: 'आरव',          ne: 'आरव ने',           rom: 'Aarav',          neRom: 'Aarav ne',           plural: false, isI: false, isYou: false, g: 'm', hiNum: 'sg', proper: true },
    riya:       { en: 'Riya',          enPron: 'रिया',          hi: 'रिया',         ne: 'रिया ने',          rom: 'Riya',           neRom: 'Riya ne',            plural: false, isI: false, isYou: false, g: 'f', hiNum: 'sg', proper: true },
    father:     { en: 'My father',     enPron: 'माय फ़ादर',      hi: 'मेरे पिताजी',   ne: 'मेरे पिताजी ने',   rom: 'Mere pitaaji',   neRom: 'Mere pitaaji ne',    plural: false, isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    mother:     { en: 'My mother',     enPron: 'माय मदर',       hi: 'मेरी माताजी',   ne: 'मेरी माताजी ने',   rom: 'Meri maataaji',  neRom: 'Meri maataaji ne',   plural: false, isI: false, isYou: false, g: 'f', hiNum: 'pl' },
    teacher:    { en: 'The teacher',   enPron: 'द टीचर',        hi: 'शिक्षक',        ne: 'शिक्षक ने',        rom: 'Shikshak',       neRom: 'Shikshak ne',        plural: false, isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    doctor:     { en: 'The doctor',    enPron: 'द डॉक्टर',      hi: 'डॉक्टर',       ne: 'डॉक्टर ने',       rom: 'Doctor',         neRom: 'Doctor ne',          plural: false, isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    lawyer:     { en: 'The lawyer',    enPron: 'द लॉयर',        hi: 'वकील',         ne: 'वकील ने',         rom: 'Vakeel',         neRom: 'Vakeel ne',          plural: false, isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    chef:       { en: 'The chef',      enPron: 'द शेफ़',        hi: 'रसोइया',       ne: 'रसोइए ने',        rom: 'Rasoiya',        neRom: 'Rasoiye ne',         plural: false, isI: false, isYou: false, g: 'm', hiNum: 'sg' },
    tech:       { en: 'The technician',enPron: 'द टेकनीशियन',   hi: 'तकनीशियन',     ne: 'तकनीशियन ने',     rom: 'Technician',     neRom: 'Technician ne',      plural: false, isI: false, isYou: false, g: 'm', hiNum: 'sg' },
    clerk:      { en: 'The clerk',     enPron: 'द क्लर्क',      hi: 'लिपिक',        ne: 'लिपिक ने',        rom: 'Lipik',          neRom: 'Lipik ne',           plural: false, isI: false, isYou: false, g: 'm', hiNum: 'sg' },
    students:   { en: 'The students',  enPron: 'द स्टूडेंट्स',   hi: 'छात्र',        ne: 'छात्रों ने',       rom: 'Chhaatra',       neRom: 'Chhaatron ne',       plural: true,  isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    friends:    { en: 'My friends',    enPron: 'माय फ़्रेंड्स',   hi: 'मेरे दोस्त',   ne: 'मेरे दोस्तों ने',  rom: 'Mere dost',      neRom: 'Mere doston ne',     plural: true,  isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    neighbours: { en: 'Our neighbours',enPron: 'आवर नेबर्स',    hi: 'हमारे पड़ोसी', ne: 'हमारे पड़ोसियों ने',rom: 'Hamaare padosi', neRom: 'Hamaare padosiyon ne',plural: true, isI: false, isYou: false, g: 'm', hiNum: 'pl' },
    team:       { en: 'Our team',      enPron: 'आवर टीम',       hi: 'हमारी टीम',    ne: 'हमारी टीम ने',    rom: 'Hamaari team',   neRom: 'Hamaari team ne',    plural: false, isI: false, isYou: false, g: 'f', hiNum: 'sg' }
  };

  // [v1, v1s, v2, v3, ving, pv1, pv1s, pv2, pv3, pving]
  const V = {
    ask:       ['ask','asks','asked','asked','asking','आस्क','आस्क्स','आस्क्ड','आस्क्ड','आस्किंग'],
    answer:    ['answer','answers','answered','answered','answering','आंसर','आंसर्स','आंसर्ड','आंसर्ड','आंसरिंग'],
    explain:   ['explain','explains','explained','explained','explaining','एक्सप्लेन','एक्सप्लेन्स','एक्सप्लेन्ड','एक्सप्लेन्ड','एक्सप्लेनिंग'],
    check:     ['check','checks','checked','checked','checking','चेक','चेक्स','चेक्ड','चेक्ड','चेकिंग'],
    verify:    ['verify','verifies','verified','verified','verifying','वेरिफ़ाय','वेरिफ़ाइज़','वेरिफ़ाइड','वेरिफ़ाइड','वेरिफ़ाइंग'],
    update:    ['update','updates','updated','updated','updating','अपडेट','अपडेट्स','अपडेटेड','अपडेटेड','अपडेटिंग'],
    clean:     ['clean','cleans','cleaned','cleaned','cleaning','क्लीन','क्लीन्स','क्लीन्ड','क्लीन्ड','क्लीनिंग'],
    wash:      ['wash','washes','washed','washed','washing','वॉश','वॉशेज़','वॉश्ड','वॉश्ड','वॉशिंग'],
    prepare:   ['prepare','prepares','prepared','prepared','preparing','प्रिपेयर','प्रिपेयर्स','प्रिपेयर्ड','प्रिपेयर्ड','प्रिपेयरिंग'],
    cook:      ['cook','cooks','cooked','cooked','cooking','कुक','कुक्स','कुक्ड','कुक्ड','कुकिंग'],
    boil:      ['boil','boils','boiled','boiled','boiling','बॉयल','बॉयल्स','बॉयल्ड','बॉयल्ड','बॉयलिंग'],
    fry:       ['fry','fries','fried','fried','frying','फ़्राई','फ़्राइज़','फ़्राइड','फ़्राइड','फ़्राइंग'],
    grind:     ['grind','grinds','ground','ground','grinding','ग्राइंड','ग्राइंड्स','ग्राउंड','ग्राउंड','ग्राइंडिंग'],
    roast:     ['roast','roasts','roasted','roasted','roasting','रोस्ट','रोस्ट्स','रोस्टेड','रोस्टेड','रोस्टिंग'],
    pack:      ['pack','packs','packed','packed','packing','पैक','पैक्स','पैक्ड','पैक्ड','पैकिंग'],
    send:      ['send','sends','sent','sent','sending','सेंड','सेंड्स','सेंट','सेंट','सेंडिंग'],
    receive:   ['receive','receives','received','received','receiving','रिसीव','रिसीव्ज़','रिसीव्ड','रिसीव्ड','रिसीविंग'],
    read:      ['read','reads','read','read','reading','रीड','रीड्स','रेड','रेड','रीडिंग'],
    write:     ['write','writes','wrote','written','writing','राइट','राइट्स','रोट','रिटन','राइटिंग'],
    revise:    ['revise','revises','revised','revised','revising','रिवाइज़','रिवाइज़ेज़','रिवाइज़्ड','रिवाइज़्ड','रिवाइज़िंग'],
    practise:  ['practise','practises','practised','practised','practising','प्रैक्टिस','प्रैक्टिसेस','प्रैक्टिस्ड','प्रैक्टिस्ड','प्रैक्टिसिंग'],
    solve:     ['solve','solves','solved','solved','solving','सॉल्व','सॉल्व्ज़','सॉल्व्ड','सॉल्व्ड','सॉल्विंग'],
    record:    ['record','records','recorded','recorded','recording','रिकॉर्ड','रिकॉर्ड्स','रिकॉर्डेड','रिकॉर्डेड','रिकॉर्डिंग'],
    track:     ['track','tracks','tracked','tracked','tracking','ट्रैक','ट्रैक्स','ट्रैक्ड','ट्रैक्ड','ट्रैकिंग'],
    pay:       ['pay','pays','paid','paid','paying','पे','पेज़','पेड','पेड','पेइंग'],
    scan:      ['scan','scans','scanned','scanned','scanning','स्कैन','स्कैन्स','स्कैन्ड','स्कैन्ड','स्कैनिंग'],
    download:  ['download','downloads','downloaded','downloaded','downloading','डाउनलोड','डाउनलोड्स','डाउनलोडेड','डाउनलोडेड','डाउनलोडिंग'],
    upload:    ['upload','uploads','uploaded','uploaded','uploading','अपलोड','अपलोड्स','अपलोडेड','अपलोडेड','अपलोडिंग'],
    install:   ['install','installs','installed','installed','installing','इन्स्टॉल','इन्स्टॉल्स','इन्स्टॉल्ड','इन्स्टॉल्ड','इन्स्टॉलिंग'],
    repair:    ['repair','repairs','repaired','repaired','repairing','रिपेयर','रिपेयर्स','रिपेयर्ड','रिपेयर्ड','रिपेयरिंग'],
    replace:   ['replace','replaces','replaced','replaced','replacing','रिप्लेस','रिप्लेसेज़','रिप्लेस्ड','रिप्लेस्ड','रिप्लेसिंग'],
    inspect:   ['inspect','inspects','inspected','inspected','inspecting','इंस्पेक्ट','इंस्पेक्ट्स','इंस्पेक्टेड','इंस्पेक्टेड','इंस्पेक्टिंग'],
    measure:   ['measure','measures','measured','measured','measuring','मेज़र','मेज़र्स','मेज़र्ड','मेज़र्ड','मेज़रिंग'],
    buy:       ['buy','buys','bought','bought','buying','बाय','बायज़','बॉट','बॉट','बाइंग'],
    order:     ['order','orders','ordered','ordered','ordering','ऑर्डर','ऑर्डर्स','ऑर्डर्ड','ऑर्डर्ड','ऑर्डरिंग'],
    book:      ['book','books','booked','booked','booking','बुक','बुक्स','बुक्ड','बुक्ड','बुकिंग'],
    cancel:    ['cancel','cancels','cancelled','cancelled','cancelling','कैंसल','कैंसल्स','कैंसल्ड','कैंसल्ड','कैंसलिंग'],
    return:    ['return','returns','returned','returned','returning','रिटर्न','रिटर्न्स','रिटर्न्ड','रिटर्न्ड','रिटर्निंग'],
    submit:    ['submit','submits','submitted','submitted','submitting','सबमिट','सबमिट्स','सबमिटेड','सबमिटेड','सबमिटिंग'],
    draft:     ['draft','drafts','drafted','drafted','drafting','ड्राफ़्ट','ड्राफ़्ट्स','ड्राफ़्टेड','ड्राफ़्टेड','ड्राफ़्टिंग'],
    sign:      ['sign','signs','signed','signed','signing','साइन','साइन्स','साइन्ड','साइन्ड','साइनिंग'],
    review:    ['review','reviews','reviewed','reviewed','reviewing','रिव्यू','रिव्यूज़','रिव्यूड','रिव्यूड','रिव्यूइंग'],
    present:   ['present','presents','presented','presented','presenting','प्रेज़ेंट','प्रेज़ेंट्स','प्रेज़ेंटेड','प्रेज़ेंटेड','प्रेज़ेंटिंग'],
    attend:    ['attend','attends','attended','attended','attending','अटेंड','अटेंड्स','अटेंडेड','अटेंडेड','अटेंडिंग'],
    organize:  ['organize','organizes','organized','organized','organizing','ऑर्गनाइज़','ऑर्गनाइज़ेज़','ऑर्गनाइज़्ड','ऑर्गनाइज़्ड','ऑर्गनाइज़िंग'],
    arrange:   ['arrange','arranges','arranged','arranged','arranging','अरेंज','अरेंजेज़','अरेंज्ड','अरेंज्ड','अरेंजिंग'],
    store:     ['store','stores','stored','stored','storing','स्टोर','स्टोर्स','स्टोर्ड','स्टोर्ड','स्टोरिंग'],
    save:      ['save','saves','saved','saved','saving','सेव','सेव्ज़','सेव्ड','सेव्ड','सेविंग'],
    share:     ['share','shares','shared','shared','sharing','शेयर','शेयर्स','शेयर्ड','शेयर्ड','शेयरिंग'],
    protect:   ['protect','protects','protected','protected','protecting','प्रोटेक्ट','प्रोटेक्ट्स','प्रोटेक्टेड','प्रोटेक्टेड','प्रोटेक्टिंग'],
    water:     ['water','waters','watered','watered','watering','वॉटर','वॉटर्स','वॉटर्ड','वॉटर्ड','वॉटरिंग'],
    plant:     ['plant','plants','planted','planted','planting','प्लांट','प्लांट्स','प्लांटेड','प्लांटेड','प्लांटिंग'],
    deliver:   ['deliver','delivers','delivered','delivered','delivering','डिलीवर','डिलीवर्स','डिलीवर्ड','डिलीवर्ड','डिलीवरिंग'],
    collect:   ['collect','collects','collected','collected','collecting','कलेक्ट','कलेक्ट्स','कलेक्टेड','कलेक्टेड','कलेक्टिंग'],
    follow:    ['follow','follows','followed','followed','following','फ़ॉलो','फ़ॉलोज़','फ़ॉलोड','फ़ॉलोड','फ़ॉलोइंग'],
    learn:     ['learn','learns','learned','learned','learning','लर्न','लर्न्स','लर्न्ड','लर्न्ड','लर्निंग'],
    teach:     ['teach','teaches','taught','taught','teaching','टीच','टीचेज़','टॉट','टॉट','टीचिंग'],
    help:      ['help','helps','helped','helped','helping','हेल्प','हेल्प्स','हेल्प्ड','हेल्प्ड','हेल्पिंग'],
    serve:     ['serve','serves','served','served','serving','सर्व','सर्व्ज़','सर्व्ड','सर्व्ड','सर्विंग'],
    design:    ['design','designs','designed','designed','designing','डिज़ाइन','डिज़ाइन्स','डिज़ाइन्ड','डिज़ाइन्ड','डिज़ाइनिंग'],
    build:     ['build','builds','built','built','building','बिल्ड','बिल्ड्स','बिल्ट','बिल्ट','बिल्डिंग'],
    test:      ['test','tests','tested','tested','testing','टेस्ट','टेस्ट्स','टेस्टेड','टेस्टेड','टेस्टिंग'],
    edit:      ['edit','edits','edited','edited','editing','एडिट','एडिट्स','एडिटेड','एडिटेड','एडिटिंग'],
    compare:   ['compare','compares','compared','compared','comparing','कम्पेयर','कम्पेयर्स','कम्पेयर्ड','कम्पेयर्ड','कम्पेयरिंग'],
    balance:   ['balance','balances','balanced','balanced','balancing','बैलेंस','बैलेंसेज़','बैलेंस्ड','बैलेंस्ड','बैलेंसिंग'],
    renew:     ['renew','renews','renewed','renewed','renewing','रीन्यू','रीन्यूज़','रीन्यूड','रीन्यूड','रीन्यूइंग'],
    monitor:   ['monitor','monitors','monitored','monitored','monitoring','मॉनिटर','मॉनिटर्स','मॉनिटर्ड','मॉनिटर्ड','मॉनिटरिंग'],
    backup:    ['back up','backs up','backed up','backed up','backing up','बैक अप','बैक्स अप','बैक्ड अप','बैक्ड अप','बैकिंग अप'],
    observe:   ['observe','observes','observed','observed','observing','ऑब्ज़र्व','ऑब्ज़र्व्ज़','ऑब्ज़र्व्ड','ऑब्ज़र्व्ड','ऑब्ज़र्विंग'],
    iron:      ['iron','irons','ironed','ironed','ironing','आयरन','आयरन्स','आयरन्ड','आयरन्ड','आयरनिंग'],
    fold:      ['fold','folds','folded','folded','folding','फ़ोल्ड','फ़ोल्ड्स','फ़ोल्डेड','फ़ोल्डेड','फ़ोल्डिंग'],
    carry:     ['carry','carries','carried','carried','carrying','कैरी','कैरीज़','कैरीड','कैरीड','कैरिंग'],
    plan:      ['plan','plans','planned','planned','planning','प्लैन','प्लैन्स','प्लैन्ड','प्लैन्ड','प्लैनिंग'],
    oil:       ['oil','oils','oiled','oiled','oiling','ऑयल','ऑयल्स','ऑयल्ड','ऑयल्ड','ऑयलिंग'],
    lock:      ['lock','locks','locked','locked','locking','लॉक','लॉक्स','लॉक्ड','लॉक्ड','लॉकिंग'],
    audit:     ['audit','audits','audited','audited','auditing','ऑडिट','ऑडिट्स','ऑडिटेड','ऑडिटेड','ऑडिटिंग'],
    dry:       ['dry','dries','dried','dried','drying','ड्राई','ड्राइज़','ड्राइड','ड्राइड','ड्राइंग'],
    fly:       ['fly','flies','flew','flown','flying','फ़्लाई','फ़्लाइज़','फ़्लू','फ़्लोन','फ़्लाइंग'],
    wear:      ['wear','wears','wore','worn','wearing','वेअर','वेअर्स','वोर','वोर्न','वेअरिंग'],
    park:      ['park','parks','parked','parked','parking','पार्क','पार्क्स','पार्क्ड','पार्क्ड','पार्किंग'],
    warm:      ['warm','warms','warmed','warmed','warming','वॉर्म','वॉर्म्स','वॉर्म्ड','वॉर्म्ड','वॉर्मिंग'],
    walk:      ['walk','walks','walked','walked','walking','वॉक','वॉक्स','वॉक्ड','वॉक्ड','वॉकिंग'],
    sort:      ['sort','sorts','sorted','sorted','sorting','सॉर्ट','सॉर्ट्स','सॉर्टेड','सॉर्टेड','सॉर्टिंग'],
    compost:   ['compost','composts','composted','composted','composting','कम्पॉस्ट','कम्पॉस्ट्स','कम्पॉस्टेड','कम्पॉस्टेड','कम्पॉस्टिंग'],
    pitch:     ['pitch','pitches','pitched','pitched','pitching','पिच','पिचेज़','पिच्ड','पिच्ड','पिचिंग'],
    adjust:    ['adjust','adjusts','adjusted','adjusted','adjusting','अडजस्ट','अडजस्ट्स','अडजस्टेड','अडजस्टेड','अडजस्टिंग'],
    visit:     ['visit','visits','visited','visited','visiting','विज़िट','विज़िट्स','विज़िटेड','विज़िटेड','विज़िटिंग'],
    paint:     ['paint','paints','painted','painted','painting','पेंट','पेंट्स','पेंटेड','पेंटेड','पेंटिंग'],
    preserve:  ['preserve','preserves','preserved','preserved','preserving','प्रिज़र्व','प्रिज़र्व्ज़','प्रिज़र्व्ड','प्रिज़र्व्ड','प्रिज़र्विंग'],
    publish:   ['publish','publishes','published','published','publishing','पब्लिश','पब्लिशेज़','पब्लिश्ड','पब्लिश्ड','पब्लिशिंग'],
    calculate: ['calculate','calculates','calculated','calculated','calculating','कैलकुलेट','कैलकुलेट्स','कैलकुलेटेड','कैलकुलेटेड','कैलकुलेटिंग'],
    listen:    ['listen','listens','listened','listened','listening','लिसन','लिसन्स','लिसन्ड','लिसन्ड','लिसनिंग']
  };

  // [cat, subjKey, vKey, objEn, objPronHi, objHi, objRom, hiRoot, hiRootRom, perfHi, perfRom, pastCop, signalFlag]
  const RAW_SCENARIOS = [
    // 1. Helping Verbs in Tenses (15 scenarios -> 180 sentences highlighting auxiliaries & questions)
    ['Helping Verbs in Tenses','I_m','ask','simple helping verb questions','सिम्पल हेल्पिंग वर्ब क्वेश्चन्स','सरल सहायक क्रिया प्रश्न','saral sahaayak kriya prashn','पूछ','poochh','पूछ लिए','poochh liye','थे','Do/Does/Did Drill'],
    ['Helping Verbs in Tenses','you','check','subject-verb auxiliary agreement','सब्जेक्ट-वर्ब ऑक्ज़िलरी अग्रीमेंट','कर्ता-सहायक क्रिया सामंजस्य','karta-sahaayak kriya saamanjasya','जाँच','jaanch','जाँच लिया','jaanch liya','था','Am/Is/Are Focus'],
    ['Helping Verbs in Tenses','she','practise','did-not negative sentence structures','डिड-नॉट नेगेटिव सेंटेंस स्ट्रक्चर्स','नकारात्मक वाक्य संरचना','nakaaraatmak vaakya sanrachna','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Did + V1 Rule'],
    ['Helping Verbs in Tenses','he','answer','has-have perfect tense queries','हैज़-हैव परफ़ेक्ट टेंस क्वेरीज़','पूर्ण काल सहायक क्रिया प्रश्नों के','poorn kaal sahaayak kriya prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Has/Have + V3'],
    ['Helping Verbs in Tenses','we','revise','was-were past continuous sentences','वॉज़-वर पास्ट कंटीन्यूअस सेंटेंसेज़','अपूर्ण भूतकाल वाक्य','apoorn bhootkaal vaakya','दोहरा','dohra','दोहरा लिए','dohra liye','थे','Was/Were + V-ing'],
    ['Helping Verbs in Tenses','they','explain','will-be future continuous patterns','विल-बी फ़्यूचर कंटीन्यूअस पैटर्न्स','अपूर्ण भविष्य काल नियम','apoorn bhavishya kaal niyam','समझा','samjha','समझा दिए','samjha diye','थे','Will be + V-ing'],
    ['Helping Verbs in Tenses','teacher','teach','primary auxiliary verb forms','प्राइमरी ऑक्ज़िलरी वर्ब फ़ॉर्म्स','प्रमुख सहायक क्रिया रूप','pramukh sahaayak kriya roop','पढ़ा','padha','पढ़ा दिए','padha diye','थे','Be/Do/Have Family'],
    ['Helping Verbs in Tenses','students','write','interrogative auxiliary exercises','इंटरॉगटिव ऑक्ज़िलरी एक्सरसाइज़ेज़','प्रश्नवाचक सहायक क्रिया अभ्यास','prashnavaachak sahaayak kriya abhyaas','लिख','likh','लिख लिए','likh liye','थे','Auxiliary First'],
    ['Helping Verbs in Tenses','arav','solve','do-does affirmative emphasis drills','डू-डज़ अफ़र्मेटिव इम्फ़ैसिस ड्रिल्स','सकारात्मक सहायक क्रिया अभ्यास','sakaaraatmak sahaayak kriya abhyaas','हल कर','hal kar','हल कर लिए','hal kar liye','थे','Do/Does Contrast'],
    ['Helping Verbs in Tenses','riya','read','had-been duration examples','हैड-बीन ड्यूरेशन एग्ज़ाम्पल्स','समय-अवधि सहायक क्रिया उदाहरण','samay-avadhi sahaayak kriya udaaharan','पढ़','padh','पढ़ लिए','padh liye','थे','Since/For + Been'],
    ['Helping Verbs in Tenses','friends','practise','short form full form auxiliaries','शॉर्ट फ़ॉर्म फ़ुल फ़ॉर्म ऑक्ज़िलरीज़','संक्षिप्त व पूर्ण सहायक रूप','sankshipt va poorn sahaayak roop','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Contraction Check'],
    ['Helping Verbs in Tenses','you','learn','will-have-been tense markers','विल-हैव-बीन टेंस मार्कर्स','भविष्य पूर्ण-सतत काल पहचान','bhavishya poorn-satat kaal pahchaan','सीख','seekh','सीख लिए','seekh liye','थे','By Next + For'],
    ['Helping Verbs in Tenses','teacher','compare','has-been versus had-been usages','हैज़-बीन वर्सेज़ हैड-बीन यूसेजेज़','वर्तमान बनाम भूतकाल सहायक प्रयोग','vartamaan banaam bhootkaal prayog','मिला','mila','मिला लिए','mila liye','थे','Tense Contrast'],
    ['Helping Verbs in Tenses','I_m','write','everyday WH helping verb dialogs','एवरीडे WH हेल्पिंग वर्ब डायलॉग्स','दैनिक WH सहायक संवाद','dainik WH sahaayak samvaad','लिख','likh','लिख लिए','likh liye','थे','WH + Auxiliary'],
    ['Helping Verbs in Tenses','team','verify','all 12 tense auxiliary charts','ऑल 12 टेंस ऑक्ज़िलरी चार्ट्स','सभी 12 काल सहायक चार्ट','sabhi 12 kaal sahaayak chart','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Chart Audit'],

    // 2. Daily Use (13)
    ['Daily Use','mother','boil','fresh drinking water cleanly','फ़्रेश ड्रिंकिंग वॉटर क्लीनली','ताज़ा पीने का पानी साफ़ बर्तन में','taaza peene ka paani saaf bartan mein','उबाल','ubaal','उबाल लिया','ubaal liya','था','Morning Water'],
    ['Daily Use','father','water','the courtyard tulsi plant','द कोर्टयार्ड तुलसी प्लांट','आँगन का तुलसी पौधा','aangan ka tulsi paudha','सींच','seench','सींच दिया','seench diya','था','Home Garden'],
    ['Daily Use','I_m','wash','all fresh lunch fruits','ऑल फ़्रेश लंच फ़्रूट्स','दोपहर के ताज़े फल','dopahar ke taaze phal','धो','dho','धो लिए','dho liye','थे','Hygiene'],
    ['Daily Use','you','pack','your clean tiffin lunchbox','योर क्लीन टिफ़िन लंचबॉक्स','अपना साफ़ टिफ़िन डिब्बा','apna saaf tiffin dibba','पैक कर','pack kar','पैक कर लिया','pack kar liya','था','Daily Tiffin'],
    ['Daily Use','we','clean','the dusty ceiling fan blades','द डस्टी सीलिंग फ़ैन ब्लेड्स','छत के पंखे के ब्लेड','chhat ke pankhe ke blade','साफ़ कर','saaf kar','साफ़ कर दिए','saaf kar diye','थे','Home Clean'],
    ['Daily Use','riya','arrange','clean winter woollen clothes','क्लीन विंटर वूलन क्लोथ्स','सर्दियों के ऊनी कपड़े','sardiyon ke ooni kapde','सजा','saja','सजा दिए','saja diye','थे','Wardrobe'],
    ['Daily Use','arav','check','the main house water tank','द मेन हाउस वॉटर टैंक','घर की मुख्य पानी टंकी','ghar ki mukhya paani tanki','जाँच','jaanch','जाँच ली','jaanch li','थी','Home Utility'],
    ['Daily Use','neighbours','share','sweet homemade festival snacks','स्वीट होममेड फ़ेस्टिवल स्नैक्स','घर की बनी मिठाइयाँ','ghar ki bani mithaaiyaan','बाँट','baant','बाँट दीं','baant deen','थीं','Neighbourhood'],
    ['Daily Use','he','iron','his crisp white cotton shirt','हिज़ क्रिस्प व्हाइट कॉटन शर्ट','अपनी सफ़ेद सूती कमीज़','apni safed sooti kameez','प्रेस कर','press kar','प्रेस कर ली','press kar li','थी','Morning Prep'],
    ['Daily Use','she','fold','freshly dried bedsheets neatly','फ़्रेशली ड्राइड बेडशीट्स','ताज़ी सूखी चादरें','taazi sookhi chaadarein','तह कर','tah kar','तह कर लीं','tah kar leen','थीं','Laundry'],
    ['Daily Use','they','buy','fresh morning cow milk','फ़्रेश मॉर्निंग काउ मिल्क','सुबह का ताज़ा गाय का दूध','subah ka taaza gaay ka doodh','खरीद','khareed','खरीद लिया','khareed liya','था','Daily Milk'],
    ['Daily Use','friends','deliver','important community parcels safely','इम्पॉर्टेंट कम्युनिटी पार्सल्स','जरूरी कॉलोनी पार्सल','zaroori colony parcel','पहुँचा','pahuncha','पहुँचा दिए','pahuncha diye','थे','Kind Help'],
    ['Daily Use','I_m','balance','daily study and rest hours','डेली स्टडी ऐंड रेस्ट आवर्स','पढ़ाई व विश्राम का समय','padhaai va vishraam ka samay','संतुलित कर','santulit kar','संतुलित कर लिया','santulit kar liya','था','Daily Balance'],

    // 3. Spices, Pulses & Cooking (13)
    ['Spices, Pulses & Cooking','chef','roast','aromatic green cardamom pods','ऐरोमैटिक ग्रीन कार्डमम पॉड्स','सुगंधित हरी इलायची','sugandhit hari ilaaychi','भून','bhoon','भून ली','bhoon li','थी','Masala Aroma'],
    ['Spices, Pulses & Cooking','mother','cook','nutritious yellow moong dal','न्यूट्रिशस येलो मूंग दाल','पौष्टिक पीली मूंग दाल','paushtik peeli moong dal','पका','paka','पका ली','paka li','थी','Home Kitchen'],
    ['Spices, Pulses & Cooking','riya','wash','soaked basmati rice grains','सोक्ड बासमती राइस ग्रेन्स','भीगे हुए बासमती चावल','bheege hue basmati chaawal','धो','dho','धो लिए','dho liye','थे','Rice Prep'],
    ['Spices, Pulses & Cooking','I_m','grind','dried red chillies and garlic','ड्राइड रेड चिलीज़ ऐंड गार्लिक','सूखी लाल मिर्च व लहसुन','sookhi laal mirch va lahsun','पीस','pees','पीस लिए','pees liye','थे','Chutney Prep'],
    ['Spices, Pulses & Cooking','you','boil','spiced ginger masala chai','स्पाइस्ड जिंजर मसाला चाय','अदरक वाली मसाला चाय','adrak waali masaala chai','उबाल','ubaal','उबाल ली','ubaal li','थी','Tea Break'],
    ['Spices, Pulses & Cooking','we','store','organic turmeric powder airtight','ऑर्गैनिक टर्मरिक पाउडर','जैविक हल्दी पाउडर','jaivik haldi powder','रख','rakh','रख दिया','rakh diya','था','Spice Jar'],
    ['Spices, Pulses & Cooking','she','fry','crispy fenugreek potato sabzi','क्रिस्पी फ़ेन्यूग्रीक पोटैटो सब्ज़ी','कुरकुरी मेथी आलू सब्ज़ी','kurkuri methi aaloo sabzi','तैयार कर','taiyaar kar','तैयार कर ली','taiyaar kar li','थी','Lunch Dish'],
    ['Spices, Pulses & Cooking','he','measure','mustard seeds and asafoetida','मस्टर्ड सीड्स ऐंड ऐसफ़ेटिडा','राई और हींग की मात्रा','raai aur heeng ki maatra','नाप','naap','नाप ली','naap li','थी','Tadka Measure'],
    ['Spices, Pulses & Cooking','chef','serve','steaming hot rajma chawal','स्टीमिंग हॉट राजमा चावल','गरमागरम राजमा चावल','garmaagaram raajma chaawal','परोस','paros','परोस दिया','paros diya','था','Hot Meal'],
    ['Spices, Pulses & Cooking','team','pack','homemade mango pickle jars','होममेड मैंगो पिकल जार्स','घर का बना आम का अचार','ghar ka bana aam ka achaar','पैक कर','pack kar','पैक कर दिया','pack kar diya','था','Pickle Jar'],
    ['Spices, Pulses & Cooking','arav','order','fresh whole cloves and cinnamon','फ़्रेश होल क्लोव्ज़ ऐंड सिनमन','ताज़ी साबुत लौंग व दालचीनी','taazi saabut laung va daalchini','मँगवा','mangva','मँगवा लिए','mangva liye','थे','Spice Order'],
    ['Spices, Pulses & Cooking','friends','prepare','healthy sprouted chana salad','हेल्दी स्प्राउटेड चना सलाद','पौष्टिक अंकुरित चना सलाद','paushtik ankurit chana salad','बना','bana','बना लिया','bana liya','था','Protein Snack'],
    ['Spices, Pulses & Cooking','they','clean','raw green coriander leaves','रॉ ग्रीन कॉरिएंडर लीव्ज़','ताज़ी हरी धनिया पत्तियाँ','taazi hari dhaniya pattiyaan','साफ़ कर','saaf kar','साफ़ कर लीं','saaf kar leen','थीं','Herb Prep'],

    // 4. Digital Payments & UPI (12)
    ['Digital Payments & UPI','I_m','scan','the shop QR payment code','द शॉप QR पेमेंट कोड','दुकान का QR भुगतान कोड','dukaan ka QR bhugtaan code','स्कैन कर','scan kar','स्कैन कर लिया','scan kar liya','था','QR Scan'],
    ['Digital Payments & UPI','you','verify','the merchant UPI ID first','द मर्चेंट UPI ID फ़र्स्ट','व्यापारी की UPI पहचान','vyaapaari ki UPI pahchaan','जाँच','jaanch','जाँच ली','jaanch li','थी','Safe UPI'],
    ['Digital Payments & UPI','riya','pay','the monthly electricity bill online','द मंथली इलेक्ट्रिसिटी बिल','मासिक बिजली बिल ऑनलाइन','maasik bijli bill online','भर','bhar','भर दिया','bhar diya','था','Bill Pay'],
    ['Digital Payments & UPI','arav','save','the digital transaction receipt','द डिजिटल ट्रांज़ैक्शन रिसीट','डिजिटल लेन-देन रसीद','digital len-den raseed','सहेज','sahej','सहेज ली','sahej li','थी','Receipt Keep'],
    ['Digital Payments & UPI','we','track','daily UPI wallet expenses','डेली UPI वॉलेट एक्सपेंसेज़','दैनिक UPI वॉलेट खर्च','dainik UPI wallet kharch','ट्रैक कर','track kar','ट्रैक कर लिए','track kar liye','थे','Expense Log'],
    ['Digital Payments & UPI','father','check','the SMS bank debit alert','द SMS बैंक डेबिट अलर्ट','बैंक SMS कटौती संदेश','bank SMS katauti sandesh','देख','dekh','देख लिया','dekh liya','था','SMS Alert'],
    ['Digital Payments & UPI','she','update','her mobile banking PIN securely','हर मोबाइल बैंकिंग PIN','अपना मोबाइल बैंकिंग पिन','apna mobile banking PIN','बदल','badal','बदल दिया','badal diya','था','PIN Security'],
    ['Digital Payments & UPI','they','download','monthly e-wallet statements','मंथली ई-वॉलेट स्टेटमेंट्स','मासिक ई-वॉलेट विवरण','maasik e-wallet vivaran','डाउनलोड कर','download kar','डाउनलोड कर लिए','download kar liye','थे','Statement PDF'],
    ['Digital Payments & UPI','he','cancel','an expired autopay subscription','ऐन एक्सपायर्ड ऑटोपे सब्सक्रिप्शन','पुरानी ऑटोपे सदस्यता','puraani autopay sadasyata','रद्द कर','radd kar','रद्द कर दी','radd kar di','थी','Autopay Off'],
    ['Digital Payments & UPI','friends','share','trip dinner bills fairly','ट्रिप डिनर बिल्स फ़ेयरली','यात्रा के खाने का बिल','yaatra ke khaane ka bill','बाँट','baant','बाँट लिया','baant liya','था','Bill Split'],
    ['Digital Payments & UPI','clerk','send','the digital payment link politely','द डिजिटल पेमेंट लिंक','डिजिटल भुगतान लिंक','digital bhugtaan link','भेज','bhej','भेज दिया','bhej diya','था','Payment Link'],
    ['Digital Payments & UPI','team','protect','company payment gateways daily','कम्पनी पेमेंट गेटवेज़','कंपनी भुगतान प्रणाली','company bhugtaan pranaali','सुरक्षित कर','surakshit kar','सुरक्षित कर दी','surakshit kar di','थी','Cyber Guard'],

    // 5. Shopping & Market (12)
    ['Shopping & Market','mother','compare','fresh vegetable market prices','फ़्रेश वेजिटेबल मार्केट प्राइसेज़','ताज़ी सब्ज़ियों के बाज़ार भाव','taazi sabziyon ke baazaar bhaav','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Smart Market'],
    ['Shopping & Market','I_m','check','cotton fabric quality labels','कॉटन फ़ैब्रिक क्वालिटी लेबल्स','सूती कपड़े की गुणवत्ता लेबल','sooti kapde ki gunvatta label','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Tag Check'],
    ['Shopping & Market','you','order','winter study desk lamps','विंटर स्टडी डेस्क लैम्प्स','पढ़ाई की टेबल लैम्प','padhaai ki table lamp','ऑर्डर कर','order kar','ऑर्डर कर दी','order kar di','थी','Online Order'],
    ['Shopping & Market','riya','return','ill-fitting running shoes promptly','इल-फ़िटिंग रनिंग शूज़','बेमेल माप के जूते','bemel maap ke joote','लौटा','lauta','लौटा दिए','lauta diye','थे','Exchange'],
    ['Shopping & Market','we','carry','reusable cloth shopping bags','रियूज़ेबल क्लॉथ शॉपिंग बैग्स','पुनः प्रयोज्य कपड़े के थैले','punah prayojya kapde ke thaile','साथ रख','saath rakh','साथ रख लिए','saath rakh liye','थे','Eco Shopping'],
    ['Shopping & Market','father','inspect','fresh seasonal Alphonso mangoes','फ़्रेश सीज़नल अल्फ़ांसो मैंगोज़','ताज़े मौसमी हापुस आम','taaze mausami haapus aam','परख','parakh','परख लिए','parakh liye','थे','Fruit Pick'],
    ['Shopping & Market','she','track','her courier delivery package','हर कूरियर डिलीवरी पैकेज','अपना कूरियर पार्सल','apna courier parcel','ट्रैक कर','track kar','ट्रैक कर लिया','track kar liya','था','Order Track'],
    ['Shopping & Market','arav','review','verified customer product ratings','वेरिफ़ाइड कस्टमर प्रॉडक्ट रेटिंग्स','ग्राहक उत्पाद समीक्षाएँ','graahak utpaad sameekshaayein','पढ़','padh','पढ़ लीं','padh leen','थीं','Buyer Guide'],
    ['Shopping & Market','he','buy','energy-saving LED ceiling bulbs','एनर्जी-सेविंग LED सीलिंग बल्ब्स','बिजली बचाने वाले LED बल्ब','bijli bachaane waale LED bulb','खरीद','khareed','खरीद लिए','khareed liye','थे','LED Save'],
    ['Shopping & Market','clerk','pack','fragile glass bowls safely','फ़्रैजाइल ग्लास बाउल्स','नाज़ुक काँच के कटोरे','naazuk kaanch ke katore','पैक कर','pack kar','पैक कर दिए','pack kar diye','थे','Safe Pack'],
    ['Shopping & Market','they','collect','stamped warranty service cards','स्टैम्प्ड वॉरंटी सर्विस कार्ड्स','मुहर लगे वारंटी कार्ड','muhar lage warranty card','ले','le','ले लिए','le liye','थे','Warranty Card'],
    ['Shopping & Market','neighbours','book','bulk festive sweet boxes','बल्क फ़ेस्टिव स्वीट बॉक्सेज़','त्योहार के मिठाई डिब्बे','tyohaar ke mithaai dibbe','बुक कर','book kar','बुक कर लिए','book kar liye','थे','Festive Order'],

    // 6. Hospital & Medical (12)
    ['Hospital & Medical','doctor','monitor','the patient blood pressure reading','द पेशेंट ब्लड प्रेशर रीडिंग','मरीज़ का रक्तचाप मान','mareez ka raktchaap maan','निगरानी कर','nigrani kar','निगरानी कर ली','nigrani kar li','थी','Vitals Check'],
    ['Hospital & Medical','I_m','follow','the prescribed eye-drop schedule','द प्रिस्क्राइब्ड आई-ड्रॉप शेड्यूल','आँखों की दवा का समय-क्रम','aankhon ki dava ka samay-kram','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','Eye Care'],
    ['Hospital & Medical','you','receive','your digital X-ray scan report','योर डिजिटल X-रे स्कैन रिपोर्ट','अपनी डिजिटल एक्स-रे रिपोर्ट','apni digital X-ray report','प्राप्त कर','praapt kar','प्राप्त कर ली','praapt kar li','थी','Lab Result'],
    ['Hospital & Medical','mother','prepare','warm turmeric healing milk','वॉर्म टर्मरिक हीलिंग मिल्क','गुनगुना हल्दी वाला दूध','gunguna haldi waala doodh','तैयार कर','taiyaar kar','तैयार कर लिया','taiyaar kar liya','था','Home Remedy'],
    ['Hospital & Medical','father','renew','his family health insurance policy','हिज़ फ़ैमिली हेल्थ इंश्योरेंस पॉलिसी','परिवार स्वास्थ्य बीमा पॉलिसी','parivaar swaastha beema policy','नवीनीकृत कर','naveenikrit kar','नवीनीकृत कर दी','naveenikrit kar di','थी','Health Cover'],
    ['Hospital & Medical','we','book','annual preventive dental checkups','ऐनुअल प्रिवेंटिव डेंटल चेकअप्स','वार्षिक दंत स्वास्थ्य जाँच','vaarshik dant swaastha jaanch','बुक कर','book kar','बुक कर ली','book kar li','थी','Dental Care'],
    ['Hospital & Medical','she','measure','body fever temperature accurately','बॉडी फ़ीवर टेम्परेचर','शरीर के बुखार का तापमान','shareer ke bukhaar ka taapmaan','नाप','naap','नाप लिया','naap liya','था','Fever Check'],
    ['Hospital & Medical','arav','order','fresh sterile bandage rolls','फ़्रेश स्टेराइल बैंडेज रोल्स','साफ़ कीटाणु-रहित पट्टियाँ','saaf keetaanu-rahit pattiyaan','मँगवा','mangva','मँगवा लीं','mangva leen','थीं','First Aid'],
    ['Hospital & Medical','doctor','explain','healthy post-surgery diet steps','हेल्दी पोस्ट-सर्जरी डायट स्टेप्स','सर्जरी के बाद का आहार नियम','surgery ke baad ka aahaar niyam','समझा','samjha','समझा दिए','samjha diye','थे','Recovery Plan'],
    ['Hospital & Medical','students','learn','basic CPR emergency first aid','बेसिक CPR इमरजेंसी फ़र्स्ट एड','बुनियादी आपातकालीन सीपीआर','buniyaadi aapaatkaalin CPR','सीख','seekh','सीख लिया','seekh liya','था','First Aid Skill'],
    ['Hospital & Medical','he','wash','minor kitchen finger cuts','माइनर किचन फ़िंगर कट्स','हाथ की छोटी चोट','haath ki chhoti chot','धो','dho','धो ली','dho li','थी','Wound Care'],
    ['Hospital & Medical','riya','record','daily vitamin tablet intake','डेली विटामिन टैबलेट इनटेक','दैनिक विटामिन गोली रिकॉर्ड','dainik vitamin goli record','दर्ज कर','darj kar','दर्ज कर लिया','darj kar liya','था','Med Log'],

    // 7. Judiciary & Law (12)
    ['Judiciary & Law','lawyer','draft','a clear civil appeal petition','अ क्लियर सिविल अपील पिटीशन','स्पष्ट दीवानी अपील याचिका','spasht deewaani apeel yaachika','तैयार कर','taiyaar kar','तैयार कर ली','taiyaar kar li','थी','Court Petition'],
    ['Judiciary & Law','we','read','fundamental constitutional citizen rights','फ़ंडामेंटल कॉन्स्टिट्यूशनल राइट्स','मौलिक संवैधानिक नागरिक अधिकार','maulik samvaidhaanik naagarik adhikaar','पढ़','padh','पढ़ लिए','padh liye','थे','Civic Law'],
    ['Judiciary & Law','clerk','record','the next court hearing date','द नेक्स्ट कोर्ट हियरिंग डेट','अगली अदालत सुनवाई तिथि','agli adaalat sunvaai tithi','दर्ज कर','darj kar','दर्ज कर ली','darj kar li','थी','Cause List'],
    ['Judiciary & Law','you','verify','legal property registry papers','लीगल प्रॉपर्टी रजिस्ट्री पेपर्स','कानूनी संपत्ति रजिस्ट्री कागज़ात','kaanooni sampatti registry kaagazaat','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Title Check'],
    ['Judiciary & Law','father','sign','the notarized rent agreement','द नोटराइज़्ड रेंट अग्रीमेंट','नोटरी सत्यापित किराया अनुबंध','notary satyaapit kiraaya anubandh','हस्ताक्षर कर','hastaakshar kar','हस्ताक्षर कर दिए','hastaakshar kar diye','थे','Rent Deed'],
    ['Judiciary & Law','riya','download','certified consumer court rules','सर्टिफ़ाइड कंज्यूमर कोर्ट रूल्स','उपभोक्ता न्यायालय नियम','upbhokta nyaayaalaya niyam','डाउनलोड कर','download kar','डाउनलोड कर लिए','download kar liye','थे','Consumer Rights'],
    ['Judiciary & Law','lawyer','present','verified forensic laboratory reports','वेरिफ़ाइड फ़ोरेंसिक लैब रिपोर्ट्स','प्रमाणित फ़ोरेंसिक जाँच रिपोर्ट','pramaanit forensic jaanch report','पेश कर','pesh kar','पेश कर दी','pesh kar di','थी','Court Evidence'],
    ['Judiciary & Law','they','follow','mandatory traffic court summons','मैंडेटरी ट्रैफ़िक कोर्ट समन्स','आवश्यक यातायात अदालत आदेश','aavashyak yaataayaat adaalat aadesh','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','Legal Compliance'],
    ['Judiciary & Law','he','submit','the Right to Information request','द राइट टू इन्फ़ॉर्मेशन रिक्वेस्ट','सूचना का अधिकार आवेदन','soochana ka adhikaar aavedan','जमा कर','jama kar','जमा कर दिया','jama kar diya','था','RTI Filing'],
    ['Judiciary & Law','arav','review','recent Supreme Court landmark cases','रीसेंट सुप्रीम कोर्ट लैंडमार्क केसेज़','सर्वोच्च न्यायालय के प्रमुख निर्णय','sarvochch nyaayaalaya ke pramukh nirnay','समीक्षा कर','sameeksha kar','समीक्षा कर ली','sameeksha kar li','थी','Case Law'],
    ['Judiciary & Law','she','organize','all attested ID proof folders','ऑल अटेस्टेड ID प्रूफ़ फ़ोल्डर्स','सभी सत्यापित पहचान पत्र फ़ाइलें','sabhi satyaapit pahchaan patra filein','व्यवस्थित कर','vyavasthit kar','व्यवस्थित कर लीं','vyavasthit kar leen','थीं','Legal Folder'],
    ['Judiciary & Law','I_m','save','official gazette notification copies','ऑफ़िशियल गज़ट नोटिफ़िकेशन कॉपीज़','राजपत्र अधिसूचना प्रतियाँ','raajpatra adhisoochana pratiyaan','सहेज','sahej','सहेज लीं','sahej leen','थीं','Gazette Archive'],

    // 8. Traveling & Transport (12)
    ['Traveling & Transport','I_m','book','confirmed window train seats','कन्फ़र्म्ड विंडो ट्रेन सीट्स','पक्की खिड़की वाली रेल सीट','pakki khidki waali rail seat','बुक कर','book kar','बुक कर ली','book kar li','थी','Rail Ticket'],
    ['Traveling & Transport','we','check','live highway traffic route updates','लाइव हाइवे ट्रैफ़िक रूट अपडेट्स','राजमार्ग यातायात की ताज़ा स्थिति','raajmaarg yaataayaat ki taaza sthiti','जाँच','jaanch','जाँच ली','jaanch li','थी','Live Route'],
    ['Traveling & Transport','you','pack','essential travel power adapters','एसेंशियल ट्रैवल पावर अडैप्टर्स','ज़रूरी यात्रा चार्जर व अडैप्टर','zaroori yaatra charger va adapter','पैक कर','pack kar','पैक कर लिए','pack kar liye','थे','Travel Kit'],
    ['Traveling & Transport','arav','scan','the metro station smart card','द मेट्रो स्टेशन स्मार्ट कार्ड','मेट्रो स्टेशन स्मार्ट कार्ड','metro station smart card','स्कैन कर','scan kar','स्कैन कर लिया','scan kar liya','था','Metro Gate'],
    ['Traveling & Transport','riya','book','an early morning airport cab','ऐन अर्ली मॉर्निंग एयरपोर्ट कैब','सुबह की हवाईअड्डा टैक्सी','subah ki hawai-adda taxi','बुक कर','book kar','बुक कर ली','book kar li','थी','Airport Cab'],
    ['Traveling & Transport','friends','compare','clean mountain homestay stays','क्लीन माउंटेन होमस्टे स्टेज़','साफ़ पहाड़ी होमस्टे विकल्प','saaf pahaadi homestay vikalp','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Hill Trip'],
    ['Traveling & Transport','he','download','offline regional GPS road maps','ऑफ़लाइन रीजनल GPS रोड मैप्स','ऑफ़लाइन क्षेत्रीय सड़क मानचित्र','offline kshetriya sadak maanchitra','डाउनलोड कर','download kar','डाउनलोड कर लिए','download kar liye','थे','Offline Map'],
    ['Traveling & Transport','she','pay','the electronic highway FASTag toll','द इलेक्ट्रॉनिक हाइवे FASTag टोल','हाईवे FASTag टोल शुल्क','highway FASTag toll shulk','चुका','chuka','चुका दिया','chuka diya','था','FASTag Toll'],
    ['Traveling & Transport','father','inspect','car spare tyre air pressure','कार स्पेयर टायर एयर प्रेशर','कार के अतिरिक्त पहिए की हवा','car ke atirikt pahiye ki hava','जाँच','jaanch','जाँच ली','jaanch li','थी','Tyre Safety'],
    ['Traveling & Transport','they','cancel','a delayed monsoon ferry booking','अ डिलेड मानसून फ़ेरी बुकिंग','विलंबित नौका टिकट बुकिंग','vilambit nauka ticket booking','रद्द कर','radd kar','रद्द कर दी','radd kar di','थी','Trip Change'],
    ['Traveling & Transport','students','follow','museum guided heritage tours','म्यूज़ियम गाइडेड हेरिटेज टूर्स','संग्रहालय विरासत भ्रमण','sangrahaalay viraasat bhraman','पूरा कर','poora kar','पूरा कर लिया','poora kar liya','था','Study Tour'],
    ['Traveling & Transport','team','deliver','tour luggage tags promptly','टूर लगेज टैग्स प्रॉम्प्टली','यात्रा सामान पहचान टैग','yaatra saamaan pahchaan tag','बाँट','baant','बाँट दिए','baant diye','थे','Group Travel'],

    // 9. Job Interview & Office (12)
    ['Job Interview & Office','you','prepare','crisp STAR-format project answers','क्रिस्प STAR-फ़ॉर्मेट प्रोजेक्ट आंसर्स','स्पष्ट प्रोजेक्ट साक्षात्कार उत्तर','spasht project saakshaatkaar uttar','तैयार कर','taiyaar kar','तैयार कर लिए','taiyaar kar liye','थे','STAR Method'],
    ['Job Interview & Office','I_m','attend','weekly team sprint planning calls','वीकली टीम स्प्रिंट प्लानिंग कॉल्स','साप्ताहिक टीम योजना बैठक','saaptaahik team yojana baithak','शामिल हो','shaamil ho','शामिल हो गया','shaamil ho gaya','था','Office Sync'],
    ['Job Interview & Office','riya','present','quarterly regional sales growth slides','क्वार्टरली रीजनल सेल्स स्लाइड्स','तिमाही बिक्री प्रगति प्रस्तुति','timaahi bikri pragati prastuti','पेश कर','pesh kar','पेश कर दी','pesh kar di','थी','Slide Deck'],
    ['Job Interview & Office','arav','update','his LinkedIn portfolio profile','हिज़ लिंक्डइन पोर्टफ़ोलियो प्रोफ़ाइल','अपनी लिंक्डइन कार्य-प्रोफ़ाइल','apni LinkedIn kaarya-profile','अपडेट कर','update kar','अपडेट कर ली','update kar li','थी','Career Brand'],
    ['Job Interview & Office','we','review','new employee handbook guidelines','न्यू एम्प्लॉयी हैंडबुक गाइडलाइन्स','नए कर्मचारी नियम निर्देश','naye karmachaari niyam nirdesh','समीक्षा कर','sameeksha kar','समीक्षा कर ली','sameeksha kar li','थी','HR Policy'],
    ['Job Interview & Office','clerk','arrange','boardroom visitor seating cards','बोर्डरूम विज़िटर सीटिंग कार्ड्स','बैठक कक्ष अतिथि स्थान कार्ड','baithak kaksh atithi sthaan card','सजा','saja','सजा दिए','saja diye','थे','Meeting Prep'],
    ['Job Interview & Office','she','send','a clear handover checklist email','अ क्लियर हैंडओवर चेकलिस्ट ईमेल','स्पष्ट कार्य-हस्तांतरण ईमेल','spasht kaarya-hastaantaran email','भेज','bhej','भेज दिया','bhej diya','था','Handover Mail'],
    ['Job Interview & Office','he','answer','technical system architecture questions','टेक्निकल सिस्टम आर्किटेक्चर क्वेश्चन्स','तकनीकी प्रणाली संरचना प्रश्नों के','takneeki pranaali sanrachna prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Tech Interview'],
    ['Job Interview & Office','team','organize','shared project resource folders','शेयर्ड प्रोजेक्ट रिसोर्स फ़ोल्डर्स','साझा प्रोजेक्ट संसाधन फ़ोल्डर','saajha project sansaadhan folder','व्यवस्थित कर','vyavasthit kar','व्यवस्थित कर लिए','vyavasthit kar liye','थे','Drive Tidy'],
    ['Job Interview & Office','they','collect','verified experience relieving letters','वेरिफ़ाइड एक्सपीरियंस रिलीविंग लेटर्स','सत्यापित कार्य अनुभव प्रमाणपत्र','satyaapit kaarya anubhav pramaanpatra','ले','le','ले लिए','le liye','थे','HR Docs'],
    ['Job Interview & Office','friends','practise','mock English telephone interviews','मॉक इंग्लिश टेलीफ़ोन इंटरव्यूज़','अंग्रेज़ी फ़ोन साक्षात्कार अभ्यास','Angrezi phone saakshaatkaar abhyaas','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Mock Call'],
    ['Job Interview & Office','teacher','explain','polite workplace email etiquette','पोलाइट वर्कप्लेस ईमेल एटिकेट','विनम्र कार्यालय ईमेल शिष्टाचार','vinamra kaaryaalay email shishtaachaar','समझा','samjha','समझा दिया','samjha diya','था','Email Etiquette'],

    // 10. Programming & Tech (12)
    ['Programming & Tech','I_m','write','clean modular JavaScript functions','क्लीन मॉड्युलर जावास्क्रिप्ट फ़ंक्शन्स','साफ़ मॉड्यूलर जावास्क्रिप्ट फ़ंक्शन','saaf modular JavaScript function','लिख','likh','लिख लिए','likh liye','थे','Clean Code'],
    ['Programming & Tech','arav','backup','the production SQL database daily','द प्रोडक्शन SQL डेटाबेस','प्रोडक्शन SQL डेटाबेस बैकअप','production SQL database backup','बैकअप कर','backup kar','बैकअप कर लिया','backup kar liya','था','DB Backup'],
    ['Programming & Tech','riya','design','responsive mobile flexbox layouts','रेस्पॉन्सिव मोबाइल फ़्लेक्सबॉक्स लेआउट्स','मोबाइल अनुकूल लेआउट डिज़ाइन','mobile anukool layout design','डिज़ाइन कर','design kar','डिज़ाइन कर लिए','design kar liye','थे','Responsive UI'],
    ['Programming & Tech','tech','install','critical Linux security patches','क्रिटिकल लिनक्स सिक्योरिटी पैचेज़','जरूरी लिनक्स सुरक्षा अपडेट','zaroori Linux suraksha update','इंस्टॉल कर','install kar','इंस्टॉल कर दिए','install kar diye','थे','Patch Update'],
    ['Programming & Tech','we','test','offline service-worker cache routes','ऑफ़लाइन सर्विस-वर्कर कैश रूट्स','ऑफ़लाइन कैश मार्ग परीक्षण','offline cache maarg parikshan','जाँच','jaanch','जाँच लिए','jaanch liye','थे','PWA Test'],
    ['Programming & Tech','you','inspect','browser console performance logs','ब्राउज़र कंसोल परफ़ॉर्मेंस लॉग्स','ब्राउज़र कंसोल गति लॉग','browser console gati log','जाँच','jaanch','जाँच लिए','jaanch liye','थे','DevTools'],
    ['Programming & Tech','students','build','interactive bilingual web quizzes','इंटरैक्टिव बाइलिंगुअल वेब क्विज़ेज़','द्विभाषी वेब प्रश्नोत्तरी ऐप','dwibhaashi web prashnottari app','बना','bana','बना लिए','bana liye','थे','Web Project'],
    ['Programming & Tech','he','upload','the release build to GitHub','द रिलीज़ बिल्ड टू गिटहब','नया कोड रिलीज़ गिटहब पर','naya code release GitHub par','अपलोड कर','upload kar','अपलोड कर दिया','upload kar diya','था','Git Push'],
    ['Programming & Tech','she','edit','the REST API documentation file','द REST API डॉक्युमेंटेशन फ़ाइल','API दस्तावेज़ मार्गदर्शिका','API dastaavez maargdarshika','संपादित कर','sampaadit kar','संपादित कर ली','sampaadit kar li','थी','API Docs'],
    ['Programming & Tech','team','monitor','cloud server CPU latency graphs','क्लाउड सर्वर CPU लेटेंसी ग्राफ़्स','क्लाउड सर्वर गति ग्राफ़','cloud server gati graph','निगरानी कर','nigrani kar','निगरानी कर ली','nigrani kar li','थी','Server Health'],
    ['Programming & Tech','they','replace','deprecated synchronous API calls','डेप्रिकेटेड सिंक्रोनस API कॉल्स','पुराने धीमे API कॉल','puraane dheeme API call','बदल','badal','बदल दिए','badal diye','थे','Async Upgrade'],
    ['Programming & Tech','friends','compare','React and vanilla JS speed','रीऐक्ट ऐंड वैनिला JS स्पीड','रीऐक्ट बनाम साधारण JS गति','React banaam saadhaaran JS gati','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Benchmark'],

    // 11. Academic Research & Exams (12)
    ['Academic Research & Exams','students','solve','previous five-year board papers','प्रीवियस फ़ाइव-ईयर बोर्ड पेपर्स','पिछले पाँच वर्षों के प्रश्नपत्र','pichhle paanch varshon ke prashnapatra','हल कर','hal kar','हल कर लिए','hal kar liye','थे','Exam Practice'],
    ['Academic Research & Exams','teacher','check','sample essay answer scripts','सैम्पल एसे आंसर स्क्रिप्ट्स','निबंध उत्तर पुस्तिकाएँ','nibandh uttar pustikaayein','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Grading'],
    ['Academic Research & Exams','I_m','revise','important English phrasal verbs','इम्पॉर्टेंट इंग्लिश फ़्रेज़ल वर्ब्स','महत्वपूर्ण अंग्रेज़ी फ़्रेज़ल क्रियाएँ','mahatvapoorn Angrezi phrasal kriyaayein','दोहरा','dohra','दोहरा लीं','dohra leen','थीं','Vocab Prep'],
    ['Academic Research & Exams','riya','present','her chemistry seminar poster clearly','हर केमिस्ट्री सेमिनार पोस्टर','अपना रसायन संगोष्ठी पोस्टर','apna rasaayan sangoshthi poster','पेश कर','pesh kar','पेश कर दिया','pesh kar diya','था','Poster Talk'],
    ['Academic Research & Exams','arav','record','science experiment readings neatly','साइंस एक्सपेरिमेंट रीडिंग्स','विज्ञान प्रयोग के मान','vigyaan prayog ke maan','दर्ज कर','darj kar','दर्ज कर लिए','darj kar liye','थे','Lab Record'],
    ['Academic Research & Exams','you','verify','admit card examination centre codes','ऐडमिट कार्ड एग्ज़ैम सेंटर कोड्स','प्रवेश पत्र परीक्षा केंद्र कोड','pravesh patra pariksha kendra code','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Exam Admit'],
    ['Academic Research & Exams','we','compare','grammar error correction patterns','ग्रामर एरर करेक्शन पैटर्न्स','व्याकरण त्रुटि सुधार नियम','vyaakaran truti sudhaar niyam','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Error Spot'],
    ['Academic Research & Exams','he','submit','the final semester lab thesis','द फ़ाइनल सेमेस्टर लैब थीसिस','अंतिम सेमेस्टर शोध प्रबंध','antim semester shodh prabandh','जमा कर','jama kar','जमा कर दिया','jama kar diya','था','Thesis Submit'],
    ['Academic Research & Exams','she','explain','active-to-passive voice rules','ऐक्टिव-टू-पैसिव वॉइस रूल्स','कर्तृ से कर्मवाच्य के नियम','kartri se karmavaachya ke niyam','समझा','samjha','समझा दिए','samjha diye','थे','Voice Rule'],
    ['Academic Research & Exams','they','attend','early morning revision workshops','अर्ली मॉर्निंग रिवीज़न वर्कशॉप्स','सुबह की पुनरावृत्ति कार्यशाला','subah ki punaraavritti kaaryashaala','अटेंड कर','attend kar','अटेंड कर ली','attend kar li','थी','Bootcamp'],
    ['Academic Research & Exams','friends','collect','reference library physics textbooks','रेफ़रेंस लाइब्रेरी फ़िज़िक्स बुक्स','पुस्तकालय संदर्भ भौतिकी किताबें','pustakaalay sandarbh bhautiki kitaabein','इकट्ठा कर','ikattha kar','इकट्ठा कर लीं','ikattha kar leen','थीं','Book Issue'],
    ['Academic Research & Exams','team','design','printable bilingual practice sheets','प्रिंटेबल बाइलिंगुअल प्रैक्टिस शीट्स','प्रिंट योग्य द्विभाषी अभ्यास पत्र','print yogya dwibhaashi abhyaas patra','तैयार कर','taiyaar kar','तैयार कर लिए','taiyaar kar liye','थे','Worksheet'],

    // 12. Letter, Essay & Writing (12)
    ['Letter, Essay & Writing','I_m','draft','a formal scholarship request letter','अ फ़ॉर्मल स्कॉलरशिप रिक्वेस्ट लेटर','औपचारिक छात्रवृत्ति अनुरोध पत्र','aupachaarik chhaatravritti anurodh patra','लिख','likh','लिख लिया','likh liya','था','Formal Letter'],
    ['Letter, Essay & Writing','you','edit','transitional linking paragraph words','ट्रांज़िशनल लिंकिंग पैराग्राफ़ वर्ड्स','अनुच्छेद जोड़ने वाले शब्द','anuchchhed jodne waale shabd','सुधार','sudhaar','सुधार लिए','sudhaar liye','थे','Flow Edit'],
    ['Letter, Essay & Writing','riya','write','an impactful environmental essay','ऐन इम्पैक्टफ़ुल एनवायरनमेंटल एसे','प्रभावशाली पर्यावरण निबंध','prabhaavshaali paryaavaran nibandh','लिख','likh','लिख लिया','likh liya','था','Essay Draft'],
    ['Letter, Essay & Writing','teacher','review','student punctuation and comma use','स्टूडेंट पंक्चुएशन ऐंड कॉमा यूज़','छात्रों के विराम चिह्न प्रयोग','chhaatron ke viraam chinh prayog','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Punctuation'],
    ['Letter, Essay & Writing','arav','answer','comprehension passage inference items','कॉम्प्रिहेंशन पैसेज इन्फ़रेंस आइटम्स','गद्यांश बोध प्रश्नों के','gadyaansh bodh prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Reading Comp'],
    ['Letter, Essay & Writing','we','arrange','essay points in logical order','एसे पॉइंट्स इन लॉजिकल ऑर्डर','निबंध के बिंदु तर्कपूर्ण क्रम में','nibandh ke bindu tarkpoorn kram mein','सजा','saja','सजा दिए','saja diye','थे','Outline'],
    ['Letter, Essay & Writing','she','check','formal letter sender date formats','फ़ॉर्मल लेटर सेंडर डेट फ़ॉर्मैट्स','औपचारिक पत्र दिनांक प्रारूप','aupachaarik patra dinaank praaroop','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Letter Format'],
    ['Letter, Essay & Writing','he','send','a polite municipal complaint email','अ पोलाइट म्युनिसिपल कम्प्लेंट ईमेल','विनम्र नगरपालिका शिकायत ईमेल','vinamra nagarpaalika shikaayat email','भेज','bhej','भेज दिया','bhej diya','था','Civic Letter'],
    ['Letter, Essay & Writing','students','learn','persuasive conclusion writing tips','पर्सुएसिव कन्क्लूज़न राइटिंग टिप्स','प्रभावशाली निष्कर्ष लेखन सूत्र','prabhaavshaali nishkarsh lekhan sootra','सीख','seekh','सीख लिए','seekh liye','थे','Conclusion'],
    ['Letter, Essay & Writing','friends','share','annotated debate speech notes','ऐनोटेटेड डिबेट स्पीच नोट्स','वाद-विवाद भाषण टिप्पणी नोट्स','vaad-vivaad bhaashan tippani notes','साझा कर','saajha kar','साझा कर दिए','saajha kar diye','थे','Speech Prep'],
    ['Letter, Essay & Writing','clerk','sign','official office dispatch letters','ऑफ़िशियल ऑफ़िस डिस्पैच लेटर्स','आधिकारिक कार्यालय प्रेषण पत्र','aadhikaarik kaaryaalay preshan patra','हस्ताक्षर कर','hastaakshar kar','हस्ताक्षर कर दिए','hastaakshar kar diye','थे','Dispatch'],
    ['Letter, Essay & Writing','they','submit','handwritten neat notice boards','हैंडरिटन नीट नोटिस बोर्ड्स','सुंदर हस्तलिखित सूचना पट्ट','sundar hastalikhit soochana patt','जमा कर','jama kar','जमा कर दिए','jama kar diye','थे','Notice Writing'],

    // 13. Family, School & Study (12)
    ['Family, School & Study','mother','help','younger children with spelling','यंगर चिल्ड्रन विद स्पेलिंग','छोटे बच्चों की वर्तनी सुधारने में','chhote bachchon ki vartani sudhaarne mein','मदद कर','madad kar','मदद कर दी','madad kar di','थी','Parent Help'],
    ['Family, School & Study','father','read','moral Hindi-English bedtime stories','मॉरल हिंदी-इंग्लिश बेडटाइम स्टोरीज़','नैतिक द्विभाषी कहानियाँ','naitik dwibhaashi kahaaniyaan','पढ़','padh','पढ़कर सुनाईं','padhkar sunaaeen','थीं','Story Time'],
    ['Family, School & Study','students','clean','their classroom study shelves','देयर क्लासरूम स्टडी शेल्व्ज़','अपनी कक्षा की किताब अलमारी','apni kaksha ki kitaab almaari','साफ़ कर','saaf kar','साफ़ कर दी','saaf kar di','थी','School Tidy'],
    ['Family, School & Study','you','practise','ten daily English verb forms','टेन डेली इंग्लिश वर्ब फ़ॉर्म्स','रोज़ दस अंग्रेज़ी क्रिया रूप','roz das Angrezi kriya roop','अभ्यास कर','abhyaas kar','अभ्यास कर लिए','abhyaas kar liye','थे','Verb Habit'],
    ['Family, School & Study','I_m','organize','colourful grammar notebook dividers','कलरफ़ुल ग्रामर नोटबुक डिवाइडर्स','रंगीन व्याकरण कॉपी अनुभाग','rangeen vyaakaran copy anubhaag','सजा','saja','सजा लिए','saja liye','थे','Note Tidy'],
    ['Family, School & Study','teacher','explain','common Indian-English grammar slips','कॉमन इंडियन-इंग्लिश ग्रामर स्लिप्स','आम अंग्रेज़ी व्याकरण त्रुटियाँ','aam Angrezi vyaakaran trutiyaan','समझा','samjha','समझा दीं','samjha deen','थीं','Error Free'],
    ['Family, School & Study','riya','teach','basic multiplication tables playfully','बेसिक मल्टिप्लिकेशन टेबल्स','बुनियादी गणित पहाड़े','buniyaadi ganit pahaade','सिखा','sikha','सिखा दिए','sikha diye','थे','Sibling Teach'],
    ['Family, School & Study','arav','attend','morning school assembly quizzes','मॉर्निंग स्कूल असेम्बली क्विज़ेज़','सुबह की विद्यालय प्रार्थना प्रश्नोत्तरी','subah ki vidyaalay praarthana prashnottari','शामिल हो','shaamil ho','शामिल हो गया','shaamil ho gaya','था','GK Assembly'],
    ['Family, School & Study','we','collect','graded unit test progress cards','ग्रेडेड यूनिट टेस्ट प्रोग्रेस कार्ड्स','इकाई परीक्षा प्रगति पत्र','ikaai pariksha pragati patra','ले','le','ले लिए','le liye','थे','Report Card'],
    ['Family, School & Study','he','pack','sharp pencils and geometry box','शार्प पेंसिल्स ऐंड जॉमेट्री बॉक्स','पेंसिल और ज्यामिति डिब्बा','pencil aur jyaamiti dibba','पैक कर','pack kar','पैक कर लिया','pack kar liya','था','School Bag'],
    ['Family, School & Study','she','answer','oral classroom reading checks','ओरल क्लासरूम रीडिंग चेक्स','मौखिक कक्षा पठन प्रश्नों के','maukhik kaksha pathan prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Oral Quiz'],
    ['Family, School & Study','neighbours','organize','a weekend children book club','अ वीकेंड चिल्ड्रन बुक क्लब','सप्ताहांत बाल पुस्तक मंडल','saptaahaant baal pustak mandal','आयोजित कर','aayojit kar','आयोजित कर लिया','aayojit kar liya','था','Book Club'],

    // 14. Communication & Everyday Talk (12)
    ['Communication & Everyday Talk','I_m','ask','polite directions to the metro','पोलाइट डायरेक्शन्स टू द मेट्रो','मेट्रो स्टेशन का विनम्र रास्ता','metro station ka vinamra raasta','पूछ','poochh','पूछ लिया','poochh liya','था','Polite Ask'],
    ['Communication & Everyday Talk','you','answer','unknown phone calls courteously','अननोन फ़ोन कॉल्स कर्टियसली','अज्ञात फ़ोन कॉल का विनम्रता से','agyaat phone call ka vinamrata se','उत्तर दे','uttar de','उत्तर दे दिया','uttar de diya','था','Phone Manners'],
    ['Communication & Everyday Talk','we','practise','clear self-introduction dialogues','क्लियर सेल्फ़-इंट्रोडक्शन डायलॉग्स','स्पष्ट आत्म-परिचय संवाद','spasht aatm-parichay samvaad','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Intro Talk'],
    ['Communication & Everyday Talk','she','share','warm congratulatory festive wishes','वॉर्म कंग्रैच्युलेटरी फ़ेस्टिव विशेज़','हार्दिक शुभकामना संदेश','haardik shubhkaamana sandesh','भेज','bhej','भेज दिए','bhej diye','थे','Warm Wishes'],
    ['Communication & Everyday Talk','he','explain','his point calmly without shouting','हिज़ पॉइंट काम्ली','अपनी बात शांति से','apni baat shaanti se','समझा','samjha','समझा दी','samjha di','थी','Calm Talk'],
    ['Communication & Everyday Talk','friends','plan','weekend community clean-up drives','वीकेंड कम्युनिटी क्लीन-अप ड्राइव्ज़','सप्ताहांत मोहल्ला स्वच्छता अभियान','saptaahaant mohalla swachhata abhiyaan','तय कर','tay kar','तय कर लिया','tay kar liya','था','Group Plan'],
    ['Communication & Everyday Talk','riya','receive','international guest delegations warmly','इंटरनेशनल गेस्ट डेलीगेशन्स','अंतरराष्ट्रीय अतिथि समूहों का स्वागत','antarraashtriya atithi samoohon ka swaagat','स्वागत कर','swaagat kar','स्वागत कर दिया','swaagat kar diya','था','Hospitality'],
    ['Communication & Everyday Talk','arav','record','short bilingual voice notes','शॉर्ट बाइलिंगुअल वॉइस नोट्स','छोटे द्विभाषी आवाज़ संदेश','chhote dwibhaashi aavaaz sandesh','रिकॉर्ड कर','record kar','रिकॉर्ड कर लिए','record kar liye','थे','Voice Note'],
    ['Communication & Everyday Talk','teacher','check','student speaking clarity scores','स्टूडेंट स्पीकिंग क्लैरिटी स्कोर्स','छात्र बोलने की स्पष्टता अंक','chhaatra bolne ki spashtata ank','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Speech Score'],
    ['Communication & Everyday Talk','they','follow','respectful group discussion turns','रेस्पेक्टफ़ुल ग्रुप डिस्कशन टर्न्स','समूह चर्चा की सम्मानजनक बारी','samooh charcha ki sammaanjanak baari','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','GD Etiquette'],
    ['Communication & Everyday Talk','father','deliver','a heartfelt family welcome toast','अ हार्टफ़ेल्ट फ़ैमिली वेलकम टोस्ट','आत्मीय पारिवारिक स्वागत भाषण','aatmeeya paarivaarik swaagat bhaashan','दे','de','दे दिया','de diya','था','Family Talk'],
    ['Communication & Everyday Talk','mother','teach','thank-you and sorry habits','थैंक-यू ऐंड सॉरी हैबिट्स','धन्यवाद और क्षमा कहने की आदत','dhanyavaad aur kshama kahne ki aadat','सिखा','sikha','सिखा दी','sikha di','थी','Good Manners'],

    // 15. Home Maintenance & Utilities (12)
    ['Home Maintenance & Utilities','tech','repair','the leaking kitchen sink tap','द लीकिंग किचन सिंक टैप','रसोई का टपकता नल','rasoi ka tapakta nal','ठीक कर','theek kar','ठीक कर दिया','theek kar diya','था','Plumbing Fix'],
    ['Home Maintenance & Utilities','father','replace','the worn refrigerator rubber seal','द वॉर्न रेफ़्रिजरेटर रबर सील','फ़्रिज की पुरानी रबर सील','fridge ki puraani rubber seal','बदल','badal','बदल दी','badal di','थी','Appliance Fix'],
    ['Home Maintenance & Utilities','I_m','clean','the split AC washable air filter','द स्प्लिट AC वॉशेबल एयर फ़िल्टर','AC का धोने योग्य जाली फ़िल्टर','AC ka dhone yogya jaali filter','साफ़ कर','saaf kar','साफ़ कर दिया','saaf kar diya','था','AC Service'],
    ['Home Maintenance & Utilities','you','check','the main circuit breaker switches','द मेन सर्किट ब्रेकर स्विचेज़','मुख्य बिजली MCB स्विच','mukhya bijli MCB switch','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Electrical Check'],
    ['Home Maintenance & Utilities','tech','inspect','rooftop solar panel wire joints','रूफ़टॉप सोलर पैनल वायर जॉइंट्स','छत के सौर पैनल तार जोड़','chhat ke saur panel taar jod','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Solar Check'],
    ['Home Maintenance & Utilities','we','order','fresh RO water purifier cartridges','फ़्रेश RO वॉटर प्यूरिफ़ायर कार्ट्रिजेज़','नए RO जल शोधक फ़िल्टर','naye RO jal shodhak filter','मँगवा','mangva','मँगवा लिए','mangva liye','थे','RO Service'],
    ['Home Maintenance & Utilities','he','oil','squeaky wooden bedroom hinges','स्क्वीकी वुडन बेडरूम हिंजेज़','दरवाज़े के आवाज़ करते कब्ज़े','darwaaze ke aavaaz karte kabze','तेल लगा','tel laga','तेल लगा दिया','tel laga diya','था','Hinge Oil'],
    ['Home Maintenance & Utilities','mother','arrange','monthly dry-waste recycling bins','मंथली ड्राई-वेस्ट रिसाइक्लिंग बिन्स','सूखा-गीला कचरा पुनर्चक्रण डिब्बे','sookha-geela kachra punarchakran dibbe','व्यवस्थित कर','vyavasthit kar','व्यवस्थित कर दिए','vyavasthit kar diye','थे','Waste Sort'],
    ['Home Maintenance & Utilities','neighbours','test','rainwater harvesting rooftop pipes','रेनवॉटर हार्वेस्टिंग रूफ़टॉप पाइप्स','वर्षा जल संचयन छत पाइप','varsha jal sanchayan chhat pipe','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Rain Harvest'],
    ['Home Maintenance & Utilities','she','update','the annual gas cylinder refill log','द ऐनुअल गैस सिलिंडर रीफ़िल लॉग','घरेलू गैस सिलिंडर रीफ़िल डायरी','ghareloo gas cylinder refill diary','अपडेट कर','update kar','अपडेट कर ली','update kar li','थी','LPG Log'],
    ['Home Maintenance & Utilities','they','install','anti-mosquito window mesh screens','ऐंटी-मॉस्किटो विंडो मेश स्क्रीन्स','खिड़कियों की मच्छर जाली','khidkiyon ki machchhar jaali','लगा','laga','लगा दी','laga di','थी','Mesh Install'],
    ['Home Maintenance & Utilities','arav','measure','monthly electricity meter units','मंथली इलेक्ट्रिसिटी मीटर यूनिट्स','मासिक बिजली मीटर यूनिट','maasik bijli meter unit','माप','maap','माप लिए','maap liye','थे','Meter Read'],

    // 16. Police, Emergency & Safety (12)
    ['Police, Emergency & Safety','I_m','save','local fire and ambulance hotlines','लोकल फ़ायर ऐंड ऐम्ब्युलेंस हॉटलाइन्स','स्थानीय दमकल व एम्बुलेंस नंबर','sthaaniya damkal va ambulance number','सहेज','sahej','सहेज लिए','sahej liye','थे','SOS Numbers'],
    ['Police, Emergency & Safety','you','test','smoke alarm battery warnings monthly','स्मोक अलार्म बैटरी वॉर्निंग्स','धुआँ चेतावनी अलार्म बैटरी','dhuaan chetaavani alarm battery','जाँच','jaanch','जाँच ली','jaanch li','थी','Smoke Check'],
    ['Police, Emergency & Safety','students','follow','school bus boarding safety lines','स्कूल बस बोर्डिंग सेफ़्टी लाइन्स','स्कूल बस चढ़ने की सुरक्षा पंक्ति','school bus chadhne ki suraksha pankti','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','Bus Safety'],
    ['Police, Emergency & Safety','team','inspect','public park evening floodlights','पब्लिक पार्क ईवनिंग फ़्लडलाइट्स','सार्वजनिक उद्यान शाम की लाइटें','saarvajanik udyaan shaam ki lightein','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Area Lighting'],
    ['Police, Emergency & Safety','he','verify','delivery courier OTP codes carefully','डिलीवरी कूरियर OTP कोड्स','डिलीवरी OTP कोड सावधानी से','delivery OTP code saavdhaani se','जाँच','jaanch','जाँच लिया','jaanch liya','था','OTP Caution'],
    ['Police, Emergency & Safety','she','lock','all balcony sliding doors at dusk','ऑल बालकनी स्लाइडिंग डोर्स','शाम को बालकनी के दरवाज़े','shaam ko balcony ke darwaaze','बंद कर','band kar','बंद कर दिए','band kar diye','थे','Home Lock'],
    ['Police, Emergency & Safety','we','practise','safe kitchen gas regulator shutoff','सेफ़ किचन गैस रेगुलेटर शटऑफ़','सुरक्षित गैस रेगुलेटर बंद करना','surakshit gas regulator band karna','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Gas Safety'],
    ['Police, Emergency & Safety','father','check','car emergency breakdown triangles','कार इमरजेंसी ब्रेकडाउन ट्रायंगल्स','कार आपातकालीन चेतावनी त्रिकोण','car aapaatkaalin chetaavani trikon','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Road Kit'],
    ['Police, Emergency & Safety','friends','share','live night-cab location links','लाइव नाइट-कैब लोकेशन लिंक्स','रात्रि कैब लाइव स्थान लिंक','raatri cab live sthaan link','साझा कर','saajha kar','साझा कर दिए','saajha kar diye','थे','Safe Commute'],
    ['Police, Emergency & Safety','clerk','update','building visitor entry registers','बिल्डिंग विज़िटर एंट्री रजिस्टर्स','इमारत आगंतुक प्रवेश रजिस्टर','imaarat aagantuk pravesh register','अपडेट कर','update kar','अपडेट कर दिए','update kar diye','थे','Gate Log'],
    ['Police, Emergency & Safety','riya','protect','her ATM card PIN at kiosks','हर ATM कार्ड PIN','अपना एटीएम कार्ड पिन','apna ATM card PIN','सुरक्षित रख','surakshit rakh','सुरक्षित रखा','surakshit rakha','था','ATM Guard'],
    ['Police, Emergency & Safety','they','repair','broken street footpath railings','ब्रोकन स्ट्रीट फ़ुटपाथ रेलिंग्स','टूटी फुटपाथ सुरक्षा रेलिंग','tooti footpath suraksha railing','मरम्मत कर','marammat kar','मरम्मत कर दी','marammat kar di','थी','Civic Fix'],

    // 17. Banking, Tax & Finance (12)
    ['Banking, Tax & Finance','father','review','annual PPF savings interest credits','ऐनुअल PPF सेविंग्स इंटरेस्ट क्रेडिट्स','वार्षिक PPF बचत ब्याज जमा','vaarshik PPF bachat byaaj jama','जाँच','jaanch','जाँच लिए','jaanch liye','थे','PPF Check'],
    ['Banking, Tax & Finance','I_m','pay','quarterly advance income tax online','क्वार्टरली अडवांस इनकम टैक्स','तिमाही अग्रिम आयकर ऑनलाइन','timaahi agrim aaykar online','जमा कर','jama kar','जमा कर दिया','jama kar diya','था','Tax Deposit'],
    ['Banking, Tax & Finance','you','compare','education loan interest rates wisely','एजुकेशन लोन इंटरेस्ट रेट्स','शिक्षा ऋण ब्याज दरें','shiksha rin byaaj darein','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Loan Compare'],
    ['Banking, Tax & Finance','riya','check','her monthly mutual fund SIP','हर मंथली म्यूचुअल फ़ंड SIP','अपनी मासिक SIP निवेश स्थिति','apni maasik SIP nivesh sthiti','जाँच','jaanch','जाँच ली','jaanch li','थी','SIP Track'],
    ['Banking, Tax & Finance','arav','submit','his PAN-Aadhaar KYC update form','हिज़ पैन-आधार KYC अपडेट फ़ॉर्म','पैन-आधार केवाईसी अद्यतन प्रपत्र','PAN-Aadhaar KYC form','जमा कर','jama kar','जमा कर दिया','jama kar diya','था','KYC Update'],
    ['Banking, Tax & Finance','we','save','ten percent of monthly earnings','टेन परसेंट ऑफ़ मंथली अर्निंग्स','मासिक आय का दस प्रतिशत','maasik aay ka das pratishat','बचा','bacha','बचा लिया','bacha liya','था','Save Habit'],
    ['Banking, Tax & Finance','he','download','Form 16 annual salary TDS','फ़ॉर्म 16 ऐनुअल सैलरी TDS','फ़ॉर्म 16 वार्षिक वेतन कर विवरण','Form 16 varshik vetan kar vivaran','डाउनलोड कर','download kar','डाउनलोड कर लिया','download kar liya','था','TDS Form'],
    ['Banking, Tax & Finance','she','verify','cheque beneficiary spellings twice','चेक बेनिफ़िशियरी स्पेलिंग्स','चेक लाभार्थी नाम की वर्तनी','cheque laabhaarthii naam ki vartani','जाँच','jaanch','जाँच ली','jaanch li','थी','Cheque Safety'],
    ['Banking, Tax & Finance','clerk','deliver','new ATM debit cards safely','न्यू ATM डेबिट कार्ड्स','नए एटीएम डेबिट कार्ड','naye ATM debit card','वितरित कर','vitarit kar','वितरित कर दिए','vitarit kar diye','थे','Card Issue'],
    ['Banking, Tax & Finance','they','balance','small shop daily cash drawers','स्मॉल शॉप डेली कैश ड्रॉअर्स','दुकान का दैनिक नकद हिसाब','dukaan ka dainik nakad hisaab','मिला','mila','मिला लिया','mila liya','था','Cash Tally'],
    ['Banking, Tax & Finance','mother','track','gold coin festival savings goals','गोल्ड कॉइन फ़ेस्टिवल सेविंग्स गोल्स','त्योहारी बचत लक्ष्य लेखा','tyohaari bachat lakshya lekha','ट्रैक कर','track kar','ट्रैक कर लिया','track kar liya','था','Family Save'],
    ['Banking, Tax & Finance','team','audit','non-profit charity donation receipts','नॉन-प्रॉफ़िट चैरिटी डोनेशन रिसीट्स','दान रसीद लेखा परीक्षण','daan raseed lekha parikshan','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Audit Check'],

    // 18. Agriculture & Rural Life (12)
    ['Agriculture & Rural Life','I_m','water','young vegetable kitchen-garden beds','यंग वेजिटेबल किचन-गार्डन बेड्स','सब्ज़ी की छोटी क्यारियाँ','sabzi ki chhoti kyaariyaan','सींच','seench','सींच दीं','seench deen','थीं','Kitchen Garden'],
    ['Agriculture & Rural Life','father','plant','high-yield summer millet seeds','हाई-ईल्ड समर मिलेट सीड्स','उन्नत ग्रीष्म बाजरा बीज','unnat greeshma baajra beej','बो','bo','बो दिए','bo diye','थे','Kharif Sow'],
    ['Agriculture & Rural Life','we','test','agricultural farm soil pH levels','ऐग्रिकल्चरल फ़ार्म सॉइल pH लेवल्स','खेत की मिट्टी की उर्वरता स्तर','khet ki mitti ki urvarata star','जाँच','jaanch','जाँच लिया','jaanch liya','था','Soil Test'],
    ['Agriculture & Rural Life','they','collect','fresh morning honeybee frames','फ़्रेश मॉर्निंग हनीबी फ़्रेम्स','ताज़ा सुबह का मधुमक्खी शहद','taaza subah ka madhumakkhi shahad','इकट्ठा कर','ikattha kar','इकट्ठा कर लिया','ikattha kar liya','था','Beekeeping'],
    ['Agriculture & Rural Life','he','repair','village tractor radiator hoses','विलेज ट्रैक्टर रेडिएटर होज़ेज़','गाँव के ट्रैक्टर के पाइप','gaanv ke tractor ke pipe','ठीक कर','theek kar','ठीक कर दिए','theek kar diye','थे','Tractor Fix'],
    ['Agriculture & Rural Life','she','dry','harvested red chilli crops evenly','हार्वेस्टेड रेड चिली क्रॉप्स','काटी गई लाल मिर्च की फ़सल','kaati gayi laal mirch ki fasal','सुखा','sukha','सुखा दी','sukha di','थी','Crop Dry'],
    ['Agriculture & Rural Life','neighbours','clean','shared village pond drainage lines','शेयर्ड विलेज पॉन्ड ड्रेनेज लाइन्स','साझा गाँव तालाब जल नालियाँ','saajha gaanv taalaab jal naaliyaan','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Village Care'],
    ['Agriculture & Rural Life','mother','prepare','natural neem leaf pest spray','नैचुरल नीम लीफ़ पेस्ट स्प्रे','प्राकृतिक नीम कीटनाशक घोल','praakritik neem keetnaashak ghol','तैयार कर','taiyaar kar','तैयार कर लिया','taiyaar kar liya','था','Organic Spray'],
    ['Agriculture & Rural Life','you','store','clean dry paddy grain bags','क्लीन ड्राई पैडी ग्रेन बैग्स','सूखे धान के अनाज बोरे','sookhe dhaan ke anaaj bore','रख','rakh','रख दिए','rakh diye','थे','Grain Store'],
    ['Agriculture & Rural Life','arav','record','daily mandi crop wholesale rates','डेली मंडी क्रॉप होलसेल रेट्स','दैनिक मंडी फ़सल थोक भाव','dainik mandi fasal thok bhaav','दर्ज कर','darj kar','दर्ज कर लिए','darj kar liye','थे','Mandi Rate'],
    ['Agriculture & Rural Life','students','observe','earthworm vermicompost pits closely','अर्थवर्म वर्मीकम्पॉस्ट पिट्स','केंचुआ जैविक खाद गड्ढे','kenchua jaivik khaad gaddhe','देख','dekh','देख लिए','dekh liye','थे','Compost Study'],
    ['Agriculture & Rural Life','team','deliver','subsidized drip irrigation kits','सब्सिडाइज़्ड ड्रिप इरिगेशन किट्स','सहायता प्राप्त टपक सिंचाई किट','sahaayata praapt tapak sinchaai kit','बाँट','baant','बाँट दिए','baant diye','थे','Agri Support'],

    // 19. Science, Physics & Space (12)
    ['Science, Physics & Space','students','measure','simple pendulum swing periods','सिम्पल पेंडुलम स्विंग पीरियड्स','सरल लोलक का आवर्तकाल','saral lolak ka aavartakaal','माप','maap','माप लिया','maap liya','था','Oscillation'],
    ['Science, Physics & Space','teacher','explain','solar eclipse shadow geometry','सोलर इक्लिप्स शैडो जॉमेट्री','सूर्य ग्रहण छाया ज्यामिति','soorya grahan chhaaya jyaamiti','समझा','samjha','समझा दी','samjha di','थी','Astronomy'],
    ['Science, Physics & Space','I_m','observe','moon craters through binoculars','मून क्रेटर्स थ्रू बाइनॉक्युलर्स','दूरबीन से चंद्रमा के गड्ढे','doorbeen se chandrama ke gaddhe','देख','dekh','देख लिए','dekh liye','थे','Night Sky'],
    ['Science, Physics & Space','you','record','barometric air pressure drops','बैरोमेट्रिक एयर प्रेशर ड्रॉप्स','वायुदाब मापी गिरावट मान','vaayudaab maapi giraavat maan','दर्ज कर','darj kar','दर्ज कर लिए','darj kar liye','थे','Weather Lab'],
    ['Science, Physics & Space','riya','test','copper wire electrical conductivity','कॉपर वायर इलेक्ट्रिकल कंडक्टिविटी','ताँबे के तार की विद्युत चालकता','taambe ke taar ki vidyut chaalakta','जाँच','jaanch','जाँच ली','jaanch li','थी','Circuit Lab'],
    ['Science, Physics & Space','arav','build','a working solar toy windmill','अ वर्किंग सोलर टॉय विंडमिल','सौर ऊर्जा चालित पवन चक्की','saur oorja chaalit pavan chakki','बना','bana','बना ली','bana li','थी','STEM Model'],
    ['Science, Physics & Space','we','compare','plant transpiration under sunlight','प्लांट ट्रांस्पिरेशन अंडर सनलाइट','धूप में पौधों का वाष्पोत्सर्जन','dhoop mein paudhon ka vaashpotsarjan','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Botany Lab'],
    ['Science, Physics & Space','he','verify','Archimedes water displacement laws','आर्किमिडीज़ वॉटर डिस्प्लेसमेंट लॉज़','आर्किमिडीज़ जल विस्थापन सिद्धांत','Archimedes jal visthaapan siddhaant','सत्यापित कर','satyaapit kar','सत्यापित कर लिए','satyaapit kar liye','थे','Buoyancy'],
    ['Science, Physics & Space','she','clean','quartz glass lab test tubes','क्वार्ट्ज़ ग्लास लैब टेस्ट ट्यूब्स','प्रयोगशाला की काँच परखनलियाँ','prayogshaala ki kaanch parakhnaliyaan','साफ़ कर','saaf kar','साफ़ कर लीं','saaf kar leen','थीं','Lab Hygiene'],
    ['Science, Physics & Space','team','track','polar weather satellite orbits','पोलर वेदर सैटेलाइट ऑर्बिट्स','ध्रुवीय मौसम उपग्रह कक्षा','dhruveeya mausam upgrah kaksha','ट्रैक कर','track kar','ट्रैक कर ली','track kar li','थी','ISRO Track'],
    ['Science, Physics & Space','they','download','open space telescope nebula photos','ओपन स्पेस टेलीस्कोप नेब्युला फ़ोटोज़','अंतरिक्ष दूरबीन नीहारिका चित्र','antariksh doorbeen neehaarika chitra','डाउनलोड कर','download kar','डाउनलोड कर लिए','download kar liye','थे','Deep Space'],
    ['Science, Physics & Space','friends','design','clean water filtration bottles','क्लीन वॉटर फ़िल्ट्रेशन बॉटल्स','जल शुद्धिकरण विज्ञान मॉडल','jal shuddhikaran vigyaan model','डिज़ाइन कर','design kar','डिज़ाइन कर लिए','design kar liye','थे','Science Fair'],

    // 20. Festivals, Culture & Traditions (12)
    ['Festivals, Culture & Traditions','mother','prepare','sweet festive besan laddoos','स्वीट फ़ेस्टिव बेसन लड्डूज़','त्योहार के स्वादिष्ट बेसन लड्डू','tyohaar ke swaadisht besan laddoo','बना','bana','बना लिए','bana liye','थे','Festive Sweet'],
    ['Festivals, Culture & Traditions','riya','design','colourful courtyard rice rangoli','कलरफ़ुल कोर्टयार्ड राइस रंगोली','आँगन की रंगबिरंगी चावल रंगोली','aangan ki rangbirangi chaawal rangoli','बना','bana','बना ली','bana li','थी','Rangoli Art'],
    ['Festivals, Culture & Traditions','we','clean','brass temple puja oil lamps','ब्रास टेम्पल पूजा ऑयल लैम्प्स','पीतल के पूजा दीप','peetal ke pooja deep','साफ़ कर','saaf kar','साफ़ कर लिए','saaf kar liye','थे','Brass Shine'],
    ['Festivals, Culture & Traditions','I_m','learn','classical sitar ragas patiently','क्लासिकल सितार रागाज़','शास्त्रीय सितार राग','shaastriya sitar raag','सीख','seekh','सीख लिए','seekh liye','थे','Music Heritage'],
    ['Festivals, Culture & Traditions','you','send','handwritten festive greeting cards','हैंडरिटन फ़ेस्टिव ग्रीटिंग कार्ड्स','हस्तलिखित त्योहार शुभकामना कार्ड','hastalikhit tyohaar shubhkaamana card','भेज','bhej','भेज दिए','bhej diye','थे','Card Wishes'],
    ['Festivals, Culture & Traditions','father','buy','bright cotton festival kurtas','ब्राइट कॉटन फ़ेस्टिवल कुर्ताज़','चमकीले सूती त्योहार कुर्ते','chamkeele sooti tyohaar kurte','खरीद','khareed','खरीद लिए','khareed liye','थे','Ethnic Wear'],
    ['Festivals, Culture & Traditions','they','organize','neighbourhood Garba folk dances','नेबरहुड गरबा फ़ोक डांसेज़','मोहल्ला गरबा लोक नृत्य','mohalla garba lok nritya','आयोजित कर','aayojit kar','आयोजित कर लिया','aayojit kar liya','था','Folk Night'],
    ['Festivals, Culture & Traditions','he','share','harvest festival tilgul sweets','हार्वेस्ट फ़ेस्टिवल तिलगुड़ स्वीट्स','संक्रांति तिल-गुड़ मिठाइयाँ','sankraanti til-gud mithaaiyaan','बाँट','baant','बाँट दीं','baant deen','थीं','Harvest Joy'],
    ['Festivals, Culture & Traditions','she','wash','traditional silk sari borders carefully','ट्रैडिशनल सिल्क साड़ी बॉर्डर्स','पारंपरिक रेशमी साड़ी किनारी','paaramparik reshami saadi kinaari','धो','dho','धो ली','dho li','थी','Silk Care'],
    ['Festivals, Culture & Traditions','arav','record','grandparents oral folk stories','ग्रैंडपैरेंट्स ओरल फ़ोक स्टोरीज़','दादा-दादी की लोक कथाएँ','daada-daadi ki lok kathaayein','रिकॉर्ड कर','record kar','रिकॉर्ड कर लीं','record kar leen','थीं','Oral History'],
    ['Festivals, Culture & Traditions','friends','fly','safe cotton-thread paper kites','सेफ़ कॉटन-थ्रेड पेपर काइट्स','सूती डोर से कागज़ की पतंगें','sooti dor se kaagaz ki patangein','उड़ा','uda','उड़ा लीं','uda leen','थीं','Kite Fest'],
    ['Festivals, Culture & Traditions','neighbours','serve','cool summer buttermilk drinks','कूल समर बटरमिल्क ड्रिंक्स','गर्मियों की ठंडी छाछ','garmiyon ki thandi chhaachh','परोस','paros','परोस दी','paros di','थी','Summer Seva'],

    // 21. Social Media & Cyber Safety (12)
    ['Social Media & Cyber Safety','you','update','strong unique account passwords','स्ट्रॉन्ग यूनीक अकाउंट पासवर्ड्स','मज़बूत अलग खाता पासवर्ड','mazboot alag khaata password','अपडेट कर','update kar','अपडेट कर लिए','update kar liye','थे','Password Care'],
    ['Social Media & Cyber Safety','I_m','check','browser website HTTPS locks','ब्राउज़र वेबसाइट HTTPS लॉक्स','वेबसाइट का HTTPS सुरक्षा ताला','website ka HTTPS suraksha taala','जाँच','jaanch','जाँच लिया','jaanch liya','था','Safe URL'],
    ['Social Media & Cyber Safety','arav','inspect','suspicious phishing email senders','सस्पिशियस फ़िशिंग ईमेल सेंडर्स','संदिग्ध धोखाधड़ी ईमेल प्रेषक','sandigdh dhokhadhadhi email preshak','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Phish Alert'],
    ['Social Media & Cyber Safety','riya','review','installed phone app permissions','इंस्टॉल्ड फ़ोन ऐप परमिशन्स','फ़ोन ऐप अनुमति सेटिंग्स','phone app anumati settings','समीक्षा कर','sameeksha kar','समीक्षा कर ली','sameeksha kar li','थी','App Privacy'],
    ['Social Media & Cyber Safety','we','verify','official news channel sources','ऑफ़िशियल न्यूज़ चैनल सोर्सेज़','आधिकारिक समाचार स्रोत','aadhikaarik samaachaar srot','सत्यापित कर','satyaapit kar','सत्यापित कर लिए','satyaapit kar liye','थे','No Rumours'],
    ['Social Media & Cyber Safety','he','cancel','unused third-party login links','अनयूज़्ड थर्ड-पार्टी लॉगिन लिंक्स','अनावश्यक ऐप लॉगिन अनुमतियाँ','anaavashyak app login anumatiyaan','हटा','hata','हटा दीं','hata deen','थीं','OAuth Clean'],
    ['Social Media & Cyber Safety','she','share','educational grammar study reels','एजुकेशनल ग्रामर स्टडी रील्स','शैक्षिक व्याकरण अध्ययन वीडियो','shaikshik vyaakaran adhyayan video','साझा कर','saajha kar','साझा किए','saajha kiye','थे','EdTech Post'],
    ['Social Media & Cyber Safety','students','learn','digital copyright attribution rules','डिजिटल कॉपीराइट ऐट्रिब्यूशन रूल्स','डिजिटल कॉपीराइट और श्रेय नियम','digital copyright aur shrey niyam','सीख','seekh','सीख लिए','seekh liye','थे','Copyright'],
    ['Social Media & Cyber Safety','father','scan','unknown USB flash drives first','अननोन USB फ़्लैश ड्राइव्ज़','अज्ञात पेन-ड्राइव एंटीवायरस से','agyaat pen-drive antivirus se','स्कैन कर','scan kar','स्कैन कर लिए','scan kar liye','थे','Malware Scan'],
    ['Social Media & Cyber Safety','they','protect','family children online photos','फ़ैमिली चिल्ड्रन ऑनलाइन फ़ोटोज़','बच्चों की ऑनलाइन तस्वीरें','bachchon ki online tasveerein','सुरक्षित रख','surakshit rakh','सुरक्षित रखीं','surakshit rakheen','थीं','Child Privacy'],
    ['Social Media & Cyber Safety','team','backup','encrypted password manager vaults','एन्क्रिप्टेड पासवर्ड मैनेजर वॉल्ट्स','सुरक्षित पासवर्ड वॉल्ट बैकअप','surakshit password vault backup','बैकअप कर','backup kar','बैकअप कर लिए','backup kar liye','थे','Vault Backup'],
    ['Social Media & Cyber Safety','teacher','explain','cyberbullying reporting helpline steps','साइबरबुलिंग रिपोर्टिंग हेल्पलाइन स्टेप्स','साइबर उत्पीड़न शिकायत प्रक्रिया','cyber utpeedan shikaayat prakriya','समझा','samjha','समझा दी','samjha di','थी','Cyber Help'],

    // 22. Hotel, Dining & Hospitality (12)
    ['Hotel, Dining & Hospitality','chef','prepare','fresh gluten-free millet rotis','फ़्रेश ग्लूटेन-फ़्री मिलेट रोटीज़','ताज़ी बाजरे की रोटियाँ','taazi baajre ki rotiyaan','तैयार कर','taiyaar kar','तैयार कर लीं','taiyaar kar leen','थीं','Chef Special'],
    ['Hotel, Dining & Hospitality','we','review','honest hotel cleanliness ratings','ऑनेस्ट होटल क्लीनलीनेस रेटिंग्स','होटल स्वच्छता की सच्ची समीक्षा','hotel swachhata ki sachchi sameeksha','लिख','likh','लिख दी','likh di','थी','Guest Review'],
    ['Hotel, Dining & Hospitality','you','book','a quiet top-floor mountain room','अ क्वाइट टॉप-फ़्लोर माउंटेन रूम','ऊपरी मंज़िल का शांत कमरा','oopari manzil ka shaant kamra','बुक कर','book kar','बुक कर लिया','book kar liya','था','Room Choice'],
    ['Hotel, Dining & Hospitality','I_m','pay','the dining table service invoice','द डाइनिंग टेबल सर्विस इनवॉइस','भोजन कक्ष सेवा बिल','bhojan kaksh seva bill','चुका','chuka','चुका दिया','chuka diya','था','Dining Bill'],
    ['Hotel, Dining & Hospitality','riya','order','steamed South Indian idli sambhar','स्टीम्ड साउथ इंडियन इडली सांबर','दक्षिण भारतीय इडली सांभर','Dakshin Bhaartiya idli saambhar','ऑर्डर कर','order kar','ऑर्डर कर दिया','order kar diya','था','Breakfast'],
    ['Hotel, Dining & Hospitality','clerk','verify','checking-in guest photo IDs','चेकिंग-इन गेस्ट फ़ोटो IDs','अतिथि पहचान पत्र सत्यापन','atithi pahchaan patra satyaapan','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Check-in'],
    ['Hotel, Dining & Hospitality','they','clean','banquet hall conference tables','बैंक्वेट हॉल कॉन्फ़्रेंस टेबल्स','समारोह कक्ष की मेज़ें','samaaroh kaksh ki mezein','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Banquet Tidy'],
    ['Hotel, Dining & Hospitality','he','pack','fresh bakery travel croissants','फ़्रेश बेकरी ट्रैवल क्रॉसाँट्स','ताज़े बेकरी नाश्ता पैकेट','taaze bakery naashta packet','पैक कर','pack kar','पैक कर लिए','pack kar liye','थे','Travel Snack'],
    ['Hotel, Dining & Hospitality','she','cancel','her duplicate dinner table booking','हर डुप्लिकेट डिनर टेबल बुकिंग','अपनी अतिरिक्त डिनर बुकिंग','apni atirikt dinner booking','रद्द कर','radd kar','रद्द कर दी','radd kar di','थी','Table Cancel'],
    ['Hotel, Dining & Hospitality','friends','serve','hot masala tea to guests','हॉट मसाला टी टू गेस्ट्स','मेहमानों को गरम मसाला चाय','mehmaanon ko garam masaala chai','परोस','paros','परोस दी','paros di','थी','Warm Host'],
    ['Hotel, Dining & Hospitality','arav','arrange','airport pickup shuttle timings','एयरपोर्ट पिकअप शटल टाइमिंग्स','हवाईअड्डा शटल पिकअप समय','hawai-adda shuttle pickup samay','तय कर','tay kar','तय कर लिया','tay kar liya','था','Shuttle Plan'],
    ['Hotel, Dining & Hospitality','mother','check','hotel kitchen vegetarian utensils','होटल किचन वेजिटेरियन यूटेन्सिल्स','रसोई के शाकाहारी बर्तन','rasoi ke shaakaahaari bartan','पूछ','poochh','पूछ लिए','poochh liye','थे','Veg Check'],

    // 23. Driving, Traffic & Road Rules (12)
    ['Driving, Traffic & Road Rules','I_m','follow','every zebra crossing pedestrian stop','एवरी ज़ेबरा क्रॉसिंग पेडेस्ट्रियन स्टॉप','ज़ेबरा क्रॉसिंग पैदल यात्री नियम','zebra crossing paidal yaatri niyam','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','Pedestrian First'],
    ['Driving, Traffic & Road Rules','you','check','car brake fluid warning lights','कार ब्रेक फ़्लूइड वॉर्निंग लाइट्स','कार ब्रेक तेल चेतावनी बत्ती','car brake tel chetaavani batti','जाँच','jaanch','जाँच ली','jaanch li','थी','Brake Check'],
    ['Driving, Traffic & Road Rules','father','renew','vehicle pollution control PUC papers','वीइकल पॉल्यूशन कंट्रोल PUC पेपर्स','वाहन प्रदूषण नियंत्रण PUC पत्र','vaahan pradooshan niyantran PUC patra','नवीनीकृत कर','naveenikrit kar','नवीनीकृत करा लिया','naveenikrit kara liya','था','PUC Valid'],
    ['Driving, Traffic & Road Rules','tech','replace','worn windshield wiper rubber blades','वॉर्न विंडशील्ड वाइपर रबर ब्लेड्स','घिस चुके विंडशील्ड वाइपर ब्लेड','ghis chuke windshield wiper blade','बदल','badal','बदल दिए','badal diye','थे','Rain Safety'],
    ['Driving, Traffic & Road Rules','he','wash','muddy monsoon scooter mudguards','मडी मानसून स्कूटर मडगार्ड्स','स्कूटर के कीचड़ लगे मडगार्ड','scooter ke keechad lage mudguard','धो','dho','धो दिए','dho diye','थे','Bike Wash'],
    ['Driving, Traffic & Road Rules','she','wear','her strapped ISI bike helmet','हर स्ट्रैप्ड ISI बाइक हेलमेट','अपना ISI प्रमाणित हेलमेट','apna ISI pramaanit helmet','पहन','pahan','पहन लिया','pahan liya','था','Helmet Rule'],
    ['Driving, Traffic & Road Rules','we','monitor','school zone morning speed cameras','स्कूल ज़ोन मॉर्निंग स्पीड कैमराज़','स्कूल क्षेत्र गति सीमा नियम','school kshetra gati seema niyam','ध्यान रख','dhyaan rakh','ध्यान रखा','dhyaan rakha','था','Zone Speed'],
    ['Driving, Traffic & Road Rules','they','park','inside marked white parking lines','इनसाइड मार्क्ड व्हाइट पार्किंग लाइन्स','सफ़ेद चिह्नित पार्किंग स्थान में','safed chihnit parking sthaan mein','खड़ा कर','khada kar','खड़ा कर दिया','khada kar diya','था','Neat Park'],
    ['Driving, Traffic & Road Rules','arav','pay','pending traffic e-challan dues','पेंडिंग ट्रैफ़िक ई-चालान ड्यूज़','लंबित यातायात ई-चालान शुल्क','lambit yaataayaat e-challan shulk','चुका','chuka','चुका दिया','chuka diya','था','Challan Clear'],
    ['Driving, Traffic & Road Rules','riya','learn','parallel parking mirror techniques','पैरेलल पार्किंग मिरर टेक्नीक्स','समानांतर पार्किंग शीशा तकनीक','samaanaantar parking sheesha takneek','सीख','seekh','सीख ली','seekh li','थी','Park Skill'],
    ['Driving, Traffic & Road Rules','friends','share','long highway driving shifts safely','लॉन्ग हाइवे ड्राइविंग शिफ़्ट्स','लंबी राजमार्ग ड्राइविंग बारी','lambi raajmaarg driving baari','बाँट','baant','बाँट ली','baant li','थी','Safe Relay'],
    ['Driving, Traffic & Road Rules','students','inspect','bicycle night reflector stickers','बाइसिकल नाइट रिफ़्लेक्टर स्टिकर्स','साइकिल रात परावर्तक स्टिकर','saikil raat paraavartak sticker','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Cycle Light'],

    // 24. Sports, Fitness & Yoga (12)
    ['Sports, Fitness & Yoga','I_m','practise','deep pranayama breathing exercises','डीप प्राणायाम ब्रीदिंग एक्सरसाइज़ेज़','गहरे प्राणायाम श्वास अभ्यास','gahre praanaayaam shwaas abhyaas','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Breath Work'],
    ['Sports, Fitness & Yoga','you','track','your daily morning step count','योर डेली मॉर्निंग स्टेप काउंट','अपने सुबह के कदमों की गिनती','apne subah ke kadmon ki ginti','ट्रैक कर','track kar','ट्रैक कर ली','track kar li','थी','Step Goal'],
    ['Sports, Fitness & Yoga','arav','clean','his badminton grip and shuttlecocks','हिज़ बैडमिंटन ग्रिप ऐंड शटलकॉक्स','बैडमिंटन रैकेट ग्रिप व शटल','badminton racket grip va shuttle','साफ़ कर','saaf kar','साफ़ कर लिए','saaf kar liye','थे','Kit Care'],
    ['Sports, Fitness & Yoga','riya','attend','evening outdoor volleyball drills','ईवनिंग आउटडोर वॉलीबॉल ड्रिल्स','शाम का वॉलीबॉल अभ्यास सत्र','shaam ka volleyball abhyaas satra','शामिल हो','shaamil ho','शामिल हो गई','shaamil ho gayi','थी','Team Drill'],
    ['Sports, Fitness & Yoga','we','warm','cold winter leg muscles gently','कोल्ड विंटर लेग मसल्स','सर्दियों में पैर की मांसपेशियाँ','sardiyon mein pair ki maanspeshiyaan','वॉर्म-अप कर','warm-up kar','वॉर्म-अप कर लीं','warm-up kar leen','थीं','Injury Safe'],
    ['Sports, Fitness & Yoga','father','walk','four brisk morning park rounds','फ़ोर ब्रिस्क मॉर्निंग पार्क राउंड्स','पार्क के चार तेज़ सुबह चक्कर','park ke chaar tez subah chakkar','चल','chal','पूरे कर लिए','poore kar liye','थे','Brisk Walk'],
    ['Sports, Fitness & Yoga','mother','prepare','soaked almond recovery smoothies','सोक्ड आमंड रिकवरी स्मूदीज़','भीगे बादाम ऊर्जा पेय','bheege baadaam oorja pey','तैयार कर','taiyaar kar','तैयार कर लिए','taiyaar kar liye','थे','Fit Fuel'],
    ['Sports, Fitness & Yoga','he','measure','resting morning pulse heartbeats','रेस्टिंग मॉर्निंग पल्स हार्टबीट्स','सुबह की शांत नाड़ी गति','subah ki shaant naadi gati','नाप','naap','नाप ली','naap li','थी','Pulse Check'],
    ['Sports, Fitness & Yoga','she','learn','balanced Vrikshasana yoga poses','बैलेंस्ड वृक्षासन योग पोज़ेज़','संतुलित वृक्षासन योगासन','santulit Vrikshasana yogaasan','सीख','seekh','सीख लिया','seekh liya','था','Yoga Balance'],
    ['Sports, Fitness & Yoga','students','organize','annual inter-house sports relays','ऐनुअल इंटर-हाउस स्पोर्ट्स रिलेज़','वार्षिक अंतर-सदन दौड़ प्रतियोगिता','vaarshik antar-sadan daud pratiyogita','आयोजित कर','aayojit kar','आयोजित कर ली','aayojit kar li','थी','Sports Day'],
    ['Sports, Fitness & Yoga','friends','book','Sunday morning turf cricket slots','संडे मॉर्निंग टर्फ़ क्रिकेट स्लॉट्स','रविवार सुबह क्रिकेट मैदान समय','ravivaar subah cricket maidaan samay','बुक कर','book kar','बुक कर लिया','book kar liya','था','Match Slot'],
    ['Sports, Fitness & Yoga','team','follow','fair sportsmanship handshakes always','फ़ेयर स्पोर्ट्समैनशिप हैंडशेक्स','खेल भावना से हाथ मिलाना','khel bhaavna se haath milaana','पालन कर','paalan kar','पालन किया','paalan kiya','था','Fair Play'],

    // 25. Environment, Climate & Recycling (12)
    ['Environment, Climate & Recycling','we','plant','native neem and peepal saplings','नेटिव नीम ऐंड पीपल सैप्लिंग्स','देशी नीम और पीपल के पौधे','deshi neem aur peepal ke paudhe','लगा','laga','लगा दिए','laga diye','थे','Tree Drive'],
    ['Environment, Climate & Recycling','I_m','save','clean greywater for terrace plants','क्लीन ग्रेवॉटर फ़ॉर टेरेस प्लांट्स','छत के पौधों हेतु साफ़ पानी','chhat ke paudhon hetu saaf paani','बचा','bacha','बचा लिया','bacha liya','था','Water Reuse'],
    ['Environment, Climate & Recycling','you','collect','old glass jars for zero-waste reuse','ओल्ड ग्लास जार्स','पुराने काँच के मर्तबान','puraane kaanch ke martabaan','इकट्ठा कर','ikattha kar','इकट्ठा कर लिए','ikattha kar liye','थे','Zero Waste'],
    ['Environment, Climate & Recycling','students','monitor','city air quality AQI index scores','सिटी एयर क्वालिटी AQI स्कोर','शहर की वायु गुणवत्ता AQI स्तर','shahar ki vaayu gunvatta AQI star','जाँच','jaanch','जाँच लिया','jaanch liya','था','Clean Air'],
    ['Environment, Climate & Recycling','neighbours','clean','stormwater roadside drains together','स्टॉर्मवॉटर रोडसाइड ड्रेन्स','सड़क किनारे वर्षा जल नालियाँ','sadak kinaare varsha jal naaliyaan','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Drain Clean'],
    ['Environment, Climate & Recycling','he','repair','dripping rooftop water valves','ड्रिपिंग रूफ़टॉप वॉटर वाल्व्ज़','टपकते छत के पानी वॉल्व','tapakte chhat ke paani valve','ठीक कर','theek kar','ठीक कर दिए','theek kar diye','थे','Drop Save'],
    ['Environment, Climate & Recycling','she','sort','expired e-waste batteries safely','एक्सपायर्ड ई-वेस्ट बैटरीज़','पुरानी ई-कचरा बैटरियाँ अलग','puraani e-kachra batteriyaan alag','अलग कर','alag kar','अलग कर दीं','alag kar deen','थीं','E-Waste Care'],
    ['Environment, Climate & Recycling','mother','compost','daily fruit and vegetable peels','डेली फ़्रूट ऐंड वेजिटेबल पील्स','रोज़ के फल व सब्ज़ी छिलके','roz ke phal va sabzi chhilke','खाद बना','khaad bana','खाद बना दी','khaad bana di','थी','Green Bin'],
    ['Environment, Climate & Recycling','father','replace','plastic bottles with steel flasks','प्लास्टिक बॉटल्स विद स्टील फ़्लास्क्स','प्लास्टिक बोतलों की जगह स्टील बोतल','plastic botalon ki jagah steel bottle','बदल','badal','बदल दी','badal di','थी','Plastic Free'],
    ['Environment, Climate & Recycling','they','share','carpool office rides twice weekly','कारपूल ऑफ़िस राइड्स','साझा कारपूल दफ़्तर यात्रा','saajha carpool daftar yaatra','साझा कर','saajha kar','साझा की','saajha ki','थी','Low Carbon'],
    ['Environment, Climate & Recycling','team','design','solar-powered street dustbin sensors','सोलर-पावर्ड डस्टबिन सेंसर्स','सौर ऊर्जा कूड़ेदान सेंसर','saur oorja koodedaan sensor','डिज़ाइन कर','design kar','डिज़ाइन कर लिए','design kar liye','थे','Smart Green'],
    ['Environment, Climate & Recycling','friends','water','community park avenue young trees','कम्युनिटी पार्क एवेन्यू यंग ट्रीज़','कॉलोनी पार्क मार्ग के नए पेड़','colony park maarg ke naye ped','सींच','seench','सींच दिए','seench diye','थे','Park Care'],

    // 26. Business, Startups & Marketing (12)
    ['Business, Startups & Marketing','team','pitch','the rural EdTech app prototype','द रूरल एडटेक ऐप प्रोटोटाइप','ग्रामीण शिक्षा ऐप प्रारूप','graameen shiksha app praaroop','पेश कर','pesh kar','पेश कर दिया','pesh kar diya','था','Pitch Deck'],
    ['Business, Startups & Marketing','I_m','track','monthly customer retention rates','मंथली कस्टमर रिटेंशन रेट्स','मासिक ग्राहक जुड़ाव दर','maasik graahak judaav dar','ट्रैक कर','track kar','ट्रैक कर ली','track kar li','थी','KPI Metric'],
    ['Business, Startups & Marketing','you','answer','first-time buyer WhatsApp queries','फ़र्स्ट-टाइम बायर क्वेरीज़','नए ग्राहकों के WhatsApp सवालों के','naye graahakon ke WhatsApp sawaalon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Support Desk'],
    ['Business, Startups & Marketing','riya','design','bilingual festival campaign posters','बाइलिंगुअल फ़ेस्टिवल कैम्पेन पोस्टर्स','द्विभाषी त्योहार प्रचार पोस्टर','dwibhaashi tyohaar prachaar poster','डिज़ाइन कर','design kar','डिज़ाइन कर लिए','design kar liye','थे','Brand Design'],
    ['Business, Startups & Marketing','arav','compare','packaging carton supplier quotes','पैकेजिंग कार्टन सप्लायर कोट्स','पैकिंग डिब्बा आपूर्तिकर्ता दरें','packing dibba aapoortikarta darein','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Supply Cost'],
    ['Business, Startups & Marketing','we','collect','early product user feedback forms','अर्ली प्रॉडक्ट यूज़र फ़ीडबैक फ़ॉर्म्स','प्रारंभिक उपयोगकर्ता प्रतिक्रिया प्रपत्र','praarambhik upyogkarta pratikriya prapatra','इकट्ठा कर','ikattha kar','इकट्ठा कर लिए','ikattha kar liye','थे','User Research'],
    ['Business, Startups & Marketing','he','update','online shop inventory counts','ऑनलाइन शॉप इन्वेंटरी काउंट्स','ऑनलाइन दुकान स्टॉक संख्या','online dukaan stock sankhya','अपडेट कर','update kar','अपडेट कर दी','update kar di','थी','Stock Sync'],
    ['Business, Startups & Marketing','she','write','crisp bilingual product descriptions','क्रिस्प बाइलिंगुअल प्रॉडक्ट डिस्क्रिप्शन्स','स्पष्ट द्विभाषी उत्पाद विवरण','spasht dwibhaashi utpaad vivaran','लिख','likh','लिख लिए','likh liye','थे','Copywriting'],
    ['Business, Startups & Marketing','they','deliver','same-day local bakery orders','सेम-डे लोकल बेकरी ऑर्डर्स','उसी दिन स्थानीय बेकरी ऑर्डर','usi din sthaaniya bakery order','पहुँचा','pahuncha','पहुँचा दिए','pahuncha diye','थे','Fast Delivery'],
    ['Business, Startups & Marketing','father','balance','monthly supplier vendor ledgers','मंथली सप्लायर वेंडर लेजर्स','मासिक आपूर्तिकर्ता बहीखाता','maasik aapoortikarta baheekhaata','मिला','mila','मिला लिया','mila liya','था','Ledger Tally'],
    ['Business, Startups & Marketing','friends','organize','weekend handicraft pop-up stalls','वीकेंड हैंडीक्राफ़्ट पॉप-अप स्टॉल्स','सप्ताहांत हस्तशिल्प प्रदर्शनी स्टॉल','saptaahaant hastashilp pradarshani stall','लगा','laga','लगा लिए','laga liye','थे','Local Market'],
    ['Business, Startups & Marketing','clerk','send','GST tax-compliant buyer invoices','GST टैक्स-कम्प्लायंट बायर इनवॉइसेज़','जीएसटी नियम-अनुरूप ग्राहक बिल','GST niyam-anuroop graahak bill','भेज','bhej','भेज दिए','bhej diye','थे','B2B Billing'],

    // 27. Real Estate, Renting & Housing (12)
    ['Real Estate, Renting & Housing','I_m','inspect','sunlight ventilation in the flat','सनलाइट वेंटिलेशन इन द फ़्लैट','फ़्लैट में धूप व हवा व्यवस्था','flat mein dhoop va hava vyavastha','जाँच','jaanch','जाँच ली','jaanch li','थी','Flat Visit'],
    ['Real Estate, Renting & Housing','you','verify','society monthly maintenance dues','सोसायटी मंथली मेंटेनेंस ड्यूज़','सोसायटी मासिक रखरखाव शुल्क','society maasik rakhrakhaav shulk','जाँच','jaanch','जाँच लिए','jaanch liye','थे','RWA Check'],
    ['Real Estate, Renting & Housing','we','sign','the registered 11-month lease deed','द रजिस्टर्ड 11-मंथ लीज़ डीड','पंजीकृत 11-माह किराया अनुबंध','panjeekrit 11-maah kiraaya anubandh','हस्ताक्षर कर','hastaakshar kar','हस्ताक्षर कर दिए','hastaakshar kar diye','थे','Lease Sign'],
    ['Real Estate, Renting & Housing','father','measure','curtain rod balcony window widths','कर्टेन रॉड बालकनी विंडो विड्थ्स','पर्दे हेतु बालकनी खिड़की चौड़ाई','parde hetu balcony khidki chaudaai','नाप','naap','नाप ली','naap li','थी','Interior Fit'],
    ['Real Estate, Renting & Housing','mother','clean','freshly painted kitchen cupboards','फ़्रेशली पेंटेड किचन कपबोर्ड्स','ताज़ी रंगी रसोई अलमारियाँ','taazi rangi rasoi almaariyaan','साफ़ कर','saaf kar','साफ़ कर लीं','saaf kar leen','थीं','Move-in Prep'],
    ['Real Estate, Renting & Housing','riya','pay','the refundable security deposit online','द रिफ़ंडेबल सिक्योरिटी डिपॉज़िट','वापसी योग्य सुरक्षा जमा राशि','waapsi yogya suraksha jama raashi','जमा कर','jama kar','जमा कर दी','jama kar di','थी','Deposit Pay'],
    ['Real Estate, Renting & Housing','arav','record','pre-move wall condition photos','प्री-मूव वॉल कंडीशन फ़ोटोज़','प्रवेश से पहले दीवारों की फ़ोटो','pravesh se pahle deewaaron ki photo','खींच','kheench','खींच लीं','kheench leen','थीं','Flat Proof'],
    ['Real Estate, Renting & Housing','tech','install','high-speed fibre home broadband','हाई-स्पीड फ़ाइबर होम ब्रॉडबैंड','तेज़ फ़ाइबर होम इंटरनेट कनेक्शन','tez fibre home internet connection','लगा','laga','लगा दिया','laga diya','था','WiFi Setup'],
    ['Real Estate, Renting & Housing','he','update','his ration and Aadhaar address','हिज़ राशन ऐंड आधार ऐड्रेस','अपना आधार पता अद्यतन','apna Aadhaar pata adyatan','अपडेट कर','update kar','अपडेट करा लिया','update kara liya','था','Address KYC'],
    ['Real Estate, Renting & Housing','she','compare','metro-connected studio apartments','मेट्रो-कनेक्टेड स्टूडियो अपार्टमेंट्स','मेट्रो के पास स्टूडियो फ़्लैट','metro ke paas studio flat','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','House Hunt'],
    ['Real Estate, Renting & Housing','they','pack','fragile shifting boxes carefully','फ़्रैजाइल शिफ़्टिंग बॉक्सेज़','घर बदलने के नाज़ुक सामान डिब्बे','ghar badalne ke naazuk saamaan dibbe','पैक कर','pack kar','पैक कर लिए','pack kar liye','थे','Home Shift'],
    ['Real Estate, Renting & Housing','clerk','deliver','society parking gate RFID stickers','सोसायटी पार्किंग गेट RFID स्टिकर्स','सोसायटी पार्किंग गेट स्टिकर','society parking gate sticker','दे','de','दे दिए','de diye','थे','Gate Sticker'],

    // 28. Parenting, Childcare & Elder Care (12)
    ['Parenting, Childcare & Elder Care','mother','check','grandpa evening medicine doses','ग्रैंडपा ईवनिंग मेडिसिन डोज़ेज़','दादाजी की शाम की दवा खुराक','daadaji ki shaam ki dava khuraak','जाँच','jaanch','जाँच ली','jaanch li','थी','Elder Meds'],
    ['Parenting, Childcare & Elder Care','father','wash','baby feeding bottles cleanly','बेबी फ़ीडिंग बॉटल्स क्लीनली','शिशु दूध की बोतलें साफ़','shishu doodh ki botalein saaf','धो','dho','धो लीं','dho leen','थीं','Baby Care'],
    ['Parenting, Childcare & Elder Care','I_m','prepare','warm soft khichdi for grandma','वॉर्म सॉफ्ट खिचड़ी फ़ॉर ग्रैंडमा','दादीजी के लिए नरम गरम खिचड़ी','daadiji ke liye naram garam khichdi','बना','bana','बना ली','bana li','थी','Soft Meal'],
    ['Parenting, Childcare & Elder Care','you','read','large-print daily Hindi newspapers aloud','लार्ज-प्रिंट डेली हिंदी न्यूज़पेपर्स','बड़े अक्षरों का हिंदी अख़बार ज़ोर से','bade aksharon ka Hindi akhbaar zor se','पढ़कर सुना','padhkar suna','पढ़कर सुना दिया','padhkar suna diya','था','Elder Bond'],
    ['Parenting, Childcare & Elder Care','we','pack','extra cotton sweaters for school','एक्स्ट्रा कॉटन स्वेटर्स फ़ॉर स्कूल','स्कूल के लिए अतिरिक्त सूती स्वेटर','school ke liye atirikt sooti sweater','पैक कर','pack kar','पैक कर लिए','pack kar liye','थे','Child Warmth'],
    ['Parenting, Childcare & Elder Care','riya','organize','child immunization vaccination cards','चाइल्ड इम्युनाइज़ेशन कार्ड्स','बच्चे का टीकाकरण रिकॉर्ड कार्ड','bachche ka teekaakaran record card','सहेज','sahej','सहेज लिया','sahej liya','था','Vaccine Card'],
    ['Parenting, Childcare & Elder Care','arav','install','soft corner table safety guards','सॉफ़्ट कॉर्नर टेबल सेफ़्टी गार्ड्स','मेज़ के कोनों पर सुरक्षा कवर','mez ke konon par suraksha cover','लगा','laga','लगा दिए','laga diye','थे','Child Proof'],
    ['Parenting, Childcare & Elder Care','he','help','grandparents with video phone calls','ग्रैंडपैरेंट्स विद वीडियो फ़ोन कॉल्स','दादा-दादी की वीडियो कॉल कराने में','daada-daadi ki video call karaane mein','मदद कर','madad kar','मदद कर दी','madad kar di','थी','Tech Help'],
    ['Parenting, Childcare & Elder Care','she','teach','gentle shoe-tying loops patiently','जेंटल शू-टाइंग लूप्स','जूते के फ़ीते बाँधने का तरीका','joote ke feete baandhne ka tareeka','सिखा','sikha','सिखा दिया','sikha diya','था','Life Skill'],
    ['Parenting, Childcare & Elder Care','they','walk','with elderly parents after dinner','विद एल्डरली पैरेंट्स','बुज़ुर्ग माता-पिता के साथ टहलना','buzurg maata-pita ke saath tahalna','टहल','tahal','टहल लिए','tahal liye','थे','Evening Walk'],
    ['Parenting, Childcare & Elder Care','doctor','check','child height-weight growth charts','चाइल्ड हाइट-वेट ग्रोथ चार्ट्स','बच्चे की लंबाई-वज़न विकास चार्ट','bachche ki lambaai-vazan vikaas chart','जाँच','jaanch','जाँच लिया','jaanch liya','था','Growth Check'],
    ['Parenting, Childcare & Elder Care','friends','share','reusable clean baby storybooks','रियूज़ेबल क्लीन बेबी स्टोरीबुक्स','साफ़ बाल चित्र कथा पुस्तकें','saaf baal chitra katha pustakein','बाँट','baant','बाँट दीं','baant deen','थीं','Toy Share'],

    // 29. Photography, Video & Design (12)
    ['Photography, Video & Design','arav','clean','the DSLR glass camera lens','द DSLR ग्लास कैमरा लेंस','DSLR कैमरे का काँच लेंस','DSLR camera ka kaanch lens','साफ़ कर','saaf kar','साफ़ कर दिया','saaf kar diya','था','Lens Clean'],
    ['Photography, Video & Design','riya','edit','short bilingual grammar lesson videos','शॉर्ट बाइलिंगुअल ग्रामर लेसन वीडियोज़','छोटे द्विभाषी व्याकरण पाठ वीडियो','chhote dwibhaashi vyaakaran paath video','संपादित कर','sampaadit kar','संपादित कर लिए','sampaadit kar liye','थे','Video Edit'],
    ['Photography, Video & Design','I_m','adjust','warm studio key-light brightness','वॉर्म स्टूडियो की-लाइट ब्राइटनेस','स्टूडियो मुख्य प्रकाश चमक','studio mukhya prakaash chamak','ठीक कर','theek kar','ठीक कर ली','theek kar li','थी','Light Setup'],
    ['Photography, Video & Design','you','backup','wedding RAW camera memory cards','वेडिंग RAW कैमरा मेमोरी कार्ड्स','कैमरा मेमोरी कार्ड फ़ोटो बैकअप','camera memory card photo backup','बैकअप कर','backup kar','बैकअप कर लिए','backup kar liye','थे','RAW Backup'],
    ['Photography, Video & Design','we','design','high-contrast accessible UI palettes','हाई-कॉन्ट्रास्ट ऐक्सेसिबल UI पैलेट्स','स्पष्ट पठनीय रंग पट्टिका','spasht pathaniya rang pattika','डिज़ाइन कर','design kar','डिज़ाइन कर ली','design kar li','थी','Color Contrast'],
    ['Photography, Video & Design','he','record','crisp lapel microphone audio tracks','क्रिस्प लैपेल माइक ऑडियो ट्रैक्स','कॉलर माइक से साफ़ आवाज़ रिकॉर्ड','collar mic se saaf aavaaz record','रिकॉर्ड कर','record kar','रिकॉर्ड कर लिया','record kar liya','था','Audio Clean'],
    ['Photography, Video & Design','she','arrange','golden-hour portrait photo frames','गोल्डन-आवर पोर्ट्रेट फ़ोटो फ़्रेम्स','सुनहरी धूप छायाचित्र फ़्रेम','sunhari dhoop chhaayaachitra frame','सजा','saja','सजा दिए','saja diye','थे','Framing'],
    ['Photography, Video & Design','they','compare','SVG vector icons versus PNGs','SVG वेक्टर आइकन्स वर्सेज़ PNGs','SVG वेक्टर चिह्न बनाम PNG','SVG vector chinh banaam PNG','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Vector Crisp'],
    ['Photography, Video & Design','friends','test','tripod panoramic outdoor pan shots','ट्राइपॉड पैनोरैमिक आउटडोर पैन शॉट्स','तिपाई पर विस्तृत बाहरी दृश्य शॉट','tipaai par vistrit baahari drishya shot','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Tripod Pan'],
    ['Photography, Video & Design','team','upload','compressed WebP thumbnail assets','कम्प्रेस्ड WebP थम्बनेल ऐसेट्स','हल्के WebP लघुचित्र चित्र','halke WebP laghuchitra chitra','अपलोड कर','upload kar','अपलोड कर दिए','upload kar diye','थे','Fast Image'],
    ['Photography, Video & Design','teacher','explain','rule-of-thirds visual composition','रूल-ऑफ़-थर्ड्स विज़ुअल कॉम्पोज़िशन','त्रि-भाग दृश्य रचना नियम','tri-bhaag drishya rachna niyam','समझा','samjha','समझा दिया','samjha diya','था','Photo Rule'],
    ['Photography, Video & Design','students','present','digital school magazine covers','डिजिटल स्कूल मैगज़ीन कवर्स','डिजिटल विद्यालय पत्रिका आवरण','digital vidyaalay patrika aavaran','पेश कर','pesh kar','पेश कर दिए','pesh kar diye','थे','Cover Design'],

    // 30. History, Civics & Constitution (12)
    ['History, Civics & Constitution','students','read','the Preamble of India aloud','द प्रीऐम्बल ऑफ़ इंडिया अलाउड','भारतीय संविधान की प्रस्तावना ज़ोर से','Bhaartiya Samvidhaan ki Prastaavana zor se','पढ़','padh','पढ़ ली','padh li','थी','Preamble'],
    ['History, Civics & Constitution','teacher','explain','fundamental duties of citizens','फ़ंडामेंटल ड्यूटीज़ ऑफ़ सिटिज़न्स','नागरिकों के मौलिक कर्तव्य','naagarikon ke maulik kartavya','समझा','samjha','समझा दिए','samjha diye','थे','Civic Duty'],
    ['History, Civics & Constitution','I_m','learn','ancient Indus Valley town planning','एंशंट इंडस वैली टाउन प्लानिंग','प्राचीन सिंधु घाटी नगर नियोजन','praacheen Sindhu Ghaati nagar niyojan','सीख','seekh','सीख लिया','seekh liya','था','Ancient India'],
    ['History, Civics & Constitution','you','verify','local municipal ward voter rolls','लोकल म्युनिसिपल वॉर्ड वोटर रोल्स','स्थानीय वार्ड मतदाता सूची','sthaaniya ward matdaata soochi','जाँच','jaanch','जाँच ली','jaanch li','थी','Voter Check'],
    ['History, Civics & Constitution','we','observe','Republic Day heritage parade floats','रिपब्लिक डे हेरिटेज परेड फ़्लोट्स','गणतंत्र दिवस विरासत झाँकियाँ','Gantantra Diwas viraasat jhaankiyaan','देख','dekh','देख लीं','dekh leen','थीं','Republic Day'],
    ['History, Civics & Constitution','riya','present','a project on Ashoka rock edicts','अ प्रोजेक्ट ऑन अशोका रॉक एडिक्ट्स','सम्राट अशोक शिलालेख परियोजना','Samraat Ashok shilaalekh pariyojana','पेश कर','pesh kar','पेश कर दी','pesh kar di','थी','History Talk'],
    ['History, Civics & Constitution','arav','review','parliamentary bill voting stages','पार्लियामेंट्री बिल वोटिंग स्टेजेज़','संसदीय विधेयक पारित चरण','sansadiya vidheyak paarit charan','दोहरा','dohra','दोहरा लिए','dohra liye','थे','Polity'],
    ['History, Civics & Constitution','he','visit','local historical fort stone gates','लोकल हिस्टॉरिकल फ़ोर्ट स्टोन गेट्स','स्थानीय ऐतिहासिक किले के द्वार','sthaaniya aitihaasik kile ke dwaar','देख','dekh','देख लिए','dekh liye','थे','Heritage Visit'],
    ['History, Civics & Constitution','she','write','clean timelines of freedom leaders','क्लीन टाइमलाइन्स ऑफ़ फ़्रीडम लीडर्स','स्वतंत्रता सेनानियों की समय-रेखा','swatantrata senaaniyon ki samay-rekha','लिख','likh','लिख ली','likh li','थी','History Notes'],
    ['History, Civics & Constitution','they','protect','ancient monument walls from graffiti','एंशंट मॉन्युमेंट वॉल्स','प्राचीन स्मारक की दीवारें','praacheen smaarak ki deewaarein','बचा','bacha','बचा लीं','bacha leen','थीं','Heritage Care'],
    ['History, Civics & Constitution','father','collect','museum audio heritage guides','म्यूज़ियम ऑडियो हेरिटेज गाइड्स','संग्रहालय श्रव्य विरासत मार्गदर्शिका','sangrahaalay shravya viraasat maargdarshika','ले','le','ले ली','le li','थी','Museum Tour'],
    ['History, Civics & Constitution','friends','attend','gram sabha village civic meetings','ग्राम सभा विलेज सिविक मीटिंग्स','ग्राम सभा नागरिक विकास बैठक','Gram Sabha naagarik vikaas baithak','शामिल हो','shaamil ho','शामिल हो गए','shaamil ho gaye','थे','Local Civic'],

    // 31. Home Repairs, Tailoring & Crafts (12)
    ['Home Repairs, Tailoring & Crafts','mother','repair','torn cotton school uniform hems','टॉर्न कॉटन स्कूल यूनिफ़ॉर्म हेम्स','फटी स्कूल वर्दी की सिलाई','phati school vardi ki silaai','सी','see','सी ली','see li','थी','Mending'],
    ['Home Repairs, Tailoring & Crafts','I_m','measure','wooden shelf wall brackets evenly','वुडन शेल्फ़ वॉल ब्रैकेट्स','लकड़ी अलमारी के दीवार कोष्ठक','lakdi almaari ke deewaar koshthak','नाप','naap','नाप लिए','naap liye','थे','Shelf Mount'],
    ['Home Repairs, Tailoring & Crafts','you','clean','rusty iron garden hand tools','रस्टी आयरन गार्डन हैंड टूल्स','जंग लगे बगीचे के औज़ार','jang lage bageeche ke auzaar','साफ़ कर','saaf kar','साफ़ कर लिए','saaf kar liye','थे','Tool Care'],
    ['Home Repairs, Tailoring & Crafts','chef','order','sharp stainless kitchen knife sets','शार्प स्टेनलेस किचन नाइफ़ सेट्स','तेज़ स्टील रसोई चाकू सेट','tez steel rasoi chaakoo set','मँगवा','mangva','मँगवा लिए','mangva liye','थे','Knife Set'],
    ['Home Repairs, Tailoring & Crafts','father','build','a neat wooden spice wall rack','अ नीट वुडन स्पाइस वॉल रैक','लकड़ी का मसाला रैक','lakdi ka masaala rack','बना','bana','बना लिया','bana liya','था','Wood Craft'],
    ['Home Repairs, Tailoring & Crafts','riya','design','hand-embroidered cotton cushion covers','हैंड-एम्ब्रॉयडर्ड कुशन कवर्स','हाथ कढ़ाई वाले कुशन कवर','haath kadhaai waale cushion cover','डिज़ाइन कर','design kar','डिज़ाइन कर लिए','design kar liye','थे','Embroidery'],
    ['Home Repairs, Tailoring & Crafts','arav','replace','loose electrical wall socket screws','लूज़ इलेक्ट्रिकल वॉल सॉकेट स्क्रूज़','ढीले बिजली सॉकेट के पेंच','dheele bijli socket ke pench','कस','kas','कस दिए','kas diye','थे','Screw Tighten'],
    ['Home Repairs, Tailoring & Crafts','he','paint','weathered metal balcony railings neatly','वेदर्ड मेटल बालकनी रेलिंग्स','बालकनी की लोहे की रेलिंग','balcony ki lohe ki railing','रंग','rang','रंग दी','rang di','थी','Metal Paint'],
    ['Home Repairs, Tailoring & Crafts','she','store','spare sewing needles and buttons','स्पेयर सीइंग नीडल्स ऐंड बटन्स','अतिरिक्त सुई और बटन डिब्बा','atirikt sui aur button dibba','सहेज','sahej','सहेज लिए','sahej liye','थे','Sewing Box'],
    ['Home Repairs, Tailoring & Crafts','we','learn','traditional bamboo basket weaving','ट्रैडिशनल बैम्बू बास्केट वीविंग','पारंपरिक बाँस टोकरी बुनाई','paaramparik baans tokari bunaai','सीख','seekh','सीख ली','seekh li','थी','Handicraft'],
    ['Home Repairs, Tailoring & Crafts','they','pack','handmade Diwali clay diyas safely','हैंडमेड दिवाली क्ले दीयाज़','हाथ से बने मिट्टी के दीये','haath se bane mitti ke deeye','पैक कर','pack kar','पैक कर दिए','pack kar diye','थे','Pottery Pack'],
    ['Home Repairs, Tailoring & Crafts','tech','test','digital multimeter voltage readings','डिजिटल मल्टीमीटर वोल्टेज रीडिंग्स','डिजिटल मल्टीमीटर वोल्टेज मान','digital multimeter voltage maan','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Multimeter'],

    // 32. Books, Theatre & Fine Arts (12)
    ['Books, Theatre & Fine Arts','riya','read','classic Hindi Munshi Premchand tales','क्लासिक हिंदी प्रेमचंद टेल्स','मुंशी प्रेमचंद की कालजयी कहानियाँ','Munshi Premchand ki kaaljayi kahaaniyaan','पढ़','padh','पढ़ लीं','padh leen','थीं','Hindi Lit'],
    ['Books, Theatre & Fine Arts','we','attend','weekend open-air stage plays','वीकेंड ओपन-एयर स्टेज प्लेज़','सप्ताहांत खुले मंच का नाटक','saptaahaant khule manch ka naatak','देख','dekh','देख लिया','dekh liya','था','Theatre Night'],
    ['Books, Theatre & Fine Arts','I_m','practise','smooth watercolour sky washes','स्मूद वॉटरकलर स्काई वॉशेज़','जल-रंग से आकाश चित्रकारी','jal-rang se aakaash chitrakaari','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Painting'],
    ['Books, Theatre & Fine Arts','you','review','meaningful biographical audiobook chapters','मीनिंगफ़ुल बायोग्राफ़िकल ऑडियोबुक्स','प्रेरणादायक जीवनी ऑडियो पुस्तकें','preranaadaayak jeevani audio pustakein','सुन','sun','सुन लीं','sun leen','थीं','Audiobook'],
    ['Books, Theatre & Fine Arts','students','organize','annual bilingual poetry slam nights','ऐनुअल बाइलिंगुअल पोएट्री स्लैम नाइट्स','वार्षिक द्विभाषी कवि सम्मेलन','vaarshik dwibhaashi kavi sammelan','आयोजित कर','aayojit kar','आयोजित कर लिया','aayojit kar liya','था','Poetry Night'],
    ['Books, Theatre & Fine Arts','arav','write','concise weekend book club summaries','कंसाइज़ वीकेंड बुक क्लब समरीज़','पुस्तक मंडल के संक्षिप्त सारांश','pustak mandal ke sankshipt saaraansh','लिख','likh','लिख लिए','likh liye','थे','Book Summary'],
    ['Books, Theatre & Fine Arts','he','clean','fine calligraphy bamboo ink pens','फ़ाइन कैलिग्राफ़ी बैम्बू इंक पेन्स','सुलेखन कला के बाँस कलम','sulekhan kala ke baans kalam','साफ़ कर','saaf kar','साफ़ कर लिए','saaf kar liye','थे','Calligraphy'],
    ['Books, Theatre & Fine Arts','she','design','hand-painted bookmarks for friends','हैंड-पेंटेड बुकमार्क्स','हाथ से रंगे पुस्तक चिह्न कार्ड','haath se range pustak chinh card','बना','bana','बना लिए','bana liye','थे','Art Gift'],
    ['Books, Theatre & Fine Arts','teacher','explain','poetic metaphors and similes clearly','पोएटिक मेटाफ़र्स ऐंड सिमिलीज़','काव्य रूपक व उपमा अलंकार','kaavya roopak va upma alankaar','समझा','samjha','समझा दिए','samjha diye','थे','Poetic Device'],
    ['Books, Theatre & Fine Arts','they','arrange','the school annual art gallery display','द स्कूल ऐनुअल आर्ट गैलरी डिस्प्ले','विद्यालय वार्षिक कला प्रदर्शनी','vidyaalay vaarshik kala pradarshani','सजा','saja','सजा दी','saja di','थी','Art Gallery'],
    ['Books, Theatre & Fine Arts','friends','book','front-row classical dance tickets','फ़्रंट-रो क्लासिकल डांस टिकट्स','शास्त्रीय नृत्य कार्यक्रम के टिकट','shaastriya nritya kaaryakram ke ticket','बुक कर','book kar','बुक कर लिए','book kar liye','थे','Kathak Show'],
    ['Books, Theatre & Fine Arts','mother','preserve','old hardcover family photo albums','ओल्ड हार्डकवर फ़ैमिली ऐल्बम्स','पुराने पारिवारिक फ़ोटो एल्बम','puraane paarivaarik photo album','सहेज','sahej','सहेज लिए','sahej liye','थे','Memory Keep'],

    // 33. Journalism, News & Public Speaking (12)
    ['Journalism, News & Public Speaking','I_m','write','clear factual campus news briefs','क्लियर फ़ैक्चुअल कैम्पस न्यूज़ ब्रीफ़्स','तथ्यपरक परिसर समाचार संक्षेप','tathyaparak parisar samaachaar sankshep','लिख','likh','लिख लिए','likh liye','थे','News Brief'],
    ['Journalism, News & Public Speaking','riya','verify','all quoted public statistics twice','ऑल कोटेड पब्लिक स्टैटिस्टिक्स','उद्धृत सार्वजनिक आँकड़े दोबारा','uddhrit saarvajanik aankde dobaara','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Fact Check'],
    ['Journalism, News & Public Speaking','you','practise','confident stage eye-contact habits','कॉन्फ़िडेंट स्टेज आई-कॉन्टैक्ट','मंच पर आत्मविश्वासपूर्ण नेत्र संपर्क','manch par aatmavishwaaspoorn netra sampark','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Stage Skill'],
    ['Journalism, News & Public Speaking','arav','record','local artisan radio feature interviews','लोकल आर्टिज़न रेडियो इंटरव्यूज़','स्थानीय शिल्पकार रेडियो साक्षात्कार','sthaaniya shilpakaar radio saakshaatkaar','रिकॉर्ड कर','record kar','रिकॉर्ड कर लिए','record kar liye','थे','Podcast'],
    ['Journalism, News & Public Speaking','we','read','neutral balanced morning editorials','न्यूट्रल बैलेंस्ड मॉर्निंग एडिटोरियल्स','संतुलित सुबह के संपादकीय लेख','santulit subah ke sampaadakiya lekh','पढ़','padh','पढ़ लिए','padh liye','थे','Editorial'],
    ['Journalism, News & Public Speaking','students','present','five-minute persuasive debate speeches','फ़ाइव-मिनट डिबेट स्पीचेज़','पाँच मिनट का तर्कपूर्ण वाद-विवाद भाषण','paanch minute ka tarkpoorn bhaashan','पेश कर','pesh kar','पेश कर दिया','pesh kar diya','था','Debate'],
    ['Journalism, News & Public Speaking','he','edit','noisy background interview transcripts','नॉइज़ी बैकग्राउंड इंटरव्यू ट्रांसक्रिप्ट्स','साक्षात्कार श्रव्य पाठ प्रतिलिपि','saakshaatkaar shravya paath pratilipi','सुधार','sudhaar','सुधार ली','sudhaar li','थी','Transcript'],
    ['Journalism, News & Public Speaking','she','prepare','sharp opening question flashcards','शार्प ओपनिंग क्वेश्चन फ़्लैशकार्ड्स','सटीक साक्षात्कार प्रश्न कार्ड','sateek saakshaatkaar prashn card','तैयार कर','taiyaar kar','तैयार कर लिए','taiyaar kar liye','थे','Press Prep'],
    ['Journalism, News & Public Speaking','team','publish','verified district weather alerts','वेरिफ़ाइड डिस्ट्रिक्ट वेदर अलर्ट्स','सत्यापित ज़िला मौसम चेतावनी','satyaapit zila mausam chetaavani','जारी कर','jaari kar','जारी कर दी','jaari kar di','थी','Civic Bulletin'],
    ['Journalism, News & Public Speaking','they','check','headline grammar accuracy before print','हेडलाइन ग्रामर ऐक्युरसी','शीर्षक व्याकरण शुद्धता मुद्रण पूर्व','sheershak vyaakaran shuddhata','जाँच','jaanch','जाँच ली','jaanch li','थी','Copy Desk'],
    ['Journalism, News & Public Speaking','teacher','explain','active voice headline strength','ऐक्टिव वॉइस हेडलाइन स्ट्रेंथ','समाचार शीर्षक में कर्तृवाच्य बल','samaachaar sheershak mein kartrivaachya bal','समझा','samjha','समझा दिया','samjha diya','था','Headline Rule'],
    ['Journalism, News & Public Speaking','friends','attend','town-hall youth civic panels','टाउन-हॉल यूथ सिविक पैनल्स','शहरी युवा नागरिक संवाद मंच','shahari yuva naagarik samvaad manch','शामिल हो','shaamil ho','शामिल हो गए','shaamil ho gaye','थे','Youth Panel'],

    // 34. Mathematics & Economics (12)
    ['Mathematics & Economics','I_m','calculate','compound interest deposit returns','कम्पाउंड इंटरेस्ट डिपॉज़िट रिटर्न्स','चक्रवृद्धि ब्याज जमा लाभ','chakravriddhi byaaj jama laabh','गणना कर','ganana kar','गणना कर ली','ganana kar li','थी','Interest Math'],
    ['Mathematics & Economics','you','compare','wholesale versus retail unit margins','होलसेल वर्सेज़ रिटेल यूनिट मार्जिन्स','थोक बनाम खुदरा इकाई लाभ अंतर','thok banaam khudra ikaai laabh antar','तुलना कर','tulna kar','तुलना कर ली','tulna kar li','थी','Margin Math'],
    ['Mathematics & Economics','students','solve','quadratic algebra word problems','क्वाड्रैटिक ऐल्जेब्रा वर्ड प्रॉब्लम्स','द्विघात बीजगणित शाब्दिक प्रश्न','dwighaat beejganit shaabdik prashn','हल कर','hal kar','हल कर लिए','hal kar liye','थे','Algebra'],
    ['Mathematics & Economics','teacher','explain','supply and demand price curves','सप्लाई ऐंड डिमांड प्राइस कर्व्ज़','माँग और आपूर्ति मूल्य वक्र','maang aur aapoorti moolya vakra','समझा','samjha','समझा दिए','samjha diye','थे','Economics'],
    ['Mathematics & Economics','riya','verify','percentage discount sale calculations','परसेंटेज डिस्काउंट सेल कैलकुलेशन्स','प्रतिशत छूट बिक्री गणना','pratishat chhoot bikri ganana','जाँच','jaanch','जाँच ली','jaanch li','थी','Discount Math'],
    ['Mathematics & Economics','arav','measure','right-triangle geometry side ratios','राइट-ट्रायंगल जॉमेट्री रेशियोज़','समकोण त्रिभुज भुजा अनुपात','samkon tribhuj bhuja anupaat','माप','maap','माप लिए','maap liye','थे','Trigonometry'],
    ['Mathematics & Economics','we','track','quarterly household inflation costs','क्वार्टरली हाउसहोल्ड इन्फ़्लेशन कॉस्ट्स','तिमाही घरेलू महँगाई खर्च','timaahi ghareloo mahangaai kharch','ट्रैक कर','track kar','ट्रैक कर लिया','track kar liya','था','Price Index'],
    ['Mathematics & Economics','he','record','probability dice experiment outcomes','प्रॉबबिलिटी डाइस एक्सपेरिमेंट आउटकम्स','प्रायिकता पासा प्रयोग परिणाम','praayikta paasa prayog parinaam','दर्ज कर','darj kar','दर्ज कर लिए','darj kar liye','थे','Probability'],
    ['Mathematics & Economics','she','design','clean pie charts for budgets','क्लीन पाई चार्ट्स फ़ॉर बजट्स','बजट हेतु साफ़ पाई चार्ट','budget hetu saaf pie chart','बना','bana','बना लिए','bana liye','थे','Data Chart'],
    ['Mathematics & Economics','they','balance','school store monthly profit sheets','स्कूल स्टोर मंथली प्रॉफ़िट शीट्स','विद्यालय भंडार मासिक लाभ पत्रक','vidyaalay bhandaar maasik laabh patrak','मिला','mila','मिला लिए','mila liye','थे','Profit Sheet'],
    ['Mathematics & Economics','father','review','annual property tax calculation','ऐनुअल प्रॉपर्टी टैक्स कैलकुलेशन','वार्षिक संपत्ति कर गणना','vaarshik sampatti kar ganana','जाँच','jaanch','जाँच ली','jaanch li','थी','Tax Check'],
    ['Mathematics & Economics','friends','learn','mental math speed rounding tricks','मेंटल मैथ स्पीड राउंडिंग ट्रिक्स','मौखिक तेज़ गणित गणना विधि','maukhik tez ganit ganana vidhi','सीख','seekh','सीख ली','seekh li','थी','Speed Math'],

    // 35. Psychology, Habits & Self-Growth (12)
    ['Psychology, Habits & Self-Growth','I_m','write','three peaceful nightly gratitude lines','थ्री पीसफ़ुल ग्रेटिट्यूड लाइन्स','रात्रि आभार के तीन शांत वाक्य','raatri aabhaar ke teen shaant vaakya','लिख','likh','लिख लिए','likh liye','थे','Gratitude'],
    ['Psychology, Habits & Self-Growth','you','practise','twenty-minute distraction-free study blocks','ट्वेंटी-मिनट डिस्ट्रैक्शन-फ़्री स्टडी','बीस मिनट ध्यान-केंद्रित अध्ययन','bees minute dhyaan-kendrit adhyayan','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Deep Focus'],
    ['Psychology, Habits & Self-Growth','we','replace','late-night phone scrolling with reading','लेट-नाइट फ़ोन स्क्रॉलिंग','रात्रि फ़ोन की जगह पुस्तक पठन','raatri phone ki jagah pustak pathan','बदल','badal','बदल दिया','badal diya','था','Screen Detox'],
    ['Psychology, Habits & Self-Growth','riya','track','her thirty-day streak habits','हर थर्टी-डे स्ट्रीक हैबिट्स','अपनी तीस-दिवसीय नियमित आदतें','apni tees-diwasiya niyamit aadatein','ट्रैक कर','track kar','ट्रैक कर लीं','track kar leen','थीं','Habit Streak'],
    ['Psychology, Habits & Self-Growth','arav','answer','self-reflection weekly journal prompts','सेल्फ़-रिफ़्लेक्शन जर्नल प्रॉम्प्ट्स','साप्ताहिक आत्म-चिंतन प्रश्नों के','saaptaahik aatm-chintan prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Journaling'],
    ['Psychology, Habits & Self-Growth','she','listen','calmly before offering any advice','काम्ली बिफ़ोर ऑफ़रिंग अडवाइस','सलाह देने से पहले शांत सुनना','salaah dene se pahle shaant sunna','सुन','sun','सुना','suna','था','Active Listen'],
    ['Psychology, Habits & Self-Growth','he','organize','tomorrow morning desk priorities tonight','टुमॉरो मॉर्निंग डेस्क प्रायोरिटीज़','कल सुबह की प्राथमिकता सूची','kal subah ki praathmikta soochi','तय कर','tay kar','तय कर ली','tay kar li','थी','Night Prep'],
    ['Psychology, Habits & Self-Growth','students','follow','spaced repetition flashcard review intervals','स्पेस्ड रेपिटिशन रिव्यू इंटरवल्स','नियमित फ़्लैशकार्ड पुनरावृत्ति अंतराल','niyamit flashcard punaraavritti antaraal','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','SRS Habit'],
    ['Psychology, Habits & Self-Growth','teacher','teach','growth mindset resilience phrases','ग्रोथ माइंडसेट रेज़िलिएंस फ़्रेज़ेज़','विकासोन्मुख सकारात्मक सोच वाक्य','vikaasonmukh sakaaraatmak soch vaakya','सिखा','sikha','सिखा दिए','sikha diye','थे','Growth Mindset'],
    ['Psychology, Habits & Self-Growth','friends','attend','Sunday silent meditation morning circles','संडे साइलेंट मेडिटेशन सर्कल्स','रविवार सुबह मौन ध्यान सत्र','ravivaar subah maun dhyaan satra','शामिल हो','shaamil ho','शामिल हो गए','shaamil ho gaye','थे','Mindfulness'],
    ['Psychology, Habits & Self-Growth','mother','share','encouraging patient study reminders','एन्करेजिंग पेशेंट स्टडी रिमाइंडर्स','प्रोत्साहन भरे धैर्यपूर्ण सुझाव','protsaahan bhare dhairyapoorn sujhaav','साझा कर','saajha kar','साझा किए','saajha kiye','थे','Kind Support'],
    ['Psychology, Habits & Self-Growth','they','save','screen-free family dinner hours daily','स्क्रीन-फ़्री फ़ैमिली डिनर आवर्स','मोबाइल-मुक्त पारिवारिक रात्रिभोज समय','mobile-mukt paarivaarik raatribhoj samay','बचा','bacha','बचा लिया','bacha liya','था','Family Bond'],
    ['Helping Verbs in Tenses','I_m','practise','am-is-are present tense dialogs','ऐम-इज़-आर प्रेज़ेंट टेंस डायलॉग्स','वर्तमान सहायक क्रिया संवाद','vartamaan sahaayak kriya samvaad','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Am/Is/Are Drill'],
    ['Helping Verbs in Tenses','you','check','do-does-did question word order','डू-डज़-डिड क्वेश्चन वर्ड ऑर्डर','प्रश्नवाचक सहायक शब्द क्रम','prashnavaachak sahaayak shabd kram','जाँच','jaanch','जाँच लिया','jaanch liya','था','Do/Does/Did Order'],
    ['Helping Verbs in Tenses','we','review','modal and helping verb contractions','मॉडल ऐंड हेल्पिंग वर्ब कॉन्ट्रैक्शन्स','सहायक व मॉडल संक्षिप्त रूप','sahaayak va modal sankshipt roop','दोहरा','dohra','दोहरा लिए','dohra liye','थे','Short + Full Form'],
    ['Spices, Pulses & Cooking','mother','soak','whole green moong lentils overnight','होल ग्रीन मूंग लेंटिल्स','साबुत हरी मूंग दाल','saabut hari moong dal','भिगो','bhigo','भिगो दी','bhigo di','थी','Dal Soak'],
    ['Digital Payments & UPI','arav','check','weekly bank UPI statement alerts','वीकली बैंक UPI स्टेटमेंट अलर्ट्स','साप्ताहिक बैंक UPI विवरण संदेश','saaptaahik bank UPI vivaran sandesh','जाँच','jaanch','जाँच लिए','jaanch liye','थे','UPI Audit'],
    ['Communication & Everyday Talk','riya','answer','courteous Hindi-English helpdesk queries','कर्टियस हिंदी-इंग्लिश हेल्पडेस्क क्वेरीज़','विनम्र द्विभाषी सहायता प्रश्नों के','vinamra dwibhaashi sahaayata prashnon ke','उत्तर दे','uttar de','उत्तर दे दिए','uttar de diye','थे','Helpdesk Talk']
  ];

  // Hindi verb stem helpers respecting gender (m/f), person (मैं/आप/हम), and number (sg/pl/respectful)
  function isHiPl(s) {
    return s.hiNum === 'pl';
  }

  function hiHabEnd(s) {
    if (s.isI) return (s.g === 'f' ? 'ती हूँ' : 'ता हूँ');
    if (isHiPl(s)) return (s.g === 'f' ? 'ती हैं' : 'ते हैं');
    return s.g === 'f' ? 'ती है' : 'ता है';
  }
  function hiHabRom(s) {
    if (s.isI) return (s.g === 'f' ? 'ti hoon' : 'ta hoon');
    if (isHiPl(s)) return (s.g === 'f' ? 'ti hain' : 'te hain');
    return s.g === 'f' ? 'ti hai' : 'ta hai';
  }

  function hiContPres(s) {
    if (s.isI) return 'रहा हूँ';
    if (isHiPl(s)) return s.g === 'f' ? 'रही हैं' : 'रहे हैं';
    return s.g === 'f' ? 'रही है' : 'रहा है';
  }
  function hiContPresRom(s) {
    if (s.isI) return 'raha hoon';
    if (isHiPl(s)) return s.g === 'f' ? 'rahi hain' : 'rahe hain';
    return s.g === 'f' ? 'rahi hai' : 'raha hai';
  }

  function hiContPast(s) {
    if (isHiPl(s)) return s.g === 'f' ? 'रही थीं' : 'रहे थे';
    return s.g === 'f' ? 'रही थी' : 'रहा था';
  }
  function hiContPastRom(s) {
    if (isHiPl(s)) return s.g === 'f' ? 'rahi theen' : 'rahe the';
    return s.g === 'f' ? 'rahi thi' : 'raha tha';
  }

  function hiFutCont(s) {
    if (s.isI) return 'रहा हूँगा';
    if (isHiPl(s)) return s.g === 'f' ? 'रही होंगी' : 'रहे होंगे';
    return s.g === 'f' ? 'रही होगी' : 'रहा होगा';
  }
  function hiFutContRom(s) {
    if (s.isI) return 'raha hoonga';
    if (isHiPl(s)) return s.g === 'f' ? 'rahi hongi' : 'rahe honge';
    return s.g === 'f' ? 'rahi hogi' : 'raha hoga';
  }

  function hiFutPerf(s) {
    if (s.isI) return 'चुका हूँगा';
    if (isHiPl(s)) return s.g === 'f' ? 'चुकी होंगी' : 'चुके होंगे';
    return s.g === 'f' ? 'चुकी होगी' : 'चुका होगा';
  }
  function hiFutPerfRom(s) {
    if (s.isI) return 'chuka hoonga';
    if (isHiPl(s)) return s.g === 'f' ? 'chuki hongi' : 'chuke honge';
    return s.g === 'f' ? 'chuki hogi' : 'chuka hoga';
  }

  function futureStemHi(hiRoot, s) {
    const endsAA = /[आा]$/.test(hiRoot);
    const endsEE = /[ईी]$/.test(hiRoot);
    const isHo = /हो$/.test(hiRoot);
    if (s.isI) {
      if (endsAA) return hiRoot + 'ऊँगा';
      if (endsEE) return hiRoot.slice(0, -1) + 'ऊँगा';
      if (isHo) return hiRoot.slice(0, -1) + 'ऊँगा';
      return hiRoot + 'ूँगा';
    }
    if (isHiPl(s)) {
      const suffix = s.g === 'f' ? 'ेंगी' : 'ेंगे';
      if (endsAA) return hiRoot + (s.g === 'f' ? 'एँगी' : 'एंगे');
      if (endsEE) return hiRoot.slice(0, -1) + (s.g === 'f' ? 'एँगी' : 'एंगे');
      return hiRoot + suffix;
    }
    const sgSuffix = s.g === 'f' ? 'ेगी' : 'ेगा';
    if (endsAA) return hiRoot + (s.g === 'f' ? 'एगी' : 'एगा');
    if (endsEE) return hiRoot.slice(0, -1) + (s.g === 'f' ? 'एगी' : 'एगा');
    return hiRoot + sgSuffix;
  }

  function futureStemRom(rom, s) {
    if (/[i]$/.test(rom)) {
      const st = rom.slice(0, -1);
      if (s.isI) return st + 'oonga';
      if (isHiPl(s)) return st + (s.g === 'f' ? 'engi' : 'enge');
      return st + (s.g === 'f' ? 'egi' : 'ega');
    }
    if (/[ao]$/.test(rom)) {
      if (s.isI) return rom + 'onga';
      if (isHiPl(s)) return rom + (s.g === 'f' ? 'engi' : 'enge');
      return rom + (s.g === 'f' ? 'egi' : 'ega');
    }
    if (s.isI) return rom + 'oonga';
    if (isHiPl(s)) return rom + (s.g === 'f' ? 'engi' : 'enge');
    return rom + (s.g === 'f' ? 'egi' : 'ega');
  }

  function subForQ(s) {
    if (s.isI || s.proper) return s.en;
    return s.en.charAt(0).toLowerCase() + s.en.slice(1);
  }

  const TENSE_IDS = [
    'present-indefinite',
    'present-continuous',
    'present-perfect',
    'present-perfect-continuous',
    'past-indefinite',
    'past-continuous',
    'past-perfect',
    'past-perfect-continuous',
    'future-indefinite',
    'future-continuous',
    'future-perfect',
    'future-perfect-continuous'
  ];

  const WH_WORDS = [
    ['Why', 'व्हाई', 'क्यों', 'kyon'],
    ['When', 'व्हेन', 'कब', 'kab'],
    ['How', 'हाउ', 'कैसे', 'kaise'],
    ['Where', 'व्हेयर', 'कहाँ', 'kahaan']
  ];

  let counter = bank.sentences.length;

  RAW_SCENARIOS.forEach((sc, scIdx) => {
    const [cat, subjKey, vKey, objLow, objPronHi, objHi, objRom, hiRoot, hiRootRom, perfHi, perfRom, pastCop, signal] = sc;
    const s = SUBJS[subjKey];
    const vp = V[vKey];
    if (!s || !vp) return;

    const [v1, v1s, v2, v3, ving, pv1, pv1s, pv2, pv3, pving] = vp;
    const enSub = s.en;
    const enSubQ = subForQ(s);
    const doAux = s.plural ? 'do' : 'does';
    const DoAux = s.plural ? 'Do' : 'Does';
    const bePres = s.isI ? 'am' : (s.plural ? 'are' : 'is');
    const BePres = s.isI ? 'Am' : (s.plural ? 'Are' : 'Is');
    const havePres = s.plural ? 'have' : 'has';
    const HavePres = s.plural ? 'Have' : 'Has';
    const bePast = s.plural ? 'were' : 'was';
    const BePast = s.plural ? 'Were' : 'Was';
    const v1En = s.plural ? v1 : v1s;
    const pv1En = s.plural ? pv1 : pv1s;
    const pDoAux = s.plural ? 'डू' : 'डज़';
    const pBePres = s.isI ? 'ऐम' : (s.plural ? 'आर' : 'इज़');
    const pHavePres = s.plural ? 'हैव' : 'हैज़';
    const pBePast = s.plural ? 'वर' : 'वॉज़';
    const pastCopRom = pastCop === 'थी' ? 'thi' : (pastCop === 'थे' ? 'the' : (pastCop === 'थीं' ? 'theen' : 'tha'));

    TENSE_IDS.forEach((tid, tIdx) => {
      const pick = (scIdx + tIdx) % 8;
      const mood = pick === 2 ? 'Negative' : (pick === 5 ? 'Interrogative' : (pick === 7 ? 'WH-Question' : 'Affirmative'));
      const def = bank.tenseMap[tid];
      if (!def) return;

      const [whEn, whPron, whHi, whRom] = WH_WORDS[(scIdx + tIdx) % WH_WORDS.length];
      let en = '';
      let pronHi = '';
      let hi = '';
      let roman = '';

      if (tid === 'present-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${v1En} ${objLow} faithfully.`;
          pronHi = `${s.enPron} ${pv1En} ${objPronHi} फ़ेथफ़ुली।`;
          hi = `${s.hi} निष्ठापूर्वक ${objHi} ${hiRoot}${hiHabEnd(s)}।`;
          roman = `${s.rom} nishthaapoorvak ${objRom} ${hiRootRom}${hiHabRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${doAux} not ${v1} ${objLow} hastily.`;
          pronHi = `${s.enPron} ${pDoAux} नॉट ${pv1} ${objPronHi} हेस्टिली।`;
          hi = `${s.hi} जल्दबाज़ी में ${objHi} नहीं ${hiRoot}${hiHabEnd(s)}।`;
          roman = `${s.rom} jaldbaazi mein ${objRom} nahin ${hiRootRom}${hiHabRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `${DoAux} ${enSubQ} ${v1} ${objLow} often?`;
          pronHi = `${pDoAux} ${s.enPron} ${pv1} ${objPronHi} ऑफ़न?`;
          hi = `क्या ${s.hi} अक्सर ${objHi} ${hiRoot}${hiHabEnd(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} aksar ${objRom} ${hiRootRom}${hiHabRom(s)}?`;
        } else {
          en = `${whEn} ${doAux} ${enSubQ} ${v1} ${objLow}?`;
          pronHi = `${whPron} ${pDoAux} ${s.enPron} ${pv1} ${objPronHi}?`;
          hi = `${s.hi} ${objHi} ${whHi} ${hiRoot}${hiHabEnd(s)}?`;
          roman = `${s.rom} ${objRom} ${whRom} ${hiRootRom}${hiHabRom(s)}?`;
        }
      } else if (tid === 'present-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${bePres} ${ving} ${objLow} attentively now.`;
          pronHi = `${s.enPron} ${pBePres} ${pving} ${objPronHi} अटेंटिवली नाउ।`;
          hi = `${s.hi} अभी ध्यान से ${objHi} ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} abhi dhyaan se ${objRom} ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${bePres} not ${ving} ${objLow} right here.`;
          pronHi = `${s.enPron} ${pBePres} नॉट ${pving} ${objPronHi} राइट हियर।`;
          hi = `${s.hi} अभी यहाँ ${objHi} नहीं ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} abhi yahaan ${objRom} nahin ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `${BePres} ${enSubQ} ${ving} ${objLow} at the moment?`;
          pronHi = `${pBePres} ${s.enPron} ${pving} ${objPronHi} ऐट द मोमेंट?`;
          hi = `क्या ${s.hi} इस समय ${objHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} is samay ${objRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        } else {
          en = `${whEn} ${bePres} ${enSubQ} ${ving} ${objLow}?`;
          pronHi = `${whPron} ${pBePres} ${s.enPron} ${pving} ${objPronHi}?`;
          hi = `${s.hi} ${objHi} ${whHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `${s.rom} ${objRom} ${whRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        }
      } else if (tid === 'present-perfect') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${havePres} recently ${v3} ${objLow}.`;
          pronHi = `${s.enPron} ${pHavePres} रीसेंटली ${pv3} ${objPronHi}।`;
          hi = `${s.ne} हाल ही में ${objHi} ${perfHi} है।`;
          roman = `${s.neRom} haal hi mein ${objRom} ${perfRom} hai.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${havePres} not ${v3} ${objLow} so far.`;
          pronHi = `${s.enPron} ${pHavePres} नॉट ${pv3} ${objPronHi} सो फ़ार।`;
          hi = `${s.ne} अब तक ${objHi} नहीं ${perfHi} है।`;
          roman = `${s.neRom} ab tak ${objRom} nahin ${perfRom} hai.`;
        } else if (mood === 'Interrogative') {
          en = `${HavePres} ${enSubQ} ever ${v3} ${objLow}?`;
          pronHi = `${pHavePres} ${s.enPron} एवर ${pv3} ${objPronHi}?`;
          hi = `क्या ${s.ne} कभी ${objHi} ${perfHi} है?`;
          roman = `Kya ${s.neRom.toLowerCase()} kabhi ${objRom} ${perfRom} hai?`;
        } else {
          en = `${whEn} ${havePres} ${enSubQ} ${v3} ${objLow}?`;
          pronHi = `${whPron} ${pHavePres} ${s.enPron} ${pv3} ${objPronHi}?`;
          hi = `${s.ne} ${objHi} ${whHi} ${perfHi} है?`;
          roman = `${s.neRom} ${objRom} ${whRom} ${perfRom} hai?`;
        }
      } else if (tid === 'present-perfect-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${havePres} been ${ving} ${objLow} since 7 AM.`;
          pronHi = `${s.enPron} ${pHavePres} बीन ${pving} ${objPronHi} सिंस 7 AM।`;
          hi = `${s.hi} सुबह 7 बजे से ${objHi} ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} subah 7 baje se ${objRom} ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${havePres} not been ${ving} ${objLow} for weeks.`;
          pronHi = `${s.enPron} ${pHavePres} नॉट बीन ${pving} ${objPronHi} फ़ॉर वीक्स।`;
          hi = `${s.hi} कई सप्ताह से ${objHi} नहीं ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} kai saptaah se ${objRom} nahin ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `${HavePres} ${enSubQ} been ${ving} ${objLow} since noon?`;
          pronHi = `${pHavePres} ${s.enPron} बीन ${pving} ${objPronHi} सिंस नून?`;
          hi = `क्या ${s.hi} दोपहर से ${objHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} dopahar se ${objRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        } else {
          en = `How long ${havePres} ${enSubQ} been ${ving} ${objLow}?`;
          pronHi = `हाउ लॉन्ग ${pHavePres} ${s.enPron} बीन ${pving} ${objPronHi}?`;
          hi = `${s.hi} कितने समय से ${objHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `${s.rom} kitne samay se ${objRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        }
      } else if (tid === 'past-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${v2} ${objLow} last week.`;
          pronHi = `${s.enPron} ${pv2} ${objPronHi} लास्ट वीक।`;
          hi = `${s.ne} पिछले सप्ताह ${objHi} ${perfHi}।`;
          roman = `${s.neRom} pichhle saptaah ${objRom} ${perfRom}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} did not ${v1} ${objLow} last night.`;
          pronHi = `${s.enPron} डिड नॉट ${pv1} ${objPronHi} लास्ट नाइट।`;
          hi = `${s.ne} पिछली रात ${objHi} नहीं ${perfHi}।`;
          roman = `${s.neRom} pichhli raat ${objRom} nahin ${perfRom}.`;
        } else if (mood === 'Interrogative') {
          en = `Did ${enSubQ} ${v1} ${objLow} on Sunday?`;
          pronHi = `डिड ${s.enPron} ${pv1} ${objPronHi} ऑन संडे?`;
          hi = `क्या ${s.ne} रविवार को ${objHi} ${perfHi}?`;
          roman = `Kya ${s.neRom.toLowerCase()} ravivaar ko ${objRom} ${perfRom}?`;
        } else {
          en = `${whEn} did ${enSubQ} ${v1} ${objLow}?`;
          pronHi = `${whPron} डिड ${s.enPron} ${pv1} ${objPronHi}?`;
          hi = `${s.ne} ${objHi} ${whHi} ${perfHi}?`;
          roman = `${s.neRom} ${objRom} ${whRom} ${perfRom}?`;
        }
      } else if (tid === 'past-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${bePast} ${ving} ${objLow} yesterday afternoon.`;
          pronHi = `${s.enPron} ${pBePast} ${pving} ${objPronHi} यस्टरडे आफ़्टरनून।`;
          hi = `${s.hi} कल दोपहर ${objHi} ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} kal dopahar ${objRom} ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${bePast} not ${ving} ${objLow} earlier today.`;
          pronHi = `${s.enPron} ${pBePast} नॉट ${pving} ${objPronHi} अर्लियर टुडे।`;
          hi = `${s.hi} आज पहले ${objHi} नहीं ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} aaj pahle ${objRom} nahin ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `${BePast} ${enSubQ} ${ving} ${objLow} during rain?`;
          pronHi = `${pBePast} ${s.enPron} ${pving} ${objPronHi} ड्यूरिंग रेन?`;
          hi = `क्या ${s.hi} बारिश के समय ${objHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} baarish ke samay ${objRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        } else {
          en = `${whEn} ${bePast} ${enSubQ} ${ving} ${objLow} then?`;
          pronHi = `${whPron} ${pBePast} ${s.enPron} ${pving} ${objPronHi} देन?`;
          hi = `${s.hi} तब ${objHi} ${whHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `${s.rom} tab ${objRom} ${whRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        }
      } else if (tid === 'past-perfect') {
        if (mood === 'Affirmative') {
          en = `${enSub} had already ${v3} ${objLow} before noon.`;
          pronHi = `${s.enPron} हैड ऑलरेडी ${pv3} ${objPronHi} बिफ़ोर नून।`;
          hi = `${s.ne} दोपहर से पहले ही ${objHi} ${perfHi} ${pastCop}।`;
          roman = `${s.neRom} dopahar se pahle hi ${objRom} ${perfRom} ${pastCopRom}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} had not ${v3} ${objLow} until evening.`;
          pronHi = `${s.enPron} हैड नॉट ${pv3} ${objPronHi} अंटिल ईवनिंग।`;
          hi = `${s.ne} शाम तक ${objHi} नहीं ${perfHi} ${pastCop}।`;
          roman = `${s.neRom} shaam tak ${objRom} nahin ${perfRom} ${pastCopRom}.`;
        } else if (mood === 'Interrogative') {
          en = `Had ${enSubQ} ${v3} ${objLow} before Monday?`;
          pronHi = `हैड ${s.enPron} ${pv3} ${objPronHi} बिफ़ोर मंडे?`;
          hi = `क्या ${s.ne} सोमवार से पहले ${objHi} ${perfHi} ${pastCop}?`;
          roman = `Kya ${s.neRom.toLowerCase()} somvaar se pahle ${objRom} ${perfRom} ${pastCopRom}?`;
        } else {
          en = `${whEn} had ${enSubQ} ${v3} ${objLow} beforehand?`;
          pronHi = `${whPron} हैड ${s.enPron} ${pv3} ${objPronHi} बिफ़ोरहैंड?`;
          hi = `${s.ne} पहले ${objHi} ${whHi} ${perfHi} ${pastCop}?`;
          roman = `${s.neRom} pahle ${objRom} ${whRom} ${perfRom} ${pastCopRom}?`;
        }
      } else if (tid === 'past-perfect-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} had been ${ving} ${objLow} for three hours.`;
          pronHi = `${s.enPron} हैड बीन ${pving} ${objPronHi} फ़ॉर थ्री आवरज़।`;
          hi = `${s.hi} तीन घंटे से ${objHi} ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} teen ghante se ${objRom} ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} had not been ${ving} ${objLow} since Friday.`;
          pronHi = `${s.enPron} हैड नॉट बीन ${pving} ${objPronHi} सिंस फ़्राइडे।`;
          hi = `${s.hi} शुक्रवार से ${objHi} नहीं ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} shukravaar se ${objRom} nahin ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `Had ${enSubQ} been ${ving} ${objLow} all week?`;
          pronHi = `हैड ${s.enPron} बीन ${pving} ${objPronHi} ऑल वीक?`;
          hi = `क्या ${s.hi} पूरे सप्ताह ${objHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} poore saptaah ${objRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        } else {
          en = `How long had ${enSubQ} been ${ving} ${objLow}?`;
          pronHi = `हाउ लॉन्ग हैड ${s.enPron} बीन ${pving} ${objPronHi}?`;
          hi = `${s.hi} कितने समय से ${objHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `${s.rom} kitne samay se ${objRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        }
      } else if (tid === 'future-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} will ${v1} ${objLow} this weekend.`;
          pronHi = `${s.enPron} विल ${pv1} ${objPronHi} दिस वीकेंड।`;
          hi = `${s.hi} इस सप्ताहांत ${objHi} ${futureStemHi(hiRoot, s)}।`;
          roman = `${s.rom} is saptaahaant ${objRom} ${futureStemRom(hiRootRom, s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not ${v1} ${objLow} without checking.`;
          pronHi = `${s.enPron} विल नॉट ${pv1} ${objPronHi} विदाउट चेकिंग।`;
          hi = `${s.hi} बिना जाँचे ${objHi} नहीं ${futureStemHi(hiRoot, s)}।`;
          roman = `${s.rom} bina jaanche ${objRom} nahin ${futureStemRom(hiRootRom, s)}.`;
        } else if (mood === 'Interrogative') {
          en = `Will ${enSubQ} ${v1} ${objLow} next Monday?`;
          pronHi = `विल ${s.enPron} ${pv1} ${objPronHi} नेक्स्ट मंडे?`;
          hi = `क्या ${s.hi} अगले सोमवार ${objHi} ${futureStemHi(hiRoot, s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} agle somvaar ${objRom} ${futureStemRom(hiRootRom, s)}?`;
        } else {
          en = `${whEn} will ${enSubQ} ${v1} ${objLow}?`;
          pronHi = `${whPron} विल ${s.enPron} ${pv1} ${objPronHi}?`;
          hi = `${s.hi} ${objHi} ${whHi} ${futureStemHi(hiRoot, s)}?`;
          roman = `${s.rom} ${objRom} ${whRom} ${futureStemRom(hiRootRom, s)}.`;
        }
      } else if (tid === 'future-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} will be ${ving} ${objLow} tomorrow at 10 AM.`;
          pronHi = `${s.enPron} विल बी ${pving} ${objPronHi} टुमॉरो ऐट 10 AM।`;
          hi = `${s.hi} कल सुबह 10 बजे ${objHi} ${hiRoot} ${hiFutCont(s)}।`;
          roman = `${s.rom} kal subah 10 baje ${objRom} ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not be ${ving} ${objLow} late tonight.`;
          pronHi = `${s.enPron} विल नॉट बी ${pving} ${objPronHi} लेट टुनाइट।`;
          hi = `${s.hi} आज देर रात ${objHi} नहीं ${hiRoot} ${hiFutCont(s)}।`;
          roman = `${s.rom} aaj der raat ${objRom} nahin ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `Will ${enSubQ} be ${ving} ${objLow} tomorrow evening?`;
          pronHi = `विल ${s.enPron} बी ${pving} ${objPronHi} टुमॉरो ईवनिंग?`;
          hi = `क्या ${s.hi} कल शाम ${objHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} kal shaam ${objRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        } else {
          en = `${whEn} will ${enSubQ} be ${ving} ${objLow} tomorrow?`;
          pronHi = `${whPron} विल ${s.enPron} बी ${pving} ${objPronHi} टुमॉरो?`;
          hi = `${s.hi} कल ${objHi} ${whHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `${s.rom} kal ${objRom} ${whRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        }
      } else if (tid === 'future-perfect') {
        if (mood === 'Affirmative') {
          en = `${enSub} will have ${v3} ${objLow} by 8 PM.`;
          pronHi = `${s.enPron} विल हैव ${pv3} ${objPronHi} बाय 8 PM।`;
          hi = `${s.hi} रात 8 बजे तक ${objHi} ${hiRoot} ${hiFutPerf(s)}।`;
          roman = `${s.rom} raat 8 baje tak ${objRom} ${hiRootRom} ${hiFutPerfRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not have ${v3} ${objLow} before sunset.`;
          pronHi = `${s.enPron} विल नॉट हैव ${pv3} ${objPronHi} बिफ़ोर सनसेट।`;
          hi = `${s.hi} सूर्यास्त से पहले ${objHi} नहीं ${hiRoot} ${hiFutPerf(s)}।`;
          roman = `${s.rom} sooryaast se pahle ${objRom} nahin ${hiRootRom} ${hiFutPerfRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `Will ${enSubQ} have ${v3} ${objLow} by Saturday?`;
          pronHi = `विल ${s.enPron} हैव ${pv3} ${objPronHi} बाय सैटरडे?`;
          hi = `क्या ${s.hi} शनिवार तक ${objHi} ${hiRoot} ${hiFutPerf(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} shanivaar tak ${objRom} ${hiRootRom} ${hiFutPerfRom(s)}?`;
        } else {
          en = `${whEn} will ${enSubQ} have ${v3} ${objLow}?`;
          pronHi = `${whPron} विल ${s.enPron} हैव ${pv3} ${objPronHi}?`;
          hi = `${s.hi} ${objHi} ${whHi} ${hiRoot} ${hiFutPerf(s)}?`;
          roman = `${s.rom} ${objRom} ${whRom} ${hiRootRom} ${hiFutPerfRom(s)}?`;
        }
      } else {
        // future-perfect-continuous
        if (mood === 'Affirmative') {
          en = `${enSub} will have been ${ving} ${objLow} for five days by Sunday.`;
          pronHi = `${s.enPron} विल हैव बीन ${pving} ${objPronHi} फ़ॉर फ़ाइव डेज़ बाय संडे।`;
          hi = `${s.hi} रविवार तक पाँच दिनों से ${objHi} ${hiRoot} ${hiFutCont(s)}।`;
          roman = `${s.rom} ravivaar tak paanch dinon se ${objRom} ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not have been ${ving} ${objLow} long by evening.`;
          pronHi = `${s.enPron} विल नॉट हैव बीन ${pving} ${objPronHi} लॉन्ग बाय ईवनिंग।`;
          hi = `${s.hi} शाम तक अधिक देर से ${objHi} नहीं ${hiRoot} ${hiFutCont(s)}।`;
          roman = `${s.rom} shaam tak adhik der se ${objRom} nahin ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Interrogative') {
          en = `Will ${enSubQ} have been ${ving} ${objLow} for months soon?`;
          pronHi = `विल ${s.enPron} हैव बीन ${pving} ${objPronHi} फ़ॉर मंथ्स सून?`;
          hi = `क्या ${s.hi} जल्द ही महीनों से ${objHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} jald hi maheenon se ${objRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        } else {
          en = `How long will ${enSubQ} have been ${ving} ${objLow}?`;
          pronHi = `हाउ लॉन्ग विल ${s.enPron} हैव बीन ${pving} ${objPronHi}?`;
          hi = `${s.hi} कितने समय से ${objHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `${s.rom} kitne samay se ${objRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        }
      }

      const ruleKey = mood === 'Affirmative' ? 'affirmative' : mood === 'Negative' ? 'negative' : mood === 'Interrogative' ? 'interrogative' : 'wh';
      counter += 1;
      bank.sentences.push({
        id: 'ts-' + counter,
        tenseId: tid,
        time: def.time,
        aspect: def.aspect,
        tenseName: def.nameEn,
        tenseNameHi: def.nameHi,
        markerHi: def.markerHi,
        formula: def.rules[ruleKey] || def.rules.affirmative,
        mood,
        category: cat,
        en,
        pronHi,
        hi,
        roman,
        signalFlag: signal
      });
    });
  });

  bank.categories = Array.from(new Set(bank.sentences.map((s) => s.category))).sort();
})(window);
