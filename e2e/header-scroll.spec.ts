import { expect, test } from './fixtures';

/**
 * Chrome FRÉQUENCE (Lot 3 bis) — accessibilité de la navigation au
 * scroll. L'en-tête FRÉQUENCE est dans le flux (il défile avec la
 * page, choix du Lot 3) ; la permanence de la navigation est portée
 * par la navigation basse fixe en mobile. En desktop, l'en-tête est
 * présent en haut de page avec ses liens ; aucun ancien chrome DA H
 * (sidebar fixe, barre sticky) ne subsiste.
 */
test.describe('Chrome FRÉQUENCE — navigation et scroll', () => {
  test('desktop : en-tête FRÉQUENCE en haut de page, aucun reste DA H', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/pricing');

    const header = page.locator('[data-frequence-header]');
    await expect(header).toBeVisible();
    const box = await header.boundingBox();
    expect(box?.y, 'en-tête dans le flux : haut à 0 au chargement').toBe(0);
    await expect(header.getByRole('link', { name: 'Fondamentaux' })).toBeVisible();
    await expect(page.locator('aside[aria-label="Navigation principale"]')).toHaveCount(0);
    await expect(page.locator('[data-site-header]')).toHaveCount(0);
  });

  test('mobile : navigation basse fixe visible avant et après scroll', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/infractions');

    const nav = page.locator('nav[aria-label="Navigation rapide"]');
    await expect(nav).toBeVisible();
    await expect(page.locator('[data-frequence-header]')).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect(nav).toBeVisible();
    const box = await nav.boundingBox();
    expect(box, 'navigation basse mesurable').not.toBeNull();
    // Fixe, décollée de 12 px du bas (bottom-3) : son bord bas reste
    // dans les 17 derniers pixels du viewport, même après scroll.
    expect(box!.y + box!.height, 'navigation basse fixe au bas du viewport').toBeGreaterThanOrEqual(650);
    expect(box!.y + box!.height, 'navigation basse fixe au bas du viewport').toBeLessThanOrEqual(667);
    await expect(nav.getByRole('link', { name: 'Quiz', exact: true })).toBeVisible();
  });
});
