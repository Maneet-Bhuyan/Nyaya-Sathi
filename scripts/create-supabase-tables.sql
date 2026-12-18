-- Optional Supabase schema for Nyaya-Sathi
-- Run this in the Supabase SQL Editor if you want to persist anonymous Q&A sessions
-- and complaint drafts across devices. The app works fully offline/client-side without it.

create table if not exists public.qa_sessions (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  locale text not null check (locale in ('en', 'hi', 'kn')),
  question text not null,
  matched_topic text,
  created_at timestamptz not null default now()
);

create table if not exists public.complaint_drafts (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  template_id text not null,
  complainant_name text not null,
  district_state text,
  incident_date text,
  subject text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

alter table public.qa_sessions enable row level security;
alter table public.complaint_drafts enable row level security;

-- Anonymous insert-only policies (no public reads of other users' drafts)
create policy "Allow anonymous insert on qa_sessions"
  on public.qa_sessions for insert
  to anon
  with check (true);

create policy "Allow anonymous insert on complaint_drafts"
  on public.complaint_drafts for insert
  to anon
  with check (true);
