import { NextResponse } from 'next/server';

import { parisDayId } from '@/lib/habit';
import { computeMissionMetrics, type MissionMetricsJournalRow } from '@/lib/mission-metrics';
import { getSupabaseAdminClient } from '@/libs/supabase/supabase-admin';
import type { SupabaseClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

/**
 * Mesures internes de la boucle de mission (plan « Duolingo / Apple »,
 * Lot 0) : agrégats du journal d'activité serveur — utilisateurs actifs
 * par jour, complétions de quêtes, retours J+1 / J+7. Aucun écran
 * candidat : une réponse JSON pour l'exploitation, protégée par le
 * secret Bearer `CRON_SECRET` (sans repli sur un secret d'un autre
 * périmètre). Sans secret configuré : 501, rien n'est lu.
 *
 * Usage (après déploiement) :
 *   curl https://examenopj.fr/api/admin/mission-metrics \
 *     -H "Authorization: Bearer <CRON_SECRET>"
 *
 * Fenêtre : les 60 derniers jours du journal (plafond de lecture
 * explicite ; au-delà, les taux anciens sortent de la fenêtre et le
 * champ `window` de la réponse dit exactement ce qui a été couvert).
 * Les agrégats sont rétrospectifs : l'historique du journal déjà écrit
 * donne la base « avant » des retours et de l'activité ; les taux de
 * vue/démarrage de mission, eux, n'existent que via les événements
 * PostHog émis à partir de ce lot (échantillon consentement).
 */
const WINDOW_DAYS = 60;
const ROW_LIMIT = 50_000;

export async function GET(req: Request) {
  // Secret unique de ce périmètre : `CRON_SECRET` (celui que Kevin
  // doit poser pour le Lot 6). Aucun repli sur le secret Stripe —
  // un secret d'un autre périmètre ne doit pas ouvrir les mesures
  // (correctif D4 de l'évaluation indépendante).
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'CRON_SECRET non configuré' },
      { status: 501 },
    );
  }
  if (req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const today = parisDayId();
    const from = new Date(`${today}T12:00:00Z`);
    from.setUTCDate(from.getUTCDate() - (WINDOW_DAYS - 1));
    const fromDay = from.toISOString().slice(0, 10);

    // `activity_journal` n'est pas dans les types générés du schéma :
    // même contournement que l'adaptateur du journal dans
    // `habit-server.ts` (client typé `any` pour cette table).
    const admin = getSupabaseAdminClient() as unknown as SupabaseClient<any>;
    const { data, error } = await admin
      .from('activity_journal')
      .select('user_id, paris_day, kind, source_ref, idempotency_key')
      .gte('paris_day', fromDay)
      // Ordre décroissant : si le plafond de lecture est atteint, ce
      // sont les jours ANCIENS qui sortent — jamais les jours récents,
      // ceux qui portent les retours J+1/J+7 utiles (correctif D4).
      // L'agrégation trie elle-même les jours qu'elle reçoit.
      .order('paris_day', { ascending: false })
      .limit(ROW_LIMIT);
    if (error) throw error;

    const rows = (data ?? []) as MissionMetricsJournalRow[];
    const metrics = computeMissionMetrics(rows, today);
    return NextResponse.json({
      ok: true,
      generatedFor: today,
      rowsRead: rows.length,
      rowsTruncated: rows.length >= ROW_LIMIT,
      ...metrics,
    });
  } catch (error) {
    console.error('[mission-metrics] échec', error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Mesures impossibles' },
      { status: 500 },
    );
  }
}
