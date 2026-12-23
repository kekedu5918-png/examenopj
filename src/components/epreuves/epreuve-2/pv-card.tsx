import type { ReactNode } from 'react';

import { CartouchePV } from '@/components/cartouches/CartouchePV';
import type { CartoucheBlock } from '@/data/cartouches-data';

type PVCardProps = {
  titre: string;
  sousTitre?: string;
  children: ReactNode;
};

/**
 * Cartouche modèle du catalogue — rendu unique <CartouchePV> : tableau à
 * deux colonnes côte à côte à toutes les largeurs, comme le document
 * officiel. La colonne gauche porte le gabarit (P.V. N°, date, qualité).
 */
export function PVCard({ titre, sousTitre, children }: PVCardProps) {
  return (
    <div className='mb-4 overflow-hidden rounded-xl border border-ij-border bg-ij-surface shadow-ij-soft'>
      <CartouchePV
        leftSlot={
          <div className='space-y-1 text-[11px] leading-tight text-ij-text-muted sm:text-xs'>
            <p>JJ/MM/AA</p>
            <p>à **h**</p>
            <p className='font-medium text-ij-text'>OPJ</p>
          </div>
        }
      >
        <h3 className='font-ij-serif text-[15px] font-bold leading-snug text-ij-text sm:text-base'>{titre}</h3>
        {sousTitre ? <p className='mt-0.5 text-xs italic text-ij-accent'>{sousTitre}</p> : null}
        <div className='mt-2 text-sm leading-relaxed text-ij-text'>{children}</div>
      </CartouchePV>
    </div>
  );
}

const indentClass = (level: 0 | 1 | 2 = 0) =>
  level === 0 ? '' : level === 1 ? 'pl-4' : 'pl-8';

type PVLineProps = {
  m: string;
  i?: string;
  /** Indentation pour sous-listes (tiret —) */
  indent?: 0 | 1 | 2;
  /** Sans tiret en tête de ligne */
  noDash?: boolean;
};

export function PVLine({ m, i, indent = 0, noDash = false }: PVLineProps) {
  return (
    <div className={`text-sm leading-relaxed text-ij-text ${indentClass(indent)}`}>
      {!noDash ? <span className='text-ij-text-muted'>— </span> : null}
      <span className='font-bold text-ij-text'>{m}</span>
      {i ? <span className='italic text-ij-accent'> {i}</span> : null}
    </div>
  );
}

/** Ligne entièrement en italique bleu (mentions entre parenthèses, etc.) */
export function PVItalicBullet({ text, indent = 2 }: { text: string; indent?: 0 | 1 | 2 }) {
  return (
    <div className={`text-sm italic leading-relaxed text-ij-accent ${indentClass(indent)}`}>
      <span className='text-ij-text-muted'>— </span>
      {text}
    </div>
  );
}

export function PVDroitsGroup({
  title = 'Notification des droits',
  bullets,
}: {
  title?: string;
  bullets: { m?: string; i?: string; sub?: boolean }[];
}) {
  const titleWithColon = title.trim().endsWith(':') ? title : `${title} :`;
  return (
    <div className='space-y-1'>
      <div className={`text-sm ${indentClass(1)}`}>
        <span className='font-bold text-ij-text'>{titleWithColon}</span>
      </div>
      <ul className='list-none space-y-1'>
        {bullets.map((b, idx) => (
          <li
            key={idx}
            className={`text-sm leading-relaxed text-ij-text ${b.sub ? 'pl-8' : 'pl-4'}`}
          >
            <span className='text-ij-text-muted'>— </span>
            {b.m ? (
              <>
                <span className='font-bold text-ij-text'>{b.m}</span>
                {b.i ? <span className='italic text-ij-accent'> {b.i}</span> : null}
              </>
            ) : (
              b.i ? <span className='italic text-ij-accent'>{b.i}</span> : null
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PVDivider() {
  return <div className='my-2 border-t border-ij-border' />;
}

/** Recueil des demandes — formalisme fixe */
export function PVRecueilDemandes() {
  return (
    <div className='pl-4 text-sm leading-relaxed'>
      <span className='font-bold text-ij-text'>Recueil des demandes</span>
      <span className='italic text-ij-accent'> : En lien avec le thème</span>
    </div>
  );
}

/** Annexes — gras + détail italique bleu */
export function PVAnnexes({ detail }: { detail: string }) {
  return (
    <div className='pl-4 text-sm leading-relaxed'>
      <span className='font-bold text-ij-text'>Annexes</span>
      <span className='italic text-ij-accent'> : {detail}</span>
    </div>
  );
}

/** Note pédagogique sous-cartouche (bordure sobre) */
export function PVNote({ children }: { children: ReactNode }) {
  return (
    <div className='mt-2 border border-ij-border bg-ij-surface px-3 py-2 text-sm leading-relaxed text-ij-text'>
      <span className='font-bold text-ij-warning'>Note : </span>
      {children}
    </div>
  );
}

function renderBlock(b: CartoucheBlock, idx: number) {
  switch (b.kind) {
    case 'line':
      return (
        <PVLine key={idx} m={b.m} i={b.i} indent={b.indent ?? 0} noDash={b.noDash} />
      );
    case 'italicLine':
      return <PVItalicBullet key={idx} text={b.text} indent={b.indent ?? 1} />;
    case 'divider':
      return <PVDivider key={idx} />;
    case 'droits':
      return <PVDroitsGroup key={idx} title={b.title} bullets={b.bullets} />;
    case 'recueil':
      return <PVRecueilDemandes key={idx} />;
    case 'annexes':
      return <PVAnnexes key={idx} detail={b.detail} />;
    case 'space':
      return <div key={idx} className='h-1' />;
    default:
      return null;
  }
}

export function PVCartoucheFromDef({
  titre,
  sousTitre,
  blocks,
}: {
  titre: string;
  sousTitre?: string;
  blocks: CartoucheBlock[];
}) {
  return (
    <PVCard titre={titre} sousTitre={sousTitre}>
      <div className='space-y-2'>{blocks.map((block, i) => renderBlock(block, i))}</div>
    </PVCard>
  );
}
