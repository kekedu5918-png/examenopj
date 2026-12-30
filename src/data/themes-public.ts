/** Thèmes du programme, forme publique : libellés candidat uniquement. */
export type PublicTheme = { numero: number; titre: string; shortLabel: string };
export const publicThemes: PublicTheme[] = [
  { numero: 1, titre: "Les crimes et délits contre les personnes", shortLabel: "Personnes" },
  { numero: 2, titre: "Les crimes et délits contre les biens", shortLabel: "Biens" },
  { numero: 3, titre: "Les infractions à la circulation routière", shortLabel: "Circulation routière" },
  { numero: 4, titre: "Les crimes et délits contre la nation, l'État et la paix publique", shortLabel: "Nation, État, paix publique" },
  { numero: 5, titre: "L'usage et le trafic de stupéfiants", shortLabel: "Stupéfiants" },
  { numero: 6, titre: "Les atteintes aux mineurs et à la famille", shortLabel: "Mineurs et famille" },
  { numero: 7, titre: "Les infractions aux régimes des armes et munitions", shortLabel: "Armes et munitions" },
  { numero: 8, titre: "Les libertés publiques", shortLabel: "Libertés publiques" },
  { numero: 9, titre: "De la loi pénale, de la responsabilité pénale", shortLabel: "Loi pénale et responsabilité" },
  { numero: 10, titre: "La sanction", shortLabel: "Sanction" },
  { numero: 11, titre: "Les cadres juridiques et les actes de la mission de police judiciaire", shortLabel: "Police judiciaire" },
  { numero: 12, titre: "L'instruction préparatoire, les mandats de justice, le contrôle judiciaire, la détention provisoire", shortLabel: "Instruction et mandats" },
  { numero: 13, titre: "Les juridictions de jugement, l’exécution des décisions de justice", shortLabel: "Juridictions de jugement" },
  { numero: 14, titre: "Action publique, action civile, police judiciaire", shortLabel: "Action publique et civile" },
  { numero: 15, titre: "La nullité des actes de procédure", shortLabel: "Nullités" },
];

/**
 * Chapitres du programme Fondamentaux (banque de questions du lot
 * exceptionnel, 2026-12-30). Espace de numérotation distinct des thèmes de
 * fascicules ci-dessus : numero = 100 + chapitre de la fiche cours, pour ne
 * jamais confondre un chapitre Fondamentaux avec un thème de fascicule de
 * même numéro. Titres repris des fiches `content/cours/*.md`.
 */
