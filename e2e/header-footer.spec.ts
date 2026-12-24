import AxeBuilder from '@axe-core/playwright';

import { expect, test, waitForAnimationsSettled } from './fixtures';

async function expectNoSeriousA11yViolations(page: import('@playwright/test').Page, path: string) {
  await waitForAnimationsSettled(page);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious, `a11y ${path}: ${serious.map((v) => v.id).join(', ')}`).toEqual([]);
}

test.describe('Header et footer (landmarks, a11y, viewports)', () => {
  test('accueil : navigation DA H + footer visibles', async ({ page }) => {
    await page.goto('/');
    // DA H desktop : le chrome est une sidebar fixe (le wrapper
    // [data-site-header] n'a pas de boîte propre, ses enfants sont fixes).
    await expect(page.locator('[data-site-header]')).toBeAttached();
    await expect(page.locator('aside[aria-label="Navigation principale"]')).toBeVisible();
    const footer = page.locator('[data-site-footer]');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();
  });

  test('accueil : aucune violation axe serious/critical (wcag2aa)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();
    await expectNoSeriousA11yViolations(page, '/');
  });

  test('clavier : premier Tab atteint le lien « Aller au contenu »', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('a[href="#contenu-principal"]');
    await expect(skip).toBeFocused();
  });

  // Chantier 3 du méga-lot revue (2026-12-23) : le hamburger « Ouvrir le
  // menu » de l'en-tête mobile est supprimé ; un seul déclencheur de menu
  // subsiste, le bouton « Menu » de la barre basse. Le test unitaire
  // navigation-dedup.test.tsx verrouille l'absence de « Ouvrir le menu ».
  // Intention conservée : la navigation reste ouvrable en mobile.
  test('mobile 375px : bouton « Menu » de la barre basse présent et ouvre la navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    const menuButton = page
      .locator('nav[aria-label="Navigation rapide"]')
      .getByRole('button', { name: 'Menu', exact: true });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(page.getByRole('dialog', { name: 'Menu de navigation' })).toBeVisible();
    await expect(page.locator('nav[aria-label="Navigation mobile"]')).toBeVisible();
  });

  test('desktop 1280px : navigation « Menu » présente', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
  });
});
