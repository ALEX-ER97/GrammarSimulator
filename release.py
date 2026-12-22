#!/usr/bin/env python3
"""GrammarSimulator 1-Command Release Automation Script (v3.0.0+)

Usage:
  python release.py                 # check -> build HTML + APK -> report SHA-256 -> run smoke_test
  python release.py --stamp         # also stamps sizeMb & sha256 into update.json automatically
  python release.py --skip-tests    # skip Playwright smoke_test.py
"""
import argparse
import glob
import hashlib
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
APK_PATH = os.path.join(ROOT, "app", "GrammarSimulator.apk")
HTML_PATH = os.path.join(ROOT, "app", "GrammarSimulator-Mobile.html")
UPDATE_JSON_PATH = os.path.join(ROOT, "update.json")


def run(cmd, label):
    print(f"\n==> {label}: {' '.join(cmd)}")
    res = subprocess.run(cmd, cwd=ROOT)
    if res.returncode != 0:
        raise SystemExit(f"FAILED at stage: {label} (exit {res.returncode})")


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest().lower()


def main():
    ap = argparse.ArgumentParser(description="GrammarSimulator 1-command release pipeline")
    ap.add_argument("--stamp", action="store_true", help="Write exact sizeMb & sha256 into update.json")
    ap.add_argument("--skip-tests", action="store_true", help="Skip Playwright tests/smoke_test.py")
    args = ap.parse_args()

    # 0. Auto-bump asset cache-buster (?v=...) in index.html & CACHE_NAME in sw.js when --stamp is used
    if args.stamp:
        import re
        sw_path = os.path.join(ROOT, "sw.js")
        idx_path = os.path.join(ROOT, "index.html")
        with open(sw_path, "r", encoding="utf-8") as f:
            sw_txt = f.read()
        m_sw = re.search(r"grammarsimulator-shell-v(\d+)", sw_txt)
        next_v = (int(m_sw.group(1)) + 1) if m_sw else 109
        sw_txt = re.sub(r"grammarsimulator-shell-v\d+", f"grammarsimulator-shell-v{next_v}", sw_txt, count=1)
        with open(sw_path, "w", encoding="utf-8") as f:
            f.write(sw_txt)
        with open(idx_path, "r", encoding="utf-8") as f:
            idx_txt = f.read()
        idx_txt = re.sub(r'((?:href|src)="(?:css|js|data)/[^"?]+)\?v=\d+"', rf'\1?v={next_v}"', idx_txt)
        with open(idx_path, "w", encoding="utf-8") as f:
            f.write(idx_txt)
        print(f"AUTO-BUMPED cache version -> v{next_v} (sw.js + index.html)")

    # 1. JS Syntax Check
    js_files = sorted(glob.glob(os.path.join(ROOT, "data", "*.js")) + glob.glob(os.path.join(ROOT, "js", "*.js")))
    print(f"==> Syntax checking {len(js_files)} JS/Data files with node --check...")
    for jf in js_files:
        r = subprocess.run(["node", "--check", jf], cwd=ROOT)
        if r.returncode != 0:
            raise SystemExit(f"SYNTAX ERROR in {jf}")
    print("ALL JS/DATA SYNTAX OK!")

    # 2. Build Mobile single-file bundle & Signed Android APK
    run([sys.executable, "build_mobile_bundle.py"], "Build Mobile HTML Bundle")
    run([sys.executable, "build_android_apk.py"], "Build & Sign Android APK")

    # 3. Report exact file sizes & SHA-256
    apk_bytes = os.path.getsize(APK_PATH)
    html_bytes = os.path.getsize(HTML_PATH)
    apk_mb = f"{apk_bytes / (1024 * 1024):.2f}"
    html_mb = f"{html_bytes / (1024 * 1024):.2f}"
    apk_sha = sha256_file(APK_PATH)
    print(f"\nBUNDLE SUMMARY:\n  Mobile HTML: {html_bytes:,} bytes ({html_mb} MB)\n  Android APK: {apk_bytes:,} bytes ({apk_mb} MB)\n  SHA-256:     {apk_sha}")

    # 4. Optionally stamp update.json
    if args.stamp and os.path.exists(UPDATE_JSON_PATH):
        with open(UPDATE_JSON_PATH, "r", encoding="utf-8") as f:
            upd = json.load(f)
        upd["sizeMb"] = apk_mb
        upd["sha256"] = apk_sha
        if isinstance(upd.get("history"), list) and upd["history"]:
            upd["history"][0]["sizeMb"] = apk_mb
            upd["history"][0]["sha256"] = apk_sha
        with open(UPDATE_JSON_PATH, "w", encoding="utf-8") as f:
            json.dump(upd, f, ensure_ascii=False, indent=2)
            f.write("\n")
        print(f"STAMPED update.json (v{upd.get('versionName')} Build {upd.get('versionCode')}) -> {apk_mb} MB / {apk_sha}")

    # 5. Smoke tests
    if not args.skip_tests:
        run([sys.executable, os.path.join("tests", "smoke_test.py")], "Run Consolidated Smoke Tests")

    print("\nRELEASE PIPELINE COMPLETE!")


if __name__ == "__main__":
    main()
