-- Enable required extension for gen_random_uuid
create extension if not exists pgcrypto;

-- Table: characters
create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  shape text not null check (shape in ('circle','square','blob')),
  color text not null check (color in ('blue','pink','green')),
  face text not null check (face in ('happy','sad','surprised')),
  mood text,
  skill text,
  accessories jsonb,
  likes int not null default 0
);

-- Enable RLS
alter table public.characters enable row level security;

-- Public read policy: allow anyone to read characters
create policy if not exists "Public read characters"
  on public.characters for select
  to public
  using (true);

-- Public insert policy: allow anyone to create characters
create policy if not exists "Public insert characters"
  on public.characters for insert
  to public
  with check (true);

-- Public update policy: allow likes updates (and optional mood/skill updates)
create policy if not exists "Public update characters"
  on public.characters for update
  to public
  using (true)
  with check (true);

-- Index for ordering by likes
create index if not exists characters_likes_idx on public.characters (likes desc);
