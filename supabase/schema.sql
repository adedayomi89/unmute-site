-- UNMUTE. database setup.
-- Run this ONCE: Supabase dashboard -> SQL Editor -> New query -> paste everything -> Run.
-- It is safe to run again (it drops and recreates the policies).

create extension if not exists pgcrypto;

-- 1. Kindness Wall: short public messages
create table if not exists public.wall_messages (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(body) between 2 and 160 and body !~* '(https?://|www\.)'),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Anonymous reflections shared from the Human Side page (hidden until YOU approve them)
create table if not exists public.reflections (
  id uuid primary key default gen_random_uuid(),
  theme text not null,
  body text not null check (char_length(body) between 10 and 600 and body !~* '(https?://|www\.)'),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Ambassador applications (only you can read these, in the dashboard)
create table if not exists public.ambassador_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 200),
  role text, organisation text, location text,
  motivation text check (char_length(motivation) <= 1500),
  created_at timestamptz not null default now()
);

-- 4. Pledges (first name is optional) and a public counter
create table if not exists public.pledges (
  id uuid primary key default gen_random_uuid(),
  first_name text check (char_length(first_name) <= 40),
  commitments int[] not null,
  created_at timestamptz not null default now()
);

-- 5. Email list
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) <= 200),
  created_at timestamptz not null default now()
);

-- 6. "Report this message" button on the wall (3 reports hides a message automatically)
create table if not exists public.wall_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.wall_messages(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.hide_reported() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.wall_reports where message_id = new.message_id) >= 3 then
    update public.wall_messages set approved = false where id = new.message_id;
  end if;
  return new;
end $$;
drop trigger if exists trg_hide_reported on public.wall_reports;
create trigger trg_hide_reported after insert on public.wall_reports for each row execute function public.hide_reported();

create or replace function public.pledge_count() returns bigint language sql security definer set search_path = public as $$ select count(*) from public.pledges $$;
grant execute on function public.pledge_count() to anon, authenticated;

-- Row Level Security: visitors can only do what is listed below
alter table public.wall_messages enable row level security;
alter table public.reflections enable row level security;
alter table public.ambassador_applications enable row level security;
alter table public.pledges enable row level security;
alter table public.subscribers enable row level security;
alter table public.wall_reports enable row level security;

drop policy if exists "wall read" on public.wall_messages;   create policy "wall read" on public.wall_messages for select to anon, authenticated using (approved = true);
drop policy if exists "wall write" on public.wall_messages;  create policy "wall write" on public.wall_messages for insert to anon, authenticated with check (approved = true);
drop policy if exists "refl read" on public.reflections;     create policy "refl read" on public.reflections for select to anon, authenticated using (approved = true);
drop policy if exists "refl write" on public.reflections;    create policy "refl write" on public.reflections for insert to anon, authenticated with check (approved = false);
drop policy if exists "amb write" on public.ambassador_applications; create policy "amb write" on public.ambassador_applications for insert to anon, authenticated with check (true);
drop policy if exists "pledge write" on public.pledges;      create policy "pledge write" on public.pledges for insert to anon, authenticated with check (true);
drop policy if exists "sub write" on public.subscribers;     create policy "sub write" on public.subscribers for insert to anon, authenticated with check (true);
drop policy if exists "report write" on public.wall_reports; create policy "report write" on public.wall_reports for insert to anon, authenticated with check (true);

grant usage on schema public to anon, authenticated;
grant select, insert on public.wall_messages to anon, authenticated;
grant select, insert on public.reflections to anon, authenticated;
grant insert on public.ambassador_applications, public.pledges, public.subscribers, public.wall_reports to anon, authenticated;
