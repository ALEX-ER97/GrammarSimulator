/* ==========================================================================
   GrammarSimulator — Root Words, Prefixes/Suffixes, Collocations, Phrasal Matrix & Cloze Passages
   ========================================================================== */
(function (global) {
  'use strict';

  const ROOTS = [
    { root: 'spect / spic', origin: 'Latin', meaningEn: 'to look, see', meaningHi: 'देखना / निरीक्षण करना', examples: [
      { word: 'inspect', breakdown: 'in (into) + spect', meaningHi: 'जाँच करना / निरीक्षण करना' },
      { word: 'respect', breakdown: 're (back/again) + spect', meaningHi: 'सम्मान करना' },
      { word: 'spectator', breakdown: 'spect + ator (person)', meaningHi: 'दर्शक' },
      { word: 'perspective', breakdown: 'per (through) + spect + ive', meaningHi: 'दृष्टिकोण / नज़रया' }
    ]},
    { root: 'port', origin: 'Latin', meaningEn: 'to carry, bring', meaningHi: 'ले जाना / ढोना', examples: [
      { word: 'transport', breakdown: 'trans (across) + port', meaningHi: 'परिवहन / एक स्थान से दूसरे ले जाना' },
      { word: 'export', breakdown: 'ex (out) + port', meaningHi: 'निर्यात करना' },
      { word: 'import', breakdown: 'in (in) + port', meaningHi: 'आयात करना' },
      { word: 'portable', breakdown: 'port + able (capable)', meaningHi: 'आसानी से ले जाने योग्य' }
    ]},
    { root: 'dict', origin: 'Latin', meaningEn: 'to say, speak, declare', meaningHi: 'कहना / बोलना', examples: [
      { word: 'predict', breakdown: 'pre (before) + dict', meaningHi: 'भविष्यवाणी करना' },
      { word: 'dictionary', breakdown: 'dict + ary (place/book)', meaningHi: 'शब्दकोश' },
      { word: 'contradict', breakdown: 'contra (against) + dict', meaningHi: 'खंडन करना / विरोध में बोलना' },
      { word: 'verdict', breakdown: 'ver (true) + dict', meaningHi: 'न्यायालय का फ़ैसला' }
    ]},
    { root: 'scrib / script', origin: 'Latin', meaningEn: 'to write', meaningHi: 'लिखना', examples: [
      { word: 'describe', breakdown: 'de (down) + scrib', meaningHi: 'वर्णन करना' },
      { word: 'prescription', breakdown: 'pre + script + ion', meaningHi: 'डॉक्टर की दवा पर्ची' },
      { word: 'manuscript', breakdown: 'manu (hand) + script', meaningHi: 'पांडुलिपि (हाथ से लिखा)' },
      { word: 'subscribe', breakdown: 'sub (under) + scrib', meaningHi: 'सदस्यता लेना' }
    ]},
    { root: 'bio', origin: 'Greek', meaningEn: 'life, living organism', meaningHi: 'जीवन / जीवित', examples: [
      { word: 'biology', breakdown: 'bio + logy (study)', meaningHi: 'जीव विज्ञान' },
      { word: 'biography', breakdown: 'bio + graphy (writing)', meaningHi: 'जीवनी' },
      { word: 'autobiography', breakdown: 'auto (self) + bio + graphy', meaningHi: 'आत्मकथा' },
      { word: 'antibiotic', breakdown: 'anti (against) + bio + tic', meaningHi: 'जीवाणुरोधी दवा' }
    ]},
    { root: 'tele', origin: 'Greek', meaningEn: 'far, distant', meaningHi: 'दूर / दूरस्थ', examples: [
      { word: 'telephone', breakdown: 'tele + phone (sound)', meaningHi: 'दूरभाष (टेलीफ़ोन)' },
      { word: 'television', breakdown: 'tele + vision (sight)', meaningHi: 'दूरदर्शन' },
      { word: 'telescope', breakdown: 'tele + scope (look)', meaningHi: 'दूरबीन' },
      { word: 'telepathy', breakdown: 'tele + pathy (feeling)', meaningHi: 'मन की बात दूर से समझना' }
    ]},
    { root: 'graph / gram', origin: 'Greek', meaningEn: 'to write, draw, record', meaningHi: 'लिखना / चित्र बनाना', examples: [
      { word: 'autograph', breakdown: 'auto (self) + graph', meaningHi: 'हस्ताक्षर (ऑटोग्राफ़)' },
      { word: 'photograph', breakdown: 'photo (light) + graph', meaningHi: 'छायाचित्र / फ़ोटो' },
      { word: 'grammar', breakdown: 'gram + ar', meaningHi: 'व्याकरण' },
      { word: 'diagram', breakdown: 'dia (across) + gram', meaningHi: 'आरेख / चित्र' }
    ]},
    { root: 'aud / audit', origin: 'Latin', meaningEn: 'to hear, listen', meaningHi: 'सुनना', examples: [
      { word: 'audience', breakdown: 'aud + ience', meaningHi: 'श्रोतागण / दर्शक' },
      { word: 'audible', breakdown: 'aud + ible (able)', meaningHi: 'सुनने योग्य' },
      { word: 'auditorium', breakdown: 'audit + orium (place)', meaningHi: 'सभागार' },
      { word: 'audition', breakdown: 'audit + ion', meaningHi: 'कला/स्वर परीक्षण' }
    ]},
    { root: 'vis / vid', origin: 'Latin', meaningEn: 'to see', meaningHi: 'देखना', examples: [
      { word: 'visible', breakdown: 'vis + ible', meaningHi: 'दिखाई देने योग्य' },
      { word: 'vision', breakdown: 'vis + ion', meaningHi: 'दृष्टि / नज़रिया' },
      { word: 'video', breakdown: 'vid + eo', meaningHi: 'चलचित्र / वीडियो' },
      { word: 'evidence', breakdown: 'e (out) + vid + ence', meaningHi: 'सबूत / प्रमाण' }
    ]},
    { root: 'chron', origin: 'Greek', meaningEn: 'time', meaningHi: 'समय / काल', examples: [
      { word: 'chronological', breakdown: 'chron + logy + ical', meaningHi: 'कालक्रमानुसार (समय क्रम में)' },
      { word: 'chronic', breakdown: 'chron + ic', meaningHi: 'लंबे समय से चला आ रहा (रोग)' },
      { word: 'synchronize', breakdown: 'syn (together) + chron + ize', meaningHi: 'एक ही समय पर मिलाना' },
      { word: 'chronicle', breakdown: 'chron + icle', meaningHi: 'ऐतिहासिक वृत्तांत' }
    ]},
    { root: 'geo', origin: 'Greek', meaningEn: 'earth, land', meaningHi: 'पृथ्वी / भूमि', examples: [
      { word: 'geography', breakdown: 'geo + graphy', meaningHi: 'भूगोल' },
      { word: 'geology', breakdown: 'geo + logy', meaningHi: 'भूविज्ञान' },
      { word: 'geometry', breakdown: 'geo + metry (measure)', meaningHi: 'ज्यामिति / रेखागणित' }
    ]},
    { root: 'log / logy', origin: 'Greek', meaningEn: 'word, study, reason', meaningHi: 'शब्द / अध्ययन / तर्क', examples: [
      { word: 'dialogue', breakdown: 'dia (two/across) + logue', meaningHi: 'संवाद / बातचीत' },
      { word: 'apology', breakdown: 'apo (away) + logy', meaningHi: 'क्षमा-याचना / माफ़ी' },
      { word: 'logic', breakdown: 'log + ic', meaningHi: 'तर्कशास्त्र' },
      { word: 'prologue', breakdown: 'pro (before) + logue', meaningHi: 'प्रस्तावना / भूमिका' }
    ]},
    { root: 'rupt', origin: 'Latin', meaningEn: 'to break, burst', meaningHi: 'टूटना / फटना', examples: [
      { word: 'interrupt', breakdown: 'inter (between) + rupt', meaningHi: 'बात काटना / व्यवधान डालना' },
      { word: 'erupt', breakdown: 'e (out) + rupt', meaningHi: 'फूट पड़ना (ज्वालामुखी)' },
      { word: 'corrupt', breakdown: 'cor (together) + rupt', meaningHi: 'भ्रष्ट / विकृत' },
      { word: 'bankrupt', breakdown: 'bank + rupt', meaningHi: 'दिवालिया' }
    ]},
    { root: 'struct', origin: 'Latin', meaningEn: 'to build', meaningHi: 'निर्माण करना / बनाना', examples: [
      { word: 'construct', breakdown: 'con (together) + struct', meaningHi: 'निर्माण करना' },
      { word: 'destruct', breakdown: 'de (down) + struct', meaningHi: 'नष्ट करना' },
      { word: 'instruct', breakdown: 'in + struct', meaningHi: 'निर्देश देना / सिखाना' },
      { word: 'infrastructure', breakdown: 'infra (below) + struct + ure', meaningHi: 'बुनियादी ढाँचा' }
    ]},
    { root: 'tract', origin: 'Latin', meaningEn: 'to pull, drag, draw', meaningHi: 'खींचना', examples: [
      { word: 'attract', breakdown: 'at (to) + tract', meaningHi: 'आकर्षित करना' },
      { word: 'distract', breakdown: 'dis (away) + tract', meaningHi: 'ध्यान भटकाना' },
      { word: 'extract', breakdown: 'ex (out) + tract', meaningHi: 'निचोड़ या सार निकालना' },
      { word: 'tractor', breakdown: 'tract + or', meaningHi: 'खेत जोतने/खींचने वाला वाहन' }
    ]},
    { root: 'cred', origin: 'Latin', meaningEn: 'to believe, trust', meaningHi: 'विश्वास करना', examples: [
      { word: 'credit', breakdown: 'cred + it', meaningHi: 'साख / श्रेय / उधार' },
      { word: 'credible', breakdown: 'cred + ible', meaningHi: 'विश्वसनीय' },
      { word: 'incredible', breakdown: 'in (not) + cred + ible', meaningHi: 'अविश्वसनीय / अद्भुत' },
      { word: 'creed', breakdown: 'cred', meaningHi: 'विश्वास / मत' }
    ]},
    { root: 'bene / bon', origin: 'Latin', meaningEn: 'good, well', meaningHi: 'अच्छा / भला / शुभ', examples: [
      { word: 'benefit', breakdown: 'bene + fit (do)', meaningHi: 'लाभ / फ़ायदा' },
      { word: 'benevolent', breakdown: 'bene + vol (wish) + ent', meaningHi: 'परोपकारी / दयालु' },
      { word: 'bonus', breakdown: 'bon + us', meaningHi: 'अतिरिक्त लाभ / बोनस' },
      { word: 'beneficial', breakdown: 'bene + fic + ial', meaningHi: 'लाभदायक' }
    ]},
    { root: 'mal', origin: 'Latin', meaningEn: 'bad, evil, ill', meaningHi: 'बुरा / ख़राब / अशुभ', examples: [
      { word: 'malnutrition', breakdown: 'mal + nutrition', meaningHi: 'कुपोषण' },
      { word: 'malfunction', breakdown: 'mal + function', meaningHi: 'ख़राबी से काम न करना' },
      { word: 'malice', breakdown: 'mal + ice', meaningHi: 'द्वेष / बुरी भावना' },
      { word: 'dismal', breakdown: 'dis + mal', meaningHi: 'निराशाजनक / उदास' }
    ]},
    { root: 'aqua / hydr', origin: 'Latin/Greek', meaningEn: 'water', meaningHi: 'जल / पानी', examples: [
      { word: 'aquarium', breakdown: 'aqua + rium (place)', meaningHi: 'मछलीघर (जलपात्र)' },
      { word: 'aquatic', breakdown: 'aqua + tic', meaningHi: 'जलीय (पानी में रहने वाला)' },
      { word: 'dehydrate', breakdown: 'de (remove) + hydr + ate', meaningHi: 'पानी की कमी होना' },
      { word: 'hydroelectric', breakdown: 'hydr + electric', meaningHi: 'जल-विद्युत' }
    ]},
    { root: 'phon / son', origin: 'Greek/Latin', meaningEn: 'sound, voice', meaningHi: 'ध्वनि / आवाज़', examples: [
      { word: 'phonics', breakdown: 'phon + ics', meaningHi: 'ध्वनि-विज्ञान / उच्चारण शिक्षा' },
      { word: 'microphone', breakdown: 'micro (small) + phone', meaningHi: 'माइक (आवाज़ बड़ा करने वाला)' },
      { word: 'symphony', breakdown: 'sym (together) + phon + y', meaningHi: 'मधुर संगीत-ताल' },
      { word: 'supersonic', breakdown: 'super (above) + son + ic', meaningHi: 'ध्वनि से भी तेज़' }
    ]},
    { root: 'auto', origin: 'Greek', meaningEn: 'self, by oneself', meaningHi: 'स्वयं / अपने-आप', examples: [
      { word: 'automatic', breakdown: 'auto + mat + ic', meaningHi: 'स्वचालित' },
      { word: 'automobile', breakdown: 'auto + mob (move) + ile', meaningHi: 'मोटर गाड़ी' },
      { word: 'autonomous', breakdown: 'auto + nom (law) + ous', meaningHi: 'स्वायत्त / स्वतंत्र' }
    ]},
    { root: 'path / pass', origin: 'Greek/Latin', meaningEn: 'feeling, emotion, suffering', meaningHi: 'भावना / संवेदना / पीड़ा', examples: [
      { word: 'empathy', breakdown: 'em (in) + path + y', meaningHi: 'समानुभूति (दूसरे का दुख समझना)' },
      { word: 'sympathy', breakdown: 'sym (with) + path + y', meaningHi: 'सहानुभूति' },
      { word: 'apathy', breakdown: 'a (no) + path + y', meaningHi: 'उदासीनता' },
      { word: 'compassion', breakdown: 'com + pass + ion', meaningHi: 'करुणा / दया' }
    ]},
    { root: 'micro / macro', origin: 'Greek', meaningEn: 'small / large', meaningHi: 'सूक्ष्म (छोटा) / विशाल (बड़ा)', examples: [
      { word: 'microscope', breakdown: 'micro + scope', meaningHi: 'सूक्ष्मदर्शी' },
      { word: 'microwave', breakdown: 'micro + wave', meaningHi: 'सूक्ष्म तरंग' },
      { word: 'macroeconomics', breakdown: 'macro + economics', meaningHi: 'समष्टि अर्थशास्त्र' }
    ]},
    { root: 'phil', origin: 'Greek', meaningEn: 'love, fondness', meaningHi: 'प्रेम / अनुराग', examples: [
      { word: 'philosophy', breakdown: 'phil + soph (wisdom) + y', meaningHi: 'दर्शनशास्त्र (ज्ञान से प्रेम)' },
      { word: 'philanthropist', breakdown: 'phil + anthrop (human)', meaningHi: 'परोपकारी / मानव-प्रेमी' },
      { word: 'bibliophile', breakdown: 'biblio (book) + phil', meaningHi: 'पुस्तक-प्रेमी' }
    ]},
    { root: 'phob', origin: 'Greek', meaningEn: 'fear, dread', meaningHi: 'डर / भय', examples: [
      { word: 'claustrophobia', breakdown: 'claustro (closed) + phobia', meaningHi: 'बंद जगह का डर' },
      { word: 'hydrophobia', breakdown: 'hydro + phobia', meaningHi: 'पानी से डर' },
      { word: 'acrophobia', breakdown: 'acro (height) + phobia', meaningHi: 'ऊँचाई से डर' }
    ]},
    { root: 'omni / pan', origin: 'Latin/Greek', meaningEn: 'all, every', meaningHi: 'सब / सर्व / संपूर्ण', examples: [
      { word: 'omnipresent', breakdown: 'omni + present', meaningHi: 'सर्वव्यापी (हर जगह मौजूद)' },
      { word: 'omnipotent', breakdown: 'omni + potent (power)', meaningHi: 'सर्वशक्तिमान' },
      { word: 'pandemic', breakdown: 'pan + dem (people) + ic', meaningHi: 'विश्वव्यापी महामारी' },
      { word: 'panorama', breakdown: 'pan + orama (view)', meaningHi: 'विस्तृत दृश्य' }
    ]},
    { root: 'mit / miss', origin: 'Latin', meaningEn: 'to send', meaningHi: 'भेजना', examples: [
      { word: 'transmit', breakdown: 'trans + mit', meaningHi: 'प्रसारित करना / भेजना' },
      { word: 'admit', breakdown: 'ad + mit', meaningHi: 'प्रवेश देना / स्वीकार करना' },
      { word: 'mission', breakdown: 'miss + ion', meaningHi: 'उद्देश्य / अभियान' },
      { word: 'dismiss', breakdown: 'dis (away) + miss', meaningHi: 'ख़ारिज / बर्खास्त करना' }
    ]},
    { root: 'duc / duct', origin: 'Latin', meaningEn: 'to lead, guide', meaningHi: 'नेतृत्व करना / ले जाना', examples: [
      { word: 'educate', breakdown: 'e (out) + duc + ate', meaningHi: 'शिक्षित करना' },
      { word: 'conduct', breakdown: 'con + duct', meaningHi: 'संचालन / आचरण करना' },
      { word: 'introduce', breakdown: 'intro (inward) + duc', meaningHi: 'परिचय कराना' },
      { word: 'produce', breakdown: 'pro (forward) + duc', meaningHi: 'उत्पादन करना' }
    ]},
    { root: 'form', origin: 'Latin', meaningEn: 'shape, structure', meaningHi: 'आकार / रूप', examples: [
      { word: 'transform', breakdown: 'trans + form', meaningHi: 'रूप बदलना' },
      { word: 'uniform', breakdown: 'uni (one) + form', meaningHi: 'एकसमान / वर्दी' },
      { word: 'reform', breakdown: 're (again) + form', meaningHi: 'सुधार करना' },
      { word: 'inform', breakdown: 'in + form', meaningHi: 'सूचित करना' }
    ]},
    { root: 'ject', origin: 'Latin', meaningEn: 'to throw, cast', meaningHi: 'फेंकना / डालना', examples: [
      { word: 'reject', breakdown: 're (back) + ject', meaningHi: 'अस्वीकार करना' },
      { word: 'project', breakdown: 'pro (forward) + ject', meaningHi: 'परियोजना / आगे प्रस्तुत करना' },
      { word: 'inject', breakdown: 'in + ject', meaningHi: 'सुई या भीतर डालना' },
      { word: 'object', breakdown: 'ob (against) + ject', meaningHi: 'वस्तु / आपत्ति करना' }
    ]},
    { root: 'ven / vent', origin: 'Latin', meaningEn: 'to come', meaningHi: 'आना', examples: [
      { word: 'invent', breakdown: 'in + vent', meaningHi: 'आविष्कार करना' },
      { word: 'prevent', breakdown: 'pre (before) + vent', meaningHi: 'रोकना' },
      { word: 'event', breakdown: 'e (out) + vent', meaningHi: 'घटना / कार्यक्रम' },
      { word: 'convenient', breakdown: 'con + ven + ient', meaningHi: 'सुविधाजनक' }
    ]},
    { root: 'voc / vok', origin: 'Latin', meaningEn: 'voice, call', meaningHi: 'पुकारना / आवाज़', examples: [
      { word: 'vocabulary', breakdown: 'voc + abul + ary', meaningHi: 'शब्दावली' },
      { word: 'vocal', breakdown: 'voc + al', meaningHi: 'मुखर / स्वर संबंधी' },
      { word: 'advocate', breakdown: 'ad + voc + ate', meaningHi: 'समर्थन करना / वकील' },
      { word: 'provoke', breakdown: 'pro + vok', meaningHi: 'उकसाना' }
    ]},
    { root: 'therm', origin: 'Greek', meaningEn: 'heat, temperature', meaningHi: 'ऊष्मा / गर्मी / तापमान', examples: [
      { word: 'thermometer', breakdown: 'therm + meter (measure)', meaningHi: 'तापमापी (थर्मामीटर)' },
      { word: 'thermal', breakdown: 'therm + al', meaningHi: 'ऊष्मीय / गरम' },
      { word: 'thermos', breakdown: 'therm + os', meaningHi: 'ताप-रक्षक बोतल' }
    ]},
    { root: 'multi / poly', origin: 'Latin/Greek', meaningEn: 'many, much', meaningHi: 'अनेक / बहुत', examples: [
      { word: 'multilingual', breakdown: 'multi + lingua (language)', meaningHi: 'बहुभाषी' },
      { word: 'multiply', breakdown: 'multi + ply (fold)', meaningHi: 'गुणा करना / बढ़ाना' },
      { word: 'polygon', breakdown: 'poly + gon (angle)', meaningHi: 'बहुभुज' }
    ]},
    { root: 'uni / mono', origin: 'Latin/Greek', meaningEn: 'one, single', meaningHi: 'एक / एकल', examples: [
      { word: 'unique', breakdown: 'uni + que', meaningHi: 'अद्वितीय / अनोखा' },
      { word: 'unity', breakdown: 'uni + ty', meaningHi: 'एकता' },
      { word: 'monologue', breakdown: 'mono + logue', meaningHi: 'एकल भाषण / स्वगत कथन' }
    ]},
    { root: 'bi / di', origin: 'Latin/Greek', meaningEn: 'two, twice', meaningHi: 'दो / दुगुना', examples: [
      { word: 'bilingual', breakdown: 'bi + lingual', meaningHi: 'द्विभाषी (दो भाषाओं वाला)' },
      { word: 'bicycle', breakdown: 'bi + cycle (wheel)', meaningHi: 'साइकिल (दो पहिया)' },
      { word: 'dilemma', breakdown: 'di + lemma', meaningHi: 'दुविधा (दो विकल्पों में उलझन)' }
    ]}
  ];

  const AFFIXES = [
    { affix: 'un-', type: 'Prefix', meaningEn: 'not / opposite of', meaningHi: 'नहीं / उल्टा अर्थ', examples: ['unhappy (नाखुश)', 'unfair (अनुचित)', 'unlock (ताला खोलना)', 'unknown (अनजान)'] },
    { affix: 'dis-', type: 'Prefix', meaningEn: 'not / apart / reverse', meaningHi: 'अभाव / विपरीत / अलग', examples: ['disagree (असहमत)', 'dishonest (बेईमान)', 'disappear (गायब होना)', 'disconnect (संपर्क टूटना)'] },
    { affix: 're-', type: 'Prefix', meaningEn: 'again / back', meaningHi: 'फिर से / पुनः', examples: ['rewrite (दोबारा लिखना)', 'rebuild (पुनर्निर्माण)', 'return (वापस आना)', 'review (समीक्षा करना)'] },
    { affix: 'pre-', type: 'Prefix', meaningEn: 'before', meaningHi: 'पहले / पूर्व', examples: ['preview (पूर्वालोकन)', 'prepare (तैयारी करना)', 'prehistoric (प्रागैतिहासिक)', 'prepay (पहले भुगतान)'] },
    { affix: 'mis-', type: 'Prefix', meaningEn: 'wrongly / badly', meaningHi: 'गलत / अनुचित ढंग से', examples: ['misunderstand (गलत समझना)', 'misspell (गलत वर्तनी)', 'mislead (गुमराह करना)', 'misuse (दुरुपयोग)'] },
    { affix: 'in- / im- / il- / ir-', type: 'Prefix', meaningEn: 'not / without', meaningHi: 'नहीं / बिना', examples: ['invisible (अदृश्य)', 'impossible (असंभव)', 'illegal (गैरकानूनी)', 'irregular (अनियमित)'] },
    { affix: 'sub-', type: 'Prefix', meaningEn: 'under / below', meaningHi: 'नीचे / उप-', examples: ['submarine (पनडुब्बी)', 'subway (भूमिगत मार्ग)', 'subtopic (उप-विषय)', 'subtract (घटाना)'] },
    { affix: 'inter-', type: 'Prefix', meaningEn: 'between / among', meaningHi: 'आपस में / अंतर-', examples: ['international (अंतरराष्ट्रीय)', 'internet (अंतरजाल)', 'interact (बातचीत करना)', 'interview (साक्षात्कार)'] },
    { affix: 'over- / under-', type: 'Prefix', meaningEn: 'excessive / insufficient', meaningHi: 'अत्यधिक / अपर्याप्त', examples: ['overconfident (अति-आत्मविश्वासी)', 'overcome (काबू पाना)', 'understand (समझना)', 'underpaid (कम वेतन वाला)'] },
    { affix: 'anti-', type: 'Prefix', meaningEn: 'against / opposed', meaningHi: 'विरोधी / प्रति-', examples: ['antibiotic (जीवाणुरोधी)', 'antivirus (वायरसरोधी)', 'antisocial (समाज-विरोधी)'] },
    { affix: '-tion / -sion', type: 'Suffix', meaningEn: 'act or state (turns verb into noun)', meaningHi: 'क्रिया से भाववाचक संज्ञा बनाना', examples: ['education (शिक्षा)', 'information (जानकारी)', 'decision (निर्णय)', 'celebration (उत्सव)'] },
    { affix: '-ment', type: 'Suffix', meaningEn: 'result or action (noun)', meaningHi: 'परिणाम या कार्य (संज्ञा)', examples: ['improvement (सुधार)', 'agreement (समझौता)', 'development (विकास)', 'enjoyment (आनंद)'] },
    { affix: '-ness', type: 'Suffix', meaningEn: 'state or quality (adjective -> noun)', meaningHi: 'गुण या अवस्था (संज्ञा)', examples: ['kindness (दयालुता)', 'happiness (खुशी)', 'darkness (अँधेरा)', 'honesty/neatness (सफ़ाई)'] },
    { affix: '-able / -ible', type: 'Suffix', meaningEn: 'capable of being (adjective)', meaningHi: 'करने योग्य (विशेषण)', examples: ['readable (पढ़ने योग्य)', 'comfortable (आरामदायक)', 'possible (संभव)', 'reliable (भरोसेमंद)'] },
    { affix: '-ful / -less', type: 'Suffix', meaningEn: 'full of / without', meaningHi: 'से भरपूर / के बिना', examples: ['hopeful (आशावादी)', 'hopeless (निराश)', 'careful (सावधान)', 'careless (लापरवाह)'] },
    { affix: '-ly', type: 'Suffix', meaningEn: 'in the manner of (adverb)', meaningHi: 'किसी ढंग से (क्रिया विशेषण)', examples: ['quickly (जल्दी से)', 'politely (विनम्रता से)', 'clearly (स्पष्ट रूप से)', 'happily (खुशी से)'] },
    { affix: '-er / -or / -ist', type: 'Suffix', meaningEn: 'person who does something', meaningHi: 'कार्य करने वाला व्यक्ति', examples: ['teacher (शिक्षक)', 'writer (लेखक)', 'scientist (वैज्ञानिक)', 'actor (अभिनेता)'] },
    { affix: '-ize / -ise / -ify', type: 'Suffix', meaningEn: 'to make or cause to become (verb)', meaningHi: 'बनाना / परिवर्तित करना (क्रिया)', examples: ['simplify (सरल बनाना)', 'purify (शुद्ध करना)', 'organize (व्यवस्थित करना)', 'modernize (आधुनिक बनाना)'] }
  ];

  const COLLOCATIONS = [
    { head: 'Make', phrase: 'make a mistake', hi: 'गलती करना', mistake: 'do a mistake ❌', exEn: 'Everyone makes mistakes while learning.', exHi: 'सीखते समय हर कोई गलती करता है।' },
    { head: 'Make', phrase: 'make a decision', hi: 'निर्णय लेना', mistake: 'take a decision (less idiomatic) ❌', exEn: 'She made a wise decision quickly.', exHi: 'उसने जल्दी से एक समझदार निर्णय लिया।' },
    { head: 'Make', phrase: 'make progress', hi: 'प्रगति करना', mistake: 'do progress ❌', exEn: 'You are making steady progress in English.', exHi: 'आप अंग्रेज़ी में लगातार प्रगति कर रहे हैं।' },
    { head: 'Make', phrase: 'make an effort', hi: 'प्रयास करना', mistake: 'do an effort ❌', exEn: 'Make an effort to speak politely.', exHi: 'विनम्रता से बोलने का प्रयास करें।' },
    { head: 'Make', phrase: 'make noise', hi: 'शोर मचाना', mistake: 'do noise ❌', exEn: 'Do not make noise in the library.', exHi: 'पुस्तकालय में शोर मत मचाओ।' },
    { head: 'Do', phrase: 'do homework / housework', hi: 'गृहकार्य / घर का काम करना', mistake: 'make homework ❌', exEn: 'Rohan does his homework before dinner.', exHi: 'रोहन रात के खाने से पहले अपना गृहकार्य करता है।' },
    { head: 'Do', phrase: 'do your best', hi: 'अपना सर्वश्रेष्ठ प्रयास करना', mistake: 'make your best ❌', exEn: 'Always do your best in exams.', exHi: 'परीक्षाओं में हमेशा अपना सर्वश्रेष्ठ करें।' },
    { head: 'Do', phrase: 'do a favour', hi: 'किसी की मदद / उपकार करना', mistake: 'make a favour ❌', exEn: 'Could you do me a small favour?', exHi: 'क्या आप मेरी एक छोटी-सी मदद कर सकते हैं?' },
    { head: 'Do', phrase: 'do exercise / yoga', hi: 'व्यायाम / योग करना', mistake: 'make exercise ❌', exEn: 'We do yoga every morning.', exHi: 'हम रोज़ सुबह योग करते हैं।' },
    { head: 'Do', phrase: 'do business / research', hi: 'व्यापार / शोध करना', mistake: 'make business ❌', exEn: 'They do research on clean energy.', exHi: 'वे स्वच्छ ऊर्जा पर शोध करते हैं।' },
    { head: 'Take', phrase: 'take a break / rest', hi: 'विराम / आराम लेना', mistake: 'make a rest ❌', exEn: 'Take a five-minute break after study.', exHi: 'पढ़ाई के बाद पाँच मिनट का विराम लें।' },
    { head: 'Take', phrase: 'take an exam', hi: 'परीक्षा देना', mistake: 'give an exam (Indianism) ⚠️', exEn: 'She will take her board exam in March.', exHi: 'वह मार्च में अपनी बोर्ड परीक्षा देगी।' },
    { head: 'Take', phrase: 'take notes', hi: 'नोट्स लिखना / उतारना', mistake: 'write notes down (verbose)', exEn: 'Students take notes during the lecture.', exHi: 'छात्र व्याख्यान के दौरान नोट्स लिखते हैं।' },
    { head: 'Take', phrase: 'take responsibility', hi: 'ज़िम्मेदारी लेना', mistake: 'pick responsibility ❌', exEn: 'Good leaders take responsibility.', exHi: 'अच्छे नेता ज़िम्मेदारी लेते हैं।' },
    { head: 'Take', phrase: 'take advantage of', hi: 'लाभ / फ़ायदा उठाना', mistake: 'use advantage ❌', exEn: 'Take advantage of free offline notes.', exHi: 'मुफ़्त ऑफ़लाइन नोट्स का लाभ उठाएँ।' },
    { head: 'Get', phrase: 'get ready', hi: 'तैयार होना', mistake: 'become ready (unnatural)', exEn: 'Get ready for school by 7:30 AM.', exHi: 'सुबह 7:30 बजे तक स्कूल के लिए तैयार हो जाओ।' },
    { head: 'Get', phrase: 'get permission', hi: 'अनुमति पाना', mistake: 'take permission (less natural)', exEn: 'Ask first to get permission.', exHi: 'अनुमति पाने के लिए पहले पूछें।' },
    { head: 'Get', phrase: 'get lost / confused', hi: 'रास्ता भटक जाना / उलझ जाना', mistake: 'do confused ❌', exEn: 'Check the map so you do not get lost.', exHi: 'नक्शा देख लें ताकि आप भटकें नहीं।' },
    { head: 'Have', phrase: 'have breakfast / lunch', hi: 'नाश्ता / दोपहर का भोजन करना', mistake: 'take breakfast / drink meal', exEn: 'We have breakfast together at 8 AM.', exHi: 'हम सुबह 8 बजे साथ नाश्ता करते हैं।' },
    { head: 'Have', phrase: 'have a conversation', hi: 'बातचीत करना', mistake: 'make a conversation ❌', exEn: 'Let us have a calm conversation.', exHi: 'आइए शांति से बातचीत करें।' },
    { head: 'Have', phrase: 'have patience', hi: 'धैर्य रखना', mistake: 'keep patience (formal)', exEn: 'Have patience; mastery takes time.', exHi: 'धैर्य रखें; निपुणता में समय लगता है।' },
    { head: 'Pay', phrase: 'pay attention', hi: 'ध्यान देना', mistake: 'give attention ❌', exEn: 'Please pay attention to verb endings.', exHi: 'कृपया क्रिया के अंत पर ध्यान दें।' },
    { head: 'Pay', phrase: 'pay a visit', hi: 'मिलने जाना / भेंट करना', mistake: 'do a visit ❌', exEn: 'We paid a visit to our grandparents.', exHi: 'हम अपने दादा-दादी से मिलने गए।' },
    { head: 'Keep', phrase: 'keep a promise', hi: 'वादा निभाना', mistake: 'hold a promise ❌', exEn: 'Always keep your promise.', exHi: 'हमेशा अपना वादा निभाएँ।' },
    { head: 'Keep', phrase: 'keep quiet / in touch', hi: 'शांत रहना / संपर्क में रहना', mistake: 'stay quietness ❌', exEn: 'Let us keep in touch after graduation.', exHi: 'स्नातक के बाद भी संपर्क में रहें।' },
    { head: 'Break', phrase: 'break a rule / record / habit', hi: 'नियम तोड़ना / रिकॉर्ड तोड़ना / आदत छोड़ना', mistake: 'cut a habit ❌', exEn: 'Never break traffic rules.', exHi: 'यातायात के नियम कभी न तोड़ें।' },
    { head: 'Give', phrase: 'give advice / feedback', hi: 'सलाह / प्रतिक्रिया देना', mistake: 'give an advice ❌', exEn: 'My mentor gave me helpful advice.', exHi: 'मेरे मार्गदर्शक ने मुझे उपयोगी सलाह दी।' },
    { head: 'Catch', phrase: 'catch a cold / catch a bus', hi: 'जुकाम लगना / बस पकड़ना', mistake: 'hold a bus / take a cold ❌', exEn: 'Hurry up or we will miss/not catch the bus.', exHi: 'जल्दी करें वरना हम बस नहीं पकड़ पाएँगे।' }
  ];

  const PHRASAL_MATRIX = [
    {
      baseVerb: 'Look (देखना)',
      items: [
        { phrasal: 'look at', hi: 'की ओर देखना', exEn: 'Look at the whiteboard carefully.' },
        { phrasal: 'look for', hi: 'खोजना / ढूँढ़ना', exEn: 'I am looking for my keys.' },
        { phrasal: 'look after', hi: 'देखभाल करना', exEn: 'She looks after her elderly grandfather.' },
        { phrasal: 'look into', hi: 'जाँच-पड़ताल करना', exEn: 'The principal will look into the complaint.' },
        { phrasal: 'look up', hi: 'शब्दकोश में अर्थ खोजना', exEn: 'Look up tough words in GrammarSimulator.' },
        { phrasal: 'look forward to', hi: 'उत्सुकता से प्रतीक्षा करना', exEn: 'I look forward to meeting you.' }
      ]
    },
    {
      baseVerb: 'Put (रखना)',
      items: [
        { phrasal: 'put on', hi: 'कपड़े / जूते पहनना', exEn: 'Put on your sweater; it is cold.' },
        { phrasal: 'put off', hi: 'टालना / स्थगित करना', exEn: 'Do not put off today’s study until tomorrow.' },
        { phrasal: 'put out', hi: 'आग या बत्ती बुझाना', exEn: 'Firefighters put out the fire quickly.' },
        { phrasal: 'put up with', hi: 'सहन करना / बर्दाश्त करना', exEn: 'We should not put up with injustice.' }
      ]
    },
    {
      baseVerb: 'Turn (मुड़ना)',
      items: [
        { phrasal: 'turn on', hi: 'उपकरण / बत्ती चालू करना', exEn: 'Turn on the study lamp, please.' },
        { phrasal: 'turn off', hi: 'बंद करना', exEn: 'Always turn off fans when leaving.' },
        { phrasal: 'turn up', hi: 'आवाज़ बढ़ाना / अचानक आ पहुँचना', exEn: 'She turned up right on time.' },
        { phrasal: 'turn down', hi: 'प्रस्ताव अस्वीकार करना / आवाज़ कम करना', exEn: 'He turned down the risky offer.' }
      ]
    },
    {
      baseVerb: 'Give (देना)',
      items: [
        { phrasal: 'give up', hi: 'हार मान लेना / आदत छोड़ना', exEn: 'Never give up on your goals.' },
        { phrasal: 'give in', hi: 'आख़िरकार झुक जाना / मान लेना', exEn: 'After debate, the committee gave in.' },
        { phrasal: 'give away', hi: 'बाँटना / दान करना / राज़ खोलना', exEn: 'The chief guest gave away the prizes.' },
        { phrasal: 'give back', hi: 'लौटाना / वापस देना', exEn: 'Please give back borrowed library books.' }
      ]
    },
    {
      baseVerb: 'Bring / Carry (लाना / ढोना)',
      items: [
        { phrasal: 'bring up', hi: 'पालन-पोषण करना / विषय उठाना', exEn: 'They brought up three honest children.' },
        { phrasal: 'bring about', hi: 'बदलाव लाना', exEn: 'Education brings about positive change.' },
        { phrasal: 'carry on', hi: 'जारी रखना', exEn: 'Carry on with your reading practice.' },
        { phrasal: 'carry out', hi: 'पूरा / कार्यान्वित करना', exEn: 'Scientists carried out a careful test.' }
      ]
    }
  ];

  const CLOZE_PASSAGES = [
    {
      id: 'cloze-1',
      level: 'Easy (Class 5–8)',
      titleEn: 'A Morning in the Library',
      titleHi: 'पुस्तकालय में एक सुबह',
      segments: [
        'Riya arrives ', null, ' the school library ', null, ' 8:00 AM every morning. She always chooses ', null, ' quiet corner near the window and ', null, ' notes in her notebook. Yesterday she ', null, ' a wonderful book about space, and tomorrow she ', null, ' share its summary with her class.'
      ],
      blanks: [
        { options: ['at', 'on', 'between'], answer: 'at', expEn: 'Use "at" for a specific point/place like a library or exact time.', expHi: 'निश्चित स्थान के लिए "at" प्रयोग होता है।' },
        { options: ['at', 'in', 'into'], answer: 'at', expEn: 'Clock times ("8:00 AM") take "at".', expHi: 'घड़ी के समय से पहले हमेशा "at" आता है।' },
        { options: ['a', 'an', 'many'], answer: 'a', expEn: '"Quiet" starts with a consonant /kw/ sound -> "a".', expHi: 'व्यंजन ध्वनि से पहले "a" आता है।' },
        { options: ['takes', 'taking', 'took'], answer: 'takes', expEn: 'Habitual third-person singular ("She") requires V5 "takes".', expHi: 'आदत और एकवचन कर्ता के साथ Present Simple (takes) आता है।' },
        { options: ['borrowed', 'borrows', 'will borrow'], answer: 'borrowed', expEn: '"Yesterday" signals Past Simple ("borrowed").', expHi: '"Yesterday" भूतकाल (Past Simple - V2) का संकेत है।' },
        { options: ['will', 'did', 'was'], answer: 'will', expEn: '"Tomorrow" signals Future Simple ("will share").', expHi: '"Tomorrow" के साथ Future Simple (will) प्रयोग होता है।' }
      ]
    },
    {
      id: 'cloze-2',
      level: 'Intermediate (Class 9–10)',
      titleEn: 'The Value of Clean Water',
      titleHi: 'स्वच्छ जल का महत्व',
      segments: [
        'Clean water is essential ', null, ' all living beings. ', null, ' rivers and lakes hold plenty of water, pollution has made much of it unsafe. If we ', null, ' conserve water today, future generations will face ', null, ' severe shortage. Everyone must ', null, ' responsibility ', null, ' stopping unnecessary waste at home.'
      ],
      blanks: [
        { options: ['for', 'of', 'from'], answer: 'for', expEn: '"Essential for" expresses purpose/beneficiary.', expHi: '"Essential for" = के लिए आवश्यक।' },
        { options: ['Although', 'Because', 'Unless'], answer: 'Although', expEn: 'Shows contrast between abundance and unsafety.', expHi: 'विरोधाभास दिखाने के लिए "Although (हालांकि)" लगता है।' },
        { options: ['do not', 'did not', 'will not'], answer: 'do not', expEn: 'First Conditional uses Present Simple ("If we do not...") in the if-clause.', expHi: 'First Conditional के if-खंड में Present Simple (do not) आता है।' },
        { options: ['a', 'an', 'these'], answer: 'a', expEn: '"Severe shortage" is a singular countable phrase -> "a".', expHi: 'एकवचन स्थिति के लिए "a" प्रयोग होता है।' },
        { options: ['take', 'make', 'do'], answer: 'take', expEn: 'Standard English collocation is "take responsibility".', expHi: 'सही Collocation "take responsibility" है।' },
        { options: ['by', 'under', 'during'], answer: 'by', expEn: '"By + -ing" shows method/how something is done.', expHi: 'तरीका ("रोककर") बताने के लिए "by" लगता है।' }
      ]
    },
    {
      id: 'cloze-3',
      level: 'Competitive / SSC Level',
      titleEn: 'Discipline & Lifelong Learning',
      titleHi: 'अनुशासन और आजीवन सीख',
      segments: [
        'Success rarely comes ', null, ' chance; it is the result ', null, ' consistent effort. Those who have been working steadily ', null, ' months seldom panic before examinations. Neither talent ', null, ' luck can replace daily practice. Had he ', null, ' earlier, he would have mastered the rules ', null, ' now.'
      ],
      blanks: [
        { options: ['by', 'with', 'into'], answer: 'by', expEn: 'Fixed idiom: "by chance" (संयोग से).', expHi: 'स्थायी वाक्यांश "by chance" (संयोग से) होता है।' },
        { options: ['of', 'to', 'at'], answer: 'of', expEn: '"Result of" connects effect to cause.', expHi: '"Result of" = का परिणाम।' },
        { options: ['for', 'since', 'from'], answer: 'for', expEn: '"Months" is a duration of time -> "for months".', expHi: 'अनिश्चित अवधि ("months") के साथ "for" आता है।' },
        { options: ['nor', 'or', 'and'], answer: 'nor', expEn: 'Correlative pair is "Neither ... nor".', expHi: '"Neither" के साथ हमेशा "nor" आता है।' },
        { options: ['started', 'starts', 'starting'], answer: 'started', expEn: 'Inverted Third Conditional: "Had he started (V3)... would have mastered".', expHi: 'Third Conditional ("Had + S + V3") में Past Participle "started" लगता है।' },
        { options: ['by', 'on', 'above'], answer: 'by', expEn: '"By now" means up to the present moment.', expHi: '"By now" = अब तक।' }
      ]
    },
    {
      id: 'cloze-4',
      level: 'Easy (Daily Life)',
      titleEn: 'Visiting the Village Market',
      titleHi: 'गाँव के बाज़ार की सैर',
      segments: [
        'Last Sunday, my mother and ', null, ' went to the local market. There ', null, ' fresh vegetables, colourful spices, and warm jalebis. Mother asked the shopkeeper, "How ', null, ' does a kilo of tomatoes cost?" After buying everything, we carried our cloth bags home ', null, ' plastic bags pollute the soil.'
      ],
      blanks: [
        { options: ['I', 'me', 'myself'], answer: 'I', expEn: 'Subject position needs subject pronoun "I" ("my mother and I").', expHi: 'कर्ता स्थान पर हमेशा Subject Pronoun "I" आता है।' },
        { options: ['were', 'was', 'is'], answer: 'were', expEn: 'Past context ("Last Sunday") + plural items -> "were".', expHi: 'भूतकाल और बहुवचन वस्तुओं के साथ "were" लगता है।' },
        { options: ['much', 'many', 'long'], answer: 'much', expEn: 'Money/price takes "How much".', expHi: 'कीमत पूछने के लिए "How much" प्रयोग होता है।' },
        { options: ['because', 'unless', 'although'], answer: 'because', expEn: '"Because" introduces the reason for using cloth bags.', expHi: 'कारण बताने के लिए "because (क्योंकि)" आता है।' }
      ]
    },
    {
      id: 'cloze-5',
      level: 'Intermediate (Grammar & Modals)',
      titleEn: 'Digital Safety for Students',
      titleHi: 'छात्रों के लिए डिजिटल सुरक्षा',
      segments: [
        'Every student ', null, ' learn basic online safety habits. You ', null, ' never share your passwords with strangers. If you receive a suspicious link, ', null, ' clicking it immediately. Always check ', null, ' website address carefully, ', null, ' scammers often mimic trusted portals.'
      ],
      blanks: [
        { options: ['should', 'might', 'did'], answer: 'should', expEn: '"Should" expresses strong practical advice.', expHi: 'उचित सलाह देने के लिए "should (चाहिए)" आता है।' },
        { options: ['must', 'could', 'would'], answer: 'must', expEn: '"Must never" gives a strict safety prohibition.', expHi: 'कड़ी मनाही के लिए "must never" लगता है।' },
        { options: ['avoid', 'avoids', 'avoided'], answer: 'avoid', expEn: 'Imperative instruction uses base verb "avoid".', expHi: 'आदेश/सलाह वाक्य में मूल क्रिया V1 ("avoid") आती है।' },
        { options: ['the', 'a', 'an'], answer: 'the', expEn: 'Refers to the specific website address you received -> "the".', expHi: 'किसी विशेष वेबसाइट पते के लिए "the" आता है।' },
        { options: ['because', 'though', 'yet'], answer: 'because', expEn: 'Explains why checking carefully matters.', expHi: 'कारण बताने हेतु "because" लगता है।' }
      ]
    }
  ];

  global.GrammarData = global.GrammarData || {};
  global.GrammarData.rootsAndCollocations = {
    roots: ROOTS,
    affixes: AFFIXES,
    collocations: COLLOCATIONS,
    phrasalMatrix: PHRASAL_MATRIX,
    clozePassages: CLOZE_PASSAGES
  };
})(window);
