import Link from 'next/link';
import { ArrowRight, BookOpenCheck, PenLine, Scale } from 'lucide-react';
import type { ReactNode } from 'react';

import { InteriorPageShell } from '@/components/layout/InteriorPageShell';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import type { Grille, SegmentTemps } from '@/features/methodologie/data';
import { cn } from '@/utils/cn';

export const METHODO_SOUS_PAGES: readonly { href: string; label: string }[] = [
  { href: '/methodologie', label: 'Vue d’ensemble' },
  { href: '/methodologie/parcours', label: 'Parcours' },
  { href: '/methodologie/diagnostic', label: 'Diagnostic' },
  { href: '/methodologie/epreuve-1', label: 'Épreuve 1' },
  { href: '/methodologie/epreuve-2', label: 'Épreuve 2' },
  { href: '/methodologie/epreuve-3', label: 'Oral' },
  { href: '/methodologie/erreurs', label: 'Erreurs fréquentes' },
  { href: '/methodologie/grilles', label: 'Grilles /20' },
  { href: '/methodologie/jour-j', label: 'Jour J' },
  { href: '/methodologie/derniers-jours', label: 'Derniers jours' },
  { href: '/methodologie/exercices', label: 'Exercices gradués' },
  { href: '/methodologie/copies-annotees', label: 'Copies annotées' },
  { href: '/methodologie/plan-hebdomadaire', label: 'Plan hebdomadaire' },
] as const;

export function MethodoSousNav({ current }: { current: string }) {
  return (
    <div className='relative mb-6 sm:mb-10'>
      {/* Mobile : une seule rangée défilante (44 px) au lieu des pastilles
          empilées sur plusieurs rangées — le contenu arrive au premier écran.
          Desktop (sm+) : retour au retour à la ligne, tout reste visible. */}
      <nav
        aria-label='Rubrique méthodologie'
        data-testid='methodo-sous-nav'
        className='flex flex-nowrap gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] sm:flex-wrap sm:overflow-visible sm:pb-0'
      >
        {METHODO_SOUS_PAGES.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            aria-current={p.href === current ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              p.href === current
                ? 'border-ij-accent bg-ij-accent text-white'
                : 'border-ij-border bg-ij-surface text-ij-text-muted hover:border-ij-accent/50 hover:text-ij-text',
            )}
          >
            {p.label}
          </Link>
        ))}
      </nav>
      {/* Indicateur de défilement : fondu à droite + mention, mobile seulement. */}
      <div
        aria-hidden
        className='pointer-events-none absolute right-0 top-0 h-11 w-10 bg-gradient-to-l from-ij-bg to-transparent sm:hidden'
      />
      <p aria-hidden className='mt-0.5 text-xs text-ij-text-muted sm:hidden'>
        Fais défiler pour voir toutes les rubriques →
      </p>
    </div>
  );
}

export function MethodoPage({
  current,
  badge,
  title,
  subtitle,
  children,
}: {
  current: string;
  badge: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <InteriorPageShell maxWidth='7xl' pad='default' innerClassName='md:pt-16'>
      <nav className='mb-4 text-sm text-ij-text-muted sm:mb-8'>
        <Link href='/' className='font-medium text-ij-accent underline underline-offset-4'>
          Accueil
        </Link>
        <span className='mx-2' aria-hidden>
          /
        </span>
        <Link href='/methodologie' className='font-medium text-ij-accent underline underline-offset-4'>
          Méthodologie
        </Link>
        <span className='mx-2' aria-hidden>
          /
        </span>
        <span className='text-ij-text'>{badge}</span>
      </nav>
      <SectionTitle
        badge='MÉTHODOLOGIE — LA MÉTHODE DE LA FORMATION'
        badgeClassName='bg-ij-accent/20 text-ij-accent'
        title={title}
        subtitle={subtitle}
        size='display'
        titleAs='h1'
        className='mb-5 max-w-3xl sm:mb-8'
      />
      <MethodoSousNav current={current} />
      {children}
    </InteriorPageShell>
  );
}

