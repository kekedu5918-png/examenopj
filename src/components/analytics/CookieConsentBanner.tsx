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
        // Mobile : carte compacte au-dessus de la barre CTA fixe de l'accueil
        // (hauteur 4,75rem + safe-area) pour ne jamais la recouvrir, et assez
        // basse pour laisser le premier écran lisible.
        'fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[1100] rounded-xl border border-ij-border bg-ij-surface p-2.5 shadow-2xl backdrop-blur-md',
        'md:inset-x-0 md:bottom-0 md:rounded-none md:border-x-0 md:border-b-0 md:p-4',
      )}
    >
      <div className='mx-auto flex max-w-4xl flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3'>
        <p className='text-xs leading-snug text-ij-text md:text-sm'>
          Cookies de mesure d’audience (PostHog)<span className='hidden sm:inline'> pour améliorer le service</span>. Refuser ne change rien à votre accès.{' '}
          <a
            href='/mentions-legales'
            className='inline-block px-0.5 py-1 font-semibold text-ij-accent underline'
          >
            Mentions légales
          </a>
        </p>
        <div className='flex shrink-0 gap-2'>
          <button
            type='button'
            className='min-h-10 flex-1 md:min-h-11 rounded-lg border border-ij-border px-4 py-2 text-sm font-semibold text-ij-text hover:bg-ij-surface-2 md:flex-none'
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
            className='min-h-10 flex-1 md:min-h-11 rounded-lg bg-ij-accent px-4 py-2 text-sm font-semibold text-ij-bg hover:opacity-95 md:flex-none'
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
