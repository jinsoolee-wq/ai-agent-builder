-- Run this in Supabase: SQL Editor → New query → paste → Run

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "Allow public read access to messages"
  on public.messages
  for select
  using (true);

create policy "Allow public insert access to messages"
  on public.messages
  for insert
  with check (true);
