#!/usr/bin/env python3
"""Fill in the answers that the FreeCram PDFs left out, without AI.

    python3 scripts/freecram_infer_answers.py            # report only
    python3 scripts/freecram_infer_answers.py --write    # also update the Markdown files

Signals, per question:
  says   the explanation names the letter ("The correct answer is C", "Option B is correct")
  elim   the explanation rejects every option but one
  text   the explanation repeats one option's wording and not the others'
  bank   the same question, matched by its text and options, in the reviewed quiz-app decks
"bank" wins when present: those decks deliberately correct answers FreeCram gets wrong, and the
Markdown then notes what FreeCram says. Otherwise the signals must agree and include "says" or
"elim". The rest (conflicts, "text" alone, nothing) is decided by hand in freecram_answers.json:
  { md file name: { question number: [letter, reason] } }
An entry there also overrides everything else, including an answer printed in the PDF.
"""
import json
import re
import sys
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = sorted((ROOT / "agentforce").glob("*_FreeCram_v*.md"))
DECKS = ROOT / "quiz-app" / "data" / "agentforce" / "decks.json"
MANUAL = Path(__file__).with_name("freecram_answers.json")
HOW = {"says": "giải thích nêu rõ", "elim": "giải thích loại trừ", "text": "giải thích trùng ý", "bank": "bộ đã review"}

RIGHT = [
    r"(?:correct|right|best|verified) (?:answer|choice|option|method|practice|solution|approach) (?:is|:)\s*(?:therefore )?(?:Option )?([A-E])\b",
    r"\banswer is (?:Option )?([A-E])\b",
    r"(?:method|practice|solution|approach|choice|recommendation) is Option ([A-E])\b",
    r"Why Option ([A-E]) is Correct",
    r"Option ([A-E])\b[^.\n]{0,15}? is (?:the )?(?:\w+ )?(?:correct|right|best)\b",
    r"Option ([A-E]) (?:correctly|best|aligns with)",
    r"(?:addressed by|aligns with|[Tt]hus,?|[Tt]herefore,?|[Hh]ence,?|[Ss]o,?|Conclusion:?) ?[Oo]ption ([A-E])\b",
]
WRONG = (
    r"\bis (?:also |therefore )?(?:wrong|incorrect|not |irrelevant|unnecessary|invalid|unrelated|weaker|poor|over|partially|less|too|insufficient|inefficient|a distractor)"
    r"|\bare (?:also )?(?:wrong|incorrect|not |irrelevant|unnecessary|invalid)|\b(?:does|do|would|will|can|could) ?not\b|\b(?:doesn't|don't|won't|cannot|can't|wouldn't|isn't)\b"
    r"|\b(?:reverses|invents|incorrectly|fails|lacks|ignores|confuses|misses|overstates|violates)\b"
)


def norm(s):
    return re.sub(r"[\W_]+", " ", s.lower()).strip()


def same(a, b):
    return SequenceMatcher(None, norm(a), norm(b), autojunk=False).ratio()


def given(answer):
    corrected = re.search(r"\*\(PDF ghi ([A-H]);", answer)
    if corrected:
        return corrected[1]
    return answer[2] if answer.startswith("**") and "(suy ra:" not in answer else ""


def load(path):
    out = []
    for block in re.split(r"(?=### \*\*Question \d+\*\*\n)", path.read_text(encoding="utf-8"))[1:]:
        answer = re.search(r"\*\*Đáp án đúng:\*\* (.*)", block)[1]
        stem = block.split("choice)*\n")[1].split("**Các phương án:**")[0].strip()
        out.append(
            {
                "n": int(re.search(r"\d+", block)[0]),
                "stem": stem,
                "options": dict(re.findall(r"^\* \*\*([A-H])\.\*\* (.*)$", block, re.M)),
                # Only what the PDF itself printed, not what an earlier run inferred.
                "given": given(answer),
                "explanation": block.split("**Giải thích:**\n")[1].rsplit("\n---", 1)[0].strip(),
            }
        )
    return out


def from_explanation(q):
    text, letters, found = q["explanation"], set(q["options"]), {}
    said = {m for pattern in RIGHT for m in re.findall(pattern, text)} & letters
    if len(said) == 1:
        found["says"] = said.pop()
    elif said:
        found["says"] = "?" + "".join(sorted(said))

    rejected = set(re.findall(r"Why Not Option ([A-E])", text, re.I))
    for sentence in re.split(r"(?<=[.!?])\s+|\n+", text):
        m = re.match(r"(?:\W*(?:While|However,|Similarly,|Conversely,) )?\W*Options? ([A-E])\b(?:,? (?:and|or) (?:Option )?([A-E])\b)?(.*)", sentence)
        if m and re.search(WRONG, m[3]) and not re.search(r"\bis (?:the )?correct\b", m[3]):
            rejected |= {m[1], m[2]} - {None}
    left = letters - rejected
    if len(left) == 1:
        found["elim"] = left.pop()

    words = set(norm(text).split())
    score = {}
    for letter, option in q["options"].items():
        own = [w for w in set(norm(option).split()) if len(w) > 3]
        common = [w for w in own if w in words]
        score[letter] = (norm(option) in norm(text)) + len(common) / max(len(own), 1)
    top = sorted(score, key=score.get, reverse=True)
    if len(top) > 1 and score[top[0]] >= 1 and score[top[0]] - score[top[1]] >= 0.5:
        found["text"] = top[0]
    return found


