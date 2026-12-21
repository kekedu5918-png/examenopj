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
  'point-fort': { label: 'Point fort', chip: 'bg-[#e8efe9] text-[#1b4d3e]', border: 'border-[#1b4d3e]' },
  erreur: { label: 'Erreur sanctionnée', chip: 'bg-[#f7e8e6] text-[#8c2b1f]', border: 'border-[#8c2b1f]' },
  methode: { label: 'Méthode', chip: 'bg-[#f3ecd9] text-[#7a5b12]', border: 'border-[#7a5b12]' },
};

export function CopieAnnoteeExercices({ copie }: { copie: CopieAnnotee }) {
  const [reponses, setReponses] = useState<Record<string, number>>({});
  const score = copie.exercices.filter((ex) => reponses[ex.id] === ex.bonneReponse).length;
  const repondues = copie.exercices.filter((ex) => reponses[ex.id] !== undefined).length;

  return (
    <div className='space-y-8'>
      <div>
        <p className='text-sm leading-relaxed text-[#5f5f64]'>{copie.contexte}</p>
        <p className='mt-2 inline-block rounded-full bg-[#e8efe9] px-3 py-1 text-xs font-bold text-[#1b4d3e]'>
          {copie.noteIndicative}
        </p>
      </div>

      <ol className='space-y-4'>
        {copie.extraits.map((extrait, index) => {
          const style = ANNOTATION_STYLES[extrait.annotation.type];
          return (
            <li key={extrait.texte.slice(0, 48)} className='rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-4'>
              <p className='text-xs font-bold uppercase tracking-wide text-[#5f5f64]'>Extrait {index + 1}</p>
              <blockquote className='[font-family:Georgia,serif] mt-2 text-[15.5px] leading-[1.75] text-[#111113]'>
                {extrait.texte}
              </blockquote>
              <div className={cn('mt-3 border-l-2 pl-3', style.border)}>
                <p className='flex flex-wrap items-center gap-2 text-sm font-bold text-[#111113]'>
                  <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-bold', style.chip)}>
                    {style.label}
                  </span>
                  {extrait.annotation.titre}
                </p>
                <p className='mt-1 text-sm leading-relaxed text-[#5f5f64]'>{extrait.annotation.commentaire}</p>
                {extrait.annotation.reformulation ? (
                  <p className='mt-2 rounded-lg bg-[#f7f7f5] px-3 py-2 text-sm leading-relaxed text-[#111113]'>
                    <span className='font-bold text-[#1b4d3e]'>Reformulation attendue :</span>{' '}
                    {extrait.annotation.reformulation}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <div>
        <h3 className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>
          Exercices de méthodologie
        </h3>
        <p className='mt-1 text-sm text-[#5f5f64]' aria-live='polite'>
          {repondues === 0
            ? 'Réponds à chaque question : la correction s’affiche après ta réponse.'
            : `Score : ${score}/${copie.exercices.length}`}
        </p>
        <ol className='mt-4 space-y-4'>
          {copie.exercices.map((exercice, index) => {
            const reponse = reponses[exercice.id];
            const repondu = reponse !== undefined;
            return (
              <li key={exercice.id} className='rounded-xl border border-[#e6e6e1] bg-[#ffffff] p-4'>
                <p className='text-sm font-bold leading-relaxed text-[#111113]'>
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
                            ? 'border-[#1b4d3e]/50 bg-[#e8efe9] text-[#111113]'
                            : repondu && isChoisie
                              ? 'border-[#8c2b1f]/50 bg-[#f7e8e6] text-[#111113]'
                              : 'border-[#e6e6e1] bg-[#ffffff] text-[#111113] hover:border-[#1b4d3e]/50',
                        )}
                      >
                        {repondu && isBonne ? (
                          <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-[#1b4d3e]' aria-hidden />
                        ) : repondu && isChoisie ? (
                          <XCircle className='mt-0.5 size-4 shrink-0 text-[#8c2b1f]' aria-hidden />
                        ) : null}
                        <span>{choix}</span>
                      </button>
                    );
                  })}
                </div>
                {repondu ? (
                  <p className='mt-3 rounded-lg bg-[#f7f7f5] px-3 py-2 text-sm leading-relaxed text-[#111113]'>
                    <span className='font-bold text-[#1b4d3e]'>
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
        <h3 className='[font-family:Georgia,serif] text-xl font-bold text-[#111113]'>À retravailler</h3>
        <ul className='mt-3 space-y-1.5 text-sm leading-relaxed text-[#111113]'>
          {copie.aRetravailler.map((point) => (
            <li key={point.slice(0, 48)} className='flex gap-2'>
              <CheckCircle2 className='mt-0.5 size-4 shrink-0 text-[#1a7f4b]' aria-hidden />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
