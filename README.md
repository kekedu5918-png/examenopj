# ExamenOPJ — examenopj.fr

Plateforme indépendante de révision pour l'examen d'officier de police judiciaire (OPJ),
session 2027 (examens du 8 janvier et de juin 2027). Elle n'est affiliée ni à la Police
nationale ni à l'administration et ne remplace ni la formation officielle ni les textes
de référence publiés sur Légifrance.

## Contenu

- **Référentiel infractions** : 165 fiches classées par famille (personnes, biens,
  circulation routière, nation/État/paix publique, stupéfiants, mineurs et famille, armes),
  tableau filtrable par classification, nature et chances de tomber à l'épreuve,
  mode « Par cœur » mot pour mot avec auto-test, recherche sans accents.
- **Fondamentaux** : 46 fiches en accès libre.
- **Entraînement** : quiz corrigés, flashcards avec répétition espacée, ateliers PV
  et rapport de synthèse, articulation interactive.
- **Enquêtes** : 2 enquêtes complètes + 8 fiches d'enquête thématiques (Premium).

## Offre

| Plan | Prix | Accès |
| --- | --- | --- |
| Gratuit | 0 € | Fondamentaux, référentiel en consultation, 5 quiz/jour |
| Premium mensuel | 9,90 €/mois | Tout le contenu, sans engagement |
| Pass annuel | 49 € paiement unique | Tout le contenu pendant 12 mois à partir de l'achat |

Essai gratuit de 7 jours à l'inscription, sans carte bancaire.

## Stack

- **Next.js 14** (App Router) + React 18 + TypeScript + Tailwind CSS
- **Supabase** : Postgres, Auth (e-mail/mot de passe, Google, GitHub), RLS sur toutes les tables
- **Stripe** : Checkout, abonnement mensuel, pass annuel en paiement unique,
  portail client, webhooks signés et idempotents (droits premium, remboursements)
- **Resend** : e-mails transactionnels et rappels (cron Vercel quotidien)
- **Vercel** : hébergement, déploiements preview par branche
- **PostHog** : mesure d'audience, uniquement après consentement

## Démarrage local

```bash
npm install
cp .env.local.example .env.local   # renseigner les variables ci-dessous
npm run dev
```

### Variables d'environnement (noms uniquement)

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique Supabase (RLS appliquée) |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé service-role, serveur uniquement (webhooks, cron) |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe |
| `STRIPE_WEBHOOK_SECRET` | Secret de signature du webhook Stripe |
| `STRIPE_CHECKOUT_ENABLED` | Kill-switch checkout, désactivé par défaut (`true` requis, y compris en test) |
| `STRIPE_LIVE_CHECKOUT_ENABLED` | Second verrou live, désactivé par défaut (requis en plus avec une clé live) |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | Envoi d'e-mails |
| `CRON_SECRET` | Protection du cron de rappels |
| `NEXT_PUBLIC_POSTHOG_KEY` / `NEXT_PUBLIC_POSTHOG_HOST` | Mesure d'audience (optionnel) |

Ne jamais commiter de valeur de secret : seuls les noms figurent ici.

## Base de données

Les migrations vivent dans `supabase/migrations/` et sont la source de vérité du schéma.
Toute nouvelle table doit activer RLS et définir ses politiques dans la même migration.
Le code tolère l'absence temporaire d'une table récente (lecture dégradée) pour permettre
de déployer le code avant d'appliquer la migration.

## Stripe

Les produits et prix de référence sont décrits dans `stripe-fixtures.json`
(mensuel 990 centimes récurrent, pass annuel 4 900 centimes en paiement unique,
métadonnée `price_card_variant`). Le webhook doit déclarer au minimum :
`checkout.session.completed`, `checkout.session.expired`, `charge.refunded`,
les événements produits/prix/abonnements et `invoice.payment_failed`.

**Garde checkout (fermée par défaut).** Aucun encaissement réel n'est
autorisé sans autorisation de cumul et statut : `createCheckoutAction`
évalue `src/libs/stripe/checkout-guard.ts` avant toute création de session.
Sans `STRIPE_CHECKOUT_ENABLED=true`, le checkout est inactif (même en mode
test) ; avec une clé live, `STRIPE_LIVE_CHECKOUT_ENABLED=true` est en plus
requis — activer le test n'active donc jamais le live. Clé absente ou de
format inconnu = blocage. Pour tester localement : clé de test +
`STRIPE_CHECKOUT_ENABLED=true`, verrou live laissé désactivé. L'activation
live est une décision explicite ultérieure (autorisation, statut, CGV,
hébergement commercial), pas un simple changement de clé.

## Qualité

```bash
npm test          # Vitest
npx tsc --noEmit  # Typecheck
npm run build     # Build de production
npm run lint      # ESLint
```

Les compteurs affichés (fiches, questions) sont calculés depuis les données réelles.
Aucune preuve sociale inventée : pas de faux avis, pas de faux utilisateurs.
