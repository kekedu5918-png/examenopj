-- Copies d'examen blanc liées au compte : rédaction et réponses au jury
-- sauvegardées côté serveur (le navigateur garde en plus une copie locale).
-- Une ligne par (utilisateur, sujet) ; submitted_at marque la soumission
-- qui débloque grille et corrigé. Migration additive et réversible :
-- drop table public.examen_blanc_copies; pour revenir en arrière.
-- À appliquer manuellement (SQL Editor Supabase) avant mise en production
-- de la sauvegarde compte ; le site tolère son absence (copie locale seule).
create table if not exists public.examen_blanc_copies (
  user_id uuid not null references auth.users (id) on delete cascade,
  sujet_id text not null check (sujet_id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  redaction text not null default '' check (char_length(redaction) <= 60000),
  reponses_jury jsonb not null default '{}'::jsonb,
  submitted_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, sujet_id)
);

comment on table public.examen_blanc_copies is
  'Copies d''examen blanc par utilisateur connecté. Écriture par le propriétaire via RLS (API Premium).';

alter table public.examen_blanc_copies enable row level security;

drop policy if exists "Can view own examen blanc copies." on public.examen_blanc_copies;
create policy "Can view own examen blanc copies."
  on public.examen_blanc_copies for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Can insert own examen blanc copies." on public.examen_blanc_copies;
create policy "Can insert own examen blanc copies."
  on public.examen_blanc_copies for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Can update own examen blanc copies." on public.examen_blanc_copies;
create policy "Can update own examen blanc copies."
  on public.examen_blanc_copies for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

revoke all on public.examen_blanc_copies from anon;
grant select, insert, update on public.examen_blanc_copies to authenticated;
