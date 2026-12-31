import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

/**
 * Affichage UNIQUE d'un cartouche de procès-verbal, fidèle au document
 * officiel de formation : tableau à deux colonnes CÔTE À CÔTE à toutes les
 * largeurs (mobile compris, jamais d'empilement vertical).
 *
 * - Colonne gauche compacte (~30 %, plafond 180 px) : côte « P.V. N° », date,
 *   heure, qualité du rédacteur.
 * - Colonne droite : titre du PV en gras, puis le contenu (objet, identité,
 *   lieu, mentions de légalité).
 *
 * Les cartouches d'une même articulation sont séparés par un trait
 * horizontal : utiliser <ArticulationTableau> comme conteneur.
 */

type CartouchePVProps = {
  /** Côte affichée, ex. « 01 ». Absente = cartouche modèle (gabarit officiel). */
  cote?: string;
  /** Date courte, ex. « 12/03/26 ». */
  date?: string;
  /** Heure, ex. « 03 h 10 ». */
  heure?: string;
  /** Qualité du rédacteur, ex. « OPJ », « OPJ2 », « APJ sur instructions OPJ ». */
  qualite?: string;
  /** Rendu libre de la colonne gauche (formulaire de l'atelier, p. ex.). Remplace date/heure/qualité. */
  leftSlot?: ReactNode;
  /** Accent visuel optionnel (cartouche validée dans l'atelier). */
  accent?: boolean;
  className?: string;
  children: ReactNode;
};

export function CartouchePV({
  cote,
  date,
  heure,
  qualite,
  leftSlot,
  accent = false,
  className,
  children,
}: CartouchePVProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-[30%_1fr] print:grid-cols-[130px_1fr]',
        accent && 'border-l-2 border-l-ij-accent',
        className,
      )}
    >
      <div className='border-r border-ij-border bg-ij-bg px-2 py-3 text-center print:bg-ij-surface sm:px-3'>
        <p className='text-[10px] font-semibold uppercase tracking-wider text-ij-text-muted'>P.V. N°</p>
        {cote ? (
          <p className='mt-0.5 font-ij-serif text-xl font-bold leading-none tabular-nums text-ij-text sm:text-2xl'>
            {cote}
          </p>
        ) : null}
        {leftSlot ? (
          <div className='mt-2'>{leftSlot}</div>
        ) : (
          <div className='mt-2 space-y-1 text-[11px] leading-tight text-ij-text sm:text-xs'>
            {date ? <p className='tabular-nums'>{date}</p> : null}
            {heure ? <p className='tabular-nums'>{heure}</p> : null}
            {qualite ? <p className='whitespace-pre-line font-medium'>{qualite}</p> : null}
          </div>
        )}
      </div>
      <div className='min-w-0 px-3 py-3 sm:px-4'>{children}</div>
    </div>
  );
}

type ArticulationTableauProps = {
  /** Numéro de procédure affiché en tête, ex. « Procédure N°20.. / … ». */
  numeroProcedure?: string;
  /** Pied de tableau (légende des conventions, p. ex.). */
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
};

/**
 * Conteneur d'une articulation complète : en-tête « Procédure N°… »,
 * cartouches séparés par un trait horizontal net, du premier au dernier PV.
 */
export function ArticulationTableau({ numeroProcedure, footer, className, children }: ArticulationTableauProps) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-ij-border bg-ij-surface shadow-ij-soft', className)}>
      {numeroProcedure ? (
        <div className='border-b-2 border-ij-border-strong bg-ij-surface px-3 py-2 text-center font-ij-serif text-xs font-bold uppercase tracking-wider text-ij-text sm:text-sm'>
          {numeroProcedure}
        </div>
      ) : null}
      <div className='divide-y-2 divide-ij-border-strong'>{children}</div>
      {footer ? (
        <div className='border-t border-ij-border bg-ij-bg px-3 py-2 text-[11px] leading-relaxed text-ij-text-muted sm:text-xs'>
          {footer}
        </div>
      ) : null}
    </div>
  );
}
