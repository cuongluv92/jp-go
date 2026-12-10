-- Additive read-only projections. No table, ownership, grant or RLS changes to existing data.
-- reviewDetail remains nested in each existing question, keyed by its unchanged array index.
create or replace function public.jp_private_paper_review_view(p_slug text)
returns jsonb
language sql stable security invoker
set search_path = ''
as $$
 select jsonb_build_object('id',p.id,'title',p.title,'level',p.level,
 'exam_period',p.exam_period,'exam_minutes',p.exam_minutes,'questions',
 coalesce((select jsonb_agg(
  (q - 'reviewDetail') || jsonb_build_object('reviewAvailable',jsonb_build_object(
   'explanation',coalesce(jsonb_typeof(q->'reviewDetail'->'explanation')='string' and length(btrim(q->'reviewDetail'->>'explanation'))>0,false),
   'script',coalesce(
     (jsonb_typeof(q->'reviewDetail'->'script')='string' and length(btrim(q->'reviewDetail'->>'script'))>0)
     or (jsonb_typeof(q->'reviewDetail'->'transcript')='array' and jsonb_array_length(q->'reviewDetail'->'transcript')>0),false),
   'translation',coalesce(
     (jsonb_typeof(q->'reviewDetail'->'translation')='string' and length(btrim(q->'reviewDetail'->>'translation'))>0)
     or case when jsonb_typeof(q->'reviewDetail'->'transcript')='array' then exists(
       select 1 from jsonb_array_elements(q->'reviewDetail'->'transcript') line
       where length(btrim(line->>'translation'))>0
     ) else false end,false),
   'furigana',coalesce(
     (jsonb_typeof(q->'reviewDetail'->'furigana')='object' and (
       length(btrim(q->'reviewDetail'->'furigana'->>'prompt'))>0
       or length(btrim(q->'reviewDetail'->'furigana'->>'passage'))>0
       or (jsonb_typeof(q->'reviewDetail'->'furigana'->'options')='array' and jsonb_array_length(q->'reviewDetail'->'furigana'->'options')>0)
     ))
     or case when jsonb_typeof(q->'reviewDetail'->'transcript')='array' then exists(
       select 1 from jsonb_array_elements(q->'reviewDetail'->'transcript') line
       where length(btrim(line->>'furiganaText'))>0
     ) else false end,false),
   'optionAnalysis',coalesce(jsonb_typeof(q->'reviewDetail'->'optionAnalysis')='array' and jsonb_array_length(q->'reviewDetail'->'optionAnalysis')>0,false),
   'grammar',coalesce(jsonb_typeof(q->'reviewDetail'->'grammar')='array' and jsonb_array_length(q->'reviewDetail'->'grammar')>0,false),
   'vocabulary',coalesce(jsonb_typeof(q->'reviewDetail'->'vocabulary')='array' and jsonb_array_length(q->'reviewDetail'->'vocabulary')>0,false)
  )) order by ord)
  from jsonb_array_elements(p.questions) with ordinality as x(q,ord)), '[]'::jsonb))
 from public.jp_private_papers p
 where p.slug=p_slug and p.ready and p.owner_id=(select auth.uid())
$$;
revoke all on function public.jp_private_paper_review_view(text) from public, anon;
grant execute on function public.jp_private_paper_review_view(text) to authenticated;

create or replace function public.jp_private_paper_question_review(p_paper uuid,p_index integer,p_part text,p_run uuid default null)
returns jsonb
language sql stable security invoker
set search_path = ''
as $$
 select jsonb_strip_nulls(jsonb_build_object(
   'explanation',q->'reviewDetail'->'explanation',
   'script',q->'reviewDetail'->'script',
   'translation',q->'reviewDetail'->'translation',
   'source',q->'reviewDetail'->'source',
   'furigana',q->'reviewDetail'->'furigana',
   'optionAnalysis',q->'reviewDetail'->'optionAnalysis',
   'grammar',q->'reviewDetail'->'grammar',
   'vocabulary',q->'reviewDetail'->'vocabulary',
   'transcript',q->'reviewDetail'->'transcript'
 ))
 from public.jp_private_papers p
 cross join lateral (select p.questions->p_index as q) x
 where p.id=p_paper and p.ready and p.owner_id=(select auth.uid())
 and p_index>=0 and p_index<jsonb_array_length(p.questions)
 and case p_part
   when 'theory' then q->>'section'<>'聴解'
   when 'listening' then q->>'section'='聴解'
   when 'mock_vocab' then q->>'section'='文字・語彙'
   when 'mock_grammar_reading' then q->>'section' not in ('文字・語彙','聴解')
   when 'mock_theory' then q->>'section'<>'聴解'
   when 'mock_listening' then q->>'section'='聴解'
   else false end
 and (p_part in ('theory','listening') or exists (
   select 1 from public.jp_private_paper_runs r
   where r.id=p_run and r.paper_id=p.id and r.owner_id=(select auth.uid())
    and r.part=p_part and r.completed_at is not null
 ))
$$;
revoke all on function public.jp_private_paper_question_review(uuid,integer,text,uuid) from public, anon;
grant execute on function public.jp_private_paper_question_review(uuid,integer,text,uuid) to authenticated;
