import type { HomeResume } from '@/components/home/home-page-client';

/**
 * Validation de la réponse de `/api/home-state` avant application.
 *
 * Extraite de `home-page-personalized.tsx` (lot « hub en récit
 * d'usage », 2026-12-29) pour être partagée sans couplage : le hub
 * /entrainement lit le même état de reprise que l'accueil connecté —
 * mêmes libellés, mêmes chiffres — mais ne doit pas embarquer tout le
 * client de l'accueil dans son bundle pour un parseur. Toute réponse
 * malformée est rejetée : l'écran reste sur sa version anonyme plutôt
 * que d'afficher des données incohérentes (même discipline que
 * `parseHeaderState`).
 */
export function parseHomeResume(value: unknown): HomeResume | null {
  if (typeof value !== 'object' || value === null) return null;
  const resume = (value as { resume?: unknown }).resume;
  if (resume === null || resume === undefined) return null;
  if (typeof resume !== 'object') return null;
  const r = resume as Record<string, unknown>;
  const next = r.nextAction as Record<string, unknown> | null;
  if (!next || typeof next !== 'object') return null;
  if (
    typeof next.label !== 'string' ||
    typeof next.detail !== 'string' ||
    typeof next.href !== 'string' ||
    typeof next.ctaLabel !== 'string' ||
    typeof r.questsDone !== 'number' ||
    typeof r.questsTotal !== 'number' ||
    typeof r.dueToday !== 'number'
  ) {
    return null;
  }
  const weakest = r.weakestTheme as Record<string, unknown> | null;
  return {
    displayName: typeof r.displayName === 'string' ? r.displayName : null,
    // Boussole du jour J (Lot 1) : champs optionnels — une réponse
    // antérieure au lot (ou malformée sur ces seuls champs) retombe
    // sur `null`, jamais sur un rejet de tout l'état de reprise.
    compassLine: typeof r.compassLine === 'string' ? r.compassLine : null,
    missionDurationLabel:
      typeof r.missionDurationLabel === 'string' ? r.missionDurationLabel : null,
    nextAction: {
      label: next.label,
      detail: next.detail,
      href: next.href,
      ctaLabel: next.ctaLabel,
    },
    questsDone: r.questsDone,
    questsTotal: r.questsTotal,
    dueToday: r.dueToday,
    weakestTheme:
      weakest && typeof weakest.titre === 'string' && typeof weakest.bestPercent === 'number' && typeof weakest.href === 'string'
        ? { titre: weakest.titre, bestPercent: weakest.bestPercent, href: weakest.href }
        : null,
  };
}
