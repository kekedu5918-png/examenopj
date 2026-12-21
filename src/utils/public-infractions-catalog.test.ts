import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { toPublicInfractionsCatalog } from '@/utils/public-infractions-catalog';

/**
 * Verrouillage payload public : la forme sérialisée envoyée au navigateur
 * ne doit contenir aucun code interne de support, aucune source éditoriale
 * interne, aucun TODO.
 */
describe('payload public infractions', () => {
  it('ne contient ni code interne, ni source interne, ni TODO une fois sérialisé', () => {
    const raw = getInfractionsCatalog();
    const publicCatalog = toPublicInfractionsCatalog(enrichInfractionCatalog(raw), raw);
    expect(publicCatalog).toHaveLength(168);
    const serialized = JSON.stringify(publicCatalog);
    expect(serialized).not.toMatch(/fascicule/i);
    expect(serialized).not.toMatch(/\bF\d{2}\b/);
    expect(serialized).not.toMatch(/TODO|À COMPLÉTER|elementsSource|alsoInFascicules/);
    for (const item of publicCatalog) {
      expect(item.family).toBeTruthy();
      expect(item.recapParam).not.toMatch(/^f\d{2}/i);
      expect(item.peines && 'source' in item.peines).toBeFalsy();
    }
  });
});
