# Conception — Synchronisation au compte de l'historique du diagnostic méthodologie

Lot P1 « accueil hybride » — document de conception uniquement.
**Aucun code n'est écrit avec ce document, aucune migration n'est appliquée,
ni en production ni ailleurs.** La migration SQL en annexe A est une
proposition à relire, à appliquer uniquement lors du push suivant, après
validation explicite.

Date : 2026-12-20 · Branche : `accueil-hybride-p1-2026-12-20`

---

## 1. État actuel (vérifié dans le dépôt)

- L'historique vit uniquement dans le navigateur :
  `src/features/methodologie/diagnostic-history.ts` définit
  `DIAGNOSTIC_HISTORY_STORAGE_KEY = 'opj-methodologie-diagnostic-v1'`,
  un payload `{ v: 1, entries }`, un plafond `DIAGNOSTIC_HISTORY_MAX = 20`
  entrées, et des fonctions pures déjà testées
  (`sanitizeDiagnosticHistory`, `parseDiagnosticHistoryPayload`,
  `appendDiagnosticEntry`, `diagnosticEvolution` — tests dans
  `src/features/methodologie/diagnostic-history.test.ts`).
- Une entrée = `{ completedAt (ISO), parisDay (YYYY-MM-DD Europe/Paris),
  profil { connaissances, methode, temps } (parts 0–1),
  etapeRecommandee (entier 0–5) }`. Le nettoyage (`sanitizeEntry`) rejette
  toute entrée hors de ces bornes.
- `src/components/methodologie/DiagnosticClient.tsx` lit/écrit ce
  localStorage et étiquette honnêtement : titre « Historique de tes
  diagnostics — sur cet appareil », mention « rien n'est envoyé à ton
  compte » (l. ~291, ~335, ~360, ~469 au moment de la rédaction).
- La route existante `src/app/api/methodologie/diagnostic/route.ts` ne sert
  que le QCM méthode (questions en GET, correction en POST, `no-store`) :
  elle ne persiste rien et ne doit pas être détournée pour l'historique.

## 2. Inventaire des patterns Supabase existants

### 2.1 Pattern « préférences » — écriture authentifiée, RLS « ses lignes »

Preuves :

- Table `public.user_engagement_preferences` : migration
  `supabase/migrations/20260412160000_user_engagement_preferences.sql`.
  `user_id uuid primary key references auth.users(id) on delete cascade`,
  RLS activée, policies SELECT / INSERT / UPDATE limitées à
  `auth.uid() = user_id`. Pas de policy DELETE.
- API : `src/app/api/user-preferences/route.ts` — client serveur
  `createSupabaseServerClient()` (`src/libs/supabase/supabase-server-client.ts`,
  clé anon + cookies de session), `supabase.auth.getUser()`, **401 si pas
  d'utilisateur**, lecture `.eq('user_id', user.id).maybeSingle()`,
  écriture `upsert(row, { onConflict: 'user_id' })` avec `user_id` pris de
  la session, jamais du corps de la requête. Validation des champs un par
  un côté serveur (types et valeurs par défaut explicites).
- Consommateurs : `src/components/account/EngagementPreferencesCard.tsx`,
  `src/components/providers/ThemeHintSync.tsx` (le thème reste piloté par
  localStorage côté client, la table n'est qu'un miroir compte — précédent
  direct pour notre fusion local → compte).
- Type présent dans `src/libs/supabase/types.ts`
  (`user_engagement_preferences`, l. ~547).

### 2.2 Pattern « habitude » — écriture service-role uniquement

Preuves :

- Migration `supabase/migrations/20261219220000_habit_readiness.sql` :
  tables `public.activity_journal`, `public.user_daily_quests`,
  `public.readiness_snapshots` (+ `user_habit_streaks`). RLS : **SELECT de
  ses lignes pour `authenticated`, aucune policy d'écriture**,
  `revoke all … from anon, authenticated`, `grant select … to authenticated`,
  `grant all … to service_role`. Contraintes riches : `unique (user_id,
  idempotency_key)`, `paris_day date default ((now() at time zone
  'Europe/Paris')::date)`, checks de bornes sur toutes les valeurs,
  rollback manuel documenté en fin de fichier.
