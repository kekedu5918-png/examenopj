import { NextResponse } from 'next/server';

import { getSujetRapportById } from '@/data/sujets-rapport-synthese';
import { getSession } from '@/features/account/controllers/get-session';
import { hasPremiumAccess } from '@/features/account/controllers/has-premium-access';
import {
  correctionRapportDailyLimit,
  handleCorrectionRapport,
} from '@/features/correction-rapport/correction-rapport';
import { createSupabaseQuotaReservationStore } from '@/lib/quota-reservations';
import { getSupabaseAdminClient, hasSupabaseAdminKey } from '@/libs/supabase/supabase-admin';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database, Json } from '@/libs/supabase/types';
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
    // Sujet résolu côté serveur : pièces du dossier + corrigé annoté
    // injectés dans le prompt, jamais fournis par le client.
    getSujetRapport: (sujetId) => getSujetRapportById(sujetId),
    // Persistance alignée sur l'atelier PV : même table
    // `pv_corrections`, distinguée par `pv_type`.
    persistCorrection: async ({ userId, sujetId, kind, texte, result, note }) => {
      const supabase = await createSupabaseServerClient();
      const row: Database['public']['Tables']['pv_corrections']['Insert'] = {
        user_id: userId,
        sujet_id: sujetId,
        pv_type: kind === 'rapport-synthese' ? 'atelier_rapport_synthese' : 'procedure_reponse',
        pv_text: texte,
        result: result as unknown as Json,
        score: Math.round(note),
      };
      const { error } = await (supabase as unknown as SupabaseClient<Database>)
        .from('pv_corrections')
        .insert(row);
      if (error) throw error;
    },
  });
  return NextResponse.json(result.body, { status: result.status });
}
