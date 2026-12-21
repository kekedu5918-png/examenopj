/**
 * Comparatifs plein écran (pattern parfait, lot C) — données et règles
 * d'affichage partagées par les trois comparatifs :
 * 1. triple flagrance / préliminaire / commission rogatoire
 *    (`comparatif-cadres.ts`, donnée unique déjà affichée sur les fiches) ;
 * 2. garde à vue / audition libre (`GAV_COMPARATIF_GAV_AL`, passé en props
 *    depuis la page serveur pour ne jamais embarquer les réponses de
 *    l'auto-test GAV dans le bundle client) ;
 * 3. perquisition, horaires et nuit (ci-dessous).
 *
 * Aucune réponse d'auto-test, aucun code interne dans ce module : il est
 * importable côté client sans risque de fuite.
 */

/** Colonnes du comparatif perquisition (critère en première colonne). */
export const COMPARATIF_PERQUISITION_COLONNES = [
  'Critère',
  'Flagrance',
  'Préliminaire',
  'Commission rogatoire',
] as const;

export type ComparatifPerquisitionRow = {
  critere: string;
  flagrance: string;
  preliminaire: string;
  commissionRogatoire: string;
};

/**
 * Perquisition : horaires et nuit, différenciés par cadre.
 * Sources : fiche « Perquisitions, visites et saisies » du site (règle
 * art. 59, tableau des exceptions de nuit 59-1 / 706-89 / 706-90 / 706-91 /
 * 706-28 / 706-35, piège 59-1) et ligne « Horaires et perquisition de
 * nuit » du comparatif triple des cadres. Aucune règle ajoutée.
 */
