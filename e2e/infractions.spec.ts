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

  test('entrée : puces familles dans la zone de contrôles, cartes sommaires sans contenu d’apprentissage', async ({ page }) => {
    await gotoInfractions(page);
    await expect(page.getByTestId('infraction-family-chip')).toHaveCount(8);
    const firstCard = page.getByTestId('infraction-card').first();
    await expect(firstCard).toBeVisible({ timeout: 30_000 });
    // Sommaire 2 lignes : aucun élément constitutif, piège ou peine visible.
    await expect(firstCard.getByText(/Matériel ·/)).toHaveCount(0);
    await expect(firstCard.getByText(/Moral ·/)).toHaveCount(0);
    // La carte entière est le lien vers la fiche.
    await expect(firstCard).toHaveAttribute('href', /^\/infractions\/[a-z0-9-]+$/);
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
    const href = await card.getAttribute('href');
    await card.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 15_000 });
  });

  test('recherche : la liste cherchable couvre le catalogue (vol)', async ({ page }) => {
    await gotoInfractions(page);
    const search = page.getByRole('searchbox', { name: /Rechercher une infraction/i });
    await search.fill('vol');
    await expect(page.getByTestId('infraction-card').first()).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/affichée/).first()).toBeVisible();
  });
});
