import { NextResponse } from 'next/server';

import { resyncStripeCatalog } from '@/features/pricing/controllers/resync-stripe-catalog';

export const dynamic = 'force-dynamic';

/**
 * Resynchronisation manuelle du catalogue Stripe -> Supabase.
 *
 * Protégée par secret Bearer : `STRIPE_RESYNC_SECRET` si défini, sinon
 * `CRON_SECRET` (même convention que le cron e-mails). Sans secret configuré,
 * la route répond 501 et ne fait rien.
 *
 * Usage (par Kevin, après déploiement) :
 *   curl -X POST https://examenopj.fr/api/admin/stripe-resync \
 *     -H "Authorization: Bearer <CRON_SECRET>"
 * La réponse indique les produits/prix synchronisés, le prix retrouvé pour
 * chaque offre (mensuel 4,99 €, Pass 30 €) et les avertissements éventuels
 * (métadonnée price_card_variant manquante, offre introuvable).
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_RESYNC_SECRET || process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'STRIPE_RESYNC_SECRET / CRON_SECRET non configuré' },
      { status: 501 },
    );
  }
  if (req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await resyncStripeCatalog();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error('[stripe resync] échec', error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Resync impossible' },
      { status: 500 },
    );
  }
}
