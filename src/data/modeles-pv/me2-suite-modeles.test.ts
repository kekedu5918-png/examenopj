import { describe, expect, it } from 'vitest';

import { MODELES_PV } from '@/data/modeles-pv/index';
import { MODELES_ME2_SUITE } from '@/data/modeles-pv/me2-suite-index';
import { modelePVToPlainText } from '@/lib/modele-pv-plaintext';
import { PV_CATEGORIE_META, PV_CATEGORIES_ORDER } from '@/lib/pv-categories';
import type { PVCategorie } from '@/types/pv';

/**
 * Suite des modèles garde à vue / audition libre (version au 01/12/2025).
 *
 * Mapping modèle → situations couvertes de l’aide procédurale : les
 * variantes dérogatoires (criminalité organisée / stupéfiants /
 * terrorisme) sont paramétrées par phase avec mentions conditionnelles
 * « Si … : », donc on compte les situations, pas seulement les fichiers.
 * Total attendu : 15 modèles pour 30 situations (n° 4, 5, 9 à 30, 34,
 * 38, 41, 42, 45 et 47), qui complètent les 18 déjà publiés.
 */
const SITUATIONS: { id: string; numeros: number[] }[] = [
  { id: 'me2-suite-reprise-gav-majeur', numeros: [4] },
  { id: 'me2-suite-placement-notification-differee', numeros: [5] },
  // Placement dérogatoire : criminalité organisée, stupéfiants, passeur, terrorisme.
  { id: 'me2-suite-placement-derogatoire', numeros: [9, 15, 16, 23] },
  // Prolongation 24 h → 48 h, trois régimes.
  { id: 'me2-suite-prolongation-derogatoire', numeros: [10, 17, 24] },
  // 1re prolongation supplémentaire, trois régimes.
  { id: 'me2-suite-prolongation-supplementaire-1-derogatoire', numeros: [11, 18, 25] },
  // 2e prolongation supplémentaire, trois régimes.
  { id: 'me2-suite-prolongation-supplementaire-2-derogatoire', numeros: [12, 19, 26] },
  // Prolongation supplémentaire unique de 48 h, trois régimes.
  { id: 'me2-suite-prolongation-supplementaire-unique-derogatoire', numeros: [13, 20, 27] },
  // Exceptionnelles > 96 h : passeur « in corpore », terrorisme 1re et 2e.
  { id: 'me2-suite-prolongation-exceptionnelle-derogatoire', numeros: [21, 28, 29] },
  // Déroulement et fin, trois régimes.
  { id: 'me2-suite-deroulement-fin-derogatoire', numeros: [14, 22, 30] },
  { id: 'me2-suite-avis-tuteur-curateur-mandataire', numeros: [34] },
  { id: 'me2-suite-examen-medical-hyper-prolongation-passeur', numeros: [38] },
  // Audition libre contravention : majeur et mineur dans le même modèle.
  { id: 'me2-suite-notification-droits-audition-libre-contravention', numeros: [41] },
  { id: 'me2-suite-audition-libre-contravention', numeros: [42] },
  { id: 'me2-suite-avis-avocat-audition-libre', numeros: [45] },
  { id: 'me2-suite-convocation-audition-libre', numeros: [47] },
];

const CATEGORIES_VALIDES: PVCategorie[] = [
  'plainte',
  'constatation',
  'voisinage',
  'interpellation',
  'gav-placement',
  'gav-prolongation',
  'gav-fin',
  'gav-mineur',
  'avis-diligence',
  'audition-temoin',
  'audition-libre',
  'audition-suspect-gav',
  'confrontation',
  'perquisition',
  'scelle',
  'requisition',
  'rapport-synthese',
];

function texte(id: string): string {
  const m = MODELES_ME2_SUITE.find((x) => x.id === id);
  expect(m, `modèle ${id} introuvable`).toBeDefined();
  return modelePVToPlainText(m!);
}