def load_bank():
    """The reviewed decks, without the decks other scripts build from them (freecram*, anh_le)."""
    decks = json.loads(DECKS.read_text(encoding="utf-8"))
    return [q for key, deck in decks.items() if not key.startswith(("freecram", "anh_le")) for q in deck["questions"]]


def from_bank(q, bank):
    best, letter, q["match"] = 0, None, None
    for b in bank:
        texts = [o["text"] for o in b["options"]]
        mine, theirs = (set(norm(" ".join(t)).split()) for t in (q["options"].values(), texts))
        if len(b["answer"]) != 1 or len(mine & theirs) < 0.5 * len(mine | theirs):
            continue
        right = next(o["text"] for o in b["options"] if o["letter"] == b["answer"])
        pairs = {k: max(same(v, t) for t in texts) for k, v in q["options"].items()}
        options = sum(pairs.values()) / len(pairs)
        if options < 0.85:
            continue
        stem = same(q["stem"], b["question"])
        if stem < 0.8 or options + stem <= best:
            continue
        best, q["match"] = options + stem, b
        letter = max(q["options"], key=lambda k: same(q["options"][k], right))
    return {"bank": letter} if letter else {}


def settle(signals):
    if "bank" in signals:
        return signals["bank"]
    votes = set(signals.values())
    if len(votes) == 1 and set(signals) - {"text"}:
        return next(iter(votes)) if len(next(iter(votes))) == 1 else None
    return None


def main():
    bank = load_bank()
    manual = json.loads(MANUAL.read_text(encoding="utf-8")) if MANUAL.exists() else {}
    for path in FILES:
        questions, answers, notes, todo = load(path), {}, {}, []
        check, kinds = Counter(), Counter()
        for q in questions:
            signals = {**from_explanation(q), **from_bank(q, bank)}
            by_hand = manual.get(path.name, {}).get(str(q["n"]))
            if q["given"]:
                if by_hand:
                    k, why = by_hand
                    notes[q["n"]] = f"**{k}. {q['options'][k]}** *(PDF ghi {q['given']}; đã sửa: {why})*"
                elif signals.get("bank", q["given"]) != q["given"]:
                    k = signals["bank"]
                    notes[q["n"]] = f"**{q['given']}. {q['options'][q['given']]}** *(PDF ghi vậy; bộ đã review chọn {k}. {q['options'][k]})*"
                check.update(f"{k} {'ok' if v == q['given'] else 'WRONG'}" for k, v in signals.items())
                continue
            kinds["+".join(signals) or "nothing"] += 1
            letter = settle(signals)
            if by_hand:
                answers[q["n"]] = (by_hand[0], by_hand[1])
            elif letter:
                why = ", ".join(HOW[k] for k in signals if signals[k] == letter)
                # "text" is the weakest signal: not worth a note when the explanation names this letter.
                clear = letter in (signals.get("says"), signals.get("elim"))
                other = sorted({v for k, v in signals.items() if v != letter and not (clear and k == "text")})
                answers[q["n"]] = (letter, why + (f"; giải thích lại nghiêng về {'/'.join(other)}" if other else ""))
            else:
                todo.append(f"{q['n']}:" + ",".join(f"{k}={v}" for k, v in signals.items()))
        print(f"{path.name}\n  checked on printed answers: {dict(check)}\n  signals: {dict(kinds)}")
        print(f"  settled {len(answers)}, left {len(todo)}: {'  '.join(todo)}")

        if "--write" in sys.argv:
            text = path.read_text(encoding="utf-8")
            for q in questions:
                if q["n"] in answers:
                    letter, why = answers[q["n"]]
                    notes[q["n"]] = f"**{letter}. {q['options'][letter]}** *(suy ra: {why})*"
                if q["n"] in notes:
                    line = "**Đáp án đúng:** " + notes[q["n"]]
                    text, n = re.subn(
                        rf"(### \*\*Question {q['n']}\*\*\n(?:(?!### \*\*Question).*\n)*?)\*\*Đáp án đúng:\*\*.*",
                        lambda m: m[1] + line,
                        text,
                    )
                    assert n == 1, q["n"]
            path.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
