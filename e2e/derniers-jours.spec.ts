import { expect, test } from './fixtures';

/**
 * Écran de sortie « Derniers jours » (pièce 2) — page publique, sans
 * blocage : faits officiels présents, aucun seuil inventé, et la fenêtre
 * J-7 → J-0 vérifiée avec l'horloge simulée de Playwright (aucun hook de
 * test dans le code de production).
 */
test.describe('Méthodologie — derniers jours', () => {
  test('rendu public, faits officiels, aucun mot interdit', async ({ page }) => {
    const res = await page.goto('/methodologie/derniers-jours');
    expect(res?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('écran de sortie');
    // Faits officiels des épreuves (CPP, art. A13 à A22).
    await expect(page.getByText(/droit pénal spécial/)).toBeVisible();
    await expect(page.getByText(/procédure pénale/)).toBeVisible();
    await expect(page.getByText(/60\/120/)).toBeVisible();
    await expect(page.getByText(/Conseils de préparation/)).toBeVisible();
    // Aucun seuil inventé : le mot ne doit apparaître nulle part sur la page.
    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).not.toContain('éliminatoire');
    // État réel du jour (24 décembre 2026 en CI historique : hors fenêtre,
    // session de janvier visée par défaut, aperçu calme).
    await expect(page.getByText(/Session visée : 8 janvier 2027/)).toBeVisible();
  });

  test('session juin choisie : repère de planification dit comme tel', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('examenopj:exam-session-v1', 'juin-2027');
    });
    await page.goto('/methodologie/derniers-jours');
    await expect(page.getByText(/jour officiel non communiqué/).first()).toBeVisible();
    await expect(page.getByText(/repère de planification/).first()).toBeVisible();
  });

  test('dans la fenêtre (horloge simulée à J-3 de janvier) : mode sortie jour par jour', async ({
    page,
  }) => {
    await page.clock.install({ time: new Date('2027-01-05T10:00:00+01:00') });
    await page.goto('/methodologie/derniers-jours');
    await expect(page.getByText(/Mode sortie/)).toBeVisible();
    await expect(page.getByText(/J-7 —/)).toBeVisible();
    await expect(page.getByText(/J-1 —/)).toBeVisible();
    await expect(page.getByText(/Aujourd’hui : J-3/)).toBeVisible();
  });
});
