-- Run once in Supabase Dashboard > SQL Editor.
-- Stores one private JSON backup per authenticated THYSELF user.
create table if not exists public.thyself_timetable_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.thyself_timetable_data enable row level security;

drop policy if exists "Users can read their own timetable backup" on public.thyself_timetable_data;
create policy "Users can read their own timetable backup"
  on public.thyself_timetable_data for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own timetable backup" on public.thyself_timetable_data;
create policy "Users can insert their own timetable backup"
  on public.thyself_timetable_data for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own timetable backup" on public.thyself_timetable_data;
create policy "Users can update their own timetable backup"
  on public.thyself_timetable_data for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.thyself_timetable_data to authenticated;
