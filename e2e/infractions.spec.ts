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

test.describe('/infractions — hub familles + cartes + panneau', () => {
  test.describe.configure({ mode: 'serial' });

  test('entrée : 7 bulles familles seulement, cartes essentiel visible sans clic', async ({ page }) => {
    await gotoInfractions(page);
    await expect(page.getByTestId('infraction-family-bubble')).toHaveCount(7);
    const firstCard = page.getByTestId('infraction-card').first();
    await expect(firstCard).toBeVisible({ timeout: 30_000 });
    await expect(firstCard.getByText(/Matériel ·/)).toBeVisible();
    await expect(firstCard.getByText(/Moral ·/)).toBeVisible();
    const fiche = firstCard.getByTestId('infraction-fiche-link');
    await expect(fiche).toHaveAttribute('href', /^\/infractions\/[a-z0-9-]+$/);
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

  test('panneau : ouverture carte, aria dialog/expanded, Échap, retour focus exact', async ({ page }) => {
    test.setTimeout(60_000);
    await gotoInfractions(page);
    const opener = page.getByTestId('infraction-card-open').first();
    await opener.scrollIntoViewIfNeeded();
    await opener.focus();
    await expect(opener).toHaveAttribute('aria-expanded', 'false');
    await opener.click();
    const panel = page.getByTestId('infraction-detail-panel');
    await expect(panel).toBeVisible({ timeout: 15_000 });
    await expect(panel).toHaveAttribute('role', 'dialog');
    await expect(panel).toHaveAttribute('aria-modal', 'true');
    await expect(opener).toHaveAttribute('aria-expanded', 'true');
    await expect(panel.getByText(/mot pour mot/).first()).toBeVisible();
    await expect(panel.getByTestId('infraction-sheet-fiche-link')).toHaveAttribute(
      'href',
      /^\/infractions\/[a-z0-9-]+$/,
    );
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden({ timeout: 15_000 });
    await expect(opener).toBeFocused();
    await expect(opener).toHaveAttribute('aria-expanded', 'false');
  });

  test('recherche : la liste cherchable couvre le catalogue (vol)', async ({ page }) => {
    await gotoInfractions(page);
    const search = page.getByRole('searchbox', { name: /Rechercher une infraction/i });
    await search.fill('vol');
    await expect(page.getByTestId('infraction-card').first()).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/affichée/).first()).toBeVisible();
  });
});
