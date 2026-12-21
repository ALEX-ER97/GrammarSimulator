#!/usr/bin/env python3
"""
Builds GrammarSimulator-Mobile.html — a 100% self-contained single-file HTML bundle
so Android smartphones opening the file via content://media/external/file/...
load all CSS, JS, all 75 chapter stages, Vocab, Tenses, GK, and Eye-Care offline.
"""
import os
import re
import urllib.parse

ROOT = os.path.dirname(os.path.abspath(__file__))
INDEX_PATH = os.path.join(ROOT, "index.html")
OUT_PATH = os.path.join(ROOT, "app", "GrammarSimulator-Mobile.html")


def read_text(rel_path: str) -> str:
    full = os.path.join(ROOT, rel_path.replace("/", os.sep))
    with open(full, "r", encoding="utf-8") as f:
        return f.read()


def escape_style(css: str) -> str:
    return re.sub(r"</(style)", r"<\/\1", css, flags=re.IGNORECASE)


def escape_script(js: str) -> str:
    return re.sub(r"</(script)", r"<\/\1", js, flags=re.IGNORECASE)


def main() -> None:
    html = read_text("index.html")

    # Inline SVG icon as data URI & drop external manifest.json (fails under content://)
    svg_icon = read_text("assets/icon.svg")
    svg_uri = "data:image/svg+xml;charset=utf-8," + urllib.parse.quote(svg_icon)
    html = re.sub(
        r'\s*<link\s+rel="manifest"\s+href="manifest\.json"\s*>\s*',
        "\n",
        html,
        flags=re.IGNORECASE,
    )
    html = re.sub(
        r'<link\s+rel="icon"[^>]+href="assets/icon\.svg"[^>]*>',
        '<link rel="icon" type="image/svg+xml" href="' + svg_uri + '">',
        html,
        flags=re.IGNORECASE,
    )

    # Inline all stylesheets
    def inline_css(match: re.Match) -> str:
        rel = match.group(1)
        css = escape_style(read_text(rel))
        return f"<!-- Inlined {rel} -->\n  <style>\n{css}\n  </style>"

    html = re.sub(
        r'<link\s+rel="stylesheet"\s+href="([^"?]+)(?:\?[^"]*)?"\s*>',
        inline_css,
        html,
    )

    # Inline all scripts + inject data/chapters/stage0..5.js right after data/curriculum.js
    stage_files = [f"data/chapters/stage{i}.js" for i in range(6)]

    def inline_js(match: re.Match) -> str:
        rel = match.group(1)
        parts = [
            f"<!-- Inlined {rel} -->\n  <script>\n{escape_script(read_text(rel))}\n  </script>"
        ]
        if rel == "data/curriculum.js":
            for sf in stage_files:
                parts.append(
                    f"<!-- Inlined {sf} -->\n  <script>\n{escape_script(read_text(sf))}\n  </script>"
                )
        return "\n  ".join(parts)

    html = re.sub(
        r'<script[^>]+src="([^"?]+)(?:\?[^"]*)?"[^>]*>\s*</script>',
        inline_js,
        html,
    )

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(html)

    size_mb = os.path.getsize(OUT_PATH) / (1024 * 1024)
    print(f"Built {OUT_PATH} ({size_mb:.2f} MB) cleanly.")


if __name__ == "__main__":
    main()
