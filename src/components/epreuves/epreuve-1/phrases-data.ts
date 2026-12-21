import 'server-only';

/**
 * Phrases types épreuve 1 (Premium) : importé uniquement par des composants
 * serveur, jamais par un composant client (fuite dans les bundles publics).
 */
export type Epreuve1Phrase = {
  badge: string;
  badgeClassName: string;
  title: string;
  text: string;
  note?: string;
  noteClassName?: string;
};

export const EPREUVE1_PHRASES: Epreuve1Phrase[] = [
  {
    badge: 'INTRODUCTION',
    badgeClassName: 'bg-ij-accent/15 text-ij-accent',
    title: 'Introduction du devoir',
    text: `« Dans le thème proposé, il est possible de relever les faits suivants :
1 - [I° contextualisée] (I° simple ou I° simple tentée, pas d'aggravation, contextualisation)
2 - [I° contextualisée n°2]
3 - [I° contextualisée n°3]... »`,
    note: 'Lister les infractions SIMPLES, sans aggravation, avec contextualisation. La tentative se mentionne dans le titre si applicable.',
    noteClassName: 'text-ij-text-muted',
  },
  {
    badge: 'STRUCTURE',
    badgeClassName: 'bg-ij-accent-soft text-ij-accent',
    title: 'Titre du développement — Si tentative',
    text: '« 1 - Tentative de [I° contextualisée] »',
    note: "Quand l'infraction simple est une tentative, cela doit apparaître dans le TITRE du développement, et la tentative se démontre au niveau de l'élément matériel de l'I° simple.",
    noteClassName: 'text-ij-text-muted',
  },
  {
    badge: 'ÉLÉMENT MATÉRIEL',
    badgeClassName: 'bg-ij-danger/15 text-ij-danger',
    title: 'Élément matériel — contextualisation',
    text: '« En [fait précis du thème], X réalise [élément constitutif] : les éléments du thème contextualisent l’élément matériel de [I°]. »',
    note: 'La tentative se démontre ici : commencement d’exécution + absence de désistement volontaire.',
    noteClassName: 'text-ij-text-muted',
  },
  {
    badge: 'ÉLÉMENT MORAL',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Élément moral — contextualisation',
    text: '« En [fait précis du thème], X a conscience de [ce que l’élément moral exige] et marque sa volonté de [intention requise] : l’élément moral de [I°] est caractérisé. »',
    note: 'Conscience + volonté, démontrées par les faits du thème — jamais seulement affirmées.',
    noteClassName: 'text-ij-text-muted',
  },
  {
    badge: 'ÉLÉMENT LÉGAL',
    badgeClassName: 'bg-ij-accent-soft text-ij-accent',
    title: 'Infraction simple',
    text: '« Ces faits prévus par l\'article — du code pénal et réprimés par l\'article — du code pénal, constituent un(e) [qualification] qui est un [classification]. »',
  },
  {
    badge: 'ÉLÉMENT LÉGAL',
    badgeClassName: 'bg-ij-accent-soft text-ij-accent',
    title: 'Tentative',
    text: '« Ces faits prévus par les articles 121-5 et — du code pénal et réprimés par l\'article — du CP, constituent une tentative de [I°] qui est un(e) [classification : crime / délit / contravention]. »',
    note: "Attention : penser à ajouter l'article qui réprime la tentative pour un délit",
  },
  {
    badge: 'TRANSITION',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Vers les circonstances aggravantes',
    text: '« Toutefois, ce(tte) [I°] a été commis(e) dans des circonstances particulières. »',
  },
  {
    badge: 'C.A.',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Circonstance aggravante — § 1 (matérialité)',
    text: "Démontrer la matérialité de la CA par les éléments du thème + préciser l'article de définition générale (132-71, 132-72...)",
  },
  {
    badge: 'C.A.',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Circonstance aggravante — § 2 (légal)',
    text: '« Ces faits prévus par l\'article — et réprimés par l\'article —, constituent [I°] aggravée. (Si changement de classification, le préciser) »',
  },
  {
    badge: 'PARTICIPATION',
    badgeClassName: 'bg-ij-accent-soft text-ij-accent',
    title: 'Auteur / Coauteur',
    text: '« X ayant réalisé personnellement tous les éléments constitutifs de [I°] au sens de l\'article 121-4 du code pénal, est auteur / sont coauteurs de [I°]. »\n« Sa responsabilité est pleine et entière. »',
  },
  {
    badge: 'PARTICIPATION',
    badgeClassName: 'bg-ij-accent-soft text-ij-accent',
    title: 'Complice',
    text: `« Toutefois, X, Y et Z n'ont pas agi de la même façon dans la réalisation de [I°].
L'infraction simple commise par X constitue un fait principal punissable.
En [donnant des indications précises / fournissant des moyens / aidant ou assistant / provoquant...], Z commet un acte matériel de complicité qui facilite ou provoque la commission de l'infraction.
Éléments du thème + Éléments constitutifs de la complicité :
- Facilite la commission de l'infraction (ex : aide, assistance...)
- Agit en connaissance de cause
- Volonté de s'associer à l'infraction
Ces faits sont prévus par les articles 121-7 al. 2 et [article qui réprime l'infraction simple] du code pénal, et réprimés par les articles 121-6 et [article qui réprime l'infraction avec la circonstance aggravante la plus grave] du même code.
Z est complice par [aide / assistance / instigations / fourniture de moyens / d'instructions] de l'infraction aggravée.
Sa responsabilité est pleine et entière. »`,
  },
  {
    badge: 'RESPONSABILITÉ',
    badgeClassName: 'bg-ij-success/15 text-ij-success',
    title: 'Responsabilité pleine',
    text: '« Sa responsabilité est pleine et entière. »',
  },
  {
    badge: 'RESPONSABILITÉ',
    badgeClassName: 'bg-ij-success/15 text-ij-success',
    title: 'Légitime défense (art. 122-5 CP)',
    text: `« Néanmoins, [éléments du thème montrant l'attaque sur X]. Il s'agit donc d'une attaque réelle, actuelle et injustifiée.
Pour [éléments du thème montrant la riposte]. Sa riposte est concomitante et nécessaire à l'agression et également proportionnée à la gravité de l'atteinte.
Dans ces conditions, prévues par l'article 122-5 du code pénal, le comportement de X est justifié par l'état de légitime défense. »`,
  },
  {
    badge: 'RESPONSABILITÉ',
    badgeClassName: 'bg-ij-success/15 text-ij-success',
    title: "Usage légitime de l'arme (L.435-1 CSI)",
    text: `« X (Gpx / Bier / BC...) est un membre des forces de l'ordre. Il est dans l'exercice de ses fonctions et porte sa tenue d'uniforme.
En [élément du thème], X porte atteinte à la vie ou à l'intégrité physique de Y. Il fait usage de son arme, moyen proportionné pour neutraliser Y. Il se trouve dans l'absolue nécessité d'utiliser une arme vue des menaces réelles d'atteintes à la vie ou à l'intégrité physique.
Ses conditions sont conformes aux préalables à l'usage de son arme : sommations préalables.
Le but de X est de mettre fin à [la menace]. En utilisant son arme, X se trouve dans la situation prévue par l'article L.435-1 du code de la sécurité intérieure.
Faisant usage de son arme conformément aux dispositions de l'article L.435-1 du CSI, X ne saurait être tenu pénalement responsable des violences commises sur la personne de Y. »`,
  },
  {
    badge: 'RESPONSABILITÉ',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Excuse de minorité (art. 122-8 CP)',
    text: '« S\'agissant du nommé X âgé de Y ans, il pourra bénéficier (+ de 16 ans) / de l\'excuse de minorité (- de 16 ans) en application de la disposition de l\'article 122-8 du code pénal et de l\'ordonnance du 02 février 1945. »',
  },
  {
    badge: 'RESPONSABILITÉ',
    badgeClassName: 'bg-ij-warning/15 text-ij-warning',
    title: 'Immunité familiale',
    text: '« Or le lien de parenté entre l\'auteur de l\'infraction et la victime (père et fils par exemple) entraînera l\'application de l\'immunité familiale. »',
  },
  {
    badge: 'CONCLUSION',
    badgeClassName: 'bg-ij-success/15 text-ij-success',
    title: "Conclusion — Concours d'infractions",
    text: `« X pourrait être poursuivi comme :
      - auteur / coauteur / complice de l'infraction aggravée
    Y pourrait être poursuivi comme :
      - auteur / coauteur / complice de l'infraction
    Il y a concours d'infractions pour X au sens de l'article 132-2 du code pénal, ce qui entraîne l'application des articles 132-3 et 132-4 de ce même code. »`,
  },
];
