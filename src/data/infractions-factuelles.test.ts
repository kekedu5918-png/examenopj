import { readFileSync } from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';

import { flashcardsF01P1 } from '@/data/flashcards-f01-p1';
import { flashcardsF01P1Supplement } from '@/data/flashcards-f01-p1-supplement';
import { flashcardsF03 } from '@/data/flashcards-f03';
import { flashcardsF04 } from '@/data/flashcards-f04';
import { flashcardsF05 } from '@/data/flashcards-f05';
import { flashcardsF06 } from '@/data/flashcards-f06';
import { flashcardsF07 } from '@/data/flashcards-f07';
import { recapSections } from '@/data/recapitulatif-data';

/**
 * Verrouillage factuel des infractions contre les fascicules SDCP
 * (version au 01/12/2025) et les tableaux d'infractions fournis.
 * Chaque bloc cite sa source : ne modifier une valeur qu'avec le PDF.
 */

function cours(slug: string): string {
  return readFileSync(path.join(process.cwd(), 'content/cours', `${slug}.md`), 'utf8');
}

function recapRow(fragment: string) {
  for (const section of recapSections) {
    const row = section.rows.find((r) => r.infraction.includes(fragment));
    if (row) return row;
  }
  throw new Error(`ligne récap introuvable : ${fragment}`);
}

describe('F03 — refus de se soumettre aux vérifications (L. 233-2)', () => {
  // F03 p.17-18 : vérifications véhicule/personne, exclusion alcool (L. 234-8)
  // et stupéfiants (L. 235-3) ; peine 3 mois / 3 750 €.
  it('récap : article, objet et exclusion alcool/stupéfiants', () => {
    const row = recapRow('refus de se soumettre aux vérifications');
    expect(row.infraction).not.toContain('alcool / stupéfiants');
    expect(row.legal).toContain('L. 233-2');
    expect(row.materiel).toContain('PERSONNE');
    expect(row.materiel).toContain('VÉHICULE');
    expect(row.materiel).toContain('EXCLUSION');
    expect(row.materiel).toContain('L. 234-8');
    expect(row.materiel).toContain('L. 235-3');
    // Chantier fidélité 1B (2026-12-24) : la peine (3 mois / 3 750 €) ne fait
    // pas partie de l'élément moral — F03, III donne le seul titre « REFUSER
    // VOLONTAIREMENT ET EN CONNAISSANCE DE CAUSE… ». La peine reste vérifiée
    // dans les données peines (fidelite-fascicules.test.ts, bloc 1B).
    expect(row.moral).toContain('REFUSER VOLONTAIREMENT');
    expect(row.moral).not.toContain('3 mois');
  });

  it('flashcard : même sens, pas de dépistage alcool/stupéfiants', () => {
    const cards = flashcardsF03.filter((c) => c.id.startsWith('fc-f03-refus-depist'));
    expect(cards).toHaveLength(2);
    const texte = cards
      .map((c) => `${c.nom} ${c.definitionCourte ?? ''} ${c.legal} ${c.materielMoralComplet ?? ''}`)
      .join('\n');
    expect(texte).toContain('L. 233-2');
    expect(texte).toContain('3 mois et 3 750 €');
    expect(texte).not.toContain('éthylomètre');
    expect(texte).not.toContain('prise de sang');
  });
});

