-- Session d'examen visée par le candidat (pièce « date choisie »).
-- Choix explicite stocké sur le compte ; NULL = aucun choix (le client
-- et le serveur résolvent alors la session la plus proche non passée).
-- 'juin-2027' désigne la session de juin 2027 dont le jour officiel n'est
-- pas communiqué : la date effective (ancre du 1er juin 2027) est une
-- convention de planification côté code, jamais une date officielle.

alter table public.user_engagement_preferences
  add column if not exists exam_session text;

alter table public.user_engagement_preferences
  drop constraint if exists user_engagement_preferences_exam_session_check;

alter table public.user_engagement_preferences
  add constraint user_engagement_preferences_exam_session_check
  check (exam_session in ('janvier-2027', 'juin-2027'));
