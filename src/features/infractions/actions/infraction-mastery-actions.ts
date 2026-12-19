'use server';

import { getInfractionsCatalog } from '@/data/recapitulatif-data';
import { getSession } from '@/features/account/controllers/get-session';
import { planMasteryMerge, sanitizeLocalMasteryIds } from '@/features/infractions/mastery-merge';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { Database } from '@/libs/supabase/types';
import type { SupabaseClient } from '@supabase/supabase-js';

function masteryDb(supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>) {
  return supabase as unknown as SupabaseClient<Database>;
}

function catalogIds(): Set<string> {
  return new Set(getInfractionsCatalog().map((i) => i.id));
}

export type SyncMasteryResult =
  | { mode: 'visitor' }
  | { mode: 'unavailable' }
  | { mode: 'account'; userId: string; ids: string[] };

/**
 * Fusionne la progression locale dans le compte connecté et renvoie
 * l'effectif. Lecture tolérante : si la table n'existe pas encore
 * (migration non appliquée) ou en cas d'erreur, mode 'unavailable' —
 * le client garde son local intact et réessaiera au prochain mount.
 * Garde-fou appareil partagé : si le miroir local appartient à un autre
 * compte (localOwnerId différent), on ne fusionne pas, on renvoie l'état
 * du compte courant.
 */
export async function syncInfractionMasteryAction(
  localIds: unknown,
  localOwnerId: string | null,
): Promise<SyncMasteryResult> {
  const session = await getSession();
  if (!session?.user?.id) return { mode: 'visitor' };
  const userId = session.user.id;

  const supabase = masteryDb(await createSupabaseServerClient());
  const { data, error } = await supabase
    .from('user_infraction_mastery')
    .select('infraction_id, mastered')
    .eq('user_id', userId);
  if (error || !data) {
    console.error('[mastery] lecture indisponible', error?.message);
    return { mode: 'unavailable' };
  }

  const ids = catalogIds();
  const serverRows = data.filter((r) => ids.has(r.infraction_id));
  const canMerge = localOwnerId === null || localOwnerId === userId;
  const local = canMerge ? sanitizeLocalMasteryIds(localIds, ids) : [];
  const { toInsert, effectiveIds } = planMasteryMerge(serverRows, local);

  if (toInsert.length > 0) {
    const { error: insertError } = await supabase.from('user_infraction_mastery').upsert(
      toInsert.map((infraction_id) => ({ user_id: userId, infraction_id, mastered: true })),
      { onConflict: 'user_id,infraction_id', ignoreDuplicates: true },
    );
    if (insertError) {
      console.error('[mastery] fusion indisponible', insertError.message);
      return { mode: 'unavailable' };
    }
  }

  return { mode: 'account', userId, ids: effectiveIds };
}

/**
 * Écrit l'état explicite d'une fiche (pas un toggle serveur : idempotent,
 * dernier écrivain gagne). Décocher écrit mastered=false (tombe).
 */
export async function setInfractionMasteryAction(
  infractionId: string,
  mastered: boolean,
): Promise<{ ok: boolean }> {
  const session = await getSession();
  if (!session?.user?.id) return { ok: false };
  if (!catalogIds().has(infractionId)) return { ok: false };

  const supabase = masteryDb(await createSupabaseServerClient());
  const { error } = await supabase.from('user_infraction_mastery').upsert(
    {
      user_id: session.user.id,
      infraction_id: infractionId,
      mastered,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,infraction_id' },
  );
  if (error) {
    console.error('[mastery] écriture indisponible', error.message);
    return { ok: false };
  }
  return { ok: true };
}
