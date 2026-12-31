import AxeBuilder from '@axe-core/playwright';

import { expect, test, waitForAnimationsSettled } from './fixtures';

/**
 * A11y — parcours représentatifs (sans auth) avec un ancien
 * `localStorage.theme = 'dark'` : depuis le Lot 3 bis, le thème
 * unique est la nuit FRÉQUENCE — axe juge le rendu nuit réel de
 * ces URLs (le nom du fichier est historique).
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

test.describe('A11y — pages clés (préférence dark héritée, rendu nuit FRÉQUENCE)', () => {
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
