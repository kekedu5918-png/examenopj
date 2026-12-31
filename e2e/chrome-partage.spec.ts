import { expect, test as baseTest } from '@playwright/test';

import { test as fixturesTest } from './fixtures';

/**
 * Lot « chrome partagé » (2026-12-30) — la navigation basse flottante
 * ne doit jamais recouvrir un élément interactif AU CHARGEMENT.
 *
 * Avant le lot, mesures géométriques (390×844, rectangles DOM) :
 * - accueil, première visite : boutons Refuser/Accepter du panneau
 *   cookies masqués de 25 px sur 44 par la navigation basse ;
 * - fiche /infractions/vol, première visite : boutons du bloc
 *   « À savoir par cœur » à 7 px sous la navigation ;
 * - même fiche, consentement mémorisé : chips du sommaire mobile à
 *   22 px sous la navigation.
 * Ces trois états sont verrouillés ici, en rectangles DOM.
 */

const MOBILE = { width: 390, height: 844 };

async function boite(page: import('@playwright/test').Page, locator: import('@playwright/test').Locator) {
  const box = await locator.boundingBox();
  expect(box, 'élément mesurable').not.toBeNull();
  return box!;
}

baseTest.describe('Chrome partagé — première visite (sans consentement mémorisé)', () => {
  baseTest.use({ viewport: MOBILE });

  baseTest('page DA H (pricing) : les boutons du panneau cookies sont entiers au-dessus de la navigation basse', async ({ page }) => {
    // L'accueil a basculé FRÉQUENCE au Lot 3 de la refonte : plus de
    // navigation basse flottante là-bas, et le panneau cookies y est
    // la variante « frequence » dans le flux. Le risque d'origine
    // (boutons masqués par la nav basse) se verrouille donc sur une
    // page DA H où barre cookies et navigation basse coexistent.
    await page.goto('/pricing');
    const nav = page.locator('nav[aria-label="Navigation rapide"]');
    await expect(nav).toBeVisible();
    const navBox = await boite(page, nav);

    const banniere = page.locator('[data-cookie-banner]').filter({ hasText: 'Refuser' }).last();
    await expect(banniere).toBeVisible();
    for (const nom of ['Refuser', 'Accepter']) {
      const bouton = banniere.getByRole('button', { name: nom, exact: true });
      const box = await boite(page, bouton);
      expect(box.y + box.height, `bouton « ${nom} » entier au-dessus de la navigation basse`).toBeLessThanOrEqual(navBox.y);
      // Cran de sécurité (amendement 2026-12-30) : l'émulation a une
      // safe-area nulle (bande ~70 px) ; sur iPhone réel,
      // env(safe-area-inset-bottom) ≈ 34 px porte la bande à ~92 px,
      // soit un haut de navigation ~22 px plus haut. Les boutons
      // doivent garder ≥ 5 px de marge dans ces conditions simulées.
      expect(
        box.y + box.height,
        `bouton « ${nom} » : marge ≥ 5 px en safe-area réelle simulée`,
      ).toBeLessThanOrEqual(navBox.y - 22 - 5);
    }
  });

  baseTest('fiche vol : les boutons du bloc par cœur sont entiers au-dessus de la navigation basse', async ({ page }) => {
    await page.goto('/infractions/vol');
    const nav = page.locator('nav[aria-label="Navigation rapide"]');
    await expect(nav).toBeVisible();
    const navBox = await boite(page, nav);

    const tester = page.getByRole('link', { name: /Tester : matériel ou moral/ });
    await expect(tester).toBeVisible();
    const box = await boite(page, tester);
    expect(box.y + box.height, 'bouton « Tester » entier au-dessus de la navigation basse').toBeLessThanOrEqual(navBox.y);
  });
});

fixturesTest.describe('Chrome partagé — consentement mémorisé', () => {
  fixturesTest.use({ viewport: MOBILE });

  fixturesTest('fiche vol : les chips du sommaire sont entières au-dessus de la navigation basse au chargement', async ({ page }) => {
    await page.goto('/infractions/vol');
    const nav = page.locator('nav[aria-label="Navigation rapide"]');
    await expect(nav).toBeVisible();
    const navBox = await boite(page, nav);

    const sommaire = page.locator('nav[aria-label="Sommaire de la fiche"]');
    await expect(sommaire).toBeVisible();
    const premierChip = sommaire.locator('a').first();
    const box = await boite(page, premierChip);
    expect(box.y + box.height, 'premier chip du sommaire entier au-dessus de la navigation basse').toBeLessThanOrEqual(navBox.y);
  });
});
