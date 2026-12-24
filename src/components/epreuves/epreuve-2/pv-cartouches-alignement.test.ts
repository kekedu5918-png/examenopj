import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { AUDITION_EXTRA_CARTOUCHES } from '@/data/cartouches-data';

import { PV_CARTOUCHE_COUNT_BY_TAB, PV_CARTOUCHE_TOTAL, type PVTabValue } from './pv-cartouches-section';

const read = (rel: string) => readFileSync(join(process.cwd(), rel), 'utf8');

const sectionSrc = read('src/components/epreuves/epreuve-2/pv-cartouches-section.tsx');
const panelsSrc = read('src/components/epreuves/epreuve-2/pv-cartouches-panels-extra.tsx');

/** Extrait le bloc JSX d'un cartouche (de son AccBlock au AccBlock suivant). */
function cartoucheBlock(src: string, id: string): string {
  const start = src.indexOf(`id='${id}'`);
  expect(start, `cartouche ${id} introuvable`).toBeGreaterThanOrEqual(0);
  const next = src.indexOf("<AccBlock id='", start + 1);
  const mapEnd = src.indexOf('.map((c)', start + 1);
  const ends = [next, mapEnd].filter((n) => n > start);
  return src.slice(start, ends.length ? Math.min(...ends) : src.length);
}

