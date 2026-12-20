import { handleEntrainement, readJsonBody } from '@/features/entrainement/route-handler';
import { createQuizSession, EntrainementError } from '@/features/entrainement/server';
import type { QuizAnswerMode, QuizDomaine, QuizMode } from '@/features/entrainement/types';

/**
 * Émission d'une session de quiz : sélection équilibrée côté serveur,
 * propositions mélangées, aucune réponse ni explication dans le payload.
 * En gratuit, chaque question émise réserve une unité du quota du jour.
 */
export const dynamic = 'force-dynamic';

const MODES: QuizMode[] = ['global', 'module', 'domain'];
const DOMAINES: QuizDomaine[] = ['DPS', 'DPG', 'Procédure pénale'];
const LIMITS = [10, 20, 30, 'all'] as const;

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  return handleEntrainement((actor, deps) => {
    const mode = MODES.includes(body.mode as QuizMode) ? (body.mode as QuizMode) : 'global';
    const answerMode: QuizAnswerMode = body.answerMode === 'hardcore' ? 'hardcore' : 'mcq';
    const limit = LIMITS.includes(body.limit as (typeof LIMITS)[number])
      ? (body.limit as (typeof LIMITS)[number])
      : 10;
    const theme =
      typeof body.theme === 'number' && Number.isInteger(body.theme) ? body.theme : undefined;
    const domain = DOMAINES.includes(body.domain as QuizDomaine)
      ? (body.domain as QuizDomaine)
      : undefined;
    const mistakeIds = Array.isArray(body.mistakeIds)
      ? body.mistakeIds.filter((id): id is string => typeof id === 'string')
      : undefined;
    if (mode === 'module' && theme == null && !mistakeIds?.length) {
      throw new EntrainementError('invalid_request', 400, 'Thème manquant pour ce mode.');
    }
    if (mode === 'domain' && !domain && !mistakeIds?.length) {
      throw new EntrainementError('invalid_request', 400, 'Domaine manquant pour ce mode.');
    }
    return createQuizSession(actor, { mode, theme, domain, limit, answerMode, mistakeIds }, deps);
  });
}
