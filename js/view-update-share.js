/* ==========================================================================
   GrammarSimulator Studio — Modular Update/Share & About View (Extracted from views.js)
   Includes Offline SVG QR Code for Wi-Fi / Hotspot APK Share Link
   ========================================================================== */
(function (global) {
  'use strict';

  function buildAppUpdateAndShareCard(U) {
    const DEFAULT_UPDATE_URL = 'https://raw.githubusercontent.com/ALEX-ER97/GrammarSimulator/main/update.json';
    const RELEASE_DL_URL = 'https://github.com/ALEX-ER97/GrammarSimulator/raw/main/app/GrammarSimulator.apk';
    const FALLBACK_HISTORY = [
      {
        versionCode: 37,
        versionName: '3.6.1',
        date: '2027-01-02',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'fix', en: 'Fixed Grammar Games & Arcade not visibly opening on Play click: moved Live #game-arena RIGHT ABOVE the 33-game catalog grid, added automatic scroll-to-arena in router & same-hash Play/switcher click handlers, and added an instant border-pulse cue + "Browse All 33 Games" / "Back to Active Game" buttons.', hi: 'Grammar Games & Arcade के Play क्लिक पर तुरंत न खुलने की समस्या ठीक की: अब लाइव गेम एरिना (#game-arena) 33 कार्ड्स की सूची से ऊपर तुरंत खुलता है, Play/चिप दबाते ही (एक ही खेल दोबारा दबाने पर भी) सीधे गेम स्क्रीन पर स्क्रॉल होता है।' },
          { type: 'fix', en: 'Fixed #games-search-input losing keyboard focus while typing, and fixed Connect-the-Pairs badge horizontal overflow on 360px phones (plus safe wrapping for option buttons & arcade headers).', hi: 'खेल खोज बॉक्स (#games-search-input) में टाइप करते समय फ़ोकस हटने की समस्या व Connect-the-Pairs का मोबाइल ओवरफ़्लो ठीक किया।' }
        ]
      },
      {
        versionCode: 36,
        versionName: '3.6.0',
        date: '2027-01-02',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Visual Writing Layout & Structure Blueprints (18 Formats, Lab Tool #28): Formal/Informal Letter, Leave Application, Resume/CV/Bio-Data, Email, Notice (box format), Speech, Article, Report, Debate, Essay, Diary, Message, Invitation & Reply, Poster/Classified Ad, Story, Précis/Summary, Memo/Circular — with annotated boxes, rules, ready samples, Copy, Edit in Live Writer & Print.', hi: '18 दृश्य लेखन ढाँचे (#/lab?tab=writing-blueprints): पत्र, आवेदन, CV/रिज़्यूमे, ईमेल, नोटिस बॉक्स, भाषण, लेख, रिपोर्ट, वाद-विवाद, निबंध, डायरी, संदेश, निमंत्रण, पोस्टर/विज्ञापन, कहानी, सार व कार्यालय मेमो — कॉपी, एडिटर व प्रिंट सहित!' },
          { type: 'improve', en: '4-Way Live Language Mode Toggle (EN + हिंदी · EN Only · हिंदी प्रमुख · हिंदी) in both Top Header Aa popover & Settings, instant zero-reload switching without hiding quiz answers or English examples.', hi: '4-मोड लाइव भाषा स्विच (EN + हिंदी · EN Only · हिंदी प्रमुख · हिंदी) अब Aa पॉपओवर व Settings दोनों में।' },
          { type: 'fix', en: 'Renamed Ch 35 to "Active & Passive Voice", removed duplicate browser search clear icon in #/curriculum, and ran full Web + APK deep audit.', hi: 'Ch 35 का नाम "Active & Passive Voice" किया, खोज बॉक्स का दोहरा × हटाया व पूरा Web+APK ऑडिट पास किया।' }
        ]
      },
      {
        versionCode: 35,
        versionName: '3.5.0',
        date: '2027-01-02',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Smart Typo-Tolerant Curriculum Search (js/curriculum-search.js): search all 75 chapters using wrong spellings (pasiv, artical, narasion), Hinglish (kaal, kriya, karmavachya), Devanagari Hindi, chapter numbers, or PDF objectives — with ranked Best Match cards, Match Reason badges, Did-You-Mean suggestions, Quick Topic chips, Recent Searches, Voice Mic & direct Easy PDF Tab (?mode=pdf).', hi: 'स्मार्ट 75-अध्याय खोज (गलत स्पेलिंग सुधार + हिंग्लिश + देवनागरी हिंदी + आवाज़ खोज + Quick Topics + Recent Searches + Match Reason बैज + सीधे Easy PDF Tab बटन)।' }
        ]
      },
      {
        versionCode: 34,
        versionName: '3.4.0',
        date: '2027-01-01',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Automatic Latest Update Popup on Launch: whenever a newer version is available, a clean popup lists all new features/fixes with Download & Install, Close (✕), Skip This Version, and Settings ON/OFF control.', hi: 'ऐप खुलते ही नया अपडेट आने पर पॉपअप स्क्रीन: सभी नए फ़ीचर्स, Download & Install, Close (✕), Skip This Version और Settings में ON/OFF नियंत्रण!' },
          { type: 'fix', en: 'Copyright-safe rename pass across entire app (WordPath Quest, Swipeable Card Deck, Core 3000 Essential, Flashcards CSV) with cached quest pools, cleaned quiz distractors, global runtime error buffer, QuotaExceeded storage recovery & Android onTrimMemory/onLowMemory RAM optimization.', hi: 'कॉपीराइट सुरक्षा हेतु सभी बाहरी ऐप नाम बदले (WordPath Quest, Swipeable Card Deck, Core 3000, Flashcards CSV), क्वेस्ट विकल्प साफ़ किए और एरर हैंडलिंग व RAM ऑप्टिमाइज़ेशन मज़बूत किया।' }
        ]
      },
      {
        versionCode: 33,
        versionName: '3.3.0',
        date: '2027-01-01',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Added WordPath Quest (js/wordpath-quest.js, 33 games total): 12-unit progressive level path, 5 Hearts (auto-refill + instant 3-Q Practice Refill), Daily XP Goal (30/50/100 XP), Gems, Combo Streak, SM-2 weak-word review, and 4 tracks (Beginner / Intermediate / Exam / Custom Category) across 267,753+ entries.', hi: 'नया शब्द-पथ क्वेस्ट (कुल 33 खेल): 12-लेवल पाथ, 5 Hearts, XP व Streak, 6 मिक्स अभ्यास रूप (Meaning, V1–V2–V3, Missing-Letter, Letter Tiles, Audio, Match Pairs), SM-2 रिवीज़न व कस्टम श्रेणी चयन!' },
          { type: 'fix', en: 'Upgraded Vocab/Verb/Spelling games (vocab-match, synonym-duel, dictation, spelling-fixer & all 16 arcade games) to load the full 267k+ vault via ensureFullVocabVault(), fixed stale 48k+/590+ labels, added Verbs V1→V2/V3 sprint, Dictation source filter, Synonym mode filter & live XP/SFX.', hi: 'सभी Vocab/Verb/Spelling व आर्केड खेलों को पूर्ण 2.67L+ वॉल्ट से जोड़ा, पुराने 48k+/590+ लेबल सुधारे, Verbs स्प्रिंट, Dictation फ़िल्टर व लाइव XP/SFX जोड़ा।' }
        ]
      },
      {
        versionCode: 32,
        versionName: '3.2.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Completed ALL 75/75 PDF-Style Zero-to-Master bilingual chapters across Stages 0–5 (stage0-1: 15, stage2: 14, stage3: 11, stage4-5: 25 + 10 pilot) — zero duplicates, single source of truth.', hi: 'सभी 75/75 अध्यायों के PDF-Style पाठ Stage 0–5 में शून्य डुप्लीकेट के साथ पूरे किए — आसान देवनागरी हिंदी + अंग्रेज़ी में।' },
          { type: 'add', en: 'Added WH-Family, Demonstratives, Quantifiers, Question Tags, Short Answers, Causative Verbs, Confusing Words, Word Families, Punctuation in Depth, Hinglish error fixes, Practical Writing & friendly Linguistics (Ch 61–75).', hi: 'WH-Family, Question Tags, Causative Verbs, Confusing Words, Punctuation, हिंदी-भाषियों की आम गलतियाँ, Writing व सरल Linguistics जोड़े।' }
        ]
      },
      {
        versionCode: 31,
        versionName: '3.1.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Flexible PDF-Style Zero-to-Master Lesson Engine (js/pdf-lesson-mode.js) + 10 Single-Source Pilot Chapters (Ch 7 beginner + Ch 14, 15, 16, 24–29 Verbs & Tenses) as a separate tab preserving all 25 detailed sections.', hi: 'नया Flexible PDF-Style Zero-to-Master इंजन + 10 पायलट अध्याय (Ch 7, 14–16, 24–29) अलग टैब में जोड़े — पुराना 25-सेक्शन पाठ पूरी तरह सुरक्षित।' },
          { type: 'add', en: 'Interactive Step-by-Step reveal, Word-Arrange Builder, Fill-in-Blanks, Error Detection, 3-Level Quiz (Beginner/Intermediate/Advanced), SM-2 (1·3·7·14·30d) integration, honest TTS availability badge & Devanagari Print/PDF stylesheet.', hi: 'इंटरैक्टिव Step-by-Step, Word-Arrange, Fill-in-Blanks, Error Detection, 3-स्तरीय क्विज़, SM-2 रिवीज़न व Print/PDF शीट जोड़ी।' }
        ]
      },
      {
        versionCode: 30,
        versionName: '3.0.2',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'fix', en: 'Zero Ctrl+Shift+R auto-update engine: sw.js now fetches HTML/CSS/JS with cache: "no-store" + skipWaiting() + clients.claim(), js/app.js registers with updateViaCache: "none", checks updates on focus/visibilitychange & auto-reloads once safely on new deploy.', hi: 'अब Ctrl+Shift+R की ज़रूरत नहीं: sw.js और app.js हर नए अपडेट पर अपने-आप ताज़ा CSS/JS/HTML लोड करके एक बार सुरक्षित रीफ़्रेश कर देंगे।' },
          { type: 'add', en: 'release.py --stamp now auto-bumps sw.js CACHE_NAME and all ?v= asset query strings in index.html automatically.', hi: 'release.py --stamp अब हर रिलीज़ पर sw.js कैश नाम व index.html के ?v= नंबर स्वतः अपडेट करेगा।' }
        ]
      },
      {
        versionCode: 29,
        versionName: '3.0.1',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'fix', en: 'Fixed Dark/Light Mode white-box glitch inside Multi-Select Filter Drawer, Category Checkboxes, Active Filter Chips & Smart Tools by replacing all undefined --surface-card/--surface-page/--surface-variant/--warning-*/--danger-text/--bg-surface-alt/--bg-subtle tokens with canonical theme variables.', hi: 'Dark/Light मोड में Multi-Select ड्रॉअर, चेकबॉक्स, फ़िल्टर चिप्स व टूल्स की सफ़ेद बॉक्स/फ़ीके टेक्स्ट गड़बड़ी सभी 9 थीम्स में ठीक की।' },
          { type: 'fix', en: 'Fixed empty dashed #vault-active-chips bar showing when [hidden] and added smooth theme transitions + crisp contrast for all 9 themes (Light, Dark, Sepia, OLED, Race, Glass, Frost, Bento, Sage).', hi: 'खाली फ़िल्टर चिप पट्टी छुपाई और सभी 9 थीम्स में स्पष्ट रंग कंट्रास्ट व स्मूद ट्रांज़िशन जोड़े।' }
        ]
      },
      {
        versionCode: 28,
        versionName: '3.0.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'v3.0.0 All 6 Packs: Multi-Select across #/tenses & #/gk + Custom "My Decks" + Swipe Filtered Bridge + Smart Hinglish & Typo-Tolerant Search inside #/vocab.', hi: 'Tenses व GK में Multi-Select, कस्टम "My Decks", Swipe फ़िल्टर ब्रिज और पूरे Vocab Vault में Hinglish/स्पेलिंग सुधार खोज जोड़ी।' },
          { type: 'add', en: 'Balanced Vault (>267k entries): Idioms 1,000+, Synonyms 1,650+, Antonyms 2,000+, One-Word 1,850+ & contextual stored examples.', hi: 'छोटे अनुभाग संतुलित: Idioms 1,000+, Synonyms 1,650+, Antonyms 2,000+, One-Word 1,850+ और संदर्भ उदाहरण।' },
          { type: 'add', en: '3 New Lab Tools (#/lab → 27 Tools): SM-2 Spaced Repetition Hub, Role-Play Debate & Vocab Upgrade Coach, Visual 75-Chapter SVG Mind-Map.', hi: '3 नए लैब टूल्स (27 टूल्स): SM-2 रिवीज़न हब, डिबेट व B2/C1 वोकैब अपग्रेड कोच, और 75-अध्याय SVG माइंड-मैप।' },
          { type: 'fix', en: 'Modular js/view-settings.js extraction (~800 lines) with Auto-Backup Snapshots & Restore Preview Modal, removed unused backup CSS, and added release.py 1-command pipeline.', hi: 'Settings को अलग मॉड्यूल में बाँटकर Auto-Backup Snapshots व Restore Preview जोड़ा, अनुपयोगी CSS हटाई व release.py बनाया।' }
        ]
      },
      {
        versionCode: 27,
        versionName: '2.9.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'Expanded Verbs & Vocabulary Vault from 87,553 to 265,000+ (2.65 Lakh+) bilingual EN+HI entries: 2,303 verbs (modern + prefixed V1–V5 preserving irregulars), 108,000 words (10 fresh 2020s categories), 152,000 spoken phrases, 1,111 one-word substitutions & 991 antonyms.', hi: 'शब्दावली व क्रियाएँ 87,553 से बढ़ाकर 2,65,000+ (2.65 लाख+) द्विभाषी प्रविष्टियाँ कीं: 2,303 क्रियाएँ, 1,08,000 शब्द (10 नई आधुनिक श्रेणियाँ), 1,52,000 वाक्य व 1,111 One-Word।' },
          { type: 'add', en: 'Multi-Select Categories, Letters, Flags, POS & Verb Patterns: select multiple filters at once with OR/AND match mode, 6 Smart Preset Combos, removable filter chips, Sort/Shuffle, Saved-Only mode, CSV export & NCERT Multi-Select Classes/Subjects.', hi: 'Multi-Select फ़िल्टर: एक साथ कई श्रेणियाँ, अक्षर, फ़्लैग, POS व Verb Pattern चुनें (OR/AND मोड, 6 प्रीसेट कॉम्बो, फ़िल्टर चिप्स, Sort/Shuffle, Saved Only, CSV एक्सपोर्ट व NCERT मल्टी-सेलेक्ट)।' },
          { type: 'fix', en: 'Normalized polite Hindi imperative forms in spoken phrases and fixed missing Hindi display for 3,577 Oxford/Newspaper phrases.', hi: 'बोलचाल वाक्यों में स्वाभाविक हिंदी व्याकरण और 3,577 Oxford/Newspaper वाक्यांशों का हिंदी अर्थ प्रदर्शन ठीक किया।' }
        ]
      },
      {
        versionCode: 26,
        versionName: '2.8.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: '4 New Pro Lab Tools (#/lab → 24 Tools): Self-Voice Recorder (MediaRecorder comparison), Exam Countdown & Auto Timetable, Guided Essay/Letter/Notice/Resume Builder & Friend Challenge PNG Card.', hi: '4 नए प्रो टूल्स (आवाज़ रिकॉर्डर, परीक्षा टाइमटेबल, निबंध/पत्र/रिज़्यूमे बिल्डर व चैलेंज PNG कार्ड) जोड़े।' },
          { type: 'add', en: 'Offline ISO SVG QR Code generator (js/qr-mini.js) for .gsdeck word decks & Hotspot APK links + 1-click Flashcard CSV Export + Live Android Widget Streak Sync.', hi: 'ऑफ़लाइन SVG QR कोड (.gsdeck व Hotspot के लिए), Flashcard CSV एक्सपोर्ट और Android विजेट लाइव स्ट्रीक सिंक जोड़ा।' },
          { type: 'fix', en: 'Extracted Update/Share & About out of views.js into modular js/view-update-share.js (cleaner & leaner bundle).', hi: 'views.js से Update/Share व About को अलग मॉड्यूलर फ़ाइल में व्यवस्थित किया।' }
        ]
      },
      {
        versionCode: 25,
        versionName: '2.7.0',
        date: '2026-12-22',
        apkUrl: RELEASE_DL_URL,
        items: [
          { type: 'add', en: 'All 75 Chapters Easy-Learning Suite: ELI5 plain-language toggle, interactive color-coded Formula Builder, Wrong vs Right Trap Matrix + Exam Trap alert, Interactive Mastery Flow Chart SVG, 2-Min Audio Summary lecture, 3-line highlighted Mini Story, Self-Check Checklist & inline Personal Trick note.', hi: 'सभी 75 अध्यायों में ELI5 सरल मोड, रंगीन Formula Builder, गलत बनाम सही चार्ट, SVG फ्लो चार्ट, 2-मिनट ऑडियो लेक्चर, 3-लाइन मिनी स्टोरी, चेकलिस्ट और मेरी ट्रिक नोट जोड़ा।' },
          { type: 'add', en: 'Expanded chapter-boost.js from 32 to ALL 75 chapters (Stages 0–5 including Stage 3–5!) + cleaned duplicate sec.appendChild(head) in lesson-renderer.js.', hi: 'शेष सभी 43 अध्यायों को chapter-boost.js में जोड़कर 75/75 पूर्ण किया और lesson-renderer.js की डुप्लीकेट पंक्ति साफ़ की।' }
        ]
      },
      {
        versionCode: 24,
        versionName: '2.6.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/d632164/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Added 6 Mega Lab Tools (#/lab → 20 Tools): SVG Sentence Syntax Tree, WPM Typing Speed Trainer, 30-Day Walk & Listen Podcast, Pocket Exam Cheat-Cards (PNG/Print), Idioms Mini-Stories & Offline .gsdeck Share Code.', hi: '6 नए मेगा लैब टूल्स (Syntax Tree, WPM टाइपिंग टेस्ट, 30-दिन पॉडकास्ट, पॉकेट चीट-कार्ड्स, मुहावरा कहानियाँ व ऑफ़लाइन डेक शेयर) जोड़े।' },
          { type: 'add', en: 'Added Android Home Screen Daily Word Widget, rotating 30-Word Daily Study Notifications & Laptop Shift+? Keyboard Shortcuts Cheat-Sheet Modal.', hi: 'Android होम स्क्रीन Daily Word विजेट, रोज़ नए शब्द वाली नोटिफ़िकेशन व लैपटॉप Shift+? शॉर्टकट शीट जोड़ी।' }
        ]
      },
      {
        versionCode: 23,
        versionName: '2.5.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/10883ee/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed sw.js offline cache (added all 29 missing core data files), Android splash animator leaks & stale counts (87k+ Vocab, 14 Tools, 32 Games, 29 Sounds).', hi: 'sw.js ऑफ़लाइन कैश में छूटी सभी 29 डेटा फ़ाइलें जोड़ीं, Android स्प्लैश लीक व पुराने काउंट ठीक किए।' },
          { type: 'add', en: 'Added SHA-256 verification + Clear Update Cache, Ctrl+K Smart Action Launcher, Unseen Passage Comprehension Lab, Phonics & Letter-Trace Board, Weekly Report Share & Streak Rescue Quiz.', hi: 'SHA-256 सुरक्षा जाँच, कैश सफ़ाई, Ctrl+K स्मार्ट कमांड, अनसीन पैसेज लैब, 44 फ़ोनिक्स व ट्रेसिंग बोर्ड, साप्ताहिक रिपोर्ट शेयर और स्ट्रीक रेस्क्यू क्विज़ जोड़ा।' }
        ]
      },
      {
        versionCode: 22,
        versionName: '2.4.10',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/ea7e0b3/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed splash logo & orbital rings alignment — rings now orbit dead-center around the app icon cleanly above the title text.', hi: 'ओपनिंग स्क्रीन पर लोगो और गोल रिंग्स बिल्कुल केंद्र में सेट किए — अब टेक्स्ट से नहीं टकराते।' },
          { type: 'add', en: 'Added 60fps cosmic aurora animated background, twinkling stars & shimmering animated GrammarSimulator title text.', hi: 'चलता हुआ कॉस्मिक ऑरोरा बैकग्राउंड, चमकते कण और झिलमिलाता टेक्स्ट एनीमेशन जोड़ा।' },
          { type: 'add', en: 'Added pre-download "What\'s Fixed & Added" checklist + Older Versions APK Download Archive (v2.4.0–v2.4.9).', hi: 'डाउनलोड से पहले नए बदलावों की सूची और पुराने सभी वर्ज़न डाउनलोड करने की सुविधा जोड़ी।' }
        ]
      },
      {
        versionCode: 21,
        versionName: '2.4.9',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/6a4839b/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Stopped Eye-Care & Aa popovers from automatically closing the top menu bar when clicked or scrolled.', hi: 'Eye-Care व Aa पॉपओवर दबाने/स्क्रॉल करने पर ऊपरी बार बंद होने की समस्या ठीक की।' },
          { type: 'fix', en: 'Polished bottom bar swipe, drawer drag animation & prevented two quick swipes from false double-tap zoom.', hi: 'बॉटम बार, साइडबार स्वाइप स्मूद किया व दो बार स्क्रॉल करने पर गलती से ज़ूम होने की समस्या हटाई।' }
        ]
      },
      {
        versionCode: 20,
        versionName: '2.4.8',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/95e0a71/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Replaced heavy FFT Convolver with Zero-FFT stereo room & peak limiter for crystal-clear glitch-free Eye-Care sounds.', hi: 'Eye-Care की फटती व रुकती ध्वनियों को Zero-FFT ऑडियो इंजन से बिल्कुल साफ़ किया।' },
          { type: 'fix', en: 'Fixed home Spotlight & grid cards clipping off the right edge on narrow mobile screens.', hi: 'मोबाइल पर होम कार्ड्स के दाईं ओर स्क्रीन से बाहर कटने की समस्या ठीक की।' }
        ]
      },
      {
        versionCode: 19,
        versionName: '2.4.7',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/556607d/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: 'Fixed web Eye-Care/Aa popover clipping & enabled desktop GrammarSimulator marquee across screen sizes.', hi: 'वेब वर्ज़न में Eye-Care/Aa पॉपओवर कटने व शीर्षक स्क्रॉल समस्या ठीक की।' }
        ]
      },
      {
        versionCode: 18,
        versionName: '2.4.6',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/a313c80/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Individual Settings ON/OFF switches for gestures + sticky closed ribbons.', hi: 'Settings में हर स्वाइप जेस्चर का अलग ON/OFF स्विच और स्टिकी रिबन जोड़ा।' }
        ]
      },
      {
        versionCode: 17,
        versionName: '2.4.5',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/17de004/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Smart Roman-Hindi ("haath" -> "Hand") & fuzzy spell-correct Quick Dictionary.', hi: 'रोमन-हिंदी व गलत स्पेलिंग सुधार के साथ Quick Dictionary अपग्रेड।' }
        ]
      },
      {
        versionCode: 16,
        versionName: '2.4.4',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/e7428b0/app/GrammarSimulator.apk',
        items: [
          { type: 'fix', en: '1-tap OTA update auto-resume after permission + per-version APK caching.', hi: 'इंस्टॉल अनुमति के बाद अपडेट ऑटो-इंस्टॉल व कैश सुधार।' }
        ]
      },
      {
        versionCode: 15,
        versionName: '2.4.3',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/b58e827/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Colorful Update/Share GUI cards, single-bundle fast startup & full GrammarSimulator rebrand.', hi: 'रंगीन Update/Share कार्ड्स, तेज़ स्टार्टअप व GrammarSimulator नाम।' }
        ]
      },
      {
        versionCode: 14,
        versionName: '2.4.2',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/49591cc/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Smooth auto-scrolling marquee for mobile GrammarSimulator header title.', hi: 'मोबाइल हेडर में चलता हुआ GrammarSimulator शीर्षक।' }
        ]
      },
      {
        versionCode: 13,
        versionName: '2.4.1',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/658ca03/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Dedicated App Update & Share navigation tab (#/update-share).', hi: 'साइडबार व मोबाइल मेन्यू में अलग App Update & Share टैब।' }
        ]
      },
      {
        versionCode: 12,
        versionName: '2.4.0',
        date: '2026-12-21',
        apkUrl: 'https://github.com/ALEX-ER97/GrammarSimulator/raw/192d3a4/app/GrammarSimulator.apk',
        items: [
          { type: 'add', en: 'Initial Internet OTA Updater + Offline Bluetooth / Quick Share & Wi-Fi Hotspot APK sharing.', hi: 'इंटरनेट अपडेट और Bluetooth व Wi-Fi/Hotspot ऑफ़लाइन APK शेयरिंग।' }
        ]
      }
    ];

    let ver = { versionCode: 37, versionName: '3.6.1', isNativeApk: false, repo: 'ALEX-ER97/GrammarSimulator' };
    if (global.AndroidBridge && typeof global.AndroidBridge.getAppVersionInfo === 'function') {
      try {
        const parsed = JSON.parse(global.AndroidBridge.getAppVersionInfo());
        if (parsed && parsed.versionCode) ver = parsed;
      } catch (_) {}
    }

    function createStatusCallout(kind, titleEn, bodyHi) {
      const box = U.el('div', { class: 'us-status-callout is-' + kind });
      box.appendChild(U.el('div', { style: 'font-weight:800; font-size:0.88rem; color:var(--text-primary);', text: (kind === 'tip' ? '✅ ' : (kind === 'warn' ? '⚠️ ' : 'ℹ️ ')) + titleEn }));
      if (bodyHi) {
        box.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.82rem; color:var(--text-secondary); line-height:1.45;', text: bodyHi }));
      }
      return box;
    }

    function buildChangelogBullets(items) {
      const ul = U.el('ul', { class: 'us-ver-bullets' });
      (items || []).forEach((item) => {
        const isFix = item && item.type === 'fix';
        const li = U.el('li', { class: 'us-ver-bullet' }, [
          U.el('span', { class: 'us-chg-tag ' + (isFix ? 'is-fix' : 'is-add'), text: isFix ? '🛠️ Fix' : '✨ New' }),
          U.el('div', { style: 'min-width:0;' }, [
            U.el('span', { style: 'font-weight:600;', text: item.en || '' }),
            item.hi ? U.el('span', { class: 'us-ver-hi', lang: 'hi', text: item.hi }) : null
          ].filter(Boolean))
        ]);
        ul.appendChild(li);
      });
      return ul;
    }

    function triggerApkDownloadOrInstall(targetApkUrl, targetCode, targetName, btnEl, statusEl, expectedSha256) {
      if (global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(targetCode) && typeof global.AndroidBridge.installDownloadedUpdate === 'function' && !expectedSha256) {
        global.AndroidBridge.installDownloadedUpdate(targetCode);
        if (statusEl) statusEl.textContent = '📦 Opening Android Installer for v' + targetName + '...';
        return;
      }
      if (global.AndroidBridge && (typeof global.AndroidBridge.downloadAndInstallUpdateVersionSha === 'function' || typeof global.AndroidBridge.downloadAndInstallUpdateVersion === 'function' || typeof global.AndroidBridge.downloadAndInstallUpdate === 'function')) {
        if (btnEl) {
          btnEl.disabled = true;
          btnEl.textContent = '⏳ Downloading v' + targetName + '...';
        }
        global.__onAppUpdateDownloadProgress = (pct) => {
          if (statusEl) statusEl.textContent = 'Downloading v' + targetName + ': ' + pct + '%';
        };
        global.__onAppUpdatePermissionNeeded = () => {
          if (statusEl) statusEl.textContent = '🔐 Allow "Install unknown apps" — Installer will open automatically when you return!';
        };
        global.__onAppUpdateDownloadDone = (dlOk, dlMsg) => {
          if (btnEl) {
            btnEl.disabled = false;
            const cachedNow = dlOk || Boolean(global.AndroidBridge.isUpdateDownloaded && global.AndroidBridge.isUpdateDownloaded(targetCode));
            btnEl.textContent = cachedNow ? ('📦 Install Downloaded v' + targetName) : ('⬇️ Download & Install v' + targetName);
          }
          if (statusEl) {
            statusEl.textContent = dlOk ? ('✅ v' + targetName + ' verified & ready — opening Android Installer...') : ('❌ Download error: ' + dlMsg);
          }
        };
        if (typeof global.AndroidBridge.downloadAndInstallUpdateVersionSha === 'function') {
          global.AndroidBridge.downloadAndInstallUpdateVersionSha(targetApkUrl, targetCode, expectedSha256 || '');
        } else if (typeof global.AndroidBridge.downloadAndInstallUpdateVersion === 'function') {
          global.AndroidBridge.downloadAndInstallUpdateVersion(targetApkUrl, targetCode);
        } else {
          global.AndroidBridge.downloadAndInstallUpdate(targetApkUrl);
        }
      } else {
        window.open(targetApkUrl, '_blank', 'noopener');
      }
    }

    const shell = U.el('section', {
      class: 'us-shell-wrap',
      id: 'app-update-share-card'
    });

    const cardsGrid = U.el('div', { class: 'us-cards-grid' });

    // =========================================================================
    // CARD 1: Internet OTA App Update (Tinder Ocean-Indigo Card)
    // =========================================================================
    const updCard = U.el('article', { class: 'us-tinder-card us-card-ocean' });
    const updBanner = U.el('div', { class: 'us-tinder-banner us-banner-ocean' });
    updBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    updBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '☁️ GitHub Internet OTA' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '🚀' })
    ]));
    updBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Check & Install App Update' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'इंटरनेट से नया वर्ज़न जांचें और तुरंत अपडेट करें' })
    ]));
    updCard.appendChild(updBanner);

    const updBody = U.el('div', { class: 'us-tinder-body' });
    updBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'v' + ver.versionName + ' Active' }),
      U.el('span', { class: 'us-mini-chip', text: 'Progress Preserved' }),
      U.el('span', { class: 'us-mini-chip', text: 'Direct APK' })
    ]));

    let savedUrl = DEFAULT_UPDATE_URL;
    try { savedUrl = localStorage.getItem('gs_update_manifest_url') || DEFAULT_UPDATE_URL; } catch (_) {}
    const urlIn = U.el('input', {
      type: 'url',
      id: 'app-update-url-input',
      class: 'input-field',
      value: savedUrl,
      placeholder: DEFAULT_UPDATE_URL,
      style: 'font-size:0.78rem;'
    });
    const checkBtn = U.el('button', {
      type: 'button',
      id: 'app-check-update-btn',
      class: 'btn btn-sm us-btn-ocean',
      text: '🔄 Check for App Update'
    });
    const resetUrlBtn = U.el('button', {
      type: 'button',
      class: 'btn btn-sm btn-outline',
      text: '↺ Default Repo URL',
      onClick: () => {
        urlIn.value = DEFAULT_UPDATE_URL;
        try { localStorage.setItem('gs_update_manifest_url', DEFAULT_UPDATE_URL); } catch (_) {}
      }
    });
    const clearCacheBtn = U.el('button', {
      type: 'button',
      id: 'app-clear-update-cache-btn',
      class: 'btn btn-sm btn-outline',
      text: '🧹 Clear Update Cache',
      onClick: () => {
        if (global.AndroidBridge && typeof global.AndroidBridge.clearUpdateCache === 'function') {
          const removed = global.AndroidBridge.clearUpdateCache();
          U.toast('Cleared ' + removed + ' cached update file(s).', 'success');
          renderVersionHistory();
        } else if (typeof caches !== 'undefined') {
          U.toast('Update APK cache is managed inside the Android app.', 'info');
        } else {
          U.toast('No cached APK files to clear.', 'info');
        }
      }
    });
    const statusBox = U.el('div', { id: 'app-update-status-box', style: 'font-size:0.84rem;' });
    const installedEntry = FALLBACK_HISTORY.find((h) => Number(h.versionCode) === Number(ver.versionCode)) || FALLBACK_HISTORY[0];
    const currentPreview = U.el('div', { class: 'us-changelog-box', id: 'app-current-changelog-box' }, [
      U.el('div', { class: 'us-changelog-head' }, [
        U.el('span', { text: '📋 Installed v' + ver.versionName + ' — Fixed & Added' }),
        U.el('span', { lang: 'hi', style: 'font-size:0.74rem; color:var(--text-muted);', text: 'वर्तमान वर्ज़न की विशेषताएँ' })
      ]),
      buildChangelogBullets(installedEntry ? installedEntry.items : [])
    ]);

    let activeHistoryList = FALLBACK_HISTORY.slice();
    let historyFilter = 'all';
    let showAllHistory = false;
    const historyMount = U.el('div', { id: 'app-version-history-list', class: 'us-history-list' });
    const historyToggleBtn = U.el('button', {
      type: 'button',
      id: 'app-history-toggle-btn',
      class: 'btn btn-sm btn-outline',
      style: 'margin-top:12px;',
      onClick: () => {
        showAllHistory = !showAllHistory;
        renderVersionHistory();
      }
    });

    function renderVersionHistory() {
      historyMount.innerHTML = '';
      const filtered = activeHistoryList.filter((item) => {
        const code = Number(item.versionCode) || 0;
        if (historyFilter === 'archive') return code < ver.versionCode;
        if (historyFilter === 'latest') return code >= ver.versionCode;
        return true;
      });
      const visible = showAllHistory ? filtered : filtered.slice(0, 4);
      visible.forEach((entry, idx) => {
        const code = Number(entry.versionCode) || 0;
        const name = String(entry.versionName || code);
        const isInstalled = code === Number(ver.versionCode);
        const isNewer = code > Number(ver.versionCode);
        const dlUrl = String(entry.apkUrl || RELEASE_DL_URL);
        const card = U.el('article', { class: 'us-ver-card t' + (idx % 4), 'data-ver-code': String(code) });

        const stateLabel = isInstalled ? '✅ Installed' : (isNewer ? '🆕 New Update' : '⏪ Older Archive');
        const stateCls = 'us-ver-state' + (isInstalled ? ' is-installed' : (isNewer ? ' is-newer' : ''));
        card.appendChild(U.el('div', { class: 'us-ver-head' }, [
          U.el('span', { class: 'us-ver-badge', text: 'v' + name + ' (Build ' + code + ')' }),
          U.el('span', { class: stateCls, text: stateLabel })
        ]));
        if (entry.date) {
          card.appendChild(U.el('div', { style: 'font-size:0.74rem; color:var(--text-muted); font-weight:700;', text: '📅 Released: ' + entry.date }));
        }
        card.appendChild(buildChangelogBullets(entry.items || []));

        const verProg = U.el('div', { style: 'font-size:0.76rem; font-weight:700; color:var(--primary);' });
        const cached = Boolean(global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(code));
        const dlBtn = U.el('button', {
          type: 'button',
          class: 'btn btn-xs ' + (isNewer ? 'us-btn-emerald' : (isInstalled ? 'btn-outline' : 'us-btn-ocean')),
          text: cached ? ('📦 Install v' + name) : (isInstalled ? ('⬇️ Re-download v' + name) : ('⬇️ Download APK v' + name)),
          onClick: () => triggerApkDownloadOrInstall(dlUrl, code, name, dlBtn, verProg, entry.sha256 || '')
        });
        const openBrowserLink = U.el('a', {
          href: dlUrl,
          target: '_blank',
          rel: 'noopener',
          class: 'btn btn-xs btn-outline',
          text: '🌐 Direct Link'
        });
        card.appendChild(U.el('div', { class: 'us-ver-actions' }, [dlBtn, openBrowserLink]));
        card.appendChild(verProg);
        historyMount.appendChild(card);
      });

      if (filtered.length > 4) {
        historyToggleBtn.hidden = false;
        historyToggleBtn.textContent = showAllHistory
          ? ('▴ Show Fewer Versions (' + filtered.length + ' total)')
          : ('▾ Show All ' + filtered.length + ' Versions / सभी पुराने वर्ज़न देखें');
      } else {
        historyToggleBtn.hidden = true;
      }
    }

    function handleManifestPayload(ok, rawOrErr, isSilent) {
      checkBtn.disabled = false;
      checkBtn.textContent = '🔄 Check for App Update';
      if (!ok) {
        if (isSilent) return;
        statusBox.innerHTML = '';
        statusBox.appendChild(createStatusCallout('warn', 'Could Not Reach Update Server', 'अपडेट सर्वर से संपर्क नहीं हो सका — इंटरनेट जांचें या GitHub Repo में update.json जांचें। (' + String(rawOrErr || '') + ')'));
        return;
      }
      let data = null;
      try {
        data = typeof rawOrErr === 'string' ? JSON.parse(rawOrErr) : rawOrErr;
      } catch (e) {
        if (isSilent) return;
        statusBox.innerHTML = '';
        statusBox.appendChild(createStatusCallout('warn', 'Invalid update.json Format', 'update.json फ़ाइल सही JSON प्रारूप में नहीं है।'));
        return;
      }
      if (Array.isArray(data && data.history) && data.history.length) {
        activeHistoryList = data.history;
        renderVersionHistory();
      }
      statusBox.innerHTML = '';
      const remoteCode = Number(data && data.versionCode) || 0;
      const remoteName = String((data && data.versionName) || remoteCode);
      const apkUrl = String((data && data.apkUrl) || RELEASE_DL_URL);

      const changelogItems = Array.isArray(data && data.changelog) && data.changelog.length
        ? data.changelog
        : ((data && (data.notes || data.notesHi))
            ? [{ type: 'add', en: data.notes || '', hi: data.notesHi || '' }]
            : []);

      if (remoteCode > ver.versionCode) {
        const panel = U.el('div', { class: 'us-status-callout is-tip' });
        panel.appendChild(U.el('div', { style: 'font-weight:900; color:var(--success-text); font-size:0.92rem;', text: '🆕 New Update Available: v' + remoteName + ' (Build ' + remoteCode + ')' }));
        if (changelogItems.length) {
          const chgBox = U.el('div', { class: 'us-changelog-box', id: 'app-remote-changelog-box' }, [
            U.el('div', { class: 'us-changelog-head' }, [
              U.el('span', { text: '🔍 What\'s Fixed & Added in v' + remoteName + ' (Before Download)' }),
              U.el('span', { lang: 'hi', style: 'font-size:0.74rem; color:var(--text-muted);', text: 'डाउनलोड से पहले नए सुधार देखें' })
            ]),
            buildChangelogBullets(changelogItems)
          ]);
          panel.appendChild(chgBox);
        }
        if (data && (data.sizeMb || data.sha256)) {
          const metaStrip = U.el('div', { class: 'us-feature-chips', style: 'margin-top:6px;' });
          if (data.sizeMb) metaStrip.appendChild(U.el('span', { class: 'us-mini-chip', text: '📦 Size: ' + data.sizeMb + ' MB' }));
          if (data.sha256) metaStrip.appendChild(U.el('span', { class: 'us-mini-chip', title: 'SHA-256: ' + data.sha256, text: '🔒 SHA-256: ' + String(data.sha256).slice(0, 12) + '…' }));
          panel.appendChild(metaStrip);
        }
        const progEl = U.el('div', { id: 'app-update-dl-progress', style: 'margin-top:6px; font-weight:700; font-size:0.8rem;' });
        const alreadyCached = Boolean(global.AndroidBridge && typeof global.AndroidBridge.isUpdateDownloaded === 'function' && global.AndroidBridge.isUpdateDownloaded(remoteCode));
        const installBtn = U.el('button', {
          type: 'button',
          id: 'app-install-update-btn',
          class: 'btn btn-sm us-btn-emerald',
          style: 'margin-top:8px;',
          text: alreadyCached ? ('📦 Install Downloaded v' + remoteName) : ('⬇️ Download & Install v' + remoteName),
          onClick: () => triggerApkDownloadOrInstall(apkUrl, remoteCode, remoteName, installBtn, progEl, (data && data.sha256) || '')
        });
        panel.appendChild(installBtn);
        panel.appendChild(progEl);
        statusBox.appendChild(panel);
      } else {
        const upBox = createStatusCallout('tip', 'App is Up to Date! (v' + ver.versionName + ')', 'आपका GrammarSimulator ऐप पहले से नवीनतम वर्ज़न (v' + ver.versionName + ') पर है।');
        if (changelogItems.length) {
          upBox.appendChild(U.el('div', { style: 'margin-top:4px; font-size:0.78rem; font-weight:800; color:var(--text-primary);', text: '✨ Latest Release Notes (v' + remoteName + '):' }));
          upBox.appendChild(buildChangelogBullets(changelogItems));
        }
        statusBox.appendChild(upBox);
      }
    }

    function runUpdateCheck(isSilent) {
      const targetUrl = (urlIn.value || DEFAULT_UPDATE_URL).trim();
      if (!isSilent) {
        try { localStorage.setItem('gs_update_manifest_url', targetUrl); } catch (_) {}
        checkBtn.disabled = true;
        checkBtn.textContent = '⏳ Checking...';
        statusBox.textContent = 'Checking ' + targetUrl + ' ...';
      }
      if (global.AndroidBridge && typeof global.AndroidBridge.checkForAppUpdate === 'function') {
        global.__onAppUpdateCheckResult = (ok, rawOrErr) => handleManifestPayload(ok, rawOrErr, isSilent);
        global.AndroidBridge.checkForAppUpdate(targetUrl);
      } else if (typeof fetch === 'function') {
        const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
        const tId = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 8000) : null;
        fetch(targetUrl, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
          .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
          .then((txt) => handleManifestPayload(true, txt, isSilent))
          .catch((err) => handleManifestPayload(false, err && err.message ? err.message : 'Network error', isSilent))
          .finally(() => { if (tId) clearTimeout(tId); });
      } else {
        handleManifestPayload(false, 'Fetch API unavailable', isSilent);
      }
    }

    const previewPopupBtn = U.el('button', {
      type: 'button',
      id: 'app-preview-update-popup-btn',
      class: 'btn btn-sm btn-outline',
      text: '👁️ Preview Popup',
      onClick: () => {
        showUpdatePopupModal({
          versionCode: Number(ver.versionCode) + 1,
          versionName: ver.versionName + ' (Preview)',
          sizeMb: (installedEntry && installedEntry.sizeMb) || '2.11',
          sha256: (installedEntry && installedEntry.sha256) || '',
          apkUrl: RELEASE_DL_URL,
          changelog: (installedEntry && installedEntry.items) || [{ type: 'add', en: 'Latest improvements preview.', hi: 'नए सुधारों का प्रिव्यू।' }]
        }, ver, U, { forcePreview: true });
      }
    });

    checkBtn.addEventListener('click', () => runUpdateCheck(false));
    renderVersionHistory();
    setTimeout(() => runUpdateCheck(true), 120);

    updBody.appendChild(currentPreview);
    updBody.appendChild(urlIn);
    updBody.appendChild(U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:8px; align-items:center;' }, [checkBtn, resetUrlBtn, clearCacheBtn, previewPopupBtn]));
    updBody.appendChild(statusBox);
    updCard.appendChild(updBody);
    cardsGrid.appendChild(updCard);

    // =========================================================================
    // CARD 2: Offline Bluetooth & Quick Share (Tinder Emerald Card)
    // =========================================================================
    const btCard = U.el('article', { class: 'us-tinder-card us-card-emerald' });
    const btBanner = U.el('div', { class: 'us-tinder-banner us-banner-emerald' });
    btBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    btBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '📲 Zero-Internet Transfer' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '📤' })
    ]));
    btBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Bluetooth & Quick Share' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'बिना इंटरनेट दोस्तों को सीधा .apk इंस्टॉलर भेजें' })
    ]));
    btCard.appendChild(btBanner);

    const btBody = U.el('div', { class: 'us-tinder-body' });
    btBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'Bluetooth' }),
      U.el('span', { class: 'us-mini-chip', text: 'Nearby / Quick Share' }),
      U.el('span', { class: 'us-mini-chip', text: 'WhatsApp APK' })
    ]));
    btBody.appendChild(U.el('p', { style: 'margin:0; font-size:0.84rem; color:var(--text-secondary); line-height:1.5;', text: 'Share GrammarSimulator.apk directly from your installed app to any nearby Android phone without using mobile data.' }));
    btBody.appendChild(U.el('p', { lang: 'hi', style: 'margin:0; font-size:0.82rem; color:var(--text-muted); line-height:1.5;', text: 'बिना मोबाइल डेटा खर्च किए Bluetooth, Quick Share या Nearby Share से सीधे ऐप साझा करें।' }));

    const shareApkBtn = U.el('button', {
      type: 'button',
      id: 'app-share-apk-btn',
      class: 'btn btn-sm us-btn-emerald',
      style: 'margin-top:auto;',
      text: '📤 Share APK (Bluetooth / Quick Share)',
      onClick: () => {
        if (global.AndroidBridge && typeof global.AndroidBridge.shareApk === 'function') {
          global.AndroidBridge.shareApk();
        } else if (navigator.share) {
          navigator.share({ title: 'GrammarSimulator Offline App', text: 'Download GrammarSimulator APK (Dev: RAJ KUMAR)', url: RELEASE_DL_URL }).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(RELEASE_DL_URL);
          U.toast('APK download link copied!', 'success');
        } else {
          window.open(RELEASE_DL_URL, '_blank', 'noopener');
        }
      }
    });
    btBody.appendChild(shareApkBtn);
    btCard.appendChild(btBody);
    cardsGrid.appendChild(btCard);

    // =========================================================================
    // CARD 3: Local Wi-Fi / Hotspot Server (Tinder Violet-Sunset Card)
    // =========================================================================
    const wifiCard = U.el('article', { class: 'us-tinder-card us-card-sunset' });
    const wifiBanner = U.el('div', { class: 'us-tinder-banner us-banner-sunset' });
    wifiBanner.innerHTML = '<div class="us-banner-deco-circle c1"></div><div class="us-banner-deco-circle c2"></div>';
    wifiBanner.appendChild(U.el('div', { class: 'us-banner-top-row' }, [
      U.el('span', { class: 'us-banner-chip', text: '📡 Hotspot / Wi-Fi Server' }),
      U.el('span', { class: 'us-banner-icon-badge', text: '📶' })
    ]));
    wifiBanner.appendChild(U.el('div', { class: 'us-banner-title-wrap' }, [
      U.el('h3', { text: 'Wi-Fi & Hotspot Browser Link' }),
      U.el('div', { class: 'us-banner-hi', lang: 'hi', text: 'दूसरे फ़ोन के ब्राउज़र से तेज़ ऑफ़लाइन APK डाउनलोड' })
    ]));
    wifiCard.appendChild(wifiBanner);

    const wifiBody = U.el('div', { class: 'us-tinder-body' });
    wifiBody.appendChild(U.el('div', { class: 'us-feature-chips' }, [
      U.el('span', { class: 'us-mini-chip', text: 'No Cable' }),
      U.el('span', { class: 'us-mini-chip', text: 'High-Speed Wi-Fi' }),
      U.el('span', { class: 'us-mini-chip', text: 'Chrome Download' })
    ]));
    wifiBody.appendChild(U.el('p', { style: 'margin:0; font-size:0.84rem; color:var(--text-secondary); line-height:1.5;', text: 'Turn ON your phone Hotspot, start this built-in HTTP server, and let friends download the APK straight from Chrome!' }));
    wifiBody.appendChild(U.el('p', { lang: 'hi', style: 'margin:0; font-size:0.82rem; color:var(--text-muted); line-height:1.5;', text: 'Hotspot चालू करके नीचे बटन दबाएँ — दूसरा छात्र बिना किसी ऐप के अपने Chrome से तुरंत डाउनलोड कर लेगा।' }));

    let wifiRunning = false;
    const wifiOut = U.el('div', { id: 'app-wifi-share-box' });
    const wifiShareBtn = U.el('button', {
      type: 'button',
      id: 'app-wifi-share-btn',
      class: 'btn btn-sm us-btn-sunset',
      style: 'margin-top:auto;',
      text: '📡 Start Wi-Fi / Hotspot Share Link',
      onClick: () => {
        if (!global.AndroidBridge || typeof global.AndroidBridge.startWifiShareServer !== 'function') {
          wifiOut.innerHTML = '';
          wifiOut.appendChild(createStatusCallout('info', 'Android APK Required for Hotspot Server', 'Hotspot लोकल सर्वर केवल Android .apk ऐप के अंदर चलता है। वेब पर शेयर लिंक कॉपी करें: ' + RELEASE_DL_URL));
          return;
        }
        if (wifiRunning) {
          global.AndroidBridge.stopWifiShareServer();
          wifiRunning = false;
          wifiShareBtn.textContent = '📡 Start Wi-Fi / Hotspot Share Link';
          wifiShareBtn.className = 'btn btn-sm us-btn-sunset';
          wifiOut.innerHTML = '';
          return;
        }
        try {
          const res = JSON.parse(global.AndroidBridge.startWifiShareServer());
          if (!res || !res.ok) {
            U.toast('Could not start Hotspot server: ' + (res && res.error ? res.error : 'Unknown'), 'warn');
            return;
          }
          wifiRunning = true;
          wifiShareBtn.textContent = '⏹ Stop Hotspot Share Server';
          wifiShareBtn.className = 'btn btn-sm btn-danger';
          wifiOut.innerHTML = '';
          const linkPanel = U.el('div', { class: 'us-status-callout is-tip', style: 'margin-top:8px;' }, [
            U.el('div', { style: 'font-weight:800;', text: '🟢 Hotspot / Wi-Fi Server Active!' }),
            U.el('div', { lang: 'hi', style: 'font-size:0.8rem;', text: '1. Hotspot ऑन करें (या एक ही Wi-Fi से जुड़ें)। 2. दूसरे फ़ोन के Chrome में खोलें:' }),
            U.el('div', { style: 'font-family:var(--font-mono); font-size:0.98rem; font-weight:900; color:var(--primary); margin:4px 0; user-select:all;', text: res.url }),
            (global.GrammarQR && global.GrammarQR.createSvgElement ? U.el('div', { style: 'margin:6px 0;' }, [global.GrammarQR.createSvgElement(res.url, 148)]) : U.el('span')),
            U.el('button', {
              type: 'button',
              class: 'btn btn-xs us-btn-emerald',
              style: 'align-self:flex-start;',
              text: '📋 Copy Hotspot Link',
              onClick: () => {
                if (navigator.clipboard) navigator.clipboard.writeText(res.url);
                U.toast('Copied: ' + res.url, 'success');
              }
            })
          ]);
          wifiOut.appendChild(linkPanel);
        } catch (err) {
          U.toast('Wi-Fi share failed: ' + err.message, 'warn');
        }
      }
    });
    wifiBody.appendChild(wifiShareBtn);
    wifiBody.appendChild(wifiOut);
    wifiCard.appendChild(wifiBody);
    cardsGrid.appendChild(wifiCard);

    shell.appendChild(cardsGrid);

    // Older Versions Archive & Changelog Section
    const historySec = U.el('section', { class: 'us-history-section', id: 'app-version-history-section' });
    const filterBar = U.el('div', { class: 'us-history-filters' });
    [['all', 'All Versions'], ['latest', 'Latest / New'], ['archive', 'Older Archive']].forEach(([fKey, fLbl]) => {
      const fBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (historyFilter === fKey ? 'btn-primary' : 'btn-outline'),
        'data-history-filter': fKey,
        text: fLbl,
        onClick: () => {
          historyFilter = fKey;
          filterBar.querySelectorAll('[data-history-filter]').forEach((b) => {
            b.className = 'btn btn-xs ' + (b.dataset.historyFilter === historyFilter ? 'btn-primary' : 'btn-outline');
          });
          renderVersionHistory();
        }
      });
      filterBar.appendChild(fBtn);
    });
    historySec.appendChild(U.el('div', { class: 'us-history-header' }, [
      U.bilingualHeading('h3', {
        en: 'Version History & Older APK Downloads',
        hi: 'सभी पुराने व नए वर्ज़न — बदलाव देखें व .apk डाउनलोड करें'
      }),
      filterBar
    ]));
    historySec.appendChild(historyMount);
    historySec.appendChild(historyToggleBtn);
    shell.appendChild(historySec);

    return shell;
  }

  function renderAppUpdateShare(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    let ver = { versionCode: 37, versionName: '3.6.1', isNativeApk: false, repo: 'ALEX-ER97/GrammarSimulator' };
    if (global.AndroidBridge && typeof global.AndroidBridge.getAppVersionInfo === 'function') {
      try {
        const parsed = JSON.parse(global.AndroidBridge.getAppVersionInfo());
        if (parsed && parsed.versionCode) ver = parsed;
      } catch (_) {}
    }

    const head = U.el('section', { class: 'us-hero-card', id: 'update-share-hero' });
    const heroArt = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    heroArt.setAttribute('class', 'us-hero-art');
    heroArt.setAttribute('viewBox', '0 0 800 260');
    heroArt.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    heroArt.setAttribute('aria-hidden', 'true');
    heroArt.innerHTML =
      '<defs><pattern id="usDots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#FFFFFF" opacity="0.16"/></pattern></defs>' +
      '<rect width="800" height="260" fill="url(#usDots)"/>' +
      '<circle cx="715" cy="52" r="95" fill="#38BDF8" opacity="0.16"/>' +
      '<circle cx="90" cy="220" r="85" fill="#A855F7" opacity="0.18"/>' +
      '<path d="M0 215 Q220 155 440 198 T800 150 L800 260 L0 260 Z" fill="#FFFFFF" opacity="0.06"/>';
    head.appendChild(heroArt);

    const inner = U.el('div', { class: 'us-hero-inner' });
    const topRow = U.el('div', { class: 'us-hero-top' });
    const emblem = U.el('div', { class: 'us-hero-emblem' });
    emblem.innerHTML = '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M24 6c7.5 4.8 11 12.2 11 20l-6 5H19l-6-5c0-7.8 3.5-15.2 11-20z" fill="#FBBF24"/><circle cx="24" cy="19" r="4" fill="#0B2152"/><path d="M19 34l-3 7 8-3 8 3-3-7z" fill="#38BDF8"/></svg>';
    topRow.appendChild(emblem);
    topRow.appendChild(U.bilingualHeading('h1', {
      en: 'App Update & Offline APK Share',
      hi: 'ऐप अपडेट (इंटरनेट) और ऑफ़लाइन APK शेयरिंग (Wi-Fi · Hotspot · Bluetooth)'
    }));
    inner.appendChild(topRow);

    inner.appendChild(U.el('div', { class: 'us-hero-desc' }, [
      U.el('div', { text: 'Keep GrammarSimulator updated over the internet, or share the offline .apk directly with classmates via Bluetooth, Quick Share, or local Hotspot.' }),
      U.el('div', { class: 'us-hero-desc-hi', lang: 'hi', text: 'इंटरनेट से नया GrammarSimulator वर्ज़न तुरंत अपडेट करें या बिना इंटरनेट के Bluetooth, Quick Share व Hotspot से दोस्तों को भेजें।' })
    ]));

    inner.appendChild(U.el('div', { class: 'us-pill-strip' }, [
      U.el('span', { class: 'us-glow-pill is-gold', id: 'app-version-badge', text: '✅ Installed: v' + ver.versionName + ' (Build ' + ver.versionCode + ')' }),
      U.el('span', { class: 'us-glow-pill', text: '🐙 Repo: github.com/' + (ver.repo || 'ALEX-ER97/GrammarSimulator') }),
      U.el('span', { class: 'us-glow-pill is-mint', text: '⚡ Offline Safe · Dev: RAJ KUMAR' })
    ]));
    head.appendChild(inner);
    container.appendChild(head);

    container.appendChild(buildAppUpdateAndShareCard(U));

    const tipsCard = U.el('section', { class: 'card', style: 'margin-top:18px; border-top:4px solid #6366F1;' });
    tipsCard.appendChild(U.bilingualHeading('h3', {
      en: 'How Sharing & Updating Work',
      hi: 'उपयोग करने की सरल 3-चरण गाइड'
    }));
    const stepsGrid = U.el('div', { class: 'us-steps-grid' }, [
      U.el('div', { class: 'us-step-card s1' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#0284C7,#2563EB);', text: '01' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '☁️ Internet OTA Update' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Connect to internet → tap "Check for App Update" → tap "Download & Install". Your saved progress stays 100% safe.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'नया वर्ज़न आते ही 1 क्लिक में डाउनलोड व अपडेट करें।' })
      ]),
      U.el('div', { class: 'us-step-card s2' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#059669,#0D9488);', text: '02' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '📲 Bluetooth / Quick Share' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Tap "Share APK" inside the Android app and pick Bluetooth, Quick Share, Nearby Share, or WhatsApp.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'बिना इंटरनेट सीधे मित्र के फ़ोन में .apk भेजें।' })
      ]),
      U.el('div', { class: 'us-step-card s3' }, [
        U.el('span', { class: 'us-step-num', style: 'background:linear-gradient(135deg,#7C3AED,#DB2777);', text: '03' }),
        U.el('h4', { style: 'margin:0 0 4px; font-size:0.94rem;', text: '📡 Wi-Fi / Hotspot Link' }),
        U.el('p', { style: 'margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.5;', text: 'Turn ON Hotspot, tap "Start Wi-Fi Share Link", and open the http:// address on the receiver phone\'s Chrome.' }),
        U.el('p', { lang: 'hi', style: 'margin:4px 0 0; font-size:0.78rem; color:var(--text-muted);', text: 'Hotspot से बिना किसी ऐप के तेज़ डाउनलोड लिंक बनाएँ।' })
      ])
    ]);
    tipsCard.appendChild(stepsGrid);
    container.appendChild(tipsCard);
  }

  function renderAbout(container) {
    const U = global.GrammarUtils;
    container.innerHTML = '';

    const hero = U.el('section', { class: 'card', id: 'about-hero-card', style: 'border-top:4px solid var(--primary);' });
    const heroHeader = U.el('div', { style: 'display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:10px;' });
    const appIconWrap = document.createElement('div');
    appIconWrap.id = 'about-app-svg-logo';
    appIconWrap.style.cssText = 'width:68px; height:68px; border-radius:16px; overflow:hidden; flex-shrink:0; box-shadow:var(--shadow-md);';
    appIconWrap.innerHTML =
      '<svg viewBox="0 0 512 512" width="68" height="68" role="img" aria-label="GrammarSimulator App Logo">' +
        '<rect width="512" height="512" rx="116" fill="#0B2152"/>' +
        '<rect x="86" y="102" width="340" height="304" rx="34" fill="#FFFFFF"/>' +
        '<rect x="252" y="102" width="8" height="304" fill="#E2E8F0"/>' +
        '<rect x="116" y="148" width="112" height="22" rx="10" fill="#1D4ED8"/>' +
        '<rect x="116" y="190" width="96" height="16" rx="8" fill="#60A5FA"/>' +
        '<rect x="116" y="222" width="108" height="16" rx="8" fill="#93C5FD"/>' +
        '<rect x="116" y="254" width="84" height="16" rx="8" fill="#10B981"/>' +
        '<rect x="284" y="148" width="112" height="22" rx="10" fill="#7C3AED"/>' +
        '<rect x="284" y="190" width="104" height="16" rx="8" fill="#A78BFA"/>' +
        '<circle cx="340" cy="322" r="56" fill="#FBBF24"/>' +
        '<polygon points="326,298 368,322 326,346" fill="#0B2152"/>' +
        '<circle cx="404" cy="112" r="34" fill="#FBBF24" stroke="#0B2152" stroke-width="8"/>' +
      '</svg>';
    heroHeader.appendChild(appIconWrap);
    heroHeader.appendChild(U.bilingualHeading('h1', {
      en: 'About GrammarSimulator Studio',
      hi: 'GrammarSimulator ऐप के बारे में'
    }));
    hero.appendChild(heroHeader);
    hero.appendChild(U.bilingualPair({
      en: 'GrammarSimulator is a complete 100% offline bilingual (English + Devanagari Hindi) learning studio covering Class 1 to PhD English Grammar, All 12 Tenses, Vocabulary, NCERT Books, General Knowledge, Interactive Simulations, and Practice Games.',
      hi: 'GrammarSimulator एक पूर्ण 100% ऑफ़लाइन द्विभाषी (English + हिंदी) शिक्षण स्टूडियो है, जिसमें कक्षा 1 से PhD स्तर तक व्याकरण, सभी 12 काल, शब्दावली, NCERT पुस्तकें, सामान्य ज्ञान, इंटरैक्टिव सिमुलेशन और अभ्यास खेल शामिल हैं।'
    }, { noExpand: true }));

    const devBanner = U.el('div', {
      id: 'about-developer-card',
      style: 'margin-top:14px; padding:14px 16px; border-radius:var(--radius-md); background:linear-gradient(135deg, var(--primary-soft) 0%, var(--bg-surface-2) 100%); border:1px solid var(--primary-border); display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;'
    }, [
      U.el('div', {}, [
        U.el('div', { style: 'font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; color:var(--primary);', text: 'App Creator & Developer / निर्माता एवं डेवलपर' }),
        U.el('div', { style: 'font-size:1.35rem; font-weight:900; color:var(--text-primary); margin-top:2px;', text: 'RAJ KUMAR' }),
        U.el('div', { lang: 'hi', style: 'font-size:0.84rem; color:var(--text-secondary); margin-top:2px;', text: 'डिज़ाइन व विकास: RAJ KUMAR — सभी छात्रों के लिए सरल, त्वरित और निःशुल्क ऑफ़लाइन अंग्रेज़ी–हिंदी अभ्यास मंच।' })
      ]),
      U.el('span', { class: 'badge badge-primary', style: 'font-size:0.8rem; padding:6px 12px;', text: 'GrammarSimulator • Offline Android & Web' })
    ]);
    hero.appendChild(devBanner);
    container.appendChild(hero);

    const grid = U.el('div', { class: 'grid-2', style: 'margin-top:16px;' });
    const statsList = [
      ['75 Bilingual Chapters', 'Stages 0–5 (Phonics to Academic Syntax), 225+ SVG Infographics, 60-Second Glance Cards & Chapter Tests.'],
      ['267,753+ Vocabulary & Verbs', '2,303 V1–V5 Verb Forms, NCERT Class 1–12 Science/Maths/English, Engineering & Agri Terms, 7,170+ Silent Words, Swipeable Card Deck.'],
      ['7,404+ Tense Sentences', 'All 12 Tenses across 35 daily-life categories with time/type flags and EN+HI audio playback.'],
      ['21,600+ GK & 33 Games', '28 GK categories, WordPath Quest (12 units & Hearts), Crossword, Word Ladder, Spin Wheel, Hangman, Word Search, PQRS Para-Jumble, Picture Quiz, Dictation & Mock Exam Arena.'],
      ['Eye-Care & Study Audio', '29 Offline Ambient Focus Sounds + Dual Mixer, Auto Voice Ducking, Pomodoro Timer & 9 UI Themes.'],
      ['100% Private & Offline', 'Progress saves locally on your device (localStorage + IndexedDB + GS1 Code + JSON backup). Zero internet needed.']
    ];
    statsList.forEach(([ttl, desc]) => {
      const box = U.el('article', { class: 'card' });
      box.appendChild(U.el('h3', { style: 'margin-bottom:6px; color:var(--primary);', text: ttl }));
      box.appendChild(U.el('p', { style: 'margin:0; font-size:0.88rem; color:var(--text-secondary);', text: desc }));
      grid.appendChild(box);
    });
    container.appendChild(grid);
    container.appendChild(buildAppUpdateAndShareCard(U));

    const navCard = U.el('div', { class: 'card', style: 'margin-top:16px; display:flex; flex-wrap:wrap; gap:10px; align-items:center;' }, [
      U.el('a', { href: '#/home', class: 'btn btn-primary', text: '🏠 Home Dashboard' }),
      U.el('a', { href: '#/curriculum', class: 'btn btn-outline', text: '📚 All 75 Chapters' }),
      U.el('a', { href: '#/vocab', class: 'btn btn-outline', text: '📖 Vocabulary Vault' }),
      U.el('a', { href: '#/settings', class: 'btn btn-outline', text: '⚙️ Settings & Reset' })
    ]);
    container.appendChild(navCard);
  }


  const SKIP_UPDATE_KEY = 'gs_skipped_update_code_v1';
  const LAUNCH_POPUP_DEFAULT_URL = 'https://raw.githubusercontent.com/ALEX-ER97/GrammarSimulator/main/update.json';
  const LAUNCH_POPUP_FALLBACK_APK = 'https://github.com/ALEX-ER97/GrammarSimulator/raw/main/app/GrammarSimulator.apk';

  function getInstalledAppVersion() {
    let ver = { versionCode: 37, versionName: '3.6.1', isNativeApk: false, repo: 'ALEX-ER97/GrammarSimulator' };
    if (global.AndroidBridge && typeof global.AndroidBridge.getAppVersionInfo === 'function') {
      try {
        const parsed = JSON.parse(global.AndroidBridge.getAppVersionInfo());
        if (parsed && parsed.versionCode) ver = parsed;
      } catch (_) {}
    }
    return ver;
  }

  function showUpdatePopupModal(data, verObj, U, opts) {
    if (!data || !U || typeof U.showModal !== 'function') return false;
    const isPreview = Boolean(opts && opts.forcePreview);
    const ver = verObj || getInstalledAppVersion();
    const remoteCode = Number(data.versionCode) || 0;
    const remoteName = String(data.versionName || remoteCode);
    const apkUrl = String(data.apkUrl || LAUNCH_POPUP_FALLBACK_APK);
    const items = Array.isArray(data.changelog) && data.changelog.length
      ? data.changelog
      : ((data.notes || data.notesHi) ? [{ type: 'add', en: data.notes || '', hi: data.notesHi || '' }] : []);

    const wrap = U.el('div', { class: 'us-popup-body', id: 'gs-update-popup-modal' });
    wrap.appendChild(U.el('div', { class: 'us-popup-badges' }, [
      U.el('span', { class: 'us-mini-chip', text: 'Current: v' + ver.versionName }),
      U.el('span', { class: 'us-mini-chip us-popup-new-chip', text: 'New: v' + remoteName + ' (Build ' + remoteCode + ')' }),
      data.sizeMb ? U.el('span', { class: 'us-mini-chip', text: '📦 ' + data.sizeMb + ' MB' }) : null,
      data.sha256 ? U.el('span', { class: 'us-mini-chip', text: '🔒 ' + String(data.sha256).slice(0, 10) + '…' }) : null
    ].filter(Boolean)));

    if (items.length) {
      const ul = U.el('ul', { class: 'us-ver-bullets us-popup-list' });
      items.forEach((it) => {
        const isFix = it && it.type === 'fix';
        ul.appendChild(U.el('li', { class: 'us-ver-bullet' }, [
          U.el('span', { class: 'us-chg-tag ' + (isFix ? 'is-fix' : 'is-add'), text: isFix ? '🛠️ Fix' : '✨ New' }),
          U.el('div', { style: 'min-width:0;' }, [
            U.el('span', { style: 'font-weight:700;', text: it.en || '' }),
            it.hi ? U.el('span', { class: 'us-ver-hi', lang: 'hi', text: it.hi }) : null
          ].filter(Boolean))
        ]));
      });
      wrap.appendChild(ul);
    }

    const progEl = U.el('div', { id: 'gs-popup-dl-status', style: 'font-size:0.8rem; font-weight:700; color:var(--primary); margin-top:6px;' });
    wrap.appendChild(progEl);
    wrap.appendChild(U.el('div', { lang: 'hi', style: 'font-size:0.78rem; color:var(--text-muted); margin-top:4px;', text: 'आपकी सारी पढ़ाई, बुकमार्क व प्रोग्रेस सुरक्षित रहेगी।' }));

    U.showModal(
      { en: isPreview ? 'Update Popup Preview' : ('New Update Available — v' + remoteName), hi: isPreview ? 'अपडेट पॉपअप प्रिव्यू' : 'नया अपडेट उपलब्ध है!' },
      wrap,
      [
        {
          label: isPreview ? '✓ Close Preview' : '⬇️ Download & Install',
          className: 'us-btn-emerald',
          close: isPreview,
          onClick: () => {
            if (isPreview) return;
            if (global.AndroidBridge && typeof global.AndroidBridge.downloadAndInstallUpdateVersionSha === 'function') {
              progEl.textContent = '⏳ Starting download v' + remoteName + '...';
              global.__onAppUpdateDownloadProgress = (pct) => { progEl.textContent = 'Downloading v' + remoteName + ': ' + pct + '%'; };
              global.__onAppUpdateDownloadDone = (ok, msg) => {
                progEl.textContent = ok ? '✅ Verified! Opening Android installer...' : ('❌ Download error: ' + msg);
              };
              global.AndroidBridge.downloadAndInstallUpdateVersionSha(apkUrl, remoteCode, data.sha256 || '');
            } else {
              window.open(apkUrl, '_blank', 'noopener');
              if (U.closeModal) U.closeModal();
            }
          }
        },
        {
          label: 'View Details →',
          className: 'btn-outline',
          onClick: () => { window.location.hash = '#/update-share'; }
        },
        {
          label: 'Skip This Version',
          className: 'btn-outline',
          onClick: () => {
            if (!isPreview) {
              try { localStorage.setItem(SKIP_UPDATE_KEY, String(remoteCode)); } catch (_) {}
              U.toast('Skipped popup for v' + remoteName + '. You can still update from App Update & Share.', 'info');
            }
          }
        },
        { label: '✕ Later', className: 'btn-outline' }
      ]
    );
    return true;
  }

  function checkLaunchUpdatePopup() {
    const U = global.GrammarUtils;
    if (!U) return;
    const modalRoot = document.getElementById('modal-root');
    if (modalRoot && !modalRoot.hidden) return; // Never interrupt an open modal

    const ver = getInstalledAppVersion();
    let targetUrl = LAUNCH_POPUP_DEFAULT_URL;
    try { targetUrl = localStorage.getItem('gs_update_manifest_url') || LAUNCH_POPUP_DEFAULT_URL; } catch (_) {}

    const processPayload = (ok, raw) => {
      if (!ok || !raw) return;
      try {
        const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
        const remoteCode = Number(data && data.versionCode) || 0;
        let skipped = 0;
        try { skipped = Number(localStorage.getItem(SKIP_UPDATE_KEY) || '0') || 0; } catch (_) {}
        if (remoteCode > Number(ver.versionCode) && remoteCode !== skipped) {
          showUpdatePopupModal(data, ver, U, { forcePreview: false });
        }
      } catch (_) {}
    };

    if (global.AndroidBridge && typeof global.AndroidBridge.checkForAppUpdate === 'function') {
      const prev = global.__onAppUpdateCheckResult;
      global.__onAppUpdateCheckResult = (ok, raw) => {
        if (typeof prev === 'function') { try { prev(ok, raw); } catch (_) {} }
        processPayload(ok, raw);
      };
      try { global.AndroidBridge.checkForAppUpdate(targetUrl); } catch (_) {}
    } else if (typeof fetch === 'function') {
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const tId = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 7000) : null;
      fetch(targetUrl, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
        .then((r) => (r.ok ? r.text() : null))
        .then((txt) => { if (txt) processPayload(true, txt); })
        .catch(() => {})
        .finally(() => { if (tId) clearTimeout(tId); });
    }
  }

  global.GrammarUpdateShareView = {
    buildAppUpdateAndShareCard,
    renderAppUpdateShare,
    renderAbout,
    showUpdatePopupModal,
    checkLaunchUpdatePopup
  };
})(window);
