import type { QuizAnswerMode, QuizDomaine, QuizMode } from '@/features/entrainement/types';

export type { QuizAnswerMode, QuizDomaine, QuizMode };

/**
 * Utilitaires client du quiz : records locaux uniquement. La sélection
 * des questions, le mélange des propositions et la correction sont
 * serveur (`features/entrainement/server.ts`) — la banque et ses
 * réponses ne sont plus dans le bundle client.
 */
export function isThemeQuizMode(mode: QuizMode): boolean {
  return mode === 'module';
}

export function getQuizStorageKey(
  mode: QuizMode,
  theme?: number,
  domain?: QuizDomaine,
  answerMode: QuizAnswerMode = 'mcq'
): string {
  const suffix = answerMode === 'hardcore' ? ':hardcore' : '';
  if (isThemeQuizMode(mode) && theme != null) return `quiz-best-theme-${theme}${suffix}`;
  if (mode === 'domain' && domain) return `quiz-best-domain-${domain}${suffix}`;
  return `quiz-best-global${suffix}`;
}

export function readBestQuizPercent(key: string): number | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) ? n : null;
}

/** Enregistre le pourcentage si meilleur que l’existant ; retourne le record actuel après écriture. */
export function recordQuizBestPercent(key: string, percent: number): number {
  if (typeof window === 'undefined') return percent;
  const rounded = Math.round(percent * 10) / 10;
  const prev = readBestQuizPercent(key);
  if (prev == null || rounded > prev) {
    localStorage.setItem(key, String(rounded));
    return rounded;
  }
  return prev;
}

/** Clé localStorage : meilleur % de bonnes réponses sur un quiz thématique lié au module (`f01`, `f03`, …). */
export function getModuleQuizProgressStorageKey(moduleId: string): string {
  return `progress_${moduleId}`;
}

export type ModuleQuizProgressStored = { percent: number; updatedAt: number };

export function readModuleQuizProgress(moduleId: string): ModuleQuizProgressStored | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getModuleQuizProgressStorageKey(moduleId));
    if (!raw) return null;
    const p = JSON.parse(raw) as ModuleQuizProgressStored;
    if (typeof p.percent !== 'number' || !Number.isFinite(p.percent)) return null;
    return p;
  } catch {
    return null;
  }
}

/** Mémorise le meilleur pourcentage de réussite (session quiz thématique) pour affichage sur la fiche module. */
export function recordModuleQuizBestPercent(moduleId: string, percent: number): void {
  if (typeof window === 'undefined') return;
  const rounded = Math.round(percent * 10) / 10;
  const prev = readModuleQuizProgress(moduleId)?.percent ?? 0;
  const next = Math.max(prev, rounded);
  const payload: ModuleQuizProgressStored = { percent: next, updatedAt: Date.now() };
  try {
    localStorage.setItem(getModuleQuizProgressStorageKey(moduleId), JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('examenopj:module-quiz-progress', { detail: { moduleId } }));
  } catch {
    /* ignore */
  }
}