export const fondamentauxChapitreThemes: PublicTheme[] = [
  { numero: 101, titre: "L'enquête de flagrance", shortLabel: 'Flagrance' },
  { numero: 102, titre: "L'enquête préliminaire", shortLabel: 'Préliminaire' },
  { numero: 103, titre: "L'information judiciaire", shortLabel: 'Information judiciaire' },
  { numero: 104, titre: 'Acteurs, statut, direction et contrôle de la police judiciaire', shortLabel: 'Police judiciaire' },
  { numero: 105, titre: 'La garde à vue', shortLabel: 'Garde à vue' },
  { numero: 106, titre: 'Perquisitions, visites et saisies', shortLabel: 'Perquisitions et saisies' },
  { numero: 107, titre: 'Auditions, mineurs, expertises', shortLabel: 'Auditions' },
  { numero: 108, titre: 'Identité, rétention, interpellation', shortLabel: "Contrôle d'identité" },
  { numero: 109, titre: "Réquisition, commission rogatoire, actes d'enquête", shortLabel: 'Réquisitions et CR' },
  { numero: 110, titre: 'Action publique, opportunité, politique pénale', shortLabel: 'Action publique' },
  { numero: 111, titre: 'Parquet, instruction : cadre général', shortLabel: 'Parquet et instruction' },
  { numero: 112, titre: 'JLD, détention provisoire, mandats de justice', shortLabel: 'JLD et mandats' },
  { numero: 113, titre: "Mise en examen, juge d'instruction", shortLabel: 'Mise en examen' },
  { numero: 114, titre: 'Renvoi, jugement, juridictions répressives', shortLabel: 'Juridictions de jugement' },
  { numero: 115, titre: "Cour d'assises, appel, procédures spéciales", shortLabel: 'Assises et appel' },
  { numero: 116, titre: 'La nullité des actes de procédure', shortLabel: 'Nullités' },
  { numero: 117, titre: 'La classification tripartite et application de la loi', shortLabel: 'Classification tripartite' },
  { numero: 118, titre: 'La responsabilité pénale des personnes physiques', shortLabel: 'Responsabilité pénale' },
  { numero: 119, titre: "Les causes d'irresponsabilité et d'atténuation", shortLabel: 'Irresponsabilité et atténuation' },
  { numero: 120, titre: "Usage des armes par les forces de l'ordre", shortLabel: 'Usage des armes' },
  { numero: 121, titre: "Complicité, coaction, concours d'infractions", shortLabel: 'Complicité et concours' },
  { numero: 122, titre: "Tentative, récidive, circonstances, causes d'aggravation", shortLabel: 'Tentative et récidive' },
  { numero: 123, titre: 'Personne morale, mineurs (général DPG)', shortLabel: 'Personne morale et mineurs' },
  { numero: 124, titre: 'Peines : principes, modes, individuation', shortLabel: 'Peines' },
  { numero: 125, titre: "Prescription, amnistie, extinction de l'action", shortLabel: 'Prescription et extinction' },
  { numero: 126, titre: 'Sanction pénale, mesures, règles communes de sûreté', shortLabel: 'Sanction pénale' },
  { numero: 127, titre: 'Homicides, atteintes à la vie', shortLabel: 'Homicides' },
  { numero: 128, titre: 'Atteintes involontaires, mise en danger', shortLabel: 'Atteintes involontaires' },
  { numero: 129, titre: 'Enlèvement, séquestration', shortLabel: 'Enlèvement et séquestration' },
  { numero: 130, titre: 'Violences, menaces, harcèlement', shortLabel: 'Violences et menaces' },
  { numero: 131, titre: 'Viol et agressions sexuelles', shortLabel: 'Viol et agressions sexuelles' },
  { numero: 132, titre: 'Mineurs, famille, mœurs, proxénétisme', shortLabel: 'Mineurs et famille' },
  { numero: 133, titre: 'Atteintes aux biens, recel, destructions', shortLabel: 'Atteintes aux biens' },
  { numero: 134, titre: 'Vol, escroquerie, abus de confiance, extorsion', shortLabel: 'Vol et escroquerie' },
  { numero: 135, titre: 'Stupéfiants : usage, détention, courses', shortLabel: 'Stupéfiants — usage' },
  { numero: 136, titre: 'Stupéfiants : trafic, bandes, blanchiment', shortLabel: 'Stupéfiants — trafic' },
  { numero: 137, titre: 'Infractions à la circulation routière', shortLabel: 'Circulation routière' },
  { numero: 138, titre: "Atteintes à l'autorité, corruptions, fausses", shortLabel: 'Autorité et corruption' },
  { numero: 139, titre: 'Atteintes à la nation, terrorisme, paix publique', shortLabel: 'Nation et terrorisme' },
  { numero: 140, titre: 'Armes, matériels de guerre, munitions', shortLabel: 'Armes et munitions' },
  { numero: 141, titre: 'Traite, atteintes à la dignité, prostitution (hors 31/32)', shortLabel: 'Dignité de la personne' },
  { numero: 142, titre: 'Infractions numériques, cyberdélinquance', shortLabel: 'Infractions numériques' },
  { numero: 143, titre: 'Blanchiment, économie, DPS transversal', shortLabel: 'Blanchiment' },
  { numero: 144, titre: 'Actualisation législative 2025', shortLabel: 'Actualisation 2025' },
  { numero: 145, titre: 'Outils, méthode et entraînement oral', shortLabel: 'Méthode oral' },
  { numero: 146, titre: 'Dernière ligne droite, session 2026', shortLabel: 'Session 2026' },
];

/** Métadonnées d'affichage d'un thème, tous espaces de numérotation confondus. */
export function themeMeta(numero: number): PublicTheme | undefined {
  return (
    publicThemes.find((t) => t.numero === numero) ??
    fondamentauxChapitreThemes.find((t) => t.numero === numero)
  );
}

export function themeShortLabel(numero: number): string {
  return themeMeta(numero)?.shortLabel ?? 'Thème du programme';
}
