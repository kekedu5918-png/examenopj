import { expect, test, waitForAnimationsSettled } from './fixtures';

/**
 * DA H claire verrouillée (light-only) : même avec `localStorage.theme =
 * 'dark'` hérité d'une ancienne visite, `<html>` ne doit pas porter `.dark`
 * et le fond reste le blanc cassé DA H (ThemeProvider normalise en 'light').
 */
test.describe('Mode clair DA H verrouillé', () => {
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
    // Lot 3 FRÉQUENCE : l'accueil a quitté DA H (thème unique noir
    // confirmé par Kevin le 2026-12-30) — son fond N0 est verrouillé
    // par frequence-motion.spec.ts, plus par cette liste DA H.
    { name: 'fondamentaux', path: '/fondamentaux' },
    { name: 'espace-gratuit', path: '/espace-gratuit' },
    { name: 'articulation', path: '/entrainement/articulation' },
  ];

  for (const { name, path } of pages) {
    test(`${path} — clair verrouillé + capture`, async ({ page }, testInfo) => {
      const response = await page.goto(path);
      expect(response?.ok(), `${path} doit répondre OK`).toBeTruthy();
      expect(
        await page.evaluate(() => document.documentElement.classList.contains('dark')),
        'document.documentElement ne doit pas porter la classe dark malgré localStorage.theme=dark',
      ).toBe(false);
      expect(
        await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
        'fond blanc cassé DA H',
      ).toBe('rgb(247, 247, 245)');
      await waitForAnimationsSettled(page);
      // Pas de baseline PNG committée : les snapshots binaires ne peuvent
      // pas être mis à jour via le connecteur GitHub et périmaient à chaque
      // évolution DA. La capture est jointe au rapport, et les assertions
      // DOM ci-dessus (clair verrouillé, fond DA H) restent le contrôle.
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        ),
        'aucun débordement horizontal',
      ).toBe(true);
      await testInfo.attach(`light-locked-${name}`, {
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