- Écriture : `src/lib/habit-server.ts` — `server-only`, port `HabitStore`
  implémenté avec `getSupabaseAdminClient()`
  (`src/libs/supabase/supabase-admin.ts`), `userId` « doit venir de la
  session vérifiée côté serveur, jamais du corps de la requête »,
  insertions idempotentes testées avec un faux magasin en mémoire
  (`src/lib/habit-server.test.ts`, `src/lib/habit.test.ts`,
  `src/lib/readiness.test.ts`).
- Raison d'être du durcissement : l'XP et l'indice sont des valeurs à
  enjeu (anti-triche) recalculées par des règles serveur.

### 2.3 Pattern « flashcards » — écriture authentifiée directe

- Table `public.flashcard_reviews` : migration
  `supabase/migrations/20260402100000_flashcard_reviews.sql` (+ SM-2 dans
  `20260409210000_flashcard_reviews_sm2.sql`). RLS SELECT / INSERT / UPDATE /
  DELETE `auth.uid() = user_id or public.is_admin()`,
  `unique (user_id, card_id, scope)`. C'est le planning de révision
  (« flashcard schedule ») : donnée déclarative de l'utilisateur, écrite
  par lui, sans enjeu de triche — même famille que 2.1.

### 2.4 Ce qui n'existe pas

- Aucune table ni route pour les résultats de diagnostic (le commentaire
  en tête de `diagnostic-history.ts` le dit déjà).
- Les tables de 2.2 ne figurent pas dans `src/libs/supabase/types.ts` ;
  le code y accède via des casts (cf. `habit-server.ts`). La table de 2.1,
  elle, y figure.

## 3. Décision : pattern sûr réutilisable — OUI, celui des préférences (2.1/2.3)

**Pattern retenu : nouvelle table dédiée, RLS « ses lignes » en écriture
authentifiée, API route serveur sur le modèle exact de
`src/app/api/user-preferences/route.ts`.**

Justification :

1. **Nature de la donnée.** L'historique de diagnostic est une
   auto-notation déclarative, exactement comme les préférences (2.1) ou
   les buckets flashcards (2.3). Il n'alimente ni XP, ni série, ni
   indice de préparation, ni aucun droit Premium. Un utilisateur qui
   falsifierait ses propres entrées via l'API ne tromperait que son
   propre graphique d'évolution — le composant le rappelle déjà :
   « Comparaison de tes auto-notations : elle vaut ce que vaut leur
   honnêteté. » Le coût du pattern service-role (2.2) n'est donc pas
   justifié ici.
2. **Garanties suffisantes.** L'API route ne fait jamais confiance au
   corps : `user_id` vient de `auth.getUser()`, chaque champ est
   revalidé côté serveur avec les mêmes bornes que `sanitizeEntry`, et
   la RLS rejoue le contrôle en base (`auth.uid() = user_id`).
3. **Précédent de fusion.** `ThemeHintSync` prouve déjà le schéma
   « localStorage = source immédiate, table compte = miroir synchronisé »
   dans ce dépôt.

**Réutilisations écartées, et pourquoi :**

- `user_engagement_preferences` : une ligne par utilisateur, sémantique
  « préférences » (opt-in email, thème). Y loger un historique
  multi-lignes dénaturerait la table et son API.
- `activity_journal` : écriture service-role uniquement, `kind` fermé par
  check (`quiz_session`, `flashcard_review`, …) sans valeur
  « diagnostic », et c'est la source de vérité de la série/XP. Y écrire
  des diagnostics polluerait les calculs d'habitude.
- `readiness_snapshots` : un snapshot **quotidien** d'indice décomposé
  (quiz/cartes/définitions/parcours), clé `(user_id, paris_day)` — ni la
  granularité (plusieurs diagnostics par jour possibles) ni la sémantique
  (le profil méthode n'est pas l'indice) ne correspondent.

**Condition de validité de la décision :** l'historique synchronisé ne
doit jamais être branché sur l'XP, la série, l'indice de préparation ou
un déblocage Premium sans repasser au pattern 2.2 (recalcul serveur).
Cette condition est écrite dans la conception (§5.4), pas seulement ici.

## 4. Schéma proposé (nouvelle table)

