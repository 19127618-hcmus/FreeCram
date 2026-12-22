-- FreeCram cloud sync schema.
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- It is safe to run again (everything is "create if not exists" / "create or replace").
--
-- Login is username-only (no password). To keep that reasonably safe, the tables are NOT
-- readable through the public API at all: the browser can only call the fc_* functions
-- below, and each one only touches the rows of the username it is given. Anyone who knows
-- (or guesses) a username can read and change that user's study history, so pick a
-- username that is not trivial to guess.
--
-- Without a login the browser uses a random device id as its username: dev_ + 28 hex digits.
-- Whoever has not used the app for 1 month loses their stored history (fc_purge_inactive, daily).

create table if not exists public.attempts (
  id              uuid primary key,          -- generated in the browser, so retries never duplicate
  username        text    not null,
  exam_key        text    not null,
  deck_key        text    not null,
  mode            text    not null default 'practice',
  is_wrong_review boolean not null default false,
  correct         int     not null,
  total           int     not null,
  pct             int     not null,
  elapsed_ms      bigint  not null default 0,
  finished_at     bigint  not null,          -- epoch milliseconds, same as the browser
  answers         jsonb,                     -- [{q: questionId, s: examSection, a: chosen, c: isCorrect}]
  created_at      timestamptz not null default now()
);
create index if not exists attempts_username_finished_idx on public.attempts (username, finished_at);
-- v2: score per exam section for each attempt: {"ai_agents": {"correct": 8, "total": 10}, ...}
alter table public.attempts add column if not exists sections jsonb;

-- Wrong-answer bank, per-topic stats, the in-progress quiz and "clear history" markers,
-- stored as one JSON document per user. updated_at is the browser's epoch ms of the last change.
create table if not exists public.user_state (
  username   text   primary key,
  state      jsonb  not null default '{}'::jsonb,
  updated_at bigint not null default 0
);

-- When each username / device id last used the app. Drives the 1-month clean-up.
create table if not exists public.user_activity (
  username       text        primary key,
  last_active_at timestamptz not null default now()
);
create index if not exists user_activity_last_active_idx on public.user_activity (last_active_at);
-- Whoever has data from before this table existed gets a full month from now.
insert into public.user_activity (username)
  select username from public.attempts union select username from public.user_state
  on conflict (username) do nothing;

alter table public.user_activity enable row level security;
revoke all on public.user_activity from anon, authenticated;
alter table public.attempts   enable row level security;
alter table public.user_state enable row level security;
-- No RLS policies on purpose: anon / authenticated get nothing on the tables directly.
revoke all on public.attempts, public.user_state from anon, authenticated;

-- Normalise + validate a username: lower case, 3-32 chars of a-z 0-9 . _ -
create or replace function public.fc_user(p_username text)
returns text
language plpgsql immutable
as $$
declare u text := lower(trim(coalesce(p_username, '')));
begin
  if u !~ '^[a-z0-9._-]{3,32}$' then
    raise exception 'invalid username' using errcode = '22023';
  end if;
  return u;
end $$;

-- Called before every write, so a clean-up running at the same moment waits or is waited for.
create or replace function public.fc_touch(p_user text)
returns void
language sql security definer set search_path = public
as $$
  insert into user_activity (username) values (p_user)
  on conflict (username) do update set last_active_at = now();
$$;

-- Everything the app needs on load: the state document and a summary of every attempt.
create or replace function public.fc_get_user_data(p_username text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare u text := fc_user(p_username);
begin
  -- Opening the app counts as activity, but a visitor with nothing stored gets no row.
  update user_activity set last_active_at = now()
  where username = u and last_active_at < now() - interval '1 hour';
  return jsonb_build_object(
    'state',      (select s.state from user_state s where s.username = u),
    'updated_at', coalesce((select s.updated_at from user_state s where s.username = u), 0),
    'attempts',   coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', a.id, 'examKey', a.exam_key, 'deckKey', a.deck_key, 'mode', a.mode,
               'isWrongReview', a.is_wrong_review, 'correct', a.correct, 'total', a.total,
               'pct', a.pct, 'elapsedMs', a.elapsed_ms, 'finishedAt', a.finished_at,
               'sections', a.sections)
             order by a.finished_at)
      from attempts a where a.username = u), '[]'::jsonb)
  );
end $$;

-- Upload finished attempts. Attempts already stored (same id) are left as they are.
create or replace function public.fc_push_attempts(p_username text, p_attempts jsonb)
returns int
language plpgsql security definer set search_path = public
as $$
declare
  u text := fc_user(p_username);
  n int;
