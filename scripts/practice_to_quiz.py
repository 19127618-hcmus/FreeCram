#!/usr/bin/env python3
"""Build a self-written practice exam from scripts/<name>_questions.txt.

    python3 scripts/practice_to_quiz.py intelligence            # check the questions only
    python3 scripts/practice_to_quiz.py intelligence --write    # write the Markdown file and the quiz data

The names are the keys of EXAMS below. Writes the Markdown file and quiz-app/data/<name>-exam/.
Run build_quiz_data.py and seed_questions.py after it. The questions are mixed over the sections and
the right answers over A, B and C, always in the same way, so the numbers stay the same in a rerun.
"""
import random
import re
import sys

from quiz_data import DATA, ROOT, exam_keys, load_lessons, load_questions, write

DECK = "practice1"
HELP = "https://help.salesforce.com/s/articleView?id={}&language=en_US&type=5"
RELEASE = "https://help.salesforce.com/s/articleView?id=release-notes.{}.htm&release={}&type=5"
# "base" turns the short addresses of the study map (functions such as H in its page) into full ones.
EXAMS = {
    "personalization": {
        "title": "Salesforce Personalization",
        "map": "Personalization",
        "sections": {
            "foundations": "Foundations and Architecture",
            "data": "Data Graphs, Identity and Setup",
            "signals": "Web Data, Signals and Affinity",
            "recommenders": "Recommenders",
            "experiences": "Decisions, Experiences and Channels",
            "measurement": "Testing, Measurement and Limits",
        },
        "base": {"PW": "https://partnerworkshops.salesforce.com/workshops/salesforce-personalization/{}",
                 "TH": "https://trailhead.salesforce.com/content/learn/modules/"
                       "salesforce-personalization-recommenders-with-agentforce-marketing/{}"},
        "links": {"expCons": ("Help: Experiment Considerations",
                              HELP.format("mktg.persnl_exp_considerations.htm"))},
    },
    "intelligence": {
        "title": "Salesforce Marketing Intelligence",
        "map": "Marketing Intelligence",
        "sections": {
            "foundations": "Foundations and Product Names",
            "analytics": "Marketing Analytics: MPI and MI",
            "budgets": "Ads, Budgets and Meridian",
            "einstein": "Einstein Predictions and Scoring",
            "context": "Intelligent Context and Agent Memory",
            "agents": "Marketing Agents, Cost and Release Status",
        },
        "base": {"D": "https://developer.salesforce.com/docs/data/agentic-memory-context/guide/{}",
                 "W": "https://www.salesforce.com/{}"},
        "links": {},
    },
}
TYPES = {"concept": "Khái niệm", "scenario": "Kịch bản"}
FIELDS = {"Q", "R", "1", "2", "E", "VQ", "T", "VR", "V1", "V2", "X", "M", "S"}


def sources(name):
    """The sources of the study map: key -> (name, address)."""
    page = (ROOT / "quiz-app" / "learn" / f"{name}.html").read_text(encoding="utf-8")
    base = {"M": "https://medium.com/@marketingcloudtips/{}", "H": HELP, **EXAMS[name]["base"]}
    out = {}
    for key, kind, title, fn, arg, release, url in re.findall(
            r"^  (\w+):\['(\w+)','([^']+)',(?:(\w+)\('([^']+)'(?:, (\d+))?\)|'([^']+)')\]", page, re.M):
        label = {"help": "Help: ", "blog": "SFMC Tips "}.get(kind, "")
        if fn == "R" and "R" not in base:
            url = RELEASE.format(arg, release or 264)
        out[key] = (label + title, url or base[fn].format(arg))
    return {**out, **EXAMS[name]["links"]}


def read_questions(name, links):
    out, last = [], None
    for line in (ROOT / "scripts" / f"{name}_questions.txt").read_text(encoding="utf-8").splitlines():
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
        if missing or q["section"] not in EXAMS[name]["sections"] or q["type"] not in TYPES \
                or set(q["S"].split()) - set(links):
            sys.exit(f"question {n} is not complete: {missing} {q.get('Q')}")
    return out


