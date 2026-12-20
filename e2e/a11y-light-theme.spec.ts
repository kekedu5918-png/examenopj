import AxeBuilder from '@axe-core/playwright';

import { expect, test, waitForAnimationsSettled } from './fixtures';

/**
 * A11y — parcours représentatifs (sans auth) avec un ancien
 * `localStorage.theme = 'dark'` : la DA H est claire verrouillée
 * (light-only), axe juge donc le rendu clair réel de ces URLs.
 */
async function expectNoSeriousA11yViolations(page: import('@playwright/test').Page, path: string) {
  await waitForAnimationsSettled(page);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(
    serious,
    `a11y ${path}: ${serious.map((v) => `${v.id} (${v.nodes.length} nodes, ex. ${v.nodes[0]?.target.join(' ')})`).join(', ')}`,
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'dark');
    } catch {
      /* ignore */
    }
  });
});

test.describe('A11y — pages clés (préférence dark héritée, rendu clair DA H verrouillé)', () => {
  test('connexion', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('body')).toBeVisible();
    await expectNoSeriousA11yViolations(page, '/login');
  });

  test('inscription', async ({ page }) => {
    await page.goto('/inscription');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 15_000 });
    await expectNoSeriousA11yViolations(page, '/inscription');
  });

  test('entraînement quiz', async ({ page }) => {
    await page.goto('/entrainement/quiz');
    await expect(page.locator('body')).toBeVisible();
    await expectNoSeriousA11yViolations(page, '/entrainement/quiz');
  });
});
