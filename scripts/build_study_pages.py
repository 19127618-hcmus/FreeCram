#!/usr/bin/env python3
"""Publish the ready-made study pages into the app.

    python3 scripts/build_study_pages.py

Copies each page as it is and only adds what ties it to the site: a link back to the start
page, the site's icon, link preview, light/dark menu and offline support, and its look (quiz-app/base.css and learn/learn.css).
Edit the source file, never the copy.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = {  # source -> page in quiz-app/
    "personalization/personalization-zoom-map-full.html": "learn/personalization.html",
}
HEAD = """<meta name="theme-color" content="#0c0f15">
<link rel="icon" href="../favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/svg+xml" href="../icons/favicon.svg">
<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">
<link rel="manifest" href="../manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="PassForce">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PassForce">
<meta property="og:title" content="Salesforce Personalization · PassForce">
<meta property="og:description" content="A study map of seventeen topics, from how it works to measuring results.">
<meta property="og:image" content="https://sfexamtest.vercel.app/icons/og-personalization.png?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Salesforce Personalization study map: remember, choose, show, learn">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://sfexamtest.vercel.app/icons/og-personalization.png?v=1">
<script src="../theme.js?v=2"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="../base.css?v=2">
<link rel="stylesheet" href="learn.css?v=4">
"""
LINK = """
 <a id="all-lessons" href="../index.html" aria-label="All lessons"><img src="../icons/icon.svg" alt="" width="36" height="36"><span>All lessons</span></a>"""
FOOT = """<script src="../ui.js?v=3"></script>
<script src="learn.js?v=4"></script>
<script src="../pwa.js"></script>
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
