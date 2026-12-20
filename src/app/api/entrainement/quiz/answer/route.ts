import { handleEntrainement, readJsonBody } from '@/features/entrainement/route-handler';
import { EntrainementError, gradeQuizAnswer } from '@/features/entrainement/server';

/**
 * Correction d'une réponse : la bonne réponse et l'explication ne sont
 * livrées qu'ici, après la réponse du candidat, pour une question de la
 * session signée qui lui a été distribuée.
 */
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  return handleEntrainement((actor, deps) => {
    if (typeof body.sessionToken !== 'string' || typeof body.questionId !== 'string') {
      throw new EntrainementError('invalid_request', 400, 'Session ou question manquante.');
    }
    return gradeQuizAnswer(
      actor,
      {
        sessionToken: body.sessionToken,
        questionId: body.questionId,
        selectedIndex: typeof body.selectedIndex === 'number' ? body.selectedIndex : undefined,
        hardcoreText: typeof body.hardcoreText === 'string' ? body.hardcoreText : undefined,
      },
      deps,
    );
  });
}
