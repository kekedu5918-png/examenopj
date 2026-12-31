'use client';

import type { CartoucheCheckItem } from '@/components/entrainement/articulation-check';

type Props = {
  items: CartoucheCheckItem[];
  ordreRespecte: boolean;
  titreModele: string;
};

export function ArticulationChecklist({ items, ordreRespecte, titreModele }: Props) {
  const manquantes = items.filter((i) => !i.trouvee).length;

  return (
    <div className='rounded-xl border border-ij-accent/25 bg-ij-accent-soft p-5 print:hidden'>
      <h3 className='font-display text-sm font-bold uppercase tracking-wide text-ij-accent'>
        Corrigé-type — {titreModele}
      </h3>
      <p className='mt-2 text-xs text-ij-text-subtle'>
        Je compare tes <strong className='text-ij-text'>titres de cartouches</strong> à ceux du modèle, sans tenir compte des majuscules ni des accents.
        Ce n’est pas une note officielle : c’est un repère pour voir ce que tu as oublié et ce qui est dans le désordre.
      </p>
      <p className='mt-2 text-sm text-ij-text'>
        {manquantes === 0 ? (
          <span className='text-ij-accent'>Tous les titres du modèle sont là : beau travail.</span>
        ) : (
          <span>
            <strong>{manquantes}</strong> titre{manquantes > 1 ? 's' : ''} du modèle absent
            {manquantes > 1 ? 's' : ''} de ton articulation.
          </span>
        )}
        {ordreRespecte ? (
          <span className='ml-2 text-ij-accent'>— L’ordre chronologique est cohérent.</span>
        ) : (
          <span className='ml-2 text-ij-warning'>— Pense à vérifier l’ordre chronologique de tes cartouches.</span>
        )}
      </p>
      <ul className='mt-4 max-h-64 space-y-1.5 overflow-y-auto text-sm md:max-h-80'>
        {items.map((it) => (
          <li
            key={it.ordreRef}
            className={`flex gap-2 rounded-lg border px-2 py-1.5 ${
              it.trouvee ? 'border-ij-accent/25 bg-ij-surface text-ij-accent' : 'border-ij-border bg-ij-surface text-ij-text'
            }`}
          >
            <span className='shrink-0 font-mono text-xs opacity-70'>{it.ordreRef}.</span>
            <span className='min-w-0 flex-1 leading-snug'>{it.titreReference}</span>
            <span className='shrink-0 text-xs font-bold'>{it.trouvee ? 'OK' : '…'}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
