'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { themeShortLabel } from '@/data/fascicules-list';
import {
  filterRecapRowsByPriorite,
  filterRecapSections,
  filterRecapSectionsPrioritaires,
  parseRecapFilterUrlParam,
  PRIORITE_EXAMEN_BADGE,
  type RecapFasciculeFilter,
  type RecapPriorite,
  type RecapSection,
} from '@/data/recapitulatif-data';
import { cn } from '@/utils/cn';

function themeBadgeFromFascicule(fasc: string): string {
  const m = fasc.match(/^F(\d{1,2})$/);
  if (m) return themeShortLabel(Number(m[1]));
  // Jamais le code interne brut à l'écran, même si la donnée dérive.
  return 'Thème du programme';
}

function parseRecapQuery(f?: string): RecapFasciculeFilter {
  return parseRecapFilterUrlParam(f);
}

function CellPlain({ text, compact }: { text: string; compact?: boolean }) {
  return (
    <div className={cn('min-w-[180px] max-w-md text-[#111113]', compact ? 'text-xs leading-snug' : 'text-sm')}>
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
    <article className='overflow-hidden rounded-2xl border border-[#e6e6e1] bg-white shadow-ij-card ring-1 ring-[#e6e6e1]'>
      <div className='border-b border-[#e6e6e1] bg-[#1a7f4b] px-4 py-3'>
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
        <div className='mt-2 text-sm font-semibold leading-snug text-[#111113]'>
          <FlashcardRichText text={row.infraction} />
        </div>
        {row.noteExamen ? (
          <p className='mt-2 text-[11px] leading-snug text-[#9a6b12]'>{row.noteExamen}</p>
        ) : null}
      </div>
      <div className='space-y-3 p-4'>
        <div className='rounded-xl border border-[#1b4d3e]/20 bg-[#e8efe9] px-3 py-2 text-xs text-[#1b4d3e]'>
          <p className='text-[9px] font-bold uppercase tracking-wide text-[#1b4d3e]/90'>Élément légal</p>
          <div className='mt-1'>
            <CellPlain text={row.legal} compact={compact} />
          </div>
        </div>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          <div className='rounded-xl border border-[#1a7f4b]/20 bg-white px-3 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-[#1a7f4b]'>Élément matériel</p>
            <div className='mt-1'>
              <RecapBulletCell text={row.materiel} compact={compact} density='compact' />
            </div>
          </div>
          <div className='rounded-xl border border-[#1b4d3e]/20 bg-[#e8efe9] px-3 py-2'>
            <p className='text-[9px] font-bold uppercase tracking-wide text-[#1b4d3e]/90'>Élément moral</p>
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
  initialFasc,
  initialPrioriteVue,
}: {
  initialFasc?: string;
  /** Ouvre directement la vue « Priorité examen OPJ » (ex. lien parcours candidat). */
  initialPrioriteVue?: boolean;
}) {
  const searchParams = useSearchParams();
  const urlFasc = initialFasc ?? searchParams.get('f') ?? undefined;
  const urlPriorite = initialPrioriteVue ?? (searchParams.get('priorite') === '1' || searchParams.get('priorite') === 'true');
  const [filter, setFilter] = useState<RecapFasciculeFilter>(() => parseRecapQuery(urlFasc));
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
    const base = vueConcours ? filterRecapSectionsPrioritaires(filter) : filterRecapSections(filter);
    return filterRecapRowsByPriorite(base, prioriteTier);
  }, [filter, vueConcours, prioriteTier]);

  const compact = vueConcours;

  return (
    <InteriorPageShell
      id='recap-print-root'
      maxWidth='7xl'
      glow={SHELL_GLOW.recapitulatif}
      pad='default'
      className='print:bg-[#ffffff] print:text-[#111113] print:[&_.text-[#111113]]:!text-[#111113] print:[&_.text-[#111113]]:!text-[#111113] print:[&_.text-[#5f5f64]]:!text-[#111113]'
    >
      <SectionTitle
        badge='SYNTHÈSE'
        badgeClassName='text-[#1a7f4b] print:border print:border-[#e6e6e1]'
        title='Récapitulatif'
        titleGradient
        size='display'
        subtitle="Vue d'ensemble des éléments constitutifs (légal, matériel, moral) — titres condensés"
        className='mb-8 print:text-[#111113]'
      />

      <GlassCard radius='3xl' topGlow className='mb-8 space-y-4 p-6 print:hidden' padding=''>
        <p className='text-sm text-[#5f5f64]'>
          Filtre par thème du programme. La colonne « Élément légal » est calée sur les rubriques{' '}
          <strong className='text-[#111113]'>« I – Élément légal »</strong> du référentiel SDCP (réf. juin 2026, version au{' '}
          <strong className='text-[#111113]'>01/12/2025</strong>).
        </p>
        <p className='text-sm text-[#5f5f64]'>
          La vue « Priorité examen » classe <strong className='text-[#111113]'>toutes les lignes</strong> du thème choisi : d’abord
          ce qu’il faut maîtriser absolument, puis le très probable, enfin le « à sécuriser » (grille pédagogique, pas statistique d’annales).
        </p>
        <div className='flex flex-wrap gap-2'>
          {(
            [
              ['all', 'Tous'],
              ['f01p1', 'Personnes — partie 1'],
              ['f01p2', 'Personnes — partie 2'],
              ['f02', 'Biens'],
              ['f03', 'Circulation routière'],
              ['f04', 'Nation, État, paix publique'],
              ['f05', 'Stupéfiants'],
              ['f06', 'Mineurs et famille'],
              ['f07', 'Armes et munitions'],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              type='button'
              onClick={() => setFilter(v)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                filter === v
                  ? 'border-[#1a7f4b]/50 bg-white text-[#1a7f4b]'
                  : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className='flex flex-col gap-2 border-t border-[#e6e6e1] pt-4'>
          <p className='text-xs font-medium text-[#5f5f64]'>Raccourci priorité (filtre les lignes du tableau)</p>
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
                      ? 'border-[#c9c9c2]/40 bg-[#ffffff] text-[#111113]'
                      : cn('text-[#111113]', badgeCn, 'border-transparent')
                    : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2]',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className='flex flex-wrap gap-2 border-t border-[#e6e6e1] pt-4'>
          <button
            type='button'
            onClick={() => setVueConcours(false)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-medium transition',
              !vueConcours
                ? 'border-[#1b4d3e]/50 bg-[#e8efe9] text-[#1b4d3e]'
                : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2]',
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
                ? 'border-[#1b4d3e]/50 bg-[#e8efe9] text-[#1b4d3e]'
                : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2]',
            )}
          >
            Priorité examen (prioritaire → très probable → à sécuriser)
          </button>
        </div>
      </GlassCard>

      <div className='mb-4 hidden print:block'>
        <p className='text-xs text-[#5f5f64]'>
          Examen OPJ — récapitulatif {filter === 'all' ? 'complet' : String(filter).toUpperCase()}
          {vueConcours ? ' — tri priorité examen' : ''}
          {prioriteTier !== 'all' ? ` — ${PRIORITE_EXAMEN_BADGE[prioriteTier].label}` : ''}
        </p>
      </div>

      <div className='space-y-6 print:hidden lg:hidden'>
        {sections.map((section) => (
          <div key={section.id} className='space-y-3'>
            <div
              className={cn(
                'rounded-xl border border-[#e6e6e1] px-4 py-2.5 text-sm font-semibold text-[#111113]',
                section.headerClass,
              )}
            >
              {themeBadgeFromFascicule(section.fascicule)}
              {section.fasciculePart ? ` — ${section.fasciculePart}` : ''} — {section.groupTitle}
            </div>
            <div className='space-y-3'>
              {section.rows.map((row, ri) => (
                <RecapRowMobileCard key={`${section.id}-m-${ri}`} row={row} compact={compact} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className='hidden overflow-x-auto rounded-2xl border border-[#e6e6e1] bg-[#ffffff]/40 shadow-ij-card ring-1 ring-[#e6e6e1] print:block print:border-[#e6e6e1] print:shadow-none lg:block'>
        <table className='recap-table w-full min-w-[900px] border-collapse text-left print:min-w-0'>
          <thead>
            <tr className='border-b border-[#e6e6e1] bg-white text-xs uppercase tracking-[0.08em] text-[#5f5f64] print:bg-[#f1f1ee] print:text-[#111113]'>
              <th className={cn('sticky left-0 z-10 bg-[#ffffff] px-3 py-3 print:static print:bg-[#f1f1ee]')}>
                Infraction
              </th>
              <th className='min-w-[100px] px-2 py-3'>Priorité</th>
              <th className='px-3 py-3'>Élément légal</th>
              <th className='px-3 py-3'>Élément matériel</th>
              <th className='px-3 py-3'>Élément moral</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((section: RecapSection) => (
              <Fragment key={section.id}>
                <tr className={cn(section.headerClass, 'print:!bg-[#f1f1ee] print:!text-[#111113]')}>
                  <td colSpan={5} className='px-3 py-2 text-sm font-semibold print:text-[#111113]'>
                    {themeBadgeFromFascicule(section.fascicule)}
                    {section.fasciculePart ? ` — ${section.fasciculePart}` : ''} — {section.groupTitle}
                  </td>
                </tr>
                {section.rows.map((row, ri) => {
                  const pTier = (row.priorite ?? 'secours') as RecapPriorite;
                  return (
                    <tr
                      key={`${section.id}-r-${ri}`}
                      className={cn(
                        'border-b border-[#e6e6e1] align-top print:border-[#e6e6e1]',
                        ri % 2 === 0 ? 'bg-[#ffffff] print:bg-[#ffffff]' : 'bg-transparent print:bg-[#f1f1ee]',
                      )}
                    >
                      <td
                        className={cn(
                          'sticky left-0 z-[1] px-3 py-2 shadow-[2px_0_8px_rgba(17,17,19,0.10)] print:static print:shadow-none',
                          'bg-[#ffffff] print:bg-inherit',
                        )}
                      >
                        <CellPlain text={row.infraction} compact={compact} />
                        {row.noteExamen ? (
                          <p className='mt-1 text-[11px] leading-snug text-[#5f5f64] print:text-[#5f5f64]'>{row.noteExamen}</p>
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
