import { expect, test } from './fixtures';

/**
 * Accueil DA H — prefers-reduced-motion : aucun contenu ne doit rester
 * masqué (opacity 0) ni dépendre d'une animation pour être lu ou cliqué.
 * Hero, mission du jour et sections sous le hero sont visibles d'emblée.
 *
 * Réaligné sur le méga-lot revue (2026-12-23, chantier 2 « accueil à
 * 3 portes », commit 8486fd6, contenu poussé dans dc28908c) :
 * - le H1 anonyme est « Tu fais quoi, là, maintenant ? » (l'ancien
 *   « L'examen OPJ, révisé dans l'ordre » n'est plus qu'un <strong> du
 *   paragraphe sous le H1) ;
 * - le hero ne porte plus ni CTA « Commencer gratuitement » ni champ
 *   « Rechercher une infraction » : il porte les 3 portes (« Réviser un
 *   thème », « M'entraîner », « Reprendre où j'en étais »), et la
 *   recherche vit sur /infractions ;
 * - les tarifs complets et la FAQ longue ont quitté l'accueil : il ne
 *   reste qu'une section « Tarifs et confiance » avec un renvoi
 *   « Voir les tarifs » vers /pricing, sans heading home-tarifs-title ;
 * - l'ancien hero « Terminal » n'existe plus ; la mécanique de
 *   révélation du hero (animation home-hero-rise, cookie
 *   opj-hero-played, classe home-hero-static) subsiste sur le nouveau
 *   hero et reste couverte par le second describe.
 * Les sections réellement présentes sous le hero (anonyme) sont :
 * « Par où commencer », l'aperçu mission, la bande compteurs, la
 * méthode, la preuve (rendue directement pour l'anonyme ; le
 * <details> « Découvrir le programme » ne concerne que le connecté)
 * et le renvoi tarifs.
 */
test.describe('Accueil DA H — prefers-reduced-motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('hero : H1 et portes visibles sans animation', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /Tu fais quoi, là, maintenant/ }),
    ).toBeVisible();
    // Les 3 portes du chantier 2 remplacent l'ancien CTA unique et la
    // recherche du hero : ce sont elles qui doivent être lisibles et
    // cliquables d'emblée en reduced-motion.
    await expect(page.getByRole('link', { name: /Réviser un thème/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /M’entraîner/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Reprendre où j’en étais/ })).toBeVisible();
  });

  test('mission du jour : les 3 gestes sont visibles et cliquables', async ({ page }) => {
    const mission = page.locator('section[aria-labelledby="home-mission-title"]');
    await mission.scrollIntoViewIfNeeded();
    await expect(mission.getByRole('heading', { name: 'Trois étapes, et ta session est faite' })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Quiz — 5 questions corrigées/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Cartes — revoir quelques définitions/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Par cœur — une définition à apprendre mot pour mot/ })).toBeVisible();
  });

  test('sections sous le hero visibles (commencer, méthode, preuve, tarifs)', async ({ page }) => {
    // Sections à heading réellement présentes sous le hero dans le
    // nouvel accueil. L'ancienne attente sur home-tarifs-title est
    // remplacée ci-dessous par la section « Tarifs et confiance »
    // (renvoi /pricing), seule forme que les tarifs gardent sur
    // l'accueil depuis le chantier 2.
    for (const [id, heading] of [
      ['home-commencer-title', 'Par où commencer'],
      ['home-methode-title', 'La méthode de la formation, où que tu la suives'],
    ] as const) {
      const section = page.locator(`section[aria-labelledby="${id}"]`);
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole('heading', { name: heading })).toBeVisible();
      const opacity = await section.evaluate((el) => getComputedStyle(el).opacity);
      expect(opacity, `${id} ne doit pas rester masquée en reduced-motion`).toBe('1');
    }

    // Preuve : rendue directement pour le visiteur anonyme (le
    // <details> « Découvrir le programme » ne concerne que le visiteur
    // connecté) ; son heading doit être visible et non masqué en
    // reduced-motion.
    const preuve = page.locator('section[aria-labelledby="home-preuve-title"]');
    await preuve.scrollIntoViewIfNeeded();
    await expect(
      preuve.getByRole('heading', { name: 'L’essentiel d’abord, le détail ensuite' }),
    ).toBeVisible();
    const preuveOpacity = await preuve.evaluate((el) => getComputedStyle(el).opacity);
    expect(preuveOpacity, 'home-preuve-title ne doit pas rester masquée en reduced-motion').toBe('1');

    // Tarifs : plus de section à heading, un renvoi d'une ligne vers
    // /pricing dans la section « Tarifs et confiance ».
    const tarifs = page.locator('section[aria-label="Tarifs et confiance"]');
    await tarifs.scrollIntoViewIfNeeded();
    await expect(tarifs).toBeVisible();
    await expect(tarifs.getByRole('link', { name: 'Voir les tarifs' })).toBeVisible();
    const tarifsOpacity = await tarifs.evaluate((el) => getComputedStyle(el).opacity);
    expect(tarifsOpacity, 'Tarifs et confiance ne doit pas rester masquée en reduced-motion').toBe('1');
  });

  test('hero : révélation neutralisée, compteurs à valeur finale', async ({ page }) => {
    const line = page.locator('.home-hero-line > span').first();
    await expect(line).toBeVisible();
    const animationName = await line.evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName, 'aucune animation de révélation en reduced-motion').toBe('none');
    const chiffres = page.locator('[aria-label="Le programme en chiffres"]');
    await expect(chiffres).toContainText('168');
    // Source de vérité : quizQuestions.length (src/data/quiz-questions.ts),
    // passé en quizTotal par src/app/page.tsx. 252 depuis le lot
    // « corrections entraînements » (2026-12-23, suppression d'un doublon).
    // Ne pas importer la banque ici : elle est `server-only` et lourde.
    await expect(chiffres).toContainText('252');
  });
});

