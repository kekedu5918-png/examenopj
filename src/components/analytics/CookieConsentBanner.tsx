'use client';

import { useEffect, useState } from 'react';

import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';
import { cn } from '@/utils/cn';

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

  // Réserve la hauteur en bas de page (globals.css) : le texte de fin de
  // page défile au-dessus du bandeau au lieu de rester recouvert.
  useEffect(() => {
    if (!visible) return;
    document.body.dataset.cookieBannerOpen = '1';
    return () => {
      delete document.body.dataset.cookieBannerOpen;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role='dialog'
      data-cookie-banner
      aria-label='Cookies et mesure d’audience'
      className={cn(
        // Mobile et tablette (< lg, là où la navigation basse flottante
        // existe) : carte compacte AU-DESSUS de cette navigation — la nav
        // occupe ~4,9rem depuis le bas (offset 0,75rem + hauteur ~4,15rem),
        // la bannière démarre donc à 5,75rem + safe-area et ne la recouvre
        // jamais. À partir de lg (plus de nav basse), barre pleine largeur
        // collée en bas.
        'fixed inset-x-3 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[1100] rounded-xl border border-ij-border bg-ij-surface p-2 shadow-2xl backdrop-blur-md',
        'lg:inset-x-0 lg:bottom-0 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:p-4',
      )}
    >
      <div className='mx-auto flex max-w-4xl items-center gap-2 md:justify-between md:gap-3'>
        <p className='min-w-0 flex-1 text-xs leading-tight text-ij-text md:text-sm md:leading-snug'>
          Cookies de mesure d’audience (PostHog)<span className='hidden sm:inline'> pour améliorer le service</span>. Refuser ne change rien<span className='hidden sm:inline'> à votre accès</span>.{' '}
          <a
            href='/mentions-legales'
            className='inline-block px-0.5 font-semibold text-ij-accent underline'
          >
            Mentions légales
          </a>
        </p>
        <div className='flex shrink-0 gap-1.5 md:gap-2'>
          <button
            type='button'
            className='min-h-11 rounded-lg border border-ij-border px-3 py-2 text-sm font-semibold text-ij-text hover:bg-ij-surface-2 md:px-4'
            onClick={() => {
              localStorage.setItem(ANALYTICS_CONSENT_KEY, 'denied');
              setVisible(false);
              window.dispatchEvent(new Event('examenopj:analytics-consent'));
            }}
          >
            Refuser
          </button>
          <button
            type='button'
            className='min-h-11 rounded-lg bg-ij-accent px-3 py-2 text-sm font-semibold text-ij-bg hover:opacity-95 md:px-4'
            onClick={() => {
              localStorage.setItem(ANALYTICS_CONSENT_KEY, 'granted');
              setVisible(false);
              window.dispatchEvent(new Event('examenopj:analytics-consent'));
            }}
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
