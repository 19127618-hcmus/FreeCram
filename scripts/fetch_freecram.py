#!/usr/bin/env python3
"""Fetch a FreeCram question set into Markdown + JSON (stdlib + curl, no AI needed).

    python3 scripts/fetch_freecram.py <any question URL of the set> <output path without extension> [--limit N]

Any question page lists every question of its set in the sidebar, and already holds its own
answer and explanation in the HTML. Pages are cached in .cache/freecram/, so a rerun resumes
where it stopped; delete that folder to fetch again. Only statistics are printed.
"""
import argparse
import hashlib
import html
import json
import re
import subprocess
import sys
import time
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "freecram"
BASE = "https://www.freecram.net"
DELAY = 2  # seconds between requests (the Crawl-delay in the site's robots.txt)
AGENT = "personal-study-script/1.0"  # the site answers 404 to curl's default name


def fetch(url):
    path = CACHE / (hashlib.sha1(url.encode()).hexdigest() + ".html")
    if path.exists():
        return path.read_text(encoding="utf-8")
    time.sleep(DELAY)
    run = subprocess.run(
        ["curl", "-sS", "--fail", "-A", AGENT, "--max-time", "30", "--", url],
        capture_output=True,
    )
    if run.returncode:
        sys.exit(f"stopped at {url}\n{run.stderr.decode().strip()}\nHTTP 429 = the site is showing a CAPTCHA: do not keep retrying.")
    page = run.stdout.decode("utf-8", "replace")
    # Never cache a block/challenge page as if it were a question.
    if 'class="qa-question"' not in page:
        sys.exit(f"stopped: no question found at {url} (blocked or layout changed)")
    path.write_text(page, encoding="utf-8")
    return page


def text(fragment):
    fragment = re.sub(r"\s+", " ", fragment)
    fragment = re.sub(
        r'<img[^>]*?src="([^"]+)"[^>]*>',
        lambda m: f" ![]({BASE + m[1] if re.match(r'/(?!/)', m[1]) else m[1]}) ",
        fragment,
    )
    fragment = re.sub(r"<br\s*/?>|</(?:p|div|li|tr)>", "\n", fragment)
    fragment = html.unescape(re.sub(r"</?[a-zA-Z][^>]*>", "", fragment))
    lines = (re.sub(r"[ \t\xa0]+", " ", line).strip() for line in fragment.split("\n"))
    return "\n".join(line for line in lines if line)


def between(page, start, end):
    m = re.search(start + r"(.*?)" + end, page, re.S)
    return m[1] if m else ""


def parse(page, number, url):
    """Return (question, problems)."""
    options = {
        key: text(body)
        for key, body in re.findall(
            r'<input[^>]*name="ipt_options"[^>]*value="(\w)"[^>]*>\s*<strong>\w\.</strong>(.*?)</label>', page, re.S
        )
    }
    answer = re.findall(r"[A-Z]", between(page, r'var _qaAnswer = "', '"'))
    shown = text(between(page, r"Correct Answer:\s*<span[^>]*>", "</span>"))
    q = {
        "number": number,
        "url": url,
        "question": text(between(page, r'<div class="qa-question">', r'<div class="qa-options">|<div id="answerExp"')),
        "options": options,
        "answer": answer,
        "explanation": text(between(page, r'<div class="qa_explanation">', r'</div>\s*</div>\s*<div style="margin:10px 0;">')),
    }
    problems = []
    if f'<span class="text-danger">{number}</span>/' not in page:
        problems.append("page shows a different question number")
    if not q["question"]:
        problems.append("no question text")
    if len(options) < 2:
        problems.append(f"{len(options)} options")
    if not answer or not set(answer) <= set(options):
        problems.append(f"answer {answer} not among options")
    if re.findall(r"[A-Z]", shown) != answer:
        problems.append(f"displayed answer {shown[:20]!r} differs from script answer {answer}")
    if not q["explanation"]:
        problems.append("no explanation")
    if "![](" in q["question"] + q["explanation"] + "".join(options.values()):
        problems.append("contains an image")
    return q, problems


def markdown(name, source, questions):
    out = [
        f"# {name} — FreeCram\n",
        f"**Nguồn:** FreeCram (`{source}`)",
        f"**Cập nhật:** {date.today():%b %Y}",
        f"**Tổng:** {len(questions)} câu\n\n---\n",
    ]
    for q in questions:
        kind = "Multiple choice" if len(q["answer"]) > 1 else "Single choice"
        out += [f"### **Question {q['number']}**", "**Câu hỏi:**", f"*({kind})*", q["question"], "", "**Các phương án:**"]
        out += [f"* **{k}.** {v}" for k, v in q["options"].items()]
        right = "; ".join(f"{k}. {q['options'].get(k, '')}" for k in q["answer"])
        out += ["", f"**Đáp án đúng:** **{right}**", "", "**Giải thích:**", q["explanation"], "\n---\n"]
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url")
    ap.add_argument("out", type=Path)
    ap.add_argument("--limit", type=int, help="only the first N questions")
    args = ap.parse_args()
    if not args.url.startswith(BASE + "/question/"):
        ap.error(f"url must start with {BASE}/question/")

    CACHE.mkdir(parents=True, exist_ok=True)
    (CACHE.parent / ".gitignore").write_text("*\n")

    first = fetch(args.url)
    name = args.url.split("/")[4]
    links = re.findall(r'<dd><a[^>]*href="(/question/[^"]+)"[^>]*>(?:<span[^>]*>[^<]*</span>)?<strong>Question (\d+):', first)
    expected = int(between(first, r"Question List \(", r"q\)") or 0)
    if not links or len(links) != expected:
        sys.exit(f"sidebar lists {len(links)} links, expected {expected}")

    questions, flagged = [], []
    for href, number in links[: args.limit]:
        url = BASE + html.unescape(href)
        q, problems = parse(fetch(url), int(number), url)
        questions.append(q)
        if problems:
            flagged.append(f"  Q{number}: {'; '.join(problems)}")

    args.out.parent.mkdir(parents=True, exist_ok=True)
    md, js = Path(f"{args.out}.md"), Path(f"{args.out}.json")
    md.write_text(markdown(name, args.url, questions), encoding="utf-8")
    js.write_text(json.dumps(questions, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    multi = sum(len(q["answer"]) > 1 for q in questions)
    print(f"{len(questions)}/{expected} questions ({multi} multiple choice), {len(flagged)} flagged -> {md}, {js}")
    print("\n".join(flagged[:30]))


if __name__ == "__main__":
    main()
