-- Create a table for public profiles
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  role text check (role in ('client', 'participant', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create a table for organizations (for clients)
create table if not exists public.organizations (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  plan_profile text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create a table for participants
create table if not exists public.participants (
  id uuid references public.profiles(id) on delete cascade not null primary key,
  country text,
  language text,
  consent_given boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Add indexes for performance
create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_organizations_owner on public.organizations(owner_id);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.participants enable row level security;

-- Drop existing policies if they exist
drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
drop policy if exists "Users can insert their own profile." on public.profiles;
drop policy if exists "Users can update own profile." on public.profiles;
drop policy if exists "Organizations are viewable by owner." on public.organizations;
drop policy if exists "Organizations are insertable by owner." on public.organizations;
drop policy if exists "Participants are viewable by owner." on public.participants;
drop policy if exists "Participants are insertable by owner." on public.participants;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile"
  on public.profiles for update
  using ( auth.uid() = id );

create policy "Users can delete own profile"
  on public.profiles for delete
  using ( auth.uid() = id );

-- Organizations policies
create policy "Owners can view their organizations"
  on public.organizations for select
  using ( auth.uid() = owner_id );

create policy "Owners can insert their organizations"
  on public.organizations for insert
  with check ( auth.uid() = owner_id );

create policy "Owners can update their organizations"
  on public.organizations for update
  using ( auth.uid() = owner_id );

create policy "Owners can delete their organizations"
  on public.organizations for delete
  using ( auth.uid() = owner_id );

-- Participants policies
create policy "Participants can view own data"
  on public.participants for select
  using ( auth.uid() = id );

create policy "Participants can insert own data"
  on public.participants for insert
  with check ( auth.uid() = id );

create policy "Participants can update own data"
  on public.participants for update
  using ( auth.uid() = id );

create policy "Participants can delete own data"
  on public.participants for delete
  using ( auth.uid() = id );

-- Create a function to handle new user signup with better error handling
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  v_role text;
begin
  -- Get role from metadata
  v_role := new.raw_user_meta_data->>'role';
  
  -- Validate role
  if v_role is null or v_role not in ('client', 'participant', 'admin') then
    raise exception 'Invalid or missing role in user metadata';
  end if;

  -- Insert into profiles with error handling
  begin
    insert into public.profiles (id, full_name, role)
    values (new.id, new.raw_user_meta_data->>'full_name', v_role);
  exception when others then
    raise exception 'Failed to create profile: %', SQLERRM;
  end;

  -- Insert into organizations if role is client
  if v_role = 'client' then
    begin
      insert into public.organizations (owner_id, name, plan_profile)
      values (
        new.id,
        coalesce(new.raw_user_meta_data->>'organization_name', 'My Organization'),
        new.raw_user_meta_data->>'profile'
      );
    exception when others then
      raise exception 'Failed to create organization: %', SQLERRM;
    end;
  end if;

  -- Insert into participants if role is participant
  if v_role = 'participant' then
    begin
      insert into public.participants (id, country, language, consent_given)
      values (
        new.id,
        new.raw_user_meta_data->>'country',
        new.raw_user_meta_data->>'language',
        coalesce((new.raw_user_meta_data->>'consent')::boolean, false)
      );
    exception when others then
      raise exception 'Failed to create participant record: %', SQLERRM;
    end;
  end if;

  return new;
exception when others then
  -- Log error and re-raise
  raise exception 'Error in handle_new_user trigger: %', SQLERRM;
end;
$$;

-- Drop existing trigger if it exists
drop trigger if exists on_auth_user_created on auth.users;

-- Create the trigger
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