begin
  if jsonb_typeof(p_attempts) <> 'array' or jsonb_array_length(p_attempts) > 1000 then
    raise exception 'expected an array of at most 1000 attempts' using errcode = '22023';
  end if;
  perform fc_touch(u);
  insert into attempts (id, username, exam_key, deck_key, mode, is_wrong_review,
                        correct, total, pct, elapsed_ms, finished_at, answers, sections)
  select (a->>'id')::uuid, u, a->>'examKey', a->>'deckKey', coalesce(a->>'mode', 'practice'),
         coalesce((a->>'isWrongReview')::boolean, false),
         (a->>'correct')::int, (a->>'total')::int, (a->>'pct')::int,
         coalesce((a->>'elapsedMs')::bigint, 0), (a->>'finishedAt')::bigint,
         case when jsonb_typeof(a->'answers') = 'array' then a->'answers' end,
         case when jsonb_typeof(a->'sections') = 'object' then a->'sections' end
  from jsonb_array_elements(p_attempts) a
  on conflict (id) do update
    -- an attempt uploaded before v2 can get its per-section scores filled in later
    set sections = coalesce(attempts.sections, excluded.sections)
    where attempts.username = excluded.username;
  get diagnostics n = row_count;
  return n;
end $$;

-- Save the state document, but only if it is newer than the stored one.
-- Returns whatever is stored afterwards, so the caller can tell if it lost the race.
-- Refused (errcode FC409) if it would lose answers of an unfinished quiz: for every save the
-- stored document holds, a save of the same run in the new document must keep every answered
-- question. The caller must then fetch the stored document, merge, and try again.
-- Same run: the same runId; saves from before run ids (no runId on either side) by their questions.
-- A save missing from the new document is fine (the quiz was finished or discarded).
create or replace function public.fc_lost_answers(p_old jsonb, p_new jsonb)
returns text
language sql immutable
as $$
  select string_agg(o.slot, ', ')
  from jsonb_each(coalesce(p_old -> 'saves', '{}'::jsonb)) as o(slot, v)
  join jsonb_each(coalesce(p_new -> 'saves', '{}'::jsonb)) as n(slot, v) using (slot)
  where jsonb_typeof(o.v) = 'object' and jsonb_typeof(n.v) = 'object'
    and case when coalesce(o.v ->> 'runId', n.v ->> 'runId') is not null
             then o.v ->> 'runId' is not distinct from n.v ->> 'runId'
             else o.v -> 'questions' = n.v -> 'questions' end
    and exists (select 1 from jsonb_object_keys(coalesce(o.v -> 'answers', '{}'::jsonb)) k
                where not coalesce(n.v -> 'answers', '{}'::jsonb) ? k)
$$;

create or replace function public.fc_put_state(p_username text, p_state jsonb, p_updated_at bigint)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  u text := fc_user(p_username);
  v_old jsonb;
  lost text;
begin
  if pg_column_size(p_state) > 2000000 then
    raise exception 'state too large' using errcode = '22023';
  end if;
  perform fc_touch(u);
  select s.state into v_old from user_state s where s.username = u for update;
  lost := fc_lost_answers(v_old, p_state);
  if lost is not null then
    raise exception 'stale_answers: this device has fewer answers than the cloud for %', lost
      using errcode = 'FC409', hint = 'fetch the stored state, merge, and save again';
  end if;
  insert into user_state (username, state, updated_at)
  values (u, coalesce(p_state, '{}'::jsonb), p_updated_at)
  on conflict (username) do update
    set state = excluded.state, updated_at = excluded.updated_at
    where user_state.updated_at < excluded.updated_at;
  return (select jsonb_build_object('state', s.state, 'updated_at', s.updated_at)
          from user_state s where s.username = u);
end $$;

-- "Clear history" for one question set: delete its attempts finished up to p_before.
create or replace function public.fc_delete_attempts(p_username text, p_exam_key text,
                                                     p_deck_key text, p_before bigint)
returns int
language plpgsql security definer set search_path = public
as $$
declare
  u text := fc_user(p_username);
  n int;
begin
  perform fc_touch(u);
  delete from attempts
  where username = u and exam_key = p_exam_key and deck_key = p_deck_key and finished_at <= p_before;
  get diagnostics n = row_count;
  return n;
end $$;

