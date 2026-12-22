#!/usr/bin/env python3
"""Build the "Đề anh Lễ" deck (80 questions) from agentforce/Agentforce Exam.md.

    python3 scripts/anh_le_to_quiz.py            # report only
    python3 scripts/anh_le_to_quiz.py --write    # update the questions, decks.json and exam_meta.json

Then run build_quiz_data.py and seed_questions.py. The file holds two tests of 40 questions, which
become questions 1-80. A question another deck already has is copied from there (its answer and
explanation are reviewed); the others take their explanation from anh_le_explanations.txt, and
exam_meta.json lists them under "newQuestions", so the app can mark them. The new questions come
first in the deck. Study history is stored per question id, which stays the number in the file: the
order may change, the ids may not.
"""
import json
import re
import sys

from freecram_merge_to_quiz import ROOT, SECTIONS, explain, read_texts
from freecram_infer_answers import same
from quiz_data import DATA, load_decks, save_decks

KEY = "anh_le"
SOURCE = ROOT / "agentforce" / "Agentforce Exam.md"
TEXTS = ROOT / "scripts" / "anh_le_explanations.txt"
META = DATA / "agentforce" / "exam_meta.json"
# The same question in another deck, by number in this deck (checked by hand).
KNOWN = {
    1: "exam2#17", 2: "exam3#18", 3: "freecram2#7", 4: "exam4#60", 5: "exam4#34", 6: "exam1#19",
    8: "exam1#57", 10: "exam4#56", 11: "exam2#54", 12: "exam4#40", 13: "exam1#37", 15: "exam3#34",
    16: "freecram2#1", 17: "exam5#19", 18: "exam3#15", 19: "exam1#11", 20: "exam2#42", 21: "exam5#27",
    22: "exam1#41", 23: "exam2#50", 24: "exam2#31", 25: "exam5#16", 26: "freecram4#8", 27: "exam3#19",
    28: "exam2#9", 29: "exam3#24", 30: "exam4#24", 31: "exam1#60", 32: "exam3#45", 33: "exam2#59",
    35: "exam1#48", 36: "exam2#12", 37: "exam1#29", 38: "freecram2#9", 39: "exam1#14", 41: "exam3#6",
    42: "freecram2#12", 43: "freecram3#1", 44: "exam3#47", 45: "exam2#32", 46: "exam3#21", 47: "exam3#11",
    48: "freecram3#19", 49: "exam1#55", 50: "freecram1#15", 51: "exam3#10", 52: "freecram4#6", 53: "freecram1#7",
    54: "exam1#42", 55: "exam4#13", 57: "exam3#40", 58: "exam5#44", 59: "exam3#7", 60: "exam2#19",
    61: "exam2#13", 62: "exam3#60", 63: "exam4#43", 64: "exam5#14", 65: "exam4#22", 66: "freecram2#16",
    67: "exam5#13", 69: "exam4#25", 70: "exam4#56", 72: "exam3#23", 73: "exam2#2", 74: "exam2#8",
    75: "exam5#4", 77: "exam3#14", 78: "exam5#33", 79: "exam3#29", 80: "exam3#38",
}
# Answers of the new questions.
NEW = {7: "B", 9: "A", 14: "C", 34: "A", 40: "C", 56: "A", 68: "A", 71: "B", 76: "B"}
# The file marks another answer than the reviewed decks.
DIFFERS = {
    11: "File gốc chọn \"Einstein Service Replies and Work Summaries\". Giữ đáp án của app vì đề hỏi **gợi ý giá trị cho field của case**, đúng việc của Case Classification.",
    32: "File gốc chọn \"SDR Agent only works in the Email channel\". Email là kênh chính của SDR Agent, nhưng Salesforce cũng công bố agent này làm việc qua SMS và WhatsApp, nên \"chỉ Email\" không đúng. Đáp án Messaging theo các bộ đề khác, chưa có tài liệu Salesforce xác nhận nguyên văn.",
    39: "File gốc có hai dấu: chữ x ở \"Customize the standard Record Summary template\", còn in đậm ở đáp án này. Giữ đáp án của app.",
    73: "File gốc chọn \"Agent Delete Record Action permission is not associated to the user\", và phần giải thích đi kèm là của câu khác. Giữ đáp án của app.",
    75: "File gốc chọn \"Allowing AI to perform tasks without user interaction\". Giữ đáp án của app vì đề nhấn vào **hiệu quả vận hành**.",
}

