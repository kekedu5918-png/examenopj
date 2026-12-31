'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { PRIORITE_EXAMEN_BADGE, PRIORITE_ORDER, type PublicRecapSection, type RecapPriorite } from '@/data/infractions-public';
import { cn } from '@/utils/cn';

const FILTER_OPTIONS = [
  ['all', 'Tous'],
  ['personnes-partie-1', 'Personnes — partie 1'],
  ['personnes-partie-2', 'Personnes — partie 2'],
  ['biens', 'Biens'],
  ['circulation-routiere', 'Circulation routière'],
  ['nation-etat-paix-publique', 'Nation, État, paix publique'],
  ['stupefiants', 'Stupéfiants'],
  ['mineurs-et-famille', 'Mineurs et famille'],
  ['armes-et-munitions', 'Armes et munitions'],
] as const;

type RecapFilter = (typeof FILTER_OPTIONS)[number][0];

/** Anciennes valeurs codées acceptées en lecture, jamais réémises. */
const LEGACY_FILTER: Record<string, RecapFilter> = {
  f01: 'personnes-partie-1', f01p1: 'personnes-partie-1', f01p2: 'personnes-partie-2',
  f02: 'biens', f03: 'circulation-routiere', f04: 'nation-etat-paix-publique',
  f05: 'stupefiants', f06: 'mineurs-et-famille', f07: 'armes-et-munitions',
};

function parseRecapQuery(f?: string): RecapFilter {
  if (!f) return 'all';
  const v = f.toLowerCase();
  if (FILTER_OPTIONS.some(([value]) => value === v)) return v as RecapFilter;
  return LEGACY_FILTER[v] ?? 'all';
}

function CellPlain({ text, compact }: { text: string; compact?: boolean }) {
  return (
    <div className={cn('min-w-[180px] max-w-md text-ij-text', compact ? 'text-xs leading-snug' : 'text-sm')}>
      <FlashcardRichText text={text} />
    </div>
  );
}

