import { expect, test } from './fixtures';

/**
 * Accueil FRÉQUENCE (Lot 3 de la refonte, 2026-12-30) — contrat
 * réécrit sur la nouvelle surface, comme les réalignements
 * précédents :
 * - le H1 anonyme est « La révision prend le service. » ;
 * - l'ordre du premier écran est celui du prototype validé : héros →
 *   commande → parcours (avant la carte fiche) → fiche → relevé →
 *   compteurs ;
 * - le parcours anonyme est la mission STANDARD du jour, composée par
 *   le vrai `buildDailyMission` (progression 0, aucun J-x inventé) ;
 * - le relevé de semaine anonyme est une INVITATION : aucune barre,
 *   aucune statistique, aucune donnée de démonstration (l'étiquette
 *   démo du prototype a disparu avec la démo) ;
 * - la barre de commande cherche dans le vrai moteur et navigue pour
 *   de vrai vers la fiche ;
 * - compteurs réels : 168 / 46 / 611 / 425 / 3.
 *
 * Reduced-motion : aucun contenu ne doit rester masqué ni dépendre
 * d'une animation pour être lu ou cliqué — les primitives FRÉQUENCE
 * retombent sur des fondus ≤ 150 ms.
 */
test.describe('Accueil FRÉQUENCE — prefers-reduced-motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('héros et parcours visibles sans animation', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /La révision prend le service/ }),
    ).toBeVisible();
    const parcours = page.locator('[data-fq-parcours]');
    await expect(parcours).toBeVisible();
    await expect(parcours.getByText('Mission standard')).toBeVisible();
    await expect(parcours.getByText('En cours')).toBeVisible();
  });

  test('primitives FRÉQUENCE ≤ 150 ms en reduced-motion', async ({ page }) => {
    const durations = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.fq-rise, .fq-page-enter')].map((el) => {
        const cs = getComputedStyle(el);
        return { name: cs.animationName, duration: cs.animationDuration };
      }),
    );
    expect(durations.length).toBeGreaterThan(0);
    for (const d of durations) {
      if (d.name === 'none') continue;
      const seconds = Number.parseFloat(d.duration);
      expect(seconds, `animation ${d.name} doit être ≤ 0,15 s en reduced-motion`).toBeLessThanOrEqual(0.15);
    }
  });

  test('fiche réelle : segments Par cœur et lien vers le vrai mode', async ({ page }) => {
    await expect(page.getByText('À savoir par cœur')).toBeVisible();
    await expect(page.getByText('LA SOUSTRACTION')).toBeVisible();
    const parCoeur = page.getByRole('link', { name: /Réviser en Par cœur/ });
    await expect(parCoeur).toBeVisible();
    await expect(parCoeur).toHaveAttribute('href', '/infractions?vue=mot-pour-mot');
  });

  test('relevé anonyme : invitation, aucune barre, aucune démo', async ({ page }) => {
    const invitation = page.locator('[data-fq-week-empty]');
    await invitation.scrollIntoViewIfNeeded();
    await expect(invitation).toBeVisible();
    await expect(invitation.getByText(/Dès ta première session/)).toBeVisible();
    await expect(page.locator('[data-fq-week]')).toHaveCount(0);
    await expect(page.getByText(/données de démonstration/i)).toHaveCount(0);
  });

  test('compteurs à valeur finale', async ({ page }) => {
    const chiffres = page.locator('[aria-label="Le site en chiffres"]');
    await chiffres.scrollIntoViewIfNeeded();
    await expect(chiffres).toContainText('168');
    await expect(chiffres).toContainText('46');
    // 611 = quizQuestions.length (252 historiques + 359 banque
    // Fondamentaux, lot exceptionnel), 425 = flashcardsData.length,
    // passés par src/app/page.tsx. Ne pas importer les banques ici.
    await expect(chiffres).toContainText('611');
    await expect(chiffres).toContainText('425');
  });
});

test.describe('Accueil FRÉQUENCE — animation et navigation réelle', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  test('première visite : les sections montent en cascade (fq-rise)', async ({ page }) => {
    await page.goto('/');
    const hero = page.locator('main [data-fq-parcours]');
    await expect(hero).toBeVisible();
    const animationName = await page
      .locator('.fq-rise')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName).toBe('fq-rise');
  });

  test('premier écran mobile : le parcours est dans le premier écran', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const parcours = page.locator('[data-fq-parcours]');
    await expect(parcours).toBeVisible();
    const box = await parcours.boundingBox();
    expect(box, 'le parcours doit être rendu').not.toBeNull();
    expect(box!.y, 'le haut du parcours doit être dans le premier écran').toBeLessThan(844);
  });

  test('barre de commande : recherche réelle et navigation vers la fiche', async ({ page }) => {
    await page.goto('/');
    const input = page.getByRole('combobox', { name: /Rechercher une infraction/ });
    await input.click();
    await input.fill('vol');
    const resultats = page.locator('#fq-commande-resultats');
    await expect(resultats).toBeVisible();
    // Le premier résultat navigue pour de vrai vers sa page de contenu
    // (pour « vol », le chapitre Fondamentaux « Vols, escroquerie,
    // extorsion » sort premier — ordre de l'index réel, constaté en
    // navigation : /fondamentaux/vols-escroquerie-extorsion).
    await resultats.getByRole('option').first().click();
    await expect(page).toHaveURL(/\/(infractions|fondamentaux)\/[a-z0-9-]+$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('hub : même chrome, « Aujourd’hui » et les trois gestes', async ({ page }) => {
    await page.goto('/entrainement');
    await expect(page.locator('[data-frequence-header]')).toBeAttached();
    await expect(page.getByRole('heading', { level: 1, name: 'Entraînement' })).toBeVisible();
    await expect(page.locator('#hub-aujourdhui')).toBeVisible();
    await expect(page.locator('#hub-gestes')).toBeVisible();
    // Apostrophe droite : c'est celle des données (flashcards-f01-p1).
    await expect(page.getByText("L'empoisonnement")).toBeVisible();
  });
});
