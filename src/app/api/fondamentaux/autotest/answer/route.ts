import { NextResponse } from 'next/server';

import { AutotestError, gradeAutotestAnswer } from '@/features/fondamentaux-autotest/server';

/**
 * Correction d'une réponse d'auto-test : bonne réponse, explication et
 * article ne sont livrés qu'ici, après la réponse du candidat, pour une
 * question de la session signée qui lui a été distribuée.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    const parsed = (await request.json()) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    /* corps invalide : validation ci-dessous */
  }
  try {
    if (
      typeof body.sessionToken !== 'string' ||
      typeof body.questionId !== 'string' ||
      typeof body.selectedIndex !== 'number'
    ) {
      throw new AutotestError('invalid_request', 400, 'Session, question ou réponse manquante.');
    }
    return NextResponse.json(
      gradeAutotestAnswer({
        sessionToken: body.sessionToken,
        questionId: body.questionId,
        selectedIndex: body.selectedIndex,
      }),
      { headers: NO_STORE },
    );
  } catch (error) {
    if (error instanceof AutotestError) {
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status: error.status, headers: NO_STORE },
      );
    }
    console.error('[fondamentaux-autotest]', error);
    return NextResponse.json(
      { error: 'Erreur serveur, réessayez dans un instant.', code: 'server_error' },
      { status: 500, headers: NO_STORE },
    );
  }
}
