'use client';

import { type PropsWithChildren, Suspense, useEffect } from 'react';

import { PostHogPageView } from '@/components/analytics/PostHogPageView';
import { ensurePosthog } from '@/lib/analytics/posthog-init';

/**
 * Fournisseurs analytics du site.
 *
 * PostHog n'est chargé qu'après consentement (voir posthog-init.ts) :
 * aucun import statique de posthog-js ici, donc aucun chunk analytics
 * dans le bundle initial. Le PostHogProvider React n'est pas utilisé :
 * aucun composant ne consomme usePostHog, les captures passent par
 * les helpers de posthog-init.ts.
 */
export function AnalyticsProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    void ensurePosthog();
    const onConsent = () => {
      void ensurePosthog();
    };
    window.addEventListener('examenopj:analytics-consent', onConsent);
    return () => window.removeEventListener('examenopj:analytics-consent', onConsent);
  }, []);

  return (
    <>
      {children}
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      {/* Le panneau de consentement n'est plus rendu ici : depuis le
          lot « accueil maximum » (2026-12-29), il vit dans le flux de
          la page (layout racine, entre le contenu et le pied de page)
          pour ne jamais recouvrir le contenu. Voir CookieConsentBanner. */}
    </>
  );
}
