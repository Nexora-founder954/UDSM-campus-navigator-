-- Review and run only after creating a Supabase project.
create extension if not exists pgcrypto;
create table if not exists public.places (
 id uuid primary key default gen_random_uuid(), name text not null, category text not null,
 description text, latitude double precision not null, longitude double precision not null,
 address text, image_url text, opening_hours text, source text,
 verification_status text not null default 'needs_review' check (verification_status in ('verified','mapped_unverified','needs_review')),
 is_published boolean not null default false, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.rooms (
 id uuid primary key default gen_random_uuid(), place_id uuid references public.places(id) on delete cascade,
 room_name text not null, floor_label text, description text, verification_status text not null default 'needs_review'
);
create table if not exists public.place_photos (
 id uuid primary key default gen_random_uuid(), place_id uuid references public.places(id) on delete cascade,
 image_url text not null, caption text, photographer_credit text, permission_confirmed boolean not null default false
);
alter table public.places enable row level security;alter table public.rooms enable row level security;alter table public.place_photos enable row level security;
drop policy if exists "Public can read published places" on public.places;
create policy "Public can read published places" on public.places for select using (is_published = true);
drop policy if exists "Public can read rooms for published places" on public.rooms;
create policy "Public can read rooms for published places" on public.rooms for select using (exists(select 1 from public.places p where p.id=place_id and p.is_published=true));
drop policy if exists "Public can read photos for published places" on public.place_photos;
create policy "Public can read photos for published places" on public.place_photos for select using (exists(select 1 from public.places p where p.id=place_id and p.is_published=true));
-- No public INSERT/UPDATE/DELETE policies are created. Add authenticated admin roles and policies before enabling edits.
