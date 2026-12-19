import { describe, expect, it } from 'vitest';

import { getModelesByFasciculeCode, MODELES_PV } from '@/data/modeles-pv';
import { modelePVToPlainText } from '@/lib/modele-pv-plaintext';
import { PV_CATEGORIE_META,PV_CATEGORIES_ORDER } from '@/lib/pv-categories';

/**
 * 18 modèles ME2 prioritaires (inventaire ME2, version au 01/12/2025).
 * Le n° 39 est l'audition GAV historique (fascicule F11) enrichie de
 * l'interprète : il est compté via sa source ME2, sans changer son
 * rattachement F11.
 */
const ME2_ATTENDUS: { numero: number; id: string; page: number }[] = [
  { numero: 1, id: 'me2-01-placement-gav-majeur', page: 95 },
  { numero: 2, id: 'me2-02-prolongation-gav-majeur', page: 104 },
  { numero: 3, id: 'me2-03-deroulement-fin-gav-majeur', page: 109 },
  { numero: 6, id: 'me2-06-retenue-mineur-10-13', page: 121 },
  { numero: 7, id: 'me2-07-gav-mineur-13-16', page: 133 },
  { numero: 8, id: 'me2-08-gav-mineur-16-18', page: 149 },
  { numero: 31, id: 'me2-31-avis-magistrat', page: 230 },
  { numero: 32, id: 'me2-32-avis-tiers-employeur-consulaire', page: 234 },
  { numero: 33, id: 'me2-33-avis-representant-legal', page: 236 },
  { numero: 35, id: 'me2-35-avis-avocat', page: 240 },
  { numero: 36, id: 'me2-36-arrivee-avocat-consultation-entretien', page: 242 },
  { numero: 37, id: 'me2-37-examen-medical', page: 244 },
  { numero: 39, id: 'audition-suspect-gav', page: 249 },
  { numero: 40, id: 'me2-40-confrontation', page: 253 },
  { numero: 43, id: 'me2-43-notification-droits-audition-libre-mineur', page: 269 },
  { numero: 44, id: 'me2-44-notification-droits-audition-libre-majeur', page: 275 },
  { numero: 46, id: 'me2-46-audition-libre', page: 283 },
  { numero: 48, id: 'me2-48-notification-droits-faits-distincts', page: 289 },
];

function texte(id: string): string {
  const m = MODELES_PV.find((x) => x.id === id);
  expect(m, `modèle ${id} introuvable`).toBeDefined();
  return modelePVToPlainText(m!);
}

