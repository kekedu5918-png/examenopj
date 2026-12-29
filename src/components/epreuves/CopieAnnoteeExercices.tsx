'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

import { cn } from '@/utils/cn';

import type { AnnotationType, CopieAnnotee } from './copies-annotees-types';

/**
 * Primitive interactive des copies annotées : aucun contenu pédagogique
 * dans ce fichier, tout arrive en props depuis le serveur après le
 * contrôle Premium (voir epreuve-premium-server-only.test.ts).
 */

const ANNOTATION_STYLES: Record<AnnotationType, { label: string; chip: string; border: string }> = {
  'point-fort': { label: 'Point fort', chip: 'bg-ij-accent-soft text-ij-accent', border: 'border-ij-accent' },
  erreur: { label: 'Erreur sanctionnée', chip: 'bg-ij-danger-soft text-ij-danger-deep', border: 'border-ij-danger-deep' },
  methode: { label: 'Méthode', chip: 'bg-ij-warning-soft text-ij-warning-deep', border: 'border-ij-warning-deep' },
};

export function CopieAnnoteeExercices({ copie }: { copie: CopieAnnotee }) {
  const [reponses, setReponses] = useState<Record<string, number>>({});
  const score = copie.exercices.filter((ex) => reponses[ex.id] === ex.bonneReponse).length;
  const repondues = copie.exercices.filter((ex) => reponses[ex.id] !== undefined).length;

  return (
    <div className='space-y-8'>
      <div>
        <p className='text-sm leading-relaxed text-ij-text-subtle'>{copie.contexte}</p>
        <p className='mt-2 inline-block rounded-full bg-ij-accent-soft px-3 py-1 text-xs font-bold text-ij-accent'>
          {copie.noteIndicative}
        </p>
      </div>

      <ol className='space-y-4'>
        {copie.extraits.map((extrait, index) => {
          const style = ANNOTATION_STYLES[extrait.annotation.type];
          return (
            <li key={extrait.texte.slice(0, 48)} className='rounded-xl border border-ij-border bg-ij-surface p-4'>
              <p className='text-xs font-bold uppercase tracking-wide text-ij-text-subtle'>Extrait {index + 1}</p>
              <blockquote className='[font-family:Georgia,serif] mt-2 text-[15.5px] leading-[1.75] text-ij-text'>
                {extrait.texte}
              </blockquote>
              <div className={cn('mt-3 border-l-2 pl-3', style.border)}>
                <p className='flex flex-wrap items-center gap-2 text-sm font-bold text-ij-text'>
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', style.chip)}>
                    {style.label}
                  </span>
                  {extrait.annotation.titre}
                </p>
                <p className='mt-1 text-sm leading-relaxed text-ij-text-subtle'>{extrait.annotation.commentaire}</p>
                {extrait.annotation.reformulation ? (
                  <p className='mt-2 rounded-lg bg-ij-bg px-3 py-2 text-sm leading-relaxed text-ij-text'>
                    <span className='font-bold text-ij-accent'>Reformulation attendue :</span>{' '}
                    {extrait.annotation.reformulation}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <div>
        <h3 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>
          Exercices de méthodologie
        </h3>
        <p className='mt-1 text-sm text-ij-text-subtle' aria-live='polite'>
          {repondues === 0
            ? 'Réponds à chaque question : la correction s’affiche après ta réponse.'
            : `Score : ${score}/${copie.exercices.length}`}
        </p>
        <ol className='mt-4 space-y-4'>
          {copie.exercices.map((exercice, index) => {
            const reponse = reponses[exercice.id];
            const repondu = reponse !== undefined;
            return (
              <li key={exercice.id} className='rounded-xl border border-ij-border bg-ij-surface p-4'>
                <p className='text-sm font-bold leading-relaxed text-ij-text'>
                  {index + 1}. {exercice.question}
                </p>
                <div className='mt-3 grid gap-2'>
                  {exercice.choix.map((choix, choixIndex) => {
                    const isBonne = choixIndex === exercice.bonneReponse;
                    const isChoisie = reponse === choixIndex;
                    return (
                      <button
                        key={choix}
                        type='button'
                        disabled={repondu}
                        onClick={() => setReponses((prev) => ({ ...prev, [exercice.id]: choixIndex }))}
                        className={cn(
                          'flex min-h-11 items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-sm leading-relaxed',
                          repondu && isBonne
                            ? 'border-ij-accent/50 bg-ij-accent-soft text-ij-text'
                            : repondu && isChoisie
                              ? 'border-ij-danger-deep/50 bg-ij-danger-soft text-ij-text'
                              : 'border-ij-border bg-ij-surface text-ij-text hover:border-ij-accent/50',
                        )}
                      >
                        {repondu && isBonne ? (
                          <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
                        ) : repondu && isChoisie ? (
                          <XCircle className='mt-0.5 size-4 shrink-0 text-ij-danger-deep' aria-hidden />
                        ) : null}
                        <span>{choix}</span>
                      </button>
                    );
                  })}
                </div>
                {repondu ? (
                  <p className='mt-3 rounded-lg bg-ij-bg px-3 py-2 text-sm leading-relaxed text-ij-text'>
                    <span className='font-bold text-ij-accent'>
                      {reponse === exercice.bonneReponse ? 'Exact. ' : 'À retravailler. '}
                    </span>
                    {exercice.explication}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <div>
        <h3 className='[font-family:Georgia,serif] text-xl font-bold text-ij-text'>À retravailler</h3>
        <ul className='mt-3 space-y-1.5 text-sm leading-relaxed text-ij-text'>
          {copie.aRetravailler.map((point) => (
            <li key={point.slice(0, 48)} className='flex gap-2'>
              <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-ij-accent' aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