/** Encadré permanent : ce qui est officiel (textes) vs reconstruit (pédagogie). */
export function OfficielReconstruit() {
  return (
    <GlassCard className='mb-10 border-ij-accent/30 bg-ij-surface p-5 md:p-6' padding='p-0'>
      <h2 className='font-display text-lg font-bold text-ij-text'>Officiel, formation ou reconstruit : tu sais d’où vient chaque contenu</h2>
      <div className='mt-3 grid gap-4 text-sm leading-relaxed md:grid-cols-3'>
        <p className='text-ij-text-muted'>
          <strong className='text-ij-text'>Officiel</strong> — CPP, art. A13 à A22 : 3 épreuves sur 20 (3 h coef. 2 ; 4 h coef. 3 ;
          oral 40 + 20 min coef. 1), note ≤ 5 éliminatoire, réussite à 60/120, jour J : les codes seuls, ni surlignés ni à onglets.
        </p>
        <p className='text-ij-text-muted'>
          <strong className='text-ij-text'>Formation présentielle</strong> — méthode et barème de l’épreuve 1 (structure du devoir,
          phrases types, 15/1/2/2, −5 par mauvaise infraction) : documents de la formation OPJ en présentiel. Ni texte officiel, ni
          barème du jury — celui-ci n’est pas publié.
        </p>
        <p className='text-ij-text-muted'>
          <strong className='text-ij-text'>Reconstruit</strong> — découpages de temps, grilles des autres épreuves, attentes des
          correcteurs : notre pédagogie, étiquetée comme telle. Aucun sujet officiel ni rapport de jury n’est publié.
        </p>
      </div>
    </GlassCard>
  );
}

/** Triptyque indissociable de la rubrique : règle → exemple annoté → exercice. */
export function Triptyque({
  regle,
  exempleFautif,
  annotation,
  exercice,
  exerciceHref,
  exerciceCta,
}: {
  regle: ReactNode;
  exempleFautif: string;
  annotation: string;
  exercice: string;
  exerciceHref: string;
  exerciceCta: string;
}) {
  return (
    <div className='grid gap-4 lg:grid-cols-3'>
      <GlassCard className='h-full p-5' padding='p-0'>
        <p className='flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ij-accent'>
          <Scale className='size-4' aria-hidden /> 1 · La règle
        </p>
        <div className='mt-3 space-y-2 text-sm leading-relaxed text-ij-text-muted'>{regle}</div>
      </GlassCard>
      <GlassCard className='h-full p-5' padding='p-0'>
        <p className='flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ij-warning'>
          <BookOpenCheck className='size-4' aria-hidden /> 2 · L’exemple annoté
        </p>
        <blockquote className='mt-3 border-l-2 border-ij-warning/60 pl-3 text-sm italic leading-relaxed text-ij-text'>
          {exempleFautif}
        </blockquote>
        <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>{annotation}</p>
      </GlassCard>
      <GlassCard className='flex h-full flex-col p-5' padding='p-0'>
        <p className='flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ij-accent'>
          <PenLine className='size-4' aria-hidden /> 3 · L’exercice
        </p>
        <p className='mt-3 flex-1 text-sm leading-relaxed text-ij-text-muted'>{exercice}</p>
        <Link
          href={exerciceHref}
          className='mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-ij-accent underline underline-offset-4'
        >
          {exerciceCta} <ArrowRight className='size-4' aria-hidden />
        </Link>
      </GlassCard>
    </div>
  );
}

/**
 * Frise de la méthode : l'enchaînement des étapes d'une épreuve, visible d'un
 * coup d'œil dès le premier écran. Présentation uniquement : les libellés sont
 * des repères d'interface, le contenu normatif reste dans les blocs de règle.
 */
export type EtapeMethode = { titre: string; detail?: string; badge?: string };

