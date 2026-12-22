#!/usr/bin/env python3
"""Copy the lessons and the question bank between quiz-app/data/ and Supabase.

    python3 scripts/seed_questions.py --pull    # database -> files (after editing in the database)
    python3 scripts/seed_questions.py           # files -> database (after editing the files)
    python3 scripts/seed_questions.py --yes     # the same, also if it changes or deletes questions
    python3 scripts/seed_questions.py --sql     # print the SQL only

files -> database makes the database equal to the files, so an edit made only in the database is
lost: it lists the questions it would change and stops unless --yes is given. Run build_quiz_data.py
after either one.

Needs psql and, in the repo's .env: SUPABASE_DB_PASSWORD, SUPABASE_PROJECT_REF and
optionally SUPABASE_POOLER_HOST (default aws-1-ap-northeast-1.pooler.supabase.com).
"""
import json
import os
import subprocess
import sys

from quiz_data import DATA, FIELDS, ROOT, exam_keys, load_lessons, load_questions, read, write

DEFAULT_POOLER_HOST = "aws-1-ap-northeast-1.pooler.supabase.com"
COLUMNS = {"section": "section", "examSection": "exam_section", "question": "question", "options": "options",
           "answer": "answer", "answerText": "answer_text", "explanation": "explanation"}


def psql(sql):
    env = {}
    path = ROOT / ".env"
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    env.update({k: v for k, v in os.environ.items() if k.startswith("SUPABASE_")})
    for need in ("SUPABASE_DB_PASSWORD", "SUPABASE_PROJECT_REF"):
        if not env.get(need):
            sys.exit(f"missing {need} in .env")
    host = env.get("SUPABASE_POOLER_HOST") or DEFAULT_POOLER_HOST
    conn = (f"host={host} port=5432 user=postgres.{env['SUPABASE_PROJECT_REF']} "
            "dbname=postgres sslmode=require")
    return subprocess.run(
        ["psql", conn, "-v", "ON_ERROR_STOP=1", "-qAt"], input=sql, text=True, check=True,
        stdout=subprocess.PIPE, env={**os.environ, "PGPASSWORD": env["SUPABASE_DB_PASSWORD"]},
    ).stdout


def lit(value):
    """SQL literal of a JSON document."""
    return "'" + json.dumps(value, ensure_ascii=False).replace("'", "''") + "'::jsonb"


def seed_sql():
    lessons, questions, decks, rows = [], [], [], []
    for i, x in enumerate(load_lessons()):
        meta = read(DATA / x["key"] / "exam_meta.json") if x["kind"] == "exam" else {}
        lessons.append({"lesson_key": x["key"], "kind": x["kind"], "title": x["title"], "label": x["label"],
                        "description": x["description"], "page_url": x.get("pageUrl"), "meta": meta, "sort_order": i})
    for exam in exam_keys():
        for q in load_questions(exam).values():
            questions.append({"id": q["id"], "lesson_key": exam, **{COLUMNS[f]: q[f] for f in FIELDS}})
        for i, (key, d) in enumerate(read(DATA / exam / "decks.json").items()):
            decks.append({"lesson_key": exam, "deck_key": key, "label": d["label"], "sort_order": i})
            rows += [{"lesson_key": exam, "deck_key": key, "question_no": x["id"], "position": n, "question_id": x["q"]}
                     for n, x in enumerate(d["questions"])]
    return f"""
-- is_visible is not touched for lessons already there: hiding one is done in the database.
insert into public.lessons (lesson_key, kind, title, label, description, page_url, meta, sort_order)
select lesson_key, kind, title, label, description, page_url, meta, sort_order
from jsonb_populate_recordset(null::public.lessons, {lit(lessons)})
on conflict (lesson_key) do update set kind = excluded.kind, title = excluded.title, label = excluded.label,
  description = excluded.description, page_url = excluded.page_url, meta = excluded.meta, sort_order = excluded.sort_order;
delete from public.decks;
create temp table new_questions on commit drop as
select * from jsonb_populate_recordset(null::public.questions, {lit(questions)});
delete from public.questions q where not exists (select 1 from new_questions n where n.id = q.id);
insert into public.questions (id, lesson_key, section, exam_section, question, options, answer, answer_text, explanation)
select id, lesson_key, section, exam_section, question, options, answer, answer_text, explanation from new_questions
on conflict (id) do update set lesson_key = excluded.lesson_key, section = excluded.section,
  exam_section = excluded.exam_section, question = excluded.question, options = excluded.options,
  answer = excluded.answer, answer_text = excluded.answer_text, explanation = excluded.explanation;
insert into public.decks (lesson_key, deck_key, label, sort_order)
select lesson_key, deck_key, label, sort_order from jsonb_populate_recordset(null::public.decks, {lit(decks)});
insert into public.deck_questions (lesson_key, deck_key, question_no, position, question_id)
select lesson_key, deck_key, question_no, position, question_id
from jsonb_populate_recordset(null::public.deck_questions, {lit(rows)});
delete from public.lessons where not {lit([x["key"] for x in load_lessons()])} ? lesson_key;
select setval(pg_get_serial_sequence('public.questions', 'id'), (select max(id) from public.questions));
"""


