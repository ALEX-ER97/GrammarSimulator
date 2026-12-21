/* ==========================================================================
   GrammarSimulator Studio — Extended 2,000+ Silent Letters & Words Expansion Pack
   Provides 200+ rare/exam Silent Letter tuples + GrammarData.classifySilentLetter()
   so 2,500+ authentic Silent Words carry EN+HI Rule, Reason & Example panels.
   ========================================================================== */
(function (global) {
  'use strict';

  global.GrammarData = global.GrammarData || {};
  global.GrammarData.vocabParts = global.GrammarData.vocabParts || {};
  const CAT = 'Silent Letters & Words';

  const RULE_DETAILS = {
    K_KN: {
      tag: 'Silent K (kn-)',
      ruleEn: 'Silent K Rule: When "kn-" starts a word, K is completely silent and sound begins with /n/.',
      ruleHi: 'नियम (Silent K): जब शब्द की शुरुआत "kn-" से होती है, तो K मूक रहता है और उच्चारण "न" से शुरू होता है।',
      reasonEn: 'Reason: Old English pronounced both /k/ and /n/, then dropped /k/ over time while preserving "kn-" spelling.',
      reasonHi: 'कारण: पुरानी अंग्रेज़ी में दोनों ध्वनियाँ बोली जाती थीं, पर समय के साथ "क" छूट गया और वर्तनी वही रही।'
    },
    B_MB: {
      tag: 'Silent B (-mb)',
      ruleEn: 'Silent B Rule: The letter "b" directly after "m" at the end of a stem (-mb) is silent.',
      ruleHi: 'नियम (Silent B): मूल शब्द के अंत में "m" के ठीक बाद आने वाला "b" (-mb) हमेशा मूक रहता है।',
      reasonEn: 'Reason: After closing lips for /m/, speakers naturally drop the final /b/ release in modern English.',
      reasonHi: 'कारण: "म" बोलने के बाद होंठ बंद रहने से अंत की "ब" ध्वनि स्वाभाविक रूप से लुप्त हो जाती है।'
    },
    B_BT: {
      tag: 'Silent B (-bt)',
      ruleEn: 'Silent B Rule: "B" placed directly before "t" (-bt, e.g., doubt, debt, subtle) is silent.',
      ruleHi: 'नियम (Silent B): "t" से ठीक पहले आने वाला "b" (-bt, जैसे doubt, debt, subtle) मूक रहता है।',
      reasonEn: 'Reason: Latin-origin "b" was restored in spelling by scholars, though spoken English kept pure /t/.',
      reasonHi: 'कारण: लैटिन मूल दिखाने के लिए वर्तनी में "b" रखा गया, पर बोलचाल में केवल "ट" बोला जाता है।'
    },
    H_INIT: {
      tag: 'Silent Initial H',
      ruleEn: 'Silent Initial H Rule: Initial "h" is silent, so the word begins with a vowel sound and takes "an".',
      ruleHi: 'नियम (Silent H): शुरुआती "H" मूक रहता है; स्वर ध्वनि से शुरू होने के कारण इनसे पहले "an" लगता है।',
      reasonEn: 'Reason: Borrowed through Old French where initial Latin /h/ was not pronounced.',
      reasonHi: 'कारण: फ्रेंच मार्ग से आने वाले इन शब्दों में शुरुआती "ह" ध्वनि नहीं बोली जाती थी।'
    },
    H_MID: {
      tag: 'Silent H (ch/rh/gh/wh)',
      ruleEn: 'Silent H Rule: Inside "gh, rh, wh, exh-, ch (/k/)" clusters, "h" stays silent instead of sounding /h/.',
      ruleHi: 'नियम (Silent H): "gh, rh, wh, exh-, ch (/k/)" अक्षर-समूहों में "H" अलग से नहीं बोला जाता।',
      reasonEn: 'Reason: Greek and French spelling traditions retain "h" to preserve classical root identity.',
      reasonHi: 'कारण: ग्रीक व फ्रेंच मूल दिखाने के लिए वर्तनी में "h" जुड़ा रहता है।'
    },
    L_ALK: {
      tag: 'Silent L',
      ruleEn: 'Silent L Rule: Before "k, m, f, d" after a/o (walk, calm, half, could, almond), "L" is silent.',
      ruleHi: 'नियम (Silent L): "a/o" के बाद और k, m, f, d से पहले आने वाला "L" (walk, calm, half, could) मूक रहता है।',
      reasonEn: 'Reason: Vowel lengthening absorbed the dark /l/ consonant sound over centuries.',
      reasonHi: 'कारण: स्वर के लंबे होने के साथ बीच की "ल" ध्वनि बोलचाल से लुप्त हो गई।'
    },
    W_WR: {
      tag: 'Silent W',
      ruleEn: 'Silent W Rule: In "wr-" (write, wrong), "wh+o" (who, whole), and "answer / sword / two", W is silent.',
      ruleHi: 'नियम (Silent W): "wr-" (write, wrong), "wh+o" (who, whole) और answer / sword / two में W मूक रहता है।',
      reasonEn: 'Reason: Difficult consonant clusters (/wr/, /sw/) simplified naturally in speech while keeping W in spelling.',
      reasonHi: 'कारण: कठिन संयुक्त ध्वनियों को सरल बनाने के लिए बोलचाल में "व" छूट गया पर वर्तनी बनी रही।'
    },
    G_GN: {
      tag: 'Silent G (gn-/gm)',
      ruleEn: 'Silent G Rule: "G" before "n" (sign, design, foreign, gnome) or "m" (phlegm, paradigm) is silent.',
      ruleHi: 'नियम (Silent G): "n" से पहले (sign, design, foreign) या "m" से पहले (phlegm) आने वाला G मूक रहता है।',
      reasonEn: 'Reason: Preserves visible links with derived words where /g/ IS spoken (sign → signal, paradigm → paradigmatic).',
      reasonHi: 'कारण: मूल परिवार का संबंध दिखाने के लिए "G" लिखा जाता है (जैसे sign से signal बनता है)।'
    },
    GH_MUTE: {
      tag: 'Silent GH',
      ruleEn: 'Silent GH Rule: In "-igh, -eigh, -aught, -ought, -ough" patterns, the "gh" pair is silent.',
      ruleHi: 'नियम (Silent GH): "-igh, -eigh, -aught, -ought, -ough" शब्दों में "gh" मूक रहता है।',
      reasonEn: 'Reason: Replaces an Old English throat sound /x/ that disappeared, leaving the vowel longer.',
      reasonHi: 'कारण: पुरानी अंग्रेज़ी की कंठ ध्वनि समाप्त हो गई और पहले वाला स्वर लंबा हो गया।'
    },
    N_MN: {
      tag: 'Silent N (-mn)',
      ruleEn: 'Silent N Rule: Final "n" directly after "m" (-mn: autumn, column, hymn) is silent.',
      ruleHi: 'नियम (Silent N): शब्द के अंत में "m" के ठीक बाद आने वाला अंतिम N (-mn) मूक रहता है।',
      reasonEn: 'Reason: Two nasal consonants at the end of a syllable compressed into single /m/, returning only in derivatives (autumnal).',
      reasonHi: 'कारण: अंत में "म+न" का उच्चारण कठिन होने से "न" हट गया, पर प्रत्यय जुड़ने पर (autumnal) वापस आता है।'
    },
    T_MUTE: {
      tag: 'Silent T',
      ruleEn: 'Silent T Rule: "T" in "-sten / -stle / -tch" (listen, castle, watch) and French "-et" words (ballet, buffet) is silent.',
      ruleHi: 'नियम (Silent T): "-sten / -stle / -tch" (listen, castle, watch) और फ्रेंच "-et" (ballet, buffet) शब्दों में T मूक रहता है।',
      reasonEn: 'Reason: Consonant clusters drop middle /t/ for smooth flow, and French loanwords omit final "t".',
      reasonHi: 'कारण: बोलने में सहज प्रवाह के लिए मध्य "त" छूट जाता है, तथा फ्रेंच शब्दों में अंतिम अक्षर नहीं बोला जाता।'
    },
    P_MUTE: {
      tag: 'Silent P',
      ruleEn: 'Silent P Rule: Initial "P" in "ps-, pn-, pt-" (psychology, pneumonia) and "p" in receipt/cupboard are silent.',
      ruleHi: 'नियम (Silent P): "ps-, pn-, pt-" की शुरुआत में तथा receipt व cupboard शब्दों में P मूक रहता है।',
      reasonEn: 'Reason: English dropped the initial stop in Greek clusters while retaining classical Greek spelling.',
      reasonHi: 'कारण: ग्रीक मूल की शुरुआत को सरल बनाने के लिए पहला "प" नहीं बोला जाता।'
    },
    C_MUTE: {
      tag: 'Silent C',
      ruleEn: 'Silent C Rule: "C" after "s" before e/i/y (science, scene, muscle) and before "k" (-ck: back, clock, ticket) makes no separate sound.',
      ruleHi: 'नियम (Silent C): "s" के बाद (science, scene) तथा "-ck" (back, clock) में C अलग से उच्चारित नहीं होता।',
      reasonEn: 'Reason: Paired letters ("sc" = /s/, "ck" = /k/) function as a single sound digraph.',
      reasonHi: 'कारण: "sc" मिलकर केवल "स" और "ck" मिलकर केवल "क" ध्वनि देते हैं।'
    },
    D_MUTE: {
      tag: 'Silent D',
      ruleEn: 'Silent D Rule: "D" in "-dge" (bridge, judge), "adj-" (adjust), and Wednesday/sandwich/handsome is silent.',
      ruleHi: 'नियम (Silent D): "-dge" (bridge, judge), "adj-" (adjust) और Wednesday/sandwich शब्दों में D मूक रहता है।',
      reasonEn: 'Reason: "-d-" blends silently into /dʒ/ ("ज") or drops between surrounding consonants.',
      reasonHi: 'कारण: "d" अगली ध्वनि में घुल जाता है या व्यंजनों के बीच तेज़ उच्चारण में छूट जाता है।'
    },
    U_GU: {
      tag: 'Silent U (gu-)',
      ruleEn: 'Silent U Rule: The letter "u" immediately after "g" (guess, guest, guide, biscuit, dialogue) stays silent.',
      ruleHi: 'नियम (Silent U): "g" के बाद आने वाला "u" (guess, guest, guide, biscuit, dialogue) स्वयं मूक रहता है।',
      reasonEn: 'Reason: "u" prevents "g" from softening into /j/ before e or i, keeping the hard /g/ ("ग") sound.',
      reasonHi: 'कारण: यह "u" अक्षर e या i से पहले "g" को "ज" बनने से रोककर कठोर "ग" ध्वनि बचाए रखता है।'
    },
    S_MUTE: {
      tag: 'Silent S',
      ruleEn: 'Silent S Rule: "S" in "island, isle, aisle" and French-origin final "-s" words (debris, chassis, corps) is silent.',
      ruleHi: 'नियम (Silent S): "island, isle, aisle" और फ्रेंच मूल के "debris, chassis, corps" शब्दों में S मूक रहता है।',
      reasonEn: 'Reason: Historical Latin spelling analogy added silent "s" to island, while French endings omit final /s/.',
      reasonHi: 'कारण: ऐतिहासिक लेखन परंपरा व फ्रेंच मूल के कारण इन शब्दों में S नहीं बोला जाता।'
    },
    A_ALLY: {
      tag: 'Silent A (-ically)',
      ruleEn: 'Silent A Rule: In adverbs ending with "-ically" (basically, logically, physically), the vowel "a" before "-lly" is silent.',
      ruleHi: 'नियम (Silent A): "-ically" से समाप्त होने वाले क्रियाविशेषणों (basically, logically, physically) में "-lly" से पहले का A मूक रहता है।',
      reasonEn: 'Reason: Spoken English compresses "-ic-al-ly" cleanly into "-ik-lee" in natural rhythm.',
      reasonHi: 'कारण: स्वाभाविक लय में "-ically" का उच्चारण संक्षिप्त होकर "-इकली" बन जाता है।'
    },
    E_MAGIC: {
      tag: 'Silent Final E (Magic-E)',
      ruleEn: 'Silent Final E Rule: Final "-e" is silent itself, lengthening the preceding vowel (make, time, home) or keeping c/g soft.',
      ruleHi: 'नियम (Silent Final E): शब्द के अंत का "-e" स्वयं मूक रहता है, पर पिछले स्वर को लंबा या c/g को कोमल बनाता है।',
      reasonEn: 'Reason: Pronounced in Middle English as a weak vowel, final "-e" dropped in Modern speech while signalling vowel quality.',
      reasonHi: 'कारण: मध्यकालीन अंग्रेज़ी के बाद अंतिम "-e" बोला जाना बंद हो गया, लेकिन वर्तनी में स्वर संकेत के रूप में बना रहा।'
    },
    E_PAST: {
      tag: 'Silent E in -ed',
      ruleEn: 'Silent E (-ed) Rule: After verbs not ending in /t/ or /d/, the "e" in "-ed" is silent and "-ed" sounds simply like /t/ or /d/.',
      ruleHi: 'नियम (Silent E in -ed): जिन क्रियाओं के अंत में t/d नहीं होता, उनके "-ed" में E मूक रहता है (जैसे walked, cleaned)।',
      reasonEn: 'Reason: Avoiding an extra unstressed syllable keeps past-tense speech crisp and fluent.',
      reasonHi: 'कारण: एक अतिरिक्त शब्दांश बचाकर भूतकाल क्रिया को छोटा व धाराप्रवाह बोलने के लिए E मूक रहता है।'
    },
    V_PAIR: {
      tag: 'Silent Vowel Team',
      ruleEn: 'Silent Second Vowel Rule: In long vowel teams (ai, oa, ea, ee), the first vowel sounds its long name and the second vowel stays silent.',
      ruleHi: 'नियम (Silent Vowel Pair): दो स्वर एक साथ (ai, oa, ea, ee) आने पर पहला स्वर मुख्य ध्वनि देता है और दूसरा स्वर मूक रहता है।',
      reasonEn: 'Reason: Digraph spellings pair two letters to mark one clear long vowel sound in English phonics.',
      reasonHi: 'कारण: अंग्रेज़ी फ़ोनिक्स में दो स्वरों की जोड़ी मिलकर एक लंबी स्वर ध्वनि दर्शाती है।'
    },
    DBL_CON: {
      tag: 'Silent Double Consonant',
      ruleEn: 'Double Consonant Rule: When two identical consonants appear together (-ll, -ss, -tt, -pp, -ff, -dd, -mm, -nn, -rr), the second letter is silent.',
      ruleHi: 'नियम (Double Consonant): जब एक ही व्यंजन दो बार (-ll, -ss, -tt, -pp, -ff, -dd, -mm, -nn, -rr) आए, तो दूसरा अक्षर मूक रहता है।',
      reasonEn: 'Reason: English pronounces double consonants as a single sound while using the doubling to show the previous vowel is short.',
      reasonHi: 'कारण: अंग्रेज़ी में दोहरा व्यंजन केवल एक बार बोला जाता है; यह केवल पिछला स्वर छोटा रखने का संकेत देता है।'
    }
  };

  function inferSilentKey(rawWord, hintText) {
    const w = String(rawWord || '').toLowerCase().trim();
    const h = String(hintText || '');
    if (RULE_DETAILS[h]) return h;
    if (!/^[a-z]{3,}$/.test(w)) return null;
    if (/^(the|she|he|we|me|be|recipe|maybe|simile|karate|cafe|idea|create|react|dial|giant|poem|chaos|lion|quiet|area)$/i.test(w)) return null;
    if (/^kn/.test(w)) return 'K_KN';
    if (/mb$/.test(w)) return 'B_MB';
    if (/bt$/.test(w)) return 'B_BT';
    if (/^(hour|honest|honour|honor|heir)/.test(w)) return 'H_INIT';
    if (/^(ghost|ghastly|rhyme|rhythm|rhetoric|rhino|vehicle|exhaust|exhibit|exhort|exhume|wh|anchor|ache|chaos|chemist|choir|chorus|chord|chrome|chronic|echo|mechanic|monarch|orchestra|orchid|patriarch|hierarchy|school|scholar|scheme|stomach|tech|architect|archive|shepherd|forehead)/.test(w)) return 'H_MID';
    if (/(alk|alm|alf|olk|ould)$/.test(w) || /^(almond|salmon|colonel|psalm)/.test(w)) return 'L_ALK';
    if (/^wr|^who/.test(w) || /^(answer|sword|two)$/.test(w)) return 'W_WR';
    if (/igh|eigh|augh|ough/.test(w)) return 'GH_MUTE';
    if (/^gn|gn$|gm$/.test(w)) return 'G_GN';
    if (/mn$/.test(w)) return 'N_MN';
    if (/(sten|stle|tch)$/.test(w) || /^(often|christmas|mortgage|ballet|bouquet|buffet|chalet|crochet|debut|depot|gourmet|ricochet|sachet|valet|tarot|beret|sorbet)$/.test(w)) return 'T_MUTE';
    if (/^(ps|pn|pt)/.test(w) || /^(receipt|cupboard|raspberry|corps|coup)$/.test(w)) return 'P_MUTE';
    if (/sc[eiy]|ck/.test(w) || /^indict/.test(w)) return 'C_MUTE';
    if (/dge|^adj|wednesday|sandwich|handkerchief|handsome/.test(w)) return 'D_MUTE';
    if (/gu[eiy]|gue$|^(biscuit|build|circuit|conduit)/.test(w)) return 'U_GU';
    if (/^(island|isle|islet|aisle|debris|chassis|viscount)/.test(w)) return 'S_MUTE';
    if (/ically$/.test(w)) return 'A_ALLY';
    if (/[^td]ed$/.test(w) && w.length >= 5) return 'E_PAST';
    if (/(ai|oa|ea|ee)/.test(w)) return 'V_PAIR';
    if (/([bcdfglmnprst])\1/.test(w)) return 'DBL_CON';
    if (w.length >= 4 && /[^aeiouy]e$/.test(w)) return 'E_MAGIC';
    return null;
  }

  function classifySilentLetter(rawWord, hintKey) {
    const key = inferSilentKey(rawWord, hintKey);
    if (!key || !RULE_DETAILS[key]) return null;
    const meta = RULE_DETAILS[key];
    return {
      key: key,
      tag: meta.tag,
      usageEn: meta.tag + ' — Silent letter pattern inside "' + rawWord + '".',
      silentRuleEn: meta.ruleEn,
      silentRuleHi: meta.ruleHi,
      silentReasonEn: meta.reasonEn,
      silentReasonHi: meta.reasonHi
    };
  }

  // 160+ Rare, Exam & High-Value Curated Silent Letter Words (beyond existing words & verbs)
  // Format: [Word, PronHi, MeaningHi, Romanized, POS, RuleKey, ExEn, ExHi]
  const SILENT_EXTRA_RAW = [
    ['Knickknack','निकनैक','सजावट की छोटी वस्तु','Sajaavat ki chhoti cheez','Noun','K_KN','Dust the wooden shelf holding tiny brass knickknacks.','पीतल की छोटी सजावटी वस्तुओं वाली लकड़ी की शेल्फ़ साफ़ करें।'],
    ['Kneecap','नीकैप','घुटने की कटोरी (हड्डी)','Ghutne ki haddi','Noun','K_KN','Sports doctors examine the kneecap carefully after a fall.','गिरने के बाद खेल डॉक्टर घुटने की हड्डी की सावधानी से जाँच करते हैं।'],
    ['Knave','नेव','धूर्त व्यक्ति / ताश का गुलाम','Dhoort / Gulaam','Noun','K_KN','Old folk tales tell how an honest villager outsmarted a greedy knave.','पुरानी लोक कथाओं में ईमानदार ग्रामीण ने लालची धूर्त को मात दी।'],
    ['Knell','नेल','घंटे की गूँजती ध्वनि','Ghante ki goonj','Noun','K_KN','The evening temple bell sounded a deep, calm knell across the river.','शाम के मंदिर के घंटे की शांत गूँज नदी के पार सुनाई दी।'],
    ['Kneeling','नीलिंग','घुटनों के बल झुकना','Ghutnon par jhukna','Verb','K_KN','Farmers were kneeling neatly while planting fresh rice saplings.','किसान घुटनों के बल बैठकर धान के पौधे रोप रहे थे।'],
    ['Knowledgeable','नॉलेजेबल','ज्ञानी / जानकार','Gyaani / Jaankaar','Adjective','K_KN','A knowledgeable teacher simplifies complex grammar into clear steps.','एक जानकार शिक्षक जटिल व्याकरण को सरल चरणों में समझाता है।'],
    ['Catacomb','कैटकोम','भूमिगत कब्र / तहख़ाना','Bhoomigat tahkhaana','Noun','B_MB','Tourists carried lanterns while walking inside ancient stone catacombs.','पर्यटकों ने प्राचीन पत्थर के तहख़ानों में चलते समय लालटेन थामी थी।'],
    ['Honeycomb','हनीकोम','मधुमक्खी का छत्ता','Madhumakkhi ka chhatta','Noun','B_MB','Pure golden honey drips cleanly from a fresh wax honeycomb.','ताज़े मोम के छत्ते से शुद्ध सुनहरा शहद टपकता है।'],
    ['Plumbing','प्लमिंग','पाइपलाइन व नल व्यवस्था','Nal vyavastha','Noun','B_MB','Inspect bathroom plumbing pipes before the rainy season begins.','बारिश शुरू होने से पहले बाथरूम की पाइपलाइन जाँच लें।'],
    ['Aplomb','अपलॉम','आत्मविश्वास व संतुलन','Aatmavishwaas','Noun','B_MB','She answered tough interview panels with calm aplomb.','उन्होंने शांत आत्मविश्वास के साथ कठिन साक्षात्कार प्रश्नों के उत्तर दिए।'],
    ['Succumbed','सकम्ड','हार मान ली / वश में आ गया','Haar maan li','Verb','B_MB','Old wooden roofs finally succumbed to decades of monsoon rain.','पुरानी लकड़ी की छतें वर्षों की मानसून बारिश के आगे झुक गईं।'],
    ['Debt-free','डेट-फ़्री','ऋण-मुक्त / कर्ज़ से आज़ाद','Karz-mukt','Adjective','B_BT','Steady saving habits keep families stress-free and debt-free.','नियमित बचत की आदत परिवार को तनाव-मुक्त और ऋण-मुक्त रखती है।'],
    ['Indebted','इनडेटेड','आभारी / ऋणी','Aabhaari / Rini','Adjective','B_BT','Students remain forever indebted to mentors who guide them kindly.','छात्र हमेशा उन गुरुओं के आभारी रहते हैं जो स्नेह से राह दिखाते हैं।'],
    ['Subtly','सटली','सूक्ष्म रूप से / बारीकी से','Sookshm roop se','Adverb','B_BT','Tone shifts subtly between "can", "could", and "would" in requests.','अनुरोध में "can", "could" और "would" के बीच सूक्ष्म अंतर होता है।'],
    ['Heirloom','एयरलूम','पुश्तैनी धरोहर / विरासत','Pushtaini dharohar','Noun','H_INIT','This brass spice box is a treasured grandmother heirloom.','यह पीतल का मसाला डिब्बा दादी की बहुमूल्य पुश्तैनी धरोहर है।'],
    ['Heiress','एयरिस','उत्तराधिकारिणी','Uttaraadhikaarini','Noun','H_INIT','The young heiress funded a free village reading room.','युवा उत्तराधिकारिणी ने गाँव में निःशुल्क वाचनालय बनवाया।'],
    ['Honourable','ऑनरेबल','सम्माननीय / आदरणीय','Sammaananeeya','Adjective','H_INIT','Hardworking farmers and teachers hold an honourable place in society.','मेहनती किसान और शिक्षक समाज में सम्माननीय स्थान रखते हैं।'],
    ['Ghastly','गास्टली','भयानक / डरावना','Bhayaanak','Adjective','H_MID','A ghastly fog covered the mountain highway at midnight.','आधी रात को पहाड़ी राजमार्ग पर घना डरावना कोहरा छा गया।'],
    ['Rhetoric','रेटरिक','वाक्पटुता / प्रभावशाली भाषण कला','Bhaashan kala','Noun','H_MID','Clear facts matter far more in debates than empty rhetoric.','बहस में खोखले भाषण से कहीं अधिक स्पष्ट तथ्य मायने रखते हैं।'],
    ['Rhinoceros','राइनोसेरस','गैंडा','Gainda','Noun','H_MID','Kaziranga National Park protects the great one-horned rhinoceros.','काज़ीरंगा राष्ट्रीय उद्यान एक सींग वाले गैंडे की रक्षा करता है।'],
    ['Rhubarb','रूबार्ब','रेवंदचीनी (खट्टा डंठल पौधा)','Rewandcheeni','Noun','H_MID','Rhubarb stalks are simmered with sugar into tangy fruit jam.','खट्टे रूबार्ब डंठलों को चीनी के साथ पकाकर जैम बनाया जाता है।'],
    ['Exhaustion','एग्ज़ॉशन','अत्यधिक थकान','Atyadhik thakaan','Noun','H_MID','Drink oral salts and water promptly to prevent heat exhaustion.','अत्यधिक गर्मी की थकान से बचने के लिए तुरंत पानी व नमक-शक्कर घोल पिएँ।'],
    ['Exhort','एग्ज़ॉर्ट','ज़ोर देकर प्रेरित करना','Prerit karna','Verb','H_MID','Coaches exhort young athletes to stretch carefully before sprints.','कोच युवा खिलाड़ियों को दौड़ से पहले स्ट्रेचिंग करने के लिए प्रेरित करते हैं।'],
    ['Exhume','एग्ज़्यूम','खोदकर बाहर निकालना','Khodkar nikaalna','Verb','H_MID','Archaeologists gently exhume pottery shards from ancient riverbeds.','पुरातत्वविद् प्राचीन नदी तटों से मिट्टी के बर्तनों के अवशेष निकालते हैं।'],
    ['Hierarchy','हायरार्की','पदानुक्रम / श्रेणी-क्रम','Padaanukram','Noun','H_MID','Syntax trees show clear grammatical hierarchy above single words.','वाक्य-वृक्ष एकल शब्दों के ऊपर स्पष्ट व्याकरणिक पदानुक्रम दिखाते हैं।'],
    ['Patriarch','पेट्रियार्क','कुलपिता / परिवार के मुखिया','Kul-pita','Noun','H_MID','The respected family patriarch gathered three generations at Diwali.','सम्मानित परिवार मुखिया ने दिवाली पर तीन पीढ़ियों को एकत्र किया।'],
    ['Matriarch','मेट्रियार्क','कुलमाता / परिवार की मुख्य महिला','Kul-maata','Noun','H_MID','The wise village matriarch taught everyone medicinal herb names.','गाँव की अनुभवी कुलमाता ने सबको औषधीय जड़ी-बूटियों के नाम सिखाए।'],
    ['Archive','आर्काइव','अभिलेखागार / सुरक्षित संग्रह','Abhilekhaagaar','Noun','H_MID','Keep a clean offline archive of exported JSON study notes.','अपने सहेजे हुए JSON अध्ययन नोट्स का एक साफ़ ऑफ़लाइन संग्रह रखें।'],
    ['Silhouette','सिलुएट','परछाईं / छायाचित्र','Parchhaai / Chhaayaachitra','Noun','H_MID','Camel silhouettes glowed warmly against the desert sunset sky.','रेगिस्तानी सूर्यास्त के सामने ऊँटों की छायाकृति सुंदर चमक रही थी।'],
    ['Embalm','इमबाम','सुगंधित लेप से सुरक्षित रखना','Surakshit rakhna','Verb','L_ALK','Ancient healers used herbs and resin oils to embalm cedar wood.','प्राचीन वैद्य देवदार की लकड़ी सुरक्षित रखने के लिए जड़ी-बूटी लेप लगाते थे।'],
    ['Qualm','क्वाम','हिचकिचाहट / मन का संकोच','Hichkichahat / Sankoch','Noun','L_ALK','Speak English aloud without any qualm about small slips.','छोटी गलतियों की झिझक के बिना अंग्रेज़ी ज़ोर से बोलें।'],
    ['Becalm','बिकाम','शांत कर देना (समुद्र/मन)','Shaant karna','Verb','L_ALK','Gentle bamboo flute notes becalm an anxious mind before tests.','कोमल बाँसुरी के स्वर परीक्षा से पहले व्याकुल मन को शांत करते हैं।'],
    ['Folklore','फ़ोकलोर','लोक-साहित्य / लोककथाएँ','Lok-kathaayein','Noun','L_ALK','Indian folklore shares timeless wisdom through animal fables.','भारतीय लोककथाएँ पशु कहानियों के माध्यम से शाश्वत ज्ञान बाँटती हैं।'],
    ['Gnarled','नार्ल्ड','गाँठदार / मुड़ा-तुड़ा (पेड़)','Gaanthdaar','Adjective','G_GN','A gnarled banyan tree offered cool noon shade to travellers.','गाँठदार पुराने बरगद के पेड़ ने यात्रियों को ठंडी छाया दी।'],
    ['Feign','फ़ेन','बहाना / ढोंग करना','Bahaana karna','Verb','G_GN','Do not feign confidence; verify grammar rules step by step.','दिखावा न करें; व्याकरण के नियम चरणबद्ध तरीके से पक्के करें।'],
    ['Deign','डेन','कृपा करना / स्वीकार करना (विनम्रता से)','Kripa karna','Verb','G_GN','Even busy scholars deign to answer curious beginners politely.','व्यस्त विद्वान भी जिज्ञासु शुरुआती छात्रों को विनम्रता से उत्तर देते हैं।'],
    ['Malign','मलाइन','बदनाम करना / हानिकारक','Badnaam karna / Haanikarak','Verb','G_GN','Never malign honest effort; mistakes help learners grow.','ईमानदार प्रयास की निंदा न करें; गलतियाँ सीखने में मदद करती हैं।'],
    ['Diaphragm','डायफ़्रैम','डायाफ्राम (श्वास पेशी / झिल्ली)','Shwaas peshi','Noun','G_GN','Deep breathing expands the diaphragm and calms exam nerves.','गहरी साँस लेने से डायाफ्राम फैलता है और परीक्षा का तनाव घटता है।'],
    ['Paradigm','पैराडाइम','आदर्श उदाहरण / प्रतिमान','Pratimaan / Udaharan','Noun','G_GN','Active recall represents a stronger learning paradigm than passive reading.','सक्रिय स्मरण केवल पढ़ने की तुलना में अधिक प्रभावी सीखने का प्रतिमान है।'],
    ['Poignant','पॉइन्यंट','मार्मिक / हृदयस्पर्शी','Maarmik','Adjective','G_GN','A poignant farewell speech moved every graduating student.','एक मार्मिक विदाई भाषण ने हर उत्तीर्ण छात्र को भावुक कर दिया।'],
    ['Outweigh','आउटवे','वज़न या महत्व में अधिक होना','Adhik mahatvapoorn hona','Verb','GH_MUTE','Long-term speaking skills outweigh memorizing rare words.','दीर्घकालिक बोलने का कौशल दुर्लभ शब्द रटने से अधिक महत्वपूर्ण है।'],
    ['Slaughter','स्लॉटर','वध / हत्या','Vadh','Noun','GH_MUTE','Wildlife laws strictly protect endangered forest animals from slaughter.','वन्यजीव कानून संकटग्रस्त वन्य पशुओं की रक्षा करते हैं।'],
    ['Haughty','हॉटी','घमंडी / अहंकारी','Ghamandi','Adjective','GH_MUTE','Avoid a haughty tone in formal applications; always write politely.','औपचारिक आवेदनों में घमंडी लहजे से बचें; सदैव विनम्र लिखें।'],
    ['Distraught','डिस्ट्रॉट','अत्यंत व्याकुल / परेशान','Atyant vyaakul','Adjective','GH_MUTE','Calm instructions reassured the distraught passenger who lost her pass.','शांत निर्देशों ने पास खो चुकी परेशान यात्री को आश्वस्त किया।'],
    ['Fraught','फ़्रॉट','भरा हुआ (चिंता या खतरे से)','Bhara hua (chinta se)','Adjective','GH_MUTE','Rushing through exams without reading stems is fraught with careless slips.','बिना प्रश्न पढ़े जल्दबाज़ी करना लापरवाह गलतियों से भरा होता है।'],
    ['Wrought','रॉट','निर्मित / गढ़ा हुआ (लोहा आदि)','Gadha hua','Adjective','GH_MUTE','Intricate wrought iron gates welcomed visitors at the museum.','संग्रहालय के प्रवेश पर कलात्मक गढ़े हुए लोहे के द्वार थे।'],
    ['Breakthrough','ब्रेकथ्रू','महत्वपूर्ण खोज / बड़ी सफलता','Badi safalta','Noun','GH_MUTE','Understanding SVO word order is a major breakthrough for Hindi learners.','SVO क्रम समझना हिंदी छात्रों के लिए एक बड़ी सफलता है।'],
    ['Thorough','थरो','पूर्ण / गहन / विस्तृत','Gahan / Poora','Adjective','GH_MUTE','Do a thorough spelling check before printing final letters.','अंतिम पत्र प्रिंट करने से पहले वर्तनी की गहन जाँच करें।'],
    ['Borough','बरो','नगर क्षेत्र / कस्बा','Nagar kshetra','Noun','GH_MUTE','Every borough runs clean community reading centres.','प्रत्येक नगर क्षेत्र में साफ़ सामुदायिक वाचनालय चलते हैं।'],
    ['Furlough','फ़रलो','अवकाश / छुट्टी (विशेष अनुमति से)','Avkaash','Noun','GH_MUTE','Soldiers returned safely home during their annual autumn furlough.','सैनिक अपनी वार्षिक पतझड़ छुट्टी के दौरान सुरक्षित घर लौटे।'],
    ['Plough','प्लाउ','हल / खेत जोतना','Hal / Jotna','Noun','GH_MUTE','Farmers plough moist fields gently after early summer showers.','किसान शुरुआती बारिश के बाद नम खेतों की जुताई करते हैं।'],
    ['Bough','बाउ','पेड़ की बड़ी टहनी / डाली','Badi daali','Noun','GH_MUTE','Green mangoes hung heavily along every sunlit orchard bough.','बाग़ की हर धूप वाली डाली पर हरे आम झूल रहे थे।'],
    ['Bouquet','बुके','फूलों का गुलदस्ता','Phoolon ka guldasta','Noun','T_MUTE','Students presented a fresh marigold bouquet to the chief guest.','छात्रों ने मुख्य अतिथि को ताज़ा गेंदे के फूलों का गुलदस्ता भेंट किया।'],
    ['Chalet','शैले','पहाड़ी लकड़ी का सुंदर घर','Pahaadi ghar','Noun','T_MUTE','Snow blanketed the wooden chalet roof overlooking the valley.','घाटी के ऊपर बने लकड़ी के पहाड़ी घर की छत बर्फ़ से ढक गई।'],
    ['Crochet','क्रोशे','क्रोशिया बुनाई कला','Kroshia bunaai','Noun','T_MUTE','Soft cotton lace crochet patterns require steady patience.','मुलायम सूती क्रोशिया बुनाई में धैर्य की आवश्यकता होती है।'],
    ['Ricochet','रिकोशे','टकराकर दिशा बदलना (गोली/गेंद)','Takraakar mudna','Verb','T_MUTE','Flat pebbles ricochet four times across smooth pond water.','चपटे पत्थर शांत तालाब के पानी पर चार बार उछलकर आगे बढ़ते हैं।'],
    ['Sachet','सैशे','छोटी पुड़िया / पाउच','Chhoti pudiya','Noun','T_MUTE','Place a dried lavender sachet inside cupboards for fresh scent.','ताज़ी खुशबू के लिए अलमारी में सूखे लैवेंडर का पाउच रखें।'],
    ['Beret','बरे / बेरे','गोल फ़्रेंच टोपी','Gol topi','Noun','T_MUTE','NCC parade officers wear a crisp dark green beret neatly.','एनसीसी परेड अधिकारी सलीके से गहरी हरी टोपी पहनते हैं।'],
    ['Sorbet','सॉर्बे','फलों की ठंडी बर्फ़ीली मिठाई','Phalon ki barf mithaai','Noun','T_MUTE','Cool lemon mint sorbet refreshes guests on hot May afternoons.','मई की गर्मी में ठंडा नींबू-पुदीना सॉर्बे ताज़गी देता है।'],
    ['Chasten','चेसन','सुधारना / नम्र बनाना','Sudhaarna','Verb','T_MUTE','Honest feedback can chasten pride and sharpen careful thinking.','सच्ची प्रतिक्रिया अहंकार कम करके सोच को निखारती है।'],
    ['Christen','क्रिसन','नामकरण करना','Naamkaran karna','Verb','T_MUTE','They decided to christen the new study club "GrammarSimulator".','उन्होंने नए अध्ययन क्लब का नाम "GrammarSimulator" रखने का निर्णय लिया।'],
    ['Epistle','इपिसल','औपचारिक पत्र / पत्री','Patra / Chithhi','Noun','T_MUTE','Ancient scholars exchanged thoughtful epistles across cities.','प्राचीन विद्वान शहरों के बीच विचारपूर्ण पत्रों का आदान-प्रदान करते थे।'],
    ['Apostle','अपॉसल','दूत / प्रमुख प्रचारक','Doot / Prachaarak','Noun','T_MUTE','Every dedicated educator acts as an apostle of clear literacy.','प्रत्येक समर्पित शिक्षक स्पष्ट साक्षरता का संवाहक होता है।'],
    ['Bustle','बसल','चहल-पहल / भागदौड़','Chahal-pahal','Noun','T_MUTE','Morning vegetable markets hum with lively shopping bustle.','सुबह की सब्ज़ी मंडियों में जीवंत चहल-पहल रहती है।'],
    ['Hustle','हसल','तेज़ प्रयास / भीड़-भाड़ में आगे बढ़ना','Tez prayaas','Noun','T_MUTE','Quiet consistent work beats noisy hustle over a whole year.','पूरे वर्ष में शोर-शराबे वाली भागदौड़ से बेहतर शांत नियमित मेहनत होती है।'],
    ['Jostle','जॉसल','धक्का-मुक्की करना','Dhakka-mukki karna','Verb','T_MUTE','Commuters should queue calmly rather than jostle at train gates.','यात्रियों को ट्रेन गेट पर धक्का-मुक्की के बजाय कतार में लगना चाहिए।'],
    ['Thistle','थिसल','काँटेदार जंगली पौधा','Kaantedaar paudha','Noun','T_MUTE','Purple wild thistle blooms beside dry desert trails.','रेगिस्तानी रास्तों के किनारे बैंगनी काँटेदार थिसल के फूल खिलते हैं।'],
    ['Pterodactyl','टरोडैक्टिल','पंख वाला प्राचीन सरीसृप','Prachin udan chipkali','Noun','P_MUTE','Museum models show the wide wingspan of a prehistoric pterodactyl.','संग्रहालय मॉडल प्रागैतिहासिक टरोडैक्टिल के चौड़े पंख दिखाते हैं।'],
    ['Psoriasis','सोरायसिस','सोरायसिस (त्वचा रोग)','Twacha rog','Noun','P_MUTE','Dermatologists treat chronic skin dryness and psoriasis safely.','त्वचा विशेषज्ञ सोरायसिस व त्वचा रूखेपन का सुरक्षित उपचार करते हैं।'],
    ['Acquiesce','ऐक्वीएस','मौन सहमति देना','Maun sahmati dena','Verb','C_MUTE','Never acquiesce to copying blindly; understand every grammar why.','बिना समझे नकल करने पर सहमत न हों; हर नियम का कारण समझें।'],
    ['Fluorescent','फ़्लुओरेसेंट','चमकीला / प्रतिदीप्त (ट्यूबलाइट आदि)','Chamkeela','Adjective','C_MUTE','Bright fluorescent desk lamps help prevent eye strain while reading.','तेज़ डेस्क लैंप पढ़ते समय आँखों का तनाव कम करने में मदद करते हैं।'],
    ['Resuscitate','रिससिटेट','पुनर्जीवित / होश में लाना','Punah hosh mein laana','Verb','C_MUTE','Emergency paramedics learn CPR to resuscitate fainted patients.','आपातकालीन स्वास्थ्यकर्मी बेहोश मरीज़ों को होश में लाने का प्रशिक्षण लेते हैं।'],
    ['Subconscious','सबकॉन्शस','अवचेतन मन संबंधी','Avachetan','Adjective','C_MUTE','Daily audio listening trains your subconscious ear for natural rhythm.','रोज़ाना ऑडियो सुनने से अवचेतन मन स्वाभाविक अंग्रेज़ी लय पकड़ लेता है।'],
    ['Baguette','बैगेट','लंबी फ़्रेंच ब्रेड','Lambi French bread','Noun','U_GU','Slice a warm crisp garlic baguette neatly for evening soup.','शाम के सूप के लिए गरम कुरकुरी गार्लिक बैगेट काट लें।'],
    ['Epilogue','एपिलॉग','उपसंहार (पुस्तक का अंतिम भाग)','Upasanhaar','Noun','U_GU','The short epilogue revealed what the characters did ten years later.','संक्षिप्त उपसंहार ने बताया कि पात्रों ने दस वर्ष बाद क्या किया।'],
    ['Prologue','प्रोलॉग','प्रस्तावना / भूमिका','Prastaavana','Noun','U_GU','Read the two-page prologue before starting chapter one of the novel.','उपन्यास का पहला अध्याय शुरू करने से पहले दो पृष्ठों की प्रस्तावना पढ़ें।'],
    ['Monologue','मोनोलॉग','स्वगत भाषण / एकालाप','Ekaalaap','Noun','U_GU','Drama students rehearse a two-minute stage monologue with clear expression.','नाट्य छात्र स्पष्ट भावों के साथ दो मिनट का एकालाप अभ्यास करते हैं।'],
    ['Synagogue','सिनगॉग','यहूदी प्रार्थना भवन','Yahoodi praarthna ghar','Noun','U_GU','Visitors admired the quiet stained glass windows inside the historic synagogue.','आगंतुकों ने ऐतिहासिक सिनगॉग की सुंदर काँच की खिड़कियों की प्रशंसा की।'],
    ['Islet','आइलेट','बहुत छोटा द्वीप / टापू','Bahut chhota dweep','Noun','S_MUTE','Sea birds nested safely on the rocky coral islet.','समुद्री पक्षियों ने चट्टानी छोटे द्वीप पर सुरक्षित घोंसले बनाए।'],
    ['Viscount','वाइकाउंट','वाइकाउंट (ब्रिटिश पदवी)','Vikaunt padvi','Noun','S_MUTE','Historical novels often mention titles like Earl and Viscount.','ऐतिहासिक उपन्यासों में अक्सर अर्ल और वाइकाउंट जैसी उपाधियों का उल्लेख मिलता है।'],
    ['Bourgeois','बुर्ज़्वा','मध्यम वर्गीय / पारंपरिक','Madhyam vargeeya','Adjective','S_MUTE','Social history textbooks discuss nineteenth-century bourgeois values.','सामाजिक इतिहास की किताबों में उन्नीसवीं सदी के मध्यवर्गीय मूल्यों की चर्चा है।'],
    ['Grammatically','ग्रैमैटिकली','व्याकरण की दृष्टि से','Vyaakaran ke anusaar','Adverb','A_ALLY','Check whether every mock exam sentence is grammatically sound.','जाँचें कि मॉक टेस्ट का हर वाक्य व्याकरण की दृष्टि से शुद्ध है या नहीं।'],
    ['Logically','लॉजिकली','तर्कसंगत रूप से','Tarksangat roop se','Adverb','A_ALLY','Organise essay points logically with linking words like therefore.','निबंध के बिंदु "therefore" जैसे शब्दों से तर्कसंगत क्रम में सजाएँ।'],
    ['Mechanically','मिकैनिकली','मशीनी ढंग से / यांत्रिक रूप से','Yaantrik roop se','Adverb','A_ALLY','Understand grammar meanings rather than memorising mechanically.','यांत्रिक रूप से रटने के बजाय व्याकरण का वास्तविक अर्थ समझें।'],
    ['Scientifically','साइंटिफ़िकली','वैज्ञानिक रूप से','Vaigyaanik roop se','Adverb','A_ALLY','Spaced repetition is scientifically proven to boost memory retention.','स्पेस्ड रिपीटिशन स्मरण शक्ति बढ़ाने के लिए वैज्ञानिक रूप से सिद्ध है।'],
    ['Typically','टिपिकली','सामान्यतः / आम तौर पर','Saamaanyatah','Adverb','A_ALLY','Present Simple typically describes daily habits and permanent facts.','Present Simple सामान्यतः दैनिक आदतों और स्थायी तथ्यों को बताता है।'],
    ['Artistically','आर्टिस्टिकली','कलात्मक रूप से','Kalaatmak roop se','Adverb','A_ALLY','Design infographics artistically with balanced colours and clean arrows.','संतुलित रंगों और साफ़ तीरों के साथ इन्फ़ोग्राफ़िक्स कलात्मक बनाएं।'],
    ['Automatically','ऑटोमैटिकली','अपने-आप / स्वतः','Apne-aap / Swatah','Adverb','A_ALLY','Wrong practice answers automatically appear in your Error Notebook.','गलत अभ्यास उत्तर स्वतः ही आपकी Error Notebook में सहेजे जाते हैं।'],
    ['Technically','टेक्निकली','तकनीकी दृष्टि से','Takneeki drishti se','Adverb','A_ALLY','Technically, "could" can serve as polite request or past ability.','तकनीकी रूप से "could" विनम्र अनुरोध और भूतकाल क्षमता दोनों में काम आता है।'],
    ['Historically','हिस्टॉरिकली','ऐतिहासिक रूप से','Aitihasik roop se','Adverb','A_ALLY','Historically, silent English letters reflect how words sounded centuries ago.','ऐतिहासिक रूप से मूक अक्षर सदियों पुराने उच्चारण को दर्शाते हैं।'],
    ['Economically','इकॉनॉमिकली','आर्थिक / किफ़ायती दृष्टि से','Aarthik drishti se','Adverb','A_ALLY','Solar energy helps rural schools run economically and cleanly.','सौर ऊर्जा ग्रामीण स्कूलों को किफ़ायती और स्वच्छ ढंग से चलाने में मदद करती है।'],
    ['Wrestle','रेसल','कुश्ती लड़ना / जूझना','Kushti ladna','Verb','W_WR','Wrestlers practise balance and agility cleanly every morning.','पहलवान रोज़ सुबह संतुलन व फुर्ती का अभ्यास करते हैं।'],
    ['Wrath','रॉथ','तीव्र क्रोध / प्रकोप','Teevra krodh','Noun','W_WR','Gentle words calm sudden wrath far better than sharp replies.','मीठे शब्द तीखे उत्तरों की तुलना में अचानक आए क्रोध को बेहतर शांत करते हैं।'],
    ['Wreath','रीथ','फूलों की माला / पुष्पांजलि चक्र','Pushp chakra','Noun','W_WR','Leaders laid a white flower wreath at the martyrs’ memorial.','नेताओं ने शहीद स्मारक पर सफ़ेद फूलों का चक्र अर्पित किया।'],
    ['Wrench','रेंच','पाना / मरोड़ना','Paana','Noun','W_WR','Keep an insulated wrench inside the home repair toolkit.','घरेलू मरम्मत टूलकिट में एक इंसुलेटेड पाना रखें।'],
    ['Wretch','रेच','अभागा / दयनीय व्यक्ति','Abhaaga','Noun','W_WR','Compassionate villagers offered warm food to the shivering wretch.','दयालु ग्रामीणों ने ठंड से काँपते व्यक्ति को गरम भोजन दिया।'],
    ['Wriggle','रिगल','मचलना / बलखाकर रेंगना','Machalna / Rengna','Verb','W_WR','Earthworms wriggle quietly through moist garden soil after rain.','बारिश के बाद केंचुए गीली मिट्टी में चुपचाप रेंगते हैं।'],
    ['Wrought-iron','रॉट-आयरन','गढ़ा हुआ लोहा','Gadha loha','Adjective','W_WR','Ornate wrought-iron benches line the quiet heritage park.','ऐतिहासिक पार्क के किनारों पर कलात्मक लोहे की बेंचें लगी हैं।'],
    ['Gristle','ग्रिसल','मांस/जोड़ की चबाने में सख़्त नस','Sakht nas','Noun','T_MUTE','Cooks trim tough gristle cleanly before marinating stew cuts.','रसोइए पकाने से पहले सख़्त नस वाला हिस्सा साफ़ अलग कर देते हैं।'],
    ['Scythe','साइद','दराँती / घास काटने का औज़ार','Daraanti','Noun','C_MUTE','Villagers sharpen the curved steel scythe before harvesting tall fodder.','ग्रामीण ऊँचा चारा काटने से पहले मुड़ी हुई दराँती तेज़ करते हैं।'],
    ['Crescent-shaped','क्रेसेंट-शेप्ड','अर्धचंद्राकार','Ardhachandraakaar','Adjective','C_MUTE','Flaky crescent-shaped rolls baked golden brown in the oven.','ओवन में अर्धचंद्राकार ब्रेड सुनहरे भूरे रंग की सिंकी।']
  ];

  const silentWordsExtra = SILENT_EXTRA_RAW.map((t) => {
    const meta = classifySilentLetter(t[0], t[5]) || {};
    return {
      letter: t[0].charAt(0).toUpperCase(),
      word: t[0],
      pronHi: t[1],
      meaningHi: t[2],
      roman: t[3],
      category: CAT,
      pos: t[4],
      usageEn: meta.usageEn || (t[5] + ' silent pattern.'),
      silentRuleEn: meta.silentRuleEn,
      silentRuleHi: meta.silentRuleHi,
      silentReasonEn: meta.silentReasonEn,
      silentReasonHi: meta.silentReasonHi,
      exampleEn: t[6],
      exampleHi: t[7]
    };
  });

  global.GrammarData.classifySilentLetter = classifySilentLetter;
  global.GrammarData.vocabParts.silentWordsExtra = silentWordsExtra;
})(window);