export function FriseMethode({
  titre,
  etapes,
  className,
}: {
  titre: string;
  etapes: readonly EtapeMethode[];
  className?: string;
}) {
  return (
    <section aria-label={titre} data-testid='frise-methode' className={cn('mb-8', className)}>
      <h2 className='font-display text-xl font-bold text-ij-text md:text-2xl'>{titre}</h2>
      <ol className='mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
        {etapes.map((e, i) => (
          <li key={e.titre}>
            <GlassCard className='h-full p-4' padding='p-0'>
              <div className='flex items-center gap-3'>
                <span
                  aria-hidden
                  className='flex size-9 shrink-0 items-center justify-center rounded-full bg-ij-accent font-display text-base font-bold text-white'
                >
                  {i + 1}
                </span>
                <h3 className='font-display text-base font-bold leading-snug text-ij-text'>{e.titre}</h3>
                {e.badge ? (
                  <span className='ml-auto shrink-0 rounded-lg bg-ij-accent-soft px-2.5 py-1 font-ij-mono text-xs font-bold text-ij-accent'>
                    {e.badge}
                  </span>
                ) : null}
              </div>
              {e.detail ? <p className='mt-2.5 text-sm leading-relaxed text-ij-text-muted'>{e.detail}</p> : null}
            </GlassCard>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Barème en blocs visuels : un bloc par critère de la grille existante, points
 * en évidence et barre proportionnelle (sur 20). Les chaînes affichées sont
 * celles de `GRILLES` (features/methodologie/data), inchangées.
 */
export function BaremeVisuel({ grille, titre }: { grille: Grille; titre: string }) {
  const total = grille.criteres.reduce((acc, c) => acc + c.max, 0);
  return (
    <section aria-label={titre} data-testid='bareme-visuel' className='mt-10'>
      <h2 className='font-display text-2xl font-bold text-ij-text'>{titre}</h2>
      <p className='mt-1 text-sm text-ij-text-muted'>
        {grille.titre} — {grille.duree}. Total : {total} points sur 20.
      </p>
      {/* Barre récapitulative : la part de chaque critère dans la note. */}
      <div aria-hidden className='mt-4 flex h-3 gap-0.5 overflow-hidden rounded-full'>
        {grille.criteres.map((c) => (
          <span key={c.label} className='h-full bg-ij-accent' style={{ width: `${(c.max / total) * 100}%`, opacity: 0.45 + (c.max / total) * 0.55 }} />
        ))}
      </div>
      <ul className='mt-4 grid gap-3 md:grid-cols-2'>
        {grille.criteres.map((c) => (
          <li key={c.label}>
            <GlassCard className='h-full p-4' padding='p-0'>
              <div className='flex items-baseline justify-between gap-3'>
                <h3 className='font-semibold leading-snug text-ij-text'>{c.label}</h3>
                <span className='shrink-0 rounded-lg bg-ij-accent px-2.5 py-1 font-ij-mono text-sm font-bold text-white'>
                  {c.max} pts
                </span>
              </div>
              <div aria-hidden className='mt-3 h-2 overflow-hidden rounded-full bg-ij-surface-2'>
                <div className='h-full rounded-full bg-ij-accent' style={{ width: `${(c.max / 20) * 100}%` }} />
              </div>
              <p className='mt-3 text-sm leading-relaxed text-ij-text-muted'>{c.aide}</p>
            </GlassCard>
          </li>
        ))}
      </ul>
      <p className='mt-4 rounded-xl border border-ij-border bg-ij-surface px-4 py-3 text-sm leading-relaxed text-ij-text-muted'>
        {grille.plafond}
      </p>
    </section>
  );
}

/** Découpage minute par minute d’une épreuve (recommandation pédagogique étiquetée). */
export function DecoupageTemps({ segments, titre }: { segments: readonly SegmentTemps[]; titre: string }) {
  const total = segments.reduce((acc, s) => acc + (s.finMin - s.debutMin), 0);
  return (
    <section aria-label={titre} className='mt-10'>
      <h2 className='font-display text-2xl font-bold text-ij-text'>{titre}</h2>
      <p className='mt-1 text-sm text-ij-text-muted'>
        Notre découpage recommandé (reconstruit, pas officiel). Total : {total} minutes.
      </p>
      {/* Frise proportionnelle : la part de chaque phase dans le temps total. */}
      <div aria-hidden className='mt-4 flex gap-0.5 overflow-hidden rounded-xl'>
        {segments.map((s, i) => (
          <span
            key={s.plage}
            className='flex min-h-9 items-center justify-center bg-ij-accent px-1 font-ij-mono text-[11px] font-bold text-white sm:text-xs'
            style={{ width: `${((s.finMin - s.debutMin) / total) * 100}%`, opacity: 0.55 + (i / Math.max(segments.length - 1, 1)) * 0.45 }}
          >
            <span className='hidden truncate md:inline'>{s.plage}</span>
          </span>
        ))}
      </div>
      <ol className='relative mt-5 space-y-3 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-ij-accent/30'>
        {segments.map((s, i) => (
          <li key={s.plage} className='relative flex gap-3 sm:gap-4'>
            <span
              aria-hidden
              className='z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-ij-accent font-display text-base font-bold text-white'
            >
              {i + 1}
            </span>
            <GlassCard className='flex flex-1 flex-col gap-2 p-4 sm:flex-row sm:items-start sm:gap-5' padding='p-0'>
              <span className='shrink-0 rounded-lg bg-ij-accent-soft px-3 py-1.5 font-ij-mono text-sm font-bold text-ij-accent'>
                {s.plage}
              </span>
              <span>
                <span className='block font-semibold text-ij-text'>{s.tache}</span>
                <span className='mt-0.5 block text-sm leading-relaxed text-ij-text-muted'>{s.detail}</span>
              </span>
            </GlassCard>
          </li>
        ))}
      </ol>
    </section>
  );
}
