import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics/consent';

/**
 * Chargement DIFFÉRÉ de PostHog (P1 perf, 2026-12-20).
 *
 * Avant : `posthog-js` était importé statiquement par AnalyticsProviders,
 * PostHogPageView et events.ts — le bundle (~96 KiB) était livré et parsé
 * sur chaque page, y compris pour les visiteurs qui refusent les cookies.
 * Désormais le module n'est téléchargé (import dynamique, chunk séparé)
 * qu'après consentement explicite « granted » ET clé présente. Sans
 * consentement, aucun code PostHog ne transite par le réseau.
 */

type PosthogClient = (typeof import('posthog-js'))['default'];

let clientPromise: Promise<PosthogClient | null> | null = null;
let initialized = false;

function consentGranted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

/** Charge et initialise PostHog une seule fois, uniquement si consentement accordé et clé présente. */
export function ensurePosthog(): Promise<PosthogClient | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return Promise.resolve(null);
  if (!consentGranted()) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import('posthog-js')
      .then((mod) => {
        const posthog = mod.default;
        if (!initialized) {
          posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
            api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com',
            capture_pageview: false,
            persistence: 'localStorage+cookie',
          });
          initialized = true;
        }
        return posthog;
      })
      .catch(() => null);
  }
  return clientPromise;
}

/** Capture un événement si PostHog est chargeable (consentement + clé), sinon ne fait rien. */
export async function capturePosthogEvent(
  event: string,
  properties?: Record<string, unknown>,
): Promise<void> {
  const posthog = await ensurePosthog();
  if (!posthog) return;
  try {
    posthog.capture(event, properties);
  } catch {
    /* noop */
  }
}

/** Capture une pageview manuelle (capture_pageview: false à l'init) pour App Router. */
export async function capturePosthogPageview(url: string): Promise<void> {
  await capturePosthogEvent('$pageview', { $current_url: url });
}
