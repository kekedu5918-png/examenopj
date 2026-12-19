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
    <div className='rounded-xl border border-[#1b4d3e]/25 bg-[#e8efe9] p-5 print:hidden'>
      <h3 className='font-display text-sm font-bold uppercase tracking-wide text-[#1b4d3e]'>
        Corrigé-type — {titreModele}
      </h3>
      <p className='mt-2 text-xs text-[#5f5f64]'>
        Comparaison automatique sur les <strong className='text-[#111113]'>titres de cartouches</strong> (tolérance sur la casse et les accents).
        Ce n’est pas une notation officielle : grille d’entraînement pour repérer oublis et désordre.
      </p>
      <p className='mt-2 text-sm text-[#111113]'>
        {manquantes === 0 ? (
          <span className='text-[#1a7f4b]'>Aucun titre de référence manifestement absent.</span>
        ) : (
          <span>
            <strong>{manquantes}</strong> titre{manquantes > 1 ? 's' : ''} de référence non détecté
            {manquantes > 1 ? 's' : ''}.
          </span>
        )}
        {ordreRespecte ? (
          <span className='ml-2 text-[#1a7f4b]'>— Ordre global cohérent.</span>
        ) : (
          <span className='ml-2 text-[#9a6b12]'>— Vérifiez l’ordre chronologique des cartouches.</span>
        )}
      </p>
      <ul className='mt-4 max-h-64 space-y-1.5 overflow-y-auto text-sm md:max-h-80'>
        {items.map((it) => (
          <li
            key={it.ordreRef}
            className={`flex gap-2 rounded-lg border px-2 py-1.5 ${
              it.trouvee ? 'border-[#1a7f4b]/25 bg-white text-[#1a7f4b]' : 'border-[#e6e6e1] bg-[#ffffff] text-[#111113]'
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
