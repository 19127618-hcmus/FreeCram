#!/usr/bin/env python3
"""Merge the FreeCram Markdown files, drop repeated questions and split the rest into quiz-app decks.

    python3 scripts/freecram_merge_to_quiz.py            # report only
    python3 scripts/freecram_merge_to_quiz.py --write    # update the freecram* decks in decks.json

Then run build_quiz_data.py and seed_questions.py. Questions the reviewed decks already have are
copied from there as they are (their explanation already ends with the FreeCram sources); the others take their Vietnamese explanation from freecram_explanations.txt and
come first in each deck, and are also together in "freecram_new". "freecram_aug" and "freecram_june"
have every question of the August 2026 PDF (Link9) and the June 2026 PDF (Link10), in the order of the PDF. The four decks have the same size and the same mix of exam sections. Study
history is stored per deck and question number, so once people have used the decks, do not change
the order.
"""
import json
import re
import sys

from fix_line_breaks import fix_decks
from freecram_infer_answers import DECKS, FILES, ROOT, from_bank, load, load_bank, norm, same

TEXTS = ROOT / "scripts" / "freecram_explanations.txt"
DECK_COUNT = 4
# The same question, too different for the text comparison: { left out: kept }.
SAME = {
    "L9-39": "L9-141",  # Agent Builder = Copilot Builder
    "L10-4": "L9-133",  # five unrelated objects -> Flex
}
# The same point asked in other words: both are kept, but never in the same deck.
APART = [
    ("L9-32", "L9-10"),  # external service response -> Add Prompt Instructions
    ("L9-94", "L10-71"),  # planner service = reasoning engine
    ("L10-73", "L9-41"),  # Route Work in the Omni-Channel flow
    ("L10-85", "L10-136"),  # purpose of action instructions
    ("L10-123", "L10-29"),  # action instructions make the action perform as expected
    ("L9-164", "L10-118"),  # identity verification variable + filter
]
# Trailhead pages that no longer exist: { old link: new link }.
MOVED = {
    "[Trailhead: Configure Einstein Service Replies](https://trailhead.salesforce.com/content/learn/projects/customer-service-replies-and-work-summaries/configure-einstein-service-replies)":
    "[Trailhead: Configure and Use Service Replies in Chat](https://trailhead.salesforce.com/content/learn/modules/einstein-service-replies/configure-and-use-service-replies-for-chat)",
    "[Trailhead: Customize Agent Topics](https://trailhead.salesforce.com/content/learn/modules/agent-builder-basics/customize-agent-topics)":
    "[Help: Agent Topics (Subagents)](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_topics.htm&type=5)",
    "[Trailhead: Get to Know Einstein Reply Recommendations](https://trailhead.salesforce.com/content/learn/modules/einstein-reply-recommendations-for-service/get-to-know-einstein-reply-recommendations)":
    "[Help: Einstein Service Replies](https://help.salesforce.com/s/articleView?language=en_US&id=sf.reply_recs_generative_ai_service_replies.htm&type=5)",
}
SECTIONS = {
    "ai_agents": "AI Agents",
    "prompt_engineering": "Prompt Engineering",
    "data_360": "Data 360 Fundamentals",
    "testing_deployment": "Testing, Deployment, and Maintenance",
    "governance_observability": "Governance and Observability",
    "multi_agent": "Multi-Agent Orchestration",
}


def clean(s):
    s = re.sub(r"^Choose 1 option\.\s*", "", s.strip())
    s = re.sub(r" ' s\b", "'s", s)
    s = re.sub(r'(?<!\S)" ([^"\n]+?) "(?!\w)', r'"\1"', s).replace('= " "', '= ""')
    s = re.sub(r"- > ?", "-> ", s)
    s = re.sub(r"\b(AI|agent|non|real|read|LLM|level|third|file)- (?=[a-z])", r"\1-", s)
    s = re.sub(r"\bAl\b", "AI", s)
    s = re.sub(r"\b([Aa])n Agentforce (?=(?:wants|turned|is|created|consider)\b)", r"\1n Agentforce Specialist ", s)
    for a, b in {"A2A4": "A2A", "Issue and Revolution": "Issue and Resolution", "AgentForce": "Agentforce", '"summary"\'': '"summary"?',
                 "(SDR) Into": "(SDR) into", "Is Interested In Improving": "is interested in improving", "is Implementing": "is implementing",
                 "(UC) is Implementing": "(UC) is implementing", "to general useful": "to generate useful", "CBM data": "CRM data",
                 "fine-tune the Einstein": "Fine-tune the Einstein", "inquiry..": "inquiry.", "Topic First": "topic first", "Topic first": "topic first",
                 "guidance to users, Improving": "guidance to users, improving", "An Agentforce Specialist consider": "an Agentforce Specialist consider"}.items():
        s = s.replace(a, b)
    return re.sub(r"\n{2,}", "\n", s)