test.describe('Accueil — animation du hero une fois par session', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  // Ancien describe « refonte Terminal » : l'accueil Terminal a disparu
  // avec le chantier 2, mais la mécanique testée (révélation ligne par
  // ligne du H1 une seule fois par session, cookie opj-hero-played)
  // est celle du hero actuel — le test est donc réécrit sur le nouveau
  // H1, pas supprimé.
  test('première visite : révélation ligne par ligne, puis cookie de session posé', async ({ page }) => {
    await page.goto('/');
    const line = page.locator('.home-hero-line > span').first();
    const animationName = await line.evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName).toBe('home-hero-rise');
    // Animation terminée (~0,9 s) : le titre est pleinement visible.
    await expect(
      page.getByRole('heading', { level: 1, name: /Tu fais quoi, là, maintenant/ }),
    ).toBeVisible();
    await page.waitForTimeout(1200);
    const opacity = await line.evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe('1');
    const cookies = await page.context().cookies();
    expect(cookies.some((c) => c.name === 'opj-hero-played' && c.value === '1')).toBe(true);
  });

  test('seconde visite de session : hero statique rendu côté serveur, aucun rejeu', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(300);
    await page.reload();
    const hero = page.locator('section[aria-labelledby="home-hero-title"]');
    await expect(hero).toHaveClass(/home-hero-static/);
    const line = page.locator('.home-hero-line > span').first();
    const styles = await line.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { animationName: cs.animationName, opacity: cs.opacity };
    });
    expect(styles.animationName).toBe('none');
    expect(styles.opacity).toBe('1');
  });

  // Ancien test « peek » : il exigeait que la section mission dépasse
  // dans le premier écran mobile (y < 844). Le chantier 2 a remplacé
  // cette intention par « les 3 portes tiennent dans le premier
  // écran » (critère du lot revue, bas de la 3e porte mesuré à 677 px ;
  // la section suivante démarre à y ≈ 1 033 px). Le test est réécrit
  // sur l'intention décidée, pas relâché en silence.
  test('premier écran mobile : les 3 portes tiennent dans le premier écran', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const doors = page.locator('[data-home-doors] [data-home-door]');
    await expect(doors).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const door = doors.nth(i);
      await expect(door).toBeVisible();
      const box = await door.boundingBox();
      expect(box, `la porte ${i + 1} doit être rendue`).not.toBeNull();
      expect(
        box!.y + box!.height,
        `le bas de la porte ${i + 1} doit tenir dans le premier écran`,
      ).toBeLessThanOrEqual(844);
    }
  });

  test('compteurs et apparition au scroll : valeurs finales atteintes', async ({ page }) => {
    await page.goto('/');
    const chiffres = page.locator('[aria-label="Le programme en chiffres"]');
    await chiffres.scrollIntoViewIfNeeded();
    await expect(chiffres).toContainText('168');
    await expect(chiffres).toContainText('46');
    // 252 = quizQuestions.length — voir commentaire dans le premier describe.
    await expect(chiffres).toContainText('252');

    // L'ancienne cible (carte de la section tarifs) a quitté l'accueil
    // avec le chantier 2. L'apparition au scroll (home-reveal-in) est
    // vérifiée sur un élément qui subsiste et porte data-home-reveal :
    // le premier geste de la section méthode.
    const revealItem = page
      .locator('section[aria-labelledby="home-methode-title"] li[data-home-reveal]')
      .first();
    await revealItem.scrollIntoViewIfNeeded();
    await expect(revealItem).toHaveClass(/home-reveal-in/);
    // La transition d’apparition dure 0,7 s : attendre sa fin réelle.
    await expect
      .poll(() => revealItem.evaluate((el) => getComputedStyle(el).opacity), { timeout: 3000 })
      .toBe('1');
  });
});
