/**
 * Synthèse — Circonstances aggravantes.
 * Source unique : support officiel « La sanction », version au 01/12/2025,
 * partie « Les circonstances aggravantes » (p. 33-82).
 * Les 27 circonstances traitées par le cours sont listées en référence
 * filtrable (AGGRAVANTES_27) ; le champ d'application complet de chacune
 * n'est pas reproduit. Rien n'est extrapolé : les lacunes sont signalées
 * dans `limites`.
 */

import type { SyntheseTheme } from './syntheses-types';

export type AggravanteCategorie = 'Préparation' | 'Moyen' | 'Auteur' | 'Victime' | 'Conséquence' | 'Lieu';

export const AGGRAVANTES_CATEGORIES: AggravanteCategorie[] = [
  'Préparation',
  'Moyen',
  'Auteur',
  'Victime',
  'Conséquence',
  'Lieu',
];

export type Aggravante = {
  nom: string;
  /** Article de définition générale, ou exemples de textes spéciaux. */
  article: string;
  categorie: AggravanteCategorie;
  /** Nature (réelle/personnelle) et extension aux participants. */
  effet: string;
};

const REELLE =
  'Réelle : s’étend à tous les auteurs, coauteurs et complices ; peine aggravée selon le texte qui la prévoit.';
const PERSONNELLE = 'Personnelle : ne s’étend pas aux coauteurs ; peine aggravée selon le texte qui la prévoit.';

/**
 * Les 27 circonstances traitées par le cours, dans son ordre.
 * Les 10 premières sont définies aux articles 132-71 à 132-80 du code
 * pénal ; les 17 suivantes n'ont pas d'article de définition générale :
 * `article` donne alors des exemples de textes spéciaux cités par le cours.
 */
