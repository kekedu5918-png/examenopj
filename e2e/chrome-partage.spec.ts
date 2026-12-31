import { expect, test as baseTest } from '@playwright/test';

import { test as fixturesTest } from './fixtures';

/**
 * Chrome partagé — la navigation basse ne doit jamais recouvrir un
 * élément interactif AU CHARGEMENT.
 *
 * Historique : lot « chrome partagé » (2026-12-30) sur le chrome DA H,
 * reciblé au Lot 3 bis (2026-12-31) sur la navigation basse FRÉQUENCE
 * (`[data-fq-bottomnav]`). Le contrat géométrique est inchangé ; la
 * marge « safe-area simulée » de l'ancien test tombe : la hauteur de
 * la navigation FRÉQUENCE et la réserve basse du corps incluent
 * toutes deux `env(safe-area-inset-bottom)`, l'écart est donc
 * invariant entre émulation (safe-area nulle) et iPhone réel.
 */

const MOBILE = { width: 390, height: 844 };

async function boite(page: import('@playwright/test').Page, locator: import('@playwright/test').Locator) {
  const box = await locator.boundingBox();
  expect(box, 'élément mesurable').not.toBeNull();
  return box!;
}

baseTest.describe('Chrome partagé — première visite (sans consentement mémorisé)', () => {
  baseTest.use({ viewport: MOBILE });

  baseTest('pricing : les boutons du panneau cookies sont entiers au-dessus de la navigation basse', async ({ page }) => {
    await page.goto('/pricing');
    const nav = page.locator('[data-fq-bottomnav]');
    await expect(nav).toBeVisible();
    const navBox = await boite(page, nav);

    const banniere = page.locator('[data-cookie-banner]').filter({ hasText: 'Refuser' }).last();
    await expect(banniere).toBeVisible();
    for (const nom of ['Refuser', 'Accepter']) {
      const bouton = banniere.getByRole('button', { name: nom, exact: true });
      const box = await boite(page, bouton);
      expect(box.y + box.height, `bouton « ${nom} » entier au-dessus de la navigation basse`).toBeLessThanOrEqual(navBox.y);
    }
  });

  baseTest('fiche vol : les boutons du bloc par cœur sont entiers au-dessus de la navigation basse', async ({ page }) => {
    await page.goto('/infractions/vol');
    const nav = page.locator('[data-fq-bottomnav]');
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
    const nav = page.locator('[data-fq-bottomnav]');
    await expect(nav).toBeVisible();
    const navBox = await boite(page, nav);

    const sommaire = page.locator('nav[aria-label="Sommaire de la fiche"]');
    await expect(sommaire).toBeVisible();
    const premierChip = sommaire.locator('a').first();
    const box = await boite(page, premierChip);
    expect(box.y + box.height, 'premier chip du sommaire entier au-dessus de la navigation basse').toBeLessThanOrEqual(navBox.y);
  });
});
