import { NextResponse } from 'next/server';

import { getPricingState } from '@/features/pricing/controllers/get-pricing-state';

/**
 * État tarifaire personnalisé (connexion, Pass actif, abonnement),
 * chargé côté client après le premier rendu de `/pricing`.
 *
 * STRICTEMENT personnel : `private, no-store`, jamais mis en cache.
 * C'est ce qui permet au HTML de `/pricing` d'être, lui, public et
 * cacheable en ISR (même mécanisme que `/api/header-state`).
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const state = await getPricingState();
  return NextResponse.json(state, {
    headers: {
      'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
      Vary: 'Cookie',
    },
  });
}
