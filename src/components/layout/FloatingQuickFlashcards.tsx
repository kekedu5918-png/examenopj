'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Zap } from 'lucide-react';

/**
 * Raccourci série courte de flashcards (~10 minutes).
 * Libellé explicite (avant : « ⚡ 10 min » inexpliqué) et masqué là où il
 * masquait du contenu ou doublait une barre d'action : accueil (barre CTA
 * mobile), connexion/inscription, onboarding, tarifs, recherche, espace
 * compte (nav basse) et la page flashcards elle-même. Pages légales /
 * institutionnelles et épreuves exclues aussi (audit 2026-12-20) : un
 * raccourci d'entraînement n'a rien à faire sur CGV, mentions, contact,
 * à-propos ou le descriptif des épreuves. La 404 est détectée via le
 * marqueur `data-page-not-found` posé par src/app/not-found.tsx (le
 * pathname d'une URL inconnue ne peut pas être listé). Quand il est
 * visible, un spacer en flux réserve la hauteur en bas de page pour que
 * le contenu de fin de page / le pied de page puissent défiler au-dessus
 * du raccourci au lieu de rester recouverts.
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
  '/entrainement',
  '/quiz',
  '/flashcards',
  '/enquetes',
  '/mot-de-passe-oublie',
  '/reinitialiser-mot-de-passe',
  '/cgv',
  '/mentions-legales',
  '/contact',
  '/a-propos',
  '/epreuves',
  '/connexion',
] as const;

export function FloatingQuickFlashcards() {
  const pathname = usePathname();
  const [closed, setClosed] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  useEffect(() => { try { setClosed(sessionStorage.getItem('opj-floating-fc-closed') === '1'); } catch { setClosed(false); } }, []);
  useEffect(() => {
    const check = () => setIsNotFound(Boolean(document.querySelector('[data-page-not-found]')));
    check();
    // Navigation client vers une URL inconnue : la 404 monte après la
    // transition de sortie, donc on observe brièvement le DOM.
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setTimeout(() => observer.disconnect(), 2000);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [pathname]);
  if (closed || isNotFound) return null;
  if (!pathname || pathname === '/') return null;
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return (
    <>
    {/* Spacer en flux (avant le pied de page) : réserve la zone recouverte. */}
    <div aria-hidden className='h-16 shrink-0 lg:h-20' />
    <div data-floating-flashcards className='fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-3 z-40 flex items-center lg:bottom-8 lg:right-6'>
    <Link
      href='/entrainement/flashcards'
      data-print-hide
      aria-label='Série rapide de flashcards, environ 10 minutes'
      className='flex min-h-10 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3 py-2 text-[13px] sm:min-h-11 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm font-semibold text-ij-text shadow-ij-card transition hover:border-ij-accent/50 hover:text-ij-accent focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50 '
      title='Série rapide de flashcards (~10 min)'
    >
      <Zap className='size-4 text-ij-accent' aria-hidden />
      <span>
        Flashcards <span className='font-medium text-ij-text-muted'>· 10 min</span>
      </span>
    </Link>
    <button type='button' aria-label='Fermer le raccourci flashcards' onClick={() => { try { sessionStorage.setItem('opj-floating-fc-closed','1'); } catch {} setClosed(true); }} className='ml-1 flex h-10 w-10 items-center sm:h-11 sm:w-11 justify-center rounded-full border border-ij-border bg-ij-surface text-ij-text-muted shadow-ij-card'><X className='size-4' aria-hidden /></button>
    </div>
    </>
  );
}
