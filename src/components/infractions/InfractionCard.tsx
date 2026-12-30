'use client';

import Link from 'next/link';
import { Check, ChevronRight, Circle, CircleDot, RotateCcw } from 'lucide-react';

import { FlashcardRichText } from '@/components/flashcards/flashcard-rich-text';
import {
  FICHE_PROGRESSION_LABEL,
  type FicheProgressionState,
} from '@/components/infractions/fiche-progression';
import { PriorityDots } from '@/components/infractions/InfractionsTable';
import type { PublicInfractionSummaryItem } from '@/data/infractions-public';
import { cn } from '@/utils/cn';
import { abbreviateCardSegments } from '@/utils/infraction-display-derive';
import { plainInfractionName } from '@/utils/infraction-slug';
import {
  getInfractionNature,
  getPriorite,
  NATURE_META,
  PRIORITE_META,
  shortLegalRef,
} from '@/utils/infractions-table';

type Props = {
  item: PublicInfractionSummaryItem;
  /** Lien réel vers la fiche complète indexable (/infractions/[slug]). */
  ficheHref: string;
  focused: boolean;
  reducedMotion: boolean;
  mastered: boolean;
  /**
   * État de progression fondé sur les preuves différées (SM-2 Par
   * cœur) — lot « progression visible dans la liste » (2026-12-30).
   * `null`/absent = aucun état affiché : visiteur anonyme, compte sans
   * donnée, ou synchronisation indisponible. On ne montre que du réel.
   */
  progression?: FicheProgressionState | null;
};

const PROGRESSION_ICON: Record<FicheProgressionState, typeof Check> = {
  ancree: Check,
  'a-retester': RotateCcw,
  'en-cours': CircleDot,
  'jamais-ouverte': Circle,
};

const PROGRESSION_CLASS: Record<FicheProgressionState, string> = {
  ancree: 'text-ij-success',
  'a-retester': 'text-ij-warning-deep',
  'en-cours': 'text-ij-accent',
  'jamais-ouverte': 'text-ij-text-subtle',
};

/**
 * Carte sommaire de la liste (revue générale, chantier 1 — R1) :
 * le nom, la nature (classification), l'article et le repère de
 * priorité — le même système de priorité (points + libellé) que les
 * filtres et le mode Par cœur.
 *
 * Lot design « finitions » (2026-12-28) : la carte affichait la ligne
 * d'essentiel de la fiche (définition). Lot « Par cœur d'abord »,
 * direction A validée par Kevin (2026-12-29) : la carte montre
 * désormais ce que le candidat doit SAVOIR — les segments des éléments
 * matériel et moral, étiquetés — et un accès direct au Par cœur de
 * CETTE fiche ; la ligne d'essentiel reste le repli des fiches sans
 * segment (aucune au catalogue mesuré : 166 complètes, 2 partielles,
 * 0 sans segment). Le détail complet reste sur la fiche.
 *
 * Ajustement validé par Kevin le 2026-12-29 (push groupé) : la carte
 * affiche les segments ABRÉGÉS (forme courte en minuscules, comme la
 * prévisualisation validée), dérivés mécaniquement des segments
 * publics `motPourMot` par `abbreviateCardSegments` — même source
 * unique que le héros de fiche et le mode Par cœur, qui eux affichent
 * le mot pour mot complet.
 *
 * Structure de liens : la carte n'est plus elle-même un lien (un lien
 * Par cœur ne peut pas vivre dans un lien). Le lien vers la fiche est
 * ÉTIRÉ sur toute la carte (`absolute inset-0`), le contenu est en
 * `pointer-events-none`, et le lien Par cœur, frère positionné
 * au-dessus, reste cliquable : un tap pour la fiche, un tap pour le
 * Par cœur ciblé.
 */
