-- Socle « habitude honnête » : journal d'activité unifié (jour Europe/Paris),
-- XP idempotent écrit côté serveur, mission du jour, snapshots d'indice de
-- préparation. Migration additive et réversible (rollback en bas de fichier).
--
-- SÉQUENCEMENT PRODUCTION : le durcissement RLS de learning_path.xp_events
-- (écriture service-role uniquement) suppose que les Server Actions écrivent
-- via le client admin (src/lib/habit-server.ts). C'est le cas depuis le
-- reroutage de learningPath.completeLesson vers recordLessonHabit
-- (journal lesson_completed + xpForLesson idempotent, tolérant avant
-- migration : la leçon réussit sans XP tant que cette migration n'est pas
-- appliquée). Le pont quiz ne crédite qu'en quiz_session (pas de double
-- crédit leçon + quiz).
-- PRÉREQUIS API : le schéma learning_path doit figurer dans les schémas
-- exposés PostgREST du projet (dashboard Supabase > API > Exposed schemas,
-- et supabase/config.toml en local), sinon tous les appels .schema(
-- 'learning_path') — lectures comprises — échouent, service-role inclus.

-- ---------------------------------------------------------------------------
-- 1. XP : idempotence + jour Paris + source, sur le registre existant
--    learning_path.xp_events (pas de second registre XP).
-- ---------------------------------------------------------------------------

alter table learning_path.xp_events
  add column if not exists idempotency_key text,
  add column if not exists paris_day date,
  add column if not exists source text;

comment on column learning_path.xp_events.idempotency_key is
  'Clé d''idempotence par utilisateur (ex. xp:quiz_session:<id>). NULL pour les lignes historiques.';
comment on column learning_path.xp_events.paris_day is
  'Jour Europe/Paris du crédit, calculé côté serveur. NULL pour les lignes historiques.';
comment on column learning_path.xp_events.source is
  'quiz_session | flashcard_review | definition_mastered | lesson_completed | mission_quest | mission_complete';

-- Index unique plein (les NULL historiques restent distincts) pour que
-- ON CONFLICT (user_id, idempotency_key) soit inférable par PostgREST.
create unique index if not exists idx_lp_xp_events_user_idempotency
  on learning_path.xp_events (user_id, idempotency_key);

create index if not exists idx_lp_xp_events_user_paris_day
  on learning_path.xp_events (user_id, paris_day);

-- Garde-fou anti-triche sur les nouveaux crédits (NOT VALID : ne bloque pas
-- sur d'éventuelles lignes historiques hors bornes).
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'xp_events_amount_sane'
      and conrelid = 'learning_path.xp_events'::regclass
  ) then
    alter table learning_path.xp_events
      add constraint xp_events_amount_sane
      check (amount between 1 and 100) not valid;
  end if;
end $$;

-- Écriture service-role uniquement : un utilisateur connecté ne peut plus
-- s'attribuer d'XP via l'API. Lecture de ses propres lignes conservée.
drop policy if exists "lp_xp_events_insert_own" on learning_path.xp_events;
drop policy if exists "lp_xp_events_update_own" on learning_path.xp_events;
drop policy if exists "lp_xp_events_delete_own" on learning_path.xp_events;
revoke insert, update, delete on learning_path.xp_events from authenticated;
grant select on learning_path.xp_events to authenticated;
grant all on learning_path.xp_events to service_role;

-- ---------------------------------------------------------------------------
-- 2. Journal d'activité unifié (source de vérité de la série)
-- ---------------------------------------------------------------------------

create table if not exists public.activity_journal (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in (
    'quiz_session', 'flashcard_review', 'definition_mastered',
    'lesson_completed', 'mission_quest_completed'
  )),
  paris_day date not null default ((now() at time zone 'Europe/Paris')::date),
  source_ref text not null check (char_length(source_ref) between 1 and 200),
  idempotency_key text not null check (char_length(idempotency_key) between 1 and 300),
  metadata jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint activity_journal_user_idempotency_key unique (user_id, idempotency_key)
);

comment on table public.activity_journal is
  'Journal d''activité unifié (quiz, flashcards, définitions, parcours). Série calculée depuis paris_day, repos protégé. Écriture service-role uniquement.';

create index if not exists idx_activity_journal_user_day
  on public.activity_journal (user_id, paris_day desc);

-- ---------------------------------------------------------------------------
-- 3. Projection de série (dérivée du journal, recalculable à tout moment)
-- ---------------------------------------------------------------------------

create table if not exists public.user_habit_streaks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  current_streak int not null default 0 check (current_streak >= 0),
  longest_streak int not null default 0 check (longest_streak >= current_streak),
  total_activity_days int not null default 0 check (total_activity_days >= 0),
  last_activity_day date,
  updated_at timestamptz not null default now()
);

comment on table public.user_habit_streaks is
  'Projection de la série unifiée (repos protégé, jour Europe/Paris), dérivée de activity_journal. Remplace à terme public.user_streaks et learning_path.user_streaks. Écriture service-role uniquement.';

-- ---------------------------------------------------------------------------
-- 4. Mission du jour (3 quêtes)
-- ---------------------------------------------------------------------------

