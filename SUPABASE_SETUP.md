# Supabase Database Setup Guide

## 1. Create Tables

### Users Table
```sql
create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null check (role in ('finder', 'owner')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table users enable row level security;

create policy "Users can read their own profile" on users
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on users
  for update using (auth.uid() = id);
```

### Rooms Table
```sql
create table rooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references users(id) on delete cascade,
  title text not null,
  description text not null,
  location text not null,
  price integer not null,
  property_type text not null,
  tenant_preference text not null,
  bhk_count integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table rooms enable row level security;

create policy "Anyone can read published rooms" on rooms
  for select using (true);

create policy "Owners can insert their own rooms" on rooms
  for insert with check (auth.uid() = owner_id);

create policy "Owners can update their own rooms" on rooms
  for update using (auth.uid() = owner_id);

create policy "Owners can delete their own rooms" on rooms
  for delete using (auth.uid() = owner_id);
```

### Room Images Table
```sql
create table room_images (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms(id) on delete cascade,
  image_url text not null,
  display_order integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table room_images enable row level security;

create policy "Anyone can read room images" on room_images
  for select using (true);

create policy "Owners can manage their room images" on room_images
  for insert with check (
    auth.uid() = (select owner_id from rooms where id = room_id)
  );

create policy "Owners can delete their room images" on room_images
  for delete using (
    auth.uid() = (select owner_id from rooms where id = room_id)
  );
```

## 2. Create Storage Bucket

1. Go to Storage section in Supabase console
2. Create a new bucket called `room-images`
3. Make it public
4. Add CORS policy to allow uploads from your domain

## 3. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 4. Test the Setup

1. Run `npm run dev`
2. Sign up as a Room Owner or Room Finder
3. Try creating a room listing (as owner) or searching for rooms (as finder)
