/* ==========================================================================
   GrammarSimulator Studio — Massive 12-Tenses Sentence Expansion (+1,800 Flagged Sentences)
   150 Real-Life Scenarios (5 per Category × 30 Domains) × All 12 Tenses = 1,800 Sentences
   Combined with existing 444 curated sentences -> 2,244+ Total Flagged Sentences
   Covers Present / Past / Future × Indefinite / Continuous / Perfect / Perfect Continuous
   Includes Affirmative (+), Negative (-), and Interrogative (?) forms with exact Hindi & Roman.
   ========================================================================== */
(function (global) {
  'use strict';

  const bank = global.GrammarData && global.GrammarData.tensesBank;
  if (!bank || !bank.tenseMap) return;

  // Helpers for English & Hindi accurate conjugation across all 12 tenses
  const SUBJS = {
    I_m:  { en: 'I',         enPron: 'आई',       hi: 'मैं',       ne: 'मैंने',          rom: 'Main',         neRom: 'Maine',            prs: 'I',    plural: true,  isI: true,  g: 'm', num: 'sg' },
    we:   { en: 'We',        enPron: 'वी',       hi: 'हम',        ne: 'हमने',           rom: 'Hum',          neRom: 'Humne',            prs: 'we',   plural: true,  isI: false, g: 'm', num: 'pl' },
    they: { en: 'They',      enPron: 'दे',       hi: 'वे',        ne: 'उन्होंने',       rom: 'Ve',           neRom: 'Unhone',           prs: 'they', plural: true,  isI: false, g: 'm', num: 'pl' },
    he:   { en: 'He',        enPron: 'ही',       hi: 'वह',       ne: 'उसने',           rom: 'Vah',          neRom: 'Usne',             prs: 'he',   plural: false, isI: false, g: 'm', num: 'sg' },
    she:  { en: 'She',       enPron: 'शी',       hi: 'वह',       ne: 'उसने',           rom: 'Vah',          neRom: 'Usne',             prs: 'she',  plural: false, isI: false, g: 'f', num: 'sg' },
    arav: { en: 'Aarav',     enPron: 'आरव',      hi: 'आरव',       ne: 'आरव ने',         rom: 'Aarav',        neRom: 'Aarav ne',         prs: '3s',   plural: false, isI: false, g: 'm', num: 'sg' },
    riya: { en: 'Riya',      enPron: 'रिया',     hi: 'रिया',      ne: 'रिया ने',        rom: 'Riya',         neRom: 'Riya ne',          prs: '3s',   plural: false, isI: false, g: 'f', num: 'sg' },
    staff:{ en: 'The staff', enPron: 'द स्टाफ़', hi: 'कर्मचारी', ne: 'कर्मचारियों ने', rom: 'Karmachaari',  neRom: 'Karmachaariyon ne',prs: '3p',   plural: true,  isI: false, g: 'm', num: 'pl' },
    team: { en: 'Our team',  enPron: 'आवर टीम',  hi: 'हमारी टीम', ne: 'हमारी टीम ने',  rom: 'Hamaari team', neRom: 'Hamaari team ne',  prs: '3s',   plural: false, isI: false, g: 'f', num: 'sg' },
    kids: { en: 'Students',  enPron: 'स्टूडेंट्स', hi: 'छात्र',   ne: 'छात्रों ने',     rom: 'Chhaatra',     neRom: 'Chhaatron ne',     prs: '3p',   plural: true,  isI: false, g: 'm', num: 'pl' }
  };

  const VERB_PRON = {
    write:['राइट','राइट्स','रोट','रिटन','राइटिंग'],
    prepare:['प्रिपेयर','प्रिपेयर्स','प्रिपेयर्ड','प्रिपेयर्ड','प्रिपेयरिंग'],
    clean:['क्लीन','क्लीन्स','क्लीन्ड','क्लीन्ड','क्लीनिंग'],
    read:['रीड','रीड्स','रेड','रेड','रीडिंग'],
    plan:['प्लैन','प्लैन्स','प्लैन्ड','प्लैन्ड','प्लैनिंग'],
    roast:['रोस्ट','रोस्ट्स','रोस्टेड','रोस्टेड','रोस्टिंग'],
    soak:['सोक','सोक्स','सोक्ड','सोक्ड','सोकिंग'],
    grind:['ग्राइंड','ग्राइंड्स','ग्राउंड','ग्राउंड','ग्राइंडिंग'],
    store:['स्टोर','स्टोर्स','स्टोर्ड','स्टोर्ड','स्टोरिंग'],
    measure:['मेज़र','मेज़र्स','मेज़र्ड','मेज़र्ड','मेज़रिंग'],
    compare:['कम्पेयर','कम्पेयर्स','कम्पेयर्ड','कम्पेयर्ड','कम्पेयरिंग'],
    check:['चेक','चेक्स','चेक्ड','चेक्ड','चेकिंग'],
    download:['डाउनलोड','डाउनलोड्स','डाउनलोडेड','डाउनलोडेड','डाउनलोडिंग'],
    return:['रिटर्न','रिटर्न्स','रिटर्न्ड','रिटर्न्ड','रिटर्निंग'],
    apply:['अप्लाई','अप्लाइज़','अप्लाइड','अप्लाइड','अप्लाइंग'],
    book:['बुक','बुक्स','बुक्ड','बुक्ड','बुकिंग'],
    collect:['कलेक्ट','कलेक्ट्स','कलेक्टेड','कलेक्टेड','कलेक्टिंग'],
    follow:['फ़ॉलो','फ़ॉलोज़','फ़ॉलोड','फ़ॉलोड','फ़ॉलोइंग'],
    sanitize:['सैनिटाइज़','सैनिटाइज़ेज़','सैनिटाइज़्ड','सैनिटाइज़्ड','सैनिटाइज़िंग'],
    draft:['ड्राफ़्ट','ड्राफ़्ट्स','ड्राफ़्टेड','ड्राफ़्टेड','ड्राफ़्टिंग'],
    verify:['वेरिफ़ाय','वेरिफ़ाइज़','वेरिफ़ाइड','वेरिफ़ाइड','वेरिफ़ाइंग'],
    submit:['सबमिट','सबमिट्स','सबमिटेड','सबमिटेड','सबमिटिंग'],
    request:['रिक्वेस्ट','रिक्वेस्ट्स','रिक्वेस्टेड','रिक्वेस्टेड','रिक्वेस्टिंग'],
    pack:['पैक','पैक्स','पैक्ड','पैक्ड','पैकिंग'],
    confirm:['कन्फ़र्म','कन्फ़र्म्स','कन्फ़र्म्ड','कन्फ़र्म्ड','कन्फ़र्मिंग'],
    hire:['हायर','हायर्स','हायर्ड','हायर्ड','हायरिंग'],
    update:['अपडेट','अपडेट्स','अपडेटेड','अपडेटेड','अपडेटिंग'],
    practise:['प्रैक्टिस','प्रैक्टिसेस','प्रैक्टिस्ड','प्रैक्टिस्ड','प्रैक्टिसिंग'],
    share:['शेयर','शेयर्स','शेयर्ड','शेयर्ड','शेयरिंग'],
    send:['सेंड','सेंड्स','सेंट','सेंट','सेंडिंग'],
    complete:['कम्प्लीट','कम्प्लीट्स','कम्प्लीटेड','कम्प्लीटेड','कम्प्लीटिंग'],
    debug:['डीबग','डीबग्स','डीबग्ड','डीबग्ड','डीबगिंग'],
    test:['टेस्ट','टेस्ट्स','टेस्टेड','टेस्टेड','टेस्टिंग'],
    optimize:['ऑप्टिमाइज़','ऑप्टिमाइज़ेज़','ऑप्टिमाइज़्ड','ऑप्टिमाइज़्ड','ऑप्टिमाइज़िंग'],
    review:['रिव्यू','रिव्यूज़','रिव्यूड','रिव्यूड','रिव्यूइंग'],
    clear:['क्लियर','क्लियर्स','क्लियर्ड','क्लियर्ड','क्लियरिंग'],
    outline:['आउटलाइन','आउटलाइन्स','आउटलाइन्ड','आउटलाइन्ड','आउटलाइनिंग'],
    proofread:['प्रूफ़रीड','प्रूफ़रीड्स','प्रूफ़रेड','प्रूफ़रेड','प्रूफ़रीडिंग'],
    enclose:['एनक्लोज़','एनक्लोज़ेज़','एनक्लोज़्ड','एनक्लोज़्ड','एनक्लोज़िंग'],
    summarize:['समराइज़','समराइज़ेज़','समराइज़्ड','समराइज़्ड','समराइज़िंग'],
    revise:['रिवाइज़','रिवाइज़ेज़','रिवाइज़्ड','रिवाइज़्ड','रिवाइज़िंग'],
    organize:['ऑर्गनाइज़','ऑर्गनाइज़ेज़','ऑर्गनाइज़्ड','ऑर्गनाइज़्ड','ऑर्गनाइज़िंग'],
    solve:['सॉल्व','सॉल्व्ज़','सॉल्व्ड','सॉल्व्ड','सॉल्विंग'],
    memorize:['मेमोराइज़','मेमोराइज़ेज़','मेमोराइज़्ड','मेमोराइज़्ड','मेमोराइज़िंग'],
    inspect:['इंस्पेक्ट','इंस्पेक्ट्स','इंस्पेक्टेड','इंस्पेक्टेड','इंस्पेक्टिंग'],
    save:['सेव','सेव्ज़','सेव्ड','सेव्ड','सेविंग'],
    refill:['रीफ़िल','रीफ़िल्स','रीफ़िल्ड','रीफ़िल्ड','रीफ़िलिंग'],
    report:['रिपोर्ट','रिपोर्ट्स','रिपोर्टेड','रिपोर्टेड','रिपोर्टिंग'],
    track:['ट्रैक','ट्रैक्स','ट्रैक्ड','ट्रैक्ड','ट्रैकिंग'],
    calculate:['कैलकुलेट','कैलकुलेट्स','कैलकुलेटेड','कैलकुलेटेड','कैलकुलेटिंग'],
    renew:['रीन्यू','रीन्यूज़','रीन्यूड','रीन्यूड','रीन्यूइंग'],
    install:['इन्स्टॉल','इन्स्टॉल्स','इन्स्टॉल्ड','इन्स्टॉल्ड','इन्स्टॉलिंग'],
    water:['वॉटर','वॉटर्स','वॉटर्ड','वॉटर्ड','वॉटरिंग'],
    adjust:['अडजस्ट','अडजस्ट्स','अडजस्टेड','अडजस्टेड','अडजस्टिंग'],
    observe:['ऑब्ज़र्व','ऑब्ज़र्व्ज़','ऑब्ज़र्व्ड','ऑब्ज़र्व्ड','ऑब्ज़र्विंग'],
    record:['रिकॉर्ड','रिकॉर्ड्स','रिकॉर्डेड','रिकॉर्डेड','रिकॉर्डिंग'],
    hang:['हैंग','हैंग्स','हंग','हंग','हैंगिंग'],
    light:['लाइट','लाइट्स','लिट','लिट','लाइटिंग'],
    learn:['लर्न','लर्न्स','लर्न्ड','लर्न्ड','लर्निंग'],
    buy:['बाय','बायज़','बॉट','बॉट','बाइंग'],
    greet:['ग्रीट','ग्रीट्स','ग्रीटेड','ग्रीटेड','ग्रीटिंग'],
    enable:['एनेबल','एनेबल्स','एनेबल्ड','एनेबल्ड','एनेबलिंग'],
    'fact-check':['फ़ैक्ट-चेक','फ़ैक्ट-चेक्स','फ़ैक्ट-चेक्ड','फ़ैक्ट-चेक्ड','फ़ैक्ट-चेकिंग'],
    schedule:['शेड्यूल','शेड्यूल्स','शेड्यूल्ड','शेड्यूल्ड','शेड्यूलिंग'],
    arrange:['अरेंज','अरेंजेज़','अरेंज्ड','अरेंज्ड','अरेंजिंग'],
    reserve:['रिज़र्व','रिज़र्व्ज़','रिज़र्व्ड','रिज़र्व्ड','रिज़र्विंग'],
    thank:['थैंक','थैंक्स','थैंक्ड','थैंक्ड','थैंकिंग'],
    obey:['ओबे','ओबेज़','ओबेड','ओबेड','ओबेइंग'],
    carry:['कैरी','कैरीज़','कैरीड','कैरीड','कैरिंग'],
    do:['डू','डज़','डिड','डन','डूइंग'],
    improve:['इम्प्रूव','इम्प्रूव्ज़','इम्प्रूव्ड','इम्प्रूव्ड','इम्प्रूविंग'],
    cheer:['चियर','चियर्स','चियर्ड','चियर्ड','चियरिंग'],
    study:['स्टडी','स्टडीज़','स्टडीड','स्टडीड','स्टडीइंग'],
    note:['नोट','नोट्स','नोटेड','नोटेड','नोटिंग'],
    segregate:['सेग्रिगेट','सेग्रिगेट्स','सेग्रिगेटेड','सेग्रिगेटेड','सेग्रिगेटिंग'],
    plant:['प्लांट','प्लांट्स','प्लांटेड','प्लांटेड','प्लांटिंग'],
    compost:['कम्पॉस्ट','कम्पॉस्ट्स','कम्पॉस्टेड','कम्पॉस्टेड','कम्पॉस्टिंग'],
    drop:['ड्रॉप','ड्रॉप्स','ड्रॉप्ड','ड्रॉप्ड','ड्रॉपिंग'],
    finish:['फ़िनिश','फ़िनिशेज़','फ़िनिश्ड','फ़िनिश्ड','फ़िनिशिंग'],
    keep:['कीप','कीप्स','केप्ट','केप्ट','कीपिंग'],
    beat:['बीट','बीट्स','बीट','बीटन','बीटिंग'],
    rehearse:['रिहर्स','रिहर्सेज़','रिहर्स्ड','रिहर्स्ड','रिहर्सिंग'],
    listen:['लिसन','लिसन्स','लिसन्ड','लिसन्ड','लिसनिंग'],
    visit:['विज़िट','विज़िट्स','विज़िटेड','विज़िटेड','विज़िटिंग'],
    preserve:['प्रिज़र्व','प्रिज़र्व्ज़','प्रिज़र्व्ड','प्रिज़र्व्ड','प्रिज़र्विंग'],
    mount:['माउंट','माउंट्स','माउंटेड','माउंटेड','माउंटिंग'],
    export:['एक्सपोर्ट','एक्सपोर्ट्स','एक्सपोर्टेड','एक्सपोर्टेड','एक्सपोर्टिंग'],
    sketch:['स्केच','स्केचेज़','स्केच्ड','स्केच्ड','स्केचिंग'],
    crop:['क्रॉप','क्रॉप्स','क्रॉप्ड','क्रॉप्ड','क्रॉपिंग'],
    replace:['रिप्लेस','रिप्लेसेज़','रिप्लेस्ड','रिप्लेस्ड','रिप्लेसिंग'],
    stitch:['स्टिच','स्टिचेज़','स्टिच्ड','स्टिच्ड','स्टिचिंग'],
    oil:['ऑयल','ऑयल्स','ऑयल्ड','ऑयल्ड','ऑयलिंग'],
    smooth:['स्मूद','स्मूद्स','स्मूद्ड','स्मूद्ड','स्मूदिंग'],
    count:['काउंट','काउंट्स','काउंटेड','काउंटेड','काउंटिंग'],
    register:['रजिस्टर','रजिस्टर्स','रजिस्टर्ड','रजिस्टर्ड','रजिस्टरिंग']
  };

  // [cat, subjKey, v1, v1s, v2, v3, ving, objEn, objPronHi, objHi, objRom, hiRoot, hiRootRom, perfHi, perfRom, pastCop, signalFlag]
  // Note: hiRoot is the transitive verb stem without ending, e.g. 'लिख' / 'तैयार कर' / 'जाँच';
  // perfHi includes completed stem agreed cleanly with object (e.g. 'लिख लिया' / 'जाँच ली' / 'पूरा कर दिया'), pastCop is 'था' or 'थी'.
  const SCENARIOS = [
    // 1. Daily Use (5)
    ['Daily Use','I_m','write','writes','wrote','written','writing','daily gratitude notes','डेली ग्रैटिट्यूड नोट्स','दैनिक आभार नोट्स','dainik aabhaar notes','लिख','likh','लिख लिए','likh liye','थे','Daily Habit'],
    ['Daily Use','riya','prepare','prepares','prepared','prepared','preparing','warm lemon tea','वॉर्म लेमन टी','गुनगुनी नींबू चाय','gunguni neembu chai','बना','bana','बना ली','bana li','थी','Morning Routine'],
    ['Daily Use','we','clean','cleans','cleaned','cleaned','cleaning','our study desk','आवर स्टडी डेस्क','अपनी पढ़ाई की मेज़','apni padhaai ki mez','साफ़ कर','saaf kar','साफ़ कर दी','saaf kar di','थी','Home Tidy'],
    ['Daily Use','he','read','reads','read','read','reading','the morning newspaper','द मॉर्निंग न्यूज़पेपर','सुबह का अख़बार','subah ka akhbaar','पढ़','padh','पढ़ लिया','padh liya','था','Morning News'],
    ['Daily Use','they','plan','plans','planned','planned','planning','weekly household tasks','वीकली हाउसहोल्ड टास्क्स','साप्ताहिक घरेलू कार्य','saaptaahik gharelu kaarya','तय कर','tay kar','तय कर लिए','tay kar liye','थे','Week Plan'],

    // 2. Spices, Pulses & Cooking (5)
    ['Spices, Pulses & Cooking','she','roast','roasts','roasted','roasted','roasting','whole cumin seeds','होल क्यूमिन सीड्स','साबुत जीरा','saabut jeera','भून','bhoon','भून लिया','bhoon liya','था','Spice Prep'],
    ['Spices, Pulses & Cooking','I_m','soak','soaks','soaked','soaked','soaking','yellow toor dal','येलो तुअर दाल','पीली अरहर दाल','peeli arhar dal','भिगो','bhigo','भिगो दी','bhigo di','थी','Dal Prep'],
    ['Spices, Pulses & Cooking','we','grind','grinds','ground','ground','grinding','fresh coriander masala','फ़्रेश कॉरिएंडर मसाला','ताज़ा धनिया मसाला','taaza dhaniya masaala','पीस','pees','पीस लिया','pees liya','था','Masala Mix'],
    ['Spices, Pulses & Cooking','riya','store','stores','stored','stored','storing','roasted makhana cleanly','रोस्टेड मखाना','भुना हुआ मखाना','bhuna hua makhaana','रख','rakh','रख दिया','rakh diya','था','Pantry Care'],
    ['Spices, Pulses & Cooking','arav','measure','measures','measured','measured','measuring','black salt and amchoor','ब्लैक सॉल्ट ऐंड ऐमचूर','काला नमक और अमचूर','kaala namak aur amchoor','नाप','naap','नाप लिया','naap liya','था','Seasoning'],

    // 3. Shopping & Market (5)
    ['Shopping & Market','we','compare','compares','compared','compared','comparing','festival discount prices','फ़ेस्टिवल डिस्काउंट प्राइसेज़','त्योहार की छूट दरें','tyohaar ki chhoot darein','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Smart Buying'],
    ['Shopping & Market','she','check','checks','checked','checked','checking','the size chart carefully','द साइज़ चार्ट','माप तालिका','maap taalika','देख','dekh','देख ली','dekh li','थी','Size Verify'],
    ['Shopping & Market','arav','download','downloads','downloaded','downloaded','downloading','the GST tax invoice','द GST टैक्स इनवॉइस','जीएसटी कर बिल','GST kar bill','डाउनलोड कर','download kar','डाउनलोड कर लिया','download kar liya','था','Billing Proof'],
    ['Shopping & Market','they','return','returns','returned','returned','returning','a defective electric kettle','अ डिफ़ेक्टिव इलेक्ट्रिक केटल','ख़राब बिजली केतली','kharaab bijli ketli','लौटा','lauta','लौटा दी','lauta di','थी','Refund Claim'],
    ['Shopping & Market','I_m','apply','applies','applied','applied','applying','a verified promo code','अ वेरिफ़ाइड प्रोमो कोड','वैध छूट कोड','vaidh chhoot code','लगा','laga','लगा दिया','laga diya','था','Checkout Save'],

    // 4. Hospital & Medical (5)
    ['Hospital & Medical','he','book','books','booked','booked','booking','an evening clinic appointment','ऐन ईवनिंग क्लिनिक अपॉइंटमेंट','शाम का क्लिनिक अपॉइंटमेंट','shaam ka clinic appointment','बुक कर','book kar','बुक कर लिया','book kar liya','था','Doctor Visit'],
    ['Hospital & Medical','she','collect','collects','collected','collected','collecting','her digital blood report','हर डिजिटल ब्लड रिपोर्ट','अपनी डिजिटल रक्त रिपोर्ट','apni digital rakt report','ले','le','ले ली','le li','थी','Lab Report'],
    ['Hospital & Medical','I_m','check','checks','checked','checked','checking','the medicine expiry date','द मेडिसिन एक्सपायरी डेट','दवा की समाप्ति तिथि','dava ki samaapti tithi','जाँच','jaanch','जाँच ली','jaanch li','थी','Pharmacy Safety'],
    ['Hospital & Medical','we','follow','follows','followed','followed','following','the exact syrup dosage','द एग्ज़ैक्ट सिरप डोज़ेज','सिरप की सही खुराक','sirap ki sahi khuraak','अपना','apna','अपना ली','apna li','थी','Dosage Care'],
    ['Hospital & Medical','staff','sanitize','sanitizes','sanitized','sanitized','sanitizing','every hospital ward bed','एवरी हॉस्पिटल वॉर्ड बेड','अस्पताल का हर बिस्तर','aspataal ka har bistar','साफ़ कर','saaf kar','साफ़ कर दिया','saaf kar diya','था','Ward Hygiene'],

    // 5. Judiciary & Law (5)
    ['Judiciary & Law','team','draft','drafts','drafted','drafted','drafting','the sworn court affidavit','द स्वोर्न कोर्ट ऐफ़िडेविट','अदालती शपथ-पत्र','adaalati shapath-patra','तैयार कर','taiyaar kar','तैयार कर लिया','taiyaar kar liya','था','Legal Draft'],
    ['Judiciary & Law','arav','verify','verifies','verified','verified','verifying','notary attestation stamps','नोटरी अटेस्टेशन स्टैम्प्स','नोटरी सत्यापन मुहरें','notary satyaapan muharein','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Document Check'],
    ['Judiciary & Law','they','submit','submits','submitted','submitted','submitting','verified CCTV evidence','वेरिफ़ाइड CCTV एविडेंस','सत्यापित सीसीटीवी प्रमाण','satyaapit CCTV pramaan','जमा कर','jama kar','जमा कर दिया','jama kar diya','था','Court Filing'],
    ['Judiciary & Law','we','read','reads','read','read','reading','the High Court judgement','द हाई कोर्ट जजमेंट','उच्च न्यायालय का निर्णय','Uchch Nyaayaalaya ka nirnay','पढ़','padh','पढ़ लिया','padh liya','था','Law Review'],
    ['Judiciary & Law','riya','request','requests','requested','requested','requesting','a certified case copy','अ सर्टिफ़ाइड केस कॉपी','मुक़दमे की प्रमाणित प्रति','muqadme ki pramaanit prati','माँग','maang','माँग ली','maang li','थी','Court Registry'],

    // 6. Traveling & Transport (5)
    ['Traveling & Transport','I_m','pack','packs','packed','packed','packing','my waterproof travel backpack','माय वॉटरप्रूफ़ ट्रैवल बैकपैक','अपना वॉटरप्रूफ़ यात्रा बैग','apna waterproof yaatra bag','पैक कर','pack kar','पैक कर लिया','pack kar liya','था','Trip Packing'],
    ['Traveling & Transport','we','confirm','confirms','confirmed','confirmed','confirming','our return railway reservation','आवर रिटर्न रेलवे रेज़रवेशन','अपना वापसी रेल आरक्षण','apna waapsi rail aarakshan','पक्का कर','pakka kar','पक्का कर लिया','pakka kar liya','था','Train Ticket'],
    ['Traveling & Transport','she','download','downloads','downloaded','downloaded','downloading','the airport boarding pass','द एयरपोर्ट बोर्डिंग पास','हवाई अड्डे का बोर्डिंग पास','hawai adde ka boarding pass','डाउनलोड कर','download kar','डाउनलोड कर लिया','download kar liya','था','Flight Check'],
    ['Traveling & Transport','arav','check','checks','checked','checked','checking','local metro route maps','लोकल मेट्रो रूट मैप्स','स्थानीय मेट्रो मार्ग नक्शे','sthaaniya metro maarg nakshe','देख','dekh','देख लिए','dekh liye','थे','Navigation'],
    ['Traveling & Transport','they','hire','hires','hired','hired','hiring','a licensed tour guide','अ लाइसेंस्ड टूर गाइड','लाइसेंस प्राप्त टूर गाइड','license praapt tour guide','ले','le','ले लिया','le liya','था','Sightseeing'],

    // 7. Job Interview & Office (5)
    ['Job Interview & Office','riya','update','updates','updated','updated','updating','her concise project resume','हर कंसाइज़ प्रोजेक्ट रेज़्यूमे','अपना संक्षिप्त प्रोजेक्ट रेज़्यूमे','apna sankshipt project resume','अपडेट कर','update kar','अपडेट कर लिया','update kar liya','था','CV Prep'],
    ['Job Interview & Office','I_m','practise','practises','practised','practised','practising','common HR interview questions','कॉमन HR इंटरव्यू क्वेश्चन्स','सामान्य एचआर इंटरव्यू प्रश्न','saamaanya HR interview prashn','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Interview Drill'],
    ['Job Interview & Office','team','share','shares','shared','shared','sharing','clean meeting minutes online','क्लीन मीटिंग मिनट्स','बैठक का कार्य-विवरण','baithak ka kaarya-vivaran','साझा कर','saajha kar','साझा कर दिया','saajha kar diya','था','Team Sync'],
    ['Job Interview & Office','he','send','sends','sent','sent','sending','a polite follow-up email','अ पोलाइट फ़ॉलो-अप ईमेल','विनम्र अनुवर्ती ईमेल','vinamra anuvarti email','भेज','bhej','भेज दिया','bhej diya','था','Post Interview'],
    ['Job Interview & Office','staff','complete','completes','completed','completed','completing','weekly office onboarding','वीकली ऑफ़िस ऑनबोर्डिंग','साप्ताहिक कार्यालय ऑनबोर्डिंग','saaptaahik kaaryaalay onboarding','पूरा कर','poora kar','पूरा कर लिया','poora kar liya','था','HR Process'],

    // 8. Programming & Tech (5)
    ['Programming & Tech','arav','debug','debugs','debugged','debugged','debugging','the login API endpoint','द लॉगिन API एंडपॉइंट','लॉगिन एपीआई एंडपॉइंट','login API endpoint','डीबग कर','debug kar','डीबग कर लिया','debug kar liya','था','Backend Fix'],
    ['Programming & Tech','I_m','test','tests','tested','tested','testing','all mobile edge cases','ऑल मोबाइल एज केसेज़','सभी मोबाइल विशेष स्थितियाँ','sabhi mobile vishesh sthitiyaan','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','QA Check'],
    ['Programming & Tech','team','optimize','optimizes','optimized','optimized','optimizing','slow SQL search queries','स्लो SQL सर्च क्वेरीज़','धीमी SQL खोज क्वेरी','dheemi SQL khoj query','तेज़ कर','tez kar','तेज़ कर दी','tez kar di','थी','DB Speed'],
    ['Programming & Tech','riya','review','reviews','reviewed','reviewed','reviewing','every GitHub pull request','एवरी गिटहब पुल रिक्वेस्ट','हर गिटहब पुल रिक्वेस्ट','har GitHub pull request','समीक्षा कर','sameeksha kar','समीक्षा कर ली','sameeksha kar li','थी','Code Review'],
    ['Programming & Tech','we','clear','clears','cleared','cleared','clearing','stale browser cache files','स्टेल ब्राउज़र कैश फ़ाइल्स','पुरानी ब्राउज़र कैश फ़ाइलें','puraani browser cache filein','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Cache Clean'],

    // 9. Letter, Essay & Writing (5)
    ['Letter, Essay & Writing','I_m','draft','drafts','drafted','drafted','drafting','a formal leave application','अ फ़ॉर्मल लीव ऐप्लिकेशन','औपचारिक अवकाश पत्र','aupachaarik avkaash patra','लिख','likh','लिख लिया','likh liya','था','Formal Letter'],
    ['Letter, Essay & Writing','riya','outline','outlines','outlined','outlined','outlining','her descriptive monsoon essay','हर डिस्क्रिप्टिव मानसून एसे','अपना वर्णनात्मक मानसून निबंध','apna varnanaatmak monsoon nibandh','तैयार कर','taiyaar kar','तैयार कर लिया','taiyaar kar liya','था','Essay Plan'],
    ['Letter, Essay & Writing','kids','proofread','proofreads','proofread','proofread','proofreading','every topic paragraph cleanly','एवरी टॉपिक पैराग्राफ़','हर विषय अनुच्छेद','har vishay anuchchhed','प्रूफ़रीड कर','proofread kar','प्रूफ़रीड कर लिया','proofread kar liya','था','Edit Check'],
    ['Letter, Essay & Writing','she','enclose','encloses','enclosed','enclosed','enclosing','attested mark sheet copies','अटेस्टेड मार्क शीट कॉपीज़','सत्यापित अंकतालिका प्रतियाँ','satyaapit anktaalika pratiyaan','संलग्न कर','sanlagn kar','संलग्न कर दीं','sanlagn kar deen','थीं','Enclosure'],
    ['Letter, Essay & Writing','we','summarize','summarizes','summarized','summarized','summarizing','the long editorial article','द लॉन्ग एडिटोरियल आर्टिकल','लंबा संपादकीय लेख','lamba sampaadakiya lekh','संक्षेप कर','sankshep kar','संक्षेप कर दिया','sankshep kar diya','था','Précis Skill'],

    // 10. Family, School & Study (5)
    ['Family, School & Study','kids','revise','revises','revised','revised','revising','ten bilingual grammar flashcards','टेन बाइलिंगुअल ग्रामर फ़्लैशकार्ड्स','दस द्विभाषी व्याकरण फ़्लैशकार्ड','das dwibhaashi vyaakaran flashcards','दोहरा','dohra','दोहरा लिए','dohra liye','थे','SRS Review'],
    ['Family, School & Study','he','organize','organizes','organized','organized','organizing','all school science notebooks','ऑल स्कूल साइंस नोटबुक्स','सभी विज्ञान कॉपियाँ','sabhi vigyaan copyaan','सजा','saja','सजा लीं','saja leen','थीं','Study Tidy'],
    ['Family, School & Study','we','practise','practises','practised','practised','practising','English speaking aloud together','इंग्लिश स्पीकिंग अलाउड','अंग्रेज़ी बोलने का अभ्यास','Angrezi bolne ka abhyaas','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Fluency Drill'],
    ['Family, School & Study','riya','solve','solves','solved','solved','solving','grammar error correction exercises','ग्रामर एरर करेक्शन एक्सरसाइज़ेज़','व्याकरण त्रुटि सुधार अभ्यास','vyaakaran truti sudhaar abhyaas','हल कर','hal kar','हल कर लिया','hal kar liya','था','Exam Prep'],
    ['Family, School & Study','I_m','memorize','memorizes','memorized','memorized','memorizing','irregular V2 verb forms','इरेगुलर V2 वर्ब फ़ॉर्म्स','अनियमित V2 क्रिया रूप','aniyamit V2 kriya roop','याद कर','yaad kar','याद कर लिए','yaad kar liye','थे','Verb Mastery'],

    // 11. Police, Emergency & Safety (5)
    ['Police, Emergency & Safety','staff','inspect','inspects','inspected','inspected','inspecting','every building fire extinguisher','एवरी बिल्डिंग फ़ायर एक्सटिंग्विशर','हर इमारत का अग्निशमन यंत्र','har imaarat ka agnishaman yantra','जाँच','jaanch','जाँच लिया','jaanch liya','था','Fire Audit'],
    ['Police, Emergency & Safety','I_m','save','saves','saved','saved','saving','emergency 112 helpline numbers','इमरजेंसी 112 हेल्पलाइन नंबर्स','आपातकालीन 112 हेल्पलाइन नंबर','aapaatkaalin 112 helpline number','सहेज','sahej','सहेज लिए','sahej liye','थे','Quick Dial'],
    ['Police, Emergency & Safety','kids','practise','practises','practised','practised','practising','the earthquake evacuation drill','द अर्थक्वेक इवैक्युएशन ड्रिल','भूकंप निकासी अभ्यास','bhookamp nikaasi abhyaas','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Safety Drill'],
    ['Police, Emergency & Safety','we','refill','refills','refilled','refilled','refilling','our home first-aid box','आवर होम फ़र्स्ट-एड बॉक्स','घर का प्राथमिक उपचार डिब्बा','ghar ka praathmik upchaar dibba','भर','bhar','भर लिया','bhar liya','था','Medical Kit'],
    ['Police, Emergency & Safety','he','report','reports','reported','reported','reporting','suspicious fraud SMS alerts','सस्पिशियस फ़्रॉड SMS अलर्ट्स','संदिग्ध धोखाधड़ी संदेश','sandigdh dhokhadhadhi sandesh','रिपोर्ट कर','report kar','रिपोर्ट कर दिया','report kar diya','था','Cyber Safety'],

    // 12. Banking, Tax & Finance (5)
    ['Banking, Tax & Finance','arav','update','updates','updated','updated','updating','his savings bank passbook','हिज़ सेविंग्स बैंक पासबुक','अपनी बचत बैंक पासबुक','apni bachat bank passbook','अपडेट कर','update kar','अपडेट करा ली','update kara li','थी','Bank Entry'],
    ['Banking, Tax & Finance','riya','verify','verifies','verified','verified','verifying','the branch IFSC code','द ब्रांच IFSC कोड','शाखा का IFSC कोड','shaakha ka IFSC code','जाँच','jaanch','जाँच लिया','jaanch liya','था','NEFT Safe'],
    ['Banking, Tax & Finance','we','track','tracks','tracked','tracked','tracking','monthly household budget totals','मंथली हाउसहोल्ड बजट टोटल्स','मासिक घरेलू बजट लेखा','maasik gharelu budget lekha','मिला','mila','मिला लिया','mila liya','था','Budget Check'],
    ['Banking, Tax & Finance','he','calculate','calculates','calculated','calculated','calculating','quarterly GST tax returns','क्वार्टरली GST टैक्स रिटर्न्स','तिमाही जीएसटी कर विवरण','timaahi GST kar vivaran','गणना कर','ganana kar','गणना कर ली','ganana kar li','थी','Tax Filing'],
    ['Banking, Tax & Finance','I_m','renew','renews','renewed','renewed','renewing','my bank fixed deposit','माय बैंक फ़िक्स्ड डिपॉज़िट','अपनी बैंक सावधि जमा','apni bank saavadhi jama','नवीनीकृत कर','naveenikrit kar','नवीनीकृत कर दी','naveenikrit kar di','थी','FD Renewal'],

    // 13. Agriculture & Rural Life (5)
    ['Agriculture & Rural Life','they','clean','cleans','cleaned','cleaned','cleaning','village irrigation water canals','विलेज इरिगेशन वॉटर कैनाल्स','गाँव की सिंचाई नहरें','gaanv ki sinchaai naharein','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Canal Care'],
    ['Agriculture & Rural Life','he','install','installs','installed','installed','installing','solar drip sprinkler pipes','सोलर ड्रिप स्प्रिंकलर पाइप्स','सौर टपक सिंचाई पाइप','saur tapak sinchaai pipe','लगा','laga','लगा दिए','laga diye','थे','Water Save'],
    ['Agriculture & Rural Life','we','prepare','prepares','prepared','prepared','preparing','natural organic farm manure','नैचुरल ऑर्गेनिक फ़ार्म मैन्योर','प्राकृतिक जैविक खेत खाद','praakritik jaivik khet khaad','तैयार कर','taiyaar kar','तैयार कर ली','taiyaar kar li','थी','Soil Care'],
    ['Agriculture & Rural Life','staff','store','stores','stored','stored','storing','clean dried wheat sacks','क्लीन ड्राइड व्हीट सैक्स','साफ़ सूखे गेहूँ की बोरियाँ','saaf sookhe gehoon ki boriyaan','भंडारित कर','bhandaarit kar','भंडारित कर दीं','bhandaarit kar deen','थीं','Silo Safe'],
    ['Agriculture & Rural Life','riya','water','waters','watered','watered','watering','tender mango orchard saplings','टेंडर मैंगो ऑर्चर्ड सैप्लिंग्स','कोमल आम बाग़ के पौधे','komal aam baag ke paudhe','सींच','seench','सींच दिए','seench diye','थे','Orchard Care'],

    // 14. Science, Physics & Space (5)
    ['Science, Physics & Space','kids','adjust','adjusts','adjusted','adjusted','adjusting','the classroom microscope lens','द क्लासरूम माइक्रोस्कोप लेंस','कक्षा का सूक्ष्मदर्शी लेंस','kaksha ka sookshmadarshi lens','सेट कर','set kar','सेट कर लिया','set kar liya','था','Lab Setup'],
    ['Science, Physics & Space','we','observe','observes','observed','observed','observing','bright white light spectra','ब्राइट व्हाइट लाइट स्पेक्ट्रा','श्वेत प्रकाश का वर्णक्रम','shwet prakaash ka varnakram','देख','dekh','देख लिया','dekh liya','था','Optics Study'],
    ['Science, Physics & Space','team','record','records','recorded','recorded','recording','weather satellite telemetry logs','वेदर सैटेलाइट टेलीमेट्री लॉग्स','मौसम उपग्रह संकेत रिकॉर्ड','mausam upgrah sanket record','दर्ज कर','darj kar','दर्ज कर लिया','darj kar liya','था','Space Data'],
    ['Science, Physics & Space','arav','measure','measures','measured','measured','measuring','sliding surface friction forces','स्लाइडिंग सर्फ़ेस फ़्रिक्शन फ़ोर्सेज़','सतह घर्षण बल मान','satah gharshan bal maan','नाप','naap','नाप लिया','naap liya','था','Physics Lab'],
    ['Science, Physics & Space','she','verify','verifies','verified','verified','verifying','her chemistry evaporation results','हर केमिस्ट्री इवैपोरेशन रिज़ल्ट्स','रसायन वाष्पीकरण परिणाम','rasaayan vaashpikaran parinaam','सत्यापित कर','satyaapit kar','सत्यापित कर लिए','satyaapit kar liye','थे','Hypothesis'],

    // 15. Festivals, Culture & Traditions (5)
    ['Festivals, Culture & Traditions','we','hang','hangs','hung','hung','hanging','fresh marigold flower garlands','फ़्रेश मैरीगोल्ड फ़्लावर गार्लैंड्स','ताज़े गेंदे की मालाएँ','taaze gende ki maalaayein','सजा','saja','सजा दीं','saja deen','थीं','Decor'],
    ['Festivals, Culture & Traditions','they','light','lights','lit','lit','lighting','eco-friendly clay balcony lanterns','इको-फ़्रेंडली क्ले बालकनी लैंटर्न्स','पर्यावरण-अनुकूल मिट्टी की कंदीलें','paryaavaran-anukool mitti ki kandeelen','जला','jala','जला दीं','jala deen','थीं','Festival Glow'],
    ['Festivals, Culture & Traditions','riya','learn','learns','learned','learned','learning','traditional Rajasthani folk steps','ट्रैडिशनल राजस्थानी फ़ोक स्टेप्स','पारंपरिक राजस्थानी लोक नृत्य','paaramparik Raajasthaani lok nritya','सीख','seekh','सीख लिया','seekh liya','था','Folk Art'],
    ['Festivals, Culture & Traditions','I_m','buy','buys','bought','bought','buying','handmade village pottery gifts','हैंडमेड विलेज पॉटरी गिफ़्ट्स','हस्तनिर्मित ग्रामीण मिट्टी उपहार','hastanirmit graameen mitti upahaar','खरीद','khareed','खरीद लिए','khareed liye','थे','Artisan Support'],
    ['Festivals, Culture & Traditions','kids','greet','greets','greeted','greeted','greeting','visiting neighbours with warmth','विज़िटिंग नेबर्स विद वॉर्मथ','पड़ोसी मेहमानों का आदर','padosi mehmaanon ka aadar','सत्कार कर','satkaar kar','सत्कार कर दिया','satkaar kar diya','था','Hospitality'],

    // 16. Social Media & Cyber Safety (5)
    ['Social Media & Cyber Safety','I_m','enable','enables','enabled','enabled','enabling','two-factor login security alerts','टू-फ़ैक्टर लॉगिन सिक्योरिटी अलर्ट्स','दो-चरणीय सुरक्षा अलर्ट','do-charaniya suraksha alert','चालू कर','chaalu kar','चालू कर दिया','chaalu kar diya','था','Account Safe'],
    ['Social Media & Cyber Safety','she','check','checks','checked','checked','checking','her social privacy settings','हर सोशल प्राइवेसी सेटिंग्स','अपनी गोपनीयता सेटिंग्स','apni gopaniyata settings','जाँच','jaanch','जाँच लीं','jaanch leen','थीं','Privacy Care'],
    ['Social Media & Cyber Safety','we','fact-check','fact-checks','fact-checked','fact-checked','fact-checking','dramatic viral news forwards','ड्रमैटिक वायरल न्यूज़ फ़ॉरवर्ड्स','चौंकाने वाले वायरल संदेश','chaunkaane waale viral sandesh','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Truth Check'],
    ['Social Media & Cyber Safety','arav','save','saves','saved','saved','saving','important payment confirmation screenshots','इम्पॉर्टेंट पेमेंट कन्फ़र्मेशन स्क्रीनशॉट्स','ज़रूरी भुगतान स्क्रीनशॉट','zaroori bhugtaan screenshot','सहेज','sahej','सहेज लिए','sahej liye','थे','Digital Proof'],
    ['Social Media & Cyber Safety','they','schedule','schedules','scheduled','scheduled','scheduling','automatic encrypted cloud backups','ऑटोमैटिक एन्क्रिप्टेड क्लाउड बैकअप्स','स्वचालित एन्क्रिप्टेड क्लाउड बैकअप','swachaalit encrypted cloud backup','नियोजित कर','niyojit kar','नियोजित कर दिया','niyojit kar diya','था','Cloud Safety'],

    // 17. Hotel, Dining & Hospitality (5)
    ['Hotel, Dining & Hospitality','staff','arrange','arranges','arranged','arranged','arranging','the morning breakfast buffet','द मॉर्निंग ब्रेकफ़ास्ट बुफ़े','सुबह का नाश्ता बुफ़े','subah ka naashta buffet','सजा','saja','सजा दिया','saja diya','था','Buffet Setup'],
    ['Hotel, Dining & Hospitality','we','request','requests','requested','requested','requesting','mildly spiced vegetable soup','माइल्डली स्पाइस्ड वेजिटेबल सूप','कम तीखा सब्ज़ी सूप','kam teekha sabzi soup','मँगवा','mangva','मँगवा लिया','mangva liya','था','Order Preference'],
    ['Hotel, Dining & Hospitality','he','reserve','reserves','reserved','reserved','reserving','a quiet garden suite','अ क्वाइट गार्डन स्वीट','शांत बगीचा कक्ष','shaant bageecha kaksh','बुक कर','book kar','बुक कर लिया','book kar liya','था','Hotel Stay'],
    ['Hotel, Dining & Hospitality','riya','thank','thanks','thanked','thanked','thanking','helpful front-desk staff members','हेल्पफ़ुल फ़्रंट-डेस्क स्टाफ़ मेम्बर्स','मददगार स्वागत कर्मियों','madadgaar swaagat karmiyon','धन्यवाद दे','dhanyavaad de','धन्यवाद दे दिया','dhanyavaad de diya','था','Politeness'],
    ['Hotel, Dining & Hospitality','I_m','collect','collects','collected','collected','collecting','our extra room keycard','आवर एक्स्ट्रा रूम कीकार्ड','अतिरिक्त कमरा की-कार्ड','atirikt kamra keycard','ले','le','ले लिया','le liya','था','Desk Check-in'],

    // 18. Driving, Traffic & Road Rules (5)
    ['Driving, Traffic & Road Rules','he','check','checks','checked','checked','checking','both rearview side mirrors','बोथ रियरव्यू साइड मिरर्स','दोनों साइड शीशे','donon side sheeshe','देख','dekh','देख लिए','dekh liye','थे','Mirror Check'],
    ['Driving, Traffic & Road Rules','we','obey','obeys','obeyed','obeyed','obeying','the residential speed limit','द रेज़िडेंशियल स्पीड लिमिट','आवासीय गति सीमा नियम','aavaasiya gati seema niyam','पालन कर','paalan kar','पालन कर लिया','paalan kar liya','था','Road Safety'],
    ['Driving, Traffic & Road Rules','she','carry','carries','carried','carried','carrying','her digital driving licence','हर डिजिटल ड्राइविंग लाइसेंस','अपना डिजिटल ड्राइविंग लाइसेंस','apna digital driving licence','साथ रख','saath rakh','साथ रख लिया','saath rakh liya','था','Docs Ready'],
    ['Driving, Traffic & Road Rules','arav','clean','cleans','cleaned','cleaned','cleaning','both yellow fog lamps','बोथ येलो फ़ॉग लैम्प्स','दोनों पीली कोहरा बत्तियाँ','donon peeli kohra battiyaan','साफ़ कर','saaf kar','साफ़ कर दीं','saaf kar deen','थीं','Winter Drive'],
    ['Driving, Traffic & Road Rules','they','report','reports','reported','reported','reporting','deep monsoon road potholes','डीप मानसून रोड पॉटहोल्स','सड़क के गहरे गड्ढे','sadak ke gahre gaddhe','सूचित कर','soochit kar','सूचित कर दिया','soochit kar diya','था','Civic Alert'],

    // 19. Sports, Fitness & Yoga (5)
    ['Sports, Fitness & Yoga','we','practise','practises','practised','practised','practising','five-minute morning Surya Namaskar','फ़ाइव-मिनट मॉर्निंग सूर्य नमस्कार','सुबह पाँच मिनट सूर्य नमस्कार','subah paanch minute Surya Namaskar','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Morning Yoga'],
    ['Sports, Fitness & Yoga','riya','do','does','did','done','doing','gentle pre-run warm-up stretches','जेंटल प्री-रन वॉर्म-अप स्ट्रेचेस','दौड़ से पहले हल्की स्ट्रेचिंग','daud se pahle halki stretching','कर','kar','कर ली','kar li','थी','Warm-Up'],
    ['Sports, Fitness & Yoga','I_m','track','tracks','tracked','tracked','tracking','my daily hydration glasses','माय डेली हाइड्रेशन ग्लासेज़','दैनिक जल सेवन गिलास','dainik jal sevan gilaas','गिन','gin','गिन लिए','gin liye','थे','Health Habit'],
    ['Sports, Fitness & Yoga','arav','improve','improves','improved','improved','improving','his upright desk posture','हिज़ अपराइट डेस्क पॉश्चर','अपनी सीधी बैठने की मुद्रा','apni seedhi baithne ki mudra','सुधार','sudhaar','सुधार ली','sudhaar li','थी','Spine Care'],
    ['Sports, Fitness & Yoga','kids','cheer','cheers','cheered','cheered','cheering','every school relay team','एवरी स्कूल रिले टीम','हर स्कूल रिले टीम','har school relay team','उत्साहित कर','utsaahit kar','उत्साहित कर दिया','utsaahit kar diya','था','Sportsmanship'],

    // 20. Mathematics & Economics (5)
    ['Mathematics & Economics','she','solve','solves','solved','solved','solving','two quadratic math equations','टू क्वाड्रैटिक मैथ इक्वेशन्स','दो द्विघात गणित समीकरण','do dwighaat ganit sameekaran','हल कर','hal kar','हल कर लिए','hal kar liye','थे','Algebra Drill'],
    ['Mathematics & Economics','we','calculate','calculates','calculated','calculated','calculating','exact percentage discount amounts','एग्ज़ैक्ट परसेंटेज डिस्काउंट अमाउंट्स','सटीक प्रतिशत छूट राशि','sateek pratishat chhoot raashi','निकाल','nikaal','निकाल ली','nikaal li','थी','Smart Math'],
    ['Mathematics & Economics','arav','measure','measures','measured','measured','measuring','the courtyard boundary perimeter','द कोर्टयार्ड बाउंड्री पेरिमीटर','आँगन की बाहरी परिमाप','aangan ki baahari parimaap','नाप','naap','नाप ली','naap li','थी','Geometry'],
    ['Mathematics & Economics','team','study','studies','studied','studied','studying','regional rural supply charts','रीजनल रूरल सप्लाई चार्ट्स','ग्रामीण आपूर्ति आँकड़े','graameen aapoorti aankade','अध्ययन कर','adhyayan kar','अध्ययन कर लिया','adhyayan kar liya','था','Economics'],
    ['Mathematics & Economics','I_m','check','checks','checked','checked','checking','simple probability fraction sums','सिम्पल प्रॉबबिलिटी फ़्रैक्शन सम्स','सरल प्रायिकता भिन्न प्रश्न','saral praayikta bhinn prashn','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Math Review'],

    // 21. Real Estate, Renting & Housing (5)
    ['Real Estate, Renting & Housing','we','inspect','inspects','inspected','inspected','inspecting','flat sunlight and ventilation','फ़्लैट सनलाइट ऐंड वेंटिलेशन','फ़्लैट की धूप व हवा','flat ki dhoop wa hava','जाँच','jaanch','जाँच ली','jaanch li','थी','House Hunt'],
    ['Real Estate, Renting & Housing','I_m','note','notes','noted','noted','noting','the initial electricity reading','द इनिशियल इलेक्ट्रिसिटी रीडिंग','शुरुआती बिजली मीटर रीडिंग','shuruaati bijli meter reading','नोट कर','note kar','नोट कर ली','note kar li','थी','Move-in Step'],
    ['Real Estate, Renting & Housing','he','read','reads','read','read','reading','the eleven-month rental lease','द इलेवन-मंथ रेंटल लीज़','ग्यारह माह किराया अनुबंध','gyaarah maah kiraaya anubandh','पढ़','padh','पढ़ लिया','padh liya','था','Lease Check'],
    ['Real Estate, Renting & Housing','staff','complete','completes','completed','completed','completing','monsoon terrace roof waterproofing','मानसून टेरेस रूफ़ वॉटरप्रूफ़िंग','छत की वॉटरप्रूफ़िंग','chhat ki waterproofing','पूरी कर','poori kar','पूरी कर दी','poori kar di','थी','Home Repair'],
    ['Real Estate, Renting & Housing','riya','save','saves','saved','saved','saving','signed deposit payment receipts','साइन्ड डिपॉज़िट पेमेंट रिसीट्स','हस्ताक्षरित जमा रसीदें','hastaaksharit jama raseedein','सँभाल','sambhaal','सँभाल लीं','sambhaal leen','थीं','Rent Proof'],

    // 22. Environment, Climate & Recycling (5)
    ['Environment, Climate & Recycling','we','segregate','segregates','segregated','segregated','segregating','dry and wet waste','ड्राई ऐंड वेट वेस्ट','सूखा और गीला कचरा','sookha aur geela kachra','अलग कर','alag kar','अलग कर दिया','alag kar diya','था','Clean Home'],
    ['Environment, Climate & Recycling','riya','carry','carries','carried','carried','carrying','reusable cotton shopping totes','रीयूज़ेबल कॉटन शॉपिंग टोट्स','पुनः प्रयोज्य सूती थैले','punah upyogi sooti thaile','उपयोग कर','upyog kar','उपयोग कर लिए','upyog kar liye','थे','Zero Plastic'],
    ['Environment, Climate & Recycling','kids','plant','plants','planted','planted','planting','native green neem saplings','नेटिव ग्रीन नीम सैप्लिंग्स','देसी हरे नीम पौधे','desi hare neem paudhe','लगा','laga','लगा दिए','laga diye','थे','Green Drive'],
    ['Environment, Climate & Recycling','he','compost','composts','composted','composted','composting','kitchen vegetable fruit peels','किचन वेजिटेबल फ़्रूट पील्स','रसोई के सब्ज़ी छिलके','rasoi ke sabzi chhilke','खाद बना','khaad bana','खाद बना दी','khaad bana di','थी','Eco Garden'],
    ['Environment, Climate & Recycling','they','drop','drops','dropped','dropped','dropping','old batteries into e-waste','ओल्ड बैटरिज़ इनटू ई-वेस्ट','पुरानी बैटरियाँ ई-वेस्ट में','puraani battery e-waste mein','डाल','daal','डाल दीं','daal deen','थीं','Safe Recycle'],

    // 23. Psychology, Habits & Self-Growth (5)
    ['Psychology, Habits & Self-Growth','I_m','finish','finishes','finished','finished','finishing','a deep focus study block','अ डीप फ़ोकस स्टडी ब्लॉक','एकाग्र अध्ययन सत्र','ekaagra adhyayan satra','पूरा कर','poora kar','पूरा कर लिया','poora kar liya','था','Deep Work'],
    ['Psychology, Habits & Self-Growth','she','keep','keeps','kept','kept','keeping','a nightly gratitude journal','अ नाइटली ग्रैटिट्यूड जर्नल','रात्रि आभार डायरी','raatri aabhaar diary','लिख','likh','लिख ली','likh li','थी','Calm Mind'],
    ['Psychology, Habits & Self-Growth','we','practise','practises','practised','practised','practising','polite calm workplace assertiveness','पोलाइट काम वर्कप्लेस असर्टिवनेस','विनम्र पर स्पष्ट संवाद','vinamra par spasht samvaad','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Soft Skill'],
    ['Psychology, Habits & Self-Growth','arav','plan','plans','planned','planned','planning','his weekly Sunday reflection','हिज़ वीकली संडे रिफ़्लेक्शन','अपनी रविवार आत्म-समीक्षा','apni ravivaar aatm-sameeksha','तैयार कर','taiyaar kar','तैयार कर ली','taiyaar kar li','थी','Self Review'],
    ['Psychology, Habits & Self-Growth','they','beat','beats','beat','beaten','beating','morning procrastination with lists','मॉर्निंग प्रोक्रैस्टिनेशन विद लिस्ट्स','सुबह की टालमटोल','subah ki taalmatol','हरा','hara','हरा दी','hara di','थी','Action Bias'],

    // 24. Journalism, News & Public Speaking (5)
    ['Journalism, News & Public Speaking','riya','read','reads','read','read','reading','one English newspaper editorial','वन इंग्लिश न्यूज़पेपर एडिटोरियल','एक अंग्रेज़ी संपादकीय','ek Angrezi sampaadakiya','पढ़','padh','पढ़ लिया','padh liya','था','Daily Editorial'],
    ['Journalism, News & Public Speaking','he','rehearse','rehearses','rehearsed','rehearsed','rehearsing','calm podium voice modulation','काम पोडियम वॉइस मॉड्युलेशन','मंच स्वर उतार-चढ़ाव','manch swar utaar-chadhaav','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Speech Prep'],
    ['Journalism, News & Public Speaking','team','verify','verifies','verified','verified','verifying','eyewitness news quotes carefully','आईविटनेस न्यूज़ क्वोट्स','प्रत्यक्षदर्शी समाचार कथन','pratyakshadarshi samaachaar kathan','जाँच','jaanch','जाँच लिए','jaanch liye','थे','Fact Check'],
    ['Journalism, News & Public Speaking','we','listen','listens','listened','listened','listening','to morning news bulletins','टू मॉर्निंग न्यूज़ बुलेटिन्स','सुबह का समाचार बुलेटिन','subah ka samaachaar bulletin','सुन','sun','सुन लिया','sun liya','था','News Habit'],
    ['Journalism, News & Public Speaking','she','prepare','prepares','prepared','prepared','preparing','a calm debate rebuttal','अ काम डिबेट रिबटल','शालीन वाद-विवाद उत्तर','shaaleen vaad-vivaad uttar','तैयार कर','taiyaar kar','तैयार कर लिया','taiyaar kar liya','था','Stage Skill'],

    // 25. History, Civics & Constitution (5)
    ['History, Civics & Constitution','kids','revise','revises','revised','revised','revising','six constitutional Fundamental Rights','सिक्स कॉन्स्टिट्यूशनल फ़ंडामेंटल राइट्स','छह संवैधानिक मौलिक अधिकार','chhah samvaidhaanik maulik adhikaar','दोहरा','dohra','दोहरा लिए','dohra liye','थे','Civics Study'],
    ['History, Civics & Constitution','we','visit','visits','visited','visited','visiting','the city archaeological museum','द सिटी आर्कियोलॉजिकल म्यूज़ियम','शहर का पुरातत्व संग्रहालय','shahar ka puraatatva sangrahaalay','देख','dekh','देख लिया','dekh liya','था','Heritage Visit'],
    ['History, Civics & Constitution','I_m','check','checks','checked','checked','checking','my voter electoral roll','माय वोटर इलेक्टोरल रोल','अपनी मतदाता सूची प्रविष्टि','apni matdaata soochi pravishti','जाँच','jaanch','जाँच ली','jaanch li','थी','Civic Duty'],
    ['History, Civics & Constitution','she','read','reads','read','read','reading','the Constitution Preamble carefully','द कॉन्स्टिट्यूशन प्रिएम्बल','संविधान की प्रस्तावना','Samvidhaan ki Prastaavana','पढ़','padh','पढ़ ली','padh li','थी','Preamble'],
    ['History, Civics & Constitution','they','preserve','preserves','preserved','preserved','preserving','ancient palm-leaf library manuscripts','एन्शेंट पाम-लीफ़ लाइब्रेरी मैन्युस्क्रिप्ट्स','प्राचीन ताड़पत्र पांडुलिपियाँ','praacheen taadpatra paandulipiyaan','सँजो','sanjo','सँजो लीं','sanjo leen','थीं','Archive Care'],

    // 26. Photography, Video & Design (5)
    ['Photography, Video & Design','arav','adjust','adjusts','adjusted','adjusted','adjusting','soft natural window lighting','सॉफ़्ट नैचुरल विंडो लाइटिंग','खिड़की की प्राकृतिक रोशनी','khidki ki praakritik roshni','सेट कर','set kar','सेट कर ली','set kar li','थी','Call Light'],
    ['Photography, Video & Design','I_m','mount','mounts','mounted','mounted','mounting','the camera on tripod','द कैमरा ऑन ट्राइपॉड','कैमरा ट्राइपॉड पर','camera tripod par','लगा','laga','लगा दिया','laga diya','था','Steady Shot'],
    ['Photography, Video & Design','she','export','exports','exported','exported','exporting','high-contrast vector SVG diagrams','हाई-कॉन्ट्रास्ट वेक्टर SVG डायग्राम्स','उच्च-कॉन्ट्रास्ट वेक्टर SVG आरेख','uchch-contrast vector SVG aarekh','निर्यात कर','niryaat kar','निर्यात कर लिए','niryaat kar liye','थे','Design Export'],
    ['Photography, Video & Design','we','sketch','sketches','sketched','sketched','sketching','a crisp lesson storyboard','अ क्रिस्प लेसन स्टोरीबोर्ड','स्पष्ट पाठ स्टोरीबोर्ड','spasht paath storyboard','बना','bana','बना लिया','bana liya','था','Video Plan'],
    ['Photography, Video & Design','he','crop','crops','cropped','cropped','cropping','scanned notebook page borders','स्कैन्ड नोटबुक पेज बॉर्डर्स','स्कैन किए पृष्ठ किनारे','scan kiye prishth kinaare','काट','kaat','काट दिए','kaat diye','थे','Clean Scan'],

    // 27. Home Repairs, Tailoring & Crafts (5)
    ['Home Repairs, Tailoring & Crafts','he','replace','replaces','replaced','replaced','replacing','the dripping tap washer','द ड्रिपिंग टैप वॉशर','टपकते नल का वॉशर','tapakte nal ka washer','बदल','badal','बदल दिया','badal diya','था','Tap Repair'],
    ['Home Repairs, Tailoring & Crafts','she','stitch','stitches','stitched','stitched','stitching','uniform trouser bottom hemming','यूनिफ़ॉर्म ट्राउज़र बॉटम हेमिंग','यूनिफ़ॉर्म पैंट की हेमिंग','uniform pant ki hemming','सिल','sil','सिल दी','sil di','थी','Tailoring'],
    ['Home Repairs, Tailoring & Crafts','I_m','check','checks','checked','checked','checking','the main MCB breaker','द मेन MCB ब्रेकर','मुख्य बिजली MCB स्विच','mukhya bijli MCB switch','जाँच','jaanch','जाँच लिया','jaanch liya','था','Power Safety'],
    ['Home Repairs, Tailoring & Crafts','we','oil','oils','oiled','oiled','oiling','squeaking balcony door hinges','स्क्वीकिंग बालकनी डोर हिंजेज़','चरमराते दरवाज़े के कब्ज़े','charamaraate darvaaze ke kabze','चिकना कर','chikna kar','चिकना कर दिए','chikna kar diye','थे','Door Care'],
    ['Home Repairs, Tailoring & Crafts','arav','smooth','smooths','smoothed','smoothed','smoothing','the teak chair with sandpaper','द टीक चेयर विद सैंडपेपर','सागौन कुर्सी को रेगमाल से','saagaun kursi ko regmaal se','चिकना कर','chikna kar','चिकना कर दिया','chikna kar diya','था','Wood Polish'],

    // 28. Parenting, Childcare & Elder Care (5)
    ['Parenting, Childcare & Elder Care','she','pack','packs','packed','packed','packing','a nutritious balanced tiffin','अ न्यूट्रिशस बैलेंस्ड टिफ़िन','पौष्टिक संतुलित टिफ़िन','paushtik santulit tiffin','पैक कर','pack kar','पैक कर दिया','pack kar diya','था','Kids Tiffin'],
    ['Parenting, Childcare & Elder Care','we','read','reads','read','read','reading','calm bilingual bedtime stories','काम बाइलिंगुअल बेडटाइम स्टोरीज़','शांत द्विभाषी कहानियाँ','shaant dwibhaashi kahaaniyaan','पढ़','padh','पढ़ लीं','padh leen','थीं','Bedtime Bond'],
    ['Parenting, Childcare & Elder Care','I_m','refill','refills','refilled','refilled','refilling','grandmother’s weekly pill organizer','ग्रैंडमदर्स वीकली पिल ऑर्गनाइज़र','दादी का साप्ताहिक दवा डिब्बा','daadi ka saaptaahik dava dibba','भर','bhar','भर दिया','bhar diya','था','Elder Care'],
    ['Parenting, Childcare & Elder Care','arav','update','updates','updated','updated','updating','the child vaccination card','द चाइल्ड वैक्सीनेशन कार्ड','बच्चे का टीकाकरण कार्ड','bachche ka teekaakaran card','अपडेट कर','update kar','अपडेट कर लिया','update kar liya','था','Clinic Record'],
    ['Parenting, Childcare & Elder Care','they','share','shares','shared','shared','sharing','screen-free family evening walks','स्क्रीन-फ़्री फ़ैमिली ईवनिंग वॉक्स','फ़ोन-मुक्त शाम की पारिवारिक सैर','phone-mukt shaam ki paarivaarik sair','साझा कर','saajha kar','साझा कर ली','saajha kar li','थी','Quality Time'],

    // 29. Business, Startups & Marketing (5)
    ['Business, Startups & Marketing','team','test','tests','tested','tested','testing','their working app prototype','देयर वर्किंग ऐप प्रोटोटाइप','अपना कार्यशील ऐप नमूना','apna kaaryasheel app namoona','जाँच','jaanch','जाँच लिया','jaanch liya','था','User Pilot'],
    ['Business, Startups & Marketing','riya','update','updates','updated','updated','updating','our startup pitch deck','आवर स्टार्टअप पिच डेक','हमारी स्टार्टअप प्रस्तुति','hamaari startup prastuti','अपडेट कर','update kar','अपडेट कर ली','update kar li','थी','Pitch Ready'],
    ['Business, Startups & Marketing','we','count','counts','counted','counted','counting','weekly warehouse shop inventory','वीकली वेयरहाउस शॉप इन्वेंटरी','साप्ताहिक गोदाम स्टॉक','saaptaahik godown stock','गिन','gin','गिन लिया','gin liya','था','Stock Count'],
    ['Business, Startups & Marketing','he','register','registers','registered','registered','registering','the new brand trademark','द न्यू ब्रांड ट्रेडमार्क','नया ब्रांड ट्रेडमार्क','naya brand trademark','पंजीकृत कर','panjeekrit kar','पंजीकृत करा लिया','panjeekrit kara liya','था','Brand Lock'],
    ['Business, Startups & Marketing','staff','track','tracks','tracked','tracked','tracking','monthly supplier cash flow','मंथली सप्लायर कैश फ़्लो','मासिक आपूर्तिकर्ता नकदी प्रवाह','maasik aapoortikarta nakadi pravaah','देख','dekh','देख लिया','dekh liya','था','Cash Control'],

    // 30. Books, Theatre & Fine Arts (5)
    ['Books, Theatre & Fine Arts','I_m','read','reads','read','read','reading','the author’s opening preface','द ऑथर्स ओपनिंग प्रीफ़ेस','लेखक का आरंभिक आमुख','lekhak ka aarambhik aamukh','पढ़','padh','पढ़ लिया','padh liya','था','Book Start'],
    ['Books, Theatre & Fine Arts','kids','rehearse','rehearses','rehearsed','rehearsed','rehearsing','their bilingual stage play','देयर बाइलिंगुअल स्टेज प्ले','अपना द्विभाषी मंच नाटक','apna dwibhaashi manch naatak','अभ्यास कर','abhyaas kar','अभ्यास कर लिया','abhyaas kar liya','था','Stage Prep'],
    ['Books, Theatre & Fine Arts','riya','sketch','sketches','sketched','sketched','sketching','mountain landscapes on canvas','माउंटेन लैंडस्केप्स ऑन कैनवस','कैनवस पर पहाड़ी दृश्य','canvas par pahaadi drishya','बना','bana','बना लिया','bana liya','था','Fine Art'],
    ['Books, Theatre & Fine Arts','we','visit','visits','visited','visited','visiting','the annual city book fair','द ऐनुअल सिटी बुक फ़ेयर','वार्षिक शहर पुस्तक मेला','vaarshik shahar pustak mela','देख','dekh','देख लिया','dekh liya','था','Book Lovers'],
    ['Books, Theatre & Fine Arts','she','practise','practises','practised','practised','practising','calm morning brush calligraphy','काम मॉर्निंग ब्रश कैलीग्राफ़ी','प्रातः ब्रश सुलेखन कला','praatah brush sulekhan kala','अभ्यास कर','abhyaas kar','अभ्यास कर ली','abhyaas kar li','थी','Calligraphy']
  ];

  // Clean Hindi finite auxiliary endings matching gender & number
  function hiHabEnd(s) {
    if (s.isI) return 'ता हूँ';
    if (s.num === 'pl') return 'ते हैं';
    return s.g === 'f' ? 'ती है' : 'ता है';
  }
  function hiHabRom(s) {
    if (s.isI) return 'ta hoon';
    if (s.num === 'pl') return 'te hain';
    return s.g === 'f' ? 'ti hai' : 'ta hai';
  }
  function hiContPres(s) {
    if (s.isI) return 'रहा हूँ';
    if (s.num === 'pl') return 'रहे हैं';
    return s.g === 'f' ? 'रही है' : 'रहा है';
  }
  function hiContPresRom(s) {
    if (s.isI) return 'raha hoon';
    if (s.num === 'pl') return 'rahe hain';
    return s.g === 'f' ? 'rahi hai' : 'raha hai';
  }
  function hiContPast(s) {
    if (s.num === 'pl') return 'रहे थे';
    return s.g === 'f' ? 'रही थी' : 'रहा था';
  }
  function hiContPastRom(s) {
    if (s.num === 'pl') return 'rahe the';
    return s.g === 'f' ? 'rahi thi' : 'raha tha';
  }
  function hiFutInd(s) {
    if (s.isI) return 'ऊँगा';
    if (s.num === 'pl') return 'एँगे';
    return s.g === 'f' ? 'एगी' : 'एगा';
  }
  function hiFutIndRom(s) {
    if (s.isI) return 'unga';
    if (s.num === 'pl') return 'enge';
    return s.g === 'f' ? 'egi' : 'ega';
  }
  function hiFutCont(s) {
    if (s.isI) return 'रहा होऊँगा';
    if (s.num === 'pl') return 'रहे होंगे';
    return s.g === 'f' ? 'रही होगी' : 'रहा होगा';
  }
  function hiFutContRom(s) {
    if (s.isI) return 'raha hoonga';
    if (s.num === 'pl') return 'rahe honge';
    return s.g === 'f' ? 'rahi hogi' : 'raha hoga';
  }
  function hiFutPerf(s) {
    if (s.isI) return 'चुका होऊँगा';
    if (s.num === 'pl') return 'चुके होंगे';
    return s.g === 'f' ? 'चुकी होगी' : 'चुका होगा';
  }
  function hiFutPerfRom(s) {
    if (s.isI) return 'chuka hoonga';
    if (s.num === 'pl') return 'chuke honge';
    return s.g === 'f' ? 'chuki hogi' : 'chuka hoga';
  }

  // Clean Stem helper for Hindi Future Indefinite (consonant & vowel stems)
  function futureStemHi(stem, s) {
    if (/[ाो]$/.test(stem)) {
      if (s.isI) return stem + 'ऊँगा';
      if (s.num === 'pl') return stem + 'एँगे';
      return s.g === 'f' ? stem + 'एगी' : stem + 'एगा';
    }
    if (/े$/.test(stem)) {
      const stripped = stem.slice(0, -1);
      if (s.isI) return stripped + 'ूँगा';
      if (s.num === 'pl') return stripped + 'ेंगे';
      return s.g === 'f' ? stripped + 'ेगी' : stripped + 'ेगा';
    }
    if (s.isI) return stem + 'ूँगा';
    if (s.num === 'pl') return stem + 'ेंगे';
    return s.g === 'f' ? stem + 'ेगी' : stem + 'ेगा';
  }
  function futureStemRom(rom, s) {
    if (/[aeo]$/.test(rom) && /(le|de)$/.test(rom)) {
      const st = rom.slice(0, -1);
      if (s.isI) return st + 'oonga';
      if (s.num === 'pl') return st + 'enge';
      return s.g === 'f' ? st + 'egi' : st + 'ega';
    }
    if (/[ao]$/.test(rom)) {
      if (s.isI) return rom + 'onga';
      if (s.num === 'pl') return rom + 'enge';
      return s.g === 'f' ? rom + 'egi' : rom + 'ega';
    }
    if (s.isI) return rom + 'oonga';
    if (s.num === 'pl') return rom + 'enge';
    return s.g === 'f' ? rom + 'egi' : rom + 'ega';
  }

  // Build 12 sentences per scenario cycling Affirmative (+), Negative (-), and Interrogative (?) naturally
  let counter = bank.sentences.length;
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

  SCENARIOS.forEach((sc, scIdx) => {
    const [cat, subjKey, v1, v1s, v2, v3, ving, objEn, objPronHi, objHi, objRom, hiRoot, hiRootRom, perfHi, perfRom, pastCop, signal] = sc;
    const s = SUBJS[subjKey];
    const objLow = objEn;
    const enSub = s.en;
    const doAux = s.plural ? 'do' : 'does';
    const DoAux = s.plural ? 'Do' : 'Does';
    const bePres = s.isI ? 'am' : (s.plural ? 'are' : 'is');
    const BePres = s.isI ? 'Am' : (s.plural ? 'Are' : 'Is');
    const havePres = s.plural ? 'have' : 'has';
    const HavePres = s.plural ? 'Have' : 'Has';
    const bePast = (s.num === 'pl') ? 'were' : 'was';
    const BePast = (s.num === 'pl') ? 'Were' : 'Was';
    const subPronHi = s.hi;
    const subNePronHi = s.ne;
    const v1Cap = v1.charAt(0).toUpperCase() + v1.slice(1);
    const v1En = s.plural ? v1 : v1s;
    const isVowel = /^[aeiou]/i.test(v1);
    const pastCopRom = pastCop === 'थी' ? 'thi' : (pastCop === 'थे' ? 'the' : (pastCop === 'थीं' ? 'theen' : 'tha'));

    TENSE_IDS.forEach((tid, tIdx) => {
      // Deterministic mix across Affirmative, Negative, Interrogative (~75% +, ~15% -, ~10% ?)
      const modePick = (scIdx + tIdx) % 7;
      const mood = modePick === 3 ? 'Negative' : (modePick === 6 ? 'Interrogative' : 'Affirmative');
      const def = bank.tenseMap[tid];
      if (!def) return;

      const vp = VERB_PRON[v1] || [v1, v1s, v2, v3, ving];
      const [pv1, pv1s, pv2, pv3, pving] = vp;
      const pv1En = s.plural ? pv1 : pv1s;
      const pDoAux = s.plural ? 'डू' : 'डज़';
      const pBePres = s.isI ? 'ऐम' : (s.plural ? 'आर' : 'इज़');
      const pHavePres = s.plural ? 'हैव' : 'हैज़';
      const pBePast = (s.num === 'pl') ? 'वर' : 'वॉज़';

      let en = '';
      let hi = '';
      let pronHi = '';
      let roman = '';

      if (tid === 'present-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${v1En} ${objLow} regularly.`;
          pronHi = `${s.enPron} ${pv1En} ${objPronHi} रेगुलरली।`;
          hi = `${s.hi} नियमित रूप से ${objHi} ${hiRoot}${hiHabEnd(s)}।`;
          roman = `${s.rom} niyamit roop se ${objRom} ${hiRootRom}${hiHabRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${doAux} not ${v1} ${objLow} carelessly.`;
          pronHi = `${s.enPron} ${pDoAux} नॉट ${pv1} ${objPronHi} केयरलेसली।`;
          hi = `${s.hi} लापरवाही से ${objHi} नहीं ${hiRoot}${hiHabEnd(s)}।`;
          roman = `${s.rom} laaparvaahi se ${objRom} nahin ${hiRootRom}${hiHabRom(s)}.`;
        } else {
          en = `${DoAux} ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${v1} ${objLow} daily?`;
          pronHi = `${pDoAux} ${s.enPron} ${pv1} ${objPronHi} डेली?`;
          hi = `क्या ${s.hi} प्रतिदिन ${objHi} ${hiRoot}${hiHabEnd(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} pratidin ${objRom} ${hiRootRom}${hiHabRom(s)}?`;
        }
      } else if (tid === 'present-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${bePres} ${ving} ${objLow} right now.`;
          pronHi = `${s.enPron} ${pBePres} ${pving} ${objPronHi} राइट नाउ।`;
          hi = `${s.hi} अभी ${objHi} ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} abhi ${objRom} ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${bePres} not ${ving} ${objLow} right now.`;
          pronHi = `${s.enPron} ${pBePres} नॉट ${pving} ${objPronHi} राइट नाउ।`;
          hi = `${s.hi} अभी ${objHi} नहीं ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} abhi ${objRom} nahin ${hiRootRom} ${hiContPresRom(s)}.`;
        } else {
          en = `${BePres} ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${ving} ${objLow} today?`;
          pronHi = `${pBePres} ${s.enPron} ${pving} ${objPronHi} टुडे?`;
          hi = `क्या ${s.hi} आज ${objHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} aaj ${objRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        }
      } else if (tid === 'present-perfect') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${havePres} just ${v3} ${objLow}.`;
          pronHi = `${s.enPron} ${pHavePres} जस्ट ${pv3} ${objPronHi}।`;
          hi = `${s.ne} अभी-अभी ${objHi} ${perfHi} है।`;
          roman = `${s.neRom} abhi-abhi ${objRom} ${perfRom} hai.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${havePres} not ${v3} ${objLow} yet.`;
          pronHi = `${s.enPron} ${pHavePres} नॉट ${pv3} ${objPronHi} येट।`;
          hi = `${s.ne} अभी तक ${objHi} नहीं ${perfHi} है।`;
          roman = `${s.neRom} abhi tak ${objRom} nahin ${perfRom} hai.`;
        } else {
          en = `${HavePres} ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} already ${v3} ${objLow}?`;
          pronHi = `${pHavePres} ${s.enPron} ऑलरेडी ${pv3} ${objPronHi}?`;
          hi = `क्या ${s.ne} पहले ही ${objHi} ${perfHi} है?`;
          roman = `Kya ${s.neRom.toLowerCase()} pahle hi ${objRom} ${perfRom} hai?`;
        }
      } else if (tid === 'present-perfect-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${havePres} been ${ving} ${objLow} since morning.`;
          pronHi = `${s.enPron} ${pHavePres} बीन ${pving} ${objPronHi} सिंस मॉर्निंग।`;
          hi = `${s.hi} सुबह से ${objHi} ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} subah se ${objRom} ${hiRootRom} ${hiContPresRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${havePres} not been ${ving} ${objLow} for two days.`;
          pronHi = `${s.enPron} ${pHavePres} नॉट बीन ${pving} ${objPronHi} फ़ॉर टू डेज़।`;
          hi = `${s.hi} दो दिनों से ${objHi} नहीं ${hiRoot} ${hiContPres(s)}।`;
          roman = `${s.rom} do dinon se ${objRom} nahin ${hiRootRom} ${hiContPresRom(s)}.`;
        } else {
          en = `${HavePres} ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} been ${ving} ${objLow} for an hour?`;
          pronHi = `${pHavePres} ${s.enPron} बीन ${pving} ${objPronHi} फ़ॉर ऐन आवर?`;
          hi = `क्या ${s.hi} एक घंटे से ${objHi} ${hiRoot} ${hiContPres(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} ek ghante se ${objRom} ${hiRootRom} ${hiContPresRom(s)}?`;
        }
      } else if (tid === 'past-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${v2} ${objLow} yesterday.`;
          pronHi = `${s.enPron} ${pv2} ${objPronHi} यस्टरडे।`;
          hi = `${s.ne} कल ${objHi} ${perfHi}।`;
          roman = `${s.neRom} kal ${objRom} ${perfRom}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} did not ${v1} ${objLow} yesterday.`;
          pronHi = `${s.enPron} डिड नॉट ${pv1} ${objPronHi} यस्टरडे।`;
          hi = `${s.ne} कल ${objHi} नहीं ${perfHi}।`;
          roman = `${s.neRom} kal ${objRom} nahin ${perfRom}.`;
        } else {
          en = `Did ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${v1} ${objLow} last evening?`;
          pronHi = `डिड ${s.enPron} ${pv1} ${objPronHi} लास्ट ईवनिंग?`;
          hi = `क्या ${s.ne} कल शाम ${objHi} ${perfHi}?`;
          roman = `Kya ${s.neRom.toLowerCase()} kal shaam ${objRom} ${perfRom}?`;
        }
      } else if (tid === 'past-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} ${bePast} ${ving} ${objLow} at that time.`;
          pronHi = `${s.enPron} ${pBePast} ${pving} ${objPronHi} ऐट दैट टाइम।`;
          hi = `${s.hi} उस समय ${objHi} ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} us samay ${objRom} ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} ${bePast} not ${ving} ${objLow} then.`;
          pronHi = `${s.enPron} ${pBePast} नॉट ${pving} ${objPronHi} देन।`;
          hi = `${s.hi} तब ${objHi} नहीं ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} tab ${objRom} nahin ${hiRootRom} ${hiContPastRom(s)}.`;
        } else {
          en = `${BePast} ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${ving} ${objLow} at 8 PM?`;
          pronHi = `${pBePast} ${s.enPron} ${pving} ${objPronHi} ऐट 8 PM?`;
          hi = `क्या ${s.hi} रात 8 बजे ${objHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} raat 8 baje ${objRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        }
      } else if (tid === 'past-perfect') {
        if (mood === 'Affirmative') {
          en = `${enSub} had already ${v3} ${objLow} before evening.`;
          pronHi = `${s.enPron} हैड ऑलरेडी ${pv3} ${objPronHi} बिफ़ोर ईवनिंग।`;
          hi = `${s.ne} शाम से पहले ही ${objHi} ${perfHi} ${pastCop}।`;
          roman = `${s.neRom} shaam se pahle hi ${objRom} ${perfRom} ${pastCopRom}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} had not ${v3} ${objLow} before the deadline.`;
          pronHi = `${s.enPron} हैड नॉट ${pv3} ${objPronHi} बिफ़ोर द डेडलाइन।`;
          hi = `${s.ne} समय-सीमा से पहले ${objHi} नहीं ${perfHi} ${pastCop}।`;
          roman = `${s.neRom} samay-seema se pahle ${objRom} nahin ${perfRom} ${pastCopRom}.`;
        } else {
          en = `Had ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${v3} ${objLow} earlier?`;
          pronHi = `हैड ${s.enPron} ${pv3} ${objPronHi} अर्लियर?`;
          hi = `क्या ${s.ne} पहले ही ${objHi} ${perfHi} ${pastCop}?`;
          roman = `Kya ${s.neRom.toLowerCase()} pahle hi ${objRom} ${perfRom} ${pastCopRom}?`;
        }
      } else if (tid === 'past-perfect-continuous') {
        if (mood === 'Affirmative') {
          en = `${enSub} had been ${ving} ${objLow} for two hours.`;
          pronHi = `${s.enPron} हैड बीन ${pving} ${objPronHi} फ़ॉर टू आवरज़।`;
          hi = `${s.hi} दो घंटे से ${objHi} ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} do ghante se ${objRom} ${hiRootRom} ${hiContPastRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} had not been ${ving} ${objLow} since Monday.`;
          pronHi = `${s.enPron} हैड नॉट बीन ${pving} ${objPronHi} सिंस मंडे।`;
          hi = `${s.hi} सोमवार से ${objHi} नहीं ${hiRoot} ${hiContPast(s)}।`;
          roman = `${s.rom} somvaar se ${objRom} nahin ${hiRootRom} ${hiContPastRom(s)}.`;
        } else {
          en = `Had ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} been ${ving} ${objLow} since dawn?`;
          pronHi = `हैड ${s.enPron} बीन ${pving} ${objPronHi} सिंस डॉन?`;
          hi = `क्या ${s.hi} भोर से ${objHi} ${hiRoot} ${hiContPast(s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} bhor se ${objRom} ${hiRootRom} ${hiContPastRom(s)}?`;
        }
      } else if (tid === 'future-indefinite') {
        if (mood === 'Affirmative') {
          en = `${enSub} will ${v1} ${objLow} tomorrow morning.`;
          pronHi = `${s.enPron} विल ${pv1} ${objPronHi} टुमॉरो मॉर्निंग।`;
          hi = `${s.hi} कल सुबह ${objHi} ${futureStemHi(hiRoot, s)}।`;
          roman = `${s.rom} kal subah ${objRom} ${futureStemRom(hiRootRom, s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not ${v1} ${objLow} carelessly.`;
          pronHi = `${s.enPron} विल नॉट ${pv1} ${objPronHi} केयरलेसली।`;
          hi = `${s.hi} लापरवाही से ${objHi} नहीं ${futureStemHi(hiRoot, s)}।`;
          roman = `${s.rom} laaparvaahi se ${objRom} nahin ${futureStemRom(hiRootRom, s)}.`;
        } else {
          en = `Will ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} ${v1} ${objLow} next week?`;
          pronHi = `विल ${s.enPron} ${pv1} ${objPronHi} नेक्स्ट वीक?`;
          hi = `क्या ${s.hi} अगले सप्ताह ${objHi} ${futureStemHi(hiRoot, s)}?`;
          roman = `Kya ${s.rom.toLowerCase()} agle saptaah ${objRom} ${futureStemRom(hiRootRom, s)}?`;
        }
      } else if (tid === 'future-continuous') {
        if (mood === 'Affirmative') {
          en = `Tomorrow at 9 AM, ${enSub === 'I' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} will be ${ving} ${objLow}.`;
          pronHi = `टुमॉरो ऐट 9 AM, ${s.enPron} विल बी ${pving} ${objPronHi}।`;
          hi = `कल सुबह 9 बजे ${s.hi} ${objHi} ${hiRoot} ${hiFutCont(s)}।`;
          roman = `Kal subah 9 baje ${s.rom.toLowerCase()} ${objRom} ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not be ${ving} ${objLow} at midnight.`;
          pronHi = `${s.enPron} विल नॉट बी ${pving} ${objPronHi} ऐट मिडनाइट।`;
          hi = `आधी रात को ${s.hi} ${objHi} नहीं ${hiRoot} ${hiFutCont(s)}।`;
          roman = `Aadhi raat ko ${s.rom.toLowerCase()} ${objRom} nahin ${hiRootRom} ${hiFutContRom(s)}.`;
        } else {
          en = `Will ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} be ${ving} ${objLow} tomorrow afternoon?`;
          pronHi = `विल ${s.enPron} बी ${pving} ${objPronHi} टुमॉरो आफ़्टरनून?`;
          hi = `क्या कल दोपहर ${s.hi} ${objHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `Kya kal dopahar ${s.rom.toLowerCase()} ${objRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        }
      } else if (tid === 'future-perfect') {
        if (mood === 'Affirmative') {
          en = `By 6 PM, ${enSub === 'I' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} will have ${v3} ${objLow}.`;
          pronHi = `बाय 6 PM, ${s.enPron} विल हैव ${pv3} ${objPronHi}।`;
          hi = `शाम 6 बजे तक ${s.hi} ${objHi} ${hiRoot} ${hiFutPerf(s)}।`;
          roman = `Shaam 6 baje tak ${s.rom.toLowerCase()} ${objRom} ${hiRootRom} ${hiFutPerfRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not have ${v3} ${objLow} before noon.`;
          pronHi = `${s.enPron} विल नॉट हैव ${pv3} ${objPronHi} बिफ़ोर नून।`;
          hi = `दोपहर से पहले ${s.hi} ${objHi} नहीं ${hiRoot} ${hiFutPerf(s)}।`;
          roman = `Dopahar se pahle ${s.rom.toLowerCase()} ${objRom} nahin ${hiRootRom} ${hiFutPerfRom(s)}.`;
        } else {
          en = `Will ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} have ${v3} ${objLow} by Friday?`;
          pronHi = `विल ${s.enPron} हैव ${pv3} ${objPronHi} बाय फ़्राइडे?`;
          hi = `क्या शुक्रवार तक ${s.hi} ${objHi} ${hiRoot} ${hiFutPerf(s)}?`;
          roman = `Kya shukravaar tak ${s.rom.toLowerCase()} ${objRom} ${hiRootRom} ${hiFutPerfRom(s)}?`;
        }
      } else {
        // future-perfect-continuous
        if (mood === 'Affirmative') {
          en = `By next month, ${enSub === 'I' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} will have been ${ving} ${objLow} for six months.`;
          pronHi = `बाय नेक्स्ट मंथ, ${s.enPron} विल हैव बीन ${pving} ${objPronHi} फ़ॉर सिक्स मंथ्स।`;
          hi = `अगले महीने तक ${s.hi} छह महीनों से ${objHi} ${hiRoot} ${hiFutCont(s)}।`;
          roman = `Agle maheene tak ${s.rom.toLowerCase()} chhah maheenon se ${objRom} ${hiRootRom} ${hiFutContRom(s)}.`;
        } else if (mood === 'Negative') {
          en = `${enSub} will not have been ${ving} ${objLow} for long before lunch.`;
          pronHi = `${s.enPron} विल नॉट हैव बीन ${pving} ${objPronHi} फ़ॉर लॉन्ग बिफ़ोर लंच।`;
          hi = `लंच से पहले ${s.hi} बहुत देर से ${objHi} नहीं ${hiRoot} ${hiFutCont(s)}।`;
          roman = `Lunch se pahle ${s.rom.toLowerCase()} bahut der se ${objRom} nahin ${hiRootRom} ${hiFutContRom(s)}.`;
        } else {
          en = `Will ${enSub.toLowerCase() === 'i' ? 'I' : (s.prs === '3s' ? enSub : enSub.toLowerCase())} have been ${ving} ${objLow} for years by 2027?`;
          pronHi = `विल ${s.enPron} हैव बीन ${pving} ${objPronHi} फ़ॉर इयरज़ बाय 2027?`;
          hi = `क्या 2027 तक ${s.hi} वर्षों से ${objHi} ${hiRoot} ${hiFutCont(s)}?`;
          roman = `Kya 2027 tak ${s.rom.toLowerCase()} varshon se ${objRom} ${hiRootRom} ${hiFutContRom(s)}?`;
        }
      }
      counter += 1;

      bank.sentences.push({
        id: 'ts-' + counter,
        tenseId: tid,
        time: def.time,
        aspect: def.aspect,
        tenseName: def.nameEn,
        tenseNameHi: def.nameHi,
        markerHi: def.markerHi,
        formula: def.rules[mood === 'Affirmative' ? 'affirmative' : mood === 'Negative' ? 'negative' : 'interrogative'],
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
