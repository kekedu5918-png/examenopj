'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  setInfractionMasteryAction,
  syncInfractionMasteryAction,
} from '@/features/infractions/actions/infraction-mastery-actions';

export const INFRACTION_MAITRISE_STORAGE_KEY = 'opj-infractions-maitrise-v1' as const;

type MaitrisePayloadV2 = { v: 2; ownerId: string | null; ids: string[] };

/** Lit v2, et v1 (ownerId inconnu = visiteur d'avant la synchronisation compte). */
export function parseMaitrisePayload(raw: string | null): { ownerId: string | null; ids: Set<string> } {
  if (!raw) return { ownerId: null, ids: new Set() };
  try {
    const p = JSON.parse(raw) as { v?: number; ownerId?: unknown; ids?: unknown };
    if ((p?.v === 1 || p?.v === 2) && Array.isArray(p.ids)) {
      return {
        ownerId: p.v === 2 && typeof p.ownerId === 'string' ? p.ownerId : null,
        ids: new Set(p.ids.filter((id): id is string => typeof id === 'string')),
      };
    }
  } catch {
    /* ignore */
  }
  return { ownerId: null, ids: new Set() };
}

function writeMirror(ownerId: string | null, ids: Set<string>) {
  try {
    const payload: MaitrisePayloadV2 = { v: 2, ownerId, ids: [...ids] };
    localStorage.setItem(INFRACTION_MAITRISE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore */
  }
}

type Mode = 'pending' | 'visitor' | 'account' | 'unavailable';

/**
 * « Je maîtrise » : localStorage pour les visiteurs, compte Supabase pour
 * les connectés (fusion du local à la connexion, miroir local conservé).
 * Hydratation après mount (pas de mismatch SSR). Si le serveur est
 * indisponible (migration non appliquée), on reste en local sans rien perdre.
 */
export function useInfractionMaitrise() {
  const [ids, setIds] = useState<Set<string> | null>(null);
  const [syncError, setSyncError] = useState(false);
  const idsRef = useRef<Set<string> | null>(null);
  const ownerRef = useRef<string | null>(null);
  const modeRef = useRef<Mode>('pending');
  // Clics pendant la synchronisation initiale : ré-appliqués par-dessus la réponse.
  const pendingOverridesRef = useRef<Map<string, boolean>>(new Map());
  const writeSeqRef = useRef<Map<string, number>>(new Map());

  const applyIds = useCallback((next: Set<string>) => {
    idsRef.current = next;
    setIds(next);
    writeMirror(ownerRef.current, next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const local = parseMaitrisePayload(
      typeof window !== 'undefined' ? localStorage.getItem(INFRACTION_MAITRISE_STORAGE_KEY) : null,
    );
    ownerRef.current = local.ownerId;
    idsRef.current = local.ids;
    setIds(local.ids);

    syncInfractionMasteryAction([...local.ids], local.ownerId)
      .then((result) => {
        if (cancelled) return;
        if (result.mode === 'account') {
          modeRef.current = 'account';
          ownerRef.current = result.userId;
          const merged = new Set(result.ids);
          const overrides = pendingOverridesRef.current;
          pendingOverridesRef.current = new Map();
          for (const [id, mastered] of overrides) {
            if (mastered) merged.add(id);
            else merged.delete(id);
            void setInfractionMasteryAction(id, mastered).then((r) => {
              if (!r.ok) setSyncError(true);
            });
          }
          applyIds(merged);
        } else {
          // visitor ou unavailable : le local fait foi, on ne touche à rien.
          modeRef.current = result.mode;
          pendingOverridesRef.current = new Map();
        }
      })
      .catch(() => {
        if (!cancelled) modeRef.current = 'unavailable';
      });

    return () => {
      cancelled = true;
    };
  }, [applyIds]);

  const toggle = useCallback(
    (id: string) => {
      const base = idsRef.current ?? new Set<string>();
      const mastered = !base.has(id);
      const next = new Set(base);
      if (mastered) next.add(id);
      else next.delete(id);
      applyIds(next);
      setSyncError(false);

      if (modeRef.current === 'pending') {
        pendingOverridesRef.current.set(id, mastered);
        return;
      }
      if (modeRef.current !== 'account') return;

      const seq = (writeSeqRef.current.get(id) ?? 0) + 1;
      writeSeqRef.current.set(id, seq);
      void setInfractionMasteryAction(id, mastered)
        .then((result) => {
          if (result.ok) return;
          // Rollback seulement si aucun clic plus récent n'a supersédé celui-ci.
          if (writeSeqRef.current.get(id) !== seq) return;
          setSyncError(true);
          const current = new Set(idsRef.current ?? []);
          if (mastered) current.delete(id);
          else current.add(id);
          applyIds(current);
        })
        .catch(() => {
          if (writeSeqRef.current.get(id) !== seq) return;
          setSyncError(true);
          const current = new Set(idsRef.current ?? []);
          if (mastered) current.delete(id);
          else current.add(id);
          applyIds(current);
        });
    },
    [applyIds],
  );

  const has = useCallback((id: string) => ids?.has(id) ?? false, [ids]);

  return { ready: ids !== null, has, toggle, syncError };
}
