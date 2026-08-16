-- =====================================================================
-- Masai Mara Hyderabad — Supabase Schema
-- =====================================================================
-- Run this entire file once in your Supabase project:
-- Dashboard → SQL Editor → New Query → paste this file → Run
--
-- This sets up:
--   1. bookings table        (booking/reservation requests from the site)
--   2. gallery_items table   (photos & videos shown in the Gallery)
--   3. packages table        (optional — lets admin edit pricing later)
--   4. Row Level Security policies for all of the above
--   5. A public "gallery" storage bucket for photo/video uploads
-- =====================================================================


-- 1. BOOKINGS ----------------------------------------------------------
create table if not exists public.bookings (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text not null,
  email       text,
  checkin     date,
  checkout    date,
  guests      integer,
  package     text,
  message     text,
  status      text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at  timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Anyone (including anonymous website visitors) can submit a booking request
drop policy if exists "Public can insert bookings" on public.bookings;
create policy "Public can insert bookings"
  on public.bookings
  for insert
  to anon, authenticated
  with check (true);

-- Only signed-in admins can view booking requests
drop policy if exists "Admins can view bookings" on public.bookings;
create policy "Admins can view bookings"
  on public.bookings
  for select
  to authenticated
  using (true);

-- Only signed-in admins can update booking status
drop policy if exists "Admins can update bookings" on public.bookings;
create policy "Admins can update bookings"
  on public.bookings
  for update
  to authenticated
  using (true)
  with check (true);

-- Only signed-in admins can delete bookings
drop policy if exists "Admins can delete bookings" on public.bookings;
create policy "Admins can delete bookings"
  on public.bookings
  for delete
  to authenticated
  using (true);


-- 2. GALLERY ITEMS ------------------------------------------------------
create table if not exists public.gallery_items (
  id            uuid primary key default gen_random_uuid(),
  type          text not null check (type in ('image', 'video')),
  url           text not null,
  poster_url    text,
  title         text,
  storage_path  text,
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now()
);

alter table public.gallery_items enable row level security;

-- Everyone can view gallery items (public website gallery)
drop policy if exists "Public can view gallery" on public.gallery_items;
create policy "Public can view gallery"
  on public.gallery_items
  for select
  to anon, authenticated
  using (true);

-- Only signed-in admins can add gallery items
drop policy if exists "Admins can insert gallery items" on public.gallery_items;
create policy "Admins can insert gallery items"
  on public.gallery_items
  for insert
  to authenticated
  with check (true);

-- Only signed-in admins can update gallery items
drop policy if exists "Admins can update gallery items" on public.gallery_items;
create policy "Admins can update gallery items"
  on public.gallery_items
  for update
  to authenticated
  using (true)
  with check (true);

-- Only signed-in admins can delete gallery items
drop policy if exists "Admins can delete gallery items" on public.gallery_items;
create policy "Admins can delete gallery items"
  on public.gallery_items
  for delete
  to authenticated
  using (true);


-- 3. PACKAGES (optional — editable pricing) -----------------------------
create table if not exists public.packages (
  id          text primary key,
  name        text not null,
  price       text not null,
  unit        text,
  tag         text,
  highlight   boolean default false,
  features    text[] default '{}',
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.packages enable row level security;

drop policy if exists "Public can view packages" on public.packages;
create policy "Public can view packages"
  on public.packages
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage packages" on public.packages;
create policy "Admins can manage packages"
  on public.packages
  for all
  to authenticated
  using (true)
  with check (true);

-- Seed the default packages (matches the live site's fallback data)
insert into public.packages (id, name, price, unit, tag, highlight, features, sort_order) values
  ('cozy', 'Cozy Container', '7,000', 'per stay', 'Best for couples', false,
    array['Container-themed private stay', 'Complimentary breakfast', 'Bonfire experience', 'Access to the pool'], 1),
  ('standard', 'Standard Container', '9,000', 'per stay', 'Most popular', true,
    array['Container-themed private stay', 'Candlelight dinner under the stars', 'Complimentary breakfast', 'Signature bar experience', 'Open-air movie screening', 'Bonfire experience'], 2),
  ('group', 'Safari Truck Suite', '25,000', 'onwards / up to 10 guests', 'Groups & celebrations', false,
    array['Full truck-themed double-decker suite', 'Access to 12,000 sq.ft lawn', 'Bonfire & rain dance setup', 'Indoor & outdoor theatre access', 'Packages available for larger groups'], 3)
on conflict (id) do nothing;


-- 4. STORAGE BUCKET FOR GALLERY UPLOADS ----------------------------------
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

-- Anyone can view/download files in the gallery bucket (public site)
drop policy if exists "Public can read gallery bucket" on storage.objects;
create policy "Public can read gallery bucket"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'gallery');

-- Only signed-in admins can upload to the gallery bucket
drop policy if exists "Admins can upload to gallery bucket" on storage.objects;
create policy "Admins can upload to gallery bucket"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'gallery');

-- Only signed-in admins can delete from the gallery bucket
drop policy if exists "Admins can delete from gallery bucket" on storage.objects;
create policy "Admins can delete from gallery bucket"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'gallery');

-- =====================================================================
-- Done! Next steps:
--   1. Go to Authentication → Users → Add User to create your admin login
--   2. Go to Project Settings → API to copy your Project URL and anon key
--      into your .env file (see .env.example)
-- =====================================================================
