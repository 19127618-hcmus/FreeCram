"""Read and write the lesson data in quiz-app/data/.

  lessons.json                 the lessons, in the order of the start page
  <exam>/questions.json        every question once: [{id, section, examSection, question, ...}]
  <exam>/decks.json            { deckKey: { label, questions: [{id: number in the deck, q: question id}] } }
  <exam>/exam_meta.json        { blueprint, examInfo, newQuestions? }

Question ids are unique over all exams (they are the ids in the database). The number of a question
in its deck must not change: study history is stored per deck and number.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "quiz-app" / "data"
FIELDS = ("section", "examSection", "question", "options", "answer", "answerText", "explanation")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def load_lessons():
    return read(DATA / "lessons.json")


def exam_keys():
    return [x["key"] for x in load_lessons() if x["kind"] == "exam"]


def load_questions(exam):
    path = DATA / exam / "questions.json"
    return {q["id"]: q for q in read(path)} if path.exists() else {}


def load_decks(exam):
    """The decks with their questions written out. "qid" is the id in questions.json."""
    bank = load_questions(exam)
    return {
        key: {"label": d["label"], "questions": [
            {"id": x["id"], "qid": x["q"], **{f: json.loads(json.dumps(bank[x["q"]][f])) for f in FIELDS}}
            for x in d["questions"]]}
        for key, d in read(DATA / exam / "decks.json").items()
    }


def _same(q):
    return json.dumps([q[f] for f in FIELDS if f != "explanation"], ensure_ascii=False)


def save_decks(exam, decks):
    """Write written-out decks back. A change to one copy of a question changes the question itself;
    two copies changed in different ways are an error."""
    old = load_questions(exam)
    by_text = {_same(q): i for i, q in old.items()}
    next_id = max([i for e in exam_keys() for i in load_questions(e)] or [0]) + 1
    bank, changed, out = {}, {}, {}
    for key, deck in decks.items():
        rows = []
        for q in deck["questions"]:
            qid = q.get("qid") or by_text.get(_same(q))
            if qid is None:
                qid, next_id = next_id, next_id + 1
                by_text[_same(q)] = qid
            new = {"id": qid, **{f: q[f] for f in FIELDS}}
            if new != old.get(qid):
                if changed.setdefault(qid, new) != new:
                    raise SystemExit(f"question {qid} is changed in two ways ({key} #{q['id']})")
            bank[qid] = changed.get(qid, new)
            rows.append({"id": q["id"], "q": qid})
        out[key] = {"label": deck["label"], "questions": rows}
    bank.update(changed)
    write(DATA / exam / "questions.json", [bank[i] for i in sorted(bank)])
    write(DATA / exam / "decks.json", out)
