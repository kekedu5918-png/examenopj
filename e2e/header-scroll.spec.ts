import { expect, test } from './fixtures';

/**
 * DA H : plus d'en-tête qui se rétracte au scroll (ancien `data-scrolled`).
 * La navigation reste accessible en permanence : sidebar fixe en desktop,
 * barre supérieure sticky + navigation basse en mobile. On vérifie qu'après
 * un scroll profond, la navigation principale est toujours visible et
 * utilisable, dans les deux formats.
 */
test.describe('Header DA H — navigation toujours accessible au scroll', () => {
  test('desktop : sidebar fixe visible après scroll', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const sidebar = page.locator('aside[aria-label="Navigation principale"]');
    await expect(sidebar).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'Fondamentaux' })).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(sidebar).toBeVisible();
    const box = await sidebar.boundingBox();
    expect(box?.y, 'sidebar fixe : haut toujours à 0 après scroll').toBe(0);
    await expect(sidebar.getByRole('link', { name: 'Infractions' })).toBeVisible();
  });

  test('mobile : barre supérieure sticky visible après scroll', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const header = page.locator('header[aria-label="Navigation principale"]');
    await expect(header).toBeVisible();
    // Chantier 3 du méga-lot revue : le déclencheur de menu n'est plus le
    // hamburger « Ouvrir le menu » de la barre haute, mais le bouton
    // « Menu » de la barre basse fixe (nav « Navigation rapide »).
    const menuButton = page
      .locator('nav[aria-label="Navigation rapide"]')
      .getByRole('button', { name: 'Menu', exact: true });
    await expect(menuButton).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(header).toBeVisible();
    const box = await header.boundingBox();
    expect(box?.y, 'barre sticky : haut toujours à 0 après scroll').toBe(0);
    // Intention conservée : la navigation reste ouvrable après scroll,
    // la barre basse étant fixe.
    await expect(menuButton).toBeVisible();
  });
});
