#!/usr/bin/env python3
"""Write the Vietnamese explanations from bank_explanations.txt into the exam*/master* decks.

    python3 scripts/bank_explanations.py            # check only
    python3 scripts/bank_explanations.py --write    # update decks.json

Then run build_quiz_data.py and seed_questions.py.

The exam*/master* decks share their questions with the FreeCram decks. A question a FreeCram deck
also has takes its explanation from there (copied once, by hand); the others are written in
bank_explanations.txt, in the format of freecram_explanations.txt. Per question:
  "## <deck>-<question id> <exam section>", then
  > full translation of the question   ? the question in short   % terms   a-e translated options
  + why the answer is right   A-E why that option is wrong   ~ everyday example
  ! what to remember   * caveat   @ Salesforce source (left out: the sources the question had)
The explanation is written into every exam*/master* deck that has the same question. Its English part,
its notes on corrected answers (✅, ✏️, ⚠️) and its "Nguồn:" line are kept.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DECKS = ROOT / "quiz-app" / "data" / "agentforce" / "decks.json"
TEXTS = Path(__file__).with_name("bank_explanations.txt")
BANK = ["exam1", "exam2", "exam3", "exam4", "exam5", "master1", "master2"]
VI = "\n\n**Giải thích (Tiếng Việt):**"
KEPT = re.compile(r"(✅|✏️|⚠️) \*\*|Nguồn: ")


def read_texts():
    out = {}
    for block in re.split(r"^## ", TEXTS.read_text(encoding="utf-8"), flags=re.M)[1:]:
        head, *lines = block.strip().split("\n")
        qid, section = head.split()
        entry = out[qid] = {"section": section}
        for line in lines:
            if line.strip():
                entry.setdefault(line[0], []).append(line[2:])
    return out


def explain(q, t):
    letters = [o["letter"] for o in q["options"]]
    wrong = [k for k in letters if k != q["answer"]]
    missing = [k for k in [">", "+", "~", "!", *wrong, *(k.lower() for k in letters)] if k not in t]
    if len(q["question"]) > 200 and "?" not in t:
        missing.append("?")
    if missing or q["answer"] in t:
        sys.exit(f"{q['id']}: answer {q['answer']}, explanation does not fit it (missing {missing})")

    english, old = q["explanation"].split(VI)
    paragraphs = old.strip().split("\n\n")
    kept = [p for p in paragraphs if KEPT.match(p)]
    sources = t.get("@") or [s.strip() for s in next(p for p in paragraphs if p.startswith("📚")).split(":**", 1)[1].split(" · ")]

    def option(k):
        return t[k.lower()][0].rstrip(".")

    vi = ["**Giải thích (Tiếng Việt):**", "**Dịch đề bài:**", *t[">"]]
    if "?" in t:
        vi += ["", f"**Nói ngắn gọn:** {t['?'][0]}"]
    if "%" in t:
        vi += ["", "**Thuật ngữ trong đề:**", *(f"- {term}" for term in t["%"][0].split(" · "))]
    vi += [
        "",
        f"**Vì sao chọn \"{option(q['answer'])}\":**",
        *(f"- {line}" for line in t["+"]),
        "",
        "**Vì sao loại các phương án khác:**",
        *(f"- \"{option(k)}\": {t[k][0]}" for k in wrong),
        "",
        f"**Ví dụ dễ hiểu:** {t['~'][0]}",
        "",
        f"**Ghi nhớ khi thi:** {t['!'][0]}",
    ]
    if "*" in t:
        vi += ["", f"**Lưu ý:** {t['*'][0]}"]
    vi += ["", f"📚 **Tài liệu Salesforce:** {' · '.join(sources)}"]
    return english + "\n\n" + "\n".join(vi) + "".join(f"\n\n{p}" for p in kept)


def main():
    text = DECKS.read_text(encoding="utf-8")
    decks = json.loads(text)
    texts = read_texts()
    from freecram_merge_to_quiz import MOVED

    done = set()
    for qid, t in texts.items():
        deck, number = qid.rsplit("-", 1)
        q = next(q for q in decks[deck]["questions"] if q["id"] == int(number))
        assert q["examSection"] == t["section"], qid
        assert q["question"] not in done, f"{qid}: the same question is written twice"
        new = explain(q, t)
        for old, moved in MOVED.items():
            new = new.replace(old, moved)
        for key in BANK:
            for other in decks[key]["questions"]:
                if other["question"] == q["question"]:
                    assert (other["options"], other["answer"]) == (q["options"], q["answer"]), (qid, key, other["id"])
                    other["explanation"] = new
        done.add(q["question"])

    left = {f"{k}-{q['id']}" for k in BANK for q in decks[k]["questions"] if "**Dịch đề bài:**" not in q["explanation"]}
    print(f"{len(texts)} explanations written, {len(left)} questions still in the old form")
    if "--write" in sys.argv:
        indent = len(re.match(r"\{\n( +)", text)[1])
        DECKS.write_text(json.dumps(decks, ensure_ascii=False, indent=indent) + ("\n" if text.endswith("\n") else ""), encoding="utf-8")


if __name__ == "__main__":
    main()
