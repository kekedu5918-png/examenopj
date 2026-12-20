'use server';

import { flashcardPublicId, resolveFlashcardInternalId } from '@/features/entrainement/server';
import { createSupabaseServerClient } from '@/libs/supabase/supabase-server-client';
import type { SupabaseClient } from '@supabase/supabase-js';

export type FlashcardScheduleEntry = {
  easeFactor: number;
  intervalDays: number;
  nextReviewAt: string;
};

/**
 * Planning de répétition espacée du compte connecté (table flashcard_reviews).
 * Invité ou table absente : objet vide, le client retombe sur le planning local.
 */
export async function getFlashcardSchedule(): Promise<Record<string, FlashcardScheduleEntry>> {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return {};

    const { data, error } = await (supabase as unknown as SupabaseClient<any>)
      .from('flashcard_reviews')
      .select('card_id, scope, ease_factor, interval_days, next_review_at')
      .eq('user_id', user.id)
      .not('next_review_at', 'is', null);

    if (error || !data) return {};

    // Clés = identifiants publics opaques, comme les DTO distribués :
    // aucun id interne de banque ne transite vers le client.
    const schedule: Record<string, FlashcardScheduleEntry> = {};
    for (const row of data as Array<{
      card_id: string;
      scope: string | null;
      ease_factor: number | null;
      interval_days: number | null;
      next_review_at: string;
    }>) {
      // Bruit à exclure : lignes « Par cœur » (scope dédié, fiches
      // infractions) et ids hors banque flashcards actuelle.
      if (row.scope === 'par-coeur') continue;
      const internalId = resolveFlashcardInternalId(row.card_id);
      if (!internalId) continue;
      const publicId = flashcardPublicId(internalId);
      const existing = schedule[publicId];
      if (!existing || row.next_review_at > existing.nextReviewAt) {
        schedule[publicId] = {
          easeFactor: Number(row.ease_factor ?? 2.5),
          intervalDays: Number(row.interval_days ?? 0),
          nextReviewAt: row.next_review_at,
        };
      }
    }
    return schedule;
  } catch {
    return {};
  }
}
