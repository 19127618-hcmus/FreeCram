#!/usr/bin/env python3
"""Publish the ready-made study pages into the app.

    python3 scripts/build_study_pages.py

Copies each page as it is and only adds what ties it to the site: a link back to the start
page, the site's icon and light/dark menu, and its look (quiz-app/base.css and learn/learn.css).
Edit the source file, never the copy.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = {  # source -> page in quiz-app/
    "personalization/personalization-zoom-map-full.html": "learn/personalization.html",
}
HEAD = """<meta name="theme-color" content="#0c0f15">
<link rel="icon" type="image/svg+xml" href="../icons/favicon.svg">
<script src="../theme.js?v=2"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="../base.css?v=2">
<link rel="stylesheet" href="learn.css?v=3">
"""
LINK = """
 <a id="all-lessons" href="../index.html" aria-label="All lessons"><img src="../icons/icon.svg" alt="" width="36" height="36"><span>All lessons</span></a>"""
FOOT = """<script src="../ui.js?v=2"></script>
<script src="learn.js?v=2"></script>
"""


def main():
    for src, page in PAGES.items():
        html = (ROOT / src).read_text(encoding="utf-8")
        for mark in ("</head>", '<header id="top">', "</body>"):
            assert html.count(mark) == 1, f"{src}: expected one {mark}"
        html = html.replace("</head>", HEAD + "</head>").replace('<header id="top">', '<header id="top">' + LINK)
        html = html.replace("</body>", FOOT + "</body>")
        out = ROOT / "quiz-app" / page
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html, encoding="utf-8")
        print(f"wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
