import { expect, test } from './fixtures';

/**
 * Accueil DA H — prefers-reduced-motion : aucun contenu ne doit rester
 * masqué (opacity 0) ni dépendre d'une animation pour être lu ou cliqué.
 * Hero, mission du jour et sections sous le hero sont visibles d'emblée.
 *
 * Aligné sur l'accueil hybride (2026-12-21) : nouveau H1, bloc mission
 * « session type » pour le visiteur anonyme, sections méthode / preuve /
 * tarifs. L'ancienne version du spec visait l'accueil d'avant l'hybride
 * (H1 « Préparer l'examen OPJ… », sections indice/révisions/chemin),
 * d'où la CI rouge sur main depuis le push du 2026-12-21.
 */
test.describe('Accueil DA H — prefers-reduced-motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('hero : H1 et CTA visibles sans animation', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Commencer gratuitement' }).first()).toBeVisible();
    await expect(page.getByRole('searchbox', { name: /Rechercher une infraction/ })).toBeVisible();
  });

  test('mission du jour : les 3 gestes sont visibles et cliquables', async ({ page }) => {
    const mission = page.locator('section[aria-labelledby="home-mission-title"]');
    await mission.scrollIntoViewIfNeeded();
    await expect(mission.getByRole('heading', { name: 'Trois gestes, puis c’est terminé' })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Quiz — 5 questions corrigées/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Cartes — réviser quelques définitions/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Par cœur — 1 définition/ })).toBeVisible();
  });

  test('sections sous le hero visibles (méthode, preuve, tarifs)', async ({ page }) => {
    for (const [id, heading] of [
      ['home-methode-title', 'La méthode de la formation, pour tous les candidats'],
      ['home-preuve-title', 'L’essentiel d’abord, le détail ensuite'],
      ['home-tarifs-title', 'Gratuit d’abord, Premium ensuite'],
    ] as const) {
      const section = page.locator(`section[aria-labelledby="${id}"]`);
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole('heading', { name: heading })).toBeVisible();
      const opacity = await section.evaluate((el) => getComputedStyle(el).opacity);
      expect(opacity, `${id} ne doit pas rester masquée en reduced-motion`).toBe('1');
    }
  });
});
