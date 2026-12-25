import { describe, expect, it } from 'vitest';

import { flashcardsData } from '@/data/flashcards-data';
import { INFRACTIONS_ESSENTIEL } from '@/data/infractions-essentiel';
import { CHAPTERS } from '@/data/lecons-chapters';
import { quizQuestionsF01P1 } from '@/data/quiz-questions-f01-p1';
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

  it('223-1-1 : aligné sur le fascicule F01 (chantier fidélité 1B, 2026-12-24)', () => {
    // Déverrouillage 1B : l'assertion précédente figeait un écart au fascicule
    // (moral « INTENTION DE NUIRE GRAVEMENT À AUTRUI » = titre F01, III ;
    // le segment finaliste « RISQUE DIRECT » n'est pas un titre matériel F01).
    // La règle de Kevin : le fascicule prime pour les éléments constitutifs.
    const item = byName('mise en danger par la diffusion');
    expect(item?.moral).toContain('INTENTION DE NUIRE GRAVEMENT');
    expect(item?.materiel).toContain('COMMISE PAR TOUTE PERSONNE');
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

  it('L. 324-2 : aligné sur le fascicule F03 (chantier fidélité 1B, 2026-12-24)', () => {
    // Déverrouillage 1B : l'assertion précédente figeait un écart au fascicule
    // (F03, III : « CONDUIRE VOLONTAIREMENT UN VÉHICULE TOUT EN SACHANT
    // QU'IL N'EST PAS ASSURE » ; F03, II : titres « LES VÉHICULES CONCERNÉS
    // PAR L’OBLIGATION DE S’ASSURER » / « UN DÉFAUT D’ASSURANCE »).
    const item = byName('défaut d’assurance');
    expect(item?.moral).toContain('CONDUIRE VOLONTAIREMENT UN VÉHICULE');
    expect(item?.moral).toContain('SACHANT');
    expect(item?.materiel).toContain('UN DÉFAUT D’ASSURANCE');
  });

  it('L. 236-1 : rodéo aligné sur le fascicule F03 (chantier fidélité 1B, 2026-12-24)', () => {
    // Déverrouillage 1B : les assertions précédentes figeaient la « loi
    // n° 2026-798 du 18/08/2026 », absente des documents de Kevin. Le tableau
    // V de F03 donne, en simple : 1 an / 15 000 € (L. 236-1/I) et, au II
    // (réunion) : 2 ans / 30 000 € ; le danger pour la sécurité des usagers
    // ou le trouble à la tranquillité publique est un titre matériel F03.
    const item = byName('rodéo motorisé');
    expect(item?.peines?.peineSimple).toContain("1 an d'emprisonnement et 15 000 €");
    expect(item?.peines?.aggravantes[0].peine).toContain("2 ans d'emprisonnement et 30 000 €");
    expect(item?.materiel).toContain('TRANQUILLITÉ PUBLIQUE');
  });

  it('L. 236-1 : la note « Piège » du rodéo est celle du programme (fascicule F03)', () => {
    const item = byName('rodéo motorisé');
    expect(item?.noteExamen).toContain('une seule manœuvre dangereuse ne suffit pas');
    expect(item?.noteExamen).not.toContain('2026-798');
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

  it('222-33 : 9 circonstances (transport collectif inclus) ; moral aligné sur le fascicule F01 (chantier fidélité 1B)', () => {
    // Déverrouillage 1B pour le seul élément moral : F01, III donne deux
    // titres — « CONSCIENCE DE L’AUTEUR DE SE LIVRER À UN ACTE DE
    // HARCÈLEMENT » et « VOLONTÉ POUR L’AUTEUR D’OBTENIR UN ACTE DE NATURE
    // SEXUELLE » — et non la formulation « forme assimilée » du site.
    // Les assertions sur les circonstances aggravantes (peines) sont inchangées.
    const item = byName('harcèlement sexuel');
    const agg = item?.peines?.aggravantes[0];
    expect(agg?.circonstance).toContain('1° à 9°');
    expect(agg?.circonstance).toContain('transport collectif');
    expect(item?.moral).toContain('CONSCIENCE DE L’AUTEUR DE SE LIVRER À UN ACTE DE HARCÈLEMENT');
    expect(item?.moral).toContain('VOLONTÉ POUR L’AUTEUR D’OBTENIR UN ACTE DE NATURE SEXUELLE');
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

  it('222-31 : tentative punissable des agressions sexuelles aggravées (flashcards alignées sur les peines)', () => {
    // Art. 222-31 C.P. : « La tentative des délits prévus par les articles
    // 222-27 à 222-30-1 est punie des mêmes peines. » (Légifrance, en vigueur
    // depuis le 06/08/2018) — couvre 222-29, 222-29-2, 222-29-3, 222-30-1.
    for (const base of ['fc-f01-ag-sex', 'fc-f01-ag-vuln', 'fc-f01-ag-mineur15', 'fc-f01-ag-inceste', 'fc-f01-subst-viol']) {
      const cards = flashcardsData.filter((c) => c.id.startsWith(base));
      expect(cards.length, base).toBeGreaterThan(0);
      for (const card of cards) expect(card.tentative, card.id).toBe('OUI');
    }
    for (const id of ['f01-p1-r35', 'f01-p1-r36', 'f01-p1-r37', 'f01-p1-r38']) {
      expect(catalog.find((i) => i.id === id)?.peines?.tentative, id).toBe(true);
    }
  });

  it('222-22/222-27 : le matériel de l’agression sexuelle autre que le viol exclut la pénétration', () => {
    const item = catalog.find((i) => i.id === 'f01-p1-r11');
    expect(item?.materiel).toContain("AUTRE QU'UNE PÉNÉTRATION");
    expect(item?.materiel).toContain('ABSENCE DE CONSENTEMENT');
    expect(item?.peines?.peineSimple).toContain('5 ans');
    expect(item?.peines?.tentative).toBe(true);
    const lecons = JSON.stringify(CHAPTERS);
    expect(lecons).not.toContain('Agression sexuelle = délit (7 ans)');
    expect(lecons).toContain('5 ans + 75k€');
  });

  it('R.624-1 / R.625-1 / 222-13 : échelle des violences ITT ≤ 8 j cohérente partout', () => {
    const item = catalog.find((i) => i.id === 'f01-p1-r7');
    expect(item?.legal).toContain('R.624-1');
    expect(item?.legal).toContain('R.625-1');
    expect(item?.legal).toContain('222-13');
    expect(item?.peines?.peineSimple).toContain('4e classe (sans ITT');
    expect(item?.peines?.peineSimple).toContain('5e classe (ITT ≤ 8 jours');
    expect(INFRACTIONS_ESSENTIEL['f01-p1-r7'].quoi).toContain('R.624-1');
    const card = flashcardsData.find((c) => c.id === 'fc-f01-viol-ittfaible-legal');
    expect(card?.legal).toContain('R.624-1');
    expect(card?.legal).toContain('R.625-1');
    const quiz = quizQuestionsF01P1.find((q) => q.id === 'f01p1-08');
    expect(quiz?.options[quiz.correctIndex]).toContain('R.624-1');
    expect(quiz?.options[quiz.correctIndex]).toContain('R.625-1');
    expect(quiz?.explication).toContain('4e classe');
    const lecons = JSON.stringify(CHAPTERS);
    expect(lecons).toContain('"Sans ITT (gifle)","R624-1 CP","Contravention 4e classe","750 € max"');
    expect(lecons).toContain('"ITT ≤ 8 jours","R625-1 CP","Contravention 5e classe","1 500 € max"');
  });
});
