-- IEA backend: one small table of site content, editable from /admin.
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Replace the email below if your admin login uses a different one.

create table if not exists public.site_content (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- Everyone (the public website) can read.
drop policy if exists "public read" on public.site_content;
create policy "public read" on public.site_content
  for select to anon, authenticated using (true);

-- Only the admin login can write.
drop policy if exists "admin insert" on public.site_content;
create policy "admin insert" on public.site_content
  for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'subedieron44@gmail.com');

drop policy if exists "admin update" on public.site_content;
create policy "admin update" on public.site_content
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'subedieron44@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'subedieron44@gmail.com');

drop policy if exists "admin delete" on public.site_content;
create policy "admin delete" on public.site_content
  for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'subedieron44@gmail.com');
