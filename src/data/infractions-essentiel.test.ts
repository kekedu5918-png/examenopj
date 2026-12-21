import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { COMPARATIF_CADRES } from '@/lib/fondamentaux/comparatif-cadres';
import { enrichInfractionCatalog } from '@/utils/enrich-infractions-catalog';

const catalog = enrichInfractionCatalog(getInfractionsCatalog());
const byId = new Map(catalog.map((item) => [item.id, item]));

function wordCount(essentiel: (typeof INFRACTIONS_ESSENTIEL)[string]): number {
  return [essentiel.quoi, essentiel.quand, essentiel.pouvoirs, essentiel.delai, essentiel.piege]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

describe('Essentiel 5 lignes des fiches infractions (lot audit-réel)', () => {
  it('couvre les 168 fiches infractions, sans clé orpheline', () => {
    expect(catalog.length).toBe(168);
    for (const item of catalog) {
      expect(INFRACTIONS_ESSENTIEL[item.id], `essentiel manquant pour ${item.id}`).toBeDefined();
    }
    for (const id of Object.keys(INFRACTIONS_ESSENTIEL)) {
      expect(byId.has(id), `clé orpheline ${id}`).toBe(true);
    }
    expect(Object.keys(INFRACTIONS_ESSENTIEL)).toHaveLength(168);
  });

  it('respecte le format : 5 étiquettes, lignes ≥ 20 caractères, 70-90 mots', () => {
    for (const [id, essentiel] of Object.entries(INFRACTIONS_ESSENTIEL)) {
      const etiquettes = essentiel.etiquettes ?? [];
      expect(etiquettes, `${id} : 5 étiquettes`).toHaveLength(5);
      for (const etiquette of etiquettes) {
        expect(etiquette.length, `${id} : étiquette « ${etiquette} »`).toBeGreaterThanOrEqual(2);
        expect(etiquette.length, `${id} : étiquette « ${etiquette} »`).toBeLessThanOrEqual(16);
      }
      for (const ligne of [essentiel.quoi, essentiel.quand, essentiel.pouvoirs, essentiel.delai, essentiel.piege]) {
        expect(ligne.length, `${id} : ligne trop courte`).toBeGreaterThanOrEqual(20);
        expect(ligne, `${id} : pas de markdown`).not.toMatch(/\*\*/);
      }
      const mots = wordCount(essentiel);
      expect(mots, `${id} : ${mots} mots`).toBeGreaterThanOrEqual(70);
      expect(mots, `${id} : ${mots} mots`).toBeLessThanOrEqual(90);
    }
  });

  it('ne présente un « Piège » que si la fiche en documente un', () => {
    for (const [id, essentiel] of Object.entries(INFRACTIONS_ESSENTIEL)) {
      const etiquette5 = (essentiel.etiquettes ?? [])[4];
      expect(['Piège', 'Repère'], `${id} : 5e étiquette`).toContain(etiquette5);
      const note = byId.get(id)?.noteExamen ?? '';
      const piegeDocumente = note.trimStart().toLowerCase().startsWith('piège');
      if (etiquette5 === 'Piège') {
        expect(piegeDocumente, `${id} : piège affiché sans piège documenté dans la fiche`).toBe(true);
      }
      if (piegeDocumente) {
        expect(etiquette5, `${id} : piège documenté non repris`).toBe('Piège');
      }
    }
  });
});

describe('Re-vérifications d’exactitude (lot audit-réel)', () => {
  it('flagrance : l’interdiction de s’éloigner (art. 61 CPP) n’a pas de plafond de 4 heures', () => {
    const ficheFlagrance = readFileSync(
      join(process.cwd(), 'content/cours/enquete-flagrance.md'),
      'utf-8',
    ).replace(/’/g, "'");
    expect(ficheFlagrance).not.toMatch(/s'éloigner (4 heures|quatre heures|4 h)/);
    expect(ficheFlagrance).toContain("jusqu'à la clôture des opérations");
    const comparatif = JSON.stringify(COMPARATIF_CADRES);
    expect(comparatif).not.toMatch(/s’éloigner (4 heures|quatre heures|4 h)/);
    expect(comparatif).toContain('jusqu’à la clôture des opérations');
  });

  it('non-assistance : l’art. 223-6 al. 2 prévoit et réprime, peine inchangée (5 ans / 75 000 €)', () => {
    const fiche = byId.get('f01-p2-a-r4');
    expect(fiche).toBeDefined();
    expect(fiche?.legal).toContain('prévoit et réprime');
    expect(fiche?.legal).toContain('mêmes peines');
    expect(fiche?.peines?.peineSimple).toContain('5 ans');
    expect(fiche?.peines?.peineSimple).toContain('75 000 €');
  });

  it('vol : les deux cumuls de l’art. 311-4 al. 14 sont distingués par phrase', () => {
    const vol = byId.get('f02-vol-r0');
    const circonstances = (vol?.peines?.aggravantes ?? []).map((a) => a.circonstance);
    expect(circonstances.some((c) => c.includes('al. 14, première phrase'))).toBe(true);
    expect(circonstances.some((c) => c.includes('al. 14, seconde phrase'))).toBe(true);
    expect(circonstances.some((c) => c.startsWith('Art. 311-4 al. 14 C.P. —'))).toBe(false);
  });
});
