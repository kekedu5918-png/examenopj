'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap } from 'lucide-react';

/**
 * Raccourci série courte de flashcards (~10 minutes).
 * Libellé explicite (avant : « ⚡ 10 min » inexpliqué) et masqué là où il
 * masquait du contenu ou doublait une barre d'action : accueil (barre CTA
 * mobile), connexion/inscription, onboarding, tarifs, recherche, espace
 * compte (nav basse) et la page flashcards elle-même.
 */
const HIDDEN_PREFIXES = [
  '/infractions',
  '/login',
  '/inscription',
  '/onboarding',
  '/pricing',
  '/recherche',
  '/account',
  '/dashboard',
  '/espace-gratuit',
  '/entrainement/flashcards',
  '/mot-de-passe-oublie',
  '/reinitialiser-mot-de-passe',
] as const;

export function FloatingQuickFlashcards() {
  const pathname = usePathname();
  if (!pathname || pathname === '/') return null;
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return (
    <Link
      href='/entrainement/flashcards'
      data-print-hide
      aria-label='Série rapide de flashcards, environ 10 minutes'
      className='fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex min-h-11 items-center gap-2 rounded-full border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-semibold text-ij-text shadow-ij-card transition hover:border-ij-accent/50 hover:text-ij-accent focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50 md:bottom-8 md:right-6'
      title='Série rapide de flashcards (~10 min)'
    >
      <Zap className='size-4 text-ij-accent' aria-hidden />
      <span>
        Flashcards <span className='font-medium text-ij-text-muted'>· 10 min</span>
      </span>
    </Link>
  );
}
