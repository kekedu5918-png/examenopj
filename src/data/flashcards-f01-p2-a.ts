import type { Flashcard } from '@/data/flashcards-types';

const P = 'Atteintes aux personnes';
const S = 'atteintes-aux-personnes';

/** F01 partie 2 — Groupes A & B */
export const flashcardsF01P2AB: Flashcard[] = [
  {
    id: 'fc-f01-risque-autrui-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: 'Le risque causé à autrui',
    definitionCourte:
      "**Le fait d'exposer directement autrui à un risque immédiat de mort ou de blessures de nature à entraîner une mutilation ou une infirmité permanente par la violation manifestement délibérée d'une obligation particulière de prudence ou de sécurité imposée par la loi ou le règlement constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 223-1 du C.P.* prévoit et réprime les risques causés à autrui.",
    versoFooter: "*L'article 223-1 du C.P.* prévoit et réprime les risques causés à autrui.",
  },
  {
    id: 'fc-f01-risque-autrui-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: 'Le risque causé à autrui',
    definitionCourte:
      "**Le fait d'exposer directement autrui à un risque immédiat de mort ou de blessures de nature à entraîner une mutilation ou une infirmité permanente par la violation manifestement délibérée d'une obligation particulière de prudence ou de sécurité imposée par la loi ou le règlement constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **OBLIGATION PARTICULIÈRE DE PRUDENCE OU DE SÉCURITÉ**
- *Imposée par la loi ou le règlement*
- *Obligation particulière*

➤ **EXPOSITION DIRECTE AU RISQUE**
- *Un risque de mort, de mutilation ou d'infirmité permanente*
- *Un risque direct et immédiat : lien de causalité*

**ÉLÉMENT MORAL :**

**VIOLATION MANIFESTEMENT DÉLIBÉRÉE D'UNE OBLIGATION DE PRUDENCE OU DE SÉCURITÉ**`,
    versoFooter: "*L'article 223-1 du C.P.* prévoit et réprime les risques causés à autrui.",
  },
  {
    id: 'fc-f01-diffusion-infos-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "La mise en danger par la diffusion d'informations personnelles",
    definitionCourte:
      "**Le fait de révéler, de diffuser ou de transmettre, par quelque moyen que ce soit, des informations relatives à la vie privée, familiale ou professionnelle d'une personne permettant de l'identifier ou de la localiser aux fins de l'exposer ou d'exposer les membres de sa famille à un risque direct d'atteinte à la personne ou aux biens que l'auteur ne pouvait ignorer constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 223-1-1 du C.P.* définit et réprime la mise en danger par la diffusion d'informations personnelles.",
    versoFooter: "*L'article 223-1-1 du C.P.* définit et réprime la mise en danger par la diffusion d'informations personnelles.",
  },
  {
    id: 'fc-f01-diffusion-infos-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "La mise en danger par la diffusion d'informations personnelles",
    definitionCourte:
      "**Le fait de révéler, de diffuser ou de transmettre, par quelque moyen que ce soit, des informations relatives à la vie privée, familiale ou professionnelle d'une personne permettant de l'identifier ou de la localiser aux fins de l'exposer ou d'exposer les membres de sa famille à un risque direct d'atteinte à la personne ou aux biens que l'auteur ne pouvait ignorer constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **LA RÉVÉLATION, DIFFUSION OU TRANSMISSION, PAR QUELQUE MOYEN QUE CE SOIT**

➤ **D'INFORMATIONS RELATIVES À LA VIE PRIVÉE, FAMILIALE OU PROFESSIONNELLE**

➤ **PERMETTANT D'IDENTIFIER OU DE LOCALISER LA PERSONNE**

➤ **COMMISE PAR TOUTE PERSONNE**

**ÉLÉMENT MORAL :**

**INTENTION DE NUIRE GRAVEMENT À AUTRUI**`,
    versoFooter: "*L'article 223-1-1 du C.P.* définit et réprime la mise en danger par la diffusion d'informations personnelles.",
  },
  {
    id: 'fc-f01-delaissement-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "Le délaissement d'une personne qui n'est pas en mesure de se protéger",
    definitionCourte:
      "**Le délaissement, en un lieu quelconque, d'une personne qui n'est pas en mesure de se protéger en raison de son âge ou de son état physique ou psychique constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "Le délaissement d'une personne qui n'est pas en mesure de se protéger est prévu et réprimé par *l'article 223-3 du C.P.*",
    versoFooter: "Le délaissement d'une personne qui n'est pas en mesure de se protéger est prévu et réprimé par *l'article 223-3 du C.P.*",
  },
  {
    id: 'fc-f01-delaissement-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "Le délaissement d'une personne qui n'est pas en mesure de se protéger",
    definitionCourte:
      "**Le délaissement, en un lieu quelconque, d'une personne qui n'est pas en mesure de se protéger en raison de son âge ou de son état physique ou psychique constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **QUALITÉ DE LA VICTIME**
- *Une personne qui n'est pas en mesure de se protéger*
- *L'état physique ou psychique de la victime*

➤ **UN ACTE POSITIF**

**ÉLÉMENT MORAL :**

**VOLONTÉ DE DÉLAISSER LA VICTIME**`,
    versoFooter: "Le délaissement d'une personne qui n'est pas en mesure de se protéger est prévu et réprimé par *l'article 223-3 du C.P.*",
  },
  {
    id: 'fc-f01-non-obstacle-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "Le non-obstacle à la commission d'un crime ou d'un délit",
    definitionCourte:
      "**Le fait, lorsque quiconque pouvant empêcher par son action immédiate, sans risque pour lui ou pour les tiers, soit un crime, soit un délit contre l'intégrité corporelle de la personne, de s'abstenir volontairement de le faire, constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 223-6 alinéa 1 du C.P.* prévoit et réprime l'infraction de non-obstacle à la commission d'un crime ou d'un délit.",
    versoFooter: "*L'article 223-6 alinéa 1 du C.P.* prévoit et réprime l'infraction de non-obstacle à la commission d'un crime ou d'un délit.",
  },
  {
    id: 'fc-f01-non-obstacle-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "Le non-obstacle à la commission d'un crime ou d'un délit",
    definitionCourte:
      "**Le fait, lorsque quiconque pouvant empêcher par son action immédiate, sans risque pour lui ou pour les tiers, soit un crime, soit un délit contre l'intégrité corporelle de la personne, de s'abstenir volontairement de le faire, constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **IMMINENCE D'UN CRIME OU DÉLIT CONTRE L'INTÉGRITÉ CORPORELLE**

➤ **UNE POSSIBILITÉ D'ACTION IMMÉDIATE**

➤ **UNE ABSENCE DE RISQUE POUR SOI-MÊME OU LES TIERS**

**ÉLÉMENT MORAL :**

**CONSCIENCE DE L'IMMINENCE D'UNE INFRACTION**

**VOLONTÉ DE NE PAS EMPÊCHER L'INFRACTION**`,
    versoFooter: "*L'article 223-6 alinéa 1 du C.P.* prévoit et réprime l'infraction de non-obstacle à la commission d'un crime ou d'un délit.",
  },
  {
    id: 'fc-f01-non-assistance-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: 'La non-assistance à personne en péril',
    definitionCourte:
      "**Le fait pour quiconque de s'abstenir volontairement de porter à une personne en péril l'assistance que, sans risque pour lui ou pour les tiers, il pouvait lui prêter soit par son action personnelle, soit en provoquant un secours constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 223-6 alinéa 2* incrimine la non-assistance et la punit *des mêmes peines* que l'alinéa 1 (5 ans d'emprisonnement et 75 000 € d'amende).",
    versoFooter: "*L'article 223-6 alinéa 2* incrimine la non-assistance et la punit *des mêmes peines* que l'alinéa 1 (5 ans d'emprisonnement et 75 000 € d'amende).",
  },
  {
    id: 'fc-f01-non-assistance-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: 'La non-assistance à personne en péril',
    definitionCourte:
      "**Le fait pour quiconque de s'abstenir volontairement de porter à une personne en péril l'assistance que, sans risque pour lui ou pour les tiers, il pouvait lui prêter soit par son action personnelle, soit en provoquant un secours constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **IMMINENCE D'UN PÉRIL**

➤ **NATURE DU PÉRIL**

➤ **UNE ABSENCE D'ASSISTANCE**
- *La personne a dû avoir la possibilité d'intervenir*
- *Nature de l'assistance : une action personnelle ou la recherche de secours*
- *Qualité de l'assistance*

➤ **UNE ABSENCE DE RISQUE POUR SOI-MÊME OU POUR AUTRUI**

**ÉLÉMENT MORAL :**

**CONSCIENCE OU CONNAISSANCE DU PÉRIL IMMINENT**

**VOLONTÉ DE NE PAS AGIR**`,
    versoFooter: "*L'article 223-6 alinéa 2* incrimine la non-assistance et la punit *des mêmes peines* que l'alinéa 1 (5 ans d'emprisonnement et 75 000 € d'amende).",
  },
  {
    id: 'fc-f01-abus-faiblesse-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "L'abus frauduleux de l'état d'ignorance ou de faiblesse",
    definitionCourte:
      "**L'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse soit d'un mineur, soit d'une personne dont la particulière vulnérabilité, due à son âge, à une maladie, à une infirmité, à une déficience physique ou psychique ou à un état de grossesse, est apparente ou connue de son auteur, pour conduire ce mineur ou cette personne à un acte ou à une abstention qui lui sont gravement préjudiciables constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 223-15-2 du C.P.* prévoit et réprime l'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse.",
    versoFooter: "*L'article 223-15-2 du C.P.* prévoit et réprime l'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse.",
  },
  {
    id: 'fc-f01-abus-faiblesse-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'La mise en danger de la personne',
    nom: "L'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse",
    definitionCourte:
      "**L'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse soit d'un mineur, soit d'une personne dont la particulière vulnérabilité, due à son âge, à une maladie, à une infirmité, à une déficience physique ou psychique ou à un état de grossesse, est apparente ou connue de son auteur, pour conduire ce mineur ou cette personne à un acte ou à une abstention qui lui sont gravement préjudiciables constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **UN ACTE D'ABUS FRAUDULEUX**

➤ **UNE VICTIME PARTICULIÈRE**
- *Les mineurs*
- *Les personnes d'une particulière vulnérabilité*

➤ **UN PRÉJUDICE POUR LA VICTIME**

**ÉLÉMENT MORAL :**

**CONNAISSANCE DE LA MINORITÉ OU DE LA VULNÉRABILITÉ DE LA VICTIME**

**CONSCIENCE DE POUSSER LA VICTIME À ACCOMPLIR UN ACTE OU UNE ABSTENTION QUI LUI EST GRAVEMENT PRÉJUDICIABLE**`,
    versoFooter: "*L'article 223-15-2 du C.P.* prévoit et réprime l'abus frauduleux de l'état d'ignorance ou de la situation de faiblesse.",
  },
  {
    id: 'fc-f01-enlevement-legal',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'Les atteintes aux libertés de la personne',
    nom: "L'enlèvement et la séquestration",
    definitionCourte:
      "**Le fait, sans ordre des autorités constituées et hors les cas prévus par la loi, d'arrêter, d'enlever, de détenir ou de séquestrer une personne constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: "*L'article 224-1 du C.P.* prévoit et réprime les infractions d'enlèvement et séquestration.",
    versoFooter: "*L'article 224-1 du C.P.* prévoit et réprime les infractions d'enlèvement et séquestration.",
  },
  {
    id: 'fc-f01-enlevement-mm',
    theme: 1,
    domaine: 'DPS',
    categorie: P,
    categorieSlug: S,
    groupe: 'Les atteintes aux libertés de la personne',
    nom: "L'enlèvement et la séquestration",
    definitionCourte:
      "**Le fait, sans ordre des autorités constituées et hors les cas prévus par la loi, d'arrêter, d'enlever, de détenir ou de séquestrer une personne constitue une infraction.**",
    materiel: [],
    moral: '',
    legal: '',
    materielMoralComplet: `**ÉLÉMENT MATÉRIEL :**

➤ **LA COMMISSION D'UN ACTE**
- *Un acte d'arrestation*
- *Un acte d'enlèvement*
- *Un acte de détention*
- *Un acte de séquestration*

➤ **ABSENCE D'ÉLÉMENT JUSTIFICATIF**

**ÉLÉMENT MORAL :**

**CONSCIENCE D'ENTRAVER LA LIBERTÉ D'ALLER ET DE VENIR DE LA VICTIME**`,
    versoFooter: "*L'article 224-1 du C.P.* prévoit et réprime les infractions d'enlèvement et séquestration.",
  },
];
