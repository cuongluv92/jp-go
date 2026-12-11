-- Proposed rollout SQL. Do not execute before CI and authorization/owner checks.
-- Only the existing owner-scoped review RPC exposes the structured content.
-- Explicit release status is required; staged and source-conflict records stay hidden.
-- Internal source metadata is not returned. Scope this rollout to the current paper.
-- The initial view returns a boolean flag, not private study data.
BEGIN;
CREATE OR REPLACE FUNCTION public.jp_private_paper_question_review(p_paper uuid, p_index integer, p_part text, p_run uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
 select jsonb_strip_nulls(jsonb_build_object(
   'explanation',q->'reviewDetail'->'explanation',
   'script',q->'reviewDetail'->'script',
   'translation',q->'reviewDetail'->'translation',
   'source',q->'reviewDetail'->'source',
   'studyV2',case when p.level='N5' and p.slug='n5-2010-2011' and q->'reviewDetail'->'studyV2'->>'status'='released' and q->'reviewDetail'->'studyV2'->'version'='2'::jsonb then (q->'reviewDetail'->'studyV2') - 'sourceCheck' - 'status' - 'sourceAudit' else null end
 ) || case when (p.level='N5' or (p.slug='n4-2013-07' and p_index in (0,9,15,25,30,35,50,55,60,64,68,70,78,85,90) and q->'reviewDetail'->'pilotV01'='true'::jsonb)) then jsonb_build_object(
   'furigana',q->'reviewDetail'->'furigana',
   'optionAnalysis',q->'reviewDetail'->'optionAnalysis',
   'grammar',q->'reviewDetail'->'grammar',
   'vocabulary',q->'reviewDetail'->'vocabulary',
   'transcript',q->'reviewDetail'->'transcript'
 ) else '{}'::jsonb end)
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
    and (p.slug<>'n5-2010-2011' or q->>'introducedAt' is null or r.created_at >= (q->>'introducedAt')::timestamptz)
 ))
$function$;