describe('Peines — tableaux annexes et flashcards', () => {
  // F04 p.38 (outrage), p.42 (rébellion) ; F07 p.32 (222-54), p.34 (L. 317-8) ;
  // F05 p.26 (222-38), p.29 (222-39) ; F06 répression de chaque infraction ;
  // F04 p.59 (tentative du faux, 441-9).
  it('outrage et rébellion : valeurs du fascicule, anciennes valeurs absentes', () => {
    for (const slug of ['atteintes-autorite-corruption', 'atteintes-nation-terrorisme']) {
      const texte = cours(slug);
      expect(texte).toContain('7 500 € + TIG');
      expect(texte).toContain("1 an + 15 000 € s'il vise un dépositaire");
      expect(texte).not.toContain('2 ans si magistrats');
      expect(texte).not.toContain('Outrage magistrat = 2 ans');
    }
    // Corps ch. 42 réaligné : atteintes à l'autorité / nation (ex-infractions-numeriques).
    const num = cours('atteintes-autorite-corruption');
    expect(num).toContain('Rébellion 433-6/433-7 CP 2 ans + 30 000 €');
    expect(num).not.toContain('Rébellion 433-6 CP 1 an');
    const fc = flashcardsF04.filter((c) => c.id.startsWith('fc-f04-outrage') || c.id.startsWith('fc-f04-rebel'));
    const texte = fc.map((c) => c.legal).join('\n');
    expect(texte).toContain('7 500 € + TIG');
    expect(texte).toContain('2 ans / 30 000 €');
    expect(texte).toContain('10 ans / 150 000 €');
  });

  it('armes : port A/B 7 ans, C 2 ans, D listées 1 an', () => {
    const armes = cours('armes-materiel-guerre');
    expect(armes).toContain('7 ans + 100 000 €');
    expect(armes).toContain('2 ans + 30 000 €');
    expect(armes).toContain('1 an + 15 000 €');
    expect(armes).not.toContain('Port/transport sans motif C ou D (3 ans)');
    expect(cours('atteintes-nation-terrorisme')).not.toContain('222-54 CP 5 ans');
    expect(cours('entrainement-session-2026')).not.toContain('C ou D sans motif (L. 317-8 CSI): 3 ans');
    const texte = flashcardsF07.map((c) => c.legal).join('\n');
    expect(texte).toContain('7 ans / 100 000 €');
    expect(texte).toContain('2 ans / 30 000 €');
    expect(texte).toContain('1 an / 15 000 €');
  });

  it('stupéfiants : amendes blanchiment et cession aggravée', () => {
    // Corps stupéfiants ch. 38 réaligné : fiches stupéfiants (ex-atteintes-autorite-corruption).
    const texte = cours('stupefiants-trafic');
    expect(texte).toContain('222-38 al. 1 CP 10 ans + 750 000 €');
    expect(texte).toContain('222-39 al. 2 CP 10 ans + 75 000 €');
    expect(texte).not.toContain('222-38 CP 10 ans + 7,5 M €');
    expect(cours('stupefiants-trafic')).toContain('Peine: 10 ans + 75 000 €');
    expect(cours('stupefiants-trafic')).not.toContain('Peine: 10 ans + 100 000 €');
    // Chapitre 35 = usage seul, distinct du trafic (chapitre 36) : pas de tableau trafic.
    const usage = cours('stupefiants-usage');
    expect(usage).toContain('L. 3421-1');
    expect(usage).toContain('injonction thérapeutique');
    expect(usage).not.toContain('Direction/organisation réseau');
    expect(usage).not.toContain('passeur in corpore');
    const fc = flashcardsF05.map((c) => c.legal).join('\n');
    expect(fc).toContain('750 000 €');
    expect(fc).toContain('10 ans / 75 000 €');
  });

  it('mineurs : peines du tableau annexe alignées sur F06', () => {
    // Corps mineurs/famille ch. 40 réaligné : personne-morale-mineurs (ex-armes-materiel-guerre).
    const tableau = cours('personne-morale-mineurs');
    expect(tableau).toContain('227-4-2 CP 3 ans + 45 000 €');
    expect(tableau).toContain('227-8 CP 5 ans + 75 000 €');
    expect(tableau).not.toContain('227-8 CP al. 2');
    expect(tableau).toContain('227-19 al. 1 CP 1 an + 15 000 €');
    expect(tableau).toContain('227-21 al. 1 CP 5 ans + 150 000 €');
    expect(tableau).toContain('227-23 al. 4 CP 5 ans + 75 000 €');
    expect(tableau).toContain('227-25 CP 7 ans + 100 000 €');
    expect(tableau).toContain('227-27 CP 5 ans + 45 000 €');
    const pm = cours('personne-morale-mineurs');
    expect(pm).not.toContain('Atteinte sexuelle MDS 15 ans (10 ans');
    expect(pm).not.toContain('Consultation pédoporno = 2 ans');
    const fc = flashcardsF06.map((c) => c.legal).join('\n');
    expect(fc).toContain('7 ans / 100 000 €');
    expect(fc).toContain('5 ans / 45 000 €');
  });

  it('tentative du faux (441-1) : punissable', () => {
    const cards = flashcardsF04.filter((c) => c.id.startsWith('fc-f04-f441-1'));
    expect(cards).toHaveLength(2);
    for (const card of cards) expect(card.tentative).toBe('OUI');
  });
});

describe('F01 — articles des agressions sexuelles sur mineur et des violences avec arme', () => {
  // F01 p.110-112 : 222-29-1 (10 ans / 150 000 €) ; p.64-66 : 222-14-1,
  // bande organisée ou guet-apens, délit 10 ans / 150 000 € si ITT ≤ 8 j ;
  // p.61 : violences habituelles au sein du couple, 222-14 al. 6
  // (222-14-3 = violences psychologiques) — le fascicule tranche.
  it('récap : 222-29-1, 222-14-1 et 222-14 al. 6', () => {
    expect(recapRow('agressions sexuelles imposées à un mineur').legal).toContain('222-29-1');
    expect(recapRow('agressions sexuelles imposées à un mineur').legal).not.toContain('222-27 C.P. (');
    expect(recapRow('violences avec arme sur dépositaire').legal).toContain('222-14-1');
    expect(recapRow('violences habituelles sur conjoint').legal).toContain('222-14 al. 6');
    for (const section of recapSections) {
      for (const row of section.rows) expect(row.legal).not.toContain('222-14-4');
    }
  });

  it('flashcards : mêmes articles, peine et condition bande organisée / guet-apens', () => {
    const arme = flashcardsF01P1Supplement.filter((c) => c.id.startsWith('fc-f01-viol-arme-sp'));
    const texteArme = arme
      .map((c) => `${c.definitionCourte ?? ''} ${c.legal} ${c.materielMoralComplet ?? ''}`)
      .join('\n');
    expect(texteArme).toContain('222-14-1');
    expect(texteArme).toContain('10 ans / 150 000 €');
    expect(texteArme).toContain('bande organisée ou avec guet-apens');
    expect(texteArme).not.toContain('222-14-4');
    const couple = flashcardsF01P1.filter((c) => c.id.startsWith('fc-f01-viol-habituel'));
    expect(couple.map((c) => c.legal).join('\n')).toContain('222-14 al. 6');
  });
});

