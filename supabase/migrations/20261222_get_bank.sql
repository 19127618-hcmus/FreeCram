-- Adds one read-only function (also in schema.sql). No table or row is changed.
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
revoke all on function public.fc_get_bank(text) from public;
grant execute on function public.fc_get_bank(text) to anon, authenticated;
