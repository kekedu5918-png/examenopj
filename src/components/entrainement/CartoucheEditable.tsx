'use client';

import { useEffect, useState } from 'react';
import type { Ref } from 'react';

import { CartouchePV } from '@/components/cartouches/CartouchePV';
import {
  type CartoucheData,
  coteLabel,
  formatContenuLignes,
  QUALITE_OPTIONS,
} from '@/components/entrainement/articulation-types';
import { cn } from '@/utils/cn';

type Props = {
  numero: number;
  initialData: CartoucheData;
  onValidate: (data: CartoucheData) => void;
  onTerminer?: () => void;
  showTerminer: boolean;
  innerRef?: Ref<HTMLDivElement>;
};

function isPresetQualite(q: string): q is (typeof QUALITE_OPTIONS)[number] {
  return (QUALITE_OPTIONS as readonly string[]).includes(q);
}

export function CartoucheEditable({
  numero,
  initialData,
  onValidate,
  onTerminer,
  showTerminer,
  innerRef,
}: Props) {
  const [date, setDate] = useState(initialData.date);
  const [heure, setHeure] = useState(initialData.heure);
  const [qualiteMode, setQualiteMode] = useState<'select' | 'autre'>(
    initialData.qualite &&
      !QUALITE_OPTIONS.includes(initialData.qualite as (typeof QUALITE_OPTIONS)[number])
      ? 'autre'
      : 'select',
  );
  const [qualiteSelect, setQualiteSelect] = useState(
    QUALITE_OPTIONS.includes(initialData.qualite as (typeof QUALITE_OPTIONS)[number])
      ? initialData.qualite
      : QUALITE_OPTIONS[0],
  );
  const [qualiteAutre, setQualiteAutre] = useState(
    qualiteMode === 'autre' ? initialData.qualite : '',
  );
  const [titre, setTitre] = useState(initialData.titre);
  const [contenu, setContenu] = useState(initialData.contenu);

  useEffect(() => {
    setDate(initialData.date);
    setHeure(initialData.heure);
    setTitre(initialData.titre);
    setContenu(initialData.contenu);
    if (isPresetQualite(initialData.qualite)) {
      setQualiteMode('select');
      setQualiteSelect(initialData.qualite);
      setQualiteAutre('');
    } else if (initialData.qualite) {
      setQualiteMode('autre');
      setQualiteAutre(initialData.qualite);
    } else {
      setQualiteMode('select');
      setQualiteSelect(QUALITE_OPTIONS[0]);
      setQualiteAutre('');
    }
  }, [initialData]);

  const qualite = qualiteMode === 'autre' ? qualiteAutre.trim() : qualiteSelect;

  const handleValidate = () => {
    if (!date.trim() || !heure.trim() || !qualite || !titre.trim() || !contenu.trim()) {
      return;
    }
    onValidate({
      id: numero,
      date: date.trim(),
      heure: heure.trim(),
      qualite,
      titre: titre.trim(),
      contenu: contenu.trim(),
      valide: true,
    });
  };

  const canSubmit = date.trim() && heure.trim() && qualite && titre.trim() && contenu.trim();

  return (
    <div ref={innerRef} className='rounded-sm border border-ij-border bg-ij-surface font-serif text-ij-text shadow-sm'>
      <div className='grid grid-cols-[32%_1fr] sm:grid-cols-[190px_1fr]'>
        <div className='flex flex-col items-center justify-start gap-3 border-r border-ij-border bg-ij-surface-3 px-2 py-4 sm:px-3'>
          <span className='rounded border border-ij-border-medium bg-ij-surface px-3 py-1 text-xl font-bold tabular-nums'>
            {coteLabel(numero)}
          </span>
          <div className='flex w-full flex-col gap-2'>
            <label className='sr-only' htmlFor={`art-date-${numero}`}>
              Date
            </label>
            <input
              id={`art-date-${numero}`}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder='JJ/MM/AA'
              className='w-full rounded border border-ij-border-medium bg-ij-surface px-1.5 py-1.5 text-center text-xs outline-none focus:border-ij-accent sm:text-sm'
            />
            <label className='sr-only' htmlFor={`art-heure-${numero}`}>
              Heure
            </label>
            <input
              id={`art-heure-${numero}`}
              value={heure}
              onChange={(e) => setHeure(e.target.value)}
              placeholder='HHhMM'
              className='w-full rounded border border-ij-border-medium bg-ij-surface px-1.5 py-1.5 text-center text-xs outline-none focus:border-ij-accent sm:text-sm'
            />
            <label className='sr-only' htmlFor={`art-qual-${numero}`}>
              Qualité
            </label>
            <select
              id={`art-qual-${numero}`}
              value={qualiteMode === 'autre' ? 'AUTRE' : qualiteSelect}
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'AUTRE') {
                  setQualiteMode('autre');
                } else {
                  setQualiteMode('select');
                  setQualiteSelect(v);
                }
              }}
              className='w-full rounded border border-ij-border-medium bg-ij-surface px-1.5 py-1.5 text-center text-xs outline-none focus:border-ij-accent sm:text-sm'
            >
              {QUALITE_OPTIONS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
              <option value='AUTRE'>Autre…</option>
            </select>
            {qualiteMode === 'autre' ? (
              <input
                value={qualiteAutre}
                onChange={(e) => setQualiteAutre(e.target.value)}
                placeholder='Précise la qualité'
                className='w-full rounded border border-ij-border-medium bg-ij-surface px-1.5 py-1.5 text-xs outline-none focus:border-ij-accent sm:text-sm'
              />
            ) : null}
          </div>
        </div>
        <div className='flex flex-col gap-3 px-4 py-4 md:py-5'>
          <div>
            <label className='mb-1 block text-xs font-semibold uppercase tracking-wide text-ij-text-subtle' htmlFor={`art-titre-${numero}`}>
              Titre du PV
            </label>
            <input
              id={`art-titre-${numero}`}
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder='SAISINE – PLAINTE DE…'
              className='w-full rounded border border-ij-border-medium bg-ij-surface px-3 py-2 text-sm outline-none focus:border-ij-accent'
            />
          </div>
          <div className='min-h-0 flex-1'>
            <label className='mb-1 block text-xs font-semibold uppercase tracking-wide text-ij-text-subtle' htmlFor={`art-contenu-${numero}`}>
              Contenu (une idée par ligne ; le tiret se met tout seul)
            </label>
            <textarea
              id={`art-contenu-${numero}`}
              value={contenu}
              onChange={(e) => setContenu(e.target.value)}
              placeholder={
                '- Résumé des faits\n- Qualification\n- Cadre juridique\n- Actions menées\n- Annexes'
              }
              rows={6}
              className='min-h-[120px] w-full resize-y rounded border border-ij-border-medium bg-ij-surface px-3 py-2 text-sm outline-none focus:border-ij-accent'
            />
          </div>
          {!canSubmit ? (
            <p className='text-xs text-ij-warning'>Remplis tous les champs pour valider cette côte.</p>
          ) : null}
          <div className='flex flex-wrap gap-3 pt-1'>
            <button
              type='button'
              onClick={handleValidate}
              disabled={!canSubmit}
              className={cn(
                'rounded-lg px-4 py-2.5 text-sm font-bold text-ij-text transition',
                canSubmit ? 'bg-ij-accent hover:bg-ij-accent' : 'cursor-not-allowed bg-ij-border',
              )}
            >
              Valider cette côte
            </button>
            {showTerminer && onTerminer ? (
              <button
                type='button'
                onClick={onTerminer}
                className='min-h-11 rounded-lg bg-ij-accent px-4 py-2.5 text-sm font-bold text-ij-bg transition hover:opacity-95'
              >
                Terminer l&apos;articulation
              </button>
            ) : null}
          </div>
        </div>
      </div>
    
      <div className='mt-4'>
        <p className='mb-2 text-xs font-semibold uppercase tracking-wide text-ij-text-subtle'>
          Aperçu en direct — voici ta côte telle qu’elle apparaîtra dans l’articulation
        </p>
        <div className='overflow-hidden rounded-xl border border-ij-border bg-ij-surface shadow-sm'>
          <CartouchePV
            cote={coteLabel(numero)}
            date={date.trim() || 'JJ/MM/AA'}
            heure={heure.trim() || '**h**'}
            qualite={qualite || 'OPJ'}
          >
            <h4 className='font-ij-serif text-base font-bold uppercase underline decoration-2 underline-offset-2'>
              {titre.trim() || 'Titre du procès-verbal'}
            </h4>
            <ul className='mt-3 space-y-1.5 font-ij-serif text-sm leading-relaxed'>
              {(contenu.trim() ? formatContenuLignes(contenu) : ['- Le contenu de ta côte, une idée par ligne.']).map(
                (line, i) => (
                  <li key={i} className='pl-1'>
                    {line}
                  </li>
                ),
              )}
            </ul>
          </CartouchePV>
        </div>
      </div>
    </div>
  );
}