describe('modèles ME2 prioritaires', () => {
  it('couvre les 18 modèles attendus, source ME2 avec page', () => {
    expect(ME2_ATTENDUS).toHaveLength(18);
    for (const { numero, id, page } of ME2_ATTENDUS) {
      const m = MODELES_PV.find((x) => x.id === id);
      expect(m, `n° ${numero} (${id})`).toBeDefined();
      expect(m!.source).toContain('garde à vue');
      expect(m!.source).toContain(`modèle n° ${numero}`);
      expect(m!.source).toContain(`p. ${page}`);
      expect(m!.isPremium).toBe(true);
      expect(m!.corps.length).toBeGreaterThan(5);
      expect(m!.notesPedagogiques?.length ?? 0).toBeGreaterThan(2);
    }
  });

  it('32 modèles garde à vue / audition libre (18 prioritaires + 15 suite paramétrés, 48 situations) + audition n° 39 rattachée à F11', () => {
    const me2 = getModelesByFasciculeCode('ME2');
    expect(me2).toHaveLength(32);
    const audition = MODELES_PV.find((m) => m.id === 'audition-suspect-gav');
    expect(audition!.fascicule).toBe('F11');
    expect(audition!.source).toContain('garde à vue et audition libre');
  });

  it('ids uniques dans tout le catalogue', () => {
    const ids = MODELES_PV.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('catégories valides et présentes dans meta + ordre', () => {
    for (const m of MODELES_PV) {
      expect(PV_CATEGORIE_META[m.categorie], m.id).toBeDefined();
      expect(PV_CATEGORIES_ORDER).toContain(m.categorie);
    }
    for (const c of [
      'gav-placement',
      'gav-prolongation',
      'gav-fin',
      'gav-mineur',
      'avis-diligence',
      'audition-libre',
    ] as const) {
      expect(PV_CATEGORIE_META[c]).toBeDefined();
      expect(PV_CATEGORIES_ORDER).toContain(c);
      expect(
        MODELES_PV.some((m) => m.categorie === c),
        c
      ).toBe(true);
    }
    expect(new Set(PV_CATEGORIES_ORDER).size).toBe(PV_CATEGORIES_ORDER.length);
    expect(Object.keys(PV_CATEGORIE_META).sort()).toEqual([...PV_CATEGORIES_ORDER].sort());
  });

  it('mentions conditionnelles encodées « Si … : »', () => {
    const conditionnelles = MODELES_PV.filter((m) =>
      m.corps.some((b) => b.type === 'mention' && b.texte.includes('--- Si '))
    );
    expect(conditionnelles.length).toBeGreaterThanOrEqual(15);
  });

  it('placement majeur : seuils, délais et droits clés', () => {
    const t = texte('me2-01-placement-gav-majeur');
    expect(t).toContain('vingt-quatre heures');
    expect(t).toContain('supérieure ou égale à un an');
    expect(t).toContain('inférieure à un an');
    expect(t).toContain('62-2');
    expect(t).toContain('me taire');
    expect(t).toContain('803-6');
    expect(t).toContain('trois heures'); // avis tiers + appel médecin
    expect(t).toContain('six heures'); // majeur protégé
    expect(t).toContain('deux heures'); // carence avocat
    expect(t).toContain('trente minutes'); // communication tiers
  });

  it('prolongation et fin majeur : autorisation écrite, récapitulatif, 77-2', () => {
    const prolong = texte('me2-02-prolongation-gav-majeur');
    expect(prolong).toContain('autorisation écrite de prolongation');
    expect(prolong).toContain('observations');
    expect(prolong).toContain('vidéotransmission');
    const fin = texte('me2-03-deroulement-fin-gav-majeur');
    expect(fin).toContain('mis fin à cette mesure');
    expect(fin).toContain('au repos');
    expect(fin).toContain("s'alimenter");
    expect(fin).toContain('fouille intégrale');
    expect(fin).toContain('77-2');
    expect(fin).toContain("d'un an");
  });

  it('mineurs : seuils 10-13 / 13-16 / 16-18 et avocat obligatoire', () => {
    const retenue = texte('me2-06-retenue-mineur-10-13');
    expect(retenue).toContain("au moins cinq ans d'emprisonnement");
    expect(retenue).toContain('douze heures');
    expect(retenue).toContain('accord préalable');
    expect(retenue).toContain('dois être assisté');
    const gav1316 = texte('me2-07-gav-mineur-13-16');
    expect(gav1316).toContain('cinq ans');
    expect(gav1316).toContain('désigné dès le début de la mesure par le magistrat');
    const gav1618 = texte('me2-08-gav-mineur-16-18');
    expect(gav1618).toContain('supérieure ou égale à un an');
    expect(gav1618).toContain('représentants légaux');
    for (const t of [retenue, gav1316, gav1618]) {
      expect(t).toContain('vie privée');
      expect(t).toContain('séparément des gardés à vue majeurs');
      expect(t).toContain('bâtonnier');
    }
  });

  it('avis et diligences : délais sans délai / 2 h / 3 h et autorités', () => {
    expect(texte('me2-31-avis-magistrat')).toContain('dès le début de la mesure');
    expect(texte('me2-32-avis-tiers-employeur-consulaire')).toContain('trois heures');
    expect(texte('me2-33-avis-representant-legal')).toContain('R. 413-2');
    const avisAvocat = texte('me2-35-avis-avocat');
    expect(avisAvocat).toContain('sans délai');
    expect(avisAvocat).toContain('deux heures');
    expect(avisAvocat).toContain('bâtonnier');
    const arrivee = texte('me2-36-arrivee-avocat-consultation-entretien');
    expect(arrivee).toContain('entretien confidentiel');
    expect(arrivee).toContain('63-4-1');
    const medical = texte('me2-37-examen-medical');
    expect(medical).toContain('aptitude au maintien en garde à vue');
    expect(medical).toContain('63-3');
  });

  it('audition n° 39 enrichie : interprète, serment, listes, lecture traduite', () => {
    const t = texte('audition-suspect-gav');
    expect(t).toContain('interprète');
    expect(t).toContain('serment');
    expect(t).toContain('honneur et conscience');
    expect(t).toContain('R. 141-1 du CESEDA');
    expect(t).toContain('télécommunication');
    expect(t).toContain('quarante-huit heures');
    // Structure F11 d'origine préservée.
    expect(t).toContain('SUR SON IDENTITÉ');
    expect(t).toContain('observations écrites');
  });

  it('confrontation : déclarations non concordantes, questions des avocats', () => {
    const t = texte('me2-40-confrontation');
    expect(t).toContain('non concordantes');
    expect(t).toContain("qu'à l'issue de la confrontation");
    expect(t).toContain('63-4-5');
  });

  it('audition libre : absence de contrainte, quitter les locaux, avocat', () => {
    for (const id of [
      'me2-43-notification-droits-audition-libre-mineur',
      'me2-44-notification-droits-audition-libre-majeur',
    ]) {
      const t = texte(id);
      expect(t).toContain('de mon plein gré');
      expect(t).toContain('quitter à tout moment les locaux');
      expect(t).toContain('61-1');
      expect(t).toContain('me taire');
    }
    expect(texte('me2-43-notification-droits-audition-libre-mineur')).toContain('dois être assisté');
    expect(texte('me2-44-notification-droits-audition-libre-majeur')).toContain('706-112-2');
    const audition = texte('me2-46-audition-libre');
    expect(audition).toContain('article préliminaire');
    expect(audition).toContain('hors la présence de mon avocat');
  });

  it('faits distincts art. 65 : nouvelle notification, avis magistrat et avocat', () => {
    const t = texte('me2-48-notification-droits-faits-distincts');
    expect(t).toContain('article 65');
    expect(t).toContain('procédure distincte');
    expect(t).toContain('61-1 1°, 3° et 4°');
    expect(t).toContain('trente minutes');
    expect(t).toContain('deux heures');
  });
});
