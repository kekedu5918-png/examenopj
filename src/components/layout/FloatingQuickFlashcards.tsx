'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Zap } from 'lucide-react';

import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';
import { cn } from '@/utils/cn';

/**
 * Raccourci série courte de flashcards (~10 minutes).
 *
 * Empilement bas (lot A) : la pastille ne recouvre jamais le premier écran
 * ni le texte en cours de lecture. Elle n'apparaît qu'après un premier
 * défilement, se retire dès qu'on descend dans le texte, réapparaît quand
 * on remonte (intention de naviguer) ou en fin de page, et reste masquée
 * tant que le bandeau cookies occupe le bas de l'écran. Un spacer en flux
 * réserve sa hauteur en fin de page. Masquée là où elle doublait une barre
 * d'action ou n'avait pas sa place (accueil, compte, entraînement, légal…).
 * La 404 est détectée via le marqueur `data-page-not-found`.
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
  const [cookiePending, setCookiePending] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    try {
      setClosed(sessionStorage.getItem('opj-floating-fc-closed') === '1');
    } catch {
      setClosed(false);
    }
    const syncConsent = () => {
      try {
        setCookiePending(localStorage.getItem(ANALYTICS_CONSENT_KEY) === null);
      } catch {
        setCookiePending(true);
      }
    };
    syncConsent();
    window.addEventListener('examenopj:analytics-consent', syncConsent);
    return () => window.removeEventListener('examenopj:analytics-consent', syncConsent);
  }, []);

  useEffect(() => {
    const check = () => setIsNotFound(Boolean(document.querySelector('[data-page-not-found]')));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setTimeout(() => observer.disconnect(), 2000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  // Révélation liée au sens de défilement : jamais au premier écran,
  // jamais pendant la descente dans le texte.
  useEffect(() => {
    setRevealed(false);
    lastY.current = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const nearBottom =
          y + window.innerHeight >= document.documentElement.scrollHeight - 240;
        if (y < 480) setRevealed(false);
        else if (nearBottom || y < lastY.current - 24) setRevealed(true);
        else if (y > lastY.current + 24) setRevealed(false);
        lastY.current = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (closed || isNotFound || cookiePending || !revealed) return null;
  if (!pathname || pathname === '/') return null;
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return (
    <>
      {/* Spacer en flux (avant le pied de page) : réserve la zone recouverte. */}
      <div aria-hidden className='h-16 shrink-0 lg:h-20' />
      <div
        data-floating-flashcards
        className='fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-3 z-40 flex items-center lg:bottom-8 lg:right-6'
      >
        <Link
          href='/entrainement/flashcards'
          data-print-hide
          aria-label='Série rapide de flashcards, environ 10 minutes'
          className={cn(
            'flex min-h-11 items-center gap-1.5 rounded-full border border-ij-border bg-ij-surface px-3 py-2 text-[13px] font-semibold text-ij-text shadow-ij-card transition hover:border-ij-accent/50 hover:text-ij-accent focus-visible:outline focus-visible:ring-2 focus-visible:ring-ij-accent/50 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm',
          )}
          title='Série rapide de flashcards (~10 min)'
        >
          <Zap className='size-4 text-ij-accent' aria-hidden />
          <span>
            Flashcards <span className='font-medium text-ij-text-muted'>· 10 min</span>
          </span>
        </Link>
        <button
          type='button'
          aria-label='Fermer le raccourci flashcards'
          onClick={() => {
            try {
              sessionStorage.setItem('opj-floating-fc-closed', '1');
            } catch {
              /* stockage bloqué : fermeture pour cette page */
            }
            setClosed(true);
          }}
          className='ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-ij-border bg-ij-surface text-ij-text-muted shadow-ij-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50'
        >
          <X className='size-4' aria-hidden />
        </button>
      </div>
    </>
  );
}
