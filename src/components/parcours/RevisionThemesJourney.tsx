'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  Layers,
  Mic,
  Scale,
  ScrollText,
  Sparkles,
  Wand2,
} from 'lucide-react';

import {
  FORMATION_ENQUETES_CHRONO,
  REVISION_THEMES,
  type RevisionEtapeCle,
  type RevisionThemeVisualKey,
} from '@/data/revision-themes';
import { cn } from '@/utils/cn';

const STEP_ICONS: Record<RevisionEtapeCle, typeof BookOpen> = {
  conditions: Layers,
  cours: GraduationCap,
  rubriques: ClipboardList,
  exercices: Sparkles,
  epreuve1: Scale,
  epreuve2: ScrollText,
  epreuve3: Mic,
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Styles par thème : blobs, onglets, cartes, liens */
const PALETTES: Record<
  RevisionThemeVisualKey,
  {
    blobA: string;
    blobB: string;
    blobC: string;
    titleFrom: string;
    titleVia: string;
    titleTo: string;
    badge: string;
    tabActive: string;
    tabGlow: string;
    panelFrom: string;
    panelVia: string;
    panelTo: string;
    panelBorder: string;
    tagRing: string;
    tagBg: string;
    stepIcon: string;
    stepIconGlow: string;
    linkIdle: string;
    linkHover: string;
    connector: string;
  }
> = {
  violet: {
    blobA: 'bg-ij-accent-soft',
    blobB: 'bg-ij-accent-soft',
    blobC: 'bg-ij-accent-soft',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-accent/40 bg-ij-accent-soft text-ij-accent shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-accent/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-accent-soft via-ij-accent-soft to-ij-accent-soft',
    panelFrom: 'from-ij-accent-soft',
    panelVia: 'via-ij-accent-soft',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-accent/25',
    tagRing: 'ring-ij-accent/25 hover:ring-ij-accent/45',
    tagBg: 'bg-gradient-to-br from-ij-accent-soft to-ij-accent-soft',
    stepIcon: 'from-ij-accent via-ij-accent to-ij-accent',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-accent/20 bg-ij-accent-soft text-ij-accent',
    linkHover: 'hover:border-ij-accent/50 hover:bg-ij-accent-soft hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-accent-soft via-ij-accent-soft to-transparent',
  },
  rose: {
    blobA: 'bg-ij-danger/35',
    blobB: 'bg-ij-accent-soft',
    blobC: 'bg-ij-warning/15',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-danger/40 bg-ij-danger/15 text-ij-danger shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-danger/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-danger/50 via-ij-accent-soft to-ij-warning/30',
    panelFrom: 'from-ij-danger/[0.12]',
    panelVia: 'via-ij-accent-soft',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-danger/25',
    tagRing: 'ring-ij-danger/25 hover:ring-ij-danger/45',
    tagBg: 'bg-gradient-to-br from-ij-danger/10 to-ij-accent-soft',
    stepIcon: 'from-ij-danger via-ij-accent to-ij-warning',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-danger/20 bg-ij-danger/[0.07] text-ij-danger',
    linkHover: 'hover:border-ij-danger/50 hover:bg-ij-danger/20 hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-danger/50 via-ij-accent-soft to-transparent',
  },
  amber: {
    blobA: 'bg-ij-warning/35',
    blobB: 'bg-ij-warning/20',
    blobC: 'bg-ij-warning/20',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-warning/40 bg-ij-warning/15 text-ij-warning shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-warning/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-warning/50 via-ij-warning/35 to-ij-warning/35',
    panelFrom: 'from-ij-warning/[0.12]',
    panelVia: 'via-ij-warning/[0.06]',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-warning/25',
    tagRing: 'ring-ij-warning/25 hover:ring-ij-warning/45',
    tagBg: 'bg-gradient-to-br from-ij-warning/10 to-ij-warning/5',
    stepIcon: 'from-ij-warning via-ij-warning to-ij-warning',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-warning/20 bg-ij-warning/[0.08] text-ij-warning',
    linkHover: 'hover:border-ij-warning/50 hover:bg-ij-warning/20 hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-warning/50 via-ij-warning/30 to-transparent',
  },
  cyan: {
    blobA: 'bg-ij-accent-soft',
    blobB: 'bg-ij-accent-soft',
    blobC: 'bg-ij-accent-soft',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-accent/40 bg-ij-accent-soft text-ij-accent shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-accent/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-accent-soft via-ij-accent-soft to-ij-accent-soft',
    panelFrom: 'from-ij-accent-soft',
    panelVia: 'via-ij-accent-soft',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-accent/25',
    tagRing: 'ring-ij-accent/25 hover:ring-ij-accent/45',
    tagBg: 'bg-gradient-to-br from-ij-accent-soft to-ij-accent-soft',
    stepIcon: 'from-ij-accent via-ij-accent to-ij-accent',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-accent/20 bg-ij-accent-soft text-ij-accent',
    linkHover: 'hover:border-ij-accent/50 hover:bg-ij-accent-soft hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-accent-soft via-ij-accent-soft to-transparent',
  },
  emerald: {
    blobA: 'bg-ij-success/35',
    blobB: 'bg-ij-success/25',
    blobC: 'bg-ij-success/15',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-success/40 bg-ij-success/15 text-ij-success shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-success/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-success/50 via-ij-success/35 to-ij-success/25',
    panelFrom: 'from-ij-success/[0.12]',
    panelVia: 'via-ij-success/[0.07]',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-success/25',
    tagRing: 'ring-ij-success/25 hover:ring-ij-success/45',
    tagBg: 'bg-gradient-to-br from-ij-success/10 to-ij-success/5',
    stepIcon: 'from-ij-success via-ij-success to-ij-success',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-success/20 bg-ij-success/[0.07] text-ij-success',
    linkHover: 'hover:border-ij-success/50 hover:bg-ij-success/20 hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-success/50 via-ij-success/30 to-transparent',
  },
  sky: {
    blobA: 'bg-ij-accent-soft',
    blobB: 'bg-ij-accent-soft',
    blobC: 'bg-ij-accent-soft',
    titleFrom: 'from-ij-text',
    titleVia: 'via-ij-text',
    titleTo: 'to-ij-accent',
    badge: 'border-ij-accent/40 bg-ij-accent-soft text-ij-accent shadow-[0_0_24px_-4px_rgba(18,26,43,0.10)]',
    tabActive: 'border-ij-accent/50 shadow-[0_0_32px_-6px_rgba(18,26,43,0.10)]',
    tabGlow: 'from-ij-accent-soft via-ij-accent-soft to-ij-accent-soft',
    panelFrom: 'from-ij-accent-soft',
    panelVia: 'via-ij-accent-soft',
    panelTo: 'to-ij-surface-2/80',
    panelBorder: 'border-ij-accent/25',
    tagRing: 'ring-ij-accent/25 hover:ring-ij-accent/45',
    tagBg: 'bg-gradient-to-br from-ij-accent-soft to-ij-accent-soft',
    stepIcon: 'from-ij-accent via-ij-accent to-ij-accent',
    stepIconGlow: 'shadow-[0_0_20px_-4px_rgba(18,26,43,0.10)]',
    linkIdle: 'border-ij-accent/20 bg-ij-accent-soft text-ij-accent',
    linkHover: 'hover:border-ij-accent/50 hover:bg-ij-accent-soft hover:shadow-[0_0_20px_-6px_rgba(18,26,43,0.10)]',
    connector: 'from-ij-accent-soft via-ij-accent-soft to-transparent',
  },
};

const blobTransition = { duration: 10, repeat: Infinity, ease: 'easeInOut' as const };

export function RevisionThemesJourney() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(REVISION_THEMES[0]?.id ?? 'socle-procedure');
  const theme = useMemo(
    () => REVISION_THEMES.find((t) => t.id === activeId) ?? REVISION_THEMES[0],
    [activeId],
  );

  const p = theme ? PALETTES[theme.visualKey] : PALETTES.violet;
  const stagger = reduceMotion ? 0 : 0.05;
  const springTab = reduceMotion ? { duration: 0 } : { type: 'spring' as const, stiffness: 380, damping: 28 };

  if (!theme) return null;

  return (
    <section
      className='relative mb-16 overflow-hidden rounded-[2rem] border border-ij-border shadow-[0_0_0_1px_rgba(253,252,249,0.6),0_25px_80px_-20px_rgba(18,26,43,0.10)] ring-1 ring-inset ring-ij-border'
      aria-labelledby='revision-par-theme-title'
    >
      {/* Fond : grille + blobs animés */}
      <div className='pointer-events-none absolute inset-0 bg-ij-accent-soft/30' />
      <div
        className='pointer-events-none absolute inset-0 opacity-[0.35]'
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 60 L60 0 M-15 15 L15 -15 M45 75 L75 45' stroke='rgba(255,255,255,0.06)' stroke-width='1'/%3E%3C/svg%3E")`,
        }}
      />
      {!reduceMotion && (
        <>
          <motion.div
            className={cn('pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full blur-3xl', p.blobA)}
            animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
            transition={blobTransition}
          />
          <motion.div
            className={cn('pointer-events-none absolute -right-16 top-1/3 h-80 w-80 rounded-full blur-3xl', p.blobB)}
            animate={{ x: [0, -25, 0], y: [0, -30, 0], scale: [1, 1.12, 1] }}
            transition={{ ...blobTransition, duration: 12 }}
          />
          <motion.div
            className={cn('pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full blur-3xl', p.blobC)}
            animate={{ opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      <div className='relative p-6 md:p-8'>
        <div className='mb-8 flex flex-wrap items-start justify-between gap-4'>
          <div className='max-w-2xl'>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em]',
                p.badge,
              )}
            >
              <Wand2 className='h-3.5 w-3.5' aria-hidden />
              Révision guidée
            </motion.p>
            <motion.h2
              id='revision-par-theme-title'
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease }}
              className={cn(
                'mt-3 bg-gradient-to-r bg-clip-text font-ij-display text-3xl font-semibold tracking-tight text-transparent md:text-4xl',
                p.titleFrom,
                p.titleVia,
                p.titleTo,
              )}
            >
              Un thème = tout le fil
            </motion.h2>
            <p className='mt-3 text-sm leading-relaxed text-ij-text-muted md:text-base'>
              Comme en formation :{' '}
              <span className='font-semibold text-ij-text'>conditions → cours → rubriques → exercices</span>, puis{' '}
              <span
                className={cn(
                  'bg-gradient-to-r bg-clip-text font-bold text-transparent',
                  p.titleFrom,
                  p.titleVia,
                  p.titleTo,
                )}
              >
                Épreuve 1 → 2 → 3
              </span>{' '}
              sur le même thème. Tes cours papier viennent en complément : garde la chronologie du document pour les
              planches. Choisis une bulle colorée pour le détail par thème.
            </p>
          </div>
        </div>

        {/* Séquence officielle présentiel — ne pas mélanger avec les planches complémentaires du hub */}
        <div
          className={cn(
            'mb-8 rounded-2xl border border-ij-border bg-ij-surface-2/70 p-4 shadow-inner shadow-ij-text/10 md:p-5',
            p.panelBorder,
          )}
        >
          <p className='text-[11px] font-bold uppercase tracking-[0.2em] text-ij-text-muted'>Séquence formation (document centre)</p>
          <p className='mt-1 text-xs text-ij-text-muted'>
            Ordre à respecter : Alpha, puis Bravo, puis Charlie — avant d’explorer les autres fiches du site.
          </p>
          <div className='mt-4 flex flex-wrap gap-2'>
            {FORMATION_ENQUETES_CHRONO.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className={cn(
                  'inline-flex items-center justify-center rounded-xl border px-3 py-2 text-center text-[11px] font-bold transition md:min-w-[7rem]',
                  p.linkIdle,
                  p.linkHover,
                )}
              >
                {lien.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Onglets thèmes — bulles avec indicateur animé */}
        <div
          className='mb-8 flex gap-3 overflow-x-auto pb-3 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
          role='tablist'
          aria-label='Choisir un thème de révision'
        >
          {REVISION_THEMES.map((t) => {
            const selected = t.id === activeId;
            const tp = PALETTES[t.visualKey];
            return (
              <motion.button
                key={t.id}
                type='button'
                role='tab'
                aria-selected={selected}
                onClick={() => setActiveId(t.id)}
                whileHover={reduceMotion ? undefined : { scale: 1.02, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                transition={springTab}
                className={cn(
                  'relative flex min-w-[10.5rem] shrink-0 items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors',
                  selected
                    ? cn('text-ij-text', tp.tabActive)
                    : 'border-ij-border bg-ij-text/20 text-ij-text-muted hover:border-ij-border-strong hover:bg-ij-surface-2 hover:text-ij-text',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId='revision-theme-tab-glow'
                    className={cn(
                      'absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br opacity-90',
                      tp.tabGlow,
                    )}
                    transition={springTab}
                  />
                )}
                <motion.span
                  className='text-2xl drop-shadow-md'
                  aria-hidden
                  animate={selected && !reduceMotion ? { rotate: [0, -6, 6, 0] } : {}}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  {t.emoji}
                </motion.span>
                <span className='min-w-0'>
                  <span className='block text-sm font-bold leading-tight'>{t.titre}</span>
                  <span className='mt-0.5 block truncate text-[11px] font-medium text-ij-text-muted' title={t.sousTitre}>
                    {t.sousTitre}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode='wait'>
          <motion.div
            key={theme.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.4, ease }}
            className={cn(
              'relative overflow-hidden rounded-[1.35rem] border bg-gradient-to-br p-5 shadow-2xl md:p-7',
              p.panelFrom,
              p.panelVia,
              p.panelTo,
              p.panelBorder,
            )}
          >
            {/* Ligne brillante haut de carte */}
            <div
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-80',
                p.connector,
              )}
            />

            {/* Rubriques */}
            <div className='mb-8'>
              <p className='mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-ij-text-muted'>
                <BookOpen className='h-4 w-4 text-ij-text-muted' aria-hidden />
                Rubriques essentielles
              </p>
              <ul className='flex flex-wrap gap-2.5'>
                {theme.rubriquesEssentielles.map((r, i) => (
                  <motion.li
                    key={r}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * stagger, duration: 0.35, ease }}
                  >
                    <span
                      className={cn(
                        'inline-block rounded-2xl border border-ij-border px-3.5 py-2 text-xs font-medium leading-snug text-ij-text ring-1 ring-inset transition hover:-translate-y-0.5',
                        p.tagRing,
                        p.tagBg,
                      )}
                    >
                      {r}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <p className='mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ij-text-muted'>
              <span
                className={cn('h-2 w-2 animate-pulse rounded-full bg-gradient-to-br shadow-lg', p.stepIcon)}
                style={{ boxShadow: '0 0 12px currentColor' }}
              />
              Parcours en 7 étapes
            </p>

            {/* Mobile : défilement horizontal snap */}
            <div className='-mx-1 md:mx-0'>
              <ol className='flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-7 md:gap-0 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden'>
                {theme.etapes.map((etape, i) => {
                  const Icon = STEP_ICONS[etape.cle];
                  return (
                    <motion.li
                      key={etape.cle}
                      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * stagger, duration: 0.4, ease }}
                      className={cn(
                        'relative flex min-w-[11.5rem] snap-center flex-col rounded-2xl border border-ij-border bg-ij-text/25 p-3 shadow-lg backdrop-blur-sm md:min-w-0 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-0',
                        'md:items-center md:border-l md:border-ij-border md:px-1.5',
                        i === 0 && 'md:border-l-0 md:pl-0',
                      )}
                    >
                      <div className='relative mx-auto md:mx-0'>
                        <motion.div
                          whileHover={reduceMotion ? undefined : { scale: 1.06 }}
                          className={cn(
                            'relative flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ring-2 ring-ij-border',
                            p.stepIcon,
                            p.stepIconGlow,
                          )}
                        >
                          <Icon className='relative z-[1] h-6 w-6 text-ij-text drop-shadow-md' strokeWidth={1.75} aria-hidden />
                        </motion.div>
                      </div>
                      <p className='mt-2.5 text-center text-[10px] font-extrabold uppercase leading-tight tracking-wide text-ij-text md:text-[11px]'>
                        {etape.titre}
                      </p>
                      <p className='mt-1 text-center text-[10px] leading-snug text-ij-text-muted md:min-h-[2.75rem]'>
                        {etape.hint}
                      </p>
                      <div className='mt-2.5 flex w-full flex-col gap-1.5 md:items-stretch'>
                        {etape.liens.map((l, j) => (
                          <motion.div
                            key={l.href + l.label}
                            initial={reduceMotion ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.15 + i * stagger + j * 0.03 }}
                          >
                            <Link
                              href={l.href}
                              className={cn(
                                'flex w-full items-center justify-center rounded-xl border px-2 py-2 text-center text-[11px] font-bold transition',
                                p.linkIdle,
                                p.linkHover,
                              )}
                            >
                              {l.label}
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
