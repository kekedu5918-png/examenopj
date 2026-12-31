import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { BookMarked, ExternalLink, Gavel, Layers, Scale, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import { InfractionAudioCoach } from '@/components/infractions/InfractionAudioCoach';
import { RecapBulletCell } from '@/components/recapitulatif/RecapBulletCell';
import { Button } from '@/components/ui/button';
import { INFRACTION_FAMILY_OPTIONS } from '@/data/infractions-family-filter';
import { PRIORITE_EXAMEN_BADGE, type PublicInfractionItem, type RecapPriorite } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { derivePeineFromLegal, PEINE_NON_RENSEIGNEE_LABEL,peineTierTextClass } from '@/utils/infraction-display-derive';

import { PeinesAggravantesList } from './PeinesAggravantesList';

function legifranceSearchUrl(legalLine: string): string {
  const q = legalLine
    .replace(/C\.P\./g, 'code pénal')
    .replace(/C\.R\./g, 'code de la route')
    .replace(/C\.S\.P\./g, 'code de la santé publique')
    .trim();
  return `https://www.legifrance.gouv.fr/search/all?tab_selection=all&searchField=ALL&query=${encodeURIComponent(q)}`;
}

type Props = {
  item: PublicInfractionItem;
  className?: string;
  /** Panneau de détail : l'en-tête, le piège et les actions sont rendus par le panneau. */
  hideHeader?: boolean;
  hideNote?: boolean;
  hideActions?: boolean;
  /** Panneau : matériel/moral déjà rendus en « mot pour mot » par le panneau. */
  hideElements?: boolean;
};

function familleBadgeLabel(item: PublicInfractionItem): string {
  const fam = item.family;
  return INFRACTION_FAMILY_OPTIONS.find((o) => o.id === fam)?.label ?? item.groupTitle;
}

function SectionShell({
  icon: Icon,
  title,
  subtitle,
  accent,
  children,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  accent: 'emerald' | 'sky' | 'slate';
  children: ReactNode;
}) {
  // Palette DA H uniquement : accent-soft / surface, texte ij-text.
  // (Avant : fond vert vif avec titre gris = contraste 1,26:1.)
  const border =
    accent === 'emerald'
      ? 'border-ij-accent/30 bg-ij-accent-soft'
      : accent === 'sky'
        ? 'border-ij-border bg-ij-surface'
        : 'border-ij-border bg-ij-surface-2/60';
  const iconBg =
    accent === 'emerald'
      ? 'bg-ij-accent text-ij-bg'
      : accent === 'sky'
        ? 'bg-ij-accent-soft text-ij-accent'
        : 'bg-ij-surface-2 text-ij-text';

  return (
    <div className={cn('rounded-2xl border p-4 sm:p-5', border)}>
      <div className='mb-3 flex items-start gap-3'>
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconBg)} aria-hidden>
          <Icon className='h-5 w-5' />
        </span>
        <div className='min-w-0'>
          <h3 className='font-ij-sans text-xs font-bold uppercase tracking-[0.14em] text-ij-text'>{title}</h3>
          {subtitle ? <p className='mt-1 text-[11px] leading-snug text-ij-text-subtle'>{subtitle}</p> : null}
        </div>
      </div>
      <div className='pl-0 sm:pl-[52px]'>{children}</div>
    </div>
  );
}

/**
 * Corps de fiche express (réutilisable : modale bulle, drawer tableau).
 */
