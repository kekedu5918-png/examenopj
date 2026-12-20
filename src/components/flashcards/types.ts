import type {
  ContentStudyMode,
  FlashcardFacet,
  FlashcardRectoDTO,
} from '@/features/entrainement/types';

export type { ContentStudyMode, FlashcardFacet };

/**
 * Carte distribuée par le serveur : recto seul. Le verso est livré par
 * l'endpoint de révélation au retournement de la carte.
 */
export type PreparedFlashcard = {
  card: FlashcardRectoDTO;
  /** Carte due aujourd'hui dans la file de répétition espacée. */
  due?: boolean;
};
