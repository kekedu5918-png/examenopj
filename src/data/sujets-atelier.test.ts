import { describe, expect, it } from 'vitest';

import { MODELES_PV } from '@/data/modeles-pv';
import { SUJETS_RAPPORT_SYNTHESE } from '@/data/sujets-rapport-synthese';
import { SUJETS_REDACTION_PV } from '@/data/sujets-redaction-pv';

const CODE_INTERNE = /\bF(?:0[1-9]|1[0-5])\b|\bME[12]\b|fascicule/i;

describe('atelier PV / rapport — sujets et corrigés annotés', () => {
  it('15 sujets PV et 6 sujets rapport, ids uniques', () => {
    expect(SUJETS_REDACTION_PV).toHaveLength(15);
    expect(SUJETS_RAPPORT_SYNTHESE).toHaveLength(6);
    const ids = [...SUJETS_REDACTION_PV, ...SUJETS_RAPPORT_SYNTHESE].map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('chaque sujet a un corrigé annoté complet (plan, mentions, pièges, articulation)', () => {
    for (const sujet of [...SUJETS_REDACTION_PV, ...SUJETS_RAPPORT_SYNTHESE]) {
      const corrige = sujet.corrigeAnnote;
      expect(corrige, sujet.id).toBeDefined();
      expect(corrige!.plan.length, sujet.id).toBeGreaterThanOrEqual(4);
      expect(corrige!.mentionsCles.length, sujet.id).toBeGreaterThanOrEqual(3);
      expect(corrige!.pieges.length, sujet.id).toBeGreaterThanOrEqual(2);
      expect(corrige!.articulation.length, sujet.id).toBeGreaterThanOrEqual(4);
    }
  });

  it('niveaux de difficulté couverts dans l’atelier PV', () => {
    const parNiveau = (niveau: string) => SUJETS_REDACTION_PV.filter((s) => s.difficulte === niveau).length;
    expect(parNiveau('debutant')).toBeGreaterThanOrEqual(3);
    expect(parNiveau('intermediaire')).toBeGreaterThanOrEqual(5);
    expect(parNiveau('avance')).toBeGreaterThanOrEqual(4);
  });

  it('les modèles de référence des sujets PV existent parmi les 40 modèles', () => {
    expect(MODELES_PV).toHaveLength(40);
    const modeleIds = new Set(MODELES_PV.map((m) => m.id));
    for (const sujet of SUJETS_REDACTION_PV) {
      if (sujet.modeleReference) {
        expect(modeleIds.has(sujet.modeleReference), sujet.id).toBe(true);
      }
    }
  });

  it('aucun code interne visible dans les textes servis aux candidats', () => {
    for (const sujet of SUJETS_REDACTION_PV) {
      const servi = [sujet.titre, sujet.miseEnSituation, ...sujet.elementsObligatoires].join('\n');
      expect(servi, sujet.id).not.toMatch(CODE_INTERNE);
    }
    for (const sujet of SUJETS_RAPPORT_SYNTHESE) {
      const servi = [
        sujet.titre,
        sujet.contexte,
        ...sujet.structureAttendue,
        ...sujet.pieces.map((p) => `${p.type}\n${p.contenu}`),
      ].join('\n');
      expect(servi, sujet.id).not.toMatch(CODE_INTERNE);
    }
  });

  it('tous les sujets restent Premium', () => {
    for (const sujet of [...SUJETS_REDACTION_PV, ...SUJETS_RAPPORT_SYNTHESE]) {
      expect(sujet.isPremium, sujet.id).toBe(true);
    }
  });
});
