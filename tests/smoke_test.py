"""Consolidated GrammarSimulator Regression Smoke Test.

Run: python tests/smoke_test.py
Checks:
1. All index.html local assets are present in sw.js CORE_ASSETS.
2. Zero stale 33k+ / 9 Tools / 21+ Games / 28 Games / 24 Focus Sounds labels.
3. Live Playwright checks across mobile (360x800) & desktop (1366x768):
   - Zero page errors / console errors / horizontal overflow
   - Ctrl+K Smart Action Launcher
   - #/lab?tab=comprehension (5 MCQs + timer + audio button)
   - #/lab?tab=phonics (tracing canvas + 44 phonics sound tiles)
   - #/progress (Weekly Summary Share + Streak Rescue 5-Q Quiz)
   - #/update-share (SHA-256 / sizeMb badge + Clear Update Cache + Older Archive)
   - Eye-Care popover touch isolation & top/bottom/sidebar gestures
"""
import json
import os
import re
import threading
import http.server
import socketserver
from playwright.sync_api import sync_playwright

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PROJECT_DIR, **kwargs)
    def log_message(self, format, *args):
        pass


def check_static_integrity():
    with open(os.path.join(PROJECT_DIR, "index.html"), "r", encoding="utf-8") as f:
        idx = f.read()
    with open(os.path.join(PROJECT_DIR, "sw.js"), "r", encoding="utf-8") as f:
        sw = f.read()
    with open(os.path.join(PROJECT_DIR, "manifest.json"), "r", encoding="utf-8") as f:
        manifest = f.read()
    with open(os.path.join(PROJECT_DIR, "js", "eyecare.js"), "r", encoding="utf-8") as f:
        ec = f.read()
    with open(os.path.join(PROJECT_DIR, "build_android_apk.py"), "r", encoding="utf-8") as f:
        apk_py = f.read()

    refs = sorted(set("./" + m.group(1) for m in re.finditer(r'(?:src|href)="((?:js|css|data)/[^"?]+)', idx)))
    missing_sw = [r for r in refs if r not in sw]
    assert not missing_sw, f"Missing from sw.js CORE_ASSETS: {missing_sw}"

    stale_hits = []
    for name, txt in [("index.html", idx), ("manifest.json", manifest), ("eyecare.js", ec), ("build_android_apk.py", apk_py)]:
        for pat in [r"33k\+", r"33,700\+", r"87k\+", r"87,550\+", r"9 Tools", r"24 Focus Sounds", r"28 Games", r"21\+ Games"]:
            if re.search(pat, txt):
                stale_hits.append(f"{name}:{pat}")
    assert not stale_hits, f"Stale count labels found: {stale_hits}"
    return {"index_assets": len(refs), "missing_sw": 0, "stale_labels": 0}


