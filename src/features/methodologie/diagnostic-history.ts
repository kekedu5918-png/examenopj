/**
 * Historique du diagnostic méthodologie — persistance locale uniquement.
 *
 * Il n'existe aucune table Supabase pour les résultats de diagnostic, et
 * ce lot n'en crée pas : comme le miroir local du planning « Par cœur »
 * (`PAR_COEUR_STORAGE_KEY`), l'historique vit dans le navigateur et doit
 * être étiqueté honnêtement « sur cet appareil ». Rien n'est inventé :
 * seules les entrées réellement enregistrées par un diagnostic terminé
 * sur cet appareil sont affichées, et l'évolution n'est calculée qu'à
 * partir de deux entrées réelles au minimum.
 */

import type { ProfilDiagnostic } from './data';

export const DIAGNOSTIC_HISTORY_STORAGE_KEY = 'opj-methodologie-diagnostic-v1' as const;

/** Nombre maximal d'entrées conservées (les plus récentes). */
export const DIAGNOSTIC_HISTORY_MAX = 20;

export type DiagnosticHistoryEntry = {
  /** Horodatage ISO de la fin du diagnostic. */
  completedAt: string;
  /** Jour Europe/Paris de la fin du diagnostic (`YYYY-MM-DD`). */
  parisDay: string;
  profil: ProfilDiagnostic;
  /** Étape d'entrée recommandée au moment du diagnostic. */
  etapeRecommandee: number;
};

export type DiagnosticHistoryPayload = { v: 1; entries: DiagnosticHistoryEntry[] };

function isPart(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1;
}

function sanitizeEntry(raw: unknown): DiagnosticHistoryEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const e = raw as Record<string, unknown>;
  const profil = e.profil as Record<string, unknown> | null;
  if (!profil || typeof profil !== 'object') return null;
  if (!isPart(profil.connaissances) || !isPart(profil.methode) || !isPart(profil.temps)) return null;
  if (typeof e.completedAt !== 'string' || Number.isNaN(new Date(e.completedAt).getTime())) return null;
  if (typeof e.parisDay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(e.parisDay)) return null;
  if (!Number.isInteger(e.etapeRecommandee) || (e.etapeRecommandee as number) < 0 || (e.etapeRecommandee as number) > 5) return null;
  return {
    completedAt: e.completedAt,
    parisDay: e.parisDay,
    profil: {
      connaissances: profil.connaissances,
      methode: profil.methode,
      temps: profil.temps,
    },
    etapeRecommandee: e.etapeRecommandee as number,
  };
}

/** Ne garde que des entrées saines, triées de la plus ancienne à la plus récente. */
export function sanitizeDiagnosticHistory(raw: unknown): DiagnosticHistoryEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map(sanitizeEntry)
    .filter((e): e is DiagnosticHistoryEntry => e !== null)
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt))
    .slice(-DIAGNOSTIC_HISTORY_MAX);
}

export function parseDiagnosticHistoryPayload(raw: string | null): DiagnosticHistoryPayload {
  if (!raw) return { v: 1, entries: [] };
  try {
    const p = JSON.parse(raw) as Partial<DiagnosticHistoryPayload>;
    if (p?.v !== 1) return { v: 1, entries: [] };
    return { v: 1, entries: sanitizeDiagnosticHistory(p.entries) };
  } catch {
    return { v: 1, entries: [] };
  }
}

/** Ajoute un résultat réel en fin d'historique (plafonné, ordre chronologique). */
export function appendDiagnosticEntry(
  entries: readonly DiagnosticHistoryEntry[],
  entry: DiagnosticHistoryEntry,
): DiagnosticHistoryEntry[] {
  const clean = sanitizeEntry(entry);
  if (!clean) return [...entries];
  return [...entries, clean]
    .sort((a, b) => a.completedAt.localeCompare(b.completedAt))
    .slice(-DIAGNOSTIC_HISTORY_MAX);
}

export type DiagnosticEvolution = {
  /** Nombre d'entrées réelles comparées. */
  count: number;
  first: DiagnosticHistoryEntry;
  latest: DiagnosticHistoryEntry;
  /** Écart dernier − premier, par axe (parts de 0 à 1, peut être négatif). */
  delta: ProfilDiagnostic;
};

/**
 * Évolution entre le premier et le dernier diagnostic enregistrés.
 * `null` tant qu'il n'y a pas au moins deux entrées réelles : on
 * n'affiche jamais une tendance fabriquée à partir d'un seul point.
 */
export function diagnosticEvolution(
  entries: readonly DiagnosticHistoryEntry[],
): DiagnosticEvolution | null {
  if (entries.length < 2) return null;
  const first = entries[0];
  const latest = entries[entries.length - 1];
  return {
    count: entries.length,
    first,
    latest,
    delta: {
      connaissances: latest.profil.connaissances - first.profil.connaissances,
      methode: latest.profil.methode - first.profil.methode,
      temps: latest.profil.temps - first.profil.temps,
    },
  };
}
