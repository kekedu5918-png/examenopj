import { describe, expect, it } from 'vitest';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { normalizeForSearch } from '@/utils/search-normalize';

/**
 * Verrouillage des corrections de fond issues de la relecture exhaustive
 * des 128 fiches non vérifiées (2026-12-21, lots A–E). Chaque assertion
 * correspond à une erreur prouvée sur Légifrance ; ne pas relâcher sans
 * revérifier le texte officiel.
 */
describe('corrections de fond — relecture fiches 2026-12-21', () => {
  const catalog = getInfractionsCatalog();
  const byName = (name: string) =>
    catalog.find((i) => normalizeForSearch(i.infraction).includes(normalizeForSearch(name)));

  it('222-20-1 : les aggravantes du conducteur de VTM existent (3 ans/45 000 € puis 5 ans/75 000 €)', () => {
    const item = byName('conducteur de vtm');
    expect(item?.peines?.aggravantes).toHaveLength(2);
    expect(item?.peines?.aggravantes[0].peine).toContain('45 000');
    expect(item?.peines?.aggravantes[1].peine).toContain('75 000');
  });

  it('223-1-1 : pas d’« intention de nuire gravement », élément finaliste présent', () => {
    const item = byName('mise en danger par la diffusion');
    expect(item?.moral).not.toContain('INTENTION DE NUIRE GRAVEMENT');
    expect(item?.materiel).toContain('RISQUE DIRECT');
  });

  it('312-12-1 : les circonstances constitutives figurent au matériel', () => {
    const item = byName('demande de fonds sous contrainte');
    expect(item?.materiel).toContain('VOIE PUBLIQUE');
    expect(item?.materiel).toContain('ANIMAL DANGEREUX');
  });

  it('322-3-1 : l’amende peut être « élevée jusqu’à » la moitié de la valeur, pas « ou »', () => {
    const item = byName('biens culturels');
    expect(item?.peines?.peineSimple).toContain('pouvant être élevée jusqu');
    expect(item?.peines?.peineSimple).not.toContain('ou la moitié');
  });

  it('322-6 al. 2 : l’aggravante forêt porte 15 ans ET 150 000 €', () => {
    const item = byName('destructions dangereuses — intentionnelle');
    const agg = item?.peines?.aggravantes.find((a) => a.peine.includes('réclusion'));
    expect(agg?.peine).toContain('150 000');
  });

  it('322-12 : seules les menaces de destruction dangereuses pour les personnes', () => {
    const item = byName('menaces de destruction sans condition');
    expect(item?.legal).toContain('dangereuses pour les personnes');
  });

  it('323-4 : le détail 323-3 al. 1 vaut 150 000 €, pas 100 000 €', () => {
    const item = byName('association de malfaiteurs en informatique');
    expect(item?.peines?.peineSimple).toContain("323-3 al. 1, 5 ans d'emprisonnement et 150 000 €");
  });

  it('L. 324-2 : la négligence suffit, pas de conscience exigée', () => {
    const item = byName('défaut d’assurance');
    expect(item?.moral).toContain('NÉGLIGENCE');
    expect(item?.moral).not.toContain('CONSCIENCE DE NE PAS ÊTRE ASSURÉ');
    expect(item?.materiel).toContain('MAINTIEN');
  });

  it('L. 236-1 : rodéo à jour de la loi du 18/08/2026 (2 ans/30 000 € ; réunion 3 ans/45 000 €)', () => {
    const item = byName('rodéo motorisé');
    expect(item?.peines?.peineSimple).toContain("2 ans d'emprisonnement et 30 000 €");
    expect(item?.peines?.aggravantes[0].peine).toContain("3 ans d'emprisonnement et 45 000 €");
    expect(item?.materiel).not.toContain('TRANQUILLITÉ PUBLIQUE');
  });

  it('432-11 : le trafic d’influence passif est au 2°, pas « al. 1 et 3 »', () => {
    const item = byName('trafic d’influence passif');
    expect(item?.legal).toContain('432-11, 2°');
    expect(item?.legal).not.toContain('al. 1 et 3');
  });

  it('441-5 : les aggravantes sont en emprisonnement, pas en réclusion', () => {
    const item = byName('délivrance indue');
    for (const a of item?.peines?.aggravantes ?? []) {
      expect(a.peine).toContain("7 ans d'emprisonnement");
      expect(a.peine).not.toContain('réclusion');
    }
  });

  it('450-1 : l’échelle 2025 distingue le crime préparé le plus grave (al. 2)', () => {
    const item = catalog.find((i) => normalizeForSearch(i.infraction).includes('association de malfaiteurs') && !normalizeForSearch(i.infraction).includes('informatique'));
    expect(item?.peines?.peineSimple).toContain('perpétuité');
    expect(item?.peines?.peineSimple).not.toContain('(crime) :');
  });

  it('222-39 : pas de période de sûreté sur la forme simple', () => {
    const item = byName('consommation personnelle');
    expect(item?.peines?.peineSimple).not.toContain('période de sûreté');
  });

  it('227-4-3 : débiteur au titre de l’ordonnance 515-9 et délai d’un mois', () => {
    const item = byName('défaut de notification de changement de domicile au créancier');
    expect(item?.materiel).toContain('515-9');
    expect(item?.materiel).toContain('UN MOIS');
    expect(item?.materiel).not.toContain('INSCRIPTION DU CRÉANCIER');
  });

  it('227-24 : fabriquer, transporter, diffuser ou faire commerce', () => {
    const item = byName('diffusion d’un message');
    expect(item?.materiel).toContain('FABRIQUER');
    expect(item?.materiel).toContain('FAIRE COMMERCE');
  });

  it('227-28-3 : offres/promesses du texte, pas les moyens de la complicité', () => {
    const item = byName('provocation à la pédopornographie');
    expect(item?.materiel).toContain('OFFRES, PROMESSES');
    expect(item?.materiel).toContain('NI COMMISE NI TENTÉE');
    expect(item?.materiel).not.toContain('DON D’INSTRUCTIONS');
  });

  it('L. 317-8 : la liste est celle de l’exception de faible dangerosité', () => {
    const item = byName('port ou le transport sans motif légitime d’armes');
    expect(item?.materiel).toContain('À L’EXCEPTION DE CEUX QUI PRÉSENTENT UNE FAIBLE DANGEROSITÉ');
  });

  it('222-33 : 9 circonstances (transport collectif inclus), but sexuel limité à la forme assimilée', () => {
    const item = byName('harcèlement sexuel');
    const agg = item?.peines?.aggravantes[0];
    expect(agg?.circonstance).toContain('1° à 9°');
    expect(agg?.circonstance).toContain('transport collectif');
    expect(item?.moral).toContain('FORME ASSIMILÉE');
    expect(item?.moral).not.toContain('VOLONTÉ POUR L');
  });

  it('222-19-2 : plus de références « al. 2 » / « al. 10 » pour les agressions par un chien', () => {
    for (const item of catalog) {
      for (const a of item.peines?.aggravantes ?? []) {
        expect(a.circonstance).not.toContain('222-19-2 al. 10');
        expect(a.circonstance).not.toContain('222-19-2 al. 2');
      }
    }
  });

  it('227-23 : le matériel couvre acquérir et consulter', () => {
    const item = byName('captation, la détention ou la diffusion');
    expect(item?.materiel).toContain('ACQUÉRIR');
    expect(item?.materiel).toContain('CONSULTER');
  });
});
