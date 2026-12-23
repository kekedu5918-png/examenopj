import { NextResponse } from 'next/server';

import { getHomeResume } from '@/features/account/controllers/get-home-resume';

/**
 * État personnalisé de l'accueil (bloc « Reprendre » du visiteur
 * connecté), chargé côté client après le premier rendu.
 *
 * STRICTEMENT personnel : `private, no-store`, jamais mis en cache.
 * C'est ce qui permet au HTML de `/` d'être, lui, public et cacheable
 * en ISR : il ne contient aucune donnée de session (même mécanisme que
 * `/api/header-state`, lot cache du 2026-12-23).
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  const resume = await getHomeResume();
  return NextResponse.json(
    { resume },
    {
      headers: {
        'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
        Vary: 'Cookie',
      },
    },
  );
}
