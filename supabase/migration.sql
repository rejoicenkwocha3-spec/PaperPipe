-- PaperPipe schema. Run once in Supabase Dashboard > SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  stripe_customer_id text,
  period_start timestamptz not null default date_trunc('month', now()),
  created_at timestamptz not null default now()
);
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  filename text not null, mime_type text not null, size_bytes bigint not null, storage_path text not null,
  pages int not null default 1,
  status text not null default 'uploaded' check (status in ('uploaded','processing','done','failed')),
  markdown text, error text,
  created_at timestamptz not null default now()
);
create table if not exists public.schemas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, description text,
  fields jsonb not null default '[]',
  created_at timestamptz not null default now()
);
create table if not exists public.extractions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  schema_id uuid references public.schemas(id) on delete set null,
  schema_name text, result jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  role text not null check (role in ('user','assistant')), content text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  document_id uuid references public.documents(id) on delete set null,
  kind text not null, pages int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, amount_cents int, stripe_session_id text unique, stripe_customer_id text,
  status text not null default 'active', created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, topic text, message text not null,
  created_at timestamptz not null default now()
);
create index if not exists documents_user_idx on public.documents(user_id, created_at desc);
create index if not exists usage_user_idx on public.usage_events(user_id, created_at desc);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.documents enable row level security;
alter table public.schemas enable row level security;
alter table public.extractions enable row level security;
alter table public.messages enable row level security;
alter table public.usage_events enable row level security;
alter table public.subscriptions enable row level security;
alter table public.contact_messages enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
-- Users may edit only their name/company (plan and billing columns are written by the server/webhook).
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated;
grant update (full_name, company) on public.profiles to authenticated;

create policy "own documents" on public.documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id and pages >= 0);
create policy "own schemas" on public.schemas for all using (auth.uid() = user_id) with check (auth.uid() = user_id and pages >= 0);
create policy "own extractions" on public.extractions for all using (auth.uid() = user_id) with check (auth.uid() = user_id and pages >= 0);
create policy "own messages" on public.messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id and pages >= 0);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.usage_events for insert with check (auth.uid() = user_id and pages >= 0);
create policy "own subscriptions read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "anyone can contact" on public.contact_messages for insert to anon, authenticated with check (true);

-- Create a profile automatically at sign-up
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
insert into public.profiles (id, email) select id, email from auth.users on conflict (id) do nothing;

-- Private storage bucket; files live under <user_id>/...
insert into storage.buckets (id, name, public, file_size_limit) values ('documents','documents', false, 10485760) on conflict (id) do nothing;
create policy "own files read" on storage.objects for select using (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "own files insert" on storage.objects for insert with check (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "own files delete" on storage.objects for delete using (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);

-- Webhook delivery (Growth and Scale plans)
create table if not exists public.webhooks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  url text not null, secret text not null default encode(gen_random_bytes(24),'hex'),
  active boolean not null default true, last_status text, created_at timestamptz not null default now()
);
alter table public.webhooks enable row level security;
create policy "own webhook" on public.webhooks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
