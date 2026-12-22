-- BARAKA production hardening: bounded write rates and indexes for common reads.
-- Apply only after 202612220001_baraka_initial_schema.sql has succeeded.

-- Fast paths used by the public catalog and account dashboards.
create index if not exists businesses_status_owner_idx
  on public.businesses(status, owner_id);

create index if not exists listings_public_recent_idx
  on public.listings(updated_at desc)
  where review_status = 'approved';

create index if not exists branches_business_address_idx
  on public.branches(business_id, address);

create index if not exists reviews_public_listing_recent_idx
  on public.reviews(listing_id, created_at desc)
  where moderation_status = 'approved';

create index if not exists help_requests_customer_recent_idx
  on public.help_requests(customer_id, created_at desc);

create index if not exists reports_reporter_recent_idx
  on public.reports(reporter_id, created_at desc);

-- A single rolling counter per user/action avoids storing every request forever.
create table if not exists public.rate_limit_buckets (
  user_id uuid not null references public.profiles(id) on delete cascade,
  action text not null check (
    action in ('booking_create','help_request_create','review_create','report_create','listing_create','branch_create')
  ),
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0),
  primary key(user_id, action)
);

alter table public.rate_limit_buckets enable row level security;
revoke all on table public.rate_limit_buckets from public, anon, authenticated;

create or replace function public.consume_user_rate_limit(
  p_action text,
  p_max_requests integer,
  p_window interval
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_count integer;
begin
  if v_user_id is null then
    raise exception 'Authentication is required for this action'
      using errcode = '42501';
  end if;

  if p_max_requests < 1 or p_window <= interval '0 seconds' then
    raise exception 'Invalid rate-limit configuration'
      using errcode = '22023';
  end if;

  insert into public.rate_limit_buckets as bucket (
    user_id, action, window_started_at, request_count
  )
  values (v_user_id, p_action, now(), 1)
  on conflict (user_id, action) do update
  set
    window_started_at = case
      when bucket.window_started_at + p_window <= now() then now()
      else bucket.window_started_at
    end,
    request_count = case
      when bucket.window_started_at + p_window <= now() then 1
      else bucket.request_count + 1
    end
  returning request_count into v_count;

  if v_count > p_max_requests then
    raise exception 'So‘rovlar soni limitdan oshdi. Birozdan keyin qayta urinib ko‘ring.'
      using errcode = 'P0001';
  end if;
end;
$$;

revoke all on function public.consume_user_rate_limit(text, integer, interval)
  from public, anon, authenticated;

create or replace function public.apply_user_write_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  case tg_table_name
    when 'bookings' then
      perform public.consume_user_rate_limit('booking_create', 5, interval '15 minutes');
    when 'help_requests' then
      perform public.consume_user_rate_limit('help_request_create', 3, interval '15 minutes');
    when 'reviews' then
      perform public.consume_user_rate_limit('review_create', 5, interval '1 hour');
    when 'reports' then
      perform public.consume_user_rate_limit('report_create', 10, interval '1 hour');
    when 'listings' then
      perform public.consume_user_rate_limit('listing_create', 20, interval '1 hour');
    when 'branches' then
      perform public.consume_user_rate_limit('branch_create', 10, interval '1 hour');
    else
      raise exception 'Rate limit trigger attached to an unsupported table';
  end case;

  return new;
end;
$$;

drop trigger if exists rate_limit_booking_creates on public.bookings;
create trigger rate_limit_booking_creates
before insert on public.bookings
for each row execute function public.apply_user_write_rate_limit();

drop trigger if exists rate_limit_help_request_creates on public.help_requests;
create trigger rate_limit_help_request_creates
before insert on public.help_requests
for each row execute function public.apply_user_write_rate_limit();

drop trigger if exists rate_limit_review_creates on public.reviews;
create trigger rate_limit_review_creates
before insert on public.reviews
for each row execute function public.apply_user_write_rate_limit();

drop trigger if exists rate_limit_report_creates on public.reports;
create trigger rate_limit_report_creates
before insert on public.reports
for each row execute function public.apply_user_write_rate_limit();

drop trigger if exists rate_limit_listing_creates on public.listings;
create trigger rate_limit_listing_creates
before insert on public.listings
for each row execute function public.apply_user_write_rate_limit();

drop trigger if exists rate_limit_branch_creates on public.branches;
create trigger rate_limit_branch_creates
before insert on public.branches
for each row execute function public.apply_user_write_rate_limit();

-- No client policy is created for rate_limit_buckets: users cannot inspect or alter counters.
