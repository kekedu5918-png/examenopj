import { expect, test } from './fixtures';

/**
 * Accueil DA H — prefers-reduced-motion : aucun contenu ne doit rester
 * masqué (opacity 0) ni dépendre d'une animation pour être lu ou cliqué.
 * Hero, mission du jour et sections sous le hero sont visibles d'emblée.
 */
test.describe('Accueil DA H — prefers-reduced-motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('hero : H1 et CTA visibles sans animation', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /Préparer l’examen OPJ, dans l’ordre/ }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Commencer gratuitement' }).first()).toBeVisible();
    await expect(page.getByRole('searchbox', { name: /Rechercher une infraction/ })).toBeVisible();
  });

  test('mission du jour : les 3 gestes sont visibles et cliquables', async ({ page }) => {
    const mission = page.locator('section[aria-labelledby="home-mission-title"]');
    await mission.scrollIntoViewIfNeeded();
    await expect(mission.getByRole('heading', { name: 'Trois gestes, puis c’est terminé' })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Quiz du thème/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Cartes à échéance/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Par cœur : une définition/ })).toBeVisible();
  });

  test('sections sous le hero visibles (indice, révisions, chemin)', async ({ page }) => {
    for (const [id, heading] of [
      ['home-indice-title', 'Où vous en êtes, sans flou'],
      ['home-revisions-title', 'Ce qui arrive à échéance, chaque jour'],
      ['home-chemin-title', 'Quatre étapes, une ligne claire'],
    ] as const) {
      const section = page.locator(`section[aria-labelledby="${id}"]`);
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole('heading', { name: heading })).toBeVisible();
      const opacity = await section.evaluate((el) => getComputedStyle(el).opacity);
      expect(opacity, `${id} ne doit pas rester masquée en reduced-motion`).toBe('1');
    }
  });
});
