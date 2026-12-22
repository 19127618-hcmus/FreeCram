#!/usr/bin/env python3
"""Build the Personalization practice exam from personalization_questions.txt.

    python3 scripts/personalization_to_quiz.py            # check the questions only
    python3 scripts/personalization_to_quiz.py --write    # write the Markdown file and the quiz data

Writes personalization/Personalization_PracticeExam_60.md and quiz-app/data/personalization-exam/.
Run build_quiz_data.py and seed_questions.py after it. The questions are mixed over the sections and
the right answers over A, B and C, always in the same way, so the numbers stay the same in a rerun.
"""
import random
import re
import sys

from quiz_data import DATA, ROOT, exam_keys, load_lessons, load_questions, write

KEY, DECK = "personalization-exam", "practice1"
TEXTS = ROOT / "scripts" / "personalization_questions.txt"
MD = ROOT / "personalization" / "Personalization_PracticeExam_60.md"
SECTIONS = {
    "foundations": "Foundations and Architecture",
    "data": "Data Graphs, Identity and Setup",
    "signals": "Web Data, Signals and Affinity",
    "recommenders": "Recommenders",
    "experiences": "Decisions, Experiences and Channels",
    "measurement": "Testing, Measurement and Limits",
}
TYPES = {"concept": "Khái niệm", "scenario": "Kịch bản"}
FIELDS = {"Q", "R", "1", "2", "E", "VQ", "T", "VR", "V1", "V2", "X", "M", "S"}


def sources():
    """The sources of the study map: key -> (name, address)."""
    page = (ROOT / "quiz-app" / "learn" / "personalization.html").read_text(encoding="utf-8")
    base = {"M": "https://medium.com/@marketingcloudtips/{}",
            "H": "https://help.salesforce.com/s/articleView?id={}&language=en_US&type=5",
            "PW": "https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/{}",
            "TH": "https://trailhead.salesforce.com/content/learn/modules/"
                  "salesforce-personalization-recommenders-with-agentforce-marketing/{}"}
    out = {}
    for key, kind, name, fn, arg, url in re.findall(
            r"^  (\w+):\['(\w+)','([^']+)',(?:(\w+)\('([^']+)'\)|'([^']+)')\]", page, re.M):
        label = {"help": "Help: ", "blog": "SFMC Tips "}.get(kind, "")
        out[key] = (label + name, base[fn].format(arg) if fn else url)
    out["expCons"] = ("Help: Experiment Considerations", base["H"].format("mktg.persnl_exp_considerations.htm"))
    return out


def read_questions():
    out, last = [], None
    for line in TEXTS.read_text(encoding="utf-8").splitlines():
        if line.startswith("#= "):
            section, kind = line[3:].split(" | ")
            out.append({"section": section, "type": kind})
            last = None
        elif line.startswith("# ") or not line.strip():
            continue
        else:
            key, _, text = line.partition(" ")
            if key in FIELDS and key not in out[-1]:
                out[-1][key], last = text, key
            else:
                out[-1][last] += "\n" + line
    for n, q in enumerate(out, 1):
        missing = FIELDS - {"T"} - set(q)
        if missing or q["section"] not in SECTIONS or q["type"] not in TYPES:
            sys.exit(f"question {n} is not complete: {missing} {q.get('Q')}")
    return out


def build(q, letter, links):
    others = [x for x in "ABC" if x != letter]
    if q["swap"]:
        others.reverse()
    place = {"R": letter, "1": others[0], "2": others[1]}
    options = sorted(({"letter": place[k], "text": q[k]} for k in place), key=lambda o: o["letter"])
    english = re.sub(r"\{([R12])\}", lambda m: "Option " + place[m[1]], q["E"])
    why = {k: q["V" + k].split(" : ", 1) for k in place}
    vi = [f"**Dịch đề bài:**\n{q['VQ']}"]
    if q.get("T"):
        vi.append("**Thuật ngữ trong đề:**\n" + "\n".join("- " + t for t in q["T"].split(" ;; ")))
    vi.append(f"**Vì sao chọn \"{why['R'][0]}\":**\n" + "\n".join("- " + t for t in why["R"][1].split(" ;; ")))
    vi.append("**Vì sao loại các phương án khác:**\n" + "\n".join(
        f"- \"{why[k][0]}\": {why[k][1]}" for k in sorted("12", key=place.get)))
    vi += [f"**Ví dụ dễ hiểu:** {q['X']}", f"**Ghi nhớ khi thi:** {q['M']}",
           "📚 **Tài liệu:** " + " · ".join("[{}]({})".format(*links[s]) for s in q["S"].split())]
    return {"section": SECTIONS[q["section"]], "examSection": q["section"], "question": q["Q"],
            "options": options, "answer": letter, "answerText": q["R"],
            "explanation": english + "\n\n**Giải thích (Tiếng Việt):**\n" + "\n\n".join(vi)}