def build(q, letter, links, sections):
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
    return {"section": sections[q["section"]], "examSection": q["section"], "question": q["Q"],
            "options": options, "answer": letter, "answerText": q["R"],
            "explanation": english + "\n\n**Giải thích (Tiếng Việt):**\n" + "\n\n".join(vi)}


def main():
    name = sys.argv[1] if len(sys.argv) > 1 else ""
    if name not in EXAMS:
        sys.exit("name the exam: " + ", ".join(EXAMS))
    exam, key = EXAMS[name], f"{name}-exam"
    title, sections, links = exam["title"], exam["sections"], sources(name)
    source, rnd = read_questions(name, links), random.Random(201)
    rnd.shuffle(source)
    letters = list("ABC" * (len(source) // 3 + 1))[:len(source)]
    rnd.shuffle(letters)
    for q in source:
        q["swap"] = rnd.random() < .5
    questions = [build(q, x, links, sections) for q, x in zip(source, letters)]

    count = {k: sum(q["section"] == k for q in source) for k in sections}
    longest = sum(all(len(q["R"]) > len(q[k]) for k in "12") for q in source)
    print(f"{len(source)} questions {count}")
    print({t: sum(q["type"] == t for q in source) for t in TYPES}, {x: letters.count(x) for x in "ABC"},
          f"right answer is the longest: {longest}")
    if "--write" not in sys.argv:
        return

    md = [f"# {title} - Practice Exam ({len(source)} câu)", "",
          f"**Nguồn:** Đề tự soạn dựa trên tài liệu Salesforce và bản đồ kiến thức {exam['map']} trong app "
          f"(không phải câu hỏi thi thật; hiện không có cert riêng cho {title}).",
          "**Cấu trúc:** theo bộ FreeCram AI-201 tháng 8/2026: một đáp án đúng, ba phương án, tiếng Anh kèm dịch và giải thích tiếng Việt.",
          "**Cập nhật:** Dec 2026", f"**Tổng:** {len(source)} câu", ""]
    for n, (q, x) in enumerate(zip(source, questions), 1):
        md += ["---", "", f"### **Question {n}**", f"*{x['section']} · {TYPES[q['type']]}*", "",
               "**Câu hỏi:**", "*(Single choice)*", x["question"], "", "**Các phương án:**",
               *(f"* **{o['letter']}.** {o['text']}" for o in x["options"]), "",
               f"**Đáp án đúng:** **{x['answer']}. {x['answerText']}**", "", "**Giải thích:**", x["explanation"], ""]
    path = ROOT / name / f"{name.capitalize()}_PracticeExam_{len(source)}.md"
    path.write_text("\n".join(md), encoding="utf-8")

    # Keep the ids this exam already has: they are the ids in the database.
    if not any(x["key"] == key for x in load_lessons()):
        lessons = load_lessons()
        at = next(i for i, x in enumerate(lessons) if x["kind"] == "study")
        lessons.insert(at, {"key": key, "kind": "exam", "title": f"{title} (Practice)",
                            "label": "Practice", "description": f"{len(source)} self-written questions, concepts and scenarios. "
                            "Not an official exam."})
        write(DATA / "lessons.json", lessons)
    (DATA / key).mkdir(exist_ok=True)
    first = min(load_questions(key), default=0) or max(i for e in exam_keys() for i in load_questions(e)) + 1
    write(DATA / key / "questions.json", [{"id": first + i, **q} for i, q in enumerate(questions)])
    write(DATA / key / "decks.json", {DECK: {"label": f"Đề 1 - {title} ({len(source)} câu)", "questions": [
        {"id": i + 1, "q": first + i} for i in range(len(questions))]}})
    write(DATA / key / "exam_meta.json", {
        "blueprint": [{"key": k, "label": v, "weight": round(count[k] * 100 / len(source))} for k, v in sections.items()],
        "examInfo": {"totalQuestions": len(source), "unscoredQuestions": 0, "durationMinutes": 105, "passingScorePct": 72,
                     "unofficial": True}})
    print(f"wrote {path.relative_to(ROOT)} and quiz-app/data/{key}/")


if __name__ == "__main__":
    main()