describe('alignement cartouches — document officiel (lot 2026-12-23)', () => {
  it('pv-3 : le droit à l’avocat figure dans les droits notifiés du placement en GAV majeur, entre autorités consulaires et médecin', () => {
    const pv3 = cartoucheBlock(sectionSrc, 'pv-3');
    const avocat = pv3.indexOf("{ m: 'Avocat' }");
    const consulaires = pv3.indexOf('autorités consulaires');
    const medecin = pv3.indexOf("{ m: 'Médecin' }");
    expect(consulaires).toBeGreaterThanOrEqual(0);
    expect(avocat).toBeGreaterThan(consulaires);
    expect(medecin).toBeGreaterThan(avocat);
  });

  it('pv-8 : faits distincts majeur complété (Q1, date/lieu, majeur protégé, recueil des demandes, art. 65)', () => {
    const pv8 = cartoucheBlock(sectionSrc, 'pv-8');
    expect(pv8).toContain('Infraction : Q1');
    expect(pv8).toContain("Date et lieu présumés de l'infraction");
    expect(pv8).toContain('(art. 65)');
    expect(pv8).toContain('Si majeur protégé');
    expect(pv8).toContain('Avis à tuteur / curateur / mandataire spécial obligatoire');
    expect(pv8).toContain('PVRecueilDemandes');
  });

  it('pv-9 : faits distincts mineur aligné (responsable légal obligatoire, accompagnement, vie privée, recueil, art. 65)', () => {
    const pv9 = cartoucheBlock(sectionSrc, 'pv-9');
    expect(pv9).toContain('(art. 65)');
    expect(pv9).toContain('Avis responsable légal');
    expect(pv9).toContain('accompagnement / information / remplacement');
    expect(pv9).toContain('Droit au respect de la vie privée');
    expect(pv9).toContain('PVRecueilDemandes');
  });

  it('pv-4 : retenue 10-13 — droits du document réintégrés', () => {
    const pv4 = cartoucheBlock(sectionSrc, 'pv-4');
    expect(pv4).toContain('Avis personne de son choix / employeur / autorités consulaires');
    expect(pv4).toContain('accompagnement / information / remplacement');
    expect(pv4).toContain('liberté de religion ou de conviction');
  });

  it('pv-18, pv-19, pv-23, pv-24 : contenu du document au lieu des renvois', () => {
    const pv18 = cartoucheBlock(panelsSrc, 'pv-18');
    expect(pv18).toContain('Informé de son droit à demander un examen médical');
    expect(pv18).not.toContain('Mêmes éléments que pour 10-16 ans');

    const pv19 = cartoucheBlock(panelsSrc, 'pv-19');
    expect(pv19).toContain("L'autorité consulaire peut désigner un avocat et/ou demander un examen médical");
    expect(pv19).toContain('PVRecueilDemandes');

    const pv23 = cartoucheBlock(panelsSrc, 'pv-23');
    expect(pv23).toContain('désigner un avocat et à demander un examen médical');
    expect(pv23).toContain('PVRecueilDemandes');

    const pv24 = cartoucheBlock(panelsSrc, 'pv-24');
    expect(pv24).toContain('Le tiers peut désigner un avocat et/ou demander un examen médical');
    expect(pv24).toContain('PVRecueilDemandes');
  });

  it('pv-21 / pv-22 : avis à avocat aligné (nature et date présumée, Q1 commis le … à …, demande d’assistance, recueil)', () => {
    for (const id of ['pv-21', 'pv-22']) {
      const block = cartoucheBlock(panelsSrc, id);
      expect(block, id).toContain("Information sur la nature et la date présumée de l'infraction");
      expect(block, id).toContain('→ Q1 commis le … à …');
      expect(block, id).toContain("Demande d'assistance pour Prénom NOM");
      expect(block, id).toContain('PVRecueilDemandes');
    }
  });

  it('mentions ponctuelles : pv-32, pv-35, pv-37, pv-51, pv-55, pv-57', () => {
    const pv32 = cartoucheBlock(panelsSrc, 'pv-32');
    expect(pv32).toContain('Avis parquet');
    expect(pv32).toContain('Avis hiérarchie');

    const pv35 = cartoucheBlock(panelsSrc, 'pv-35');
    expect(pv35).toContain("Interpellation de l'individu sur la propriété de l'objet");

    const pv37 = cartoucheBlock(panelsSrc, 'pv-37');
    expect(pv37).toContain('assentiment manuscrit préalable ou autorisation JLD (en préliminaire)');
    expect(pv37).toContain('objet utile à l’enquête');

    const pv51 = cartoucheBlock(panelsSrc, 'pv-51');
    expect(pv51).toContain('Convocation du témoin Prénom NOM');
    expect(pv51).toContain('Vidéoprotection :');

    const pv55 = cartoucheBlock(panelsSrc, 'pv-55');
    expect(pv55).toContain('Avis parquet');
    expect(pv55).toContain('Accord pour extraits aux fins d’inhumation');

    const pv57 = cartoucheBlock(panelsSrc, 'pv-57');
    expect(pv57).toContain("rapport de déroulement de l'(ou des) audition(s)");
  });

  it('pv-1 / pv-42 : refus d’assistance avocat par la victime ; pv-1 sans « Information des organes », qualification avec commis le/à, copie acquittée', () => {
    const pv1 = cartoucheBlock(sectionSrc, 'pv-1');
    expect(pv1).not.toContain('Information des organes');
    expect(pv1).toContain('commis le (date) à (lieu)');
    expect(pv1).toContain('copie acquittée');
    expect(pv1).toContain('Je ne souhaite pas être assisté d’un avocat pour cette procédure');

    const pv42 = cartoucheBlock(panelsSrc, 'pv-42');
    expect(pv42).toContain('Je ne souhaite pas être assisté d’un avocat pour cette procédure');
  });

  it('pv-2 qualification + date + lieu ; pv-29 MEC alcoolisé ; pv-34 vidéoprotection obligatoire explicite', () => {
    const pv2 = cartoucheBlock(sectionSrc, 'pv-2');
    expect(pv2).toContain("Qualification de l'infraction");
    expect(pv2).toContain('commis le (date) à (lieu)');

    const pv29 = cartoucheBlock(panelsSrc, 'pv-29');
    expect(pv29).toContain('MEC alcoolisé');

    const pv34 = cartoucheBlock(panelsSrc, 'pv-34');
    expect(pv34).toContain('Vidéoprotection : obligatoire');
  });

  it('pv-10 : ni « Obligatoire » accolé à l’avocat/médecin du majeur, ni géolocalisation ; pv-14 : personne de son choix', () => {
    const pv10 = cartoucheBlock(sectionSrc, 'pv-10');
    expect(pv10).not.toContain('Obligatoire');
    expect(pv10).not.toContain('géolocalisation');

    const pv14 = cartoucheBlock(sectionSrc, 'pv-14');
    expect(pv14).toContain('1) Avis personne de son choix / employeur / autorités consulaires');
    expect(pv14).not.toContain('Avis au représentant légal');
  });

  it('doublon de titre résolu : pv-aud-d différencié de pv-23', () => {
    const audD = AUDITION_EXTRA_CARTOUCHES.find((c) => c.id === 'pv-aud-d');
    expect(audD).toBeDefined();
    expect(audD!.titre).toContain('audition libre');
    const pv23 = cartoucheBlock(panelsSrc, 'pv-23');
    expect(pv23).toContain("titre='Avis Tuteur / Curateur / Mandataire spécial'");
  });

  it('panneau Premium Bravo : 36 actes', () => {
    const bravo = read('src/components/entrainement/ArticulationModelesPremium.tsx');
    expect(bravo).toContain('BRAVO (36 actes)');
    expect(bravo).toContain('Structure type (36 actes)');
    expect(bravo).not.toContain('35 actes');
  });
});

