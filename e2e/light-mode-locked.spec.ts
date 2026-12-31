import { expect, test, waitForAnimationsSettled } from './fixtures';

/**
 * Thème unique nuit FRÉQUENCE verrouillé (Lot 3 bis, 2026-12-31 ;
 * décision de Kevin du 2026-12-30). Ce fichier verrouillait la DA H
 * claire ; le verrouillage est désormais inverse : quelle que soit la
 * préférence héritée (`localStorage.theme`), les surfaces publiques
 * rendent le fond nuit N0 du système, et `<html>` porte le scope
 * `.fq-night`. Exception écrite : /design-system (pages internes)
 * garde la DA H via `.fq-light-scope`.
 */
test.describe('Thème nuit FRÉQUENCE verrouillé', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      try {
        localStorage.setItem('theme', 'dark');
      } catch {
        /* ignore */
      }
    });
  });

  const pages: { name: string; path: string }[] = [
    { name: 'accueil', path: '/' },
    { name: 'fondamentaux', path: '/fondamentaux' },
    { name: 'espace-gratuit', path: '/espace-gratuit' },
    { name: 'articulation', path: '/entrainement/articulation' },
    { name: 'pricing', path: '/pricing' },
    { name: 'infractions', path: '/infractions' },
  ];

  for (const { name, path } of pages) {
    test(`${path} — nuit verrouillée + capture`, async ({ page }, testInfo) => {
      const response = await page.goto(path);
      expect(response?.ok(), `${path} doit répondre OK`).toBeTruthy();
      expect(
        await page.evaluate(() => document.documentElement.classList.contains('fq-night')),
        'document.documentElement doit porter le scope .fq-night',
      ).toBe(true);
      expect(
        await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
        'fond nuit N0 FRÉQUENCE',
      ).toBe('rgb(5, 8, 14)');
      await waitForAnimationsSettled(page);
      // Pas de baseline PNG committée : les snapshots binaires ne peuvent
      // pas être mis à jour via le connecteur GitHub. La capture est
      // jointe au rapport, et les assertions DOM ci-dessus restent le
      // contrôle.
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        ),
        'aucun débordement horizontal',
      ).toBe(true);
      await testInfo.attach(`night-locked-${name}`, {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
      });
    });
  }

  test('/design-system reste lisible (isolation DS)', async ({ page }) => {
    const response = await page.goto('/design-system');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Papier & encre');
  });
});
