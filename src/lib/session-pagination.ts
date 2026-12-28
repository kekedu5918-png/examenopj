/**
 * Persistance de session des fenêtres de pagination des listes
 * (lot design « finitions », 2026-12-28).
 *
 * Problème relevé par l'évaluation de la direction A : sur /essentiel
 * et /infractions, la fenêtre élargie (30 → 60 → 90…) était perdue au
 * retour depuis une fiche — le composant se remontait à 30 et la
 * restauration de scroll du navigateur retombait sur une page redevenue
 * courte. La fenêtre (et, sur /essentiel, la recherche) est donc
 * conservée en `sessionStorage` : même onglet, même session de
 * révision, restauration à l'identique au retour ; un nouvel onglet ou
 * une nouvelle session repart de la première fenêtre.
 *
 * Toutes les lectures/écritures sont défensives (mode privé, quota) :
 * en cas d'échec, la liste fonctionne comme avant, sans persistance.
 */

const PREFIX = 'examenopj:pagination:';

export function readSessionVisibleCount(
  key: string,
  pageSize: number,
  max: number,
): number | null {
  try {
    const raw = window.sessionStorage.getItem(`${PREFIX}${key}:count`);
    if (!raw) return null;
    const n = Number(raw);
    if (!Number.isFinite(n) || n < pageSize) return null;
    const capped = Math.min(n, Math.max(pageSize, Math.ceil(max / pageSize) * pageSize));
    return Math.ceil(capped / pageSize) * pageSize;
  } catch {
    return null;
  }
}

export function writeSessionVisibleCount(key: string, count: number): void {
  try {
    window.sessionStorage.setItem(`${PREFIX}${key}:count`, String(count));
  } catch {
    // Stockage indisponible : la pagination reste fonctionnelle.
  }
}

export function readSessionState<T>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(`${PREFIX}${key}:state`);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeSessionState(key: string, value: unknown): void {
  try {
    window.sessionStorage.setItem(`${PREFIX}${key}:state`, JSON.stringify(value));
  } catch {
    // Stockage indisponible : la pagination reste fonctionnelle.
  }
}
