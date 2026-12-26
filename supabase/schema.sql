-- In Class Essay schema
-- Run this in the Supabase SQL editor after creating a free project.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text not null default 'Thinker',
  thinker_handle text not null default 'Thinker',
  age_band text not null default '16+' check (age_band in ('6-10', '11-15', '16+')),
  role text not null default 'thinker' check (role in ('thinker', 'admin')),
  is_paid boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.essays (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  thinker_handle text,
  week_number integer,
  question_id text not null,
  question_text text not null,
  categories text[] not null default '{}',
  age_band text not null check (age_band in ('6-10', '11-15', '16+')),
  typed_body text not null default '',
  outline text not null default '',
  handwritten jsonb not null default '[]'::jsonb,
  pledge_accepted boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewed', 'winner')),
  is_winner boolean not null default false,
  award_title text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.feedback_notes (
  id uuid primary key default gen_random_uuid(),
  essay_id uuid not null unique references public.essays (id) on delete cascade,
  admin_id uuid references public.profiles (id) on delete set null,
  craft_notes text not null default '',
  reasoning_notes text not null default '',
  review_comment text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists essays_user_id_idx on public.essays (user_id);
create index if not exists essays_week_number_idx on public.essays (week_number);
create index if not exists essays_winner_idx on public.essays (is_winner);
create index if not exists essays_status_idx on public.essays (status);

alter table public.feedback_notes add column if not exists review_comment text not null default '';

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text not null default '',
  segment text not null check (segment in ('member', 'non_member')),
  user_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (email, segment)
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, thinker_handle, age_band)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'display_name', 'Thinker'),
    coalesce(new.raw_user_meta_data->>'thinker_handle', 'Thinker'),
    coalesce(new.raw_user_meta_data->>'age_band', '16+')
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.essays enable row level security;
alter table public.feedback_notes enable row level security;
alter table public.newsletter_subscribers enable row level security;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (
    id = auth.uid()
    and role = 'thinker'
    and is_paid = false
  );

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (
    public.is_admin()
    or (
      id = auth.uid()
      and role = (select p.role from public.profiles p where p.id = auth.uid())
      and is_paid = (select p.is_paid from public.profiles p where p.id = auth.uid())
    )
  );

drop policy if exists "essays_select_own_winner_or_admin" on public.essays;
create policy "essays_select_own_winner_or_admin"
  on public.essays for select
  to anon, authenticated
  using (
    is_winner = true
    or user_id = auth.uid()
    or public.is_admin()
  );

drop policy if exists "essays_insert_own" on public.essays;
create policy "essays_insert_own"
  on public.essays for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and pledge_accepted = true
    and is_winner = false
    and status = 'new'
    and award_title is null
  );

drop policy if exists "essays_update_own_or_admin" on public.essays;
create policy "essays_update_own_or_admin"
  on public.essays for update
  to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (
    public.is_admin()
    or (
      user_id = auth.uid()
      and is_winner = (select e.is_winner from public.essays e where e.id = essays.id)
      and status = (select e.status from public.essays e where e.id = essays.id)
      and award_title is not distinct from (select e.award_title from public.essays e where e.id = essays.id)
    )
  );

drop policy if exists "feedback_select_paid_owner_or_admin" on public.feedback_notes;
drop policy if exists "feedback_select_owner_or_admin" on public.feedback_notes;
create policy "feedback_select_owner_or_admin"
  on public.feedback_notes for select
  to authenticated
  using (
    public.is_admin()
    or exists (
      select 1
      from public.essays e
      where e.id = feedback_notes.essay_id
        and e.user_id = auth.uid()
    )
  );

drop policy if exists "feedback_admin_write" on public.feedback_notes;
create policy "feedback_admin_write"
  on public.feedback_notes for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "feedback_admin_update" on public.feedback_notes;
create policy "feedback_admin_update"
  on public.feedback_notes for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

insert into storage.buckets (id, name, public)
values ('handwritten-essays', 'handwritten-essays', false)
on conflict (id) do update set public = excluded.public;

drop policy if exists "handwritten_owner_upload" on storage.objects;
create policy "handwritten_owner_upload"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'handwritten-essays'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "handwritten_owner_read" on storage.objects;
create policy "handwritten_owner_read"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'handwritten-essays'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

drop policy if exists "handwritten_owner_update" on storage.objects;
create policy "handwritten_owner_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'handwritten-essays'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'handwritten-essays'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "handwritten_owner_delete" on storage.objects;
create policy "handwritten_owner_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'handwritten-essays'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

drop policy if exists "newsletter_insert_anyone" on public.newsletter_subscribers;
create policy "newsletter_insert_anyone"
  on public.newsletter_subscribers for insert
  to anon, authenticated
  with check (
    (segment = 'non_member' and user_id is null)
    or (segment = 'member' and user_id = auth.uid())
  );

drop policy if exists "newsletter_select_own_or_admin" on public.newsletter_subscribers;
create policy "newsletter_select_own_or_admin"
  on public.newsletter_subscribers for select
  to anon, authenticated
  using (
    public.is_admin()
    or (auth.uid() is not null and user_id = auth.uid())
  );

drop policy if exists "newsletter_update_own" on public.newsletter_subscribers;
create policy "newsletter_update_own"
  on public.newsletter_subscribers for update
  to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

drop policy if exists "newsletter_delete_own" on public.newsletter_subscribers;
create policy "newsletter_delete_own"
  on public.newsletter_subscribers for delete
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Promote Erik after the first sign-up:
-- update public.profiles set role = 'admin' where email = 'YOUR_EMAIL@example.com';
