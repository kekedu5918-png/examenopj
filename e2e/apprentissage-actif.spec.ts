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

  /**
   * Réalignement du 2026-12-25 (correctif final du gros lot
   * fidélité/mobile/interactif) : ce test vérifiait auparavant
   * « le piège se révèle et s'auto-évalue » dans la synthèse de fin de
   * fiche. Le chantier 3 a volontairement retiré l'item piège de cette
   * synthèse (déduplication : le piège est déjà dans l'essentiel en
   * tête de fiche) — la synthèse ne sert plus que des questions de
   * quiz, sans bouton « Révéler ». Décision de coordination : le
   * design du chantier 3 fait foi, le spec est réécrit sur le
   * comportement livré, sans relâcher la couverture : la vraie
   * production du candidat sur la fiche est désormais l'auto-test
   * précoce des éléments (« À toi : matériel ou moral ? »), placé
   * juste après les éléments constitutifs, et c'est lui qui est
   * exercé ici de bout en bout (réponse → feedback sourcé → compteur
   * de progression). Le test vérifie en plus que la synthèse ne
   * ressert aucun item à révéler (ni piège ni flashcard).
   */
  test('l’auto-test des éléments produit une réponse et son feedback ; la synthèse ne ressert pas le piège', async ({
    page,
  }) => {
    await page.goto('/infractions/meurtre', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => {});

    const autoTest = page.locator('#auto-test-elements');
    await expect(autoTest).toBeVisible({ timeout: 30_000 });
    await expect(
      autoTest.getByRole('heading', { name: 'À toi : matériel ou moral ?' }),
    ).toBeVisible();
    await expect(autoTest.getByText(/0 \/ \d+ éléments vérifiés/)).toBeVisible();

    // Production réelle : classer le premier élément proposé.
    const premierItem = autoTest.locator('li').first();
    await premierItem.getByRole('button', { name: 'Élément matériel' }).click();

    // Feedback sourcé affiché (exact ou corrigé, avec renvoi à la section).
    await expect(premierItem.getByRole('status')).toBeVisible();
    await expect(premierItem.getByRole('status')).toContainText(/élément (matériel|moral)/);
    await expect(autoTest.getByText(/1 \/ \d+ éléments vérifiés/)).toBeVisible();

    // Synthèse dédupliquée (chantier 3) : aucun item à révéler.
    const synthese = page.locator('#verifie-que-tu-sais');
    await expect(synthese).toBeVisible({ timeout: 30_000 });
    await expect(synthese.getByRole('button', { name: 'Révéler' })).toHaveCount(0);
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
    // Lot « Synthèses au gabarit chapitres » : le module Durées est en
    // accordéon fermé par défaut (comme les sections des chapitres) —
    // on l'ouvre avant d'exercer la frise, dont le comportement testé
    // (changement de régime → plafond mis à jour) est inchangé.
    await page.getByRole('button', { name: /Durées et prolongations/ }).click();
    const frise = page.getByTestId('gav-frise-delais');
    await expect(frise.getByText(/plafond 48 h/)).toBeVisible();
    await frise.getByRole('button', { name: 'Terrorisme (706-73 11°)' }).click();
    await expect(frise.getByText(/plafond 144 h/)).toBeVisible();
  });
});
