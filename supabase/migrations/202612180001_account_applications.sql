-- YUSUF83 Ads: advertiser and publisher account applications.
-- Additive migration for feature branch; NOT applied to production.
create table if not exists public.account_applications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 account_type text not null check (account_type in ('advertiser','publisher')),
 applicant_name text not null check (char_length(trim(applicant_name)) between 2 and 100),
 business_name text,
 website_url text,
 website_description text,
 country text,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 review_note text,
 reviewed_by uuid references auth.users(id),
 reviewed_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(user_id,account_type),
 constraint publisher_requires_website check (account_type <> 'publisher' or (website_url is not null and website_description is not null))
);
create index if not exists account_applications_status_created_idx on public.account_applications(status,created_at asc);
create index if not exists account_applications_user_idx on public.account_applications(user_id);
alter table public.account_applications enable row level security;
revoke all on public.account_applications from anon;
grant select,insert on public.account_applications to authenticated;
drop policy if exists "Applicants read own applications" on public.account_applications;
create policy "Applicants read own applications" on public.account_applications for select to authenticated using (user_id=(select auth.uid()));
drop policy if exists "Applicants submit own applications" on public.account_applications;
create policy "Applicants submit own applications" on public.account_applications for insert to authenticated with check (user_id=(select auth.uid()) and status='pending' and reviewed_by is null and reviewed_at is null and review_note is null);
drop policy if exists "Admins review applications" on public.account_applications;
create policy "Admins review applications" on public.account_applications for select to authenticated using (public.is_manager_or_admin());
create or replace function public.admin_review_account_application(p_application_id uuid,p_decision text,p_review_note text default null)
returns public.account_applications language plpgsql security definer set search_path = '' as $$
declare v_application public.account_applications;
begin
 if not public.is_manager_or_admin() then raise exception 'Manager or admin access required'; end if;
 if p_decision not in ('approved','rejected') then raise exception 'Decision must be approved or rejected'; end if;
 select * into v_application from public.account_applications where id=p_application_id for update;
 if not found then raise exception 'Application not found'; end if;
 if v_application.status <> 'pending' then raise exception 'Application has already been reviewed'; end if;
 update public.account_applications set status=p_decision,review_note=nullif(left(trim(coalesce(p_review_note,'')),1000),''),reviewed_by=(select auth.uid()),reviewed_at=now(),updated_at=now()
 where id=p_application_id returning * into v_application;
 return v_application;
end; $$;
revoke all on function public.admin_review_account_application(uuid,text,text) from public,anon;
grant execute on function public.admin_review_account_application(uuid,text,text) to authenticated;
