import { expect, test } from './fixtures';

/**
 * Lot apprentissage actif (2026-12-22) :
 * - fiche infraction : bloc « Vérifie que tu sais » (restitution d1) ;
 * - fiche GAV : comparateur côte à côte + mode entraînement + frise des
 *   délais à échelle vraie (direction C).
 */

test.describe('apprentissage actif — restitution sur fiche infraction', () => {
  test('le bloc est présent en bas de fiche, avec au moins un item', async ({ page }) => {
    await page.goto('/infractions/meurtre', { waitUntil: 'domcontentloaded' });
    const bloc = page.locator('#verifie-que-tu-sais');
    await expect(bloc).toBeVisible({ timeout: 30_000 });
    await expect(bloc.getByRole('heading', { name: 'Vérifie que tu sais' })).toBeVisible();
    await expect(bloc.locator('li')).not.toHaveCount(0);
  });

  test('le piège se révèle et s’auto-évalue', async ({ page }) => {
    await page.goto('/infractions/meurtre', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {});
    const bloc = page.locator('#verifie-que-tu-sais');
    await expect(bloc).toBeVisible({ timeout: 30_000 });
    await bloc.getByRole('button', { name: 'Révéler' }).first().click();
    await expect(bloc.getByRole('button', { name: 'Je savais' })).toBeVisible();
    await bloc.getByRole('button', { name: 'Je savais' }).click();
    await expect(bloc.getByText(/vérifiées/)).toBeVisible();
  });
});

test.describe('apprentissage actif — comparateur GAV / audition libre (direction C)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/fondamentaux/garde-a-vue-audition-libre', {
      waitUntil: 'domcontentloaded',
    });
    await expect(page.getByTestId('gav-comparateur')).toBeVisible({ timeout: 30_000 });
    // Hydratation terminée avant tout clic (sinon le clic peut précéder
    // l'attachement des gestionnaires React et se perdre).
    await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {});
  });

  test('comparer : les deux statuts visibles en même temps, articles affichés', async ({ page }) => {
    const comparateur = page.getByTestId('gav-comparateur');
    await expect(comparateur.getByText('Oui, mesure de contrainte')).toBeVisible();
    await expect(
      comparateur.getByText('Non, la personne peut partir à tout moment'),
    ).toBeVisible();
    await expect(comparateur.getByText('Art. 63-3-1 CPP')).toBeVisible();
  });

  test('s’entraîner : répondre affiche le feedback sourcé', async ({ page }) => {
    const comparateur = page.getByTestId('gav-comparateur');
    await comparateur.getByRole('button', { name: 'S’entraîner' }).click();
    await expect(comparateur.getByText(/peut quitter les locaux à tout moment/)).toBeVisible();
    await comparateur.getByRole('button', { name: 'Audition libre', exact: true }).click();
    await expect(comparateur.getByText(/aucune contrainte en audition libre/)).toBeVisible();
    await expect(comparateur.getByText(/Art\. 61-1 CPP/)).toBeVisible();
  });

  test('frise des délais : changer de régime met à jour le plafond affiché', async ({ page }) => {
    const frise = page.getByTestId('gav-frise-delais');
    await expect(frise.getByText(/plafond 48 h/)).toBeVisible();
    await frise.getByRole('button', { name: 'Terrorisme (706-73 11°)' }).click();
    await expect(frise.getByText(/plafond 144 h/)).toBeVisible();
  });
});
