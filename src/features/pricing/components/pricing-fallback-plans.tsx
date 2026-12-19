import Link from 'next/link';
import { IoCheckmark } from 'react-icons/io5';

import { cn } from '@/utils/cn';

/**
 * Affiché uniquement si les produits Stripe synchronisés ne renvoient pas les prix.
 * Aligné sur l'offre réelle : Gratuit 0 €, Premium 4,99 €/mois,
 * Pass annuel 30 € (paiement unique, 12 mois d'accès à partir de l'achat).
 * Examens 2027 : 8 janvier et juin — le pass annuel couvre les deux.
 */
const PLANS_FALLBACK = [
  {
    name: 'Gratuit',
    price: '0 €',
    period: '',
    description: 'Pour découvrir la plateforme',
    features: [
      '46 fiches fondamentaux en accès libre',
      'Référentiel des 165 infractions (consultation)',
      'Quiz : 5 questions par jour',
      'Parcours en 7 leçons',
      'Méthode des 3 épreuves',
    ],
    cta: 'Commencer gratuitement',
    href: '/inscription',
    highlight: false,
  },
  {
    name: 'Premium mensuel',
    price: '4,99 €',
    period: '/ mois',
    description: 'Accès complet, sans engagement, résiliable à tout moment',
    features: [
      'Tout le plan Gratuit',
      'Référentiel complet des 165 infractions, mode Par cœur mot pour mot',
      '2 enquêtes complètes + 8 fiches d’enquête thématiques',
      'Quiz illimité + statistiques de progression',
      'Flashcards avec répétition espacée',
      'Modèles de PV et sujets d’entraînement corrigés',
      'Articulation interactive',
    ],
    cta: "S'abonner",
    href: '/inscription',
    highlight: false,
  },
  {
    name: 'Pass annuel',
    price: '30 €',
    period: 'paiement unique',
    description: '12 mois d’accès à partir de l’achat — couvre les examens du 8 janvier et de juin 2027',
    features: [
      'Tout le Premium mensuel, pendant 12 mois',
      'Paiement unique, sans renouvellement automatique',
      'Rentable dès le 7e mois face au mensuel',
      'Mises à jour au fil de la formation incluses',
    ],
    cta: 'Prendre le pass annuel',
    href: '/inscription',
    highlight: true,
  },
] as const;

export function PricingFallbackPlans() {
  return (
    <div className='flex w-full flex-col items-stretch justify-center gap-6 lg:flex-row lg:gap-8'>
      {PLANS_FALLBACK.map((plan) => (
        <div
          key={plan.name}
          className={cn(
            'flex w-full flex-1 flex-col rounded-xl border p-6 shadow-ij-card ring-1 ring-ij-border lg:p-8',
            plan.highlight
              ? 'border-ij-accent/55 bg-ij-accent-soft ring-ij-accent/25'
              : 'border-ij-border bg-ij-surface',
          )}
        >
          {plan.highlight ? (
            <span className='mb-2 inline-block w-fit rounded-full border border-ij-accent/40 bg-ij-accent/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-ij-accent'>
              Recommandé
            </span>
          ) : null}
          <h3 className='font-sans text-xl font-extrabold text-ij-text'>{plan.name}</h3>
          <p className='mt-1 text-sm text-ij-text-muted'>{plan.description}</p>
          <p className='mt-4 flex items-baseline gap-1'>
            <span className='text-3xl font-bold text-ij-text'>{plan.price}</span>
            <span className='text-ij-text-muted'>{plan.period}</span>
          </p>
          <ul className='mt-6 flex flex-1 flex-col gap-2.5'>
            {plan.features.map((f) => (
              <li key={f} className='flex gap-2 text-sm text-ij-text'>
                <IoCheckmark className='mt-0.5 h-4 w-4 shrink-0 text-ij-success/90' />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link
            href={plan.href}
            className={cn(
              'mt-8 inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 py-3.5 text-center text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
              plan.highlight
                ? 'bg-ij-accent text-white hover:opacity-90'
                : 'border border-ij-border bg-ij-surface text-ij-text hover:bg-ij-surface-2',
            )}
          >
            {plan.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
