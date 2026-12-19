/**
 * Logique pure de fusion progression locale -> compte (« Je maîtrise »).
 * Aucune dépendance Supabase ici : testable unitairement.
 */

export type MasteryRow = { infraction_id: string; mastered: boolean };

/** Plafond défensif pour la liste locale envoyée par le client. */
export const MASTERY_LOCAL_IDS_MAX = 500;

/**
 * Nettoie les ids locaux : strings uniquement, dédupliqués, présents au
 * catalogue, plafonnés. Les ids périmés (catalogue réordonné) sont écartés.
 */
export function sanitizeLocalMasteryIds(input: unknown, catalogIds: ReadonlySet<string>): string[] {
  if (!Array.isArray(input)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of input) {
    if (typeof raw !== 'string') continue;
    if (!catalogIds.has(raw) || seen.has(raw)) continue;
    seen.add(raw);
    out.push(raw);
    if (out.length >= MASTERY_LOCAL_IDS_MAX) break;
  }
  return out;
}

/**
 * Fusion insert-only : les ids locaux absents du serveur sont à insérer
 * (mastered=true) ; les ids déjà présents, true ou false, ne sont jamais
 * écrasés. Une tombe (mastered=false) exclut donc l'id de l'effectif,
 * même si un appareil périmé le contient encore en local.
 */
export function planMasteryMerge(
  serverRows: MasteryRow[],
  localIds: string[],
): { toInsert: string[]; effectiveIds: string[] } {
  const server = new Map(serverRows.map((r) => [r.infraction_id, r.mastered]));
  const toInsert = localIds.filter((id) => !server.has(id));
  const effective = new Set<string>();
  for (const [id, mastered] of server) {
    if (mastered) effective.add(id);
  }
  for (const id of toInsert) effective.add(id);
  return { toInsert, effectiveIds: [...effective] };
}