export function InfractionDetailContent({ item, className, hideHeader, hideNote, hideActions, hideElements }: Props) {
  const pTier = (item.priorite ?? 'secours') as RecapPriorite;
  const badge = PRIORITE_EXAMEN_BADGE[pTier];
  const peine = derivePeineFromLegal(item.legal);

  return (
    <div className={cn('space-y-5', className)}>
      {!hideHeader ? (
      <div className='relative overflow-hidden rounded-2xl border border-ij-border bg-ij-surface p-5 shadow-ij-inset sm:p-6'>
        <div
          className='pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ij-surface blur-3xl'
          aria-hidden
        />
        <div className='relative flex flex-wrap items-center gap-2'>
          <span className='inline-flex items-center gap-1.5 rounded-full border border-ij-warning/25 bg-ij-surface px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ij-warning'>
            <Sparkles className='h-3.5 w-3.5' aria-hidden />
            Fiche express
          </span>
          <span
            className={cn(
              'rounded-lg border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
              badge.className,
            )}
          >
            {badge.label}
          </span>
          <span className='rounded-lg border border-ij-border bg-ij-text/[0.05] px-2 py-0.5 font-ij-sans text-[10px] font-semibold text-ij-text-muted'>
            {familleBadgeLabel(item)}
            {item.partLabel ? ` · ${item.partLabel}` : ''}
          </span>
        </div>

        <h2 className='[font-family:Georgia,serif] mt-4 text-xl font-bold leading-snug text-ij-text sm:text-2xl'>
          <FlashcardRichText text={item.infraction} inline />
        </h2>

        <p className='mt-2 font-ij-sans text-xs font-medium text-ij-text-muted'>{item.groupTitle}</p>

        <div className='mt-4 flex flex-wrap items-center gap-2'>
          <span className='inline-flex items-center gap-2 rounded-xl border border-ij-accent/25 bg-ij-accent-soft px-3 py-2 font-ij-mono text-xs text-ij-accent'>
            <Scale className='h-3.5 w-3.5 shrink-0 text-ij-accent/80' aria-hidden />
            {item.legal}
          </span>
          {peine.label !== PEINE_NON_RENSEIGNEE_LABEL ? (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border border-ij-border bg-ij-text/[0.04] px-3 py-2 font-ij-mono text-xs font-semibold',
                peineTierTextClass(peine.tier),
              )}
            >
              <Gavel className='h-3.5 w-3.5 shrink-0 opacity-80' aria-hidden />
              {peine.label}
            </span>
          ) : null}
        </div>
      </div>
      ) : null}

      {(item.tentative || item.complicite) && (
        <div className='flex flex-wrap gap-2'>
          {item.tentative ? (
            <span className='rounded-xl border border-ij-accent/35 bg-ij-accent-soft px-3 py-1.5 text-xs font-semibold text-ij-accent'>
              Tentative : {item.tentative}
            </span>
          ) : null}
          {item.complicite ? (
            <span className='rounded-xl border border-ij-accent/35 bg-ij-accent-soft px-3 py-1.5 text-xs font-semibold text-ij-accent'>
              Complicité : {item.complicite}
            </span>
          ) : null}
        </div>
      )}

      {item.elementsValides ? (
        <details className='group rounded-xl border border-ij-accent/20 bg-ij-accent-soft'>
          <summary className='cursor-pointer list-none px-3 py-2 text-[11px] font-medium text-ij-accent/90 [&::-webkit-details-marker]:hidden'>
            <span className='inline-flex items-center gap-2'>
              Source
              <span aria-hidden className='text-ij-accent transition group-open:rotate-180'>▼</span>
            </span>
          </summary>
          <p className='border-t border-ij-accent/15 px-3 py-2 text-[11px] leading-relaxed text-ij-accent/85'>
            Éléments matériel et moral résumés depuis le programme officiel. En cas d’écart, les textes en vigueur font foi.
          </p>
        </details>
      ) : null}

      {!hideElements ? (
      <div className='grid gap-4 lg:grid-cols-2 lg:items-start'>
        <SectionShell
          icon={Layers}
          title='Élément matériel'
          subtitle='Faits constitutifs — structure ta réponse à l’oral ou à l’écrit.'
          accent='emerald'
        >
          <RecapBulletCell text={item.materiel} density='compact' />
        </SectionShell>

        <SectionShell
          icon={BookMarked}
          title='Élément moral'
          subtitle='Formulation complète attendue (programme officiel).'
          accent='sky'
        >
          <RecapBulletCell text={item.moral} density='compact' />
        </SectionShell>
      </div>
      ) : null}

      {item.peines && (item.peines.peineSimple || item.peines.aggravantes.length > 0) ? (
        <details className='group rounded-2xl border border-ij-border bg-ij-text/[0.02]'>
          <summary className='flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden'>
            <span className='flex min-w-0 items-center gap-2 text-sm font-semibold text-ij-text-subtle'>
              <Gavel className='h-4 w-4 shrink-0' aria-hidden />
              Peines et circonstances aggravantes
              <span className='hidden text-xs font-normal text-ij-text-muted sm:inline'>référence, pas par cœur</span>
            </span>
            {/* Déduplication (chantier 3) : la peine simple n'est plus
                répétée dans l'en-tête du bloc replié — elle reste
                affichée une fois dans le corps du bloc, ci-dessous. */}
            <span className='flex min-w-0 items-center gap-2'>
              <span className='text-ij-text-muted transition group-open:rotate-180' aria-hidden>▼</span>
            </span>
          </summary>
          <div className='space-y-3 border-t border-ij-border px-4 py-3 text-sm'>
            {item.peines.peineSimple ? (
              <p className='break-words text-ij-text'>
                <span className='font-semibold'>Peine simple : </span>
                {item.peines.peineSimple}
              </p>
            ) : null}
            {item.peines.aggravantes.length > 0 ? (
              <div className='text-ij-text-subtle'>
                <PeinesAggravantesList aggravantes={item.peines.aggravantes} />
              </div>
            ) : null}
            <div className='flex flex-wrap gap-2 pt-1'>
              {item.peines.tentative !== null ? (
                <span className='rounded-lg border border-ij-border bg-ij-text/[0.04] px-2 py-1 text-xs text-ij-text-subtle'>
                  Tentative {item.peines.tentative ? 'punissable' : 'non punissable'}
                </span>
              ) : null}
              {item.peines.complicite ? (
                <span className='rounded-lg border border-ij-border bg-ij-text/[0.04] px-2 py-1 text-xs text-ij-text-subtle'>
                  Complicité : {item.peines.complicite}
                </span>
              ) : null}
              {item.peines.immunite ? (
                <span className='rounded-lg border border-ij-border bg-ij-text/[0.04] px-2 py-1 text-xs text-ij-text-subtle'>
                  Immunité : {item.peines.immunite}
                </span>
              ) : null}
            </div>
          </div>
        </details>
      ) : null}

      <div className='overflow-hidden rounded-2xl border border-ij-border/70 bg-ij-surface p-4'>
        <InfractionAudioCoach legal={item.legal} materiel={item.materiel} moral={item.moral} />
      </div>

      {item.noteExamen && !hideNote ? (
        <div className='rounded-xl border border-ij-warning/30 bg-ij-text px-4 py-3'>
          <p className='text-[11px] font-semibold uppercase tracking-wide text-ij-warning'>Repère examen</p>
          <p className='mt-1.5 text-sm leading-relaxed text-ij-warning'>{item.noteExamen}</p>
        </div>
      ) : null}

      <div className='rounded-xl border border-ij-border bg-ij-text/[0.02] px-4 py-3 font-ij-sans text-xs leading-relaxed text-ij-text-muted'>
        <p className='font-semibold text-ij-text-subtle'>Contrôle qualité</p>
        <p className='mt-1.5'>
          Valider avec votre <strong className='text-ij-text'>support officiel de formation</strong> et{' '}
          <strong className='text-ij-text'>Légifrance</strong> (textes en vigueur).
        </p>
        <a
          href={legifranceSearchUrl(item.legal)}
          target='_blank'
          rel='noopener noreferrer'
          className='mt-2 inline-flex items-center gap-2 font-medium text-ij-accent hover:text-ij-accent'
        >
          Recherche Légifrance
          <ExternalLink className='h-3.5 w-3.5' aria-hidden />
        </a>
      </div>

      {!hideActions ? (
      <div className='flex flex-col gap-2 sm:flex-row sm:flex-wrap'>
        {item.flashcardsCat ? (
          <Button
            asChild
            className='h-11 rounded-xl bg-ij-accent font-ij-sans font-semibold text-ij-bg shadow-lg shadow-ij-accent/20 hover:opacity-95'
          >
            <Link href={`/flashcards?cat=${item.flashcardsCat}`}>Réviser en flashcards</Link>
          </Button>
        ) : null}
        <Button
          asChild
          variant='outline'
          className='h-11 rounded-xl border-ij-accent/40 bg-ij-surface text-ij-accent hover:bg-ij-accent-soft'
        >
          <Link href={`/entrainement/recapitulatif?f=${item.recapParam}`}>Tableau récapitulatif</Link>
        </Button>
      </div>
      ) : null}
    </div>
  );
}
