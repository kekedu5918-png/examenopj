import { describe, expect, it } from 'vitest';

import { COMPARATIF_CADRES } from './comparatif-cadres';
import {
  cellulesDifferentes,
  COMPARATIF_PERQUISITION,
  COMPARATIF_PERQUISITION_COLONNES,
  comparatifPerquisitionLignes,
} from './comparatifs-plein-ecran';

const INTERDIT = /fascicule|\bF\d{2}\b|\bME[12]\b|TODO/i;

describe('Comparatif perquisition horaires/nuit — donnée sourcée', () => {
  it('quatre colonnes, chaque critère renseigné pour les trois cadres, sans code interne', () => {
    expect([...COMPARATIF_PERQUISITION_COLONNES]).toEqual([
      'Critère',
      'Flagrance',
      'Préliminaire',
      'Commission rogatoire',
    ]);
    expect(COMPARATIF_PERQUISITION.length).toBeGreaterThanOrEqual(8);
    const criteres = new Set<string>();
    for (const row of COMPARATIF_PERQUISITION) {
      expect(criteres.has(row.critere)).toBe(false);
      criteres.add(row.critere);
      for (const cell of [row.flagrance, row.preliminaire, row.commissionRogatoire]) {
        expect(cell.length).toBeGreaterThan(10);
        expect(cell).not.toMatch(INTERDIT);
      }
    }
    expect(comparatifPerquisitionLignes()).toHaveLength(COMPARATIF_PERQUISITION.length);
    expect(comparatifPerquisitionLignes()[0]).toHaveLength(4);
  });

  it('heures légales identiques partout, nuit différenciée (59-1, 706-89/90/91, 706-28/35)', () => {
    const debut = COMPARATIF_PERQUISITION.find((r) => r.critere === 'Début des opérations');
    expect(debut).toBeTruthy();
    for (const cell of [debut!.flagrance, debut!.preliminaire, debut!.commissionRogatoire]) {
      expect(cell).toContain('6 h et 21 h');
      expect(cell).toContain('art. 59');
    }
    const droitCommun = COMPARATIF_PERQUISITION.find((r) =>
      r.critere.startsWith('Nuit en droit commun'),
    );
    expect(droitCommun!.flagrance).toContain('59-1');
    expect(droitCommun!.preliminaire).toContain('Aucune autorisation');
    expect(droitCommun!.preliminaire).not.toContain('59-1');
    const habitation = COMPARATIF_PERQUISITION.find((r) => r.critere.includes('— habitation'));
    expect(habitation!.flagrance).toContain('706-89');
    expect(habitation!.flagrance).toContain('habitation comprise');
    expect(habitation!.preliminaire).toContain('706-90');
    expect(habitation!.commissionRogatoire).toContain('706-91');
    expect(habitation!.commissionRogatoire).toContain('en urgence');
    const speciaux = COMPARATIF_PERQUISITION.find((r) => r.critere.startsWith('Régimes spéciaux'));
    expect(speciaux!.flagrance).toContain('706-28');
    expect(speciaux!.flagrance).toContain('706-35');
    // Cohérent avec la ligne nuit du comparatif triple des cadres.
    const nuitCadres = COMPARATIF_CADRES.find((r) => r.critere.startsWith('Horaires'));
    expect(nuitCadres!.flagrance).toContain('59-1');
    expect(nuitCadres!.preliminaire).toContain('706-90');
    expect(nuitCadres!.commissionRogatoire).toContain('706-91');
  });
});

describe('cellulesDifferentes — différences examen en gras', () => {
  it('ligne identique partout : rien en gras ; ligne différenciée : cellules en gras', () => {
    const diff = cellulesDifferentes([
      ['Début', '6 h – 21 h', '6 h – 21 h', '6 h – 21 h'],
      ['Direction', 'Procureur', 'Procureur', "Juge d'instruction"],
      ['Durée', '16 jours', '2 ans', 'Délai du juge'],
    ]);
    expect(diff[0]).toEqual([false, false, false, false]);
    expect(diff[1]).toEqual([false, true, true, true]);
    expect(diff[2]).toEqual([false, true, true, true]);
  });

  it('normalise casse, espaces et ponctuation finale', () => {
    const diff = cellulesDifferentes([['X', 'Oui.', ' oui ', 'OUI']]);
    expect(diff[0]).toEqual([false, false, false, false]);
  });

  it('perquisition : début non gras, nuit habitation gras', () => {
    const lignes = comparatifPerquisitionLignes();
    const diff = cellulesDifferentes(lignes);
    const iDebut = lignes.findIndex((l) => l[0] === 'Début des opérations');
    const iHabitation = lignes.findIndex((l) => l[0].includes('— habitation'));
    expect(diff[iDebut].slice(1)).toEqual([false, false, false]);
    expect(diff[iHabitation].slice(1)).toEqual([true, true, true]);
  });
});
