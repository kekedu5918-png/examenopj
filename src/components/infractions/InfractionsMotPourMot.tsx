'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight, Eye, EyeOff, List, Maximize2, Minimize2, RotateCcw, Shuffle } from 'lucide-react';

import { PriorityDots } from '@/components/infractions/InfractionsTable';
import {
  buildParCoeurQueue,
  canGradeParCoeur,
  canToggleMastery,
  dueLabel,
  gradeParCoeur,
  mergeParCoeurSchedules,
  PAR_COEUR_STORAGE_KEY,
  type ParCoeurGrade,
  type ParCoeurSchedule,
  parseParCoeurLocalPayload,
  pinFocusedFirst,
  seededRandom,
} from '@/components/infractions/par-coeur-queue';
import { SessionReturnPanel } from '@/components/session/SessionReturnPanel';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import {
  recordParCoeurReviewAction,
  syncParCoeurScheduleAction,
} from '@/features/infractions/actions/par-coeur-schedule-actions';
import { useSessionFocus } from '@/hooks/use-session-focus';
import { parisDayId } from '@/lib/habit';
import { buildParCoeurReturn } from '@/lib/session-return';
import { cn } from '@/utils/cn';
import { stripMdBold } from '@/utils/infraction-display-derive';
import { shortLegalRef } from '@/utils/infractions-table';
import { getMotPourMot, motPourMotCoverage } from '@/utils/mot-pour-mot';

type Props = {
  rows: PublicInfractionSummaryItem[];
  coverageRows: PublicInfractionSummaryItem[];
  maitriseReady: boolean;
  hasMaitrise: (id: string) => boolean;
  toggleMaitrise: (id: string) => void;
  /**
   * Lien profond « Réviser en Par cœur » (fiche et cartes de liste,
   * direction A 2026-12-29) : l'id de la fiche ciblée par
   * `?focus=<slug>`, épinglée en tête de file. Null hors lien profond.
   */
  focusId?: string | null;
};

type SyncMode = 'pending' | 'visitor' | 'account' | 'unavailable';

const PACK = 10;

function familyLabel(item: PublicInfractionSummaryItem): string {
  const family = item.family;
  return INFRACTION_FAMILY_OPTIONS.find((o) => o.id === family)?.label ?? 'Thème du programme';
}

type FlatSegment = { section: 'Élément matériel' | 'Élément moral'; text: string };

function flatSegments(item: PublicInfractionSummaryItem): FlatSegment[] {
  const m = getMotPourMot(item);
  return [
    ...m.materiel.map((text) => ({ section: 'Élément matériel' as const, text })),
    ...m.moral.map((text) => ({ section: 'Élément moral' as const, text })),
  ];
}