describe('F06 — soustraction d’un parent, privation, propositions, atteinte sexuelle', () => {
  // F06 p.26-28 (227-15), p.29-31 (227-17 : mineur sans condition d’âge,
  // père/mère à l’exclusion des autres ascendants), p.42-43 (227-22-1 :
  // propositions sexuelles, rencontre = aggravante al. 2),
  // p.54-56 (227-25 : écart d’au moins cinq ans exclu du champ).
  it('récap : âges, auteurs et éléments du fascicule', () => {
    const privation = recapRow('privation d’aliments');
    expect(privation.materiel).toContain('COMPROMISSION DE LA SANTÉ');
    expect(privation.materiel).toContain('ascendant, personne exerçant l’autorité parentale');
    expect(privation.moral).toContain('RISQUENT DE CAUSER UN DOMMAGE');
    expect(privation.materiel).not.toContain('MINEUR CAPABLE');

    const soustraction = recapRow('soustraction d’un parent');
    expect(soustraction.materiel).toContain('moins de 18 ans, sans condition d’âge');
    expect(soustraction.materiel).toContain('à l’exclusion des autres ascendants');
    expect(soustraction.materiel).toContain('SANS MOTIF LÉGITIME');
    expect(soustraction.materiel).not.toContain('MOINS DE 15 ANS');

    const propositions = recapRow('propositions sexuelles à un mineur');
    expect(propositions.materiel).toContain('PROPOSITIONS SEXUELLES EXPLICITES');
    expect(propositions.materiel).toContain('SUIVIES D’UNE RENCONTRE');
    expect(propositions.materiel).not.toContain('PROPOSITION DE RENCONTRE AYANT POUR OBJECTIF');

    const atteinte = recapRow('atteintes sexuelles sur mineur de quinze ans');
    // Chantier 1A (2026-12-24, audit VOLET1-FIDELITE A-14) : F06 ne compte que
    // trois titres matériels ; l'écart d'âge est un sous-point du corps de
    // « UN AUTEUR MAJEUR », sans renvois 222-23-1 / 222-29-2. L'ancien test
    // verrouillait l'écart (4e élément fabriqué).
    expect(atteinte.materiel).toContain('UNE ATTEINTE SEXUELLE');
    expect(atteinte.materiel).toContain('UN AUTEUR MAJEUR');
    expect(atteinte.materiel).toContain('UNE VICTIME MINEURE DE QUINZE ANS');
    expect(atteinte.materiel).toContain('différence d’âge est d’au moins cinq ans');
    expect(atteinte.materiel).not.toContain('ÉCART D’ÂGE INFÉRIEUR À CINQ ANS');
    expect(atteinte.materiel).not.toContain('222-29-2');
  });

  it('flashcards : mêmes corrections', () => {
    const texte = flashcardsF06
      .map((c) => `${c.nom} ${c.definitionCourte ?? ''} ${c.legal} ${c.materielMoralComplet ?? ''}`)
      .join('\n');
    expect(texte).toContain('moins de 18 ans, sans condition d’âge');
    expect(texte).not.toContain('enfant de moins de 15 ans confié');
    expect(texte).toContain('compromettre sa santé');
    expect(texte).not.toContain('intention homicide suivant qualification');
    expect(texte).toContain('suivies d’une rencontre');
    expect(texte).not.toContain('Proposer via internet une rencontre');
    expect(texte).toContain('écart d’âge inférieur à cinq ans');
  });
});

describe('F04 — concussion complète (432-10 al. 1 et 2)', () => {
  // F04 p.16-18 : perception indue (al. 1) ET exonération ou franchise
  // indue (al. 2) ; 5 ans / 500 000 €, tentative al. 3.
  it('récap et flashcard : les deux moitiés de l’infraction', () => {
    const row = recapRow('La concussion');
    expect(row.materiel).toContain('PERCEPTION INDUE (al. 1)');
    expect(row.materiel).toContain('EXONÉRATION OU FRANCHISE INDUE (al. 2)');
    expect(row.moral).toContain('ACCORDER VOLONTAIREMENT UNE EXONÉRATION');
    const texte = flashcardsF04
      .filter((c) => c.id.startsWith('fc-f04-432-10'))
      .map((c) => `${c.definitionCourte ?? ''} ${c.legal} ${c.materielMoralComplet ?? ''}`)
      .join('\n');
    expect(texte).toContain('exonération/franchise indue (al. 2)');
    expect(texte).toContain('5 ans / 500 000 €');
  });
});

export { cours, recapRow };
