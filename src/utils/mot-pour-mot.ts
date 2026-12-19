import type { InfractionCatalogItem } from '@/data/recapitulatif-data';

/**
 * Extraction « mot pour mot » : dans les tableaux de synthèse DPG/DPS
 * (PDF du candidat), les formulations à savoir par cœur sont mises en
 * évidence — nom et article en gras, éléments matériel et moral en
 * capitales, parfois en gras. Les fiches du site reprennent cette
 * convention : segments `**…**` et/ou segments en capitales.
 * On ne garde donc que ces segments, jamais le détail en minuscules.
 */

function cleanSegment(s: string): string {
  return s
    .replace(/\*\*/g, '')
    .replace(/^[\s•·–—-]+/, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[;.]$/, '')
    .trim();
}

function isMostlyUppercase(s: string): boolean {
  const letters = s.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
  if (letters.length < 3) return false;
  const upper = letters.replace(/[^A-ZÀ-ÖØ-Þ]/g, '');
  return upper.length / letters.length >= 0.7;
}

/** Segments « à savoir par cœur » d'un champ matériel ou moral. */
export function extractMotPourMotSegments(text: string): string[] {
  if (!text?.trim()) return [];
  const out: string[] = [];
  const push = (raw: string) => {
    const seg = cleanSegment(raw);
    if (seg.length >= 3 && !/^todo$/i.test(seg) && !out.includes(seg)) out.push(seg);
  };

  // Lignes et puces d'abord, puis séparateur « / » des récaps condensés.
  const chunks = text
    .split(/\n+/)
    .flatMap((line) => line.split(/\s+\/\s+/))
    .map((c) => c.trim())
    .filter(Boolean);

  for (const chunk of chunks) {
    const boldParts = [...chunk.matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1]!);
    if (boldParts.length > 0) {
      // Le gras est la formulation à réciter ; le reste du segment est du détail.
      boldParts.forEach(push);
      continue;
    }
    const cleaned = cleanSegment(chunk);
    if (isMostlyUppercase(cleaned)) push(cleaned);
  }
  return out;
}

export type MotPourMot = {
  materiel: string[];
  moral: string[];
  /** Au moins un élément matériel ET un élément moral mot pour mot. */
  complete: boolean;
  /** Au moins un élément mot pour mot, quel qu'il soit. */
  hasData: boolean;
};

export function getMotPourMot(item: Pick<InfractionCatalogItem, 'materiel' | 'moral'>): MotPourMot {
  const materiel = extractMotPourMotSegments(item.materiel);
  const moral = extractMotPourMotSegments(item.moral);
  return {
    materiel,
    moral,
    complete: materiel.length > 0 && moral.length > 0,
    hasData: materiel.length > 0 || moral.length > 0,
  };
}

export function motPourMotCoverage(items: InfractionCatalogItem[]): {
  total: number;
  complete: number;
  partial: number;
  missing: number;
} {
  let complete = 0;
  let partial = 0;
  for (const item of items) {
    const m = getMotPourMot(item);
    if (m.complete) complete += 1;
    else if (m.hasData) partial += 1;
  }
  return { total: items.length, complete, partial, missing: items.length - complete - partial };
}
