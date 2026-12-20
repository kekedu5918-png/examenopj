import { handleEntrainement, readJsonBody } from '@/features/entrainement/route-handler';
import { EntrainementError, revealFlashcard } from '@/features/entrainement/server';

/**
 * Révélation du verso d'une carte du deck distribué, au retournement.
 * Seule la facette interrogée est livrée.
 */
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  return handleEntrainement((actor, deps) => {
    if (typeof body.sessionToken !== 'string' || typeof body.cardId !== 'string') {
      throw new EntrainementError('invalid_request', 400, 'Session ou carte manquante.');
    }
    return revealFlashcard(actor, { sessionToken: body.sessionToken, cardId: body.cardId }, deps);
  });
}
