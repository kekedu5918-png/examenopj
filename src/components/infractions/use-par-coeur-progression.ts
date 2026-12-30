'use client';

import { useEffect, useState } from 'react';

import {
  PAR_COEUR_STORAGE_KEY,
  type ParCoeurSchedule,
  parseParCoeurLocalPayload,
} from '@/components/infractions/par-coeur-queue';
import { syncParCoeurScheduleAction } from '@/features/infractions/actions/par-coeur-schedule-actions';

export type ParCoeurProgressionStatus = 'pending' | 'visitor' | 'account' | 'unavailable';

/**
 * Planning Par cœur (SM-2) du visiteur, pour l'état de progression des
 * cartes de la liste — lecture seule, même mécanisme de synchronisation
 * que le mode Par cœur et la maîtrise : miroir local d'abord, puis
 * fusion compte. Le planning n'est exposé (`accountSchedule`) que si la
 * synchronisation confirme un compte connecté : un visiteur anonyme ou
 * un serveur indisponible ne produit AUCUN état affiché — on ne montre
 * que ce qui est réel et attribué au compte.
 */
export function useParCoeurProgression() {
  const [status, setStatus] = useState<ParCoeurProgressionStatus>('pending');
  const [accountSchedule, setAccountSchedule] = useState<ParCoeurSchedule | null>(null);

  useEffect(() => {
    let cancelled = false;
    const local = parseParCoeurLocalPayload(
      typeof window !== 'undefined' ? localStorage.getItem(PAR_COEUR_STORAGE_KEY) : null,
    );
    syncParCoeurScheduleAction(local.schedule, local.ownerId)
      .then((result) => {
        if (cancelled) return;
        if (result.mode === 'account') {
          setAccountSchedule(result.schedule);
          setStatus('account');
        } else {
          // visitor ou unavailable : aucun état exposé.
          setStatus(result.mode);
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('unavailable');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { status, accountSchedule };
}
