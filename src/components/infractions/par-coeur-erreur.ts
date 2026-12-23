'use client';

import {
  gradeParCoeur,
  PAR_COEUR_STORAGE_KEY,
  parseParCoeurLocalPayload,
} from '@/components/infractions/par-coeur-queue';
import { recordParCoeurReviewAction } from '@/features/infractions/actions/par-coeur-schedule-actions';

/**
 * Signale une erreur de restitution sur une fiche : la fiche est notée
 * « dontKnow » dans le Par cœur SM-2 existant — exactement le mécanisme
 * de notation des flashcards (grade SM-2, miroir local d'abord, puis
 * action serveur qui fusionne dans le compte ; visiteur = local seul).
 * Aucune file parallèle n'est créée. À n'appeler qu'une fois par fiche
 * et par session de bloc (le composant appelant s'en charge).
 */
export function noterErreurParCoeur(infractionId: string): void {
  try {
    const payload = parseParCoeurLocalPayload(localStorage.getItem(PAR_COEUR_STORAGE_KEY));
    const entry = gradeParCoeur('dontKnow', payload.schedule[infractionId]);
    localStorage.setItem(
      PAR_COEUR_STORAGE_KEY,
      JSON.stringify({
        v: 1,
        ownerId: payload.ownerId,
        schedule: { ...payload.schedule, [infractionId]: entry },
      }),
    );
  } catch {
    /* stockage bloqué : la notation compte reste tentée ci-dessous */
  }
  void recordParCoeurReviewAction(infractionId, 'dontKnow').catch(() => {
    /* compte indisponible : le miroir local fait foi, comme dans le Par cœur */
  });
}
