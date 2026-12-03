#!/usr/bin/env python3
"""Load the question bank from quiz-app/data/<exam>/*.json into Supabase.

The app reads its questions from the database (fc_get_exams), so run this after editing
any decks.json / exam_meta.json:

    python3 scripts/seed_questions.py           # write to the database
    python3 scripts/seed_questions.py --dry-run # only print what it would load

Each exam in the database is replaced as a whole (decks and questions that are no longer
in the JSON are removed). Every exam folder is loaded; the ones listed in
build_quiz_data.EXAMS are visible in the app, the others are stored hidden.

Needs psql and, in the repo's .env: SUPABASE_DB_PASSWORD, SUPABASE_PROJECT_REF and
optionally SUPABASE_POOLER_HOST (default aws-1-ap-northeast-1.pooler.supabase.com).
"""
import json
import os
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_quiz_data import DATA, EXAMS, ROOT  # noqa: E402

DEFAULT_POOLER_HOST = "aws-1-ap-northeast-1.pooler.supabase.com"


def load_env():
    env = {}
    path = ROOT / ".env"
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    env.update({k: v for k, v in os.environ.items() if k.startswith("SUPABASE_")})
    return env


def lit(value):
    """SQL string literal."""
    return "'" + str(value).replace("'", "''") + "'"


def exam_sql(key, title, label, visible, order, decks, meta):
    deck_rows = [
        {"deck_key": dk, "label": d["label"], "sort_order": i, "questions": d["questions"]}
        for i, (dk, d) in enumerate(decks.items())
    ]
    return f"""
delete from public.decks where exam_key = {lit(key)};
insert into public.exams (exam_key, title, label, meta, sort_order, is_visible)
values ({lit(key)}, {lit(title)}, {lit(label)}, {lit(json.dumps(meta, ensure_ascii=False))}::jsonb, {order}, {str(visible).lower()})
on conflict (exam_key) do update set title = excluded.title, label = excluded.label,
  meta = excluded.meta, sort_order = excluded.sort_order, is_visible = excluded.is_visible;
with src as (select {lit(json.dumps(deck_rows, ensure_ascii=False))}::jsonb as j),
d as (
  insert into public.decks (exam_key, deck_key, label, sort_order)
  select {lit(key)}, x->>'deck_key', x->>'label', (x->>'sort_order')::int
  from src, jsonb_array_elements(src.j) x
  returning deck_key
)
insert into public.questions (exam_key, deck_key, question_id, position, section, exam_section,
                              question, options, answer, answer_text, explanation)
select {lit(key)}, x->>'deck_key', (q->>'id')::int, (qi.n - 1)::int, q->>'section', q->>'examSection',
       q->>'question', q->'options', q->>'answer', q->>'answerText', q->>'explanation'
from src, jsonb_array_elements(src.j) x, jsonb_array_elements(x->'questions') with ordinality qi(q, n)
where exists (select 1 from d where d.deck_key = x->>'deck_key');
"""


def main():
    dry = "--dry-run" in sys.argv
    shown = {key: (i, title, label) for i, (key, title, label) in enumerate(EXAMS)}
    parts = ["begin;"]
    for n, folder in enumerate(sorted(p for p in DATA.iterdir() if (p / "decks.json").exists())):
        key = folder.name
        decks = json.loads((folder / "decks.json").read_text(encoding="utf-8"))
        meta = json.loads((folder / "exam_meta.json").read_text(encoding="utf-8"))
        order, title, label = shown.get(key, (100 + n, key, key))
        total = sum(len(d["questions"]) for d in decks.values())
        print(f"{key}: {len(decks)} decks, {total} questions ({'visible' if key in shown else 'hidden'})")
        parts.append(exam_sql(key, title, label, key in shown, order, decks, meta))
    parts.append("delete from public.exams where exam_key not in (%s);"
                 % ", ".join(lit(p.name) for p in DATA.iterdir() if (p / "decks.json").exists()))
    parts.append("commit;")
    if dry:
        return

    env = load_env()
    for need in ("SUPABASE_DB_PASSWORD", "SUPABASE_PROJECT_REF"):
        if not env.get(need):
            sys.exit(f"missing {need} in .env")
    host = env.get("SUPABASE_POOLER_HOST") or DEFAULT_POOLER_HOST
    conn = (f"host={host} port=5432 user=postgres.{env['SUPABASE_PROJECT_REF']} "
            "dbname=postgres sslmode=require")
    subprocess.run(
        ["psql", conn, "-v", "ON_ERROR_STOP=1", "-q"],
        input="\n".join(parts), text=True, check=True,
        env={**os.environ, "PGPASSWORD": env["SUPABASE_DB_PASSWORD"]},
    )
    print("seeded")


if __name__ == "__main__":
    main()
