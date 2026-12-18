-- Draft schema for guest advertiser campaign requests.
-- This file is reviewed in GitHub only; it has NOT been applied to production.
create table if not exists public.advertiser_submissions (
  id uuid primary key default gen_random_uuid(),
  advertiser_type text not null check (advertiser_type in ('company','individual')),
  advertiser_name text not null check (char_length(advertiser_name) between 2 and 120),
  campaign_title text not null check (char_length(campaign_title) between 3 and 120),
  category text not null check (char_length(category) between 2 and 60),
  description text not null check (char_length(description) between 10 and 2000),
  target_location text not null check (char_length(target_location) between 2 and 120),
  budget_range text,
  contact_method text not null check (contact_method in ('email','phone')),
  contact_value text not null check (char_length(contact_value) between 5 and 160),
  website_url text check (website_url is null or char_length(website_url) <= 300),
  status text not null default 'pending' check (status in ('pending','approved','rejected','changes_requested')),
  manager_notes text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists advertiser_submissions_status_created_idx
  on public.advertiser_submissions (status, created_at desc);
alter table public.advertiser_submissions enable row level security;
revoke all on table public.advertiser_submissions from anon, authenticated;
-- Public submissions will be accepted only by a validated, rate-limited Edge Function.
-- Manager read/review policies will be added after the existing manager-role model is reconciled.
