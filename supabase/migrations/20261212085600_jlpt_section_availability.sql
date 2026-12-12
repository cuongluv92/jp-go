-- Additive availability guard. No paper data, media, owner or run mutation.
-- A ready row is a released projection: never expose an unreviewed section in that row.
create function public.jp_private_paper_catalog(p_level text)
returns table(slug text,title text,theory_count integer,listening_count integer,listening_ready boolean)
language sql stable security invoker set search_path = ''
as $$
  select p.slug,p.title,c.theory_count,c.listening_count,
    c.listening_count>0 and (select count(*) from public.jp_private_paper_assets a
       where a.paper_id=p.id and a.object_key ~* '\.(mp3|m4a|ogg)$')=1
  from public.jp_private_papers p
  cross join lateral (
    select (count(*) filter(where q->>'section'<>'聴解'))::integer theory_count,
           (count(*) filter(where q->>'section'='聴解'))::integer listening_count
    from jsonb_array_elements(p.questions) q
  ) c
  where p.ready and p.owner_id=(select auth.uid()) and p.level=p_level
  order by p.slug
$$;
revoke all on function public.jp_private_paper_catalog(text) from public, anon;
grant execute on function public.jp_private_paper_catalog(text) to authenticated;

-- Intersects the existing ownership/part/timing policy; does not broaden access.
create policy jlpt_run_section_available on public.jp_private_paper_runs
as restrictive for insert to authenticated
with check (exists (
  select 1 from public.jp_private_papers p
  where p.id=jp_private_paper_runs.paper_id and p.ready
    and p.owner_id=(select auth.uid())
    and exists (select 1 from jsonb_array_elements(p.questions) q where
      case jp_private_paper_runs.part
        when 'mock_vocab' then q->>'section'='文字・語彙'
        when 'mock_grammar_reading' then q->>'section' not in ('文字・語彙','聴解')
        when 'mock_theory' then q->>'section'<>'聴解'
        when 'theory' then q->>'section'<>'聴解'
        when 'listening' then q->>'section'='聴解'
        when 'mock_listening' then q->>'section'='聴解'
        else false end)
    and (jp_private_paper_runs.part not in ('listening','mock_listening') or
      (select count(*) from public.jp_private_paper_assets a
       where a.paper_id=p.id and a.object_key ~* '\.(mp3|m4a|ogg)$')=1)
));
