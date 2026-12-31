'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { BookMarked, Check, ChevronLeft, ChevronRight, Filter, Gavel, Layers, Lightbulb, X } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { MOTION_INITIAL_FOR_SEO } from '@/components/home/motion';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import type { PublicInfractionItem } from '@/data/infractions-public';
import { SEMANTIC_COLORS } from '@/lib/design-tokens';
import { cn } from '@/utils/cn';
import {
  buildFlashDeck,
  flashSessionSummary,
  loadFlashResults,
  saveFlashMark,
} from '@/utils/flash-infractions-storage';
import { condenseMaterielKeys, derivePeineFromLegal, peineTierTextClass, stripMdBold } from '@/utils/infraction-display-derive';

type FascOpt = 'all' | 'personnes' | 'biens';

type Props = {
  filtered: PublicInfractionItem[];
};

export function InfractionsFlashMode({ filtered }: Props) {
  const [fasc, setFasc] = useState<FascOpt>('all');
  const [onlyArevoir, setOnlyArevoir] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [deck, setDeck] = useState<PublicInfractionItem[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [phase, setPhase] = useState<'play' | 'summary'>('play');
  const [hintOn, setHintOn] = useState(true);

  const rebuildDeck = useCallback(() => {
    setDeck(buildFlashDeck(filtered, { fasc, onlyArevoir, shuffle }));
    setIndex(0);
    setFlipped(false);
    setPhase('play');
  }, [fasc, filtered, onlyArevoir, shuffle]);

  useEffect(() => {
    rebuildDeck();
  }, [rebuildDeck]);

  useEffect(() => {
    const t = window.setTimeout(() => setHintOn(false), 5000);
    return () => window.clearTimeout(t);
  }, [index]);

  const current = deck[index];
  const total = deck.length;
  const progress = total > 0 ? (index + (flipped ? 0.5 : 0)) / total : 0;

  const goNext = useCallback(() => {
    if (!deck.length) return;
    if (index >= deck.length - 1) {
      setPhase('summary');
      return;
    }
    setIndex((i) => i + 1);
    setFlipped(false);
  }, [deck.length, index]);

  const goPrev = useCallback(() => {
    if (index <= 0) return;
    setIndex((i) => i - 1);
    setFlipped(false);
  }, [index]);

  const toggleFlip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const markSu = useCallback(() => {
    if (!current) return;
    saveFlashMark(current.id, 'su');
    goNext();
  }, [current, goNext]);

  const markArevoir = useCallback(() => {
    if (!current) return;
    saveFlashMark(current.id, 'arevoir');
    goNext();
  }, [current, goNext]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (phase === 'summary') return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        toggleFlip();
      }
      if (e.key === 'ArrowRight' || e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        goPrev();
      }
      if (e.key === '1') {
        e.preventDefault();
        markSu();
      }
      if (e.key === '2') {
        e.preventDefault();
        markArevoir();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, markArevoir, markSu, phase, toggleFlip]);

  if (phase === 'summary' && total > 0) {
    const r = loadFlashResults();
    let mastered = 0;
    for (const d of deck) {
      if (r[d.id]?.status === 'su') mastered++;
    }
    const summary = flashSessionSummary(deck);
    const pct = Math.round((mastered / total) * 100);
    const c = 2 * Math.PI * 52;
    const dash = (c * pct) / 100;
    return (
      <div className='mx-auto flex max-w-2xl flex-col items-center px-4 py-10'>
        <h2 className='[font-family:Georgia,serif] text-2xl font-bold text-ij-text'>Session terminée</h2>
        <div className='relative mt-8 h-36 w-36'>
          <svg className='-rotate-90' viewBox='0 0 120 120' aria-hidden>
            <circle cx='60' cy='60' r='52' fill='none' stroke='#e6e6e1' strokeWidth='10' />
            <motion.circle
              cx='60'
              cy='60'
              r='52'
              fill='none'
              stroke={SEMANTIC_COLORS.accent}
              strokeWidth='10'
              strokeLinecap='round'
              initial={{ strokeDasharray: `0 ${c}` }}
              animate={{ strokeDasharray: `${dash} ${c}` }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </svg>
          <div className='absolute inset-0 flex flex-col items-center justify-center'>
            <span className='[font-family:Georgia,serif] text-4xl font-bold text-ij-text'>{mastered}</span>
            <span className='font-ij-sans text-xs text-ij-text-muted'>/ {total} maîtrisées</span>
          </div>
        </div>
        <p className='mt-6 text-center font-ij-sans text-ij-text'>
          {summary.su} connues · {summary.arevoir} à revoir
        </p>
        <section aria-label='Et demain' className='mt-8 w-full max-w-lg rounded-2xl border border-ij-border bg-ij-surface px-5 py-4 shadow-ij-card'>
          <h3 className='[font-family:Georgia,serif] text-lg font-bold text-ij-text'>Et demain</h3>
          <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>
            {summary.arevoir > 0
              ? `${summary.arevoir} fiche${summary.arevoir > 1 ? 's' : ''} « à revoir » ${summary.arevoir > 1 ? 'restent' : 'reste'} en file : relancez-${summary.arevoir > 1 ? 'les' : 'la'} demain, à froid, avant d’en ajouter de nouvelles.`
              : 'Aucune fiche « à revoir » après cette session. Demain, un nouveau paquet suffira à entretenir.'}
          </p>
        </section>
        <div className='mt-6 flex flex-col gap-3 sm:flex-row'>
          <button
            type='button'
            onClick={() => {
              setOnlyArevoir(true);
            }}
            className='inline-flex min-h-11 items-center justify-center rounded-xl bg-ij-surface px-5 py-2.5 text-sm font-semibold text-ij-text ring-1 ring-ij-border'
          >
            Relancer les « À revoir »
          </button>
          <button
            type='button'
            onClick={() => {
              setOnlyArevoir(false);
            }}
            className='inline-flex min-h-11 items-center justify-center rounded-xl border border-ij-border bg-ij-surface px-5 py-2.5 text-sm font-semibold text-ij-text'
          >
            Recommencer tout
          </button>
          <Link
            href='/infractions?vue=tableau'
            className='inline-flex min-h-11 items-center justify-center rounded-xl bg-ij-accent px-5 py-2.5 text-center text-sm font-semibold text-ij-bg'
          >
            Voir le tableau complet
          </Link>
        </div>
      </div>
    );
  }

  if (!deck.length) {
    return (
      <div className='mx-auto max-w-2xl px-4 py-12 text-center font-ij-sans text-ij-text-muted'>
        <p>Aucune infraction dans ce jeu avec les filtres choisis.</p>
        <button
          type='button'
          onClick={() => {
            setOnlyArevoir(false);
            rebuildDeck();
          }}
          className='mt-4 font-ij-sans text-ij-accent underline'
        >
          Réinitialiser les filtres
        </button>
      </div>
    );
  }

  return (
    <div className='mx-auto flex max-w-4xl flex-col gap-6 px-4 pb-16 lg:flex-row'>
      <aside className='hidden w-full shrink-0 space-y-4 rounded-xl border border-ij-border/80 bg-ij-text/[0.03] p-4 lg:block lg:w-56'>
        <p className='font-ij-sans text-xs font-bold uppercase tracking-wider text-ij-text-muted'>Filtres</p>
        <div className='space-y-2'>
          <p className='font-ij-sans text-xs text-ij-text-muted'>Thème</p>
          {(['all', 'personnes', 'biens'] as const).map((f) => (
            <label key={f} className='flex cursor-pointer items-center gap-2 font-ij-sans text-sm text-ij-text'>
              <input
                type='radio'
                name='flash-famille'
                checked={fasc === f}
                onChange={() => setFasc(f)}
                className='rounded border-ij-border bg-ij-text/10 text-ij-accent'
              />
              {f === 'all' ? 'Tous' : f === 'personnes' ? 'Personnes' : 'Biens'}
            </label>
          ))}
        </div>
        <label className='flex cursor-pointer items-center gap-2 font-ij-sans text-sm text-ij-text'>
          <input
            type='checkbox'
            checked={onlyArevoir}
            onChange={(e) => setOnlyArevoir(e.target.checked)}
            className='rounded border-ij-border bg-ij-text/10 text-ij-accent'
          />
          Mode révision ciblée (À revoir)
        </label>
        <label className='flex cursor-pointer items-center gap-2 font-ij-sans text-sm text-ij-text'>
          <input
            type='checkbox'
            checked={shuffle}
            onChange={(e) => setShuffle(e.target.checked)}
            className='rounded border-ij-border bg-ij-text/10 text-ij-accent'
          />
          Ordre aléatoire
        </label>
      </aside>

      <div className='min-w-0 flex-1'>
        <div className='mb-4 flex items-center justify-between lg:hidden'>
          <button
            type='button'
            onClick={() => setFiltersOpen(true)}
            className='inline-flex items-center gap-2 rounded-xl border border-ij-border bg-ij-text/[0.05] px-3 py-2 font-ij-sans text-sm text-ij-text'
            aria-expanded={filtersOpen}
          >
            <Filter className='h-4 w-4' />
            Filtres
          </button>
        </div>

        {filtersOpen ? (
          <div className='fixed inset-0 z-[1210] flex flex-col bg-ij-bg/95 p-4 lg:hidden'>
            <div className='mb-4 flex justify-end'>
              <button type='button' aria-label='Fermer les filtres' onClick={() => setFiltersOpen(false)}>
                <X className='h-6 w-6 text-ij-text' />
              </button>
            </div>
            <div className='space-y-4'>
              {(['all', 'personnes', 'biens'] as const).map((f) => (
                <label key={f} className='flex items-center gap-2 font-ij-sans text-ij-text'>
                  <input
                    type='radio'
                    name='flash-famille-m'
                    checked={fasc === f}
                    onChange={() => setFasc(f)}
                  />
                  {f === 'all' ? 'Tous' : f === 'personnes' ? 'Personnes' : 'Biens'}
                </label>
              ))}
              <label className='flex items-center gap-2 font-ij-sans text-ij-text'>
                <input type='checkbox' checked={onlyArevoir} onChange={(e) => setOnlyArevoir(e.target.checked)} />
                À revoir uniquement
              </label>
              <label className='flex items-center gap-2 font-ij-sans text-ij-text'>
                <input type='checkbox' checked={shuffle} onChange={(e) => setShuffle(e.target.checked)} />
                Aléatoire
              </label>
              <button
                type='button'
                onClick={() => setFiltersOpen(false)}
                className='w-full rounded-xl bg-ij-accent py-3 font-ij-sans font-semibold text-ij-bg'
              >
                Appliquer
              </button>
            </div>
          </div>
        ) : null}

        <div className='mb-4 text-center'>
          <p className='font-ij-sans text-sm text-ij-text-muted'>
            {index + 1} / {total} infractions
          </p>
          <div className='mt-2 h-2 overflow-hidden rounded-full bg-ij-text/[0.08]'>
            <motion.div
              className='h-full w-full origin-left rounded-full bg-ij-accent'
              initial={false}
              animate={{ scaleX: Math.min(1, Math.max(0, progress)) }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>

        <div className='mx-auto max-w-3xl' style={{ perspective: 1200 }}>
          <motion.div
            className='relative min-h-[min(72vh,520px)] cursor-pointer sm:min-h-[420px]'
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={toggleFlip}
            role='button'
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            aria-label={flipped ? 'Masquer le détail' : 'Afficher le détail'}
          >
            <div
              className='absolute inset-0 flex flex-col justify-between rounded-2xl border border-ij-border/80 bg-ij-surface p-5 shadow-ij-elevated backface-hidden sm:p-7'
              style={{ backfaceVisibility: 'hidden' }}
            >
              {current ? (
                <>
                  <div>
                    <div className='flex flex-wrap gap-2'>
                      <span className='rounded-lg border border-ij-border bg-ij-text/[0.06] px-2 py-0.5 font-ij-sans text-[10px] font-bold uppercase tracking-wide text-ij-text-muted'>
                        {current.family === 'personnes' ? 'Personnes' : 'Biens'}
                      </span>
                      <span className='rounded-lg border border-ij-accent/35 bg-ij-accent-soft px-2 py-0.5 font-ij-sans text-[10px] font-semibold text-ij-accent'>
                        {current.groupTitle}
                      </span>
                    </div>
                    <h3 className='mt-4 font-ij-display text-xl font-bold leading-snug text-ij-text sm:text-2xl'>
                      <FlashcardRichText text={current.infraction} inline />
                    </h3>
                    <p className='mt-3 inline-flex w-fit items-center gap-2 rounded-xl border border-ij-accent/25 bg-ij-accent-soft px-3 py-1.5 font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace] text-xs text-ij-accent'>
                      {current.legal}
                    </p>
                  </div>
                  <p className='pt-4 text-center font-ij-sans text-[11px] text-ij-text-muted'>Toucher ou Espace · révéler la fiche</p>
                </>
              ) : null}
            </div>
            <div
              className='absolute inset-0 flex flex-col rounded-2xl border border-ij-border/80 bg-ij-surface p-3 shadow-ij-elevated sm:p-4'
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              {current ? (
                <div className='flex h-full min-h-0 flex-col font-ij-sans text-ij-text'>
                  <div className='grid min-h-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3'>
                    <div className='flex min-h-0 flex-col overflow-hidden rounded-xl border border-ij-accent/20 bg-ij-surface p-2.5 sm:p-3'>
                      <p className='flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ij-accent'>
                        <Layers className='h-3 w-3 shrink-0' aria-hidden />
                        Matériel
                      </p>
                      <p className='mt-1.5 line-clamp-4 text-[11px] leading-snug text-ij-text-subtle sm:line-clamp-5'>
                        {condenseMaterielKeys(current.materiel)}
                      </p>
                    </div>
                    <div className='flex min-h-0 flex-col overflow-hidden rounded-xl border border-ij-accent/20 bg-ij-accent-soft p-2.5 sm:p-3'>
                      <p className='flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ij-accent/95'>
                        <Gavel className='h-3 w-3 shrink-0' aria-hidden />
                        Peine
                      </p>
                      <p
                        className={cn(
                          'mt-1.5 font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace] text-[12px] font-semibold leading-snug',
                          peineTierTextClass(derivePeineFromLegal(current.legal).tier),
                        )}
                      >
                        {derivePeineFromLegal(current.legal).label}
                      </p>
                    </div>
                    <div className='flex min-h-0 flex-col overflow-hidden rounded-xl border border-ij-accent/25 bg-ij-accent-soft p-2.5 sm:col-span-2 sm:p-3'>
                      <p className='flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ij-accent/95'>
                        <BookMarked className='h-3 w-3 shrink-0' aria-hidden />
                        Moral (programme)
                      </p>
                      <div className='mt-1.5 min-h-0 max-h-[28vh] flex-1 overflow-y-auto pr-0.5 sm:max-h-[10.5rem]'>
                        <RecapBulletCell text={current.moral} density='micro' />
                      </div>
                    </div>
                    <div className='flex min-h-0 flex-col justify-center rounded-xl border border-ij-warning/20 bg-ij-surface p-2.5 sm:col-span-2 sm:flex-row sm:items-center sm:gap-3 sm:p-3'>
                      <p className='flex shrink-0 items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ij-warning'>
                        <Lightbulb className='h-3 w-3' aria-hidden />
                        Repère
                      </p>
                      <p className='mt-1 line-clamp-3 text-[10px] leading-snug text-ij-warning sm:mt-0'>
                        {current.noteExamen
                          ? current.noteExamen
                          : `${stripMdBold(current.legal).slice(0, 140)}${stripMdBold(current.legal).length > 140 ? '…' : ''}`}
                      </p>
                    </div>
                  </div>
                  <p className='mt-2 shrink-0 text-center text-[10px] text-ij-text-muted'>Toucher · retourner la carte</p>
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {hintOn ? (
            <motion.p
              initial={MOTION_INITIAL_FOR_SEO}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='mt-4 text-center font-ij-sans text-xs text-ij-text-muted'
            >
              Espace / Entrée · retourner · ← → ou H L · naviguer · 1 « Su » · 2 « À revoir »
            </motion.p>
          ) : null}
        </AnimatePresence>

        <div className='mt-8 flex flex-wrap items-center justify-center gap-3'>
          <button
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            disabled={index <= 0}
            aria-label='Infraction précédente'
            className='inline-flex items-center gap-1 rounded-xl border border-ij-border px-4 py-2.5 font-ij-sans text-sm font-semibold text-ij-text disabled:cursor-not-allowed disabled:bg-ij-disabled-bg disabled:text-ij-disabled-text'
          >
            <ChevronLeft className='h-4 w-4' />
            Précédent
          </button>
          <button
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              markSu();
            }}
            aria-label='Marquer comme sue'
            className='inline-flex items-center gap-1 rounded-xl bg-ij-accent px-4 py-2.5 font-ij-sans text-sm font-semibold text-ij-bg hover:bg-ij-accent'
          >
            <Check className='h-4 w-4' />
            Su
          </button>
          <button
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              markArevoir();
            }}
            aria-label='Marquer à revoir'
            className='inline-flex items-center gap-1 min-h-11 rounded-xl bg-ij-accent px-4 py-2.5 text-sm font-semibold text-ij-bg hover:opacity-95'
          >
            À revoir
          </button>
          <button
            type='button'
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label='Infraction suivante'
            className='inline-flex items-center gap-1 rounded-xl border border-ij-border px-4 py-2.5 font-ij-sans text-sm font-semibold text-ij-text'
          >
            Suivant
            <ChevronRight className='h-4 w-4' />
          </button>
        </div>
      </div>
    </div>
  );
}
