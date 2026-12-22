-- BARAKA: closes moderation bypasses and lets businesses update prices without going offline.
-- Apply after 202612220001 and 202612220002. Safe to run more than once.

-- 1. When was the price or stock last confirmed? Drivers need this more than anything else.
alter table public.listings
  add column if not exists price_updated_at timestamptz not null default now();

create or replace function public.stamp_listing_price()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  -- The server clock decides; a client can only ask for "confirmed now".
  if tg_op = 'INSERT'
     or new.price is distinct from old.price
     or new.availability is distinct from old.availability
     or new.stock_status is distinct from old.stock_status
     or new.price_updated_at is distinct from old.price_updated_at then
    new.price_updated_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists stamp_listing_price_trigger on public.listings;
create trigger stamp_listing_price_trigger
before insert or update on public.listings
for each row execute function public.stamp_listing_price();

-- 2. Listing moderation: price, stock and queue changes keep the current status.
--    Any other change by the owner goes back to the moderator.
create or replace function public.guard_listing_moderation()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  operational constant text[] := array[
    'price','price_updated_at','availability','stock_status','queue_minutes',
    'updated_at','review_status','verified'
  ];
begin
  if public.is_admin() or current_user in ('postgres','service_role') then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.review_status := 'pending';
    new.verified := false;
    return new;
  end if;

  new.created_by := old.created_by;
  new.business_id := old.business_id;
  if (to_jsonb(new) - operational) = (to_jsonb(old) - operational) then
    new.review_status := old.review_status;
    new.verified := old.verified;
  else
    new.review_status := 'pending';
    new.verified := false;
  end if;
  return new;
end;
$$;

-- 3. Business moderation: an approved business cannot rename itself unseen.
create or replace function public.guard_business_moderation()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if public.is_admin() or current_user in ('postgres','service_role') then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.status := 'pending';
    return new;
  end if;

  new.owner_id := old.owner_id;
  new.status := old.status;
  if new.name is distinct from old.name and old.status = 'approved' then
    new.status := 'pending';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_business_moderation_trigger on public.businesses;
create trigger guard_business_moderation_trigger
before insert or update on public.businesses
for each row execute function public.guard_business_moderation();

-- 4. Listings may only point at a branch of the same business.
drop policy if exists listings_owner_insert on public.listings;
create policy listings_owner_insert on public.listings
for insert to authenticated
with check (
  created_by=auth.uid()
  and exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid())
  and (branch_id is null or exists(
    select 1 from public.branches br where br.id=branch_id and br.business_id=listings.business_id
  ))
);

drop policy if exists listings_owner_update on public.listings;
create policy listings_owner_update on public.listings
for update to authenticated
using (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin())
with check (
  public.is_admin()
  or (
    exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid())
    and (branch_id is null or exists(
      select 1 from public.branches br where br.id=branch_id and br.business_id=listings.business_id
    ))
  )
);

-- 5. New rows must start in their first state. Before this, a client could insert an
--    already approved review or an already completed booking through the API.
drop policy if exists bookings_customer_insert on public.bookings;
create policy bookings_customer_insert on public.bookings
for insert to authenticated
with check (
  customer_id=auth.uid()
  and status='new'
  and exists(
    select 1 from public.listings l
    join public.businesses b on b.id=l.business_id
    where l.id=listing_id and l.review_status='approved'
      and b.status='approved' and b.owner_id=provider_id
      and b.owner_id <> auth.uid()
  )
);

-- Services and car washes: only after a completed booking. Fuel and parts have no bookings.
drop policy if exists reviews_customer_insert on public.reviews;
create policy reviews_customer_insert on public.reviews
for insert to authenticated
with check (
  customer_id=auth.uid()
  and moderation_status='pending'
  and exists(
    select 1 from public.listings l
    join public.businesses b on b.id=l.business_id
    where l.id=reviews.listing_id
      and l.review_status='approved'
      and b.status='approved'
      and b.owner_id <> auth.uid()
      and (
        l.category in ('fuel','parts')
        or exists(
          select 1 from public.bookings bk
          where bk.listing_id=l.id and bk.customer_id=auth.uid() and bk.status='completed'
        )
      )
  )
);

-- An edit may not move the review to another listing.
create or replace function public.guard_review_target()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.listing_id := old.listing_id;
  new.customer_id := old.customer_id;
  return new;
end;
$$;

drop trigger if exists guard_review_target_trigger on public.reviews;
create trigger guard_review_target_trigger
before update on public.reviews
for each row execute function public.guard_review_target();

drop policy if exists help_requests_owner_insert on public.help_requests;
create policy help_requests_owner_insert on public.help_requests
for insert to authenticated
with check (customer_id=auth.uid() and status='new');

drop policy if exists reports_authenticated_insert on public.reports;
create policy reports_authenticated_insert on public.reports
for insert to authenticated
with check (reporter_id=auth.uid() and status='new');

-- 6. A customer may only cancel. Before this they could turn "confirmed" back into "new".
create or replace function public.guard_booking_status_change()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if public.is_admin() or current_user in ('postgres','service_role') then
    return new;
  end if;

  if new.listing_id is distinct from old.listing_id or
     new.customer_id is distinct from old.customer_id or
     new.provider_id is distinct from old.provider_id or
     new.customer_name is distinct from old.customer_name or
     new.customer_phone is distinct from old.customer_phone or
     new.scheduled_at is distinct from old.scheduled_at or
     new.note is distinct from old.note then
    raise exception 'Booking ownership and details cannot be changed after creation';
  end if;

  if new.status = old.status then
    return new;
  end if;

  if auth.uid()=old.customer_id then
    if not (new.status='cancelled' and old.status in ('new','confirmed')) then
      raise exception 'Customers may only cancel an active booking';
    end if;
  elsif auth.uid()=old.provider_id then
    if not (
      (old.status='new' and new.status in ('confirmed','cancelled')) or
      (old.status='confirmed' and new.status in ('completed','cancelled'))
    ) then
      raise exception 'Invalid provider booking status transition';
    end if;
  else
    raise exception 'Not allowed to update this booking';
  end if;
  return new;
end;
$$;

-- 7. Length and link limits the browser already applies, now enforced for direct API calls too.
--    NOT VALID: checks new and changed rows without failing on rows that already exist.
alter table public.listings drop constraint if exists listings_text_limits;
alter table public.listings add constraint listings_text_limits check (
  char_length(details) <= 1000
  and char_length(hours) <= 60
  and char_length(phone) <= 20
  and char_length(coalesce(promotion,'')) <= 200
  and char_length(coalesce(promo_code,'')) <= 40
  and (image_url is null or (image_url like 'https://%' and char_length(image_url) <= 1000))
) not valid;

alter table public.bookings drop constraint if exists bookings_note_limit;
alter table public.bookings add constraint bookings_note_limit
  check (char_length(note) <= 500) not valid;

alter table public.help_requests drop constraint if exists help_requests_text_limits;
alter table public.help_requests add constraint help_requests_text_limits check (
  char_length(note) <= 500 and char_length(address) <= 180 and char_length(phone) <= 20
) not valid;

alter table public.reports drop constraint if exists reports_text_limits;
alter table public.reports add constraint reports_text_limits check (
  char_length(reason) <= 100 and char_length(details) <= 700
) not valid;

-- 8. Only businesses may upload product photos.
drop policy if exists listing_images_owner_insert on storage.objects;
create policy listing_images_owner_insert on storage.objects
for insert to authenticated
with check (
  bucket_id='listing-images'
  and (storage.foldername(name))[1]=auth.uid()::text
  and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='provider')
);
