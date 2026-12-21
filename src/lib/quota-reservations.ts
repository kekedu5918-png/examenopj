/**
 * Réservations de quota, séparées de l'activité réelle.
 *
 * Réserver n'est pas réaliser : émettre une session quiz/flashcards ou
 * lancer une correction IA consomme une unité de quota, mais ne valide
 * ni série, ni quête, ni XP. Les slots vivent donc dans la table dédiée
 * `public.quota_reservations` (migration 20261220210000), jamais dans
 * `activity_journal` — l'ancien emplacement, qui faisait compter une
 * simple ouverture de session comme un jour d'activité, n'est plus lu
 * que pour amorcer la transition (voir `legacyReserved` côté
 * entraînement) et ses lignes sont exclues de toute lecture d'activité
 * (`isQuotaReservationJournalRow`).
 *
 * Atomicité : contrainte d'unicité `(user_id, kind, paris_day, slot)`,
 * slots numérotés 1..limit. Deux requêtes concurrentes ne peuvent pas
 * réserver le même slot ; la perdante relit et tente le suivant.
 * Écriture service-role uniquement (RLS sans policy pour authenticated).
 */
import type { SupabaseClient } from '@supabase/supabase-js';

import 'server-only';

export type QuotaReservationKind = 'quiz' | 'flashcards' | 'correction-rapport';

export interface QuotaReservationStore {
  /** Slots déjà réservés ce jour Paris pour ce compte et ce type. */
  listSlots(userId: string, kind: QuotaReservationKind, day: string): Promise<number[]>;
  /** Réserve un slot ; `false` si un concurrent l'a pris entre-temps. */
  claimSlot(
    userId: string,
    kind: QuotaReservationKind,
    day: string,
    slot: number,
    sourceRef: string | null,
    origin: string,
  ): Promise<boolean>;
  /** Libère un slot (tentative qui n'a rien produit, ex. échec IA). */
  releaseSlot(
    userId: string,
    kind: QuotaReservationKind,
    day: string,
    slot: number,
  ): Promise<void>;
}

export type QuotaClaim = {
  slot: number;
  /** Unités réservées après cette réservation (≤ limit). */
  usedAfter: number;
};

/**
 * Réserve une unité sous le plafond `limit`. Retourne `null` si le
 * plafond du jour est atteint (y compris par un concurrent). Borné :
 * chaque échec de claim signifie qu'un slot vient d'être pris.
 */
export async function claimQuotaReservation(
  store: QuotaReservationStore,
  input: {
    userId: string;
    kind: QuotaReservationKind;
    day: string;
    limit: number;
    sourceRef?: string | null;
    origin: string;
  },
): Promise<QuotaClaim | null> {
  const { userId, kind, day, limit } = input;
  for (let attempt = 0; attempt < limit + 2; attempt += 1) {
    const claimed = new Set(await store.listSlots(userId, kind, day));
    const freeSlot = Array.from({ length: limit }, (_, i) => i + 1).find(
      (slot) => !claimed.has(slot),
    );
    if (freeSlot == null) return null;
    const ok = await store.claimSlot(
      userId,
      kind,
      day,
      freeSlot,
      input.sourceRef ?? null,
      input.origin,
    );
    if (ok) return { slot: freeSlot, usedAfter: Math.min(limit, claimed.size + 1) };
  }
  return null;
}

/** Magasin Supabase (service-role) sur `public.quota_reservations`. */
export function createSupabaseQuotaReservationStore(
  admin: SupabaseClient<any>,
): QuotaReservationStore {
  return {
    async listSlots(userId, kind, day) {
      const { data, error } = await admin
        .from('quota_reservations')
        .select('slot')
        .eq('user_id', userId)
        .eq('kind', kind)
        .eq('paris_day', day);
      if (error) throw new Error(`quota_reservations list: ${error.message}`);
      return (data ?? [])
        .map((row: { slot: number }) => row.slot)
        .filter((n: number) => Number.isInteger(n) && n >= 1);
    },

    async claimSlot(userId, kind, day, slot, sourceRef, origin) {
      const { data, error } = await admin
        .from('quota_reservations')
        .upsert(
          {
            user_id: userId,
            kind,
            paris_day: day,
            slot,
            source_ref: sourceRef,
            origin,
          },
          { onConflict: 'user_id,kind,paris_day,slot', ignoreDuplicates: true },
        )
        .select('id');
      if (error) throw new Error(`quota_reservations claim: ${error.message}`);
      return (data?.length ?? 0) > 0;
    },

    async releaseSlot(userId, kind, day, slot) {
      const { error } = await admin
        .from('quota_reservations')
        .delete()
        .eq('user_id', userId)
        .eq('kind', kind)
        .eq('paris_day', day)
        .eq('slot', slot);
      if (error) throw new Error(`quota_reservations release: ${error.message}`);
    },
  };
}
