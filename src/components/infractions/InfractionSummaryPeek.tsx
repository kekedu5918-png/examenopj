import Link from 'next/link';
import { ArrowUpRight, Gavel, TriangleAlert } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { PRIORITE_EXAMEN_BADGE, type PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { derivePeineFromLegal, PEINE_NON_RENSEIGNEE_LABEL, peineTierTextClass } from '@/utils/infraction-display-derive';
import { getPriorite } from '@/utils/infractions-table';

/**
 * Aperçu « carte résumée » d'une infraction (panneau de la liste, tiroir du
 * tableau) : uniquement les champs de la liste — identité, article, peine
 * simple, segments mot pour mot, repère examen. Le détail complet
 * (éléments en prose, peines et circonstances aggravantes, tentative et
 * complicité, coach audio) vit sur la fiche `/infractions/[slug]`,
 * reliée par le bouton « Fiche complète ».
 */
export function InfractionSummaryPeek({
  item,
  ficheHref,
  onOpenInListe,
}: {
  item: PublicInfractionSummaryItem;
  ficheHref: string;
  onOpenInListe?: (id: string) => void;
}) {
  const peine = derivePeineFromLegal(item.legal);
  const familyLabel =
    INFRACTION_FAMILY_OPTIONS.find((o) => o.id === item.family)?.label ?? item.groupTitle;
  const piege = item.noteExamen?.replace(/^Piège\s*:\s*/i, '');
  const piegeLabel = /^Piège/i.test(item.noteExamen ?? '') ? 'Piège' : 'Repère examen';
  const segments: { title: string; values: string[]; extrait?: string }[] = [
    { title: 'Élément matériel · mot pour mot', values: item.motPourMot.materiel, extrait: item.materielExtrait },
    { title: 'Élément moral · mot pour mot', values: item.motPourMot.moral, extrait: item.moralExtrait },
  ];

  return (
    <div className='space-y-4'>
      <div>
        <div className='flex flex-wrap items-center gap-2'>
          <span className='rounded-full border border-ij-accent/30 bg-ij-accent-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-accent'>
            {familyLabel}
            {item.partLabel ? ` · ${item.partLabel}` : ''}
          </span>
          <span
            className={cn(
              'inline-flex items-center rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-wide',
              PRIORITE_EXAMEN_BADGE[getPriorite(item)].className,
            )}
          >
            {PRIORITE_EXAMEN_BADGE[getPriorite(item)].label}
          </span>
        </div>
        <h3 className='[font-family:Georgia,serif] mt-2 text-xl font-bold leading-snug text-ij-text'>
          <FlashcardRichText text={item.infraction} inline />
        </h3>
        <p className='mt-1 text-sm text-ij-text-subtle'>{item.groupTitle}</p>
        <p className='mt-2 flex flex-wrap items-center gap-2 font-ij-mono text-xs text-ij-accent'>
          <span className='inline-flex items-center gap-1.5 rounded-lg border border-ij-accent/25 bg-ij-accent-soft px-2 py-1'>
            {item.legal}
          </span>
          {peine.label !== PEINE_NON_RENSEIGNEE_LABEL ? (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg border border-ij-border bg-ij-bg px-2 py-1 font-semibold',
                peineTierTextClass(peine.tier),
              )}
            >
              <Gavel className='h-3.5 w-3.5' aria-hidden />
              {item.peineSimple ?? peine.label}
            </span>
          ) : null}
        </p>
      </div>

      {segments.map((section) => (
        <section
          key={section.title}
          aria-label={section.title}
          className='rounded-2xl border border-ij-accent/25 bg-ij-accent-soft/70 p-4'
        >
          <h4 className='text-xs font-bold uppercase tracking-[0.14em] text-ij-accent'>{section.title}</h4>
          {section.values.length > 0 ? (
            <ul className='mt-2.5 space-y-1.5'>
              {section.values.map((segment) => (
                <li
                  key={segment}
                  className='rounded-lg border border-ij-accent/20 bg-ij-surface px-3 py-2 text-sm font-bold leading-snug text-ij-text'
                >
                  {segment}
                </li>
              ))}
            </ul>
          ) : section.extrait ? (
            <p className='mt-2 text-sm leading-relaxed text-ij-text'>{section.extrait}</p>
          ) : null}
        </section>
      ))}

      {piege ? (
        <p className='flex gap-1.5 rounded-xl border border-ij-warning/35 bg-ij-bg px-3 py-2.5 text-sm leading-snug text-ij-text'>
          <TriangleAlert className='mt-0.5 h-4 w-4 shrink-0 text-ij-warning' aria-hidden />
          <span>
            <strong>{piegeLabel} · </strong>
            {piege}
          </span>
        </p>
      ) : null}

      <p className='text-sm leading-relaxed text-ij-text-subtle'>
        Le détail complet — éléments en prose, peines et circonstances aggravantes, tentative et
        complicité — est sur la fiche complète.
      </p>
      <div className='flex flex-col gap-2 sm:flex-row'>
        <Link
          href={ficheHref}
          className='inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-ij-accent px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
        >
          Fiche complète
          <ArrowUpRight className='h-4 w-4' aria-hidden />
        </Link>
        {onOpenInListe ? (
          <button
            type='button'
            onClick={() => onOpenInListe(item.id)}
            className='inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-ij-accent/40 bg-ij-surface px-4 py-2.5 text-sm font-bold text-ij-accent transition hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Voir dans la liste
          </button>
        ) : null}
      </div>
    </div>
  );
}
