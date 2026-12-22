-- One-off: from exams / decks / questions (a full copy of a question in every deck) to
-- lessons / questions / decks / deck_questions. attempts and user_state are not touched.
-- The old tables are kept, out of reach of the API, in the schema backup_20261222.
-- Run in ONE transaction with the current schema.sql and the seed, so the app never sees empty tables:
--   (echo 'begin;'; cat supabase/migrations/20261222_lessons.sql supabase/schema.sql;
--    python3 scripts/seed_questions.py --sql; echo 'commit;') | psql -v ON_ERROR_STOP=1 ...
create schema backup_20261222;
revoke all on schema backup_20261222 from public;
alter table public.questions set schema backup_20261222;
alter table public.decks     set schema backup_20261222;
alter table public.exams     set schema backup_20261222;