export function InfractionCard({ item, ficheHref, focused, reducedMotion, mastered, progression }: Props) {
  const nature = getInfractionNature(item);
  const priorite = PRIORITE_META[getPriorite(item)];
  const materiel = abbreviateCardSegments(item.motPourMot?.materiel ?? []);
  const moral = abbreviateCardSegments(item.motPourMot?.moral ?? []);
  const hasSegments = materiel.length > 0 || moral.length > 0;

  return (
    <div
      id={`infraction-row-${item.id}`}
      data-testid='infraction-card'
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className={cn(
        'group relative flex items-center gap-2 rounded-2xl border bg-ij-surface px-4 py-3 shadow-ij-card',
        'transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none hover:border-ij-accent/40',
        focused ? 'border-ij-accent ring-2 ring-ij-accent/45' : 'border-ij-border',
      )}
    >
      <Link
        href={ficheHref}
        prefetch={false}
        aria-label={`Fiche complète : ${plainInfractionName(item.infraction)}`}
        className='absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
      />
      <span className='pointer-events-none relative min-w-0 flex-1'>
        <span className='block [font-family:Georgia,serif] text-[17px] font-bold leading-snug text-ij-text'>
          <FlashcardRichText text={item.infraction} inline />
        </span>
        {hasSegments ? (
          <span data-testid='infraction-card-par-coeur' className='mt-1.5 block space-y-1'>
            {materiel.length > 0 ? (
              <span className='block text-[13px] leading-snug'>
                <span className='font-bold text-ij-accent'>Matériel — </span>
                <span className='font-semibold text-ij-text [overflow-wrap:anywhere]'>
                  {materiel.join(' · ')}
                </span>
              </span>
            ) : null}
            {moral.length > 0 ? (
              <span className='block text-[13px] leading-snug'>
                <span className='font-bold text-ij-accent'>Moral — </span>
                <span className='font-semibold text-ij-text [overflow-wrap:anywhere]'>
                  {moral.join(' · ')}
                </span>
              </span>
            ) : null}
          </span>
        ) : item.essentiel ? (
          <span
            data-testid='infraction-card-essentiel'
            className='mt-1 line-clamp-2 block text-[13px] leading-snug text-ij-text-subtle'
          >
            <span className='font-semibold text-ij-accent'>{item.essentiel.etiquette} — </span>
            <FlashcardRichText text={item.essentiel.quoi} inline />
          </span>
        ) : null}
        <span className='mt-1.5 block'>
          <Link
            data-testid='infraction-card-par-coeur-link'
            href={`/infractions?vue=mot-pour-mot&focus=${encodeURIComponent(item.slug)}`}
            prefetch={false}
            aria-label={`Réviser ${plainInfractionName(item.infraction)} en mode Par cœur`}
            className='pointer-events-auto inline-flex min-h-11 items-center rounded-xl border border-ij-accent/40 bg-ij-accent-soft px-3.5 py-2 text-[13px] font-bold text-ij-accent transition hover:bg-ij-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/60'
          >
            Réviser en Par cœur
          </Link>
        </span>
        <span className='mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ij-text-subtle'>
          <span>{nature === 'a-verifier' ? 'Nature variable' : NATURE_META[nature].label}</span>
          <span aria-hidden className='text-ij-border'>·</span>
          <span className='font-ij-mono font-semibold text-ij-accent'>{shortLegalRef(item.legal)}</span>
          <span aria-hidden className='text-ij-border'>·</span>
          <span className='inline-flex items-center gap-1.5'>
            <PriorityDots item={item} />
            <span className='font-semibold text-ij-text'>{priorite.label}</span>
          </span>
          {progression ? (
            <span
              data-testid='infraction-card-progression'
              data-state={progression}
              className={`inline-flex items-center gap-1 font-semibold ${PROGRESSION_CLASS[progression]}`}
            >
              <span aria-hidden className='text-ij-border'>·</span>
              {(() => {
                const Icon = PROGRESSION_ICON[progression];
                return <Icon className='h-3.5 w-3.5' aria-hidden />;
              })()}
              {FICHE_PROGRESSION_LABEL[progression]}
            </span>
          ) : null}
          {/* Quand l'état de progression (preuves SM-2) est affiché, il
              est la seule voix de progression de la carte : la coche
              déclarative « Maîtrisée » ne s'y ajoute pas — « Jamais
              ouverte » et « Maîtrisée » ne doivent jamais se contredire
              sur la même carte (évaluation du lot, D1). La coche reste
              affichée dès qu'aucun état n'est montré, et son compteur
              d'en-tête ainsi que ses bascules (Tableau, Par cœur) sont
              inchangés. */}
          {mastered && !progression ? (
            <span className='inline-flex items-center gap-1 font-semibold text-ij-success'>
              <span aria-hidden className='text-ij-border'>·</span>
              <Check className='h-3.5 w-3.5' aria-hidden />
              Maîtrisée
            </span>
          ) : null}
        </span>
      </span>
      <ChevronRight
        className='pointer-events-none relative h-5 w-5 shrink-0 text-ij-accent transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none'
        aria-hidden
      />
    </div>
  );
}
