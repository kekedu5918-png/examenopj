'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Brain, ChevronDown, Layers, Play, RotateCcw, Settings2, Shuffle } from 'lucide-react';

import {
  FreemiumDailyQuotaProgress,
  FreemiumFlashcardsDailyLimitWall,
} from '@/components/access/freemium-daily-quota';
import { FlashcardExempleApercu } from '@/components/entrainement/ExempleApercu';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { scrollTopInstant,SessionFocus } from '@/components/session/SessionFocus';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { publicThemes, themeShortLabel } from '@/data/themes-public';
import { mirrorServerQuota } from '@/features/access/daily-quota-client';
import type { ContentAccessSnapshot } from '@/features/access/get-content-access';
import {
  EntrainementClientError,
  fetchEntrainementQuota,
  previewFlashcardsSession,
  startFlashcardsSession,
} from '@/features/entrainement/client';
import type { FlashcardExemple } from '@/features/entrainement/exemple';
import type {
  EntrainementQuotaSnapshot,
  FlashcardsPreviewResponse,
} from '@/features/entrainement/types';
import { getFlashcardSchedule } from '@/features/examenopj/actions/get-flashcard-schedule';
import { recordFlashcardReview } from '@/features/examenopj/actions/record-flashcard-review';
import { buildFlashcardsReturn } from '@/lib/session-return';
import { cn } from '@/utils/cn';

import { FlashcardInterface } from './FlashcardInterface';
import { FlashcardResult } from './FlashcardResult';
import {
  type FlashcardSchedule,
  loadFlashcardSchedule,
  mergeSchedules,
  recordFlashcardAnswer,
  saveFlashcardSchedule,
} from './flashcards-progress';
import type { ContentStudyMode, PreparedFlashcard } from './types';

function themeMeta(num: number) {
  return publicThemes.find((f) => f.numero === num);
}

type CategoryFilter = 'all' | 'atteintes-aux-biens' | 'atteintes-aux-personnes' | 'procedure-penale';

function progressScopeFromUI(category: CategoryFilter, theme: number | 'all'): string {
  if (category !== 'all') return `c:${category}`;
  if (theme === 'all') return 'all';
  return String(theme);
}

const CAT_QUERY: Record<string, CategoryFilter> = {
  'atteintes-aux-biens': 'atteintes-aux-biens',
  'atteintes-aux-personnes': 'atteintes-aux-personnes',
  'procedure-penale': 'procedure-penale',
};

type FlashcardsPageClientProps = {
  initialAccess?: ContentAccessSnapshot;
  /** Première carte de la banque, recto en exemple lecture seule (SSR). */
  exempleCarte?: FlashcardExemple | null;
};

