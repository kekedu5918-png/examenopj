import { NextResponse } from 'next/server';

import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import {
  correctionRapportDailyLimit,
  handleCorrectionRapport,
} from '@/features/correction-rapport/correction-rapport';
import { createSupabaseQuotaReservationStore } from '@/lib/quota-reservations';
import { getSupabaseAdminClient, hasSupabaseAdminKey } from '@/libs/supabase/supabase-admin';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Correction IA rapport de synthèse : Premium vérifié serveur, quota
 * journalier atomique, contexte borné, erreurs honnêtes.
 * Logique et garde-fous : `src/features/correction-rapport/`.
 */
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const result = await handleCorrectionRapport(req, {
    getUserId: async () => (await getSession())?.user.id ?? null,
    hasPremium: hasPremiumAccess,
    store: hasSupabaseAdminKey()
      ? createSupabaseQuotaReservationStore(
          getSupabaseAdminClient() as unknown as SupabaseClient<any>,
        )
      : null,
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
    dailyLimit: correctionRapportDailyLimit(),
    now: new Date(),
    fetchFn: fetch,
  });
  return NextResponse.json(result.body, { status: result.status });
}
