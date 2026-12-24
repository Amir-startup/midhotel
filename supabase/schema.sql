-- MidHotel Supabase Database Schema
-- Run this in your Supabase SQL Editor to initialize all tables and seed data.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Rooms table
create table if not exists public.rooms (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name_ru text not null,
  name_en text not null,
  name_uz text not null,
  category text not null,
  description_ru text not null,
  description_en text not null,
  description_uz text not null,
  adult_hourly_rate numeric(10,2) not null,
  child_hourly_rate numeric(10,2) not null,
  adult_daily_rate numeric(10,2) not null,
  child_daily_rate numeric(10,2) not null,
  max_guests integer not null default 4,
  soundproof_db integer not null default 45,
  floor integer not null default 2,
  image_url text not null,
  gallery_urls jsonb not null default '[]'::jsonb,
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Booking table (все брони и информация о них)
create table if not exists public.booking (
  id uuid primary key default uuid_generate_v4(),
  guest_name text not null,
  guest_phone text not null,
  guest_email text,
  room_id text not null,
  room_name text not null,
  check_in timestamptz not null,
  check_out timestamptz not null,
  stay_mode text not null default 'daily', -- 'hourly' | 'daily'
  duration_units integer not null default 1,
  adults_count integer not null default 1,
  children_count integer not null default 0,
  total_guests integer generated always as (adults_count + children_count) stored,
  is_first_visit boolean not null default false,
  discount_percent integer not null default 0,
  base_total numeric(10,2) not null,
  final_total numeric(10,2) not null,
  status text not null default 'confirmed', -- 'confirmed' | 'checked_in' | 'completed' | 'cancelled'
  registrar_name text not null default 'Алина Каримова',
  registrar_phone text not null default '+998 90 123-45-67',
  notes text,
  created_at timestamptz not null default now()
);

-- 3. Staff Profiles (Separate roles for Admin & Manager)
create table if not exists public.staff_profiles (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  role text not null check (role in ('admin', 'manager')),
  phone text not null,
  shift_status text not null default 'active',
  created_at timestamptz not null default now()
);

-- 4. Library Books table
create table if not exists public.library_books (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  author text not null,
  genre text not null,
  language text not null default 'RU',
  shelf text not null,
  available boolean not null default true
);

-- Row Level Security (RLS)
alter table public.rooms enable row level security;
alter table public.booking enable row level security;
alter table public.staff_profiles enable row level security;
alter table public.library_books enable row level security;

-- Public read access for rooms, library, and booking availability
create policy "Public can view rooms" on public.rooms for select using (true);
create policy "Public can view library books" on public.library_books for select using (true);
create policy "Public can view booking for calendar" on public.booking for select using (true);
create policy "Public can create booking" on public.booking for insert with check (true);
create policy "Authenticated staff can update booking" on public.booking for update using (auth.role() = 'authenticated');
create policy "Public can view staff registrars" on public.staff_profiles for select using (true);
create policy "Staff can register profile" on public.staff_profiles for insert with check (true);

-- Enable instant Supabase Realtime for booking table
alter table public.booking replica identity full;
alter publication supabase_realtime add table public.booking;
