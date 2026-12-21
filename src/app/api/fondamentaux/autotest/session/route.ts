import { NextResponse } from 'next/server';

import { AutotestError, createAutotestSession } from '@/features/fondamentaux-autotest/server';

/**
 * Distribution de l'auto-test d'une fiche fondamentaux procédure :
 * questions et propositions mélangées, sans bonne réponse ni explication.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function POST(request: Request) {
  let slug = '';
  try {
    const body = (await request.json()) as { slug?: unknown };
    if (typeof body?.slug === 'string') slug = body.slug;
  } catch {
    /* corps invalide : slug vide, rejeté ci-dessous */
  }
  try {
    if (!slug) throw new AutotestError('invalid_request', 400, 'Fiche manquante.');
    return NextResponse.json(createAutotestSession(slug), { headers: NO_STORE });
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
