-- Dynamic portfolio content. Run with the Supabase SQL editor or Supabase CLI.
create extension if not exists pgcrypto;

create table if not exists public.portfolio_content (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in (
    'profile','experience','education','certification','skill_category',
    'skill','project','language','award','publication'
  )),
  title text not null,
  data jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists portfolio_content_section_published_order_idx
  on public.portfolio_content(section, is_published, sort_order);

create or replace function public.set_portfolio_content_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists portfolio_content_updated_at on public.portfolio_content;
create trigger portfolio_content_updated_at
before update on public.portfolio_content
for each row execute function public.set_portfolio_content_updated_at();

alter table public.portfolio_content enable row level security;

-- Published records are readable by visitors.
drop policy if exists "Public can read published portfolio content" on public.portfolio_content;
create policy "Public can read published portfolio content"
on public.portfolio_content for select
using (is_published = true);

-- Only users whose Supabase app_metadata role is admin can manage records.
drop policy if exists "Admins manage portfolio content" on public.portfolio_content;
create policy "Admins manage portfolio content"
on public.portfolio_content for all
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Publicly readable media bucket; uploads and deletion remain admin-only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 10485760,
        array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;

drop policy if exists "Admins upload portfolio media" on storage.objects;
create policy "Admins upload portfolio media"
on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins read portfolio media" on storage.objects;
create policy "Admins read portfolio media"
on storage.objects for select to authenticated
using (bucket_id = 'portfolio-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins delete portfolio media" on storage.objects;
create policy "Admins delete portfolio media"
on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-media' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
