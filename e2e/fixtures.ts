import { test as base, expect } from '@playwright/test';

/** Même clé que `src/lib/analytics/consent.ts` — évite la bannière (snapshots + axe stables). */
const ANALYTICS_CONSENT_KEY = 'examenopj_analytics_consent';

export const test = base.extend({
  context: async ({ context }, use) => {
    await context.addInitScript((key) => {
      try {
        localStorage.setItem(key, 'denied');
      } catch {
        /* ignore */
      }
    }, ANALYTICS_CONSENT_KEY);
    await use(context);
  },
});

export { expect };

/**
 * Attend la fin des animations d'entrée avant une mesure axe : pendant un
 * fondu (opacity inline entre 0 et 1, framer-motion) ou une animation CSS,
 * axe mesure un contraste transitoire et signale de faux échecs
 * `color-contrast` selon la charge machine. On juge l'état stabilisé, qui
 * est l'état lu par l'utilisateur ; si l'attente expire, axe juge quand même.
 */
export async function waitForAnimationsSettled(
  page: import('@playwright/test').Page,
): Promise<void> {
  await page
    .waitForFunction(
      () => {
        const cssRunning = document
          .getAnimations()
          .some(
            (a) =>
              a.playState === 'running' && a.effect?.getTiming().iterations !== Infinity,
          );
        if (cssRunning) return false;
        return [...document.querySelectorAll<HTMLElement>('[style*="opacity"]')].every(
          (el) => {
            const opacity = Number.parseFloat(el.style.opacity);
            return Number.isNaN(opacity) || opacity <= 0.01 || opacity >= 0.99;
          },
        );
      },
      null,
      { timeout: 8_000 },
    )
    .catch(() => undefined);
}
