#!/usr/bin/env python3
"""Remove the line breaks that PDF pages and websites left in the middle of sentences.

    python3 scripts/fix_line_breaks.py           # show what would change
    python3 scripts/fix_line_breaks.py --write   # update quiz-app/data/agentforce/decks.json

Safe to run again. Only white space and bullet marks change, never words: speed sets find repeated
questions by their words, so the sets (and the study history) stay the same.
Then run build_quiz_data.py and seed_questions.py.
"""
import json
import re
import sys
from pathlib import Path

DECKS = Path(__file__).resolve().parent.parent / "quiz-app" / "data" / "agentforce" / "decks.json"
LIST_ITEM = re.compile(r"\s*([-*•]|\d+\.)\s")
SENTENCE_END = re.compile(r"[.?!:][\"”’)*]*\s*$")

# Breaks the rules below cannot judge: breaks after a full stop, and lists that lost their bullets.
QUESTION_FIXES = [
    ("knowledge articles.\nKnowledge articles have", "knowledge articles. Knowledge articles have"),
    ("handling cases.\nUC is considering", "handling cases. UC is considering"),
    ("claims-related issue.\nThis misrouting", "claims-related issue. This misrouting"),
    ("loyalty support.\nThe agent needs", "loyalty support. The agent needs"),
    ('"Issue Refund" action.\nBusiness rules', '"Issue Refund" action. Business rules'),
    ("customer inquiries.\nResponses must be", "customer inquiries. Responses must be"),
    ("accuracy. Which feature in Einstein for Service", "accuracy.\nWhich feature in Einstein for Service"),
    ("\nOpportunity Products Events near the customer Tone and voice examples\n",
     "\n- Opportunity Products\n- Events near the customer\n- Tone and voice examples\n"),
    ("must:\nSemantically search", "must:\n- Semantically search"),
    ("procedures. Ensure responses are grounded on published Knowledge. Allow Knowledge updates",
     "procedures.\n- Ensure responses are grounded on published Knowledge.\n- Allow Knowledge updates"),
    ("reconfiguration. What should UC do", "reconfiguration.\nWhat should UC do"),
    ("\nDeclared a variable is_verified", "\n- Declared a variable is_verified"),
    ("\nConfigured an action that verifies", "\n- Configured an action that verifies"),
    ("\nCapture the customer's issue", "\n- Capture the customer's issue"),
    ("\nBe no longer than five", "\n- Be no longer than five"),
    ("\nUse plain language", "\n- Use plain language"),
    ('required." Which key prompt', 'required."\nWhich key prompt'),
]
EXPLANATION_FIXES = [
    ("in Data\n360,", "in Data 360,"),
    ('agents to\n"handoff', 'agents to "handoff'),
    ("routing\n/classification", "routing/classification"),
    ("Agent Large\nLanguage Model", "Agent Large Language Model"),
    ('"\n. Option A', '". Option A'),
    ('"Claims Intake" and\n"Policy', '"Claims Intake" and "Policy'),
    ("https://help.\nsalesforce", "https://help.salesforce"),
    ("service_replies.\nhtm", "service_replies.htm"),
    ("(e.\ng.,", "(e.g.,"),
    ('such as\n"empathetic', 'such as "empathetic'),
    ("Salesforce CLI\n/Metadata", "Salesforce CLI/Metadata"),
    ("Employee Agents\n- to exchange", "Employee Agents - to exchange"),
    ("from Work\nSummaries.Work", "from Work Summaries. Work"),
]


def join_lines(text, wrapped):
    out = []
    for line in text.split("\n"):
        if out and out[-1].strip() and line.strip() and wrapped(out[-1], line):
            out[-1] = out[-1].rstrip() + ("" if line.lstrip()[0] in ",.;)/" else " ") + line.lstrip()
        else:
            out.append(line)
    return "\n".join(out)


def fix_question(text):
    for old, new in QUESTION_FIXES:
        text = text.replace(old, new)
    return join_lines(text, lambda a, b: not (SENTENCE_END.search(a) or LIST_ITEM.match(a) and b[0].isupper() or LIST_ITEM.match(b)))


def fix_explanation(text):
    for old, new in EXPLANATION_FIXES:
        text = text.replace(old, new)
    text = re.sub(r"^\. (?=\S)", "- ", text, flags=re.M)  # ". Flows" is a bullet that lost its dot
    return join_lines(text, lambda a, b: re.match(r"[a-z]", b) and not SENTENCE_END.search(a))


def fix_decks(decks):
    """Fix the decks in place; returns {(field, old text): new text}."""
    changed = {}
    for deck in decks.values():
        for q in deck["questions"]:
            for field, fix in (("question", fix_question), ("explanation", fix_explanation)):
                new = fix(q[field])
                if new != q[field]:
                    changed[field, q[field]] = new
                    q[field] = new
    return changed


def main():
    raw = DECKS.read_text(encoding="utf-8")
    decks = json.loads(raw)
    changed = fix_decks(decks)
    for (field, _), new in changed.items():
        if field == "question":
            print("-" * 60 + "\n" + new)
    for name in ("question", "explanation"):
        print(f"{name}s changed (without repeats): {sum(f == name for f, _ in changed)}")
    if "--write" in sys.argv:
        indent = re.match(r"\{\n( +)", raw)
        DECKS.write_text(json.dumps(decks, ensure_ascii=False, indent=len(indent[1]) if indent else None)
                         + ("\n" if raw.endswith("\n") else ""), encoding="utf-8")


if __name__ == "__main__":
    main()
