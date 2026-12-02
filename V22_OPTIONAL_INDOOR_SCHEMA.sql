-- Optional indoor routing graph. Review actual ID column types before running.
-- This template assumes campus_floors.id and campus_rooms.id are UUIDs.
create table if not exists public.campus_indoor_nodes (
 id uuid primary key default gen_random_uuid(),
 node_id text unique not null,
 floor_id uuid references public.campus_floors(id) on delete cascade,
 room_id uuid references public.campus_rooms(id) on delete set null,
 name text, node_type text not null default 'waypoint', instructions text,
 x numeric, y numeric, is_entrance boolean not null default false,
 created_at timestamptz not null default now()
);
create table if not exists public.campus_indoor_edges (
 id uuid primary key default gen_random_uuid(),
 from_node_id text not null references public.campus_indoor_nodes(node_id) on delete cascade,
 to_node_id text not null references public.campus_indoor_nodes(node_id) on delete cascade,
 distance_m numeric not null default 1 check(distance_m>0),
 bidirectional boolean not null default true,
 created_at timestamptz not null default now(),
 unique(from_node_id,to_node_id)
);
alter table public.campus_indoor_nodes enable row level security;
alter table public.campus_indoor_edges enable row level security;
-- Only create public SELECT policies if this map data is intended to be public.
create policy "public read indoor nodes" on public.campus_indoor_nodes for select to anon, authenticated using (true);
create policy "public read indoor edges" on public.campus_indoor_edges for select to anon, authenticated using (true);
