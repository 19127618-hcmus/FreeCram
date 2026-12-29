#!/usr/bin/env python3
"""Publish the study pages into the app.

    python3 scripts/build_study_pages.py

The Personalization map is a ready-made page; the other maps reuse its engine (styles, map, cards, search, page
turning) and bring only their own content: notes.txt, cards.txt and pages.js in a folder of their own.
Every page also gets what ties it to the site: a link back to the start page, the site's icon, link preview,
light/dark menu and offline support, and its look (quiz-app/base.css and learn/learn.css).
Edit the source files, never the pages in quiz-app/learn/. The exception is learn/together.html, which is written
by hand together with together.css and together.js, and not touched here. The parts that people can play with are also
written by hand: learn/play.js and play.css for all maps, and one *-play.js for each map that has them.
"""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENGINE = "personalization/personalization-zoom-map-full.html"
PAGES = [  # og: the link preview (picture from build_thumbnails.sh); a page with "content" is the engine with that folder's content
    {
        "page": "learn/personalization.html",
        "og": ("Salesforce Personalization", "A study map of seventeen topics, from how it works to measuring results.",
               "og-personalization.png?v=1", "Salesforce Personalization study map: remember, choose, show, learn"),
        "play": "personalization-play.js?v=3",
    },
    {
        "page": "learn/intelligence.html",
        "og": ("Salesforce Marketing Intelligence tools", "A study map of seventeen topics: reports, predictions, AI context and agents.",
               "og-intelligence.png?v=1", "Salesforce Marketing Intelligence tools study map: measure, predict, act, improve"),
        "content": "intelligence",
        "play": "intelligence-play.js?v=3",
        "name": ("Intelligence zoom map", "Bản đồ Intelligence"),
        "heading": "Salesforce Marketing Intelligence tools",
        "intro": ("Reports, predictions and context for the AI in Salesforce Marketing. Click any tile to zoom in.",
                  "Báo cáo, dự đoán và ngữ cảnh cho AI trong Salesforce Marketing. Bấm vào một ô để xem chi tiết."),
        "search": "A zoomable knowledge map (mind map) of the Intelligence tools in Salesforce Marketing: Marketing Intelligence, "
                  "Einstein, Intelligent Context, Agent Memory and how they work with Agentforce. Seventeen topics sit in five "
                  "colored rows. Click a tile to zoom into a topic, then a section. Includes search and sources.",
        "covers": [0, 2, 10, 7, 11, 14, 12, 9, 8, 16, 5, 13, 1, 4, 3, 15, 6],  # the engine's book covers, in the order of this map
    },
    {
        "page": "learn/braze.html",
        "og": ("Braze", "A study map of seventeen topics: customer data, segments, journeys, channels, AI and the exam.",
               "og-braze.png?v=1", "Braze study map: listen, understand, act, learn"),
        "content": "braze",
        "name": ("Braze zoom map", "Bản đồ Braze"),
        "heading": "Braze",
        "intro": ("Customer data, journeys, channels and AI in Braze, in plain words. Click any tile to zoom in.",
                  "Dữ liệu khách hàng, hành trình, kênh gửi và AI trong Braze, giải thích dễ hiểu. Bấm vào một ô để xem chi tiết."),
        "search": "A zoomable knowledge map (mind map) of Braze: user profiles, segments, campaigns, Canvas, channels, Liquid, "
                  "BrazeAI, testing, the Practitioner exam and the planned purchase by Salesforce. Seventeen topics sit in five "
                  "colored rows. Click a tile to zoom into a topic, then a section. Includes search and sources.",
        "covers": [0, 11, 7, 8, 10, 2, 1, 12, 6, 5, 3, 9, 13, 14, 4, 15, 16],
    },
]
HEAD = """<meta name="theme-color" content="#0c0f15">
<link rel="icon" href="../favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/svg+xml" href="../icons/favicon.svg">
<link rel="apple-touch-icon" href="../icons/apple-touch-icon.png">
<link rel="manifest" href="../manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="PassForce">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PassForce">
<meta property="og:title" content="{title} · PassForce">
<meta property="og:description" content="{description}">
<meta property="og:image" content="https://sfexamtest.vercel.app/icons/{image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://sfexamtest.vercel.app/icons/{image}">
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


def swap(page, start, end, new):
    """Replace the text from start up to (not including) the next end; start must occur once."""
    assert page.count(start) == 1, f"engine: expected one {start!r}"
    a = page.index(start)
    b = page.index(end, a + len(start))
    return page[:a] + new + page[b:]


def swap_exact(page, old, new):
    assert page.count(old) == 1, f"engine: expected one {old!r}"
    return page.replace(old, new)


def read_notes(path):
    """notes.txt -> the English tree with its sources, and the English => Vietnamese list."""
    english, vietnamese = [], {}
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        indent = line[: len(line) - len(line.lstrip())]
        text, source = re.fullmatch(r"(.*?)(\s\{[\w .]+\})?", line.strip()).groups()
        en, *vi = text.split(" => ")
        assert len(vi) < 2, f"{path.name}: more than one => in {line!r}"
        english.append(indent + en + (source or ""))
        if vi:
            assert vietnamese.get(en, vi[0]) == vi[0], f"{path.name}: two translations of {en!r}"
            vietnamese[en] = vi[0]
    return "\n".join(english), "\n".join(f"{en} => {vi}" for en, vi in vietnamese.items())


def read_cards(path):
    """cards.txt without comments; its titles are for the writer, the engine goes by order."""
    lines = [x for x in path.read_text(encoding="utf-8").splitlines() if x.strip() and not x.startswith("#")]
    return "\n".join("~" if x.startswith("~ ") else x for x in lines)


def fill_engine(page, spec):
    """The engine with another map's content in place of its own."""
    folder = ROOT / spec["content"]
    parts = dict(re.findall(r"^//# (\w+)\n(.*?)(?=^//# )", (folder / "pages.js").read_text(encoding="utf-8"), re.M | re.S))
    english, vietnamese = read_notes(folder / "notes.txt")
    for tag, text in (("data", english), ("data-vi", vietnamese), ("more", read_cards(folder / "cards.txt"))):
        mark = f'<script type="text/plain" id="{tag}">'
        page = swap(page, mark, "</script>", f"{mark}\n{text}\n")
    page = swap(page, "const M = s =>", "{\nconst $ = id =>", parts["sources"])
    page = swap(page, "const STAGES = ", "const stage = ", parts["stages"])
    page = swap(page, "const loopHTML = ", "/* ---- the 16 topics", parts["flow"])
    page = swap(page, "const TILE = ", "const topicHTML = ", parts["pages"])
    page = swap(page, "const FILM = {", "const film = ", "const FILM = {};\n")
    page = swap(page, "<title>", "</title>", "<title>" + spec["name"][0])
    page = swap(page, '<meta name="claude:search" content="', '">', '<meta name="claude:search" content="' + html.escape(spec["search"]))
    page = swap(page, '<h1 tabindex="-1">Salesforce Personalization</h1><p>', "</p>",
                f'<h1 tabindex="-1">{spec["heading"]}</h1><p>' + "${L('%s', '%s')}" % spec["intro"])
    page = swap_exact(page, "L('Watch the film and see the full explanation', 'Xem video và giải thích đầy đủ')",
                      "L('See the full explanation', 'Xem giải thích đầy đủ')")
    page = swap_exact(page, "L('Personalization zoom map', 'Bản đồ Personalization')", "L('%s', '%s')" % spec["name"])
    return swap_exact(page, "= COVERS[i], e =", f"= COVERS[{spec['covers']}[i]], e =")


def main():
    engine = (ROOT / ENGINE).read_text(encoding="utf-8")
    for spec in PAGES:
        page = fill_engine(engine, spec) if "content" in spec else engine
        extra_head = extra_foot = ""
        if "play" in spec:
            extra_head = '<link rel="stylesheet" href="play.css?v=3">\n'
            extra_foot = f'<script src="play.js?v=3"></script>\n<script src="{spec["play"]}"></script>\n'
        head = HEAD
        for name, value in zip(("title", "description", "image", "alt"), spec["og"]):
            head = head.replace("{" + name + "}", value)
        for mark in ("</head>", '<header id="top">', "</body>"):
            assert page.count(mark) == 1, f"{spec['page']}: expected one {mark}"
        page = page.replace("</head>", head + extra_head + "</head>").replace('<header id="top">', '<header id="top">' + LINK)
        page = page.replace("</body>", FOOT + extra_foot + "</body>")
        out = ROOT / "quiz-app" / spec["page"]
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page, encoding="utf-8")
        print(f"wrote {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
