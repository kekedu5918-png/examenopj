'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, Gavel, TriangleAlert } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { PriorityBadge } from '@/components/infractions/InfractionsTable';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { derivePeineFromLegal, PEINE_NON_RENSEIGNEE_LABEL,peineTierTextClass } from '@/utils/infraction-display-derive';
import { plainInfractionName } from '@/utils/infraction-slug';

function essentiel(segments: string[], fallback: string, max: number): string {
  if (segments.length > 0) return segments.slice(0, max).join(' · ');
  const plain = fallback.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}…` : plain;
}

type Props = {
  item: PublicInfractionSummaryItem;
  /** Lien réel vers la fiche complète indexable (/infractions/[slug]). */
  ficheHref: string;
  expanded: boolean;
  focused: boolean;
  reducedMotion: boolean;
  mastered: boolean;
  maitriseReady: boolean;
  onOpen: (item: PublicInfractionSummaryItem, trigger: HTMLButtonElement) => void;
  onToggleMaitrise: (id: string) => void;
};

/**
 * Carte de la liste : l'essentiel (matériel + moral mot pour mot, piège)
 * est visible sans clic. Toucher la carte ouvre le panneau de détail ;
 * « Fiche complète » est un vrai lien vers la page indexable.
 */
export function InfractionCard({
  item,
  ficheHref,
  expanded,
  focused,
  reducedMotion,
  mastered,
  maitriseReady,
  onOpen,
  onToggleMaitrise,
}: Props) {
  const peine = derivePeineFromLegal(item.legal);
  const familyLabel =
    INFRACTION_FAMILY_OPTIONS.find((o) => o.id === item.family)?.label ?? item.groupTitle;
  const piege = item.noteExamen?.replace(/^Piège\s*:\s*/i, '');
  const piegeLabel = /^Piège/i.test(item.noteExamen ?? '') ? 'Piège' : 'Repère';

  return (
    <article
      id={`infraction-row-${item.id}`}
      data-testid='infraction-card'
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={cn(
        'relative flex h-full flex-col overflow-hidden rounded-3xl border bg-[#ffffff] shadow-ij-card',
        'transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none hover:border-[#1b4d3e]/40',
        focused ? 'border-[#1b4d3e] ring-2 ring-[#1b4d3e]/45' : 'border-[#e6e6e1]',
      )}
    >
      <button
        type='button'
        data-testid='infraction-card-open'
        aria-haspopup='dialog'
        aria-expanded={expanded}
        aria-controls='infraction-detail-panel'
        aria-label={`Ouvrir le détail : ${plainInfractionName(item.infraction)}`}
        onClick={(e) => onOpen(item, e.currentTarget)}
        className='absolute inset-0 z-0 min-h-11 cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1b4d3e]/70'
      />
      <div className='pointer-events-none relative z-10 flex flex-1 flex-col gap-2.5 p-4 pb-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='text-[11px] font-bold uppercase tracking-[0.12em] text-[#6b6b70]'>
            {familyLabel}
          </span>
          <PriorityBadge item={item} compact />
          {mastered ? (
            <span className='inline-flex items-center gap-1 rounded-full border border-[#1a7f4b]/40 bg-[#e8efe9] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#1b4d3e]'>
              <Check className='h-3 w-3' aria-hidden /> Maîtrisée
            </span>
          ) : null}
        </div>
        <h2 className='[font-family:Georgia,serif] text-lg font-bold leading-snug text-[#111113]'>
          <FlashcardRichText text={item.infraction} inline />
        </h2>
        <p className='flex flex-wrap items-center gap-x-2 gap-y-1 font-ij-mono text-xs text-[#1b4d3e]'>
          <span>{item.legal}</span>
          {peine.label !== PEINE_NON_RENSEIGNEE_LABEL ? (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-md border border-[#e6e6e1] bg-[#f7f7f5] px-1.5 py-0.5 font-semibold',
                peineTierTextClass(peine.tier),
              )}
            >
              <Gavel className='h-3 w-3' aria-hidden />
              {item.peineSimple ?? peine.label}
            </span>
          ) : null}
        </p>
        <dl className='space-y-1.5 text-sm leading-snug'>
          <div>
            <dt className='inline font-bold text-[#1b4d3e]'>Matériel · </dt>
            <dd className='inline text-[#111113]'>
              {essentiel(item.motPourMot.materiel, item.materielExtrait ?? '', 3)}
            </dd>
          </div>
          <div>
            <dt className='inline font-bold text-[#1b4d3e]'>Moral · </dt>
            <dd className='inline text-[#111113]'>
              {essentiel(item.motPourMot.moral, item.moralExtrait ?? '', 2)}
            </dd>
          </div>
        </dl>
        {piege ? (
          <p className='flex gap-1.5 rounded-xl border border-[#9a6b12]/35 bg-[#f7f7f5] px-2.5 py-2 text-xs leading-snug text-[#111113]'>
            <TriangleAlert className='mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6b12]' aria-hidden />
            <span>
              <strong>{piegeLabel} · </strong>
              <span className='line-clamp-2'>{piege}</span>
            </span>
          </p>
        ) : null}
        <p className='mt-auto pt-1 text-xs font-medium text-[#6b6b70]'>{item.groupTitle}</p>
      </div>
      <div className='relative z-20 flex gap-2 px-4 pb-4'>
        <button
          type='button'
          disabled={!maitriseReady}
          aria-pressed={mastered}
          aria-label={
            mastered
              ? `Je maîtrise — retirer ${plainInfractionName(item.infraction)} de mes infractions maîtrisées`
              : `Je maîtrise — marquer ${plainInfractionName(item.infraction)} comme maîtrisée`
          }
          onClick={() => onToggleMaitrise(item.id)}
          className={cn(
            'inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60',
            mastered
              ? 'border-[#1a7f4b]/50 bg-[#e8efe9] text-[#1b4d3e]'
              : 'border-[#e6e6e1] bg-[#f7f7f5] text-[#5f5f64] hover:border-[#1b4d3e]/40 hover:text-[#111113]',
            !maitriseReady && 'opacity-60',
          )}
        >
          <Check className={cn('h-4 w-4 shrink-0', mastered ? 'opacity-100' : 'opacity-40')} aria-hidden />
          Je maîtrise
        </button>
        <Link
          href={ficheHref}
          data-testid='infraction-fiche-link'
          aria-label={`Fiche complète : ${plainInfractionName(item.infraction)}`}
          className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1b4d3e]/40 bg-[#ffffff] px-3 py-2 text-sm font-bold text-[#1b4d3e] transition hover:bg-[#e8efe9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4d3e]/60 motion-reduce:transition-none'
        >
          Fiche complète
          <ArrowUpRight className='h-4 w-4 shrink-0' aria-hidden />
        </Link>
      </div>
    </article>
  );
}
