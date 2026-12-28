/**
 * Forme publique du catalogue infractions, seule forme envoyée au navigateur.
 * Aucun code interne de support de cours, aucune source éditoriale interne :
 * uniquement les libellés candidat (famille, thème, priorité).
 */

export type RecapPriorite = 'core' | 'freq' | 'secours';

export const PRIORITE_ORDER: Record<RecapPriorite, number> = {
  core: 0,
  freq: 1,
  secours: 2,
};

export const PRIORITE_EXAMEN_BADGE: Record<RecapPriorite, { label: string; className: string }> = {
  core: {
    label: 'Incontournable',
    className: 'border-ij-danger/45 bg-ij-danger/15 text-ij-text',
  },
  freq: {
    label: 'Forte chance',
    className: 'border-ij-warning/45 bg-ij-warning/12 text-ij-text',
  },
  secours: {
    label: 'À connaître',
    className: 'border-ij-border bg-ij-text/[0.08] text-ij-text-muted',
  },
};

export type InfractionFamilyId =
  | 'personnes'
  | 'biens'
  | 'circulation'
  | 'ordre-public'
  | 'stupefiants'
  | 'mineurs-famille'
  | 'armes';

export type PublicInfractionPeines = {
  peineSimple: string | null;
  aggravantes: { circonstance: string; peine: string }[];
  tentative: boolean | null;
  complicite: string | null;
  immunite: string | null;
};

export type PublicInfractionItem = {
  id: string;
  /** Famille candidat, jamais le code interne du support. */
  family: InfractionFamilyId;
  /** Ordre de classement du thème dans le programme (tri classification). */
  themeOrder: number;
  partLabel?: string;
  groupTitle: string;
  infraction: string;
  legal: string;
  materiel: string;
  moral: string;
  priorite?: RecapPriorite;
  alsoFamilies?: InfractionFamilyId[];
  noteExamen?: string;
  flashcardsCat?: 'atteintes-aux-personnes' | 'atteintes-aux-biens';
  tentative?: string;
  complicite?: string;
  /** Éléments matériel/moral validés par la relecture éditoriale. */
  elementsValides?: boolean;
  /** Paramètre public lisible du tableau récapitulatif. */
  recapParam: string;
  peines?: PublicInfractionPeines;
  /** Segments mot pour mot extraits côté serveur des tableaux de synthèse. */
  motPourMot: { materiel: string[]; moral: string[] };
};

/**
 * Carte résumée d'une infraction : la seule forme envoyée à la page liste
 * `/infractions` (axe perf). Ne contient que ce que la liste, la recherche,
 * les filtres et les cartes affichent réellement :
 * - identité et classement (slug public, nom, article, famille, thème,
 *   priorité examen) pour l'affichage, les filtres et les tris ;
 * - les segments « mot pour mot » (affichés sur les cartes et dans le mode
 *   Par cœur) et la peine simple (badge des cartes et du tableau) ;
 * - le repère examen (piège affiché sur les cartes).
 * Le détail complet (éléments matériel/moral en prose, peines et
 * circonstances aggravantes, tentative/complicité) reste sur la fiche
 * `/infractions/[slug]`, qui sert la forme complète `PublicInfractionItem`.
 * La recherche de la liste porte sur les champs ci-dessous (nom, article,
 * classification, segments par cœur, repère, peine simple), calculée côté
 * client à partir de cette carte — aucun texte de détail n'est embarqué.
 */
export type PublicInfractionSummaryItem = {
  id: string;
  /** Slug public lisible de la fiche, calculé côté serveur. */
  slug: string;
  family: InfractionFamilyId;
  themeOrder: number;
  partLabel?: string;
  groupTitle: string;
  infraction: string;
  legal: string;
  priorite?: RecapPriorite;
  alsoFamilies?: InfractionFamilyId[];
  noteExamen?: string;
  /**
   * Ligne d'essentiel visible sur la carte de liste (lot design
   * « finitions », 2026-12-28) : première ligne de l'essentiel 5 lignes
   * de la fiche (étiquette + « quoi »), tronquée en extrait — la même
   * ligne que la carte fermée de /essentiel, pour que /infractions
   * apprenne quelque chose dès la liste au lieu d'être un sommaire nu.
   */
  essentiel?: { etiquette: string; quoi: string };
  /** Peine simple seule (badge carte/tableau) ; `null` si non renseignée. */
  peineSimple?: string | null;
  /** Paramètre public lisible du tableau récapitulatif. */
  recapParam: string;
  motPourMot: { materiel: string[]; moral: string[] };
  /**
   * Extrait tronqué de l'élément matériel, présent uniquement quand aucun
   * segment mot pour mot n'existe (repli d'affichage des cartes).
   */
  materielExtrait?: string;
  /** Même repli pour l'élément moral. */
  moralExtrait?: string;
};

/** Texte cherchable des peines publiques (recherche sans accents). */
export function peinesSearchText(p: PublicInfractionPeines | undefined): string {
  if (!p) return '';
  return [
    p.peineSimple ?? '',
    ...p.aggravantes.flatMap((a) => [a.circonstance, a.peine]),
    p.tentative === true ? 'tentative punissable' : p.tentative === false ? 'tentative non punissable' : '',
    p.complicite ?? '',
    p.immunite ?? '',
  ].join(' ');
}

export type PublicRecapRow = {
  infraction: string;
  legal: string;
  materiel: string;
  moral: string;
  priorite?: RecapPriorite;
  noteExamen?: string;
};

export type PublicRecapSection = {
  id: string;
  themeLabel: string;
  partLabel?: string;
  groupTitle: string;
  headerClass: string;
  /** Paramètre public lisible du filtre thème. */
  filterParam: string;
  rows: PublicRecapRow[];
};