function RecapRowMobileCard({
  row,
  compact,
}: {
  row: {
    infraction: string;
    legal: string;
    materiel: string;
    moral: string;
    priorite?: RecapPriorite;
    noteExamen?: string;
  };
  compact: boolean;
}) {
  const pTier = (row.priorite ?? 'secours') as RecapPriorite;
  return (
    <article className='overflow-hidden rounded-2xl border border-ij-border bg-ij-surface shadow-ij-card ring-1 ring-ij-border'>
      <div className='border-b border-ij-border bg-ij-accent px-4 py-3'>
        <div className='flex flex-wrap items-center gap-2'>
          <span
            className={cn(
              'rounded-lg border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide',
              PRIORITE_EXAMEN_BADGE[pTier].className,
            )}
          >
            {PRIORITE_EXAMEN_BADGE[pTier].label}
          </span>
        </div>
        <div className='mt-2 text-sm font-semibold leading-snug text-ij-text'>
          <FlashcardRichText text={row.infraction} />
        </div>
        {row.noteExamen ? (
          <p className='mt-2 text-[11px] leading-snug text-ij-warning'>{row.noteExamen}</p>
        ) : null}
      </div>
      <div className='space-y-3 p-4'>
        <div className='rounded-xl border border-ij-accent/20 bg-ij-accent-soft px-3 py-2 text-xs text-ij-accent'>
          <p className='text-[9px] font-bold uppercase tracking-wide text-ij-accent/90'>Élément légal</p>
          <div className='mt-1'>
            <CellPlain text={row.legal} compact={compact} />
          </div>
        </div>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          <div className='rounded-xl border border-ij-accent/20 bg-ij-surface px-3 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-ij-accent'>Élément matériel</p>
            <div className='mt-1'>
              <RecapBulletCell text={row.materiel} compact={compact} density='compact' />
            </div>
          </div>
          <div className='rounded-xl border border-ij-accent/20 bg-ij-accent-soft px-3 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-ij-accent/90'>Élément moral</p>
            <div className='mt-1'>
              <RecapBulletCell text={row.moral} compact={compact} density='compact' />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function RecapitulatifPageClient({
  sections: allSections,
  initialFasc,
  initialPrioriteVue,
}: {
  sections: PublicRecapSection[];
  initialFasc?: string;
  /** Ouvre directement la vue « Priorité examen OPJ » (ex. lien parcours candidat). */
  initialPrioriteVue?: boolean;
}) {
  const searchParams = useSearchParams();
  const urlFasc = initialFasc ?? searchParams.get('f') ?? undefined;
  const urlPriorite = initialPrioriteVue ?? (searchParams.get('priorite') === '1' || searchParams.get('priorite') === 'true');
  const [filter, setFilter] = useState<RecapFilter>(() => parseRecapQuery(urlFasc));
  const [vueConcours, setVueConcours] = useState(() => Boolean(urlPriorite));
  const [prioriteTier, setPrioriteTier] = useState<RecapPriorite | 'all'>('all');

  useEffect(() => {
    setFilter(parseRecapQuery(urlFasc));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlFasc]);

  useEffect(() => {
    setVueConcours(Boolean(urlPriorite));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlPriorite]);

  const sections = useMemo(() => {
    const base = allSections
      .filter((section) => filter === 'all' || section.filterParam === filter)
      .map((section) => ({
        ...section,
        rows: vueConcours
          ? [...section.rows]
              .map((r) => ({ ...r, priorite: r.priorite ?? ('secours' as RecapPriorite) }))
              .sort((a, b) => PRIORITE_ORDER[a.priorite!] - PRIORITE_ORDER[b.priorite!])
          : section.rows,
      }));
    if (prioriteTier === 'all') return base;
    return base
      .map((section) => ({ ...section, rows: section.rows.filter((r) => (r.priorite ?? 'secours') === prioriteTier) }))
      .filter((section) => section.rows.length > 0);
  }, [allSections, filter, vueConcours, prioriteTier]);

  const compact = vueConcours;

  return (
    <InteriorPageShell
      id='recap-print-root'
      maxWidth='7xl'
      glow={SHELL_GLOW.recapitulatif}
      pad='default'
      className='print:bg-ij-surface print:text-ij-text print:[&_.text-ij-text]:!text-ij-text print:[&_.text-ij-text]:!text-ij-text print:[&_.text-ij-text-subtle]:!text-ij-text'
    >
      <SectionTitle
        badge='SYNTHÈSE'
        badgeClassName='text-ij-accent print:border print:border-ij-border'
        title='Récapitulatif'
        titleGradient
        size='display'
        subtitle="Vue d'ensemble des éléments constitutifs (légal, matériel, moral) — titres condensés"
        className='mb-8 print:text-ij-text'
      />

      <GlassCard radius='3xl' topGlow className='mb-8 space-y-4 p-6 print:hidden' padding=''>
        <p className='text-sm text-ij-text-subtle'>
          Filtre par thème du programme. La colonne « Élément légal » est calée sur les rubriques{' '}
          <strong className='text-ij-text'>« I – Élément légal »</strong> du référentiel SDCP (réf. juin 2026, version au{' '}
          <strong className='text-ij-text'>01/12/2025</strong>).
        </p>
        <p className='text-sm text-ij-text-subtle'>
          La vue « Priorité examen » classe <strong className='text-ij-text'>toutes les lignes</strong> du thème choisi : d’abord
          ce qu’il faut maîtriser absolument, puis le très probable, enfin le « à sécuriser » (grille pédagogique, pas statistique d’annales).
        </p>
        <div className='flex flex-wrap gap-2'>
          {FILTER_OPTIONS.map(([v, label]) => (
            <button
              key={v}
              type='button'
              onClick={() => setFilter(v)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                filter === v
                  ? 'border-ij-accent/50 bg-ij-surface text-ij-accent'
                  : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className='flex flex-col gap-2 border-t border-ij-border pt-4'>
          <p className='text-xs font-medium text-ij-text-subtle'>Raccourci priorité (filtre les lignes du tableau)</p>
          <div className='flex flex-wrap gap-2'>
            {(
              [
                ['all', 'Toutes', ''] as const,
                ['core', 'Incontournable', PRIORITE_EXAMEN_BADGE.core.className] as const,
                ['freq', 'Forte chance', PRIORITE_EXAMEN_BADGE.freq.className] as const,
                ['secours', 'À connaître', PRIORITE_EXAMEN_BADGE.secours.className] as const,
              ] as const
            ).map(([v, label, badgeCn]) => (
              <button
                key={v}
                type='button'
                onClick={() => setPrioriteTier(v)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-sm font-medium transition',
                  prioriteTier === v
                    ? v === 'all'
                      ? 'border-ij-border-medium/40 bg-ij-surface text-ij-text'
                      : cn('text-ij-text', badgeCn, 'border-transparent')
                    : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className='flex flex-wrap gap-2 border-t border-ij-border pt-4'>
          <button
            type='button'
            onClick={() => setVueConcours(false)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-medium transition',
              !vueConcours
                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent'
                : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium',
            )}
          >
            Toutes les lignes
          </button>
          <button
            type='button'
            onClick={() => setVueConcours(true)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-medium transition',
              vueConcours
                ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-accent'
                : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium',
            )}
          >
            Priorité examen (prioritaire → très probable → à sécuriser)
          </button>
        </div>
      </GlassCard>

      <div className='mb-4 hidden print:block'>
        <p className='text-xs text-ij-text-subtle'>
          Examen OPJ — récapitulatif {filter === 'all' ? 'complet' : FILTER_OPTIONS.find(([v]) => v === filter)?.[1] ?? ''}
          {vueConcours ? ' — tri priorité examen' : ''}
          {prioriteTier !== 'all' ? ` — ${PRIORITE_EXAMEN_BADGE[prioriteTier].label}` : ''}
        </p>
      </div>

      <div className='space-y-6 print:hidden lg:hidden'>
        {sections.map((section) => (
          <div key={section.id} className='space-y-3'>
            <div
              className={cn(
                'rounded-xl border border-ij-border px-4 py-2.5 text-sm font-semibold text-ij-text',
                section.headerClass,
              )}
            >
              {section.themeLabel}
              {section.partLabel ? ` — ${section.partLabel}` : ''} — {section.groupTitle}
            </div>
            <div className='space-y-3'>
              {section.rows.map((row, ri) => (
                <RecapRowMobileCard key={`${section.id}-m-${ri}`} row={row} compact={compact} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className='hidden overflow-x-auto rounded-2xl border border-ij-border bg-ij-surface/40 shadow-ij-card ring-1 ring-ij-border print:block print:border-ij-border print:shadow-none lg:block'>
        <table className='recap-table w-full min-w-[900px] border-collapse text-left print:min-w-0'>
          <thead>
            <tr className='border-b border-ij-border bg-ij-surface text-xs uppercase tracking-[0.08em] text-ij-text-subtle print:bg-ij-surface-3 print:text-ij-text'>
              <th className={cn('sticky left-0 z-10 bg-ij-surface px-3 py-3 print:static print:bg-ij-surface-3')}>
                Infraction
              </th>
              <th className='min-w-[100px] px-2 py-3'>Priorité</th>
              <th className='px-3 py-3'>Élément légal</th>
              <th className='px-3 py-3'>Élément matériel</th>
              <th className='px-3 py-3'>Élément moral</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((section: PublicRecapSection) => (
              <Fragment key={section.id}>
                <tr className={cn(section.headerClass, 'print:!bg-ij-surface-3 print:!text-ij-text')}>
                  <td colSpan={5} className='px-3 py-2 text-sm font-semibold print:text-ij-text'>
                    {section.themeLabel}
                    {section.partLabel ? ` — ${section.partLabel}` : ''} — {section.groupTitle}
                  </td>
                </tr>
                {section.rows.map((row, ri) => {
                  const pTier = (row.priorite ?? 'secours') as RecapPriorite;
                  return (
                    <tr
                      key={`${section.id}-r-${ri}`}
                      className={cn(
                        'border-b border-ij-border align-top print:border-ij-border',
                        ri % 2 === 0 ? 'bg-ij-surface print:bg-ij-surface' : 'bg-transparent print:bg-ij-surface-3',
                      )}
                    >
                      <td
                        className={cn(
                          'sticky left-0 z-[1] px-3 py-2 shadow-[2px_0_8px_rgba(17,17,19,0.10)] print:static print:shadow-none',
                          'bg-ij-surface print:bg-inherit',
                        )}
                      >
                        <CellPlain text={row.infraction} compact={compact} />
                        {row.noteExamen ? (
                          <p className='mt-1 text-[11px] leading-snug text-ij-text-subtle print:text-ij-text-subtle'>{row.noteExamen}</p>
                        ) : null}
                      </td>
                      <td className='px-2 py-2 align-top'>
                        <span
                          className={cn(
                            'inline-flex rounded-lg border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
                            PRIORITE_EXAMEN_BADGE[pTier].className,
                          )}
                        >
                          {PRIORITE_EXAMEN_BADGE[pTier].label}
                        </span>
                      </td>
                      <td className='px-3 py-2'>
                        <CellPlain text={row.legal} compact={compact} />
                      </td>
                      <td className='px-3 py-2'>
                        <RecapBulletCell text={row.materiel} compact={compact} />
                      </td>
                      <td className='px-3 py-2'>
                        <RecapBulletCell text={row.moral} compact={compact} />
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </InteriorPageShell>
  );
}
