-- Only the importer creates papers and maps storage objects to a paper.
create table public.jp_private_papers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null,
  title text not null,
  level text not null check (level in ('N5','N4')),
  questions jsonb not null check (jsonb_typeof(questions) = 'array'),
  ready boolean not null default false,
  unique (owner_id,slug),
  unique (owner_id,id)
);
create table public.jp_private_paper_assets (
  id uuid primary key default gen_random_uuid(),
  paper_id uuid not null references public.jp_private_papers(id) on delete cascade,
  object_key text not null unique check (object_key like 'private-jlpt/%')
);
create index on public.jp_private_paper_assets(paper_id);
create table public.jp_private_paper_runs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  paper_id uuid not null,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  foreign key (owner_id,paper_id) references public.jp_private_papers(owner_id,id) on delete cascade
);
create unique index jp_private_paper_open_run on public.jp_private_paper_runs(owner_id,paper_id) where completed_at is null;
create table public.jp_private_paper_responses (
  run_id uuid not null references public.jp_private_paper_runs(id) on delete cascade,
  question_index integer not null check (question_index >= 0),
  choice integer not null check (choice between 0 and 3),
  primary key (run_id,question_index)
);
alter table public.jp_private_papers enable row level security;
alter table public.jp_private_paper_assets enable row level security;
alter table public.jp_private_paper_runs enable row level security;
alter table public.jp_private_paper_responses enable row level security;
revoke all on public.jp_private_papers,public.jp_private_paper_assets,public.jp_private_paper_runs,public.jp_private_paper_responses from public,anon,authenticated;
grant select on public.jp_private_papers,public.jp_private_paper_assets,public.jp_private_paper_runs,public.jp_private_paper_responses to authenticated;
grant insert (paper_id) on public.jp_private_paper_runs to authenticated;
grant update (completed_at) on public.jp_private_paper_runs to authenticated;
grant insert (run_id,question_index,choice), update (choice,run_id,question_index) on public.jp_private_paper_responses to authenticated;
create policy read_own_papers on public.jp_private_papers for select to authenticated using (owner_id = (select auth.uid()) and ready);
create policy read_own_assets on public.jp_private_paper_assets for select to authenticated using (exists(select 1 from public.jp_private_papers p where p.id=paper_id));
create policy read_own_runs on public.jp_private_paper_runs for select to authenticated using (owner_id=(select auth.uid()));
create policy start_own_run on public.jp_private_paper_runs for insert to authenticated with check (owner_id=(select auth.uid()) and exists(select 1 from public.jp_private_papers p where p.id=paper_id));
create policy finish_own_run on public.jp_private_paper_runs for update to authenticated using(owner_id=(select auth.uid()) and completed_at is null) with check(owner_id=(select auth.uid()) and completed_at is not null);
create policy read_own_responses on public.jp_private_paper_responses for select to authenticated using(exists(select 1 from public.jp_private_paper_runs r where r.id=run_id));
create policy insert_open_response on public.jp_private_paper_responses for insert to authenticated with check(exists(select 1 from public.jp_private_paper_runs r where r.id=run_id and r.completed_at is null));
create policy update_open_response on public.jp_private_paper_responses for update to authenticated using(exists(select 1 from public.jp_private_paper_runs r where r.id=run_id and r.completed_at is null)) with check(exists(select 1 from public.jp_private_paper_runs r where r.id=run_id and r.completed_at is null));
