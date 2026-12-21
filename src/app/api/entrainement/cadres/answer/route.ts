import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

import { getSession } from '@/features/account/controllers/get-session';
import { readJsonBody } from '@/features/entrainement/route-handler';
import { fetchCadresProgressMap, isStepUnlocked, upsertCadresQuizResult } from '@/features/parcours/cadres-progress';
import {
  CadresQuizError,
  defaultCadresDeps,
  gradeCadresQuiz,
  isCadresQuizStep,
} from '@/features/parcours/cadres-quiz-server';

/**
 * Correction du mini-QCM Cadres d'enquête : la bonne réponse et
 * l'explication ne sont livrées qu'ici, après la réponse du candidat,
 * pour les questions de la session signée qui lui a été distribuée.
 * Le score est persisté dans la progression du parcours (comme
 * l'ancienne action serveur, qu'elle remplace).
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  const session = await getSession();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Non connecté' }, { status: 401, headers: NO_STORE });
  }
  if (
    typeof body.step !== 'string' ||
    !isCadresQuizStep(body.step) ||
    typeof body.sessionToken !== 'string' ||
    !Array.isArray(body.answers) ||
    !body.answers.every((a) => typeof a === 'number' && Number.isInteger(a))
  ) {
    return NextResponse.json({ error: 'Réponses incomplètes.' }, { status: 400, headers: NO_STORE });
  }
  const progress = await fetchCadresProgressMap(session.user.id);
  if (!isStepUnlocked(body.step, progress)) {
    return NextResponse.json({ error: 'Étape non débloquée' }, { status: 403, headers: NO_STORE });
  }
  try {
    const graded = gradeCadresQuiz(
      `user:${session.user.id}`,
      {
        sessionToken: body.sessionToken,
        step: body.step,
        answers: body.answers as number[],
      },
      defaultCadresDeps()
    );
    const { error, passed, bestScore } = await upsertCadresQuizResult(session.user.id, body.step, graded.scorePct);
    if (error) {
      return NextResponse.json({ error, code: 'server_error' }, { status: 500, headers: NO_STORE });
    }
    revalidatePath('/entrainement/parcours/cadres-enquetes');
    revalidatePath(`/entrainement/parcours/cadres-enquetes/${body.step}`);
    return NextResponse.json({ ...graded, passed, bestScore }, { headers: NO_STORE });
  } catch (error) {
    if (error instanceof CadresQuizError) {
      return NextResponse.json({ error: error.message, code: error.code }, { status: error.status, headers: NO_STORE });
    }
    console.error('[cadres/answer]', error);
    return NextResponse.json(
      { error: 'Erreur serveur, réessayez dans un instant.', code: 'server_error' },
      { status: 500, headers: NO_STORE }
    );
  }
}
