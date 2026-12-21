'use client';

import { type PropsWithChildren, Suspense, useEffect } from 'react';

import { CookieConsentBanner } from '@/components/analytics/CookieConsentBanner';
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
      <CookieConsentBanner />
    </>
  );
}