create table if not exists public.user_daily_quests (
  user_id uuid not null references auth.users (id) on delete cascade,
  paris_day date not null default ((now() at time zone 'Europe/Paris')::date),
  quest_id text not null check (char_length(quest_id) between 1 and 120),
  kind text not null check (kind in (
    'due_cards', 'quiz_mistakes', 'quiz_weak_theme', 'quiz_global',
    'definitions', 'lesson', 'reading'
  )),
  target int not null check (target > 0),
  progress int not null default 0 check (progress >= 0),
  xp_reward int not null default 5 check (xp_reward between 0 and 100),
  status text not null default 'todo' check (status in ('todo', 'done')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, paris_day, quest_id)
);

comment on table public.user_daily_quests is
  'Quêtes de la mission du jour (jour Europe/Paris), compatibles quota gratuit 5 quiz + 5 flashcards. Écriture service-role uniquement.';

create index if not exists idx_user_daily_quests_user_day
  on public.user_daily_quests (user_id, paris_day desc);

-- ---------------------------------------------------------------------------
-- 5. Snapshots d'indice de préparation (décomposé, jamais une probabilité)
-- ---------------------------------------------------------------------------

create table if not exists public.readiness_snapshots (
  user_id uuid not null references auth.users (id) on delete cascade,
  paris_day date not null default ((now() at time zone 'Europe/Paris')::date),
  index_value numeric(5, 2) not null check (index_value >= 0 and index_value <= 100),
  is_calibrating boolean not null default true,
  quiz_sessions int not null default 0 check (quiz_sessions >= 0),
  cards_reviewed int not null default 0 check (cards_reviewed >= 0),
  components jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  primary key (user_id, paris_day)
);

comment on table public.readiness_snapshots is
  'Snapshot quotidien de l''indice de préparation décomposé (0,40 quiz thèmes + 0,25 cartes ancrées/406 + 0,20 définitions/165 + 0,15 parcours/35). En calibration si < 3 sessions quiz ou < 20 cartes. Jamais une probabilité de réussite. Écriture service-role uniquement.';

-- ---------------------------------------------------------------------------
-- 6. RLS durcie : lecture de ses lignes pour authenticated, écriture
--    service-role uniquement (aucune policy insert/update/delete).
-- ---------------------------------------------------------------------------

alter table public.activity_journal enable row level security;
alter table public.user_habit_streaks enable row level security;
alter table public.user_daily_quests enable row level security;
alter table public.readiness_snapshots enable row level security;

drop policy if exists "activity_journal_select_own" on public.activity_journal;
create policy "activity_journal_select_own"
  on public.activity_journal for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_habit_streaks_select_own" on public.user_habit_streaks;
create policy "user_habit_streaks_select_own"
  on public.user_habit_streaks for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_daily_quests_select_own" on public.user_daily_quests;
create policy "user_daily_quests_select_own"
  on public.user_daily_quests for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "readiness_snapshots_select_own" on public.readiness_snapshots;
create policy "readiness_snapshots_select_own"
  on public.readiness_snapshots for select
  to authenticated
  using (auth.uid() = user_id);

revoke all on public.activity_journal from anon, authenticated;
revoke all on public.user_habit_streaks from anon, authenticated;
revoke all on public.user_daily_quests from anon, authenticated;
revoke all on public.readiness_snapshots from anon, authenticated;

grant select on public.activity_journal to authenticated;
grant select on public.user_habit_streaks to authenticated;
grant select on public.user_daily_quests to authenticated;
grant select on public.readiness_snapshots to authenticated;

grant all on public.activity_journal to service_role;
grant all on public.user_habit_streaks to service_role;
grant all on public.user_daily_quests to service_role;
grant all on public.readiness_snapshots to service_role;

-- ---------------------------------------------------------------------------
-- ROLLBACK (manuel, dans cet ordre) :
--   drop table if exists public.readiness_snapshots;
--   drop table if exists public.user_daily_quests;
--   drop table if exists public.user_habit_streaks;
--   drop table if exists public.activity_journal;
--   alter table learning_path.xp_events drop constraint if exists xp_events_amount_sane;
--   drop index if exists learning_path.idx_lp_xp_events_user_paris_day;
--   drop index if exists learning_path.idx_lp_xp_events_user_idempotency;
--   alter table learning_path.xp_events
--     drop column if exists source,
--     drop column if exists paris_day,
--     drop column if exists idempotency_key;
--   -- puis restaurer les policies/grants d'origine de xp_events
--   -- (voir 20260412140000_learning_path_schema_learning_path.sql) :
--   grant select, insert, update, delete on learning_path.xp_events to authenticated;
--   create policy "lp_xp_events_insert_own" on learning_path.xp_events
--     for insert to authenticated with check (auth.uid() = user_id);
--   create policy "lp_xp_events_update_own" on learning_path.xp_events
--     for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
--   create policy "lp_xp_events_delete_own" on learning_path.xp_events
--     for delete to authenticated using (auth.uid() = user_id);
-- ---------------------------------------------------------------------------
