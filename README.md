# GrammarSetu — Complete Bilingual English Grammar Web Application (English + हिंदी)

GrammarSetu is an offline-first, no-build, interactive web application built with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, and **inline SVG**. Every rule, definition, explanation, example, error note, quiz feedback item, flashcard, and memory trick is presented in **English first, with natural Devanagari Hindi directly underneath**.

---

## How to Run

1. **Direct file mode (zero setup):** Open [`index.html`](index.html) directly in any modern browser (Chrome, Edge, Firefox, Safari). Chapter stage scripts load dynamically without CORS errors.
2. **Local static server (optional):** Run from the project directory:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/`.

No Node build step, package manager, backend, or API key is required.

---

## Project Folder Structure

```text
ENGLISH-GRRAMER/
├── index.html                  # Semantic HTML5 shell, desktop ribbon & mobile drawer
├── README.md                   # Documentation and schema guide
├── css/
│   ├── themes.css              # Light/dark theme tokens, font size & width tokens, reduced motion
│   ├── styles.css              # Base typography, Devanagari line height, layout, print CSS
│   ├── components.css          # Bilingual blocks, semantic panels, tables, quizzes, flashcards, sims
│   └── responsive.css          # Breakpoints from 320px mobile to 1920px desktop
├── js/
│   ├── app.js                  # Application bootstrap
│   ├── router.js               # Hash router with back/forward & reload support
│   ├── navigation.js           # Desktop ribbon + accessible collapsible mobile drawer
│   ├── curriculum.js           # On-demand stage script loader, validator, prerequisite status
│   ├── lesson-renderer.js      # 25-section bilingual chapter template + sticky TOC
│   ├── diagrams.js             # Accessible responsive inline SVG diagrams
│   ├── simulations.js          # 13 rule-based interactive grammar simulations
│   ├── activity-engine.js      # Multi-type quiz engine (MCQ, fill-blank, T/F, match, drag-drop + alt, order, identify, error-correction, translation, short-explanation)
│   ├── flashcards.js           # Flip, shuffle, keyboard/touch controls & local review state
│   ├── games.js                # Grammar Quest, Tense Detective, Grammar Sorting, Error Hunter, Word Order Builder, Clause Connect
│   ├── views.js                # Home Dashboard, Curriculum Explorer, Practice, Revision, Bookmarks/Notes, Glossary, Diagnostic, Search, Settings
│   ├── progress.js             # Local mastery tracking, error notebook, rule-based recommendations
│   ├── settings.js             # Theme, typography, width, motion, timer & threshold controls
│   ├── storage.js              # localStorage persistence, schema validation, export/import JSON
│   └── utils.js                # Safe DOM helpers, bilingual blocks, inline SVG icons, optional TTS
└── data/
    ├── curriculum.js           # Master metadata: Stages 0–5, Bands 0–8, 75 chapters, glossary, diagnostic items
    └── chapters/
        ├── stage0.js           # Chapters 1–7 (Foundations from zero)
        ├── stage1.js           # Chapters 8–19 (Parts of Speech; includes deep Nouns showcase)
        ├── stage2.js           # Chapters 20–39 (Verb systems; includes deep Present Simple showcase)
        ├── stage3.js           # Chapters 40–50 (Phrases, clauses, transformations, punctuation)
        ├── stage4.js           # Chapters 51–60 (Morphology, spelling, Hindi-speaker errors, writing, style)
        └── stage5.js           # Chapters 61–75 (Linguistics & research orientation)
```

---

## Implemented Features

- **Strict Paired Bilingual Teaching:** English heading/rule/example followed immediately by Devanagari Hindi underneath (`EN + हिंदी`).
- **6 Stages, 9 Learning Bands (0–8), 75 Chapters:** Progresses from Class 1–2 alphabet/sounds (`Stage 0`) through parts of speech (`Stage 1`), verb systems & tenses (`Stage 2`), phrases/clauses/punctuation (`Stage 3`), writing/editing/common Hindi-speaker error fixes (`Stage 4`), and introductory university/research linguistics (`Stage 5`).
- **25-Section Chapter Template:** Header, sticky local TOC, intro, prerequisite check, hierarchical topics/subtopics, rules, tables, inline SVG diagrams, graded examples with token highlighting & optional browser TTS, example analysis, common mistakes, English-vs-Hindi contrast, guided practice, interactive simulations, mind map, roadmap, flashcards, practice zone, chapter test, summary, *Remember Faster* mnemonics & spaced-revision cues, exam cheat sheet, FAQs, further challenge, and personal notes.
- **Interactive Simulations:** Noun Classifier, Tense Timeline Explorer, Sentence Builder, POS Highlighter, Article Decision Tool, Active/Passive Converter (with explicit intransitive/stative limitations), Reported Speech Explorer, Conditional Builder, Punctuation Lab, Word Formation Tree, Pronoun Explorer, Clause Analyser, and Sound/Letter Explorer.
- **Learner Tools:** Global full-content search across all 75 chapters, optional placement diagnostic, error notebook, bookmarks & chapter notes, bilingual glossary, Light/Dark/System themes, print CSS, and validated JSON export/import/reset.

### Scope Note on Stage 5 (Linguistics & Research Orientation)
Chapters 61–75 provide structured, rigorous **introductory and analytical orientations** (covering descriptive vs prescriptive analysis, morphology, constituency/dependency syntax, semantics, pragmatics, discourse, World Englishes, historical linguistics, illustrative sample corpus concordance patterns, framework comparisons, and research design templates). They are transparently presented as foundations and do not claim to substitute for a full university degree or exhaustive primary corpus/theoretical monographs.

---

## Browser & Responsive Verification

Verified using automated headless Chromium (Playwright) across:
- **Direct `file://` execution** and **local HTTP static server**
- **8 required viewport sizes:** `320×640`, `375×812`, `430×932`, `768×1024`, `1024×768`, `1366×768`, `1440×900`, `1920×1080`
- **Results:** All 75 chapters passed schema validation (`validateChapter`), zero horizontal page overflow across all 8 viewports, zero uncaught JavaScript errors, desktop ribbon vs mobile drawer transitions verified, Light/Dark theme persistence verified, and interactive simulations, quizzes, flashcards, bookmarks, notes, search, and JSON import validation verified.

---

## How to Add a New Bilingual Chapter

1. Register the chapter metadata in `data/curriculum.js` inside the `chapters` array with a unique `id`, `number`, `stage` (0–5), `band` (0–8), `prerequisites`, `title: { en, hi }`, `summaryLine: { en, hi }`, and `keywords`.
2. Add the full chapter content object under the same `id` inside `data/chapters/stage<N>.js` using paired `{ en: "...", hi: "..." }` fields:
   - `quickIntro`, `prereqCheck`, `topics` (`subtopics` with `whatItIs`, `whyItMatters`, `howItWorks`, `examples`, `commonError`, `quickRecall`), `rules`, `tables`, `diagrams`, `examples`, `exampleAnalysis`, `commonMistakes`, `enVsHi`, `guidedPractice`, `simulation`, `flashcards`, `activities`, `chapterTest`, `summary`, `memoryNotes`, `examSheet`, `faqs`.
3. Run the browser or `GrammarCurriculum.validateChapter(ch)` to verify that all required bilingual fields, flashcards, memory notes, and assessments are complete.