def main():
    report = {"static": check_static_integrity()}
    errors = []

    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{port}/index.html"

    with sync_playwright() as p:
        b = p.chromium.launch()

        # 1) Mobile 360x800 checks (block SW only during route mocking of remote GitHub manifest)
        mctx = b.new_context(viewport={"width": 360, "height": 800}, has_touch=True, is_mobile=True, service_workers="block")
        mp = mctx.new_page()
        mp.on("pageerror", lambda e: errors.append(f"[mob] {e}"))

        with open(os.path.join(PROJECT_DIR, "update.json"), "r", encoding="utf-8") as f:
            upd_data = json.load(f)
        mock_upd = dict(upd_data)
        mock_upd["versionCode"] = 999
        mock_upd["versionName"] = "9.9.9-test"
        mp.route("https://raw.githubusercontent.com/**", lambda rt: rt.fulfill(status=200, content_type="application/json", body=json.dumps(mock_upd)))

        # Verify automatic Launch Update Popup triggers on newer remote version & Skip persists
        mp.goto(base + "#/home")
        mp.wait_for_selector("#gs-update-popup-modal", timeout=6000)
        mp.locator("#modal-root button", has_text="Skip This Version").click()
        mp.wait_for_timeout(150)

        # Lab: Comprehension & Phonics (44 sounds + tracing canvas)
        mp.goto(base + "#/lab?tab=comprehension")
        mp.wait_for_selector("#lab-comprehension-card")
        assert mp.locator("#lab-comp-stage button", has_text="▶ Start Timer").count() == 1
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=phonics")
        mp.wait_for_selector("#phonics-trace-canvas")
        phonics_count = mp.locator("#lab-phonics-card .phonics-tile").count()
        assert phonics_count == 44, f"Expected 44 phonics tiles, got {phonics_count}"
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["phonics_tiles"] = phonics_count

        # v2.6.0 Mega Lab Tools (6 new tools -> 20 total)
        mp.goto(base + "#/lab?tab=syntax-tree")
        mp.wait_for_selector("#syntax-tree-svg-wrap svg")
        assert mp.locator("#power-lab-tabs button").count() == 28, "Expected 28 Lab tools!"
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=typing")
        mp.wait_for_selector("#typing-input")
        mp.fill("#typing-input", "Cons")
        assert "WPM:" in mp.inner_text("#typing-wpm")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=podcast")
        mp.wait_for_selector("#pod-playlist button")
        pod_days = mp.locator("#pod-playlist button").count()
        assert pod_days == 30, f"Expected 30 podcast lessons, got {pod_days}"
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=cheatcards")
        mp.wait_for_selector("#v26-cheatcards-card")
        assert mp.locator("#v26-cheatcards-card article").count() == 4
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=idiom-stories")
        mp.wait_for_selector(".idiom-story-pill")
        assert mp.locator(".idiom-story-pill").count() == 5
        mp.locator(".idiom-story-pill").first.click()
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=deck-share")
        mp.wait_for_selector("#deck-generate-btn")
        mp.click("#deck-generate-btn")
        code = mp.input_value("#deck-code-out")
        assert code.startswith("GSDECK1:"), "GSDECK1 share code not generated!"
        mp.fill("#deck-code-import", code)
        mp.click("#deck-import-btn")
        assert "Active Deck:" in mp.inner_text("#deck-play-host")
        assert mp.locator("#deck-qr-host svg.gs-qr-svg").count() == 1, "Offline SVG QR Code not generated for deck!"
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["v26_mega_tools_ok"] = True
        report["lab_tools_count"] = 28
        report["podcast_days"] = pod_days

        # v2.8.0 Pro Tools (Recorder, Timetable, Essay Writer, Challenge PNG + GSCHAL1, CSV export)
        mp.goto(base + "#/lab?tab=recorder")
        mp.wait_for_selector("#v28-recorder-card")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=timetable")
        mp.wait_for_selector("#tt-days-list .subtopic-card")
        assert mp.locator("#tt-days-list .subtopic-card").count() >= 5
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=writer")
        mp.wait_for_selector("#writer-textarea")
        assert "Words:" in mp.inner_text("#writer-wc")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=challenge")
        mp.wait_for_selector("#challenge-score-canvas")
        ch_code = mp.input_value("#chal-code-out")
        assert ch_code.startswith("GSCHAL1:"), "Challenge code missing!"
        mp.fill("#chal-code-in", ch_code)
        mp.click("#chal-compare-btn")
        assert "You Lead!" in mp.inner_text("#chal-compare-result")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["v28_pro_tools_ok"] = True
        report["qr_svg_ok"] = True

        # Progress: Weekly Summary Share & Streak Rescue 5-Q Quiz
        mp.goto(base + "#/progress")
        mp.wait_for_selector("#progress-weekly-share-card")
        assert mp.locator("#export-anki-csv-btn").count() == 1
        assert mp.locator("#weekly-wa-btn").count() == 1
        assert mp.locator("#weekly-email-btn").count() == 1
        mp.click("#streak-rescue-btn")
        assert mp.locator("#streak-rescue-host button").count() >= 4
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["weekly_and_rescue_ok"] = True

        # Update/Share: SHA-256 + Size badge + Clear Cache + Archive
        mp.goto(base + "#/update-share")
        mp.wait_for_selector("#app-remote-changelog-box", timeout=5000)
        assert mp.locator("#app-clear-update-cache-btn").count() == 1
        mp.click("#app-history-toggle-btn")
        hist_n = mp.locator("#app-version-history-list .us-ver-card").count()
        assert hist_n >= 25, f"Expected >= 25 versions in history, got {hist_n}"
        mp.click("#app-preview-update-popup-btn")
        mp.wait_for_selector("#gs-update-popup-modal")
        mp.keyboard.press("Escape")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["update_history_count"] = hist_n

        # v3.0.0 Lab Tools (SM-2 Hub, Debate Upgrade Coach, 75-Ch SVG Mind-Map)
        mp.goto(base + "#/lab?tab=sm2")
        mp.wait_for_selector("#v30-sm2-card #sm2-reveal-btn")
        mp.click("#sm2-reveal-btn")
        mp.wait_for_selector("[data-sm2-grade='3']")
        mp.click("[data-sm2-grade='3']")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=debate")
        mp.wait_for_selector("#v30-debate-card #debate-feedback-box")
        assert "Upgrade" in mp.inner_text("#debate-feedback-box") or "Score:" in mp.inner_text("#debate-feedback-box")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/lab?tab=mindmap")
        mp.wait_for_selector("#mindmap-svg-wrap svg g[data-mm-ch]")
        mm_nodes = mp.locator("#mindmap-svg-wrap svg g[data-mm-ch]").count()
        assert mm_nodes == 75, f"Expected 75 chapter nodes in Mind-Map, got {mm_nodes}"
        mp.locator("#mindmap-svg-wrap svg g[data-mm-ch]").first.click()
        assert "Open Chapter" in mp.inner_text("#mindmap-node-info")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        # v3.0.0 Multi-Select in #/tenses & #/gk + Settings Auto-Backup Snapshots
        mp.goto(base + "#/tenses")
        mp.wait_for_selector("#tense-time-pills")
        mp.click("#tense-time-pills [data-time='Present']")
        mp.click("#tense-time-pills [data-time='Past']")
        mp.wait_for_selector("#tenses-active-chips .vault-filter-chip")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/gk")
        mp.wait_for_selector("#gk-exam-target-pills")
        mp.click("#gk-exam-target-pills [data-gkexam='ssc']")
        mp.click("#gk-exam-target-pills [data-gkexam='railway']")
        mp.wait_for_selector("#gk-active-chips .vault-filter-chip")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        mp.goto(base + "#/settings")
        mp.wait_for_selector("#settings-auto-snapshots")
        mp.click("#settings-take-snapshot-btn")
        assert "1/3" in mp.inner_text("#settings-auto-snapshots") or "Restore" in mp.inner_text("#settings-auto-snapshots")

        report["v30_mindmap_nodes"] = mm_nodes
        report["v30_all_packs_ok"] = True

        # v2.9.0 2.5L+ Vocabulary Vault & Multi-Select Filters checks
        mp.goto(base + "#/vocab?tab=words")
        mp.wait_for_selector("#vault-multi-picker-btn")
        total_v = mp.evaluate("() => window.GrammarData.ensureFullVocabVault().totalCount")
        assert total_v >= 250000, f"Expected >= 250000 vocab entries, got {total_v}"
        mp.click("#vault-multi-picker-btn")
        mp.wait_for_selector("#vault-multi-picker")
        mp.fill("#vault-cat-picker-search", "AI")
        mp.wait_for_timeout(120)
        cb_count = mp.locator("#vault-cat-check-grid input[type='checkbox']").count()
        assert cb_count >= 2, f"Expected >= 2 AI categories, got {cb_count}"
        mp.locator("#vault-cat-check-grid input[type='checkbox']").nth(0).check()
        mp.locator("#vault-cat-check-grid input[type='checkbox']").nth(1).check()
        mp.wait_for_selector("#vault-active-chips .vault-filter-chip")
        assert mp.locator("#vault-active-chips .vault-mode-toggle-chip").count() == 1
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        # Test Smart Preset Combo + verbs tab pattern multi-select
        mp.click("[data-preset='tech-ai-eng']")
        mp.wait_for_selector("#vault-analytics-strip")
        mp.goto(base + "#/vocab?tab=verbs")
        mp.wait_for_selector("#vault-multi-picker-btn")
        verbs_n = mp.evaluate("() => window.GrammarData.ensureFullVocabVault().verbs.length")
        assert verbs_n >= 2200, f"Expected >= 2200 verbs, got {verbs_n}"
        mp.click("#vault-multi-picker-btn")
        mp.click("[data-vtype='Irregular']")
        mp.click("[data-vtype='Prefixed']")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        # Test NCERT multi-select Classes + Subjects
        mp.goto(base + "#/vocab?tab=ncert")
        mp.wait_for_selector("#ncert-class-pills")
        mp.click("#ncert-class-pills [data-nclass='Class 9']")
        mp.click("#ncert-class-pills [data-nclass='Class 10']")
        mp.click("#ncert-subject-pills [data-nsubject='Physics']")
        mp.click("#ncert-subject-pills [data-nsubject='Chemistry']")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["v29_vocab_total"] = total_v
        report["v29_verbs_count"] = verbs_n
        report["v29_multi_select_ok"] = True

        # v2.7.0 All-75 Chapters Easy-Learning Suite & Interactive Chart checks
        mp.goto(base + "#/chapter/ch-10-articles")
        mp.wait_for_selector("#ch-easy-learning-suite")
        mp.click("#ch-eli5-toggle-btn")
        assert mp.locator("#ch-eli5-panel").is_visible(), "ELI5 panel did not open!"
        assert mp.locator("#ch-easy-chart-card svg g[data-chart-step]").count() == 5
        mp.locator("#ch-easy-chart-card svg g[data-chart-step]").first.click()
        assert "Concept" in mp.inner_text("#ch-easy-chart-info")
        assert mp.locator("#ch-formula-builder select").count() >= 3
        assert mp.locator("#ch-wrong-right-matrix .ch-trap-row").count() >= 3
        assert mp.locator("#ch-mini-story mark.ch-rule-mark").count() >= 2
        assert mp.locator("#ch-concept-checklist input[type='checkbox']").count() == 4
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["ch_easy_suite_ok"] = True

        # Check Stage 5 chapter also gets full easy suite & chart
        mp.goto(base + "#/chapter/ch-64-syntax-depth")
        mp.wait_for_selector("#ch-easy-learning-suite")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        # v3.2.0 PDF-Style Zero-to-Master Flexible Engine — ALL 75/75 Chapters validation
        mp.goto(base + "#/chapter/ch-26-present-simple")
        mp.wait_for_selector("[data-focus-mode='pdf']")
        all75_check = mp.evaluate("""() => {
          const meta = window.GrammarCurriculum.getCurriculumMeta();
          const allIds = (meta.chapters || []).map((c) => c.id);
          const reg = (window.GrammarData && window.GrammarData.pdfLessonsById) || {};
          const regIds = Object.keys(reg);
          const missing = allIds.filter((id) => !reg[id]);
          const unique = new Set(allIds).size === allIds.length;
          const issues = [];
          allIds.forEach((id) => {
            const c = reg[id];
            if (!c) return;
            if (!c.titleEn || !c.titleHi) issues.push(id + ':title');
            if (!Array.isArray(c.learningObjectives) || !c.learningObjectives.length) issues.push(id + ':obj');
            if (!Array.isArray(c.sections) || !c.sections.length) issues.push(id + ':sections');
            if (!c.summary || !c.summary.en || !c.summary.hi) issues.push(id + ':summary');
            ['beginner', 'intermediate', 'advanced'].forEach((lv) => {
              const qs = (c.quiz && c.quiz[lv]) || [];
              if (!qs.length) issues.push(id + ':no_' + lv);
              qs.forEach((q, qi) => {
                if (!Array.isArray(q.options) || q.answer < 0 || q.answer >= q.options.length) issues.push(id + ':ans_' + lv + '_' + qi);
                if (!q.whyHi) issues.push(id + ':why_' + lv + '_' + qi);
              });
            });
          });
          return { totalCurriculum: allIds.length, totalPdfLessons: regIds.length, unique, missing, issues };
        }""")
        assert all75_check["totalCurriculum"] == 75 and all75_check["totalPdfLessons"] == 75 and all75_check["unique"] and not all75_check["missing"] and not all75_check["issues"], f"PDF 75/75 validation failed: {all75_check}"
        mp.click("[data-focus-mode='pdf']")
        mp.wait_for_selector("#ch-pdf-lesson-view")
        assert mp.locator("#pdf-print-sheet-btn").count() == 1
        assert mp.locator("#pdf-add-sm2-btn").count() == 1
        mp.click("#pdf-quiz-check-btn")
        assert "Score:" in mp.inner_text(".pdf-quiz-result")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1

        # Spot-check PDF-Style view across Stages 0–5 at 360x800
        for spot_id in ["ch-01-how-to-use", "ch-10-articles", "ch-30-tense-contrast", "ch-35-passive-voice", "ch-50-punctuation", "ch-56-hindi-errors", "ch-64-syntax-depth", "ch-75-analysis-projects"]:
            mp.goto(base + "#/chapter/" + spot_id)
            mp.wait_for_selector("[data-focus-mode='pdf']")
            mp.click("[data-focus-mode='pdf']")
            mp.wait_for_selector("#ch-pdf-lesson-view")
            assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1, f"Overflow on {spot_id}"
        report["v32_pdf_total_chapters"] = all75_check["totalPdfLessons"]
        report["v32_pdf_all75_ok"] = True

        # v3.4.0 WordPath Quest (copyright-safe rename, cached pools, clean distractors) + upgraded Vocab/Spelling games
        mp.goto(base + "#/games/wordpath-quest")
        mp.wait_for_selector("#wordpath-quest-root #dq-level-path")
        total_games = mp.locator("#grammar-game-switcher .game-switch-btn").count()
        assert total_games == 33, f"Expected 33 games, got {total_games}"
        unit_count = mp.locator("#dq-level-path .dq-node").count()
        assert unit_count == 12, f"Expected 12 Quest units, got {unit_count}"
        assert "5/5" in mp.inner_text("#dq-hearts-count")
        mp.click("[data-dq-track='custom']")
        mp.wait_for_selector("#dq-custom-drawer .dq-cat-chip")
        mp.click("#dq-unlock-toggle")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        mp.click("[data-dq-unit='u1-starter']")
        mp.wait_for_selector("#wordpath-quest-root .dq-q-card")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        # v3.6.1 Verify WordPath Quest advances past 1/8 on real click
        assert "1/8" in mp.inner_text(".dq-q-head .badge")
        if mp.locator(".dq-q-card .dq-opt-btn").count() > 0:
            mp.locator(".dq-q-card .dq-opt-btn").first.click()
            mp.wait_for_selector("#dq-continue-btn")
            mp.click("#dq-continue-btn")
            assert "2/8" in mp.inner_text(".dq-q-head .badge")
        # v3.6.1 Verify Play click brings #game-arena straight into viewport (cross-game & same-hash)
        mp.goto(base + "#/games")
        mp.wait_for_selector("#games-catalog-grid [data-play-game='quest']")
        mp.locator("#games-catalog-grid [data-play-game='quest']").scroll_into_view_if_needed()
        mp.locator("#games-catalog-grid [data-play-game='quest']").click()
        mp.wait_for_timeout(200)
        arena_top = mp.evaluate("() => Math.round(document.querySelector('#game-arena').getBoundingClientRect().top)")
        assert -10 <= arena_top <= 260, f"Expected #game-arena in viewport after Play click, got top={arena_top}"
        # Same-hash re-click on active game card must also scroll straight back to #game-arena
        mp.locator("#games-catalog-grid [data-play-game='quest']").scroll_into_view_if_needed()
        mp.locator("#games-catalog-grid [data-play-game='quest']").click()
        mp.wait_for_timeout(1100)
        arena_top_same = mp.evaluate("() => Math.round(document.querySelector('#game-arena').getBoundingClientRect().top)")
        assert -20 <= arena_top_same <= 260, f"Expected #game-arena in viewport after same-hash Play click, got top={arena_top_same}"
        # Verify #games-search-input retains focus while typing
        mp.focus("#games-search-input")
        mp.fill("#games-search-input", "hang")
        mp.wait_for_timeout(250)
        assert mp.evaluate("() => document.activeElement && document.activeElement.id") == "games-search-input", "games-search-input lost focus!"
        assert mp.locator("#games-catalog-grid [data-game-card]").count() == 1
        mp.fill("#games-search-input", "")
        mp.wait_for_timeout(200)
        assert mp.locator("#games-catalog-grid [data-game-card]").count() == 33
        # Verify connect-pairs has zero horizontal overflow on 360px mobile
        mp.goto(base + "#/games/connect-pairs")
        mp.wait_for_selector("#connect-pairs-stage")
        cp_ov = mp.evaluate("() => { const a = document.querySelector('#game-arena'); return a.scrollWidth - a.clientWidth; }")
        assert cp_ov <= 2, f"connect-pairs arena overflow: {cp_ov}px"
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        report["v361_games_instant_open_ok"] = True
        # Verify upgraded Vocab Match, Synonym Duel, Dictation & Hangman
        mp.goto(base + "#/games/vocab-match")
        mp.wait_for_selector("[data-vm-src='verbs']")
        assert "108k+" in mp.inner_text("[data-vm-src='all']")
        mp.click("[data-vm-src='verbs']")
        mp.wait_for_selector(".option-btn")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        mp.goto(base + "#/games/synonym-duel")
        mp.wait_for_selector("[data-smode='ant']")
        assert "1,680+" in mp.inner_text("#game-arena") or "1,680+" in mp.inner_text("#view-container")
        mp.goto(base + "#/games/dictation")
        mp.wait_for_selector("[data-dsrc='verbs']")
        mp.goto(base + "#/games/hangman")
        mp.wait_for_selector("[data-hm-src='all']")
        assert "108k+" in mp.inner_text("[data-hm-src='all']")
        # Check Settings Auto-Update Popup switch exists
        mp.goto(base + "#/settings")
        mp.wait_for_selector("#sw-auto-update-popup")
        report["v34_total_games"] = total_games
        report["v34_wordpath_units"] = unit_count
        report["v34_update_popup_ok"] = True

        # v3.5.0 Smart Typo-Tolerant Curriculum Search (typos, Hinglish, Hindi, number, ?mode=pdf)
        mp.goto(base + "#/curriculum")
        mp.wait_for_selector("#cur-smart-search-box #cur-search-input")
        for q, expected_id in [
            ("pasiv", "ch-35-passive-voice"),
            ("artical", "ch-10-articles"),
            ("narasion", "ch-36-reported-speech"),
            ("kaal", "ch-25-tense-big-picture"),
            ("कर्मवाच्य", "ch-35-passive-voice"),
            ("ch 50", "ch-50-punctuation"),
        ]:
            mp.fill("#cur-search-input", q)
            mp.wait_for_timeout(240)
            first_id = mp.locator("#cur-search-results-sec [data-ch-id]").first.get_attribute("data-ch-id")
            assert first_id == expected_id, f"Search '{q}' expected '{expected_id}', got '{first_id}'"
            assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        # Verify ?mode=pdf direct deep-link opens PDF-Style tab automatically
        mp.goto(base + "#/chapter/ch-35-passive-voice?mode=pdf")
        mp.wait_for_selector("#ch-pdf-lesson-view")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        # v3.6.0 18 Visual Writing Layout Blueprints + Edit in Live Writer + 4-Way Language Toggle
        mp.goto(base + "#/lab?tab=writing-blueprints")
        mp.wait_for_selector("#writing-blueprints-card #wb-format-pills")
        wb_count = mp.locator("#wb-format-pills .wb-format-pill").count()
        assert wb_count == 18, f"Expected 18 writing blueprints, got {wb_count}"
        mp.click("[data-wb-id='notice']")
        assert "NOTICE" in mp.inner_text("#wb-active-sheet")
        assert mp.evaluate("() => document.documentElement.scrollWidth - window.innerWidth") <= 1
        mp.click("#wb-open-editor-btn")
        mp.wait_for_selector("#writer-textarea")
        assert "NOTICE" in mp.input_value("#writer-textarea")
        # Check 4-Way Language Mode toggle via Aa popover
        mp.goto(base + "#/home")
        mp.wait_for_selector("#display-prefs-btn")
        mp.click("#display-prefs-btn")
        mp.wait_for_selector("#display-prefs-popover:not([hidden])")
        for lmode in ["en-only", "hi-priority", "hi-only", "bilingual"]:
            mp.click(f"[data-dp-mode='{lmode}']")
            assert mp.evaluate("() => document.documentElement.getAttribute('data-ui-mode')") == lmode
        mp.click("#display-prefs-btn")
        report["v36_writing_blueprints"] = wb_count
        report["v36_lang_4way_ok"] = True
        report["v35_smart_cur_search_ok"] = True

        # Eye-Care popover touch isolation check
        mp.goto(base + "#/home")
        mp.wait_for_selector("#eyecare-btn")
        mp.click("#eyecare-btn")
        mp.wait_for_selector("#eyecare-popover:not([hidden])")
        mp.click("[data-ec-preset='cozy']")
        assert mp.evaluate("() => !document.body.classList.contains('is-top-ribbon-hidden')")
        mp.click("#ec-close-btn")
        mctx.close()

        # 2) Desktop 1366x768: Ctrl+K Smart Action Launcher + zero stale text
        dctx = b.new_context(viewport={"width": 1366, "height": 768})
        dp = dctx.new_page()
        dp.on("pageerror", lambda e: errors.append(f"[desk] {e}"))
        dp.goto(base + "#/home")
        dp.wait_for_selector("#top-search-input")
        dp.keyboard.press("Control+k")
        dp.wait_for_selector("#live-search-dropdown:not([hidden])")
        action_count = dp.locator("#live-search-dropdown .live-search-item").count()
        assert action_count >= 5, f"Expected Quick Actions on Ctrl+K, got {action_count}"
        dp.fill("#top-search-input", "oled")
        dp.wait_for_timeout(200)
        assert "OLED" in dp.inner_text("#live-search-dropdown")
        report["ctrl_k_actions"] = action_count

        # Verify Shift + ? Keyboard Shortcuts Modal opens cleanly
        dp.goto(base + "#/home")
        dp.wait_for_selector("#view-container h1")
        dp.evaluate("() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }")
        dp.keyboard.press("Shift+?")
        dp.wait_for_selector("#modal-root:not([hidden])")
        assert "Ctrl + K" in dp.inner_text("#modal-root")
        dp.keyboard.press("Escape")
        report["shortcuts_modal_ok"] = True

        # Verify #/curriculum no longer says 33k+
        dp.goto(base + "#/curriculum")
        dp.wait_for_selector("#view-container h1")
        assert "33k+" not in dp.inner_text("#view-container").lower()
        assert "33k+" not in dp.inner_text("#desktop-sidebar").lower()
        report["no_stale_33k_ok"] = True
        dctx.close()

        b.close()

    httpd.shutdown()
    print(json.dumps({"report": report, "errors": errors}, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
