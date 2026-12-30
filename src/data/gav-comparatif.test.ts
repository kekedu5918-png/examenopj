import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { GAV_COMPARATIF_GAV_AL, GAV_SECTIONS } from './gav-audition-libre';

/**
 * Comparatif garde à vue / audition libre — critères complets sourcés
 * support officiel garde à vue et audition libre (version 01/12/2025) :
 * autorité, droits, enregistrement, mineurs, bascule, nullité, point de
 * départ. Accessible tôt dans la page, avant les modules de détail.
 */
describe('Comparatif garde à vue / audition libre', () => {
  it('couvre tous les critères attendus, cellules renseignées', () => {
    const criteres = GAV_COMPARATIF_GAV_AL.map((r) => r['Critère']);
    for (const attendu of [
      'Contrainte',
      'Décision et autorité',
      'Point de départ du délai',
      'Droits notifiés',
      'Avocat',
      'Enregistrement audiovisuel',
      'Mineurs',
      'Bascule',
      'Nullité et sanctions',
    ]) {
      expect(criteres, attendu).toContain(attendu);
    }
    for (const row of GAV_COMPARATIF_GAV_AL) {
      expect(row['Garde à vue'].length).toBeGreaterThan(10);
      expect(row['Audition libre'].length).toBeGreaterThan(10);
      expect(`${row['Garde à vue']} ${row['Audition libre']}`).not.toMatch(
        /fascicule|\bME[12]\b|\bp\. \d/i,
      );
    }
  });

  it('valeurs verrouillées : enregistrement, bascule, nullité avocat', () => {
    const byCritere = (c: string) => GAV_COMPARATIF_GAV_AL.find((r) => r['Critère'] === c)!;
    expect(byCritere('Enregistrement audiovisuel')['Garde à vue']).toContain('64-1');
    expect(byCritere('Enregistrement audiovisuel')['Garde à vue']).toContain('L. 413-12');
    expect(byCritere('Bascule')['Audition libre']).toContain('dès le début de l’audition');
    expect(byCritere('Nullité et sanctions')['Audition libre']).toContain('nullité de l’audition');
    expect(byCritere('Mineurs')['Audition libre']).toContain('même avant 13 ans');
    expect(byCritere('Point de départ du délai')['Garde à vue']).toContain('privation de liberté');
  });

  it('accessible tôt : comparatif avant le module placement, ancre au sommaire', () => {
    const page = fs.readFileSync(
      path.join(process.cwd(), 'src/app/fondamentaux/garde-a-vue-audition-libre/page.tsx'),
      'utf8',
    );
    // Lot « Synthèses au gabarit chapitres » : le sommaire vit dans la
    // donnée unique GAV_SECTIONS (data), dont la première entrée reste
    // le comparatif ; dans la page, la section comparatif est rendue
    // avant l'accordéon qui porte le module placement. L'invariant
    // testé (comparatif tôt + ancre au sommaire) est inchangé.
    expect(GAV_SECTIONS[0]).toEqual({
      id: 'comparatif',
      label: 'Comparer',
      titre: 'Le comparatif d’abord : garde à vue ou audition libre',
    });
    expect(page).toContain("id='comparatif'");
    expect(page.indexOf("id='comparatif'")).toBeLessThan(page.indexOf('<SyntheseAccordion'));
    // import + plein écran depuis la donnée unique ; le comparateur inline
    // (direction C, lot apprentissage actif) lit GAV_CRITERES, dérivé de la
    // même donnée et verrouillé par gav-comparateur.test.ts.
    expect(page.match(/GAV_COMPARATIF_GAV_AL/g)).toHaveLength(2);
    expect(page).toContain('comparatif-gav-audition-libre-plein-ecran');
    expect(page).toContain('<GavComparateur');
    expect(page).toContain('criteres={GAV_CRITERES}');
  });
});
