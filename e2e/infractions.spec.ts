import AxeBuilder from '@axe-core/playwright';

import { expect, test, waitForAnimationsSettled } from './fixtures';

async function expectNoSeriousA11yViolations(page: import('@playwright/test').Page, path: string) {
  await waitForAnimationsSettled(page);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious, `a11y ${path}: ${serious.map((v) => v.id).join(', ')}`).toEqual([]);
}

/** Entrée par défaut : hub 7 familles + cartes, sans paramètre de vue. */
async function gotoInfractions(page: import('@playwright/test').Page) {
  await page.goto('/infractions', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { name: 'Infractions', level: 1 })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('searchbox', { name: /Rechercher une infraction/i })).toBeVisible({ timeout: 30_000 });
}

test.describe('/infractions — contrôles uniques + cartes sommaires', () => {
  test.describe.configure({ mode: 'serial' });

  test('entrée : puces familles dans la zone de contrôles, cartes avec segments par cœur (direction A)', async ({ page }) => {
    await gotoInfractions(page);
    await expect(page.getByTestId('infraction-family-chip')).toHaveCount(8);
    const firstCard = page.getByTestId('infraction-card').first();
    await expect(firstCard).toBeVisible({ timeout: 30_000 });
    // Direction A « Par cœur d'abord » (2026-12-29) : la carte montre ce
    // que le candidat doit savoir — les segments matériel/moral
    // étiquetés — et un accès Par cœur par fiche. (Le contrat précédent
    // « sommaire sans contenu d'apprentissage » est volontairement
    // renversé par la direction validée.)
    await expect(firstCard.getByTestId('infraction-card-par-coeur')).toBeVisible();
    await expect(firstCard.getByText(/Matériel —/)).toBeVisible();
    await expect(firstCard.getByText(/Moral —/)).toBeVisible();
    const parCoeur = firstCard.getByTestId('infraction-card-par-coeur-link');
    await expect(parCoeur).toBeVisible();
    await expect(parCoeur).toHaveAttribute('href', /^\/infractions\?vue=mot-pour-mot&focus=[a-z0-9-]+$/);
    // La carte n'est plus elle-même un lien (le lien Par cœur ne peut
    // pas vivre dans un lien) : le lien fiche est étiré sur la carte.
    const ficheLink = firstCard.getByRole('link', { name: /Fiche complète/ });
    await expect(ficheLink).toHaveAttribute('href', /^\/infractions\/[a-z0-9-]+$/);
  });

  test('visiteur anonyme : aucun état de progression inventé (lot progression visible)', async ({ page }) => {
    await gotoInfractions(page);
    await expect(page.getByTestId('infraction-card').first()).toBeVisible({ timeout: 30_000 });
    // L'état de progression n'existe que pour un compte connecté avec
    // des données SM-2 réelles : en anonyme, ni puce d'état sur les
    // cartes, ni compteur d'ensemble — la liste reste celle d'avant.
    await expect(page.getByTestId('infraction-card-progression')).toHaveCount(0);
    await expect(page.getByTestId('infractions-progression-summary')).toHaveCount(0);
  });

  test('axe : pas de violation serious/critical', async ({ page }) => {
    await gotoInfractions(page);
    await expectNoSeriousA11yViolations(page, '/infractions');
  });

  test('reduced-motion : data-reduced-motion sur grille et cartes', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoInfractions(page);
    await expect(page.getByTestId('infractions-grid')).toHaveAttribute('data-reduced-motion', 'true', { timeout: 30_000 });
    await expect(page.getByTestId('infraction-card').first()).toHaveAttribute('data-reduced-motion', 'true', {
      timeout: 15_000,
    });
  });

  test('carte : un clic ouvre directement la fiche complète', async ({ page }) => {
    test.setTimeout(60_000);
    await gotoInfractions(page);
    const card = page.getByTestId('infraction-card').first();
    await card.scrollIntoViewIfNeeded();
    const href = await card.getByRole('link', { name: /Fiche complète/ }).getAttribute('href');
    // Clic sur la zone du titre (le lien fiche est étiré sur la carte ;
    // le bouton Par cœur, lui, est une zone distincte plus bas).
    await card.click({ position: { x: 40, y: 16 } });
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 15_000 });
  });

  test('fiche (direction A) : bloc par cœur en tête, peine repliée, Par cœur ciblé en 1 clic', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('/infractions/vol', { waitUntil: 'domcontentloaded' });
    const hero = page.getByTestId('fiche-par-coeur-hero');
    await expect(hero).toBeVisible({ timeout: 30_000 });
    await expect(hero).toContainText('À savoir par cœur');
    await expect(hero).toContainText('Élément matériel');
    await expect(hero).toContainText('Élément moral');
    await expect(hero).toContainText('LA SOUSTRACTION');
    // Le bloc entier tient dans le premier écran.
    const box = await hero.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    expect(viewport).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height);
    // Peines : bloc de référence replié par défaut, étiqueté « pas par cœur ».
    const details = page.locator('#peines details');
    await expect(details).toHaveCount(1);
    expect(await details.evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
    await expect(details.locator('summary')).toContainText('pas par cœur');
    // Le lien Par cœur du bloc ouvre le mode Par cœur avec le Vol épinglé en tête de file.
    await hero.getByRole('link', { name: 'Réviser en Par cœur' }).click();
    await expect(page).toHaveURL(/vue=mot-pour-mot&focus=vol/, { timeout: 15_000 });
    await expect(page.locator('main h3').first()).toContainText('Le vol', { timeout: 30_000 });
  });

  test('recherche : la liste cherchable couvre le catalogue (vol)', async ({ page }) => {
    await gotoInfractions(page);
    const search = page.getByRole('searchbox', { name: /Rechercher une infraction/i });
    await search.fill('vol');
    await expect(page.getByTestId('infraction-card').first()).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/affichée/).first()).toBeVisible();
  });
});