export function FlashcardsPageClient({ initialAccess, exempleCarte }: FlashcardsPageClientProps) {
  const searchParams = useSearchParams();

  const access: ContentAccessSnapshot = initialAccess ?? {
    tier: 'full',
    maxQuizQuestionsPerDay: null,
    maxFlashcardsPerDay: null,
  };
  // Quota et sélection : état serveur (compteurs et rectos distribués,
  // le deck et ses versos ne sont plus dans le bundle client).
  const [quotaSnapshot, setQuotaSnapshot] = useState<EntrainementQuotaSnapshot | null>(null);
  const [preview, setPreview] = useState<FlashcardsPreviewResponse | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [launchError, setLaunchError] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState('');

  const [phase, setPhase] = useState<'select' | 'play' | 'result'>('select');
  const [customOpen, setCustomOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [theme, setTheme] = useState<number | 'all'>('all');
  const [contentMode, setContentMode] = useState<ContentStudyMode>('mixed');
  const [deck, setDeck] = useState<PreparedFlashcard[]>([]);
  const deckRef = useRef(deck);
  deckRef.current = deck;

  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  indexRef.current = index;
  const [direction, setDirection] = useState(1);
  const [know, setKnow] = useState(0);
  const [review, setReview] = useState(0);
  const [dontKnow, setDontKnow] = useState(0);
  const [sessionKnowIds, setSessionKnowIds] = useState<string[]>([]);
  const [sessionReviewIds, setSessionReviewIds] = useState<string[]>([]);
  const [sessionDontKnowIds, setSessionDontKnowIds] = useState<string[]>([]);
  const [schedule, setSchedule] = useState<FlashcardSchedule>({});
  const scheduleRef = useRef<FlashcardSchedule>({});
  scheduleRef.current = schedule;

  useEffect(() => {
    const local = loadFlashcardSchedule();
    setSchedule(local);
    let cancelled = false;
    void getFlashcardSchedule().then((remote) => {
      if (cancelled || Object.keys(remote).length === 0) return;
      setSchedule((prev) => {
        const merged = mergeSchedules(prev, remote);
        saveFlashcardSchedule(merged);
        return merged;
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lastModeRef = useRef<ContentStudyMode>('mixed');
  const lastScopeRef = useRef<string>('all');
  const lastLaunchRef = useRef<{
    category: CategoryFilter;
    theme: number | 'all';
    contentMode: ContentStudyMode;
  }>({ category: 'all', theme: 'all', contentMode: 'mixed' });

  useEffect(() => {
    const q = searchParams.get('cat');
    if (q && CAT_QUERY[q]) setCategoryFilter(CAT_QUERY[q]!);
  }, [searchParams]);

  useEffect(() => {
    const fid = searchParams.get('f');
    if (!fid) return;
    const n = Number.parseInt(fid, 10);
    if (!Number.isNaN(n)) {
      setTheme(n);
      setCategoryFilter('all');
      return;
    }
    const legacy = fid.match(/^f(\d{1,2})$/i); const meta = legacy ? publicThemes.find((f) => f.numero === Number(legacy[1])) : undefined;
    if (meta) {
      setTheme(meta.numero);
      setCategoryFilter('all');
    }
  }, [searchParams]);

  // Quota serveur, relu à chaque retour à la sélection ou au résultat.
  useEffect(() => {
    if (phase === 'play') return;
    let cancelled = false;
    void fetchEntrainementQuota()
      .then((snapshot) => {
        if (cancelled) return;
        setQuotaSnapshot(snapshot);
        mirrorServerQuota('flashcards', snapshot.flashcards.used, snapshot.parisDay);
      })
      .catch(() => {
        if (!cancelled) setLaunchError('Quota indisponible pour le moment — réessayez.');
      });
    return () => {
      cancelled = true;
    };
  }, [phase]);

  // Aperçu exact de la sélection (dues, nouvelles, jouables), sans
  // émission de deck ni réservation de quota.
  useEffect(() => {
    if (phase !== 'select') return;
    let cancelled = false;
    const timer = setTimeout(() => {
      void previewFlashcardsSession({
        category: categoryFilter,
        theme,
        contentMode,
        schedule: Object.fromEntries(
          Object.entries(scheduleRef.current).map(([id, entry]) => [
            id,
            { nextReviewAt: entry.nextReviewAt },
          ]),
        ),
      })
        .then((result) => {
          if (cancelled) return;
          setPreviewFailed(false);
          setPreview(result);
          setQuotaSnapshot((prev) =>
            prev ? { ...prev, flashcards: result.quota, parisDay: result.parisDay } : prev,
          );
        })
        .catch(() => {
          if (!cancelled) {
            setPreview(null);
            setPreviewFailed(true);
          }
        });
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [phase, categoryFilter, theme, contentMode, schedule]);

  const maxFlashcardsPerDay = quotaSnapshot?.flashcards.limit ?? access.maxFlashcardsPerDay;
  const flashUsedToday = quotaSnapshot?.flashcards.used ?? 0;
  const flashRemainingToday = quotaSnapshot
    ? quotaSnapshot.flashcards.remaining
    : access.maxFlashcardsPerDay;

  const flashSelectBlocked =
    phase === 'select' && maxFlashcardsPerDay != null && flashUsedToday >= maxFlashcardsPerDay;

  const progressScope = useMemo(
    () => progressScopeFromUI(categoryFilter, theme),
    [categoryFilter, theme]
  );

  const playableCount = preview?.playableCount ?? 0;
  const sourceCount = preview?.sourceCount ?? 0;
  // Tant que l'aperçu n'est pas arrivé, les compteurs vaudraient 0 :
  // on affiche un état de chargement, jamais un faux « 0 carte ».
  const previewLoading = preview === null && !previewFailed;

  const startSession = useCallback(
    async (input: {
      category: CategoryFilter;
      theme: number | 'all';
      contentMode: ContentStudyMode;
      dueOnly?: boolean;
      cardIds?: string[];
    }) => {
      if (launching) return;
      setLaunching(true);
      setLaunchError(null);
      lastModeRef.current = input.contentMode;
      lastScopeRef.current = progressScopeFromUI(input.category, input.theme);
      lastLaunchRef.current = {
        category: input.category,
        theme: input.theme,
        contentMode: input.contentMode,
      };
      try {
        const session = await startFlashcardsSession({
          category: input.category,
          theme: input.theme,
          contentMode: input.contentMode,
          dueOnly: input.dueOnly,
          cardIds: input.cardIds,
          schedule: Object.fromEntries(
            Object.entries(scheduleRef.current).map(([id, entry]) => [
              id,
              { nextReviewAt: entry.nextReviewAt },
            ]),
          ),
        });
        if (session.cards.length === 0) {
          setLaunchError('Aucune carte pour cette sélection.');
          return;
        }
        mirrorServerQuota('flashcards', session.quota.used, session.parisDay);
        setQuotaSnapshot((prev) =>
          prev ? { ...prev, flashcards: session.quota, parisDay: session.parisDay } : prev,
        );
        setSessionToken(session.sessionToken);
        setDeck(session.cards.map((card) => ({ card, due: card.due })));
        setIndex(0);
        setDirection(1);
        setKnow(0);
        setReview(0);
        setDontKnow(0);
        setSessionKnowIds([]);
        setSessionReviewIds([]);
        setSessionDontKnowIds([]);
        scrollTopInstant();
        setPhase('play');
      } catch (error) {
        if (error instanceof EntrainementClientError && error.code === 'quota_exhausted') {
          if (error.quota) {
            setQuotaSnapshot((prev) =>
              prev
                ? { ...prev, flashcards: error.quota!, parisDay: error.parisDay ?? prev.parisDay }
                : prev,
            );
            mirrorServerQuota('flashcards', error.quota.used, error.parisDay ?? '');
          }
          setPhase('select');
        } else {
          setLaunchError(
            error instanceof Error ? error.message : 'Lancement impossible — réessayez.',
          );
        }
      } finally {
        setLaunching(false);
      }
    },
    [launching]
  );

  const handleStart = () => {
    void startSession({ category: categoryFilter, theme, contentMode });
  };

  const handleStartDue = () => {
    void startSession({ category: categoryFilter, theme, contentMode, dueOnly: true });
  };

  const handleAnswer = useCallback(
    (kind: 'know' | 'review' | 'dontKnow') => {
      const d = deckRef.current;
      const i = indexRef.current;
      if (i < 0 || i >= d.length) return;
      const current = d[i]!;
      const id = current.card.id;
      recordFlashcardAnswer(progressScope, id, kind);
      setSchedule(loadFlashcardSchedule());
      void recordFlashcardReview({ cardId: id, scope: progressScope, bucket: kind });

      if (kind === 'know') {
        setKnow((n) => n + 1);
        setSessionKnowIds((r) => [...r, id]);
      }
      else if (kind === 'review') {
        setReview((n) => n + 1);
        setSessionReviewIds((r) => [...r, id]);
      } else {
        setDontKnow((n) => n + 1);
        setSessionDontKnowIds((r) => [...r, id]);
      }

      setDirection(1);
      // Fin de deck : le bilan s'affiche de façon synchrone, sans attendre
      // la fin d'une animation de sortie (aucun délai ajouté).
      if (i + 1 >= d.length) setPhase('result');
      setIndex((prev) => prev + 1);
    },
    [progressScope]
  );

  const handlePrevious = () => {
    setDirection(-1);
    setIndex((i) => Math.max(0, i - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((i) => Math.min(deckRef.current.length - 1, i + 1));
  };

  const handleRandom = () => {
    const len = deckRef.current.length;
    if (len <= 1) return;
    setDirection(1);
    const cur = indexRef.current;
    setIndex(() => {
      let j = Math.floor(Math.random() * len);
      if (j === cur) j = (j + 1) % len;
      return j;
    });
  };

  const handleReviewWeak = () => {
    const weak = [...new Set([...sessionReviewIds, ...sessionDontKnowIds])];
    if (weak.length === 0) {
      setPhase('select');
      return;
    }
    // Nouvelle distribution serveur : le quota du jour s'applique aussi
    // à la révision des cartes non maîtrisées.
    void startSession({ ...lastLaunchRef.current, cardIds: weak });
  };

  const handleRestartAll = () => {
    void startSession({ ...lastLaunchRef.current });
  };

  const handleChangeTheme = () => {
    setPhase('select');
    setDeck([]);
    setIndex(0);
  };

  /**
   * Taille réelle de la prochaine session : jamais plus que le plafond de
   * session (20) ni, en gratuit, que le quota restant du jour. C'est elle
   * qu'on annonce — pas la taille de la sélection filtrée.
   */
  const sessionCap = flashRemainingToday ?? 20;
  const sessionSize = Math.min(20, playableCount, sessionCap);

  const dueCounts = { due: preview?.dueCount ?? 0, fresh: preview?.freshCount ?? 0 };

  const dueSessionSize = Math.min(20, dueCounts.due, sessionCap);

  // Bilan retour (lot A) : échéances réelles du planning fusionné
  // local + compte, résultats par thème des cartes effectivement notées.
  const retour =
    phase === 'result'
      ? buildFlashcardsReturn({
          know,
          review,
          dontKnow,
          scheduleNextReviewAts: Object.values(schedule).map((entry) => entry.nextReviewAt),
          sessionId: sessionToken || undefined,
          outcomes: deck
            .filter(
              (p) =>
                sessionKnowIds.includes(p.card.id) ||
                sessionReviewIds.includes(p.card.id) ||
                sessionDontKnowIds.includes(p.card.id),
            )
            .map((p) => ({
              themeLabel: themeShortLabel(p.card.theme),
              ok: sessionKnowIds.includes(p.card.id),
              // Erreurs nommées + registre de re-test (chantier 1) : le
              // recto nomme la carte, son cadre légal sert de référence.
              // Le re-test réel reste le planning SM-2 de ces cartes.
              itemKey: p.card.id,
              itemLabel: p.card.nom,
              reference: p.card.legal || undefined,
              pointKey: `card-theme:${p.card.theme}`,
              pointLabel:
                publicThemes.find((t) => t.numero === p.card.theme)?.titre ??
                themeShortLabel(p.card.theme),
            })),
        })
      : null;

  const prepared = index < deck.length ? deck[index] : null;
  const fascMeta = prepared ? themeMeta(prepared.card.theme) : null;

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.flashcards} pad='tight'>
      {phase === 'select' ? (
        <>
          <h1 className='[font-family:Georgia,serif] text-2xl font-black tracking-tight text-ij-text sm:text-3xl'>Flashcards</h1>
          <p className='mt-1 text-sm text-ij-text-subtle'>Le principe : tu récites ta réponse de tête, tu retournes la carte, puis tu dis honnêtement si tu savais ou non. {maxFlashcardsPerDay != null ? `En gratuit : ${maxFlashcardsPerDay} cartes par jour.` : 'Sessions plafonnées à 20 cartes.'}</p>
        </>
      ) : null}

      {phase === 'select' && maxFlashcardsPerDay != null && flashUsedToday < maxFlashcardsPerDay ? (
        <FreemiumDailyQuotaProgress used={flashUsedToday} max={maxFlashcardsPerDay} unit='flashcards' />
      ) : null}

      {flashSelectBlocked ? <FreemiumFlashcardsDailyLimitWall /> : null}

      {phase === 'select' && !flashSelectBlocked ? (
        <div className='mx-auto mt-5 max-w-2xl'>
          <section aria-label='Lancer une session' className='rounded-3xl border border-ij-accent/30 bg-ij-surface p-5 shadow-ij-card'>
            {previewLoading ? (
              <>
                <p className='text-sm font-semibold text-ij-text' aria-live='polite'>Préparation de ta session…</p>
                <div aria-hidden='true' className='mt-2 space-y-2'>
                  <div className='h-3 animate-pulse rounded bg-ij-border' />
                  <div className='h-3 w-2/3 animate-pulse rounded bg-ij-border' />
                </div>
              </>
            ) : previewFailed ? (
              <p className='text-sm font-semibold text-ij-text'>Aperçu indisponible pour le moment — réessaie dans un instant.</p>
            ) : (
              <>
                <p className='text-sm font-semibold text-ij-text'>
                  {dueCounts.due > 0 ? `${dueCounts.due} carte${dueCounts.due > 1 ? 's' : ''} due${dueCounts.due > 1 ? 's' : ''} aujourd’hui` : 'Aucune carte à réviser aujourd’hui — passe aux nouvelles'}
                </p>
                <p className='mt-1 text-sm text-ij-text-subtle'>
                  {sessionSize} carte{sessionSize > 1 ? 's' : ''} dans cette session · ~{Math.max(1, Math.ceil(sessionSize * 0.4))} min · {dueCounts.fresh} nouvelles disponibles
                  {maxFlashcardsPerDay != null ? ` · quota gratuit : ${flashRemainingToday} restante${(flashRemainingToday ?? 0) > 1 ? 's' : ''} aujourd’hui sur ${maxFlashcardsPerDay}/jour` : null}
                </p>
              </>
            )}
            {dueCounts.due > 0 ? (
              <button type='button' onClick={handleStartDue} className='mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-ij-accent px-6 py-3.5 text-base font-bold text-ij-bg hover:opacity-95'>
                <RotateCcw className='h-5 w-5' aria-hidden /> Réviser ce qui est dû · {dueSessionSize} carte{dueSessionSize > 1 ? 's' : ''}
              </button>
            ) : null}
            <button type='button' disabled={playableCount === 0 || flashRemainingToday === 0 || launching || !preview} onClick={handleStart}
              className={dueCounts.due > 0
                ? 'mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-ij-accent/40 px-6 py-2.5 text-sm font-bold text-ij-accent disabled:cursor-not-allowed disabled:border-ij-border disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
                : 'mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-ij-accent px-6 py-3.5 text-base font-bold text-ij-bg enabled:hover:opacity-95 disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'}>
              <Play className='h-5 w-5' aria-hidden /> {launching ? 'Lancement…' : previewLoading ? 'Lancer la session' : `Lancer · ${sessionSize} carte${sessionSize > 1 ? 's' : ''} · ~${Math.max(1, Math.ceil(sessionSize * 0.4))} min`}
            </button>
            {launchError ? (
              <p role='alert' className='mt-3 text-sm font-medium text-ij-danger'>{launchError}</p>
            ) : null}
            {maxFlashcardsPerDay != null ? (
              <p className='mt-3 text-xs text-ij-text-subtle'>
                Gratuit : chaque carte lancée compte dans le quota du jour ({maxFlashcardsPerDay}/jour, remise à zéro à minuit, heure de Paris).
              </p>
            ) : null}
          </section>
          {exempleCarte ? <FlashcardExempleApercu exemple={exempleCarte} /> : null}
          <button type='button' aria-expanded={customOpen} onClick={() => setCustomOpen((v) => !v)}
            className='mt-4 flex min-h-11 w-full items-center justify-between rounded-2xl border border-ij-border bg-ij-surface px-4 py-2.5 text-sm font-bold text-ij-text'>
            <span className='inline-flex items-center gap-2'><Settings2 className='h-4 w-4 text-ij-accent' aria-hidden /> Personnaliser</span>
            <ChevronDown className={cn('h-4 w-4 transition', customOpen && 'rotate-180')} aria-hidden />
          </button>
          {customOpen ? (<>
          {/* Main config card */}
          <div className='relative overflow-hidden rounded-2xl border border-ij-border bg-ij-surface p-6 shadow-ij-card md:p-8'>
            

            <div className='relative space-y-8'>
              {/* ── Catégorie ── */}
              <div className='space-y-3'>
                <p className='text-[10px] font-black uppercase tracking-[0.15em] text-ij-text-subtle'>Catégorie</p>
                <div className='flex flex-wrap gap-2'>
                  {(
                    [
                      { value: 'all', label: 'Toutes les cartes' },
                      { value: 'atteintes-aux-biens', label: 'Atteintes aux biens' },
                      { value: 'atteintes-aux-personnes', label: 'Atteintes aux personnes' },
                      { value: 'procedure-penale', label: 'Procédure pénale' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.value}
                      type='button'
                      onClick={() => { setCategoryFilter(cat.value); if (cat.value !== 'all') setTheme('all'); }}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150',
                        categoryFilter === cat.value
                          ? 'border-ij-accent bg-ij-accent-soft text-ij-accent'
                          : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium hover:bg-ij-surface-3 hover:text-ij-text',
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Module crimes et délits contre les personnes–nullité des actes de procédure ── */}
              {categoryFilter === 'all' ? (
                <div className='space-y-3'>
                  <p className='text-[10px] font-black uppercase tracking-[0.15em] text-ij-text-subtle'>Module thématique</p>
                  <div className='flex flex-wrap gap-1.5'>
                    <button
                      type='button'
                      onClick={() => setTheme('all')}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150',
                        theme === 'all'
                          ? 'border-ij-accent bg-ij-accent-soft text-ij-accent'
                          : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium hover:text-ij-text',
                      )}
                    >
                      Tous
                    </button>
                    {publicThemes.map((f) => (
                      <button
                        key={f.numero}
                        type='button'
                        onClick={() => setTheme(f.numero)}
                        title={f.titre}
                        className={cn(
                          'inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150',
                          theme === f.numero
                            ? 'border-ij-accent bg-ij-accent-soft text-ij-accent'
                            : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium hover:text-ij-text',
                        )}
                      >
                        {themeShortLabel(f.numero)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* ── Contenu à réviser ── */}
              {categoryFilter === 'procedure-penale' ? (
                <p className='rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm text-ij-text-subtle'>
                  Délais, seuils, autorités et sanctions, en mode Par cœur : les cartes dues reviennent
                  d’abord, puis les nouvelles.
                </p>
              ) : (
              <div className='space-y-3'>
                <p className='text-[10px] font-black uppercase tracking-[0.15em] text-ij-text-subtle'>Contenu à réviser</p>
                <div className='grid grid-cols-3 gap-3'>
                  {(
                    [
                      { value: 'materiel' as const, label: 'Élément matériel', desc: 'Acte, résultat, lien causal', icon: Layers, active: 'border-ij-accent bg-ij-accent-soft text-ij-text', activeIcon: 'text-ij-accent' },
                      { value: 'moral' as const, label: 'Élément moral', desc: 'Intention ou imprudence', icon: Brain, active: 'border-ij-accent bg-ij-accent-soft text-ij-text', activeIcon: 'text-ij-accent' },
                      { value: 'mixed' as const, label: 'Tout mélangé', desc: 'Matériel + moral aléatoire', icon: Shuffle, active: 'border-ij-accent bg-ij-accent-soft text-ij-text', activeIcon: 'text-ij-accent' },
                    ]
                  ).map((m) => {
                    const Icon = m.icon;
                    const isActive = contentMode === m.value;
                    return (
                      <button
                        key={m.value}
                        type='button'
                        onClick={() => setContentMode(m.value)}
                        className={cn(
                          'relative flex flex-col gap-2.5 overflow-hidden rounded-xl border p-4 text-left transition-all duration-200',
                          isActive
                            ? m.active
                            : 'border-ij-border bg-ij-surface text-ij-text-subtle hover:border-ij-border-medium hover:bg-ij-surface-3',
                        )}
                      >
                        {isActive && <div className='absolute inset-x-0 top-0 h-px bg-ij-surface opacity-40' />}
                        <Icon className={cn('h-5 w-5 shrink-0', isActive ? m.activeIcon : 'text-ij-text-subtle')} strokeWidth={1.75} />
                        <span className='text-sm font-bold leading-tight'>{m.label}</span>
                        <span className={cn('text-[10px] leading-snug', isActive ? 'opacity-70' : 'text-ij-text-subtle')}>{m.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              )}
              {/* ── Messages d'état ── */}
              {preview != null && sourceCount === 0 ? (
                <p className='rounded-xl border border-ij-warning/20 bg-ij-surface px-4 py-3 text-sm text-ij-warning'>
                  Aucune flashcard pour ce module pour le moment.
                </p>
              ) : null}
              {preview != null && sourceCount > 0 && playableCount === 0 ? (
                <p className='rounded-xl border border-ij-warning/20 bg-ij-surface px-4 py-3 text-sm text-ij-warning'>
                  Aucune carte pour ce mode — essayez &laquo;&nbsp;Tout mélangé&nbsp;&raquo;.
                </p>
              ) : null}

              {/* ── Stats + CTA ── */}
              {playableCount > 0 ? (
                <div className='space-y-4'>
                  <div className='flex items-center justify-between rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm'>
                    <span className='text-ij-text-subtle'>
                      {dueCounts.due > 0 ? (
                        <>
                          <span className='font-bold text-ij-accent'>{dueCounts.due} à revoir aujourd’hui</span>
                          {' · '}
                          {dueCounts.fresh} nouvelles
                        </>
                      ) : (
                        <>Aucune carte due · {dueCounts.fresh} nouvelles</>
                      )}
                    </span>
                    <div className='flex items-center gap-2'>
                      <span className='font-bold tabular-nums text-ij-warning'>{sessionSize} carte{sessionSize > 1 ? 's' : ''}</span>
                      <span className='text-ij-text-subtle'>·</span>
                      <span className='text-ij-text-subtle'>~{Math.max(1, Math.ceil(sessionSize * 0.25))} min</span>
                    </div>
                  </div>
                  {maxFlashcardsPerDay != null ? (
                    <p className='text-sm text-ij-text-subtle'>
                      Gratuit : {flashRemainingToday} carte{(flashRemainingToday ?? 0) > 1 ? 's' : ''} restante{(flashRemainingToday ?? 0) > 1 ? 's' : ''} aujourd’hui (quota {maxFlashcardsPerDay}/jour), illimité en Premium.
                    </p>
                  ) : (
                    <p className='text-sm text-ij-text-subtle'>Sessions plafonnées à 20 cartes : relancez pour continuer la sélection.</p>
                  )}
                  <button
                    type='button'
                    disabled={flashRemainingToday === 0 || launching}
                    onClick={handleStart}
                    className='w-full rounded-2xl bg-ij-accent px-8 py-4 text-center text-base font-bold text-ij-bg shadow-ij-card transition-all duration-200 hover:shadow-ij-card enabled:hover:opacity-95 disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
                  >
                    <span className='relative z-10'>Lancer la session →</span>
                    
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          </>) : null}
        </div>
      ) : null}

      {phase === 'play' && (
        <div className='mx-auto max-w-lg'>
          <SessionFocus />
          <button type='button' onClick={handleChangeTheme} className='mb-2 inline-flex min-h-11 items-center text-sm font-semibold text-ij-accent'>← Quitter la session</button>
          {/* Pas d'AnimatePresence mode="wait" : la carte suivante est
              montée (et interactive) dès le changement d'index, son
              animation d'entrée directionnelle est purement visuelle. */}
          {prepared && fascMeta ? (
              <FlashcardInterface
                sessionToken={sessionToken}
                key={`${prepared.card.id}-${prepared.card.facet}-${index}`}
                prepared={prepared}
                index={index}
                total={deck.length}
                direction={direction}
                themeLabel={fascMeta.titre}
                themeNum={prepared.card.theme}
                counts={{ know, review, dontKnow }}
                onAnswer={handleAnswer}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onRandom={handleRandom}
              />
            ) : null}
        </div>
      )}

      {phase === 'result' && (<>
        <SessionFocus />
        <FlashcardResult
          know={know}
          review={review}
          dontKnow={dontKnow}
          quotaExhausted={
            maxFlashcardsPerDay != null && flashUsedToday >= maxFlashcardsPerDay
          }
          quotaPerDay={maxFlashcardsPerDay}
          retour={retour ?? undefined}
          onReviewWeak={handleReviewWeak}
          onRestartAll={handleRestartAll}
          onChangeTheme={handleChangeTheme}
        />
      </>)}
    </InteriorPageShell>
  );
}
