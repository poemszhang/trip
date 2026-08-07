-- EatReceipt / 饭票 — Supabase schema
-- Run in Supabase Dashboard → SQL Editor (New query → Paste → Run)
--
-- Also enable: Authentication → Providers → Anonymous Sign-Ins → ON

create table if not exists public.meals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade not null,
  date text not null,
  slot text not null,
  name text not null,
  place text not null default '',
  city text not null default '',
  price numeric not null default 0,
  image_path text,
  is_cutout boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists meals_user_date_idx on public.meals (user_id, date desc);

alter table public.meals enable row level security;

drop policy if exists "meals_select_own" on public.meals;
drop policy if exists "meals_insert_own" on public.meals;
drop policy if exists "meals_update_own" on public.meals;
drop policy if exists "meals_delete_own" on public.meals;

create policy "meals_select_own"
  on public.meals for select
  using (auth.uid() = user_id);

create policy "meals_insert_own"
  on public.meals for insert
  with check (auth.uid() = user_id);

create policy "meals_update_own"
  on public.meals for update
  using (auth.uid() = user_id);

create policy "meals_delete_own"
  on public.meals for delete
  using (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('meal-images', 'meal-images', true)
on conflict (id) do update set public = true;

drop policy if exists "meal_images_public_read" on storage.objects;
drop policy if exists "meal_images_auth_insert" on storage.objects;
drop policy if exists "meal_images_auth_update" on storage.objects;
drop policy if exists "meal_images_auth_delete" on storage.objects;

create policy "meal_images_public_read"
  on storage.objects for select
  using (bucket_id = 'meal-images');

create policy "meal_images_auth_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'meal-images'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "meal_images_auth_update"
  on storage.objects for update
  using (
    bucket_id = 'meal-images'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "meal_images_auth_delete"
  on storage.objects for delete
  using (
    bucket_id = 'meal-images'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
