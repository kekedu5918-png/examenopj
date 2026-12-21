/**
 * Comparatif triple des cadres d'enquête — donnée unique affichée à
 * l'identique sur les fiches flagrance, préliminaire et commission
 * rogatoire, la colonne du cadre courant étant mise en évidence.
 *
 * Sources (cours officiels de Kevin, versions au 01/12/2025) :
 * - cadres et actes de police judiciaire : durée préliminaire art. 75-3
 *   (point de départ individuel, prolongations, plafond, criminalité
 *   organisée/PNAT), heures légales art. 59 applicables aux trois cadres,
 *   nuit différenciée art. 59-1 (flagrance), 706-89 (flagrance, criminalité
 *   organisée), 706-90 (préliminaire, hors habitation), 706-91 (commission
 *   rogatoire, urgence en habitation), régimes spéciaux art. 706-28 et
 *   706-35, commission rogatoire art. 151-152 (délai de retour, limites :
 *   pas d'interrogatoire du mis en examen, ni expertise ni mandat) ;
 * - fiches flagrance / préliminaire / commission rogatoire du site pour le
 *   reste (base légale, direction, ouverture, perquisition, réquisitions,
 *   garde à vue, sortie), sans règle ajoutée.
 */

export const COMPARATIF_CADRES_SLUGS = [
  'enquete-flagrance',
  'enquete-preliminaire',
  'requisition-commission-rogatoire',
] as const;

export type ComparatifCadresSlug = (typeof COMPARATIF_CADRES_SLUGS)[number];

export function isComparatifCadresSlug(slug: string): slug is ComparatifCadresSlug {
  return (COMPARATIF_CADRES_SLUGS as readonly string[]).includes(slug);
}

/** Cadres dans l'ordre des colonnes du comparatif (après la colonne critère). */
export const COMPARATIF_CADRES_COLONNES: ReadonlyArray<{
  slug: ComparatifCadresSlug;
  label: string;
  ficheLabel: string;
}> = [
  { slug: 'enquete-flagrance', label: 'Flagrance', ficheLabel: "Fiche enquête de flagrance" },
  { slug: 'enquete-preliminaire', label: 'Préliminaire', ficheLabel: "Fiche enquête préliminaire" },
  {
    slug: 'requisition-commission-rogatoire',
    label: 'Commission rogatoire',
    ficheLabel: 'Fiche réquisition et commission rogatoire',
  },
];

/** Index de colonne (critère = 0) du cadre de la fiche courante, pour la mise en évidence. */
export function comparatifCadresHighlightColumn(slug: string): number | undefined {
  const index = COMPARATIF_CADRES_COLONNES.findIndex((c) => c.slug === slug);
  return index === -1 ? undefined : index + 1;
}

export type ComparatifCadresRow = {
  critere: string;
  flagrance: string;
  preliminaire: string;
  commissionRogatoire: string;
};