`public.methodology_diagnostic_history` — une ligne par diagnostic terminé :

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | `uuid` | `primary key default gen_random_uuid()` |
| `user_id` | `uuid` | `not null references auth.users(id) on delete cascade` |
| `completed_at` | `timestamptz` | `not null` — clé naturelle d'idempotence avec `user_id` |
| `paris_day` | `date` | `not null` — **recalculé côté serveur** depuis `completed_at` (voir §5.2) |
| `score_connaissances` | `numeric(5,4)` | `not null check (between 0 and 1)` |
| `score_methode` | `numeric(5,4)` | idem |
| `score_temps` | `numeric(5,4)` | idem |
| `etape_recommandee` | `smallint` | `not null check (between 0 and 5)` |
| `created_at` | `timestamptz` | `not null default now()` |

- `unique (user_id, completed_at)` : les entrées v1 locales n'ont **aucun
  identifiant** ; `completed_at` (précision milliseconde, généré une seule
  fois par diagnostic terminé, gardé par `savedRef` dans
  `DiagnosticClient`) est la seule clé de déduplication disponible sans
  migrer le format local. Collision réelle : deux diagnostics terminés la
  même milliseconde pour le même compte — négligeable, et le perdant est
  un doublon, pas une donnée différente.
- Index `(user_id, completed_at desc)` pour la lecture « mes 20 derniers ».
- Pas de colonne `profil jsonb` : les colonnes typées portent les checks
  de bornes en base, comme `readiness_snapshots` porte les siens.
- **Append-only** : pas de policy UPDATE. Une entrée est un fait passé ;
  la correction n'existe pas, seul l'ajout et la suppression (droit à
  l'effacement, §5.3) existent.
- RLS : SELECT / INSERT / DELETE `to authenticated using/with check
  (auth.uid() = user_id)` ; `revoke all from anon` ; pas de grant
  d'écriture à `anon`. Suppression du compte → cascade (cohérent avec
  toutes les tables inventoriées).
- SQL complet, idempotent (`if not exists`, `drop policy if exists`) et
  rollback en commentaire, sur le modèle de
  `20261219220000_habit_readiness.sql` : **annexe A, non appliquée**.
  Nom de fichier proposé : `supabase/migrations/20261221120000_methodology_diagnostic_history.sql`
  (date à ajuster au jour du push).

## 5. API proposée

Nouvelle route : `src/app/api/methodologie/diagnostic/history/route.ts`
(la route `…/diagnostic/route.ts` existante reste inchangée).
Même squelette que `user-preferences/route.ts` : `createSupabaseServerClient()`,
`auth.getUser()`, en-têtes `Cache-Control: no-store, private` (repris de la
route diagnostic existante).

### 5.1 `GET` — lire l'historique du compte

- Non connecté → `401 { error: 'Unauthorized' }`.
- Connecté → `{ v: 1, entries: DiagnosticHistoryEntry[] }` : mêmes forme
  et ordre (chronologique croissant) que le payload localStorage, pour
  que `DiagnosticClient` consomme les deux sources sans conversion.
  Requête : `.eq('user_id', user.id).order('completed_at').limit(20)`
  en prenant les 20 **plus récentes** puis en réordonnant croissant —
  le plafond de 20 est appliqué côté serveur, pas seulement côté client.
- Erreur Supabase → `500`, aucune donnée partielle renvoyée.

### 5.2 `POST` — ajouter une entrée ou importer un lot local

Corps accepté : `{ entry }` (fin de diagnostic) ou `{ entries }`
(import de fusion, §6), jamais les deux. Pour chaque entrée :

- Revalidation serveur stricte, miroir de `sanitizeEntry`
  (`diagnostic-history.ts`) : `completedAt` parsable, trois scores
  finis dans [0, 1], `etapeRecommandee` entier 0–5. Entrée invalide →
  rejetée individuellement en mode lot (réponse détaille
  `accepted` / `duplicates` / `rejected`), `400` en mode unitaire.
- `paris_day` **recalculé côté serveur** depuis `completedAt` avec
  `parisDayId()` de `src/lib/habit.ts` (l. 32) ; la valeur envoyée par
  le client est ignorée. Un fuseau ne se déclare pas, il se calcule.
