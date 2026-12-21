'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';
import { capturePosthogPageview } from '@/lib/analytics/posthog-init';

/**
 * Pageviews manuels (capture_pageview: false à l’init) pour App Router.
 * Ne charge PostHog qu’après consentement : voir posthog-init.ts.
 */
export function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname) return;
    if (typeof window === 'undefined') return;
    if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') return;
    if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
    void capturePosthogPageview(window.location.href);
  }, [pathname, searchParams]);

  return null;
}
