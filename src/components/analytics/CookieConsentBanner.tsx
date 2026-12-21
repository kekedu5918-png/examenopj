'use client';

import { useEffect, useState } from 'react';

import { ANALYTICS_CONSENT_KEY, OPEN_COOKIE_CONSENT_EVENT } from '@/lib/analytics/consent';
import { cn } from '@/utils/cn';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-surface';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(ANALYTICS_CONSENT_KEY);
      setVisible(v === null);
    } catch {
      setVisible(true);
    }
  }, []);

  // Réouverture à la demande (lien « Gérer les cookies » du pied de page) :
  // même panneau, même stockage — le nouveau choix écrase l'ancien via
  // choose(), et PostHog ne se chargera aux visites suivantes que si le
  // choix vaut « granted » (contrôle dans posthog-init.ts).
  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_COOKIE_CONSENT_EVENT, open);
  }, []);

  // Réserve la hauteur en bas de page (globals.css) : le texte de fin de
  // page défile au-dessus de la mini-barre au lieu de rester recouvert.
  useEffect(() => {
    if (!visible) return;
    document.body.dataset.cookieBannerOpen = '1';
    return () => {
      delete document.body.dataset.cookieBannerOpen;
    };
  }, [visible]);

  if (!visible) return null;

  const choose = (value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
    } catch {
      // Stockage indisponible : on masque quand même la barre pour la session.
    }
    setVisible(false);
    window.dispatchEvent(new Event('examenopj:analytics-consent'));
  };

  return (
    <div
      role='dialog'
      data-cookie-banner
      aria-label='Cookies et mesure d’audience'
      className={cn(
        // Mini-barre flottante, jamais bloquante : le contenu défile dessous
        // et reste lisible sans répondre. Mobile : une seule rangée compacte
        // au-dessus de la navigation basse (qui occupe ~5,75rem depuis le
        // bas), texte court sur 2 lignes max, boutons ≥ 44 px. Desktop :
        // pastille discrète en bas à droite, largeur limitée — plus de
        // bandeau pleine largeur.
        'fixed inset-x-2 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[1100] rounded-full border border-ij-border bg-ij-surface p-1.5 shadow-lg',
        'lg:inset-x-auto lg:bottom-5 lg:right-5 lg:w-[24rem] lg:p-2',
      )}
    >
      <div className='flex items-center gap-2 pl-2'>
        <p className='min-w-0 flex-1 text-xs leading-snug text-ij-text'>
          Cookies d’audience : seulement avec ton accord.{' '}
          <a
            href='/mentions-legales'
            className={cn('whitespace-nowrap font-semibold text-ij-accent underline', focusRing)}
          >
            En savoir plus
          </a>
        </p>
        <div className='flex shrink-0 gap-1.5'>
          <button
            type='button'
            className={cn(
              'min-h-11 rounded-full border border-ij-border bg-ij-surface-2 px-3 py-2 text-sm font-semibold text-ij-text hover:bg-ij-border/40',
              focusRing,
            )}
            onClick={() => choose('denied')}
          >
            Refuser
          </button>
          <button
            type='button'
            className={cn(
              'min-h-11 rounded-full bg-ij-accent px-3 py-2 text-sm font-semibold text-ij-bg hover:opacity-95',
              focusRing,
            )}
            onClick={() => choose('granted')}
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