- `completedAt` dans le futur (> maintenant + 5 min de tolérance
  d'horloge) ou plus vieux que 2 ans → rejeté : borne anti-absurdité,
  pas une règle métier.
- Insertion `upsert(..., { onConflict: 'user_id,completed_at',
  ignoreDuplicates: true })` : rejouer le même POST est sans effet.
- Plafond : après insertion, si le compte dépasse 20 entrées, les plus
  anciennes au-delà des 20 plus récentes sont supprimées **par la route,
  pour ce seul utilisateur** — le plafond local devient un plafond
  compte, annoncé dans l'étiquetage (§7).
- Réponse `200 { entries }` : l'historique compte faisant foi après
  l'opération (le client remplace son miroir local par cette réponse).

### 5.3 `DELETE` — effacer son historique

- `DELETE` sans corps : supprime toutes les entrées de l'utilisateur
  (`.eq('user_id', user.id)`), pour le bouton « Effacer l'historique »
  côté compte. C'est la raison de la policy DELETE (§4), absente du
  pattern préférences mais présente dans le pattern flashcards.
- Le miroir localStorage est vidé par le client dans le même geste —
  sinon l'import de fusion (§6) ressusciterait tout au prochain passage.

### 5.4 Garde-fous

- Aucun `user_id` accepté dans le corps (ignoré s'il est présent, comme
  `user-preferences` construit la ligne depuis la session).
- Aucune écriture via `getSupabaseAdminClient()` : le service-role
  contournerait la RLS sans bénéfice ici. Si un jour un usage serveur
  (statistiques anonymisées…) apparaît, il fera l'objet d'une autre
  conception.
- Aucun couplage XP / série / indice / Premium (§3, condition).

## 6. Fusion localStorage → compte

Principe : **union, jamais remplacement, jamais de suppression propagée.**

1. **Anonyme (statu quo intégral).** Sans session, rien ne change :
   localStorage seul, étiquetage « sur cet appareil » (§7).
2. **Première connexion (ou premier chargement connecté de la page
   méthodologie).** Le client appelle `GET` (compte) et lit le
   localStorage, puis :
   - entrées locales absentes du compte (clé `completedAt`) → `POST
     { entries }` d'import ;
   - réponse du POST = historique fusionné faisant foi → le client
     réécrit le localStorage avec ce payload `{ v: 1, entries }`
     (le format local ne change pas, pas de v2) ;
   - le localStorage devient un **miroir/cache** du compte tant que la
     session dure (précédent `ThemeHintSync`).
3. **Diagnostic terminé en étant connecté.** Écriture locale immédiate
   (affichage instantané, hors-ligne toléré) **puis** `POST { entry }` :
   - succès → l'entrée est marquée synchronisée par la réponse du
     serveur (le miroir est remplacé par la réponse, §5.2) ;
   - échec (réseau, 500) → l'entrée reste locale avec l'état
     « en attente de synchronisation » (§7) et sera réimportée par le
     passage n° 2 à la prochaine visite connectée. Aucune perte, aucun
     doublon grâce à `(user_id, completed_at)`.
4. **Diagnostic terminé hors-ligne / anonyme, connexion plus tard** :
   couvert par le n° 2, sans code spécifique.
5. **Conflits.** Append-only ⇒ le seul conflit possible est le doublon
   (résolu par la contrainte unique) et le plafond : au-delà de 20, ce
   sont les entrées les plus anciennes de l'**union** qui tombent, des
   deux côtés, au même moment (réponse serveur). Aucun « dernier
   écrivain gagne » : il n'y a rien à écraser.
6. **Changement de compte sur le même navigateur.** Le miroir local
   contient les entrées du compte A ; si le compte B se connecte,
   l'import du n° 2 verserait l'historique de A chez B. Parade retenue :
   le client mémorise dans une clé séparée
   `opj-methodologie-diagnostic-owner` l'`user_id` du dernier compte
   synchronisé ; si l'`user_id` de session diffère, le miroir local est
   **écarté sans import** (remplacé par le `GET` du nouveau compte) —
   on préfère ne pas fusionner plutôt que fusionner chez le mauvais
   compte. L'historique de A n'est pas perdu : il est sur le compte A.

## 7. Étiquetage honnête (textes proposés)

La règle actuelle du fichier (« doit être étiqueté honnêtement ») reste
la norme ; seuls les états réels sont affichés :

| État | Titre / mention affichés |
|---|---|
| Anonyme | « Historique de tes diagnostics — sur cet appareil » + texte actuel inchangé (« aucun envoi au compte… »). |
| Connecté, tout est synchronisé | « Historique de tes diagnostics — synchronisé avec ton compte » + « Conservé sur ton compte (20 derniers) et en copie sur cet appareil. Tu le retrouves sur tes autres appareils connectés au même compte. » |
| Connecté, entrées en attente (§6.3 échec) | Même titre + ligne distincte : « N diagnostic(s) en attente de synchronisation — conservé(s) sur cet appareil pour l'instant. » Jamais le titre « synchronisé » seul dans cet état. |
| Import de fusion effectué | Une mention ponctuelle après import : « Ton historique de cet appareil a été ajouté à ton compte. » |

Interdits : « synchronisé » avant la réponse 200 du POST ; toute
promesse de conservation au-delà des 20 dernières entrées ; toute
mention du compte quand la session est absente ou expirée (retour à
l'étiquette « sur cet appareil »).

## 8. Plan de tests (à implémenter avec le code, pas avec ce document)

1. **Unitaires — logique pure** (étendre
   `src/features/methodologie/diagnostic-history.test.ts` ou nouveau
   `diagnostic-sync.test.ts`) : fusion union/déduplication par
   `completedAt`, plafond 20 sur l'union, tri, garde « autre compte »
   (§6.6), aucun effet sur des entrées invalides (réutiliser
   `sanitizeDiagnosticHistory`, déjà testée).
2. **Route API** (modèle : `src/app/api/premium/examen-blanc/route.test.ts`,
   client Supabase mocké) :
   - `GET`/`POST`/`DELETE` sans session → 401 ;
   - `POST` unitaire valide → ligne construite avec le `user_id` de
     session même si le corps en fournit un autre ; `paris_day`
     recalculé (entrée envoyée avec un `parisDay` faux → corrigée) ;
   - scores hors [0,1], `etapeRecommandee` = 6, `completedAt` futur →
     rejet, zéro insertion ;
   - `POST` rejoué à l'identique → une seule ligne (idempotence) ;
   - import de lot mixte → compteurs accepted/duplicates/rejected exacts ;
   - plafond : 21ᵉ entrée → la plus ancienne disparaît, les 20 restantes
     sont les plus récentes.
3. **Composant** (modèle : tests existants de `DiagnosticClient` /
   `InfractionsMotPourMot.test.tsx` pour le localStorage) : étiquette
   « sur cet appareil » en anonyme ; « synchronisé » seulement après
   POST 200 ; mention « en attente » après POST en échec ; pas d'appel
   réseau du tout en anonyme.
4. **Migration (revue, pas d'exécution prod à ce stade)** : relire
   l'annexe A contre les conventions de `20261219220000_habit_readiness.sql`
   (idempotence, rollback) ; au push suivant, l'appliquer d'abord sur un
   environnement local/staging Supabase et vérifier RLS avec deux
   utilisateurs de test (A ne voit ni n'écrit les lignes de B — test
   équivalent aux policies de `flashcard_reviews`).
5. **E2E** (optionnel, après implémentation) : parcours connecté
   diagnostic → déconnexion → reconnexion sur un « autre appareil »
   (contexte navigateur neuf) → historique présent.

## 9. Ordre d'implémentation au push suivant

1. Migration annexe A appliquée (staging puis production, avant le code :
   la route tolère une table absente en répondant 500, le client garde
   alors le comportement local actuel — dégradation propre, cf. §6.3).
2. Régénérer ou compléter `src/libs/supabase/types.ts` pour
   `methodology_diagnostic_history` (la table de 2.1 y figure ; suivre ce
   précédent plutôt que les casts de 2.2).
3. Route `…/diagnostic/history/route.ts` + validation serveur partagée.
4. `DiagnosticClient` : états de synchronisation, fusion §6, étiquettes §7.
5. Tests §8 (1–3 obligatoires avant push ; 4 avant application prod).

## 10. Reste à décider par Kevin

1. **Synchronisation pour tout compte connecté ou réservée au Premium ?**
   Recommandation de cette conception : tout compte connecté — le
   diagnostic est l'entrée gratuite du parcours, et aucune autre donnée
   d'apprentissage synchronisée (flashcards, préférences) n'est Premium.
   À confirmer.
2. **Plafond de 20 entrées conservé côté compte ?** Recommandation :
   oui, identique au local, annoncé dans l'étiquette (§7). Passer à
   illimité changerait la promesse et le coût de lecture.
3. **Bouton « Effacer l'historique »** (donc `DELETE` §5.3 et policy
   DELETE) : inclus dans la conception, à confirmer — sans lui,
   l'utilisateur ne peut pas purger ses auto-notations côté compte.
4. **Date d'application de la migration** : au push suivant uniquement,
   jamais avec ce document (voir §9, étape 1).

---

## Annexe A — Migration SQL proposée (NON appliquée)

À enregistrer, au moment du push suivant, sous
`supabase/migrations/<horodatage>_methodology_diagnostic_history.sql`.
Ne pas appliquer en production à ce stade.

```sql
-- Historique des diagnostics méthodologie synchronisé au compte.
-- Pattern : user_engagement_preferences (20260412160000) — RLS « ses
-- lignes » en écriture authentifiée via API route serveur
-- (src/app/api/methodologie/diagnostic/history/route.ts).
-- Append-only : aucune policy UPDATE. Donnée déclarative
-- (auto-notations) : n'alimente ni XP, ni série, ni indice, ni Premium.
-- Migration additive et réversible (rollback en bas de fichier).

create table if not exists public.methodology_diagnostic_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  completed_at timestamptz not null,
  paris_day date not null,
  score_connaissances numeric(5, 4) not null
    check (score_connaissances >= 0 and score_connaissances <= 1),
  score_methode numeric(5, 4) not null
    check (score_methode >= 0 and score_methode <= 1),
  score_temps numeric(5, 4) not null
    check (score_temps >= 0 and score_temps <= 1),
  etape_recommandee smallint not null
    check (etape_recommandee between 0 and 5),
  created_at timestamptz not null default now(),
  constraint methodology_diagnostic_history_user_completed_key
    unique (user_id, completed_at)
);

comment on table public.methodology_diagnostic_history is
  'Historique des diagnostics méthodologie (auto-notations 0–1, étape recommandée 0–5). Append-only, 20 dernières entrées par utilisateur (plafond appliqué par la route API). paris_day recalculé côté serveur depuis completed_at.';

create index if not exists idx_methodology_diagnostic_history_user_completed
  on public.methodology_diagnostic_history (user_id, completed_at desc);

alter table public.methodology_diagnostic_history enable row level security;

drop policy if exists "methodology_diagnostic_select_own"
  on public.methodology_diagnostic_history;
create policy "methodology_diagnostic_select_own"
  on public.methodology_diagnostic_history for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "methodology_diagnostic_insert_own"
  on public.methodology_diagnostic_history;
create policy "methodology_diagnostic_insert_own"
  on public.methodology_diagnostic_history for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "methodology_diagnostic_delete_own"
  on public.methodology_diagnostic_history;
create policy "methodology_diagnostic_delete_own"
  on public.methodology_diagnostic_history for delete
  to authenticated
  using (auth.uid() = user_id);

-- Pas de policy UPDATE : une entrée est un fait passé, immuable.

revoke all on public.methodology_diagnostic_history from anon;
revoke update on public.methodology_diagnostic_history from authenticated;
grant select, insert, delete
  on public.methodology_diagnostic_history to authenticated;
grant all on public.methodology_diagnostic_history to service_role;

-- ROLLBACK (manuel) :
--   drop table if exists public.methodology_diagnostic_history;
```

## Annexe B — Fichiers cités (preuves de l'inventaire)

- `src/features/methodologie/diagnostic-history.ts` et son test
  `src/features/methodologie/diagnostic-history.test.ts`
- `src/components/methodologie/DiagnosticClient.tsx`
- `src/app/api/methodologie/diagnostic/route.ts` (QCM, aucune persistance)
- `src/app/api/user-preferences/route.ts` (pattern retenu)
- `supabase/migrations/20260412160000_user_engagement_preferences.sql`
- `supabase/migrations/20261219220000_habit_readiness.sql` (pattern écarté
  pour cette donnée : `activity_journal`, `user_daily_quests`,
  `readiness_snapshots`, écriture service-role)
- `src/lib/habit-server.ts`, `src/lib/habit.ts` (`parisDayId`, l. 32),
  `src/libs/supabase/supabase-admin.ts`,
  `src/libs/supabase/supabase-server-client.ts`
- `supabase/migrations/20260402100000_flashcard_reviews.sql`
- `src/components/providers/ThemeHintSync.tsx` (précédent local → compte)
- `src/libs/supabase/types.ts` (`user_engagement_preferences`, l. ~547)
