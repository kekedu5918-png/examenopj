'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { Brain, ChevronDown, Layers, Play, RotateCcw, Settings2, Shuffle } from 'lucide-react';

import {
  FreemiumDailyQuotaProgress,
  FreemiumFlashcardsDailyLimitWall,
} from '@/components/access/freemium-daily-quota';
import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { scrollTopInstant,SessionFocus } from '@/components/session/SessionFocus';
import { SHELL_GLOW } from '@/constants/interior-shell-glow';
import { fasciculesList, themeShortLabel } from '@/data/fascicules-list';
import { type Flashcard, flashcardsData } from '@/data/flashcards-data';
import {
  addDailyFlashcardReviewCount,
  getDailyFlashcardReviewCount,
} from '@/features/access/daily-quota-client';
import type { ContentAccessSnapshot } from '@/features/access/get-content-access';
import { getFlashcardSchedule } from '@/features/examenopj/actions/get-flashcard-schedule';
import { recordFlashcardReview } from '@/features/examenopj/actions/record-flashcard-review';
import { cn } from '@/utils/cn';

import { FlashcardInterface } from './FlashcardInterface';
import { FlashcardResult } from './FlashcardResult';
import {
  type FlashcardSchedule,
  loadFlashcardSchedule,
  mergeSchedules,
  orderByDue,
  recordFlashcardAnswer,
  saveFlashcardSchedule,
} from './flashcards-progress';
import type { ContentStudyMode, FlashcardFacet, PreparedFlashcard } from './types';

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function cardHasPlayableFacet(c: Flashcard, mode: ContentStudyMode): boolean {
  if (c.domaine === 'Procédure pénale') return (c.materiel?.length ?? 0) > 0;
  const hasMM = !!c.materielMoralComplet?.trim();
  const hasM = (c.materiel?.length ?? 0) > 0;
  const hasMo = !!c.moral?.trim();
  if (mode === 'materiel') return hasMM || hasM;
  if (mode === 'moral') return hasMM || hasMo;
  return hasMM || hasM || hasMo;
}

function filterCardsByMode(cards: Flashcard[], mode: ContentStudyMode): Flashcard[] {
  return cards.filter((c) => cardHasPlayableFacet(c, mode));
}

function pickFacet(card: Flashcard, mode: ContentStudyMode): FlashcardFacet {
  if (card.domaine === 'Procédure pénale') return 'materiel';
  const hasMM = !!card.materielMoralComplet?.trim();
  const hasM = (card.materiel?.length ?? 0) > 0;
  const hasMo = !!card.moral?.trim();

  if (mode === 'materiel') {
    if (hasMM) return 'materielMoral';
    return 'materiel';
  }
  if (mode === 'moral') {
    if (hasMM) return 'materielMoral';
    return 'moral';
  }
  const opts: FlashcardFacet[] = [];
  if (hasMM) opts.push('materielMoral');
  if (!hasMM) {
    if (hasM) opts.push('materiel');
    if (hasMo) opts.push('moral');
  }
  if (opts.length === 0) return 'materiel';
  return opts[Math.floor(Math.random() * opts.length)]!;
}

function prepareDeck(
  cards: Flashcard[],
  mode: ContentStudyMode,
  schedule: FlashcardSchedule,
): PreparedFlashcard[] {
  const { due, fresh, later } = orderByDue(cards, schedule);
  const ordered = [...due, ...shuffle(fresh), ...later];
  const dueIds = new Set(due.map((c) => c.id));
  return ordered.map((card) => ({ card, facet: pickFacet(card, mode), due: dueIds.has(card.id) }));
}

function fasciculeMeta(num: number) {
  return fasciculesList.find((f) => f.numero === num);
}

type CategoryFilter = 'all' | 'atteintes-aux-biens' | 'atteintes-aux-personnes' | 'procedure-penale';

function progressScopeFromUI(category: CategoryFilter, fascicule: number | 'all'): string {
  if (category !== 'all') return `c:${category}`;
  if (fascicule === 'all') return 'all';
  return String(fascicule);
}

function cardMatchesProgressScope(card: Flashcard, scope: string): boolean {
  if (scope === 'all') return true;
  if (scope.startsWith('c:')) return card.categorieSlug === scope.slice(2);
  if (/^\d+$/.test(scope)) return card.fascicule === Number(scope);
  return true;
}

const CAT_QUERY: Record<string, CategoryFilter> = {
  'atteintes-aux-biens': 'atteintes-aux-biens',
  'atteintes-aux-personnes': 'atteintes-aux-personnes',
  'procedure-penale': 'procedure-penale',
};