export const AGGRAVANTES_27: Aggravante[] = [
  { nom: 'Bande organisée', article: 'Art. 132-71 CP', categorie: 'Préparation', effet: REELLE },
  { nom: 'Guet-apens', article: 'Art. 132-71-1 CP', categorie: 'Préparation', effet: REELLE },
  {
    nom: 'Préméditation',
    article: 'Art. 132-72 CP',
    categorie: 'Préparation',
    effet:
      'Nature discutée : la jurisprudence la qualifie tantôt de réelle, tantôt de personnelle ; peine aggravée selon le texte qui la prévoit.',
  },
  { nom: 'Effraction', article: 'Art. 132-73 CP', categorie: 'Moyen', effet: REELLE },
  { nom: 'Escalade', article: 'Art. 132-74 CP', categorie: 'Moyen', effet: REELLE },
  { nom: 'Port ou usage d’une arme', article: 'Art. 132-75 CP', categorie: 'Moyen', effet: REELLE },
  {
    nom: 'Caractère raciste',
    article: 'Art. 132-76 CP',
    categorie: 'Auteur',
    effet:
      'Réelle : s’étend à tous les participants ; aggravation générale du maximum de la peine privative de liberté (échelle de l’article).',
  },
  {
    nom: 'Caractère homophobe ou sexiste',
    article: 'Art. 132-77 CP',
    categorie: 'Auteur',
    effet:
      'Réelle : s’étend à tous les participants ; aggravation générale (homophobie, sexisme, transphobie) selon l’échelle de l’article.',
  },
  { nom: 'Utilisation d’un moyen de cryptologie', article: 'Art. 132-79 CP', categorie: 'Moyen', effet: REELLE },
  {
    nom: 'Qualité de conjoint, concubin ou partenaire de PACS de la victime',
    article: 'Art. 132-80 CP',
    categorie: 'Auteur',
    effet: PERSONNELLE,
  },
  {
    nom: 'Incapacité totale de travail (ITT)',
    article: 'Textes spéciaux (ex. art. 222-11 à 222-14-1 CP, violences)',
    categorie: 'Conséquence',
    effet: REELLE,
  },
  {
    nom: 'Mutilation ou infirmité permanente',
    article: 'Textes spéciaux (ex. art. 222-5, 222-9 CP)',
    categorie: 'Conséquence',
    effet: REELLE,
  },
  {
    nom: 'Mort sans intention de la donner',
    article: 'Textes spéciaux (ex. art. 222-6, 222-7 CP)',
    categorie: 'Conséquence',
    effet: REELLE,
  },
  {
    nom: 'Minorité de quinze ans de la victime',
    article: 'Textes spéciaux (ex. art. 221-4, 1°, 222-3, 1° CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Particulière vulnérabilité de la victime',
    article: 'Textes spéciaux (ex. art. 221-4, 3°, 222-3, 2° CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Victime se livrant à la prostitution',
    article: 'Textes spéciaux (ex. art. 222-3, 5° quater, 222-24, 13° CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Victime dépositaire de l’autorité publique',
    article: 'Textes spéciaux (ex. art. 221-4, 4°, 222-3, 4° CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Victime parente d’un dépositaire de l’autorité publique',
    article: 'Textes spéciaux (ex. art. 221-4, 4° ter, 222-3, 4° ter CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Victime chargée d’une mission de service public',
    article: 'Textes spéciaux (ex. art. 221-4, 4° bis, 222-3, 4° bis CP)',
    categorie: 'Victime',
    effet: REELLE,
  },
  {
    nom: 'Victime témoin, victime ou partie civile',
    article: 'Textes spéciaux (ex. art. 221-4, 5°, 222-3, 5° CP)',
    categorie: 'Victime',
    effet:
      'Personnelle : dépend de l’intention et du but poursuivi (empêcher de dénoncer, porter plainte ou déposer, ou se venger) ; peine aggravée selon le texte qui la prévoit.',
  },
  {
    nom: 'Victime ascendante de l’auteur',
    article: 'Textes spéciaux (ex. art. 221-4, 2°, 222-3, 3° CP)',
    categorie: 'Victime',
    effet:
      'Personnelle : résulte de la filiation entre l’auteur et la victime ; peine aggravée selon le texte qui la prévoit.',
  },
  {
    nom: 'Auteur dépositaire de l’autorité publique ou chargé d’une mission de service public',
    article: 'Textes spéciaux (ex. art. 222-3, 7°, 311-4, 2° CP)',
    categorie: 'Auteur',
    effet: PERSONNELLE,
  },
  {
    nom: 'Auteur ascendant de la victime ou ayant autorité sur elle',
    article: 'Textes spéciaux (ex. art. 222-24, 4°, 222-28, 2° CP)',
    categorie: 'Auteur',
    effet: PERSONNELLE,
  },
  {
    nom: 'Auteur abusant de son autorité',
    article: 'Textes spéciaux (ex. art. 222-24, 5°, 222-28, 3° CP)',
    categorie: 'Auteur',
    effet: PERSONNELLE,
  },
  {
    nom: 'Utilisation d’un réseau de communication électronique',
    article: 'Textes spéciaux (ex. art. 222-24, 8°, 222-28, 6° CP)',
    categorie: 'Moyen',
    effet: REELLE,
  },
  {
    nom: 'Établissement d’enseignement ou d’éducation, locaux de l’administration',
    article: 'Textes spéciaux (ex. art. 222-12 et 222-13, 11°, 311-4, 11° CP)',
    categorie: 'Lieu',
    effet: REELLE,
  },
  {
    nom: 'Auteur en état d’ivresse manifeste ou sous l’emprise manifeste de stupéfiants',
    article: 'Textes spéciaux (ex. art. 221-4, 11°, 222-24, 12° CP)',
    categorie: 'Auteur',
    effet: REELLE,
  },
];

