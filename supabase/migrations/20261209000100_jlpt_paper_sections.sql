-- Preserve original whole-paper attempts and answer indexes as a recoverable archive.
lock table public.jp_private_paper_runs, public.jp_private_paper_responses in share row exclusive mode;
alter table public.jp_private_paper_runs add column part text not null default 'legacy'
  check (part in ('legacy','theory','listening'));
drop index public.jp_private_paper_open_run;
create unique index jp_private_paper_open_section on public.jp_private_paper_runs(owner_id,paper_id,part) where completed_at is null;
do $$
declare old_run record; new_id uuid; section_name text;
begin
  for old_run in select r.*,p.questions from public.jp_private_paper_runs r join public.jp_private_papers p on p.id=r.paper_id where r.part='legacy' loop
    foreach section_name in array array['theory','listening'] loop
      if section_name='listening' and old_run.completed_at is null and not exists (
        select from public.jp_private_paper_responses where run_id=old_run.id and old_run.questions->question_index->>'section'='聴解'
      ) then continue; end if;
      insert into public.jp_private_paper_runs(owner_id,paper_id,created_at,completed_at,part)
        values(old_run.owner_id,old_run.paper_id,old_run.created_at,old_run.completed_at,section_name) returning id into new_id;
      insert into public.jp_private_paper_responses(run_id,question_index,choice)
        select new_id,question_index,choice from public.jp_private_paper_responses
        where run_id=old_run.id and ((old_run.questions->question_index->>'section'='聴解')=(section_name='listening'));
    end loop;
  end loop;
end $$;
alter table public.jp_private_paper_runs alter column part set default 'theory';
grant insert(part) on public.jp_private_paper_runs to authenticated;
alter policy start_own_run on public.jp_private_paper_runs with check (
  owner_id=(select auth.uid()) and part in ('theory','listening') and exists(select from public.jp_private_papers p where p.id=paper_id)
);
alter table public.jp_private_papers drop constraint jp_private_papers_level_check;
alter table public.jp_private_papers add constraint jp_private_papers_level_check check(level in ('N5','N4','N3','N2','N1'));
