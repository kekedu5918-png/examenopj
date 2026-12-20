/**
 * Métadonnées dérivées du frontmatter V3 pour le hub fondamentaux.
 */

/** Fascicules SDCP F08–F15 (tags `F08` … `F15`). */
const FASCICULE_TAG_RE = /^F(0[89]|1[0-5])$/;

export function extractFasciculeTag(tags: string[]): string | undefined {
  return tags.find((t) => FASCICULE_TAG_RE.test(t));
}

/** Tags internes / de production qui ne doivent jamais partir dans un payload public. */
const INTERNAL_TAG_RE = /^(synthèse-46|2F\.1\.[ab]|OPJ 2026|F\d{2}|Partie [IVX]+)$/;

export function isPublicTag(tag: string): boolean {
  return !INTERNAL_TAG_RE.test(tag);
}

/** Vitesse de lecture retenue pour un texte juridique dense (mots/minute). */
export const READING_WORDS_PER_MINUTE = 180;

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function collectStrings(value: unknown, out: string[]): void {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === 'object') {
    Object.values(value as Record<string, unknown>).forEach((v) => collectStrings(v, out));
  }
}

/**
 * Durée de lecture honnête : calculée sur le texte réellement affiché
 * (corps de la fiche + blocs + articles clés du frontmatter), à
 * 180 mots/minute, arrondie à la minute supérieure. Ne reprend pas les
 * durées déclaratives du plan, qui surestimaient le temps de lecture.
 */
export function estimateReadingMinutes(data: Record<string, unknown>, body: string): number {
  const parts: string[] = [body];
  collectStrings(data.blocs, parts);
  collectStrings(data.articlesCles, parts);
  const words = parts.reduce((sum, p) => sum + countWords(p), 0);
  return Math.max(1, Math.ceil(words / READING_WORDS_PER_MINUTE));
}
