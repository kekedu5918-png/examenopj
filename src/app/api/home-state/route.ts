import { NextResponse } from 'next/server';

import { getHomeState } from '@/features/account/controllers/get-home-resume';

/**
 * États personnalisés de l'accueil (bloc « Reprendre » et état
 * FRÉQUENCE du visiteur connecté), chargés côté client après le
 * premier rendu.
 *
 * STRICTEMENT personnel : `private, no-store`, jamais mis en cache.
 * C'est ce qui permet au HTML de `/` d'être, lui, public et cacheable
 * en ISR : il ne contient aucune donnée de session (même mécanisme que
 * `/api/header-state`, lot cache du 2026-12-23).
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const { resume, frequence } = await getHomeState();
  return NextResponse.json(
    { resume, frequence },
    {
      headers: {
        'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
        Vary: 'Cookie',
      },
    },
  );
}