function SegmentList({
  segments,
  revealedCount,
  autoTest,
}: {
  segments: FlatSegment[];
  revealedCount: number;
  autoTest: boolean;
}) {
  if (segments.length === 0) {
    return (
      <p className='text-sm italic text-ij-text-muted'>
        Pas de formulation mot pour mot dans le tableau pour cette fiche : elle ne peut pas être
        notée ici.
      </p>
    );
  }
  let lastSection: string | null = null;
  return (
    <div className='min-w-0'>
      {segments.map((segment, i) => {
        const heading = segment.section !== lastSection ? segment.section : null;
        lastSection = segment.section;
        const visible = !autoTest || i < revealedCount;
        return (
          <div key={i}>
            {heading ? (
              <p className='mb-1.5 mt-3 text-xs font-black uppercase tracking-wider text-ij-accent first:mt-0'>
                {heading}
              </p>
            ) : null}
            {visible ? (
              <p className='flex gap-2 py-0.5 text-[15px] font-bold leading-snug text-ij-text'>
                <span aria-hidden className='mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ij-accent' />
                <span className='min-w-0 break-words'>{segment.text}</span>
              </p>
            ) : (
              <div className='py-1' aria-label={`Segment ${i + 1} sur ${segments.length} masqué`}>
                <div
                  aria-hidden
                  className='h-4 rounded bg-ij-text/15'
                  style={{ width: `${Math.min(92, 34 + segment.text.length)}%` }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Mode « Par cœur / mot pour mot » : formulations en gras des tableaux de
 * synthèse, récitées segment par segment.
 *
 * File réelle de répétition espacée (SM-2 des flashcards) : fiches dues
 * d'abord, puis nouvelles mélangées par priorité examen
 * (incontournables, forte chance, à connaître), puis fiches programmées.
 * Notation et maîtrise uniquement après révélation complète en auto-test.
 * Planning synchronisé au compte si connecté, sinon gardé sur l'appareil
 * et affiché comme tel. Téléphone d'abord, aucun défilement horizontal.
 */
export function InfractionsMotPourMot({ rows, coverageRows, maitriseReady, hasMaitrise, toggleMaitrise, focusId }: Props) {
  const [autoTest, setAutoTest] = useState(true);
  const [revealedCounts, setRevealedCounts] = useState<Map<string, number>>(new Map());
  const [graded, setGraded] = useState<Map<string, ParCoeurGrade>>(new Map());
  const [packCount, setPackCount] = useState(1);
  const [fullList, setFullList] = useState(false);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const [schedule, setSchedule] = useState<ParCoeurSchedule>({});
  const [scheduleReady, setScheduleReady] = useState(false);
  const [syncMode, setSyncMode] = useState<SyncMode>('pending');
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [syncTick, setSyncTick] = useState(0);
  const [focus, setFocus] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  useSessionFocus(focus);

  const toggleFocus = useCallback(() => {
    setFocus((v) => !v);
    // Le chrome disparaît : on ramène la file en haut de l'écran.
    requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: 'start' }));
  }, []);

  const scheduleRef = useRef<ParCoeurSchedule>({});
  const ownerRef = useRef<string | null>(null);
  const gradedRef = useRef(graded);
  gradedRef.current = graded;
  const rowsRef = useRef(rows);
  rowsRef.current = rows;

  const writeMirror = useCallback((next: ParCoeurSchedule) => {
    try {
      localStorage.setItem(
        PAR_COEUR_STORAGE_KEY,
        JSON.stringify({ v: 1, ownerId: ownerRef.current, schedule: next }),
      );
    } catch {
      /* stockage plein ou bloqué : la session continue sans persistance locale */
    }
  }, []);

  const applySchedule = useCallback(
    (next: ParCoeurSchedule) => {
      scheduleRef.current = next;
      setSchedule(next);
      writeMirror(next);
    },
    [writeMirror],
  );

  // Chargement : miroir local d'abord, puis fusion avec le compte.
  useEffect(() => {
    let cancelled = false;
    const local = parseParCoeurLocalPayload(localStorage.getItem(PAR_COEUR_STORAGE_KEY));
    ownerRef.current = local.ownerId;
    scheduleRef.current = local.schedule;
    setSchedule(local.schedule);
    setScheduleReady(true);

    syncParCoeurScheduleAction(local.schedule, local.ownerId)
      .then((result) => {
        if (cancelled) return;
        if (result.mode === 'account') {
          ownerRef.current = result.userId;
          setSyncMode('account');
          // Notation la plus récente gagnante, y compris pendant la synchro.
          applySchedule(mergeParCoeurSchedules(result.schedule, scheduleRef.current));
          // Les dues du compte doivent passer devant, sauf si la session a commencé.
          if (gradedRef.current.size === 0) setSyncTick((n) => n + 1);
        } else {
          setSyncMode(result.mode);
        }
      })
      .catch(() => {
        if (!cancelled) setSyncMode('unavailable');
      });
    return () => {
      cancelled = true;
    };
  }, [applySchedule]);

  const rowsSignature = useMemo(() => rows.map((r) => r.id).join('|'), [rows]);

  // Ordre de session figé : noter une fiche ne réordonne pas la file en cours.
  // Recalculé quand les filtres changent, au mélange explicite, et une fois
  // le planning chargé (les dues doivent passer devant).
  useEffect(() => {
    if (!scheduleReady) return;
    const queue = buildParCoeurQueue(rowsRef.current, scheduleRef.current, {
      random: seededRandom(seed),
    });
    setOrderedIds(queue.ordered.map((r) => r.id));
    setPackCount(1);
  }, [rowsSignature, seed, scheduleReady, syncTick]);

  const orderedRows = useMemo(() => {
    const byId = new Map(rows.map((r) => [r.id, r]));
    const ordered = orderedIds
      .map((id) => byId.get(id))
      .filter((r): r is PublicInfractionSummaryItem => Boolean(r));
    // Fiches apparues entre deux calculs (filtre) : à la fin, jamais perdues.
    const seen = new Set(ordered.map((r) => r.id));
    // Lien profond : la fiche d'où vient le candidat ouvre la file.
    return pinFocusedFirst([...ordered, ...rows.filter((r) => !seen.has(r.id))], focusId);
  }, [rows, orderedIds, focusId]);

  const visibleRows = fullList ? orderedRows : orderedRows.slice(0, packCount * PACK);
  const coverage = useMemo(() => motPourMotCoverage(coverageRows), [coverageRows]);
  const masteredHere = rows.filter((r) => hasMaitrise(r.id)).length;

  const now = new Date();
  const dueCount = rows.filter((r) => {
    const entry = schedule[r.id];
    return entry && new Date(entry.nextReviewAt).getTime() <= now.getTime();
  }).length;
  const freshCount = rows.filter((r) => !schedule[r.id]).length;

  const grade = useCallback(
    (item: PublicInfractionSummaryItem, value: ParCoeurGrade) => {
      const total = flatSegments(item).length;
      const revealed = revealedCounts.get(item.id) ?? 0;
      if (!canGradeParCoeur({ totalSegments: total, revealedSegments: revealed, autoTest })) return;
      if (graded.has(item.id)) return;

      const entry = gradeParCoeur(value, scheduleRef.current[item.id]);
      applySchedule({ ...scheduleRef.current, [item.id]: entry });
      setGraded((prev) => new Map(prev).set(item.id, value));

      const mastered = hasMaitrise(item.id);
      if (maitriseReady && value === 'know' && !mastered) toggleMaitrise(item.id);
      if (maitriseReady && value !== 'know' && mastered) toggleMaitrise(item.id);

      void recordParCoeurReviewAction(item.id, value)
        .then((result) => {
          if (result.mode === 'account' && result.ok && result.entry) {
            setSyncMode('account');
            applySchedule({ ...scheduleRef.current, [item.id]: result.entry });
          } else if (result.mode === 'visitor') {
            setSyncMode((prev) => (prev === 'pending' ? 'visitor' : prev));
          } else {
            setSyncMode('unavailable');
          }
        })
        .catch(() => setSyncMode('unavailable'));
    },
    [applySchedule, autoTest, graded, hasMaitrise, maitriseReady, revealedCounts, toggleMaitrise],
  );

  // Bilan retour (lot A) : la « session » Par cœur est le paquet visible.
  // Il s'affiche quand toutes les fiches notables du paquet sont notées,
  // avec les échéances réelles de la file (local + compte fusionnés).
  const packRows = fullList ? visibleRows : visibleRows.slice((packCount - 1) * PACK);
  const packGradeable = packRows.filter((r) => flatSegments(r).length > 0);
  const packGraded = packGradeable.filter((r) => graded.has(r.id));
  const packComplete =
    scheduleReady && packGradeable.length > 0 && packGraded.length === packGradeable.length;
  const retour = packComplete
    ? buildParCoeurReturn({
        knowInPack: packGraded.filter((r) => graded.get(r.id) === 'know').length,
        gradedInPack: packGraded.length,
        masteredTotal: masteredHere,
        selectionTotal: rows.length,
        scheduleNextReviewAts: rows.map((r) => schedule[r.id]?.nextReviewAt),
        sessionId: `pc:${parisDayId()}:${packGradeable.map((r) => r.id).join(',')}`,
        outcomes: packGraded.map((r) => ({
          themeLabel: familyLabel(r),
          ok: graded.get(r.id) === 'know',
          // Erreurs nommées + registre de re-test (chantier 1) :
          // l'infraction nomme l'erreur, son cadre légal la référence.
          // Le re-test réel reste la file SM-2 Par cœur de ces fiches.
          itemKey: r.id,
          itemLabel: stripMdBold(r.infraction),
          reference: shortLegalRef(r.legal) || undefined,
          pointKey: `par-coeur:${r.family}`,
          pointLabel: familyLabel(r),
        })),
      })
    : null;
  const hasNextPack = !fullList && visibleRows.length < orderedRows.length;

  const syncLabel =
    syncMode === 'account'
      ? 'Ta file est synchronisée avec ton compte.'
      : syncMode === 'unavailable'
        ? 'Impossible de synchroniser ton compte : ta file reste sur cet appareil.'
        : syncMode === 'visitor'
          ? 'Ta file est gardée sur cet appareil. Connecte-toi pour la retrouver sur tes autres appareils.'
          : 'Chargement de ta file…';

  return (
    <section ref={sectionRef} aria-label='Révision mot pour mot' data-testid='infractions-mot-pour-mot' className='scroll-mt-2'>
      {/* Barre de session compacte (lot A) : la première fiche doit être
          visible sans scroll ; l'explication vit dans un details. */}
      <div className='mb-3 rounded-2xl border border-ij-border bg-ij-surface px-3.5 py-3 shadow-ij-card sm:px-4'>
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1'>
          <h2 className='[font-family:Georgia,serif] text-lg font-black leading-tight text-ij-text'>
            Par cœur, mot pour mot
          </h2>
          <p className='text-sm font-semibold tabular-nums text-ij-text' aria-live='polite'>
            {!scheduleReady ? (
              'Chargement de ta file…'
            ) : (
              <>
                {dueCount > 0
                  ? `${dueCount} fiche${dueCount > 1 ? 's' : ''} à revoir maintenant`
                  : 'Aucune fiche due'}
                {' · '}
                {freshCount} nouvelle{freshCount > 1 ? 's' : ''}
                {' · '}
                {masteredHere}/{rows.length} maîtrisées
                {' · '}
                {fullList
                  ? `toutes · ${orderedRows.length}`
                  : `paquet ${Math.min(packCount, Math.max(1, Math.ceil(orderedRows.length / PACK)))}/${Math.max(1, Math.ceil(orderedRows.length / PACK))}`}
              </>
            )}
          </p>
        </div>
        <div className='mt-2.5 grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2'>
          <button
            type='button'
            aria-pressed={!autoTest}
            aria-label={autoTest ? 'Mode lecture (tout visible)' : 'Revenir à l’auto-test'}
            onClick={() => {
              setAutoTest((v) => !v);
              setRevealedCounts(new Map());
            }}
            className={cn(
              'inline-flex min-h-11 items-center justify-center gap-1 rounded-full px-1.5 py-2 text-[13px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:justify-start sm:gap-2 sm:px-4 sm:text-sm',
              !autoTest
                ? 'bg-ij-accent text-ij-bg'
                : 'border border-ij-accent/40 bg-ij-surface text-ij-text',
            )}
          >
            {autoTest ? <Eye className='h-4 w-4' aria-hidden /> : <EyeOff className='h-4 w-4' aria-hidden />}
            {autoTest ? 'Lecture' : 'Auto-test'}
          </button>
          <button
            type='button'
            aria-label='Mélanger les nouvelles'
            onClick={() => setSeed(Math.floor(Math.random() * 2 ** 31))}
            className='inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-ij-border bg-ij-surface px-1.5 py-2 text-[13px] font-bold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:justify-start sm:gap-2 sm:px-4 sm:text-sm'
          >
            <Shuffle className='h-4 w-4' aria-hidden /> Mélanger
          </button>
          <button
            type='button'
            aria-pressed={fullList}
            aria-label={fullList ? 'Revenir aux paquets' : 'Tout afficher'}
            onClick={() => setFullList((v) => !v)}
            className='inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-ij-border bg-ij-surface px-1.5 py-2 text-[13px] font-bold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:justify-start sm:gap-2 sm:px-4 sm:text-sm'
          >
            <List className='h-4 w-4' aria-hidden /> {fullList ? 'Paquets' : 'Tout'}
          </button>
          <button
            type='button'
            aria-pressed={focus}
            aria-label={focus ? 'Quitter le focus' : 'Mode focus'}
            onClick={toggleFocus}
            className={cn(
              'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:justify-start sm:px-4',
              focus
                ? 'bg-ij-accent text-ij-bg'
                : 'border border-ij-border bg-ij-surface text-ij-text',
            )}
          >
            {focus ? <Minimize2 className='h-4 w-4' aria-hidden /> : <Maximize2 className='h-4 w-4' aria-hidden />}
            {focus ? 'Quitter' : 'Focus'}
          </button>
        </div>
        <details className='text-sm text-ij-text-subtle'>
          <summary className='inline-flex min-h-11 cursor-pointer list-none items-center py-1 font-semibold text-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 [&::-webkit-details-marker]:hidden'>
            Comment ça marche ?
          </summary>
          <div className='space-y-1.5 pb-1 leading-relaxed'>
            <p>
              Tu ne travailles que les formulations en gras des tableaux de synthèse : l’élément matériel et
              l’élément moral, rien d’autre. {coverage.complete}/{coverage.total} fiches complètes
              {coverage.partial > 0 ? `, ${coverage.partial} partielles signalées` : ''}.
            </p>
            <p>
              {autoTest
                ? 'Récite de tête, révèle segment par segment, puis note-toi une fois que tout est révélé : la fiche reviendra à sa date de révision. Les fiches dues passent d’abord, puis les nouvelles, mélangées, avec les incontournables et les « forte chance » en premier.'
                : 'En mode lecture, tout est visible : tu ne peux ni te noter ni valider une maîtrise ici. Repasse en auto-test pour te noter.'}
            </p>
            <p>{syncLabel}</p>
          </div>
        </details>
      </div>

      {focus ? (
        <div
          data-testid='par-coeur-focus-bar'
          className='sticky top-2 z-30 mb-3 flex min-h-11 flex-nowrap items-center gap-x-3 rounded-2xl border border-ij-border bg-ij-surface/95 px-4 py-2 shadow-ij-card backdrop-blur'
        >
          <span className='min-w-0 truncate text-sm font-bold tabular-nums text-ij-text'>
            Par cœur · {visibleRows.length}/{orderedRows.length} · {masteredHere} maîtrisées
          </span>
          <button
            type='button'
            onClick={toggleFocus}
            className='ml-auto inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-ij-border px-3 py-2 text-sm font-bold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            <Minimize2 className='h-4 w-4' aria-hidden /> Quitter le focus
          </button>
        </div>
      ) : null}

      {!scheduleReady ? (
        <p className='rounded-3xl border border-ij-border bg-ij-surface p-4 text-sm font-semibold text-ij-text-subtle'>
          Chargement de votre file à revoir…
        </p>
      ) : rows.length === 0 ? (
        <p className='rounded-3xl border border-ij-border bg-ij-surface p-4 text-sm font-semibold text-ij-text-subtle'>
          Aucune fiche ne correspond aux filtres actuels.
        </p>
      ) : (
        <div className='space-y-3'>
          {visibleRows.map((item) => {
            const segments = flatSegments(item);
            const total = segments.length;
            const revealed = Math.min(revealedCounts.get(item.id) ?? 0, total);
            const mastered = hasMaitrise(item.id);
            const entry = schedule[item.id];
            const gradeValue = graded.get(item.id);
            const gradeable = canGradeParCoeur({
              totalSegments: total,
              revealedSegments: revealed,
              autoTest,
            });
            const checkEnabled =
              maitriseReady &&
              canToggleMastery({
                mastered,
                totalSegments: total,
                revealedSegments: revealed,
                autoTest,
              }) &&
              (mastered || !gradeValue);
            return (
              <article
                key={item.id}
                data-testid='mot-pour-mot-card'
                className={cn(
                  'rounded-3xl border bg-ij-surface p-4 shadow-ij-card',
                  mastered ? 'border-ij-success/45' : 'border-ij-border',
                )}
              >
                <div className='flex items-start gap-3'>
                  <div className='min-w-0 flex-1'>
                    <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                      <PriorityDots item={item} />
                      <span className='font-ij-mono text-xs font-bold text-ij-accent'>
                        {shortLegalRef(item.legal)}
                      </span>
                      <span className='text-xs font-semibold uppercase tracking-wide text-ij-text-muted'>
                        {familyLabel(item)}
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-xs font-bold',
                          entry && new Date(entry.nextReviewAt).getTime() <= now.getTime()
                            ? 'bg-ij-danger/10 text-ij-danger'
                            : 'bg-ij-bg text-ij-text-subtle',
                        )}
                      >
                        {dueLabel(entry, now)}
                      </span>
                    </div>
                    <h3 className='[font-family:Georgia,serif] mt-1 text-[18px] font-bold leading-snug text-ij-text'>
                      {stripMdBold(item.infraction)}
                    </h3>
                  </div>
                  <button
                    type='button'
                    disabled={!checkEnabled}
                    aria-pressed={mastered}
                    aria-label={
                      mastered
                        ? `Retirer ${stripMdBold(item.infraction)} des maîtrisées`
                        : `Marquer ${stripMdBold(item.infraction)} comme maîtrisée`
                    }
                    title={
                      mastered
                        ? 'Retirer des maîtrisées'
                        : checkEnabled
                          ? 'Je savais : marquer maîtrisée et programmer la révision'
                          : 'Révélez tous les segments en auto-test avant de valider la maîtrise'
                    }
                    onClick={() => {
                      if (mastered) toggleMaitrise(item.id);
                      else grade(item, 'know');
                    }}
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60',
                      mastered
                        ? 'border-ij-success bg-ij-success text-ij-bg'
                        : 'border-ij-border bg-ij-bg text-ij-text-muted',
                      checkEnabled && !mastered && 'hover:border-ij-accent/50 hover:text-ij-accent',
                      !checkEnabled && 'cursor-not-allowed opacity-50',
                    )}
                  >
                    <Check className='h-5 w-5' aria-hidden />
                  </button>
                </div>

                <div className='mt-3 border-t border-ij-border/70 pt-3'>
                  <SegmentList segments={segments} revealedCount={revealed} autoTest={autoTest} />
                </div>

                {autoTest && total > 0 ? (
                  <div className='mt-3 space-y-2'>
                    <div
                      className='h-1.5 overflow-hidden rounded-full bg-ij-bg'
                      role='progressbar'
                      aria-valuenow={revealed}
                      aria-valuemin={0}
                      aria-valuemax={total}
                      aria-label={`Segments révélés pour ${stripMdBold(item.infraction)}`}
                    >
                      <div
                        className='h-full w-full origin-left rounded-full bg-ij-accent transition-transform duration-300 motion-reduce:transition-none'
                        style={{ transform: `scaleX(${total ? revealed / total : 0})` }}
                      />
                    </div>
                    {revealed < total ? (
                      <div className='flex flex-wrap gap-2'>
                        <button
                          type='button'
                          onClick={() =>
                            setRevealedCounts((prev) =>
                              new Map(prev).set(item.id, Math.min(total, revealed + 1)),
                            )
                          }
                          className='inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-ij-accent/40 bg-ij-bg px-4 py-2 text-sm font-bold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:flex-none'
                        >
                          <Eye className='h-4 w-4' aria-hidden />
                          Révéler le segment suivant ({revealed}/{total})
                        </button>
                        <button
                          type='button'
                          onClick={() =>
                            setRevealedCounts((prev) => new Map(prev).set(item.id, total))
                          }
                          className='inline-flex min-h-11 items-center justify-center rounded-2xl px-3 py-2 text-sm font-bold text-ij-text-subtle underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                        >
                          Tout révéler
                        </button>
                      </div>
                    ) : (
                      <button
                        type='button'
                        onClick={() =>
                          setRevealedCounts((prev) => new Map(prev).set(item.id, 0))
                        }
                        className='inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-ij-border bg-ij-surface px-4 py-2 text-sm font-bold text-ij-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
                      >
                        <EyeOff className='h-4 w-4' aria-hidden /> Masquer à nouveau
                      </button>
                    )}

                    {gradeable && !gradeValue ? (
                      <div className='flex flex-wrap gap-2' role='group' aria-label='Auto-évaluation'>
                        <button
                          type='button'
                          onClick={() => grade(item, 'know')}
                          className='inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-ij-accent/50 bg-ij-surface px-4 py-2 text-sm font-bold text-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60 sm:flex-none'
                        >
                          <Check className='h-4 w-4' aria-hidden /> Je savais
                        </button>
                        <button
                          type='button'
                          onClick={() => grade(item, 'review')}
                          className='inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-ij-warning/50 bg-ij-surface px-4 py-2 text-sm font-bold text-ij-warning focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-warning/60 sm:flex-none'
                        >
                          <RotateCcw className='h-4 w-4' aria-hidden /> Hésitant
                        </button>
                        <button
                          type='button'
                          onClick={() => grade(item, 'dontKnow')}
                          className='inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-ij-danger/50 bg-ij-surface px-4 py-2 text-sm font-bold text-ij-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-danger/60 sm:flex-none'
                        >
                          <RotateCcw className='h-4 w-4' aria-hidden /> Je ne savais pas
                        </button>
                      </div>
                    ) : null}
                    {gradeValue && entry ? (
                      <p className='text-sm font-semibold text-ij-text-subtle' aria-live='polite'>
                        {gradeValue === 'know'
                          ? 'Maîtrisée pour cette fois.'
                          : gradeValue === 'review'
                            ? 'Notée hésitante, elle reviendra plus tôt.'
                            : 'À retravailler, elle revient vite.'}{' '}
                        {dueLabel(entry, now)} (intervalle {entry.intervalDays} j).
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
      {retour ? (
        <SessionReturnPanel
          summary={retour}
          className='mt-4'
          nextAction={
            hasNextPack
              ? {
                  label: `Paquet suivant · ${Math.min(PACK, orderedRows.length - visibleRows.length)} fiches`,
                  detail: 'Ou arrêtez là : les échéances de demain sont déjà programmées.',
                  onClick: () => setPackCount((n) => n + 1),
                }
              : {
                  label: 'Voir le tableau complet',
                  detail: 'File terminée pour cette sélection. Demain, les dues repasseront devant.',
                  href: '/infractions?vue=tableau',
                }
          }
        />
      ) : scheduleReady && !fullList && visibleRows.length < orderedRows.length ? (
        <button
          type='button'
          onClick={() => setPackCount((n) => n + 1)}
          className='mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-ij-accent px-6 py-3.5 text-base font-bold text-ij-bg hover:opacity-95'
        >
          Paquet suivant · {Math.min(PACK, orderedRows.length - visibleRows.length)} fiches{' '}
          <ChevronRight className='h-5 w-5' aria-hidden />
        </button>
      ) : scheduleReady && !fullList && orderedRows.length > PACK ? (
        <p className='mt-4 rounded-2xl border border-ij-accent/40 bg-ij-surface px-4 py-3 text-center text-sm font-semibold text-ij-accent'>
          File terminée : {orderedRows.length}/{orderedRows.length} fiches vues · {masteredHere}{' '}
          maîtrisées.
        </p>
      ) : null}
    </section>
  );
}
