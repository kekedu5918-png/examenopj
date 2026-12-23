import { NextResponse } from 'next/server';

import { getHeaderState } from '@/features/account/controllers/get-header-state';

/**
 * État personnalisé de l'en-tête (session, Premium, série, XP, rappel
 * d'essai), chargé côté client après le premier rendu.
 *
 * STRICTEMENT personnel : `private, no-store`, jamais mis en cache par un
 * CDN, un proxy ou le service worker. C'est ce qui permet au HTML public
 * des pages d'être, lui, partagé et cacheable : il ne contient aucune de
 * ces données (voir le scénario anti-fuite dans le rapport du lot cache).
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const state = await getHeaderState();
  return NextResponse.json(state, {
    headers: {
      'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
      Vary: 'Cookie',
    },
  });
}
