import { expect, test } from './fixtures';

/**
 * Accueil « vivant » (lot 2026-12-29, direction A) — contrat réécrit sur
 * la structure décidée, comme les réalignements précédents :
 * - le H1 anonyme est la promesse « L'examen OPJ, révisé dans l'ordre. »
 *   (l'ancien H1-question « Tu fais quoi, là, maintenant ? » a disparu) ;
 * - le premier écran porte une **scène produit animée** (fiche du Vol et
 *   son par cœur, chaîne anti-fuite, mission qui se coche) : c'est elle,
 *   et non plus les portes, qui doit tenir dans le premier écran mobile
 *   — les portes suivent juste dessous, conservées pour les habitués ;
 * - les triades redondantes (« Par où commencer », session type, méthode
 *   en 3 gestes, preuve en cartes) sont remplacées par les chapitres
 *   fonctionnalités (#decouvrir), qui lient enfin la chaîne et
 *   /essentiel depuis l'accueil ;
 * - le lien « Par cœur » pointe le vrai mode : /infractions?vue=mot-pour-mot ;
 * - compteurs : 168 / 46 / 611 / 425 (flashcards remontées dans la bande) ;
 * - la mécanique de révélation du hero (home-hero-rise, cookie
 *   opj-hero-played, classe home-hero-static) subsiste sur le nouveau H1.
 *
 * Reduced-motion : aucun contenu ne doit rester masqué ni dépendre d'une
 * animation pour être lu ou cliqué — la scène est figée sur son premier
 * état, la mission s'affiche complète, les chapitres sont visibles.
 */
test.describe('Accueil vivant — prefers-reduced-motion', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
  });

  test('hero : H1-promesse et portes visibles sans animation', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Réviser un thème/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /M’entraîner/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Ouvrir mon compte gratuit/ })).toBeVisible();
  });

  test('scène figée : état fiche lisible, segments réels, lien Par cœur vers le vrai mode', async ({ page }) => {
    const scene = page.locator('[data-home-scene]');
    await expect(scene).toBeVisible();
    await expect(scene.getByText('À savoir par cœur')).toBeVisible();
    await expect(scene.getByText('LA SOUSTRACTION')).toBeVisible();
    await expect(scene.getByText(/CONSCIENCE DE SOUSTRAIRE UNE CHOSE/)).toBeVisible();
    const parCoeur = scene.getByRole('link', { name: /Réviser en Par cœur/ });
    await expect(parCoeur).toBeVisible();
    await expect(parCoeur).toHaveAttribute('href', '/infractions?vue=mot-pour-mot');
    // Pas de boucle en reduced-motion : l'état ne change pas tout seul.
    await page.waitForTimeout(5200);
    await expect(scene.getByText('À savoir par cœur')).toBeVisible();
  });

  test('scène, état mission via les points : mission affichée complète d’emblée', async ({ page }) => {
    const scene = page.locator('[data-home-scene]');
    await scene.getByRole('button', { name: /État 3 : la mission du jour/ }).click();
    await expect(scene.getByRole('heading', { name: 'Trois étapes, et ta session est faite' })).toBeVisible();
    await expect(scene.getByText(/Par cœur — une définition à apprendre mot pour mot/)).toBeVisible();
    const bar = scene.locator('[data-scene-progress]');
    await expect(bar).toHaveAttribute('style', /scaleX\(1\)/);
  });

  test('chapitres visibles et non masqués (fiches, chaîne, quiz, progression, tarifs)', async ({ page }) => {
    for (const [id, heading] of [
      ['home-chap-fiches-title', 'L’essentiel d’abord, le par cœur en tête'],
      ['home-chap-chaine-title', 'Qualifier un sujet, comme à l’épreuve 1'],
      ['home-chap-quiz-title', 'Te tester sans deviner'],
      ['home-chap-progression-title', 'Savoir où tu en es, sans y penser'],
    ] as const) {
      const section = page.locator(`section[aria-labelledby="${id}"]`);
      await section.scrollIntoViewIfNeeded();
      await expect(section.getByRole('heading', { name: heading })).toBeVisible();
      const opacity = await section.evaluate((el) => getComputedStyle(el).opacity);
      expect(opacity, `${id} ne doit pas rester masquée en reduced-motion`).toBe('1');
    }
    // Chaîne et /essentiel sont liés depuis l'accueil.
    await expect(page.getByRole('link', { name: /l’essentiel par thème/i })).toHaveAttribute('href', '/essentiel');
    await expect(page.getByRole('link', { name: /Essayer une chaîne/ }).first()).toHaveAttribute(
      'href',
      '/entrainement/chaine',
    );
    // Tarifs : toujours un renvoi d'une ligne vers /pricing.
    const tarifs = page.locator('section[aria-label="Tarifs et confiance"]');
    await tarifs.scrollIntoViewIfNeeded();
    await expect(tarifs.getByRole('link', { name: 'Voir les tarifs' })).toBeVisible();
  });

  test('hero : révélation neutralisée, compteurs à valeur finale', async ({ page }) => {
    const line = page.locator('.home-hero-line > span').first();
    await expect(line).toBeVisible();
    const animationName = await line.evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName, 'aucune animation de révélation en reduced-motion').toBe('none');
    const chiffres = page.locator('[aria-label="Le programme en chiffres"]');
    await expect(chiffres).toContainText('168');
    // 611 = quizQuestions.length (252 historiques + 359 banque Fondamentaux, lot exceptionnel), 425 = flashcardsData.length, passés
    // par src/app/page.tsx. Ne pas importer les banques ici.
    await expect(chiffres).toContainText('611');
    await expect(chiffres).toContainText('425');
  });
});

