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
    { name: 'home', path: '/' },
    { name: 'fondamentaux', path: '/fondamentaux' },
    { name: 'espace-gratuit', path: '/espace-gratuit' },
    { name: 'articulation', path: '/entrainement/articulation' },
  ];

  for (const { name, path } of pages) {
    test(`${path} — clair verrouillé + capture`, async ({ page }) => {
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
      await expect(page).toHaveScreenshot(`light-locked-${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0.05,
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