def db_questions():
    out = {}
    for r in json.loads(psql("select coalesce(json_agg(q order by q.id), '[]') from public.questions q;")):
        out.setdefault(r["lesson_key"], {})[r["id"]] = {
            "id": r["id"], **{f: r[COLUMNS[f]] for f in FIELDS},
            "options": [{"letter": o["letter"], "text": o["text"]} for o in r["options"]]}
    return out


def pull():
    lessons = json.loads(psql("select json_agg(l order by l.sort_order) from public.lessons l;"))
    write(DATA / "lessons.json", [
        {"key": x["lesson_key"], "kind": x["kind"], "title": x["title"], "label": x["label"],
         "description": x["description"], **({"pageUrl": x["page_url"]} if x["page_url"] else {})} for x in lessons])
    questions = db_questions()
    decks = json.loads(psql("select coalesce(json_agg(d order by d.sort_order), '[]') from public.decks d;"))
    rows = json.loads(psql("select coalesce(json_agg(r order by r.position), '[]') from public.deck_questions r;"))
    for x in lessons:
        if x["kind"] != "exam":
            continue
        key = x["lesson_key"]
        (DATA / key).mkdir(exist_ok=True)
        write(DATA / key / "questions.json", list(questions.get(key, {}).values()))
        write(DATA / key / "decks.json", {
            d["deck_key"]: {"label": d["label"], "questions": [
                {"id": r["question_no"], "q": r["question_id"]} for r in rows
                if (r["lesson_key"], r["deck_key"]) == (key, d["deck_key"])]}
            for d in decks if d["lesson_key"] == key})
        meta = DATA / key / "exam_meta.json"
        if not meta.exists() or read(meta) != x["meta"]:
            write(meta, x["meta"])
        print(f"{key}: {len(questions.get(key, {}))} questions")


def main():
    if "--sql" in sys.argv:
        return print(seed_sql())
    if "--pull" in sys.argv:
        return pull()
    stored = db_questions()
    local = {e: load_questions(e) for e in exam_keys()}
    changed = [i for e, qs in stored.items() for i, q in qs.items() if local.get(e, {}).get(i) != q]
    if changed:
        print(f"{len(changed)} questions differ from the database: {', '.join(map(str, changed[:40]))}")
        if "--yes" not in sys.argv:
            sys.exit("Nothing written. Use --yes to overwrite the database, or --pull to take its version.")
    psql("begin;" + seed_sql() + "commit;")
    print("seeded " + ", ".join(f"{e}: {len(qs)} questions" for e, qs in local.items()))


if __name__ == "__main__":
    main()