test.describe('Accueil vivant — animation du hero et de la scène', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  test('première visite : révélation ligne par ligne, puis cookie de session posé', async ({ page }) => {
    await page.goto('/');
    const line = page.locator('.home-hero-line > span').first();
    const animationName = await line.evaluate((el) => getComputedStyle(el).animationName);
    expect(animationName).toBe('home-hero-rise');
    await expect(
      page.getByRole('heading', { level: 1, name: /L’examen OPJ, révisé dans l’ordre/ }),
    ).toBeVisible();
    await page.waitForTimeout(1200);
    const opacity = await line.evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe('1');
    const cookies = await page.context().cookies();
    expect(cookies.some((c) => c.name === 'opj-hero-played' && c.value === '1')).toBe(true);
  });

  test('seconde visite de session : hero statique, aucun rejeu', async ({ page }) => {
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

  // L'ancien critère « les 3 portes tiennent dans le premier écran » est
  // remplacé par l'intention de la direction A : c'est la scène produit
  // qui tient dans le premier écran ; les portes suivent dessous.
  test('premier écran mobile : la scène produit est dans le premier écran', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const scene = page.locator('[data-home-scene]');
    await expect(scene).toBeVisible();
    const box = await scene.boundingBox();
    expect(box, 'la scène doit être rendue').not.toBeNull();
    expect(box!.y, 'le haut de la scène doit être dans le premier écran').toBeLessThan(844);
    expect(
      844 - box!.y,
      'au moins ~200 px de scène visibles dans le premier écran',
    ).toBeGreaterThanOrEqual(200);
    // Les 3 portes existent toujours, sous la scène.
    await expect(page.locator('[data-home-doors] [data-home-door]')).toHaveCount(3);
  });

  test('la scène boucle : l’état chaîne succède à l’état fiche', async ({ page }) => {
    await page.goto('/');
    const scene = page.locator('[data-home-scene]');
    await expect(scene.getByText('La fiche · Le vol')).toBeVisible();
    await expect(scene.getByText('S’entraîner · La chaîne', { exact: true })).toBeVisible({ timeout: 9000 });
    await expect(scene.getByText('aucune réponse ne fuit')).toBeVisible();
  });

  test('mission : les étapes se cochent et la barre se remplit', async ({ page }) => {
    await page.goto('/');
    const scene = page.locator('[data-home-scene]');
    await scene.getByRole('button', { name: /État 3 : la mission du jour/ }).click();
    await expect(scene.getByRole('heading', { name: 'Trois étapes, et ta session est faite' })).toBeVisible();
    const bar = scene.locator('[data-scene-progress]');
    await expect(bar).toHaveAttribute('style', /scaleX\(1\)/, { timeout: 5000 });
  });

  test('compteurs et apparition au scroll : valeurs finales atteintes', async ({ page }) => {
    await page.goto('/');
    const chiffres = page.locator('[aria-label="Le programme en chiffres"]');
    await chiffres.scrollIntoViewIfNeeded();
    await expect(chiffres).toContainText('168');
    await expect(chiffres).toContainText('46');
    await expect(chiffres).toContainText('611');
    await expect(chiffres).toContainText('425');

    const revealItem = page.locator('section[aria-labelledby="home-chap-fiches-title"][data-home-reveal]');
    await revealItem.scrollIntoViewIfNeeded();
    await expect(revealItem).toHaveClass(/home-reveal-in/);
    await expect
      .poll(() => revealItem.evaluate((el) => getComputedStyle(el).opacity), { timeout: 3000 })
      .toBe('1');
  });
});