-- Signing in: the attempts saved under this browser's device id move to the username. The device's
-- state document is dropped, because the browser holds it and merges it into the account itself.
-- Only device ids can be claimed, never another username.
create or replace function public.fc_claim_device(p_device text, p_username text)
returns int
language plpgsql security definer set search_path = public
as $$
declare
  d text := fc_user(p_device);
  u text := fc_user(p_username);
  n int;
begin
  if d !~ '^dev_[0-9a-f]{28}$' or u ~ '^dev_[0-9a-f]{28}$' then
    raise exception 'expected a device id and a username' using errcode = '22023';
  end if;
  perform fc_touch(u);
  update attempts set username = u where username = d;
  get diagnostics n = row_count;
  delete from user_state    where username = d;
  delete from user_activity where username = d;
  return n;
end $$;

-- Delete everything of whoever has not used the app for 1 month. Returns how many were removed.
create or replace function public.fc_purge_inactive()
returns int
language plpgsql security definer set search_path = public
as $$
declare gone text[];
begin
  with d as (
    delete from user_activity where last_active_at < now() - interval '1 month' returning username
  )
  select coalesce(array_agg(username), '{}') into gone from d;
  delete from attempts   where username = any (gone);
  delete from user_state where username = any (gone);
  return cardinality(gone);
end $$;

-- Every day at 19:00 UTC (02:00 in Vietnam). Scheduling the same name again replaces the job.
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule('freecram-purge-inactive', '0 19 * * *', 'select public.fc_purge_inactive()');
  else
    raise warning 'pg_cron is not available: inactive history will not be deleted automatically';
  end if;
end $$;

-- Supabase grants new functions to anon by default, so internal ones are revoked by name.
revoke all on function public.fc_touch(text)          from public, anon, authenticated;
revoke all on function public.fc_purge_inactive()     from public, anon, authenticated;
revoke all on function public.fc_claim_device(text, text)             from public;
grant execute on function public.fc_claim_device(text, text)             to anon, authenticated;
revoke all on function public.fc_get_user_data(text)                  from public;
revoke all on function public.fc_push_attempts(text, jsonb)           from public;
revoke all on function public.fc_put_state(text, jsonb, bigint)       from public;
revoke all on function public.fc_lost_answers(jsonb, jsonb)          from public;
revoke all on function public.fc_delete_attempts(text, text, text, bigint) from public;
grant execute on function public.fc_get_user_data(text)                  to anon, authenticated;
grant execute on function public.fc_push_attempts(text, jsonb)           to anon, authenticated;
grant execute on function public.fc_put_state(text, jsonb, bigint)       to anon, authenticated;
grant execute on function public.fc_delete_attempts(text, text, text, bigint) to anon, authenticated;

-- ---------------------------------------------------------------------------------------
-- Lessons and the question bank. Copied from / to quiz-app/data/ by scripts/seed_questions.py.
-- Same rule as above: no direct table access; the app reads through fc_get_lessons() (start page)
-- and fc_get_bank() (exam page).
-- ---------------------------------------------------------------------------------------
create table if not exists public.lessons (
  lesson_key  text    primary key,
  kind        text    not null check (kind in ('exam', 'study')),
  title       text    not null,
  label       text    not null,
  description text    not null default '',
  page_url    text,                                  -- study lessons: their page, relative to the site
  meta        jsonb   not null default '{}'::jsonb,  -- exams: { blueprint, examInfo, newQuestions? }
  sort_order  int     not null default 0,
  is_visible  boolean not null default true,         -- hidden lessons stay in the DB but not in the app
  check (kind = 'exam' or page_url is not null)
);

-- Every question once, whatever number of decks it is in.
create table if not exists public.questions (
  id           bigint generated by default as identity primary key,
  lesson_key   text  not null references public.lessons (lesson_key) on delete cascade,
  section      text,
  exam_section text,
  question     text  not null,
  options      jsonb not null,                       -- [{letter, text}]
  answer       text  not null,
  answer_text  text,
  explanation  text,
  unique (lesson_key, id)
);

create table if not exists public.decks (
  lesson_key text not null references public.lessons (lesson_key) on delete cascade,
  deck_key   text not null,
  label      text not null,
  sort_order int  not null default 0,
  primary key (lesson_key, deck_key)
);

-- Which questions a deck has. question_no is the id the app and the study history use for the
-- question inside this deck, so it must not change; position is the order and may.
create table if not exists public.deck_questions (
  lesson_key  text   not null,
  deck_key    text   not null,
  question_no int    not null,
  position    int    not null,
  question_id bigint not null,
  primary key (lesson_key, deck_key, question_no),
  foreign key (lesson_key, deck_key) references public.decks (lesson_key, deck_key) on delete cascade,
  foreign key (lesson_key, question_id) references public.questions (lesson_key, id) on delete cascade
);
create index if not exists deck_questions_question_idx on public.deck_questions (lesson_key, question_id);

