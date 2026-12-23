import { NextResponse } from 'next/server';

import { getEnqueteDocRender } from '@/data/enquete-content';
import { getEnqueteById } from '@/data/enquetes-data';
import { getEnqueteComplete } from '@/data/enquetes-premium';
import type { EnqueteDocRender } from '@/data/enquetes-types';
import { getContentAccess } from '@/features/access/get-content-access';

/**
 * Contenu complet d'une enquête Premium (documents rendus + enquête
 * complète corrigée), servi uniquement après vérification serveur de
 * l'accès (`getContentAccess`, tier `full` = abonnement, Pass ou essai).
 *
 * Depuis le lot cap-9-2, la page `/enquetes/[slug]` est en ISR : son
 * HTML public ne contient que le teaser des enquêtes Premium. Le
 * contenu débloqué transite par cette route `private, no-store`,
 * jamais par le HTML/RSC cacheable ni par un bundle client (même
 * discipline que `/api/premium/atelier-pv`).
 */
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, private' } as const;

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const enquete = getEnqueteById(params.slug);
  if (!enquete) {
    return NextResponse.json({ error: 'Enquête introuvable.' }, { status: 404, headers: NO_STORE });
  }

  if (enquete.premium) {
    const access = await getContentAccess();
    if (access.tier !== 'full') {
      return NextResponse.json({ error: 'Abonnement Premium requis.' }, { status: 403, headers: NO_STORE });
    }
  }

  const docRenders: Record<string, EnqueteDocRender | null> = {};
  for (const doc of enquete.documents) {
    docRenders[doc.id] = getEnqueteDocRender(enquete.id, doc.id);
  }
  const complete = getEnqueteComplete(enquete.id) ?? null;

  return NextResponse.json({ docRenders, complete }, { headers: NO_STORE });
}
