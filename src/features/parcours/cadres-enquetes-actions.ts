'use server';

import { revalidatePath } from 'next/cache';

import type { CadresStepSlug } from '@/data/parcours-cadres-enquetes';
import { getSession } from '@/features/account/controllers/get-session';
import {
  fetchCadresProgressMap,
  isStepUnlocked,
  upsertCadresLessonComplete,
} from '@/features/parcours/cadres-progress';

export async function cadresMarkLessonCompleteAction(stepSlug: CadresStepSlug) {
  const session = await getSession();
  if (!session?.user?.id) {
    return { ok: false as const, error: 'Non connecté' };
  }
  const map = await fetchCadresProgressMap(session.user.id);
  if (!isStepUnlocked(stepSlug, map)) {
    return { ok: false as const, error: 'Étape non débloquée' };
  }
  const { error } = await upsertCadresLessonComplete(session.user.id, stepSlug);
  if (error) return { ok: false as const, error };
  revalidatePath('/entrainement/parcours/cadres-enquetes');
  revalidatePath(`/entrainement/parcours/cadres-enquetes/${stepSlug}`);
  return { ok: true as const };
}

/**
 * La correction du mini-QCM ne passe plus par une action serveur :
 * la banque est server-only et distribuée/corrigée par les routes
 * `/api/entrainement/cadres/session` et `/api/entrainement/cadres/answer`
 * (voir `features/parcours/cadres-quiz-server.ts`).
 */