describe('modèles garde à vue / audition libre — suite', () => {
  it('15 modèles couvrant les 30 situations restantes, sans trou ni doublon', () => {
    expect(MODELES_ME2_SUITE).toHaveLength(15);
    const numeros = SITUATIONS.flatMap((s) => s.numeros);
    expect(numeros).toHaveLength(30);
    expect(new Set(numeros).size).toBe(30);
    expect([...numeros].sort((a, b) => a - b)).toEqual([
      4, 5, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 34, 38, 41, 42, 45,
      47,
    ]);
    // Chaque situation du mapping correspond à un modèle, et réciproquement.
    expect(SITUATIONS.map((s) => s.id).sort()).toEqual(MODELES_ME2_SUITE.map((m) => m.id).sort());
    // La source de chaque modèle cite chacun de ses numéros de situation.
    for (const { id, numeros: nums } of SITUATIONS) {
      const m = MODELES_ME2_SUITE.find((x) => x.id === id)!;
      for (const n of nums) {
        expect(m.source, `${id} n° ${n}`).toContain(`n° ${n}`);
      }
    }
  });

  it('ids uniques, raccordés une seule fois au catalogue publié', () => {
    const ids = MODELES_ME2_SUITE.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(MODELES_PV.filter((m) => m.id === id), id).toHaveLength(1);
    }
  });

  it('catégories valides, premium, notes pédagogiques présentes', () => {
    for (const m of MODELES_ME2_SUITE) {
      expect(CATEGORIES_VALIDES, m.id).toContain(m.categorie);
      expect(PV_CATEGORIE_META[m.categorie], m.id).toBeDefined();
      expect(PV_CATEGORIES_ORDER, m.id).toContain(m.categorie);
      expect(m.isPremium, m.id).toBe(true);
      expect(m.fascicule, m.id).toBe('ME2');
      expect(m.corps.length, m.id).toBeGreaterThan(5);
      expect(m.notesPedagogiques?.length ?? 0, m.id).toBeGreaterThan(2);
      expect(m.cartouche.marginGauche.length, m.id).toBeGreaterThan(0);
    }
  });

  it('aucun code interne ni mention de fascicule dans titre et source affichés', () => {
    for (const m of MODELES_ME2_SUITE) {
      for (const champ of [m.titre, m.source]) {
        expect(champ, m.id).not.toMatch(/\bF\d{2}\b/);
        expect(champ, m.id).not.toMatch(/\bME\d\b/);
        expect(champ.toLowerCase(), m.id).not.toContain('fascicule');
      }
      expect(m.source, m.id).toContain('garde à vue');
    }
  });

  it('mentions conditionnelles « Si … : » dans chaque modèle paramétré', () => {
    for (const m of MODELES_ME2_SUITE) {
      const conditionnelles = m.corps.filter((b) => b.type === 'mention' && b.texte.includes('--- Si '));
      expect(conditionnelles.length, m.id).toBeGreaterThan(0);
    }
  });

  it('reprise et notification différée : imputation et dégrisement', () => {
    const reprise = texte('me2-suite-reprise-gav-majeur');
    expect(reprise).toContain('déjà été placé');
    expect(reprise).toContain('imputée');
    expect(reprise).toContain('durée exacte');
    const differee = texte('me2-suite-placement-notification-differee');
    expect(differee).toContain('complet état d’ivresse');
    expect(differee).toContain('sans que cette mesure lui soit notifiée');
    expect(differee).toContain('après dégrisement');
    expect(differee).toContain('procès-verbal distinct');
  });

  it('placement dérogatoire : durées, variantes passeur et terrorisme, reports', () => {
    const t = texte('me2-suite-placement-derogatoire');
    expect(t).toContain('706-88');
    expect(t).toContain('706-88-2'); // passeur
    expect(t).toContain('706-88-1'); // terrorisme
    expect(t).toContain('quarante-huit heures');
    expect(t).toContain('risque sérieux');
    expect(t).toContain('renouvelable une fois');
    expect(t).toContain('quarante-huitième');
    expect(t).toContain('soixante-douzième');
    expect(t).toContain('soixante-douze heures'); // plafond report avocat stup/terro
  });

  it('prolongations supplémentaires : nécessités, présentation, examen de droit', () => {
    for (const id of [
      'me2-suite-prolongation-supplementaire-1-derogatoire',
      'me2-suite-prolongation-supplementaire-2-derogatoire',
      'me2-suite-prolongation-supplementaire-unique-derogatoire',
    ]) {
      const t = texte(id);
      expect(t, id).toContain('nécessités de l’enquête');
      expect(t, id).toContain('juge des libertés et de la détention');
      expect(t, id).toContain('autorisation écrite');
    }
    expect(texte('me2-suite-prolongation-supplementaire-1-derogatoire')).toContain('va m’examiner sans délai');
    expect(texte('me2-suite-prolongation-supplementaire-2-derogatoire')).toContain('sans présentation préalable');
    const unique = texte('me2-suite-prolongation-supplementaire-unique-derogatoire');
    expect(unique).toContain('durée prévisible des investigations');
    expect(unique).toContain('soixante-douzième heure');
  });

  it('exceptionnelles : constat médical passeur, motif terrorisme, réitération 96 h', () => {
    const t = texte('me2-suite-prolongation-exceptionnelle-derogatoire');
    expect(t).toContain('706-88-2');
    expect(t).toContain('706-88-1');
    expect(t).toContain('présence de substances stupéfiantes dans son corps');
    expect(t).toContain('risque sérieux de l’imminence d’une action terroriste');
    expect(t).toContain('quatre-vingt-seizième heure');
    expect(t).toContain('réitérer');
  });

  it('fin dérogatoire : impossibilités après 48 h et information six mois', () => {
    const t = texte('me2-suite-deroulement-fin-derogatoire');
    expect(t).toContain('706-105');
    expect(t).toContain('six mois');
    expect(t).toContain('quarante-huit heures');
    expect(t).toContain('fouille intégrale');
  });

  it('avis tuteur et examen hyper-prolongation : six heures, double objet', () => {
    const tuteur = texte('me2-suite-avis-tuteur-curateur-mandataire');
    expect(tuteur).toContain('706-112-1');
    expect(tuteur).toContain('six heures');
    expect(tuteur).toContain('commis d’office');
    const examen = texte('me2-suite-examen-medical-hyper-prolongation-passeur');
    expect(examen).toContain('706-88-2');
    expect(examen).toContain('présence ou l’absence de substances stupéfiantes');
    expect(examen).toContain('aptitude au maintien en garde à vue');
    expect(examen).toContain('hospitalisé');
  });

  it('audition libre contravention : droits réduits, mineur, pas d’avocat', () => {
    for (const id of [
      'me2-suite-notification-droits-audition-libre-contravention',
      'me2-suite-audition-libre-contravention',
    ]) {
      const t = texte(id);
      expect(t, id).toContain('de mon plein gré');
      expect(t, id).toContain('quitter à tout moment les locaux');
      expect(t, id).toContain('me taire');
      expect(t, id).toContain('structure d’accès au droit');
      expect(t, id).toContain('L. 412-1'); // variante mineur
      expect(t, id).toContain('vie privée');
    }
  });

  it('avis avocat audition libre et convocation : 61-1, aide juridictionnelle, art. 78', () => {
    const avis = texte('me2-suite-avis-avocat-audition-libre');
    expect(avis).toContain('61-1');
    expect(avis).toContain('63-4-3');
    expect(avis).toContain('séances d’identification');
    const convocation = texte('me2-suite-convocation-audition-libre');
    expect(convocation).toContain('61-1');
    expect(convocation).toContain('sans garde à vue');
    expect(convocation).toContain('aide juridictionnelle');
    expect(convocation).toContain('article 78');
    expect(convocation).toContain('caractère obligatoire');
  });
});