describe('badges « N PV » — cohérence avec les cartouches réellement rendus', () => {
  const idsIn = (src: string) => [...src.matchAll(/<AccBlock\s+id='(pv-[a-z0-9-]+)'/g)].map((m) => m[1]);

  function renderedCounts(): Record<PVTabValue, number> {
    // Onglets définis dans pv-cartouches-section.tsx : saisines, gav, prolongation.
    const tabSlice = (from: string, to?: string) => {
      const start = sectionSrc.indexOf(from);
      const end = to ? sectionSrc.indexOf(to, start) : sectionSrc.length;
      return sectionSrc.slice(start, end);
    };
    // Panneaux définis dans pv-cartouches-panels-extra.tsx.
    const panelSlice = (from: string, to?: string) => {
      const start = panelsSrc.indexOf(from);
      const end = to ? panelsSrc.indexOf(to, start) : panelsSrc.length;
      return panelsSrc.slice(start, end);
    };
    return {
      saisines: idsIn(tabSlice('saisines: (', 'gav: (')).length,
      gav: idsIn(tabSlice('gav: (', 'prolongation: (')).length,
      prolongation: idsIn(tabSlice('prolongation: (', 'avis: (')).length,
      avis: idsIn(panelSlice('PanelAvisObligatoires', 'PanelInterpellations')).length,
      interpellations: idsIn(panelSlice('PanelInterpellations', 'PanelConstatationsTransport')).length,
      constatations: idsIn(panelSlice('PanelConstatationsTransport', 'PanelFouillesPerquisitions')).length,
      fouilles: idsIn(panelSlice('PanelFouillesPerquisitions', 'PanelAuditionsConfrontations')).length,
      auditions:
        idsIn(panelSlice('PanelAuditionsConfrontations', 'PanelPvTechniques')).length +
        AUDITION_EXTRA_CARTOUCHES.length,
      techniques: idsIn(panelSlice('PanelPvTechniques', 'PanelDiversCloture')).length,
      divers: idsIn(panelSlice('PanelDiversCloture')).length,
    };
  }

  it('chaque badge correspond au nombre de cartouches rendus par onglet', () => {
    expect(renderedCounts()).toEqual(PV_CARTOUCHE_COUNT_BY_TAB);
  });

  it('le total des cartouches rendus est de 66', () => {
    expect(PV_CARTOUCHE_TOTAL).toBe(66);
    expect(Object.values(renderedCounts()).reduce((a, b) => a + b, 0)).toBe(66);
  });

  it('la page épreuve 2 calcule ses badges depuis PV_CARTOUCHE_COUNT_BY_TAB', () => {
    const sections = read('src/components/epreuves/epreuve-2/epreuve-2-sections.tsx');
    expect(sections).toContain('PV_CARTOUCHE_COUNT_BY_TAB[c.lock]');
    expect(sections).not.toMatch(/badge: '\d+ PV'/);
  });
});
