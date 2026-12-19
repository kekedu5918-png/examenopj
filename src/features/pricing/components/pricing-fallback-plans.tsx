import Link from 'next/link';
import { IoCheckmark } from 'react-icons/io5';

import { cn } from '@/utils/cn';

/** Affiché uniquement si l’API Stripe / produits ne renvoie pas les prix. Aligner sur l’offre réelle (ex. 9,90 €/mois). */
const PLANS_FALLBACK = [
  {
    name: 'Gratuit',
    price: '0 €',
    period: '',
    description: 'Pour commencer et évaluer la plateforme',
    features: [
      'Accès à toutes les fiches des 15 thèmes du programme',
      'Référentiel infractions F01 et F02',
      'Quiz : 10 questions par session',
      'Flashcards : accès limité',
      'Méthode des 3 épreuves',
    ],
    cta: 'Commencer gratuitement',
    href: '/inscription',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '9,90 €',
    period: '/ mois',
    description: 'Pour une préparation complète et sans limites',
    features: [
      'Tout le plan Gratuit',
      'Quiz illimité — par thème, domaine, global',
      'Toutes les flashcards (150+ infractions)',
      'Récapitulatif complet F01–F15',
      'Infractions F03 à F15 dans le référentiel',
      'Accès aux fondamentaux avancés',
      'Mises à jour législatives prioritaires',
    ],
    cta: "S'abonner",
    href: '/inscription?plan=premium',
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
              ? 'border-ij-warning/45 bg-gradient-to-b from-ij-warning/15 via-ij-surface to-transparent ring-ij-warning/20'
              : 'border-ij-border bg-gradient-to-b from-ij-surface to-ij-surface'
          )}
        >
          {plan.highlight ? (
            <span className='mb-2 inline-block w-fit rounded-full border border-ij-warning/40 bg-ij-warning/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-ij-warning'>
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
              'mt-8 inline-flex w-full items-center justify-center rounded-2xl px-4 py-3.5 text-center text-sm font-bold transition-colors',
              plan.highlight
                ? 'bg-gradient-to-r from-ij-warning to-ij-warning text-ij-bg shadow-ij-soft hover:from-ij-warning hover:to-ij-warning'
                : 'border border-ij-border bg-ij-surface text-ij-text hover:bg-ij-surface-2'
            )}
          >
            {plan.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