def main():
    source, links, rnd = read_questions(), sources(), random.Random(201)
    rnd.shuffle(source)
    letters = list("ABC" * (len(source) // 3 + 1))[:len(source)]
    rnd.shuffle(letters)
    for q in source:
        q["swap"] = rnd.random() < .5
    questions = [build(q, x, links) for q, x in zip(source, letters)]

    count = {k: sum(q["section"] == k for q in source) for k in SECTIONS}
    longest = sum(all(len(q["R"]) > len(q[k]) for k in "12") for q in source)
    print(f"{len(source)} questions {count}")
    print({t: sum(q["type"] == t for q in source) for t in TYPES}, {x: letters.count(x) for x in "ABC"},
          f"right answer is the longest: {longest}")
    if "--write" not in sys.argv:
        return

    md = ["# Salesforce Personalization - Practice Exam (60 câu)", "",
          "**Nguồn:** Đề tự soạn dựa trên tài liệu Salesforce và bản đồ kiến thức Personalization trong app "
          "(không phải câu hỏi thi thật; hiện không có cert riêng cho Salesforce Personalization).",
          "**Cấu trúc:** theo bộ FreeCram AI-201 tháng 8/2026: một đáp án đúng, ba phương án, tiếng Anh kèm dịch và giải thích tiếng Việt.",
          "**Cập nhật:** Dec 2026", f"**Tổng:** {len(source)} câu", ""]
    for n, (q, x) in enumerate(zip(source, questions), 1):
        md += ["---", "", f"### **Question {n}**", f"*{x['section']} · {TYPES[q['type']]}*", "",
               "**Câu hỏi:**", "*(Single choice)*", x["question"], "", "**Các phương án:**",
               *(f"* **{o['letter']}.** {o['text']}" for o in x["options"]), "",
               f"**Đáp án đúng:** **{x['answer']}. {x['answerText']}**", "", "**Giải thích:**", x["explanation"], ""]
    MD.write_text("\n".join(md), encoding="utf-8")

    # Keep the ids this exam already has: they are the ids in the database.
    if not any(x["key"] == KEY for x in load_lessons()):
        lessons = load_lessons()
        at = next(i for i, x in enumerate(lessons) if x["kind"] == "study")
        lessons.insert(at, {"key": KEY, "kind": "exam", "title": "Salesforce Personalization (Practice)",
                            "label": "Practice", "description": "60 self-written questions, concepts and scenarios. "
                            "Not an official exam."})
        write(DATA / "lessons.json", lessons)
    (DATA / KEY).mkdir(exist_ok=True)
    first = min(load_questions(KEY), default=0) or max(i for e in exam_keys() for i in load_questions(e)) + 1
    write(DATA / KEY / "questions.json", [{"id": first + i, **q} for i, q in enumerate(questions)])
    write(DATA / KEY / "decks.json", {DECK: {"label": "Đề 1 - Salesforce Personalization (60 câu)", "questions": [
        {"id": i + 1, "q": first + i} for i in range(len(questions))]}})
    write(DATA / KEY / "exam_meta.json", {
        "blueprint": [{"key": k, "label": v, "weight": round(count[k] * 100 / len(source))} for k, v in SECTIONS.items()],
        "examInfo": {"totalQuestions": 60, "unscoredQuestions": 0, "durationMinutes": 105, "passingScorePct": 72,
                     "unofficial": True}})
    print(f"wrote {MD.relative_to(ROOT)} and quiz-app/data/{KEY}/")


if __name__ == "__main__":
    main()