export const COMPARATIF_PERQUISITION: readonly ComparatifPerquisitionRow[] = [
  {
    critere: 'Base de la perquisition',
    flagrance: 'Sans assentiment (art. 56), présence obligatoire ou 2 témoins',
    preliminaire: 'Assentiment écrit (art. 76) ou autorisation du JLD si peine ≥ 3 ans',
    commissionRogatoire: 'Pouvoirs du juge dans la limite de la mission déléguée (art. 152)',
  },
  {
    critere: 'Début des opérations',
    flagrance: 'Entre 6 h et 21 h (art. 59)',
    preliminaire: 'Entre 6 h et 21 h (art. 59)',
    commissionRogatoire: 'Entre 6 h et 21 h (art. 59)',
  },
  {
    critere: 'Poursuite après 21 h',
    flagrance:
      'Commencée dans les heures légales, elle peut se terminer après 21 h si les opérations se poursuivent sans discontinuer',
    preliminaire:
      'Commencée dans les heures légales, elle peut se terminer après 21 h si les opérations se poursuivent sans discontinuer',
    commissionRogatoire:
      'Commencée dans les heures légales, elle peut se terminer après 21 h si les opérations se poursuivent sans discontinuer',
  },
  {
    critere: "Réclamation de l'intérieur",
    flagrance:
      "Possible la nuit sur réclamation faite de l'intérieur de la maison (art. 59) ; le simple assentiment de l'occupant ne suffit pas",
    preliminaire:
      "Possible la nuit sur réclamation faite de l'intérieur de la maison (art. 59) ; le simple assentiment de l'occupant ne suffit pas",
    commissionRogatoire:
      "Possible la nuit sur réclamation faite de l'intérieur de la maison (art. 59) ; le simple assentiment de l'occupant ne suffit pas",
  },
  {
    critere: 'Nuit en droit commun (domicile)',
    flagrance:
      "Crime flagrant contre les personnes, hors criminalité organisée : autorisation du JLD à la requête du procureur, ordonnance écrite et motivée, et l'un des trois risques — atteinte imminente à la vie ou à l'intégrité, disparition immédiate des preuves, interpellation nécessaire pour protéger une vie (art. 59-1)",
    preliminaire:
      'Aucune autorisation ne permet de perquisitionner un domicile la nuit en droit commun',
    commissionRogatoire:
      "Pas de perquisition de domicile la nuit en droit commun, hors réclamation faite de l'intérieur de la maison",
  },
  {
    critere: 'Nuit, criminalité organisée — habitation',
    flagrance:
      "Possible, habitation comprise, sur autorisation du JLD à la requête du procureur, ordonnance précise et motivée (art. 706-89 et 706-92)",
    preliminaire:
      "Interdite : la nuit en criminalité organisée ne vise que les locaux hors habitation (art. 706-90)",
    commissionRogatoire:
      "Seulement en urgence, dans les cas limitativement énumérés, sur autorisation du juge d'instruction (art. 706-91)",
  },
  {
    critere: 'Nuit, criminalité organisée — hors habitation',
    flagrance: 'Possible sur autorisation du JLD à la requête du procureur (art. 706-89)',
    preliminaire:
      'Possible, hors locaux d’habitation seulement, sur autorisation du JLD à la requête du procureur (art. 706-90)',
    commissionRogatoire:
      "Possible hors habitation sur autorisation du juge d'instruction (art. 706-91)",
  },
  {
    critere: 'Régimes spéciaux de nuit',
    flagrance:
      "Stupéfiants : locaux d'usage en société, de fabrication ou d'entrepôt, hors habitation, sans autorisation du JLD (art. 706-28) ; proxénétisme : lieux ouverts au public où la prostitution est habituellement reçue, sans autorisation du JLD (art. 706-35)",
    preliminaire:
      "Stupéfiants : locaux d'usage en société, de fabrication ou d'entrepôt, hors habitation, sans autorisation du JLD (art. 706-28) ; proxénétisme : lieux ouverts au public où la prostitution est habituellement reçue, sans autorisation du JLD (art. 706-35)",
    commissionRogatoire:
      "Stupéfiants : locaux d'usage en société, de fabrication ou d'entrepôt, hors habitation, sans autorisation du JLD (art. 706-28) ; proxénétisme : lieux ouverts au public où la prostitution est habituellement reçue, sans autorisation du JLD (art. 706-35)",
  },
  {
    critere: 'Qui autorise la nuit',
    flagrance: 'Le JLD, à la requête du procureur (art. 59-1 et 706-89)',
    preliminaire: 'Le JLD, à la requête du procureur, hors habitation seulement (art. 706-90)',
    commissionRogatoire: "Le juge d'instruction (art. 706-91)",
  },
  {
    critere: "Piège d'examen",
    flagrance:
      "L'art. 59-1 n'est pas un régime général de nuit : il ne vise que le crime flagrant contre les personnes, hors criminalité organisée",
    preliminaire:
      "En préliminaire de droit commun, aucune autorisation — même du JLD — n'ouvre le domicile la nuit",
    commissionRogatoire:
      "En habitation, la nuit en criminalité organisée suppose l'urgence et un cas limitativement énuméré (art. 706-91), pas la seule autorisation du juge",
  },
];

export function comparatifPerquisitionLignes(): string[][] {
  return COMPARATIF_PERQUISITION.map((row) => [
    row.critere,
    row.flagrance,
    row.preliminaire,
    row.commissionRogatoire,
  ]);
}

/**
 * Différences « examen » d'un comparatif : une cellule (hors colonne
 * critère) est une différence si sa valeur n'est pas partagée par toutes
 * les colonnes de la ligne. Les valeurs identiques d'un cadre à l'autre
 * (ex. début 6 h – 21 h partout) restent en graisse normale ; ce qui
 * change — donc ce que l'examen teste — passe en gras.
 * Comparaison sur texte normalisé (espaces, casse, ponctuation finale).
 */
export function cellulesDifferentes(lignes: readonly (readonly string[])[]): boolean[][] {
  const normaliser = (v: string) =>
    v.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.;:]$/, '');
  return lignes.map((ligne) => {
    const valeurs = ligne.slice(1).map(normaliser);
    const toutesIdentiques = valeurs.every((v) => v === valeurs[0]);
    return ligne.map((_, j) => j > 0 && !toutesIdentiques);
  });
}
