import { describe, expect, it } from 'vitest';

import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';
import { buildInfractionSlugMap } from '@/utils/infraction-slug';
import {
  toPublicInfractionsCatalog,
  toPublicInfractionSummaryCatalog,
} from '@/utils/public-infractions-catalog';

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

/**
 * Carte résumée de la page liste `/infractions` (axe perf) : seuls les
 * champs utilisés par la liste, la recherche, les filtres et les cartes.
 * Le détail complet reste sur `/infractions/[slug]`.
 */
describe('catalogue résumé infractions (page liste)', () => {
  const raw = getInfractionsCatalog();
  const enriched = enrichInfractionCatalog(raw);
  const full = toPublicInfractionsCatalog(enriched, raw);
  const summary = toPublicInfractionSummaryCatalog(enriched, raw);

  it('couvre les 168 fiches, avec les mêmes slugs publics que la fiche', () => {
    expect(summary).toHaveLength(168);
    const slugMap = buildInfractionSlugMap(full);
    for (const item of summary) {
      expect(item.slug).toBe(slugMap.get(item.id));
      expect(item.slug).not.toMatch(/^[a-z]\d{2}/);
    }
  });

  it('ne contient aucun texte de détail (ni prose complète, ni aggravantes)', () => {
    const serialized = JSON.stringify(summary);
    // Clés de détail absentes (le mot peut exister dans un libellé candidat).
    expect(serialized).not.toMatch(/"(aggravantes|elementsValides|flashcardsCat)":/);
    for (const item of summary) {
      expect(item).not.toHaveProperty('materiel');
      expect(item).not.toHaveProperty('moral');
      expect(item).not.toHaveProperty('peines');
      expect(item).not.toHaveProperty('tentative');
      expect(item).not.toHaveProperty('complicite');
    }
  });

  it('conserve les champs affichés : segments mot pour mot, peine simple, repère', () => {
    for (const [i, item] of summary.entries()) {
      expect(item.motPourMot).toEqual(full[i]!.motPourMot);
      expect(item.peineSimple).toBe(full[i]!.peines?.peineSimple);
      expect(item.noteExamen).toBe(full[i]!.noteExamen);
      expect(item.infraction).toBe(full[i]!.infraction);
      expect(item.legal).toBe(full[i]!.legal);
      // Repli d'affichage présent seulement quand les segments manquent.
      if (item.motPourMot.materiel.length > 0) expect(item.materielExtrait).toBeUndefined();
      if (item.motPourMot.moral.length > 0) expect(item.moralExtrait).toBeUndefined();
    }
  });

  it('porte la ligne d’essentiel des cartes (étiquette + quoi tronqué)', () => {
    for (const item of summary) {
      const essentiel = INFRACTIONS_ESSENTIEL[item.id];
      expect(essentiel, `essentiel source manquant pour ${item.id}`).toBeTruthy();
      expect(item.essentiel?.etiquette).toBe(essentiel!.etiquettes?.[0] ?? 'Définition');
      expect(item.essentiel?.quoi.length).toBeLessThanOrEqual(160);
      expect(essentiel!.quoi.startsWith(item.essentiel!.quoi.replace(/…$/, ''))).toBe(true);
    }
  });

  it('reste sous le budget payload du catalogue complet sérialisé', () => {
    // Budget relevé de 0,50 à 0,56 le 2026-12-28 (finitions design) :
    // la ligne d'essentiel des cartes ajoute ~28 Ko mesurés (ratio
    // constaté 0,546) — un coût assumé et borné par ce plafond, pour
    // que /infractions apprenne quelque chose dès la liste. Le plafond
    // reste un garde-fou : toute nouvelle ligne devra le respecter.
    const ratio = JSON.stringify(summary).length / JSON.stringify(full).length;
    expect(ratio).toBeLessThan(0.56);
  });
});
