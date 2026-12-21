import { NextResponse } from 'next/server';

import { getSession } from '@/features/account/controllers/get-session';
import { readJsonBody } from '@/features/entrainement/route-handler';
import { fetchCadresProgressMap, isStepUnlocked } from '@/features/parcours/cadres-progress';
import {
  CadresQuizError,
  createCadresQuizSession,
  defaultCadresDeps,
  isCadresQuizStep,
} from '@/features/parcours/cadres-quiz-server';

/**
 * Émission d'une session du mini-QCM Cadres d'enquête : propositions
 * mélangées côté serveur, aucune réponse ni explication dans le payload.
 * Accès : compte connecté et étape débloquée (progression du parcours).
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  const session = await getSession();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Non connecté' }, { status: 401, headers: NO_STORE });
  }
  if (typeof body.step !== 'string' || !isCadresQuizStep(body.step)) {
    return NextResponse.json({ error: 'Pas de quiz pour cette étape.' }, { status: 400, headers: NO_STORE });
  }
  const progress = await fetchCadresProgressMap(session.user.id);
  if (!isStepUnlocked(body.step, progress)) {
    return NextResponse.json({ error: 'Étape non débloquée' }, { status: 403, headers: NO_STORE });
  }
  try {
    const payload = createCadresQuizSession(`user:${session.user.id}`, body.step, defaultCadresDeps());
    return NextResponse.json(payload, { headers: NO_STORE });
  } catch (error) {
    if (error instanceof CadresQuizError) {
      return NextResponse.json({ error: error.message, code: error.code }, { status: error.status, headers: NO_STORE });
    }
    console.error('[cadres/session]', error);
    return NextResponse.json(
      { error: 'Erreur serveur, réessayez dans un instant.', code: 'server_error' },
      { status: 500, headers: NO_STORE }
    );
  }
}