# Slips in the file.
STEM_FIXES = [
    ("Al Specialist", "AI Specialist"),
    ("that can:\nRetrieve", "that can:\n- Retrieve"),
    ("PDFs.\nEnsure", "PDFs.\n- Ensure"),
    ("An Agentforce has created", "An Agentforce Specialist has created"),
]
FIXES = {
    "Copilot Builder within the Dynamic Panel, confirm selected action and observe the values in Input and Output sections.":
    "In Copilot Builder within the Dynamic Panel, confirm selected action and observe the values in Input and Output sections.",
}


def plain(s):
    s = re.sub(r"\\(.)", r"\1", s).replace("**", "")
    return s.replace("’", "'").replace("“", '"').replace("”", '"').strip()


def load():
    """[{stem, options}] in the order of the file."""
    out = []
    for block in re.split(r"^(?=\*\*\d+\\\. )", SOURCE.read_text(encoding="utf-8"), flags=re.M)[1:]:
        head = block.partition("Explanation")[0]
        lines = [plain(x) for x in head.split("\n") if x.strip() and "Question was not answered" not in x]
        first = next(i for i, x in enumerate(lines) if x.startswith(("* ", "- ")))
        bullets = [x[2:].strip() for x in lines[first:]]
        stem = re.sub(r"^\d+\. ", "", "\n".join(lines[:first]))
        out.append({"stem": stem, "options": [re.sub(r"\s+x$", "", x).strip() for x in bullets]})
    return out


def add_note(explanation, note):
    """Put the note before the links, where explain() has it too."""
    at = explanation.index("\n\n📚")
    return explanation[:at] + "\n\n**Lưu ý (Đề anh Lễ):** " + note + explanation[at:]


def main():
    decks = load_decks("agentforce")
    meta_text = META.read_text(encoding="utf-8")
    meta = json.loads(meta_text)
    texts = read_texts(TEXTS)
    raw = load()
    assert len(raw) == 80 and set(texts) == {str(n) for n in NEW} and set(KNOWN) | set(NEW) == set(range(1, 81))

    questions = []
    for n, r in enumerate(raw, 1):
        where = f"Đề anh Lễ (file gốc: đề {(n - 1) // 40 + 1}, câu {(n - 1) % 40 + 1})"
        if n in NEW:
            assert len(r["options"]) == 3, r
            options = {"ABC"[i]: FIXES.get(o, o).rstrip(".") for i, o in enumerate(r["options"])}
            stem = r["stem"]
            for old, new in STEM_FIXES:
                stem = stem.replace(old, new)
            section = texts[str(n)]["section"]
            q = {"id": n, "section": SECTIONS[section], "examSection": section, "question": stem,
                 "options": [{"letter": k, "text": v} for k, v in options.items()],
                 "answer": NEW[n], "answerText": options[NEW[n]],
                 "explanation": explain({"id": n, "stem": stem, "options": options, "answer": NEW[n]}, texts[str(n)])
                 + "\n\nNguồn: " + where}
        else:
            deck, qid = KNOWN[n].split("#")
            q = {**next(x for x in decks[deck]["questions"] if x["id"] == int(qid)), "id": n}
            if same(q["question"], r["stem"]) < 0.8:
                sys.exit(f"question {n} is not {KNOWN[n]}")
            if n in DIFFERS and DIFFERS[n] not in q["explanation"]:
                q["explanation"] = add_note(q["explanation"], DIFFERS[n])
            if where not in q["explanation"]:
                q["explanation"] += (", " if "\nNguồn: " in q["explanation"] else "\n\nNguồn: ") + where
        questions.append(q)
    questions.sort(key=lambda q: q["id"] not in NEW)  # the new ones first, both parts in file order

    print(f"{len(questions)} questions: {len(NEW)} new, {len(KNOWN)} already in the app, {len(DIFFERS)} with another answer in the file")
    if "--write" in sys.argv:
        decks[KEY] = {"label": f"Đề anh Lễ ({len(questions)} câu)", "questions": questions}
        save_decks("agentforce", decks)
        meta["newQuestions"] = {KEY: sorted(NEW)}
        META.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + ("\n" if meta_text.endswith("\n") else ""), encoding="utf-8")


if __name__ == "__main__":
    main()
