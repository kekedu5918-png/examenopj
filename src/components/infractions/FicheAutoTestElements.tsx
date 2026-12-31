'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

import { noterErreurParCoeur } from '@/components/infractions/par-coeur-erreur';
import type { RestitutionElementItem } from '@/components/infractions/restitution-types';
import { GlassCard } from '@/components/ui/GlassCard';

/**
 * Auto-test précoce des éléments constitutifs (chantier 3, audit
 * 2026-12-24 volet 3) : placé juste après l'essentiel et les éléments
 * (légal / matériel / moral), AVANT les peines et la suite de la
 * fiche — la première production du candidat n'attend plus la fin de
 * la lecture. Chaque item présente un énoncé d'élément réel de la
 * fiche et demande de le classer : élément matériel ou élément moral.
 * Le feedback est sourcé : il nomme la catégorie réelle et renvoie à
 * la section de la fiche où l'élément est affiché.
 *
 * Erreurs recyclées au Par cœur SM-2 par le mécanisme existant
 * (`noterErreurParCoeur`, le même que le bloc « Vérifie que tu sais ») :
 * la fiche est notée « dontKnow » une seule fois par session de bloc.
 * Aucune file parallèle.
 */
export function FicheAutoTestElements({
  infractionId,
  items,
}: {
  infractionId: string;
  items: RestitutionElementItem[];
}) {
  const errorNotedRef = useRef(false);
  const [errorCount, setErrorCount] = useState(0);
  const [doneCount, setDoneCount] = useState(0);

  if (items.length === 0) return null;

  const noterErreur = () => {
    setErrorCount((n) => n + 1);
    if (errorNotedRef.current) return;
    errorNotedRef.current = true;
    noterErreurParCoeur(infractionId);
  };

  return (
    <section
      id='auto-test-elements'
      aria-labelledby='auto-test-elements-titre'
      className='scroll-mt-[7.75rem] lg:scroll-mt-24'
    >
      <GlassCard padding='p-6' className='mt-5 space-y-4'>
        <div>
          <h2
            id='auto-test-elements-titre'
            className='[font-family:Georgia,serif] text-base font-bold uppercase leading-snug tracking-wide text-ij-accent'
          >
            À toi : matériel ou moral ?
          </h2>
          <p className='mt-2 text-base leading-relaxed text-ij-text-subtle'>
            Tu viens de lire les éléments constitutifs. Pour chaque énoncé, dis s’il relève de
            l’élément matériel ou de l’élément moral — de mémoire, sans remonter. Tes erreurs
            partent dans ton Par cœur, en révision espacée.
          </p>
        </div>

        <ul className='space-y-3'>
          {items.map((item, i) => (
            <ElementItem
              key={`${item.categorie}-${i}-${item.element}`}
              item={item}
              onError={noterErreur}
              onDone={() => setDoneCount((n) => n + 1)}
            />
          ))}
        </ul>

        <p className='text-sm text-ij-text-subtle' aria-live='polite'>
          {doneCount} / {items.length} éléments vérifiés
          {errorCount > 0
            ? ' — cette fiche rejoint tes révisions Par cœur.'
            : doneCount === items.length && items.length > 0
              ? ' — sans faute sur les éléments.'
              : '.'}
        </p>
        {errorCount > 0 ? (
          <p>
            <Link
              href='/infractions'
              className='inline-flex min-h-[44px] items-center font-semibold text-ij-accent underline underline-offset-2'
            >
              Ouvrir le Par cœur
            </Link>
          </p>
        ) : null}
      </GlassCard>
    </section>
  );
}

function ElementItem({
  item,
  onError,
  onDone,
}: {
  item: RestitutionElementItem;
  onError: () => void;
  onDone: () => void;
}) {
  const [chosen, setChosen] = useState<'materiel' | 'moral' | null>(null);
  const doneRef = useRef(false);

  const answer = (categorie: 'materiel' | 'moral') => {
    if (chosen) return;
    setChosen(categorie);
    if (!doneRef.current) {
      doneRef.current = true;
      onDone();
    }
    if (categorie !== item.categorie) onError();
  };

  const isCorrect = chosen !== null && chosen === item.categorie;
  const categorieLabel = item.categorie === 'materiel' ? 'élément matériel' : 'élément moral';
  const sectionId = item.categorie === 'materiel' ? 'element-materiel' : 'element-moral';

  const optionClass = (categorie: 'materiel' | 'moral') => {
    const base =
      'min-h-[44px] rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ij-accent disabled:cursor-default';
    if (!chosen) return `${base} border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50`;
    if (categorie === item.categorie)
      return `${base} border-ij-accent bg-ij-accent-soft text-ij-text`;
    if (categorie === chosen)
      return `${base} border-ij-danger-deep/60 bg-ij-danger-soft text-ij-text`;
    return `${base} border-ij-border bg-ij-surface text-ij-text-subtle`;
  };

  return (
    <li className='rounded-xl border border-ij-border bg-ij-surface p-4'>
      <p className='[font-family:Georgia,serif] text-base font-semibold leading-snug text-ij-text'>
        {item.element}
      </p>
      <div className='mt-3 grid grid-cols-2 gap-2'>
        <button
          type='button'
          disabled={chosen !== null}
          onClick={() => answer('materiel')}
          aria-pressed={chosen === 'materiel'}
          className={optionClass('materiel')}
        >
          Élément matériel
        </button>
        <button
          type='button'
          disabled={chosen !== null}
          onClick={() => answer('moral')}
          aria-pressed={chosen === 'moral'}
          className={optionClass('moral')}
        >
          Élément moral
        </button>
      </div>
      {chosen ? (
        <div
          role='status'
          className={`mt-3 rounded-lg p-3 text-sm leading-relaxed ${
            isCorrect ? 'bg-ij-accent-soft text-ij-text' : 'bg-ij-danger-soft text-ij-text'
          }`}
        >
          <p>
            <strong>{isCorrect ? 'Exact. ' : 'Non. '}</strong>
            C’est un {categorieLabel} de la fiche : « {item.element} » —{' '}
            <a href={`#${sectionId}`} className='font-semibold text-ij-accent underline underline-offset-2'>
              le revoir dans la section {categorieLabel}
            </a>
            .
          </p>
        </div>
      ) : null}
    </li>
  );
}
