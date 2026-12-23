'use client';

import { Pencil } from 'lucide-react';

import { CartouchePV } from '@/components/cartouches/CartouchePV';
import { type CartoucheData, coteLabel, formatContenuLignes } from '@/components/entrainement/articulation-types';
import { cn } from '@/utils/cn';

type Props = {
  data: CartoucheData;
  onEdit?: () => void;
  flash?: boolean;
  hideEdit?: boolean;
};

export function CartoucheValidee({ data, onEdit, flash, hideEdit }: Props) {
  const lignes = formatContenuLignes(data.contenu);

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-xl border border-ij-border bg-ij-surface font-ij-serif text-ij-text shadow-ij-soft transition-shadow duration-300',
        flash && 'ring-2 ring-[#1a7f4b] ring-offset-2',
      )}
    >
      {onEdit ? (
        <button
          type='button'
          onClick={onEdit}
          className='absolute right-2 top-2 z-10 rounded-md p-1.5 text-ij-text-muted transition hover:bg-ij-bg hover:text-ij-text print:hidden'
          title='Modifier cette côte'
          aria-label='Modifier cette côte'
        >
          <Pencil className='size-4' />
        </button>
      ) : null}
      <CartouchePV cote={coteLabel(data.id)} date={data.date} heure={data.heure} qualite={data.qualite} accent>
        <div className={cn(onEdit && !hideEdit && 'pr-8')}>
          <h3 className='text-base font-bold uppercase underline decoration-2 underline-offset-2'>
            {data.titre.trim()}
          </h3>
          <ul className='mt-3 space-y-1.5 text-sm leading-relaxed print:mt-2 print:space-y-1'>
            {lignes.map((line, i) => (
              <li key={i} className='pl-1'>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </CartouchePV>
    </article>
  );
}
