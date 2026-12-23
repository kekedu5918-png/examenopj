/**
 * Méthode de l'épreuve 1 (DPG/DPS) — source canonique unique.
 *
 * Provenance : méthodologie de la formation OPJ en présentiel suivie par
 * Kevin (structure du devoir, devoir type et correction de thème transmis
 * en décembre 2026). Ce n'est ni un texte officiel (CPP, art. A13 à A22)
 * ni une reconstruction pédagogique : c'est la méthode enseignée en
 * formation présentielle, et toutes les surfaces épreuve 1 du site
 * (pages méthodologie, examens blancs, copies, grilles, phrases types)
 * doivent en dériver. Verrouillé par methode-epreuve1.test.ts.
 */

export const METHODE_E1_PROVENANCE =
  'Méthode et barème de la formation OPJ en présentiel (transmis par un candidat formé en présentiel) — distinct des textes officiels et des reconstructions pédagogiques du site.';

export const E1_OUVERTURE = 'Dans le thème proposé, il est possible de relever les faits suivants :';

/** PRQC : contrôle interne de la phrase d'élément légal, rien d'autre. */
export const PRQC_EXPANSION = 'Prévu – Réprimé – Qualification – Classification';

export const PRQC_PHRASE_TYPE =
  '« Ces faits prévus par l’article — du code pénal et réprimés par l’article — du code pénal, constituent [qualification] qui est un(e) [classification]. »';

export const E1_ORDRE_DEMONSTRATION = 'élément matériel → élément moral → élément légal';

export const E1_GESTE_CENTRAL =
  'Analyser un thème : relever les infractions, puis démontrer chacune dans l’ordre — matériel contextualisé, moral contextualisé, légal (phrase PRQC) — avant les circonstances aggravantes, le degré de participation de chaque acteur et la conclusion par personne.';

/** Barème de formation présentielle (fiche méthodo DPG-DPS de Kevin). */
export const BAREME_FORMATION_E1 = {
  demonstration: 15,
  introduction: 1,
  presentation: 2,
  conclusion: 2,
  total: 20,
  malusMauvaiseInfraction: -5,
  seuilEliminatoire: 'Note de 5/20 ou moins : éliminatoire.',
} as const;

export const E1_PHRASES_TYPES = {
  materiel:
    '« En [fait précis du thème], X réalise [élément constitutif] : les éléments du thème contextualisent l’élément matériel de [l’infraction]. »',
  materielTentative:
    '« Ces agissements constituent un commencement d’exécution de [l’infraction] ; le désistement de X n’est pas volontaire : il tient à [circonstance extérieure du thème]. »',
  moral:
    '« En [fait précis du thème], X a conscience de [ce que l’élément moral exige] et marque sa volonté de [intention requise] : l’élément moral de [l’infraction] est caractérisé. »',
  legal: PRQC_PHRASE_TYPE,
  tentativeLegale:
    '« Ces faits prévus par les articles 121-5 et — du code pénal et réprimés par l’article — du code pénal (pour un délit, ajouter l’article qui réprime spécialement la tentative), constituent une tentative de [infraction] qui est un(e) [classification]. »',
  transitionAggravantes: '« Toutefois, ce(tte) [infraction] a été commis(e) dans des circonstances particulières. »',
  aggravanteLegale:
    '« Ces faits prévus par l’article — et réprimés par l’article —, constituent [infraction] aggravée. » (Si changement de classification, le préciser.)',
  auteurCoauteur:
    '« X et Y ayant réalisé personnellement tous les éléments constitutifs de [l’infraction] au sens de l’article 121-4 du code pénal, est auteur / sont coauteurs de [l’infraction]. »',
  compliciteTransition:
    '« Toutefois, X, Y et Z n’ont pas agi de la même façon dans la réalisation de cette [infraction]. »',
  complicite:
    '« L’infraction commise par X constitue un fait principal punissable. En [acte précis du thème], Z commet un acte matériel de complicité qui facilite ou provoque la commission de l’infraction ; il agit en connaissance de cause et montre sa volonté de s’associer à l’infraction. Ces faits sont prévus à l’article 121-7 et [article de l’infraction] du code pénal, et réprimés par l’article 121-6 et [article de l’infraction aggravée] du code pénal. Z est complice par [méthode] d’un(e) [infraction aggravée]. »',
  responsabilitePleine: '« Sa / leur responsabilité est pleine et entière. »',
  responsabiliteLegitimeDefense:
    '« Néanmoins, [attaque du thème]. Il s’agit d’une attaque réelle, actuelle et injuste. Pour éviter [élément du thème], la riposte est immédiate et proportionnée. Dans ces conditions, prévues par l’article 122-5 du code pénal, le comportement de X est justifié par l’état de légitime défense. » (Cette phrase remplace « sa responsabilité est pleine et entière ».)',
  responsabiliteUsageLegalArme:
    'Usage légal de l’arme (art. L. 435-1 du code de la sécurité intérieure) : membre des forces de l’ordre en exercice, absolue nécessité, moyen proportionné au vu des menaces réelles — « Faisant usage de son arme conformément aux dispositions de l’article L. 435-1 du code de la sécurité intérieure, X ne saurait être tenu pénalement responsable des violences commises sur la personne de Y. » (Remplace la responsabilité pleine et entière.)',
  responsabiliteExcuseMinorite:
    '« S’agissant du nommé X âgé de Y ans, il pourra bénéficier (+ de 16 ans) ou bénéficiera (− de 16 ans) de l’excuse de minorité en application des dispositions de l’article 122-8 du code pénal et de l’article 22-2 de l’ordonnance du 02 février 1945. » (Remplace la responsabilité pleine et entière.)',
  responsabiliteImmuniteFamiliale:
    '« Or le lien de parenté entre l’auteur de l’infraction et la victime (père et fils par exemple) entraînera l’application de l’immunité familiale. » (Remplace la responsabilité pleine et entière.)',
  conclusionPersonne: '« X pourrait être poursuivi comme : auteur / coauteur / complice de [l’infraction aggravée]. » (À répéter pour chaque protagoniste.)',
  concours:
    '« Il y a concours d’infractions pour X au sens de l’article 132-2 du code pénal, ce qui entraîne l’application des articles 132-3 et 132-4 du code pénal. »',
} as const;

/** Règle de formation : la CA générale de discrimination se démontre en dernier. */
export const E1_CA_GENERALE_EN_DERNIER =
  'Convention de la formation (aucun texte ne l’impose) : si circonstance aggravante de l’homophobie ou du racisme (CA générale, art. 132-76/132-77 du code pénal), la démontrer en dernière circonstance aggravante.';
