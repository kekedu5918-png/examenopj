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

export function themeShortLabel(numero: number): string {
  return publicThemes.find((t) => t.numero === numero)?.shortLabel ?? 'Thème du programme';
}
