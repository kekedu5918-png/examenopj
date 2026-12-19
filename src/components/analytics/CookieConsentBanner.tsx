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

  if (!visible) return null;

  return (
    <div
      role='dialog'
      aria-label='Cookies et mesure d’audience'
      className={cn(
        // Mobile : carte flottante au-dessus de la barre CTA fixe de l'accueil
        // (hauteur 4,75rem + safe-area) pour ne jamais la recouvrir.
        'fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[1100] rounded-xl border border-ij-border bg-ij-surface p-4 shadow-2xl backdrop-blur-md',
        'md:inset-x-0 md:bottom-0 md:rounded-none md:border-x-0 md:border-b-0',
      )}
    >
      <div className='mx-auto flex max-w-4xl flex-col gap-3 md:flex-row md:items-center md:justify-between'>
        <p className='text-sm text-ij-text '>
          Nous utilisons des cookies pour la mesure d’audience (PostHog) et améliorer le service. Refuser n’impacte pas
          votre accès au contenu.{' '}
          <a
            href='/mentions-legales'
            className='font-semibold text-ij-accent underline '
          >
            Mentions légales
          </a>
        </p>
        <div className='flex shrink-0 flex-wrap gap-2'>
          <button
            type='button'
            className='min-h-11 rounded-lg border border-ij-border px-4 py-2 text-sm font-semibold text-ij-text hover:bg-ij-surface-2'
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
            className='min-h-11 rounded-lg bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95'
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