export const COMPARATIF_CADRES: readonly ComparatifCadresRow[] = [
  {
    critere: 'Base légale',
    flagrance: 'Art. 53 à 74 C.P.P.',
    preliminaire: 'Art. 75 à 78 C.P.P.',
    commissionRogatoire: 'Art. 81 et 151 à 154-2 C.P.P.',
  },
  {
    critere: 'Direction',
    flagrance: 'Procureur de la République',
    preliminaire: 'Procureur de la République',
    commissionRogatoire: "Juge d'instruction délégant",
  },
  {
    critere: 'Ouverture',
    flagrance: "L'un des 4 cas de l'art. 53 + infraction punie d'emprisonnement",
    preliminaire: "Aucune condition particulière : d'initiative ou sur instructions du procureur",
    commissionRogatoire:
      "Information ouverte ; délégation écrite, datée, signée et revêtue du sceau du juge à un OPJ (art. 151)",
  },
  {
    critere: 'Durée',
    flagrance: '8 jours + 8 jours maximum, puis bascule en préliminaire',
    preliminaire:
      "2 ans à compter du premier acte d'audition libre, de garde à vue ou de perquisition contre la personne (art. 75-3, délai individuel) ; + 1 an par décision écrite et motivée du procureur, puis + 1 an renouvelable une fois à titre exceptionnel avec ouverture au contradictoire ; plafond 5 ans. Criminalité organisée ou PNAT : 3 ans + 2 ans, plafond 5 ans",
    commissionRogatoire:
      "Délai d'exécution fixé par le juge d'instruction ; à défaut, retour de la commission et des procès-verbaux dans les 8 jours de la fin des opérations (art. 151)",
  },
  {
    critere: 'Perquisition',
    flagrance: 'Sans assentiment (art. 56), présence obligatoire ou 2 témoins',
    preliminaire: 'Assentiment écrit (art. 76) ou autorisation du JLD si peine ≥ 3 ans',
    commissionRogatoire: 'Pouvoirs du juge dans la limite de la mission déléguée (art. 152)',
  },
  {
    critere: 'Horaires et perquisition de nuit',
    flagrance:
      "Début entre 6 h et 21 h (art. 59). Nuit : réclamation faite de l'intérieur de la maison ; crime flagrant contre les personnes hors criminalité organisée, sur autorisation du JLD (art. 59-1) ; criminalité organisée, habitation comprise, sur autorisation du JLD (art. 706-89) ; régimes spéciaux stupéfiants et proxénétisme dans leurs lieux (art. 706-28 et 706-35)",
    preliminaire:
      "Début entre 6 h et 21 h (art. 59). Nuit : réclamation faite de l'intérieur de la maison ; en droit commun, pas de perquisition de domicile la nuit ; criminalité organisée hors locaux d'habitation seulement, sur autorisation du JLD (art. 706-90) ; régimes spéciaux stupéfiants et proxénétisme dans leurs lieux (art. 706-28 et 706-35)",
    commissionRogatoire:
      "Début entre 6 h et 21 h (art. 59). Nuit : réclamation faite de l'intérieur de la maison ; criminalité organisée hors habitation sur autorisation du juge d'instruction (art. 706-91), en habitation seulement en urgence dans les cas limitativement énumérés ; régimes spéciaux stupéfiants et proxénétisme dans leurs lieux (art. 706-28 et 706-35)",
  },
  {
    critere: 'Réquisitions',
    flagrance: 'Sans autorisation préalable (art. 60 à 60-3), télécoms sur ordonnance du JLD',
    preliminaire: 'Autorisation préalable du procureur (art. 77-1 et 77-1-1)',
    commissionRogatoire: 'Dans le périmètre des actes délégués uniquement',
  },
  {
    critere: 'Contrainte et limites',
    flagrance: 'Arrestation (art. 73) ; interdiction de s’éloigner jusqu’à la clôture des opérations (art. 61)',
    preliminaire: 'Interpellation plus restreinte, hors poursuite en flagrance',
    commissionRogatoire:
      "Actes délégués seulement : pas d'interrogatoire ni de confrontation du mis en examen ; audition de la partie civile ou du témoin assisté seulement à leur demande (art. 152) ; ni expertise ni mandat",
  },
  {
    critere: 'Garde à vue',
    flagrance: 'Possible (art. 63), décision de l’OPJ, avis immédiat au procureur',
    preliminaire: 'Possible (art. 63), décision de l’OPJ, avis immédiat au procureur',
    commissionRogatoire: "Sur instruction du juge d'instruction (art. 154)",
  },
  {
    critere: 'Sortie',
    flagrance: 'Bascule en préliminaire, transmission au procureur',
    preliminaire: 'Classement, poursuites, instruction, ou bascule en flagrance si indices apparents',
    commissionRogatoire: 'Retour des procès-verbaux et scellés au juge d’instruction',
  },
];