def read_texts(path=TEXTS):
    out = {}
    for block in re.split(r"^## ", path.read_text(encoding="utf-8"), flags=re.M)[1:]:
        head, *lines = block.strip().split("\n")
        qid, section = head.split()
        entry = out[qid] = {"section": section}
        for line in lines:
            entry.setdefault(line[0], []).append(line[2:])
    return out


def explain(q, t):
    wrong = [k for k in q["options"] if k != q["answer"]]
    missing = [k for k in [">", "?", "+", "~", "!", "@", *wrong, *(k.lower() for k in q["options"])] if k not in t]
    if missing or q["answer"] in t:
        sys.exit(f"{q['id']}: answer {q['answer']}, explanation does not fit it (missing {missing})")

    def option(k):
        return t[k.lower()][0].rstrip(".")

    english = t["="][0] if "=" in t else q["explanation"]
    vi = ["**Giải thích (Tiếng Việt):**", "**Dịch đề bài:**", *t[">"]]
    if len(q["stem"]) > 200:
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
    ]
    vi += ["", f"**Ví dụ dễ hiểu:** {t['~'][0]}", "", f"**Ghi nhớ khi thi:** {t['!'][0]}"]
    if "*" in t:
        vi += ["", f"**Lưu ý:** {t['*'][0]}"]
    vi += ["", f"📚 **Tài liệu Salesforce:** {' · '.join(t['@'])}"]
    return clean(english) + "\n\n" + "\n".join(vi)


def improve(explanation):
    """A reviewed explanation, with the heading of its question part renamed if it has the old one."""
    if "**Dịch đề bài:**" in explanation:
        return explanation
    assert explanation.count("**Câu hỏi đang hỏi gì:**") == 1, explanation[:80]
    return explanation.replace("**Câu hỏi đang hỏi gì:**", "**Dịch đề bài:**")


def options_text(options):
    return " ".join(sorted(options))


def closest(q, bank):
    """A reviewed question with the same stem and answer whose options from_bank() found too different."""
    words = set(norm(q["stem"]).split())
    for b in bank:
        theirs = set(norm(b["question"]).split())
        if len(words & theirs) > 0.6 * len(words | theirs) and same(q["stem"], b["question"]) > 0.85:
            if same(q["options"][q["answer"]], b["answerText"]) > 0.4:
                return b
    return None


def split(kept, section):
    """Deal the questions out like cards: new ones first, section by section."""
    def kind(q):
        return bool(q["match"]), list(SECTIONS).index(section(q))

    place = {id(q): i % DECK_COUNT for i, q in enumerate(sorted(kept, key=kind))}
    partners = {}
    for pair in APART:
        a, b = (next(q for q in kept if i in q["ids"]) for i in pair)
        partners[id(a)], partners[id(b)] = b, a
    for q in kept:
        other = partners.get(id(q))
        if other and place[id(q)] == place[id(other)]:
            swap = next(s for s in kept if kind(s) == kind(q) and place[id(s)] != place[id(q)] and id(s) not in partners)
            place[id(q)], place[id(swap)] = place[id(swap)], place[id(q)]
    assert all(place[i] != place[id(q)] for i, q in partners.items())
    return [sorted((q for q in kept if place[id(q)] == d), key=lambda q: bool(q["match"])) for d in range(DECK_COUNT)]


def from_pdf(kept, prefix):
    """The questions of one PDF ("L9" = August 2026, "L10" = June 2026), in its order."""
    def first(q):
        return min((int(i.split("-")[1]) for i in q["ids"] if i.startswith(prefix + "-")), default=None)

    return sorted((q for q in kept if first(q)), key=first)


