import AxeBuilder from '@axe-core/playwright';

import { expect, test, waitForAnimationsSettled } from './fixtures';

async function expectNoSeriousA11yViolations(page: import('@playwright/test').Page, path: string) {
  await waitForAnimationsSettled(page);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious, `a11y ${path}: ${serious.map((v) => v.id).join(', ')}`).toEqual([]);
}

test.describe('Header et footer (landmarks, a11y, viewports)', () => {
  test('chrome FRÉQUENCE partout : en-tête monté, aucun reste DA H, footer visible', async ({ page }) => {
    // Lot 3 bis (2026-12-31) : le chrome DA H (sidebar + barre haute)
    // n'existe plus sur aucune surface publique — l'en-tête FRÉQUENCE
    // est le seul chrome, le pied de page est inchangé.
    for (const path of ['/', '/entrainement', '/pricing', '/infractions', '/fondamentaux', '/methodologie', '/login']) {
      await page.goto(path);
      await expect(page.locator('[data-frequence-header]'), path).toBeAttached();
      await expect(page.locator('[data-site-header]'), path).toHaveCount(0);
    }
    await page.goto('/pricing');
    const footer = page.locator('[data-site-footer]');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();
  });

  test('en-tête FRÉQUENCE : un seul primaire, et c’est « Prendre le service »', async ({ page }) => {
    for (const path of ['/', '/entrainement', '/pricing']) {
      await page.goto(path);
      const header = page.locator('[data-frequence-header]');
      await expect(header.locator('.fq-btn-primary')).toHaveCount(1);
      await expect(header.getByRole('link', { name: 'Prendre le service' })).toBeVisible();
    }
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

  // Lot 3 bis : la navigation basse FRÉQUENCE remplace la barre DA H.
  // Plus de bouton « Menu » ni de dialogue : les quatre destinations
  // sont des liens directs, la page courante est marquée aria-current.
  test('mobile 375px : navigation basse FRÉQUENCE, 4 liens directs, page courante marquée', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/infractions');
    const nav = page.locator('nav[aria-label="Navigation rapide"]');
    await expect(nav).toBeVisible();
    for (const nom of ['Accueil', 'Fondamentaux', 'Infractions', 'Quiz']) {
      await expect(nav.getByRole('link', { name: nom, exact: true })).toBeVisible();
    }
    await expect(nav.getByRole('link', { name: 'Infractions', exact: true })).toHaveAttribute('aria-current', 'page');
    await nav.getByRole('link', { name: 'Fondamentaux', exact: true }).click();
    await expect(page).toHaveURL(/\/fondamentaux$/);
  });

  test('desktop 1280px : navigation principale FRÉQUENCE présente', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/pricing');
    const nav = page.getByRole('navigation', { name: 'Navigation principale' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Infractions' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Quiz' })).toBeVisible();
  });
});
