'use client';

import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { PriorityDots } from '@/components/infractions/InfractionsTable';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { plainInfractionName } from '@/utils/infraction-slug';
import {
  getInfractionNature,
  getPriorite,
  NATURE_META,
  PRIORITE_META,
  shortLegalRef,
} from '@/utils/infractions-table';

type Props = {
  item: PublicInfractionSummaryItem;
  /** Lien réel vers la fiche complète indexable (/infractions/[slug]). */
  ficheHref: string;
  focused: boolean;
  reducedMotion: boolean;
  mastered: boolean;
};

/**
 * Carte sommaire de la liste (revue générale, chantier 1 — R1) :
 * le nom, la nature (classification), l'article et le repère de
 * priorité — le même système de priorité (points + libellé) que les
 * filtres et le mode Par cœur. La carte entière est le lien vers la
 * fiche complète.
 *
 * Lot design « finitions » (2026-12-28) : la carte affiche désormais
 * aussi la **ligne d'essentiel** de la fiche (première ligne de
 * l'essentiel 5 lignes, comme la carte fermée de /essentiel, bornée à
 * 2 lignes visibles) — l'évaluation de la direction A relevait que
 * /infractions restait un sommaire sans contenu d'apprentissage. Le
 * reste du détail (matériel, moral, piège, peine) reste sur la fiche.
 */
export function InfractionCard({ item, ficheHref, focused, reducedMotion, mastered }: Props) {
  const nature = getInfractionNature(item);
  const priorite = PRIORITE_META[getPriorite(item)];

  return (
    <Link
      href={ficheHref}
      prefetch={false}
      id={`infraction-row-${item.id}`}
      data-testid='infraction-card'
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      aria-label={`Fiche complète : ${plainInfractionName(item.infraction)}`}
      className={cn(
        'group flex items-center gap-2 rounded-2xl border bg-ij-surface px-4 py-3 shadow-ij-card',
        'transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none hover:border-ij-accent/40',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
        focused ? 'border-ij-accent ring-2 ring-ij-accent/45' : 'border-ij-border',
      )}
    >
      <span className='min-w-0 flex-1'>
        <span className='block [font-family:Georgia,serif] text-[17px] font-bold leading-snug text-ij-text'>
          <FlashcardRichText text={item.infraction} inline />
        </span>
        {item.essentiel ? (
          <span
            data-testid='infraction-card-essentiel'
            className='mt-1 line-clamp-2 block text-[13px] leading-snug text-ij-text-subtle'
          >
            <span className='font-semibold text-ij-accent'>{item.essentiel.etiquette} — </span>
            <FlashcardRichText text={item.essentiel.quoi} inline />
          </span>
        ) : null}
        <span className='mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ij-text-subtle'>
          <span>{nature === 'a-verifier' ? 'Nature variable' : NATURE_META[nature].label}</span>
          <span aria-hidden className='text-ij-border'>·</span>
          <span className='font-ij-mono font-semibold text-ij-accent'>{shortLegalRef(item.legal)}</span>
          <span aria-hidden className='text-ij-border'>·</span>
          <span className='inline-flex items-center gap-1.5'>
            <PriorityDots item={item} />
            <span className='font-semibold text-ij-text'>{priorite.label}</span>
          </span>
          {mastered ? (
            <span className='inline-flex items-center gap-1 font-semibold text-ij-success'>
              <span aria-hidden className='text-ij-border'>·</span>
              <Check className='h-3.5 w-3.5' aria-hidden />
              Maîtrisée
            </span>
          ) : null}
        </span>
      </span>
      <ChevronRight
        className='h-5 w-5 shrink-0 text-ij-accent transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none'
        aria-hidden
      />
    </Link>
  );
}