export const CIRCONSTANCES_AGGRAVANTES: SyntheseTheme = {
  slug: 'circonstances-aggravantes',
  titre: 'Circonstances aggravantes : la grille des 27',
  description:
    'Référence à consulter et à filtrer, pas une liste à apprendre par cœur : les 27 circonstances traitées par le cours, leur article, leur catégorie et leur effet sur les participants. Le champ d’application infraction par infraction se vérifie dans le texte spécial.',
  source: 'Support officiel — La sanction, version au 01/12/2025',
  stats: [
    { valeur: '27', label: 'Circonstances traitées par le cours' },
    { valeur: '132-71 → 132-80', label: 'Définitions générales du code pénal (10 premières)' },
    { valeur: '2 natures', label: 'Réelle ou personnelle : l’extension aux complices en dépend' },
    { valeur: '8 jours / 3 mois', label: 'Paliers de durée de l’ITT selon l’infraction' },
  ],
  sections: [
    {
      id: 'notion-effet-peine',
      titre: 'Notion et effet sur la peine',
      essentiel:
        'Une circonstance n’est aggravante que si la loi le décide expressément, pour les infractions qu’elle énumère : elle relève la peine encourue et peut changer la nature de l’infraction.',
      points: [
        'Énumération limitative : les circonstances sont dites spéciales, elles ne s’appliquent qu’aux auteurs des infractions pour lesquelles la loi les prévoit, qui fixe pour chaque cas l’aggravation encourue.',
        'Un même fait ne peut pas être à la fois élément constitutif d’une infraction et circonstance aggravante d’une autre ; en revanche, une même circonstance peut aggraver des infractions distinctes.',
        'Le cours traite les définitions générales des articles 132-71 à 132-80 du code pénal, plus les circonstances communes à plusieurs infractions et d’application fréquente : 27 au total.',
        'Réelle : attachée à la matérialité du fait, elle existe pour tous les participants (auteurs, coauteurs, complices). C’est le cas de la plupart des 27, dont la bande organisée, l’effraction, l’arme ou la vulnérabilité de la victime.',
        'Personnelle : liée à la personnalité, à la qualité ou à la fonction de l’auteur, elle n’augmente que sa culpabilité et ne s’étend pas aux coauteurs (conjoint/concubin/partenaire de PACS, auteur dépositaire, ascendant ou abusant de son autorité, victime ascendante, témoin/victime/partie civile).',
        'Nuance du cours : les circonstances personnelles liées à la qualité ou à la fonction de l’auteur principal sont applicables au complice (emprunt de criminalité) ; seule la circonstance purement personnelle, comme la récidive, ne s’étend ni au coauteur ni au complice.',
        'Cas discuté : la préméditation (art. 132-72 CP) est qualifiée tantôt de réelle, tantôt de personnelle par une jurisprudence parfois contradictoire.',
        'Définitions à ne pas confondre : bande organisée (groupement ou entente en vue de préparer une infraction, faits matériels à l’appui) ≠ association de malfaiteurs, infraction autonome ; guet-apens (attendre une personne dans un lieu déterminé) ≠ embuscade, infraction autonome. Bande organisée et guet-apens sont des formes particulières de préméditation.',
        'Arme (art. 132-75 CP) : arme par nature (objet conçu pour tuer ou blesser) et cas assimilés — arme par destination, objet factice créant une confusion, animal utilisé pour tuer, blesser ou menacer.',
      ],
      tableau: {
        colonnes: ['Nature', 'Critère', 'Extension', 'Exemples dans les 27'],
        lignes: [
          [
            'Réelle',
            'Matérialité du fait poursuivi',
            'Auteurs, coauteurs et complices',
            'Bande organisée, effraction, arme, minorité de 15 ans, ITT, mort',
          ],
          [
            'Personnelle',
            'Personnalité, qualité ou fonction de l’auteur',
            'Pas d’extension aux coauteurs ; complice visé si liée à la qualité de l’auteur principal',
            'Conjoint de la victime, auteur dépositaire, auteur ascendant',
          ],
          [
            'Mixte (doctrine)',
            'Qualité de l’auteur et criminalité de l’acte',
            'Assimilée aux réelles par la jurisprudence',
            'Catégorie doctrinale, pas une troisième nature légale',
          ],
        ],
      },
      pieges: [
        'Ne jamais déduire une aggravation par analogie : sans texte qui la prévoit pour l’infraction poursuivie, la circonstance est inopérante.',
        'Le caractère raciste (132-76) et le caractère homophobe ou sexiste (132-77) sont des aggravations générales, mais inapplicables quand le mobile discriminatoire est déjà l’élément constitutif (discriminations, provocations/diffamations/injures discriminatoires, violences de l’art. 222-13 CP…).',
        'ITT ≠ arrêt de travail : elle mesure l’incapacité totale dans la vie courante, peut concerner un enfant ou un retraité, et se prouve par certificats ou expertises.',
      ],
    },
    {
      id: 'lecture-grille',
      titre: 'Lire la grille des 27',
      essentiel:
        'Filtrer par catégorie (préparation, moyen, auteur, victime, conséquence, lieu), puis vérifier deux choses : l’article de définition quand il existe, et le texte spécial qui prévoit l’aggravation pour l’infraction en cause.',
      points: [
        'Préparation (3) : bande organisée, guet-apens, préméditation — les trois définitions générales ouvrent la série (132-71, 132-71-1, 132-72 CP).',
        'Moyen (5) : effraction, escalade, port ou usage d’une arme, cryptologie, réseau de communication électronique. Effraction et escalade supposent toutes deux de pénétrer illicitement dans un lieu clos ; fausses clefs ou clefs indûment obtenues sont assimilées à l’effraction.',
        'Auteur (7) : mobile raciste, mobile homophobe ou sexiste, lien conjugal avec la victime, qualité de dépositaire ou de chargé d’une mission de service public, ascendant ou autorité sur la victime, abus d’autorité, ivresse ou emprise de stupéfiants.',
        'Victime (8) : minorité de 15 ans (âge au moment des faits, calculé d’heure à heure, âge apparent indifférent), particulière vulnérabilité (causes limitatives, état préexistant, apparent ou connu de l’auteur), prostitution (y compris occasionnelle, dans l’exercice de l’activité), dépositaire, parente d’un dépositaire, chargée d’une mission de service public, témoin/victime/partie civile, ascendante de l’auteur.',
        'Conséquence (3) : ITT (paliers ≤ 8 jours, > 8 jours, ≤ 3 mois, > 3 mois selon l’infraction), mutilation ou infirmité permanente (atteinte irréversible, physique ou mentale), mort sans intention de la donner (lien de cause à effet exigé, état préexistant de la victime indifférent).',
        'Lieu (1) : établissement d’enseignement ou d’éducation ou locaux de l’administration, y compris aux abords lors des entrées et sorties selon les textes.',
        'Pour les 17 dernières, il n’y a pas d’article de définition générale : la grille donne des exemples de textes spéciaux cités par le cours, pas le champ d’application complet.',
        'Aggravations générales 132-76 et 132-77 : le maximum de la peine privative de liberté est relevé selon une échelle fixe (tableau ci-dessous pour le caractère raciste ; le cours renvoie à la même logique pour le caractère homophobe ou sexiste).',
      ],
      tableau: {
        colonnes: ['Peine privative de liberté encourue', 'Maximum relevé (art. 132-76 CP)'],
        lignes: [
          ['30 ans de réclusion criminelle', 'Réclusion criminelle à perpétuité'],
          ['20 ans de réclusion criminelle', '30 ans de réclusion criminelle'],
          ['15 ans de réclusion criminelle', '20 ans de réclusion criminelle'],
          ['10 ans d’emprisonnement', '15 ans de réclusion criminelle'],
          ['7 ans d’emprisonnement', '10 ans d’emprisonnement'],
          ['5 ans d’emprisonnement', '7 ans d’emprisonnement'],
          ['3 ans d’emprisonnement au plus', 'Le double'],
        ],
      },
      pieges: [
        'La grille ne donne pas la peine aggravée infraction par infraction : elle se lit dans le texte spécial (par exemple 221-4, 222-3, 222-24 CP), pas dans l’article de définition.',
        'Victime dépositaire ou chargée d’une mission de service public : l’infraction doit être en rapport avec la fonction, et la qualité doit être apparente ou connue de l’auteur.',
        'Conjoint, concubin ou partenaire de PACS : la circonstance vaut même sans cohabitation, quel que soit le sexe des intéressés.',
      ],
    },
  ],
  autotest: [
    {
      id: 'agg-01',
      question: 'Combien de circonstances aggravantes le cours traite-t-il, et comment se répartissent-elles ?',
      reponse:
        '27 : les 10 définies aux articles 132-71 à 132-80 CP, plus 17 circonstances communes à plusieurs infractions, prévues par des textes spéciaux.',
      source: 'Support officiel — La sanction, circonstances aggravantes',
    },
    {
      id: 'agg-02',
      question: 'Une circonstance réelle s’étend-elle au complice ? Et une circonstance purement personnelle ?',
      reponse:
        'Réelle : oui, à tous les auteurs, coauteurs et complices. Purement personnelle (ex. récidive) : non, ni au coauteur ni au complice. Liée à la qualité de l’auteur principal, elle s’applique en revanche au complice.',
      source: 'Support officiel — La sanction, circonstances personnelles et réelles',
    },
    {
      id: 'agg-03',
      question: 'Quels articles définissent la bande organisée, le guet-apens et la préméditation ?',
      reponse: 'Bande organisée : 132-71 CP. Guet-apens : 132-71-1 CP. Préméditation : 132-72 CP.',
      source: 'Art. 132-71, 132-71-1 et 132-72 CP — Support officiel, La sanction',
    },
    {
      id: 'agg-04',
      question: 'Bande organisée et association de malfaiteurs : quelle différence ?',
      reponse:
        'L’association de malfaiteurs (450-1 CP) est une infraction autonome, caractérisée dès les actes préparatoires ; la bande organisée est une circonstance aggravante qui se pose après commission ou tentative de certaines infractions.',
      source: 'Art. 132-71 et 450-1 CP — Support officiel, La sanction',
    },
    {
      id: 'agg-05',
      question: 'Quels sont les paliers de durée de l’ITT pris en compte ?',
      reponse:
        'Inférieure ou égale à 8 jours, supérieure à 8 jours, inférieure ou égale à 3 mois, supérieure à 3 mois, selon l’infraction aggravée.',
      source: 'Support officiel — La sanction, incapacité totale de travail',
    },
    {
      id: 'agg-06',
      question: 'À quel âge la minorité de la victime est-elle aggravante, et comment se calcule-t-il ?',
      reponse:
        'Moins de 15 ans accomplis. Âge de la victime au moment des faits, calculé d’heure à heure ; l’âge apparent est indifférent.',
      source: 'Support officiel — La sanction, minorité de quinze ans',
    },
    {
      id: 'agg-07',
      question: 'Infraction punie de 5 ans d’emprisonnement, caractère raciste retenu : quel maximum ?',
      reponse:
        '7 ans d’emprisonnement, selon l’échelle de l’article 132-76 CP. À 3 ans au plus, le maximum est doublé.',
      source: 'Art. 132-76 CP — Support officiel, La sanction',
    },
    {
      id: 'agg-08',
      question: 'La qualité de conjoint de la victime est-elle réelle ou personnelle ? S’étend-elle aux coauteurs ?',
      reponse:
        'Personnelle (art. 132-80 CP) : ses effets ne s’étendent pas aux coauteurs. Elle vaut même sans cohabitation.',
      source: 'Art. 132-80 CP — Support officiel, La sanction',
    },
    {
      id: 'agg-09',
      question: 'Quelles sont les conditions de la particulière vulnérabilité de la victime ?',
      reponse:
        'Causes limitatives, état préexistant aux faits (pas leur conséquence), et faiblesse apparente ou connue de l’auteur.',
      source: 'Support officiel — La sanction, particulière vulnérabilité',
    },
    {
      id: 'agg-10',
      question: 'Un objet factice peut-il fonder la circonstance d’arme ?',
      reponse:
        'Oui : est assimilé à une arme l’objet présentant une ressemblance de nature à créer une confusion, utilisé ou destiné à menacer de tuer ou de blesser (132-75, al. 3 CP). Sont aussi assimilés l’arme par destination et l’animal.',
      source: 'Art. 132-75 CP — Support officiel, La sanction',
    },
  ],
  limites: [
    'Le cours passe de l’article 132-77 (caractère homophobe ou sexiste) à l’article 132-79 (cryptologie) : aucun article 132-78 n’y est traité, la grille n’en invente pas.',
    'Pour les 17 circonstances sans définition générale, la grille cite des exemples de textes spéciaux relevés dans le cours ; le champ d’application complet de chacune n’est pas reproduit et doit être vérifié dans le code pénal.',
    'La peine aggravée exacte dépend du texte spécial applicable à l’infraction : la grille donne, pour 26 des 27 circonstances, des exemples de fiches avec leur peine aggravée de référence ; la cryptologie n’a pas d’exemple dans les références des fiches.',
  ],
};
