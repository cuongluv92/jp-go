-- Server-side private PDF review staging, not visible to app clients.
create table if not exists public.jp_jlpt_import_review_pages (
  slug text not null check(slug ~ '^n[1-5]-20[0-9]{2}(-[0-9]{2})?$'),
  source_sha256 text not null check(source_sha256 ~ '^[a-f0-9]{64}$'),
  page_no integer not null check(page_no between 1 and 120),
  page_count integer not null check(page_count between 1 and 120),
  extracted_text text not null default '' check(octet_length(extracted_text)<=100000),
  preview_base64 text not null check(octet_length(preview_base64)<=800000),
  created_at timestamptz not null default now(),
  primary key(slug,source_sha256,page_no)
);
alter table public.jp_jlpt_import_review_pages enable row level security;
revoke all on public.jp_jlpt_import_review_pages from public,anon,authenticated;
grant select,insert on public.jp_jlpt_import_review_pages to service_role;
