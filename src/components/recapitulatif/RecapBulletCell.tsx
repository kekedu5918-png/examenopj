'use client';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { cn } from '@/utils/cn';
import { splitRecapElements } from '@/utils/recap-bullets';

/** Une ligne par sous-élément, avec une puce (les « / » du jeu de données sont éclatés côté split). */
export function RecapBulletCell({
  text,
  compact,
  density = 'default',
}: {
  text: string;
  compact?: boolean;
  /** `micro` : flashcards / aperçu dense (lisible d’un coup d’œil). */
  density?: 'default' | 'compact' | 'micro';
}) {
  const parts = splitRecapElements(text);
  if (parts.length === 0) {
    return <span className='text-ij-text-subtle'>—</span>;
  }
  const isMicro = density === 'micro';
  const isCompact = compact || density === 'compact' || isMicro;
  return (
    <ul
      className={cn(
        'list-none text-ij-text',
        // Densité par défaut = lecture (fiches infractions, D4 audit mobile
        // 2026-12-24) : corps à 16 px, standard de lecture mobile. Les
        // densités compact/micro (aperçus, flashcards) restent inchangées.
        isMicro ? 'space-y-0.5 text-[11px] leading-snug' : isCompact ? 'space-y-1 text-xs leading-snug' : 'space-y-2.5 text-base leading-relaxed',
      )}
    >
      {parts.map((line, i) => (
        <li key={i} className='flex gap-1.5 align-top sm:gap-2'>
          <span
            className={cn(
              'mt-0.5 shrink-0 select-none text-ij-accent',
              isMicro ? 'text-[10px]' : '',
            )}
            aria-hidden
          >
            •
          </span>
          <div className='min-w-0'>
            <FlashcardRichText text={line} inline />
          </div>
        </li>
      ))}
    </ul>
  );
}
