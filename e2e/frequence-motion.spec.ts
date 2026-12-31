import { expect, test } from './fixtures';

/**
 * Lot 2 de la refonte FRÉQUENCE — système de mouvement complet.
 *
 * Trois garanties, sur la surface de contrôle interne `/design-system`
 * (ENABLE_DESIGN_SYSTEM=true via le webServer Playwright ; 404 en prod
 * réelle) :
 *   1. Les primitives livrées sont présentes et vivantes : la démo du
 *      mouvement est rendue, les compteurs montent jusqu'à leur valeur
 *      finale exacte.
 *   2. Mesure `prefers-reduced-motion` (bloquante, plan Lot 2) : en
 *      mode réduit émulé, dans le périmètre des primitives FRÉQUENCE,
 *      0 animation au-delà d'un fondu de 150 ms — et les compteurs
 *      affichent leur valeur finale immédiatement.
 *   3. Aucune bascule publique hors lots surfaces : les classes de
 *      mouvement FRÉQUENCE ne sont montées que sur les surfaces
 *      basculées (l'accueil et le hub depuis le Lot 3) — les pages
 *      encore en DA H n'en portent aucune.
 */

const FQ_ANIMATED_SELECTOR =
  '.fq-page-enter, .fq-rise, .fq-week-bar, .fq-stamp, .fq-rec-dot, .fq-sweep';

test.describe('FRÉQUENCE — mouvement (Lot 2)', () => {
  test('démo présente sur /design-system, compteurs à leur valeur finale', async ({ page }) => {
    const response = await page.goto('/design-system');
    expect(response?.status()).toBe(200);

    const demo = page.getByTestId('fq-motion-demo');
    await expect(demo).toBeAttached();

    // Les trois compteurs de la démo atteignent leur valeur exacte
    // (chacun est défilé dans le champ avant mesure : la montée démarre
    // à l'entrée à l'écran, par IntersectionObserver).
    for (const value of ['168', '611', '754']) {
      const counter = demo.locator(`[data-fq-counter][data-value="${value}"]`);
      await counter.scrollIntoViewIfNeeded();
      await expect
        .poll(async () => counter.locator('[aria-hidden="true"]').textContent(), {
          timeout: 5000,
        })
        .toBe(value);
    }

    // Les primitives CSS sont bien montées dans la démo.
    await expect(demo.locator('.fq-rise')).toHaveCount(4);
    await expect(demo.locator('.fq-week-bar')).toHaveCount(7);
    await expect(demo.locator('.fq-stamp')).toHaveCount(1);
    await expect(demo.locator('.fq-rec-dot')).toHaveCount(1);
    await expect(demo.locator('.fq-sweep')).toHaveCount(1);
  });

  test('reduced-motion : 0 animation FRÉQUENCE au-delà de 150 ms, compteurs immédiats', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/design-system');
    const demo = page.getByTestId('fq-motion-demo');
    await demo.scrollIntoViewIfNeeded();

    // Compteurs : valeur finale immédiate, sans montée.
    await expect(
      demo.locator('[data-fq-counter][data-value="754"] [aria-hidden="true"]'),
    ).toHaveText('754');

    // Mesure : toutes les animations WAAPI/CSS dont la cible porte une
    // classe de mouvement FRÉQUENCE doivent être ≤ 150 ms (fondu) ou
    // absentes. C'est la mesure bloquante du plan (Lot 2).
    const offenders = await page.evaluate((selector) => {
      const list: Array<{ name: string; duration: number; cls: string }> = [];
      for (const anim of document.getAnimations()) {
        const target = (anim.effect as KeyframeEffect | null)?.target as HTMLElement | null;
        if (!target || !target.closest('[data-testid="fq-motion-demo"]')) continue;
        if (!target.matches(selector) && !target.closest(selector)) continue;
        const timing = anim.effect?.getTiming();
        const duration = typeof timing?.duration === 'number' ? timing.duration : 0;
        if (duration > 150) {
          list.push({
            name: (anim as CSSAnimation).animationName ?? '(waapi)',
            duration,
            cls: target.className?.toString() ?? '',
          });
        }
      }
      return list;
    }, FQ_ANIMATED_SELECTOR);
    expect(offenders, JSON.stringify(offenders)).toEqual([]);
  });

  test('aucune primitive de mouvement FRÉQUENCE sur les pages encore en DA H', async ({ page }) => {
    // L'accueil et le hub ont basculé au Lot 3 (ils montent
    // légitimement ces primitives) ; /pricing et /infractions
    // attendent leurs lots (7 et 5) et ne doivent rien porter.
    for (const path of ['/pricing', '/infractions']) {
      await page.goto(path);
      const count = await page.evaluate(
        (selector) => document.querySelectorAll(selector).length,
        FQ_ANIMATED_SELECTOR,
      );
      expect(count, `${path} ne doit monter aucune primitive fq-* avant son lot`).toBe(0);
    }
  });

  test('l’accueil basculé monte les primitives de mouvement (Lot 3)', async ({ page }) => {
    await page.goto('/');
    const count = await page.evaluate(
      (selector) => document.querySelectorAll(selector).length,
      FQ_ANIMATED_SELECTOR,
    );
    expect(count, 'l’accueil FRÉQUENCE doit monter ses primitives fq-*').toBeGreaterThan(0);
  });

  test('accueil FRÉQUENCE : fond de page N0, body soudé à la colonne', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-frequence-surface]')).toBeAttached();
    expect(
      await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
      'le body entier prend le palier N0 sur une surface FRÉQUENCE (règle body:has de globals.css)',
    ).toBe('rgb(5, 8, 14)');
  });
});
