-- Progression « Je maîtrise » des infractions, liée au compte.
-- Une ligne par (utilisateur, infraction) ; mastered=false est une tombe :
-- elle empêche un appareil au localStorage périmé de ré-importer une fiche
-- volontairement décochée lors de la fusion local -> compte.
create table if not exists public.user_infraction_mastery (
  user_id uuid not null references auth.users (id) on delete cascade,
  infraction_id text not null check (infraction_id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  mastered boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, infraction_id)
);

comment on table public.user_infraction_mastery is
  'Maîtrise des fiches infractions par utilisateur connecté. Écriture par le propriétaire via RLS (Server Actions).';

alter table public.user_infraction_mastery enable row level security;

drop policy if exists "Can view own infraction mastery." on public.user_infraction_mastery;
create policy "Can view own infraction mastery."
  on public.user_infraction_mastery for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Can insert own infraction mastery." on public.user_infraction_mastery;
create policy "Can insert own infraction mastery."
  on public.user_infraction_mastery for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Can update own infraction mastery." on public.user_infraction_mastery;
create policy "Can update own infraction mastery."
  on public.user_infraction_mastery for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

revoke all on public.user_infraction_mastery from anon;
grant select, insert, update on public.user_infraction_mastery to authenticated;