type FlashcardsPageClientProps = {
  initialAccess?: ContentAccessSnapshot;
};

export function FlashcardsPageClient({ initialAccess }: FlashcardsPageClientProps) {
  const searchParams = useSearchParams();

  const access: ContentAccessSnapshot = initialAccess ?? {
    tier: 'full',
    maxQuizQuestionsPerDay: null,
    maxFlashcardsPerDay: null,
  };
  const maxFlashcardsPerDay = access.maxFlashcardsPerDay;

  const [phase, setPhase] = useState<'select' | 'play' | 'result'>('select');
  const [customOpen, setCustomOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [fascicule, setFascicule] = useState<number | 'all'>('all');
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
  const [sessionReviewIds, setSessionReviewIds] = useState<string[]>([]);
  const [sessionDontKnowIds, setSessionDontKnowIds] = useState<string[]>([]);
  const [fcQuotaTick, setFcQuotaTick] = useState(0);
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

  const exitToResultRef = useRef(false);
  const lastModeRef = useRef<ContentStudyMode>('mixed');
  const lastScopeRef = useRef<string>('all');

  useEffect(() => {
    const q = searchParams.get('cat');
    if (q && CAT_QUERY[q]) setCategoryFilter(CAT_QUERY[q]!);
  }, [searchParams]);

  useEffect(() => {
    const fid = searchParams.get('f');
    if (!fid) return;
    const n = Number.parseInt(fid, 10);
    if (!Number.isNaN(n)) {
      setFascicule(n);
      setCategoryFilter('all');
      return;
    }
    const meta = fasciculesList.find((f) => f.id === fid);
    if (meta) {
      setFascicule(meta.numero);
      setCategoryFilter('all');
    }
  }, [searchParams]);

  useEffect(() => {
    if (phase === 'select') setFcQuotaTick((t) => t + 1);
  }, [phase]);

  const flashUsedToday = useMemo(() => {
    if (maxFlashcardsPerDay == null) return 0;
    void fcQuotaTick;
    return getDailyFlashcardReviewCount();
  }, [maxFlashcardsPerDay, fcQuotaTick]);

  const flashRemainingToday = useMemo(() => {
    if (maxFlashcardsPerDay == null) return null;
    return Math.max(0, maxFlashcardsPerDay - flashUsedToday);
  }, [maxFlashcardsPerDay, flashUsedToday]);

  const flashSelectBlocked =
    phase === 'select' && maxFlashcardsPerDay != null && flashUsedToday >= maxFlashcardsPerDay;

  const progressScope = useMemo(
    () => progressScopeFromUI(categoryFilter, fascicule),
    [categoryFilter, fascicule]
  );

  const filteredSource = useMemo(() => {
    if (categoryFilter !== 'all') {
      return flashcardsData.filter((c) => c.categorieSlug === categoryFilter);
    }
    if (fascicule === 'all') return flashcardsData;
    return flashcardsData.filter((c) => c.fascicule === fascicule);
  }, [categoryFilter, fascicule]);

  const playableForMode = useMemo(
    () => filterCardsByMode(filteredSource, contentMode),
    [filteredSource, contentMode]
  );

  const startSession = useCallback(
    (cards: Flashcard[], mode: ContentStudyMode, scope: string) => {
      if (cards.length === 0) return;
      lastModeRef.current = mode;
      lastScopeRef.current = scope;
      let prepared = prepareDeck(cards, mode, scheduleRef.current).slice(0, 20);
      if (maxFlashcardsPerDay != null) {
        const rem = Math.max(0, maxFlashcardsPerDay - getDailyFlashcardReviewCount());
        if (rem === 0) return;
        prepared = prepared.slice(0, rem);
      }
      setDeck(prepared);
      setIndex(0);
      setDirection(1);
      setKnow(0);
      setReview(0);
      setDontKnow(0);
      setSessionReviewIds([]);
      setSessionDontKnowIds([]);
      exitToResultRef.current = false;
      scrollTopInstant();
      setPhase('play');
    },
    [maxFlashcardsPerDay]
  );

  const handleStart = () => {
    startSession(playableForMode, contentMode, progressScope);
  };

  const handleStartDue = () => {
    const { due } = orderByDue(playableForMode, scheduleRef.current);
    if (due.length > 0) startSession(due, contentMode, progressScope);
  };

  const handleExitComplete = useCallback(() => {
    if (exitToResultRef.current) {
      exitToResultRef.current = false;
      setPhase('result');
    }
  }, []);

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

      if (kind === 'know') setKnow((n) => n + 1);
      else if (kind === 'review') {
        setReview((n) => n + 1);
        setSessionReviewIds((r) => [...r, id]);
      } else {
        setDontKnow((n) => n + 1);
        setSessionDontKnowIds((r) => [...r, id]);
      }

      if (maxFlashcardsPerDay != null) {
        addDailyFlashcardReviewCount(1);
      }

      setDirection(1);
      setIndex((prev) => {
        const next = prev + 1;
        if (next >= d.length) exitToResultRef.current = true;
        return next;
      });
    },
    [progressScope, maxFlashcardsPerDay]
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
    const weak = new Set([...sessionReviewIds, ...sessionDontKnowIds]);
    const cards = flashcardsData.filter((c) => weak.has(c.id));
    const scope = lastScopeRef.current;
    const scoped = cards.filter((c) => cardMatchesProgressScope(c, scope));
    if (scoped.length === 0) {
      setPhase('select');
      return;
    }
    const mode = lastModeRef.current;
    startSession(filterCardsByMode(scoped, mode), mode, scope);
  };

  const handleRestartAll = () => {
    const scope = lastScopeRef.current;
    const mode = lastModeRef.current;
    const cards = flashcardsData.filter((c) => cardMatchesProgressScope(c, scope));
    startSession(filterCardsByMode(cards, mode), mode, scope);
  };

  const handleChangeFascicule = () => {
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
  const sessionSize = Math.min(20, playableForMode.length, sessionCap);

  const dueCounts = useMemo(() => {
    const { due, fresh } = orderByDue(playableForMode, schedule);
    return { due: due.length, fresh: fresh.length };
  }, [playableForMode, schedule]);

  const dueSessionSize = Math.min(20, dueCounts.due, sessionCap);

  const prepared = index < deck.length ? deck[index] : null;
  const fascMeta = prepared ? fasciculeMeta(prepared.card.fascicule) : null;

  return (
    <InteriorPageShell maxWidth='6xl' glow={SHELL_GLOW.flashcards} pad='tight'>
      {phase === 'select' ? (
        <>
          <h1 className='[font-family:Georgia,serif] text-2xl font-black tracking-tight text-[#111113] sm:text-3xl'>Flashcards</h1>
          <p className='mt-1 text-sm text-[#5f5f64]'>Rappel actif : récitez de tête, retournez, auto-évaluez-vous. {maxFlashcardsPerDay != null ? `En gratuit : ${maxFlashcardsPerDay} cartes par jour.` : 'Sessions plafonnées à 20 cartes.'}</p>
        </>
      ) : null}

      {phase === 'select' && maxFlashcardsPerDay != null && flashUsedToday < maxFlashcardsPerDay ? (
        <FreemiumDailyQuotaProgress used={flashUsedToday} max={maxFlashcardsPerDay} unit='flashcards' />
      ) : null}

      {flashSelectBlocked ? <FreemiumFlashcardsDailyLimitWall /> : null}

      {phase === 'select' && !flashSelectBlocked ? (
        <div className='mx-auto mt-5 max-w-2xl'>
          <section aria-label='Lancer une session' className='rounded-3xl border border-[#1b4d3e]/30 bg-[#ffffff] p-5 shadow-ij-card'>
            <p className='text-sm font-semibold text-[#111113]'>
              {dueCounts.due > 0 ? `${dueCounts.due} carte${dueCounts.due > 1 ? 's' : ''} due${dueCounts.due > 1 ? 's' : ''} aujourd’hui` : 'Aucune carte due — place aux nouvelles'}
            </p>
            <p className='mt-1 text-sm text-[#5f5f64]'>
              {sessionSize} carte{sessionSize > 1 ? 's' : ''} dans cette session · ~{Math.max(1, Math.ceil(sessionSize * 0.4))} min · {dueCounts.fresh} nouvelles disponibles
              {maxFlashcardsPerDay != null ? ` · quota gratuit : ${flashRemainingToday} restante${(flashRemainingToday ?? 0) > 1 ? 's' : ''} aujourd’hui sur ${maxFlashcardsPerDay}/jour` : null}
            </p>
            {dueCounts.due > 0 ? (
              <button type='button' onClick={handleStartDue} className='mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1b4d3e] px-6 py-3.5 text-base font-bold text-white hover:opacity-95'>
                <RotateCcw className='h-5 w-5' aria-hidden /> Réviser ce qui est dû · {dueSessionSize} carte{dueSessionSize > 1 ? 's' : ''}
              </button>
            ) : null}
            <button type='button' disabled={playableForMode.length === 0 || flashRemainingToday === 0} onClick={handleStart}
              className={dueCounts.due > 0
                ? 'mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#1b4d3e]/40 px-6 py-2.5 text-sm font-bold text-[#1b4d3e] disabled:opacity-40'
                : 'mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1b4d3e] px-6 py-3.5 text-base font-bold text-white hover:opacity-95 disabled:opacity-40'}>
              <Play className='h-5 w-5' aria-hidden /> Lancer · {sessionSize} carte{sessionSize > 1 ? 's' : ''} · ~{Math.max(1, Math.ceil(sessionSize * 0.4))} min
            </button>
          </section>
          <button type='button' aria-expanded={customOpen} onClick={() => setCustomOpen((v) => !v)}
            className='mt-4 flex min-h-11 w-full items-center justify-between rounded-2xl border border-[#e6e6e1] bg-[#ffffff] px-4 py-2.5 text-sm font-bold text-[#111113]'>
            <span className='inline-flex items-center gap-2'><Settings2 className='h-4 w-4 text-[#1b4d3e]' aria-hidden /> Personnaliser</span>
            <ChevronDown className={cn('h-4 w-4 transition', customOpen && 'rotate-180')} aria-hidden />
          </button>
          {customOpen ? (<>
          {/* Main config card */}
          <div className='relative overflow-hidden rounded-2xl border border-[#e6e6e1] bg-white p-6 shadow-ij-card md:p-8'>
            

            <div className='relative space-y-8'>
              {/* ── Catégorie ── */}
              <div className='space-y-3'>
                <p className='text-[10px] font-black uppercase tracking-[0.15em] text-[#5f5f64]'>Catégorie</p>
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
                      onClick={() => { setCategoryFilter(cat.value); if (cat.value !== 'all') setFascicule('all'); }}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150',
                        categoryFilter === cat.value
                          ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#1b4d3e]'
                          : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2] hover:bg-[#f1f1ee] hover:text-[#111113]',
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
                  <p className='text-[10px] font-black uppercase tracking-[0.15em] text-[#5f5f64]'>Module thématique</p>
                  <div className='flex flex-wrap gap-1.5'>
                    <button
                      type='button'
                      onClick={() => setFascicule('all')}
                      className={cn(
                        'inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150',
                        fascicule === 'all'
                          ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#1b4d3e]'
                          : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2] hover:text-[#111113]',
                      )}
                    >
                      Tous
                    </button>
                    {fasciculesList.map((f) => (
                      <button
                        key={f.numero}
                        type='button'
                        onClick={() => setFascicule(f.numero)}
                        title={f.titre}
                        className={cn(
                          'inline-flex min-h-11 items-center rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150',
                          fascicule === f.numero
                            ? 'border-[#1b4d3e] bg-[#e8efe9] text-[#1b4d3e]'
                            : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2] hover:text-[#111113]',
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
                <p className='rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-4 py-3 text-sm text-[#5f5f64]'>
                  Délais, seuils, autorités et sanctions, en mode Par cœur : les cartes dues reviennent
                  d’abord, puis les nouvelles.
                </p>
              ) : (
              <div className='space-y-3'>
                <p className='text-[10px] font-black uppercase tracking-[0.15em] text-[#5f5f64]'>Contenu à réviser</p>
                <div className='grid grid-cols-3 gap-3'>
                  {(
                    [
                      { value: 'materiel' as const, label: 'Élément matériel', desc: 'Acte, résultat, lien causal', icon: Layers, active: 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113]', activeIcon: 'text-[#1b4d3e]' },
                      { value: 'moral' as const, label: 'Élément moral', desc: 'Intention ou imprudence', icon: Brain, active: 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113]', activeIcon: 'text-[#1b4d3e]' },
                      { value: 'mixed' as const, label: 'Tout mélangé', desc: 'Matériel + moral aléatoire', icon: Shuffle, active: 'border-[#1b4d3e] bg-[#e8efe9] text-[#111113]', activeIcon: 'text-[#1b4d3e]' },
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
                            : 'border-[#e6e6e1] bg-[#ffffff] text-[#5f5f64] hover:border-[#c9c9c2] hover:bg-[#f1f1ee]',
                        )}
                      >
                        {isActive && <div className='absolute inset-x-0 top-0 h-px bg-white opacity-40' />}
                        <Icon className={cn('h-5 w-5 shrink-0', isActive ? m.activeIcon : 'text-[#5f5f64]')} strokeWidth={1.75} />
                        <span className='text-sm font-bold leading-tight'>{m.label}</span>
                        <span className={cn('text-[10px] leading-snug', isActive ? 'opacity-70' : 'text-[#5f5f64]')}>{m.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              )}
              {/* ── Messages d'état ── */}
              {filteredSource.length === 0 ? (
                <p className='rounded-xl border border-[#9a6b12]/20 bg-white px-4 py-3 text-sm text-[#9a6b12]'>
                  Aucune flashcard pour ce module pour le moment.
                </p>
              ) : null}
              {filteredSource.length > 0 && playableForMode.length === 0 ? (
                <p className='rounded-xl border border-[#9a6b12]/20 bg-white px-4 py-3 text-sm text-[#9a6b12]'>
                  Aucune carte pour ce mode — essayez &laquo;&nbsp;Tout mélangé&nbsp;&raquo;.
                </p>
              ) : null}

              {/* ── Stats + CTA ── */}
              {playableForMode.length > 0 ? (
                <div className='space-y-4'>
                  <div className='flex items-center justify-between rounded-xl border border-[#e6e6e1] bg-[#ffffff] px-4 py-3 text-sm'>
                    <span className='text-[#5f5f64]'>
                      {dueCounts.due > 0 ? (
                        <>
                          <span className='font-bold text-[#1b4d3e]'>{dueCounts.due} à revoir aujourd’hui</span>
                          {' · '}
                          {dueCounts.fresh} nouvelles
                        </>
                      ) : (
                        <>Aucune carte due · {dueCounts.fresh} nouvelles</>
                      )}
                    </span>
                    <div className='flex items-center gap-2'>
                      <span className='font-bold tabular-nums text-[#9a6b12]'>{sessionSize} carte{sessionSize > 1 ? 's' : ''}</span>
                      <span className='text-[#5f5f64]'>·</span>
                      <span className='text-[#5f5f64]'>~{Math.max(1, Math.ceil(sessionSize * 0.25))} min</span>
                    </div>
                  </div>
                  {maxFlashcardsPerDay != null ? (
                    <p className='text-sm text-[#5f5f64]'>
                      Gratuit : {flashRemainingToday} carte{(flashRemainingToday ?? 0) > 1 ? 's' : ''} restante{(flashRemainingToday ?? 0) > 1 ? 's' : ''} aujourd’hui (quota {maxFlashcardsPerDay}/jour), illimité en Premium.
                    </p>
                  ) : (
                    <p className='text-sm text-[#5f5f64]'>Sessions plafonnées à 20 cartes : relancez pour continuer la sélection.</p>
                  )}
                  <button
                    type='button'
                    disabled={flashRemainingToday === 0}
                    onClick={handleStart}
                    className='w-full rounded-2xl bg-[#1b4d3e] px-8 py-4 text-center text-base font-bold text-[#f7f7f5] shadow-ij-card transition-all duration-200 hover:shadow-ij-card hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40'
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
          <button type='button' onClick={handleChangeFascicule} className='mb-2 inline-flex min-h-11 items-center text-sm font-semibold text-[#1b4d3e]'>← Quitter la session</button>
          <AnimatePresence mode='wait' custom={direction} onExitComplete={handleExitComplete}>
            {prepared && fascMeta ? (
              <FlashcardInterface
                key={`${prepared.card.id}-${prepared.facet}-${index}`}
                prepared={prepared}
                index={index}
                total={deck.length}
                direction={direction}
                fasciculeLabel={fascMeta.titre}
                fasciculeNum={prepared.card.fascicule}
                counts={{ know, review, dontKnow }}
                onAnswer={handleAnswer}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onRandom={handleRandom}
              />
            ) : null}
          </AnimatePresence>
        </div>
      )}

      {phase === 'result' && (<>
        <SessionFocus />
        <FlashcardResult
          know={know}
          review={review}
          dontKnow={dontKnow}
          quotaExhausted={
            maxFlashcardsPerDay != null &&
            getDailyFlashcardReviewCount() >= maxFlashcardsPerDay
          }
          quotaPerDay={maxFlashcardsPerDay}
          onReviewWeak={handleReviewWeak}
          onRestartAll={handleRestartAll}
          onChangeFascicule={handleChangeFascicule}
        />
      </>)}
    </InteriorPageShell>
  );
}
