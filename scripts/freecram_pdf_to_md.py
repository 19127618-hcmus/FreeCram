#!/usr/bin/env python3
"""Convert a FreeCram PDF into Markdown like the other agentforce/*_LinkN_*.md files.

    python3 scripts/freecram_pdf_to_md.py <file.pdf> <output.md>

macOS only: reads the PDF with the built-in PDFKit, nothing to install.
Most questions in these PDFs say "SHOW ANSWER" instead of the letter. Those get the NO_ANSWER
marker: the script never guesses an answer from the explanation.
"""
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

NO_ANSWER = "*(PDF không ghi đáp án — xem phần giải thích)*"

# Every 10th question's text is a watermarked picture in the PDF (OCR misreads it), so those are
# transcribed by hand in this file: { pdf name: { question number: text } }.
IMAGES = Path(__file__).with_name("freecram_image_questions.json")

# [page, text, left edge, right edge, vertical centre] per printed line.
JXA = """
ObjC.import('PDFKit');
function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  const out = [];
  for (let i = 0; i < doc.pageCount; i++) {
    const page = doc.pageAtIndex(i);
    const lines = page.selectionForRange($.NSMakeRange(0, page.numberOfCharacters)).selectionsByLine;
    for (let j = 0; j < lines.count; j++) {
      const line = lines.objectAtIndex(j), b = line.boundsForPage(page);
      out.push([i, ObjC.unwrap(line.string), b.origin.x, b.origin.x + b.size.width, b.origin.y + b.size.height / 2]);
    }
  }
  return JSON.stringify(out);
}
"""


def read_lines(pdf):
    run = subprocess.run(["osascript", "-l", "JavaScript", "-e", JXA, str(pdf.resolve())], capture_output=True, text=True)
    if run.returncode:
        sys.exit(run.stderr)
    # PDFKit returns some lines out of order: go by their position on the page.
    raw = sorted(json.loads(run.stdout), key=lambda r: (r[0], -round(r[4] / 4), r[2]))
    lines, in_ad = [], False
    for _, text, left, right, _ in raw:
        text = re.sub(r"\s+", " ", text).strip()
        if re.match(r"Valid \S+ Dumps shared by", text):
            in_ad = True
        if text and not in_ad:
            lines.append((text, left, right))
        if "freecram)" in text:
            in_ad = False
    if in_ad:
        sys.exit("an advertisement block has no end: layout changed")
    return lines


def join(lines, margin, one_paragraph=False):
    """Undo line wrapping: a line was wrapped if the next word would not have fitted on it."""
    out = ""
    for i, (text, _, _) in enumerate(lines):
        if i:
            prev, left, right = lines[i - 1]
            word = text.split(" ")[0]
            # A word can also be broken after its first hyphen.
            word = re.match(r"[^-]*-?", word)[0] or word
            char = (right - left) / len(prev)
            wrapped = right + char * (len(word) + 1) > margin - char
            if not (one_paragraph or wrapped):
                out += "\n"
            elif not re.search(r"\w-$", prev):
                out += " "
        out += text
    return out


def parse(number, lines, margin, image_text):
    """Return (question, problems)."""
    at = [i for i, line in enumerate(lines) if re.match(r"Answer: .*\((SHOW ANSWER|LEAVE A REPLY)\)", line[0])]
    if len(at) != 1:
        sys.exit(f"Q{number}: {len(at)} answer lines")
    body, explanation = lines[: at[0]], lines[at[0] + 1 :]
    answer = re.findall(r"\b[A-H]+\b", re.sub(r"\(.*", "", lines[at[0]][0]).removeprefix("Answer:"))
    answer = list("".join(answer))

    starts = []
    for i, line in enumerate(body):
        if line[0].startswith("ABCDEFGH"[len(starts)] + "."):
            starts.append(i)
    options = {}
    for n, start in enumerate(starts):
        end = starts[n + 1] if n + 1 < len(starts) else len(body)
        options["ABCDEFGH"[n]] = join(body[start:end], margin, one_paragraph=True)[2:].strip()
    q = {
        "number": number,
        "question": join(body[: starts[0]] if starts else body, margin) or image_text,
        "options": options,
        "answer": answer,
        "explanation": join(explanation, margin),
    }
    problems = []
    if not q["question"]:
        problems.append(f"question text is a picture: add it to {IMAGES.name}")
    if len(options) < 3 or not all(options.values()):
        problems.append(f"{len(options)} options, or an empty one")
    if not set(answer) <= set(options):
        problems.append(f"answer {answer} not among options")
    if not explanation:
        problems.append("no explanation" + ("" if answer else " and no answer"))
    return q, problems


def markdown(name, source, questions):
    known = sum(bool(q["answer"]) for q in questions)
    out = [
        "# Salesforce Certified Agentforce Specialist (AI-201) — FreeCram\n",
        f"**Nguồn:** FreeCram PDF `{name}` (`{source}`)",
        f"**Cập nhật:** {date.today():%b %Y}",
        f"**Tổng:** {len(questions)} câu ({known} câu PDF có ghi đáp án)\n\n---\n",
    ]
    for q in questions:
        multi = len(q["answer"]) > 1 or re.search(r"(choose|select) (2|3|two|three)\b", q["question"], re.I)
        out += [f"### **Question {q['number']}**", "**Câu hỏi:**", f"*({'Multiple' if multi else 'Single'} choice)*"]
        out += [q["question"].replace("\n", "\n\n"), "", "**Các phương án:**"]
        out += [f"* **{k}.** {v}" for k, v in q["options"].items()]
        right = "; ".join(f"{k}. {q['options'].get(k, '')}" for k in q["answer"])
        out += ["", "**Đáp án đúng:** " + (f"**{right}**" if right else NO_ANSWER), "", "**Giải thích:**"]
        out += [q["explanation"].replace("\n", "\n\n") or "*(PDF không có giải thích)*", "\n---\n"]
    return "\n".join(out)


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    pdf, out = Path(sys.argv[1]), Path(sys.argv[2])
    lines = read_lines(pdf)
    margin = max(right for _, _, right in lines)
    heads = [i for i, line in enumerate(lines) if re.fullmatch(r"NEW QUESTION: \d+", line[0])]
    numbers = [int(lines[i][0].split()[-1]) for i in heads]
    intro = " ".join(line[0] for line in lines[: heads[0]])
    expected = int(re.search(r"Free Question Number: (\d+)", intro)[1])
    if numbers != list(range(1, expected + 1)):
        sys.exit(f"found {len(numbers)} questions, expected 1-{expected}")

    images = json.loads(IMAGES.read_text(encoding="utf-8")).get(pdf.name, {})
    questions, flagged = [], []
    for n, i, end in zip(numbers, heads, heads[1:] + [len(lines)]):
        q, problems = parse(n, lines[i + 1 : end], margin, images.get(str(n), ""))
        questions.append(q)
        if problems:
            flagged.append(f"  Q{n}: {'; '.join(problems)}")
    out.write_text(markdown(pdf.name, re.search(r"https://\S+", intro)[0], questions), encoding="utf-8")
    known = sum(bool(q["answer"]) for q in questions)
    print(f"{len(questions)}/{expected} questions, {known} with an answer, {len(flagged)} flagged -> {out}")
    print("\n".join(flagged))


if __name__ == "__main__":
    main()
