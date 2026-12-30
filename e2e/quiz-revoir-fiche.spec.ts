import { expect, test } from './fixtures';

/**
 * Lot correctif ancre + icônes (2026-12-30) — verrou E2E du lien
 * « Revoir la fiche ».
 *
 * L'audit complet du 2026-12-30 au soir a prouvé en navigation réelle
 * que l'ancre était morte (arrivée en haut de fiche, scrollY = 0,
 * aucun accordéon ouvert) alors que tous les tests verts ne
 * vérifiaient que la présence du href. Ces tests font le parcours
 * complet : session de quiz réelle, clic réel sur le lien du
 * feedback, puis arrivée constatée sur la section ouverte et
 * défilée — pas seulement l'URL.
 */

test.describe('« Revoir la fiche » — ancre résolue en navigation réelle', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('depuis une session de quiz vers la section de la fiche cours', async ({ page }, testInfo) => {
    // Thème 112 = chapitre « JLD et mandats » : toutes ses questions
    // portent un lien « Revoir la fiche » vers /fondamentaux/jld-mandats.
    await page.goto('/entrainement/quiz?mode=theme&f=112');

    const launch = page
      .locator('section[aria-label="Lancer une session"]')
      .getByRole('button', { name: /Lancer/ });
    await expect(launch).toBeEnabled();
    await launch.click();

    const choices = page.getByRole('group', { name: 'Choix de réponse' });
    await expect(choices).toBeVisible();
    await choices.getByRole('button').first().click();

    const link = page.getByRole('link', { name: 'Revoir la fiche' });
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/fondamentaux\/jld-mandats#[a-z0-9-]+$/);
    const hash = href!.split('#')[1];

    await link.click();
    await page.waitForURL(/\/fondamentaux\/jld-mandats#/);

    // La section ciblée existe, son accordéon est ouvert, et la page
    // a réellement défilé jusqu'à elle (le défaut d'origine : scrollY = 0).
    const item = page.locator(`#fiche-section-${hash}`);
    await expect(item).toHaveCount(1);
    await expect(item).toHaveAttribute('data-state', 'open');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    // La section ouverte est dans le champ visuel après défilement
    // (son haut est sous le haut de l'écran, à moins d'un écran de
    // hauteur) — mesuré en polling : sous charge parallèle, le
    // remontage post-navigation peut rendre un boundingBox ponctuel
    // nul alors même que l'accordéon est ouvert et la page défilée.
    await expect
      .poll(() =>
        page.evaluate((h) => {
          const el = document.getElementById(`fiche-section-${h}`);
          if (!el) return Number.POSITIVE_INFINITY;
          return el.getBoundingClientRect().y;
        }, hash),
      )
      .toBeLessThan(844);

    await testInfo.attach('revoir-fiche-depuis-quiz.png', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });

  test('lien profond synthèse (href exact émis pour la banque)', async ({ page }, testInfo) => {
    // Href stocké tel quel dans la banque pour les questions de la
    // synthèse police judiciaire (slug canonique du titre de section,
    // alors que l'accordéon rend l'id court `commission-rogatoire`).
    await page.goto(
      '/fondamentaux/police-judiciaire-actes#commission-rogatoire-art-81-et-151-a-154-2-cpp',
    );
    const item = page.locator('#commission-rogatoire');
    await expect(item).toHaveCount(1);
    await expect(item).toHaveAttribute('data-state', 'open');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    await testInfo.attach('revoir-fiche-synthese.png', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });

  test('lien profond synthèse garde à vue (titre numéroté)', async ({ page }) => {
    await page.goto('/fondamentaux/garde-a-vue-audition-libre#1-placement-les-conditions-qui-font-tout');
    const item = page.locator('#placement');
    await expect(item).toHaveCount(1);
    await expect(item).toHaveAttribute('data-state', 'open');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  });

  test('fiche mono-section : le hash du titre ouvre l’unique section', async ({ page }) => {
    // infractions-numeriques n'a aucun H2 : une seule section
    // « Contenu » rendue ; le ficheSection de la banque vaut pour le
    // titre H1 de la fiche entière.
    await page.goto('/fondamentaux/infractions-numeriques#infractions-numeriques-cyberdelinquance');
    const item = page.locator('#fiche-section-contenu');
    await expect(item).toHaveCount(1);
    await expect(item).toHaveAttribute('data-state', 'open');
  });
});