alter table public.lessons        enable row level security;
alter table public.questions      enable row level security;
alter table public.decks          enable row level security;
alter table public.deck_questions enable row level security;
revoke all on public.lessons, public.questions, public.decks, public.deck_questions from anon, authenticated;

-- The start page: [{ key, kind, title, label, description, pageUrl }]
create or replace function public.fc_get_lessons()
returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object(
           'key', l.lesson_key, 'kind', l.kind, 'title', l.title, 'label', l.label,
           'description', l.description, 'pageUrl', l.page_url) order by l.sort_order), '[]'::json)
  from public.lessons l
  where l.is_visible;
$$;

-- Only for browsers that still have an older version of the app; the app now uses fc_get_bank().
-- json (not jsonb) so exams and decks keep their sort_order.
-- All visible exams with the questions written out per deck:
-- { examKey: { title, label, meta, decks: { deckKey: { label, questions: [...] } } } }
create or replace function public.fc_get_exams()
returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_object_agg(l.lesson_key, json_build_object(
           'title', l.title,
           'label', l.label,
           'meta',  l.meta,
           'decks', coalesce((
             select json_object_agg(d.deck_key, json_build_object(
                      'label', d.label,
                      'questions', coalesce((
                        select jsonb_agg(jsonb_build_object(
                                 'id', dq.question_no, 'section', q.section, 'examSection', q.exam_section,
                                 'question', q.question, 'options', q.options, 'answer', q.answer,
                                 'answerText', q.answer_text, 'explanation', q.explanation)
                               order by dq.position)
                        from public.deck_questions dq
                        join public.questions q on q.id = dq.question_id
                        where dq.lesson_key = d.lesson_key and dq.deck_key = d.deck_key), '[]'::jsonb))
                    order by d.sort_order)
             from public.decks d where d.lesson_key = l.lesson_key), '{}'::json))
         order by l.sort_order), '{}'::json)
  from public.lessons l
  where l.is_visible and l.kind = 'exam';
$$;

-- The same exams for the app, with every question once: decks list [number in the deck, question id].
-- { version, exams: { examKey: { title, label, meta, questions: { id: {...} }, decks: { deckKey: { label, questions: [[no, id]] } } } } }
-- A browser that sends the version it already has gets only { version } back.
create or replace function public.fc_get_bank(p_version text default null)
returns json
language sql stable security definer set search_path = public as $$
  with bank as materialized (
    select coalesce(json_object_agg(l.lesson_key, json_build_object(
             'title', l.title,
             'label', l.label,
             'meta',  l.meta,
             'questions', coalesce((
               select json_object_agg(q.id, json_build_object(
                        'section', q.section, 'examSection', q.exam_section, 'question', q.question,
                        'options', q.options, 'answer', q.answer, 'answerText', q.answer_text,
                        'explanation', q.explanation) order by q.id)
               from public.questions q
               where q.lesson_key = l.lesson_key
                 and exists (select 1 from public.deck_questions dq
                             where dq.lesson_key = q.lesson_key and dq.question_id = q.id)), '{}'::json),
             'decks', coalesce((
               select json_object_agg(d.deck_key, json_build_object(
                        'label', d.label,
                        'questions', coalesce((
                          select json_agg(json_build_array(dq.question_no, dq.question_id) order by dq.position)
                          from public.deck_questions dq
                          where dq.lesson_key = d.lesson_key and dq.deck_key = d.deck_key), '[]'::json))
                      order by d.sort_order)
               from public.decks d where d.lesson_key = l.lesson_key), '{}'::json))
           order by l.sort_order), '{}'::json) as exams
    from public.lessons l
    where l.is_visible and l.kind = 'exam'
  ), v as (select md5(exams::text) as version from bank)
  select case when v.version = p_version then json_build_object('version', v.version)
              else json_build_object('version', v.version, 'exams', bank.exams) end
  from bank, v;
$$;

revoke all on function public.fc_get_lessons() from public;
revoke all on function public.fc_get_exams()   from public;
grant execute on function public.fc_get_lessons() to anon, authenticated;
grant execute on function public.fc_get_exams()   to anon, authenticated;
revoke all on function public.fc_get_bank(text) from public;
grant execute on function public.fc_get_bank(text) to anon, authenticated;
