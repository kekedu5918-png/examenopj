/**
 * Sélection équilibrée des sessions d'entraînement (fonctions pures).
 *
 * La banque est inégale par thème (quiz : de 4 à 34 questions selon le
 * thème avant renfort ; flashcards : thèmes absents ou sur-représentés).
 * Un tirage uniforme dans le pool global noie les thèmes faibles : la
 * sélection « tout mélangé » et « par domaine » est donc stratifiée —
 * round-robin entre thèmes, chaque thème présent contribue à tour de
 * rôle, en commençant par les thèmes les moins fournis. Une session de
 * 10 questions couvre ainsi 10 thèmes distincts au lieu de répéter les
 * thèmes dominants. Le renfort de contenu (thèmes faibles portés à au
 * moins 10 questions) complète ce rééquilibrage, il ne le remplace pas.
 */

export type Rng = () => number;

export function shuffleWith<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/**
 * Round-robin stratifié par thème : les thèmes les moins fournis passent
 * en premier à chaque tour, l'ordre interne de chaque thème est mélangé.
 * Sans doublon ; `limit` borne le résultat (défaut : tout le pool).
 */
export function balancedByTheme<T extends { theme: number }>(
  pool: readonly T[],
  limit: number,
  rng: Rng = Math.random,
): T[] {
  if (limit <= 0 || pool.length === 0) return [];
  const byTheme = new Map<number, T[]>();
  for (const item of pool) {
    const list = byTheme.get(item.theme);
    if (list) list.push(item);
    else byTheme.set(item.theme, [item]);
  }
  // Thèmes faibles d'abord ; à taille égale, ordre mélangé pour ne pas
  // toujours servir les mêmes thèmes en tête de session.
  const themes = shuffleWith([...byTheme.entries()], rng)
    .sort((a, b) => a[1].length - b[1].length)
    .map(([theme, items]) => ({ theme, queue: shuffleWith(items, rng) }));

  const out: T[] = [];
  let progressed = true;
  while (out.length < limit && progressed) {
    progressed = false;
    for (const entry of themes) {
      if (out.length >= limit) break;
      const next = entry.queue.shift();
      if (next) {
        out.push(next);
        progressed = true;
      }
    }
  }
  return out;
}

/**
 * Règle de distribution par notion (banque Fondamentaux, lot
 * exceptionnel 2026-12-30) : une même session ne contient jamais deux
 * questions portant la même `notion`. Le pool est parcouru dans son
 * ordre de sélection (déjà mélangé / stratifié) et seule la première
 * occurrence de chaque notion est conservée ; les questions sans
 * notion (banque historique) ne sont jamais bloquées par cette règle.
 * Fonction pure, appliquée par `createQuizSession` sur le pool final,
 * quel que soit le mode (global, domaine, module, file d'erreurs).
 */
export function dedupeByNotion<T extends { notion?: string }>(pool: readonly T[]): T[] {
  const seen = new Set<string>();
  return pool.filter((item) => {
    const notion = item.notion?.trim();
    if (!notion) return true;
    if (seen.has(notion)) return false;
    seen.add(notion);
    return true;
  });
}

/** Compteurs par thème, triés par numéro (affichage couverture/setup). */
export function countByTheme<T extends { theme: number }>(
  pool: readonly T[],
): Array<{ numero: number; count: number }> {
  const counts = new Map<number, number>();
  for (const item of pool) counts.set(item.theme, (counts.get(item.theme) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([numero, count]) => ({ numero, count }));
}