CREATE OR REPLACE FUNCTION public.jp_private_paper_review_view(p_slug text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
 select jsonb_build_object('id',p.id,'title',p.title,'level',p.level,
 'exam_period',p.exam_period,'exam_minutes',p.exam_minutes,'questions',
 coalesce((select jsonb_agg(
  (q - 'reviewDetail') || jsonb_build_object('reviewAvailable',jsonb_build_object(
   'studyV2',coalesce(p.level='N5' and p.slug='n5-2010-2011' and q->'reviewDetail'->'studyV2'->>'status'='released' and q->'reviewDetail'->'studyV2'->'version'='2'::jsonb,false),
   'explanation',coalesce(jsonb_typeof(q->'reviewDetail'->'explanation')='string' and length(btrim(q->'reviewDetail'->>'explanation'))>0,false),
   'script',coalesce(
     (jsonb_typeof(q->'reviewDetail'->'script')='string' and length(btrim(q->'reviewDetail'->>'script'))>0)
     or case when (p.level='N5' or (p.slug='n4-2013-07' and ord-1 in (0,9,15,25,30,35,50,55,60,64,68,70,78,85,90) and q->'reviewDetail'->'pilotV01'='true'::jsonb)) and jsonb_typeof(q->'reviewDetail'->'transcript')='array' then exists(select 1 from jsonb_array_elements(q->'reviewDetail'->'transcript') line where jsonb_typeof(line->'japanese')='string' and length(btrim(line->>'japanese'))>0) else false end,false),
   'translation',coalesce(
     (jsonb_typeof(q->'reviewDetail'->'translation')='string' and length(btrim(q->'reviewDetail'->>'translation'))>0)
     or case when (p.level='N5' or (p.slug='n4-2013-07' and ord-1 in (0,9,15,25,30,35,50,55,60,64,68,70,78,85,90) and q->'reviewDetail'->'pilotV01'='true'::jsonb)) and jsonb_typeof(q->'reviewDetail'->'transcript')='array' then exists(
       select 1 from jsonb_array_elements(q->'reviewDetail'->'transcript') line
       where jsonb_typeof(line->'translation')='string' and length(btrim(line->>'translation'))>0 and jsonb_typeof(line->'japanese')='string' and length(btrim(line->>'japanese'))>0
     ) else false end,false)
  ) || case when (p.level='N5' or (p.slug='n4-2013-07' and ord-1 in (0,9,15,25,30,35,50,55,60,64,68,70,78,85,90) and q->'reviewDetail'->'pilotV01'='true'::jsonb)) then jsonb_build_object(
   'furigana',coalesce(
     jsonb_typeof(q->'reviewDetail'->'furigana')='object' and (
       length(btrim(q->'reviewDetail'->'furigana'->>'prompt'))>0
       or length(btrim(q->'reviewDetail'->'furigana'->>'passage'))>0
       or case when jsonb_typeof(q->'reviewDetail'->'furigana'->'options')='array' then jsonb_array_length(q->'reviewDetail'->'furigana'->'options')>0 else false end
     ),false),
   'optionAnalysis',coalesce(case when jsonb_typeof(q->'reviewDetail'->'optionAnalysis')='array' then jsonb_array_length(q->'reviewDetail'->'optionAnalysis')>0 else false end,false),
   'grammar',coalesce(case when jsonb_typeof(q->'reviewDetail'->'grammar')='array' then jsonb_array_length(q->'reviewDetail'->'grammar')>0 else false end,false),
   'vocabulary',coalesce(case when jsonb_typeof(q->'reviewDetail'->'vocabulary')='array' then jsonb_array_length(q->'reviewDetail'->'vocabulary')>0 else false end,false)
  ) else '{}'::jsonb end) order by ord)
  from jsonb_array_elements(p.questions) with ordinality as x(q,ord)), '[]'::jsonb))
 from public.jp_private_papers p
 where p.slug=p_slug and p.ready and p.owner_id=(select auth.uid())
$function$;
-- Preserve original attempt membership if restored questions are appended.
CREATE OR REPLACE FUNCTION public.jp_private_paper_response_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare r record; q jsonb; sec text;
begin
 select rr.part,rr.deadline_at,rr.completed_at,rr.paper_id,rr.created_at,p.slug, p.questions->new.question_index->>'introducedAt' as introduced_at into r from public.jp_private_paper_runs rr join public.jp_private_papers p on p.id=rr.paper_id where rr.id=new.run_id;
 if not found or r.completed_at is not null then raise exception 'Attempt is closed'; end if;
 -- For the restored workbook only, never accept newly introduced items into an older attempt.
 if r.slug='n5-2010-2011' and r.introduced_at is not null and r.created_at < r.introduced_at::timestamptz then raise exception 'Question was not part of this attempt'; end if;
 if r.deadline_at is null then return new; end if;
 -- Serialize timed answer writes against submission and check the real clock after lock acquisition.
 select rr.part,rr.deadline_at,rr.completed_at,rr.paper_id,rr.created_at,p.slug,p.questions->new.question_index->>'introducedAt' as introduced_at into r from public.jp_private_paper_runs rr join public.jp_private_papers p on p.id=rr.paper_id where rr.id=new.run_id for update of rr;
 if not found or r.completed_at is not null or clock_timestamp()>=r.deadline_at then raise exception 'Exam time is over'; end if;
 if r.slug='n5-2010-2011' and r.introduced_at is not null and r.created_at < r.introduced_at::timestamptz then raise exception 'Question was not part of this attempt'; end if;
 select p.questions->new.question_index into q from public.jp_private_papers p where p.id=r.paper_id;
 sec:=q->>'section';
 if q is null or sec is null or new.choice<0 or new.choice>=jsonb_array_length(q->'options') or
   not (case r.part when 'mock_vocab' then sec='文字・語彙' when 'mock_grammar_reading' then sec not in ('文字・語彙','聴解') when 'mock_theory' then sec<>'聴解' when 'mock_listening' then sec='聴解' else false end)
 then raise exception 'Question is outside this exam section'; end if;
 return new;
end $function$;
COMMIT;
