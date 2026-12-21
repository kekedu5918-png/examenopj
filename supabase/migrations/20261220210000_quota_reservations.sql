-- Séparation quota / activité réelle (lot P0-2).
--
-- Avant : les réservations du quota gratuit quiz/flashcards étaient
-- écrites dans public.activity_journal (kinds quiz_session /
-- flashcard_review, clés préfixées quota:). Ouvrir une session puis
-- l'abandonner validait donc la série et pouvait valider une quête
-- flashcards, sans aucune réponse ni notation.
--
-- Après : les réservations vivent dans cette table dédiée, par slots
-- numérotés 1..limite et jour Europe/Paris. activity_journal ne
-- contient plus que de l'activité réalisée (réponses quiz enregistrées,
-- flashcards notées, leçons, définitions, quêtes terminées). Les
-- anciennes lignes quota: du journal sont exclues à la lecture
-- (isQuotaReservationJournalRow) et ne servent qu'à amorcer le quota du
-- jour de transition, pour ne pas le remettre à zéro au déploiement.
--
-- SÉQUENCEMENT : appliquer cette migration AVANT de déployer le code
-- P0-2. Sans elle, le quota du compte gratuit et la correction IA
-- échouent en 503 explicite (fail-closed, jamais d'illimité silencieux).
-- Aucune donnée à migrer : les slots du jour de bascule sont ré-amorcés
-- depuis l'ancien journal et l'usage réel du jour.

create table if not exists public.quota_reservations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('quiz', 'flashcards', 'correction-rapport')),
  paris_day date not null default ((now() at time zone 'Europe/Paris')::date),
  slot int not null check (slot >= 1),
  source_ref text check (source_ref is null or char_length(source_ref) <= 200),
  origin text not null default 'session' check (char_length(origin) between 1 and 40),
  created_at timestamptz not null default now(),
  constraint quota_reservations_unique_slot unique (user_id, kind, paris_day, slot)
);

comment on table public.quota_reservations is
  'Réservations de quota (quiz, flashcards, correction rapport IA) par slots et jour Europe/Paris. Réserver n''est pas réaliser : cette table ne valide ni série, ni quête, ni XP. Écriture service-role uniquement.';

create index if not exists idx_quota_reservations_user_day
  on public.quota_reservations (user_id, paris_day desc);

-- RLS : aucune policy pour anon/authenticated, service-role uniquement.
-- Le client ne lit ni n'écrit ses réservations en direct ; les routes
-- serveur renvoient l'état du quota après vérification de session.
alter table public.quota_reservations enable row level security;
revoke all on public.quota_reservations from anon, authenticated;
grant all on public.quota_reservations to service_role;

-- Rollback (perte des réservations du jour en cours uniquement) :
--   drop table if exists public.quota_reservations;
