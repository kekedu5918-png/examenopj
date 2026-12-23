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
 *
 * Refonte « Terminal » (2026-12-21) : les contrôles reduced-motion
 * ci-dessous couvrent aussi le nouveau comportement — révélation du
 * hero neutralisée (animation: none), compteurs à valeur finale,
 * apparition au scroll désarmée. Le second describe couvre le
 * comportement animé : révélation ligne par ligne jouée une seule
 * fois par session (cookie serveur), statique ensuite.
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
    await expect(mission.getByRole('heading', { name: 'Trois étapes, et ta session est faite' })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Quiz — 5 questions corrigées/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Cartes — revoir quelques définitions/ })).toBeVisible();
    await expect(mission.getByRole('link', { name: /Par cœur — une définition à apprendre mot pour mot/ })).toBeVisible();
  });

  test('sections sous le hero visibles (méthode, preuve, tarifs)', async ({ page }) => {
    for (const [id, heading] of [
      ['home-methode-title', 'La méthode de la formation, où que tu la suives'],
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

  test('refonte Terminal : révélation du hero neutralisée, compteurs à valeur finale', async ({ page }) => {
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

test.describe('Accueil refonte Terminal — animation une fois par session', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  test('première visite : révélation ligne par ligne, puis cookie de session posé', async ({ page }) => {
    await page.goto('/');
    const line = page.locator('.home-hero-line > span').first();
    const animationName = await line.evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName).toBe('home-hero-rise');
    // Animation terminée (~0,9 s) : le titre est pleinement visible.
    await expect(
      page.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ }),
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

  test('peek : le haut de la section suivante est visible dès l’ouverture (mobile)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mission = page.locator('section[aria-labelledby="home-mission-title"]');
    const box = await mission.boundingBox();
    expect(box, 'la carte mission doit être rendue').not.toBeNull();
    expect(box!.y, 'la section suivante doit dépasser dans le premier écran').toBeLessThan(844);
  });

  test('compteurs et apparition au scroll : valeurs finales atteintes', async ({ page }) => {
    await page.goto('/');
    const chiffres = page.locator('[aria-label="Le programme en chiffres"]');
    await chiffres.scrollIntoViewIfNeeded();
    await expect(chiffres).toContainText('168');
    await expect(chiffres).toContainText('46');
    // 252 = quizQuestions.length — voir commentaire dans le premier describe.
    await expect(chiffres).toContainText('252');

    const tarifCard = page.locator('section[aria-labelledby="home-tarifs-title"] article').first();
    await tarifCard.scrollIntoViewIfNeeded();
    await expect(tarifCard).toHaveClass(/home-reveal-in/);
    // La transition d’apparition dure 0,7 s : attendre sa fin réelle.
    await expect
      .poll(() => tarifCard.evaluate((el) => getComputedStyle(el).opacity), { timeout: 3000 })
      .toBe('1');
  });
});
