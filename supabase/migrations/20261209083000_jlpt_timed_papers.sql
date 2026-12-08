-- Private JLPT timed attempts; existing practice runs and responses are untouched.
alter table public.jp_private_papers add column exam_period text;
alter table public.jp_private_papers add column exam_minutes jsonb check (exam_minutes is null or jsonb_typeof(exam_minutes)='object');
update public.jp_private_papers set exam_period='2010–2011', exam_minutes='{"mock_vocab":25,"mock_grammar_reading":50,"mock_listening":30}'::jsonb where slug='n5-2010-2011' and level='N5';
update public.jp_private_papers set exam_period='2010–2011', exam_minutes='{"mock_vocab":30,"mock_grammar_reading":60,"mock_listening":35}'::jsonb where slug='n4-2010-2011' and level='N4';
grant select(exam_period,exam_minutes) on public.jp_private_papers to authenticated;
alter table public.jp_private_paper_runs add column deadline_at timestamptz;
grant select(deadline_at) on public.jp_private_paper_runs to authenticated;
alter table public.jp_private_paper_runs drop constraint jp_private_paper_runs_part_check;
alter table public.jp_private_paper_runs add constraint jp_private_paper_runs_part_check check(part in ('legacy','theory','listening','mock_vocab','mock_grammar_reading','mock_theory','mock_listening'));
alter table public.jp_private_paper_runs add constraint jp_private_paper_deadline_check check((part in ('mock_vocab','mock_grammar_reading','mock_theory','mock_listening'))=(deadline_at is not null));
alter policy start_own_run on public.jp_private_paper_runs with check (
 owner_id=(select auth.uid()) and part in ('theory','listening','mock_vocab','mock_grammar_reading','mock_theory','mock_listening') and
 exists(select from public.jp_private_papers p where p.id=paper_id and (jp_private_paper_runs.part in ('theory','listening') or p.exam_minutes ? jp_private_paper_runs.part))
);
create function public.jp_private_paper_deadline() returns trigger language plpgsql security invoker set search_path='' as $$
declare minutes integer; lvl text; ts timestamptz;
begin
 if new.part not in ('mock_vocab','mock_grammar_reading','mock_theory','mock_listening') then return new; end if;
 ts:=clock_timestamp();
 if TG_OP='INSERT' then
   select (p.exam_minutes->>new.part)::integer,p.level into minutes,lvl from public.jp_private_papers p where p.id=new.paper_id and p.owner_id=new.owner_id and p.ready;
   if minutes is null or minutes<1 or minutes>180 or
     (new.part='mock_theory' and lvl not in ('N1','N2')) or
     (new.part in ('mock_vocab','mock_grammar_reading') and lvl not in ('N3','N4','N5')) then raise exception 'Exam duration is not verified'; end if;
   new.created_at:=ts;
   new.deadline_at:=ts+make_interval(mins=>minutes);
   new.completed_at:=null;
 elsif new.completed_at is not null then
   new.completed_at:=least(ts,old.deadline_at);
 end if;
 return new;
end $$;
revoke all on function public.jp_private_paper_deadline() from public,anon,authenticated;
create trigger jp_private_paper_deadline_guard before insert or update of completed_at on public.jp_private_paper_runs for each row execute function public.jp_private_paper_deadline();

create function public.jp_private_paper_response_guard() returns trigger language plpgsql security invoker set search_path='' as $$
declare r record; q jsonb; sec text;
begin
 select part,deadline_at,completed_at,paper_id into r from public.jp_private_paper_runs where id=new.run_id;
 if not found or r.completed_at is not null then raise exception 'Attempt is closed'; end if;
 if r.deadline_at is null then return new; end if;
 -- Serialize timed answer writes against submission and check the real clock after lock acquisition.
 select part,deadline_at,completed_at,paper_id into r from public.jp_private_paper_runs where id=new.run_id for update;
 if not found or r.completed_at is not null or clock_timestamp()>=r.deadline_at then raise exception 'Exam time is over'; end if;
 select p.questions->new.question_index into q from public.jp_private_papers p where p.id=r.paper_id;
 sec:=q->>'section';
 if q is null or sec is null or new.choice<0 or new.choice>=jsonb_array_length(q->'options') or
   not (case r.part when 'mock_vocab' then sec='文字・語彙' when 'mock_grammar_reading' then sec not in ('文字・語彙','聴解') when 'mock_theory' then sec<>'聴解' when 'mock_listening' then sec='聴解' else false end)
 then raise exception 'Question is outside this exam section'; end if;
 return new;
end $$;
revoke all on function public.jp_private_paper_response_guard() from public,anon,authenticated;
create trigger jp_private_paper_response_guard before insert or update on public.jp_private_paper_responses for each row execute function public.jp_private_paper_response_guard();

-- Reconcile expired runs on every timed load/sync. No answers can be written after the deadline,
-- even if a browser is closed or offline. RLS scopes all rows to the authenticated owner.
create function public.jp_private_paper_sync(p_paper uuid,p_part text) returns jsonb language plpgsql security invoker set search_path='' as $$
declare out_runs jsonb;
begin
 if auth.uid() is null or p_part not in ('mock_vocab','mock_grammar_reading','mock_theory','mock_listening') then raise exception 'Invalid timed attempt'; end if;
 update public.jp_private_paper_runs set completed_at=deadline_at where paper_id=p_paper and part=p_part and owner_id=auth.uid() and completed_at is null and deadline_at<=clock_timestamp();
 select coalesce(jsonb_agg(to_jsonb(r) || jsonb_build_object('jp_private_paper_responses',coalesce((select jsonb_agg(jsonb_build_object('question_index',a.question_index,'choice',a.choice)) from public.jp_private_paper_responses a where a.run_id=r.id),'[]'::jsonb)) order by r.created_at desc),'[]'::jsonb)
 into out_runs from (select id,created_at,completed_at,deadline_at from public.jp_private_paper_runs where paper_id=p_paper and part=p_part and owner_id=auth.uid()) r;
 return jsonb_build_object('server_now',clock_timestamp(),'runs',out_runs);
end $$;
revoke all on function public.jp_private_paper_sync(uuid,text) from public,anon,authenticated;
grant execute on function public.jp_private_paper_sync(uuid,text) to authenticated;
