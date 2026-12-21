import { NextResponse } from 'next/server';

import { gradeMethodeAnswer, methodeQuestionDTOs } from '@/features/methodologie/diagnostic-questions';

/**
 * Diagnostic d’entrée méthodologie — QCM méthode : questions sans
 * réponse en GET, correction après réponse en POST. Les bonnes
 * réponses ne quittent jamais le serveur avant la réponse du candidat.
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function GET() {
  return NextResponse.json({ questions: methodeQuestionDTOs() }, { headers: NO_STORE });
}

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    const parsed = (await request.json()) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    /* corps invalide : rejeté ci-dessous */
  }
  if (typeof body.questionId !== 'string' || typeof body.answerId !== 'string') {
    return NextResponse.json(
      { error: 'Question ou réponse manquante.', code: 'invalid_request' },
      { status: 400, headers: NO_STORE },
    );
  }
  const feedback = gradeMethodeAnswer(body.questionId, body.answerId);
  if (!feedback) {
    return NextResponse.json(
      { error: 'Question introuvable.', code: 'invalid_request' },
      { status: 404, headers: NO_STORE },
    );
  }
  return NextResponse.json(feedback, { headers: NO_STORE });
}
