-- Create a logs table to debug trigger execution
create table if not exists public.app_logs (
  id uuid default gen_random_uuid() primary key,
  message text,
  details jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Update the function to add logging
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  -- Log the start of the function and the metadata
  insert into public.app_logs (message, details)
  values ('handle_new_user triggered', jsonb_build_object('user_id', new.id, 'metadata', new.raw_user_meta_data));

  -- Insert into profiles
  begin
    insert into public.profiles (id, full_name, role)
    values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'role');
  exception when others then
    insert into public.app_logs (message, details)
    values ('Error inserting into profiles', jsonb_build_object('error', SQLERRM));
    raise; -- Re-raise error to abort transaction
  end;

  -- Insert into organizations if role is client
  if new.raw_user_meta_data->>'role' = 'client' then
    insert into public.app_logs (message) values ('Processing client role');
    insert into public.organizations (owner_id, name, plan_profile)
    values (
      new.id,
      new.raw_user_meta_data->>'organization_name',
      new.raw_user_meta_data->>'profile'
    );
  end if;

  -- Insert into participants if role is participant
  if new.raw_user_meta_data->>'role' = 'participant' then
    insert into public.app_logs (message) values ('Processing participant role');
    insert into public.participants (id, country, language, consent_given)
    values (
      new.id,
      new.raw_user_meta_data->>'country',
      new.raw_user_meta_data->>'language',
      (new.raw_user_meta_data->>'consent')::boolean
    );
  end if;

  return new;
exception when others then
  insert into public.app_logs (message, details)
  values ('Unhandled error in trigger', jsonb_build_object('error', SQLERRM));
  return new; -- Return new to allow user creation even if trigger fails (for debugging)
end;
$$;
