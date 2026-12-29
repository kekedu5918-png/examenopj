'use client';

import { type ReactNode,useState } from 'react';

import { cn } from '@/utils/cn';

const MODES = [
  { id: 'modele' as const, label: 'Modèle officiel' },
  { id: 'entrainement' as const, label: 'Entraînement' },
  { id: 'correction' as const, label: 'Correction' },
];

/** Coquille d'onglets sans contenu : les panneaux arrivent du serveur, Premium vérifié. */
export function RapportSyntheseModesShell({
  header,
  modele,
  entrainement,
  correction,
}: {
  header: ReactNode;
  modele: ReactNode;
  entrainement: ReactNode;
  correction: ReactNode;
}) {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('modele');
  return (
    <section className='mb-12 space-y-6' aria-labelledby='rapport-modes-title'>
      {header}
      <div className='flex flex-wrap gap-2'>
        {MODES.map((m) => (
          <button
            key={m.id}
            type='button'
            onClick={() => setMode(m.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition',
              mode === m.id
                ? 'border-ij-accent bg-ij-accent-soft text-ij-text'
                : 'border-ij-border text-ij-text-subtle hover:border-ij-border-medium hover:text-ij-text',
            )}
          >
            {m.label}
          </button>
        ))}
      </div>
      {mode === 'modele' ? modele : null}
      {mode === 'entrainement' ? entrainement : null}
      {mode === 'correction' ? correction : null}
    </section>
  );
}