def main():
    bank, texts, kept, sources = load_bank(), read_texts(), [], {}
    for path in sorted(FILES, key=lambda p: "Link10" in p.name):
        raw = path.read_text(encoding="utf-8")
        url, prefix = re.search(r"https://[^`]+", raw)[0], "L10" if "Link10" in path.name else "L9"
        sources[prefix] = url
        for q, answer in zip(load(path), re.findall(r"\*\*Đáp án đúng:\*\* \*\*([A-H])\. ", raw), strict=True):
            q.update(id=f"{prefix}-{q['n']}", answer=answer, ids=[f"{prefix}-{q['n']}"])
            from_bank(q, bank)
            q["match"] = q["match"] or (None if q["id"] in texts else closest(q, bank))
            for k in kept:
                if q["match"] or k["match"]:
                    twin = q["match"] and k["match"] and same(q["match"]["question"], k["match"]["question"]) > 0.95 and same(
                        options_text(o["text"] for o in q["match"]["options"]), options_text(o["text"] for o in k["match"]["options"])) > 0.9
                else:
                    twin = same(q["stem"], k["stem"]) > 0.75 and same(options_text(q["options"].values()), options_text(k["options"].values())) > 0.85
                if twin:
                    k["ids"].append(q["id"])
                    break
            else:
                kept.append(q)
    for gone, keep in SAME.items():
        old = next((k for k in kept if k["ids"][0] == gone), None)
        if old:
            next(k for k in kept if keep in k["ids"])["ids"] += old["ids"]
            kept.remove(old)

    fresh = [q for q in kept if not q["match"]]
    if {q["id"] for q in fresh} != set(texts):
        sys.exit(f"new questions and {TEXTS.name} differ: {sorted({q['id'] for q in fresh} ^ set(texts))}")
    assert sorted(i for q in kept for i in q["ids"]) == sorted(f"{p}-{n}" for p, c in (("L9", 164), ("L10", 147)) for n in range(1, c + 1))

    def item(q, number):
        source = ", ".join(f"[FreeCram]({sources[p]}) Q{n}" for p, n in (i.split("-") for i in q["ids"]))
        if q["match"]:
            out = {**q["match"]}
            out["explanation"] = improve(out["explanation"])
            if source not in out["explanation"]:
                out["explanation"] += (", " if "\nNguồn: " in out["explanation"] else "\n\nNguồn: ") + source
        else:
            options = {k: clean(v) for k, v in q["options"].items()}
            out = {
                "section": SECTIONS[texts[q["id"]]["section"]],
                "examSection": texts[q["id"]]["section"],
                "question": clean(q["stem"]),
                "options": [{"letter": k, "text": v} for k, v in options.items()],
                "answer": q["answer"],
                "answerText": options[q["answer"]],
                "explanation": explain({**q, "options": options}, texts[q["id"]]) + "\n\nNguồn: " + source,
            }
        for old, new in MOVED.items():
            out["explanation"] = out["explanation"].replace(old, new)
        out["id"] = number
        return {k: out[k] for k in ("id", "section", "examSection", "question", "options", "answer", "answerText", "explanation")}

    groups = split(kept, lambda q: q["match"]["examSection"] if q["match"] else texts[q["id"]]["section"])
    print(f"{sum(len(q['ids']) for q in kept)} questions -> {len(kept)} without repeats: {len(fresh)} new, {len(kept) - len(fresh)} already reviewed")
    print("per deck:", ", ".join(f"{len(g)} ({sum(not q['match'] for q in g)} new)" for g in groups))

    if "--write" in sys.argv:
        decks = json.loads(DECKS.read_text(encoding="utf-8"))
        decks = {k: d for k, d in decks.items() if not k.startswith("freecram")}
        named = [(f"freecram{n}", f"FreeCram Set {n}", group) for n, group in enumerate(groups, 1)]
        # These three repeat questions of the four decks, so they stay after them: speed sets skip repeats.
        named += [("freecram_new", "FreeCram New Questions", fresh), ("freecram_aug", "FreeCram Aug 2026", from_pdf(kept, "L9")),
                  ("freecram_june", "FreeCram June 2026", from_pdf(kept, "L10"))]
        for key, name, group in named:
            decks[key] = {"label": f"{name} ({len(group)} questions)", "questions": [item(q, i) for i, q in enumerate(group, 1)]}
        fix_decks(decks)
        DECKS.write_text(json.dumps(decks, ensure_ascii=False, indent=INDENT) + END, encoding="utf-8")


# Keep decks.json formatted as it is, so the diff shows only the new deck.
_text = DECKS.read_text(encoding="utf-8")
INDENT = len(re.match(r"\{\n( +)", _text)[1]) if _text.startswith("{\n") else None
END = "\n" if _text.endswith("\n") else ""

if __name__ == "__main__":
    main()
