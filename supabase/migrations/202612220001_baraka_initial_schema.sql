-- BARAKA initial Supabase schema
-- Apply in Supabase SQL Editor. The browser must only use the anon/publishable key.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  role text not null default 'consumer' check (role in ('consumer','provider','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := case
    when new.raw_user_meta_data ->> 'role' = 'provider' then 'provider'
    else 'consumer'
  end;

  insert into public.profiles(id,full_name,phone,role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name',''),
    new.phone,
    requested_role
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        phone = excluded.phone,
        updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_baraka on auth.users;
create trigger on_auth_user_created_baraka
after insert on auth.users
for each row execute function public.handle_new_auth_user();

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 100),
  address text not null check (char_length(address) between 5 and 180),
  phone text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id)
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  name text not null default 'Asosiy filial',
  address text not null check (char_length(address) between 5 and 180),
  phone text not null,
  hours text not null default '',
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(business_id,address)
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete set null,
  created_by uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 90),
  type text not null default '',
  category text not null check (category in ('fuel','service','wash','parts')),
  address text not null check (char_length(address) between 5 and 180),
  phone text not null,
  hours text not null default '',
  price numeric(14,2) not null check (price > 0 and price <= 1000000000000),
  price_unit text not null default 'so‘m/xizmat',
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  details text not null default '',
  image_url text,
  fuel_type text,
  availability text check (availability in ('available','limited','out') or availability is null),
  stock_status text check (stock_status in ('available','limited','out') or stock_status is null),
  product_group text,
  product_brand text,
  product_compatibility text,
  product_code text,
  promotion text,
  promo_code text,
  queue_minutes integer not null default 0 check (queue_minutes between 0 and 600),
  review_status text not null default 'pending' check (review_status in ('pending','approved','rejected')),
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.profiles(id) on delete cascade,
  customer_name text not null default '',
  customer_phone text not null default '',
  scheduled_at timestamptz not null,
  note text not null default '',
  status text not null default 'new' check (status in ('new','confirmed','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  message text not null default '' check (char_length(message) <= 1000),
  moderation_status text not null default 'pending' check (moderation_status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  unique(listing_id,customer_id)
);

create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id,listing_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  body text not null default '' check (char_length(body) <= 1000),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.help_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  phone text not null,
  help_type text not null,
  address text not null default '',
  note text not null default '',
  lat double precision check (lat between -90 and 90 or lat is null),
  lng double precision check (lng between -180 and 180 or lng is null),
  status text not null default 'new' check (status in ('new','accepted','on_the_way','completed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (char_length(address) >= 4 or (lat is not null and lng is not null))
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  listing_id uuid references public.listings(id) on delete set null,
  reason text not null,
  details text not null default '',
  status text not null default 'new' check (status in ('new','reviewed','dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  admin_id uuid not null references public.profiles(id) on delete restrict,
  action text not null,
  target_table text not null,
  target_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists listings_public_search_idx on public.listings(category,review_status,updated_at desc);
create index if not exists listings_business_idx on public.listings(business_id,created_at desc);
create index if not exists branches_business_idx on public.branches(business_id);
create index if not exists bookings_customer_idx on public.bookings(customer_id,created_at desc);
create index if not exists bookings_provider_idx on public.bookings(provider_id,created_at desc);
create index if not exists reviews_listing_status_idx on public.reviews(listing_id,moderation_status);
create index if not exists notifications_user_idx on public.notifications(user_id,created_at desc);
create index if not exists reports_status_idx on public.reports(status,created_at desc);

do $$
declare
  table_name text;
begin
  foreach table_name in array array['profiles','businesses','branches','listings','bookings','help_requests'] loop
    execute format('drop trigger if exists set_updated_at on public.%I',table_name);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',table_name);
  end loop;
end;
$$;

create or replace function public.guard_profile_role()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  -- Allow controlled database administrators (SQL Editor / service role)
  -- to bootstrap the first admin; browser clients remain unable to self-promote.
  if new.role = 'admin'
     and not public.is_admin()
     and current_user not in ('postgres','service_role') then
    raise exception 'Only a database administrator can assign the admin role';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_role_trigger on public.profiles;
create trigger guard_profile_role_trigger
before insert or update of role on public.profiles
for each row execute function public.guard_profile_role();



create or replace function public.guard_profile_private_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() and current_user not in ('postgres','service_role') then
    new.id := old.id;
    new.phone := old.phone;
    new.role := old.role;
    new.created_at := old.created_at;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_private_fields_trigger on public.profiles;
create trigger guard_profile_private_fields_trigger
before update on public.profiles
for each row execute function public.guard_profile_private_fields();

create or replace function public.guard_business_moderation()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.status := 'pending';
    else
      new.status := old.status;
      new.owner_id := old.owner_id;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_business_moderation_trigger on public.businesses;
create trigger guard_business_moderation_trigger
before insert or update of status,owner_id on public.businesses
for each row execute function public.guard_business_moderation();

create or replace function public.guard_listing_moderation()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.review_status := 'pending';
      new.verified := false;
    else
      new.review_status := 'pending';
      new.verified := false;
      new.created_by := old.created_by;
      new.business_id := old.business_id;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_listing_moderation_trigger on public.listings;
create trigger guard_listing_moderation_trigger
before insert or update on public.listings
for each row execute function public.guard_listing_moderation();

alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.branches enable row level security;
alter table public.listings enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.favorites enable row level security;
alter table public.notifications enable row level security;
alter table public.help_requests enable row level security;
alter table public.reports enable row level security;
alter table public.admin_audit_log enable row level security;

drop policy if exists profiles_read_self_or_admin on public.profiles;
create policy profiles_read_self_or_admin on public.profiles
for select to authenticated
using (id=auth.uid() or public.is_admin());

drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles
for update to authenticated
using (id=auth.uid())
with check (id=auth.uid() and role <> 'admin');

drop policy if exists businesses_public_or_owner_read on public.businesses;
create policy businesses_public_or_owner_read on public.businesses
for select
using (status='approved' or owner_id=auth.uid() or public.is_admin());

drop policy if exists businesses_insert_owner on public.businesses;
create policy businesses_insert_owner on public.businesses
for insert to authenticated
with check (owner_id=auth.uid() and exists(select 1 from public.profiles p where p.id=auth.uid() and p.role='provider'));

drop policy if exists businesses_update_owner on public.businesses;
create policy businesses_update_owner on public.businesses
for update to authenticated
using (owner_id=auth.uid() or public.is_admin())
with check (owner_id=auth.uid() or public.is_admin());

drop policy if exists branches_public_or_owner_read on public.branches;
create policy branches_public_or_owner_read on public.branches
for select
using (
  exists(select 1 from public.businesses b where b.id=business_id and b.status='approved')
  or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid())
  or public.is_admin()
);

drop policy if exists branches_owner_write on public.branches;
create policy branches_owner_write on public.branches
for all to authenticated
using (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin())
with check (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin());

drop policy if exists listings_public_or_owner_read on public.listings;
create policy listings_public_or_owner_read on public.listings
for select
using (
  (review_status='approved' and exists(select 1 from public.businesses b where b.id=business_id and b.status='approved'))
  or exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid())
  or public.is_admin()
);

drop policy if exists listings_owner_insert on public.listings;
create policy listings_owner_insert on public.listings
for insert to authenticated
with check (
  created_by=auth.uid()
  and exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid())
);

drop policy if exists listings_owner_update on public.listings;
create policy listings_owner_update on public.listings
for update to authenticated
using (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin())
with check (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin());

drop policy if exists listings_owner_delete on public.listings;
create policy listings_owner_delete on public.listings
for delete to authenticated
using (exists(select 1 from public.businesses b where b.id=business_id and b.owner_id=auth.uid()) or public.is_admin());

drop policy if exists bookings_customer_or_provider_read on public.bookings;
create policy bookings_customer_or_provider_read on public.bookings
for select to authenticated
using (customer_id=auth.uid() or provider_id=auth.uid() or public.is_admin());

drop policy if exists bookings_customer_insert on public.bookings;
create policy bookings_customer_insert on public.bookings
for insert to authenticated
with check (
  customer_id=auth.uid()
  and exists(
    select 1 from public.listings l
    join public.businesses b on b.id=l.business_id
    where l.id=listing_id and l.review_status='approved'
      and b.status='approved' and b.owner_id=provider_id
      and b.owner_id <> auth.uid()
  )
);

drop policy if exists bookings_provider_update on public.bookings;
create policy bookings_provider_update on public.bookings
for update to authenticated
using (provider_id=auth.uid() or customer_id=auth.uid() or public.is_admin())
with check (provider_id=auth.uid() or customer_id=auth.uid() or public.is_admin());

drop policy if exists reviews_public_or_private_read on public.reviews;
create policy reviews_public_or_private_read on public.reviews
for select
using (
  moderation_status='approved'
  or customer_id=auth.uid()
  or public.is_admin()
);

drop policy if exists reviews_customer_insert on public.reviews;
create policy reviews_customer_insert on public.reviews
for insert to authenticated
with check (customer_id=auth.uid());

drop policy if exists reviews_customer_update_pending on public.reviews;
create policy reviews_customer_update_pending on public.reviews
for update to authenticated
using (customer_id=auth.uid() and moderation_status='pending')
with check (customer_id=auth.uid() and moderation_status='pending');

drop policy if exists favorites_owner_all on public.favorites;
create policy favorites_owner_all on public.favorites
for all to authenticated
using (user_id=auth.uid())
with check (user_id=auth.uid());

drop policy if exists notifications_owner_all on public.notifications;
create policy notifications_owner_all on public.notifications
for all to authenticated
using (user_id=auth.uid())
with check (user_id=auth.uid());

drop policy if exists help_requests_owner_or_admin_read on public.help_requests;
create policy help_requests_owner_or_admin_read on public.help_requests
for select to authenticated
using (customer_id=auth.uid() or public.is_admin());

drop policy if exists help_requests_owner_insert on public.help_requests;
create policy help_requests_owner_insert on public.help_requests
for insert to authenticated
with check (customer_id=auth.uid());

drop policy if exists help_requests_admin_update on public.help_requests;
create policy help_requests_admin_update on public.help_requests
for update to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists reports_owner_or_admin_read on public.reports;
create policy reports_owner_or_admin_read on public.reports
for select to authenticated
using (reporter_id=auth.uid() or public.is_admin());

drop policy if exists reports_authenticated_insert on public.reports;
create policy reports_authenticated_insert on public.reports
for insert to authenticated
with check (reporter_id=auth.uid());

drop policy if exists reports_admin_update on public.reports;
create policy reports_admin_update on public.reports
for update to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists audit_admin_read on public.admin_audit_log;
create policy audit_admin_read on public.admin_audit_log
for select to authenticated
using (public.is_admin());

drop policy if exists audit_admin_insert on public.admin_audit_log;
create policy audit_admin_insert on public.admin_audit_log
for insert to authenticated
with check (admin_id=auth.uid() and public.is_admin());

-- Product photos: clients may upload only into their own user-id folder.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('listing-images','listing-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
set public=excluded.public,
    file_size_limit=excluded.file_size_limit,
    allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists listing_images_public_read on storage.objects;
create policy listing_images_public_read on storage.objects
for select using (bucket_id='listing-images');

drop policy if exists listing_images_owner_insert on storage.objects;
create policy listing_images_owner_insert on storage.objects
for insert to authenticated
with check (bucket_id='listing-images' and (storage.foldername(name))[1]=auth.uid()::text);

drop policy if exists listing_images_owner_update on storage.objects;
create policy listing_images_owner_update on storage.objects
for update to authenticated
using (bucket_id='listing-images' and owner_id=auth.uid()::text)
with check (bucket_id='listing-images' and owner_id=auth.uid()::text);

drop policy if exists listing_images_owner_delete on storage.objects;
create policy listing_images_owner_delete on storage.objects
for delete to authenticated
using (bucket_id='listing-images' and owner_id=auth.uid()::text);


drop policy if exists reviews_admin_update on public.reviews;
create policy reviews_admin_update on public.reviews
for update to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists bookings_admin_read on public.bookings;
create policy bookings_admin_read on public.bookings
for select to authenticated
using (public.is_admin());




create or replace function public.fill_booking_customer_snapshot()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.scheduled_at<=now() or new.scheduled_at>now()+interval '180 days' then
    raise exception 'Booking must be scheduled in the next 180 days';
  end if;

  select p.full_name,p.phone
    into new.customer_name,new.customer_phone
  from public.profiles p
  where p.id=new.customer_id;

  return new;
end;
$$;

drop trigger if exists fill_booking_customer_snapshot_trigger on public.bookings;
create trigger fill_booking_customer_snapshot_trigger
before insert on public.bookings
for each row execute function public.fill_booking_customer_snapshot();

create or replace function public.notify_provider_on_new_booking()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  listing_name text;
begin
  select name into listing_name from public.listings where id=new.listing_id;
  insert into public.notifications(user_id,title,body)
  values (
    new.provider_id,
    'Yangi band qilish so‘rovi',
    coalesce(listing_name,'BARAKA xizmati') || ' uchun yangi so‘rov keldi.'
  );
  return new;
end;
$$;

drop trigger if exists booking_provider_notification on public.bookings;
create trigger booking_provider_notification
after insert on public.bookings
for each row execute function public.notify_provider_on_new_booking();

create or replace function public.guard_booking_status_change()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() and (
    new.listing_id is distinct from old.listing_id or
    new.customer_id is distinct from old.customer_id or
    new.provider_id is distinct from old.provider_id or
    new.customer_name is distinct from old.customer_name or
    new.customer_phone is distinct from old.customer_phone or
    new.scheduled_at is distinct from old.scheduled_at or
    new.note is distinct from old.note
  ) then
    raise exception 'Booking ownership and details cannot be changed after creation';
  end if;

  if public.is_admin() then
    if new.status not in ('new','confirmed','completed','cancelled') then
      raise exception 'Invalid booking status';
    end if;
  elsif auth.uid()=old.customer_id then
    if new.status not in ('new','cancelled') or old.status not in ('new','confirmed') then
      raise exception 'Customers may only cancel an active booking';
    end if;
  elsif auth.uid()=old.provider_id then
    if not (
      (old.status='new' and new.status in ('confirmed','cancelled')) or
      (old.status='confirmed' and new.status in ('completed','cancelled')) or
      (old.status=new.status)
    ) then
      raise exception 'Invalid provider booking status transition';
    end if;
  else
    raise exception 'Not allowed to update this booking';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_booking_status_change_trigger on public.bookings;
create trigger guard_booking_status_change_trigger
before update on public.bookings
for each row execute function public.guard_booking_status_change();


-- Realtime notification delivery to each authenticated account.
do $$
begin
  alter publication supabase_realtime add table public.notifications;
exception
  when duplicate_object then null;
  when undefined_object then
    raise notice 'supabase_realtime publication is unavailable; enable Realtime for public.notifications in Supabase Dashboard.';
end;
$$;


create or replace function public.notify_customer_on_booking_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  listing_name text;
  status_label text;
begin
  if new.status is distinct from old.status then
    select name into listing_name from public.listings where id=new.listing_id;
    status_label := case new.status
      when 'confirmed' then 'tasdiqlandi'
      when 'completed' then 'bajarildi'
      when 'cancelled' then 'bekor qilindi'
      else 'yangilandi'
    end;
    insert into public.notifications(user_id,title,body)
    values (
      new.customer_id,
      'Buyurtma holati yangilandi',
      coalesce(listing_name,'BARAKA xizmati') || ': ' || status_label
    );

    if auth.uid()=old.customer_id and new.status='cancelled' then
      insert into public.notifications(user_id,title,body)
      values (
        new.provider_id,
        'Mijoz buyurtmani bekor qildi',
        coalesce(listing_name,'BARAKA xizmati') || ' bo‘yicha so‘rov bekor qilindi.'
      );
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists booking_customer_status_notification on public.bookings;
create trigger booking_customer_status_notification
after update of status on public.bookings
for each row execute function public.notify_customer_on_booking_status_change();
