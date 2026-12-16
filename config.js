// ================================================================
// CONFIGURATIE SUPABASE
// 1. Mergi pe https://supabase.com si creeaza un proiect gratuit
// 2. Du-te la Settings > API
// 3. Copiaza "Project URL" si "anon public" key mai jos
// ================================================================

window.SUPABASE_URL      = 'https://udggffogeizmxzmcvhbx.supabase.co'
window.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVkZ2dmZm9nZWl6bXh6bWN2aGJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NDE1MTUsImV4cCI6MjExMzAxNzUxNX0.Z-R3ptu746ykUvWUjg_g1VS0pHyLqoO_auts21fTiaA'

// Dupa ce ai completat cheile de mai sus, ruleaza acest SQL
// in Supabase > SQL Editor:
//
// create table public.subscribers (
//   id uuid references auth.users on delete cascade primary key,
//   email text,
//   status text default 'trial' check (status in ('trial','active','expired')),
//   trial_ends_at timestamptz default (now() + interval '7 days'),
//   subscription_ends_at timestamptz,
//   created_at timestamptz default now()
// );
// alter table public.subscribers enable row level security;
// create policy "own data" on public.subscribers
//   for select using (auth.uid() = id);
// create or replace function public.handle_new_user()
// returns trigger language plpgsql security definer as $$
// begin
//   insert into public.subscribers(id, email) values (new.id, new.email);
//   return new;
// end;
// $$;
// create trigger on_auth_user_created
//   after insert on auth.users
//   for each row execute procedure public.handle_new_user();
