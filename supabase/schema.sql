-- YipLabs Stream Overlay — Supabase schema
-- Run in the Supabase SQL editor on a fresh project.

create table if not exists stream_state (
  id int primary key default 1,
  now_building_title text default 'VITAL — fixing IAP paywall',
  now_building_meta text default 'Next.js · Supabase · RevenueCat',
  goal_title text default 'Ship VITAL App Store rejection fixes',
  goal_total int default 7,
  goal_done int default 3,
  todays_build text default 'VITAL — App Store rejection fixes',
  starting_soon_minutes int default 5,
  starting_soon_started_at timestamptz default now(),
  brb_minutes int default 5,
  brb_started_at timestamptz default now(),
  nda_title text default 'Walking through the architecture',
  nda_subtitle text default 'Can''t show the code, but the thinking is the show.',
  nda_client_name text default 'Enterprise SaaS',
  nda_client_desc text default 'B2B platform · Next.js · Supabase · Stripe',
  mode text default 'night',
  updated_at timestamptz default now()
);

insert into stream_state (id) values (1) on conflict (id) do nothing;

create table if not exists queue_items (
  id uuid primary key default gen_random_uuid(),
  handle text not null,
  project text not null,
  tech_stack text[] default array[]::text[],
  position int not null default 0,
  status text default 'queued',
  created_at timestamptz default now()
);

create table if not exists nda_tasks (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  status text default 'pending',
  position int not null default 0,
  created_at timestamptz default now()
);

create table if not exists social_counts (
  platform text primary key,
  handle text not null,
  count text not null,
  label text not null,
  updated_at timestamptz default now()
);

insert into social_counts (platform, handle, count, label) values
  ('youtube', '@hunteryip', '2,847', 'subs'),
  ('twitter', '@hunteryip', '1,204', 'followers'),
  ('twitch',  '@hunteryip', '412',   'followers'),
  ('dvc',     'Dollar Vibe Club', '186', 'members')
on conflict (platform) do nothing;

-- Realtime
alter publication supabase_realtime add table stream_state;
alter publication supabase_realtime add table queue_items;
alter publication supabase_realtime add table social_counts;
alter publication supabase_realtime add table nda_tasks;

-- RLS — public read, writes go through service role
alter table stream_state   enable row level security;
alter table queue_items    enable row level security;
alter table social_counts  enable row level security;
alter table nda_tasks      enable row level security;

create policy "public read" on stream_state   for select using (true);
create policy "public read" on queue_items    for select using (true);
create policy "public read" on social_counts  for select using (true);
create policy "public read" on nda_tasks      for select using (true);
