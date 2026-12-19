import { cn } from '@/utils/cn';

/** Pastilles « valeurs » (articles, durées, sigles). */
export function FormationValuePills({
  items,
  className,
}: {
  items: Array<{ label: string; sub?: string }>;
  className?: string;
}) {
  return (
    <ul
      className={cn('mt-4 flex flex-wrap gap-2', className)}
      aria-label='Valeurs et repères'
    >
      {items.map((it) => (
        <li
          key={it.label}
          className='rounded-full border border-ij-accent/35 bg-gradient-to-br from-ij-accent-soft to-ij-surface-2/40 px-3 py-1.5 text-center shadow-sm shadow-ij-text/20'
        >
          <span className='block text-[11px] font-bold uppercase tracking-wide text-ij-accent'>{it.label}</span>
          {it.sub ? <span className='mt-0.5 block text-[10px] text-ij-text-muted'>{it.sub}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/** Étapes horizontales avec flèches (responsive : wrap). */
export function FormationStepFlow({
  steps,
  className,
}: {
  steps: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mt-4 flex flex-wrap items-center gap-1 rounded-xl border border-ij-border bg-ij-text/25 p-3 md:gap-2 md:p-4',
        className,
      )}
      role='list'
      aria-label='Enchaînement des étapes'
    >
      {steps.map((label, i) => (
        <div key={`${label}-${i}`} className='flex flex-wrap items-center gap-1 md:gap-2'>
          {i > 0 ? (
            <span className='text-ij-accent/80' aria-hidden>
              →
            </span>
          ) : null}
          <span
            role='listitem'
            className='inline-flex max-w-[11rem] items-center rounded-lg border border-ij-border bg-ij-surface px-2.5 py-1.5 text-center text-[11px] font-medium leading-snug text-ij-text md:max-w-none md:text-xs'
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Grille de bulles (méthode ABC, droits, etc.). */
export function FormationBubbleGrid({
  items,
  columnsClass = 'sm:grid-cols-2 lg:grid-cols-3',
  className,
}: {
  items: Array<{ title: string; hint?: string }>;
  columnsClass?: string;
  className?: string;
}) {
  return (
    <ul
      className={cn('mt-4 grid gap-2', columnsClass, className)}
      aria-label='Liste détaillée'
    >
      {items.map((it) => (
        <li
          key={it.title}
          className='rounded-xl border border-ij-accent/20 bg-ij-accent-soft px-3 py-2.5 text-sm text-ij-text shadow-inner shadow-ij-text/20'
        >
          <span className='font-semibold text-ij-accent'>{it.title}</span>
          {it.hint ? <span className='mt-1 block text-xs text-ij-text-muted'>{it.hint}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/** Deux colonnes comparatives (ex. FD / EP, audition libre / GAV). */
export function FormationCompareCards({
  leftTitle,
  rightTitle,
  leftItems,
  rightItems,
  className,
}: {
  leftTitle: string;
  rightTitle: string;
  leftItems: string[];
  rightItems: string[];
  className?: string;
}) {
  return (
    <div className={cn('mt-4 grid gap-3 md:grid-cols-2', className)}>
      <div className='rounded-xl border border-ij-success/25 bg-ij-success/20 p-4'>
        <p className='mb-2 text-[11px] font-bold uppercase tracking-wider text-ij-success'>{leftTitle}</p>
        <ul className='space-y-1.5 text-xs text-ij-text'>
          {leftItems.map((t) => (
            <li key={t} className='flex gap-2'>
              <span className='text-ij-success'>•</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className='rounded-xl border border-ij-warning/25 bg-ij-warning/20 p-4'>
        <p className='mb-2 text-[11px] font-bold uppercase tracking-wider text-ij-warning'>{rightTitle}</p>
        <ul className='space-y-1.5 text-xs text-ij-text'>
          {rightItems.map((t) => (
            <li key={t} className='flex gap-2'>
              <span className='text-ij-warning'>•</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Schéma parade : ligne de silhouettes + légende. */
export function FormationParadeStrip({
  count = 6,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const n = Math.min(8, Math.max(4, count));
  return (
    <div
      className={cn(
        'mt-4 rounded-xl border border-ij-border bg-gradient-to-b from-ij-surface-2/80 to-ij-text/40 p-4',
        className,
      )}
    >
      <p className='mb-3 text-center text-[11px] font-semibold uppercase tracking-wider text-ij-text-muted'>
        Présentation physique — groupe homogène ({n} personnes)
      </p>
      <div className='flex flex-wrap items-end justify-center gap-2 md:gap-3'>
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            className={cn(
              'flex h-16 w-10 flex-col items-center justify-end rounded-t-lg border border-ij-border bg-ij-surface md:h-20 md:w-12',
              i === 1 ? 'ring-2 ring-ij-warning/60' : '',
            )}
            title={i === 1 ? 'Exemple : suspect (choix libre du numéro)' : 'Personne de composition'}
          >
            <span className='mb-1 block h-8 w-6 rounded-full bg-ij-border-strong/90 md:h-10 md:w-7' aria-hidden />
            <span className='mb-1 text-[9px] font-mono text-ij-text-muted'>{i + 1}</span>
          </div>
        ))}
      </div>
      <p className='mt-3 text-center text-[10px] text-ij-text-muted'>
        Même gabarit vestimentaire · pas de mise en évidence · photo PTS annexée au PV
      </p>
    </div>
  );
}

/** Flux vertical numéroté (procédure type TAJ, articulation PV). */
export function FormationVerticalPipeline({
  steps,
  className,
}: {
  steps: string[];
  className?: string;
}) {
  return (
    <ol className={cn('relative mt-4 space-y-0 border-l-2 border-ij-accent/30 pl-5', className)} aria-label='Étapes'>
      {steps.map((label, i) => (
        <li key={`${label}-${i}`} className='relative pb-6 last:pb-0'>
          <span className='absolute -left-[1.4rem] flex h-7 w-7 items-center justify-center rounded-full border border-ij-accent/40 bg-ij-accent-soft text-[11px] font-bold text-ij-accent'>
            {i + 1}
          </span>
          <p className='pt-0.5 text-sm leading-relaxed text-ij-text'>{label}</p>
        </li>
      ))}
    </ol>
  );
}

/** Mini schéma : PV (NOUS) vs rapport (JE). */
export function FormationPersonSchema({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'mt-4 flex flex-col items-stretch gap-3 rounded-xl border border-ij-border bg-ij-text/30 p-4 md:flex-row md:items-center md:justify-between',
        className,
      )}
    >
      <div className='flex-1 rounded-lg border border-ij-accent/30 bg-ij-accent-soft px-4 py-3 text-center'>
        <p className='text-[10px] font-bold uppercase tracking-wider text-ij-accent'>Procès-verbal</p>
        <p className='mt-1 font-display text-2xl font-bold text-ij-text'>NOUS</p>
        <p className='mt-1 text-xs text-ij-text-muted'>Présent · sur le champ · art. 66 &amp; 107 CPP</p>
      </div>
      <div className='hidden text-ij-text-muted md:block' aria-hidden>
        ≠
      </div>
      <div className='flex-1 rounded-lg border border-ij-accent/30 bg-ij-accent-soft px-4 py-3 text-center'>
        <p className='text-[10px] font-bold uppercase tracking-wider text-ij-accent'>Rapport de synthèse</p>
        <p className='mt-1 font-display text-2xl font-bold text-ij-text'>JE</p>
        <p className='mt-1 text-xs text-ij-text-muted'>1re personne du singulier</p>
      </div>
    </div>
  );
}

/** Bandeau « chaîne » saisine → jugement (schéma simplifié). */
export function FormationJusticeChain({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'mt-4 overflow-x-auto rounded-xl border border-ij-border bg-ij-text/25 px-3 py-4',
        className,
      )}
    >
      <div className='flex min-w-[20rem] items-center justify-center gap-1 text-[11px] md:min-w-0 md:gap-2 md:text-xs'>
        <span className='rounded-lg bg-ij-surface px-2 py-1 text-ij-text'>Enquête</span>
        <span className='text-ij-accent'>→</span>
        <span className='rounded-lg bg-ij-surface px-2 py-1 text-ij-text'>Parquet / instruction</span>
        <span className='text-ij-accent'>→</span>
        <span className='rounded-lg border border-ij-warning/40 bg-ij-warning/10 px-2 py-1 font-semibold text-ij-warning'>
          Juridiction de jugement
        </span>
      </div>
    </div>
  );
}
