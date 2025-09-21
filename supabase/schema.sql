-- Enable UUID extension (usually enabled by default)
create extension if not exists "uuid-ossp";

-- Profiles table: one-to-one with auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text check (role in ('patient','doctor','ambulance','hospital')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;

-- Allow users to select their own profile
create policy if not exists "Profiles are selectable by owner" on public.profiles
  for select using (auth.uid() = id);

-- Allow users to insert their own profile
create policy if not exists "Profiles are insertable by owner" on public.profiles
  for insert with check (auth.uid() = id);

-- Allow users to update their own profile
create policy if not exists "Profiles are updatable by owner" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Patients table (example)
create table if not exists public.patients (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  age int,
  condition text,
  created_at timestamp with time zone default now()
);

alter table public.patients enable row level security;

create policy if not exists "Patients readable by owner" on public.patients
  for select using (auth.uid() = owner_id);
create policy if not exists "Patients insertable by owner" on public.patients
  for insert with check (auth.uid() = owner_id);
create policy if not exists "Patients updatable by owner" on public.patients
  for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy if not exists "Patients deletable by owner" on public.patients
  for delete using (auth.uid() = owner_id);

-- Emergency alerts table (example)
create table if not exists public.emergency_alerts (
  id uuid primary key default uuid_generate_v4(),
  created_by uuid not null references auth.users(id) on delete cascade,
  type text not null,
  status text not null,
  patient text,
  location text,
  created_at timestamp with time zone default now()
);

alter table public.emergency_alerts enable row level security;

create policy if not exists "Alerts readable by owner" on public.emergency_alerts
  for select using (auth.uid() = created_by);
create policy if not exists "Alerts insertable by owner" on public.emergency_alerts
  for insert with check (auth.uid() = created_by);
create policy if not exists "Alerts updatable by owner" on public.emergency_alerts
  for update using (auth.uid() = created_by) with check (auth.uid() = created_by);


